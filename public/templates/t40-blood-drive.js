import { esc, textLines, imageSlot, statGrid, textList, page, SANS, IMAGE_CSS, STAT_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '无偿献血 · 校园专场' },
  { id: 'title', label: '主标题', type: 'text', default: '400 毫升' },
  { id: 'subtitle', label: '副标题', type: 'text', default: '一次献血，最多可以救三个人' },
  { id: 'cover', label: '现场照片', type: 'image', default: '' },
  { id: 'body', label: '正文', type: 'text', default: '献血车在教学楼前停两天。年满 18 周岁、体重 50 公斤以上、近一周没有感冒服药的同学可以参加。' },
  {
    id: 'stats',
    label: '数据看板',
    type: 'stats',
    default: [
      { value: '400ml', label: '单次献血量' },
      { value: '3 人', label: '最多可救助' },
      { value: '2 天', label: '校园专场' },
    ],
  },
  {
    id: 'notes',
    label: '注意事项',
    type: 'list',
    default: ['前一天不要熬夜，不要空腹', '献血后按压针眼 10 分钟', '当天避免剧烈运动'],
  },
  { id: 'time', label: '时间', type: 'text', default: '3 月 21—22 日 09:00—16:00' },
  { id: 'place', label: '地点', type: 'text', default: '教学楼前广场 · 献血车' },
  { id: 'footer', label: '落款', type: 'text', default: '校红十字会 · 医务室' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${STAT_CSS}
${LIST_CSS}
.page{min-height:100vh;background:#fffdfd;color:#1c1414;padding:64px 24px 60px}
.wrap{max-width:720px;margin:0 auto;padding:44px 38px 36px;background:#fff;
  border-top:8px solid #d92b2b;box-shadow:0 18px 44px rgba(150,30,30,.12)}
.eyebrow{font-size:12.5px;letter-spacing:.32em;color:#d92b2b;margin:0 0 16px}
h1{font-size:clamp(48px,12vw,92px);font-weight:800;line-height:.9;letter-spacing:-.04em;margin:0 0 12px;color:#d92b2b}
.subtitle{font-size:clamp(13.5px,2.6vw,16px);line-height:1.8;color:#7a5c5c;margin:0 0 28px;max-width:26em}
.drop{width:78px;height:78px;margin:0 0 26px;border-radius:50% 50% 50% 4px;transform:rotate(-45deg);
  background:radial-gradient(circle at 36% 32%, #ff6b6b, #c81f1f 72%)}
.cover{padding:8px;background:#fff8f8;border:1px solid rgba(217,43,43,.24);margin:0 0 26px}
.body{font-size:15.5px;line-height:2.05;color:#3d2626;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.notes{margin:26px 0 0;padding:20px 22px;background:#fff5f5;border-left:3px solid #d92b2b}
.notes-list{margin:0;gap:6px}
.notes-list li{font-size:14px;line-height:2.1;color:#4a2b2b}
.stat{border-color:rgba(217,43,43,.2);background:#fff7f7}
.stat b{color:#d92b2b}
.when{display:grid;gap:8px;margin:20px 0 0;font-size:14px;color:#8a5c5c;letter-spacing:.1em}
.when b{font-weight:400;color:#d92b2b;letter-spacing:.22em;margin-right:10px}
footer{margin-top:26px;font-size:12px;letter-spacing:.24em;color:#9a6a6a}
@media (max-width:640px){.wrap{padding:30px 20px 26px}}
`;

  const body = `
<div class="page"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="subtitle">${esc(data.subtitle)}</p>
  <div class="drop"></div>
  <div class="cover">${imageSlot(data.cover, { alt: '献血现场', tone: 'red', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  ${statGrid(data.stats)}
  <div class="notes">${textList(data.notes, { className: 'notes-list' })}</div>
  <div class="when">
    <div><b>时间</b>${esc(data.time)}</div>
    <div><b>地点</b>${esc(data.place)}</div>
  </div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '无偿献血', fontStack: SANS, css, body });
}

export default {
  id: 'blood-drive',
  name: '无偿献血',
  description: '红白极简与血滴符号，适合献血招募、健康公益与注意事项说明。',
  fields,
  render,
};
