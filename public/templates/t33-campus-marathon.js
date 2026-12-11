import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园马拉松 · 第 5 届' },
  { id: 'title', label: '主标题', type: 'text', default: '5.2 公里' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '从操场出发，绕过图书馆，再回到操场' },
  { id: 'cover', label: '路线图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '全程设三个补给点，关门时间 60 分钟。完赛者都可以领到一枚奖牌，不看名次。' },
  {
    id: 'route',
    label: '补给点',
    type: 'list',
    default: ['1.2km　操场东门', '2.8km　图书馆北侧', '4.1km　学生食堂门口'],
  },
  { id: 'time', label: '开跑时间', type: 'text', default: '11 月 2 日 07:00' },
  { id: 'footer', label: '落款', type: 'text', default: '跑步社 · 校园马拉松' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.run{min-height:100vh;background:#f2faf8;color:#0f3a38;padding:62px 24px 60px;
  background-image:repeating-linear-gradient(0deg, rgba(20,140,130,.06) 0 1px, transparent 1px 34px),
  radial-gradient(circle at 84% 6%, rgba(255,150,80,.18), transparent 46%)}
.wrap{max-width:720px;margin:0 auto;padding:38px 34px 32px;background:#fff;border-radius:12px;
  border:1px solid rgba(20,140,130,.24);box-shadow:0 18px 42px rgba(14,90,84,.12)}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#14a08e;margin:0 0 16px}
h1{font-size:clamp(44px,11vw,80px);font-weight:800;line-height:.94;letter-spacing:-.03em;margin:0 0 10px;color:#0f3a38}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#5b807c;margin:0 0 28px;max-width:26em}
.track{position:relative;height:60px;margin:0 0 28px}
.track::before{content:"";position:absolute;inset:0;border-radius:30px;
  border:2px dashed rgba(20,140,130,.55);background:linear-gradient(90deg, rgba(20,160,142,.12), rgba(255,150,80,.16))}
.track i{position:absolute;top:50%;width:10px;height:10px;border-radius:50%;background:#14a08e;
  transform:translate(-50%,-50%)}
.track i:nth-child(1){left:16%}
.track i:nth-child(2){left:44%;background:#ff9650}
.track i:nth-child(3){left:72%}
.cover{padding:9px;background:#f4fbfa;border:1px solid rgba(20,140,130,.22);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#1f4f4b;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.route{margin:26px 0 0;padding:20px 22px;border-radius:10px;background:#f2faf8;
  border-left:3px solid #14a08e}
.route-list{margin:0;gap:6px}
.route-list li{font-size:14px;line-height:2.1;color:#28564f}
.time{margin:18px 0 0;font-size:14px;letter-spacing:.14em;color:#ff7a30;font-weight:700}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#5b807c}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="run"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="track"><i></i><i></i><i></i></div>
  <div class="cover">${imageSlot(data.cover, { alt: '路线图', tone: 'jade', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="route">${textList(data.route, { className: 'route-list' })}</div>
  <p class="time">${esc(data.time)}</p>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '校园马拉松', fontStack: SANS, css, body });
}

export default {
  id: 'campus-marathon',
  name: '校园马拉松',
  description: '青绿路线与橙色补给点，适合跑步赛事、路线发布与完赛通知。',
  fields,
  render,
};
