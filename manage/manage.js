'use strict';

/* ============================================================
   知识库管理页 —— 独立文件，不依赖站点其它脚本
   仓库：xiongzihan020110/studynote_course
   数据：直接读 GitHub 上的 index.html，解析出同步脚本生成的
        files=[...] / syncedFolders=[...]，绝不手写这两行以外的格式
   写入：Git Blobs → Trees → Commits → 更新 ref，
        同时维护 online-changes.json（本地同步时据此接收线上改动）

   索引维护：两份页面的 files 列表先取并集再重建（不各自覆盖），
   避免某份页面残留的旧列表把另一份页面里新加的笔记挤掉。
   ============================================================ */

const REPO = 'xiongzihan020110/studynote_course';
const BRANCH = 'main';
const PREFIX = 'knowledge-base/';
const LIBRARY = 'knowledge-base/马来西亚-数据科学硕士/';
const PAGES = ['index.html', 'knowledge-base/index.html'];
const TOKEN_KEY = 'studynote-manage-token:' + REPO;
const PUBLISHED = 'https://xiongzihan020110.github.io/studynote_course/';
const GROUPS = { '1023': 'python', '1043': 'writing', '1063': 'statistics' };
const MAX_FILE = 15 * 1024 * 1024;
const POLL_MS = 60000;   // 空闲时每分钟核对一次 main 是否被本地同步改动
const SYNC_STATUS = 'sync-status.json';   // 本机同步脚本每次跑完写的心跳
const SYNC_WAIT_MS = 75000;               // 等一下：本机开着的时候，一分钟内会自己跟上

const $ = (id) => document.getElementById(id);

const state = {
  token: '',
  head: '',
  tree: '',
  headTime: '',
  files: new Map(),      // 仓库路径 → blob sha
  dirs: new Set(),       // 目录路径（带结尾斜杠）
  meta: new Map(),       // 仓库路径 → index.html 里原有的条目（保留 id / group / title）
  entries: [],
  view: { library: '', search: '', filter: 'all' },
  busy: false,
  waiting: false,
  listing: []
};

/* ---------------- 小工具 ---------------- */

const enc = (path) => path.split('/').map(encodeURIComponent).join('/');
const esc = (json) => json.replace(/</g, '\\u003c');
const isMarkdown = (path) => /\.md$/i.test(path);

function b64encode(bytes) {
  let text = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    text += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  return btoa(text);
}

