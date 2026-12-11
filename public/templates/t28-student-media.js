import { esc, textLines, imageSlot, textList, page, SERIF, SANS, IMAGE_CSS, LIST_CSS } from './shared.js';

const fields = [
  { id: 'masthead', label: '报头', type: 'text', default: '学生媒体中心' },
  { id: 'issue', label: '期号', type: 'text', default: '第 42 期 · 校园版' },
  { id: 'headline', label: '头条标题', type: 'text', default: '食堂后厨的一天' },
  { id: 'lead', label: '导语', type: 'text', default: '凌晨四点，后厨的第一盏灯亮了。我们跟着采购车，记录了这里最忙碌的五个小时。' },
  { id: 'cover', label: '头版照片', type: 'image', default: '' },
  { id: 'story', label: '正文', type: 'text', default: '所有食材在六点半前完成验收，蔬菜要过三道水，肉类分箱存放。厨师长说，这里最怕的不是检查，是剩下。' },
  {
    id: 'toc',
    label: '侧栏 · 本期还有',
    type: 'list',
    default: ['图书馆延长开放时间', '校运会筹备进度', '学生议案答复'],
  },
  { id: 'footer', label: '落款', type: 'text', default: '学生记者团 · 编辑部' },
];

function render(data) {
  const css = `
${IMAGE_CSS}
${LIST_CSS}
.paper{min-height:100vh;background:#f2f0ea;color:#15140f;padding:44px 20px 56px}
.sheet{max-width:840px;margin:0 auto;background:#fffefb;border:1px solid #15140f;padding:26px 28px 22px}
.masthead{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:10px;
  border-bottom:3px solid #15140f}
.masthead h1{font-family:${SERIF};font-size:clamp(26px,5.6vw,44px);font-weight:700;letter-spacing:-.01em;margin:0}
.masthead p{margin:0;font-size:12px;letter-spacing:.2em;color:#5c574c}
.headline{font-family:${SERIF};font-size:clamp(30px,7vw,54px);font-weight:700;line-height:1.1;
  letter-spacing:-.02em;margin:22px 0 12px;max-width:16em}
.lead{font-size:15.5px;line-height:1.85;color:#3d3a31;margin:0 0 20px;max-width:34em;
  border-bottom:1px solid #c9c5b8;padding-bottom:18px}
.cover{margin:0 0 8px}
.cover figcaption,.cover .caption{display:block}
.caption{font-size:11.5px;letter-spacing:.12em;color:#6b665a;margin:0 0 18px;padding-top:6px;
  border-top:1px solid #15140f}
.columns{display:grid;grid-template-columns:1.8fr 1fr;gap:26px;border-top:1px solid #15140f;padding-top:18px}
.body{font-size:15px;line-height:1.95;color:#1e1c16;text-align:justify}
.body p{margin:0 0 12px;text-indent:2em}
.side{padding-left:22px;border-left:1px solid #15140f}
.side h2{font-size:12px;letter-spacing:.3em;margin:0 0 12px;color:#5c574c}
.side-list{margin:0;gap:6px}
.side-list li{font-size:13px;line-height:1.95;color:#2b2822}
footer{margin-top:22px;padding-top:12px;border-top:1px solid #15140f;display:flex;
  justify-content:space-between;font-size:11.5px;letter-spacing:.2em;color:#5c574c}
@media (max-width:720px){.columns{grid-template-columns:1fr}.side{padding-left:0;border-left:0;
  border-top:1px solid #15140f;padding-top:16px}}
`;

  const body = `
<div class="paper"><div class="sheet">
  <div class="masthead">
    <h1>${esc(data.masthead)}</h1>
    <p>${esc(data.issue)}</p>
  </div>
  <h2 class="headline">${esc(data.headline)}</h2>
  <p class="lead">${esc(data.lead)}</p>
  ${imageSlot(data.cover, { alt: '头版照片', tone: 'ink', ratio: '21 / 9' })}
  <div class="caption">图：学生记者团 摄 · 报头与正文均可替换</div>
  <div class="columns">
    <div class="body">${textLines(data.story)}</div>
    <div class="side">
      <h2>本期内容</h2>
      ${textList(data.toc, { className: 'side-list' })}
    </div>
  </div>
  <footer><span>${esc(data.footer)}</span><span>校园版</span></footer>
</div></div>`;

  return page({ title: data.headline || '学生媒体中心', fontStack: SANS, css, body });
}

export default {
  id: 'student-media',
  name: '学生媒体中心',
  description: '报纸分栏与黑白报头，适合校刊、学生记者团与新闻专题。',
  fields,
  render,
};
