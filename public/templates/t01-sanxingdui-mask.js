import { esc, textLines, imageSlot, page, SERIF, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '古蜀文明 · 青铜时代' },
  { id: 'title', label: '主标题', type: 'text', default: '三星堆·青铜面具' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '沉睡三千年，一醒惊天下' },
  { id: 'cover', label: '主图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '青铜纵目面具出土于三星堆二号祭祀坑，宽逾一米，双眼呈柱状外凸，被视为古蜀先民对「千里眼、顺风耳」的神性想象。' },
  { id: 'footer', label: '落款', type: 'text', default: '三星堆博物馆 · 文化宣传' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:
  radial-gradient(circle at 50% 12%, rgba(212,175,55,.18), transparent 45%),
  radial-gradient(circle at 15% 80%, rgba(60,120,100,.22), transparent 50%),
  linear-gradient(165deg,#0d1716 0%,#16241f 48%,#0a1211 100%);color:#efe6cf;padding:64px 24px 56px}
.wrap{max-width:760px;margin:0 auto}
.eyebrow{font-size:13px;letter-spacing:.42em;color:#c8a85a;text-align:center;margin:0 0 18px}
.mask-ring{width:190px;height:190px;margin:0 auto 26px;position:relative;border-radius:50%;
  background:radial-gradient(circle at 42% 38%, rgba(212,175,55,.32), rgba(20,40,34,.9) 68%);
  box-shadow:0 0 0 1px rgba(212,175,55,.35), 0 0 0 12px rgba(212,175,55,.07), 0 24px 60px rgba(0,0,0,.55)}
.mask-ring::before,.mask-ring::after{content:"";position:absolute;top:44%;width:46px;height:26px;
  border-radius:50%;border:3px solid #c8a85a;box-shadow:0 0 14px rgba(212,175,55,.5) inset}
.mask-ring::before{left:26%}
.mask-ring::after{right:26%}
.mask-brow{position:absolute;left:50%;top:58%;width:74px;height:3px;margin-left:-37px;
  background:linear-gradient(90deg,transparent,#c8a85a,transparent);opacity:.8}
h1{font-family:${SERIF};font-size:clamp(30px,6.4vw,52px);font-weight:600;text-align:center;
  margin:0 0 14px;letter-spacing:.1em;color:#f6ecd4;text-shadow:0 2px 24px rgba(212,175,55,.35)}
.subtitle{text-align:center;font-size:clamp(13px,2.4vw,16px);letter-spacing:.28em;color:#a8b3a4;margin:0 0 40px}
.subtitle::before,.subtitle::after{content:"—";margin:0 12px;color:rgba(200,168,90,.5)}
.cover-wrap{position:relative;margin:0 0 40px;padding:10px;border:1px solid rgba(200,168,90,.28);border-radius:6px;
  background:linear-gradient(180deg,rgba(255,255,255,.03),transparent)}
.body{font-size:16px;line-height:2.05;color:#d8d2c2;text-align:justify;letter-spacing:.02em}
.body p{margin:0 0 14px;text-indent:2em}
.divider{display:flex;align-items:center;gap:14px;margin:36px 0 26px;color:rgba(200,168,90,.65)}
.divider::before,.divider::after{content:"";height:1px;flex:1;background:linear-gradient(90deg,transparent,rgba(200,168,90,.45),transparent)}
.divider span{font-size:12px;letter-spacing:.4em}
footer{text-align:center;font-size:12px;letter-spacing:.24em;color:#7f8a7c}
@media (max-width:640px){.page{padding:44px 18px 40px}.mask-ring{width:140px;height:140px}
  .mask-ring::before,.mask-ring::after{width:34px;height:20px;border-width:2px}}
`;
  const body = `
<div class="page">
  <div class="wrap">
    <p class="eyebrow">${esc(data.eyebrow)}</p>
    <div class="mask-ring"><span class="mask-brow"></span></div>
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover-wrap">${imageSlot(data.cover, { alt: '三星堆青铜面具', tone: 'bronze', ratio: '16 / 10' })}</div>
    <div class="body">${textLines(data.body)}</div>
    <div class="divider"><span>古蜀</span></div>
    <footer>${esc(data.footer)}</footer>
  </div>
</div>`;
  return page({ title: data.title || '三星堆·青铜面具', fontStack: SERIF, css, body });
}

export default {
  id: 'sanxingdui-mask',
  name: '三星堆·青铜面具',
  description: '青铜绿金配色的文化宣传单页，适合文物主题介绍。',
  fields,
  render,
};