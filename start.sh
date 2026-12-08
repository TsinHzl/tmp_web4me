#!/usr/bin/env bash
#
# 一键部署模板工坊到本机（Debian / Ubuntu）
# 用法：在仓库根目录执行 sudo ./start.sh
# 重复执行是安全的：口令与会话密钥只在首次生成，学生提交目录 data/ 不会被覆盖。
#
set -euo pipefail

APP_DIR="/opt/template-studio"
ENV_DIR="/etc/template-studio"
ENV_FILE="${ENV_DIR}/env"
SERVICE_NAME="template-studio"
NGINX_SITE="/etc/nginx/sites-available/${SERVICE_NAME}"
NGINX_LINK="/etc/nginx/sites-enabled/${SERVICE_NAME}"
NODE_MAJOR_MIN=20

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

log()  { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }
ok()   { printf '\033[1;32m  ✓ %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m  ! %s\033[0m\n' "$*"; }
die()  { printf '\n\033[1;31m[失败] %s\033[0m\n' "$*" >&2; exit 1; }

if [ "$(id -u)" -ne 0 ]; then
  command -v sudo >/dev/null 2>&1 || die "需要 root 或 sudo 权限"
  SUDO="sudo"
else
  SUDO=""
fi

[ -f "$SRC_DIR/server/index.js" ] || die "请在仓库根目录运行本脚本（未找到 server/index.js）"
[ -f "$SRC_DIR/deploy/template-studio.service" ] || die "缺少 deploy/template-studio.service"
command -v apt-get >/dev/null 2>&1 || die "仅支持 Debian/Ubuntu（未找到 apt-get）"

log "安装系统依赖（nginx / rsync / curl / openssl）"
$SUDO apt-get update -qq
$SUDO apt-get install -y -qq curl ca-certificates nginx rsync openssl >/dev/null
ok "系统依赖就绪"

log "检查 Node.js"
NODE_BIN="$(command -v node || true)"
if [ -z "$NODE_BIN" ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | $SUDO bash -
  $SUDO apt-get install -y -qq nodejs
  NODE_BIN="$(command -v node || true)"
fi
[ -n "$NODE_BIN" ] || die "Node.js 安装失败"
NODE_MAJOR="$("$NODE_BIN" -p 'process.versions.node.split(".")[0]')"
[ "$NODE_MAJOR" -ge "$NODE_MAJOR_MIN" ] || die "Node.js 版本过低（当前 $("$NODE_BIN" -v)，需要 >= v${NODE_MAJOR_MIN}）"
ok "Node.js $("$NODE_BIN" -v)：$NODE_BIN"

log "创建运行用户与目录"
if ! id -u template-studio >/dev/null 2>&1; then
  $SUDO useradd --system --home "$APP_DIR" --shell /usr/sbin/nologin template-studio
fi
$SUDO mkdir -p "$APP_DIR"
ok "用户 template-studio 就绪"

log "同步代码到 $APP_DIR"
$SUDO systemctl stop "$SERVICE_NAME" >/dev/null 2>&1 || true
$SUDO rsync -a --delete \
  --exclude '.git/' \
  --exclude 'data/' \
  --exclude '.claude/' \
  --exclude '.playwright-mcp/' \
  --exclude 'node_modules/' \
  "$SRC_DIR/" "$APP_DIR/"
$SUDO mkdir -p "$APP_DIR/data/submissions"
$SUDO chown -R template-studio:template-studio "$APP_DIR"
ok "代码已同步（data/ 已排除，学生提交不受影响）"

log "配置环境变量"
$SUDO mkdir -p "$ENV_DIR"
FIRST_RUN=0
if [ ! -f "$ENV_FILE" ]; then
  FIRST_RUN=1
  GENERATED_PASSWORD="$(openssl rand -hex 8)"
  GENERATED_SECRET="$(openssl rand -hex 32)"
  $SUDO sh -c "umask 077 && cat > '$ENV_FILE'" <<EOF
# 由 start.sh 自动生成。修改后执行：sudo systemctl restart $SERVICE_NAME
ADMIN_PASSWORD=$GENERATED_PASSWORD
SESSION_SECRET=$GENERATED_SECRET
PORT=8888
DATA_DIR=data/submissions
EOF
fi

# 已存在的 env 也要同步端口，否则改端口后重跑脚本不生效
if [ "$FIRST_RUN" -eq 0 ] && ! grep -q '^PORT=8888$' "$ENV_FILE"; then
  $SUDO sed -i 's/^PORT=.*/PORT=8888/' "$ENV_FILE"
  warn "已将 $ENV_FILE 中的端口校正为 8888"
fi
$SUDO chown root:root "$ENV_FILE"
$SUDO chmod 600 "$ENV_FILE"
ok "环境变量就绪：$ENV_FILE"

log "安装 systemd 服务"
$SUDO sh -c "sed 's#^ExecStart=.*#ExecStart=$NODE_BIN server/index.js#' '$SRC_DIR/deploy/template-studio.service' > '/etc/systemd/system/${SERVICE_NAME}.service'"
$SUDO systemctl daemon-reload
$SUDO systemctl enable "$SERVICE_NAME" >/dev/null 2>&1
$SUDO systemctl restart "$SERVICE_NAME"
sleep 2
if ! $SUDO systemctl is-active --quiet "$SERVICE_NAME"; then
  $SUDO journalctl -u "$SERVICE_NAME" -n 20 --no-pager || true
  die "服务启动失败，请看上面的日志"
fi
ok "服务运行中"

log "配置 Nginx"
$SUDO cp "$SRC_DIR/deploy/nginx.conf" "$NGINX_SITE"
$SUDO ln -sf "$NGINX_SITE" "$NGINX_LINK"
if [ -e /etc/nginx/sites-enabled/default ] || [ -L /etc/nginx/sites-enabled/default ]; then
  $SUDO rm -f /etc/nginx/sites-enabled/default
  warn "已移除默认站点的启用链接（抢占 80 端口）"
fi
$SUDO nginx -t
$SUDO systemctl enable nginx >/dev/null 2>&1
$SUDO systemctl reload nginx
ok "Nginx 已反代到 127.0.0.1:8888"

log "健康检查"
curl -fsS --max-time 5 http://127.0.0.1:8888/api/templates >/dev/null || die "服务未在 8888 端口响应"
curl -fsS --max-time 5 http://127.0.0.1/ -o /dev/null || warn "经 Nginx 访问失败，请检查 80 端口与防火墙"
ok "服务已可访问"

IP="$(hostname -I 2>/dev/null | awk '{print $1}')"
[ -n "${IP:-}" ] || IP="服务器地址"

printf '\n\033[1;32m部署完成\033[0m\n'
printf '  学生入口   http://%s/\n' "$IP"
printf '  教师后台   http://%s/admin.html\n' "$IP"
if [ "$FIRST_RUN" -eq 1 ]; then
  printf '  教师口令   %s   （只显示这一次，请记下）\n' "$GENERATED_PASSWORD"
else
  printf '  教师口令   沿用原值，查看：sudo cat %s\n' "$ENV_FILE"
fi
printf '\n常用命令\n'
printf '  查看日志   sudo journalctl -u %s -f\n' "$SERVICE_NAME"
printf '  重启服务   sudo systemctl restart %s\n' "$SERVICE_NAME"
printf '  改口令     sudo nano %s && sudo systemctl restart %s\n\n' "$ENV_FILE" "$SERVICE_NAME"