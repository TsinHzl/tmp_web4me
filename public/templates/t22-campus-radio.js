import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: 'FM 87.5 · 校园广播站' },
  { id: 'title', label: '主标题', type: 'text', default: '每天中午十二点' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '一档节目，从选题到播出只用三天' },
  { id: 'cover', label: '播音间照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '周一选歌，周二写稿，周三试音。两平方米的播音间里贴满了上一届留下的便利贴，没有一张写得工整。' },
  {
    id: 'shows',
    label: '节目单',
    type: 'list',
    default: ['周一　午间新闻速递', '周三　点歌台', '周五　文学夜读（晚间重播）'],
  },
  { id: 'contact', label: '投稿方式', type: 'text', default: '教学楼三层广播站信箱，或站内邮件' },
  { id: 'footer', label: '落款', type: 'text', default: '校园广播站 · 招新中' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.radio{min-height:100vh;padding:66px 24px 62px;color:#3b2a1c;
  background:radial-gradient(circle at 78% 8%, rgba(230,168,96,.34), transparent 52%),
  linear-gradient(168deg,#fdf1e0 0%,#f6e2c7 52%,#fdf6ec 100%)}
.set{max-width:700px;margin:0 auto;padding:38px 36px 32px;border-radius:14px;background:#fff8ec;
  border:1px solid rgba(150,104,56,.28);box-shadow:0 20px 44px rgba(120,78,36,.16)}
.dial{display:flex;align-items:center;gap:14px;margin:0 0 26px}
.knob{width:52px;height:52px;border-radius:50%;flex:none;
  background:radial-gradient(circle at 40% 36%, #f4d3a4, #a8703c 68%);
  box-shadow:inset 0 0 0 4px rgba(255,255,255,.5),0 6px 14px rgba(120,78,36,.28)}
.scale{flex:1;height:16px;border-radius:8px;background:#f1dfc4;position:relative;
  border:1px solid rgba(150,104,56,.3)}
.scale::after{content:"";position:absolute;left:62%;top:-4px;width:3px;height:24px;background:#b4763c;border-radius:2px}
.eyebrow{font-size:12.5px;letter-spacing:.32em;color:#a8703c;margin:0 0 16px}
h1{font-size:clamp(30px,6.6vw,48px);font-weight:700;letter-spacing:.02em;margin:0 0 12px;color:#432c18}
.subtitle{font-size:clamp(13px,2.5vw,15.5px);line-height:1.85;color:#7a5836;margin:0 0 30px;max-width:28em}
.cover{padding:9px;background:#fff;border:1px solid rgba(150,104,56,.24);margin:0 0 28px}
.body{font-size:15.5px;line-height:2.05;color:#4a3420;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.shows{margin:26px 0 0;padding:20px 22px;border-radius:10px;background:#f6e8d3;
  border:1px dashed rgba(150,104,56,.42)}
.shows-list{margin:0;gap:6px}
.shows-list li{font-size:14px;line-height:2.1;color:#5d4025}
.contact{margin:18px 0 0;font-size:13.5px;letter-spacing:.08em;color:#8a6238}
footer{margin-top:28px;font-size:12px;letter-spacing:.26em;color:#a8703c}
@media (max-width:640px){.set{padding:28px 20px 24px}}
`;

  const body = `
<div class="radio"><div class="set">
  <div class="dial"><div class="knob"></div><div class="scale"></div></div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '播音间', tone: 'bronze', ratio: '16 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="shows">${textList(data.shows, { className: 'shows-list' })}</div>
  <p class="contact">${esc(data.contact)}</p>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '校园广播站', fontStack: SANS, css, body });
}

export default {
  id: 'campus-radio',
  name: '校园广播站',
  description: '复古收音机暖橙质感，适合广播站、播客栏目与节目单介绍。',
  fields,
  render,
};
