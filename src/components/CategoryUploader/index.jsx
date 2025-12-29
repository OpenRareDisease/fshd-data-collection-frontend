/**
 * CategoryUploader 组件
 * 分类图像上传器
 */

import React, { useState } from 'react'
import { Card, Button, Badge } from 'antd'
import {
  EyeOutlined,
  SmileOutlined,
  UserOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import ImageUploader from '../ImageUploader'
import GuideModal from '../GuideModal'
import { IMAGE_CATEGORIES } from '@config/constants'
import './index.less'

const CATEGORY_ICONS = {
  [IMAGE_CATEGORIES.EYE]: EyeOutlined,
  [IMAGE_CATEGORIES.MOUTH]: SmileOutlined,
  [IMAGE_CATEGORIES.SHOULDER]: UserOutlined,
}

const CATEGORY_COLORS = {
  [IMAGE_CATEGORIES.EYE]: '#1890ff',
  [IMAGE_CATEGORIES.MOUTH]: '#52c41a',
  [IMAGE_CATEGORIES.SHOULDER]: '#faad14',
}

const CategoryUploader = ({
  category,
  images,
  onUpload,
  onDelete,
  maxCount = 10,
}) => {
  const { t } = useTranslation()
  const [guideVisible, setGuideVisible] = useState(false)

  const IconComponent = CATEGORY_ICONS[category]
  const color = CATEGORY_COLORS[category]

  return (
    <>
      <Card className="category-uploader" bordered={false}>
        <div className="category-header">
          <div className="category-icon" style={{ background: `${color}15` }}>
            <IconComponent style={{ color, fontSize: 24 }} />
          </div>
          <div className="category-info">
            <div className="category-title">
              <Badge
                count={images.length}
                showZero
                style={{ backgroundColor: color }}
              >
                <span>{t(`categories.${category}.title`)}</span>
              </Badge>
            </div>
            <div className="category-description">
              {t(`categories.${category}.description`)}
            </div>
          </div>
          <Button
            type="link"
            icon={<QuestionCircleOutlined />}
            onClick={() => setGuideVisible(true)}
            className="guide-button"
          >
            {t('guide.viewExamples')}
          </Button>
        </div>

        <div className="category-body">
          <ImageUploader
            images={images}
            onUpload={(files) => onUpload(files, category)}
            onDelete={(imageId) => onDelete(imageId, category)}
            maxCount={maxCount}
          />
        </div>
      </Card>

      <GuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
      />
    </>
  )
}

export default CategoryUploader
