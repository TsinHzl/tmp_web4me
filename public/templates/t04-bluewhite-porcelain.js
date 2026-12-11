import { esc, textLines, imageSlot, statGrid, quoteBlock, page, SERIF, IMAGE_CSS, STAT_CSS, QUOTE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '景德镇 · 青花' },
  { id: 'title', label: '主标题', type: 'text', default: '白地蓝花' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '钴料一笔，落进一千三百度的窑火' },
  { id: 'cover', label: '器物图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '青花以钴料在素坯上作画，罩一层透明釉后入窑高温一次烧成。蓝在釉下，白由胎出，两者从不混在一起。' },
  {
    id: 'stats',
    label: '器物数据',
    type: 'stats',
    default: [
      { value: '1300℃', label: '烧成温度' },
      { value: '一次', label: '高温烧成' },
      { value: '明永乐', label: '青花鼎盛' },
    ],
  },
  { id: 'quote', label: '匠人语', type: 'quote', default: { text: '白釉为纸，青料为墨。', cite: '窑工笔记' } },
  { id: 'footer', label: '落款', type: 'text', default: '陶瓷社 · 传统工艺单元' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${STAT_CSS}
${QUOTE_CSS}
.plate{min-height:100vh;background:#f7f9fb;color:#1a2a4a;padding:70px 24px 64px;
  background-image:radial-gradient(circle at 78% 16%, rgba(31,63,140,.07), transparent 46%)}
.sheet{position:relative;max-width:700px;margin:0 auto;padding:52px 46px 44px;background:#fff;
  border:1px solid rgba(31,63,140,.22);box-shadow:0 22px 54px rgba(31,63,140,.12)}
.sheet::before{content:"";position:absolute;inset:10px;border:1px solid rgba(31,63,140,.16)}
.rim{width:118px;height:118px;margin:0 auto 24px;border-radius:50%;
  background:radial-gradient(circle at 50% 50%, #fff 0 46%, #1f3f8c 47% 51%, #fff 52% 60%, #2f56a8 61% 64%, #fff 65%);
  box-shadow:inset 0 0 0 1px rgba(31,63,140,.4),0 10px 24px rgba(31,63,140,.18)}
.eyebrow{font-size:12.5px;letter-spacing:.36em;color:#5a73a8;text-align:center;margin:0 0 16px}
h1{font-family:${SERIF};font-size:clamp(30px,6.6vw,50px);letter-spacing:.2em;text-align:center;
  color:#1f3f8c;margin:0 0 10px}
.subtitle{text-align:center;font-size:clamp(13px,2.4vw,15.5px);letter-spacing:.16em;color:#61759e;margin:0 0 36px}
.cover{margin:0 0 32px;padding:10px;background:#f3f6fb;border:1px solid rgba(31,63,140,.2)}
.body{font-size:16px;line-height:2.08;color:#2c3a55;text-align:justify;
  border-top:1px solid rgba(31,63,140,.18);padding-top:24px}
.body p{margin:0 0 14px;text-indent:2em}
footer{margin-top:32px;text-align:center;font-size:12px;letter-spacing:.26em;color:#6d80a6}
@media (max-width:640px){.sheet{padding:36px 22px 30px}.rim{width:92px;height:92px}}
`;

  const body = `
<div class="plate"><div class="sheet">
  <div class="rim"></div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '青花器物', tone: 'cloud', ratio: '4 / 3' })}</div>
  <div class="body">${textLines(data.body)}</div>
  ${statGrid(data.stats)}
  ${quoteBlock(data.quote)}
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '青花瓷', fontStack: SERIF, css, body });
}

export default {
  id: 'bluewhite-porcelain',
  name: '青花瓷',
  description: '靛蓝白瓷与缠枝圆盘，适合传统工艺、器物鉴赏类内容。',
  fields,
  render,
};
