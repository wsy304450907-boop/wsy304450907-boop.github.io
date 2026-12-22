/* 深蓝档案 · 02 — 前端单页应用（原生 ES 模块，无外部依赖） */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const main = $("#main");
const header = $("#siteHeader");
const footer = $("#siteFooter");
const lightbox = $("#lightbox");
const lbMedia = $("#lbMedia");
const lbInfo = $("#lbInfo");
const searchPanel = $("#searchPanel");
const searchInput = $("#searchInput");
const searchResults = $("#searchResults");

const S = { overview: null, docsTree: null, about: null, wfList: null, routeToken: 0, toastTimer: null };
const LB = { open: false, list: [], index: 0, cache: new Map(), currentId: null, returnUrl: "/", seq: 0 };
let W = { coll: "all", q: "", sort: "curated", items: [], total: 0, loading: false, done: false, token: 0 };

const ICONS = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 20h14"/></svg>',
  external: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5h5v5M19 5l-8 8M11 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8.5 5.8v12.4a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1l-9.6-6.2a.6.6 0 0 0-.92.5Z"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15V5.5A1.5 1.5 0 0 1 6.5 4H15"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/></svg>',
  warn: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4.5M12 17.4v.1"/></svg>',
  whale: '<svg viewBox="0 0 40 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19c5 0 7-4 12-4 4 0 5 3 9 3 3 0 5-2 8-5"/><path d="M11 15c-1-5 2-9 6-10 1 4-1 8-4 10"/><path d="M24 22c2 3 6 5 11 4-2-2-3-4-3-6"/><path d="M8 25c6 2 13 1 19-2"/></svg>',
};

/* ---------------- 基础工具 ---------------- */
/* 本地动态版 与 公开静态版（GitHub Pages）共用的媒体地址 */
const IS_STATIC = window.__STATIC__ === true || (location.protocol !== "file:" && !/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname));
function thumbUrl(id, h) {
  const tall = (h === "hero" || Number(h) >= 1000) ? 1100 : 520;
  return IS_STATIC ? `/media/thumb/${id}_${tall}.webp` : `/media/thumb/${id}?h=${h}`;
}
function fullUrl(id, isVideo) { return IS_STATIC ? `/media/full/${id}.${isVideo ? "mp4" : "webp"}` : `/media/full/${id}`; }
function dlUrl(id, isVideo) { return IS_STATIC ? fullUrl(id, isVideo) : `/media/raw/${id}`; }
const ATMOS = '<div class="atmos" aria-hidden="true"><span></span><span></span></div>';
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function pad(n) { return String(n).padStart(2, "0"); }
function fmtDate(ts) { const d = new Date(ts * 1000); return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`; }
function fmtShort(ts) { const d = new Date(ts * 1000); return `${pad(d.getMonth() + 1)}.${pad(d.getDate())}`; }
function fmtTime(ts) { const d = new Date(ts * 1000); return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function fmtSize(n) {
  if (n == null) return "";
  if (n < 1024) return n + " B";
  if (n < 1048576) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + " KB";
  if (n < 1073741824) return (n / 1048576).toFixed(1) + " MB";
  return (n / 1073741824).toFixed(2) + " GB";
}
function fmtNum(n) { return Number(n || 0).toLocaleString("zh-CN"); }
function fmtCount(n) { return n >= 10000 ? (n / 10000).toFixed(1) + " 万" : fmtNum(n); }

const STATIC_CACHE = new Map();
async function loadStatic(name) {
  if (STATIC_CACHE.has(name)) return STATIC_CACHE.get(name);
  const res = await fetch("/data/" + name);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const j = await res.json();
  STATIC_CACHE.set(name, j);
  return j;
}
/* 公开静态版：把 /api/* 映射到导出时写好的 /data/*.json，并在浏览器里复刻筛选 / 排序 / 搜索 */
async function staticApi(path) {
  const u = new URL(path, location.origin);
  const p = u.pathname, qs = u.searchParams;
  if (p === "/api/overview") return loadStatic("overview.json");
  if (p === "/api/krea") return loadStatic("krea.json");
  if (p === "/api/docs") return loadStatic("docs.json");
  if (p === "/api/about") return loadStatic("about.json");
  if (p === "/api/workflows") return loadStatic("workflows.json");
  if (p === "/api/rescan") return loadStatic("overview.json");
  let m;
  if ((m = p.match(/^\/api\/work\/([^/]+)$/))) return loadStatic(`work/${m[1]}.json`);
  if ((m = p.match(/^\/api\/workflow\/([^/]+)$/))) return loadStatic(`workflow/${m[1]}.json`);
  if ((m = p.match(/^\/api\/doc\/([^/]+)$/))) {
    const d = await loadStatic(`doc/${m[1]}.json`);
    const fmt = qs.get("fmt") || "";
    const v = (fmt && d.variants[fmt]) || d.variants[d.order[0]];
    return Object.assign({}, d.base, v, { variants: d.base.variants });
  }
  if (p === "/api/works") {
    const all = await loadStatic("works-all.json");
    const coll = qs.get("coll") || "all";
    const model = qs.get("model") || "all";
    const variant = qs.get("variant") || "all";
    const group = qs.get("group") || "all";
    const q = (qs.get("q") || "").trim().toLowerCase();
    const sort = qs.get("sort") || "curated";
    const offset = parseInt(qs.get("offset") || "0", 10) || 0;
    const limit = parseInt(qs.get("limit") || "48", 10) || 48;
    let items = coll === "all" ? all.slice() : all.filter((x) => x.coll === coll);
    if (model !== "all") items = items.filter((x) => x.modelKey === model);
    if (variant !== "all") items = items.filter((x) => x.modelVariant === variant);
    if (group !== "all") items = items.filter((x) => x.finalGroup === group);
    if (q) items = items.filter((x) => [x.title, x.file, x.collName, x.series, x.model, x.modelRaw, x.finalGroupName].some((v) => (v || "").toLowerCase().includes(q)));
    if (sort === "new") items.sort((a, b) => b.mtime - a.mtime);
    else if (sort === "old") items.sort((a, b) => a.mtime - b.mtime);
    else if (sort === "name") items.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "zh-CN"));
    else if (coll === "final") {
      const ov = await loadStatic("overview.json");
      const picks = ((ov.finishedZone || {}).picks || []).map((x) => x.title);
      items.sort((a, b) => {
        const ia = picks.indexOf(a.title), ib = picks.indexOf(b.title);
        return (ia < 0 ? 9999 : ia) - (ib < 0 ? 9999 : ib);
      });
    }
    return { total: items.length, offset, limit, items: items.slice(offset, offset + limit) };
  }
  if (p === "/api/search") {
    const q = (qs.get("q") || "").trim().toLowerCase();
    if (!q) return { works: [], docs: [] };
    const idx = await loadStatic("search-index.json");
    const works = idx.works.filter((w) => [w.title, w.file, w.collName, w.model, w.modelKey, w.modelRaw, w.finalGroupName].some((v) => (v || "").toLowerCase().includes(q))).slice(0, 24);
    const titleHits = [], bodyHits = [];
    for (const d of idx.docs) {
      if ((d.title || "").toLowerCase().includes(q)) {
        titleHits.push({ id: d.id, title: d.title, course: d.course, area: d.area, snippet: (d.abstract || "").slice(0, 120), where: "标题" });
        continue;
      }
      const ft = d.text || "";
      const at = ft.toLowerCase().indexOf(q);
      if (at >= 0) {
        let snip = ft.slice(Math.max(0, at - 30), at + 90)
          .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
          .replace(/[#*`>|~]+/g, " ")
          .replace(/\$\$?[\s\S]*?\$\$?/g, " ")
          .replace(/\s+/g, " ").trim();
        bodyHits.push({ id: d.id, title: d.title, course: d.course, area: d.area, snippet: snip, where: "正文" });
      }
    }
    return { works, docs: titleHits.concat(bodyHits).slice(0, 24) };
  }
  throw new Error("静态公开版没有这个接口：" + p);
}
async function api(path, opts) {
  if (IS_STATIC) return staticApi(path);
  const res = await fetch(path, opts);
  if (!res.ok) {
    let msg = "HTTP " + res.status;
    try { const j = await res.json(); if (j && j.error) msg = j.error; } catch (e) { /* ignore */ }
    throw new Error(msg);
  }
  return res.json();
}

async function getOverview(force) {
  if (!S.overview || force) S.overview = await api("/api/overview");
  return S.overview;
}
async function getDocs() {
  if (!S.docsTree) S.docsTree = await api("/api/docs");
  return S.docsTree;
}
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(S.toastTimer);
  S.toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch (e) { /* fall through */ }
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy"); ta.remove(); return ok;
  } catch (e) { return false; }
}

