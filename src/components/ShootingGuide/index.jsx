/**
 * ShootingGuide Component
 * 拍摄指引组件 - 按分类展示拍摄指引
 */

import React from 'react'
import { Card, Space, Typography, Tag, Divider } from 'antd'
import { EyeOutlined, SmileOutlined, UserOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { CATEGORY_CONFIG } from '@config/constants'
import './index.less'

const { Title, Paragraph, Text } = Typography

const ShootingGuide = () => {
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

  return (
    <div className="shooting-guide">
      <Card className="guide-card" bordered={false}>
        <div className="guide-header">
          <Title level={3}>{t('guide.title')}</Title>
          <Paragraph className="guide-subtitle">
            请仔细阅读以下拍摄指引，确保图片质量以获得更准确的分析结果
          </Paragraph>
        </div>

        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {CATEGORY_CONFIG.map((category) => (
            <div key={category.key} className="category-guide-section">
              <div className="category-guide-header">
                <Tag
                  icon={getCategoryIcon(category.icon)}
                  color={category.color}
                  style={{ fontSize: 14, padding: '6px 12px' }}
                >
                  {t(`categories.${category.key}.title`)}
                </Tag>
              </div>

              <div className="category-guide-content">
                {category.examples.map((example, index) => (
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
                  </div>
                ))}
              </div>

              {category.key !== CATEGORY_CONFIG[CATEGORY_CONFIG.length - 1].key && (
                <Divider />
              )}
            </div>
          ))}
        </Space>
      </Card>
    </div>
  )
}

export default ShootingGuide
