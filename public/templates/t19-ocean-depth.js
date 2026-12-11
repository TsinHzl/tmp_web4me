import {
  esc, textLines, imageSlot, imageList, pageNav, statGrid, textList, page,
  SANS, IMAGE_CSS, PAGE_CSS, STAT_CSS, LIST_CSS,
} from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '深海探索 · 一千米以下' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '光到不了的地方' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '水深一千米以下，阳光彻底消失，生命自己发光。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '海洋平均深度约 3800 米，其中九成以上的水体处于永夜之中。人类对这片区域的测绘精度，还不如火星表面。' },
  {
    id: 'stats',
    label: '首页 · 数据看板',
    type: 'stats',
    default: [
      { value: '3800m', label: '平均深度' },
      { value: '90%', label: '永夜水体' },
      { value: '400+', label: '大气压' },
    ],
  },
  { id: 'zonesTitle', label: '水层 · 标题', type: 'text', default: '由上到下' },
  {
    id: 'zones',
    label: '水层',
    type: 'list',
    default: [
      '0—200m　透光层　光合作用在此完成',
      '200—1000m　弱光层　蓝光最后消失',
      '1000—4000m　无光层　生物光普遍',
      '4000m 以下　深渊层　压力超过 400 个大气压',
    ],
  },
  { id: 'creatureTitle', label: '生物图鉴 · 标题', type: 'text', default: '会发光的居民' },
  { id: 'gallery', label: '生物图鉴 · 图库', type: 'image-list', default: [], max: 12 },
  { id: 'footer', label: '全站落款', type: 'text', default: '海洋社 · 深海单元' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
${STAT_CSS}
${LIST_CSS}
body{background:#02060f;color:#cfe4f2;font-family:${SANS}}
.site{max-width:880px;margin:0 auto;padding:0 22px 72px;
  background:linear-gradient(180deg, rgba(28,88,140,.22) 0%, rgba(8,28,52,.5) 45%, rgba(2,6,15,0) 100%)}
.site-nav{background:rgba(4,14,28,.86)}
.page{padding-top:48px}
h1{font-size:clamp(30px,6.6vw,50px);font-weight:600;letter-spacing:.08em;margin:0 0 14px;color:#e6f4ff}
h2{font-size:clamp(22px,4.4vw,30px);font-weight:600;letter-spacing:.06em;margin:0 0 14px;color:#a8d6ee}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#7fa8c2;margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#b3cfe0;text-align:justify}
.body p{margin:0 0 14px}
.glow{position:relative;height:150px;margin:0 0 30px;border-radius:10px;overflow:hidden;
  background:radial-gradient(circle at 50% 120%, rgba(80,200,220,.28), transparent 62%)}
.glow i{position:absolute;border-radius:50%;background:rgba(150,240,255,.85);filter:blur(.4px);
  box-shadow:0 0 18px rgba(120,230,255,.85)}
.glow i:nth-child(1){width:8px;height:8px;left:24%;top:38%}
.glow i:nth-child(2){width:5px;height:5px;left:58%;top:26%;box-shadow:0 0 14px rgba(180,255,220,.9);
  background:rgba(180,255,220,.9)}
.glow i:nth-child(3){width:6px;height:6px;left:76%;top:58%}
.glow i:nth-child(4){width:4px;height:4px;left:40%;top:70%;background:rgba(255,220,180,.85);
  box-shadow:0 0 12px rgba(255,220,180,.8)}
.cover{padding:9px;background:rgba(90,170,210,.08);border:1px solid rgba(90,170,210,.28);margin:0 0 28px}
.zones-list{margin:0;gap:0;border-left:1px solid rgba(90,170,210,.4)}
.zones-list li{position:relative;padding:0 0 20px 20px;font-size:15px;line-height:1.9;color:#b9d6e6}
.zones-list li::before{content:"";position:absolute;left:-4px;top:8px;width:7px;height:7px;
  border-radius:50%;background:#66d6ec;box-shadow:0 0 12px rgba(102,214,236,.8);opacity:1}
.stat{border-color:rgba(90,170,210,.28);background:rgba(90,170,210,.1)}
footer{margin-top:52px;padding-top:20px;border-top:1px solid rgba(90,170,210,.24);
  text-align:center;font-size:12px;letter-spacing:.24em;color:#5f8aa2}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}.glow{height:120px}}
`;

  const body = `
${pageNav([['p-home', '首页'], ['p-1', '水层'], ['p-2', '生物图鉴']])}
<div class="site">
  <section class="page page--home" id="p-home">
    <p class="lead" style="letter-spacing:.3em;font-size:12.5px;margin-bottom:12px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="glow"><i></i><i></i><i></i><i></i></div>
    <div class="cover">${imageSlot(data.homeCover, { alt: '深海洋面', tone: 'ink', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
    ${statGrid(data.stats)}
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.zonesTitle)}</h2>
    ${textList(data.zones, { className: 'zones-list' })}
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.creatureTitle)}</h2>
    ${imageList(data.gallery, { alt: '深海生物', tone: 'jade', ratio: '4 / 3', columns: 3 })}
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;

  return page({ title: data.siteTitle || '深海探索', fontStack: SANS, css, body });
}

export default {
  id: 'ocean-depth',
  name: '深海探索',
  description: '深蓝渐暗与生物微光的多页站点，含水层剖面与生物图鉴。',
  fields,
  render,
};