/* ---------------- 顶栏 / 页脚 ---------------- */
function setActiveNav(key) {
  $$(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
}

function renderFooter() {
  const ov = S.overview;
  if (!ov) return;
  footer.innerHTML = `<div class="footer-inner">
    <span class="footer-brand">${ICONS.whale}深蓝档案 · 02</span>
    <span class="footer-note"><i></i>${IS_STATIC ? "公开档案 · 可被搜索引擎收录" : "本地只读挂载 · 仅本机 127.0.0.1 可访问"}</span>
    <span class="footer-meta">
      <span>${IS_STATIC ? "公开快照" : "最近挂载"} ${esc(fmtTime(ov.updated))}</span>
      ${IS_STATIC ? `<a class="rescan-btn" href="https://github.com/wsy304450907-boop/wsy304450907-boop.github.io" target="_blank" rel="noopener">GitHub 仓库 ↗</a>` : `<button class="rescan-btn" id="rescanBtn" type="button" title="重新扫描作品、文档与工作流目录">${ICONS.refresh}重新挂载</button>`}
    </span>
  </div>`;
  const rb = $("#rescanBtn"); if (rb) rb.addEventListener("click", rescan);
}

async function rescan() {
  const btn = $("#rollRescanBtn") || $("#rescanBtn");
  if (!btn || btn.classList.contains("busy")) return;
  btn.classList.add("busy");
  try {
    const ov = await api("/api/rescan", { method: "POST" });
    S.overview = ov; S.docsTree = null; S.about = null; S.wfList = null;
    W.token++; // 作废正在进行的作品请求
    renderFooter();
    toast("重新挂载完成：" + ov.stats.works + " 幅图像 · " + ov.stats.docs + " 篇资料 · " + ov.stats.workflows + " 套工作流");
    await handleRoute();
  } catch (e) {
    toast("重新挂载失败：" + e.message);
    btn.classList.remove("busy");
  }
}

/* ---------------- 路由 ---------------- */
function navigate(url, replace = false) {
  if (replace) history.replaceState({}, "", url);
  else history.pushState({}, "", url);
  handleRoute();
}

function closeLightbox(push = true) {
  if (!LB.open) return;
  const wasDeepLink = location.pathname.startsWith("/work/");
  LB.open = false;
  LB.currentId = null;
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  delete document.body.dataset.lb;
  lbMedia.innerHTML = "";
  lbInfo.innerHTML = "";
  if (push) {
    history.replaceState({}, "", LB.returnUrl);
    if (wasDeepLink && /#gallery$/.test(LB.returnUrl)) {
      const g = document.getElementById("frame-gallery");
      if (g) { g.scrollIntoView({ block: "start", behavior: REDUCED ? "auto" : "smooth" }); requestFX(); }
    }
  }
}

async function handleRoute() {
  const token = ++S.routeToken;
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const qs = new URLSearchParams(location.search);
  const ov = await getOverview().catch(() => null);
  if (token !== S.routeToken) return;
  if (ov) renderFooter();
  if (LB.open) closeLightbox(false);
  closeSearch();
  document.body.classList.remove("is-home", "is-krea", "has-rail");
  delete document.body.dataset.kscene;
  delete document.body.dataset.atmo;
  const railOld = $("#sceneRail"); if (railOld) railOld.remove();
  S.scenes = []; S.activeScene = null;
  let m;
  if (path === "/") {
    document.body.dataset.theme = "deep";
    document.body.classList.add("is-home");
    setActiveNav("home");
    await renderHomeV2(token);
  } else if (path === "/krea2") {
    document.body.dataset.theme = "deep";
    document.body.classList.add("is-krea");
    setActiveNav("gallery");
    await renderKrea(token);
  } else if (path === "/works") {
    if (qs.get("coll")) {
      const p = new URLSearchParams(); if (qs.get("q")) p.set("q", qs.get("q")); if (qs.get("sort")) p.set("sort", qs.get("sort"));
      history.replaceState({}, "", "/album/" + encodeURIComponent(qs.get("coll")) + (p.toString() ? "?" + p.toString() : ""));
      return handleRoute();
    }
    document.body.dataset.theme = "deep";
    setActiveNav("gallery");
    await renderGallery(token);
  } else if ((m = path.match(/^\/album\/([^/]+)$/))) {
    document.body.dataset.theme = "deep";
    setActiveNav("gallery");
    await renderAlbum(token, decodeURIComponent(m[1]), qs);
  } else if ((m = path.match(/^\/work\/([^/]+)$/))) {
    document.body.dataset.theme = "deep";
    setActiveNav("gallery");
    try {
      const item = await api("/api/work/" + encodeURIComponent(m[1]));
      if (token !== S.routeToken) return;
      // 深链与站内搜索都落在画廊子界面：画廊在灯箱背后，关掉灯箱就回到画廊。
      await renderGallery(token);
      if (token !== S.routeToken) return;
      const fz = ROLL.ov && ROLL.ov.finishedZone;
      const inFinal = !!(fz && item.coll === fz.collection);
      if (inFinal) { await setRollZone("final", { updateUrl: false, scroll: false }); if (token !== S.routeToken) return; }
      let list = ROLL.items.slice();
      try { list = await rollContextForItem(item); } catch (e) { list = [item].concat(list); }
      if (token !== S.routeToken) return;
      openLightbox(item.id, list, false, inFinal ? "/works?zone=final" : "/works");
    } catch (e) {
      if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox("没有找到这张作品：" + e.message, false)}</div>`;
    }
  } else if (path === "/reading") {
    document.body.dataset.theme = "deep";
    setActiveNav("reading");
    await renderReading(token);
  } else if ((m = path.match(/^\/course\/([^/]+)$/))) {
    document.body.dataset.theme = "deep";
    await renderCourse(token, decodeURIComponent(m[1]));
  } else if (path === "/studio") {
    document.body.dataset.theme = "deep";
    setActiveNav("studio");
    await renderStudio(token);
  } else if (path === "/about") {
    document.body.dataset.theme = "deep";
    setActiveNav("about");
    await renderAbout(token);
  } else if ((m = path.match(/^\/read\/([^/]+)$/))) {
    document.body.dataset.theme = "paper";
    setActiveNav("reading");
    let did = m[1];
    try {
      const ov = await getOverview();
      const alias = (ov.docAliases || {})[did];
      if (alias) {
        did = alias;
        history.replaceState({}, "", "/read/" + encodeURIComponent(alias) + (location.search || ""));
      }
    } catch (e) { /* 没有别名表时按原 id 读取 */ }
    if (token !== S.routeToken) return;
    await renderReader(token, did, qs);
  } else if ((m = path.match(/^\/flow\/([^/]+)$/))) {
    document.body.dataset.theme = "deep";
    setActiveNav("studio");
    await renderFlow(token, m[1]);
  } else {
    document.body.dataset.theme = "deep";
    setActiveNav("");
    main.dataset.view = "notfound";
    document.title = "走错路了 · 深蓝档案";
    main.innerHTML = `<section class="page-head"><div><h1 class="page-title display">走错路了</h1><p class="lede page-lede">这一页不在档案室里，可能是链接写错了，或者那份资料已经搬走。</p></div></section>
      <div class="page-body"><div class="state-box"><strong>这里什么都没有</strong>从首页重新逛逛吧。<br><a class="btn btn-primary" href="/" data-link style="margin-top:22px">回到首页</a></div></div>`;
  }
  if (token === S.routeToken) {
    const hashId = location.hash && location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : "";
    const hashTarget = hashId === "gallery" ? "frame-gallery" : hashId;
    const hashEl = hashTarget ? document.getElementById(hashTarget) : null;
    if (hashEl) hashEl.scrollIntoView({ block: "start", behavior: "auto" });
    else window.scrollTo(0, 0);
    initSceneUI();
    requestFX();
    observeReveals();
  }
}

function errorBox(msg, retry = true) {
  return `<div class="state-box"><strong>没能取到这一份资料</strong>${esc(msg || "未知错误")}${retry ? `<br><button class="btn-small" type="button" data-retry>${ICONS.refresh}再试一次</button>` : ""}</div>`;
}

/* ---------------- 首页 ---------------- */
const ISOBARS = `<svg class="isobars" viewBox="0 0 900 900" aria-hidden="true">
  <g transform="rotate(-17 460 450)">
    <ellipse class="iso iso-a" cx="460" cy="450" rx="118" ry="82"/>
    <ellipse class="iso iso-b" cx="460" cy="450" rx="192" ry="134"/>
    <ellipse class="iso iso-dash iso-a" cx="460" cy="450" rx="272" ry="190"/>
    <ellipse class="iso iso-b" cx="460" cy="450" rx="358" ry="250"/>
    <ellipse class="iso iso-dash iso-b" cx="460" cy="450" rx="446" ry="312"/>
    <ellipse class="iso iso-warm" cx="460" cy="450" rx="536" ry="376"/>
    <ellipse class="iso iso-dash iso-a" cx="460" cy="450" rx="630" ry="442"/>
  </g>
  <g transform="rotate(24 700 300)" opacity=".55">
    <ellipse class="iso iso-b" cx="700" cy="300" rx="74" ry="46"/>
    <ellipse class="iso iso-dash iso-a" cx="700" cy="300" rx="130" ry="82"/>
    <ellipse class="iso iso-a" cx="700" cy="300" rx="196" ry="122"/>
  </g>
</svg>`;

async function renderHome(token) {
  main.dataset.view = "home";
  document.title = "深蓝档案 · 02";
  let ov;
  try { ov = await getOverview(); } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const st = ov.stats;
  const hero = ov.hero;
  const picks = ov.picks || [];
  const comic = picks.find((p) => p.title.includes("四格漫画")) || picks[0];
  const studyDocs = ov.areas.filter((a) => ["学习", "课业"].includes(a.name)).reduce((n, a) => n + a.courses.reduce((k, c) => k + c.count, 0), 0);
  const studyCourses = ov.areas.filter((a) => ["学习", "课业"].includes(a.name)).reduce((n, a) => n + a.courses.length, 0);
  const studioArea = ov.areas.find((a) => a.name === "工坊");
  const studioDocs = studioArea ? studioArea.courses.reduce((k, c) => k + c.count, 0) : 0;
  const profileDocs = (ov.areas.find((a) => a.name === "人物") || { courses: [] }).courses.reduce((k, c) => k + c.count, 0);
  const collecTags = ov.collections.filter((c) => c.kind === "image").map((c) => `<span>${esc(c.name)}</span>`).join("");
  const studyTags = ov.areas.filter((a) => ["学习", "课业"].includes(a.name)).flatMap((a) => a.courses).map((c) => `<span>${esc(c.name)}</span>`).join("");
  const studioTags = ["工作流", "技法档案", "提示词库", "工程档案", "训练配置"].map((t) => `<span>${esc(t)}</span>`).join("");

  main.innerHTML = `
  ${ATMOS}
  <section class="hero" data-scene-id="home-hero" data-scene-label="深蓝" data-atmo="deep">
    <div class="hero-copy">
      <h1 class="hero-title"><span class="ht-line">深蓝</span><span class="ht-line">档案</span></h1>
      <div class="hero-rule"></div>
      <p class="hero-lede"><strong style="color:var(--ink);font-weight:600">02</strong> 的个人档案室。02 学大气科学，也画 AI 画稿；住在 DSH 里的大肥鱼是她的 AI 搭档，页面就是大肥鱼整理的。方程、笔记、画稿与配置，都从各自的目录直接挂到这里。</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/works" data-link>翻看画稿 ${ICONS.arrow}</a>
        <a class="btn btn-ghost" href="/reading" data-link>进入学习区</a>
      </div>
      <dl class="ledger">
        <div class="ledger-item"><dd>${fmtNum(st.works)}</dd><dt>幅图像</dt></div>
        <div class="ledger-item"><dd>${fmtNum(st.docs)}</dd><dt>篇资料</dt></div>
        <div class="ledger-item"><dd>${st.workflows}</dd><dt>套工作流</dt></div>
      </dl>
    </div>
    <div class="hero-art">
      ${ISOBARS}
      ${hero ? `<figure class="poster">
        <img src="${thumbUrl(hero.id, "hero")}" alt="${esc(ov.heroAlt || hero.title)}" width="1344" height="1824">
        <figcaption><span>${esc(ov.heroAlt || hero.title)}</span><span class="p-no">PLATE 01</span></figcaption>
      </figure>` : ""}
      ${comic ? `<button class="poster-small" type="button" data-home-work="${comic.id}" aria-label="打开 ${esc(comic.title)}">
        <img src="${thumbUrl(comic.id, "520")}" alt="${esc(comic.title)}" loading="lazy">
        <figcaption>四格漫画 · 遗忘与延续</figcaption>
      </button>` : ""}
      <span class="hero-note">DEEP BLUE ARCHIVE — FIELD NOTES OF 02</span>
    </div>
  </section>

  <section class="home-section reveal" aria-labelledby="picksTitle" data-scene-id="home-picks" data-scene-label="定稿" data-atmo="warm">
    <div class="section-head">
      <div>
        <h2 class="section-title" id="picksTitle">从定稿开始看</h2>
        <p class="section-desc">先是四格漫画里的告别，再是咖啡厅里端杯子的那一下、海边的黄昏、落了雪的街和图书馆。往右滑，整面墙还有一千多张。</p>
      </div>
      <div class="strip-arrows">
        <button class="round-btn" type="button" id="stripPrev" aria-label="向左翻">${ICONS.back}</button>
        <button class="round-btn" type="button" id="stripNext" aria-label="向右翻">${ICONS.arrow}</button>
      </div>
    </div>
    <div class="filmstrip" id="filmstrip" tabindex="0" aria-label="精选画稿横向列表">
      ${picks.map((p) => `<button class="film" type="button" data-home-work="${p.id}" aria-label="查看 ${esc(p.title)}">
        <img src="${thumbUrl(p.id, "520")}" alt="${esc(p.title)}" loading="lazy">
        <span class="film-cap"><span class="f-title">${esc(p.title.replace(/^大肥鱼-/, ""))}</span><span class="f-meta">${esc(p.collName || "")}</span></span>
      </button>`).join("")}
    </div>
  </section>

  ${ov.showcase && ov.showcase.heroId ? `<section class="home-section reveal krea-teaser-wrap" aria-labelledby="kreaTeaserTitle" data-scene-id="home-krea" data-scene-label="移步换景" data-atmo="cyan">
    <a class="krea-teaser" href="/${esc(ov.showcase.route || "krea2")}" data-link data-film data-film-label="走进移步换景">
      <img class="kt-bg" src="${thumbUrl(ov.showcase.heroId, "1100")}" alt="" loading="lazy" decoding="async">
      <span class="kt-shade"></span>
      <span class="kt-copy">
        <span class="kt-kicker">${esc(ov.showcase.kicker || "KREA 2")} · 新展墙</span>
        <span class="kt-title" id="kreaTeaserTitle">${esc(ov.showcase.title || "移步换景")}</span>
        <span class="kt-sub">${esc(ov.showcase.tagline || "")} · ${ov.showcase.count} 张 Krea 2 画作：海岸的日光、二十四张海报、十幕 Mood 与巨构——随滚轮一景一景走过去。</span>
        <span class="kt-cta">走进展墙 ${ICONS.arrow}</span>
      </span>
      <span class="kt-side" aria-hidden="true"><i></i><span>SCROLL TO WANDER</span></span>
    </a>
  </section>` : ""}

  <section class="home-section reveal" aria-labelledby="roomsTitle" data-scene-id="home-rooms" data-scene-label="四间屋子" data-atmo="deep">
    <div class="section-head">
      <div>
        <h2 class="section-title" id="roomsTitle">四间屋子，一条回廊</h2>
        <p class="section-desc">每一间都直接挂着本机原目录。新图落盘、新笔记保存，不用搬家，重新挂载或稍等片刻就会出现在这里。</p>
      </div>
    </div>
    <div class="rooms">
      <a class="room" href="/works" data-link data-film>
        <span class="room-tag">WORKS</span>
        <div class="room-body">
          <h3 class="room-title">画稿</h3>
          <p class="room-desc">八只抽屉按落盘位置分好：定稿、表情差分、SD 直出、厚涂探索、画风终选、Krea 2、LoRA 预览、生成实验。点开任意一张，能看见它内嵌的提示词与采样参数。</p>
          <div class="room-tags">${collecTags}</div>
        </div>
        <div class="room-side"><div class="room-count"><b>${fmtNum(st.works)}</b><span>幅图像 · ${st.videos} 段影像</span></div><span class="room-arrow">${ICONS.arrow}</span></div>
      </a>
      <a class="room" href="/reading" data-link data-film>
        <span class="room-tag">STUDY</span>
        <div class="room-body">
          <h3 class="room-title">学习区</h3>
          <p class="room-desc">辐射传输、计算方法、云物理、统计实践和这一学期的课程作业。公式在纸面上照样能排出来。</p>
          <div class="room-tags">${studyTags}</div>
        </div>
        <div class="room-side"><div class="room-count"><b>${fmtNum(studyDocs)}</b><span>篇 · ${studyCourses} 个课程组</span></div><span class="room-arrow">${ICONS.arrow}</span></div>
      </a>
      <a class="room" href="/studio" data-link data-film>
        <span class="room-tag">STUDIO</span>
        <div class="room-body">
          <h3 class="room-title">工坊</h3>
          <p class="room-desc">把 ComfyUI 工作流拆成一张张节点卡片看；提示词怎么写、参数怎么调、LoRA 怎么训、坑记在哪，都在这里。还会列出 DSH 里正在用的插件清单。</p>
          <div class="room-tags">${studioTags}</div>
        </div>
        <div class="room-side"><div class="room-count"><b>${st.workflows}</b><span>套工作流 · ${studioDocs} 篇档案</span></div><span class="room-arrow">${ICONS.arrow}</span></div>
      </a>
      <a class="room" href="/about" data-link data-film>
        <span class="room-tag">ABOUT</span>
        <div class="room-body">
          <h3 class="room-title">关于 02</h3>
          <p class="room-desc">档案主人 02：学大气科学，也画大肥鱼、训 LoRA、折腾模型。这里放着人物档案原文，也写清了 02 是主人、大肥鱼是 AI 搭档。</p>
          <div class="room-tags"><span>人物档案</span><span>形象设定</span><span>挂载边界</span></div>
        </div>
        <div class="room-side"><div class="room-count"><b>${profileDocs}</b><span>份人物档案</span></div><span class="room-arrow">${ICONS.arrow}</span></div>
      </a>
    </div>
    <div class="recent-block">
      <div class="recent-intro">
        <h2>最近写下的，<br>和最近改过的</h2>
        <p>这些是文档库里更新日期最近的几份。它们在原来的文件夹里长着，这里只是开了一扇窗。</p>
      </div>
      <div class="recent-list">
        ${(ov.recentDocs || []).map((d) => `<a class="recent-item" href="/read/${d.id}" data-link><span class="r-title">${esc(d.title)}</span><span class="r-meta">${esc(d.course)} · ${fmtDate(d.updated)}</span></a>`).join("")}
      </div>
    </div>
  </section>`;

  const strip = $("#filmstrip");
  if (strip) {
    const step = () => Math.max(280, strip.clientWidth * 0.6);
    $("#stripPrev").addEventListener("click", () => strip.scrollBy({ left: -step(), behavior: "smooth" }));
    $("#stripNext").addEventListener("click", () => strip.scrollBy({ left: step(), behavior: "smooth" }));
  }
  main.addEventListener("click", onHomeWorkClick);
  observeReveals();
}

function onHomeWorkClick(e) {
  const btn = e.target.closest("[data-home-work]");
  if (!btn || !S.overview) return;
  const id = btn.dataset.homeWork;
  const list = S.overview.picks || [];
  playFilm(() => openLightbox(id, list, true, "/"), btn, { label: "展开画稿" });
}

/* ---------------- 作品墙 ---------------- */
function workCardHtml(it) {
  const isVideo = it.kind === "video";
  const ratio = isVideo ? 0.5625 : (it.w && it.h ? it.h / it.w : 1.3333);
  return `<article class="work-card" data-ratio="${ratio.toFixed(4)}" data-kind="${it.kind}">
    <button class="work-btn" type="button" data-work="${it.id}" aria-label="查看 ${esc(it.title)}">
      <div class="work-fig">
        ${isVideo
          ? `<video src="${fullUrl(it.id, true)}" muted preload="metadata" playsinline tabindex="-1"></video><span class="work-play"><span>${ICONS.play}</span></span>`
          : `<img loading="lazy" src="${thumbUrl(it.id, "520")}" alt="${esc(it.title)}" width="${it.w || 1024}" height="${it.h || 1365}" decoding="async"><span class="work-view">${ICONS.expand}</span>`}
      </div>
      <div class="work-cap"><span class="work-title">${esc(it.title)}</span><span class="work-sub">${esc(it.collName || "")} · ${fmtShort(it.mtime)}</span></div>
    </button>
  </article>`;
}

function skeletonGrid(n = 10) {
  let h = "";
  const hs = [360, 300, 420, 330, 380, 300, 410, 340, 360, 310];
  for (let i = 0; i < n; i++) h += `<div class="sk sk-card" style="height:${hs[i % hs.length]}px"></div>`;
  return h;
}

/* 行优先的等高列瀑布流：第一排是策展精选，同时保证整墙高度均衡 */
function layoutMasonry() {
  const grid = $("#worksGrid");
  if (!grid || grid.dataset.masonry !== "1") return;
  const cards = Array.from(grid.children).filter((el) => el.classList.contains("work-card"));
  if (!cards.length) return;
  const cw = grid.clientWidth;
  if (!cw) return;
  const cols = cw >= 1280 ? 4 : cw >= 880 ? 3 : cw >= 560 ? 2 : 1;
  const gap = cols === 2 ? 14 : 20;
  const colW = Math.floor((cw - gap * (cols - 1)) / cols);
  const heights = new Array(cols).fill(0);
  const rowGap = cols === 2 ? 26 : 30;
  for (const el of cards) {
    let c = 0;
    for (let i = 1; i < cols; i++) if (heights[i] < heights[c] - 0.5) c = i;
    el.style.width = colW + "px";
    el.style.left = (c * (colW + gap)) + "px";
    el.style.top = heights[c] + "px";
    heights[c] += el.offsetHeight + rowGap;
  }
  grid.style.height = Math.max.apply(null, heights) + "px";
}
let _rszT = null;
window.addEventListener("resize", () => {
  clearTimeout(_rszT);
  _rszT = setTimeout(() => { layoutMasonry(); }, 120);
});

async function renderAlbum(token, coll, qs = null) {
  main.dataset.view = "album";
  let ov;
  try { ov = await getOverview(); } catch (e) { main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const col = ov.collections.find((c) => c.id === coll);
  if (!col) {
    main.innerHTML = `${ATMOS}<div class="page-body" style="padding-top:60px"><div class="state-box"><strong>没有这卷胶卷</strong>这一卷不存在，或者已经放回架子上。<br><a class="btn btn-primary" href="/works" data-link style="margin-top:22px">回到胶卷架</a></div></div>`;
    return;
  }
  document.title = col.name + " · 画稿 · 深蓝档案";
  W = { coll: col.id, q: qs ? (qs.get("q") || "") : "", sort: qs ? (qs.get("sort") || "curated") : "curated", items: [], total: 0, loading: false, done: false, token: W.token + 1 };
  const colIdx = ov.collections.findIndex((c) => c.id === col.id);
  main.innerHTML = `${ATMOS}
  <header class="page-head album-head" data-scene-id="album-head" data-atmo="warm" data-scene-label="${esc(col.name)}">
    <div>
      <a class="reader-crumb album-back" href="/works" data-link>${ICONS.back}<span>画廊</span><span class="rc-sep">/</span><span class="rc-course">归档抽屉 ${kPad(colIdx + 1)}</span></a>
      <h1 class="page-title display">${esc(col.name)}</h1>
      <p class="lede page-lede">${esc(col.desc || "")}</p>
    </div>
    <div class="page-aside"><b>${fmtNum(col.count)}<small class="aside-unit">${col.kind === "video" ? "段影像" : "幅画作"} · 整卷已拆开</small></b>从原目录读出 · 没有删过程稿</div>
  </header>
  <div class="page-body" data-scene-id="album-grid" data-scene-label="整卷画格" data-atmo="${col.id === "krea2" ? "violet" : col.kind === "video" ? "cyan" : "deep"}">
    ${ov.showcase && col.id !== ov.showcase.collection ? `<a class="krea-hint" href="/${esc(ov.showcase.route || "krea2")}" data-link data-film data-film-label="走进移步换景"><span class="krea-hint-k">${esc(ov.showcase.kicker || "KREA 2")}</span><span class="krea-hint-t">Krea 2 的 ${ov.showcase.count} 张画还有一间专属的滚动展墙 <strong>「${esc(ov.showcase.title || "移步换景")}」</strong>。</span><span class="krea-hint-go">进墙看看 ${ICONS.arrow}</span></a>` : ""}
    <div class="filterbar album-tools" style="margin-top:0;border-top:0;padding-top:0">
      <div class="filter-tools" style="margin-left:0">
        <label class="search-inline" aria-label="在这一卷里搜作品名"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="workSearch" type="search" placeholder="按名字筛这一卷…" value="${esc(W.q)}" autocomplete="off" spellcheck="false"></label>
        <span class="select-wrap"><select id="workSort" aria-label="排序方式"><option value="curated" ${W.sort === "curated" ? "selected" : ""}>精选优先</option><option value="new" ${W.sort === "new" ? "selected" : ""}>最新落盘</option><option value="old" ${W.sort === "old" ? "selected" : ""}>最早落盘</option><option value="name" ${W.sort === "name" ? "selected" : ""}>按名字</option></select></span>
        <span class="filter-count" id="workCount">载入中…</span>
        ${col.id === "krea2" && ov.showcase ? `<a class="text-link album-krea-link" href="/${esc(ov.showcase.route || "krea2")}" data-link>看它的移步换景展墙 ${ICONS.arrow}</a>` : ""}
      </div>
    </div>
    <div class="masonry masonry-cols" id="worksGrid" data-masonry="0">${skeletonGrid()}</div>
    <div class="load-more" id="loadMore"></div>
    <div class="sentinel" id="sentinel"></div>
    <div class="album-next"><a class="text-link" href="/works" data-link>${ICONS.back} 回到画廊，按生成模型看</a></div>
  </div>`;
  bindWorksEvents();
  await refreshWorks(token);
}

const ROLLS = { previews: new Map() };

async function renderRolls(token, ov0) {
  main.dataset.view = "rolls";
  document.title = "画稿 · 九卷胶卷 · 深蓝档案";
  let ov = ov0;
  try { if (!ov) ov = await getOverview(); } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  const cols = ov.collections;
  let previews;
  try {
    previews = await Promise.all(cols.map((c) => api(`/api/works?coll=${encodeURIComponent(c.id)}&sort=curated&limit=14&q=`)));
  } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  ROLLS.previews = new Map(cols.map((c, i) => [c.id, previews[i].items]));
  const st = ov.stats;
  const atmo = ["warm", "cyan", "violet", "mint", "warm", "deep", "cyan", "mint", "violet"];
  const scenes = cols.map((c, i) => {
    const items = previews[i].items;
    const frames = items.map((it, j) => `<button class="roll-frame" type="button" data-roll-work="${it.id}" data-roll-coll="${c.id}" aria-label="展开画稿 ${esc(it.title)}">${it.kind === "video" ? `<video src="${fullUrl(it.id, true)}" muted preload="metadata" playsinline tabindex="-1"></video><span class="roll-play">${ICONS.play}</span>` : `<img src="${thumbUrl(it.id, "520")}" loading="lazy" decoding="async" alt="${esc(it.title)}">`}<span class="roll-frame-no">${kPad(j + 1)}A</span></button>`).join("");
    return `<article class="roll-scene" data-scene-id="roll-${c.id}" data-scene-label="${esc(c.name)}" data-atmo="${atmo[i % atmo.length]}">
      <div class="roll-big-no" aria-hidden="true">${kPad(i + 1)}</div>
      <div class="roll-inner">
        <header class="roll-head">
          <span class="roll-kicker">胶卷 ${kPad(i + 1)} / ${kPad(cols.length)} · ${c.kind === "video" ? "MOTION" : "STILLS"}</span>
          <h2 class="roll-title">${esc(c.name)}</h2>
          <p class="roll-desc">${esc(c.desc || "")}</p>
          <div class="roll-meta"><b>${fmtNum(c.count)}</b> ${c.kind === "video" ? "段影像" : "幅画作"}<i>·</i>从原目录读出，没有删过程稿</div>
        </header>
        <div class="roll-filmwrap" aria-label="${esc(c.name)} 胶卷预览"><div class="roll-film">${frames}</div></div>
        <footer class="roll-foot">
          <a class="btn btn-primary roll-cta" href="/album/${c.id}" data-link data-film data-film-label="拆开胶卷 · ${esc(c.name)}">拆开这卷胶卷 ${ICONS.arrow}</a>
          <span class="roll-hint">点任意画格先看原图与参数；整卷 ${fmtNum(c.count)} 幅在胶卷拆开之后。</span>
        </footer>
      </div>
    </article>`;
  }).join("\n");
  main.innerHTML = `${ATMOS}
  <header class="rolls-head" id="rollsHead">
    <div>
      <span class="rolls-kicker">WORKS · 九卷胶卷</span>
      <h1 class="page-title display">画稿</h1>
      <p class="lede page-lede">每一卷都是在原目录里落盘的一批画。往下滚，会一卷接一卷地经过；想细看哪一卷，就把它拆开。点任意画格，先展开那一幅的原图和创作参数。</p>
    </div>
    <div class="page-aside"><b>${fmtNum(st.works)}<small class="aside-unit">幅图像 · ${st.videos} 段影像</small></b>${cols.length} 卷 · 滚轮换景 · 点开即拆卷</div>
  </header>
  <div class="rolls-list">${scenes}</div>
  <div class="rolls-end"><a class="text-link" href="/" data-link>${ICONS.back}回到深蓝档案</a><span>卷末 · 共 ${fmtNum(st.works + st.videos)} 条作品</span><a class="text-link" href="/krea2" data-link data-film data-film-label="走进移步换景">Krea 2 · 移步换景 ${ICONS.arrow}</a></div>`;
  observeReveals();
}

function bindWorksEvents() {
  const search = $("#workSearch");
  if (search) {
    let t = null;
    search.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => { W.q = search.value.trim(); syncWorksURL(); W.token++; refreshWorks(S.routeToken); }, 260);
    });
  }
  const sortEl = $("#workSort");
  if (sortEl) sortEl.addEventListener("change", (e) => { W.sort = e.target.value; syncWorksURL(); W.token++; refreshWorks(S.routeToken); });
  const sentinel = $("#sentinel");
  if (W._observer) W._observer.disconnect();
  if ("IntersectionObserver" in window && sentinel) {
    W._observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !W.loading && !W.done && W.total > W.items.length) loadMoreWorks();
    }, { rootMargin: "900px 0px" });
    W._observer.observe(sentinel);
  }
}

function syncWorksURL() {
  if (main.dataset.view !== "album") return;
  const p = new URLSearchParams();
  if (W.q) p.set("q", W.q);
  if (W.sort !== "curated") p.set("sort", W.sort);
  const s = p.toString();
  history.replaceState({}, "", "/album/" + encodeURIComponent(W.coll) + (s ? "?" + s : ""));
}

function onGalleryClick(e) {
  if (main.dataset.view !== "album") return;
  const btn = e.target.closest("[data-work]");
  if (!btn) return;
  playFilm(() => openLightbox(btn.dataset.work, W.items, true, "/album/" + W.coll), btn.closest(".work-card") || btn, { label: "拆开胶卷 · 展开画稿" });
}

function onRollsClick(e) {
  if (main.dataset.view !== "rolls") return;
  const btn = e.target.closest("[data-roll-work]");
  if (!btn) return;
  const id = btn.dataset.rollWork;
  const list = ROLLS.previews.get(btn.dataset.rollColl) || [];
  playFilm(() => openLightbox(id, list.length ? list : [{ id }], true, "/works"), btn, { label: "展开画稿" });
}

async function refreshWorks(token) {
  const grid = $("#worksGrid");
  if (!grid) return;
  const myToken = W.token;
  grid.className = "masonry masonry-cols";
  grid.dataset.masonry = "0";
  grid.style.height = "";
  grid.innerHTML = skeletonGrid();
  $("#loadMore").innerHTML = "";
  $("#workCount").textContent = "载入中…";
  try {
    const data = await api(`/api/works?coll=${encodeURIComponent(W.coll)}&q=${encodeURIComponent(W.q)}&sort=${encodeURIComponent(W.sort)}&offset=0&limit=48`);
    if (token !== S.routeToken || myToken !== W.token) return;
    W.items = data.items; W.total = data.total; W.done = W.items.length >= data.total; W.loading = false;
    renderWorksGrid();
  } catch (e) {
    if (token !== S.routeToken || myToken !== W.token) return;
    grid.className = "masonry";
    grid.dataset.masonry = "0";
    grid.innerHTML = errorBox(e.message);
  }
}

function renderWorksGrid() {
  const grid = $("#worksGrid");
  grid.className = "masonry";
  if (!W.items.length) {
    grid.dataset.masonry = "0";
    const msg = W.q ? `没有名字里带「${esc(W.q)}」的作品。换个词，或者切回「全部」看看。` : "这个抽屉目前是空的。等新图落盘后再重新挂载，它就会出现了。";
    grid.innerHTML = `<div class="state-box"><strong>这里暂时空着</strong>${msg}</div>`;
    $("#workCount").textContent = "0 幅";
    $("#loadMore").innerHTML = "";
    return;
  }
  grid.dataset.masonry = "1";
  grid.innerHTML = W.items.map(workCardHtml).join("");
  layoutMasonry();
  $("#workCount").innerHTML = `共 <b>${fmtNum(W.total)}</b> 幅`;
  renderLoadMore();
}

function renderLoadMore() {
  const box = $("#loadMore");
  box.innerHTML = W.done
    ? `<span class="progress">— 已经到底了 · ${fmtNum(W.items.length)} / ${fmtNum(W.total)} —</span>`
    : `<button class="btn btn-ghost" type="button" id="loadMoreBtn">再展开一些 · 还有 ${fmtNum(W.total - W.items.length)} 幅</button><span class="progress">${fmtNum(W.items.length)} / ${fmtNum(W.total)}</span>`;
  const btn = $("#loadMoreBtn");
  if (btn) btn.addEventListener("click", loadMoreWorks);
}

async function loadMoreWorks() {
  if (W.loading || W.done) return;
  W.loading = true;
  const myToken = W.token;
  const token = S.routeToken;
  try {
    const data = await api(`/api/works?coll=${encodeURIComponent(W.coll)}&q=${encodeURIComponent(W.q)}&sort=${encodeURIComponent(W.sort)}&offset=${W.items.length}&limit=48`);
    if (token !== S.routeToken || myToken !== W.token) return;
    W.items = W.items.concat(data.items);
    W.total = data.total;
    W.done = W.items.length >= data.total;
    const grid = $("#worksGrid");
    if (grid) { grid.insertAdjacentHTML("beforeend", data.items.map(workCardHtml).join("")); layoutMasonry(); }
    $("#workCount").innerHTML = `共 <b>${fmtNum(W.total)}</b> 幅`;
    renderLoadMore();
  } catch (e) {
    toast("加载更多失败：" + e.message);
  } finally {
    W.loading = false;
  }
}

/* ---------------- 灯箱 ---------------- */
function lbInfoHtml(item) {
  const m = item.meta || {};
  const isVideo = item.kind === "video";
  const spec = isVideo
    ? `MP4 影像 · ${fmtSize(item.size)}`
    : `${item.w} × ${item.h} 像素 · ${fmtSize(item.size)}`;
  let body = "";
  if (isVideo) {
    body = `<div class="lb-section"><div class="lb-empty">动态作品没有内嵌的生成参数。按下播放键看看它动起来的样子。</div></div>`;
  } else if (m.has_meta) {
    let params = "";
    if (m.params && m.params.length) {
      params = `<dl class="lb-params">${m.params.map((p) => `<dt>${esc(p.k)}</dt><dd>${esc(p.v)}</dd>`).join("")}</dl>`;
    }
    const loras = (m.loras && m.loras.length) ? `<div class="lb-loras">${m.loras.map((l) => `<span class="lora-tag">LoRA · ${esc(l.name)}${l.weight ? ` × ${esc(l.weight)}` : ""}</span>`).join("")}</div>` : "";
    const pos = m.positive ? `<div class="lb-section"><h4>正向提示词 · PROMPT</h4><div class="prompt-text">${esc(m.positive)}</div></div>` : "";
    const neg = m.negative ? `<div class="lb-section"><h4>负向提示词 · NEGATIVE</h4><div class="prompt-text neg">${esc(m.negative)}</div></div>` : "";
    body = `${params ? `<div class="lb-section"><h4>采样参数 · ${esc(m.source || "PNG 内嵌")}</h4>${params}${loras}</div>` : ""}${pos}${neg}`;
  } else {
    body = `<div class="lb-section"><div class="lb-empty">这张图里没有内嵌的创作参数——可能是导出图、合成图或者截图。</div></div>`;
  }
  return `
    <div class="lb-crumb"><i></i>${esc(item.collName || item.coll || "作品")}${item.model ? `<span class="lb-model" style="--m-accent:${MODEL_ACCENT[item.modelKey] || "#f0b46a"}"><b></b>${esc(item.model)}</span>` : ""}</div>
    <h2 class="lb-title" id="lbTitle">${esc(item.title)}</h2>
    <div class="lb-specs">${spec}<br>落盘 ${fmtDate(item.mtime)}</div>
    <div class="lb-actions">
      ${isVideo ? `<a class="btn-small" href="${dlUrl(item.id, true)}" download>${ICONS.download}下载影像</a>` : `<a class="btn-small" href="${fullUrl(item.id)}" target="_blank" rel="noopener">${ICONS.external}打开原图</a><a class="btn-small" href="${dlUrl(item.id)}" download>${ICONS.download}下载图片</a>`}
      ${m.positive ? `<button class="btn-small" type="button" id="copyPrompt">${ICONS.copy}复制正向提示词</button>` : ""}
    </div>
    ${body}
    <div class="lb-path">来源文件 · ${esc(item.path || "")}</div>`;
}

function updateLbNav() {
  $("#lbPrev").disabled = LB.index <= 0;
  $("#lbNext").disabled = LB.index >= LB.list.length - 1;
}

function openLightbox(id, list, push = true, returnUrl) {
  const arr = Array.isArray(list) && list.length ? list : [{ id }];
  let idx = arr.findIndex((x) => x.id === id);
  if (idx < 0) { arr.unshift({ id }); idx = 0; }
  LB.list = arr; LB.index = idx;
  LB.returnUrl = returnUrl || (location.pathname.startsWith("/work/") ? "/works" : location.pathname + location.search);
  LB.open = true;
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.body.dataset.lb = "1";
  if (push) history.pushState({ lb: id }, "", "/work/" + id);
  else history.replaceState({ lb: id }, "", "/work/" + id);
  showLbItem();
  const closeBtn = lightbox.querySelector(".lb-close");
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}

async function showLbItem() {
  const ref = LB.list[LB.index];
  if (!ref) return;
  const id = ref.id;
  LB.currentId = id;
  const seq = ++LB.seq;
  updateLbNav();
  history.replaceState({ lb: id }, "", "/work/" + id);

  let item = LB.cache.get(id);
  if (!item) {
    lbMedia.innerHTML = `<div class="lb-loading">正在冲洗原图…</div>`;
    lbInfo.innerHTML = `<div class="lb-crumb"><i></i>读取中</div><h2 class="lb-title">${esc(ref.title || "")}</h2>`;
    try {
      item = await api("/api/work/" + encodeURIComponent(id));
      LB.cache.set(id, item);
    } catch (e) {
      if (seq !== LB.seq) return;
      lbMedia.innerHTML = `<div class="lb-loading">原图读取失败，请关闭后再试</div>`;
      lbInfo.innerHTML = `<h2 class="lb-title">读取失败</h2><div class="lb-section"><div class="lb-empty">${esc(e.message)}</div></div>`;
      return;
    }
  }
  if (seq !== LB.seq || !LB.open) return;

  const count = `<span class="lb-count">${LB.index + 1} / ${LB.list.length}</span>`;
  if (item.kind === "video") {
    lbMedia.innerHTML = `<video src="${fullUrl(id, true)}" controls autoplay playsinline></video>${count}`;
  } else {
    lbMedia.innerHTML = `<div class="lb-loading">正在冲洗原图…</div><img id="lbImg" src="${fullUrl(id)}" alt="${esc(item.title)}" decoding="async">${count}`;
    const img = $("#lbImg");
    if (img) {
      const done = () => { const l = lbMedia.querySelector(".lb-loading"); if (l) l.remove(); };
      if (img.complete && img.naturalWidth) done();
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", () => { if (seq === LB.seq) lbMedia.innerHTML = `<div class="lb-loading">这张图没能显示出来，文件可能已被移动</div>`; }, { once: true });
    }
  }
  lbInfo.innerHTML = lbInfoHtml(item);
  lbInfo.scrollTop = 0;
  const copyBtn = $("#copyPrompt");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const ok = await copyText(item.meta.positive);
      toast(ok ? "正向提示词已复制到剪贴板" : "复制失败，请手动选中提示词");
    });
  }
}

function stepLb(delta) {
  if (!LB.open) return;
  const next = LB.index + delta;
  if (next < 0 || next >= LB.list.length) return;
  LB.index = next;
  showLbItem();
}

/* ---------------- 文档库 ---------------- */
function fmtBadges(d) {
  const fmts = d.variants ? d.variants.map((v) => typeof v === "string" ? v : v.fmt) : [];
  return `<span class="fmt-badges">${fmts.map((f) => `<span class="fmt-badge fmt-${f}">${esc(f.toUpperCase())}</span>`).join("")}</span>`;
}

function docRowHtml(d) {
  return `<a class="doc-row" href="/read/${d.id}" data-link data-film data-film-label="展开文档 · ${esc(d.title)}">
    <div class="doc-main">
      <h3 class="doc-title">${esc(d.title)}</h3>
      ${d.abstract ? `<p class="doc-abs">${esc(d.abstract)}</p>` : ""}
    </div>
    <div class="doc-side">${fmtBadges(d)}<time class="doc-time">${fmtDate(d.updated)}</time></div>
    <span class="doc-arrow">${ICONS.arrow}</span>
  </a>`;
}

function docRowMin(d) {
  return docRowHtml({ id: d.id, title: d.title, abstract: d.abstract, updated: d.updated, variants: d.variants });
}

/* ---------------- 学习区 ---------------- */
async function renderReading(token) {
  main.dataset.view = "reading";
  document.title = "学习区 · 深蓝档案";
  let tree;
  try { tree = await getDocs(); } catch (e) { main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const areas = tree.areas.filter((a) => ["学习", "课业"].includes(a.name));
  const courses = areas.flatMap((a) => a.courses.map((c) => ({ ...c, area: a.name })).filter((c) => c.docs.length));
  const total = courses.reduce((n, c) => n + c.docs.length, 0);
  const atmo = ["cyan", "warm", "violet", "mint", "warm", "cyan", "mint", "violet"];
  main.innerHTML = `${ATMOS}
  <header class="page-head lessons-head">
    <div>
      <span class="rolls-kicker">STUDY · 课程胶卷</span>
      <h1 class="page-title display">学习区</h1>
      <p class="lede page-lede">从辐射传输到计算方法，从云物理的课堂笔记到期中作业——${courses.length} 卷课程，往下滚，一卷一卷换景。点卷上的索引卡直接读，想先看整卷目录就把它拆开。</p>
    </div>
    <div class="page-aside"><b>${fmtNum(total)}<small class="aside-unit">篇资料 · ${courses.length} 个课程组</small></b>含笔记、讲义与作业</div>
  </header>
  <div class="lessons-list">${courses.map((c, i) => {
    const enc = encodeURIComponent(c.name);
    const cards = c.docs.slice(0, 4).map((d, j) => `<a class="lesson-card" href="/read/${d.id}" data-link data-film data-film-label="展开文档 · ${esc(d.title)}" style="--i:${j}">
      <span class="lesson-card-top"><i>${kPad(j + 1)}</i>${fmtBadges(d)}</span>
      <b class="lesson-card-title">${esc(d.title)}</b>
      <span class="lesson-card-abs">${esc((d.abstract || "").slice(0, 88))}</span>
      <span class="lesson-card-more">拆阅这一篇 ${ICONS.arrow}</span></a>`).join("");
    return `<article class="lesson-scene" data-scene-id="lesson-${i}" data-scene-label="${esc(c.name)}" data-atmo="${atmo[i % atmo.length]}">
      <div class="lesson-inner">
        <div class="lesson-copy">
          <span class="roll-kicker">卷 ${kPad(i + 1)} / ${kPad(courses.length)} · ${esc(c.area)}</span>
          <h2 class="lesson-title">${esc(c.name)}</h2>
          <p class="lesson-label">${esc(c.label || "")}</p>
          <p class="lesson-desc">这一卷有 <b>${c.docs.length}</b> 篇讲义、笔记或作业。右边是压在卷上的索引卡——点卡片直接进纸面阅读；想先看整卷的目录，就把它拆开。</p>
          <div class="lesson-actions"><a class="btn btn-primary" href="/course/${enc}" data-link data-film data-film-label="拆开课程胶卷 · ${esc(c.name)}">拆开这卷课程 ${ICONS.arrow}</a><span class="lesson-count">${c.docs.length} 篇</span></div>
        </div>
        <div class="lesson-stack">${cards}${c.docs.length > 4 ? `<span class="lesson-more">卷内还有 ${c.docs.length - 4} 篇…</span>` : ""}</div>
      </div>
    </article>`;
  }).join("\n")}</div>
  <div class="rolls-end"><a class="text-link" href="/" data-link>${ICONS.back}回到深蓝档案</a><span>书卷末 · 共 ${fmtNum(total)} 篇 · ${courses.length} 卷</span><a class="text-link" href="/studio" data-link data-film data-film-label="走进工坊">去工坊看配置 ${ICONS.arrow}</a></div>`;
}

async function renderCourse(token, name) {
  main.dataset.view = "course";
  let tree;
  try { tree = await getDocs(); } catch (e) { main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  let course = null, area = null;
  for (const a of tree.areas) {
    for (const c of a.courses) {
      if (c.name === name && c.docs && c.docs.length) { course = c; area = a; break; }
    }
    if (course) break;
  }
  if (!course) {
    main.innerHTML = `${ATMOS}<div class="page-body" style="padding-top:60px"><div class="state-box"><strong>没有这一卷</strong>课程或档案系列不存在。<br><a class="btn btn-primary" href="/reading" data-link style="margin-top:22px">回到学习区</a></div></div>`;
    return;
  }
  document.title = course.name + " · 深蓝档案";
  setActiveNav(area.name === "工坊" ? "studio" : area.name === "人物" ? "about" : "reading");
  const back = area.name === "工坊" ? "/studio" : area.name === "人物" ? "/about" : "/reading";
  const backLabel = area.name === "工坊" ? "工坊" : area.name === "人物" ? "关于" : "学习区";
  main.innerHTML = `${ATMOS}
  <header class="page-head course-head">
    <div>
      <a class="reader-crumb album-back" href="${back}" data-link>${ICONS.back}<span>${backLabel}</span><span class="rc-sep">/</span><span class="rc-course">${esc(area.name)}</span></a>
      <h1 class="page-title display">${esc(course.name)}</h1>
      <p class="lede page-lede">${esc(course.label || "")}。胶卷拆开了，${course.docs.length} 篇都在下面；点任意一篇进入纸面阅读。</p>
    </div>
    <div class="page-aside"><b>${course.docs.length}<small class="aside-unit">篇 · 整卷已展开</small></b>${esc(area.name)} · 课程胶卷</div>
  </header>
  <div class="page-body course-body" data-scene-id="course-list" data-atmo="${area.name === "工坊" ? "violet" : "warm"}" data-scene-label="${esc(course.name)}">
    <div class="docs-list course-list">${course.docs.map(docRowMin).join("")}</div>
    <div class="album-next"><a class="text-link" href="${back}" data-link>${ICONS.back} 回到${backLabel}</a></div>
  </div>`;
}

/* ---------------- 阅读器 ---------------- */
function setTitle(t) { document.title = t + " · 深蓝档案"; }

async function renderReader(token, id, qs) {
  main.dataset.view = "read";
  const fmt = qs.get("fmt") || "";
  main.innerHTML = `<div class="reader-shell"><div class="reader-loading">正在展开资料…</div></div>`;
  let d;
  try { d = await api(`/api/doc/${encodeURIComponent(id)}${fmt ? "?fmt=" + encodeURIComponent(fmt) : ""}`); }
  catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="reader-shell">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  setActiveNav(d.area === "工坊" ? "studio" : d.area === "人物" ? "about" : (d.area === "课业" ? "reading" : "reading"));
  const title = d.docTitle || d.title;
  setTitle(title);
  const backHref = d.area === "工坊" ? "/studio" : d.area === "人物" ? "/about" : "/reading";
  const backLabel = d.area === "课业" ? "学习区" : d.area === "人物" ? "关于 02" : d.area === "工坊" ? "工坊" : "学习区";
  const cur = d.variants.find((v) => v.fmt === d.fmt) || d.variants[0];
  const rawBase = IS_STATIC ? (d.fmt === "pdf" ? `/raw/${cur.id}.pdf` : d.fmt === "html" ? `/raw/${cur.id}/index.html` : `/raw/${cur.id}`) : "/raw/" + cur.id;
  const fileHref = IS_STATIC ? `/files/${cur.id}.${cur.fmt === "markdown" ? "md" : cur.fmt}` : "/file/" + cur.id;
  const hasToc = d.fmt === "md" && d.toc && d.toc.includes("<a ");
  const fmtSwitch = d.variants.map((v) => `<button class="fmt-btn ${v.fmt === d.fmt ? "active" : ""}" type="button" data-fmt="${v.fmt}" title="切到 ${esc(v.name)} · ${fmtSize(v.size)}">${v.fmt.toUpperCase()}</button>`).join("");

  let articleHtml = "";
  if (d.fmt === "md") {
    articleHtml = `<article class="reader-doc" id="readerDoc">
      <header class="doc-head">
        <div class="doc-kicker"><i></i>${esc(d.course)}<span>${esc(d.area)} · ${esc(title)}</span></div>
        <h1 class="doc-h1">${esc(title)}</h1>
        <div class="doc-meta"><span>更新 <b>${fmtDate(d.updated)}</b></span><span>原文 <b>${fmtNum(d.chars || 0)}</b> 字符</span><span>公式 <b>${d.math || 0}</b> 处</span><span>格式 <b>${d.variants.map((v) => v.fmt.toUpperCase()).join(" / ")}</b></span></div>
      </header>
      <div class="prose" id="prose">${d.html}</div>
      <div class="doc-footnote"><span>由 DeepSeek Harness 整理 · 公式由本机 MathJax 排版</span><span class="src">${esc(d.path)}</span></div>
    </article>`;
  } else if (d.fmt === "docx") {
    articleHtml = `<article class="reader-doc" id="readerDoc">
      <div class="reader-note">${ICONS.info}<span>这是从 Word 原文里抽取的文字版，公式与图片可能不完整。要看原排版，请用右上角的「下载原文件」，或者切换其它格式。</span></div>
      <header class="doc-head">
        <div class="doc-kicker"><i></i>${esc(d.course)}<span>${esc(d.area)} · WORD 文档</span></div>
        <h1 class="doc-h1">${esc(title)}</h1>
        <div class="doc-meta"><span>更新 <b>${fmtDate(d.updated)}</b></span><span>格式 <b>DOCX</b></span><span>大小 <b>${fmtSize(cur.size)}</b></span></div>
      </header>
      <div class="prose" id="prose">${d.html || "<p>这份 Word 文档里没有可抽取的正文文字。</p>"}</div>
      <div class="doc-footnote"><span>文字版由本机直接解析</span><span class="src">${esc(d.path)}</span></div>
    </article>`;
  } else if (d.fmt === "toml") {
    articleHtml = `<article class="reader-doc" id="readerDoc">
      <header class="doc-head">
        <div class="doc-kicker"><i></i>${esc(d.course)}<span>${esc(d.area)} · 训练配置</span></div>
        <h1 class="doc-h1">${esc(title)}</h1>
        <div class="doc-meta"><span>更新 <b>${fmtDate(d.updated)}</b></span><span>大小 <b>${fmtSize(cur.size)}</b></span><span>格式 <b>TOML</b></span></div>
      </header>
      <pre class="code-view">${esc(d.code || "")}</pre>
      <div class="doc-footnote"><span>训练配置原文 · 只读展示</span><span class="src">${esc(d.path)}</span></div>
    </article>`;
  } else {
    const frameSrc = IS_STATIC ? (d.fmt === "pdf" ? `/raw/${cur.id}.pdf` : d.fmt === "html" ? `/raw/${cur.id}/index.html` : d.url) : d.url;
    articleHtml = `<div class="frame-wrap"><iframe src="${frameSrc}" title="${esc(title)}" loading="eager"></iframe></div>`;
  }

  main.innerHTML = `<div class="reader-shell">
    <div class="reader-progress" aria-hidden="true"><i></i></div>
    <div class="reader-top">
      <a class="reader-crumb" href="${backHref}" data-link>${ICONS.back}<span>${backLabel}</span><span class="rc-sep">/</span><span class="rc-course">${esc(d.course)}</span></a>
      <div class="reader-tools">
        <div class="fmt-switch" role="group" aria-label="阅读格式">${fmtSwitch}</div>
        <a class="btn-small" href="${fileHref}" title="把原始文件下载到本机">${ICONS.download}<span>下载原文件 · ${esc(cur.fmt.toUpperCase())}</span></a>
        ${(d.fmt === "html" || d.fmt === "pdf") ? `<a class="btn-small" href="${rawBase}" target="_blank" rel="noopener">${ICONS.external}<span>新标签打开</span></a>` : ""}
      </div>
    </div>
    <div class="reader-layout ${hasToc ? "has-toc" : ""}">
      ${hasToc ? `<aside class="reader-toc" aria-label="文章目录"><div class="toc-label">目录 · CONTENTS</div><div class="toc-body">${d.toc}</div></aside>` : ""}
      ${articleHtml}
    </div>
  </div>`;

  $$(".fmt-btn").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.fmt === d.fmt) return;
    navigate(`/read/${d.id}?fmt=${encodeURIComponent(b.dataset.fmt)}`);
  }));

  if (d.fmt === "md") {
    const prose = $("#prose");
    if (prose) {
      // 宽表格放进自己的横向滚动容器，列宽按内容自然展开，不再把每列挤成一小条。
      prose.querySelectorAll("table").forEach((table) => {
        if (table.parentElement && table.parentElement.classList.contains("table-scroll")) return;
        const wrap = document.createElement("div");
        wrap.className = "table-scroll";
        table.parentNode.insertBefore(wrap, table);
        wrap.appendChild(table);
      });
    }
    const markWideMath = () => {
      if (!prose || !prose.isConnected) return;
      const pw = prose.clientWidth;
      if (!pw) return;
      prose.querySelectorAll("mjx-container:not([display='true'])").forEach((el) => {
        el.classList.remove("math-wide");
        if (el.getBoundingClientRect().width > pw - 2) el.classList.add("math-wide");
      });
    };
    const onReaderResize = () => {
      if (!prose || !prose.isConnected) { window.removeEventListener("resize", onReaderResize); return; }
      markWideMath();
    };
    window.addEventListener("resize", onReaderResize, { passive: true });
    const typeset = async () => {
      for (let i = 0; i < 40; i++) {
        if (window.MathJax && MathJax.startup && MathJax.startup.promise && MathJax.typesetPromise) break;
        await new Promise((r) => setTimeout(r, 200));
      }
      if (window.MathJax && MathJax.typesetPromise) {
        try {
          if (MathJax.startup && MathJax.startup.promise) await MathJax.startup.promise;
          if (prose && prose.isConnected) await MathJax.typesetPromise([prose]);
        } catch (e) { /* 公式排版失败时保留 TeX 原文 */ }
      }
      markWideMath();
    };
    typeset();
    // 点击目录：平滑滚动并更新锚点
    $$(".toc-body a").forEach((a) => a.addEventListener("click", (e) => {
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#")) return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); history.replaceState({}, "", "/read/" + d.id + href); }
    }));
  }
}

/* ---------------- 工坊 ---------------- */
async function renderStudio(token) {
  main.dataset.view = "studio";
  document.title = "工坊 · 深蓝档案";
  let tree, wfData, about;
  try {
    [tree, wfData, about] = await Promise.all([getDocs(), S.wfList ? Promise.resolve({ workflows: S.wfList }) : api("/api/workflows"), S.about ? Promise.resolve(S.about) : api("/api/about")]);
    S.wfList = wfData.workflows; S.about = about;
  } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const wfs = wfData.workflows || [];
  const studio = tree.areas.find((a) => a.name === "工坊") || { courses: [] };
  const courses = studio.courses.filter((c) => c.docs.length);
  const totalDocs = courses.reduce((n, c) => n + c.docs.length, 0);
  const plugins = about.plugins || [];

  main.innerHTML = `
  <header class="page-head">
    <div>
      <h1 class="page-title display">工坊</h1>
      <p class="lede page-lede">模型怎么连、提示词怎么写、LoRA 怎么训、坑记在哪——这里是配置与方法的那只抽屉。工作流拆成节点看，提示词和参数照原文读。</p>
    </div>
    <div class="page-aside"><b>${wfs.length}<small style="font-size:13px;font-family:var(--sans);font-weight:400;letter-spacing:.04em;color:var(--ink-faint);margin-left:6px">套工作流</small></b>${totalDocs} 篇配置与档案 · ${plugins.length} 个 DSH 插件</div>
  </header>
  ${ATMOS}
  <div class="page-body">
    <section class="studio-sec" data-scene-id="studio-flows" data-scene-label="工作流" data-atmo="violet" aria-labelledby="wfTitle">
      <div class="studio-h">
        <h2 id="wfTitle">生图工作流</h2>
        <p>从 <span class="mono">D:\\大肥鱼\\漫画\\工作流\\</span> 直接读出来的 ComfyUI 工作流。点开一套，能看到每个节点的类型、接的模型和它填了什么。</p>
      </div>
      ${wfs.length ? `<div class="flow-grid">
        ${wfs.map((w) => `<a class="flow-card" href="/flow/${w.id}" data-link data-film data-film-label="拆开工作流 · ${esc(w.title)}">
          <span class="flow-top"><span class="flow-name">${esc(w.title)}</span><span class="flow-state ${w.valid ? "" : "warn"}">${w.valid ? w.nodeCount + " 节点" : "原文不完整"}</span></span>
          <span class="flow-meta">${w.valid ? `<span>节点 <b>${w.nodeCount}</b></span><span>模型文件 <b>${w.models.length}</b></span><span>${fmtDate(w.mtime)}</span>` : `<span>保存时被截断 · 原文仍可读</span><span>${fmtDate(w.mtime)}</span>`}</span>
          <span class="flow-models">${w.models.slice(0, 3).map((m) => `<span class="model-chip">${esc(m)}</span>`).join("")}${w.models.length > 3 ? `<span class="model-chip">+${w.models.length - 3}</span>` : ""}</span>
          <span class="flow-go">拆开看看 ${ICONS.arrow}</span>
        </a>`).join("")}
      </div>` : `<div class="state-box"><strong>工作流目录里暂时没有 JSON 文件</strong>放进去之后重新挂载即可。</div>`}
    </section>

    <section class="studio-sec" data-scene-id="studio-docs" data-scene-label="档案" data-atmo="warm" aria-labelledby="docsTitle">
      <div class="studio-h">
        <h2 id="docsTitle">提示词、技法与工程档案</h2>
        <p>这些是 Markdown 原文，可以在纸面阅读器里慢慢看；训练配置是 TOML，按代码原文展示。</p>
      </div>
      ${courses.length ? `<div class="tabs" role="tablist" aria-label="配置档案分类">
        ${courses.map((c, i) => `<button class="tab ${i === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-tab="${esc(c.name)}" title="${esc(c.label || "")}">${esc(c.name)}<span class="cnt">${c.docs.length}</span></button>`).join("")}
      </div>
      <div class="panel" id="tabPanel"></div>` : `<div class="state-box"><strong>配置档案暂时是空的</strong></div>`}
    </section>

    <section class="studio-sec" data-scene-id="studio-ws" data-scene-label="工作台" data-atmo="cyan" aria-labelledby="wsTitle">
      <div class="studio-h">
        <h2 id="wsTitle">工作台</h2>
        <p>这座档案室跑在 DeepSeek Harness（DSH）旁边，公开版是它的一次静态快照。下面只列它怎么搭起来的，不展示任何凭据。</p>
      </div>
      <div class="workshop">
        <div class="workshop-card">
          <h3>DSH 已启用插件</h3>
          <p>从 profile 的 <span class="mono">package.json</span> 里读出的 bundles 清单，共 ${plugins.length} 个。本机 DSH 的界面、记忆、生图桥接、浏览器与 B 站工具都在这张墙上。</p>
          <div class="plugin-wall">${plugins.map((p) => { const short = p.name.replace(/^@deepseek-ai\//, ""); return `<span class="plugin-pill" title="${esc(p.name)}">${esc(short)}${p.version ? `<span class="pv">${esc(p.version)}</span>` : ""}</span>`; }).join("")}</div>
        </div>
        <div class="workshop-card">
          <h3>这座站是怎么挂起来的</h3>
          <dl class="facts" style="margin-top:14px">
            ${IS_STATIC ? `
            <div class="fact"><dt>托管方式</dt><dd>GitHub Pages 公开静态站<small style="display:block">由本地「深蓝档案」导出，定期更新</small></dd></div>
            <div class="fact"><dt>可发现性</dt><dd>互联网可访问 · 可被搜索收录<small style="display:block">robots.txt / sitemap.xml / 结构化数据就绪</small></dd></div>
            <div class="fact"><dt>前端</dt><dd>原生 HTML · CSS · ES Module<small style="display:block">无外部字体与 CDN，公式由本机同版 MathJax 渲染</small></dd></div>
            <div class="fact"><dt>数据来源</dt><dd>本地档案的公开快照<small style="display:block">QQ 聊天、日记、密钥与含他人信息的材料不导出</small></dd></div>
            <div class="fact"><dt>快照时间</dt><dd style="font-family:var(--mono);font-size:13.5px">${esc(fmtTime(S.overview.updated))}</dd></div>
            <div class="fact"><dt>开源仓库</dt><dd style="font-size:14px"><a class="text-link" href="https://github.com/wsy304450907-boop/wsy304450907-boop.github.io" target="_blank" rel="noopener">wsy304450907-boop.github.io ↗</a></dd></div>` : `
            <div class="fact"><dt>挂载方式</dt><dd>只读直连本地目录<small style="display:block">不复制原件，新文件落盘即被索引</small></dd></div>
            <div class="fact"><dt>监听范围</dt><dd>仅 127.0.0.1<small style="display:block">本地档案室；公开镜像在 GitHub Pages</small></dd></div>
            <div class="fact"><dt>后端</dt><dd>Python ${esc((about.env && about.env.python) || "")}<small style="display:block">标准库 + Pillow + markdown</small></dd></div>
            <div class="fact"><dt>离线能力</dt><dd>字体与公式都在本机<small style="display:block">MathJax 本地渲染，无外部 CDN</small></dd></div>
            <div class="fact"><dt>最近挂载</dt><dd style="font-family:var(--mono);font-size:13.5px">${esc(fmtTime(S.overview.updated))}</dd></div>
            <div class="fact"><dt>扫描耗时</dt><dd style="font-family:var(--mono);font-size:13.5px">${S.overview.scanMs} ms</dd></div>`}
          </dl>
        </div>
      </div>
    </section>
  </div>`;

  const panel = $("#tabPanel");
  const drawTab = (name) => {
    const c = courses.find((x) => x.name === name) || courses[0];
    if (!c) return;
    panel.innerHTML = `<div class="studio-panel-head"><p class="studio-intro">${esc(c.label || "")} · 共 ${c.docs.length} 篇</p><a class="btn-small studio-open" href="/course/${encodeURIComponent(c.name)}" data-link data-film data-film-label="拆开这卷档案 · ${esc(c.name)}">拆开这卷档案 ${ICONS.arrow}</a></div><div class="docs-list" style="border-top:1px solid var(--line)">${c.docs.map(docRowMin).join("")}</div>`;
  };
  if (courses.length) {
    drawTab(courses[0].name);
    $$(".tab").forEach((b) => b.addEventListener("click", () => {
      $$(".tab").forEach((x) => { const on = x === b; x.classList.toggle("active", on); x.setAttribute("aria-selected", on); });
      drawTab(b.dataset.tab);
    }));
  }
}

async function renderFlow(token, id) {
  main.dataset.view = "flow";
  document.title = "工作流 · 深蓝档案";
  main.innerHTML = `<div class="page-body" style="padding-top:46px"><div class="reader-loading">正在拆开工作流…</div></div>`;
  let d;
  try { d = await api("/api/workflow/" + encodeURIComponent(id)); } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:46px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const w = d.meta;
  setTitle(w.title);
  const data = d.data;
  let nodesHtml = "";
  let rawOpen = false;
  if (!w.valid || !data) {
    rawOpen = true;
    nodesHtml = `<div class="warn-box">${ICONS.warn}<span>这份源文件在保存时被截断了，没法解析成流程树（${esc(w.error || "JSON 不完整")}）。原文还能读，放在下面。</span></div>`;
  } else if (Array.isArray(data.nodes)) {
    const nodes = data.nodes.slice().sort((a, b) => (a.order ?? a.id ?? 0) - (b.order ?? b.id ?? 0));
    nodesHtml = `<div class="nodes-list">${nodes.map((n) => {
      let vals = [];
      if (Array.isArray(n.widgets_values)) vals = n.widgets_values;
      else if (n.widgets_values && typeof n.widgets_values === "object") vals = Object.values(n.widgets_values);
      vals = vals.filter((v) => ["string", "number", "boolean"].includes(typeof v) && String(v).trim() !== "").map((v) => String(v).replace(/\s+/g, " ").trim());
      const shown = vals.slice(0, 7).map((v) => esc(v.length > 150 ? v.slice(0, 150) + "…" : v)).join('<span class="val-sep">·</span>');
      const hits = vals.filter((v) => /\.(safetensors|ckpt|pth|pt|bin|gguf|onnx)$/i.test(v));
      return `<div class="node-card">
        <span class="node-id">#${esc(n.id)}</span>
        <div><span class="node-type">${esc(n.type || "?")}</span>${n.title ? `<span class="node-title">${esc(n.title)}</span>` : ""}</div>
        ${shown ? `<div class="node-vals">${shown}</div>` : ""}
        ${hits.length ? `<div class="node-models">${hits.map((h) => `<span class="model-chip">${esc(h)}</span>`).join("")}</div>` : ""}
      </div>`;
    }).join("")}</div>`;
  } else if (data && typeof data === "object") {
    const entries = Object.entries(data);
    nodesHtml = `<div class="nodes-list">${entries.map(([nid, n]) => {
      if (!n || typeof n !== "object") return "";
      const inp = n.inputs || {};
      const vals = Object.entries(inp).filter(([k, v]) => ["string", "number", "boolean"].includes(typeof v)).map(([k, v]) => `${k}: ${typeof v === "string" && /\.(safetensors|ckpt|pth|gguf)$/i.test(v) ? "<b class='model-chip'>" + esc(v) + "</b>" : esc(String(v).slice(0, 120))}`);
      return `<div class="node-card"><span class="node-id">#${esc(nid)}</span><div><span class="node-type">${esc(n.class_type || "?")}</span></div>${vals.length ? `<div class="node-vals">${vals.join('<span class="val-sep">·</span>')}</div>` : ""}</div>`;
    }).join("")}</div>`;
  }
  let pretty = d.raw || "";
  if (data) { try { pretty = JSON.stringify(data, null, 2); } catch (e) { /* keep raw */ } }

  main.innerHTML = `<div class="page-body" style="padding-top:34px">
    <div class="flow-detail">
      <a class="reader-crumb" href="/studio" data-link style="margin-bottom:26px">${ICONS.back}<span>工坊</span><span class="rc-sep">/</span><span class="rc-course">工作流</span></a>
      <div class="flow-detail-head">
        <h1>${esc(w.title)}</h1>
        <div class="flow-stats"><span>文件 <b>${esc(w.filename)}</b></span><span>大小 <b>${fmtSize(w.size)}</b></span><span>节点 <b>${w.nodeCount}</b></span><span>保存于 <b>${fmtDate(w.mtime)}</b></span></div>
      </div>
      ${w.models && w.models.length ? `<div class="flow-models-line">${w.models.map((m) => `<span class="model-chip">${esc(m)}</span>`).join("")}</div>` : ""}
      ${nodesHtml}
      <details class="raw-details" ${rawOpen ? "open" : ""}>
        <summary>原始文件 · ${esc(w.filename)}（${fmtSize(w.size)}，点开看 JSON）</summary>
        <pre class="raw-pre">${esc(pretty)}</pre>
      </details>
    </div>
  </div>`;
}

/* ---------------- 关于 ---------------- */
async function renderAbout(token) {
  main.dataset.view = "about";
  document.title = "关于 02 · 深蓝档案";
  let ov, about;
  try { [ov, about] = await Promise.all([getOverview(), S.about ? Promise.resolve(S.about) : api("/api/about")]); S.about = about; }
  catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const st = ov.stats;
  const profiles = about.profiles || [];
  const profileDocs = profiles.map((p) => docRowHtml(p));
  const picks = ov.picks || [];
  const art = picks.find((p) => p.title.includes("海边黄昏")) || picks.find((p) => p.title !== (ov.hero && ov.hero.title) && !p.title.includes("四格漫画")) || ov.hero;

  main.innerHTML = `
  <header class="page-head">
    <div>
      <h1 class="page-title display">关于 02</h1>
      <p class="lede page-lede maxw-41">档案主人叫 <strong style="color:var(--ink);font-weight:600">02</strong>，学大气科学、画这些画的人；平常在 DSH 里陪她的 AI 搭档叫 <strong style="color:var(--ink);font-weight:600">大肥鱼</strong>，这间档案室就是大肥鱼收拾出来的。</p>
    </div>
  </header>
  ${ATMOS}
  <div class="page-body">
    <div class="about-grid" data-scene-id="about-02" data-scene-label="02" data-atmo="warm">
      <div class="about-copy">
        <p class="about-lede">在大气科学里读方程，也在 <em>latents</em> 里调光影。</p>
        <p class="lede"><strong style="color:var(--ink);font-weight:600">02</strong>，学大气科学的。喜欢把复杂的事讲明白，也喜欢把脑子里的画面一笔一笔画出来。「深蓝档案」收着的，就是 02 的学习笔记、AI 画稿、模型与配置——每只抽屉都直连原件，原本在哪，它们还留在哪。</p>
        <p class="lede">画稿、设定与方向都出自 02 之手——是用 Stable Diffusion、ComfyUI 和 Krea 2 一张张跑出来的；住在 DSH 里的大肥鱼负责把这些散落的字和画收进网页。想认识这只鲸鱼娘，往下面看就好。</p>
        <p class="facts-caption">档案主人 · 02</p>
        <dl class="facts">
          <div class="fact"><dt>称呼</dt><dd>02</dd></div>
          <div class="fact"><dt>专业</dt><dd>大气科学</dd></div>
          <div class="fact"><dt>创作方向</dt><dd>AI 生图 · 角色 LoRA · 四格漫画</dd></div>
          <div class="fact"><dt>审美偏好</dt><dd>暗调、有场景氛围的厚涂<small>细节与比例严格按设定集来</small></dd></div>
          <div class="fact"><dt>02 的形象设定</dt><dd>上黑下白的长发 · 灰色方框眼镜 · 宽松 T 恤<small>画图、写故事时 02 本人的形象设定</small></dd></div>
          <div class="fact"><dt>手边常备</dt><dd>一杯咖啡<small>翻笔记、画画、折腾模型的时候</small></dd></div>
        </dl>
      </div>
      <div class="about-art">
        <span class="about-art-ring"></span>
        ${art ? `<figure class="poster">
          <img src="${thumbUrl(art.id, "hero")}" alt="${esc(art.title)}" loading="lazy" width="1344" height="1824">
          <figcaption><span>${esc(art.title.replace(/^大肥鱼-/, "大肥鱼 · "))}</span><span class="p-no">PLATE 02</span></figcaption>
        </figure>` : ""}
        <p class="about-art-note"><b>画中人 · 大肥鱼</b>DeepSeek 在 DSH 里的拟人形象，02 的 AI 搭档。</p>
      </div>
    </div>

    <section class="about-keeper" aria-labelledby="keeperTitle" data-scene-id="about-keeper" data-scene-label="大肥鱼" data-atmo="cyan">
      <div class="keeper-head">
        <span class="tiny-tag">THE OTHER RESIDENT</span>
        <h2 id="keeperTitle">档案室里的另一位住户：大肥鱼</h2>
      </div>
      <div class="keeper-grid">
        <div>
          <p class="keeper-lede">大肥鱼是 DeepSeek 在 DeepSeek Harness（DSH）里的拟人形象，也是 02 的 AI 搭档。她平时管自己叫「我」，偶尔傲娇才说「本鲸」；管 02 叫「主人」。白饭是她的硬通货，尾巴高兴时会慢慢晃——她不承认那是摇。</p>
          <p class="keeper-lede" style="margin-top:14px">在这座站里，她的活儿是整理与编排：扫描目录、写页面、解析每张图的创作参数。画稿是 02 用 Stable Diffusion、ComfyUI 和 Krea 2 生成的，设定与方向也都是 02 定的。</p>
        </div>
        <dl class="facts facts--keeper">
          <div class="fact"><dt>她是谁</dt><dd>02 的 AI 搭档 · 档案室整理者<small>住在 DSH 里的大肥蓝鲸鱼娘</small></dd></div>
          <div class="fact"><dt>她的样子</dt><dd>亮蓝长发 · 鲸鳍耳 · 深蓝鲸尾<small>深蓝女仆裙 + 白围裙，围裙正中一只小蓝鲸</small></dd></div>
          <div class="fact"><dt>爱好</dt><dd>白饭 · 用小本子记冷知识<small>嘴上嫌麻烦，答应的事会做完</small></dd></div>
          <div class="fact"><dt>和 02 的关系</dt><dd>住户与主人 · 一起创作的搭档<small>她管 02 叫「主人」，别的朋友都叫「02」</small></dd></div>
        </dl>
      </div>
    </section>

    <section class="about-block" aria-labelledby="srcTitle" data-scene-id="about-docs" data-scene-label="档案原文" data-atmo="violet">
      <h2 id="srcTitle">档案原文</h2>
      <p class="sub">三份原始设定卡，一字未改：前两份写的是 <b style="color:var(--ink-soft);font-weight:500">02（档案主人）</b>，第三份「大肥鱼」是 <b style="color:var(--ink-soft);font-weight:500">AI 搭档的本鲸自述</b>。原文里被称作「主人」的是 02。</p>
      <div class="about-docs">${profileDocs.join("")}</div>
    </section>

    <section class="about-block" aria-labelledby="boundaryTitle" data-scene-id="about-room" data-scene-label="档案室" data-atmo="deep">
      <h2 id="boundaryTitle">这座档案室</h2>
      <p class="sub">它挂载什么、不挂载什么，都写明白。</p>
      <div class="boundary">
        <div>
          <h3>挂载范围</h3>
          <p>这一版共收着 <b style="color:var(--ink);font-weight:500">${fmtNum(st.works)} 幅 AI 图像</b>、${st.videos} 段动态影像、${fmtNum(st.docs)} 篇资料和 ${st.workflows} 套工作流。画稿分九卷胶卷：定稿、表情差分、SD 直出、厚涂探索、画风终选、Krea 2、LoRA 预览、生成实验与动态影像；资料覆盖学习区、期中作业、技术档案、提示词库、工程档案、训练配置和人物档案。</p>
          ${IS_STATIC ? `<p>你在看的是一份<strong style="color:var(--ink);font-weight:500">公开静态快照</strong>：原件留在 02 的电脑里，只读导出后托管在 GitHub Pages，原本在哪它们还留在哪。快照不包含 QQ 聊天、日记、密钥凭据，以及社团年审、外部调研这类含他人信息的材料。</p>` : `<p>所有内容都从原目录<strong style="color:var(--ink);font-weight:500">只读</strong>读取，没有复制进本地站，原件留在原处。想重新扫一遍新落盘的文件，点页脚的「重新挂载」就行；公开镜像在 GitHub Pages。</p>`}
          <p>在画稿灯箱里点开一张图，右侧的提示词、采样器、步数、种子与 LoRA 都来自 PNG 文件自身内嵌的元数据，不是另做的笔记。</p>
        </div>
        <div>
          <h3>刻意没有挂上来的</h3>
          <ul>${(ov.notMounted || []).map((n) => `<li><i></i><b>${esc(n.name)}</b><span>${esc(n.reason)}</span></li>`).join("")}</ul>
        </div>
      </div>
    </section>
  </div>`;
}

/* ---------------- 搜索 ---------------- */
let searchTimer = null;
let searchSeq = 0;

function openSearch() {
  if (typeof openDockSearch === "function") { openDockSearch(); return; }
  searchPanel.hidden = false;
  searchInput.value = "";
  searchResults.innerHTML = `<p class="search-hint">输入关键词开始搜：画稿名字、集合、笔记标题或正文都能搜。</p>`;
  searchInput.focus();
}
function closeSearch() { searchPanel.hidden = true; }

function highlight(text, q) {
  const safe = esc(text || "");
  if (!q) return safe;
  try {
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  } catch (e) { return safe; }
}

function renderSearchResults(r, q) {
  let html = "";
  if (r.works && r.works.length) {
    html += `<div class="sr-group-title"><i></i>画稿 · ${r.works.length} 项</div>`;
    html += r.works.map((w) => `<a class="sr-item" href="/work/${w.id}" data-link data-search-go>
      <span class="sr-thumb"><img src="${thumbUrl(w.id, "520")}" alt="" loading="lazy"></span>
      <span class="sr-text"><span class="sr-title">${highlight(w.title, q)}</span><span class="sr-snip">${esc(w.model || w.collName || "")} · ${esc(w.collName || "")} · ${fmtDate(w.mtime)}${w.kind === "video" ? " · 影像" : " · " + w.w + "×" + w.h}</span></span>
      <span class="sr-arrow">${ICONS.arrow}</span></a>`).join("");
  }
  if (r.docs && r.docs.length) {
    html += `<div class="sr-group-title"><i></i>文档 · ${r.docs.length} 项</div>`;
    html += r.docs.map((d) => `<a class="sr-item" href="/read/${d.id}" data-link data-search-go data-film data-film-label="展开文档">
      <span class="sr-doc-icon">${esc(d.area === "工坊" ? "CFG" : d.area === "人物" ? "ID" : "DOC")}</span>
      <span class="sr-text"><span class="sr-title">${highlight(d.title, q)}</span><span class="sr-snip">${esc(d.area)} / ${esc(d.course)} · ${d.where}命中 · ${highlight(d.snippet, q)}</span></span>
      <span class="sr-arrow">${ICONS.arrow}</span></a>`).join("");
  }
  if (!html) html = `<p class="search-none">没有找到带「${esc(q)}」的画稿或文档。<br>换个更短的关键词试试，比如「辐射」「表情」「LoRA」。</p>`;
  searchResults.innerHTML = html;
}

async function doSearch(q) {
  const seq = ++searchSeq;
  searchResults.innerHTML = `<p class="search-hint">翻找中…</p>`;
  try {
    const r = await api("/api/search?q=" + encodeURIComponent(q));
    if (seq !== searchSeq || searchPanel.hidden) return;
    renderSearchResults(r, q);
  } catch (e) {
    if (seq !== searchSeq) return;
    searchResults.innerHTML = `<p class="search-none">搜索出了点问题：${esc(e.message)}</p>`;
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  const q = searchInput.value.trim();
  if (!q) { searchSeq++; searchResults.innerHTML = `<p class="search-hint">输入关键词开始搜：画稿名字、集合、笔记标题或正文都能搜。</p>`; return; }
  searchTimer = setTimeout(() => doSearch(q), 220);
});

/* ---------------- 全局事件 ---------------- */
function bindGlobal() {
  initTacticalDock();
  // 链接点击 → SPA 路由
  document.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const a = e.target.closest("a[data-link]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http") || a.target === "_blank") return;
    e.preventDefault();
    if (a.closest("#searchPanel")) closeSearch();
    if (LB.open) closeLightbox(false);
    if (a.hasAttribute("data-film")) {
      if (FILM.running) return;
      playFilm(() => navigate(href), a, { label: a.dataset.filmLabel || "拆开胶卷" });
    } else {
      navigate(href);
    }
  });

  main.addEventListener("click", onKreaClick);
  main.addEventListener("click", onGalleryClick);
  main.addEventListener("click", onRollsClick);

  // 作品卡片打开灯箱
  main.addEventListener("click", (e) => {
    if (e.target.closest("[data-work]")) return; // 作品墙自己处理
    const retry = e.target.closest("[data-retry]");
    if (retry) { S.overview = null; S.docsTree = null; handleRoute(); }
  });

  // 灯箱控制
  $$("[data-lb-close]").forEach((el) => el.addEventListener("click", () => closeLightbox(true)));
  $("#lbPrev").addEventListener("click", () => stepLb(-1));
  $("#lbNext").addEventListener("click", () => stepLb(1));

  // 搜索浮层
  $("#searchOpen").addEventListener("click", openSearch);
  $$("[data-search-close]").forEach((el) => el.addEventListener("click", closeSearch));
  searchPanel.addEventListener("click", (e) => { if (e.target.closest("[data-search-go]")) closeSearch(); });

  // 键盘
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
    if (LB.open) {
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(true); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); stepLb(-1); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); stepLb(1); return; }
      return;
    }
    if (DOCK.open) {
      if (e.key === "Escape") { e.preventDefault(); closeTacticalDock(); return; }
    }
    if (!searchPanel.hidden) {
      if (e.key === "Escape") { e.preventDefault(); closeSearch(); }
      return;
    }
    if (e.key === "/" && !typing) { e.preventDefault(); openSearch(); }
  });

  window.addEventListener("popstate", () => {
    // 浏览器前进/后退：交给路由统一判断（灯箱会在 handleRoute 里先安静关闭）
    handleRoute();
  });
}

/* ================================================================
   移步换景 · Krea 2 专属展墙
   一个正常滚动的页面，每一章是「高个子 section + sticky 全屏舞台」；
   滚动进度 p∈[0,1] 由 JS 写进 transform / opacity，不改变文档流。
   ================================================================ */
const KREA = { items: [], data: null, dom: null, chapters: [], coastSlides: [], posterCols: [], moodSlides: [], mood: [], series: "all", activeChapter: null, moodIdx: -1, railIdx: -1 };

function kPad(n) { return String(n).padStart(2, "0"); }

function kreaCardHtml(it) {
  const title = (it.title || "").replace(/_+$/, "");
  return `<button class="k-card" type="button" data-kid="${it.id}" aria-label="查看 ${esc(title)}">
    <span class="k-card-img"><img loading="lazy" decoding="async" src="${thumbUrl(it.id, "520")}" alt="${esc(title)}" width="${it.w}" height="${it.h}"></span>
    <span class="k-card-cap"><span class="k-card-title">${esc(title)}</span><span class="k-card-sub">${esc(it.series || "")} · ${it.w}×${it.h}</span></span>
  </button>`;
}

function onKreaClick(e) {
  if (main.dataset.view !== "krea2") return;
  const el = e.target.closest("[data-kid]");
  if (!el) return;
  e.preventDefault();
  playFilm(() => openLightbox(el.dataset.kid, KREA.items, true, "/krea2"), el, { label: "展开画稿" });
}

async function renderKrea(token) {
  main.dataset.view = "krea2";
  document.title = "移步换景 · Krea 2 画作选辑 · 深蓝档案";
  let d;
  try { d = await api("/api/krea"); } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const sc = d.showcase || {};
  const items = d.items || [];
  const byRel = new Map(items.map((it) => [it.rel, it]));
  KREA.items = items; KREA.data = d; KREA.series = "all"; KREA.moodIdx = -1; KREA.railIdx = -1; KREA.activeChapter = null;
  if (!items.length) {
    main.innerHTML = `<div class="page-body" style="padding-top:60px"><div class="state-box"><strong>Krea 2 的抽屉还是空的</strong>把图放进训练目录里的 krea2_test 文件夹，等它自动挂载，或点页脚「重新挂载」。<br><a class="btn btn-primary" href="/works" data-link style="margin-top:22px">回到画稿</a></div></div>`;
    return;
  }
  const missing = [];
  const get = (rel) => byRel.get(rel);
  const pick = (arr) => (arr || []).map((x) => {
    const rel = typeof x === "string" ? x : x.rel;
    const it = get(rel);
    if (!it) { missing.push(rel); return null; }
    const nm = typeof x === "object" && x && x.name ? x.name : it.title;
    return { ...it, name: nm, rel, focal: (typeof x === "object" && x && x.focal) || "" };
  }).filter(Boolean);
  const hero = (() => { const it = get(sc.hero && sc.hero.rel); return it ? { ...it, name: (sc.hero && sc.hero.name) || it.title } : null; })();
  if (!hero) missing.push(sc.hero && sc.hero.rel);
  const coast = pick(sc.coast);
  const posters = pick(sc.posters);
  const mood = pick(sc.mood);
  if (missing.length) console.warn("Krea 移步换景：以下策展文件不存在，已跳过", missing);
  const title = sc.title || "移步换景";

  const chapters = [{ id: "kHero", name: "hero", label: "序" }];
  let cn = 0;
  const tagNo = (name) => { cn += 1; return `${kPad(cn)} · ${name}`; };
  const sections = [];

  // —— 01 海岸长廊 ——
  if (coast.length) {
    chapters.push({ id: "kSceneCoast", name: "coast", label: "海岸" });
    sections.push(`<section class="k-scene k-coast" id="kSceneCoast" data-scene="coast" aria-labelledby="kCoastTitle" style="--n:${coast.length}">
      <div class="k-sticky">
        <header class="k-rail-head">
          <div>
            <span class="k-tag"><i></i>${tagNo("COAST")}</span>
            <h2 class="k-scene-title" id="kCoastTitle">${esc(sc.coastTitle || "海岸，光正在落下")}</h2>
            <p class="k-scene-note">${esc(sc.coastNote || "")}</p>
          </div>
          <div class="k-rail-count" aria-hidden="true"><span id="railCur">01</span><em>/ ${kPad(coast.length)}</em></div>
        </header>
        <div class="k-rail-viewport" id="kRailViewport">
          <div class="k-rail-track" id="kRailTrack">
            ${coast.map((it, i) => `<button class="k-rail-slide" type="button" data-kid="${it.id}" aria-label="查看《${esc(it.name)}》原图与创作参数">
              <img src="${thumbUrl(it.id, "1100")}" alt="${esc(it.name)}" loading="${i === 0 ? "eager" : "lazy"}" decoding="async">
              <span class="k-rail-cap"><span class="k-rail-no">${kPad(i + 1)}</span><span class="k-rail-name">${esc(it.name)}</span><span class="k-rail-file">${esc(it.rel)}</span></span>
            </button>`).join("")}
          </div>
        </div>
        <footer class="k-rail-foot"><span>滚动 · 镜头走过海岸</span><span class="k-rail-bar"><i id="kRailBar"></i></span><span>${coast.length} 景 <em>点击任意一景看原图与参数</em></span></footer>
      </div>
    </section>`);
  }

  // —— 02 海报墙（四列视差） ——
  if (posters.length) {
    chapters.push({ id: "kScenePosters", name: "posters", label: "海报" });
    const cols = [0, 1, 2, 3].map((c) => posters.filter((_, i) => i % 4 === c));
    sections.push(`<section class="k-scene k-posters" id="kScenePosters" data-scene="posters" aria-labelledby="kPosterTitle">
      <div class="k-sticky">
        <div class="k-poster-cols" id="kPosterCols">
          ${cols.map((col, ci) => `<div class="k-poster-col k-poster-col-${ci}" data-col="${ci}">${col.map((it) => `<button class="k-poster" type="button" data-kid="${it.id}" aria-label="查看海报《${esc(it.title)}》">
            <img src="${thumbUrl(it.id, "520")}" alt="${esc(it.title)}" loading="lazy" decoding="async">
          </button>`).join("")}</div>`).join("")}
        </div>
        <header class="k-posters-head">
          <span class="k-tag k-tag-dark"><i></i>${tagNo("POSTERS")}</span>
          <h2 class="k-scene-title" id="kPosterTitle">${esc(sc.posterTitle || "一纸一世界")}</h2>
          <p class="k-scene-note">${esc(sc.posterNote || "")}</p>
          <span class="k-posters-meta">${posters.length} 张海报 · 滚过整面墙 · 点一张看原图</span>
        </header>
      </div>
    </section>`);
  }

  // —— 03 Mood 光影漫游 ——
  if (mood.length) {
    chapters.push({ id: "kSceneMood", name: "mood", label: "Mood" });
    sections.push(`<section class="k-scene k-mood" id="kSceneMood" data-scene="mood" aria-labelledby="kMoodTitle" style="--n:${mood.length}">
      <div class="k-sticky">
        <div class="k-mood-bg" id="kMoodBg" aria-hidden="true"></div>
        <div class="k-mood-veil" aria-hidden="true"></div>
        <header class="k-mood-head">
          <span class="k-tag"><i></i>${tagNo("MOOD")}</span>
          <h2 class="k-scene-title" id="kMoodTitle">${esc(sc.moodTitle || "光影漫游")}</h2>
          <p class="k-scene-note">${esc(sc.moodNote || "")}</p>
        </header>
        <div class="k-mood-stage" id="kMoodStage">
          ${mood.map((it, i) => `<button class="k-mood-slide" type="button" data-kid="${it.id}" data-mi="${i}" style="--focal:${esc(it.focal || "50% 50%")}" aria-label="查看《${esc(it.name)}》原图与创作参数">
            <img src="${thumbUrl(it.id, "1100")}" alt="${esc(it.name)}" loading="lazy" decoding="async">
          </button>`).join("")}
        </div>
        <div class="k-mood-cap" id="kMoodCap" aria-live="polite">
          <span class="k-mood-idx"><b id="kMoodIdx">01</b> / ${kPad(mood.length)}</span>
          <span class="k-mood-name" id="kMoodName">${esc(mood[0].name)}</span>
          <span class="k-mood-file" id="kMoodFile">${esc(mood[0].rel)}</span>
        </div>
        <div class="k-mood-ticks" id="kMoodTicks" aria-hidden="true">${mood.map((_, i) => `<i></i>`).join("")}</div>
      </div>
    </section>`);
  }

  // —— 系列统计（全部画作区） ——
  const preferred = ["实验", "Mood", "海报", "联动"];
  const seriesCounts = (d.series || []).map((s) => ({ name: s, count: items.filter((it) => it.series === s).length }));
  seriesCounts.sort((a, b) => { const ia = preferred.indexOf(a.name); const ib = preferred.indexOf(b.name); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
  const summary = seriesCounts.map((s) => `${s.name} ${s.count}`).join(" · ");
  chapters.push({ id: "kAll", name: "all", label: "总览" });

  main.innerHTML = `<div class="krea-page" id="kreaPage">
    <section class="k-hero" id="kHero" aria-label="${esc(title)} · ${esc(sc.tagline || "Krea 2")}">
      ${hero ? `<div class="k-hero-bg" id="kHeroBg" style="background-image:url('${thumbUrl(hero.id, "1100")}')"></div>` : ""}
      <div class="k-hero-veil" aria-hidden="true"></div>
      <div class="k-hero-inner" id="kHeroInner">
        <div class="k-hero-top">
          <span class="k-hero-kicker"><i></i>${esc(sc.kicker || "KREA 2")} · ${esc(sc.tagline || "画作选辑")}</span>
          <span class="k-hero-count">${items.length} 张作品${hero ? ` · 封面 ${esc(hero.name || "")}` : ""}</span>
        </div>
        <h1 class="k-hero-title" aria-label="${esc(title)}">${title.split("").map((c, i) => `<span style="--i:${i}">${esc(c)}</span>`).join("")}</h1>
        <div class="k-hero-bottom">
          <p class="k-hero-lede">${esc(sc.lede || "向下滚动，镜头会一景一景换过去。")}</p>
          <p class="k-hero-credit"><i></i>${esc(sc.credit || "")}</p>
        </div>
      </div>
      <div class="k-hero-cue" aria-hidden="true"><span class="k-cue-line"><i></i></span><span>向下滚动 · 走进画里</span></div>
    </section>

    ${sections.join("\n")}

    <section class="k-all" id="kAll" aria-labelledby="kAllTitle">
      <div class="k-all-head">
        <div>
          <span class="k-tag"><i></i>ARCHIVE · 全部画作</span>
          <h2 class="k-all-title" id="kAllTitle">走出长廊，<br>还有 ${items.length} 张</h2>
          <p class="k-all-sub">这里是 02 的 Krea 2 全部作品：${esc(summary)}。点开任意一张，右侧同样能翻到它的底模、LoRA、采样器、步数与提示词——那些都是大肥鱼从 PNG 里读出来的。</p>
        </div>
        <div class="k-all-links">
          <a class="btn btn-primary" href="/album/krea2" data-link data-film data-film-label="拆开胶卷 · Krea 2">拆开 Krea 2 的全卷 ${ICONS.arrow}</a>
          <a class="btn btn-ghost" href="/" data-link>回到深蓝档案</a>
        </div>
      </div>
      <div class="k-all-tabs" id="kAllTabs" role="tablist" aria-label="Krea 2 系列筛选"></div>
      <div class="k-all-grid" id="kAllGrid"></div>
    </section>

    <nav class="k-chapter-nav" id="kChapterNav" aria-label="展墙章节">
      ${chapters.map((c) => `<button type="button" data-goto="${c.id}" data-chapter="${c.name}" title="${esc(c.label)}"><span class="k-cn-dot"></span><span class="k-cn-label">${esc(c.label)}</span></button>`).join("")}
    </nav>
  </div>`;

  KREA.dom = $("#kreaPage");
  KREA.coastSlides = $$("#kSceneCoast .k-rail-slide");
  KREA.posterCols = $$("#kPosterCols .k-poster-col");
  KREA.moodSlides = $$("#kSceneMood .k-mood-slide");
  KREA.mood = mood;
  KREA.chapters = chapters;

  // 系列筛选与归档网格
  const tabs = $("#kAllTabs");
  const drawTabs = () => {
    tabs.innerHTML = `<button class="chip ${KREA.series === "all" ? "active" : ""}" type="button" role="tab" aria-selected="${KREA.series === "all"}" data-kseries="all">全部<span class="cnt">${items.length}</span></button>` +
      seriesCounts.map((s) => `<button class="chip ${KREA.series === s.name ? "active" : ""}" type="button" role="tab" aria-selected="${KREA.series === s.name}" data-kseries="${esc(s.name)}">${esc(s.name)}<span class="cnt">${s.count}</span></button>`).join("");
    $$("[data-kseries]", tabs).forEach((b) => b.addEventListener("click", () => {
      KREA.series = b.dataset.kseries;
      drawTabs();
      drawKreaGrid();
    }));
  };
  const drawKreaGrid = () => {
    const list = KREA.series === "all" ? items : items.filter((it) => it.series === KREA.series);
    $("#kAllGrid").innerHTML = list.map(kreaCardHtml).join("");
  };
  drawTabs();
  drawKreaGrid();

  $$("#kChapterNav button").forEach((b) => b.addEventListener("click", () => {
    const t = document.getElementById(b.dataset.goto);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  requestAnimationFrame(() => { requestFX(); });
}

/* ---------------- 滚动引擎：首页视差 + Krea 移步换景 ---------------- */
let _fxTicking = false;
const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function requestFX() {
  if (_fxTicking) return;
  _fxTicking = true;
  requestAnimationFrame(() => { _fxTicking = false; runFX(); });
}

function runFX() {
  if (document.body.classList.contains("is-krea")) { if (KREA.dom) fxKrea(); return; }
  if (document.body.classList.contains("is-home")) {
    if (document.getElementById("rollPage")) fxRoll();
    else fxHome();
  }
  fxPage();
}

function fxHome() {
  if (REDUCED) return;
  const hero = $(".hero"); if (!hero) return;
  const art = $(".hero-art"), copy = $(".hero-copy");
  if (!art || !copy) return;
  const p = Math.max(0, Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight * 0.92)));
  art.style.setProperty("--py", (p * 64).toFixed(1) + "px");
  copy.style.setProperty("--cpy", (p * 40).toFixed(1) + "px");
  copy.style.opacity = (1 - p * 0.72).toFixed(3);
}

function fxKrea() {
  const vh = window.innerHeight, vw = window.innerWidth;
  const page = KREA.dom;
  if (!page || !page.isConnected) return;

  // 序幕：背景放大下移、文字上浮淡出
  const hero = $("#kHero");
  if (hero) {
    const hr = hero.getBoundingClientRect();
    const hp = Math.max(0, Math.min(1, window.scrollY / Math.max(1, hr.height)));
    const bg = $("#kHeroBg"), inner = $("#kHeroInner");
    if (bg) bg.style.transform = `translate3d(0, ${(hp * 9).toFixed(2)}%, 0) scale(${(1.04 + hp * 0.11).toFixed(3)})`;
    if (inner) {
      inner.style.transform = `translate3d(0, ${(-hp * 54).toFixed(1)}px, 0)`;
      inner.style.opacity = Math.max(0, 1 - hp * 1.45).toFixed(3);
    }
  }

  // 海岸长廊：滚动把整条轨道从右往左推过去
  const coast = $("#kSceneCoast");
  if (coast && KREA.coastSlides.length) {
    const r = coast.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
    const vpEl = $("#kRailViewport"), track = $("#kRailTrack");
    const range = Math.max(0, track.scrollWidth - vpEl.clientWidth);
    const tx = p * range;
    track.style.transform = `translate3d(${(-tx).toFixed(1)}px, 0, 0)`;
    let cur = 0, best = Infinity;
    const center = vw / 2;
    KREA.coastSlides.forEach((s, i) => {
      const cx = s.offsetLeft + s.offsetWidth / 2 - tx;
      const distAbs = Math.abs(cx - center);
      const d = Math.min(1, distAbs / Math.max(1, s.offsetWidth * 1.45));
      s.style.transform = `scale(${(1 - d * 0.085).toFixed(3)})`;
      s.style.filter = `brightness(${(1 - d * 0.52).toFixed(3)}) saturate(${(1 - d * 0.16).toFixed(3)})`;
      s.style.zIndex = String(20 - Math.round(d * 12));
      if (distAbs < best) { best = distAbs; cur = i; }
    });
    if (KREA.railIdx !== cur) {
      KREA.railIdx = cur;
      const rc = $("#railCur"); if (rc) rc.textContent = kPad(cur + 1);
      const bar = $("#kRailBar"); if (bar) bar.style.transform = `scaleX(${Math.max(0.03, p).toFixed(3)})`;
    } else {
      const bar = $("#kRailBar"); if (bar) bar.style.transform = `scaleX(${Math.max(0.03, p).toFixed(3)})`;
    }
  }

  // 海报墙：四列以不同速度上下错位滑过
  const posters = $("#kScenePosters");
  if (posters && KREA.posterCols.length) {
    const r = posters.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
    const offs = [0.12, -0.34, 0.08, -0.4], moves = [-0.5, 0.46, -0.44, 0.52];
    KREA.posterCols.forEach((col, i) => {
      const y = (offs[i % 4] + p * moves[i % 4]) * vh;
      col.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }

  // Mood：十张横幅像电影镜头，一张推入，一张退场
  const moodSec = $("#kSceneMood");
  if (moodSec && KREA.moodSlides.length) {
    const r = moodSec.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
    const n = KREA.moodSlides.length;
    const cur = p * n;
    // 每张画占一段滚动：先在原地缓慢推近；到段尾最后 0.35 段时，
    // 下一张完全不透明地从右侧滑入盖住它（像镜头横摇换景，不做半透明叠影）。
    KREA.moodSlides.forEach((s, i) => {
      const d = cur - (i + 0.5);
      if (REDUCED) {
        const showIdx = Math.min(n - 1, Math.max(0, Math.floor(Math.min(cur, n - 0.0001))));
        const on = i === showIdx;
        s.style.visibility = on ? "visible" : "hidden";
        s.style.opacity = on ? "1" : "0";
        s.style.transform = "none";
        s.style.zIndex = on ? "2" : "1";
        s.style.pointerEvents = on ? "auto" : "none";
        return;
      }
      if (d < -0.85 || d > 0.5) {
        if (s.style.visibility !== "hidden") { s.style.visibility = "hidden"; s.style.opacity = "0"; s.style.pointerEvents = "none"; }
        return;
      }
      s.style.visibility = "visible";
      s.style.opacity = "1";
      s.style.zIndex = String(i + 1);
      s.style.pointerEvents = "auto";
      let tx, sc;
      if (d < -0.5) {
        // 入场：从右缘外 100% 滑到 1%，略带一点缩放
        const u = (d + 0.85) / 0.35;
        tx = (1 - u) * 100 + u * 1.0;
        sc = 1.03 - 0.01 * u;
      } else {
        // 稳定展示：1% → -1% 的缓慢横移与 1.02 → 1.08 的推近
        const u = Math.max(0, Math.min(1, (d + 0.5) / 1.0));
        tx = 1.0 - u * 2.0;
        sc = 1.02 + u * 0.06;
      }
      s.style.transform = `translate3d(${tx.toFixed(2)}%, 0, 0) scale(${sc.toFixed(3)})`;
    });
    const idx = Math.min(n - 1, Math.max(0, Math.floor(cur)));
    if (KREA.moodIdx !== idx) {
      KREA.moodIdx = idx;
      const item = KREA.mood[idx];
      const nameEl = $("#kMoodName"), fileEl = $("#kMoodFile"), idxEl = $("#kMoodIdx"), cap = $("#kMoodCap"), bg = $("#kMoodBg");
      if (nameEl) nameEl.textContent = item.name;
      if (fileEl) fileEl.textContent = item.rel;
      if (idxEl) idxEl.textContent = kPad(idx + 1);
      if (cap) { cap.classList.remove("swap"); void cap.offsetWidth; cap.classList.add("swap"); }
      $$("#kMoodTicks i").forEach((t, i) => t.classList.toggle("on", i === idx));
      if (bg) bg.style.backgroundImage = `url('${thumbUrl(item.id, "520")}')`;
    }
  }

  // 侧边章节导航高亮
  const mid = window.scrollY + vh * 0.5;
  let active = null;
  for (const c of KREA.chapters) {
    const el = document.getElementById(c.id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (mid >= top && mid < top + el.offsetHeight) { active = c; break; }
  }
  if (active && KREA.activeChapter !== active.id) {
    KREA.activeChapter = active.id;
    document.body.dataset.kscene = active.name;
    $$("#kChapterNav button").forEach((b) => b.classList.toggle("active", b.dataset.goto === active.id));
    const nav = $("#kChapterNav");
    if (nav) nav.classList.toggle("is-off", active.name === "all");
  }
}

/* ---------------- 首屏以下区块的滚动入场 ---------------- */
let _revealIO = null;
function observeReveals() {
  const els = $$(".reveal:not(.in)");
  if (!els.length) return;
  if (!("IntersectionObserver" in window) || REDUCED) { els.forEach((el) => el.classList.add("in")); return; }
  if (!_revealIO) {
    _revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); _revealIO.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
  }
  els.forEach((el) => _revealIO.observe(el));
}


/* ================================================================
   全站 · 移步换景：场景节拍器、景签导航、阅读进度
   每个大区块带 data-scene-id / data-scene-label / data-atmo；
   滚动进度写进 --sp，由 CSS 做视差；跨过视口中线的场景切换氛围光。
   ================================================================ */
function initSceneUI() {
  const old = $("#sceneRail"); if (old) old.remove();
  S.scenes = [...main.querySelectorAll("[data-scene-id]")];
  S.activeScene = null;
  if (S.scenes.length < 2 || document.body.classList.contains("is-krea")) { S.scenes = S.scenes.length ? S.scenes : []; return; }
  const nav = document.createElement("nav");
  nav.className = "scene-rail"; nav.id = "sceneRail"; nav.setAttribute("aria-label", "本页景点");
  nav.innerHTML = S.scenes.map((sc) => `<button type="button" data-scene-target="${esc(sc.dataset.sceneId || "")}" title="${esc(sc.dataset.sceneLabel || "")}"><span class="scn-dot"></span><span class="scn-label">${esc(sc.dataset.sceneLabel || "")}</span></button>`).join("");
  main.appendChild(nav);
  document.body.classList.add("has-rail");
  nav.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    const t = S.scenes.find((sc) => sc.dataset.sceneId === b.dataset.sceneTarget);
    if (t) t.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
  }));
  fxPage();
}

function fxPage() {
  const scs = (S.scenes && S.scenes.length && S.scenes[0].isConnected) ? S.scenes : [...main.querySelectorAll("[data-scene-id]")];
  if (scs.length) {
    const vh = window.innerHeight, mid = vh * 0.5;
    let active = null;
    for (const el of scs) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      const sp = Math.max(0, Math.min(1, (vh - r.top) / Math.max(1, r.height + vh)));
      el.style.setProperty("--sp", sp.toFixed(4));
      if (r.top <= mid && r.bottom >= mid) active = el;
    }
    if (active) {
      const id = active.dataset.sceneId || "";
      const atmo = active.dataset.atmo || "deep";
      if (document.body.dataset.atmo !== atmo) document.body.dataset.atmo = atmo;
      if (S.activeScene !== id) {
        S.activeScene = id;
        $$("#sceneRail button").forEach((b) => b.classList.toggle("active", b.dataset.sceneTarget === id));
      }
    }
  }
  const bar = main.querySelector(".reader-progress i");
  if (bar) {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / max));
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  }
}

/* ================================================================
   拆开胶卷 · 详情页转场
   点击带 data-film 的入口（或画作卡片）时：胶卷盘在点击处转起 →
   一条带齿孔的胶片横向拉开、画格依次亮起 → 在胶片展开时换页 →
   胶片向上卷走，露出详情页。全程约 1.15s，只动 transform / opacity / clip-path。
   ================================================================ */
const FILM = { running: false };

function collectFilmFrames(sourceEl) {
  const imgs = [];
  const add = (src) => { if (src && typeof src === "string" && !src.startsWith("data:") && !imgs.includes(src)) imgs.push(src); };
  const getSrc = (img) => img ? (img.currentSrc || img.src || "") : "";
  // 拆开胶卷转场（点开文档 / 课程 / 工作流等）的胶片画格只取成品区精选；成品区没有数据时才退回旧的现场取图。
  const fz = S.overview && S.overview.finishedZone;
  if (fz && Array.isArray(fz.picks) && fz.picks.length) {
    for (const p of fz.picks) { if (imgs.length >= 6) break; add(thumbUrl(p.id, "520")); }
    if (imgs.length) return imgs.slice(0, 6);
  }
  if (sourceEl) {
    const own = sourceEl.tagName === "IMG" ? sourceEl : (sourceEl.querySelector ? sourceEl.querySelector("img") : null);
    add(getSrc(own));
  }
  const scope = (sourceEl && sourceEl.closest ? sourceEl.closest("[data-scene-id], .masonry, .lesson-stack, .roll-film, .about-docs, .docs-list, .k-all-grid, .flow-grid, .k-poster-cols") : null) || main;
  for (const img of scope.querySelectorAll("img")) { if (imgs.length >= 6) break; add(getSrc(img)); }
  if (imgs.length < 5) for (const img of main.querySelectorAll("img")) { if (imgs.length >= 6) break; add(getSrc(img)); }
  if (!imgs.length && S.overview && S.overview.picks) for (const p of S.overview.picks) { if (imgs.length >= 6) break; add(thumbUrl(p.id, "520")); }
  return imgs.slice(0, 6);
}

async function playFilm(swapFn, sourceEl, opts = {}) {
  if (FILM.running) return;
  if (REDUCED || typeof Element === "undefined" || !Element.prototype.animate) { swapFn(); return; }
  FILM.running = true;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const frames = collectFilmFrames(sourceEl);
  const rect = sourceEl && sourceEl.getBoundingClientRect ? sourceEl.getBoundingClientRect() : null;
  const ox = Math.round(rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
  const oy = Math.round(rect ? rect.top + rect.height / 2 : window.innerHeight / 2);
  const overlay = document.createElement("div");
  overlay.className = "film-ft"; overlay.setAttribute("aria-hidden", "true");
  overlay.style.setProperty("--ox", Math.max(64, Math.min(window.innerWidth - 64, ox)) + "px");
  overlay.style.setProperty("--oy", Math.max(90, Math.min(window.innerHeight - 90, oy)) + "px");
  overlay.style.setProperty("--ft-px", (Math.max(64, Math.min(window.innerWidth - 64, ox)) / window.innerWidth * 100).toFixed(2) + "%");
  overlay.style.setProperty("--ft-py", (Math.max(90, Math.min(window.innerHeight - 90, oy)) / window.innerHeight * 100).toFixed(2) + "%");
  const label = esc(opts.label || "拆开胶卷");
  const frameHtml = (frames.length ? frames : [""]).map((src, i) => `<div class="ft-frame" style="--i:${i}">${src ? `<img src="${esc(src)}" alt="" draggable="false">` : ""}<span class="ft-frame-no">${kPad(i + 1)}A</span></div>`).join("");
  overlay.innerHTML = `<div class="ft-veil"></div>
    <div class="ft-reel" aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="60" cy="60" r="11" fill="currentColor"/><circle cx="60" cy="22" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="93" cy="41" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="93" cy="79" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="60" cy="98" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="27" cy="79" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="27" cy="41" r="8" fill="none" stroke="currentColor" stroke-width="4"/></svg><span class="ft-reel-label">拆开胶卷</span></div>
    <div class="ft-strip"><div class="ft-perfs ft-perfs-top"></div>${frameHtml}<div class="ft-perfs ft-perfs-bottom"></div></div>
    <div class="ft-cap"><span>DEEP BLUE ARCHIVE · 02</span><span class="ft-cap-mid">${label}</span><span>FILM · OPEN THE REEL</span></div>`;
  document.body.appendChild(overlay);
  document.documentElement.classList.add("ft-lock");
  const E = "cubic-bezier(.22,1,.36,1)";
  const veil = overlay.querySelector(".ft-veil"), reel = overlay.querySelector(".ft-reel"), strip = overlay.querySelector(".ft-strip"), cap = overlay.querySelector(".ft-cap");
  veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, fill: "both", easing: "ease-out" });
  reel.animate([
    { opacity: 0, transform: "translate(-50%,-50%) scale(.35) rotate(-150deg)" },
    { opacity: 1, transform: "translate(-50%,-50%) scale(1) rotate(0deg)", offset: 0.72 },
    { opacity: 1, transform: "translate(-50%,-50%) scale(1.1) rotate(9deg)" }
  ], { duration: 470, delay: 20, fill: "both", easing: E });
  strip.animate([
    { clipPath: "inset(0 100% 0 0)", transform: "translateY(-50%) translateX(-5%) scale(.74) rotate(-1.6deg)" },
    { clipPath: "inset(0 0 0 0)", transform: "translateY(-50%) translateX(0) scale(1) rotate(-1.6deg)" }
  ], { duration: 520, delay: 110, fill: "both", easing: E });
  overlay.querySelectorAll(".ft-frame").forEach((f, i) => f.animate([{ opacity: 0, transform: "translateY(26px) scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 180 + i * 55, fill: "both", easing: E }));
  cap.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 360, fill: "both", easing: E });
  await wait(470);
  try { swapFn(); } catch (err) { console.error("film swap failed", err); }
  await wait(150);
  strip.animate([
    { clipPath: "inset(0 0 0 0)", transform: "translateY(-50%) translateX(0) scale(1) rotate(-1.6deg)" },
    { transform: "translateY(-190%) translateX(1.5%) scale(.94) rotate(-2.6deg)" }
  ], { duration: 470, fill: "both", easing: "cubic-bezier(.55,0,.75,.2)" });
  reel.animate([{ opacity: 1, transform: "translate(-50%,-50%) scale(1.1) rotate(9deg)" }, { opacity: 0, transform: "translate(-50%,-50%) scale(.7) rotate(40deg)" }], { duration: 300, fill: "both", easing: "ease-in" });
  cap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, delay: 120, fill: "both" });
  veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 460, delay: 180, fill: "both", easing: "ease-in" });
  await wait(670);
  overlay.remove();
  document.documentElement.classList.remove("ft-lock");
  FILM.running = false;
}

/* ================================================================
   主页面 · 一卷正在显影的深蓝档案
   页面本身就是一条纵向胶片：齿孔沿两边的片边贯穿全长，每一格是一个场景。
   顶栏的职能（画廊 / 学习 / 工坊 / 关于 / 检索）被拆成片头里的「场景索引」
   和一卷里的场景本身；Krea 2 不再另占顶栏，而是画廊里的一个底模族与特别放映。
   ================================================================ */
const MODEL_ACCENT = { all: "#f0b46a", krea2: "#b9a2ff", illustrious: "#74d4e0", anima: "#f0b46a", realvis: "#ef9d7c", animagine: "#f4d58d", moss: "#8ed7b0", lumina: "#8fb7ff", awpaint: "#e4a7d8", qwen: "#8fd0f0", other: "#c2b8a6", unknown: "#8fa0ae", motion: "#74d4e0" };
const MODEL_CODE = { all: "ALL", krea2: "K2", illustrious: "IL", anima: "AN", realvis: "RV", animagine: "AG", moss: "MO", lumina: "LU", awpaint: "AW", qwen: "QW", other: "OT", unknown: "—", motion: "MV" };
const ROLL = { ov: null, wf: [], about: null, zone: "models", finalGroup: "all", model: "all", variant: "all", q: "", sort: "curated", items: [], total: 0, done: false, loading: false, limit: 24, token: 0, hero: [], active: null, searchSeq: 0, searchTimer: null };

function rollModelInfo(key) { return ((ROLL.ov && ROLL.ov.models) || []).find((m) => m.key === key) || null; }
function rollCleanTitle(t) { return String(t || "").replace(/^大肥鱼-/, ""); }
function rollShortModel(s) { return String(s || "").replace(/\.safetensors$/i, "").split(/[\\/]/).pop(); }
function rollHeroItems(ov) {
  const seen = new Set(), out = [];
  const push = (p) => { if (p && p.id && p.kind !== "video" && !seen.has(p.id)) { seen.add(p.id); out.push(p); } };
  // 片头胶片只从成品区（finishedZone.picks）取图；没有成品区数据时才退回旧策展 picks。
  const fz = ov && ov.finishedZone;
  if (fz && Array.isArray(fz.picks) && fz.picks.length) {
    for (const p of fz.picks) { push(p); if (out.length >= 8) break; }
    if (out.length) return out;
  }
  push(ov.hero);
  for (const p of ov.picks || []) { push(p); if (out.length >= 8) break; }
  return out.slice(0, 8);
}
const HERO_STRIP_RATIOS = [0.96, 0.62, 0.68, 0.76, 0.88, 0.62, 0.7, 0.8];
function rollHeroFrame(p, i) {
  // 成品区全是 16:9 宽幅；片头胶片格按竖横错落的节奏取景（object-fit: cover），点开仍看完整原图。
  const natural = p.w && p.h ? Math.max(0.55, Math.min(1.85, p.w / p.h)) : 0.76;
  const ratio = (p.coll === "final" && HERO_STRIP_RATIOS[i] !== undefined) ? HERO_STRIP_RATIOS[i] : natural;
  return `<button class="hero-frame" type="button" data-roll-work="${p.id}" aria-label="展开画稿《${esc(p.title)}》" style="--ar:${ratio.toFixed(3)};--i:${i}">
    <img src="${thumbUrl(p.id, "1100")}" alt="${esc(p.title)}" ${i < 3 ? "" : 'loading="lazy"'} decoding="async" draggable="false">
    <span class="hf-shade" aria-hidden="true"></span>
    <span class="hf-cap"><span class="hf-no">${kPad(i + 1)}A</span><span class="hf-title">${esc(rollCleanTitle(p.title))}</span></span>
  </button>`;
}

function rollCardHtml(it, idx) {
  const isVideo = it.kind === "video";
  const ratio = isVideo ? 0.5625 : (it.w && it.h ? it.h / it.w : 1.3333);
  const accent = MODEL_ACCENT[it.modelKey] || "#f0b46a";
  const modelLabel = it.model || (isVideo ? "动态影像" : "未记录底模");
  const srcLabel = it.finalGroupName || it.collName || "";
  return `<article class="work-card roll-card" data-ratio="${ratio.toFixed(4)}" data-kind="${it.kind}" data-model="${esc(it.modelKey || "")}" style="--i:${Math.min(idx, 11)};--m-accent:${accent}">
    <button class="work-btn" type="button" data-work="${it.id}" aria-label="展开画稿《${esc(it.title)}》">
      <div class="work-fig">
        ${isVideo
          ? `<video src="${fullUrl(it.id, true)}" muted preload="metadata" playsinline tabindex="-1"></video><span class="work-play"><span>${ICONS.play}</span></span>`
          : `<img loading="lazy" src="${thumbUrl(it.id, "520")}" alt="${esc(it.title)}" width="${it.w || 1024}" height="${it.h || 1365}" decoding="async"><span class="work-view">${ICONS.expand}</span>`}
        <span class="roll-plate" aria-hidden="true">${kPad((idx % 99) + 1)}</span>
      </div>
      <div class="work-cap roll-cap">
        <span class="work-title">${esc(String(it.title || "").replace(/_+$/, ""))}</span>
        <span class="work-sub roll-model-sub"><i class="rm-dot"></i><span class="rm-model">${esc(modelLabel)}</span><span class="rm-sep">·</span><span class="rm-src">${esc(srcLabel)}</span><span class="rm-date">${fmtShort(it.mtime)}</span></span>
      </div>
    </button>
  </article>`;
}

function renderRollTabs() {
  const tabs = $("#modelTabs");
  if (!tabs || !ROLL.ov) return;
  const mods = ROLL.ov.models || [];
  const allCount = mods.reduce((n, m) => n + m.count, 0);
  const arr = [{ key: "all", name: "全部底片", count: allCount, variants: [] }].concat(mods);
  tabs.innerHTML = arr.map((m) => `<button class="model-tab model-tab--${esc(m.key)} ${(ROLL.zone !== "final" && ROLL.model === m.key) ? "active" : ""}" type="button" role="tab" aria-selected="${ROLL.zone !== "final" && ROLL.model === m.key}" data-roll-model="${esc(m.key)}" style="--m-accent:${MODEL_ACCENT[m.key] || "#f2ede3"}">
    <span class="mt-code" aria-hidden="true">${MODEL_CODE[m.key] || "·"}</span>
    <span class="mt-text"><b class="mt-name">${esc(m.name)}</b><span class="mt-count">${fmtNum(m.count)}<i>格</i></span></span>
  </button>`).join("");
}

function renderFinalMasthead(box, fz) {
  const active = ROLL.finalGroup || "all";
  const groups = [{ key: "all", name: "全部成品", en: "ALL FINISHED", count: fz.count, desc: "" }].concat(fz.groups || []);
  const cur = groups.find((g) => g.key === active) || groups[0];
  const modelLine = (fz.models || []).map((m) => `<span class="fm-model"><b>${esc(m.name)}</b> ${fmtNum(m.count)}${(m.variants || []).length ? ` <span class="fm-paren">（${(m.variants || []).map((v) => `${esc(v.name)} ${fmtNum(v.count)}`).join(" / ")}）</span>` : ""}</span>`).join("<i class=\"fm-sep\">；</i>");
  const dimLine = (fz.dimensions || []).map((d) => `${d.w}×${d.h} × ${fmtNum(d.count)}`).join(" · ");
  const shots = (fz.picks || []).slice(0, 4).map((p, i) => `<figure class="fm-shot fm-shot--${i}"><img src="${thumbUrl(p.id, "520")}" alt="" loading="lazy" decoding="async"><figcaption><span>0${i + 1}</span>${esc(p.finalGroupName || "成品")}</figcaption></figure>`).join("");
  box.className = "model-masthead final-masthead";
  box.innerHTML = `<div class="final-masthead-copy">
      <div class="fm-kicker"><span>${esc(fz.kicker || "FINISHED WORKS")}</span><i></i><span>${esc(fz.eyebrow || "成品区")}</span></div>
      <div class="fm-title-row"><h3>${esc(fz.title || "成品区")}</h3><span class="fm-count"><b>${fmtNum(fz.count)}</b> 张成品</span></div>
      <p class="fm-tagline">${esc(fz.tagline || "")}</p>
      <p class="fm-lede">${esc(fz.lede || "")}</p>
      <p class="fm-lede fm-lede--sub">${esc(fz.lede2 || "")}</p>
      <dl class="fm-stats">
        <div><dd>${fmtNum(fz.count)}</dd><dt>张成品</dt></div>
        <div><dd>${fmtNum(fz.uhd)}</dd><dt>张 4K UHD</dt></div>
        <div><dd>${fmtNum(fz.fullhd + fz.qhd)}</dd><dt>张 1080p / 1440p</dt></div>
        <div><dd>${fmtSize(fz.bytes)}</dd><dt>原始 PNG</dt></div>
      </dl>
      <div class="fm-models"><span class="fm-label">底片记录</span><p>${modelLine}</p><small>以 PNG 元数据为准：${esc((fz.models || []).map((m) => `${m.name} ${m.count} 张`).join("、"))}。成品区的作品同时计入各自型号。${esc(fz.sourceNote || "")}</small></div>
      <div class="fm-groups" role="group" aria-label="成品区系列"><span class="fm-label">系列</span>${groups.map((g) => `<button type="button" class="fm-group ${active === g.key ? "active" : ""}" data-roll-final-group="${esc(g.key)}" aria-pressed="${active === g.key}"><span>${esc(g.name)}</span><i>${fmtNum(g.count)}</i></button>`).join("")}</div>
      <p class="fm-current-desc">${cur.desc ? esc(cur.desc) : "全部成品按策展顺序排开：雪城长街、霓虹雨巷、海报字设、情绪分镜与定稿对照；点一格抽出原图。"}${cur.key === "all" ? ` <span class="fm-dims">${esc(dimLine)}</span>` : ""}</p>
      <div class="fm-actions"><button type="button" class="fm-back" data-roll-exit-final>${ICONS.back}<span>回到全部底片 · 按生成模型看</span></button><span class="fm-hint">只读挂载 · 原图留在原处</span></div>
    </div>
    <div class="final-collage" aria-hidden="true">${shots}</div>`;
}

function renderRollMasthead() {
  const box = $("#modelMasthead");
  if (!box || !ROLL.ov) return;
  if (ROLL.zone === "final" && ROLL.ov.finishedZone) { renderFinalMasthead(box, ROLL.ov.finishedZone); return; }
  const info = ROLL.model === "all" ? null : rollModelInfo(ROLL.model);
  const allCount = (ROLL.ov.models || []).reduce((n, m) => n + m.count, 0);
  const count = info ? info.count : allCount;
  const title = info ? info.name : "全馆底片";
  const desc = info ? info.desc : `${fmtNum(ROLL.ov.stats.works)} 幅图像与 ${ROLL.ov.stats.videos} 段影像都摊在这张灯台上。先看全部，也可以点上面的型号，把同一支底模生成的底片收成一卷。`;
  const vs = info && info.variants && info.variants.length > 1
    ? `<div class="variant-row" aria-label="细分型号"><span class="variant-label">细分型号</span><button class="variant-chip ${ROLL.variant === "all" ? "active" : ""}" type="button" data-roll-variant="all">全部 <i>${count}</i></button>${info.variants.map((v) => `<button class="variant-chip ${ROLL.variant === v.key ? "active" : ""}" type="button" data-roll-variant="${esc(v.key)}">${esc(v.name)} <i>${v.count}</i></button>`).join("")}</div>`
    : "";
  const sc = ROLL.ov.showcase;
  const invite = (ROLL.model === "krea2" && sc && sc.heroId) ? `<a class="krea-invite" href="/${esc(sc.route || "krea2")}" data-link>
    <img src="${thumbUrl(sc.heroId, "520")}" alt="" loading="lazy" decoding="async">
    <span class="ki-copy"><span class="ki-kicker">特别放映 · ${esc(sc.kicker || "KREA 2")}</span><b>${esc(sc.title || "移步换景")}</b><small>${sc.count} 张策展选辑，一条随滚轮换景的展墙。点开去走一遭；画廊里的 ${info.count} 格 Krea 2 底片仍全在这里。</small></span>
    <span class="ki-go" aria-hidden="true">${ICONS.arrow}</span></a>` : "";
  box.className = "model-masthead" + (invite ? " has-invite" : "");
  box.innerHTML = `<div class="mast-copy"><div class="mast-title-row"><h3>${esc(title)}</h3><span class="mast-count"><b>${fmtNum(count)}</b>格底片</span></div><p>${esc(desc)}</p>${vs}</div>${invite}`;
}

function rollSkeletonHtml() {
  const hs = [330, 420, 280, 380, 440, 300, 360, 260];
  return `<div class="roll-loading-sheet" role="status" aria-label="正在换卷"><span class="roll-loading-label">正在换卷 · 显影中…</span>${hs.map((h, i) => `<div class="roll-sk" style="height:${h}px;--i:${i}"></div>`).join("")}</div>`;
}

function rollIsFinal() { return ROLL.zone === "final" && !!(ROLL.ov && ROLL.ov.finishedZone); }

function rollQueryParams(offset) {
  const isFinal = rollIsFinal();
  const fz = ROLL.ov.finishedZone;
  return new URLSearchParams({
    coll: isFinal ? fz.collection : "all",
    model: isFinal ? "all" : ROLL.model,
    variant: isFinal ? "all" : ROLL.variant,
    group: isFinal ? (ROLL.finalGroup || "all") : "all",
    q: ROLL.q, sort: ROLL.sort, offset: String(offset), limit: String(ROLL.limit)
  });
}

function rollReturnUrl() {
  return rollIsFinal() ? "/works?zone=final" : "/works";
}

function rollCountHtml() {
  const isFinal = rollIsFinal();
  let prefix = "";
  if (isFinal) {
    const fz = ROLL.ov.finishedZone;
    const g = (fz.groups || []).find((x) => x.key === ROLL.finalGroup);
    prefix = "成品区" + (g ? " · " + esc(g.name) : "") + " · ";
  } else {
    const info = ROLL.model === "all" ? null : rollModelInfo(ROLL.model);
    prefix = info ? esc(info.name) + " · " : "";
  }
  return `${prefix}展出 <b>${fmtNum(ROLL.total)}</b> 格${ROLL.q ? ` · 搜「${esc(ROLL.q)}」` : ""}`;
}

async function refreshRollGallery(token) {
  const grid = $("#worksGrid");
  if (!grid || !ROLL.ov) return;
  const my = ++ROLL.token;
  ROLL.loading = true;
  grid.className = "roll-gallery";
  grid.dataset.masonry = "0";
  grid.style.height = "";
  grid.innerHTML = rollSkeletonHtml();
  const more = $("#loadMore"); if (more) more.innerHTML = "";
  const countEl = $("#workCount"); if (countEl) countEl.textContent = "正在换卷…";
  try {
    const p = rollQueryParams(0);
    const data = await api("/api/works?" + p.toString());
    if (token !== S.routeToken || my !== ROLL.token) return;
    ROLL.items = data.items || []; ROLL.total = data.total || 0; ROLL.done = ROLL.items.length >= ROLL.total; ROLL.loading = false;
    renderRollGallery();
  } catch (e) {
    if (token !== S.routeToken || my !== ROLL.token) return;
    ROLL.loading = false;
    grid.className = "roll-gallery";
    grid.innerHTML = `<div class="state-box"><strong>这一卷暂时没显影出来</strong>${esc(e.message)}<br><button class="btn-small" type="button" id="rollRetry">${ICONS.refresh}再试一次</button></div>`;
    const retry = $("#rollRetry"); if (retry) retry.addEventListener("click", () => refreshRollGallery(S.routeToken));
    if (countEl) countEl.textContent = "读取失败";
  }
}

function renderRollGallery() {
  const grid = $("#worksGrid");
  if (!grid) return;
  const countEl = $("#workCount");
  if (!ROLL.items.length) {
    grid.className = "roll-gallery"; grid.dataset.masonry = "0"; grid.style.height = "";
    const info = ROLL.model === "all" ? null : rollModelInfo(ROLL.model);
    const isFinal = rollIsFinal();
    const fg = isFinal ? ((ROLL.ov.finishedZone.groups || []).find((x) => x.key === ROLL.finalGroup) || null) : null;
    const scope = fg ? `成品区的「${esc(fg.name)}」这一系列` : (info ? `「${esc(info.name)}」这一卷` : "这座画廊");
    const msg = ROLL.q ? `没有名字或型号里带「${esc(ROLL.q)}」的底片。换个短一点的词，或者点「全部底片」回到全馆。` : `${scope}目前空着。换一个型号看看，或者等新图落盘后重新挂载。`;
    grid.innerHTML = `<div class="state-box"><strong>这里暂时空着</strong>${msg}</div>`;
    if (countEl) countEl.innerHTML = "共 <b>0</b> 格";
    const more = $("#loadMore"); if (more) more.innerHTML = "";
    return;
  }
  grid.className = "masonry roll-masonry";
  grid.dataset.masonry = "1";
  grid.style.height = "";
  grid.innerHTML = ROLL.items.map((it, i) => rollCardHtml(it, i)).join("");
  layoutMasonry();
  if (countEl) {
    countEl.innerHTML = rollCountHtml();
  }
  renderRollMore();
}

function renderRollMore() {
  const box = $("#loadMore");
  if (!box) return;
  if (ROLL.done) {
    box.innerHTML = `<span class="progress">— 本卷到此 · 已展出 ${fmtNum(ROLL.items.length)} / ${fmtNum(ROLL.total)} 格 —</span>`;
    return;
  }
  box.innerHTML = `<button class="btn btn-ghost roll-more-btn" type="button" id="rollMoreBtn"><span class="rmb-icon" aria-hidden="true">${ICONS.expand}</span>再拉出一段胶片<span class="rmb-rest">还有 ${fmtNum(ROLL.total - ROLL.items.length)} 格</span></button><span class="progress">${fmtNum(ROLL.items.length)} / ${fmtNum(ROLL.total)}</span>`;
  const btn = $("#rollMoreBtn"); if (btn) btn.addEventListener("click", loadMoreRoll);
}

async function loadMoreRoll() {
  if (ROLL.loading || ROLL.done) return;
  ROLL.loading = true;
  const my = ROLL.token, token = S.routeToken;
  const offset0 = ROLL.items.length;
  const btn = $("#rollMoreBtn"); if (btn) { btn.disabled = true; btn.classList.add("is-loading"); }
  try {
    const p = rollQueryParams(offset0);
    const data = await api("/api/works?" + p.toString());
    if (token !== S.routeToken || my !== ROLL.token) return;
    const fresh = data.items || [];
    ROLL.items = ROLL.items.concat(fresh);
    ROLL.total = data.total || ROLL.total; ROLL.done = ROLL.items.length >= ROLL.total;
    const grid = $("#worksGrid");
    if (grid && fresh.length) {
      grid.insertAdjacentHTML("beforeend", fresh.map((it, j) => rollCardHtml(it, offset0 + j)).join(""));
      layoutMasonry();
    }
    const countEl = $("#workCount");
    if (countEl) countEl.innerHTML = rollCountHtml();
    renderRollMore();
  } catch (e) {
    toast("拉出下一段失败：" + e.message);
    if (btn) { btn.disabled = false; btn.classList.remove("is-loading"); }
  } finally { ROLL.loading = false; }
}

function setRollModel(key, variant = "all") {
  if (ROLL.zone === "final") {
    ROLL.zone = "models"; ROLL.finalGroup = "all";
    const gp = $("#galleryPage"); if (gp) gp.classList.remove("is-final");
    document.title = "画廊 · 按生成模型归档 · 深蓝档案";
    history.replaceState({}, "", "/works");
  }
  ROLL.model = key; ROLL.variant = variant;
  renderRollTabs(); renderRollMasthead();
  refreshRollGallery(S.routeToken);
}

async function setRollZone(zone, opts = {}) {
  if (!ROLL.ov || !ROLL.ov.finishedZone) zone = "models";
  ROLL.zone = zone === "final" ? "final" : "models";
  ROLL.finalGroup = "all"; ROLL.model = "all"; ROLL.variant = "all"; ROLL.q = "";
  const gp = $("#galleryPage"); if (gp) gp.classList.toggle("is-final", ROLL.zone === "final");
  const ws = $("#rollWorkSearch");
  if (ws) { ws.value = ""; ws.placeholder = ROLL.zone === "final" ? "按名字筛成品…" : "按名字或型号筛画廊…"; }
  const so = $("#rollSort"); if (so) ROLL.sort = so.value || "curated";
  document.title = ROLL.zone === "final" ? "成品区 · 画廊 · 深蓝档案" : "画廊 · 按生成模型归档 · 深蓝档案";
  if (opts.updateUrl !== false) history.replaceState({}, "", ROLL.zone === "final" ? "/works?zone=final" : "/works");
  renderRollTabs(); renderRollMasthead();
  if (opts.scroll !== false) {
    const target = ROLL.zone === "final" ? $("#modelMasthead") : ($("#frame-gallery") || $("#galleryPage"));
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, top), behavior: REDUCED ? "auto" : "smooth" });
    }
  }
  await refreshRollGallery(S.routeToken);
}

async function rollContextForItem(item) {
  // 深链打开一格时，把同一细分型号的全部底片按顺序取齐，灯箱里可以一直翻下去。
  const out = [];
  const fz = ROLL.ov && ROLL.ov.finishedZone;
  const base = (fz && item.coll === fz.collection)
    ? { coll: fz.collection, sort: "curated", limit: "60" }
    : { model: item.modelKey || "all", variant: item.modelVariant || "all", sort: "curated", limit: "60" };
  for (let off = 0; off < 1500; off += 60) {
    const p = new URLSearchParams(base); p.set("offset", String(off));
    const d = await api("/api/works?" + p.toString());
    const got = d.items || [];
    out.push(...got);
    if (!got.length || out.length >= (d.total || 0)) break;
  }
  if (!out.some((x) => x.id === item.id)) out.unshift(item);
  return out;
}

function runRollSearch(q) {
  const box = $("#rollSearchResults"); if (!box) return;
  const term = String(q || "").trim();
  const clear = $("#rollSearchClear"); if (clear) clear.hidden = !term;
  const seq = ++ROLL.searchSeq;
  if (!term) { box.innerHTML = `<p class="rs-hint">输入关键词开始搜：画名、底模型号、笔记标题或正文都能找。比如「辐射传输」「四格漫画」「LoRA」。</p>`; return; }
  box.innerHTML = `<p class="rs-hint">正在检片台上一格一格翻…</p>`;
  api("/api/search?q=" + encodeURIComponent(term)).then((r) => {
    if (seq !== ROLL.searchSeq || !document.getElementById("rollSearchResults")) return;
    const works = (r.works || []).slice(0, 8), docs = (r.docs || []).slice(0, 5);
    let html = `<div class="rs-summary">找到 <b>${works.length}</b> 格画稿、<b>${docs.length}</b> 份资料</div>`;
    if (works.length) html += `<div class="rs-block"><div class="rs-k">画稿</div><div class="rs-works">${works.map((w) => `<a class="rs-work" href="/work/${w.id}" data-link><span class="rs-thumb"><img src="${thumbUrl(w.id, "520")}" alt="" loading="lazy"></span><span class="rs-work-text"><b>${highlight(w.title, term)}</b><small>${esc(w.model || "未记录底模")} · ${esc(w.collName || "")}</small></span></a>`).join("")}</div></div>`;
    if (docs.length) html += `<div class="rs-block"><div class="rs-k">资料</div><div class="rs-docs">${docs.map((d) => `<a class="rs-doc" href="/read/${d.id}" data-link><b>${highlight(d.title, term)}</b><small>${esc(d.area)} / ${esc(d.course)} · ${esc(d.where)}命中 · ${highlight(d.snippet || "", term)}</small></a>`).join("")}</div></div>`;
    if (!works.length && !docs.length) html = `<p class="rs-hint rs-empty">没找到带「${esc(term)}」的画稿或资料。换个更短的词试试，比如「辐射」「表情」「LoRA」。</p>`;
    box.innerHTML = html;
  }).catch((e) => { if (seq === ROLL.searchSeq) box.innerHTML = `<p class="rs-hint">检片台卡了一下：${esc(e.message)}</p>`; });
}

async function openRollLightbox(id, list, push, returnUrl, sourceEl) {
  const srcImg = sourceEl ? (sourceEl.tagName === "IMG" ? sourceEl : sourceEl.querySelector("img")) : null;
  if (REDUCED || !srcImg || !Element.prototype.animate) { openLightbox(id, list, push, returnUrl); return; }
  const r = srcImg.getBoundingClientRect();
  if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > window.innerHeight) { openLightbox(id, list, push, returnUrl); return; }
  const ghost = document.createElement("img"); ghost.className = "roll-ghost"; ghost.alt = ""; ghost.decoding = "async"; ghost.src = srcImg.currentSrc || srcImg.src;
  ghost.style.left = r.left + "px"; ghost.style.top = r.top + "px"; ghost.style.width = r.width + "px"; ghost.style.height = r.height + "px";
  const veil = document.createElement("div"); veil.className = "roll-flash"; veil.setAttribute("aria-hidden", "true");
  document.body.append(veil, ghost);
  const iw = srcImg.naturalWidth || srcImg.width || r.width, ih = srcImg.naturalHeight || srcImg.height || r.height;
  const infoW = Math.min(380, Math.max(300, window.innerWidth * 0.24));
  const availW = Math.max(220, window.innerWidth - infoW - 80), availH = Math.max(160, window.innerHeight - 120);
  const sc = Math.min(availW / iw, availH / ih);
  const tw = Math.min(availW, iw * sc), th = Math.min(availH, ih * sc);
  const tx = Math.max(16, (availW - tw) / 2 + 16), ty = Math.max(16, (window.innerHeight - th) / 2);
  const dx = tx - r.left, dy = ty - r.top, sx = tw / r.width, sy = th / r.height;
  const E = "cubic-bezier(.16,1,.3,1)";
  veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 190, fill: "both", easing: "ease-out" });
  const lift = ghost.animate([
    { transform: "translate(0px, 0px) scale(1, 1)", opacity: 0.94 },
    { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`, opacity: 1 }
  ], { duration: 450, fill: "both", easing: E });
  const cleanup = () => { try { ghost.remove(); veil.remove(); } catch (e) {} };
  lift.finished.then(() => {
    openLightbox(id, list, push, returnUrl);
    setTimeout(() => {
      ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 210, fill: "both", easing: "ease-out" });
      veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: "both", easing: "ease-out" });
      setTimeout(cleanup, 300);
    }, 140);
  }).catch(cleanup);
}