function b64decode(text) {
  const binary = atob(String(text).replace(/\s+/g, ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

const bytesOf = (value) => (typeof value === 'string' ? new TextEncoder().encode(value) : value);

const siteBase = (() => {
  if (location.protocol === 'file:') return PUBLISHED;
  const url = new URL(location.href);
  url.search = '';
  url.hash = '';
  url.pathname = url.pathname.replace(/manage(\/|\/index\.html)?$/i, '');
  return url.href;
})();

const openUrl = (path) => new URL(enc(path), siteBase).href;

function status(message, kind) {
  const bar = $('status');
  bar.textContent = message || '';
  bar.dataset.kind = kind || '';
  bar.hidden = !message;
}

/* ---------------- 本机同步状态 ---------------- */

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

/* 本机同步脚本每次跑完都会把当前 main 提交写进 sync-status.json。
   判断"待同步"不能直接比提交号：心跳文件本身就是一个提交，两边永远差一格。
   正确做法是看 main 和心跳 commit 之间差了什么文件——
   差异只有心跳文件，说明内容早就同步完了。 */
async function readSyncStatus() {
  const sha = state.files.get(SYNC_STATUS);
  if (!sha) return { known: false, behind: false, text: '' };
  let data = {};
  try {
    data = JSON.parse(await readFile(SYNC_STATUS));
  } catch {
    return { known: false, behind: false, text: '' };
  }
  const when = data.syncedAt
    ? new Date(data.syncedAt).toLocaleString('zh-CN', { hour12: false })
    : '未知时间';
  const base = data.commit;
  const behind = await isBehind(base);
  return {
    known: true,
    behind,
    commit: base,
    text: '电脑端本机 ' + when + ' 已同步（' + String(base || '').slice(0, 7) + '）'
  };
}

/* main 相对心跳 commit 多了哪些内容？只算知识库真正关心的文件，
   心跳文件、脚本和站点基础设施不计入。 */
const CONTENT_PREFIX = 'knowledge-base/';
async function isBehind(base) {
  if (!base || !state.head) return false;
  if (base === state.head) return false;
  // 比较两个 commit 的知识库内容：一样就说明本机已经跟上（差异只是心跳等辅助文件）。
  const differs = await contentDiffers(base, state.head);
  if (differs !== null) return differs;
  // 查不到树结构时的保守判断：看 main 这次提交有没有动过知识库内容。
  try {
    const commit = await api('/git/commits/' + state.head);
    const files = Array.isArray(commit.files) ? commit.files : [];
    return files.some((file) => file.filename && file.filename.startsWith(CONTENT_PREFIX)
      && file.filename !== SYNC_STATUS);
  } catch {
    return true;
  }
}

/* 直接比较两份 commit 的知识库目录树：内容一致返回 false，确实不同返回 true，
   查不到就返回 null，让调用方换一种判断方式。 */
async function contentDiffers(base, head) {
  try {
    const left = await api('/git/trees/' + base + '?recursive=1');
    const right = await api('/git/trees/' + head + '?recursive=1');
    const pick = (tree) => {
      const map = new Map();
      for (const item of tree.tree || []) {
        if (item.type === 'blob' && item.path.startsWith(CONTENT_PREFIX) && item.path !== SYNC_STATUS) {
          map.set(item.path, item.sha);
        }
      }
      return map;
    };
    const a = pick(left);
    const b = pick(right);
    if (a.size !== b.size) return true;
    for (const [path, sha] of a) {
      if (b.get(path) !== sha) return true;
    }
    return false;
  } catch {
    return null;
  }
}

/* 等电脑端跟上：本机开着的时候每 15 分钟会自己核对一次 main。
   判据是"知识库内容是否一致"，而不是提交号是否相同——
   main 因为心跳提交而前进，不代表本机内容没同步。 */
async function waitForLocalSync() {
  const started = Date.now();
  while (Date.now() - started < SYNC_WAIT_MS) {
    await sleep(5000);
    try {
      const ref = await api('/git/ref/heads/' + BRANCH);
      if (ref.object.sha !== state.head) {
        await load();                      // main 前进了，重新读最新状态
      }
      const heartbeat = await readSyncStatus();
      if (heartbeat.known && !heartbeat.behind) {
        await load();
        return '电脑端已经跟上：网站和本机都是最新。';
      }
    } catch { /* 网络抖动，继续等 */ }
  }
  const heartbeat = await readSyncStatus();
  return heartbeat.behind
    ? '电脑端还差一次同步：在 Obsidian 执行命令「立即同步知识库」，或等下次自动同步。'
    : '没等到电脑端同步：确认这台电脑开着，再在 Obsidian 执行「立即同步知识库」。';
}

/* ---------------- GitHub API ---------------- */

async function api(path, body, method) {
  const init = {
    method: method || (body ? 'POST' : 'GET'),
    headers: { Authorization: 'Bearer ' + state.token, Accept: 'application/vnd.github+json' }
  };
  if (body) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }
  const response = await fetch('https://api.github.com/repos/' + REPO + path, init);
  const text = await response.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }
  if (!response.ok) {
    const known = {
      401: '令牌无效或已过期，请重新输入',
      403: 'GitHub 拒绝了这个请求：确认令牌对该仓库有 Contents 读写权限，或稍后再试（每小时请求额度有限）',
      404: '找不到仓库或文件，确认令牌能访问 ' + REPO,
      409: '仓库有并发修改，请刷新后重试',
      422: 'GitHub 不接受这次提交，请刷新后重试'
    };
    throw new Error(known[response.status] || data.message || 'GitHub 请求失败（HTTP ' + response.status + '）');
  }
  return data;
}

async function readBytes(path) {
  const sha = state.files.get(path);
  if (!sha) throw new Error('仓库里找不到 ' + path);
  const data = await api('/git/blobs/' + sha);
  if (data.encoding !== 'base64') throw new Error('文件超过 1 MB，请下载后本地处理');
  return b64decode(data.content);
}

async function readFile(path) {
  return new TextDecoder().decode(await readBytes(path));
}

/* ---------------- 读取仓库状态 ---------------- */

function parseIndex(html) {
  const match = html.match(/\bfiles=(\[.*?\]), prefix=/s);
  if (!match) throw new Error('首页索引格式不兼容：找不到 files 列表');
  return JSON.parse(match[1]);
}

function sameList(left, right) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
  return left.every((entry, index) => entry.id === right[index].id && entry.path === right[index].path);
}

