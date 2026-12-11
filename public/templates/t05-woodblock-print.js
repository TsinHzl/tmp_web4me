import { esc, textLines, imageSlot, page, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '版画工坊 · 第 03 期' },
  { id: 'title', label: '主标题', type: 'text', default: '刻痕' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '一块木板，一把刻刀，一次只能印一种颜色' },
  { id: 'cover', label: '版画图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '凸版印刷把不需要的部分刻掉，留下的凸起沾墨上纸。黑白之间没有过渡，所有层次都要靠疏密来给。' },
  { id: 'quote', label: '题记', type: 'text', default: '刀口比铅笔诚实。' },
  { id: 'footer', label: '落款', type: 'text', default: '美术社 · 版画工作坊' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.print{min-height:100vh;background:#f2efe9;color:#14110f;padding:56px 20px 64px}
.frame{max-width:720px;margin:0 auto;border:6px solid #14110f;padding:34px 30px 30px;position:relative;
  background:radial-gradient(circle at 12% 8%, rgba(20,17,15,.06), transparent 40%)}
.frame::after{content:"";position:absolute;inset:10px;border:1px solid rgba(20,17,15,.55);pointer-events:none}
.rule-bar{display:flex;gap:6px;margin:0 0 22px}
.rule-bar span{height:8px;flex:1;background:#14110f}
.rule-bar span:nth-child(2){flex:2;background:repeating-linear-gradient(90deg,#14110f 0 3px,transparent 3px 6px)}
.eyebrow{font-size:12px;letter-spacing:.34em;text-transform:uppercase;margin:0 0 14px;color:#3a332c}
h1{font-size:clamp(44px,12vw,92px);line-height:.92;font-weight:800;letter-spacing:-.02em;margin:0 0 14px}
.subtitle{font-size:clamp(13px,2.6vw,16px);line-height:1.7;letter-spacing:.08em;max-width:32em;margin:0 0 28px;color:#2b2621}
.cover{padding:0;margin:0 0 26px;border:3px solid #14110f}
.cover .img-slot{border-radius:0}
.halftone{height:46px;margin:0 0 26px;
  background:radial-gradient(circle, #14110f 44%, transparent 46%) 0 0/12px 12px repeat-x}
.body{font-size:15.5px;line-height:2;column-count:2;column-gap:30px;color:#1e1a16;text-align:justify}
.body p{margin:0 0 12px}
blockquote{grid-column:1/-1;margin:28px 0 0;padding:16px 0 0;border-top:3px solid #14110f;
  font-size:clamp(18px,3.6vw,24px);font-weight:700;letter-spacing:.04em}
footer{margin-top:26px;padding-top:14px;border-top:1px solid #14110f;font-size:12px;letter-spacing:.28em}
@media (max-width:640px){.body{column-count:1}.frame{padding:26px 18px 22px;border-width:4px}}
`;

  const body = `
<div class="print"><div class="frame">
  <div class="rule-bar"><span></span><span></span><span></span></div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '版画作品', tone: 'ink', ratio: '16 / 10' })}</div>
  <div class="halftone"></div>
  <div class="body">${textLines(data.body)}</div>
  <blockquote>${esc(data.quote)}</blockquote>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '木刻版画', fontStack: SANS, css, body });
}

export default {
  id: 'woodblock-print',
  name: '木刻版画',
  description: '高对比黑白与网目点，适合版画、黑白摄影与先锋作品展示。',
  fields,
  render,
};
