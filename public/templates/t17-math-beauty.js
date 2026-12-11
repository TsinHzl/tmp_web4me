import { esc, textLines, imageSlot, textList, quoteBlock, page, SANS, IMAGE_CSS, LIST_CSS, QUOTE_CSS } from './shared.js';

const fields = [
  { id: 'index', label: '编号', type: 'text', default: 'M—07' },
  { id: 'title', label: '主标题', type: 'text', default: '数学之美' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '一个正方形的对角线，不能写成两个整数的比' },
  { id: 'cover', label: '配图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '公元前五世纪，毕达哥拉斯学派相信万物皆可化为整数之比。直到有人画出一个边长为 1 的正方形，量出了那条对角线。' },
  {
    id: 'proof',
    label: '证明提要',
    type: 'list',
    default: [
      '假设 √2 = p / q 且 p、q 互质',
      '则 p² = 2q²，p 必为偶数，设 p = 2k',
      '代入得 4k² = 2q²，即 q² = 2k²，q 也是偶数',
      '这与 p、q 互质矛盾',
    ],
  },
  { id: 'quote', label: '题记', type: 'quote', default: { text: '数学是无穷的科学。', cite: '赫尔曼 · 外尔' } },
  { id: 'footer', label: '落款', type: 'text', default: '数学社 · 每周一题' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
${QUOTE_CSS}
.page{min-height:100vh;background:#f4f4f2;color:#111;padding:60px 24px 58px;font-family:${SANS}}
.wrap{max-width:820px;margin:0 auto}
.top{display:flex;justify-content:space-between;align-items:baseline;
  padding-bottom:14px;border-bottom:2px solid #111;font-size:12px;letter-spacing:.28em}
.top span:last-child{color:#777}
.grid{display:grid;grid-template-columns:1.4fr 1fr;gap:34px;margin:34px 0 0}
h1{font-size:clamp(38px,9vw,74px);font-weight:800;line-height:.94;letter-spacing:-.04em;margin:0 0 16px}
.subtitle{font-size:15px;line-height:1.75;color:#444;margin:0;max-width:26em}
.figure{display:grid;place-items:center;aspect-ratio:1;border:2px solid #111}
.figure span{width:64%;aspect-ratio:1;border:2px solid #111;
  background:linear-gradient(135deg,transparent 49.4%,#111 49.4%,#111 50.6%,transparent 50.6%)}
.body{margin:42px 0 0;font-size:15.5px;line-height:2;color:#222;column-count:2;column-gap:32px;text-align:justify}
.body p{margin:0 0 12px}
.cover{margin:34px 0 0;border:1px solid #111;padding:0}
.proof{margin:38px 0 0;padding:24px 0 0;border-top:2px solid #111}
.proof-list{margin:0;gap:6px}
.proof-list li{font-size:14.5px;line-height:2.1;color:#222}
footer{margin-top:36px;padding-top:14px;border-top:1px solid #ccc;font-size:12px;
  letter-spacing:.26em;color:#777;display:flex;justify-content:space-between}
@media (max-width:720px){.grid{grid-template-columns:1fr}.body{column-count:1}}
`;

  const body = `
<div class="page"><div class="wrap">
  <div class="top"><span>${esc(data.index)}</span><span>${esc(data.footer)}</span></div>
  <div class="grid">
    <div>
      <h1>${esc(data.title)}</h1>
      <p class="subtitle">${esc(data.subtitle)}</p>
    </div>
    <div class="figure"><span></span></div>
  </div>
  <div class="body">${textLines(data.body)}</div>
  <div class="cover">${imageSlot(data.cover, { alt: '数学配图', tone: 'cloud', ratio: '21 / 9' })}</div>
  <div class="proof">${textList(data.proof, { className: 'proof-list' })}</div>
  ${quoteBlock(data.quote)}
  <footer><span>${esc(data.title)}</span><span>证明提要</span></footer>
</div></div>`;

  return page({ title: data.title || '数学之美', fontStack: SANS, css, body });
}

export default {
  id: 'math-beauty',
  name: '数学之美',
  description: '瑞士网格单色排版，适合数理概念、命题证明与学术海报。',
  fields,
  render,
};