/* 两份页面的索引都读出来，取并集；同一条目保留 id 较大的（视为较新） */
async function readEntries() {
  const lists = [];
  for (const page of PAGES) {
    try { lists.push(parseIndex(await readFile(page))); } catch { /* 页面缺失或格式不同就跳过 */ }
  }
  if (!lists.length) throw new Error('首页索引格式不兼容：找不到 files 列表');

  const merged = new Map();
  for (const list of lists) {
    for (const entry of list) {
      const key = decodeURIComponent(entry.path);
      const previous = merged.get(key);
      if (!previous || (entry.id || 0) > (previous.id || 0)) merged.set(key, entry);
    }
  }
  const ok = lists.length === PAGES.length && lists.every((list) => sameList(list, lists[0]));
  return { entries: [...merged.values()], lists, consistent: ok };
}

async function load() {
  const ref = await api('/git/ref/heads/' + BRANCH);
  const head = ref.object.sha;
  const commit = await api('/git/commits/' + head);
  const listing = await api('/git/trees/' + commit.tree.sha + '?recursive=1');
  if (listing.truncated) throw new Error('仓库文件太多，GitHub 返回的目录被截断');

  state.head = head;
  state.tree = commit.tree.sha;
  state.headTime = new Date(commit.committer.date).toLocaleString('zh-CN', { hour12: false });

  const files = new Map();
  const dirs = new Set();
  for (const item of listing.tree) {
    if (item.type === 'blob') files.set(item.path, item.sha);
    else if (item.type === 'tree') dirs.add(item.path + '/');
  }
  state.files = files;
  state.dirs = dirs;

  const { entries, consistent } = await readEntries();
  state.entries = entries;
  state.meta = new Map();
  for (const entry of entries) {
    const decoded = decodeURIComponent(entry.path);
    state.meta.set(PREFIX + decoded, entry);
  }

  render();
  return consistent;
}

/* 空闲时轮询：本地同步推送后自动跟上，不用手动点刷新（不打断正在进行的编辑） */
async function poll() {
  if (!state.token || state.busy || state.waiting) return;
  const editing = ['editor', 'library-dialog'].some((id) => $(id).open);
  if (editing) return;
  try {
    const ref = await api('/git/ref/heads/' + BRANCH);
    if (ref.object.sha !== state.head) {
      await load();
    } else {
      await renderSyncLabel();
    }
  } catch { /* 网络抖动忽略，下次再试 */ }
}

/* ---------------- 视图数据 ---------------- */

const allPaths = () =>
  [...state.files.keys()].filter((p) => p.startsWith(LIBRARY) && !p.endsWith('/.gitkeep'));

function libraryOf(path) {
  const rest = path.slice(LIBRARY.length);
  const slash = rest.indexOf('/');
  return slash < 0 ? '' : rest.slice(0, slash);
}

function libraryNames() {
  const names = [];
  for (const dir of state.dirs) {
    if (!dir.startsWith(LIBRARY)) continue;
    const rest = dir.slice(LIBRARY.length).replace(/\/$/, '');
    if (rest && !rest.includes('/')) names.push(rest);
  }
  return names.sort((a, b) => a.localeCompare(b, 'zh-CN', { numeric: true }));
}

