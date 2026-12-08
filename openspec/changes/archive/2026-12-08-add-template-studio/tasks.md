# 任务清单：add-template-studio

## 状态：ARCHIVED

## 任务

### 服务端基础
- [x] T1 搭建 `server/` 骨架：ESM `http` 服务、环境变量读取（`PORT`/`ADMIN_PASSWORD`/`SESSION_SECRET`/`DATA_DIR`）、任一必需变量缺失则输出明确错误并以非 0 退出。验证：`node server/index.js` 无环境变量时退出码非 0 且打印缺失项；配齐后正常监听并响应 `GET /`。
- [x] T2 实现静态托管：安全路径解析（`decodeURIComponent` 后拒绝 `..` 与绝对路径越界）、MIME 表、`public/` 托管、统一 404/500、所有响应带 `X-Content-Type-Options: nosniff`。验证：`curl -I /index.html` 返回 200 与 `text/html; charset=utf-8`；`curl --path-as-is "/../etc/passwd"` 返回 404；`curl "/%2e%2e/%2e%2e/etc/passwd"` 返回 404。
- [x] T3 实现提交接口 `POST /api/submissions`：请求体上限 9MB、完整校验规则（`name`/`className` 必填 1–40 字符且无控制字符 → 400；`templateId` 不在注册表 → 400；`html` 非字符串或 > 8MB → 413）、服务端 UUID 命名落盘、元数据经「临时文件 + rename」原子写入索引。验证：`curl` 提交合法 HTML 返回 201 且 `data/submissions/` 新增文件与索引条目；姓名 41 字符返回 400；8.5MB html 返回 413 且目录无新增文件；提交含 `<script>` 的姓名后索引中该字段原样保存（过滤只针对控制字符，输出转义在前端）。

### 教师后台与访问控制
- [x] T4 实现口令登录与 HMAC 签名 Cookie：`POST /api/login` 校验口令，成功下发 HttpOnly/SameSite=Lax 的签名 Cookie（载荷含时间戳，有效期 12 小时）；失败固定延迟 500ms，同 IP 连续 5 次失败锁 60 秒；后台页面与接口校验签名与有效期。验证：错误口令返回 401 且响应耗时 ≥500ms；连续 5 次后第 6 次返回 429；正确口令后 Cookie 可见 `HttpOnly`；伪造 Cookie 访问 `/api/submissions` 返回 401。
- [x] T5 实现列表与下载接口：`GET /api/submissions` 按时间倒序返回元数据；`GET /api/submissions/:id` 仅接受 UUID 格式（否则 400），未登录 401；带 `inline=1` 返回 `text/html` 且不带 attachment，不带宽时强制 `Content-Disposition: attachment` + `nosniff`；路径解析不得越出 `DATA_DIR`。验证：登录后列表倒序；`/api/submissions/../../etc/passwd` 返回 400；带 `inline=1` 的响应头无 `Content-Disposition: attachment`，不带的响应头有。
- [x] T6 实现后台页面 `/admin`：未登录访问返回登录表单页（200）；已登录返回列表页。列表项含姓名、班级、模板名、提交时间、下载按钮、预览按钮；预览用 `<iframe sandbox="allow-scripts" src="...?inline=1">`；元数据一律 `textContent` 渲染；无提交时显示空状态。验证：未登录访问 `/admin` 看到登录表单；登录后看到列表；用姓名为 `<img src=x onerror=alert(1)>` 的提交，后台将该字符串**原样显示为文本**且无脚本执行；预览 iframe 内 `window.origin === "null"`；空数据时显示空状态文案。

### 前端模板体系
- [x] T7 建立模板模块契约与注册表 `public/templates/registry.js`：每个模块导出 `{ id, name, fields, render }`，模块顶层不得访问 DOM 全局。验证：写一个 Node 校验脚本 `node scripts/check-templates.js`，导入全部模块并断言 id 唯一、字段 type ∈ {text,image}、`render(默认值)` 返回以 `<!DOCTYPE html>` 开头的字符串，且脚本内 `typeof document === 'undefined'` 仍通过。
- [x] T8 实现模板 A「三星堆·青铜面具」、B「三星堆·古蜀之光」：纯 CSS 装饰、响应式单页版式、字段 schema 完整。验证：`node scripts/check-templates.js` 通过；浏览器打开各自编辑页预览无控制台报错；375px 宽度下无横向溢出。
- [x] T9 实现模板 C「展览邀请」、D「活动报名」、E「文物介绍」：同上验证。
- [x] T10 实现模板 F「历史时间轴」、G「讲座宣讲」、H「校园文化」、I「节庆海报」、J「通用文化宣传」：同上验证。
- [x] T11 实现 `/api/templates`：启动时导入注册表、校验契约、为每模板生成 `thumb = render(默认字段)`，返回 `[{id,name,thumb}]`。验证：`curl /api/templates | jq length` 返回 10；任一 `thumb` 字段以 `<!DOCTYPE html>` 开头。

