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
    const q = (qs.get("q") || "").trim().toLowerCase();
    const sort = qs.get("sort") || "curated";
    const offset = parseInt(qs.get("offset") || "0", 10) || 0;
    const limit = parseInt(qs.get("limit") || "48", 10) || 48;
    let items = coll === "all" ? all.slice() : all.filter((x) => x.coll === coll);
    if (q) items = items.filter((x) => [x.title, x.file, x.collName, x.series].some((v) => (v || "").toLowerCase().includes(q)));
    if (sort === "new") items.sort((a, b) => b.mtime - a.mtime);
    else if (sort === "old") items.sort((a, b) => a.mtime - b.mtime);
    else if (sort === "name") items.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), "zh-CN"));
    return { total: items.length, offset, limit, items: items.slice(offset, offset + limit) };
  }
  if (p === "/api/search") {
    const q = (qs.get("q") || "").trim().toLowerCase();
    if (!q) return { works: [], docs: [] };
    const idx = await loadStatic("search-index.json");
    const works = idx.works.filter((w) => [w.title, w.file, w.collName].some((v) => (v || "").toLowerCase().includes(q))).slice(0, 24);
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
  const btn = $("#rescanBtn");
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
  LB.open = false;
  LB.currentId = null;
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  delete document.body.dataset.lb;
  lbMedia.innerHTML = "";
  lbInfo.innerHTML = "";
  if (push) history.replaceState({}, "", LB.returnUrl);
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
    await renderHome(token);
  } else if (path === "/krea2") {
    document.body.dataset.theme = "deep";
    document.body.classList.add("is-krea");
    setActiveNav("krea");
    await renderKrea(token);
  } else if (path === "/works") {
    if (qs.get("coll")) {
      const p = new URLSearchParams(); if (qs.get("q")) p.set("q", qs.get("q")); if (qs.get("sort")) p.set("sort", qs.get("sort"));
      history.replaceState({}, "", "/album/" + encodeURIComponent(qs.get("coll")) + (p.toString() ? "?" + p.toString() : ""));
      return handleRoute();
    }
    document.body.dataset.theme = "deep";
    setActiveNav("works");
    await renderRolls(token, ov);
  } else if ((m = path.match(/^\/album\/([^/]+)$/))) {
    document.body.dataset.theme = "deep";
    setActiveNav("works");
    await renderAlbum(token, decodeURIComponent(m[1]), qs);
  } else if ((m = path.match(/^\/work\/([^/]+)$/))) {
    document.body.dataset.theme = "deep";
    setActiveNav("works");
    try {
      const item = await api("/api/work/" + encodeURIComponent(m[1]));
      if (token !== S.routeToken) return;
      await renderAlbum(token, item.coll, null);
      if (token !== S.routeToken) return;
      if (!item.meta) { try { item.meta = (await api("/api/work/" + encodeURIComponent(item.id))).meta; } catch (e) {} }
      const idx = W.items.findIndex((x) => x.id === item.id);
      openLightbox(item.id, idx >= 0 ? W.items : [item], false);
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
    await renderReader(token, m[1], qs);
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
    window.scrollTo(0, 0);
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
          <p class="room-desc">辐射传输、云物理、常微分方程、偏微分方程、期末七题型、统计实践和这一学期的课程作业。公式在纸面上照样能排出来。</p>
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
      <a class="reader-crumb album-back" href="/works" data-link>${ICONS.back}<span>胶卷架</span><span class="rc-sep">/</span><span class="rc-course">胶卷 ${kPad(colIdx + 1)}</span></a>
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
    <div class="album-next"><a class="text-link" href="/works" data-link>${ICONS.back} 回到胶卷架，换一卷</a></div>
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
    <div class="lb-crumb"><i></i>${esc(item.collName || item.coll || "作品")}</div>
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
      <p class="lede page-lede">从辐射传输到偏微分方程，从云物理的课堂笔记到期中作业——${courses.length} 卷课程，往下滚，一卷一卷换景。点卷上的索引卡直接读，想先看整卷目录就把它拆开。</p>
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
    html += r.works.map((w) => `<a class="sr-item" href="/work/${w.id}" data-link data-search-go data-film data-film-label="展开画稿">
      <span class="sr-thumb"><img src="${thumbUrl(w.id, "520")}" alt="" loading="lazy"></span>
      <span class="sr-text"><span class="sr-title">${highlight(w.title, q)}</span><span class="sr-snip">${esc(w.collName || "")} · ${fmtDate(w.mtime)}${w.kind === "video" ? " · 影像" : " · " + w.w + "×" + w.h}</span></span>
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
  if (document.body.classList.contains("is-home")) fxHome();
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

/* ---------------- 启动 ---------------- */
window.addEventListener("scroll", requestFX, { passive: true });
window.addEventListener("resize", requestFX, { passive: true });
bindGlobal();
handleRoute();