function typeOf(path) {
  const ext = (path.match(/\.([a-z0-9]+)$/i) || [, ''])[1].toLowerCase();
  if (ext === 'md') return { key: 'md', label: '笔记' };
  if (ext === 'pdf') return { key: 'pdf', label: 'PDF' };
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'svg', 'bmp'].includes(ext)) return { key: 'img', label: '图片' };
  return { key: 'file', label: ext ? ext.toUpperCase() : '文件' };
}

/* ---------------- 渲染 ---------------- */

function statCard(label, value, extraClass) {
  const box = document.createElement('div');
  box.className = 'stat' + (extraClass ? ' ' + extraClass : '');
  const big = document.createElement('b');
  big.textContent = value;
  const small = document.createElement('span');
  small.textContent = label;
  box.append(big, small);
  return box;
}

function render() {
  const paths = allPaths();
  const notes = paths.filter(isMarkdown).length;

  $('stats').replaceChildren(
    statCard('栏目', libraryNames().length),
    statCard('笔记', notes),
    statCard('附件', paths.length - notes),
    statCard('最近提交', state.headTime || '—', 'time')
  );

  renderLibraries(paths);
  renderRows(paths);
  $('head-label').hidden = !state.head;
  $('head-label').textContent = state.head ? 'main@' + state.head.slice(0, 7) : '';
  renderSyncLabel();
}

/* 顶栏那行小字：直接告诉用户本机是不是已经跟上了 */
async function renderSyncLabel() {
  const box = $('sync-label');
  if (!box) return;
  if (!state.head) {
    box.hidden = true;
    return;
  }
  const heartbeat = await readSyncStatus();
  if (!heartbeat.known) {
    box.hidden = false;
    box.dataset.kind = 'warn';
    box.textContent = '电脑端还没同步过';
    box.title = '执行一次本机同步后，这里会显示电脑端的最新同步时间';
    return;
  }
  box.hidden = false;
  box.dataset.kind = heartbeat.behind ? 'warn' : 'ok';
  box.textContent = heartbeat.behind ? '电脑端待同步' : '电脑端已同步';
  box.title = heartbeat.text;
}

function renderLibraries(paths) {
  const list = $('libraries');
  list.replaceChildren();

  const make = (name, key) => {
    const row = document.createElement('div');
    row.className = 'lib';
    row.setAttribute('role', 'button');
    row.tabIndex = 0;
    row.setAttribute('aria-current', String(state.view.library === key));

    const label = document.createElement('span');
    label.className = 'name';
    label.textContent = name;
    label.title = name;

    const count = document.createElement('span');
    count.className = 'count';
    count.textContent = String(paths.filter((p) => (key ? libraryOf(p) === key : true)).length);

    row.append(label, count);

    if (key) {
      const kill = document.createElement('button');
      kill.className = 'kill';
      kill.type = 'button';
      kill.title = '删除这个栏目';
      kill.textContent = '✕';
      kill.addEventListener('click', (event) => {
        event.stopPropagation();
        run(() => deleteLibrary(key), '正在删除栏目…');
      });
      row.append(kill);
    }

    const choose = () => {
      state.view.library = key;
      render();
    };
    row.addEventListener('click', choose);
    row.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(); }
    });
    return row;
  };

  list.append(make('全部栏目', ''));
  for (const name of libraryNames()) list.append(make(name, name));
}

