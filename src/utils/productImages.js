// ============================================================
// 产品图片映射工具
// 使用 Vite 静态资源导入，确保打包后路径正确
// 解决本地开发正常但服务器部署后图片404的问题
// ============================================================

// Vite 静态导入：所有产品图片
const imageMap = {
  'product-1': new URL('../assets/product/product-1.jpg', import.meta.url).href,
  'product-2': new URL('../assets/product/product-2.jpg', import.meta.url).href,
  'product-3': new URL('../assets/product/product-3.jpg', import.meta.url).href,
  'product-4': new URL('../assets/product/product-4.jpg', import.meta.url).href,
  'product-5': new URL('../assets/product/product-5.jpg', import.meta.url).href,
  'product-6': new URL('../assets/product/product-6.jpg', import.meta.url).href,
  'product-7': new URL('../assets/product/product-7.jpg', import.meta.url).href,
  'product-8': new URL('../assets/product/product-8.jpg', import.meta.url).href,
  'product-9': new URL('../assets/product/product-9.jpg', import.meta.url).href,
  'product-10': new URL('../assets/product/product-10.jpg', import.meta.url).href,
  'product-11': new URL('../assets/product/product-11.jpg', import.meta.url).href,
  'product-12': new URL('../assets/product/product-12.jpg', import.meta.url).href,
  'product-13': new URL('../assets/product/product-13.jpg', import.meta.url).href,
  'product-14': new URL('../assets/product/product-14.jpg', import.meta.url).href,
  'product-15': new URL('../assets/product/product-15.jpg', import.meta.url).href,
  'product-16': new URL('../assets/product/product-16.jpg', import.meta.url).href
}

/**
 * 将 API 返回的图片路径转换为 Vite 处理后的正确 URL
 * @param {string} path - API 返回的原始路径，如 '/images/products/product-1.jpg'
 * @returns {string} Vite 处理后的 URL，或原始路径（未匹配时）
 */
export function getProductImage(path) {
  if (!path) return ''
  const match = path.match(/product-(\d+)/)
  if (match) {
    const key = `product-${match[1]}`
    if (imageMap[key]) {
      return imageMap[key]
    }
  }
  // 未匹配时返回原始路径（可能是 public 目录的 SVG 等）
  return path
}

export { imageMap }
