import { esc, textLines, imageSlot, textList, quoteBlock, page, SERIF, IMAGE_CSS, LIST_CSS, QUOTE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '茶事 · 雅集邀请' },
  { id: 'title', label: '主标题', type: 'text', default: '一盏之间' },
  { id: 'lead', label: '导语', type: 'text', default: '水沸、温盏、投茶、注汤——四件事做完，人才算坐下来。' },
  { id: 'cover', label: '茶席图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '绿茶用八十度的水，乌龙要滚。汤色从浅到深，香气从清到沉，一泡三巡，味道是自己的。' },
  {
    id: 'setup',
    label: '茶席清单',
    type: 'list',
    default: ['盖碗 · 一只', '公道杯 · 一只', '品茗杯 · 三只', '茶巾 · 一条'],
  },
  { id: 'quote', label: '茶语', type: 'quote', default: { text: '水沸如火，注汤如雨。', cite: '茶室札记' } },
  { id: 'time', label: '时间', type: 'text', default: '每周三 16:00—17:30' },
  { id: 'place', label: '地点', type: 'text', default: '图书馆三层 · 茶室' },
  { id: 'footer', label: '落款', type: 'text', default: '茶文化社' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
${QUOTE_CSS}
.tea{min-height:100vh;background:#efe9df;color:#3d3227;padding:76px 24px 68px}
.sheet{max-width:660px;margin:0 auto}
.cup{width:104px;height:104px;margin:0 0 34px;border-radius:50%;
  background:radial-gradient(circle at 50% 46%, #b98b52 0 28%, #e3d6c2 29% 46%, #cbb99c 47% 100%);
  box-shadow:inset 0 -8px 18px rgba(90,66,42,.3),0 12px 26px rgba(90,66,42,.16)}
.eyebrow{font-size:12.5px;letter-spacing:.36em;color:#957f63;margin:0 0 18px}
h1{font-family:${SERIF};font-size:clamp(30px,6.6vw,50px);font-weight:400;letter-spacing:.16em;
  color:#3a2e22;margin:0 0 18px}
.lead{font-size:clamp(14px,2.7vw,17px);line-height:2;color:#6b5a46;margin:0 0 34px;max-width:30em}
.cover{margin:0 0 34px;padding:9px;background:#f7f3ec;border:1px solid rgba(90,66,42,.16)}
.body{font-size:15.5px;line-height:2.05;color:#4c3f31;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.meta{display:grid;gap:10px;margin:36px 0 0;padding:22px 0;border-top:1px solid rgba(90,66,42,.22);
  border-bottom:1px solid rgba(90,66,42,.22)}
.meta div{display:flex;gap:16px;font-size:14.5px;color:#5b4b39}
.meta b{font-weight:500;color:#957f63;letter-spacing:.2em;min-width:3.4em}
footer{margin-top:28px;font-size:12px;letter-spacing:.26em;color:#8e7a60}
@media (max-width:640px){.cup{width:84px;height:84px}}
`;

  const body = `
<div class="tea"><div class="sheet">
  <div class="cup"></div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="lead">${esc(data.lead)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '茶席', tone: 'bronze', ratio: '16 / 9' })}</div>
  <div class="body">${textLines(data.body)}</div>
  ${textList(data.setup)}
  ${quoteBlock(data.quote)}
  <div class="meta">
    <div><b>时间</b><span>${esc(data.time)}</span></div>
    <div><b>地点</b><span>${esc(data.place)}</span></div>
  </div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '茶道雅集', fontStack: SERIF, css, body });
}

export default {
  id: 'tea-ritual',
  name: '茶道雅集',
  description: '茶褐与米色的极简留白，适合茶艺、雅集与生活美学主题。',
  fields,
  render,
};
