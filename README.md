# FSHD 图像识别工具 / FSHD Image Recognition Tool

面肩肱型肌营养不良症（Facioscapulohumeral Muscular Dystrophy）辅助诊断系统前端应用

## 技术栈

- **Node.js**: 18.x+
- **包管理**: npm
- **框架**: React 18 (函数组件 + Hooks)
- **路由**: React Router v6+
- **UI 组件库**:
  - Ant Design 5 (桌面端)
  - Ant Design Mobile 5 (移动端)
- **国际化**: i18next + react-i18next
- **构建工具**: Vite 5
- **样式**: Less + CSS Modules

## 功能特性

### 1. 图像采集 (/upload)
- ✅ 多张图片上传
- ✅ 支持拖拽上传（桌面端）
- ✅ 支持拍照上传（移动端 Camera）
- ✅ 图片预览、删除、重拍
- ✅ 三大分组：闭眼表现、嘴部表现、肩部及上肢表现
- ✅ 医学示例与拍摄指引

### 2. 分析结果 (/result)
- ✅ 原始图像展示
- ✅ AI 热图分析
- ✅ FSHD 风险评估
- ✅ 特征识别说明
- ✅ 转诊建议

### 3. 响应式设计
- ✅ 移动端优先
- ✅ 支持未来迁移至小程序/App

## 项目结构

```
fshd-data-collection-frontend/
├── public/                 # 静态资源
├── sample/                 # 医学样例图片
├── src/
│   ├── assets/            # 资源文件（图片、字体等）
│   ├── components/        # 公共组件
│   │   ├── Header/        # 顶部导航
│   │   ├── ImageUploader/ # 图片上传组件
│   │   ├── GuideModal/    # 拍摄指引弹窗
│   │   └── ...
│   ├── pages/             # 页面组件
│   │   ├── Upload/        # 图像采集页
│   │   └── Result/        # 分析结果页
│   ├── hooks/             # 自定义 Hooks
│   ├── services/          # API 服务
│   ├── utils/             # 工具函数
│   ├── config/            # 配置文件
│   ├── locales/           # 国际化语言文件
│   ├── styles/            # 全局样式
│   ├── App.jsx            # 根组件
│   └── main.jsx           # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 图像规范

- **文件格式**: JPG / JPEG / PNG
- **文件大小**: ≤ 5MB
- **采集分组**:
  1. 闭眼表现（用力闭目不紧、自然闭眼露白）
  2. 嘴部表现（横向微笑、鼓腮/撅嘴异常）
  3. 肩部及上肢表现（翼状肩胛）

## 隐私与安全

- 所有上传数据均经过端到端加密处理
- 不涉及模型训练，仅负责图像采集与结果展示
- 符合医疗数据隐私保护规范

## 未来扩展

- [ ] 微信小程序版本
- [ ] iOS/Android 原生 App
- [ ] 离线模式支持
- [ ] 多语言支持（英文、日文等）

## License

Copyright © 2024. All rights reserved.
