/**
 * 产品图片映射工具
 * 图片存储在 public/images/products/ 目录
 * Vite 构建时自动复制到 dist/images/products/
 * Nginx 直接服务这些静态文件
 *
 * 因此 getProductImage 直接返回原始路径即可
 * 无需 Vite new URL() 转换
 */

/**
 * 返回产品图片的直接路径
 * @param {string} path - API 返回的原始路径，如 '/images/products/product-1.jpg'
 * @returns {string} 直接返回路径，由 Nginx 服务
 */
export function getProductImage(path) {
  if (!path) return ''
  return path
}