function renderRows(paths) {
  const query = state.view.search.trim().toLowerCase();
  const rows = paths
    .filter((path) => {
      if (state.view.library && libraryOf(path) !== state.view.library) return false;
      const markdown = isMarkdown(path);
      if (state.view.filter === 'md' && !markdown) return false;
      if (state.view.filter === 'asset' && markdown) return false;
      if (!query) return true;
      return path.slice(LIBRARY.length).toLowerCase().includes(query);
    })
    .sort((a, b) => {
      const left = isMarkdown(a) ? 0 : 1;
      const right = isMarkdown(b) ? 0 : 1;
      return left - right || a.localeCompare(b, 'zh-CN', { numeric: true });
    });

  state.listing = rows;
  const body = $('rows');
  body.replaceChildren();

  for (const path of rows) {
    const type = typeOf(path);
    const name = path.slice(path.lastIndexOf('/') + 1);
    const folder = path.slice(LIBRARY.length, path.lastIndexOf('/'));

    const tr = document.createElement('tr');

    const nameCell = document.createElement('td');
    const link = document.createElement('a');
    link.className = 'file-name';
    link.href = openUrl(path);
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = name;
    const folderLine = document.createElement('span');
    folderLine.className = 'file-path';
    folderLine.textContent = folder;
    nameCell.append(link, folderLine);

    const typeCell = document.createElement('td');
    typeCell.className = 'col-type';
    const badge = document.createElement('span');
    badge.className = 'badge ' + type.key;
    badge.textContent = type.label;
    typeCell.append(badge);

    const actionCell = document.createElement('td');
    actionCell.className = 'col-actions';
    const actions = document.createElement('div');
    actions.className = 'actions';

    // 本地没有对应文件时（只在网页上建过），改名/删除要写进线上改动清单
    // 让电脑端同步时也能落到本机；本地已有同名文件的操作保持一致。
    actions.append(linkButton('在新标签打开', openUrl(path)));
    if (isMarkdown(path)) {
      actions.append(button('编辑', () => run(() => editFile(path), '正在读取…')));
    }
    actions.append(
      button('改名', () => run(() => renameFile(path), '正在改名…')),
      button('删除', () => run(() => deleteFile(path)), 'danger')
    );
    actionCell.append(actions);

    tr.append(nameCell, typeCell, actionCell);
    body.append(tr);
  }

  $('empty').hidden = rows.length > 0;
  $('table').hidden = rows.length === 0;
}

function button(text, handler, extraClass) {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = 'mini' + (extraClass ? ' ' + extraClass : '');
  element.textContent = text;
  element.addEventListener('click', handler);
  return element;
}

function linkButton(text, href) {
  const element = document.createElement('a');
  element.className = 'mini';
  element.href = href;
  element.target = '_blank';
  element.rel = 'noreferrer';
  element.textContent = text;
  return element;
}

/* ---------------- 提交 ---------------- */

function validPath(path) {
  if (typeof path !== 'string' || !path.startsWith(LIBRARY)) return false;
  const rest = path.slice(LIBRARY.length);
  if (!rest) return false;
  return rest.split('/').every((part) =>
    part && part !== '.' && part !== '..' && !part.includes('\\') && !part.includes(':') &&
    (!part.startsWith('.') || part === '.gitkeep')
  );
}

function buildFiles(paths) {
  let nextId = Math.max(0, ...state.entries.map((entry) => entry.id || 0));
  const result = [];
  for (const path of paths.slice().sort()) {
    const known = state.meta.get(path);
    if (known) { result.push(known); continue; }
    nextId += 1;
    const rest = path.slice(PREFIX.length);
    const parts = rest.split('/');
    const groupKey = (parts[1] || '').split(' ')[0];
    result.push({
      id: nextId,
      group: GROUPS[groupKey] || 'other',
      title: parts[parts.length - 1],
      path: enc(rest)
    });
  }
  return result;
}

