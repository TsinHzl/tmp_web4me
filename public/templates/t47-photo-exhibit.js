import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, themeClass, page,
  SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '校园摄影展 · 第 12 回' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '光的样子' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '三十二位同学，一百四十七张照片，选出这二十四张。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '展期两周，地点在教学楼一层长廊。所有照片都可以换成你自己的作品。' },
  { id: 'seriesTitle', label: '系列一 · 标题', type: 'text', default: '系列一 · 走廊' },
  { id: 'seriesGallery', label: '系列一 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'seriesBody', label: '系列一 · 说明', type: 'text', default: '同一段走廊，早上、中午和傍晚是三个地方。' },
  { id: 'twoTitle', label: '系列二 · 标题', type: 'text', default: '系列二 · 窗' },
  { id: 'twoGallery', label: '系列二 · 图库', type: 'image-list', default: [], max: 8 },
  {
    id: 'stats',
    label: '展览数据',
    type: 'stats',
    default: [
      { value: '32', label: '位作者' },
      { value: '147', label: '张投稿' },
      { value: '24', label: '张入展' },
    ],
  },
  {
    id: 'theme',
    label: '墙面',
    type: 'theme',
    default: 'white',
    options: [{ value: 'white', label: '白墙' }, { value: 'warm', label: '米墙' }],
  },
  { id: 'info', label: '展期', type: 'text', default: '展期：11 月 3—14 日　地点：教学楼一层长廊' },
  { id: 'footer', label: '全站落款', type: 'text', default: '摄影社 · 年度展' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
body{background:#ffffff;color:#141414;font-family:${SANS}}
.exhibit{background:#fff;min-height:100vh}
.theme-warm .exhibit,.theme-warm{background:#f6f1e8}
.theme-warm .site-nav{background:rgba(246,241,232,.94)}
.stat{border-radius:0;background:transparent;border-left:0;border-right:0}
.stat b{font-weight:300;letter-spacing:.06em}
.stat-grid{margin:30px 0 0;max-width:520px}
.site{max-width:920px;margin:0 auto;padding:0 22px 80px}
.site-nav{background:rgba(255,255,255,.94);border-bottom:1px solid rgba(20,20,20,.12)}
.site-nav a{color:#5c5c5c}
.site-nav a:hover{background:rgba(20,20,20,.06);color:#141414}
body:has(#p-home:target) .site-nav a[href="#p-home"],
body:has(#p-1:target) .site-nav a[href="#p-1"],
body:has(#p-2:target) .site-nav a[href="#p-2"],
body:not(:has(.page:target)) .site-nav a[href="#p-home"]{
  background:#141414;color:#fff}
.page{padding-top:56px}
h1{font-size:clamp(34px,7.4vw,60px);font-weight:300;letter-spacing:.2em;margin:0 0 16px;color:#141414}
h2{font-size:clamp(20px,4vw,26px);font-weight:300;letter-spacing:.24em;margin:0 0 20px;color:#141414}
.lead{font-size:clamp(14px,2.5vw,16px);line-height:1.95;color:#777;margin:0 0 36px;letter-spacing:.02em}
.body{font-size:15px;line-height:2;color:#555;text-align:justify;max-width:40em}
.body p{margin:0 0 12px}
.cover{margin:0 0 18px;padding:0}
.cover .img-slot{border-radius:0}
.caption{font-size:12px;letter-spacing:.16em;color:#999;margin:0 0 30px;padding-top:10px;
  border-top:1px solid rgba(20,20,20,.12)}
.info{margin:34px 0 0;padding-top:16px;border-top:1px solid rgba(20,20,20,.12);
  font-size:12.5px;letter-spacing:.14em;color:#8a8a8a}
footer{margin-top:56px;padding-top:18px;border-top:1px solid rgba(20,20,20,.12);
  font-size:12px;letter-spacing:.24em;color:#9a9a9a;display:flex;justify-content:space-between}
.gallery{display:grid;grid-template-columns:repeat(var(--gallery-columns,3),1fr);gap:14px}
.gallery-item{margin:0}
@media (max-width:640px){.site{padding:0 16px 60px}.page{padding-top:38px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '系列一'], ['p-2', '系列二']])}
<div class="exhibit ${themeClass(data.theme)}"><div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.34em;font-size:12px;margin-bottom:16px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="cover">${imageSlot(data.homeCover, { alt: '展览主图', tone: 'cloud', ratio: '21 / 9' })}</div>
    <p class="caption">主图：可替换为任意作品</p>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
    <p class="info">${esc(data.info)}</p>
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.seriesTitle)}</h2>
    ${imageList(data.seriesGallery, { alt: '走廊系列', tone: 'cloud', ratio: '4 / 5', columns: 3 })}
    <div class="body">${textLines(data.seriesBody)}</div>
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.twoTitle)}</h2>
    ${imageList(data.twoGallery, { alt: '窗系列', tone: 'cloud', ratio: '1 / 1', columns: 2 })}
  </section>

  <footer><span>${esc(data.footer)}</span><span>${esc(data.info)}</span></footer>
</div></div>`;

  return page({ title: data.siteTitle || '摄影展', fontStack: SANS, css, body });
}

export default {
  id: 'photo-exhibit',
  name: '摄影展',
  description: '纯白极简画廊与全幅留白，适合摄影展、作品集与影像专题。',
  fields,
  render,
};
