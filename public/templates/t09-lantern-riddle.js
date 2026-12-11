import { esc, textLines, imageSlot, textList, themeClass, page, SERIF, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '元宵 · 灯谜会' },
  { id: 'title', label: '主标题', type: 'text', default: '上元灯火' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '猜中三条，换一盏兔子灯' },
  { id: 'cover', label: '主图', type: 'image', default: '' },
  {
    id: 'riddles',
    label: '灯谜',
    type: 'list',
    default: ['有面没有口，有脚没有手——打一物', '白天草里住，晚上空中游——打一昆虫'],
  },
  {
    id: 'palette',
    label: '灯色',
    type: 'theme',
    default: 'red',
    options: [{ value: 'red', label: '朱红' }, { value: 'gold', label: '鎏金' }],
  },
  { id: 'body', label: '说明', type: 'text', default: '灯谜写在绢灯的内侧，光透过纸背才看得见。' },
  { id: 'time', label: '时间', type: 'text', default: '正月十五 18:30' },
  { id: 'place', label: '地点', type: 'text', default: '操场东侧 · 灯廊' },
  { id: 'footer', label: '落款', type: 'text', default: '学生会 · 传统文化部' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.night{min-height:100vh;padding:70px 22px 66px;background:
  radial-gradient(circle at 50% -12%, rgba(255,196,120,.28), transparent 58%),
  radial-gradient(circle at 14% 78%, rgba(255,168,96,.16), transparent 46%),
  linear-gradient(180deg,#5c0f0c 0%,#7a1611 48%,#3d0806 100%);color:#ffe6bc}
.stage{max-width:700px;margin:0 auto;position:relative;padding:52px 40px 44px;text-align:center;
  background:rgba(60,8,6,.42);border:1px solid rgba(255,196,120,.34);border-radius:8px;
  box-shadow:0 0 60px rgba(255,168,96,.18) inset}
.lanterns{display:flex;justify-content:center;gap:22px;margin:0 0 30px}
.lanterns span{width:44px;height:56px;border-radius:50%/44%;border:1px solid rgba(255,196,120,.6);
  background:radial-gradient(circle at 50% 40%, rgba(255,214,150,.9), rgba(214,80,42,.85) 70%);
  box-shadow:0 0 26px rgba(255,168,96,.55);position:relative}
.lanterns span::after{content:"";position:absolute;left:50%;bottom:-10px;width:1px;height:10px;
  background:rgba(255,196,120,.7);transform:translateX(-50%)}
.eyebrow{font-size:12.5px;letter-spacing:.4em;color:#ffc478;margin:0 0 16px}
h1{font-family:${SERIF};font-size:clamp(34px,8vw,58px);letter-spacing:.2em;margin:0 0 10px;
  color:#fff1d2;text-shadow:0 0 26px rgba(255,168,96,.55)}
.subtitle{font-size:clamp(13px,2.5vw,15.5px);letter-spacing:.18em;color:#ffcf94;margin:0 0 32px}
.cover{display:inline-block;width:100%;max-width:520px;margin:0 0 30px;padding:8px;
  background:rgba(255,196,120,.1);border:1px solid rgba(255,196,120,.35)}
.riddle{font-family:${SERIF};font-size:clamp(18px,3.8vw,23px);line-height:2.15;letter-spacing:.1em;
  padding:26px 20px;margin:0 0 26px;border-top:1px solid rgba(255,196,120,.36);
  border-bottom:1px solid rgba(255,196,120,.36);color:#fff3da}
.riddle p{margin:0 0 6px}
.riddle-list{margin:0;gap:10px;text-align:left;justify-items:start}
.riddle-list li{padding-left:20px}
.theme-gold .night{background:
  radial-gradient(circle at 50% -12%, rgba(255,222,140,.32), transparent 58%),
  linear-gradient(180deg,#5a3d07 0%,#7a5410 48%,#33230a 100%)}
.theme-gold .stage{background:rgba(46,32,6,.46);border-color:rgba(255,222,140,.4)}
.theme-gold .lanterns span{background:radial-gradient(circle at 50% 40%, rgba(255,236,180,.95), rgba(214,150,42,.9) 70%)}
.body{font-size:15px;line-height:2;color:#f0cba0;margin:0 0 28px;text-align:justify}
.body p{margin:0 0 10px}
.when{display:flex;justify-content:center;gap:26px;flex-wrap:wrap;font-size:14.5px;color:#ffd9a8;
  letter-spacing:.12em;margin:0 0 26px}
footer{font-size:12px;letter-spacing:.26em;color:#e0a878}
@media (max-width:640px){.stage{padding:36px 20px 30px}.lanterns{gap:16px}}
`;

  const body = `
<div class="night ${themeClass(data.palette)}"><div class="stage">
  <div class="lanterns"><span></span><span></span><span></span></div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '元宵灯会', tone: 'red', ratio: '21 / 10' })}</div>
  <div class="riddle">${textList(data.riddles, { className: 'riddle-list' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="when"><span>${esc(data.time)}</span><span>${esc(data.place)}</span></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '元宵灯谜', fontStack: SANS, css, body });
}

export default {
  id: 'lantern-riddle',
  name: '元宵灯谜',
  description: '红金灯笼与暖光晕染，适合节庆灯会、猜谜与民俗活动。',
  fields,
  render,
};
