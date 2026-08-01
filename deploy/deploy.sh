#!/bin/bash
# ============================================================
# Ticore 跨境电商 + Dify 客服 - 一键部署脚本
# 在腾讯云轻量服务器 Ubuntu 22.04 上执行：bash deploy.sh
# 
# 部署架构：
#   yourdomain.com      → Vue 前端 + Express API (5000)
#   dify.yourdomain.com → Dify Docker (8080)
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
DIFY_DOMAIN="dify.yourdomain.com"    # ← 改为你的 Dify 子域名

# Dify 版本
DIFY_VERSION="0.15.3"                # ← Dify 版本号，可按需调整

echo "========================================"
echo "  Ticore + Dify 全栈部署"
echo "========================================"
echo ""
echo "  主站域名:   $MAIN_DOMAIN"
echo "  Dify域名:   $DIFY_DOMAIN"
echo "  项目目录:   $PROJECT_DIR"
echo ""

# ==================== [1/8] 系统依赖 ====================
echo "[1/8] 更新系统依赖..."
apt update && apt upgrade -y
apt install -y nginx mysql-server git curl wget unzip \
    ca-certificates gnupg lsb-release software-properties-common

# ==================== [2/8] 安装 Node.js 18 + PM2 ====================
echo ""
echo "[2/8] 安装 Node.js 18 + PM2..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
    apt install -y nodejs
fi
npm install -g pm2
echo "  Node.js: $(node -v)"
echo "  PM2:     $(pm2 -v)"

# ==================== [3/8] 安装 Docker + Docker Compose ====================
echo ""
echo "[3/8] 安装 Docker..."
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com | bash
    systemctl enable docker
    systemctl start docker
fi
echo "  Docker: $(docker --version)"

# ==================== [4/8] 配置 MySQL ====================
echo ""
echo "[4/8] 配置 MySQL..."
mysql -u root << EOF
CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS '$DB_USER'@'localhost' IDENTIFIED BY '$DB_PASS';
GRANT ALL PRIVILEGES ON $DB_NAME.* TO '$DB_USER'@'localhost';
FLUSH PRIVILEGES;
EOF
echo "  数据库 $DB_NAME 已创建"

# ==================== [5/8] 部署 Ticore 网站 ====================
echo ""
echo "[5/8] 部署 Ticore 网站..."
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

# ==================== [6/8] 部署 Dify 客服 ====================
echo ""
echo "[6/8] 部署 Dify 客服..."
DIFY_DIR="/opt/dify"

if [ ! -d "$DIFY_DIR" ]; then
    echo "  克隆 Dify..."
    git clone https://github.com/langgenius/dify.git $DIFY_DIR
fi

cd $DIFY_DIR
git checkout $DIFY_VERSION 2>/dev/null || echo "  使用默认分支"

# 复制环境变量模板
cd docker
if [ ! -f .env ]; then
    cp .env.example .env
fi

# 修改 Dify Docker 配置：对外端口改为 8080
# Dify 默认 nginx 容器监听 80，映射到宿主机 8080
if ! grep -q "EXPOSE_PORT=8080" .env; then
    sed -i 's/^EXPOSE_PORT=.*/EXPOSE_PORT=8080/' .env 2>/dev/null || \
    echo "EXPOSE_PORT=8080" >> .env
fi

echo "  启动 Dify Docker 容器..."
docker compose up -d
echo "  Dify 已启动 (端口 8080)"

# ==================== [7/8] 配置 Nginx ====================
echo ""
echo "[7/8] 配置 Nginx..."
cp $PROJECT_DIR/deploy/nginx.conf /etc/nginx/conf.d/ticore.conf

# 替换域名
sed -i "s/yourdomain.com/$MAIN_DOMAIN/g" /etc/nginx/conf.d/ticore.conf
sed -i "s/dify.yourdomain.com/$DIFY_DOMAIN/g" /etc/nginx/conf.d/ticore.conf

nginx -t && systemctl restart nginx
echo "  Nginx 已配置并重启"

# ==================== [8/8] 部署完成提示 ====================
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
echo "     - A 记录: $DIFY_DOMAIN → 服务器IP"
echo ""
echo "  2. 申请 SSL 证书："
echo "     apt install certbot python3-certbot-nginx"
echo "     certbot --nginx -d $MAIN_DOMAIN -d www.$MAIN_DOMAIN"
echo "     certbot --nginx -d $DIFY_DOMAIN"
echo ""
echo "  3. 初始化 Dify："
echo "     访问 http://$DIFY_DOMAIN"
echo "     首次访问设置管理员账号密码"
echo "     在应用管理中获取新的 token"
echo ""
echo "  4. 更新 index.html 中的 Dify 配置："
echo "     baseUrl: 'https://$DIFY_DOMAIN'"
echo "     src: 'https://$DIFY_DOMAIN/embed.min.js'"
echo "     token: '你的新Dify应用token'"
echo "     然后重新 npm run build 并部署"
echo ""
echo "  5. 验证访问："
echo "     主站: http://$MAIN_DOMAIN"
echo "     Dify: http://$DIFY_DOMAIN"
echo ""
echo "  JWT 密钥: $JWT_SECRET"
echo ""
echo "  常用命令："
echo "    pm2 list                    # 查看后端状态"
echo "    pm2 logs ticore-backend     # 查看后端日志"
echo "    docker compose -f /opt/dify/docker/docker-compose.yaml ps  # Dify状态"
echo "    docker compose -f /opt/dify/docker/docker-compose.yaml logs -f  # Dify日志"
echo "    nginx -s reload            # 重载 Nginx"
echo ""
