import { esc, textLines, imageSlot, page, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '地理 · 气候单元' },
  { id: 'title', label: '主标题', type: 'text', default: '每一年都更热一点' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '1850—2024 年全球平均气温距平' },
  { id: 'cover', label: '配图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '条纹从蓝到红，每一根是一年。左边大半段是蓝的，右边三十年几乎全是红的，而且红得越来越深。' },
  { id: 'facts', label: '关键数据', type: 'text', default: '1.55℃　2024 年相对工业化前升温\n10 个　有记录以来最热的年份里，前 10 名都在最近十年' },
  { id: 'footer', label: '落款', type: 'text', default: '地理组 · 气候变化专题' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:#fff6f1;color:#2b1a14;padding:64px 24px 60px;
  background-image:radial-gradient(circle at 82% 8%, rgba(214,72,32,.12), transparent 46%)}
.wrap{max-width:760px;margin:0 auto}
.eyebrow{font-size:12.5px;letter-spacing:.36em;color:#c2542c;margin:0 0 18px}
h1{font-size:clamp(30px,6.6vw,50px);font-weight:800;letter-spacing:-.01em;line-height:1.16;
  margin:0 0 14px;color:#8f2f10}
.subtitle{font-size:clamp(13px,2.5vw,15.5px);letter-spacing:.06em;color:#8a6350;margin:0 0 34px}
.stripes{display:flex;height:120px;margin:0 0 12px;border-radius:6px;overflow:hidden}
.stripes span{flex:1}
.stripes span:nth-child(1){background:#1d3f8f}
.stripes span:nth-child(2){background:#3560a8}
.stripes span:nth-child(3){background:#6d8fb8}
.stripes span:nth-child(4){background:#cfd6d0}
.stripes span:nth-child(5){background:#f0c88a}
.stripes span:nth-child(6){background:#e8964a}
.stripes span:nth-child(7){background:#d7561f}
.stripes span:nth-child(8){background:#a8220f}
.stripes span:nth-child(9){background:#6e0f06}
.axis{display:flex;justify-content:space-between;font-size:11.5px;letter-spacing:.18em;color:#a17a66;
  margin:0 0 34px;padding-top:8px;border-top:1px solid rgba(143,47,16,.2)}
.cover{padding:10px;background:#fff;border:1px solid rgba(143,47,16,.18);margin:0 0 28px;
  box-shadow:0 16px 36px rgba(143,47,16,.1)}
.body{font-size:16px;line-height:2.05;color:#43291f;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.facts{margin:32px 0 0;padding:22px 24px;border-radius:8px;background:#fff;
  border:1px solid rgba(143,47,16,.18)}
.facts pre{margin:0;font-family:${SANS};font-size:14.5px;line-height:2.1;color:#5a3524;white-space:pre-wrap}
footer{margin-top:34px;text-align:right;font-size:12px;letter-spacing:.26em;color:#a17a66}
@media (max-width:640px){.stripes{height:84px}}
`;

  const body = `
<div class="page"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="stripes"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
  <div class="axis"><span>1850</span><span>1900</span><span>1950</span><span>2000</span><span>2024</span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '气候配图', tone: 'gold', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="facts"><pre>${esc(data.facts)}</pre></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '气候变化', fontStack: SANS, css, body });
}

export default {
  id: 'climate-now',
  name: '气候变化',
  description: '暖色升温条带配数据面板，适合气候、环境与数据叙事主题。',
  fields,
  render,
};
