import { esc, textLines, imageSlot, imageList, pageNav, page, SERIF, SANS, IMAGE_CSS, PAGE_CSS } from './shared.js';

const fields = [
  { id: 'siteTitle', label: '站点名称', type: 'text', default: '三星堆 · 古蜀文明专题站' },
  { id: 'homeTitle', label: '首页 · 主标题', type: 'text', default: '沉睡三千年，一醒惊天下' },
  { id: 'homeLead', label: '首页 · 导语', type: 'text', default: '在成都平原的褶皱里，古蜀先民留下了足以改写文明版图的青铜与黄金。' },
  { id: 'homeCover', label: '首页 · 主图', type: 'image', default: '' },
  { id: 'homeBody', label: '首页 · 正文', type: 'text', default: '三星堆遗址位于四川省广汉市，距今约四千八百年。一九八六年两个祭祀坑的发现，让一个失落的文明重新进入世人视野。' },

  { id: 'relicTitle', label: '青铜之眼 · 标题', type: 'text', default: '青铜之眼' },
  { id: 'relicIntro', label: '青铜之眼 · 导语', type: 'text', default: '纵目面具、青铜神树、黄金面罩——古蜀人用金属记录了他们对世界的想象。' },
  { id: 'relicGallery', label: '青铜之眼 · 展品图库', type: 'image-list', default: [], max: 12 },
  { id: 'relicBody', label: '青铜之眼 · 正文', type: 'text', default: '这些器物并非日用之物，而是祭祀仪式中的法器。巨大的体量与夸张的造型，指向一个我们尚未完全理解的信仰体系。' },

  { id: 'timelineTitle', label: '时间轴 · 标题', type: 'text', default: '文明长河' },
  { id: 'e1year', label: '节点 1 · 年份', type: 'text', default: '约前 2800 年' },
  { id: 'e1title', label: '节点 1 · 事件', type: 'text', default: '宝墩文化兴起' },
  { id: 'e1body', label: '节点 1 · 说明', type: 'text', default: '成都平原出现早期聚落，夯土城墙与稻作农业逐渐成熟。' },
  { id: 'e2year', label: '节点 2 · 年份', type: 'text', default: '约前 1600 年' },
  { id: 'e2title', label: '节点 2 · 事件', type: 'text', default: '三星堆古城鼎盛' },
  { id: 'e2body', label: '节点 2 · 说明', type: 'text', default: '青铜神树、纵目面具与金杖相继问世，古蜀进入青铜文明高峰。' },
  { id: 'e3year', label: '节点 3 · 年份', type: 'text', default: '约前 1000 年' },
  { id: 'e3title', label: '节点 3 · 事件', type: 'text', default: '金沙遗址承续' },
  { id: 'e3body', label: '节点 3 · 说明', type: 'text', default: '政治与祭祀中心南移，太阳神鸟金饰成为新的文明标识。' },

  { id: 'visitTitle', label: '参观指南 · 标题', type: 'text', default: '参观指南' },
  { id: 'visitBody', label: '参观指南 · 正文', type: 'text', default: '建议预留两小时参观。一层为青铜馆，二层为文物修复展示区，地下一层为临时特展。' },
  { id: 'visitGallery', label: '参观指南 · 现场图库', type: 'image-list', default: [], max: 12 },
  { id: 'visitInfo', label: '参观指南 · 时间地点', type: 'text', default: '开放时间：09:00—17:00（周一闭馆）\n地址：四川省广汉市三星堆博物馆' },
  { id: 'footer', label: '全站落款', type: 'text', default: '三星堆博物馆 · 文化宣传专题' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${PAGE_CSS}
body{background:
  radial-gradient(900px 420px at 50% -10%, rgba(212,175,55,.18), transparent 60%),
  linear-gradient(180deg,#0d1716 0%,#16241f 48%,#0a1211 100%);
  background-attachment:fixed;color:#e9e2d0}
.site{max-width:860px;margin:0 auto;padding:0 22px 72px}
.page{padding-top:48px}
h1{font-family:${SERIF};font-size:clamp(28px,6vw,46px);margin:0 0 14px;letter-spacing:.1em;color:#f6ecd4}
h2{font-family:${SERIF};font-size:clamp(23px,4.6vw,32px);margin:0 0 12px;letter-spacing:.08em;color:#f0e4c6}
.lead{font-size:clamp(14px,2.6vw,17px);line-height:1.95;color:#a8b3a4;margin:0 0 34px;font-weight:300}
.body{font-size:16px;line-height:2.05;color:#d3cdbd;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.cover{margin:0 0 36px;padding:10px;border:1px solid rgba(200,168,90,.28);border-radius:6px;
  background:linear-gradient(180deg,rgba(255,255,255,.03),transparent)}
.divider{display:flex;align-items:center;gap:14px;margin:40px 0 28px;color:rgba(200,168,90,.65)}
.divider::before,.divider::after{content:"";height:1px;flex:1;
  background:linear-gradient(90deg,transparent,rgba(200,168,90,.45),transparent)}
.divider span{font-size:12px;letter-spacing:.4em}
.timeline{position:relative;padding-left:34px;margin:8px 0 0}
.timeline::before{content:"";position:absolute;left:9px;top:8px;bottom:8px;width:2px;
  background:linear-gradient(180deg,rgba(200,168,90,.7),rgba(200,168,90,.15))}
.node{position:relative;margin:0 0 30px}
.node::before{content:"";position:absolute;left:-33px;top:7px;width:14px;height:14px;border-radius:50%;
  background:#16241f;border:2px solid #c8a85a;box-shadow:0 0 0 4px rgba(200,168,90,.12)}
.node .year{font-size:13px;letter-spacing:.18em;color:#c8a85a;margin:0 0 6px}
.node h3{font-size:18px;margin:0 0 8px;color:#f0e4c6}
.node p{font-size:15px;line-height:1.9;color:#b6bfb2;margin:0}
.visit{display:grid;gap:18px;margin:30px 0 0}
.visit pre{margin:0;padding:22px;border-radius:8px;background:rgba(255,255,255,.05);
  border:1px solid rgba(200,168,90,.22);font-family:${SANS};font-size:15px;line-height:2;color:#dcd6c6;white-space:pre-wrap}
footer{margin-top:52px;padding-top:22px;border-top:1px solid rgba(200,168,90,.2);
  text-align:center;font-size:12px;letter-spacing:.24em;color:#7f8a7c}
@media (max-width:640px){.site{padding:0 16px 56px}.page{padding-top:34px}}
`;
  const body = `
${pageNav([
    ['p-home', '首页'],
    ['p-1', '青铜之眼'],
    ['p-2', '时间轴'],
    ['p-3', '参观指南'],
  ])}
<div class="site">

  <section class="page page--home" id="p-home">
    <p class="lead" style="margin-bottom:10px;letter-spacing:.34em;font-size:12.5px">${esc(data.siteTitle)}</p>
    <h1>${esc(data.homeTitle)}</h1>
    <p class="lead">${esc(data.homeLead)}</p>
    <div class="cover">${imageSlot(data.homeCover, { alt: '首页主图', tone: 'bronze', ratio: '21 / 10' })}</div>
    <div class="body">${textLines(data.homeBody)}</div>
  </section>

  <section class="page" id="p-1">
    <h2>${esc(data.relicTitle)}</h2>
    <p class="lead">${esc(data.relicIntro)}</p>
    ${imageList(data.relicGallery, { alt: '展品', tone: 'bronze', ratio: '4 / 3', columns: 3 })}
    <div class="divider"><span>器物</span></div>
    <div class="body">${textLines(data.relicBody)}</div>
  </section>

  <section class="page" id="p-2">
    <h2>${esc(data.timelineTitle)}</h2>
    <div class="timeline">
      <div class="node"><p class="year">${esc(data.e1year)}</p><h3>${esc(data.e1title)}</h3><p>${esc(data.e1body)}</p></div>
      <div class="node"><p class="year">${esc(data.e2year)}</p><h3>${esc(data.e2title)}</h3><p>${esc(data.e2body)}</p></div>
      <div class="node"><p class="year">${esc(data.e3year)}</p><h3>${esc(data.e3title)}</h3><p>${esc(data.e3body)}</p></div>
    </div>
  </section>

  <section class="page" id="p-3">
    <h2>${esc(data.visitTitle)}</h2>
    <div class="body">${textLines(data.visitBody)}</div>
    ${imageList(data.visitGallery, { alt: '现场', tone: 'gold', ratio: '16 / 10', columns: 2 })}
    <dl class="visit"><pre>${esc(data.visitInfo)}</pre></dl>
  </section>

  <footer>${esc(data.footer)}</footer>
</div>`;
  return page({ title: data.siteTitle || '三星堆专题站', fontStack: SANS, css, body });
}

export default {
  id: 'sanxingdui-site',
  name: '三星堆专题站（多页）',
  description: '四个页面可点击切换，含两个可自由增删的图库，适合做完整的文化专题。',
  fields,
  render,
};