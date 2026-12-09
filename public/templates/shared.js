/**
 * 模板共用的纯函数工具。本文件必须同时可在浏览器与 Node 中导入，
 * 因此顶层不得访问 document / window。
 */

const ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
}

export function textLines(value) {
  const text = String(value ?? '').trim();
  if (text === '') return '';
  return text
    .split(/\r?\n/)
    .map((line) => `<p>${esc(line)}</p>`)
    .join('');
}

/**
 * 图片槽位：无图时用纯 CSS 绘制占位纹理；有图时输出 <img>。
 * 两种情形的尺寸完全一致，导出后不产生布局跳动。
 */
export function imageSlot(src, { alt = '', className = 'img-slot', tone = 'bronze', ratio = '16 / 10' } = {}) {
  if (typeof src === 'string' && src.startsWith('data:image/')) {
    return `<img class="${className}" src="${esc(src)}" alt="${esc(alt)}" style="aspect-ratio:${ratio}">`;
  }
  return `<div class="${className} ph-${tone}" style="aspect-ratio:${ratio}" role="img" aria-label="${esc(alt) || '图片占位'}"><span>点击右侧字段上传图片</span></div>`;
}

export function fieldDefault(fields, id) {
  return fields.find((field) => field.id === id)?.default ?? '';
}

/**
 * 图库：接收 data URL 数组，输出等宽网格。空数组时给出一个占位格，
 * 提示学生去右侧添加图片；有图时按添加顺序排列。
 */
export function imageList(sources, { alt = '', className = 'gallery', tone = 'bronze', ratio = '4 / 3', columns = 3 } = {}) {
  const list = Array.isArray(sources) ? sources.filter((src) => typeof src === 'string' && src.startsWith('data:image/')) : [];
  const items = list
    .map((src, index) => `<figure class="${className}-item">${imageSlot(src, { alt: `${alt} ${index + 1}`, className: 'img-slot', tone, ratio })}</figure>`)
    .join('');
  const placeholder = `<div class="${className}-empty"><span>还没有图片，在右侧点「添加图片」</span></div>`;
  return `<div class="${className}" style="--gallery-columns:${columns}">${items || placeholder}</div>`;
}

/** 多页站点共用的样式：纯 CSS :target 切换，预览与导出行为一致。 */
export const PAGE_CSS = `
.site-nav{position:sticky;top:0;z-index:10;display:flex;flex-wrap:wrap;gap:4px;padding:12px 20px;
  background:rgba(0,0,0,.28);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,.12)}
.site-nav a{padding:8px 16px;border-radius:999px;font-size:14px;letter-spacing:.08em;color:rgba(255,255,255,.78);
  text-decoration:none;transition:background .18s ease,color .18s ease}
.site-nav a:hover{background:rgba(255,255,255,.1);color:#fff}
body:has(#p-home:target) .site-nav a[href="#p-home"],
body:has(#p-1:target) .site-nav a[href="#p-1"],
body:has(#p-2:target) .site-nav a[href="#p-2"],
body:has(#p-3:target) .site-nav a[href="#p-3"],
body:not(:has(.page:target)) .site-nav a[href="#p-home"]{
  background:rgba(255,255,255,.92);color:#1a1610;font-weight:600}

.page{display:none}
.page--home{display:block}
body:has(.page:target) .page{display:none}
body:has(.page:target) .page:target{display:block}

.gallery{display:grid;grid-template-columns:repeat(var(--gallery-columns,3),1fr);gap:12px}
.gallery-item{margin:0}
.gallery-empty{grid-column:1/-1;display:flex;align-items:center;justify-content:center;min-height:160px;
  padding:24px;border:1px dashed rgba(255,255,255,.35);border-radius:8px;color:rgba(255,255,255,.7);
  font-size:13.5px;letter-spacing:.06em;text-align:center}
@media (max-width:720px){.gallery{grid-template-columns:repeat(2,1fr)}.site-nav{padding:10px 12px;gap:2px}
  .site-nav a{padding:7px 12px;font-size:13px}}
`;

/** 生成多页导航条。items 为 [hash, 名称] 数组。 */
export function pageNav(items) {
  const links = items
    .map(([hash, name]) => `<a href="#${esc(hash)}">${esc(name)}</a>`)
    .join('');
  return `<nav class="site-nav" aria-label="页面导航">${links}</nav>`;
}

/** 模板共同的文档外壳：保证导出的每个文件都是完整可独立打开的 HTML。 */
export function page({ title, fontStack, css, body }) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:${fontStack};-webkit-font-smoothing:antialiased}
${css}
</style>
</head>
<body>
${body}
</body>
</html>`;
}

export const SERIF = '"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",serif';
export const SANS = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif';

/** 全部模板共享的图片槽位样式。 */
export const IMAGE_CSS = `
.img-slot{display:block;width:100%;object-fit:cover;border-radius:4px;overflow:hidden}
div.img-slot{display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.75);
  font-size:13px;letter-spacing:.08em;text-align:center;background-size:cover}
div.img-slot span{padding:8px 14px;border:1px dashed rgba(255,255,255,.45);border-radius:3px}
.ph-bronze{background:
  radial-gradient(circle at 30% 30%, rgba(212,175,55,.35), transparent 60%),
  linear-gradient(135deg,#1d2a2b 0%,#3a4a3f 45%,#1a2324 100%)}
.ph-gold{background:
  radial-gradient(circle at 70% 20%, rgba(255,240,200,.35), transparent 55%),
  linear-gradient(160deg,#4a3410 0%,#7a5a18 50%,#3b290b 100%)}
.ph-ink{background:
  radial-gradient(circle at 50% 40%, rgba(255,255,255,.16), transparent 60%),
  linear-gradient(180deg,#1b1f25 0%,#2c333c 100%)}
.ph-red{background:
  radial-gradient(circle at 40% 25%, rgba(255,220,180,.3), transparent 55%),
  linear-gradient(150deg,#7d1d12 0%,#a52a17 50%,#5d130b 100%)}
.ph-jade{background:
  radial-gradient(circle at 35% 35%, rgba(255,255,255,.28), transparent 60%),
  linear-gradient(140deg,#1d4a3d 0%,#2f6f5a 55%,#153a2f 100%)}
.ph-cloud{background:
  linear-gradient(180deg, rgba(255,255,255,.9), rgba(255,255,255,.55)),
  linear-gradient(120deg,#dfe7f0 0%,#f4f7fb 100%);color:rgba(40,60,80,.6)!important}
.ph-cloud span{border-color:rgba(40,60,80,.3)!important}
@media (max-width:640px){div.img-slot span{font-size:12px}}
`;