function buildFolders(paths) {
  const set = new Set();
  for (const path of paths) {
    const rest = path.slice(LIBRARY.length);
    const slash = rest.indexOf('/');
    if (slash > 0) set.add(rest.slice(0, slash));
  }
  return [...set].sort();
}
async function commit(userChanges, message, options) {
  const settings = options || {};
  const ref = await api('/git/ref/heads/' + BRANCH);
  if (ref.object.sha !== state.head) {
    throw new Error('仓库刚被本地同步修改过，请点「刷新」后重做；这次修改没有提交');
  }
  const base = state.head;
  const baseTree = state.tree;
  const final = Object.assign({}, userChanges);

  for (const path of Object.keys(userChanges)) {
    if (!validPath(path)) throw new Error('文件路径无效：' + path);
  }

  // 1. 计算提交后的完整文件清单，用于重建首页索引
  const nextPaths = new Set(state.files.keys());
  for (const [path, data] of Object.entries(userChanges)) {
    if (data === null) nextPaths.delete(path);
    else nextPaths.add(path);
  }
  const knowledge = [...nextPaths].filter((p) => p.startsWith(LIBRARY) && !p.endsWith('/.gitkeep'));
  const files = buildFiles(knowledge);
  const folders = buildFolders([...nextPaths].filter((p) => p.startsWith(LIBRARY)));

  // 2. 更新两个页面的 files / syncedFolders（格式必须与同步脚本一致）
  for (const page of PAGES) {
    const html = await readFile(page);
    if (!/files=\[[\s\S]*?\], prefix=/.test(html)) {
      throw new Error('首页索引格式不兼容，已停止提交（没有任何改动被写入）');
    }
    const withFiles = html.replace(/(\bfiles=)\[[\s\S]*?\](, prefix=)/, (all, head, tail) => head + esc(JSON.stringify(files)) + tail);
    final[page] = withFiles.replace(/^( +const syncedFolders=)\[[^\n]*\];$/m, (all, head) => head + esc(JSON.stringify(folders)) + ';');
  }

  // 3. 记录待同步的线上改动
  const raw = await readFile('online-changes.json').catch(() => '{}');
  let pending = {};
  try { pending = JSON.parse(raw || '{}') || {}; } catch { pending = {}; }
  for (const [path, data] of Object.entries(userChanges)) {
    const previous = pending[path];
    pending[path] = {
      base: previous ? previous.base : (state.files.get(path) || null),
      deleted: data === null
    };
  }
  if (settings.deletedLibrary) {
    pending[LIBRARY + settings.deletedLibrary + '/'] = { directory: true, deleted: true };
  }
  final['online-changes.json'] = JSON.stringify(pending, null, 2) + '\n';

  // 4. 建 blob → 建 tree → 建 commit → 移动分支
  const elements = [];
  for (const [path, data] of Object.entries(final)) {
    if (data === null) {
      if (state.files.has(path)) elements.push({ path, mode: '100644', type: 'blob', sha: null });
      continue;
    }
    const blob = await api('/git/blobs', { content: b64encode(bytesOf(data)), encoding: 'base64' });
    elements.push({ path, mode: '100644', type: 'blob', sha: blob.sha });
  }

  const tree = await api('/git/trees', { base_tree: baseTree, tree: elements });
  const created = await api('/git/commits', { message, tree: tree.sha, parents: [base] });
  await api('/git/refs/heads/' + BRANCH, { sha: created.sha, force: false }, 'PATCH');

  const consistent = await load();
  const pendingCount = Object.keys(JSON.parse(final['online-changes.json'] || '{}')).length;
  const tail = pendingCount
    ? '正在等电脑端同步到本机，点「刷新」可以主动催一次。'
    : '电脑端下次同步无需处理。';
  status('已发布到 GitHub（' + created.sha.slice(0, 7) + '）。' + tail, 'ok');
  if (!consistent) status('已发布，但两份页面的索引还不一致，下次同步会自动校正。', 'warn');
  if (pendingCount) setTimeout(waitInBackground, 0);
  return created.sha;
}

/* 提交后不等用户点刷新：后台盯着电脑端，跟上了就把列表刷成最新 */
let waitingSync = false;
async function waitInBackground() {
  if (waitingSync || state.busy) return;
  waitingSync = true;
  try {
    const note = await waitForLocalSync();
    status(note, note.startsWith('电脑端已经跟上') ? 'ok' : 'warn');
  } finally {
    waitingSync = false;
  }
}

/* ---------------- 操作 ---------------- */

async function editFile(path) {
  const content = await readFile(path);
  openEditor({
    path,
    name: path.slice(path.lastIndexOf('/') + 1),
    content,
    original: content
  });
}

let editing = null;

