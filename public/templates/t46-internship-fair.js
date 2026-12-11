import { esc, textLines, imageSlot, page, SANS, IMAGE_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '实习双选会 · 校企合作' },
  { id: 'title', label: '主标题', type: 'text', default: '第一次面试' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '28 家企业，142 个实习岗位' },
  { id: 'cover', label: '现场照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '带上两样东西就够了：一份能讲清做了什么的作品说明，一张写清楚联系方式的简历。' },
  { id: 'companies', label: '参会企业', type: 'text', default: '智能制造　6 家\n数字媒体　9 家\n商贸物流　7 家\n公共服务　6 家' },
  { id: 'time', label: '时间', type: 'text', default: '5 月 16 日 13:00—17:00' },
  { id: 'place', label: '地点', type: 'text', default: '学生活动中心 · 一层大厅' },
  { id: 'footer', label: '落款', type: 'text', default: '就业指导中心' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
.page{min-height:100vh;background:#f4f7fb;color:#0f2138;padding:62px 24px 60px}
.wrap{max-width:740px;margin:0 auto;padding:42px 36px 34px;background:#fff;border-radius:10px;
  border-top:5px solid #0e4a8a;box-shadow:0 20px 44px rgba(14,74,138,.12)}
.eyebrow{font-size:12.5px;letter-spacing:.3em;color:#0e4a8a;margin:0 0 16px}
h1{font-size:clamp(32px,7.4vw,54px);font-weight:700;letter-spacing:.01em;margin:0 0 12px;color:#0b2c50}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#5b7391;margin:0 0 28px}
.stat{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(14,74,138,.18);
  border:1px solid rgba(14,74,138,.18);margin:0 0 28px}
.stat div{padding:16px 14px;background:#fff;text-align:center}
.stat b{display:block;font-size:22px;color:#0e4a8a;margin-bottom:4px}
.stat span{font-size:12px;letter-spacing:.14em;color:#6d84a0}
.cover{padding:8px;background:#f6f9fc;border:1px solid rgba(14,74,138,.18);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#233a53;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.companies{margin:26px 0 0;padding:20px 22px;background:#f4f7fb;border-left:3px solid #0e4a8a}
.companies pre{margin:0;font-family:${SANS};font-size:14px;line-height:2.1;color:#294a6b;white-space:pre-wrap}
.when{display:flex;flex-wrap:wrap;gap:22px;margin:20px 0 0;font-size:14px;color:#0e4a8a;letter-spacing:.1em}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#6d84a0}
@media (max-width:640px){.wrap{padding:28px 20px 24px}.stat b{font-size:18px}}
`;

  const body = `
<div class="page"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="stat">
    <div><b>28</b><span>参会企业</span></div>
    <div><b>142</b><span>实习岗位</span></div>
    <div><b>17:00</b><span>结束时间</span></div>
  </div>
  <div class="cover">${imageSlot(data.cover, { alt: '双选会现场', tone: 'cloud', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="companies"><pre>${esc(data.companies)}</pre></div>
  <div class="when"><span>${esc(data.time)}</span><span>${esc(data.place)}</span></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '实习双选会', fontStack: SANS, css, body });
}

export default {
  id: 'internship-fair',
  name: '实习双选会',
  description: '商务蓝数据条与规整卡片，适合招聘会、双选会与企业宣讲。',
  fields,
  render,
};
