/**
 * 工具函数集合
 */

import { IMAGE_UPLOAD_CONFIG, RISK_LEVELS, RISK_THRESHOLDS } from '@config/constants'

/**
 * 验证文件大小
 * @param {File} file - 文件对象
 * @returns {boolean} - 是否合法
 */
export const validateFileSize = (file) => {
  return file.size <= IMAGE_UPLOAD_CONFIG.MAX_FILE_SIZE
}

/**
 * 验证文件类型
 * @param {File} file - 文件对象
 * @returns {boolean} - 是否合法
 */
export const validateFileType = (file) => {
  return IMAGE_UPLOAD_CONFIG.ACCEPTED_FILE_TYPES.includes(file.type)
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @returns {string} - 格式化后的文件大小
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * 将文件转换为 Base64
 * @param {File} file - 文件对象
 * @returns {Promise<string>} - Base64 字符串
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = (error) => reject(error)
  })
}

/**
 * 压缩图片
 * @param {File} file - 原始图片文件
 * @param {number} maxWidth - 最大宽度
 * @param {number} maxHeight - 最大高度
 * @param {number} quality - 压缩质量 (0-1)
 * @returns {Promise<Blob>} - 压缩后的图片 Blob
 */
export const compressImage = (file, maxWidth = 1920, maxHeight = 1080, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (e) => {
      const img = new Image()
      img.src = e.target.result
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        // 计算缩放比例
        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width
            width = maxWidth
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height
            height = maxHeight
          }
        }

        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)

        canvas.toBlob(
          (blob) => {
            resolve(blob)
          },
          file.type,
          quality
        )
      }
      img.onerror = reject
    }
    reader.onerror = reject
  })
}

/**
 * 生成唯一 ID
 * @returns {string} - 唯一 ID
 */
export const generateUniqueId = () => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * 根据风险概率获取风险等级
 * @param {number} probability - 风险概率 (0-1)
 * @returns {string} - 风险等级
 */
export const getRiskLevel = (probability) => {
  if (probability >= RISK_THRESHOLDS.HIGH) {
    return RISK_LEVELS.HIGH
  } else if (probability >= RISK_THRESHOLDS.MEDIUM) {
    return RISK_LEVELS.MEDIUM
  } else {
    return RISK_LEVELS.LOW
  }
}

/**
 * 获取风险等级对应的颜色
 * @param {string} level - 风险等级
 * @returns {string} - 颜色值
 */
export const getRiskColor = (level) => {
  const colorMap = {
    [RISK_LEVELS.HIGH]: '#ff4d4f',
    [RISK_LEVELS.MEDIUM]: '#faad14',
    [RISK_LEVELS.LOW]: '#52c41a',
  }
  return colorMap[level] || '#8c8c8c'
}

/**
 * 判断是否为移动设备
 * @returns {boolean} - 是否为移动设备
 */
export const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
}

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} - 防抖后的函数
 */
export const debounce = (func, wait = 300) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * 节流函数
 * @param {Function} func - 要执行的函数
 * @param {number} limit - 时间限制（毫秒）
 * @returns {Function} - 节流后的函数
 */
export const throttle = (func, limit = 300) => {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * 深拷贝对象
 * @param {any} obj - 要拷贝的对象
 * @returns {any} - 拷贝后的对象
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime())
  if (obj instanceof Array) return obj.map((item) => deepClone(item))
  if (obj instanceof Object) {
    const clonedObj = {}
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
}

/**
 * 从本地存储获取数据
 * @param {string} key - 存储键名
 * @param {any} defaultValue - 默认值
 * @returns {any} - 存储的数据
 */
export const getStorageItem = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error('Error getting storage item:', error)
    return defaultValue
  }
}

/**
 * 向本地存储设置数据
 * @param {string} key - 存储键名
 * @param {any} value - 要存储的数据
 */
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Error setting storage item:', error)
  }
}

/**
 * 从本地存储移除数据
 * @param {string} key - 存储键名
 */
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Error removing storage item:', error)
  }
}
