/**
 * ImageUploader 组件
 * 通用图片上传组件，支持拖拽和移动端拍照
 */

import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Upload, Button, Image, Space } from 'antd'
import {
  PlusOutlined,
  CameraOutlined,
  DeleteOutlined,
  EyeOutlined,
} from '@ant-design/icons'
import { isMobileDevice } from '@utils/helpers'
import './index.less'

const ImageUploader = ({
  images = [],
  onUpload,
  onDelete,
  maxCount = 10,
  disabled = false,
}) => {
  const { t } = useTranslation()
  const fileInputRef = useRef(null)
  const isMobile = isMobileDevice()

  // 处理文件选择
  const handleFileChange = (e) => {
    const files = e.target.files
    if (files && files.length > 0) {
      onUpload(files)
    }
    // 清空 input value，允许重复选择同一文件
    e.target.value = ''
  }

  // 触发文件选择
  const triggerFileInput = (useCamera = false) => {
    if (fileInputRef.current) {
      // 移动端支持直接调用相机
      if (useCamera && isMobile) {
        fileInputRef.current.setAttribute('capture', 'environment')
      } else {
        fileInputRef.current.removeAttribute('capture')
      }
      fileInputRef.current.click()
    }
  }

  // 处理拖拽上传
  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (disabled) return

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      onUpload(files)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  return (
    <div className="image-uploader">
      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png"
        multiple
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {/* 图片网格 */}
      <div className="image-grid">
        {images.map((image) => (
          <div key={image.id} className="image-item">
            <div className="image-preview">
              <img src={image.preview} alt={image.name} />
              <div className="image-overlay">
                <Space>
                  <Image.PreviewGroup>
                    <Image
                      src={image.preview}
                      style={{ display: 'none' }}
                      preview={{
                        mask: (
                          <EyeOutlined style={{ fontSize: 20, color: '#fff' }} />
                        ),
                      }}
                    />
                  </Image.PreviewGroup>
                  <DeleteOutlined
                    className="action-icon delete-icon"
                    onClick={() => onDelete(image.id)}
                  />
                </Space>
              </div>
            </div>
          </div>
        ))}

        {/* 上传按钮 */}
        {images.length < maxCount && !disabled && (
          <div
            className="upload-trigger"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <div className="upload-content">
              <PlusOutlined className="upload-icon" />
              <div className="upload-text">
                {isMobile ? (
                  <div className="mobile-upload">
                    <Button
                      type="primary"
                      icon={<CameraOutlined />}
                      onClick={() => triggerFileInput(true)}
                      size="small"
                    >
                      拍照
                    </Button>
                    <Button
                      onClick={() => triggerFileInput(false)}
                      size="small"
                      style={{ marginTop: 8 }}
                    >
                      相册
                    </Button>
                  </div>
                ) : (
                  <>
                    <div>{t('upload.dragTip')}</div>
                    <div className="upload-hint">
                      {t('upload.fileSizeLimit')}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 上传提示 */}
      <div className="upload-tips">
        <div className="tip-item">{t('upload.fileTypeLimit')}</div>
        <div className="tip-item">
          已上传 {images.length} / {maxCount} 张
        </div>
      </div>
    </div>
  )
}

export default ImageUploader
