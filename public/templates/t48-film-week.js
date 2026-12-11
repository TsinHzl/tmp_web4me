import { esc, textLines, imageSlot, textList, themeClass, page, SERIF, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园电影周 · 第五季' },
  { id: 'title', label: '主标题', type: 'text', default: '黑暗中，我们一起看' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '五部片子，五个晚上，同一间教室' },
  { id: 'cover', label: '放映海报', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '放映在阶梯教室，投影亮度一般，欢迎自带坐垫。映后有十五分钟的讨论，不设标准答案。' },
  {
    id: 'schedule',
    label: '片单',
    type: 'list',
    default: ['周一　《四百击》1969', '周二　《天堂电影院》1988', '周三　《一一》2000',
      '周四　《小森林》2014', '周五　《沙丘》2021'],
  },
  {
    id: 'theme',
    label: '放映厅',
    type: 'theme',
    default: 'black',
    options: [{ value: 'black', label: '黑匣子' }, { value: 'navy', label: '深夜蓝' }],
  },
  { id: 'time', label: '放映时间', type: 'text', default: '每晚 18:30 开场' },
  { id: 'footer', label: '落款', type: 'text', default: '电影社 · 放映组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.cinema{min-height:100vh;background:#0a0a0a;color:#e8e4dc;padding:62px 24px 60px}
.wrap{max-width:720px;margin:0 auto;position:relative;padding:40px 34px 32px;background:#111;
  border:1px solid rgba(232,228,220,.16);border-radius:4px;overflow:hidden;
  box-shadow:0 24px 60px rgba(0,0,0,.6)}
.perf{position:absolute;left:0;right:0;top:0;height:14px;
  background:repeating-linear-gradient(90deg, transparent 0 10px, rgba(232,228,220,.22) 10px 20px)}
.perf.bottom{top:auto;bottom:0}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#c8b98f;margin:10px 0 18px}
h1{font-family:${SERIF};font-size:clamp(28px,6.4vw,46px);font-weight:600;line-height:1.24;
  letter-spacing:.04em;margin:0 0 12px;color:#f2eee6}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#9c9484;margin:0 0 28px}
.cover{padding:0;margin:0 0 26px;border:1px solid rgba(232,228,220,.2)}
.cover .img-slot{border-radius:0}
.body{font-size:15.5px;line-height:2.05;color:#c9c3b7;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.schedule{margin:26px 0 0;padding:22px 24px;background:#0c0c0c;border:1px solid rgba(232,228,220,.16)}
.schedule-list{margin:0;gap:6px}
.schedule-list li{font-family:${SERIF};font-size:14.5px;line-height:2.2;color:#e0d9c9}
.theme-navy{background:#060b16}
.theme-navy .wrap{background:#0c1524;border-color:rgba(150,190,240,.2)}
.theme-navy .schedule{background:#0a1220;border-color:rgba(150,190,240,.18)}
.time{margin:18px 0 0;font-size:13.5px;letter-spacing:.18em;color:#c8b98f}
footer{margin-top:26px;padding-top:16px;border-top:1px solid rgba(232,228,220,.14);
  font-size:12px;letter-spacing:.24em;color:#8a8378}
@media (max-width:640px){.wrap{padding:30px 20px 26px}}
`;

  const body = `
<div class="cinema ${themeClass(data.theme)}"><div class="wrap">
  <div class="perf"></div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '放映海报', tone: 'ink', ratio: '16 / 9' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="schedule">${textList(data.schedule, { className: 'schedule-list' })}</div>
  <p class="time">${esc(data.time)}</p>
  <footer>${esc(data.footer)}</footer>
  <div class="perf bottom"></div>
</div></div>`;

  return page({ title: data.title || '电影周', fontStack: SANS, css, body });
}

export default {
  id: 'film-week',
  name: '电影周',
  description: '黑色胶片齿孔与衬线片单，适合放映活动、影展与片单推荐。',
  fields,
  render,
};