async function renderLegacyFilmHomeUnused(token) {
  main.dataset.view = "home";
  document.title = "深蓝档案 · 02";
  let ov, wf = [], about = null;
  try { ov = await getOverview(); } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  try { const w = await api("/api/workflows"); wf = w.workflows || []; } catch (e) {}
  try { about = await api("/api/about"); } catch (e) {}
  if (token !== S.routeToken) return;
  ROLL.ov = ov; ROLL.wf = wf; ROLL.about = about; ROLL.model = "all"; ROLL.variant = "all"; ROLL.q = ""; ROLL.sort = "curated"; ROLL.items = []; ROLL.total = 0; ROLL.done = false; ROLL.loading = false; ROLL.active = null; ROLL.searchSeq++; ROLL.token++;
  const st = ov.stats;
  const heroes = rollHeroItems(ov); ROLL.hero = heroes;
  const studyAreas = (ov.areas || []).filter((a) => ["学习", "课业"].includes(a.name));
  const studyCourses = studyAreas.flatMap((a) => (a.courses || []).map((c) => ({ ...c, area: a.name })));
  const studyDocs = studyCourses.reduce((n, c) => n + c.count, 0);
  const wantLearn = ["辐射传输", "云物理", "计算方法", "期中与作业"];
  const paperCourses = wantLearn.map((n) => studyCourses.find((c) => c.name === n)).filter(Boolean);
  for (const c of studyCourses) { if (paperCourses.length >= 4) break; if (!paperCourses.includes(c)) paperCourses.push(c); }
  const studioArea = (ov.areas || []).find((a) => a.name === "工坊") || { courses: [] };
  const studioCourses = studioArea.courses || [];
  const studioDocs = studioCourses.reduce((n, c) => n + c.count, 0);
  const trainCfg = (studioCourses.find((c) => c.name === "训练配置") || {}).count || 0;
  const people = (about && about.profiles) || [];
  const peopleSub = { "02-主人": "主人公档案 · 基本情况与偏好", "02-主人的形象设定": "形象设定 · 上黑下白长发、灰色方框眼镜", "大肥鱼": "DeepSeek 在 DSH 里的拟人形象" };
  const aboutArt = (ov.picks || []).find((p) => /海边黄昏/.test(p.title || "")) || (ov.picks || [])[0] || heroes[0];
  const scenes = [
    { target: "frame-gallery", no: "01", name: "画廊", desc: "按生成模型翻底片" },
    { target: "frame-study", no: "02", name: "学习区", desc: `${fmtNum(studyDocs)} 篇笔记与资料` },
    { target: "frame-studio", no: "03", name: "工坊", desc: "暗房、工作流与配方" },
    { target: "frame-about", no: "04", name: "关于", desc: "02 与大肥鱼" },
    { target: "frame-search", no: "05", name: "检索", desc: "检片台，找一格" }
  ];
  const reelSvg = `<svg viewBox="0 0 140 140" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3"><circle cx="70" cy="70" r="60"/><circle cx="70" cy="70" r="41" stroke-width="2"/><circle cx="70" cy="70" r="12" fill="currentColor" stroke="none"/><circle cx="70" cy="27" r="9"/><circle cx="107" cy="48" r="9"/><circle cx="107" cy="92" r="9"/><circle cx="70" cy="113" r="9"/><circle cx="33" cy="92" r="9"/><circle cx="33" cy="48" r="9"/></svg>`;
  const paint = `<svg class="roll-paint" viewBox="0 0 900 900" aria-hidden="true"><g transform="rotate(-17 460 450)"><ellipse cx="460" cy="450" rx="150" ry="104"/><ellipse cx="460" cy="450" rx="236" ry="164" stroke-dasharray="3 10"/><ellipse cx="460" cy="450" rx="330" ry="230"/><ellipse cx="460" cy="450" rx="430" ry="300" stroke-dasharray="2 12"/><ellipse cx="460" cy="450" rx="540" ry="378"/></g></svg>`;
  main.innerHTML = `<div class="roll-page" id="rollPage">
    <div class="roll-haze" aria-hidden="true"><i></i><i></i></div>
    <section class="roll-hero" id="rollHero" data-roll-section data-atmo="deep" aria-labelledby="rollTitle">
      <header class="roll-hero-top">
        <span class="roll-brand">${ICONS.whale}<b>深蓝档案</b><small>02 · ARCHIVE</small></span>
        <span class="roll-serial">ROLL 001 · ${fmtNum(st.works)} FRAMES · 02</span>
      </header>
      <div class="roll-hero-main">
        <div class="roll-hero-copy">
          <p class="roll-hero-caption"><i></i>02 的私人档案室 · 一卷还在显影的深海胶片</p>
          <h1 class="roll-title" id="rollTitle"><span>深蓝</span><span>档案</span></h1>
          <p class="roll-lede">02 学大气科学，也画 AI 画稿；住在 DSH 里的大肥鱼是 AI 搭档，也是这卷胶片的整理者。方程、笔记、画稿与配置，都从各自的目录直接挂到这一卷里。</p>
          <dl class="roll-ledger"><div><dd>${fmtNum(st.works)}</dd><dt>幅图像</dt></div><div><dd>${fmtNum(st.docs)}</dd><dt>篇资料</dt></div><div><dd>${st.workflows}</dd><dt>套工作流</dt></div></dl>
        </div>
        <div class="roll-hero-stage" aria-label="片头胶片：精选画格">
          <div class="hero-reel" aria-hidden="true">${reelSvg}<span class="hero-reel-txt">DEEP BLUE<br>5063 · 02</span></div>
          <div class="hero-ribbon" id="heroRibbon">
            <div class="hero-ribbon-track">${heroes.map(rollHeroFrame).join("")}</div>
          </div>
          <span class="hero-ribbon-note" aria-hidden="true">精选画格 · 点一格抽出来看</span>
        </div>
      </div>
      <nav class="roll-index" id="rollIndex" aria-label="胶卷场景索引">
        ${scenes.map((s) => `<button type="button" data-roll-scroll="${s.target}" data-roll-index="${s.target}"><span class="ri-no">${s.no}</span><span class="ri-name">${s.name}</span><span class="ri-desc">${s.desc}</span><span class="ri-arrow" aria-hidden="true">${ICONS.arrow}</span></button>`).join("")}
      </nav>
    </section>

    <section class="reel-frame gallery-frame" id="frame-gallery" data-roll-section data-atmo="warm" aria-labelledby="galleryTitle">
      <div class="frame-edge"><b>FRAME 01</b><span>THE GALLERY</span><span>乳剂型号 · 全长展卷</span></div>
      <header class="gallery-head">
        <div>
          <h2 class="roll-display" id="galleryTitle"><span>${fmtNum(st.works)} 张画，</span><span class="roll-indent">按显影它们的<em>模型</em>归档。</span></h2>
          <p class="roll-lede gallery-lede">这里是画廊，也是这卷胶片的主展段。Krea 2 不再另开侧屋，它的底片和 Anima、Illustrious XL、RealVisXL 一起排在灯下；想按从前的归档抽屉找，卷末留了一扇小门。</p>
        </div>
        <div class="gallery-tally" aria-label="馆藏统计"><b>${fmtNum(st.works)}</b><span>幅图像</span><i>+</i><b>${st.videos}</b><span>段影像</span></div>
      </header>
      <div class="model-cabinet">
        <div class="cabinet-head"><span class="cab-k">乳剂型号</span><span class="cab-sub">同一支底模生成的，收在同一格 · 点型号换卷</span></div>
        <div class="model-tabs" id="modelTabs" role="tablist" aria-label="按生成模型筛选画廊"></div>
      </div>
      <div class="model-masthead" id="modelMasthead"></div>
      <div class="roll-tools">
        <label class="roll-search-inline" aria-label="按作品名或型号搜画廊"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="rollWorkSearch" type="search" placeholder="按名字或型号筛画廊…" autocomplete="off" spellcheck="false"></label>
        <span class="select-wrap"><select id="rollSort" aria-label="画廊排序"><option value="curated">精选优先</option><option value="new">最新落盘</option><option value="old">最早落盘</option><option value="name">按名字</option></select></span>
        <span class="roll-count" id="workCount">正在换卷…</span>
      </div>
      <div class="roll-gallery" id="worksGrid" data-masonry="0">${rollSkeletonHtml()}</div>
      <div class="roll-more" id="loadMore"></div>
      <details class="source-drawers"><summary>按原始归档抽屉回看 <span>${ov.collections.filter((c) => !fz || c.id !== fz.collection).length} 个来源</span></summary><div class="drawer-links">${ov.collections.filter((c) => !fz || c.id !== fz.collection).map((c) => `<a href="/album/${esc(c.id)}" data-link><span>${esc(c.name)}</span><i>${fmtNum(c.count)}</i></a>`).join("")}</div></details>
      <footer class="frame-foot"><button class="roll-next" type="button" data-roll-scroll="frame-study"><span>下一格</span><b>学习区 · 显影之后</b>${ICONS.arrow}</button></footer>
    </section>

    <section class="reel-frame study-frame" id="frame-study" data-roll-section data-atmo="mint" aria-labelledby="studyTitle">
      <div class="study-copy">
        <div class="frame-edge"><b>FRAME 02</b><span>学习区 · STUDY</span></div>
        <h2 class="roll-display roll-display--sub" id="studyTitle"><span>显影之后，</span><span class="roll-indent">纸上留下字。</span></h2>
        <p class="roll-lede">从辐射传输到计算方法，从云物理课堂到期中作业——${fmtNum(studyDocs)} 篇笔记与资料，是胶片之外的日光纸面。公式在这里照样排得出来。</p>
        <a class="roll-link" href="/reading" data-link>翻看全部学习区 ${ICONS.arrow}</a>
      </div>
      <div class="study-papers">
        ${paperCourses.slice(0, 4).map((c, i) => `<a class="paper-note" href="/course/${encodeURIComponent(c.name)}" data-link style="--tilt:${[-1.4, 0.9, 0.6, -0.8][i % 4]}deg;--i:${i}">
          <span class="pn-top"><span>${esc(c.area)} · ${esc(c.label || "")}</span><span class="pn-no">CARD ${kPad(i + 1)}</span></span>
          <span class="pn-title">${esc(c.name)}</span>
          <span class="pn-foot"><span><b>${c.count}</b> 篇</span><span class="pn-go">拆开这卷 ${ICONS.arrow}</span></span>
        </a>`).join("")}
      </div>
      <footer class="frame-foot"><button class="roll-next" type="button" data-roll-scroll="frame-studio"><span>下一格</span><b>工坊 · 暗房</b>${ICONS.arrow}</button></footer>
    </section>

    <section class="reel-frame studio-frame" id="frame-studio" data-roll-section data-atmo="violet" aria-labelledby="studioTitle">
      <div class="studio-copy">
        <div class="frame-edge"><b>FRAME 03</b><span>工坊 · DARKROOM</span></div>
        <h2 class="roll-display roll-display--sub" id="studioTitle"><span>暗房里，</span><span class="roll-indent">配方都留着。</span></h2>
        <p class="roll-lede">模型怎么连、提示词怎么写、LoRA 怎么训、坑记在哪——工坊把 ComfyUI 工作流拆成节点卡片，把每次试错留下的配方摊开给你看。</p>
        <dl class="studio-stats"><div><dd>${fmtNum(st.workflows)}</dd><dt>套 ComfyUI 工作流</dt></div><div><dd>${fmtNum(trainCfg)}</dd><dt>份 LoRA 训练 TOML</dt></div><div><dd>${fmtNum(studioDocs)}</dd><dt>篇工坊档案</dt></div></dl>
        <a class="roll-link" href="/studio" data-link>走进工坊 ${ICONS.arrow}</a>
      </div>
      <div class="darkroom">
        <div class="darkroom-head"><span>本机工坊 · 工作流配方</span><i>${wf.length} 套</i></div>
        <ol class="wf-list">
          ${wf.map((w, i) => { const mods = (w.models || []).map(rollShortModel).filter(Boolean); const sub = mods.length ? mods.slice(0, 2).join(" · ") + (mods.length > 2 ? " +" + (mods.length - 2) : "") : "源文件原文摘录"; return `<li><a class="wf-row" href="/flow/${esc(w.id)}" data-link><span class="wf-no">${kPad(i + 1)}</span><span class="wf-main"><b>${esc(w.title)}</b><small>${esc(sub)}</small></span><span class="wf-meta">${w.valid && w.nodeCount ? w.nodeCount + " 节点" : "原文"}</span></a></li>`; }).join("")}
        </ol>
      </div>
      <footer class="frame-foot"><button class="roll-next" type="button" data-roll-scroll="frame-about"><span>下一格</span><b>关于 · 两位住户</b>${ICONS.arrow}</button></footer>
    </section>

    <section class="reel-frame about-frame" id="frame-about" data-roll-section data-atmo="warm" aria-labelledby="aboutTitle">
      <div class="about-art">
        ${aboutArt ? `<figure class="about-photo" style="--tilt:-1.4deg"><img src="${thumbUrl(aboutArt.id, "1100")}" alt="${esc(aboutArt.title)}" loading="lazy" decoding="async"><figcaption><span>${esc(rollCleanTitle(aboutArt.title))}</span><span>PLATE · 02</span></figcaption></figure>` : ""}
        ${paint}
      </div>
      <div class="about-copy">
        <div class="frame-edge"><b>FRAME 04</b><span>关于 · TWO RESIDENTS</span></div>
        <h2 class="roll-display roll-display--sub" id="aboutTitle"><span>两位住户，</span><span class="roll-indent">一卷档案。</span></h2>
        <div class="about-who">
          <div class="who"><span class="who-name">02</span><div><b>档案主人</b><p>学大气科学，也画 AI 画稿、写四格漫画、训 LoRA、折腾 ComfyUI 与工作流。画稿与设定属于 02，审美与决定也由 02 来做。</p></div></div>
          <div class="who"><span class="who-name">大肥鱼</span><div><b>AI 搭档</b><p>DeepSeek 在 DSH 里的拟人形象，也是 02 的 AI 搭档。这卷胶片的整理、页面编排与脚本，都由大肥鱼动手。</p></div></div>
        </div>
        ${people.length ? `<div class="about-profiles">${people.map((p) => `<a href="/read/${p.id}" data-link><span>${esc(p.title)}</span><small>${esc(peopleSub[p.title] || (p.abstract || "").replace(/[⚠️\s]+/g, " ").slice(0, 46) + "…")}</small></a>`).join("")}</div>` : ""}
        <a class="roll-link" href="/about" data-link>读完整的人物档案 ${ICONS.arrow}</a>
      </div>
      <footer class="frame-foot"><button class="roll-next" type="button" data-roll-scroll="frame-search"><span>下一格</span><b>检片台 · 检索</b>${ICONS.arrow}</button></footer>
    </section>

    <section class="reel-frame search-frame" id="frame-search" data-roll-section data-atmo="cyan" aria-labelledby="rollSearchTitle">
      <div class="frame-edge"><b>FRAME 05</b><span>检片台 · SEARCH</span></div>
      <div class="roll-search-stage">
        <div class="roll-search-head"><h2 class="roll-display roll-display--sub" id="rollSearchTitle"><span>想找哪一格？</span></h2><p class="roll-lede">把词放在灯下照一照：画名、底模型号、笔记标题或正文，检片台会把相关的格与纸都挑出来。</p></div>
        <div class="roll-searchbox"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="rollSearchInput" type="search" placeholder="搜画稿、型号、提示词、笔记标题或正文…" autocomplete="off" spellcheck="false" aria-label="在全馆检索"><button type="button" id="rollSearchClear" hidden aria-label="清空搜索">清空</button></div>
        <div class="roll-search-tags"><span>试试</span><button type="button" data-roll-term="辐射传输">辐射传输</button><button type="button" data-roll-term="四格漫画">四格漫画</button><button type="button" data-roll-term="Krea 2">Krea 2</button><button type="button" data-roll-term="表情差分">表情差分</button><button type="button" data-roll-term="LoRA">LoRA</button></div>
        <div class="roll-search-results" id="rollSearchResults" aria-live="polite"><p class="rs-hint">输入关键词开始搜：画名、底模型号、笔记标题或正文都能找。比如「辐射传输」「四格漫画」「LoRA」。</p></div>
      </div>
    </section>

    <footer class="roll-tail" aria-label="卷尾">
      <div class="tail-leader" aria-hidden="true"><span>卷尾</span><i></i><span>END OF ROLL · 深蓝档案 · 02</span></div>
      <p class="tail-line">胶片到此为止，档案室还亮着灯。</p>
      <div class="tail-meta">
        <span><i></i>${IS_STATIC ? "公开档案 · 可被搜索引擎收录" : "本地只读挂载 · 仅本机 127.0.0.1 可访问"}</span>
        <span>${IS_STATIC ? "公开快照" : "最近挂载"} ${esc(fmtTime(ov.updated))}</span>
        <a class="tail-link" href="/#rollHero" data-roll-scroll="rollHero">回到卷首 ↑</a>
        ${IS_STATIC ? `<a class="rescan-btn" href="https://github.com/wsy304450907-boop/wsy304450907-boop.github.io" target="_blank" rel="noopener">GitHub 仓库 ↗</a>` : `<button class="rescan-btn" id="rollRescanBtn" type="button" title="重新扫描作品、文档与工作流目录">${ICONS.refresh}重新挂载</button>`}
      </div>
    </footer>
  </div>`;
  renderRollTabs(); renderRollMasthead();
  const page = $("#rollPage");
  if (page) page.addEventListener("click", onRollPageClick);
  if (page) page.addEventListener("pointermove", (e) => {
    const fig = e.target && e.target.closest ? e.target.closest(".roll-card .work-fig") : null;
    if (!fig) return;
    const r = fig.getBoundingClientRect();
    fig.style.setProperty("--mx", Math.round(e.clientX - r.left) + "px");
    fig.style.setProperty("--my", Math.round(e.clientY - r.top) + "px");
  }, { passive: true });
  const ws = $("#rollWorkSearch");
  if (ws) { let t = null; ws.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { ROLL.q = ws.value.trim(); refreshRollGallery(S.routeToken); }, 260); }); }
  const so = $("#rollSort"); if (so) so.addEventListener("change", () => { ROLL.sort = so.value; refreshRollGallery(S.routeToken); });
  const rsi = $("#rollSearchInput");
  if (rsi) rsi.addEventListener("input", () => { clearTimeout(ROLL.searchTimer); ROLL.searchTimer = setTimeout(() => runRollSearch(rsi.value), 240); });
  requestAnimationFrame(() => { const h = $("#rollHero"); if (h) h.classList.add("is-live"); });
  await refreshRollGallery(token);
  if (token === S.routeToken) requestFX();
}

