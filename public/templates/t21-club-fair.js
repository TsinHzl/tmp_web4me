import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, page,
  SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '社团招新 · 本学期' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '挑一个待下去的地方' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '二十六个社团，都在体育馆等一个下午。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeTime', label: '首页 · 时间地点', type: 'text', default: '9 月 12 日 15:30 · 体育馆' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '26', label: '个社团' },
      { value: '2', label: '每人限报' },
      { value: '1', label: '个下午' },
    ],
  },
  { id: 'listTitle', label: '社团名单 · 标题', type: 'text', default: '社团名单' },
  { id: 'listIntro', label: '社团名单 · 导语', type: 'text', default: '下面每个方块都可以换成社团自己的照片。' },
  { id: 'clubGallery', label: '社团名单 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'joinTitle', label: '报名 · 标题', type: 'text', default: '怎么加入' },
  { id: 'joinBody', label: '报名 · 正文', type: 'text', default: '现场填一张卡片，交给想去的社团摊位。一个人最多报两个社团，名单两周内公布。' },
  { id: 'footer', label: '全站落款', type: 'text', default: '学生会 · 社团部' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
body{background:#fdf6ec;color:#1b1a24;font-family:${SANS}}
.site{max-width:920px;margin:0 auto;padding:0 22px 72px}
.site-nav{background:rgba(27,26,36,.9)}
.page{padding-top:48px}
h1{font-size:clamp(30px,6.8vw,52px);font-weight:800;line-height:1.1;letter-spacing:-.02em;margin:0 0 14px;color:#1b1a24}
h2{font-size:clamp(22px,4.4vw,32px);font-weight:800;margin:0 0 14px;color:#1b1a24}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.9;color:#5d5a70;margin:0 0 30px}
.body{font-size:16px;line-height:2;color:#3a3848;text-align:justify}
.body p{margin:0 0 14px}
.memphis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 32px}
.memphis span{aspect-ratio:1.2;border-radius:6px}
.memphis span:nth-child(1){background:#ff5d73;border:3px solid #1b1a24}
.memphis span:nth-child(2){background:#ffc93c;border-radius:50% 50% 6px 6px;border:3px solid #1b1a24}
.memphis span:nth-child(3){background:#3ddc97;border:3px solid #1b1a24;
  background-image:repeating-linear-gradient(45deg, transparent 0 8px, rgba(27,26,36,.25) 8px 10px)}
.badge{display:inline-block;padding:9px 18px;border-radius:999px;background:#1b1a24;color:#fff;
  font-size:13px;letter-spacing:.14em;margin:0 0 26px}
.cover{padding:10px;background:#fff;border:3px solid #1b1a24;margin:0 0 28px;
  box-shadow:8px 8px 0 #ffc93c}
.join{margin:26px 0 0;padding:22px 24px;border-radius:10px;background:#fff;border:3px solid #1b1a24;
  box-shadow:6px 6px 0 #3ddc97}
footer{margin-top:52px;padding-top:20px;border-top:2px solid #1b1a24;
  text-align:center;font-size:12px;letter-spacing:.22em;color:#6b687f}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}.memphis{gap:8px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '社团名单'], ['p-2', '报名']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.28em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="memphis"><span></span><span></span><span></span></div>
    <p class="badge">${esc(data.homeTime)}</p>
    <div class="cover">${imageSlot(data.homeCover, { alt: '招新现场', tone: 'cloud', ratio: '21 / 10' })}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.listTitle)}</h2>
    <p class="lead">${esc(data.listIntro)}</p>
    ${imageList(data.clubGallery, { alt: '社团', tone: 'bronze', ratio: '4 / 3', columns: 3 })}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.joinTitle)}</h2>
    <div class="join"><div class="body">${textLines(data.joinBody)}</div></div>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '社团招新', fontStack: SANS, css, body });
}

export default {
  id: 'club-fair',
  name: '社团招新',
  description: '孟菲斯色块与粗描边，适合社团招新、学生组织与活动报名。',
  fields,
  render,
};
