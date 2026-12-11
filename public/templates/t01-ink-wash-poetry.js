import { esc, textLines, imageSlot, quoteBlock, themeClass, page, SERIF, IMAGE_CSS, QUOTE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '语文课堂 · 古诗词鉴赏' },
  { id: 'title', label: '诗题', type: 'text', default: '静夜思' },
  { id: 'author', label: '作者', type: 'text', default: '唐 · 李白' },
  { id: 'poem', label: '诗文', type: 'text', default: '床前明月光，疑是地上霜。\n举头望明月，低头思故乡。' },
  { id: 'cover', label: '配图', type: 'image', default: '' },
  { id: 'note', label: '赏析', type: 'text', default: '二十字写尽旅夜思乡，月光是全诗唯一的动词。' },
  { id: 'quote', label: '名句', type: 'quote', default: { text: '举头望明月，低头思故乡。', cite: '《静夜思》' } },
  {
    id: 'theme',
    label: '纸色',
    type: 'theme',
    default: 'paper',
    options: [{ value: 'paper', label: '宣纸' }, { value: 'moon', label: '月白' }, { value: 'ink', label: '墨黑' }],
  },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${QUOTE_CSS}
.paper{min-height:100vh;background:#f6f1e6;color:#2a2622;padding:72px 24px 64px;
  background-image:radial-gradient(circle at 18% 12%, rgba(60,50,40,.05), transparent 42%),
  radial-gradient(circle at 82% 78%, rgba(60,50,40,.06), transparent 46%)}
.sheet{position:relative;max-width:680px;margin:0 auto;padding:56px 48px 48px;background:#fbf7ee;
  box-shadow:0 1px 0 rgba(0,0,0,.06),0 18px 48px rgba(60,45,30,.12)}
.seal{position:absolute;right:34px;top:30px;width:56px;height:56px;border:2px solid #b23a2f;border-radius:4px;
  color:#b23a2f;font-family:${SERIF};font-size:13px;line-height:1.05;display:flex;align-items:center;
  justify-content:center;text-align:center;letter-spacing:.04em;opacity:.85}
.eyebrow{font-size:12.5px;letter-spacing:.32em;color:#8a7d6a;margin:0 0 26px}
h1{font-family:${SERIF};font-size:clamp(32px,7vw,54px);font-weight:500;letter-spacing:.22em;margin:0 0 10px;color:#1f1b17}
.author{font-size:13.5px;letter-spacing:.18em;color:#7a6d5b;margin:0 0 34px}
.rule{height:1px;background:linear-gradient(90deg,rgba(60,50,40,.35),transparent);margin:0 0 30px}
.poem{font-family:${SERIF};font-size:clamp(20px,4.4vw,26px);line-height:2.15;letter-spacing:.16em;color:#2b2620}
.poem p{margin:0 0 6px}
.cover{margin:34px 0 0;padding:8px;background:#f1ebdd;border:1px solid rgba(60,50,40,.12)}
.note{margin:30px 0 0;padding-top:22px;border-top:1px dashed rgba(60,50,40,.25);
  font-size:14.5px;line-height:1.95;color:#5d5346;text-align:justify}
.note p{margin:0 0 10px;text-indent:2em}
.theme-moon{background:#eef2f9}
.theme-moon .sheet{background:#fbfdff;box-shadow:0 18px 48px rgba(40,60,90,.14)}
.theme-ink{background:#141412;color:#e9e4d8}
.theme-ink .sheet{background:#1d1c19;box-shadow:0 18px 48px rgba(0,0,0,.55)}
.theme-ink h1{color:#f4efe2}
.theme-ink .eyebrow,.theme-ink .author{color:#a9a08d}
.theme-ink .poem{color:#e6e0d2}
.theme-ink .rule{background:linear-gradient(90deg,rgba(233,228,216,.4),transparent)}
.theme-ink .cover{background:#26241f;border-color:rgba(233,228,216,.18)}
.theme-ink .note{color:#bdb5a3;border-top-color:rgba(233,228,216,.25)}
@media (max-width:640px){.sheet{padding:40px 22px 34px}.seal{right:20px;top:20px;width:46px;height:46px;font-size:11px}}
`;

  const body = `
<div class="paper ${themeClass(data.theme)}"><div class="sheet">
  <div class="seal">墨<br>韵</div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="author">${esc(data.author)}</p>
  <div class="rule"></div>
  <div class="poem">${textLines(data.poem)}</div>
  <div class="cover">${imageSlot(data.cover, { alt: '诗词配图', tone: 'cloud', ratio: '16 / 9' })}</div>
  <div class="note">${textLines(data.note)}</div>
  ${quoteBlock(data.quote)}
</div></div>`;

  return page({ title: data.title || '水墨诗词', fontStack: SERIF, css, body });
}

export default {
  id: 'ink-wash-poetry',
  name: '水墨诗词',
  description: '宣纸米白，墨色诗文与朱印落款，适合古诗词与文赋鉴赏。',
  fields,
  render,
};
