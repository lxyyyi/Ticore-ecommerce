// API 基础配置 - 根据运行环境自动切换
// VITE_API_BASE_URL 环境变量在 .env.production 中配置
// 开发环境通过 vite.config.js 的 proxy 转发到后端

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * 统一的请求封装
 * @param {string} path - API 路径（如 /products）
 * @param {object} options - fetch 配置
 * @returns {Promise<Response>}
 */
export async function request(path, options = {}) {
  let url;
  if (path.startsWith('/api')) {
    url = path;
  } else {
    url = `${BASE_URL}${path.startsWith('/') ? path : '/' + path}`;
  }
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  // 自动携带 JWT Token
  const token = localStorage.getItem('token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...(options.headers || {}),
    },
  });

  return response;
}

export default request;
