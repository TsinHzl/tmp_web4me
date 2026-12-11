import { esc, textLines, imageSlot, textList, page, SERIF, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '书法社 · 临帖展' },
  { id: 'title', label: '主标题', type: 'text', default: '临池' },
  { id: 'author', label: '作者', type: 'text', default: '高二（3）班 · 林知白' },
  { id: 'cover', label: '作品图', type: 'image', default: '' },
  { id: 'body', label: '释文', type: 'text', default: '永和九年，岁在癸丑，暮春之初，会于会稽山阴之兰亭，修禊事也。' },
  { id: 'note', label: '创作说明', type: 'text', default: '临《兰亭序》第三遍，重点在提按与行气，行距仍偏紧。' },
  {
    id: 'points',
    label: '临帖要点',
    type: 'list',
    default: ['提按 · 起笔三分力', '行气 · 字距小于行距', '章法 · 落款不压正文'],
  },
  { id: 'footer', label: '落款', type: 'text', default: '校园艺术节 · 书法展区' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.rubbing{min-height:100vh;background:#efe6d2;color:#1a1713;padding:64px 22px 60px;
  background-image:repeating-linear-gradient(0deg, rgba(120,96,60,.05) 0 1px, transparent 1px 26px)}
.sheet{max-width:720px;margin:0 auto;position:relative;padding:40px 34px 34px;background:rgba(255,252,244,.72);
  border:1px solid rgba(120,96,60,.28)}
.strip{position:absolute;right:26px;top:34px;writing-mode:vertical-rl;font-family:${SERIF};
  font-size:15px;letter-spacing:.4em;color:#8a7350}
.seal{position:absolute;right:30px;bottom:34px;width:52px;height:52px;border:2px solid #b23a2f;border-radius:3px;
  color:#b23a2f;font-family:${SERIF};font-size:12px;display:flex;align-items:center;justify-content:center;
  text-align:center;line-height:1.1;opacity:.9}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#8a7350;margin:0 0 16px}
h1{font-family:${SERIF};font-size:clamp(36px,8vw,64px);font-weight:500;letter-spacing:.3em;margin:0 0 8px}
.author{font-size:13.5px;letter-spacing:.2em;color:#7d6748;margin:0 0 28px}
.cover{padding:10px;background:#241f19;border:1px solid #3a3128;margin:0 0 30px}
.rubbing-text{font-family:${SERIF};font-size:clamp(17px,3.4vw,21px);line-height:2.3;letter-spacing:.18em;color:#221d17;
  padding:24px 0;border-top:1px solid rgba(120,96,60,.3);border-bottom:1px solid rgba(120,96,60,.3)}
.rubbing-text p{margin:0 0 8px}
.note{margin:26px 0 0;font-size:14.5px;line-height:1.95;color:#5f5140;text-align:justify;max-width:34em}
.note p{margin:0 0 10px;text-indent:2em}
footer{margin-top:34px;font-size:12px;letter-spacing:.28em;color:#8a7350}
@media (max-width:640px){.strip{display:none}.sheet{padding:28px 20px 26px}.seal{right:18px;bottom:20px}}
`;

  const body = `
<div class="rubbing"><div class="sheet">
  <div class="strip">${esc(data.author)}</div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="author">${esc(data.author)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '书法作品', tone: 'ink', ratio: '4 / 3' })}</div>
  <div class="rubbing-text">${textLines(data.body)}</div>
  <div class="note">${textLines(data.note)}</div>
  ${textList(data.points)}
  <div class="seal">临<br>池</div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '书法展', fontStack: SERIF, css, body });
}

export default {
  id: 'calligraphy-show',
  name: '书法展',
  description: '碑帖米黄与朱红印章，竖排落款，适合书法、篆刻作品展示。',
  fields,
  render,
};
