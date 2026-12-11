import t01 from './t01-ink-wash-poetry.js';
import t02 from './t02-papercut-craft.js';
import t03 from './t03-dunhuang-mural.js';
import t04 from './t04-bluewhite-porcelain.js';
import t05 from './t05-woodblock-print.js';
import t06 from './t06-tea-ritual.js';
import t07 from './t07-opera-mask.js';
import t08 from './t08-calligraphy-show.js';
import t09 from './t09-lantern-riddle.js';
import t10 from './t10-kunqu-stage.js';
import t11 from './t11-science-fair.js';
import t12 from './t12-astronomy-night.js';
import t13 from './t13-micro-lab.js';
import t14 from './t14-climate-now.js';
import t15 from './t15-space-mission.js';
import t16 from './t16-ai-literacy.js';
import t17 from './t17-math-beauty.js';
import t18 from './t18-geology-field.js';
import t19 from './t19-ocean-depth.js';
import t20 from './t20-energy-future.js';
import t21 from './t21-club-fair.js';
import t22 from './t22-campus-radio.js';
import t23 from './t23-debate-open.js';
import t24 from './t24-study-tour.js';
import t25 from './t25-library-week.js';
import t26 from './t26-dorm-culture.js';
import t27 from './t27-board-newspaper.js';
import t28 from './t28-student-media.js';
import t29 from './t29-graduation-season.js';
import t30 from './t30-new-semester.js';
import t31 from './t31-sports-meet.js';
import t32 from './t32-basketball-final.js';
import t33 from './t33-campus-marathon.js';
import t34 from './t34-football-league.js';
import t35 from './t35-swim-gala.js';
import t36 from './t36-chess-open.js';
import t37 from './t37-esports-cup.js';
import t38 from './t38-volunteer-day.js';
import t39 from './t39-safety-drill.js';
import t40 from './t40-blood-drive.js';
import t41 from './t41-mental-care.js';
import t42 from './t42-zero-waste.js';
import t43 from './t43-food-safety.js';
import t44 from './t44-career-path.js';
import t45 from './t45-dev-portfolio.js';
import t46 from './t46-internship-fair.js';
import t47 from './t47-photo-exhibit.js';
import t48 from './t48-film-week.js';
import t49 from './t49-zine-issue.js';
import t50 from './t50-design-showcase.js';

/**
 * 模板注册表。新增模板：新建模块文件后在此数组追加一项。
 * 本文件同时被浏览器与服务端导入，顶层不得访问 DOM。
 */
export const templates = [
  t01, t02, t03, t04, t05, t06, t07, t08, t09, t10,
  t11, t12, t13, t14, t15, t16, t17, t18, t19, t20,
  t21, t22, t23, t24, t25, t26, t27, t28, t29, t30,
  t31, t32, t33, t34, t35, t36, t37, t38, t39, t40,
  t41, t42, t43, t44, t45, t46, t47, t48, t49, t50,
];

export function findTemplate(id) {
  return templates.find((tpl) => tpl.id === id) ?? null;
}
