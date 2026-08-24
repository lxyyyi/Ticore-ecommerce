#!/bin/bash
# ============================================================
# Ticore 跨境电商 - 一键部署脚本
# 在腾讯云轻量服务器 Ubuntu 22.04 上执行：bash deploy.sh
#
# 部署架构：
#   yourdomain.com → Vue 前端 + Express API (5000)
#   Dify 客服     → Dify Cloud (https://udify.app) 前端直连
# ============================================================

set -e

# ==================== 配置变量（请修改！） ====================
PROJECT_DIR="/var/www/ticore"
BACKEND_PORT=5000
DB_NAME="ticore"
DB_USER="ticore"
DB_PASS="your_secure_password"       # ← 改为你的强密码
JWT_SECRET=$(openssl rand -hex 32)

# 域名配置
MAIN_DOMAIN="yourdomain.com"         # ← 改为你的域名

echo "========================================"
echo "  Ticore 全栈部署"
echo "========================================"
echo ""
echo "  主站域名:   $MAIN_DOMAIN"
echo "  Dify客服:   Dify Cloud (https://udify.app)"
echo "  项目目录:   $PROJECT_DIR"
echo ""

# ==================== [1/6] 系统依赖 ====================
echo "[1/6] 更新系统依赖..."
apt update && apt upgrade -y
apt install -y nginx mysql-server git curl wget unzip \
    ca-certificates gnupg lsb-release software-properties-common

# ==================== [2/6] 安装 Node.js 18 + PM2 ====================
echo ""
echo "[2/6] 安装 Node.js 18 + PM2..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
    apt install -y nodejs
fi
npm install -g pm2
echo "  Node.js: $(node -v)"
echo "  PM2:     $(pm2 -v)"

# ==================== [3/6] 配置 MySQL ====================
echo ""
echo "[3/6] 配置 MySQL..."
mysql -u root << EOF
CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS '$DB_USER'@'localhost' IDENTIFIED BY '$DB_PASS';
GRANT ALL PRIVILEGES ON $DB_NAME.* TO '$DB_USER'@'localhost';
FLUSH PRIVILEGES;
EOF
echo "  数据库 $DB_NAME 已创建"

# ==================== [4/6] 部署 Ticore 网站 ====================
echo ""
echo "[4/6] 部署 Ticore 网站..."
if [ ! -d "$PROJECT_DIR/.git" ]; then
    git clone https://github.com/opoprosenba/Ticore-Website.git $PROJECT_DIR
fi
cd $PROJECT_DIR

# 安装依赖
npm install
cd backend && npm install && cd ..

# 构建前端
cp .env.production .env
npm run build

# 配置后端环境变量
cat > backend/.env << EOF
PORT=$BACKEND_PORT
DB_HOST=localhost
DB_USER=$DB_USER
DB_PASSWORD=$DB_PASS
DB_NAME=$DB_NAME
DB_PORT=3306
JWT_SECRET=$JWT_SECRET
NODE_ENV=production
EOF

# 创建日志目录
mkdir -p logs

# 启动后端服务
pm2 delete ticore-backend 2>/dev/null || true
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup systemd
echo "  Ticore 后端已启动 (端口 $BACKEND_PORT)"

# ==================== [5/6] 配置 Nginx ====================
echo ""
echo "[5/6] 配置 Nginx..."
cp $PROJECT_DIR/deploy/nginx.conf /etc/nginx/conf.d/ticore.conf

# 替换域名
sed -i "s/yourdomain.com/$MAIN_DOMAIN/g" /etc/nginx/conf.d/ticore.conf

nginx -t && systemctl restart nginx
echo "  Nginx 已配置并重启"

# ==================== [6/6] 部署完成提示 ====================
echo ""
echo "========================================"
echo "  部署完成！"
echo "========================================"
echo ""
echo "  📌 下一步操作："
echo ""
echo "  1. 配置 DNS 解析："
echo "     - A 记录: $MAIN_DOMAIN → 服务器IP"
echo "     - A 记录: www.$MAIN_DOMAIN → 服务器IP"
echo ""
echo "  2. 申请 SSL 证书："
echo "     apt install certbot python3-certbot-nginx"
echo "     certbot --nginx -d $MAIN_DOMAIN -d www.$MAIN_DOMAIN"
echo ""
echo "  3. 验证 Dify 客服（已通过 Dify Cloud 嵌入 index.html）："
echo "     访问 https://$MAIN_DOMAIN"
echo "     右下角应出现 Dify 聊天气泡按钮"
echo "     测试对话：Hello / 订单查询 / 退款政策"
echo ""
echo "  4. 验证访问："
echo "     主站: https://$MAIN_DOMAIN"
echo "     健康检查: https://$MAIN_DOMAIN/health"
echo ""
echo "  JWT 密钥: $JWT_SECRET"
echo ""
echo "  常用命令："
echo "    pm2 list                    # 查看后端状态"
echo "    pm2 logs ticore-backend     # 查看后端日志"
echo "    nginx -s reload            # 重载 Nginx"
echo ""
