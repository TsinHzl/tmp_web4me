import { esc, textLines, imageSlot, page, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'school', label: '学校名称', type: 'text', default: '成都第七中学' },
  { id: 'title', label: '专栏标题', type: 'text', default: '校园文化节' },
  { id: 'subtitle', label: '主题口号', type: 'text', default: '让传统在青春里生长' },
  { id: 'cover', label: '主视觉', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '本届文化节设置古蜀文明展区、非遗手作工坊与诗词雅集三大板块，同学们将以班级为单位完成主题布展。' },
  { id: 'date', label: '举办时间', type: 'text', default: '12 月 20 日—12 月 24 日' },
  { id: 'place', label: '举办地点', type: 'text', default: '校体育馆 · 文化长廊' },
  { id: 'slogan', label: '结束语', type: 'text', default: '一校一展，逐光而行' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:#fdfcf9;color:#232323;padding:0}
.banner{padding:22px 26px;background:linear-gradient(100deg,#1f3d34,#2e6b55);
  color:#e9f5ee;font-size:13px;letter-spacing:.26em}
.hero{padding:44px 26px 34px;background:
  radial-gradient(600px 260px at 88% 0%, rgba(46,107,85,.1), transparent 60%),
  #fdfcf9}
.wrap{max-width:740px;margin:0 auto;padding:0 20px}
h1{font-size:clamp(28px,6.4vw,46px);margin:0 0 12px;font-weight:800;letter-spacing:.04em;
  color:#1b3a2f;line-height:1.2}
h1::after{content:"";display:block;width:64px;height:5px;margin-top:18px;border-radius:3px;
  background:linear-gradient(90deg,#2e6b55,#c9a227)}
.subtitle{font-size:clamp(14px,2.8vw,18px);color:#5f6f66;margin:0;letter-spacing:.14em}
.cover-wrap{margin:34px 0 0}
.cover{border-radius:8px;overflow:hidden;box-shadow:0 20px 50px rgba(31,61,52,.18)}
.main{padding:38px 0 50px}
.body{font-size:16px;line-height:2;color:#3d4642;margin:0 0 30px}
.body p{margin:0 0 12px}
.meta{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 34px}
.chip{display:inline-flex;align-items:center;gap:10px;padding:11px 18px;border-radius:999px;
  background:#f1f6f3;border:1px solid #dfeae4;font-size:14px;color:#2e6b55}
.chip b{font-weight:600;letter-spacing:.06em;color:#1b3a2f}
.slogan{padding:22px;text-align:center;border-radius:8px;font-size:clamp(15px,3vw,19px);
  letter-spacing:.24em;color:#2e6b55;background:
  repeating-linear-gradient(45deg,rgba(46,107,85,.05) 0 10px,transparent 10px 20px)}
@media (max-width:520px){.banner{padding:18px 16px}.hero{padding:32px 0 24px}}
`;
  const body = `
<div class="banner">${esc(data.school)}</div>
<div class="hero">
  <div class="wrap">
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover-wrap"><div class="cover">${imageSlot(data.cover, { alt: '校园文化节主视觉', tone: 'jade', ratio: '16 / 9' })}</div></div>
  </div>
</div>
<div class="main">
  <div class="wrap">
    <div class="body">${textLines(data.body)}</div>
    <div class="meta">
      <span class="chip"><b>时间</b>${esc(data.date)}</span>
      <span class="chip"><b>地点</b>${esc(data.place)}</span>
    </div>
    <div class="slogan">${esc(data.slogan)}</div>
  </div>
</div>`;
  return page({ title: data.title || '校园文化', fontStack: SANS, css, body });
}

export default {
  id: 'campus-culture',
  name: '校园文化专栏',
  description: '清朗青绿的教育风格，适合校园活动与文化节宣传。',
  fields,
  render,
};