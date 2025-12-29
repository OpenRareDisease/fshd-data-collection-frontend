/**
 * 应用常量配置
 */

// 图像上传配置
export const IMAGE_UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ACCEPTED_FILE_TYPES: ["image/jpeg", "image/jpg", "image/png"],
  ACCEPTED_EXTENSIONS: [".jpg", ".jpeg", ".png"],
  MAX_FILES_PER_CATEGORY: 10, // 每个分类最多上传10张
};

// 图像采集分类
export const IMAGE_CATEGORIES = {
  EYE: "eye",
  MOUTH: "mouth",
  SHOULDER: "shoulder",
};

// 分类配置
export const CATEGORY_CONFIG = [
  {
    key: IMAGE_CATEGORIES.EYE,
    icon: "EyeOutlined",
    color: "#1890ff",
    examples: [
      {
        title: "guide.eye.example1.title",
        descriptions: ["guide.eye.example1.desc1", "guide.eye.example1.desc2"],
        images: ["/sample/eye1.png", "/sample/eye2.png"],
      },
      {
        title: "guide.eye.example2.title",
        descriptions: ["guide.eye.example2.desc1"],
        images: ["/sample/eye3.png"],
      },
    ],
  },
  {
    key: IMAGE_CATEGORIES.MOUTH,
    icon: "SmileOutlined",
    color: "#52c41a",
    examples: [
      {
        title: "guide.mouth.example1.title",
        descriptions: ["guide.mouth.example1.desc1"],
        images: ["/sample/mouth1.png"],
      },
      {
        title: "guide.mouth.example2.title",
        descriptions: [
          "guide.mouth.example2.desc1",
          "guide.mouth.example2.desc2",
        ],
        images: ["/sample/lip1.png"],
      },
      {
        title: "guide.mouth.example3.title",
        descriptions: [
          "guide.mouth.example3.desc1",
          "guide.mouth.example3.desc2",
        ],
        images: ["/sample/face1.png"],
      },
    ],
  },
  {
    key: IMAGE_CATEGORIES.SHOULDER,
    icon: "UserOutlined",
    color: "#faad14",
    examples: [
      {
        title: "guide.shoulder.example1.title",
        descriptions: [
          "guide.shoulder.example1.desc1",
          "guide.shoulder.example1.action1",
          "guide.shoulder.example1.action2",
        ],
        images: ["/sample/shoulder1.png", "/sample/arms1.png"],
      },
    ],
  },
];

// 风险等级
export const RISK_LEVELS = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

// 风险阈值
export const RISK_THRESHOLDS = {
  HIGH: 0.7, // >= 70% 为高风险
  MEDIUM: 0.4, // 40% - 70% 为中风险
  // < 40% 为低风险
};

// API 端点配置
export const API_ENDPOINTS = {
  UPLOAD_IMAGE: "/api/upload",
  ANALYZE_IMAGE: "/api/analyze",
  GET_RESULT: "/api/result",
};

// 路由路径
export const ROUTES = {
  HOME: "/",
  UPLOAD: "/upload",
  RESULT: "/result",
};

// 响应式断点
export const BREAKPOINTS = {
  XS: 480,
  SM: 576,
  MD: 768,
  LG: 992,
  XL: 1200,
  XXL: 1600,
};

// 本地存储键名
export const STORAGE_KEYS = {
  LANGUAGE: "fshd_language",
  UPLOAD_DATA: "fshd_upload_data",
  ANALYSIS_RESULT: "fshd_analysis_result",
};
