import { esc, textLines, imageSlot, textList, themeClass, page, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '心理健康月 · 学生发展中心' },
  { id: 'title', label: '主标题', type: 'text', default: '你可以先不做' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '累的时候，把这句话读一遍' },
  { id: 'cover', label: '配图', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '心理健康不是一直开心，是能分辨自己现在是什么状态，并且知道可以找谁说话。' },
  {
    id: 'channels',
    label: '求助渠道',
    type: 'list',
    default: ['心理老师办公室　周一至周五 12:30—13:30', '心理热线　400-161-9995', '树洞信箱　教学楼一层西侧'],
  },
  {
    id: 'theme',
    label: '配色',
    type: 'theme',
    default: 'sage',
    options: [{ value: 'sage', label: '鼠尾草' }, { value: 'sand', label: '暖沙' }],
  },
  { id: 'footer', label: '落款', type: 'text', default: '学生发展中心 · 心理健康组' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.care{min-height:100vh;background:#eef1ea;color:#2c3530;padding:68px 24px 64px;
  background-image:radial-gradient(circle at 84% 8%, rgba(140,168,150,.34), transparent 48%),
  radial-gradient(circle at 6% 90%, rgba(186,170,150,.3), transparent 46%)}
.wrap{max-width:700px;margin:0 auto;padding:44px 38px 36px;background:#f8faf6;border-radius:20px;
  box-shadow:0 22px 48px rgba(70,90,80,.14)}
.eyebrow{font-size:12.5px;letter-spacing:.3em;color:#7d9588;margin:0 0 18px}
h1{font-size:clamp(30px,6.6vw,48px);font-weight:600;letter-spacing:.02em;line-height:1.24;
  margin:0 0 12px;color:#33443c}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.85;color:#748b80;margin:0 0 30px}
.breath{display:flex;align-items:center;gap:12px;margin:0 0 28px}
.breath span{height:2px;flex:1;background:rgba(125,149,136,.35)}
.breath i{width:44px;height:44px;border-radius:50%;flex:none;
  background:radial-gradient(circle at 40% 36%, rgba(255,255,255,.9), rgba(140,168,150,.65) 70%)}
.cover{padding:10px;background:#fff;border-radius:12px;margin:0 0 28px;
  box-shadow:0 12px 28px rgba(70,90,80,.1)}
.body{font-size:15.5px;line-height:2.1;color:#3d4d45;text-align:justify}
.body p{margin:0 0 14px;text-indent:2em}
.channels{margin:28px 0 0;padding:22px 24px;border-radius:14px;background:#eaf0e9;
  border:1px solid rgba(125,149,136,.32)}
.channels-list{margin:0;gap:6px}
.channels-list li{font-size:14px;line-height:2.2;color:#41544a}
.theme-sand{background:#f3ede4;
  background-image:radial-gradient(circle at 84% 8%, rgba(190,160,120,.32), transparent 48%),
  radial-gradient(circle at 6% 90%, rgba(200,170,140,.28), transparent 46%)}
.theme-sand .wrap{background:#fcf7ef}
.theme-sand .channels{background:#f2e8da;border-color:rgba(170,140,100,.32)}
footer{margin-top:28px;font-size:12px;letter-spacing:.24em;color:#8ba396}
@media (max-width:640px){.wrap{padding:30px 20px 26px}}
`;

  const body = `
<div class="care ${themeClass(data.theme)}"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="breath"><span></span><i></i><span></span></div>
  <div class="cover">${imageSlot(data.cover, { alt: '心理健康', tone: 'jade', ratio: '16 / 9' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="channels">${textList(data.channels, { className: 'channels-list' })}</div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '心理关怀', fontStack: SANS, css, body });
}

export default {
  id: 'mental-care',
  name: '心理关怀',
  description: '莫兰迪绿与柔和圆角，适合心理健康宣传、求助渠道与班会主题。',
  fields,
  render,
};
