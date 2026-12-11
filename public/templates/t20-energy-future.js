import { esc, textLines, imageSlot, page, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '物理 · 能源单元' },
  { id: 'title', label: '主标题', type: 'text', default: '一平方米的太阳' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '每小时到达地表的太阳能，够全人类用一年' },
  { id: 'cover', label: '配图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '光伏板的效率从 6% 提到 22% 用了四十年。真正的瓶颈不在电池，而在储能与电网——太阳不会按用电高峰出勤。' },
  { id: 'figures', label: '关键数字', type: 'text', default: '1000 W/m²　晴天地表辐照度\n22%　主流组件转换效率\n4 小时　锂电池储能可覆盖的晚高峰' },
  { id: 'footer', label: '落款', type: 'text', default: '物理组 · 能源未来专题' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;padding:66px 24px 62px;color:#0d2b26;
  background:radial-gradient(circle at 84% 4%, rgba(64,190,160,.42), transparent 52%),
  radial-gradient(circle at 8% 88%, rgba(120,210,190,.35), transparent 48%),
  linear-gradient(168deg,#eafaf3 0%,#d3f2e6 48%,#f0fbf7 100%)}
.wrap{max-width:720px;margin:0 auto;padding:40px 36px 34px;border-radius:16px;
  background:rgba(255,255,255,.66);border:1px solid rgba(24,120,100,.22);
  box-shadow:0 22px 48px rgba(20,90,74,.14)}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#1b7f6a;margin:0 0 18px}
h1{font-size:clamp(30px,6.6vw,50px);font-weight:800;letter-spacing:-.01em;margin:0 0 12px;color:#0c4a3d}
.subtitle{font-size:clamp(13px,2.5vw,15.5px);line-height:1.8;color:#3f7365;margin:0 0 30px;max-width:28em}
.panel{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 28px}
.panel span{aspect-ratio:1.35;border-radius:10px;border:1px solid rgba(24,120,100,.24);
  background:linear-gradient(150deg,rgba(64,190,160,.5),rgba(255,255,255,.7));
  position:relative;overflow:hidden}
.panel span::after{content:"";position:absolute;inset:auto -20% -40% -20%;height:60%;
  background:repeating-linear-gradient(90deg, rgba(12,74,61,.35) 0 2px, transparent 2px 8px)}
.cover{padding:9px;background:#fff;border:1px solid rgba(24,120,100,.2);margin:0 0 26px;border-radius:8px}
.body{font-size:15.5px;line-height:2.05;color:#1f5346;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.figures{margin:28px 0 0;padding:20px 22px;border-radius:10px;background:rgba(12,74,61,.06);
  border:1px solid rgba(24,120,100,.2)}
.figures pre{margin:0;font-family:${SANS};font-size:14px;line-height:2.05;color:#1b5f50;white-space:pre-wrap}
footer{margin-top:30px;font-size:12px;letter-spacing:.24em;color:#4d8577}
@media (max-width:640px){.wrap{padding:28px 20px 24px}.panel{grid-template-columns:repeat(2,1fr)}}
`;

  const body = `
<div class="page"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="panel"><span></span><span></span><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '能源配图', tone: 'jade', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="figures"><pre>${esc(data.figures)}</pre></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '能源未来', fontStack: SANS, css, body });
}

export default {
  id: 'energy-future',
  name: '能源未来',
  description: '青绿渐变玻璃面板，适合新能源、环保科技与数据型科普。',
  fields,
  render,
};
