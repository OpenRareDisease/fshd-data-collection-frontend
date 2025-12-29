/**
 * GuideModal 组件
 * 拍摄指引弹窗
 */

import React from 'react'
import { Modal, Tabs, Image, Space } from 'antd'
import { useTranslation } from 'react-i18next'
import { CATEGORY_CONFIG } from '@config/constants'
import './index.less'

const { TabPane } = Tabs

const GuideModal = ({ visible, onClose }) => {
  const { t } = useTranslation()

  return (
    <Modal
      title={t('guide.title')}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
      className="guide-modal"
      destroyOnClose
    >
      <Tabs defaultActiveKey="eye" tabPosition="left">
        {CATEGORY_CONFIG.map((category) => (
          <TabPane
            tab={t(`categories.${category.key}.title`)}
            key={category.key}
          >
            <div className="guide-content">
              {category.examples.map((example, index) => (
                <div key={index} className="guide-example">
                  <h3 className="example-title">{t(example.title)}</h3>

                  <div className="example-descriptions">
                    {example.descriptions.map((desc, descIndex) => (
                      <p key={descIndex} className="example-desc">
                        {descIndex + 1}. {t(desc)}
                      </p>
                    ))}
                  </div>

                  <div className="example-images">
                    <Image.PreviewGroup>
                      <Space size={12} wrap>
                        {example.images.map((img, imgIndex) => (
                          <div key={imgIndex} className="example-image-wrapper">
                            <Image
                              src={img}
                              alt={`${t(example.title)} - 示例${imgIndex + 1}`}
                              className="example-image"
                              fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                            />
                          </div>
                        ))}
                      </Space>
                    </Image.PreviewGroup>
                  </div>

                  {index < category.examples.length - 1 && (
                    <div className="example-divider" />
                  )}
                </div>
              ))}
            </div>
          </TabPane>
        ))}
      </Tabs>
    </Modal>
  )
}

export default GuideModal
