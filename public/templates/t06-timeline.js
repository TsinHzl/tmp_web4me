import { esc, textLines, imageSlot, page, SERIF, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'title', label: '时间轴标题', type: 'text', default: '古蜀文明大事记' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '从宝墩到金沙的四千年' },
  { id: 'cover', label: '顶部主图', type: 'image', default: '' },
  { id: 'e1year', label: '节点 1 · 年份', type: 'text', default: '约前 2800 年' },
  { id: 'e1title', label: '节点 1 · 事件', type: 'text', default: '宝墩文化兴起' },
  { id: 'e1body', label: '节点 1 · 说明', type: 'text', default: '成都平原出现早期聚落，夯土城墙与稻作农业逐渐成熟。' },
  { id: 'e2year', label: '节点 2 · 年份', type: 'text', default: '约前 1600 年' },
  { id: 'e2title', label: '节点 2 · 事件', type: 'text', default: '三星堆古城鼎盛' },
  { id: 'e2body', label: '节点 2 · 说明', type: 'text', default: '青铜神树、纵目面具与金杖相继问世，古蜀进入青铜文明高峰。' },
  { id: 'e3year', label: '节点 3 · 年份', type: 'text', default: '约前 1000 年' },
  { id: 'e3title', label: '节点 3 · 事件', type: 'text', default: '金沙遗址承续' },
  { id: 'e3body', label: '节点 3 · 说明', type: 'text', default: '政治与祭祀中心南移，太阳神鸟金饰成为新的文明标识。' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:#f6f3ec;color:#2c2620;padding:56px 22px 60px;
  background-image:
    linear-gradient(90deg, rgba(120,90,50,.05) 1px, transparent 1px);
  background-size:34px 34px}
.wrap{max-width:760px;margin:0 auto}
h1{font-family:${SERIF};font-size:clamp(28px,6vw,44px);margin:0 0 12px;letter-spacing:.06em;color:#241d15}
.subtitle{font-family:${SANS};font-size:clamp(12px,2.4vw,14px);letter-spacing:.28em;color:#8b7553;margin:0 0 32px}
.cover{border-radius:6px;overflow:hidden;margin:0 0 44px;box-shadow:0 16px 40px rgba(80,60,30,.14)}
.timeline{position:relative;padding-left:34px}
.timeline::before{content:"";position:absolute;left:9px;top:8px;bottom:8px;width:2px;
  background:linear-gradient(180deg,rgba(160,120,60,.65),rgba(160,120,60,.15))}
.node{position:relative;margin:0 0 34px}
.node:last-child{margin-bottom:0}
.node::before{content:"";position:absolute;left:-33px;top:7px;width:14px;height:14px;border-radius:50%;
  background:#faf7f1;border:2px solid #a6762f;box-shadow:0 0 0 4px rgba(166,118,47,.12)}
.year{font-family:${SERIF};font-size:13px;letter-spacing:.18em;color:#a6762f;margin:0 0 6px}
.node h2{font-size:clamp(17px,3.4vw,21px);margin:0 0 8px;color:#2a2219;font-weight:700}
.node .desc{font-size:15px;line-height:1.9;color:#5a4e40;margin:0}
.node .desc p{margin:0 0 6px}
@media (max-width:560px){.page{padding:40px 16px}.timeline{padding-left:26px}
  .node::before{left:-27px;width:12px;height:12px}}
`;
  const nodes = [
    [data.e1year, data.e1title, data.e1body],
    [data.e2year, data.e2title, data.e2body],
    [data.e3year, data.e3title, data.e3body],
  ]
    .map(
      ([year, title, desc]) => `
    <div class="node">
      <p class="year">${esc(year)}</p>
      <h2>${esc(title)}</h2>
      <div class="desc">${textLines(desc)}</div>
    </div>`
    )
    .join('');

  const body = `
<div class="page">
  <div class="wrap">
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover">${imageSlot(data.cover, { alt: '顶部主图', tone: 'gold', ratio: '21 / 9' })}</div>
    <div class="timeline">${nodes}</div>
  </div>
</div>`;
  return page({ title: data.title || '历史时间轴', fontStack: SERIF, css, body });
}

export default {
  id: 'timeline',
  name: '历史时间轴',
  description: '纸本质感的三节点时间轴，适合梳理历史脉络。',
  fields,
  render,
};