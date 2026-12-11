# 模板工坊（Template Studio）

课堂上用的网页制作工具：学生选一个模板，换成自己的图片和文字，导出一个可以直接打开的网页文件，也可以一键提交给老师。

- 50 个模板：38 个单页 + 12 个多页，覆盖传统文化、科学探索、校园生活、体育竞技、公益安全、职业与展览六类主题
- 多页版顶部有导航条，点击切换页面；图库字段可自由增删图片，最多 12 张
- 七种可编辑字段：文字、图片、图库、列表（可增删条目）、数据看板、引用块、配色主题（一键换配色）
- 全部模板的装饰由 CSS 绘制，不含任何内置图片，图片全部由学生自己上传
- 导出为单个自包含 HTML 文件（图片以 base64 内嵌），断网也能打开
- 教师后台可集中查看、预览、下载学生提交的作品

## 本地运行

需要 Node.js 20 或更高版本。

```bash
ADMIN_PASSWORD=你的口令 SESSION_SECRET=任意长随机串 node server/index.js
```

打开 http://127.0.0.1:8888/ 即可使用；教师后台在 http://127.0.0.1:8888/admin.html。

可选环境变量：

| 变量 | 默认值 | 说明 |
|---|---|---|
| `PORT` | `8888` | 监听端口 |
| `DATA_DIR` | `data/submissions` | 学生提交的落盘目录 |

`ADMIN_PASSWORD` 与 `SESSION_SECRET` 缺一不可，缺失时服务会直接退出并说明原因。

## 部署到 Ubuntu

以下步骤假设服务装在 `/opt/template-studio`，用 `template-studio` 用户运行。

### 1. 安装 Node 与 Nginx

```bash
sudo apt update
sudo apt install -y nginx curl
# 安装 Node 20 LTS（NodeSource 源）
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v    # 应输出 v20.x 或更高
```

### 2. 放置代码

```bash
sudo useradd --system --home /opt/template-studio --shell /usr/sbin/nologin template-studio
sudo mkdir -p /opt/template-studio
sudo rsync -a --exclude '.git' --exclude 'data' ./ /opt/template-studio/
sudo mkdir -p /opt/template-studio/data
sudo chown -R template-studio:template-studio /opt/template-studio
```

### 3. 配置环境变量

```bash
sudo mkdir -p /etc/template-studio
sudo cp deploy/env.example /etc/template-studio/env
sudo nano /etc/template-studio/env          # 必须修改 ADMIN_PASSWORD 与 SESSION_SECRET
sudo openssl rand -hex 32                   # 生成 SESSION_SECRET 用
sudo chmod 600 /etc/template-studio/env
```

### 4. 装 systemd 服务

```bash
sudo cp deploy/template-studio.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now template-studio
sudo systemctl status template-studio
```

查看日志：

```bash
sudo journalctl -u template-studio -f
```

### 5. 配置 Nginx

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/template-studio
sudo ln -s /etc/nginx/sites-available/template-studio /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

然后把 `server_name` 改成实际域名或服务器 IP，浏览器访问 `http://服务器地址/`。

### 6. 日常维护

```bash
sudo systemctl restart template-studio     # 重启
sudo journalctl -u template-studio -f      # 看日志
sudo ls /opt/template-studio/data/submissions   # 看提交文件
```

清理某一批提交：先删 `data/submissions/<uuid>.html`，再从 `data/submissions/index.json` 删掉对应条目，然后重启服务。

## 目录结构

```
server/            Node 服务（仅标准库，无 npm 依赖）
  index.js         入口与路由
  config.js        环境变量校验
  static.js        静态托管与 MIME
  templates.js     模板导入与契约校验
  store.js         提交存储（临时文件 + rename 原子写索引）
  auth.js          会话签名与 Cookie
  login-guard.js   登录失败限速
  validate.js      提交字段校验
public/
  index.html       首页模板网格
  editor.html      编辑器
  admin.html       教师后台
  templates/       50 个模板模块与注册表
  editor/          前端逻辑（首页 / 编辑器 / 图片处理 / 后台）
  assets/          样式
scripts/
  check-templates.js  模板契约校验
deploy/            systemd / Nginx / 环境变量示例
data/submissions/  学生提交（运行时生成，不入库）
```

## 校验与自测

```bash
node scripts/check-templates.js   # 校验 50 个模板契约、缩略渲染、多页导航、无外部资源
```

## 已知边界

- 教师后台用单条共享口令，不区分不同老师；目标是防止学生误入，不是对抗定向渗透。
- 后台不做 HTTPS 终止，按校内 HTTP 部署；若网关已有 TLS 直接透传即可。
- 学生提交后不可在线回改，需重新导出再提交。