// pages/index/index.js
const util = require('../../utils/util.js')
const quotes = require('../../utils/quotes.js')
const app = getApp()

Page({
  data: {
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    currentQuote: {
      text: '',
      author: ''
    },
    showVersionModal: false,
    showAboutModal: false,
    versionNotes: '',
    aboutDeveloper: ''
  },

  onLoad() {
    this.getRandomQuote()
    
    // 尝试从缓存获取用户信息，而不是自动调用API
    this.getUserInfoFromCache()
    
    // 加载版本说明和关于作者内容
    this.loadVersionNotes()
    this.loadAboutDeveloper()
  },

  // 加载版本说明
  loadVersionNotes() {
    // 直接使用硬编码的内容，因为微信小程序无法直接读取本地txt文件
    this.setData({
      versionNotes: '当前版本:1.0\n\n主要添加内容:\n 🏠 核心功能\n- 首页：励志名言展示，支持点击更换\n- 我的页面：用户登录/退出功能，全屏白色设计\n- 底部导航：带图标的标签栏\n\n 🎨 界面设计\n- 主题色：绿色系\n- 布局：简洁现代的卡片式设计\n- 交互：点击动画、悬停效果、加载状态\n- 4个主要页面：主页面，随机数生成页面，水电费平摊页面，我的页面'
    })
  },

  // 加载关于作者
  loadAboutDeveloper() {
    // 直接使用硬编码的内容，因为微信小程序无法直接读取本地txt文件
    this.setData({
      aboutDeveloper: '身份:独立开发者（在读大学生）\n\n功能:为解决大家有一个全能又方便的生活基础功能\n\n联系作者渠道:\n微信号:xin-_-winter\nQQ号:3595324642\n\n作者会抽出空闲时间会持续更新这个小程序的，也会尽最大能力解决和回复为大家的问题。\n\n感谢大家能够在众多选择中选择作者，大家的支持就是作者创作的动力！'
    })
  },

  // 显示版本说明弹窗
  showVersionNotes() {
    this.setData({
      showVersionModal: true
    })
  },

  // 隐藏版本说明弹窗
  hideVersionModal() {
    this.setData({
      showVersionModal: false
    })
  },

  // 显示关于作者弹窗
  showAboutDeveloper() {
    this.setData({
      showAboutModal: true
    })
  },

  // 隐藏关于作者弹窗
  hideAboutModal() {
    this.setData({
      showAboutModal: false
    })
  },

  // 从缓存获取用户信息
  getUserInfoFromCache() {
    try {
      const userInfo = wx.getStorageSync('userInfo')
      if (userInfo) {
        this.setData({
          userInfo: userInfo,
          hasUserInfo: true
        })
        // 同步到全局数据
        app.globalData.userInfo = userInfo
      }
    } catch (e) {
      console.error('从缓存获取用户信息失败:', e)
    }
  },

  // 随机获取名言
  getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length)
    const selectedQuote = quotes[randomIndex]
    
    // 判断名言长度（包含标点符号）
    const quoteLength = selectedQuote.text.length
    const isLongQuote = quoteLength > 15
    
    this.setData({
      currentQuote: {
        text: selectedQuote.text,
        author: selectedQuote.author,
        isLong: isLongQuote
      }
    })
  },

  // 每次显示页面时更新名言
  onShow() {
    this.getRandomQuote()
  },

  // 页面隐藏时重置状态
  onHide() {
    this.resetPageState()
  },

  // 页面卸载时重置状态
  onUnload() {
    this.resetPageState()
  },

  // 重置页面状态
  resetPageState() {
    this.setData({
      currentQuote: {
        text: '',
        author: ''
      }
    })
  },

  getUserInfo(e) {
    console.log(e)
    app.globalData.userInfo = e.detail.userInfo
    this.setData({
      userInfo: e.detail.userInfo,
      hasUserInfo: true
    })
  },

  // 导航到随机数页面
  navigateToRandom() {
    wx.navigateTo({
      url: '/pages/random/random',
      success: () => {
        console.log('导航到随机数页面成功')
      },
      fail: (err) => {
        console.error('导航失败:', err)
        util.showToast('页面跳转失败', 'error')
      }
    })
  },

  // 导航到水电费平摊页面
  navigateToUtility() {
    wx.navigateTo({
      url: '/pages/utility/utility',
      success: () => {
        console.log('导航到水电费平摊页面成功')
      },
      fail: (err) => {
        console.error('导航失败:', err)
        util.showToast('页面跳转失败', 'error')
      }
    })
  },

  // 导航到功能页面（保留原方法以防万一）
  navigateToFeature(e) {
    const featureId = e.currentTarget.dataset.id
    const url = `/pages/${featureId}/${featureId}`
    
    wx.navigateTo({
      url,
      success: () => {
        console.log(`导航到${featureId}页面成功`)
      },
      fail: (err) => {
        console.error('导航失败:', err)
        util.showToast('页面跳转失败', 'error')
      }
    })
  },

  // 显示功能介绍
  showFeatureInfo(e) {
    const index = e.currentTarget.dataset.index
    // 由于现在使用的是固定的功能卡片，移除对features数组的依赖
    wx.showModal({
      title: '功能介绍',
      content: '这是一个实用工具功能',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onShareAppMessage() {
    return {
      title: '馨冬万能小屋 - 实用工具集合',
      path: '/pages/index/index',
      imageUrl: '' // 可以设置分享图片
    }
  },

  onShareTimeline() {
    return {
      title: '馨冬万能小屋 - 实用工具集合',
      query: '',
      imageUrl: '' // 可以设置分享图片
    }
  }
})