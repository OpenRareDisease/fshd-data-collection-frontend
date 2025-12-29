/**
 * Header 组件
 * 顶部导航栏
 */

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MenuOutlined, QuestionCircleOutlined } from '@ant-design/icons'
import { Drawer, Space } from 'antd'
import GuideModal from '../GuideModal'
import './index.less'

const Header = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [guideVisible, setGuideVisible] = useState(false)

  const handleMenuClick = () => {
    setDrawerVisible(true)
  }

  const handleHelpClick = () => {
    setGuideVisible(true)
  }

  return (
    <>
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <MenuOutlined
              className="header-icon"
              onClick={handleMenuClick}
            />
          </div>

          <div className="header-center">
            <h1 className="header-title">{t('app.title')}</h1>
          </div>

          <div className="header-right">
            <QuestionCircleOutlined
              className="header-icon"
              onClick={handleHelpClick}
            />
          </div>
        </div>
      </header>

      {/* 菜单抽屉 */}
      <Drawer
        title={t('header.menu')}
        placement="left"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={280}
      >
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div
            className="menu-item"
            onClick={() => {
              navigate('/upload')
              setDrawerVisible(false)
            }}
          >
            图像采集
          </div>
          <div
            className="menu-item"
            onClick={() => {
              setGuideVisible(true)
              setDrawerVisible(false)
            }}
          >
            拍摄指引
          </div>
          <div className="menu-item">关于我们</div>
          <div className="menu-item">隐私政策</div>
        </Space>
      </Drawer>

      {/* 拍摄指引弹窗 */}
      <GuideModal
        visible={guideVisible}
        onClose={() => setGuideVisible(false)}
      />
    </>
  )
}

export default Header
