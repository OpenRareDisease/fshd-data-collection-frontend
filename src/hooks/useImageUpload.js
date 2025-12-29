/**
 * 图像上传 Hook
 * 管理图片上传状态和逻辑
 */

import { useState, useCallback } from 'react'
import { message } from 'antd'
import { useTranslation } from 'react-i18next'
import {
  validateFileSize,
  validateFileType,
  generateUniqueId,
  fileToBase64,
} from '@utils/helpers'
import { IMAGE_UPLOAD_CONFIG } from '@config/constants'

export const useImageUpload = () => {
  const { t } = useTranslation()
  const [uploadedImages, setUploadedImages] = useState({
    eye: [],
    mouth: [],
    shoulder: [],
  })
  const [uploading, setUploading] = useState(false)

  /**
   * 验证文件
   */
  const validateFile = useCallback(
    (file) => {
      // 验证文件大小
      if (!validateFileSize(file)) {
        message.error(t('errors.fileTooLarge'))
        return false
      }

      // 验证文件类型
      if (!validateFileType(file)) {
        message.error(t('errors.invalidFileType'))
        return false
      }

      return true
    },
    [t]
  )

  /**
   * 处理文件上传
   */
  const handleUpload = useCallback(
    async (files, category) => {
      if (!files || files.length === 0) return

      setUploading(true)

      try {
        const validFiles = Array.from(files).filter(validateFile)

        if (validFiles.length === 0) {
          setUploading(false)
          return
        }

        // 检查是否超过最大数量
        const currentCount = uploadedImages[category].length
        const remainingSlots =
          IMAGE_UPLOAD_CONFIG.MAX_FILES_PER_CATEGORY - currentCount

        if (validFiles.length > remainingSlots) {
          message.warning(
            t('upload.maxFiles', {
              count: IMAGE_UPLOAD_CONFIG.MAX_FILES_PER_CATEGORY,
            })
          )
          validFiles.splice(remainingSlots)
        }

        // 转换文件为预览对象
        const newImages = await Promise.all(
          validFiles.map(async (file) => {
            const base64 = await fileToBase64(file)
            return {
              id: generateUniqueId(),
              file,
              preview: base64,
              name: file.name,
              size: file.size,
              category,
            }
          })
        )

        // 更新状态
        setUploadedImages((prev) => ({
          ...prev,
          [category]: [...prev[category], ...newImages],
        }))

        message.success(t('common.success'))
      } catch (error) {
        console.error('Upload error:', error)
        message.error(t('errors.uploadFailed'))
      } finally {
        setUploading(false)
      }
    },
    [uploadedImages, validateFile, t]
  )

  /**
   * 删除图片
   */
  const handleDelete = useCallback((imageId, category) => {
    setUploadedImages((prev) => ({
      ...prev,
      [category]: prev[category].filter((img) => img.id !== imageId),
    }))
  }, [])

  /**
   * 清空某个分类的图片
   */
  const clearCategory = useCallback((category) => {
    setUploadedImages((prev) => ({
      ...prev,
      [category]: [],
    }))
  }, [])

  /**
   * 清空所有图片
   */
  const clearAll = useCallback(() => {
    setUploadedImages({
      eye: [],
      mouth: [],
      shoulder: [],
    })
  }, [])

  /**
   * 获取所有图片总数
   */
  const getTotalCount = useCallback(() => {
    return (
      uploadedImages.eye.length +
      uploadedImages.mouth.length +
      uploadedImages.shoulder.length
    )
  }, [uploadedImages])

  /**
   * 获取某个分类的图片数量
   */
  const getCategoryCount = useCallback(
    (category) => {
      return uploadedImages[category]?.length || 0
    },
    [uploadedImages]
  )

  return {
    uploadedImages,
    uploading,
    handleUpload,
    handleDelete,
    clearCategory,
    clearAll,
    getTotalCount,
    getCategoryCount,
  }
}
