/**
 * Upload Page
 * 图像采集与拍摄指引页
 */

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Space, message, Progress } from 'antd'
import { CheckCircleOutlined, RightOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import Header from '@components/Header'
import CategoryUploader from '@components/CategoryUploader'
import PrivacyNotice from '@components/PrivacyNotice'
import CategoryGuide from '@components/CategoryGuide'
import { useImageUpload } from '@hooks/useImageUpload'
import { mockAnalyzeImages } from '@services/api'
import { IMAGE_CATEGORIES } from '@config/constants'
import { setStorageItem } from '@utils/helpers'
import './index.less'

const UploadPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [analyzing, setAnalyzing] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const {
    uploadedImages,
    uploading,
    handleUpload,
    handleDelete,
    getTotalCount,
  } = useImageUpload()

  // 开始分析
  const handleStartAnalysis = async () => {
    const totalCount = getTotalCount()

    if (totalCount === 0) {
      message.warning(t('upload.uploadMoreImages'))
      return
    }

    setAnalyzing(true)
    setUploadProgress(0)

    try {
      // 模拟上传进度
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 300)

      // 准备分析数据
      const allImages = [
        ...uploadedImages.eye,
        ...uploadedImages.mouth,
        ...uploadedImages.shoulder,
      ]

      // 调用分析 API（开发阶段使用 Mock）
      const result = await mockAnalyzeImages({
        images: allImages.map((img) => ({
          id: img.id,
          url: img.preview,
          category: img.category,
        })),
      })

      clearInterval(progressInterval)
      setUploadProgress(100)

      // 保存结果到本地存储
      setStorageItem('fshd_analysis_result', result.data)
      setStorageItem('fshd_upload_images', allImages)

      // 跳转到结果页
      setTimeout(() => {
        message.success(t('common.success'))
        navigate('/result', { state: { result: result.data } })
      }, 500)
    } catch (error) {
      console.error('Analysis error:', error)
      message.error(t('errors.analysisFailed'))
      setAnalyzing(false)
      setUploadProgress(0)
    }
  }

  return (
    <div className="upload-page">
      <Header />

      <div className="upload-content">
        <div className="container">
          {/* 页面标题 */}
          <div className="page-header">
            <h2 className="page-title">{t('upload.title')}</h2>
            <p className="page-subtitle">{t('upload.subtitle')}</p>
          </div>

          {/* 系统状态 */}
          <div className="system-status">
            <CheckCircleOutlined className="status-icon" />
            <span>{t('upload.systemReady')}</span>
          </div>

          {/* 隐私提示 */}
          <PrivacyNotice />

          {/* 图像上传分组 */}
          <div className="upload-categories">
            {/* 眼部拍摄指引 */}
            <CategoryGuide category={IMAGE_CATEGORIES.EYE} />
            <CategoryUploader
              category={IMAGE_CATEGORIES.EYE}
              images={uploadedImages.eye}
              onUpload={handleUpload}
              onDelete={handleDelete}
            />

            {/* 嘴部拍摄指引 */}
            <CategoryGuide category={IMAGE_CATEGORIES.MOUTH} />
            <CategoryUploader
              category={IMAGE_CATEGORIES.MOUTH}
              images={uploadedImages.mouth}
              onUpload={handleUpload}
              onDelete={handleDelete}
            />

            {/* 肩部拍摄指引 */}
            <CategoryGuide category={IMAGE_CATEGORIES.SHOULDER} />
            <CategoryUploader
              category={IMAGE_CATEGORIES.SHOULDER}
              images={uploadedImages.shoulder}
              onUpload={handleUpload}
              onDelete={handleDelete}
            />
          </div>

          {/* 上传进度 */}
          {analyzing && (
            <div className="upload-progress">
              <Progress
                percent={uploadProgress}
                status={uploadProgress === 100 ? 'success' : 'active'}
                strokeColor={{
                  from: '#1890ff',
                  to: '#52c41a',
                }}
              />
              <p className="progress-text">{t('common.analyzing')}</p>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="action-buttons">
            <Button
              type="primary"
              size="large"
              block
              loading={analyzing || uploading}
              disabled={getTotalCount() === 0}
              onClick={handleStartAnalysis}
              icon={<RightOutlined />}
              iconPosition="end"
              className="start-button"
            >
              {t('upload.startAnalysis')}
            </Button>

            <p className="button-hint">
              已上传 {getTotalCount()} 张图片
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadPage
