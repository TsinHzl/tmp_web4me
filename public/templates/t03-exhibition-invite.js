import { esc, textLines, imageSlot, page, SERIF, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'host', label: '主办方', type: 'text', default: '四川博物院 · 三星堆工作站' },
  { id: 'title', label: '邀请标题', type: 'text', default: '邀 请 函' },
  { id: 'en', label: '英文副题', type: 'text', default: 'INVITATION' },
  { id: 'subtitle', label: '主题标语', type: 'text', default: '携手同行 · 共创辉煌' },
  { id: 'cover', label: '主图', type: 'image', default: '' },
  { id: 'body', label: '邀请正文', type: 'text', default: '谨定于十二月二十日上午十时，于成都博物馆一层多功能厅举办「古蜀文明与三星堆」专题展。敬邀莅临。' },
  { id: 'date', label: '活动时间', type: 'text', default: '2026/12/20 10:00' },
  { id: 'place', label: '活动地点', type: 'text', default: '成都博物馆 · 一层多功能厅' },
  { id: 'footer', label: '落款', type: 'text', default: '古蜀文明专题展组委会' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:40px 20px;
  background:
    radial-gradient(circle at 78% 8%, rgba(120,160,255,.22), transparent 52%),
    radial-gradient(circle at 8% 92%, rgba(40,80,200,.28), transparent 55%),
    linear-gradient(160deg,#050b1c 0%,#0a1530 50%,#040814 100%);color:#e8edf7}
.card{width:100%;max-width:680px;position:relative;padding:52px 44px 44px;
  background:linear-gradient(175deg,rgba(255,255,255,.055),rgba(255,255,255,.012));
  border:1px solid rgba(140,175,255,.28);border-radius:4px;
  box-shadow:0 40px 100px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.08)}
.card::before{content:"";position:absolute;inset:9px;border:1px solid rgba(140,175,255,.16);border-radius:2px;pointer-events:none}
.host{text-align:center;font-size:12px;letter-spacing:.28em;color:#8fa4c8;margin:0 0 30px}
h1{font-family:${SERIF};text-align:center;font-size:clamp(30px,7vw,46px);margin:0;letter-spacing:.36em;
  color:#f2f6ff;text-indent:.36em}
.en{text-align:center;font-size:11px;letter-spacing:.62em;color:#7196d8;margin:12px 0 0;text-indent:.62em}
.slogan{text-align:center;margin:24px 0 30px;font-size:clamp(14px,2.6vw,17px);letter-spacing:.2em;color:#c9d6ee}
.slogan em{font-style:normal;color:#8fb4ff;margin:0 10px}
.cover{margin:0 0 28px;border-radius:3px;overflow:hidden;border:1px solid rgba(140,175,255,.2)}
.body{font-size:15px;line-height:2;color:#c2cde3;text-align:justify;margin:0 0 30px}
.body p{margin:0 0 10px;text-indent:2em}
.meta{display:grid;gap:12px;padding:20px 0;border-top:1px solid rgba(140,175,255,.2);
  border-bottom:1px solid rgba(140,175,255,.2);margin:0 0 26px}
.meta dt{font-size:11px;letter-spacing:.32em;color:#7196d8;margin:0 0 4px}
.meta dd{margin:0;font-size:15px;color:#e4ecff;letter-spacing:.06em}
footer{text-align:center;font-size:12px;letter-spacing:.26em;color:#8296b8}
@media (min-width:600px){.meta{grid-template-columns:1fr 1fr;gap:20px}}
@media (max-width:520px){.card{padding:38px 22px 30px}h1{letter-spacing:.2em;text-indent:.2em}}
`;
  const body = `
<div class="page">
  <div class="card">
    <p class="host">${esc(data.host)}</p>
    <h1>${esc(data.title)}</h1>
    <p class="en">${esc(data.en)}</p>
    <p class="slogan"><em>◆</em>${esc(data.subtitle)}<em>◆</em></p>
    <div class="cover">${imageSlot(data.cover, { alt: '展览主视觉', tone: 'ink', ratio: '16 / 9' })}</div>
    <div class="body">${textLines(data.body)}</div>
    <dl class="meta">
      <div><dt>活动时间</dt><dd>${esc(data.date)}</dd></div>
      <div><dt>活动地点</dt><dd>${esc(data.place)}</dd></div>
    </dl>
    <footer>${esc(data.footer)}</footer>
  </div>
</div>`;
  return page({ title: data.title || '邀请函', fontStack: SERIF, css, body });
}

export default {
  id: 'exhibition-invite',
  name: '展览邀请函',
  description: '深蓝金线邀请函版式，适合展览开幕与活动邀约。',
  fields,
  render,
};