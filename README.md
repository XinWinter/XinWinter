# 馨冬万能小屋微信小程序

## 项目简介

馨冬万能小屋是一款实用的微信小程序，集成了多种日常工具功能，包括随机数生成器和水电费平摊计算器。小程序采用现代化的设计风格，界面简洁美观，操作便捷。

## 主要功能

### 🎲 随机数生成器
- **整数随机数**：支持自定义范围的整数生成
- **小数随机数**：支持自定义范围和小数位数的小数生成
- **随机字符串**：支持生成数字、字母、特殊字符组合的随机字符串
- **随机选择**：从给定选项中随机选择一个结果
- **历史记录**：保存生成历史，方便查看和复用

### 💰 水电费平摊计算器
- **用户管理**：添加、删除参与分摊的用户
- **费用输入**：支持水费、电费、燃气费等多项费用输入
- **分摊方式**：
  - 平均分摊：所有用户平均分摊总费用
  - 比例分摊：按自定义比例分摊费用
- **结果展示**：详细的分摊结果和费用明细
- **结果导出**：支持将结果复制到剪贴板
- **历史记录**：保存分摊记录，便于查询

## 技术架构

### 技术栈
- **前端框架**：微信小程序原生开发
- **开发语言**：JavaScript、WXML、WXSS
- **数据存储**：微信小程序本地存储 (wx.setStorageSync/wx.getStorageSync)

### 项目结构
```
all_purpose_cabin/
├── app.js                 # 小程序入口文件
├── app.json              # 小程序配置文件
├── app.wxss              # 全局样式文件
├── sitemap.json          # 站点地图配置
├── pages/                # 页面目录
│   ├── index/            # 首页
│   │   ├── index.js      # 页面逻辑
│   │   ├── index.json    # 页面配置
│   │   ├── index.wxml    # 页面结构
│   │   └── index.wxss    # 页面样式
│   ├── random/           # 随机数页面
│   │   ├── random.js
│   │   ├── random.json
│   │   ├── random.wxml
│   │   └── random.wxss
│   └── utility/          # 工具箱页面
│       ├── utility.js
│       ├── utility.json
│       ├── utility.wxml
│       └── utility.wxss
├── utils/                # 工具函数
│   └── util.js           # 通用工具函数库
└── images/               # 图片资源目录
```

## 核心功能实现

### 随机数生成算法
```javascript
// 整数随机数
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 小数随机数
const getRandomFloat = (min, max, decimal = 2) => {
  return Number((Math.random() * (max - min) + min).toFixed(decimal))
}

// 字符串随机数
const getRandomString = (length, type = 'mixed') => {
  // 根据类型选择字符集
  // 生成指定长度的随机字符串
}
```

### 费用分摊算法
```javascript
// 平均分摊
const calculateAverageSplit = (totalAmount, peopleCount) => {
  return Number((totalAmount / peopleCount).toFixed(2))
}

// 比例分摊
const calculateRatioSplit = (totalAmount, ratios) => {
  const totalRatio = ratios.reduce((sum, ratio) => sum + ratio, 0)
  return ratios.map(ratio => {
    return Number((totalAmount * ratio / totalRatio).toFixed(2))
  })
}
```

## 界面设计

### 设计理念
- **简洁明了**：采用卡片式布局，信息层次清晰
- **色彩搭配**：使用清新的绿色主题，营造舒适的使用体验
- **交互友好**：流畅的动画效果和即时反馈

### 页面布局
- **底部导航**：三个主要功能模块快速切换
- **响应式设计**：适配不同屏幕尺寸的设备
- **组件化开发**：可复用的UI组件，提高开发效率

## 数据存储

### 本地存储策略
- **历史记录**：最多保存20条随机数记录和10条分摊记录
- **用户配置**：保存用户的偏好设置
- **数据格式**：使用JSON格式存储，便于读写

### 数据管理
```javascript
// 保存数据
const saveToStorage = (key, data) => {
  try {
    wx.setStorageSync(key, data)
    return true
  } catch (e) {
    console.error('存储失败:', e)
    return false
  }
}

// 读取数据
const getFromStorage = (key, defaultValue = null) => {
  try {
    const data = wx.getStorageSync(key)
    return data !== '' ? data : defaultValue
  } catch (e) {
    console.error('读取失败:', e)
    return defaultValue
  }
}
```

## 用户体验优化

### 性能优化
- **图片资源压缩**：减少加载时间
- **代码分包**：按需加载，提高启动速度
- **缓存策略**：合理使用本地缓存

### 交互优化
- **加载提示**：异步操作时显示加载状态
- **错误处理**：友好的错误提示和异常处理
- **操作反馈**：按钮点击、数据保存等操作的即时反馈

## 开发和部署

### 开发环境
- **微信开发者工具**：用于小程序开发和调试
- **版本控制**：建议使用Git进行代码管理
- **代码规范**：遵循ESLint代码规范

### 部署流程
1. 在微信开发者工具中上传代码
2. 提交审核
3. 审核通过后发布

## 扩展功能规划

### 短期规划
- **记账本功能**：日常收支记录和管理
- **单位换算器**：长度、重量、温度等单位换算
- **二维码生成器**：文本、网址等二维码生成

### 长期规划
- **数据分析**：费用趋势分析和统计图表
- **提醒事项**：重要事项提醒功能
- **多语言支持**：支持英文等其他语言

## 贡献指南

欢迎提交Issue和Pull Request来改进这个项目。

### 开发规范
1. 代码风格保持一致
2. 添加必要的注释
3. 确保功能正常工作
4. 遵循微信小程序开发规范

## 许可证

本项目采用MIT许可证，详情请查看LICENSE文件。

## 联系方式

如有问题或建议，欢迎通过以下方式联系：
- 提交GitHub Issue
- 发送邮件反馈

---

**馨冬万能小屋** - 让生活更简单 🏠✨