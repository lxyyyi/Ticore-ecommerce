// PM2 生产环境配置
// 使用方法：pm2 start ecosystem.config.js --env production
module.exports = {
  apps: [
    {
      name: 'ticore-backend',
      script: './backend/server.js',
      cwd: './',
      instances: 2,
      max_memory_restart: '512M',
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000
      },
      env_development: {
        NODE_ENV: 'development',
        PORT: 5000
      },
      // 日志配置
      error_file: './logs/backend-error.log',
      out_file: './logs/backend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      // 自动重启
      autorestart: true,
      watch: false,
      // 进程间通信
      wait_ready: true,
      listen_timeout: 10000
    }
  ]
}
