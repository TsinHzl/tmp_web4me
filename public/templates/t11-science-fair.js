import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, textList, page,
  SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS, LIST_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '校园科学节 · 2025' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '提问比答案重要' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '三十七个展项，全部来自同学们自己没想通的问题。' },
  { id: 'homeDate', label: '首页 · 时间地点', type: 'text', default: '12 月 6 日 · 体育馆' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '科学节不评奖，只看谁能把问题讲清楚。展板前站着的就是作者，随时可以被追问。' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '37', label: '个展项' },
      { value: '3', label: '个工作坊' },
      { value: '2', label: '天展期' },
    ],
  },
  { id: 'expoTitle', label: '展项 · 标题', type: 'text', default: '展项现场' },
  { id: 'expoIntro', label: '展项 · 导语', type: 'text', default: '把现场的展板和实验照片放进来，最多十二张。' },
  { id: 'expoGallery', label: '展项 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'expoBody', label: '展项 · 正文', type: 'text', default: '最受欢迎的是磁流体展台——两千颗铁粉在磁场里长出尖刺，围观的人换了一轮又一轮。' },
  { id: 'workshopTitle', label: '工作坊 · 标题', type: 'text', default: '动手工作坊' },
  { id: 'workshopBody', label: '工作坊 · 正文', type: 'text', default: '三个工作坊同时开放：显微镜切片、简易电路、纸桥承重。现场报名，材料用完为止。' },
  {
    id: 'schedule',
    label: '日程',
    type: 'list',
    default: ['09:00 开幕', '09:30 展项开放', '11:00 工作坊第一场', '14:00 工作坊第二场', '16:30 闭幕分享'],
  },
  { id: 'footer', label: '全站落款', type: 'text', default: '理科教研组 · 科学节筹备组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
${LIST_CSS}
body{background:#eef4fb;color:#16232f;font-family:${SANS}}
.site{max-width:900px;margin:0 auto;padding:0 22px 72px}
.site-nav{background:rgba(15,86,168,.92)}
.page{padding-top:48px}
h1{font-size:clamp(30px,6.6vw,52px);font-weight:800;letter-spacing:-.01em;margin:0 0 14px;color:#0f56a8}
h2{font-size:clamp(22px,4.4vw,30px);font-weight:700;margin:0 0 14px;color:#122f4d}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.9;color:#4a5d70;margin:0 0 30px}
.body{font-size:16px;line-height:2;color:#2b3d4f;text-align:justify}
.body p{margin:0 0 14px}
.shapes{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 32px}
.shapes span{aspect-ratio:1}
.shapes span:nth-child(1){background:#0f56a8}
.shapes span:nth-child(2){background:#31b6c8;border-radius:50%}
.shapes span:nth-child(3){background:#f5a623;clip-path:polygon(50% 0,100% 100%,0 100%)}
.shapes span:nth-child(4){background:#122f4d;clip-path:polygon(0 0,100% 0,50% 100%)}
.cover{padding:10px;background:#fff;border:1px solid rgba(15,86,168,.18);margin:0 0 28px;
  box-shadow:0 14px 34px rgba(15,86,168,.12)}
.stamp{display:inline-block;padding:8px 16px;border-radius:999px;background:#0f56a8;color:#fff;
  font-size:13px;letter-spacing:.16em;margin:0 0 24px}
.schedule{margin:26px 0 0;padding:22px;border-radius:10px;background:#fff;border:1px solid rgba(15,86,168,.2)}
.schedule-list{margin:0;gap:6px}
.schedule-list li{font-size:15px;line-height:2;color:#2b3d4f}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(15,86,168,.2);
  text-align:center;font-size:12px;letter-spacing:.22em;color:#6b7f93}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '展项'], ['p-2', '工作坊'], ['p-3', '日程']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.28em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="shapes"><span></span><span></span><span></span><span></span></div>
    <p class="stamp">${esc(data.homeDate)}</p>
    <div class="cover">${imageSlot(data.homeCover, { alt: '科学节现场', tone: 'cloud', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.expoTitle)}</h2>
    <p class="lead">${esc(data.expoIntro)}</p>
    ${imageList(data.expoGallery, { alt: '展项', tone: 'ink', ratio: '4 / 3', columns: 3 })}
    <div class="body">${textLines(data.expoBody)}</div>
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.workshopTitle)}</h2>
    <div class="body">${textLines(data.workshopBody)}</div>
  </section>

  <section class="page" id="p-3">
    <h2>当天日程</h2>
    <div class="schedule">${textList(data.schedule, { className: 'schedule-list' })}</div>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '科学节', fontStack: SANS, css, body });
}

export default {
  id: 'science-fair',
  name: '科学节',
  description: '亮蓝几何色块的多页站点，含展项图库、工作坊与日程页。',
  fields,
  render,
};
