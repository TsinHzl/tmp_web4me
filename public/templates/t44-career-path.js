import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, textList, page,
  SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS, LIST_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '生涯规划 · 三年路线图' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '先把下一步画出来' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '不确定终点没关系，先确定这一学期要试什么。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '这份路线图不是志愿填报表，而是一张试验清单：试三门课、做两个项目、找一次实习。' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '3', label: '门选修课' },
      { value: '2', label: '个项目' },
      { value: '1', label: '次实习' },
    ],
  },
  { id: 'planTitle', label: '阶段 · 标题', type: 'text', default: '三个阶段' },
  {
    id: 'phases',
    label: '三个阶段',
    type: 'list',
    default: [
      '第一年　广泛试错：社团、选修课、公开课',
      '第二年　收窄范围：选定一个方向做深',
      '第三年　对外验证：实习、竞赛、作品集',
    ],
  },
  { id: 'skillTitle', label: '能力清单 · 标题', type: 'text', default: '能力清单' },
  { id: 'skillGallery', label: '能力清单 · 图库', type: 'image-list', default: [], max: 8 },
  { id: 'tips', label: '提醒', type: 'text', default: '把「我想做什么」换成「我这周做了什么」，路线图才有用。' },
  { id: 'footer', label: '全站落款', type: 'text', default: '生涯规划课 · 高一年级' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
${LIST_CSS}
body{background:#eaf0f7;color:#12253d;font-family:${SANS}}
.site{max-width:900px;margin:0 auto;padding:0 22px 72px;
  background-image:linear-gradient(rgba(30,80,150,.07) 1px, transparent 1px),
  linear-gradient(90deg, rgba(30,80,150,.07) 1px, transparent 1px);background-size:32px 32px}
.site-nav{background:rgba(23,64,120,.93)}
.page{padding-top:48px}
h1{font-size:clamp(30px,6.6vw,50px);font-weight:700;letter-spacing:.02em;margin:0 0 14px;color:#123f70}
h2{font-size:clamp(22px,4.4vw,30px);font-weight:700;margin:0 0 14px;color:#17406f}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#4c6786;margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#274057;text-align:justify}
.body p{margin:0 0 14px}
.blueprint{position:relative;height:120px;margin:0 0 30px;border:1px solid rgba(30,90,160,.4);
  border-radius:6px;background:rgba(255,255,255,.4)}
.blueprint::before{content:"";position:absolute;left:14%;top:30%;width:30%;height:2px;background:#1f5fa8}
.blueprint::after{content:"";position:absolute;left:42%;top:30%;width:36%;height:50px;
  border-top:2px solid #1f5fa8;border-right:2px solid #1f5fa8;border-top-right-radius:20px}
.cover{padding:9px;background:#fff;border:1px solid rgba(30,90,160,.24);margin:0 0 28px}
.phases-list{margin:0;gap:0;border-left:2px dashed rgba(30,90,160,.5)}
.phases-list li{position:relative;padding:0 0 22px 22px;font-size:15px;line-height:1.9;color:#294a66}
.phases-list li::before{content:"";position:absolute;left:-5px;top:8px;width:8px;height:8px;
  border-radius:50%;background:#1f5fa8;box-shadow:0 0 0 4px rgba(31,95,168,.14);opacity:1}
.tips{margin:26px 0 0;padding:20px 22px;border-radius:8px;background:rgba(31,95,168,.08);
  border-left:3px solid #1f5fa8;font-size:15px;line-height:1.9;color:#274057}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(30,90,160,.22);
  text-align:center;font-size:12px;letter-spacing:.22em;color:#5b7d9e}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '阶段'], ['p-2', '能力清单']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.28em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="blueprint"></div>
    <div class="cover">${imageSlot(data.homeCover, { alt: '路线图', tone: 'cloud', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.planTitle)}</h2>
    ${textList(data.phases, { className: 'phases-list' })}
    <div class="tips">${esc(data.tips)}</div>
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.skillTitle)}</h2>
    ${imageList(data.skillGallery, { alt: '能力展示', tone: 'cloud', ratio: '4 / 3', columns: 2 })}
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '生涯规划', fontStack: SANS, css, body });
}

export default {
  id: 'career-path',
  name: '生涯规划',
  description: '蓝图网格与虚线路线，适合生涯规划、成长记录与阶段目标。',
  fields,
  render,
};
