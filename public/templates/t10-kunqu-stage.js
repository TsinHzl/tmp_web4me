import { esc, textLines, imageSlot, textList, quoteBlock, page, SERIF, IMAGE_CSS, LIST_CSS, QUOTE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '昆曲 · 校园专场' },
  { id: 'title', label: '主标题', type: 'text', default: '游园' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '原来姹紫嫣红开遍，似这般都付与断井颓垣' },
  { id: 'cover', label: '剧照', type: 'image', default: '' },
  { id: 'body', label: '剧情简介', type: 'text', default: '杜丽娘游园归来，于梦中与柳梦梅相遇。一折戏不过三刻钟，唱腔里却压着一整个春天。' },
  {
    id: 'tunes',
    label: '曲牌顺序',
    type: 'list',
    default: ['【绕池游】', '【步步娇】', '【皂罗袍】', '【好姐姐】'],
  },
  {
    id: 'quote',
    label: '唱词',
    type: 'quote',
    default: { text: '原来姹紫嫣红开遍，似这般都付与断井颓垣。', cite: '《牡丹亭 · 游园》' },
  },
  { id: 'time', label: '演出时间', type: 'text', default: '12 月 20 日 19:00' },
  { id: 'place', label: '演出地点', type: 'text', default: '艺术楼 · 黑匣子剧场' },
  { id: 'footer', label: '落款', type: 'text', default: '校园戏曲社 · 昆曲组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
${QUOTE_CSS}
.stage{min-height:100vh;padding:72px 24px 66px;background:
  radial-gradient(600px 300px at 20% 0%, rgba(120,168,188,.22), transparent 60%),
  radial-gradient(700px 340px at 86% 92%, rgba(60,110,132,.24), transparent 62%),
  linear-gradient(170deg,#101b24 0%,#1c2b3a 52%,#0d1720 100%);color:#dfeaf2}
.sheet{position:relative;max-width:700px;margin:0 auto;padding:48px 40px 42px;overflow:hidden;
  background:rgba(255,255,255,.035);border:1px solid rgba(150,196,214,.26)}
.sheet::before,.sheet::after{content:"";position:absolute;width:260px;height:260px;border-radius:50%;
  background:radial-gradient(circle, rgba(150,196,214,.18), transparent 68%)}
.sheet::before{left:-120px;top:40px}
.sheet::after{right:-130px;bottom:-40px}
.eyebrow{font-size:12.5px;letter-spacing:.4em;color:#8fb4c6;margin:0 0 18px}
h1{font-family:${SERIF};font-size:clamp(34px,8vw,58px);letter-spacing:.24em;margin:0 0 14px;color:#eaf3f8}
.subtitle{font-family:${SERIF};font-size:clamp(14px,2.6vw,17px);line-height:1.95;letter-spacing:.08em;
  color:#a9c4d3;margin:0 0 34px;max-width:30em}
.crease{height:1px;background:linear-gradient(90deg,rgba(150,196,214,.6),transparent);margin:0 0 30px}
.cover{padding:9px;margin:0 0 30px;background:rgba(150,196,214,.08);border:1px solid rgba(150,196,214,.24)}
.body{font-size:15.5px;line-height:2.08;color:#c7dae5;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.meta{margin:34px 0 0;padding:20px 0 0;border-top:1px solid rgba(150,196,214,.24);
  display:grid;gap:10px;font-size:14.5px;color:#a9c4d3}
.meta div{display:flex;gap:14px}
.meta b{font-weight:400;letter-spacing:.22em;color:#7ea2b4;min-width:5em}
footer{margin-top:30px;font-size:12px;letter-spacing:.26em;color:#7ea2b4}
@media (max-width:640px){.sheet{padding:34px 20px 30px}}
`;

  const body = `
<div class="stage"><div class="sheet">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="crease"></div>
  <div class="cover">${imageSlot(data.cover, { alt: '剧照', tone: 'ink', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  ${textList(data.tunes)}
  ${quoteBlock(data.quote)}
  <div class="meta">
    <div><b>时间</b><span>${esc(data.time)}</span></div>
    <div><b>地点</b><span>${esc(data.place)}</span></div>
  </div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '昆曲舞台', fontStack: SERIF, css, body });
}

export default {
  id: 'kunqu-stage',
  name: '昆曲舞台',
  description: '黛青水袖般的冷调渐变，适合戏曲演出、雅集与古典舞台主题。',
  fields,
  render,
};
