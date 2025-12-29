/**
 * PrivacyNotice 组件
 * 隐私提示
 */

import React from 'react'
import { Alert } from 'antd'
import { LockOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import './index.less'

const PrivacyNotice = () => {
  const { t } = useTranslation()

  return (
    <Alert
      message={t('upload.privacyNotice')}
      type="info"
      icon={<LockOutlined />}
      showIcon
      className="privacy-notice"
      banner
    />
  )
}

export default PrivacyNotice
