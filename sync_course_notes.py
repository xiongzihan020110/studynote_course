import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from urllib.parse import quote, unquote

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("--check", action="store_true")
parser.add_argument("--git", default="git")
args = parser.parse_args()
repo = Path(__file__).resolve().parent
source = args.source.resolve(strict=True)
published_folder = "马来西亚-数据科学硕士"
if source.name not in {published_folder, "Malaysia_Datascience"} or not source.is_dir():
    raise SystemExit("Please select the Malaysia_Datascience or 马来西亚-数据科学硕士 folder.")
dest = repo / "knowledge-base" / published_folder
group_keys = {"1023": "python", "1043": "writing", "1063": "statistics"}
pages = [repo / "index.html", repo / "knowledge-base/index.html"]
pattern = re.compile(r"(\bfiles=)(\[.*?\])(, prefix=)", re.S)
folder_pattern = re.compile(r"^( +const syncedFolders=)(\[.*\]);$", re.M)
env = dict(os.environ, GIT_TERMINAL_PROMPT="0", GCM_INTERACTIVE="never")

cover_pattern = re.compile(r"^( +const folderCovers=)(\{.*\});$", re.M)
cover_source = Path("D:/系统/桌面/codex/课件笔记网站/标签图")
cover_dir = repo / "assets/folder-covers"

def plan_covers(folders, previous):
    if not cover_source.is_dir():
        return previous, {}, []
    from PIL import Image, ImageOps, UnidentifiedImageError

    candidates = {}
    for path in sorted(cover_source.iterdir()):
        if path.name.casefold() == "avatar.png":
            continue
        if path.is_symlink() or not path.is_file() or path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        try:
            with Image.open(path) as image:
                landscape = ImageOps.exif_transpose(image)
                if landscape.width > landscape.height:
                    name = hashlib.sha256(path.name.encode("utf-8")).hexdigest()[:24] + ".jpg"
                    candidates[name] = path
        except (UnidentifiedImageError, OSError) as error:
            print(f"Skip cover {path.name}: {error}", file=sys.stderr)

    result = {folder: previous[folder] for folder in folders if previous.get(folder) in candidates}
    used = set(result.values())
    for folder in folders:
        if folder not in result and candidates:
            name = next((name for name in candidates if name not in used), None)
            if name is None:
                names = list(candidates)
                name = names[int(hashlib.sha256(folder.encode()).hexdigest(), 16) % len(names)]
            result[folder] = name
            used.add(name)
    updates = {}
    for name in used:
        target = cover_dir / name
        with Image.open(candidates[name]) as image:
            thumbnail = ImageOps.fit(ImageOps.exif_transpose(image).convert("RGB"), (720, 280))
            data = io.BytesIO()
            thumbnail.save(data, "JPEG", quality=80, optimize=True)
        if not target.is_file() or target.read_bytes() != data.getvalue():
            updates[target] = data.getvalue()
    stale = [path for path in cover_dir.glob("*.jpg") if re.fullmatch(r"[0-9a-f]{24}\.jpg", path.name) and path.name not in used]
    return result, updates, stale

def git(*command):
    result = subprocess.run(
        [args.git, "-c", f"safe.directory={repo.as_posix()}",
         "-c", "http.sslBackend=openssl", *command],
        cwd=repo, env=env, stdout=subprocess.PIPE, text=True, encoding="utf-8",
        errors="replace",
    )
    if result.returncode:
        print(f"git {command[0]} exited with code {result.returncode}.", file=sys.stderr)
        raise SystemExit(result.returncode)
    return result.stdout.strip()

def repair_index(entries):
    """Keep every entry both pages know about, so one page's stale list cannot
    drop a note that the other page (or the management page) just added."""
    merged = {}
    for page in pages:
        match = pattern.search(page.read_text(encoding="utf-8"))
        if not match:
            continue
        for entry in json.loads(match.group(2)):
            key = unquote(entry["path"])
            known = merged.get(key)
            if known is None or (entry.get("id") or 0) > (known.get("id") or 0):
                merged[key] = entry
    result = [merged.get(unquote(entry["path"])) or entry for entry in entries]
    seen = {unquote(entry["path"]) for entry in result}
    for key, entry in merged.items():
        if key not in seen:
            result.append(entry)
    return result

if not args.check:
    if git("status", "--porcelain"):
        raise SystemExit("The sync checkout has pending changes. Review them before retrying.")
    script = Path(__file__).resolve()
    running_version = script.read_bytes()
    git("pull", "--ff-only", "origin", "main")
    if script.read_bytes() != running_version:
        raise SystemExit(subprocess.call([sys.executable, *sys.argv]))

from online_sync import apply_online
online_received = apply_online(repo, source, published_folder, check=args.check)

home = pages[0].read_text(encoding="utf-8")
match = pattern.search(home)
if not match:
    raise SystemExit("Cannot find the website's note index.")
