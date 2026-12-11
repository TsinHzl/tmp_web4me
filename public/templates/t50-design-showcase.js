import { esc, textLines, imageSlot, textList, themeClass, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '设计作品展示 · 结课作业' },
  { id: 'title', label: '主标题', type: 'text', default: '把字放大到看不清' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '一套关于校园指示牌的重设计' },
  { id: 'cover', label: '主视觉', type: 'image', default: '' },
  { id: 'body', label: '设计说明', type: 'text', default: '原来的指示牌用了六种字体、五种颜色。重设计只保留两个字重、一个色系，把信息层级压到三层。' },
  {
    id: 'specs',
    label: '规格',
    type: 'list',
    default: ['字体　思源黑体 Regular / Bold', '字号　标题 96pt，正文 36pt', '色彩　主色 #2B5CE6，辅助 #F2F4F8'],
  },
  {
    id: 'theme',
    label: '光效',
    type: 'theme',
    default: 'aurora',
    options: [{ value: 'aurora', label: '极光' }, { value: 'sunset', label: '落日' }],
  },
  { id: 'footer', label: '落款', type: 'text', default: '设计社 · 视觉传达单元' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.aurora{min-height:100vh;padding:66px 24px 62px;color:#101a2e;
  background:radial-gradient(circle at 16% 10%, rgba(120,170,255,.55), transparent 46%),
  radial-gradient(circle at 86% 18%, rgba(200,150,255,.5), transparent 46%),
  radial-gradient(circle at 50% 96%, rgba(140,230,220,.5), transparent 48%),
  linear-gradient(168deg,#eef3fb 0%,#f4f0fb 50%,#eefaf8 100%)}
.wrap{max-width:720px;margin:0 auto;padding:42px 36px 34px;border-radius:22px;
  background:rgba(255,255,255,.58);border:1px solid rgba(255,255,255,.9);
  box-shadow:0 24px 60px rgba(50,80,140,.18), inset 0 1px 0 rgba(255,255,255,.9);
  backdrop-filter:blur(14px)}
.eyebrow{display:inline-block;padding:7px 15px;border-radius:999px;background:rgba(43,92,230,.12);
  color:#2b5ce6;font-size:12px;letter-spacing:.24em;margin:0 0 20px}
h1{font-size:clamp(30px,6.6vw,50px);font-weight:700;line-height:1.14;letter-spacing:-.02em;
  margin:0 0 12px;color:#0d1b34}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#5a6b85;margin:0 0 28px}
.swatches{display:flex;gap:8px;margin:0 0 26px}
.swatches span{flex:1;height:44px;border-radius:10px}
.swatches span:nth-child(1){background:#2b5ce6}
.swatches span:nth-child(2){background:#7a5cff}
.swatches span:nth-child(3){background:#3ec7b8}
.swatches span:nth-child(4){background:#f2f4f8;border:1px solid rgba(13,27,52,.12)}
.cover{padding:10px;border-radius:14px;background:rgba(255,255,255,.72);margin:0 0 26px;
  border:1px solid rgba(255,255,255,.9)}
.body{font-size:15.5px;line-height:2.05;color:#2b3a52;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.specs{margin:26px 0 0;padding:20px 22px;border-radius:14px;background:rgba(255,255,255,.7);
  border:1px solid rgba(43,92,230,.22)}
.spec-list{margin:0;gap:6px}
.spec-list li{font-size:13.5px;line-height:2.1;color:#33425c}
.theme-sunset{background:
  radial-gradient(circle at 16% 10%, rgba(255,168,120,.55), transparent 46%),
  radial-gradient(circle at 86% 18%, rgba(255,120,160,.45), transparent 46%),
  radial-gradient(circle at 50% 96%, rgba(255,210,140,.5), transparent 48%),
  linear-gradient(168deg,#fdf1e8 0%,#fbe9ec 50%,#fdf6ea 100%)}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#66788f}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="aurora ${themeClass(data.theme)}"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="swatches"><span></span><span></span><span></span><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '主视觉', tone: 'cloud', ratio: '16 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="specs">${textList(data.specs, { className: 'spec-list' })}</div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '设计作品展示', fontStack: SANS, css, body });
}

export default {
  id: 'design-showcase',
  name: '设计作品展示',
  description: '玻璃拟态与极光渐变，适合设计作品集、视觉方案与结课展示。',
  fields,
  render,
};