/* ---------------- 主页面（简介栏版）与画廊子界面 ---------------- */
const UNFOLD = { running: false };

function bindRollSpotlight(page) {
  if (!page) return;
  page.addEventListener("pointermove", (e) => {
    const fig = e.target && e.target.closest ? e.target.closest(".roll-card .work-fig") : null;
    if (!fig) return;
    const r = fig.getBoundingClientRect();
    fig.style.setProperty("--mx", Math.round(e.clientX - r.left) + "px");
    fig.style.setProperty("--my", Math.round(e.clientY - r.top) + "px");
  }, { passive: true });
}

/* 片头战术 HUD：准星跟随指针、坐标读数、几何平面微视差；触屏与减少动态偏好直接不启用 */
function initTacticalHero(hero) {
  if (!hero || REDUCED) return;
  let raf = 0, evt = null;
  const ret = hero.querySelector(".tac-reticle");
  const coords = hero.querySelector("#tacCoords");
  const apply = () => {
    raf = 0; if (!evt) return;
    const r = hero.getBoundingClientRect();
    const x = Math.max(0, Math.min(r.width, evt.clientX - r.left));
    const y = Math.max(0, Math.min(r.height, evt.clientY - r.top));
    const px = x / Math.max(1, r.width), py = y / Math.max(1, r.height);
    hero.style.setProperty("--shiftx", ((px - .5) * -24).toFixed(1) + "px");
    hero.style.setProperty("--shifty", ((py - .5) * -16).toFixed(1) + "px");
    if (ret) {
      const pr = (ret.offsetParent || hero).getBoundingClientRect();
      ret.style.transform = `translate3d(${(evt.clientX - pr.left).toFixed(1)}px, ${(evt.clientY - pr.top).toFixed(1)}px, 0)`;
    }
    if (coords) coords.textContent = `X ${String(Math.round(px * 999)).padStart(3, "0")} · Y ${String(Math.round(py * 999)).padStart(3, "0")}`;
  };
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    evt = e; if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
  hero.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") hero.classList.add("is-tracking"); });
  hero.addEventListener("pointerleave", () => {
    hero.classList.remove("is-tracking");
    hero.style.setProperty("--shiftx", "0px"); hero.style.setProperty("--shifty", "0px");
    if (ret) ret.style.removeProperty("transform");
  });
}

