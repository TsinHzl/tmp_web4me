import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, textList, page,
  SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS, LIST_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '志愿服务日 · 春晖行动' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '两小时能做什么' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '这两个小时不属于考试、作业和屏幕。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '今年有九个服务点，报名后按点集合，服务时长计入个人志愿档案。' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '9', label: '个服务点' },
      { value: '2h', label: '单次时长' },
      { value: '320', label: '参与人次' },
    ],
  },
  {
    id: 'services',
    label: '服务点清单',
    type: 'list',
    default: ['社区图书角', '敬老院陪伴', '流浪动物救助站', '河道清洁', '旧书捐赠', '校园导览'],
  },
  { id: 'listTitle', label: '服务点 · 标题', type: 'text', default: '九个服务点' },
  { id: 'listIntro', label: '服务点 · 导语', type: 'text', default: '把各个服务点的现场照片放进来，最多十二张。' },
  { id: 'listGallery', label: '服务点 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'joinTitle', label: '报名 · 标题', type: 'text', default: '怎么报名' },
  { id: 'joinBody', label: '报名 · 正文', type: 'text', default: '在班级志愿委员处登记，写清想去的服务点。名额先到先得，服务时长计入个人志愿档案。' },
  { id: 'footer', label: '全站落款', type: 'text', default: '校青年志愿者协会' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
${LIST_CSS}
body{background:#fff8f1;color:#3a2016;font-family:${SANS}}
.site{max-width:900px;margin:0 auto;padding:0 22px 72px;
  background:radial-gradient(circle at 92% 4%, rgba(255,150,80,.22), transparent 46%)}
.site-nav{background:rgba(214,110,52,.94)}
.page{padding-top:48px}
h1{font-size:clamp(30px,6.8vw,52px);font-weight:800;letter-spacing:-.01em;margin:0 0 14px;color:#8a3b14}
h2{font-size:clamp(22px,4.4vw,32px);font-weight:700;margin:0 0 14px;color:#b4501c}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.9;color:#8a6448;margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#4a2e20;text-align:justify}
.body p{margin:0 0 14px}
.hands{display:flex;gap:10px;margin:0 0 32px}
.hands span{flex:1;height:56px;border-radius:50% 50% 8px 8px;
  background:linear-gradient(160deg, rgba(255,168,96,.75), rgba(214,110,52,.45))}
.cover{padding:10px;background:#fff;border:1px solid rgba(180,80,28,.24);border-radius:10px;margin:0 0 28px;
  box-shadow:0 16px 36px rgba(140,60,20,.14)}
.join{margin:26px 0 0;padding:24px;border-radius:12px;background:#fff;border:1px solid rgba(180,80,28,.22)}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(180,80,28,.22);
  text-align:center;font-size:12px;letter-spacing:.24em;color:#9a6a4c}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '服务点'], ['p-2', '报名']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.28em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="hands"><span></span><span></span><span></span></div>
    <div class="cover">${imageSlot(data.homeCover, { alt: '志愿服务', tone: 'gold', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.listTitle)}</h2>
    <p class="lead">${esc(data.listIntro)}</p>
    ${imageList(data.listGallery, { alt: '服务点', tone: 'gold', ratio: '4 / 3', columns: 3 })}
    ${textList(data.services)}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.joinTitle)}</h2>
    <div class="join"><div class="body">${textLines(data.joinBody)}</div></div>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '志愿服务日', fontStack: SANS, css, body });
}

export default {
  id: 'volunteer-day',
  name: '志愿服务日',
  description: '暖橙手形色块与柔和卡片，适合志愿活动、公益项目与招募。',
  fields,
  render,
};
