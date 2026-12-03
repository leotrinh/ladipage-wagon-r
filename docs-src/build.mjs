// Generates /docs/*.html from pages.mjs. Run: node docs-src/build.mjs
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { pages, groups } from "./pages.mjs";

const out = new URL("../docs/", import.meta.url);
mkdirSync(out, { recursive: true });
const img = (name, alt) => existsSync(new URL(`../assets/docs/${name}`, import.meta.url))
  ? `<figure class="shot"><img src="/assets/docs/${name}" alt="${alt}" loading="lazy"></figure>` : "";
const href = (p) => (p.slug === "index" ? "/docs" : `/docs/${p.slug}`);

function nav(cur) {
  return groups.map((g) => `<div class="side-g"><p class="side-h"><span class="lang-en">${g.en}</span><span class="lang-vi">${g.vi}</span></p>${
    pages.filter((p) => p.group === g.id).map((p) => `<a href="${href(p)}"${p.slug === cur ? ' aria-current="page"' : ""}><span class="lang-en">${p.en.title}</span><span class="lang-vi">${p.vi.title}</span></a>`).join("")}</div>`).join("");
}

function page(p, i) {
  const prev = pages[i - 1], next = pages[i + 1];
  const body = (l) => p[l].body.replace(/\{\{img:([\w.-]+)\|([^}]*)\}\}/g, (_, n, a) => img(n, a));
  const pn = (q, cls, en, vi) => q ? `<a class="pn ${cls}" href="${href(q)}"><small><span class="lang-en">${en}</span><span class="lang-vi">${vi}</span></small><span class="lang-en">${q.en.title}</span><span class="lang-vi">${q.vi.title}</span></a>` : "<span></span>";
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.en.title} · Wagon R Docs</title>
<meta name="description" content="${p.en.desc}">
<meta name="theme-color" content="#F8FAFB">
<link rel="icon" href="/assets/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/docs.css">
<script async src="https://crm.sutubeo.io.vn/tracking/web/client.js" data-tracking-id="LEO_U58W34A8"></script>
<script>try{var l=localStorage.getItem("wr-lang")||((navigator.language||"").toLowerCase().startsWith("vi")?"vi":"en");document.documentElement.lang=l;var t=localStorage.getItem("wr-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
</head>
<body>
<a class="skip" href="#doc"><span class="lang-en">Skip to content</span><span class="lang-vi">Bỏ qua tới nội dung</span></a>
<header class="nav"><div class="wrap-d nav-in">
  <a class="brand" href="/"><img src="/assets/logo.png" alt="" width="28" height="28"><span>Wagon R</span><span class="docs-tag">Docs</span></a>
  <button class="icon-btn side-btn" id="sideBtn" aria-controls="side" aria-expanded="false" aria-label="Menu">☰</button>
  <div class="nav-act">
    <button class="icon-btn" id="langBtn" aria-label="Switch language">VI</button>
    <button class="icon-btn" id="themeBtn" aria-label="Toggle light/dark theme">◐</button>
    <a class="btn btn-ghost sm" href="https://github.com/leotrinh/wagon-r" rel="noopener">GitHub</a>
  </div>
</div></header>
<div class="wrap-d docs">
  <aside id="side" class="side" aria-label="Documentation">${nav(p.slug)}</aside>
  <main id="doc" class="doc">
    <article class="lang-en">${body("en")}</article>
    <article class="lang-vi">${body("vi")}</article>
    <nav class="pager" aria-label="Pages">${pn(prev, "prev", "← Previous", "← Trước")}${pn(next, "next", "Next →", "Tiếp →")}</nav>
    <p class="edit"><a href="https://github.com/leotrinh/wagon-r/issues/new" rel="noopener"><span class="lang-en">Something wrong or missing? Open an issue</span><span class="lang-vi">Thiếu hoặc sai? Mở issue</span></a></p>
  </main>
</div>
<script src="/docs.js" defer></script>
</body>
</html>
`;
}

pages.forEach((p, i) => writeFileSync(new URL(`${p.slug}.html`, out), page(p, i)));
console.log(`built ${pages.length} pages`);