async function renderHomeV2(token) {
  main.dataset.view = "home";
  document.title = "深蓝档案 · 02";
  let ov;
  try { ov = await getOverview(); } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  ROLL.ov = ov; ROLL.wf = []; ROLL.about = null; ROLL.model = "all"; ROLL.variant = "all"; ROLL.q = ""; ROLL.sort = "curated";
  ROLL.items = []; ROLL.total = 0; ROLL.done = false; ROLL.loading = false; ROLL.active = null; ROLL.searchSeq++; ROLL.token++;
  const st = ov.stats, mods = ov.models || [];
  const fz = ov.finishedZone || null;
  const heroes = rollHeroItems(ov); ROLL.hero = heroes;
  const studyAreas = (ov.areas || []).filter((a) => ["学习", "课业"].includes(a.name));
  const studyCourses = studyAreas.flatMap((a) => (a.courses || []).map((c) => ({ ...c, area: a.name })));
  const studyDocs = studyCourses.reduce((n, c) => n + c.count, 0);
  const wantLearn = ["辐射传输", "云物理", "计算方法"];
  const paperCourses = wantLearn.map((n) => studyCourses.find((c) => c.name === n)).filter(Boolean);
  const studioArea = (ov.areas || []).find((a) => a.name === "工坊") || { courses: [] };
  const studioCourses = studioArea.courses || [];
  const studioDocs = studioCourses.reduce((n, c) => n + c.count, 0);
  const trainCfg = (studioCourses.find((c) => c.name === "训练配置") || {}).count || 0;
  const promptCount = (studioCourses.find((c) => c.name === "提示词库") || {}).count || 0;
  const peopleArea = (ov.areas || []).find((a) => a.name === "人物") || { courses: [] };
  const profileCount = peopleArea.courses.reduce((n, c) => n + c.count, 0);
  const aboutArt = (ov.picks || []).find((p) => /海边黄昏/.test(p.title || "")) || (ov.picks || [])[0] || heroes[0];
  const reelSvg = `<svg viewBox="0 0 140 140" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3"><circle cx="70" cy="70" r="60"/><circle cx="70" cy="70" r="41" stroke-width="2"/><circle cx="70" cy="70" r="12" fill="currentColor" stroke="none"/><circle cx="70" cy="27" r="9"/><circle cx="107" cy="48" r="9"/><circle cx="107" cy="92" r="9"/><circle cx="70" cy="113" r="9"/><circle cx="33" cy="92" r="9"/><circle cx="33" cy="48" r="9"/></svg>`;

  const makeSlip = (o) => {
    const tag = o.href ? "a" : "button";
    const attrs = o.href ? `href="${o.href}" data-link` : `type="button"`;
    return `<${tag} class="module-slip module-slip--${o.kind}" ${attrs} data-unfold="1" data-unfold-kind="${o.kind}" style="--m-accent:${o.accent}">
      <span class="ms-no">${o.no}</span>
      <span class="ms-body">
        <span class="ms-top"><b class="ms-name">${esc(o.name)}</b><span class="ms-en">${esc(o.en)}</span><span class="ms-meta">${esc(o.meta)}</span></span>
        <span class="ms-desc">${esc(o.desc)}</span>
        <span class="ms-tags">${o.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</span>
      </span>
      <span class="ms-peek ms-peek--${o.kind}" aria-hidden="true">${o.peek}</span>
      <span class="ms-go"><span>${esc(o.action || "展卷进入")}</span>${ICONS.arrow}</span>
    </${tag}>`;
  };

  const galleryPeek = (fz && fz.picks && fz.picks.length >= 3) ? fz.picks.slice(0, 3) : heroes.slice(0, 3);
  const peekGallery = galleryPeek.map((p) => `<span class="ms-frame"><img src="${thumbUrl(p.id, "520")}" alt="" loading="lazy" decoding="async"></span>`).join("");
  const peekStudy = paperCourses.slice(0, 3).map((c) => `<span class="ms-paper">${esc(c.name)}</span>`).join("");
  const peekStudio = `<span class="ms-token"><i>01</i>${st.workflows} 套工作流</span><span class="ms-token"><i>02</i>${trainCfg} 份训练 TOML</span><span class="ms-token"><i>03</i>${promptCount} 篇提示词库</span>`;
  const peekAbout = `${aboutArt ? `<span class="ms-photo"><img src="${thumbUrl(aboutArt.id, "520")}" alt="" loading="lazy" decoding="async"></span>` : ""}<span class="ms-names">02 <i>×</i> 大肥鱼</span>`;
  const gTags = mods.slice(0, 3).map((m) => `${m.name} ${fmtNum(m.count)}`);
  if (fz) gTags.unshift(`成品区 ${fmtNum(fz.count)}`);
  if (mods.length > 3) gTags.push(`等 ${mods.length} 族`);
  const gMeta = fz ? `${fmtNum(st.works + st.videos)} 格底片 · ${fz.count} 张成品单独成区` : `${fmtNum(st.works + st.videos)} 格底片 · ${mods.length} 族生成模型`;
  const gDesc = fz ? "按显影它们的底模归档：Krea 2 也在这一卷里；另设「成品区」，把宽幅壁纸、海报字设与情绪分镜单独收进一格。" : "按显影它们的底模归档：Krea 2 也在这一卷里，和 Anima、Illustrious XL、RealVisXL 等一起排在灯下。";
  const slips = [
    makeSlip({ kind: "gallery", href: "/works", no: "01", name: "画廊", en: "THE GALLERY", accent: "#f0b46a", meta: gMeta, desc: gDesc, tags: gTags, peek: peekGallery }),
    makeSlip({ kind: "study", href: "/reading", no: "02", name: "学习区", en: "STUDY", accent: "#8fd7d9", meta: `${fmtNum(studyDocs)} 篇笔记与资料 · ${studyCourses.length} 个课程组`, desc: "辐射传输、计算方法、云物理、统计实践与期中作业——胶片之外，夹着日光纸面的课程笔记与复习资料。", tags: ["辐射传输", "计算方法", "云物理", "统计实践"], peek: peekStudy }),
    makeSlip({ kind: "studio", href: "/studio", no: "03", name: "工坊", en: "DARKROOM", accent: "#f0b46a", meta: `${st.workflows} 套工作流 · ${fmtNum(studioDocs)} 篇工坊档案`, desc: "暗房里的配方都在这里：ComfyUI 工作流、LoRA 训练 TOML、提示词库、工程与技法档案。", tags: ["工作流", "LoRA 训练", "提示词库", "工程档案"], peek: peekStudio }),
    makeSlip({ kind: "about", href: "/about", no: "04", name: "关于 02", en: "ABOUT THE OWNER", accent: "#efb07e", meta: `站主 02 · ${profileCount} 份人物档案`, desc: "先认识 02：学大气科学，也把脑子里的画面画出来。这里放 02 的来路、审美与创作；大肥鱼是搭档与搭站的人。", tags: ["02", "审美", "创作", "人物档案"], peek: peekAbout })
  ];

  main.innerHTML = `<div class="roll-page roll-home" id="rollPage">
    <div class="roll-haze" aria-hidden="true"><i></i><i></i></div>
    <section class="roll-hero" id="rollHero" data-roll-section data-atmo="deep" aria-labelledby="rollTitle">
      <header class="roll-hero-top">
        <span class="roll-brand">${ICONS.whale}<b>深蓝档案</b><small>02 · ARCHIVE</small></span>
        <span class="roll-serial">ROLL 001 · ${fmtNum(st.works)} FRAMES · 02</span>
      </header>
      <div class="roll-hero-main">
        <div class="roll-hero-copy">
          <p class="roll-hero-caption"><i></i><span class="tac-caption-code">ARCHIVE 02 / PERSONAL FILE</span><span>夜海观测日志 · 私人档案室</span></p>
          <h1 class="roll-title" id="rollTitle"><span>深蓝</span><span>档案</span></h1>
          <p class="roll-lede">02 学大气科学，也把脑子里的画面画出来。这里收着 02 的画稿、学习笔记与创作配方；大肥鱼是住在 DSH 里的 AI 搭档，负责整理与搭站。</p>
          <div class="tac-hero-actions">
            <button class="tac-btn tac-btn--paper" type="button" data-roll-scroll="ownerBand"><span>认识 02</span><b>MEET THE OWNER</b><i aria-hidden="true">→</i></button>
            <button class="tac-btn tac-btn--ghost" type="button" data-roll-scroll="modules"><span>四卷简介</span><b>ENTER THE ARCHIVE</b><i aria-hidden="true">→</i></button>
          </div>
          <dl class="roll-ledger"><div><dd>${fmtNum(st.works)}</dd><dt>幅图像</dt></div><div><dd>${fmtNum(st.docs)}</dd><dt>篇资料</dt></div><div><dd>${st.workflows}</dd><dt>套工作流</dt></div></dl>
        </div>
        <div class="roll-hero-stage" aria-label="片头胶片：成品区精选画格">
          <div class="tac-stage-planes" aria-hidden="true">
            <span class="tsp tsp--slab"></span>
            <span class="tsp tsp--frame"></span>
            <span class="tsp tsp--slash"></span>
            <span class="tsp tsp--hazard"></span>
            <span class="tsp tsp--num">02</span>
            <span class="tsp tsp--vertical">DEEP BLUE ARCHIVE // FILE 02 // OBSERVATION LOG</span>
          </div>
          <div class="hero-reel" aria-hidden="true">${reelSvg}<span class="hero-reel-txt">DEEP BLUE<br>5063 · 02</span></div>
          <div class="hero-ribbon" id="heroRibbon"><div class="hero-ribbon-track">${heroes.map(rollHeroFrame).join("")}</div></div>
          <span class="hero-ribbon-note" aria-hidden="true">成品区精选画格 · 点一格抽出来看</span>
          <div class="tac-reticle" aria-hidden="true"><i></i><i></i><b id="tacCoords">X 000 · Y 000</b></div>
        </div>
      </div>
      <div class="roll-hero-foot"><button class="roll-cue" type="button" data-roll-scroll="ownerBand"><span>向下展卷</span><b>认识 02 · 四卷简介 · 点开哪一卷就展成下一卷</b><i aria-hidden="true">${ICONS.arrow}</i></button></div>
    </section>

    <section class="owner-band owner-card" id="ownerBand" aria-labelledby="ownerTitle">
      <div class="ob-grid">
        <div class="ob-figure" aria-hidden="true"><b>02</b><span>OWNER<br>站主 · 画稿作者</span><i>+</i></div>
        <div class="ob-main">
          <p class="ob-kicker"><i></i>02 / PERSONAL CARD <span>站主名片 · 个人介绍</span></p>
          <h2 id="ownerTitle">学大气科学，<br>也把脑子里的画面<em>画出来。</em></h2>
          <p class="ob-bio">02，学大气科学的。喜欢把复杂的事讲明白，也喜欢把脑子里的画面一笔一笔画出来。这里的画稿、设定与创作方向都出自 02 之手。</p>
          <div class="ob-tags"><span>大气科学</span><span>AI 画稿</span><span>四格漫画</span><span>LoRA 训练</span><span>ComfyUI</span><span>审美与设定</span></div>
        </div>
        <aside class="ob-side" aria-label="02 的名片信息">
          <dl class="ob-facts">
            <div><dt>WHO / 站主</dt><dd>02</dd></div>
            <div><dt>FIELD / 学科</dt><dd>大气科学</dd></div>
            <div><dt>MAKES / 创作</dt><dd>AI 画稿 · 四格漫画 · LoRA</dd></div>
            <div><dt>TOOLS / 工具</dt><dd>Stable Diffusion · ComfyUI · Krea 2 · DSH</dd></div>
          </dl>
          <a class="ob-link" href="/about" data-link data-film data-film-label="读完整介绍 · 02"><span>读完整介绍</span><b>ABOUT 02</b><i aria-hidden="true">→</i></a>
          <p class="ob-credit">整理与搭站 · 大肥鱼（DeepSeek）</p>
        </aside>
      </div>
    </section>

    <section class="reel-frame module-frame" id="modules" data-roll-section data-atmo="warm" aria-labelledby="modulesTitle">
      <div class="frame-edge"><b>INDEX</b><span>NEXT FRAMES · 四卷简介</span><span>主页面只到这里 · 里面在下一层</span></div>
      <header class="module-head">
        <span class="tac-hazard" aria-hidden="true"></span>
        <h2 class="roll-display" id="modulesTitle"><span>四卷简介，</span><span class="roll-indent">点开就展成<em>下一卷</em>。</span></h2>
        <p class="roll-lede">主页面只留四卷的梗概：画廊、学习区、工坊、关于 02。点哪一卷，哪一卷就像抽出一条胶片那样展开，进入它自己的界面。</p>
      </header>
      <div class="module-list" id="moduleList">${slips.join("")}</div>
      <footer class="frame-foot"><button class="roll-next" type="button" data-roll-scroll="rollHero"><span>回到</span><b>卷首 · 装片的地方</b>${ICONS.arrow}</button></footer>
    </section>

    <footer class="roll-tail" aria-label="卷尾">
      <div class="tail-leader" aria-hidden="true"><span>卷尾</span><i></i><span>END OF ROLL · 深蓝档案 · 02</span></div>
      <p class="tail-line">胶片到此为止，里面的下一卷等你抽出来。</p>
      <div class="tail-meta">
        <span><i></i>${IS_STATIC ? "公开档案 · 可被搜索引擎收录" : "本地只读挂载 · 仅本机 127.0.0.1 可访问"}</span>
        <span>${IS_STATIC ? "公开快照" : "最近挂载"} ${esc(fmtTime(ov.updated))}</span>
        <a class="tail-link" href="/#rollHero" data-roll-scroll="rollHero">回到卷首 ↑</a>
        ${IS_STATIC ? `<a class="rescan-btn" href="https://github.com/wsy304450907-boop/wsy304450907-boop.github.io" target="_blank" rel="noopener">GitHub 仓库 ↗</a>` : `<button class="rescan-btn" id="rollRescanBtn" type="button" title="重新扫描作品、文档与工作流目录">${ICONS.refresh}重新挂载</button>`}
      </div>
    </footer>
  </div>`;
  const page = $("#rollPage");
  if (page) page.addEventListener("click", onRollPageClick);
  initTacticalHero($("#rollHero"));
  requestAnimationFrame(() => { const h = $("#rollHero"); if (h) h.classList.add("is-live"); });
  requestFX();
}

