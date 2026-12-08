import { esc, textLines, imageSlot, page, SERIF, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'title', label: '主标题', type: 'text', default: '古蜀之光' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '从三星堆到金沙的文明长河' },
  { id: 'lead', label: '导语', type: 'text', default: '四千八百年前，古蜀先民在成都平原点亮第一缕文明之光。' },
  { id: 'cover', label: '主图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '金杖、纵目、神树与太阳轮，构成了古蜀人独有的宇宙想象。今日我们仍能从青铜的冷光里，读到他们对天地的追问。' },
  { id: 'footer', label: '落款', type: 'text', default: '古蜀文明宣传展' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:
  radial-gradient(900px 420px at 50% -10%, rgba(230,196,120,.28), transparent 60%),
  linear-gradient(180deg,#0a0f1a 0%,#111a2b 55%,#070b12 100%);color:#e9e4d8;padding:72px 24px 56px}
.wrap{max-width:820px;margin:0 auto}
.ornament{display:flex;justify-content:center;gap:10px;margin-bottom:26px}
.ornament i{display:block;width:6px;height:6px;border-radius:50%;background:#e6c478;opacity:.75;
  box-shadow:0 0 10px rgba(230,196,120,.8)}
.ornament i:nth-child(2){width:10px;height:10px;margin-top:-2px}
h1{font-family:${SERIF};text-align:center;font-size:clamp(34px,8vw,64px);margin:0;letter-spacing:.16em;
  color:#f7e9c3;text-shadow:0 0 36px rgba(230,196,120,.45)}
.subtitle{text-align:center;margin:18px 0 0;font-size:clamp(12px,2.4vw,15px);letter-spacing:.34em;color:#93a3b8}
.lead{margin:34px auto 0;max-width:600px;text-align:center;font-size:clamp(14px,2.6vw,17px);
  line-height:1.9;color:#b9c5d3;font-weight:300}
.lead::before{content:"「";color:rgba(230,196,120,.6)}
.lead::after{content:"」";color:rgba(230,196,120,.6)}
.hero{position:relative;margin:44px 0 40px;padding:1px;border-radius:8px;
  background:linear-gradient(135deg,rgba(230,196,120,.5),rgba(230,196,120,0) 40%,rgba(230,196,120,.35))}
.hero-inner{background:#0d1521;border-radius:7px;padding:10px}
.body{display:grid;grid-template-columns:1fr;gap:18px;font-size:15.5px;line-height:2;color:#c8d2de}
.body p{margin:0}
.split{display:flex;align-items:center;gap:16px;margin:38px 0 30px}
.split::before,.split::after{content:"";height:1px;flex:1;
  background:linear-gradient(90deg,transparent,rgba(230,196,120,.4),transparent)}
.split span{font-family:${SERIF};color:#e6c478;letter-spacing:.3em;font-size:13px}
footer{text-align:center;margin-top:10px;font-size:12px;letter-spacing:.22em;color:#6d7a8b}
@media (min-width:820px){.body{grid-template-columns:1fr 1fr;gap:26px}}
@media (max-width:640px){.page{padding:52px 18px 40px}}
`;
  const body = `
<div class="page">
  <div class="wrap">
    <div class="ornament"><i></i><i></i><i></i></div>
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <p class="lead">${esc(data.lead)}</p>
    <div class="hero"><div class="hero-inner">${imageSlot(data.cover, { alt: '古蜀文明', tone: 'gold', ratio: '21 / 9' })}</div></div>
    <div class="body">${textLines(data.body)}</div>
    <div class="split"><span>文明长河</span></div>
    <footer>${esc(data.footer)}</footer>
  </div>
</div>`;
  return page({ title: data.title || '古蜀之光', fontStack: SERIF, css, body });
}

export default {
  id: 'sanxingdui-light',
  name: '三星堆·古蜀之光',
  description: '深蓝星金配色的长图文页，适合文明脉络与展陈导览。',
  fields,
  render,
};