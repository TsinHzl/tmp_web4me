import { esc, textLines, imageSlot, textList, themeClass, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '非遗工坊 · 剪纸' },
  { id: 'title', label: '主标题', type: 'text', default: '一纸一世界' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '剪刀走过的地方，就是纹样生长的地方' },
  { id: 'cover', label: '主图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '剪纸以纸为地、以刀代笔，一张红纸对折三次，就能剪出对称的窗花。北方粗犷，南方细密，同一把剪刀能讲出完全不同的故事。' },
  {
    id: 'motifs',
    label: '纹样清单',
    type: 'list',
    default: ['窗花 · 对折剪', '团花 · 五折剪', '喜字 · 阴阳刻', '门笺 · 镂空边'],
  },
  {
    id: 'palette',
    label: '配色',
    type: 'theme',
    default: 'red',
    options: [{ value: 'red', label: '正红' }, { value: 'gold', label: '金棕' }],
  },
  { id: 'footer', label: '落款', type: 'text', default: '民间美术社团 · 剪纸工坊' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
body{background:#7d1611}
.stage{min-height:100vh;padding:56px 22px 64px;background:
  radial-gradient(circle at 50% -8%, rgba(255,225,190,.22), transparent 55%),
  linear-gradient(180deg,#a8241c 0%,#8f1d17 55%,#6f120e 100%)}
.card{position:relative;max-width:720px;margin:0 auto;padding:46px 34px 40px;background:#961c15;
  border:2px solid rgba(255,238,220,.9);box-shadow:0 0 0 8px #961c15,0 0 0 10px rgba(255,238,220,.55),
  0 26px 60px rgba(40,6,4,.45)}
.card::before{content:"";position:absolute;inset:14px;border:1px dashed rgba(255,238,220,.42);pointer-events:none}
.eyebrow{font-size:12.5px;letter-spacing:.4em;color:#ffd9a8;margin:0 0 20px;text-align:center}
h1{font-size:clamp(32px,7.4vw,56px);font-weight:700;letter-spacing:.14em;text-align:center;
  color:#fff6ea;margin:0 0 12px;text-shadow:0 3px 0 rgba(90,12,8,.5)}
.subtitle{text-align:center;font-size:clamp(13px,2.5vw,15.5px);letter-spacing:.2em;color:#ffdcb4;margin:0 0 34px}
.lattice{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 32px}
.lattice span{aspect-ratio:1;border:2px solid rgba(255,238,220,.55);border-radius:50% 50% 50% 8px;
  background:radial-gradient(circle at 50% 50%, rgba(255,238,220,.24), transparent 62%)}
.lattice span:nth-child(2){border-radius:50% 8px 50% 50%}
.lattice span:nth-child(3){border-radius:8px 50% 50% 50%}
.lattice span:nth-child(4){border-radius:50% 50% 8px 50%}
.cover{padding:9px;background:rgba(255,238,220,.12);border:1px solid rgba(255,238,220,.4);margin:0 0 30px}
.body{font-size:16px;line-height:2.05;color:#ffe9d6;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.papercut-list{margin:26px 0 0;gap:6px}
.papercut-list li{color:#ffe9d6;letter-spacing:.06em}
.theme-gold .stage{background:linear-gradient(180deg,#b07a1e 0%,#8a5c12 55%,#63400a 100%)}
.theme-gold .card{background:#96681a;box-shadow:0 0 0 8px #96681a,0 0 0 10px rgba(255,238,220,.55),
  0 26px 60px rgba(40,24,4,.45)}
.theme-gold .papercut-list li{color:#fff3d8}
footer{margin-top:34px;padding-top:20px;border-top:1px solid rgba(255,238,220,.3);
  text-align:center;font-size:12px;letter-spacing:.26em;color:#f4c79a}
@media (max-width:640px){.card{padding:34px 20px 30px}.lattice{gap:6px}}
`;

  const body = `
<div class="stage ${themeClass(data.palette)}"><div class="card">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="lattice"><span></span><span></span><span></span><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '剪纸作品', tone: 'red', ratio: '16 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  ${textList(data.motifs, { className: 'bullet-list papercut-list' })}
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '剪纸艺术', fontStack: SANS, css, body });
}

export default {
  id: 'papercut-craft',
  name: '剪纸艺术',
  description: '正红底配白色窗花纹样，适合非遗剪纸、手工艺主题展示。',
  fields,
  render,
};
