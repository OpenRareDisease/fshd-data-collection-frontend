/**
 * API 服务
 * 处理与后端的所有 HTTP 请求
 */

import axios from 'axios'
import { API_ENDPOINTS } from '@config/constants'

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 可以在这里添加 token 等认证信息
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // 统一错误处理
    const errorMessage = error.response?.data?.message || error.message || '网络错误'
    console.error('API Error:', errorMessage)
    return Promise.reject(error)
  }
)

/**
 * 上传图片
 * @param {FormData} formData - 包含图片文件的 FormData
 * @param {Function} onProgress - 上传进度回调
 * @returns {Promise} - 上传结果
 */
export const uploadImages = (formData, onProgress) => {
  return apiClient.post(API_ENDPOINTS.UPLOAD_IMAGE, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress) {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        )
        onProgress(percentCompleted)
      }
    },
  })
}

/**
 * 分析图片
 * @param {Object} data - 分析请求数据
 * @param {string[]} data.imageIds - 图片 ID 列表
 * @param {Object} data.categories - 分类信息
 * @returns {Promise} - 分析结果
 */
export const analyzeImages = (data) => {
  return apiClient.post(API_ENDPOINTS.ANALYZE_IMAGE, data)
}

/**
 * 获取分析结果
 * @param {string} resultId - 结果 ID
 * @returns {Promise} - 分析结果详情
 */
export const getAnalysisResult = (resultId) => {
  return apiClient.get(`${API_ENDPOINTS.GET_RESULT}/${resultId}`)
}

/**
 * Mock: 模拟上传图片（开发用）
 * @param {File[]} files - 文件列表
 * @returns {Promise} - 模拟的上传结果
 */
export const mockUploadImages = (files) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockImageIds = files.map((file, index) => ({
        id: `img_${Date.now()}_${index}`,
        fileName: file.name,
        url: URL.createObjectURL(file),
      }))
      resolve({
        success: true,
        data: {
          images: mockImageIds,
        },
      })
    }, 1000)
  })
}

/**
 * Mock: 模拟分析图片（开发用）
 * @param {Object} data - 分析请求数据
 * @returns {Promise} - 模拟的分析结果
 */
export const mockAnalyzeImages = (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockResult = {
        success: true,
        data: {
          resultId: `result_${Date.now()}`,
          riskProbability: Math.random(), // 0-1 之间的随机数
          features: [
            {
              category: 'eye',
              detected: true,
              confidence: 0.85,
              description: '检测到用力闭目不紧的特征',
            },
            {
              category: 'mouth',
              detected: true,
              confidence: 0.72,
              description: '检测到横向微笑的特征',
            },
            {
              category: 'shoulder',
              detected: false,
              confidence: 0.45,
              description: '未检测到明显的翼状肩胛特征',
            },
          ],
          heatmaps: data.images?.map((img) => ({
            originalId: img.id,
            heatmapUrl: img.url, // 实际应该返回热图 URL
          })) || [],
          timestamp: new Date().toISOString(),
        },
      }
      resolve(mockResult)
    }, 2000)
  })
}

export default apiClient
