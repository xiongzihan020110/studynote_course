/* Obsidian 风格阅读功能（共享模块，index.html 与 knowledge-base/index.html 共用）
   依赖页面全局：files（索引数组）、prefix（站点前缀）、marked、DOMPurify */
(function(){
"use strict";

const imagePath=/\.(?:png|jpe?g|gif|webp|avif|svg|bmp|ico)$/i;
const BACKUP_PATTERN=/(\.(?:src\.)?sha256|\.(?:bak|tmp|backup|old|orig)$|~$)/i;

/* ---------------- 页面索引注入 ----------------
   页面把 files/prefix 声明在闭包里，obsidian.js 拿不到全局变量，
   必须由页面设置 window.ObsidianKitData={files,prefix}（见两个 index.html） */
const ctx={files:[],prefix:""};
function syncCtx(){
 const data=window.ObsidianKitData;
 if(data){ctx.files=data.files||[];ctx.prefix=data.prefix||"";}
 else if(typeof files!=="undefined"){ctx.files=files;ctx.prefix=prefix;}
}

/* ---------------- 索引工具 ---------------- */

function allNotes(){
 syncCtx();
 return ctx.files.filter(function(file){
  return /\.md$/i.test(file.path)&&!/^index\.html?$/i.test(file.title);
 });
}
function noteByPath(decodedPath){
 return allNotes().find(function(file){return decodeURIComponent(file.path)===decodedPath;})||null;
}
function decodePath(file){return decodeURIComponent(file.path);}

/* Obsidian 的双链解析：标题 / 相对路径 / 全路径 / [[#标题]]（本页），优先同目录 */
function resolveNote(target,notePath){
 const sharp=target.indexOf("#");
 let link=sharp>=0?target.slice(0,sharp):target;
 let heading=sharp>=0?target.slice(sharp+1):"";
 heading=heading.replace(/\\+$/,"").trim();
 link=link.trim().replace(/\\+$/,"").replace(/\.md$/i,"");
 if(!link){
  /* [[#标题]]：链接到当前笔记的标题 */
  return heading?{file:noteByPath(notePath),heading:heading}:null;
 }
 const noteFolder=notePath.slice(0,notePath.lastIndexOf("/")+1);
 const notes=allNotes();
 const matches=notes.filter(function(file){
  const path=decodePath(file);
  const base=path.slice(path.lastIndexOf("/")+1).replace(/\.md$/i,"");
  const rel=path.replace(/^[^/]+\//,"");
  return base===link||rel===link||path.endsWith("/"+link)||path===link;
 });
 const local=matches.filter(function(file){return decodePath(file).startsWith(noteFolder);});
 const best=local.length?local[0]:(matches.length===1?matches[0]:matches.find(function(file){return decodePath(file).startsWith(noteFolder.slice(0,noteFolder.indexOf("/")+1));})||matches[0]||null);
 return best?{file:best,heading:heading}:null;
}

/* ---------------- Markdown 渲染 ---------------- */

const escapeHtml=text=>String(text).replace(/[&<>"']/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
});

function findAttachment(name,noteFolder){
 syncCtx();
 const candidates=ctx.files.filter(function(file){
  const path=decodePath(file);
  return path===name||path.endsWith("/"+name);
 });
 const local=candidates.filter(function(file){return decodePath(file).startsWith(noteFolder);});
 const direct=candidates.find(function(file){return decodePath(file)===noteFolder+name;});
 return direct??(local.length===1?local[0]:candidates.length===1?candidates[0]:null);
}

/* Obsidian 的 YAML front matter：改成阅读器顶部“属性”面板显示，正文照常渲染 */
function renderProperties(yaml){
 const rows=[];
 const clean=function(v){return String(v).trim().replace(/^["']|["']$/g,"");};
 for(const raw of yaml.split(/\r?\n/)){
  if(!raw.trim())continue;
  const item=/^\s*-\s+(.*)$/.exec(raw);
  if(item&&rows.length){
   const last=rows[rows.length-1];
   if(!Array.isArray(last[1]))last[1]=last[1]?[last[1]]:[];
   last[1].push(clean(item[1]));
   continue;
  }
  const kv=/^([^:]{1,60}):\s*(.*)$/.exec(raw);
  if(!kv)continue;
  rows.push([clean(kv[1]),clean(kv[2])]);
 }
 const cell=function(v){
  if(Array.isArray(v))return v.map(cell).join("");
  const text=String(v==null?"":v).trim();
  if(!text)return '<span style="color:#9aa2b1">—</span>';
  const link=/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]$/.exec(text);
  if(link)return '<span class="ob-prop-link">'+escapeHtml(clean(link[2]||link[1]))+"</span>";
  const arr=/^\[(.*)\]$/.exec(text);
  if(arr&&arr[1].trim()&&!/^\[/.test(arr[1].trim()))return arr[1].split(",").map(function(x){return '<span class="ob-prop-chip">'+escapeHtml(clean(x))+"</span>";}).join("");
  if(/^#[^\s]+$/.test(text))return '<span class="ob-prop-chip">'+escapeHtml(text)+"</span>";
  return escapeHtml(text);
 };
 const body=rows.filter(function(r){return String(r[0]).length;}).map(function(r){
  return '<div class="ob-prop-row"><div class="ob-prop-key">'+escapeHtml(r[0])+'</div><div class="ob-prop-val">'+cell(r[1])+"</div></div>";
 }).join("");
 return body?'<div class="ob-prop-head">属性</div>'+body:"";
}

function renderMarkdown(markdown,note){
 syncCtx();
 const fm=/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(markdown);
 let propertiesHtml="";
 if(fm){propertiesHtml=renderProperties(fm[1]);markdown=markdown.slice(fm[0].length);}
 /* %% 注释 %% 在 Obsidian 里不显示 */
 markdown=markdown.replace(/%%[\s\S]*?%%/g,"");
 const notePath=decodeURIComponent(note.path);
 const noteFolder=notePath.slice(0,notePath.lastIndexOf("/")+1);
 const parser=new marked.Marked({extensions:[
  {
   name:"obsidianWiki",level:"inline",
   start(src){const i=src.indexOf("[[");return i<0?undefined:i;},
   tokenizer(src){
    const match=/^(!?)\[\[([^\]\r\n]+)\]\]/.exec(src);
    if(!match)return;
    const name=match[2].split("|")[0].trim();
    const sizeArg=(match[2].split("|")[1]||"").trim();
    if(match[1]==="!"){
     if(imagePath.test(name)){
      const attachment=findAttachment(name,noteFolder);
      if(attachment)return {type:"obsidianWiki",raw:match[0],kind:"image",path:attachment.path,width:sizeArg};
      return;
     }
     const resolved=resolveNote(name,notePath);
     if(!resolved)return {type:"obsidianWiki",raw:match[0],kind:"embed",target:name};
     return {type:"obsidianWiki",raw:match[0],kind:"embed",target:name,file:resolved.file};
    }
    const alias=(match[2].split("|")[1]||"").trim()||name.replace(/#.*$/,"").replace(/\.md$/i,"");
    const resolved=resolveNote(name,notePath);
    return {type:"obsidianWiki",raw:match[0],kind:"link",target:name,alias:alias,
     resolved:resolved?resolved.file:null,heading:resolved?resolved.heading:""};
   },
   renderer(token){
    if(token.kind==="image"){
     const img=document.createElement("img");
     img.src=new URL(ctx.prefix+token.path,location.href).href;
     img.alt="";img.loading="lazy";
     const size=/^(\d+)(?:x(\d+))?$/.exec(token.width||"");
     if(size){img.setAttribute("width",size[1]);if(size[2])img.setAttribute("height",size[2]);}
     return img.outerHTML;
    }
    if(token.kind==="embed"){
     if(!token.file)return `<span class="internal-link is-unresolved">${escapeHtml(token.target)}</span>`;
     return `<div class="obs-embed" data-embed-id="${token.file.id}" data-embed-path="${token.file.path}"></div>`;
    }
    if(!token.resolved)return `<span class="internal-link is-unresolved">${escapeHtml(token.alias)}</span>`;
    return `<a class="internal-link" href="#note-${token.resolved.id}" data-note-id="${token.resolved.id}"${token.heading?` data-heading="${escapeHtml(token.heading)}"`:""}>${escapeHtml(token.alias)}</a>`;
   }
  },
  {
   /* ==高亮== */
   name:"obsidianMark",level:"inline",
   start(src){const i=src.indexOf("==");return i<0?undefined:i;},
   tokenizer(src){
    const match=/^==(?=\S)([\s\S]*?\S)==/.exec(src);
    if(!match)return;
    return {type:"obsidianMark",raw:match[0],text:match[1]};
   },
   renderer(token){return "<mark>"+escapeHtml(token.text)+"</mark>";}
  },
  {
   /* #标签 */
   name:"obsidianTag",level:"inline",
   start(src){const i=src.indexOf("#");return i<0?undefined:i;},
   tokenizer(src){
    const match=/^#([\p{L}][\p{L}\p{N}_\/-]{0,39})/u.exec(src);
    if(!match)return;
    return {type:"obsidianTag",raw:match[0],text:match[1]};
   },
   renderer(token){return '<span class="ob-tag">#'+escapeHtml(token.text)+"</span>";}
  }
 ]});
 const fragment=DOMPurify.sanitize(parser.parse(escapeWikiPipesInTables(preprocessMath(preprocessCallouts(markdown)))),{USE_PROFILES:{html:true},RETURN_DOM_FRAGMENT:true});
 if(propertiesHtml){
  const holder=document.createElement("div");
  holder.className="ob-properties";
  holder.innerHTML=DOMPurify.sanitize(propertiesHtml,{USE_PROFILES:{html:true}});
  fragment.insertBefore(holder,fragment.firstChild);
 }
 for(const img of fragment.querySelectorAll("img[src]")){
  const src=img.getAttribute("src");
  if(!/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(src))img.src=new URL(src,new URL(ctx.prefix+note.path,location.href)).href;
 }
 for(const anchor of fragment.querySelectorAll("a[href]")){
  const href=anchor.getAttribute("href");
  if(href&&!/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(href)){
   anchor.href=new URL(href,new URL(ctx.prefix+note.path,location.href)).href;
  }
 }
 return fragment;
}

/* ---------------- 数学公式（KaTeX） ----------------
   预处理把 $...$ / $$...$$ 换成唯一占位符（避免 marked 与表格竖线破坏公式），
   DOM 建好后把占位符替换为 KaTeX 渲染结果；KaTeX 从 CDN 懒加载。 */

let mathSeq=0;
const mathMeta=new Map();   // key -> {display, tex}

function preprocessMath(markdown){
 return markdown
  .replace(/\$\$([\s\S]+?)\$\$/g,function(all,tex){
   const key="k"+(++mathSeq);
   mathMeta.set(key,{display:true,tex:tex.trim()});
   return "%%OBMATH-"+key+"%%";
  })
  .replace(/\$(?!\s)((?:[^$\n\\]|\\.)+?)(?!\s)\$/g,function(all,tex){
   const key="k"+(++mathSeq);
   mathMeta.set(key,{display:false,tex:tex});
   return "%%OBMATH-"+key+"%%";
  });
}

let katexPromise=null;
function loadKatex(){
 if(!katexPromise){
  katexPromise=new Promise(function(resolve,reject){
   const css=document.createElement("link");
   css.rel="stylesheet";
   css.href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";
   document.head.append(css);
   const script=document.createElement("script");
   script.src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";
   script.onload=function(){resolve(window.katex);};
   script.onerror=function(){reject(Error("katex load failed"));};
   document.head.append(script);
  }).catch(function(){katexPromise=null;return null;});
 }
 return katexPromise;
}

function renderMathNode(root){
 if(!window.katex)return false;
 let done=false;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
 const targets=[];
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  if(/%%OBMATH-\w+%%/.test(node.textContent))targets.push(node);
 }
 for(const node of targets){
  const parts=node.textContent.split(/(%%OBMATH-\w+%%)/);
  const frag=document.createDocumentFragment();
  let replaced=false;
  for(const part of parts){
   const match=/^%%OBMATH-(\w+)%%$/.exec(part);
   if(!match){frag.append(document.createTextNode(part));continue;}
   const meta=mathMeta.get(match[1]);
   if(!meta){frag.append(document.createTextNode(part));continue;}
   const holder=document.createElement(meta.display?"div":"span");
   holder.className=meta.display?"obs-math-block":"obs-math-inline";
   try{
    window.katex.render(meta.tex,holder,{displayMode:meta.display,throwOnError:false});
    replaced=true;
   }catch(e){
    holder.textContent=meta.tex;
   }
   frag.append(holder);
  }
  if(replaced){
   node.parentNode.replaceChild(frag,node);
   done=true;
  }
 }
 return done;
}

function applyMath(container){
 /* 必须在内容进入真实 DOM 之后调用（fragment append 后子节点会转移走） */
 if(!container)return Promise.resolve();
 if(window.katex){renderMathNode(container);return Promise.resolve();}
 return loadKatex().then(function(katex){
  if(katex){renderMathNode(container);return;}
  /* 加载失败：把占位符还原为公式原文 */
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT,null);
  const pending=[];
  for(let node=walker.nextNode();node;node=walker.nextNode()){
   if(/%%OBMATH-\w+%%/.test(node.textContent))pending.push(node);
  }
  for(const node of pending){
   node.textContent=node.textContent.replace(/%%OBMATH-(\w+)%%/g,function(all,key){
    const meta=mathMeta.get(key);
    return meta?(meta.display?"$$"+meta.tex+"$$":"$"+meta.tex+"$"):all;
   });
  }
 });
}

/* ---------------- 标注块（callout） ----------------
   预处理阶段把 "> [!type] 标题" 替换为唯一标记，正文保持原样渲染，
   之后在 DOM 里用标记重建 Obsidian 样式的标注块（保留双链、加粗等格式） */

let calloutSeq=0;
const calloutMeta={};      // key -> {type, fold, title}

function preprocessCallouts(markdown){
 return markdown.replace(/^([ \t]*>[ \t]*?)\[!(\w+)\]([+-]?)[ \t]*(.*)$/gm,function(all,g,type,fold,title){
  const key="k"+(++calloutSeq);
  calloutMeta[key]={type:type.toLowerCase(),fold:fold,title:title.trim()};
  return g+"%%OBCALLOUT-"+key+"%%";
 });
}

/* 表格里的 [[链接|别名]]：竖线会被当成单元格分隔符，转义为 \| 与 Obsidian 行为一致。
   源文件里可能已经是 \|（用户手动转义过），此时只补管道符、不要再叠一层反斜杠。 */
function escapeWikiPipesInTables(markdown){
 return markdown.replace(/^\|.*$/gm,function(line){
  let out="",inside=false;
  for(let i=0;i<line.length;i++){
   const ch=line[i];
   if(ch==="["&&line[i+1]==="["&&!inside){inside=true;out+="[[";i++;continue;}
   if(ch==="]"&&line[i+1]==="]"&&inside){inside=false;out+="]]";i++;continue;}
   if(ch==="|"&&inside){
    if(out.slice(-1)==="\\")out+="|";      /* 已是 \|，保持单个反斜杠 */
    else out+="\\|";
    continue;
   }
   out+=ch;
  }
  return out;
 });
}

/* ---------------- Obsidian 块级锚点（^wNNN） ----------------
   [[笔记#^w001]] 跳到某个块（列表项/段落）。渲染后扫描块级元素的尾部
   文本，把 ^id 摘出来记到 data-block-id 上，并从正文里隐藏。 */
const BLOCK_ID_RE=/\^([A-Za-z0-9][A-Za-z0-9-]*)\s*$/;
function assignBlockIds(root){
 for(const el of root.querySelectorAll("li, p")){
  if(el.dataset.blockId!==undefined)continue;
  let last=null,node=null;
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null);
  while((node=walker.nextNode()))if(node.nodeValue.trim())last=node;
  if(!last)continue;
  if(last.parentElement&&last.parentElement.closest("li,p")!==el)continue;
  const m=BLOCK_ID_RE.exec(last.nodeValue);
  if(!m)continue;
  el.dataset.blockId=m[1];
  last.nodeValue=last.nodeValue.slice(0,m.index).replace(/[ \t]+$/,"");
 }
}
function scrollToBlock(root,blockId){
 const el=root.querySelector('[data-block-id="'+CSS.escape(blockId)+'"]');
 if(el){el.style.scrollMarginTop="12px";el.scrollIntoView({block:"center"});}
 return !!el;
}

const CALLOUT_ICONS={
 pencil:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
 list:'<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
 flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
 warning:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 20h16a2 2 0 0 0 1.73-2Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
 danger:'<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
 bug:'<path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
 quote:'<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>'
};
const CALLOUT_ICON_BY_TYPE={
 note:"pencil",abstract:"list",summary:"list",tldr:"list",info:"info",todo:"info",
 tip:"flame",hint:"flame",important:"flame",success:"check",check:"check",done:"check",
 question:"help",help:"help",faq:"help",warning:"warning",caution:"warning",attention:"warning",
 failure:"danger",fail:"danger",missing:"danger",danger:"danger",error:"danger",bug:"bug",
 example:"list",quote:"quote",cite:"quote"
};

function iconSvg(key){
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
 svg.setAttribute("viewBox","0 0 24 24");
 svg.setAttribute("class","callout-icon");
 svg.setAttribute("aria-hidden","true");
 svg.innerHTML=CALLOUT_ICONS[key]||CALLOUT_ICONS.pencil;
 return svg;
}

function transformCallout(blockquote){
 const first=blockquote.firstElementChild;
 if(!first||first.tagName!=="P")return false;
 const leading=first.firstChild;
 const text=leading&&leading.nodeType===3?leading.textContent:"";
 const match=/^%%OBCALLOUT-(\w+)%%\s*/.exec(text);
 if(!match)return false;
 const meta=calloutMeta[match[1]]||{type:"note",fold:"",title:""};
 /* 截掉标记，其余文本（正文首行）保留为渲染好的内容 */
 leading.textContent=text.slice(match[0].length);

 const type=meta.type;
 const callout=document.createElement("div");
 callout.className="callout";
 callout.dataset.callout=type;
 const title=document.createElement("p");
 title.className="callout-title";
 title.append(iconSvg(CALLOUT_ICON_BY_TYPE[type]||"pencil"));
 const label=document.createElement("span");
 label.textContent=meta.title||type.charAt(0).toUpperCase()+type.slice(1);
 title.append(label);
 callout.append(title);

 const body=document.createElement("div");
 body.className="callout-body";
 while(first.nextSibling)body.append(first.nextSibling);
 if(!leading.textContent.trim()&&!first.childElementCount)first.remove();
 body.prepend(first);
 callout.append(body);
 if(meta.fold){
  callout.classList.add("is-foldable");
  if(meta.fold==="-")callout.classList.add("is-collapsed");
  title.addEventListener("click",function(){callout.classList.toggle("is-collapsed");});
 }
 blockquote.replaceWith(callout);
 return true;
}

/* ---------------- mermaid 图表 ---------------- */

let mermaidPromise=null;
function loadMermaid(){
 if(!mermaidPromise){
  mermaidPromise=Promise.resolve().then(function(){
   return import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs");
  }).then(function(mermaid){
   mermaid.default.initialize({startOnLoad:false,theme:"neutral",securityLevel:"loose",
    fontFamily:'Inter,"Microsoft YaHei",system-ui,sans-serif'});
   return mermaid.default;
  }).catch(function(error){
   mermaidPromise=null;
   throw error;
  });
 }
 return mermaidPromise;
}

function renderMermaidBlocks(root){
 const blocks=[];
 for(const code of root.querySelectorAll("pre > code.language-mermaid")){
  const holder=document.createElement("div");
  holder.className="obs-mermaid";
  holder.textContent=code.textContent;
  code.parentElement.replaceWith(holder);
  blocks.push(holder);
 }
 if(!blocks.length)return Promise.resolve();
 return loadMermaid().then(function(mermaid){
  return mermaid.run({nodes:blocks});
 }).catch(function(){/* 渲染失败保留源码块 */});
}

/* ---------------- 笔记文本缓存与反链 ---------------- */

const noteTexts=new Map();       // decoded path -> markdown
const outgoingMap=new Map();     // decoded path -> Set of decoded paths
let textsPromise=null;

function fetchText(file){
 syncCtx();
 return fetch(new URL(ctx.prefix+file.path,location.href).href,{cache:"no-cache"})
  .then(function(response){return response.ok?response.text():null;});
}

function loadAllNoteTexts(){
 if(textsPromise)return textsPromise;
 const notes=allNotes();
 let active=0,index=0;
 textsPromise=new Promise(function(resolve){
  function next(){
   while(active<12&&index<notes.length){
    const file=notes[index++];
    active++;
    fetchText(file).then(function(text){
     if(text!=null)noteTexts.set(decodePath(file),text);
    }).catch(function(){}).finally(function(){
     active--;
     if(index>=notes.length&&active===0)resolve(noteTexts);
     else next();
    });
   }
   if(index>=notes.length&&active===0)resolve(noteTexts);
  }
  next();
 });
 return textsPromise;
}

function linksOf(markdown,notePath){
 const targets=new Set();
 const re=/!?\[\[([^\]\r\n]+)\]\]/g;
 let match;
 while((match=re.exec(markdown))){
  try{
   const resolved=resolveNote(match[1],notePath);
   if(resolved&&resolved.file)targets.add(decodePath(resolved.file));
  }catch(e){/* 单条链接解析失败不影响整体 */}
 }
 return targets;
}

function backlinksOf(decodedPath){
 const result=[];
 for(const [path,text] of noteTexts){
  if(path===decodedPath)continue;
  if(!outgoingMap.has(path)){
   outgoingMap.set(path,linksOf(text,path));
  }
  if(outgoingMap.get(path).has(decodedPath)){
   const file=noteByPath(path);
   if(!file)continue;
   const lines=text.split(/\r?\n/);
   let snippet="";
   for(const line of lines){
    if(line.indexOf("[[")>=0&&resolveNote((/\[\[([^\]\r\n]+)\]\]/.exec(line)||[])[1]||"",path)){
     snippet=line.replace(/!?\[\[([^\]\r\n]+)(\|[^\]\r\n]+)?\]\]/g,function(all,target,alias){
      return alias?alias.slice(1):target.replace(/#.*$/,"");
     }).replace(/[#>*`]/g,"").trim();
     break;
    }
   }
   result.push({file:file,snippet:snippet.slice(0,140)});
  }
 }
 return result;
}

function buildBacklinks(reader,note,token){
 const section=document.createElement("section");
 section.className="backlinks";
 const heading=document.createElement("h2");
 heading.textContent="反向链接";
 const list=document.createElement("ul");
 section.append(heading,list);
 const current=decodeURIComponent(note.path);
 const links=backlinksOf(current);
 if(!links.length){
  const empty=document.createElement("p");
  empty.style.color="var(--muted)";
  empty.textContent="暂无其他笔记链接到这一页。";
  section.append(empty);
 }else{
  for(const item of links){
   const li=document.createElement("li");
   const anchor=document.createElement("a");
   anchor.className="internal-link";
   anchor.href="#note-"+item.file.id;
   anchor.dataset.noteId=item.file.id;
   anchor.textContent=item.file.title.replace(/\.md$/i,"");
   li.append(anchor);
   if(item.snippet){
    const context=document.createElement("p");
    context.className="backlink-context";
    context.textContent=item.snippet;
    li.append(context);
   }
   list.append(li);
  }
 }
 const existing=reader.querySelector(":scope > .backlinks");
 if(existing)existing.replaceWith(section);
 else reader.append(section);
 return token===renderToken;
}

/* ---------------- 嵌入笔记 ---------------- */

function fillEmbeds(root,depth,token){
 const embeds=root.querySelectorAll(".obs-embed[data-embed-id]:empty");
 if(!embeds.length)return Promise.resolve();
 const jobs=[];
 for(const holder of embeds){
  const file=allNotes().find(function(item){return String(item.id)===holder.dataset.embedId;});
  if(!file||depth>2)continue;
  jobs.push(fetchText(file).then(function(text){
   if(text==null||token!==renderToken)return;
   const inner=renderMarkdown(text,file);
   const title=document.createElement("div");
   title.className="obs-embed-title";
   title.textContent=file.title.replace(/\.md$/i,"");
   holder.append(title,inner);
   transformCallouts(holder);
   assignBlockIds(holder);
   applyMath(holder);
   return fillEmbeds(holder,depth+1,token);
  }));
 }
 return Promise.all(jobs).then(function(){});
}

function transformCallouts(root){
 for(const blockquote of Array.from(root.querySelectorAll("blockquote")))transformCallout(blockquote);
}

/* ---------------- 悬浮预览 ---------------- */

const popover={
 el:null,title:null,body:null,showTimer:null,hideTimer:null,currentId:null,
 ensure(){
  if(this.el)return;
  this.el=document.createElement("div");
  this.el.className="obs-popover";
  this.el.setAttribute("hidden","");
  this.title=document.createElement("div");
  this.title.className="obs-popover-title";
  this.body=document.createElement("div");
  this.body.className="obs-popover-body reader-embed-root";
  this.el.append(this.title,this.body);
  document.body.append(this.el);
  this.el.addEventListener("mouseenter",function(){popover.cancelHide();});
  this.el.addEventListener("mouseleave",function(){popover.hide();});
 },
 cancelShow(){if(this.showTimer){clearTimeout(this.showTimer);this.showTimer=null;}},
 cancelHide(){if(this.hideTimer){clearTimeout(this.hideTimer);this.hideTimer=null;}},
 showFor(anchor){
  syncCtx();
  const id=anchor.dataset.noteId;
  if(!id)return;
  const file=ctx.files.find(function(item){return String(item.id)===id;});
  if(!file)return;
  this.cancelShow();
  this.showTimer=setTimeout(function(){popover.open(file,anchor);},280);
 },
 open(file,anchor){
  this.ensure();
  this.cancelHide();
  this.currentId=file.id;
  this.lastAnchor=anchor||null;
  this.title.textContent=file.title.replace(/\.md$/i,"");
  this.body.replaceChildren();
  this.el.hidden=false;
  const rect=anchor.getBoundingClientRect();
  this.position(rect);
  const cached=noteTexts.get(decodePath(file));
  if(cached!=null){this.render(file,cached);return;}
  this.body.textContent="加载中…";
  const token=renderToken;
  const self=this;
  fetchText(file).then(function(text){
   if(text==null)throw Error();
   noteTexts.set(decodePath(file),text);
   if(token===renderToken)self.render(file,text);
  }).catch(function(){
   if(popover.currentId===file.id)popover.body.textContent="无法加载预览。";
  });
 },
 render(file,text){
  if(this.currentId!==file.id)return;
  const fragment=renderMarkdown(text,file);
  this.body.replaceChildren(fragment);
  transformCallouts(this.body);
  assignBlockIds(this.body);
  applyMath(this.body);
  renderMermaidBlocks(this.body);
  fillEmbeds(this.body,1,renderToken);
  /* 悬浮预览带上锚点时直接滚到对应标题/块 */
  const anchor=this.lastAnchor;
  if(anchor&&anchor.dataset.heading){
   const h=anchor.dataset.heading;
   const caret=h.lastIndexOf("^");
   const bid=caret>=0?h.slice(caret+1).replace(/[\\\s]+$/,""):"";
   if(bid)scrollToBlock(this.body,bid);
   else{
    const wanted=h.toLowerCase();
    for(const tag of ["h1","h2","h3","h4","h5","h6"]){
     let hit=null;
     for(const el of this.body.querySelectorAll(tag)){
      if((el.textContent||"").trim().toLowerCase()===wanted){hit=el;break;}
     }
     if(hit){this.body.scrollTop=hit.offsetTop-this.body.offsetTop;break;}
    }
   }
  }
  const rect=this.el.getBoundingClientRect();
  this.position({left:rect.left,top:rect.top,width:rect.width,bottom:rect.top+rect.height});
 },
 position(rect){
  const margin=14;
  const width=this.el.offsetWidth,height=Math.min(this.el.offsetHeight,520);
  let left=rect.left+rect.width/2-width/2;
  left=Math.max(margin,Math.min(left,window.innerWidth-width-margin));
  let top=rect.bottom+8;
  if(top+height>window.innerHeight-margin){
   top=Math.max(margin,rect.top-height-8);
  }
  this.el.style.left=left+"px";
  this.el.style.top=top+"px";
 },
 hide(){
  this.cancelShow();
  if(!this.el||this.el.hidden)return;
  this.hideTimer=setTimeout(function(){
   popover.el.hidden=true;popover.currentId=null;
  },160);
 }
};

let previewWired=false;
function attachPreview(){
 if(previewWired)return;
 previewWired=true;
 document.addEventListener("mouseover",function(event){
  const anchor=event.target.closest(".internal-link[data-note-id]");
  if(anchor&&anchor.closest(".reader"))popover.showFor(anchor);
 });
 document.addEventListener("mouseout",function(event){
  const anchor=event.target.closest(".internal-link[data-note-id]");
  if(anchor&&anchor.closest(".reader"))popover.hide();
 });
 document.addEventListener("click",function(event){
  const anchor=event.target.closest(".internal-link[data-note-id]");
  if(!anchor)return;
  popover.el&&popover.hide();
  if(anchor.dataset.heading){
   pendingHeading=anchor.dataset.heading;
   if(location.hash===anchor.getAttribute("href")){
    const reader=anchor.closest(".reader")||document.querySelector(".reader");
    if(reader)scrollToHeading(reader);
   }
  }
 });
 window.addEventListener("scroll",function(){popover.hide();},{passive:true});
}

/* ---------------- 标题锚点跳转 ---------------- */

let pendingHeading="";
function scrollToHeading(root){
 if(!pendingHeading)return;
 /* 块级锚点：[[笔记#^w001]] 形式，按 data-block-id 定位 */
 const caret=pendingHeading.lastIndexOf("^");
 let blockId=caret>=0?pendingHeading.slice(caret+1):"";
 blockId=blockId.replace(/[\\\s]+$/,"");
 if(blockId){pendingHeading="";scrollToBlock(root,blockId);return;}
 const wanted=pendingHeading.toLowerCase();
 pendingHeading="";
 for(const tag of ["h1","h2","h3","h4","h5","h6"]){
  for(const el of root.querySelectorAll(tag)){
   if((el.textContent||"").trim().toLowerCase()===wanted){
    el.scrollIntoView({block:"start"});
    el.style.scrollMarginTop="12px";
    return;
   }
  }
 }
}

/* ---------------- 对外接口 ---------------- */

let renderToken=0;
/* 宽表格加一层横向滚动容器，避免把整页撑破 */
function wrapTables(reader){
 for(const table of reader.querySelectorAll("table")){
  const parent=table.parentElement;
  if(parent&&parent.classList&&parent.classList.contains("ob-table-wrap"))continue;
  const wrap=document.createElement("div");
  wrap.className="ob-table-wrap";
  parent.insertBefore(wrap,table);
  wrap.appendChild(table);
 }
}

function enhance(reader,note){
 const token=++renderToken;
 transformCallouts(reader);
 assignBlockIds(reader);
 applyMath(reader);
 fillEmbeds(reader,1,token);
 renderMermaidBlocks(reader);
 wrapTables(reader);
 attachPreview();
 loadAllNoteTexts().then(function(){
  if(token===renderToken)buildBacklinks(reader,note,token);
 }).catch(function(){});
 setTimeout(function(){if(token===renderToken)scrollToHeading(reader);},60);
 return token;
}

window.ObsidianKit={
 renderMarkdown:renderMarkdown,
 enhance:enhance,
 setIndex:function(files,prefix){window.ObsidianKitData={files:files,prefix:prefix};syncCtx();},
 isBackup:function(file){return BACKUP_PATTERN.test(file.title)||BACKUP_PATTERN.test(decodeURIComponent(file.path));},
 badgeType:function(name){
  const base=String(name).toLowerCase();
  if(/\.md$/.test(base))return "md";
  if(/\.pdf$/.test(base))return "pdf";
  if(imagePath.test(base))return "img";
  if(/\.(?:zip|7z|rar)$/.test(base))return "zip";
  if(/\.(?:xlsx?|csv)$/.test(base))return "xls";
  if(/\.(?:docx?|pptx?|key|pages|numbers)$/.test(base))return "doc";
  if(/\.(?:mp4|mov|webm|mp3|m4a|wav)$/.test(base))return "media";
  return "file";
 },
 loadAllNoteTexts:loadAllNoteTexts,
 backlinksOf:backlinksOf,
 resolveNote:function(target,notePath){const r=resolveNote(target,notePath);return r?r.file:null;},
 _internal:{popover:popover,transformCallouts:transformCallouts,renderMermaidBlocks:renderMermaidBlocks,noteTexts:noteTexts,linksOf:linksOf,renderToken:function(){return renderToken;}}
};
})();
