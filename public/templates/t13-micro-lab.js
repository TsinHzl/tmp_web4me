import { esc, textLines, imageSlot, statGrid, textList, page, SANS, IMAGE_CSS, STAT_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '生物实验 · 记录' },
  { id: 'title', label: '主标题', type: 'text', default: '培养皿里的三天' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '菌落从针尖大长成一张地图' },
  { id: 'cover', label: '显微图', type: 'image', default: '' },
  {
    id: 'stats',
    label: '实验数据',
    type: 'stats',
    default: [
      { value: '3', label: '取样位置' },
      { value: '37℃', label: '培养温度' },
      { value: '72h', label: '观察时长' },
    ],
  },
  {
    id: 'steps',
    label: '实验方法',
    type: 'list',
    default: [
      '取样位置：食堂后门把手、手机屏幕、洗手前后指腹',
      '培养基：LB 固体平板，37℃ 恒温',
      '观察：每 12 小时记录一次菌落数量与形态',
    ],
  },
  { id: 'body', label: '结论', type: 'text', default: '洗手前后菌落数量相差近十倍；手机屏幕的菌落颜色最深、边缘最不规则。' },
  { id: 'footer', label: '落款', type: 'text', default: '高二生物兴趣小组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${STAT_CSS}
${LIST_CSS}
.lab{min-height:100vh;background:#f2f7f8;color:#12333c;padding:66px 24px 62px}
.dish{max-width:700px;margin:0 auto;border:1px solid rgba(24,110,124,.26);background:#fff;
  box-shadow:0 20px 46px rgba(18,80,92,.12)}
.head{display:flex;align-items:center;gap:16px;padding:24px 28px;border-bottom:1px solid rgba(24,110,124,.18);
  background:linear-gradient(90deg, rgba(24,110,124,.08), transparent)}
.petri{width:44px;height:44px;border-radius:50%;flex:none;border:2px solid #1c6f7c;
  background:radial-gradient(circle at 40% 36%, rgba(140,220,220,.7), rgba(28,111,124,.16) 62%);
  box-shadow:0 0 0 5px rgba(28,111,124,.08)}
.head p{margin:0;font-size:12.5px;letter-spacing:.3em;color:#1c6f7c}
.inner{padding:34px 28px 30px}
h1{font-size:clamp(28px,6vw,44px);font-weight:700;letter-spacing:.02em;margin:0 0 10px;color:#0f3742}
.subtitle{font-size:clamp(13px,2.5vw,15.5px);color:#5b7c86;margin:0 0 28px}
.colony{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin:0 0 30px}
.colony span{aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 34%, #d8f0f2, #2b8794 70%)}
.colony span:nth-child(3n){background:radial-gradient(circle at 38% 34%, #e9f5e6, #7aab52 70%)}
.colony span:nth-child(4n){background:radial-gradient(circle at 38% 34%, #f6efe0, #b08a3e 70%);opacity:.85}
.cover{padding:8px;background:#f5fafa;border:1px solid rgba(24,110,124,.2);margin:0 0 28px}
.method{margin:0 0 26px;padding:18px 20px;border-left:3px solid #1c6f7c;background:#f4fafb}
.steps-list{margin:0;gap:6px}
.steps-list li{font-size:14px;line-height:2.05;color:#28525c}
.stat{border-color:rgba(24,110,124,.24);background:#f4fafb}
.body{font-size:15.5px;line-height:2.05;color:#234b55;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
footer{padding:18px 28px;border-top:1px solid rgba(24,110,124,.18);font-size:12px;
  letter-spacing:.24em;color:#5b7c86;background:#f7fbfc}
@media (max-width:640px){.inner{padding:26px 18px 24px}.head{padding:18px}}
`;

  const body = `
<div class="lab"><div class="dish">
  <div class="head"><div class="petri"></div><p>${esc(data.eyebrow)}</p></div>
  <div class="inner">
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="colony"><span></span><span></span><span></span><span></span><span></span><span></span></div>
    <div class="cover">${imageSlot(data.cover, { alt: '显微照片', tone: 'jade', ratio: '16 / 10' })}</div>
    ${statGrid(data.stats)}
    <div class="method">${textList(data.steps, { className: 'steps-list' })}</div>
    <div class="body">${textLines(data.body)}</div>
  </div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '微生物实验室', fontStack: SANS, css, body });
}

export default {
  id: 'micro-lab',
  name: '微生物实验室',
  description: '冷白青与培养皿圆环，适合实验记录、生物课题与显微观察。',
  fields,
  render,
};
