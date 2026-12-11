import { esc, textLines, imageSlot, statGrid, textList, page, SANS, IMAGE_CSS, STAT_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '天文社 · 观测夜' },
  { id: 'title', label: '主标题', type: 'text', default: '抬头之前' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '先让眼睛适应黑暗二十分钟' },
  { id: 'cover', label: '星野图', type: 'image', default: '' },
  { id: 'object', label: '观测目标', type: 'text', default: '猎户座大星云 · M42' },
  { id: 'body', label: '正文', type: 'text', default: '猎户座的腰带下方挂着剑，剑中央那一小团雾就是 M42。它距我们一千三百光年，你看到的光出发时，唐朝还没建立。' },
  {
    id: 'stats',
    label: '观测数据',
    type: 'stats',
    default: [
      { value: '1300', label: '光年距离' },
      { value: '4.0', label: '星等' },
      { value: '冬季', label: '最佳季节' },
    ],
  },
  { id: 'tips', label: '观测提示', type: 'list', default: ['关掉手机屏幕', '用余光看，不要直视', '带上暖和的外套'] },
  { id: 'footer', label: '落款', type: 'text', default: '天文社 · 每月观测夜' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${STAT_CSS}
${LIST_CSS}
.sky{min-height:100vh;padding:70px 24px 66px;color:#dfe6f5;
  background:radial-gradient(circle at 50% 0%, rgba(70,104,190,.32), transparent 58%),
  linear-gradient(180deg,#050912 0%,#0b1430 55%,#050912 100%)}
.sheet{position:relative;max-width:700px;margin:0 auto;padding:46px 40px 42px;
  background:rgba(255,255,255,.03);border:1px solid rgba(120,156,232,.24);border-radius:10px}
.stars{position:absolute;inset:0;overflow:hidden;border-radius:10px;pointer-events:none}
.stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.8;
  box-shadow:40px 60px 0 rgba(255,255,255,.7),120px 20px 0 rgba(180,220,255,.6),
  220px 120px 0 rgba(255,255,255,.5),300px 40px 0 rgba(200,230,255,.7),
  90px 200px 0 rgba(255,255,255,.45),260px 260px 0 rgba(180,220,255,.5),
  360px 180px 0 rgba(255,255,255,.4),180px 320px 0 rgba(200,230,255,.55)}
.stars i:nth-child(1){left:20px;top:30px}
.stars i:nth-child(2){left:150px;top:140px;opacity:.5}
.eyebrow{font-size:12.5px;letter-spacing:.4em;color:#8fa4d8;margin:0 0 18px}
h1{font-size:clamp(34px,8vw,56px);font-weight:600;letter-spacing:.1em;margin:0 0 14px;color:#f0f4ff}
.subtitle{font-size:clamp(13px,2.5vw,16px);letter-spacing:.14em;color:#9fb2e0;margin:0 0 34px}
.target{display:flex;align-items:center;gap:14px;margin:0 0 30px}
.orbit{width:64px;height:64px;border-radius:50%;flex:none;
  background:radial-gradient(circle at 50% 50%, rgba(255,255,255,.9), rgba(120,156,232,.55) 40%, transparent 68%);
  box-shadow:0 0 30px rgba(120,156,232,.6)}
.target p{margin:0;font-size:14px;letter-spacing:.2em;color:#b9c8ee}
.cover{padding:8px;margin:0 0 30px;background:rgba(120,156,232,.08);border:1px solid rgba(120,156,232,.3)}
.body{font-size:15.5px;line-height:2.1;color:#c6d2ee;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.tips{margin:32px 0 0;padding:22px 24px;border-radius:8px;background:rgba(120,156,232,.1);
  border:1px solid rgba(120,156,232,.28)}
.tips-list{margin:0;gap:6px}
.tips-list li{font-size:14.5px;line-height:2;color:#cfd9f2}
.stat{border-color:rgba(120,156,232,.28);background:rgba(120,156,232,.1)}
footer{margin-top:32px;font-size:12px;letter-spacing:.26em;color:#7b8cbb}
@media (max-width:640px){.sheet{padding:32px 20px 28px}}
`;

  const body = `
<div class="sky"><div class="sheet">
  <div class="stars"><i></i><i></i></div>
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="target"><div class="orbit"></div><p>${esc(data.object)}</p></div>
  <div class="cover">${imageSlot(data.cover, { alt: '星野', tone: 'ink', ratio: '16 / 9' })}</div>
  <div class="body">${textLines(data.body)}</div>
  ${statGrid(data.stats)}
  <div class="tips">${textList(data.tips, { className: 'tips-list' })}</div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '星空观测', fontStack: SANS, css, body });
}

export default {
  id: 'astronomy-night',
  name: '星空观测',
  description: '深空黑底与星点光晕，适合天文观测、夜间讲座与科普夜读。',
  fields,
  render,
};
