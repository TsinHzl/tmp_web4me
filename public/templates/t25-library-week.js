import { esc, textLines, imageSlot, textList, page, SERIF, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '图书馆 · 读书周' },
  { id: 'title', label: '主标题', type: 'text', default: '一周，一本书' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '把读完的那一页折角，交给下一个人' },
  { id: 'cover', label: '配图', type: 'image', default: '' },
  { id: 'book', label: '共读书目', type: 'text', default: '《城南旧事》· 林海音' },
  { id: 'body', label: '正文', type: 'text', default: '读书周不设读书笔记评比。唯一的任务是把书带到操场边，读二十分钟，然后告诉一个人你读到了什么。' },
  {
    id: 'events',
    label: '活动安排',
    type: 'list',
    default: ['周一　开架借阅延长至 19:00', '周三　午间朗读亭', '周五　旧书交换市集'],
  },
  { id: 'footer', label: '落款', type: 'text', default: '图书馆 · 语文学科组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.paper{min-height:100vh;background:#f4efe4;color:#332b20;padding:68px 24px 64px;
  background-image:repeating-linear-gradient(0deg, rgba(120,96,60,.045) 0 1px, transparent 1px 30px)}
.sheet{max-width:700px;margin:0 auto;padding:44px 40px 38px;background:#fbf7ee;
  border-top:6px solid #8a6a3c;box-shadow:0 18px 42px rgba(90,68,34,.14)}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#9b7c4a;margin:0 0 16px}
h1{font-family:${SERIF};font-size:clamp(30px,6.8vw,50px);font-weight:500;letter-spacing:.14em;margin:0 0 10px;color:#3a2c18}
.subtitle{font-family:${SERIF};font-size:clamp(13.5px,2.6vw,16px);letter-spacing:.06em;color:#7a6242;margin:0 0 30px}
.book{display:flex;align-items:center;gap:14px;padding:16px 20px;margin:0 0 28px;
  border:1px solid rgba(138,106,60,.3);background:#f6f0e2}
.book::before{content:"";width:16px;height:44px;flex:none;border-radius:2px;
  background:linear-gradient(90deg,#8a6a3c,#c19a63);box-shadow:2px 0 0 rgba(138,106,60,.4)}
.book p{margin:0;font-size:15px;letter-spacing:.06em;color:#4a3a22}
.cover{padding:8px;background:#efe7d6;border:1px solid rgba(138,106,60,.26);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.1;color:#3f3322;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.events{margin:28px 0 0;padding-top:22px;border-top:1px solid rgba(138,106,60,.3)}
.events-list{margin:0;gap:6px}
.events-list li{font-family:${SERIF};font-size:14.5px;line-height:2.15;color:#4f4029}
footer{margin-top:28px;font-size:12px;letter-spacing:.26em;color:#9b7c4a}
@media (max-width:640px){.sheet{padding:30px 20px 26px}}
`;

  const body = `
<div class="paper"><div class="sheet">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="book"><p>${esc(data.book)}</p></div>
  <div class="cover">${imageSlot(data.cover, { alt: '读书周', tone: 'bronze', ratio: '16 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="events">${textList(data.events, { className: 'events-list' })}</div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '读书周', fontStack: SERIF, css, body });
}

export default {
  id: 'library-week',
  name: '读书周',
  description: '纸张米棕与书脊色块，适合读书活动、书目推荐与征文通知。',
  fields,
  render,
};
