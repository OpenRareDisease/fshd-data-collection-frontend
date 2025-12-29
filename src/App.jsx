/**
 * App 根组件
 */

import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import UploadPage from './pages/Upload'
import ResultPage from './pages/Result'
import './styles/global.less'

// 设置 dayjs 语言
dayjs.locale('zh-cn')

// Ant Design 主题配置
const themeConfig = {
  token: {
    colorPrimary: '#1890ff',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    borderRadius: 8,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    Button: {
      controlHeight: 40,
      borderRadius: 8,
    },
    Card: {
      borderRadius: 12,
    },
    Modal: {
      borderRadius: 12,
    },
  },
}

function App() {
  return (
    <ConfigProvider locale={zhCN} theme={themeConfig}>
      <BrowserRouter>
        <Routes>
          {/* 默认重定向到上传页 */}
          <Route path="/" element={<Navigate to="/upload" replace />} />

          {/* 图像采集页 */}
          <Route path="/upload" element={<UploadPage />} />

          {/* 分析结果页 */}
          <Route path="/result" element={<ResultPage />} />

          {/* 404 重定向 */}
          <Route path="*" element={<Navigate to="/upload" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