previous_entries = json.loads(match[2])
by_path = {unquote(item["path"]): item for item in previous_entries}
next_id = max((item["id"] for item in previous_entries), default=0) + 1
entries = []
folders = []
expected = set()
changes = []
for path in sorted(source.rglob("*")):
    relative = path.relative_to(source)
    marker = len(relative.parts) == 2 and relative.name == ".gitkeep" and not relative.parts[0].startswith(".")
    if any(part.startswith(".") for part in relative.parts) and not marker:
        continue
    if path.is_symlink() or getattr(path, "is_junction", lambda: False)() or not path.resolve().is_relative_to(source):
        continue
    if path.is_dir() and len(relative.parts) == 1:
        folders.append(relative.as_posix())
    if not path.is_file():
        continue
    if marker:
        target = dest / relative
        expected.add(target)
        if not target.is_file() or target.read_bytes() != path.read_bytes():
            changes.append((path, target))
        continue
    group = "other"
    if len(relative.parts) > 1:
        group = group_keys.get(relative.parts[0].split(" ", 1)[0], "other")
    target = dest / relative
    expected.add(target)
    index_path = (Path(published_folder) / relative).as_posix()
    existing = by_path.get(index_path)
    note_id = existing["id"] if existing else next_id
    entries.append({"id": note_id, "group": group, "title": relative.name,
                    "path": quote(index_path, safe="/~!*'()")})
    if not existing:
        next_id += 1
    original = path.read_bytes()
    previous = target.read_bytes() if target.is_file() else None
    if previous is not None and path.suffix.lower() == ".md":
        original = original.replace(b"\r\n", b"\n")
        previous = previous.replace(b"\r\n", b"\n")
    if previous != original:
        changes.append((path, target))

# The two HTML files under knowledge-base are site infrastructure.
protected = {repo / "knowledge-base/index.html", repo / "knowledge-base/python/index.html"}
tracked = git("-c", "core.quotepath=false", "ls-files", "-z", "--", "knowledge-base", "python-chapter-2.md")
stale = sorted(repo / name for name in tracked.split("\0")
               if name and repo / name not in expected | protected)

entries = repair_index(entries)
index = json.dumps(entries, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
folder_index = json.dumps(folders, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
old_covers = cover_pattern.search(home)
cover_map, cover_updates, cover_stale = plan_covers(folders, json.loads(old_covers[2]) if old_covers else {})
cover_index = json.dumps(cover_map, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
updates = {}
for page in pages:
    old = page.read_text(encoding="utf-8")
    new, count = pattern.subn(lambda m: m[1] + index + m[3], old, count=1)
    if count != 1:
        raise SystemExit(f"Cannot update the note index in {page.name}.")
    new, folder_count = folder_pattern.subn(lambda m: m[1] + folder_index + ";", new, count=1)
    if folder_count != 1:
        raise SystemExit(f"Cannot update the website's folder index in {page.name}.")
    new = cover_pattern.sub(lambda m: m[1] + cover_index + ";", new, count=1)
    if new != old:
        updates[page] = new

print(f"{len(changes)} content updates, {len(updates)} index updates, {len(stale)} removals.")
if cover_updates or cover_stale:
    print(f"{len(cover_updates)} cover updates, {len(cover_stale)} cover removals.")
for _, target in changes:
    print(target.relative_to(repo))
for target in stale:
    print(f"Remove: {target.relative_to(repo)}")
if args.check:
    raise SystemExit(0)

for target in stale + cover_stale:
    target.unlink()
for target, data in cover_updates.items():
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
for original, target in changes:
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(original, target)
for page, content in updates.items():
    page.write_text(content, encoding="utf-8", newline="\n")
if changes or updates or stale or cover_updates or cover_stale or online_received:
    git("add", "-A", "--", "knowledge-base", "index.html")
    if online_received:
        git("add", "--", "online-changes.json")
    if cover_updates or cover_stale:
        git("add", "-A", "--", "assets/folder-covers")
    if repo / "python-chapter-2.md" in stale:
        git("add", "-u", "--", "python-chapter-2.md")
    if git("diff", "--cached", "--name-only"):
        git("commit", "-m", "Sync public course notes")
if git("rev-list", "--count", "origin/main..HEAD") != "0":
    git("push", "origin", "HEAD:main")

# 本机同步心跳：网页端据 sync-status.json 判断桌面端是否已经跟上。
# 注意要记录"全部推送完成之后"的 HEAD：心跳文件本身会产生一个新提交，
# 如果记的是写心跳之前的 HEAD，网页端每次都会看到差一个提交，误报"待同步"。
try:
    import datetime
    old_status = repo / "sync-status.json"
    previous = json.loads(old_status.read_text(encoding="utf-8")) if old_status.exists() else {}
    now = datetime.datetime.now(datetime.timezone.utc).astimezone()
    status = {
        "commit": git("rev-parse", "HEAD"),
        "syncedAt": now.isoformat(timespec="seconds"),
        "files": len(entries),
        "source": source.name,
    }
    if previous.get("syncedAt") != status["syncedAt"]:
        old_status.write_text(json.dumps(status, ensure_ascii=False, indent=2) + "\n",
                              encoding="utf-8", newline="\n")
        git("add", "--", "sync-status.json")
        if git("diff", "--cached", "--name-only"):
            git("commit", "-m", "Record local sync heartbeat")
        if git("rev-list", "--count", "origin/main..HEAD") != "0":
            git("push", "origin", "HEAD:main")
except SystemExit:
    raise
except Exception as error:  # 心跳失败不影响已经完成的同步
    print(f"Skip sync heartbeat: {error}", file=sys.stderr)

