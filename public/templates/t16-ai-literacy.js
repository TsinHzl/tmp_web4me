import { esc, textLines, imageSlot, textList, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '信息课 · AI 素养' },
  { id: 'title', label: '主标题', type: 'text', default: '它会一本正经地胡说' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '大模型的输出，需要你来复核' },
  { id: 'cover', label: '配图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '语言模型的工作方式是根据上文预测下一个词，它优化的目标是「像真的」，而不是「是真的」。' },
  {
    id: 'rules',
    label: '三条规则',
    type: 'list',
    default: ['让它给出来源，而不是结论', '关键数字自己查一遍', '涉及他人信息的内容一律不喂给它'],
  },
  { id: 'footer', label: '落款', type: 'text', default: '信息技术组 · AI 素养单元' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.neon{min-height:100vh;padding:66px 24px 62px;color:#e6e2ff;
  background:radial-gradient(circle at 78% 6%, rgba(150,90,255,.34), transparent 52%),
  radial-gradient(circle at 10% 82%, rgba(52,180,255,.24), transparent 50%),
  linear-gradient(170deg,#0a0616 0%,#150b2c 52%,#08050f 100%)}
.wrap{max-width:720px;margin:0 auto;padding:44px 38px 40px;border-radius:14px;
  background:linear-gradient(160deg, rgba(255,255,255,.07), rgba(255,255,255,.02));
  border:1px solid rgba(160,120,255,.32);box-shadow:0 0 60px rgba(120,70,220,.25)}
.eyebrow{font-size:12.5px;letter-spacing:.36em;color:#a98bff;margin:0 0 18px}
h1{font-size:clamp(28px,6.2vw,46px);font-weight:700;line-height:1.22;letter-spacing:.02em;margin:0 0 12px;
  background:linear-gradient(90deg,#c9a4ff,#6fd3ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.subtitle{font-size:clamp(13px,2.5vw,15.5px);letter-spacing:.1em;color:#a99ecb;margin:0 0 32px}
.cover{padding:9px;margin:0 0 30px;background:rgba(160,120,255,.1);border:1px solid rgba(160,120,255,.3);border-radius:8px}
.body{font-size:15.5px;line-height:2.05;color:#cfc7e8;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.rules{margin:30px 0 0;padding:22px 24px;border-radius:10px;background:rgba(111,211,255,.08);
  border:1px solid rgba(111,211,255,.28)}
.rules-list{margin:0;gap:8px}
.rules-list li{font-size:14.5px;line-height:2.1;color:#c6e6ff}
.flow{display:flex;align-items:center;gap:8px;margin:0 0 28px;font-size:12px;letter-spacing:.14em;color:#9d8cc7}
.flow span{flex:1;height:3px;border-radius:2px;background:linear-gradient(90deg,#a98bff,#6fd3ff)}
footer{margin-top:30px;font-size:12px;letter-spacing:.26em;color:#8b7fb0}
@media (max-width:640px){.wrap{padding:30px 20px 26px}}
`;

  const body = `
<div class="neon"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="flow"><span></span><span></span><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: 'AI 配图', tone: 'ink', ratio: '16 / 9' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="rules">${textList(data.rules, { className: 'rules-list' })}</div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || 'AI 素养', fontStack: SANS, css, body });
}

export default {
  id: 'ai-literacy',
  name: 'AI 素养',
  description: '紫蓝霓虹渐变玻璃卡，适合人工智能、信息安全与科技伦理主题。',
  fields,
  render,
};