function openEditor(options) {
  editing = options || {};
  $('editor-title').textContent = editing.path ? '编辑笔记' : '新建笔记';
  $('editor-name').value = editing.name || '';
  $('editor-name').disabled = Boolean(editing.path);
  $('editor-text').value = editing.content || '';
  $('editor-error').hidden = true;
  $('editor').showModal();
  if (editing.path) $('editor-text').focus();
  else $('editor-name').focus();
}

async function renameFile(path) {
  const name = path.slice(path.lastIndexOf('/') + 1);
  const input = window.prompt('新的文件名（扩展名请保持一致，例如 .md）', name);
  if (input === null) return;
  const next = input.trim();
  if (!next || next === name) return;
  if (/[\\/:*?"<>|]/.test(next)) throw new Error('文件名不能包含 \\ / : * ? " < > |');
  const target = path.slice(0, path.lastIndexOf('/') + 1) + next;
  if (state.files.has(target)) throw new Error('同名文件已存在');
  const bytes = await readBytes(path);
  await commit({ [path]: null, [target]: bytes }, 'Rename ' + name + ' to ' + next);
}

async function deleteFile(path) {
  const shown = path.slice(LIBRARY.length);
  if (!window.confirm('从网站删除这个文件？\n\n' + shown + '\n\n电脑端下次同步时，本地同名文件也会被删除。')) return;
  await commit({ [path]: null }, 'Delete ' + path.slice(path.lastIndexOf('/') + 1));
}

async function deleteLibrary(name) {
  const victims = allPaths().filter((path) => path.startsWith(LIBRARY + name + '/'));
  if (!window.confirm('删除栏目「' + name + '」及其下的 ' + victims.length + ' 个文件？\n\n电脑端下次同步也会删除本地对应文件。')) return;
  if (!window.confirm('再确认一次：删除后只能靠 git 历史找回。真的继续？')) return;
  const changes = {};
  for (const path of victims) changes[path] = null;
  changes[LIBRARY + name + '/.gitkeep'] = null;
  if (state.view.library === name) state.view.library = '';
  await commit(changes, 'Delete library ' + name, { deletedLibrary: name });
}

/* ---------------- 连接 ---------------- */

async function connect(token) {
  state.token = token;
  try {
    await load();
  } catch (error) {
    if (/令牌|401/.test(error.message)) {
      try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
    }
    throw error;
  }
  let remembered = true;
  try { localStorage.setItem(TOKEN_KEY, token); } catch { remembered = false; }
  $('login').hidden = true;
  $('login-error').hidden = true;
  $('app').hidden = false;
  $('logout').hidden = false;
  $('refresh').disabled = false;
  status(remembered ? '已连接，授权已保存在这个浏览器。' : '已连接；浏览器禁止保存授权，下次需要重新输入。', 'ok');
}

async function run(action, message) {
  if (state.busy) return;
  state.busy = true;
  document.body.classList.add('busy');
  const buttons = [...document.querySelectorAll('button')];
  buttons.forEach((element) => { element.disabled = true; });
  if (message) status(message);
  try {
    await action();
  } catch (error) {
    status('未完成：' + error.message, 'error');
    if (!$('login').hidden) {
      $('login-error').textContent = error.message;
      $('login-error').hidden = false;
    }
    for (const [dialog, box] of [['editor', 'editor-error'], ['library-dialog', 'library-error']]) {
      if ($(dialog).open) {
        $(box).textContent = error.message;
        $(box).hidden = false;
      }
    }
  } finally {
    state.busy = false;
    document.body.classList.remove('busy');
    buttons.forEach((element) => { element.disabled = false; });
    $('refresh').disabled = !state.head;
  }
}

/* ---------------- 事件绑定 ---------------- */

$('open-site').href = siteBase;

$('connect').addEventListener('click', () => run(async () => {
  const token = $('token').value.trim();
  $('token').value = '';
  if (!token) throw new Error('请先粘贴访问令牌');
  await connect(token);
}, '正在连接 GitHub…'));

$('logout').addEventListener('click', () => {
  try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
  location.reload();
});

/* 点「刷新」不只是重读页面：先把本机同步催上来，再重新加载列表。
   本机开着时一分钟内会自动核对 main，所以这里等一下就能看到本地也更新了。 */
$('refresh').addEventListener('click', () => run(async () => {
  status('正在核对电脑端…');
  const note = await waitForLocalSync();
  await load();
  status(note, note.startsWith('电脑端已经跟上') ? 'ok' : 'warn');
}, '正在刷新…'));

$('search').addEventListener('input', (event) => {
  state.view.search = event.target.value;
  renderRows(allPaths());
});

$('filter').addEventListener('change', (event) => {
  state.view.filter = event.target.value;
  renderRows(allPaths());
});

$('new-note').addEventListener('click', () => {
  openEditor({ library: state.view.library, name: '', content: '', original: '' });
});

$('new-library').addEventListener('click', () => {
  $('library-name').value = '';
  $('library-error').hidden = true;
  $('library-dialog').showModal();
  $('library-name').focus();
});

$('upload').addEventListener('click', () => {
  if (!state.view.library) {
    status('先在左边选一个栏目，再上传文件', 'error');
    return;
  }
  $('file').click();
});

$('file').addEventListener('change', () => run(async () => {
  const chosen = [...$('file').files];
  $('file').value = '';
  if (!chosen.length) return;
  const changes = {};
  for (const file of chosen) {
    if (file.size > MAX_FILE) throw new Error(file.name + ' 超过 15 MB，GitHub 不接受');
    const path = LIBRARY + state.view.library + '/' + file.name;
    if (state.files.has(path) && !window.confirm('覆盖已有文件 ' + file.name + '？')) continue;
    changes[path] = new Uint8Array(await file.arrayBuffer());
  }
  const count = Object.keys(changes).length;
  if (!count) return;
  await commit(changes, 'Upload files from management page');
  status('已上传 ' + count + ' 个文件。', 'ok');
}, '正在上传…'));

$('editor-save').addEventListener('click', () => run(async () => {
  if (!editing) return;
  const content = $('editor-text').value;

  if (editing.path) {
    if (content === editing.original) {
      $('editor').close();
      status('内容没有变化，未提交。');
      return;
    }
    await commit({ [editing.path]: content }, 'Update note from management page');
    $('editor').close();
    return;
  }

  let name = $('editor-name').value.trim();
  if (!name) throw new Error('请填写文件名');
  if (!editing.library) throw new Error('先在左边选一个栏目，再新建笔记');
  if (!/\.md$/i.test(name)) name += '.md';
  const path = LIBRARY + editing.library + '/' + name;
  if (state.files.has(path)) throw new Error('这个文件已经存在：' + name);
  await commit({ [path]: content }, 'Add note from management page');
  $('editor').close();
}, '正在保存…'));

$('editor-cancel').addEventListener('click', () => {
  if (editing && !editing.path && $('editor-text').value.trim() && !window.confirm('放弃还没保存的内容？')) return;
  $('editor').close();
});

$('library-create').addEventListener('click', () => run(async () => {
  const name = $('library-name').value.trim();
  if (!name) throw new Error('请填写栏目名称');
  if (name.length > 100 || /[\\/<>:"|?*\x00-\x1f]/.test(name) || name.startsWith('.') || /[. ]$/.test(name)) {
    throw new Error('名称不能包含 \\ / : * ? " < > |，也不能以点或空格结尾');
  }
  if (state.dirs.has(LIBRARY + name + '/')) throw new Error('已经有同名栏目了');
  await commit({ [LIBRARY + name + '/.gitkeep']: '' }, 'Create library from management page');
  $('library-dialog').close();
  state.view.library = name;
  render();
}, '正在创建…'));

$('library-cancel').addEventListener('click', () => $('library-dialog').close());

/* ---------------- 启动 ---------------- */

(() => {
  $('open-site').href = siteBase;
  setInterval(poll, POLL_MS);
  let saved = '';
  try { saved = localStorage.getItem(TOKEN_KEY) || ''; } catch { saved = ''; }
  if (saved) run(() => connect(saved), '正在用已保存的授权连接…');
})();