### 编辑器与导出
- [x] T12 实现首页 `/index.html` 模板网格：读取 `/api/templates` 渲染卡片（缩略图用 iframe `srcdoc`），点击跳转 `editor.html?t=<id>`，接口失败显示错误提示与重试按钮。验证：首页展示 10 张卡片且缩略图为真实模板渲染；将 fetch 指向错误路径时显示错误提示而非空白网格。
- [x] T13 实现编辑器页面 `editor.html`：按 schema 生成表单（text → `<textarea>`，image → 文件选择 + 当前预览小图），右侧 iframe `srcdoc` 预览，字段变更 200ms 内刷新。验证：修改任一文本字段后预览内容更新；重新加载页面回落到默认值；未知 `?t=` 值显示「模板不存在」提示。
- [x] T14 实现图片载入：类型白名单（png/jpeg/webp/gif）→ 非图片给出可读错误且保留原内容；最长边 > 1600px 用 canvas 缩放；检测 alpha 后含透明编码 PNG、不含编码 JPEG(0.85)；结果存为 data URL。验证：选 4000×3000 照片后导出 HTML 内该图最长边 ≤1600；选透明 PNG 导出后透明区域仍透明（非黑底）；选 `.txt` 文件提示错误且预览不变。
- [x] T15 实现单文件导出：由同一 `render` 生成完整文档字符串，`Blob` + `URL.createObjectURL` 下载，文件名含模板名与时间戳。验证：导出文件断网双击打开，排版/图片/文字与预览一致；清空全部文本字段后导出不报错且回落默认值。
- [x] T16 实现可选提交入口：姓名/班级输入、提交按钮、成功/失败提示；失败不清空作品且不影响本地下载；前端同样校验姓名/班级 1–40 字符。验证：后端停止时提交给出失败提示且导出仍可用；正常时后台列表出现该作品；姓名留空时提交按钮不发起请求并提示。

### 部署
- [x] T17 编写 `deploy/` 资产：systemd unit（低权限用户、`EnvironmentFile`）、Nginx 反代配置示例（含 `client_max_body_size 10m`）、`.env.example`、README（Ubuntu 从零 → 可访问，含重启/日志/清理提交流程）。验证：按 README 执行 `node server/index.js` 冒烟（`curl /`、`/api/templates`、登录、列表）；`nginx -t` 配置语法检查（无 Nginx 环境时注明未验证）。

### 收尾
- [x] T18 端到端冒烟：首页 → 任选模板 → 改字换图 → 导出 → 提交 → 后台登录查看与下载全流程一次通过。验证：逐步执行并记录每步命令与结果。

## 验收标准
- [ ] 首页可浏览 10 个模板，任意模板都能进入编辑并实时预览
- [ ] 模板清单含 10 项，缩略图由真实模板 `render` 生成
- [ ] 本地图片可替换，超过 1600px 自动压缩，透明 PNG 保持透明，非图片文件友好报错
- [ ] 导出的单个 HTML 在断网下打开，内容与预览一致
- [ ] 未填写字段导出不报错，使用默认值
- [ ] 学生可提交作品；提交失败不影响本地导出
- [ ] 姓名/班级超过 40 字符或缺失时提交返回 400
- [ ] 未登录访问后台被拒绝（页面给登录表单，API 返回 401）；正确口令后可列出、预览、下载作品
- [ ] 错误口令响应 ≥500ms，连续 5 次后锁定
- [ ] 后台预览处于隔离 iframe（`window.origin === null`）
- [ ] 下载接口带 `Content-Disposition: attachment` 与 `nosniff`
- [ ] 姓名为 `<img onerror>` 时后台原样显示文本、无脚本执行
- [ ] 缺少 `ADMIN_PASSWORD` 或 `SESSION_SECRET` 时服务端拒绝启动
- [ ] 超限提交返回 413 且不落盘
- [ ] 索引写入使用临时文件 + rename，崩溃不产生半截 JSON
- [ ] 按 README 可在 Ubuntu 上完成部署并访问