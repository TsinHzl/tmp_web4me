import {
  esc, textLines, imageSlot, textList, quoteBlock, themeClass, page,
  SANS, IMAGE_CSS, LIST_CSS, QUOTE_CSS,
} from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '宿舍文化节 · 第 8 届' },
  { id: 'title', label: '主标题', type: 'text', default: '四平米，四个人' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '把墙上的便利贴拼起来，就是我们这一年的样子' },
  { id: 'cover', label: '宿舍照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '文化节不评比装修，只看谁能在门上写出一句话，让路过的人笑一下。' },
  { id: 'items', label: '活动清单', type: 'list', default: ['门牌设计', '收纳改造', '深夜电台', '楼栋合宿'] },
  {
    id: 'theme',
    label: '配色',
    type: 'theme',
    default: 'warm',
    options: [{ value: 'warm', label: '暖黄' }, { value: 'night', label: '夜蓝' }, { value: 'mint', label: '薄荷' }],
  },
  { id: 'quote', label: '一句留言', type: 'quote', default: { text: '灯 23:00 熄，话不限时。', cite: '404 室' } },
  { id: 'contact', label: '报名方式', type: 'text', default: '宿舍长群接龙，10 月 18 日截止' },
  { id: 'footer', label: '落款', type: 'text', default: '宿管会 · 生活部' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
${QUOTE_CSS}
.board{min-height:100vh;background:#f5efe4;color:#2b2721;padding:64px 24px 60px;
  background-image:radial-gradient(circle at 84% 10%, rgba(214,120,96,.16), transparent 46%),
  radial-gradient(circle at 8% 84%, rgba(96,140,190,.14), transparent 46%)}
.scrap{max-width:720px;margin:0 auto;position:relative}
.note{position:absolute;padding:14px 16px;font-size:12.5px;line-height:1.7;color:#4a4136;
  background:#fff6bb;box-shadow:2px 4px 12px rgba(80,64,40,.18)}
.note:nth-of-type(1){right:-6px;top:-14px;transform:rotate(4deg);background:#ffd9d2}
.note:nth-of-type(2){left:-10px;top:120px;transform:rotate(-5deg);background:#d9e9ff}
.sheet{background:#fffdf7;padding:44px 38px 36px;border:1px solid rgba(120,100,72,.24);
  box-shadow:0 20px 44px rgba(80,64,40,.14)}
.tape{position:absolute;left:50%;top:-14px;transform:translateX(-50%) rotate(-2deg);
  width:120px;height:28px;background:rgba(214,190,140,.55);border:1px solid rgba(160,136,90,.4)}
.eyebrow{font-size:12.5px;letter-spacing:.3em;color:#b06a4c;margin:0 0 16px}
h1{font-size:clamp(30px,6.8vw,48px);font-weight:800;letter-spacing:.02em;margin:0 0 12px;color:#2b2721}
.subtitle{font-size:clamp(13px,2.5vw,15.5px);line-height:1.85;color:#6b5f4e;margin:0 0 28px}
.cover{padding:10px;background:#fff;border:1px solid rgba(120,100,72,.22);margin:0 0 26px;
  transform:rotate(-1deg);box-shadow:0 8px 20px rgba(80,64,40,.12)}
.body{font-size:15.5px;line-height:2.05;color:#3b342a;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:26px 0 0}
.chips li{padding:7px 14px;border-radius:3px;background:#f1e7d2;border:1px dashed rgba(150,120,80,.5);
  font-size:13px;color:#6b5a3e}
.chips li::before{display:none}
.theme-night{background:#e8edf5;
  background-image:radial-gradient(circle at 84% 10%, rgba(96,120,190,.18), transparent 46%),
  radial-gradient(circle at 8% 84%, rgba(110,110,160,.14), transparent 46%)}
.theme-night .sheet{background:#f7f9fd}
.theme-night .note:nth-of-type(1){background:#d7e2f6}
.theme-night .note:nth-of-type(2){background:#e3e9f4}
.theme-mint{background:#e9f4ee;
  background-image:radial-gradient(circle at 84% 10%, rgba(90,170,140,.2), transparent 46%),
  radial-gradient(circle at 8% 84%, rgba(120,180,150,.14), transparent 46%)}
.theme-mint .sheet{background:#f7fcf9}
.theme-mint .note:nth-of-type(1){background:#d6ecdf}
.theme-mint .note:nth-of-type(2){background:#e0f0e8}
.contact{margin:22px 0 0;font-size:13.5px;color:#b06a4c;letter-spacing:.06em}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#8a7c66}
@media (max-width:640px){.sheet{padding:32px 20px 26px}.note{display:none}}
`;

  const body = `
<div class="board ${themeClass(data.theme)}"><div class="scrap">
  <div class="note">灯 23:00 熄<br>话不限时</div>
  <div class="note">404 室<br>热水壶已阵亡</div>
  <div class="sheet">
    <div class="tape"></div>
    <p class="eyebrow">${esc(data.eyebrow)}</p>
    <h1>${esc(data.title)}</h1>
    <p class="subtitle">${esc(data.subtitle)}</p>
    <div class="cover">${imageSlot(data.cover, { alt: '宿舍合影', tone: 'bronze', ratio: '16 / 10' })}</div>
    <div class="body">${textLines(data.body)}</div>
    ${textList(data.items, { className: 'chips' })}
    ${quoteBlock(data.quote)}
    <p class="contact">${esc(data.contact)}</p>
    <footer>${esc(data.footer)}</footer>
  </div>
</div></div>`;

  return page({ title: data.title || '宿舍文化节', fontStack: SANS, css, body });
}

export default {
  id: 'dorm-culture',
  name: '宿舍文化节',
  description: '手账拼贴与便利贴胶带，适合宿舍文化节、班级活动与生活记录。',
  fields,
  render,
};
