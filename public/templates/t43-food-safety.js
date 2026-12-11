import { esc, textLines, imageSlot, statGrid, textList, page, SANS, IMAGE_CSS, STAT_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '食品安全周 · 校园食堂' },
  { id: 'title', label: '主标题', type: 'text', default: '看得见的后厨' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '从进货到留样，每一环都有记录' },
  { id: 'cover', label: '后厨照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '食堂每天留样 48 小时，每份不少于 125 克。食材验收、加工、消毒的时间与经手人都写在台账上。' },
  {
    id: 'stats',
    label: '数据看板',
    type: 'stats',
    default: [
      { value: '48h', label: '留样时长' },
      { value: '125g', label: '每餐留样量' },
      { value: '70℃', label: '中心温度' },
    ],
  },
  {
    id: 'tabs',
    label: '三条准则',
    type: 'list',
    default: ['生熟分开：砧板与刀具按颜色区分', '烧熟煮透：中心温度不低于 70℃', '留样备查：每餐每菜留样 48 小时'],
  },
  { id: 'contact', label: '反馈渠道', type: 'text', default: '食堂门口意见箱 · 每周三下午开放接待' },
  { id: 'footer', label: '落款', type: 'text', default: '后勤服务中心 · 食品安全小组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${STAT_CSS}
${LIST_CSS}
.fresh{min-height:100vh;background:#f2fbf5;color:#143326;padding:64px 24px 60px;
  background-image:radial-gradient(circle at 86% 6%, rgba(90,200,140,.22), transparent 46%)}
.wrap{max-width:720px;margin:0 auto;padding:40px 34px 32px;background:#fff;border-radius:18px;
  border:1px solid rgba(40,150,100,.22);box-shadow:0 20px 44px rgba(30,120,80,.12)}
.eyebrow{font-size:12.5px;letter-spacing:.32em;color:#2ba06a;margin:0 0 16px}
h1{font-size:clamp(30px,6.8vw,50px);font-weight:700;letter-spacing:.01em;margin:0 0 12px;color:#0f4a34}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.85;color:#5c8a75;margin:0 0 28px}
.checks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 28px}
.checks span{aspect-ratio:1.6;border-radius:10px;background:#eaf9f0;position:relative;
  border:1px solid rgba(40,150,100,.24)}
.checks span::after{content:"";position:absolute;left:50%;top:50%;width:22px;height:12px;
  border-left:3px solid #2ba06a;border-bottom:3px solid #2ba06a;transform:translate(-50%,-60%) rotate(-45deg)}
.cover{padding:9px;background:#f4fdf7;border:1px solid rgba(40,150,100,.22);border-radius:10px;margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#28493b;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.tabs{margin:26px 0 0;padding:20px 22px;border-radius:12px;background:#f2fbf5;
  border:1px solid rgba(40,150,100,.24)}
.tabs-list{margin:0;gap:6px}
.tabs-list li{font-size:14px;line-height:2.1;color:#2b5745}
.stat{border-color:rgba(40,150,100,.2);background:#f4fdf8}
.stat b{color:#0f4a34}
.contact{margin:18px 0 0;font-size:13.5px;color:#2ba06a;letter-spacing:.06em}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#5c8a75}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="fresh"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="checks"><span></span><span></span><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '后厨', tone: 'jade', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  ${statGrid(data.stats)}
  <div class="tabs">${textList(data.tabs, { className: 'tabs-list' })}</div>
  <p class="contact">${esc(data.contact)}</p>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '食品安全', fontStack: SANS, css, body });
}

export default {
  id: 'food-safety',
  name: '食品安全',
  description: '清新绿白与勾选图标，适合食品安全、健康饮食与食堂公示。',
  fields,
  render,
};