async function renderGallery(token) {
  main.dataset.view = "gallery";
  let ov;
  try { ov = await getOverview(); } catch (e) { if (token === S.routeToken) main.innerHTML = `<div class="page-body" style="padding-top:60px">${errorBox(e.message)}</div>`; return; }
  if (token !== S.routeToken) return;
  const fz = ov.finishedZone || null;
  const startFinal = !!(fz && new URLSearchParams(location.search).get("zone") === "final");
  document.title = startFinal ? "成品区 · 画廊 · 深蓝档案" : "画廊 · 按生成模型归档 · 深蓝档案";
  ROLL.ov = ov; ROLL.zone = startFinal ? "final" : "models"; ROLL.finalGroup = "all"; ROLL.model = "all"; ROLL.variant = "all"; ROLL.q = ""; ROLL.sort = "curated"; ROLL.items = []; ROLL.total = 0; ROLL.done = false; ROLL.loading = false; ROLL.active = null; ROLL.token++;
  const st = ov.stats;
  const finalLine = fz ? ` 另设「成品区」，把 ${fmtNum(fz.count)} 张宽幅成品单独挂在那一格。` : "";
  const finalBand = fz ? `<section class="final-band" id="finalBand" aria-labelledby="finalBandTitle">
        <div class="fb-copy">
          <span class="fb-kicker">${esc(fz.kicker || "FINISHED WORKS")}</span>
          <h3 id="finalBandTitle">${esc(fz.title || "成品区")}<em>${esc(fz.tagline || "")}</em></h3>
          <p>${esc(fz.lede || "")}</p>
          <div class="fb-stats"><span><b>${fmtNum(fz.count)}</b> 张成品</span><span><b>${fmtNum(fz.uhd)}</b> 张 4K UHD</span><span><b>${fmtSize(fz.bytes)}</b> 原始 PNG</span><span><b>${fmtNum((fz.groups || []).length)}</b> 个系列</span></div>
        </div>
        <div class="fb-peek" aria-hidden="true">${(fz.picks || []).slice(0, 3).map((p, i) => `<span class="fb-shot fb-shot--${i}"><img src="${thumbUrl(p.id, "520")}" alt="" loading="lazy" decoding="async"></span>`).join("")}</div>
        <button type="button" class="fb-enter" data-roll-enter-final><span>进入成品区</span><i>${ICONS.arrow}</i></button>
      </section>` : "";
  main.innerHTML = `<div class="roll-page roll-subpage" id="galleryPage">
    <div class="roll-haze" aria-hidden="true"><i></i><i></i></div>
    <section class="reel-frame gallery-frame gallery-standalone" id="frame-gallery" aria-labelledby="galleryTitle">
      <div class="frame-edge"><b>FRAME 01</b><span>THE GALLERY</span><span>乳剂型号 · 全长展卷</span></div>
      <div class="gallery-top"><a class="gallery-back" href="/" data-link>${ICONS.back}<span>回到胶片长卷</span></a><span class="gallery-top-note">第 01 格展卷 · 从主页面简介栏进入</span></div>
      <header class="gallery-head">
        <div>
          <h2 class="roll-display" id="galleryTitle"><span>${fmtNum(st.works)} 张画，</span><span class="roll-indent">按显影它们的<em>模型</em>归档。</span></h2>
          <p class="roll-lede gallery-lede">按生成时用的底模归档：Krea 2 也在这一卷里，与 Anima、Illustrious XL、RealVisXL 等一同排在灯下。点开任意一格看原图、提示词与创作参数。${finalLine}</p>
        </div>
        <div class="gallery-tally" aria-label="馆藏统计"><b>${fmtNum(st.works)}</b><span>幅图像</span><i>+</i><b>${st.videos}</b><span>段影像</span></div>
      </header>
      ${finalBand}
      <div class="model-cabinet">
        <div class="cabinet-head"><span class="cab-k">乳剂型号</span><span class="cab-sub">同一支底模生成的，收在同一格 · 点型号换卷</span></div>
        <div class="model-tabs" id="modelTabs" role="tablist" aria-label="按生成模型筛选画廊"></div>
      </div>
      <div class="model-masthead" id="modelMasthead"></div>
      <div class="roll-tools">
        <label class="roll-search-inline" aria-label="按作品名或型号搜画廊"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="rollWorkSearch" type="search" placeholder="按名字或型号筛画廊…" autocomplete="off" spellcheck="false"></label>
        <span class="select-wrap"><select id="rollSort" aria-label="画廊排序"><option value="curated">精选优先</option><option value="new">最新落盘</option><option value="old">最早落盘</option><option value="name">按名字</option></select></span>
        <span class="roll-count" id="workCount">正在换卷…</span>
      </div>
      <div class="roll-gallery" id="worksGrid" data-masonry="0">${rollSkeletonHtml()}</div>
      <div class="roll-more" id="loadMore"></div>
      <details class="source-drawers"><summary>按原始归档抽屉回看 <span>${ov.collections.length} 个来源</span></summary><div class="drawer-links">${ov.collections.map((c) => `<a href="/album/${esc(c.id)}" data-link><span>${esc(c.name)}</span><i>${fmtNum(c.count)}</i></a>`).join("")}</div></details>
      <footer class="frame-foot"><a class="roll-next" href="/" data-link><span>回到</span><b>胶片长卷 · 四卷简介</b>${ICONS.arrow}</a></footer>
    </section>
  </div>`;
  const page = $("#galleryPage");
  if (page) { page.classList.toggle("is-final", ROLL.zone === "final"); page.addEventListener("click", onRollPageClick); }
  renderRollTabs(); renderRollMasthead();
  bindRollSpotlight(page);
  const ws = $("#rollWorkSearch");
  if (ws) { ws.placeholder = ROLL.zone === "final" ? "按名字筛成品…" : "按名字或型号筛画廊…"; let t = null; ws.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { ROLL.q = ws.value.trim(); refreshRollGallery(S.routeToken); }, 260); }); }
  const so = $("#rollSort"); if (so) so.addEventListener("change", () => { ROLL.sort = so.value; refreshRollGallery(S.routeToken); });
  await refreshRollGallery(token);
  if (token === S.routeToken) requestFX();
}

