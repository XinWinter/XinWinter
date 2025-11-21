Page({
  data: {
    userInfo: null,
    hasUserInfo: false,
    canIUseGetUserProfile: false,
    canIUseOpenData: false,
    loginStatus: '未登录',
    lastLoginTime: '',
    isLoginProcessing: false // 添加登录处理状态
  },

  onLoad: function() {
    // 检查是否支持getUserProfile
    if (wx.getUserProfile) {
      this.setData({
        canIUseGetUserProfile: true
      })
    }
    
    // 检查是否可以使用开放数据
    if (wx.canIUse('open-data.type.userAvatarUrl')) {
      this.setData({
        canIUseOpenData: true
      })
    }
    
    // 获取用户信息
    this.getUserInfo()
    
    // 检查登录状态
    this.checkLoginStatus()
  },

  // 获取用户信息
  getUserInfo: function() {
    try {
      // 尝试从缓存获取用户信息
      const userInfo = wx.getStorageSync('userInfo')
      if (userInfo) {
        this.setData({
          userInfo: userInfo,
          hasUserInfo: true
        })
      }
    } catch (e) {
      console.error('获取用户信息失败:', e)
    }
  },

  // 检查登录状态
  checkLoginStatus: function() {
    try {
      const loginTime = wx.getStorageSync('loginTime')
      const sessionId = wx.getStorageSync('sessionId')
      
      if (loginTime && sessionId) {
        const loginDate = new Date(loginTime)
        const now = new Date()
        const diffHours = (now - loginDate) / (1000 * 60 * 60)
        
        if (diffHours < 24) {
          this.setData({
            loginStatus: '已登录',
            lastLoginTime: this.formatDate(loginDate)
          })
        } else {
          this.setData({
            loginStatus: '登录已过期',
            lastLoginTime: this.formatDate(loginDate)
          })
        }
      }
    } catch (e) {
      console.error('检查登录状态失败:', e)
    }
  },

  // 格式化日期
  formatDate: function(date) {
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = date.getHours().toString().padStart(2, '0')
    const minute = date.getMinutes().toString().padStart(2, '0')
    return `${year}年${month}月${day}日 ${hour}:${minute}`
  },

  // 获取用户信息（新版API）
  getUserProfile: function(e) {
    // 防抖处理：如果正在登录中，直接返回
    if (this.data.isLoginProcessing) {
      wx.showToast({
        title: '正在登录中，请稍候',
        icon: 'none'
      })
      return
    }
    
    // 设置登录处理状态
    this.setData({
      isLoginProcessing: true
    })
    
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: (res) => {
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true,
          isLoginProcessing: false // 重置登录状态
        })
        
        // 保存用户信息到本地
        try {
          wx.setStorageSync('userInfo', res.userInfo)
          wx.setStorageSync('loginTime', new Date().toISOString())
          wx.setStorageSync('sessionId', 'session_' + Date.now())
        } catch (e) {
          console.error('保存用户信息失败:', e)
        }
        
        // 更新登录状态
        this.checkLoginStatus()
        
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        })
      },
      fail: (err) => {
        console.error('获取用户信息失败:', err)
        this.setData({
          isLoginProcessing: false // 重置登录状态
        })
        
        wx.showToast({
          title: '获取用户信息失败',
          icon: 'none'
        })
      }
    })
  },

  // 旧版获取用户信息
  getUserInfoOld: function(e) {
    if (e.detail.userInfo) {
      this.setData({
        userInfo: e.detail.userInfo,
        hasUserInfo: true
      })
      
      // 保存用户信息到本地
      try {
        wx.setStorageSync('userInfo', e.detail.userInfo)
        wx.setStorageSync('loginTime', new Date().toISOString())
        wx.setStorageSync('sessionId', 'session_' + Date.now())
      } catch (e) {
        console.error('保存用户信息失败:', e)
      }
      
      // 更新登录状态
      this.checkLoginStatus()
    }
  },

  // 退出登录
  logout: function() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          try {
            // 清除本地存储的用户信息
            wx.removeStorageSync('userInfo')
            wx.removeStorageSync('loginTime')
            wx.removeStorageSync('sessionId')
            
            this.setData({
              userInfo: null,
              hasUserInfo: false,
              loginStatus: '未登录',
              lastLoginTime: ''
            })
            
            wx.showToast({
              title: '已退出登录',
              icon: 'success'
            })
          } catch (e) {
            console.error('退出登录失败:', e)
            wx.showToast({
              title: '退出登录失败',
              icon: 'none'
            })
          }
        }
      }
    })
  },


})