import t01 from './t01-sanxingdui-mask.js';
import t02 from './t02-sanxingdui-light.js';
import t03 from './t03-exhibition-invite.js';
import t04 from './t04-event-signup.js';
import t05 from './t05-relic-profile.js';
import t06 from './t06-timeline.js';
import t07 from './t07-lecture.js';
import t08 from './t08-campus-culture.js';
import t09 from './t09-festival-poster.js';
import t10 from './t10-culture-generic.js';
import t11 from './t11-sanxingdui-site.js';
import t12 from './t12-exhibition-site.js';

/**
 * 模板注册表。新增模板：新建模块文件后在此数组追加一项。
 * 本文件同时被浏览器与服务端导入，顶层不得访问 DOM。
 */
export const templates = [t01, t02, t03, t04, t05, t06, t07, t08, t09, t10, t11, t12];

export function findTemplate(id) {
  return templates.find((tpl) => tpl.id === id) ?? null;
}