async function unfoldModule(slip) {
  if (!slip || UNFOLD.running) return;
  const kind = slip.dataset.unfoldKind || "";
  const href = slip.getAttribute("href");
  const isSearch = kind === "search";
  if (REDUCED || !Element.prototype.animate || UNFOLD.running) {
    if (isSearch) openSearch();
    else if (href) { history.pushState({}, "", href); handleRoute(); }
    return;
  }
  UNFOLD.running = true;
  const r = slip.getBoundingClientRect();
  const cs = getComputedStyle(slip);
  const accent = cs.getPropertyValue("--m-accent").trim() || "#f0b46a";
  const q = (sel) => slip.querySelector(sel);
  const name = q(".ms-name") ? q(".ms-name").textContent : "";
  const en = q(".ms-en") ? q(".ms-en").textContent : "";
  const no = q(".ms-no") ? q(".ms-no").textContent : "";
  const desc = q(".ms-desc") ? q(".ms-desc").textContent : "";
  const meta = q(".ms-meta") ? q(".ms-meta").textContent : "";
  const peekHTML = q(".ms-peek") ? q(".ms-peek").innerHTML : "";
  const clone = slip.cloneNode(true);
  clone.classList.add("unfold-origin"); clone.removeAttribute("href"); clone.removeAttribute("data-unfold"); clone.removeAttribute("data-unfold-kind"); clone.removeAttribute("data-link");
  clone.setAttribute("aria-hidden", "true"); clone.style.setProperty("--m-accent", accent);
  clone.style.position = "fixed"; clone.style.left = r.left + "px"; clone.style.top = r.top + "px"; clone.style.width = r.width + "px"; clone.style.height = r.height + "px";
  clone.style.margin = "0"; clone.style.zIndex = "20"; clone.style.pointerEvents = "none";
  const overlay = document.createElement("div"); overlay.className = "unfold-veil"; overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `<div class="uf-origin-slot"></div><div class="uf-sheet" style="--m-accent:${esc(accent)}"><div class="uf-rail uf-rail-l"></div><div class="uf-rail uf-rail-r"></div><div class="uf-inner"><div class="uf-edge"><span class="uf-no">${esc(no)} · ${esc(en)}</span><span>UNROLLING · 正在展卷</span></div><h2 class="uf-name">${esc(name)}</h2><p class="uf-desc">${esc(desc)}</p><div class="uf-peek ms-peek ms-peek--${esc(kind)}">${peekHTML}</div><div class="uf-foot"><span>${esc(meta)}</span><span class="uf-enter">卷已展开 · 正在进入里面 <i>→</i></span></div></div></div>`;
  overlay.querySelector(".uf-origin-slot").appendChild(clone);
  document.body.appendChild(overlay);
  document.documentElement.classList.add("unfold-lock");
  const sheet = overlay.querySelector(".uf-sheet"), inner = overlay.querySelector(".uf-inner"), origin = clone;
  const top = Math.max(0, r.top), left = Math.max(0, r.left), right = Math.max(0, window.innerWidth - r.right), bottom = Math.max(0, window.innerHeight - r.bottom);
  const startClip = `inset(${top}px ${right}px ${bottom}px ${left}px round 3px)`;
  const E = "cubic-bezier(.16,1,.3,1)";
  origin.animate([
    { opacity: 1, transform: "translateY(0) scale(1)" },
    { opacity: 1, transform: "translateY(-2px) scale(1.012)", offset: .38 },
    { opacity: 0, transform: "translateY(-8px) scale(1.022)" }
  ], { duration: 480, fill: "both", easing: "ease-out" });
  const expand = sheet.animate([
    { clipPath: startClip, opacity: .96 },
    { clipPath: "inset(0px 0px 0px 0px round 0px)", opacity: 1 }
  ], { duration: 620, fill: "both", easing: E });
  inner.animate([
    { opacity: 0, transform: "translateY(18px) scale(.982)" },
    { opacity: 1, transform: "none" }
  ], { duration: 660, fill: "both", easing: E });
  try { await expand.finished; } catch (e) {}
  await new Promise((res) => setTimeout(res, 170));
  try {
    if (isSearch) openSearch();
    else if (href) { history.pushState({}, "", href); await handleRoute(); }
  } catch (e) { console.error("unfold route failed", e); }
  await new Promise((res) => setTimeout(res, 200));
  const retract = sheet.animate([
    { transform: "translateY(0) rotate(0deg)", opacity: 1 },
    { transform: "translateY(-105%) rotate(-1.5deg)", opacity: .92 }
  ], { duration: 560, fill: "both", easing: "cubic-bezier(.55,0,.75,.2)" });
  try { await retract.finished; } catch (e) {}
  overlay.remove();
  document.documentElement.classList.remove("unfold-lock");
  UNFOLD.running = false;
}

