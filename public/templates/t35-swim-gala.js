import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校游泳锦标赛 · 决赛日' },
  { id: 'title', label: '主标题', type: 'text', default: '触壁之前' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '50 米自由泳，出发到触壁大约 26 秒' },
  { id: 'cover', label: '现场照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '决赛名单在检录处公布，按预赛成绩分道。每项取前六名，破校纪录另计。' },
  {
    id: 'events',
    label: '比赛项目',
    type: 'list',
    default: ['50m 自由泳', '100m 自由泳', '50m 蛙泳', '100m 蛙泳', '4×50m 混合接力'],
  },
  { id: 'time', label: '时间', type: 'text', default: '6 月 14 日 13:30' },
  { id: 'place', label: '地点', type: 'text', default: '市游泳馆 · 标准池' },
  { id: 'footer', label: '落款', type: 'text', default: '体育组 · 游泳队' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.pool{min-height:100vh;background:#f0fbff;color:#08344a;padding:62px 24px 60px;
  background-image:repeating-linear-gradient(0deg, rgba(20,140,190,.1) 0 2px, transparent 2px 30px),
  radial-gradient(circle at 84% 4%, rgba(90,210,240,.35), transparent 46%)}
.wrap{max-width:720px;margin:0 auto;padding:38px 34px 32px;background:#fff;border-radius:16px;
  border:1px solid rgba(20,140,190,.28);box-shadow:0 20px 44px rgba(12,90,120,.14)}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#1a8ab4;margin:0 0 16px}
h1{font-size:clamp(32px,7.4vw,54px);font-weight:700;letter-spacing:.04em;margin:0 0 10px;color:#06344a}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#557f92;margin:0 0 28px;max-width:26em}
.waves{margin:0 0 28px}
.waves span{display:block;height:12px;border-radius:6px;margin-bottom:8px;
  background:linear-gradient(90deg, rgba(20,150,200,.55), rgba(140,225,245,.25))}
.waves span:nth-child(2){width:82%;margin-left:8%}
.waves span:nth-child(3){width:64%;margin-left:18%}
.cover{padding:9px;background:#f4fbff;border:1px solid rgba(20,140,190,.24);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#1d4c62;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.events{margin:26px 0 0;padding:20px 22px;border-radius:12px;background:#f2fbff;
  border:1px solid rgba(20,140,190,.24)}
.events-list{margin:0;gap:6px}
.events-list li{font-size:14px;line-height:2.1;color:#1d4c62}
.when{display:flex;flex-wrap:wrap;gap:20px;margin:20px 0 0;font-size:14px;color:#0d6e92;letter-spacing:.1em}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#557f92}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="pool"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="waves"><span></span><span></span><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '比赛现场', tone: 'cloud', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="events">${textList(data.events, { className: 'events-list' })}</div>
  <div class="when"><span>${esc(data.time)}</span><span>${esc(data.place)}</span></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '游泳锦标赛', fontStack: SANS, css, body });
}

export default {
  id: 'swim-gala',
  name: '游泳锦标赛',
  description: '水蓝波纹与圆角卡片，适合游泳、水上运动与赛事秩序册。',
  fields,
  render,
};
