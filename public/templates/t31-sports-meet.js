import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, textList, page,
  SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS, LIST_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '第 28 届秋季运动会' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '跑起来' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '两天，四十二个项目，二十六个班级。' },
  { id: 'homeDate', label: '首页 · 时间', type: 'text', default: '10 月 24—25 日 · 田径场' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '开幕式七点半集合，各班方阵按抽签顺序入场。雨天顺延一周。' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '42', label: '个比赛项目' },
      { value: '26', label: '个班级' },
      { value: '2', label: '天赛程' },
    ],
  },
  { id: 'eventTitle', label: '项目 · 标题', type: 'text', default: '项目一览' },
  { id: 'eventIntro', label: '项目 · 导语', type: 'text', default: '田赛与径赛分开报名，每人限报两项。' },
  { id: 'eventGallery', label: '项目 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'scheduleTitle', label: '赛程 · 标题', type: 'text', default: '赛程要点' },
  {
    id: 'schedule',
    label: '赛程 · 正文',
    type: 'list',
    default: [
      'Day 1　08:00 开幕式 · 09:00 100 米预赛 · 14:00 跳高',
      'Day 2　08:30 4×100 接力 · 15:00 闭幕式',
    ],
  },
  { id: 'footer', label: '全站落款', type: 'text', default: '体育组 · 运动会组委会' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
${LIST_CSS}
body{background:#fff7ee;color:#26160f;font-family:${SANS}}
.site{max-width:900px;margin:0 auto;padding:0 22px 72px}
.site-nav{background:rgba(214,58,32,.94)}
.page{padding-top:48px}
h1{font-size:clamp(38px,9vw,78px);font-weight:800;line-height:.94;letter-spacing:-.03em;margin:0 0 16px;
  color:#26160f}
h2{font-size:clamp(23px,4.6vw,34px);font-weight:800;margin:0 0 14px;color:#c1361c}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.9;color:#7a5344;margin:0 0 30px}
.body{font-size:16px;line-height:2;color:#3f2a20;text-align:justify}
.body p{margin:0 0 14px}
.bars{display:grid;gap:8px;margin:0 0 30px}
.bars span{height:18px;background:#c1361c}
.bars span:nth-child(2){width:72%;background:#ef8c1e}
.bars span:nth-child(3){width:44%;background:#f7c744}
.diag{position:relative;height:120px;margin:0 0 30px;overflow:hidden;border-radius:6px;background:#26160f}
.diag::before,.diag::after{content:"";position:absolute;left:-10%;right:-10%;height:40px;
  transform:rotate(-8deg)}
.diag::before{top:22px;background:#c1361c}
.diag::after{top:66px;background:#ef8c1e}
.cover{padding:10px;background:#fff;border:3px solid #26160f;margin:0 0 28px}
.schedule{margin:26px 0 0;padding:22px;background:#26160f;color:#ffe8cf;border-radius:8px}
.schedule-list{margin:0;gap:8px}
.schedule-list li{font-size:14.5px;line-height:2.1;color:#ffe8cf}
.schedule-list li::before{background:#f7c744;opacity:1}
footer{margin-top:52px;padding-top:20px;border-top:3px solid #26160f;
  text-align:center;font-size:12px;letter-spacing:.22em;color:#7a5344}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '项目'], ['p-2', '赛程']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.28em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="bars"><span></span><span></span><span></span></div>
    <div class="diag"></div>
    <p class="lead" style="font-weight:700;color:#c1361c;letter-spacing:.14em;margin-bottom:22px">${esc(data.homeDate)}</p>
    <div class="cover">${imageSlot(data.homeCover, { alt: '运动会现场', tone: 'gold', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.eventTitle)}</h2>
    <p class="lead">${esc(data.eventIntro)}</p>
    ${imageList(data.eventGallery, { alt: '比赛项目', tone: 'gold', ratio: '4 / 3', columns: 3 })}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.scheduleTitle)}</h2>
    <div class="schedule">${textList(data.schedule, { className: 'schedule-list' })}</div>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '运动会', fontStack: SANS, css, body });
}

export default {
  id: 'sports-meet',
  name: '运动会',
  description: '红黄斜切与粗条块的多页站点，含项目图库与赛程页。',
  fields,
  render,
};