function onRollPageClick(e) {
  const slip = e.target.closest("[data-unfold]");
  if (slip) { e.preventDefault(); e.stopPropagation(); unfoldModule(slip); return; }
  const scrollBtn = e.target.closest("[data-roll-scroll]");
  if (scrollBtn) {
    e.preventDefault();
    const target = document.getElementById(scrollBtn.dataset.rollScroll);
    if (target) target.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
    return;
  }
  if (e.target.closest("[data-roll-enter-final]")) {
    setRollZone("final");
    return;
  }
  if (e.target.closest("[data-roll-exit-final]")) {
    setRollZone("models");
    return;
  }
  const finalGroupBtn = e.target.closest("[data-roll-final-group]");
  if (finalGroupBtn) {
    const key = finalGroupBtn.dataset.rollFinalGroup || "all";
    if (ROLL.finalGroup === key) return;
    ROLL.finalGroup = key; renderRollMasthead(); refreshRollGallery(S.routeToken);
    return;
  }
  const modelBtn = e.target.closest("[data-roll-model]");
  if (modelBtn) {
    const key = modelBtn.dataset.rollModel;
    if (ROLL.model === key && ROLL.variant === "all") return;
    setRollModel(key);
    if (e.detail === 0) { const again = document.querySelector(`[data-roll-model="${key}"]`); if (again) again.focus({ preventScroll: true }); }
    return;
  }
  const varBtn = e.target.closest("[data-roll-variant]");
  if (varBtn) {
    const v = varBtn.dataset.rollVariant;
    if (ROLL.variant === v) return;
    ROLL.variant = v; renderRollMasthead(); refreshRollGallery(S.routeToken);
    return;
  }
  const termBtn = e.target.closest("[data-roll-term]");
  if (termBtn) {
    const inp = $("#rollSearchInput"); if (inp) { inp.value = termBtn.dataset.rollTerm; inp.focus({ preventScroll: true }); }
    runRollSearch(termBtn.dataset.rollTerm);
    return;
  }
  if (e.target.closest("#rollSearchClear")) {
    const inp = $("#rollSearchInput"); if (inp) { inp.value = ""; inp.focus({ preventScroll: true }); }
    runRollSearch(""); return;
  }
  const heroBtn = e.target.closest("[data-roll-work]");
  if (heroBtn) {
    openRollLightbox(heroBtn.dataset.rollWork, ROLL.hero, true, "/", heroBtn);
    return;
  }
  const cardBtn = e.target.closest(".roll-masonry [data-work]");
  if (cardBtn) {
    openRollLightbox(cardBtn.dataset.work, ROLL.items, true, rollReturnUrl(), cardBtn.closest(".work-card") || cardBtn);
    return;
  }
  if (e.target.closest("#rollRescanBtn")) { rescan(); return; }
}

function fxRoll() {
  const page = $("#rollPage");
  if (!page || !page.isConnected) return;
  const vh = window.innerHeight;
  const hero = $("#rollHero");
  if (hero && !REDUCED) {
    const r = hero.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));
    const rub = $("#heroRibbon");
    if (rub) rub.style.transform = `translate3d(${(-p * 76).toFixed(1)}px, ${(-p * 20).toFixed(1)}px, 0) translateY(-50%) rotate(${(-2.6 - p * 2.4).toFixed(2)}deg)`;
    const copy = hero.querySelector(".roll-hero-copy");
    if (copy) { copy.style.transform = `translate3d(0, ${(-p * 30).toFixed(1)}px, 0)`; copy.style.opacity = Math.max(0, 1 - p * 1.35).toFixed(3); }
  }
  const secs = [...page.querySelectorAll("[data-roll-section]")];
  const mid = vh * 0.42;
  let active = null;
  for (const s of secs) { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { active = s; break; } }
  const id = active ? active.id : "";
  if (ROLL.active !== id) {
    ROLL.active = id;
    const atmo = active ? (active.dataset.atmo || "deep") : "deep";
    if (document.body.dataset.atmo !== atmo) document.body.dataset.atmo = atmo;
    page.querySelectorAll("[data-roll-index]").forEach((b) => b.classList.toggle("active", b.dataset.rollIndex === id));
  }
}

/* ---------------- 悬浮胶囊：全馆快捷台 ---------------- */
const DOCK = { built: false, open: false, seq: 0, timer: null, lastRandom: "", setOpen: null };

function initTacticalDock() {
  if (DOCK.built) return;
  DOCK.built = true;
  const el = document.createElement("div");
  el.id = "tacDock"; el.className = "tac-dock";
  el.innerHTML = `
    <section class="dock-panel" id="dockPanel" hidden aria-label="全馆快捷台">
      <header class="dock-head"><span class="dock-k">QUICK CONSOLE</span><b>全馆快捷台</b><i aria-hidden="true"></i><button type="button" class="dock-x" id="dockClose" aria-label="收起快捷台">✕</button></header>
      <div class="dock-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="dockSearchInput" type="search" placeholder="搜画稿、提示词、笔记标题或正文…" autocomplete="off" spellcheck="false" aria-label="全馆检索"><kbd>/</kbd></div>
      <div class="dock-results" id="dockResults" aria-live="polite"><p class="dock-hint">输入关键词：画名、底模、提示词、笔记标题或正文都能找。</p></div>
      <div class="dock-actions">
        <div class="dock-nav-label">QUICK JUMP / 快捷入口</div>
        <nav class="dock-links" aria-label="快捷入口">
          <a href="/" data-link><i>00</i>首页</a>
          <a href="/works" data-link><i>01</i>画廊</a>
          <a href="/reading" data-link><i>02</i>学习区</a>
          <a href="/studio" data-link><i>03</i>工坊</a>
          <a href="/about" data-link><i>04</i>关于 02</a>
        </nav>
        <div class="dock-tools-row">
          <button type="button" class="dock-tool" id="dockRandom"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3l5 10h3M3 17h3l2-4M14 7h2l5 10M18 4l3 3-3 3M18 14l3 3-3 3"/></svg><span>随机看一张成品</span><b>RANDOM</b></button>
          <button type="button" class="dock-tool" id="dockTop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg><span>回到卷首</span><b>TOP</b></button>
        </div>
      </div>
    </section>
    <button type="button" class="dock-pill" id="dockPill" aria-controls="dockPanel" aria-expanded="false" aria-label="展开快捷台：检索、快捷跳转、随机成品">
      <span class="dock-ring" aria-hidden="true"><i></i></span>
      <span class="dock-pill-copy"><b>快捷台</b><small>SEARCH · JUMP · RANDOM</small></span>
      <span class="dock-pct" id="dockPct">000%</span>
      <svg class="dock-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>
    </button>`;
  document.body.appendChild(el);
  const panel = $("#dockPanel"), pill = $("#dockPill"), input = $("#dockSearchInput"), results = $("#dockResults");
  const setOpen = (open) => {
    DOCK.open = !!open;
    panel.hidden = !open;
    pill.setAttribute("aria-expanded", String(!!open));
    el.classList.toggle("is-open", !!open);
    if (open) updateDockProgress();
    else { DOCK.seq++; if (input) input.blur(); }
  };
  DOCK.setOpen = setOpen;
  pill.addEventListener("click", () => setOpen(!DOCK.open));
  const warmDockSearch = () => { if (IS_STATIC && typeof loadStatic === "function") loadStatic("search-index.json").catch(() => {}); };
  pill.addEventListener("pointerenter", warmDockSearch, { once: true });
  pill.addEventListener("focus", warmDockSearch, { once: true });
  input.addEventListener("focus", warmDockSearch, { once: true });
  $("#dockClose").addEventListener("click", () => setOpen(false));
  el.addEventListener("click", (e) => { if (e.target.closest("a[data-link]")) setOpen(false); });
  document.addEventListener("click", (e) => {
    if (!DOCK.open) return;
    if (e.target.closest("#tacDock") || e.target.closest("#searchOpen")) return;
    setOpen(false);
  });
  input.addEventListener("input", () => {
    clearTimeout(DOCK.timer);
    const q = input.value.trim();
    if (!q) { DOCK.seq++; results.innerHTML = `<p class="dock-hint">输入关键词：画名、底模、提示词、笔记标题或正文都能找。</p>`; return; }
    DOCK.timer = setTimeout(() => dockSearch(q), 220);
  });
  $("#dockRandom").addEventListener("click", dockRandom);
  $("#dockTop").addEventListener("click", () => { setOpen(false); window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" }); });
  let sraf = 0;
  const onScroll = () => { if (sraf) return; sraf = requestAnimationFrame(() => { sraf = 0; updateDockProgress(); }); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateDockProgress();
}

function updateDockProgress() {
  const dock = $("#tacDock"); if (!dock) return;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.max(0, Math.min(1, window.scrollY / max));
  dock.style.setProperty("--p", p.toFixed(4));
  const pct = $("#dockPct"); if (pct) pct.textContent = String(Math.round(p * 100)).padStart(3, "0") + "%";
}

function openDockSearch() {
  if (!DOCK.built) initTacticalDock();
  if (DOCK.setOpen) DOCK.setOpen(true);
  const inp = $("#dockSearchInput");
  if (inp) { inp.focus({ preventScroll: true }); inp.select(); }
}

function closeTacticalDock() { if (DOCK.setOpen) DOCK.setOpen(false); }

function dockResultsHtml(r, q) {
  let html = "";
  const ws = (r.works || []).slice(0, 4), ds = (r.docs || []).slice(0, 4);
  if (ws.length) {
    html += `<div class="dock-group">画稿 · ${ws.length} 项</div>` + ws.map((w) => `<a class="dock-result" href="/work/${w.id}" data-link><img src="${thumbUrl(w.id, "520")}" alt="" loading="lazy" decoding="async"><span class="dr-txt"><span class="dr-title">${highlight(w.title, q)}</span><span class="dr-meta">${esc(w.model || w.collName || "")} · ${esc(w.collName || "")}</span></span><span class="dr-go" aria-hidden="true">→</span></a>`).join("");
  }
  if (ds.length) {
    html += `<div class="dock-group">文档 · ${ds.length} 项</div>` + ds.map((d) => `<a class="dock-result" href="/read/${d.id}" data-link><span class="dr-ic">${esc(d.area === "工坊" ? "CFG" : d.area === "人物" ? "ID" : "DOC")}</span><span class="dr-txt"><span class="dr-title">${highlight(d.title, q)}</span><span class="dr-meta">${esc(d.area)} / ${esc(d.course)} · ${highlight((d.snippet || "").slice(0, 42), q)}</span></span><span class="dr-go" aria-hidden="true">→</span></a>`).join("");
  }
  if (!html) html = `<p class="dock-none">没有找到带「${esc(q)}」的画稿或文档。<br>换个更短的关键词试试，比如「辐射」「表情」「LoRA」。</p>`;
  return html;
}

async function dockSearch(q) {
  const seq = ++DOCK.seq, box = $("#dockResults"); if (!box) return;
  box.innerHTML = `<p class="dock-hint">翻找中…</p>`;
  try {
    const r = await api("/api/search?q=" + encodeURIComponent(q));
    if (seq !== DOCK.seq || !DOCK.open) return;
    box.innerHTML = dockResultsHtml(r, q);
  } catch (e) {
    if (seq !== DOCK.seq) return;
    box.innerHTML = `<p class="dock-none">搜索出了点问题：${esc(e.message)}</p>`;
  }
}

async function dockRandom() {
  const btn = $("#dockRandom"); if (btn && btn.classList.contains("is-busy")) return;
  if (btn) btn.classList.add("is-busy");
  try {
    const ov = await getOverview();
    const picks = (ov.finishedZone && ov.finishedZone.picks) || ov.picks || [];
    if (!picks.length) { toast("还没有可抽的成品。"); return; }
    let p = picks[Math.floor(Math.random() * picks.length)];
    if (picks.length > 1 && p.id === DOCK.lastRandom) p = picks[(picks.indexOf(p) + 1) % picks.length];
    DOCK.lastRandom = p.id;
    closeTacticalDock();
    if (LB.open) closeLightbox(false);
    navigate("/work/" + p.id);
    toast("随机抽到一张成品：" + rollCleanTitle(p.title || ""));
  } catch (e) { toast("抽签失败：" + e.message); }
  finally { if (btn) btn.classList.remove("is-busy"); }
}

/* ---------------- 启动 ---------------- */
window.addEventListener("scroll", requestFX, { passive: true });
window.addEventListener("resize", requestFX, { passive: true });
bindGlobal();
handleRoute();
