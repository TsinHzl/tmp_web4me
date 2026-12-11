import {
  esc, textLines, imageSlot, textList, quoteBlock, page,
  SANS, IMAGE_CSS, LIST_CSS, QUOTE_CSS,
} from './shared.js';

const fields = [
  { id: 'issue', label: '期号', type: 'text', default: 'ISSUE 04' },
  { id: 'title', label: '主标题', type: 'text', default: '噪音' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '关于那些没被记录的声音' },
  { id: 'cover', label: '封面图', type: 'image', default: '' },
  { id: 'body', label: '本期内容', type: 'text', default: '食堂的碗筷声、走廊的拖鞋声、晚自习最后一个走的人拉椅子的声音。这一期我们录了四十段。' },
  {
    id: 'toc',
    label: '目录',
    type: 'list',
    default: ['P.02　录一段声音的方法', 'P.06　十五个人的耳机歌单', 'P.11　静音教室实验', 'P.14　编辑部的话'],
  },
  {
    id: 'quote',
    label: '刊首语',
    type: 'quote',
    default: { text: '我们录音的时候，才发现教室一直很吵。', cite: '编辑部' },
  },
  { id: 'footer', label: '落款', type: 'text', default: '独立杂志社 · 手工油印' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
${QUOTE_CSS}
.zine{min-height:100vh;background:#fffdf3;color:#141414;padding:56px 22px 58px;
  background-image:radial-gradient(circle, rgba(20,20,20,.1) 1px, transparent 1.2px);
  background-size:7px 7px}
.spread{max-width:760px;margin:0 auto;background:#fffef8;border:2px solid #141414;padding:0;
  box-shadow:10px 10px 0 #ff4d3d,12px 12px 0 #141414}
.head{display:flex;justify-content:space-between;align-items:center;padding:14px 22px;
  background:#ff4d3d;color:#fffef8;font-size:12px;letter-spacing:.28em;font-weight:700}
.inner{padding:34px 30px 30px}
h1{font-size:clamp(46px,13vw,104px);font-weight:900;line-height:.84;letter-spacing:-.05em;margin:0 0 14px;
  color:#141414;text-shadow:4px 4px 0 #ffd93d}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);font-weight:700;letter-spacing:.08em;color:#4a4a4a;margin:0 0 28px}
.cover{padding:0;border:2px solid #141414;margin:0 0 26px}
.cover .img-slot{border-radius:0}
.body{font-size:15.5px;line-height:2;color:#262626;text-align:justify;column-count:2;column-gap:26px}
.body p{margin:0 0 12px}
.toc{margin:26px 0 0;padding:20px 22px;background:#ffd93d;border:2px solid #141414}
.toc-list{margin:0;gap:6px}
.toc-list li{font-size:13.5px;line-height:2.1;color:#1a1a1a;font-weight:600}
.quote-block{margin:24px 0 0;border-left:3px solid #141414;background:#fff7d6}
.quote-block blockquote p{margin:0;font-size:15px;line-height:1.95;color:#1a1a1a}
footer{margin-top:24px;padding-top:14px;border-top:2px solid #141414;
  font-size:12px;letter-spacing:.24em;font-weight:700;color:#4a4a4a}
@media (max-width:640px){.inner{padding:26px 18px 22px}.body{column-count:1}
  .spread{box-shadow:6px 6px 0 #ff4d3d,8px 8px 0 #141414}}
`;

  const body = `
<div class="zine"><div class="spread">
  <div class="head"><span>${esc(data.issue)}</span><span>${esc(data.footer)}</span></div>
  <div class="inner">
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover">${imageSlot(data.cover, { alt: '封面', tone: 'cloud', ratio: '4 / 3' })}</div>
    <div class="body">${textLines(data.body)}</div>
    ${quoteBlock(data.quote)}
    <div class="toc">${textList(data.toc, { className: 'toc-list' })}</div>
    <footer>${esc(data.footer)}</footer>
  </div>
</div></div>`;

  return page({ title: data.title || '独立杂志', fontStack: SANS, css, body });
}

export default {
  id: 'zine-issue',
  name: '独立杂志',
  description: '印刷网点与黄红撞色，适合独立刊物、班刊与创意专题。',
  fields,
  render,
};
