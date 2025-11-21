// pages/random/random.js
Page({
  data: {
    allowRepeat: true,
    errorMessage: '',
    generatedNumbers: [],
    minValue: '',
    maxValue: '',
    countValue: '',
    // 历史记录
    history: [],
    // 当前查看的历史记录索引
    currentHistoryIndex: 0,
    // 查看模式
    isViewMode: false,
    viewRecord: null
  },

  onLoad: function (options) {
    this.loadHistory()
    // 移除自定义动画，使用微信默认页面切换特效
  },

  onShow: function() {
    this.loadHistory()
    // 移除自定义动画，使用微信默认页面切换特效
  },



  // 加载历史记录
  loadHistory: function() {
    try {
      const history = wx.getStorageSync('random_history') || []
      this.setData({ 
        history,
        currentHistoryIndex: 0 // 重置索引
      })
    } catch (e) {
      console.error('加载历史记录失败:', e)
    }
  },

  // 保存历史记录
  saveHistory: function(minVal, maxVal, countVal, numbers, allowRepeat) {
    try {
      const history = this.data.history
      const newRecord = {
        minVal: minVal,
        maxVal: maxVal,
        count: countVal,
        allowRepeat: allowRepeat, // 使用传入的参数
        numbers: numbers, // 保存完整的数字信息，包括颜色
        time: this.formatTime(new Date())
      }
      
      history.unshift(newRecord)
      // 只保留最近5次记录
      if (history.length > 5) {
        history.pop()
      }
      
      wx.setStorageSync('random_history', history)
      this.setData({ history })
    } catch (e) {
      console.error('保存历史记录失败:', e)
    }
  },

  // 格式化时间
  formatTime: function(date) {
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = date.getHours()
    const minute = date.getMinutes()
    const second = date.getSeconds()
    
    return `${year}-${month < 10 ? '0' + month : month}-${day < 10 ? '0' + day : day} ${hour < 10 ? '0' + hour : hour}:${minute < 10 ? '0' + minute : minute}:${second < 10 ? '0' + second : second}`
  },

  // 返回主页面
  goBack: function() {
    wx.navigateBack({
      delta: 1,
      fail: function() {
        // 如果无法返回，则直接跳转到首页
        wx.redirectTo({
          url: '/pages/index/index',
          fail: function() {
            // 如果redirectTo也失败，尝试switchTab
            wx.switchTab({
              url: '/pages/index/index'
            })
          }
        })
      }
    })
  },

  // 显示设置窗口 - 循环切换历史记录
  showSettings: function() {
    const { history, currentHistoryIndex } = this.data
    
    if (history.length === 0) {
      wx.showToast({
        title: '暂无历史记录',
        icon: 'none'
      })
      return
    }
    
    // 如果当前不在查看模式，则从第一条记录开始查看
    if (!this.data.isViewMode) {
      this.setData({
        currentHistoryIndex: 0
      })
      this.viewHistoryRecord(history[0])
      
      wx.showToast({
        title: `查看第1条记录`,
        icon: 'none',
        duration: 1000
      })
      return
    }
    
    // 计算下一个索引，实现循环
    let nextIndex = currentHistoryIndex + 1
    if (nextIndex >= history.length) {
      nextIndex = 0 // 回到第一个
    }
    
    // 更新当前索引并查看对应的历史记录
    this.setData({
      currentHistoryIndex: nextIndex
    })
    
    this.viewHistoryRecord(history[nextIndex])
    
    // 显示当前查看的是第几条记录
    wx.showToast({
      title: `查看第${nextIndex + 1}条记录`,
      icon: 'none',
      duration: 1000
    })
  },

  // 查看历史记录详情
  viewHistoryRecord: function(record) {
    // 设置查看模式，使用保存的原始颜色
    this.setData({
      isViewMode: true,
      viewRecord: record,
      minValue: record.minVal.toString(),
      maxValue: record.maxVal.toString(),
      countValue: record.count.toString(),
      allowRepeat: record.allowRepeat,
      errorMessage: '',
      generatedNumbers: record.numbers // 直接使用保存的数字和颜色信息
    })
  },

  // 获取随机颜色
  getRandomColor: function() {
    const colors = [
      '#F7A6AC', '#F7B2C7', '#F3BBB1', '#EEC78A', '#EEE9A2',
      '#CBE4B1', '#B3DDCB', '#B8E5FA', '#E7D3ED'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  },

  // 退出查看历史记录
  exitViewMode: function() {
    this.setData({
      isViewMode: false,
      viewRecord: null,
      generatedNumbers: [],
      currentHistoryIndex: 0 // 重置索引
    })
  },

  // 输入框事件处理
  onMinInput: function(e) {
    this.setData({
      minValue: e.detail.value
    });
  },

  onMaxInput: function(e) {
    this.setData({
      maxValue: e.detail.value
    });
  },

  onCountInput: function(e) {
    this.setData({
      countValue: e.detail.value
    });
  },

  // 切换重复开关
  onRepeatChange: function(e) {
    this.setData({
      allowRepeat: e.detail.value
    })
  },

  // 生成随机数
  generateNumbers: function() {
    // 获取输入值，如果为空则使用默认值
    const minVal = this.data.minValue ? parseInt(this.data.minValue) : 0;
    const maxVal = this.data.maxValue ? parseInt(this.data.maxValue) : 100;
    const countVal = this.data.countValue ? parseInt(this.data.countValue) : 1;
    const allowRepeat = this.data.allowRepeat; // 获取当前开关状态
    
    this.performGeneration(minVal, maxVal, countVal, allowRepeat);
  },

  // 执行生成逻辑
  performGeneration: function(minVal, maxVal, countVal, allowRepeat) {
    // 清除之前的错误信息
    this.setData({
      errorMessage: '',
      generatedNumbers: []
    });

    // 验证最大值限制
    if (maxVal > 999999999) {
      this.setData({
        errorMessage: '最大值不能超过999999999'
      });
      return;
    }

    // 验证输入
    if (minVal > maxVal) {
      this.setData({
        errorMessage: '生成的数字范围最小值不能大于最大值'
      });
      return;
    }

    const availableRange = maxVal - minVal + 1;
    
    if (!allowRepeat && countVal > availableRange) {
      this.setData({
        errorMessage: '生成数字数量不能大于可生成的范围'
      });
      return;
    }

    // 生成随机数
    const numbers = [];
    const usedNumbers = new Set();
    
    for (let i = 0; i < countVal; i++) {
      let randomNum;
      
      if (allowRepeat) {
        randomNum = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
      } else {
        do {
          randomNum = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
        } while (usedNumbers.has(randomNum));
        usedNumbers.add(randomNum);
      }
      
      // 随机选择颜色
      const colors = [
        '#F7A6AC', '#F7B2C7', '#F3BBB1', '#EEC78A', '#EEE9A2',
        '#CBE4B1', '#B3DDCB', '#B8E5FA', '#E7D3ED'
      ];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      numbers.push({
        value: randomNum,
        color: randomColor
      });
    }

    this.setData({
      generatedNumbers: numbers
    });
    
    // 保存历史记录
    this.saveHistory(minVal, maxVal, countVal, numbers, allowRepeat);
  }
})