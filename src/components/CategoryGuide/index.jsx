/**
 * CategoryGuide Component
 * 单个分类的拍摄指引组件
 */

import React from 'react'
import { Card, Typography, Tag, Image, Row, Col } from 'antd'
import { EyeOutlined, SmileOutlined, UserOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { CATEGORY_CONFIG } from '@config/constants'
import './index.less'

const { Paragraph, Text } = Typography

const CategoryGuide = ({ category }) => {
  const { t } = useTranslation()

  // 获取分类图标
  const getCategoryIcon = (iconName) => {
    const icons = {
      EyeOutlined: <EyeOutlined />,
      SmileOutlined: <SmileOutlined />,
      UserOutlined: <UserOutlined />,
    }
    return icons[iconName] || null
  }

  // 查找当前分类的配置
  const categoryConfig = CATEGORY_CONFIG.find((config) => config.key === category)

  if (!categoryConfig) {
    return null
  }

  return (
    <div className="category-guide">
      <Card className="category-guide-card" bordered={false}>
        <div className="category-guide-header">
          <Tag
            icon={getCategoryIcon(categoryConfig.icon)}
            color={categoryConfig.color}
            style={{ fontSize: 14, padding: '6px 12px' }}
          >
            {t(`categories.${category}.title`)} - 拍摄指引
          </Tag>
        </div>

        <div className="category-guide-content">
          {categoryConfig.examples.map((example, index) => (
            <div key={index} className="guide-example">
              <div className="example-title">
                <Text strong>{t(example.title)}</Text>
              </div>
              <div className="example-descriptions">
                {example.descriptions.map((desc, descIndex) => (
                  <Paragraph key={descIndex} className="example-desc">
                    • {t(desc)}
                  </Paragraph>
                ))}
              </div>
              {example.images && example.images.length > 0 && (
                <div className="example-images">
                  <Image.PreviewGroup>
                    <Row gutter={[8, 8]}>
                      {example.images.map((image, imgIndex) => (
                        <Col key={imgIndex} span={example.images.length === 1 ? 24 : 12}>
                          <Image
                            src={image}
                            alt={`${t(example.title)} - 示例 ${imgIndex + 1}`}
                            className="example-image"
                            fallback="/placeholder-image.png"
                          />
                        </Col>
                      ))}
                    </Row>
                  </Image.PreviewGroup>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default CategoryGuide
