// 工具函数库

/**
 * 格式化日期
 * @param {Date} date 日期对象
 * @returns {string} 格式化后的日期字符串
 */
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

/**
 * 数字格式化（补零）
 * @param {number} n 数字
 * @returns {string} 格式化后的字符串
 */
const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

/**
 * 生成指定范围的随机整数
 * @param {number} min 最小值
 * @param {number} max 最大值
 * @returns {number} 随机整数
 */
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * 生成指定范围的小数
 * @param {number} min 最小值
 * @param {number} max 最大值
 * @param {number} decimal 小数位数
 * @returns {number} 随机小数
 */
const getRandomFloat = (min, max, decimal = 2) => {
  return Number((Math.random() * (max - min) + min).toFixed(decimal))
}

/**
 * 生成随机字符串
 * @param {number} length 字符串长度
 * @param {string} type 字符类型：number, letter, mixed, symbol
 * @returns {string} 随机字符串
 */
const getRandomString = (length, type = 'mixed') => {
  let chars = ''
  
  switch (type) {
    case 'number':
      chars = '0123456789'
      break
    case 'letter':
      chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
      break
    case 'symbol':
      chars = '!@#$%^&*()_+-=[]{}|;:,.<>?'
      break
    case 'mixed':
    default:
      chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
      break
  }
  
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  
  return result
}

/**
 * 从数组中随机选择一个元素
 * @param {Array} array 数组
 * @returns {*} 随机选择的元素
 */
const getRandomFromArray = (array) => {
  if (!array || array.length === 0) return null
  return array[Math.floor(Math.random() * array.length)]
}

/**
 * 计算平均分摊费用
 * @param {number} totalAmount 总金额
 * @param {number} peopleCount 人数
 * @returns {number} 每人应付金额
 */
const calculateAverageSplit = (totalAmount, peopleCount) => {
  if (peopleCount <= 0) return 0
  return Number((totalAmount / peopleCount).toFixed(2))
}

/**
 * 按比例分摊费用
 * @param {number} totalAmount 总金额
 * @param {Array} ratios 比例数组
 * @returns {Array} 分摊结果数组
 */
const calculateRatioSplit = (totalAmount, ratios) => {
  const totalRatio = ratios.reduce((sum, ratio) => sum + ratio, 0)
  if (totalRatio === 0) return ratios.map(() => 0)
  
  return ratios.map(ratio => {
    return Number((totalAmount * ratio / totalRatio).toFixed(2))
  })
}

/**
 * 保存数据到本地存储
 * @param {string} key 存储键
 * @param {*} data 存储数据
 */
const saveToStorage = (key, data) => {
  try {
    wx.setStorageSync(key, data)
    return true
  } catch (e) {
    console.error('存储失败:', e)
    return false
  }
}

/**
 * 从本地存储获取数据
 * @param {string} key 存储键
 * @param {*} defaultValue 默认值
 * @returns {*} 存储的数据
 */
const getFromStorage = (key, defaultValue = null) => {
  try {
    const data = wx.getStorageSync(key)
    return data !== '' ? data : defaultValue
  } catch (e) {
    console.error('读取失败:', e)
    return defaultValue
  }
}

/**
 * 显示提示信息
 * @param {string} title 提示内容
 * @param {string} icon 图标类型：success, error, loading, none
 * @param {number} duration 持续时间
 */
const showToast = (title, icon = 'none', duration = 2000) => {
  wx.showToast({
    title,
    icon,
    duration
  })
}

/**
 * 显示确认对话框
 * @param {string} content 对话框内容
 * @param {string} title 对话框标题
 * @returns {Promise} 用户选择结果
 */
const showModal = (content, title = '提示') => {
  return new Promise((resolve) => {
    wx.showModal({
      title,
      content,
      success: (res) => {
        resolve(res.confirm)
      }
    })
  })
}

module.exports = {
  formatTime,
  formatNumber,
  getRandomInt,
  getRandomFloat,
  getRandomString,
  getRandomFromArray,
  calculateAverageSplit,
  calculateRatioSplit,
  saveToStorage,
  getFromStorage,
  showToast,
  showModal
}