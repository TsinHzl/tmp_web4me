import { esc, textLines, imageSlot, statGrid, themeClass, page, SANS, IMAGE_CSS, STAT_CSS } from './shared.js';

const fields = [
  { id: 'eyebrow', label: '眉题', type: 'text', default: '校园篮球联赛 · 决赛' },
  { id: 'title', label: '主标题', type: 'text', default: '第四节' },
  { id: 'teams', label: '对阵', type: 'text', default: '高三（2）vs 高二（5）' },
  { id: 'cover', label: '现场照片', type: 'image', default: '' },
  {
    id: 'stats',
    label: '计时板',
    type: 'stats',
    default: [
      { value: '42s', label: '剩余时间' },
      { value: '3', label: '落后分差' },
      { value: 'Q4', label: '第四节' },
    ],
  },
  {
    id: 'theme',
    label: '灯光',
    type: 'theme',
    default: 'violet',
    options: [{ value: 'violet', label: '紫霓虹' }, { value: 'cyan', label: '青霓虹' }],
  },
  { id: 'body', label: '正文', type: 'text', default: '还剩 42 秒，落后 3 分。暂停回来，球权在我们这边。' },
  { id: 'time', label: '时间', type: 'text', default: '12 月 5 日 18:30' },
  { id: 'place', label: '地点', type: 'text', default: '体育馆 · 主场' },
  { id: 'footer', label: '落款', type: 'text', default: '体育组 · 篮球联赛' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${STAT_CSS}
.court{min-height:100vh;padding:64px 24px 60px;color:#f2e9ff;
  background:radial-gradient(circle at 50% 104%, rgba(150,80,255,.42), transparent 56%),
  radial-gradient(circle at 12% 6%, rgba(255,90,180,.24), transparent 48%),
  linear-gradient(170deg,#0b0716 0%,#170c2e 52%,#08050f 100%)}
.wrap{max-width:720px;margin:0 auto;padding:40px 36px 34px;border-radius:14px;
  background:rgba(255,255,255,.045);border:1px solid rgba(180,120,255,.34);
  box-shadow:0 0 70px rgba(130,60,220,.32)}
.eyebrow{font-size:12.5px;letter-spacing:.34em;color:#c79bff;margin:0 0 18px}
h1{font-size:clamp(44px,11vw,86px);font-weight:800;line-height:.92;letter-spacing:-.03em;margin:0 0 12px;
  background:linear-gradient(100deg,#ffd66e,#ff5ab4 60%,#a56bff);-webkit-background-clip:text;
  background-clip:text;color:transparent}
.teams{font-size:clamp(14px,3vw,19px);font-weight:700;letter-spacing:.12em;color:#e6d4ff;margin:0 0 28px}
.court-line{height:52px;margin:0 0 28px;border-radius:6px;border:1px solid rgba(180,120,255,.4);
  background:radial-gradient(circle at 50% 50%, rgba(255,214,110,.28), transparent 62%)}
.cover{padding:9px;margin:0 0 26px;background:rgba(180,120,255,.08);border:1px solid rgba(180,120,255,.34);border-radius:8px}
.body{font-size:15.5px;line-height:2.05;color:#d9cbf0;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.when{display:flex;flex-wrap:wrap;gap:22px;margin:28px 0 0;padding:18px 20px;border-radius:10px;
  background:rgba(255,90,180,.1);border:1px solid rgba(255,90,180,.3);font-size:14px;color:#ffd0ea;
  letter-spacing:.1em}
.stat{border-color:rgba(180,120,255,.34);background:rgba(180,120,255,.1)}
.theme-cyan{background:
  radial-gradient(circle at 50% 104%, rgba(60,200,255,.38), transparent 56%),
  radial-gradient(circle at 12% 6%, rgba(120,255,220,.22), transparent 48%),
  linear-gradient(170deg,#05121a 0%,#0a2430 52%,#040d12 100%)}
.theme-cyan h1{background-image:linear-gradient(100deg,#8affd0,#59e5ff 58%,#7fa8ff)}
.theme-cyan .wrap{border-color:rgba(90,220,255,.36);box-shadow:0 0 70px rgba(50,180,220,.32)}
.theme-cyan .stat{border-color:rgba(90,220,255,.4);background:rgba(90,220,255,.1)}
footer{margin-top:28px;font-size:12px;letter-spacing:.26em;color:#9c7fc4}
@media (max-width:640px){.wrap{padding:28px 20px 24px}}
`;

  const body = `
<div class="court ${themeClass(data.theme)}"><div class="wrap">
  <p class="eyebrow">${esc(data.eyebrow)}</p>
  <h1>${esc(data.title)}</h1>
  <p class="teams">${esc(data.teams)}</p>
  <div class="court-line"></div>
  ${statGrid(data.stats)}
  <div class="cover">${imageSlot(data.cover, { alt: '比赛现场', tone: 'ink', ratio: '21 / 10' })}</div>
  <div class="body">${textLines(data.body)}</div>
  <div class="when"><span>${esc(data.time)}</span><span>${esc(data.place)}</span></div>
  <footer>${esc(data.footer)}</footer>
</div></div>`;

  return page({ title: data.title || '篮球决赛', fontStack: SANS, css, body });
}

export default {
  id: 'basketball-final',
  name: '篮球决赛',
  description: '深紫霓虹与发光文字，适合篮球、街球与决赛海报。',
  fields,
  render,
};
