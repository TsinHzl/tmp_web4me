import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园安全教育 · 第 2 单元' },
  { id: 'title', label: '主标题', type: 'text', default: '疏散演练' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '从教室到操场，全校用了 3 分 12 秒' },
  { id: 'cover', label: '演练照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '警报响起后不收拾书包，不乘电梯，弯腰低姿沿右手墙面向疏散通道移动。楼梯口由各班体委负责控制人流。' },
  {
    id: 'steps',
    label: '四个动作',
    type: 'list',
    default: ['听到警报立即停止一切活动', '用湿毛巾捂住口鼻，弯腰', '沿右侧墙面依次下楼', '到操场按班级列队清点人数'],
  },
  { id: 'route', label: '疏散路线', type: 'text', default: '东楼：东楼梯 → 东侧门 → 操场 A 区\n西楼：主楼梯 → 正门 → 操场 B 区' },
  { id: 'footer', label: '落款', type: 'text', default: '安全保卫处 · 校园安全教育' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.safety{min-height:100vh;background:#fffdf2;color:#1b1a12;padding:62px 24px 60px;
  background-image:repeating-linear-gradient(135deg, rgba(250,204,21,.16) 0 22px,
  rgba(27,26,18,.9) 22px 44px);background-size:100% 12px;background-repeat:no-repeat;
  background-position:0 0}
.wrap{max-width:740px;margin:0 auto;padding:40px 34px 32px;background:#fff;border:2px solid #1b1a12;
  border-radius:6px;box-shadow:0 18px 40px rgba(80,68,10,.16)}
.eyebrow{display:inline-block;padding:6px 14px;background:#1b1a12;color:#facc15;font-size:12px;
  letter-spacing:.24em;margin:0 0 18px;border-radius:3px}
h1{font-size:clamp(34px,8vw,60px);font-weight:900;line-height:.98;letter-spacing:-.02em;margin:0 0 12px;color:#1b1a12}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#6b6340;margin:0 0 28px;max-width:26em}
.cover{padding:8px;background:#fff;border:2px solid #1b1a12;margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#2e2c1c;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.steps{margin:26px 0 0;padding:20px 22px;background:#fefce8;border:2px solid #1b1a12;border-radius:4px}
.steps-list{margin:0;gap:6px}
.steps-list li{font-size:14px;line-height:2.1;color:#3a3720}
.route{margin:18px 0 0;padding:18px 20px;background:#1b1a12;color:#facc15;border-radius:4px}
.route pre{margin:0;font-family:${SANS};font-size:13.5px;line-height:2.05;white-space:pre-wrap}
footer{margin-top:24px;font-size:12px;letter-spacing:.24em;color:#6b6340}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="safety"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="cover">${imageSlot(data.cover, { alt: '演练现场', tone: 'gold', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="steps">${textList(data.steps, { className: 'steps-list' })}</div>
  <div class="route"><pre>${esc(data.route)}</pre></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '安全疏散演练', fontStack: SANS, css, body });
}

export default {
  id: 'safety-drill',
  name: '安全疏散演练',
  description: '黄黑警示条纹与硬边卡片，适合安全教育、疏散演练与应急须知。',
  fields,
  render,
};
