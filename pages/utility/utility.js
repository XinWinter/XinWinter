// pages/utility/utility.js
Page({
  data: {
    waterCost: '',
    electricityCost: '',
    otherCost: '',
    deleteMode: null, // null: 正常模式, 'select': 选择模式
    bottomButtonText: '查询', // 底部按钮文本
    bottomButtonAction: 'query', // 底部按钮动作
    users: [
      {
        id: 1,
        userName: '',
        userRatio: '1',
        selected: false,
        deleted: false,  // 初始用户未删除
        hasError: false  // 新增：用于标记错误状态
      }
    ],
    // 验证状态
    hasValidationError: false,
    validationMessage: '',
    // 结果展示相关
    showResult: false,
    totalAmount: '',
    userResults: []
  },

  onLoad() {
    console.log('水电费平摊页面加载')
  },

  onReady: function () {
    console.log('水电费平摊页面渲染完成')
  },

  onShow: function () {
    console.log('水电费平摊页面显示')
  },

  // 返回主页面
  goBack() {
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

  // 显示设置（暂时用toast提示）
  showSettings() {
    wx.showToast({
      title: '设置功能开发中',
      icon: 'none',
      duration: 2000
    })
  },

  // 切换删除模式
  toggleDeleteMode: function() {
    var currentMode = this.data.deleteMode
    var bottomButtonAction = this.data.bottomButtonAction
    var users = this.data.users
    
    if (currentMode === null) {
      // 绿底查询 → 橙底退出删除模式
      this.setData({
        deleteMode: 'select',
        bottomButtonText: '退出删除模式',
        bottomButtonAction: 'back'
      })
      // 清除所有选中状态
      users.forEach(function(user) {
        user.selected = false
      })
      this.setData({
        users: users
      })
    } else if (currentMode === 'select' && bottomButtonAction === 'delete') {
      // 红底删除状态：点击垃圾桶等同于点击删除按钮
      this.deleteSelectedUsers()
    } else if (currentMode === 'select' && bottomButtonAction === 'back') {
      // 橙底退出删除模式 → 紫底重置
      this.setData({
        deleteMode: 'select',
        bottomButtonText: '重置',
        bottomButtonAction: 'reset'
      })
    } else if (currentMode === 'select' && bottomButtonAction === 'reset') {
      // 紫底重置 → 橙底退出删除模式
      this.setData({
        deleteMode: 'select',
        bottomButtonText: '退出删除模式',
        bottomButtonAction: 'back'
      })
    }
  },

  // 选择用户
  selectUser: function(e) {
    if (this.data.deleteMode !== 'select') return
    
    var index = e.currentTarget.dataset.index
    var users = this.data.users
    users[index].selected = !users[index].selected
    
    this.setData({
      users: users
    })
    
    // 检查是否有用户被选中，动态改变底部按钮
    var hasSelected = users.some(function(user) { return user.selected })
    if (hasSelected) {
      this.setData({
        bottomButtonText: '删除',
        bottomButtonAction: 'delete'
      })
    } else {
      this.setData({
        bottomButtonText: '退出删除模式',
        bottomButtonAction: 'back'
      })
    }
  },

  // 水费输入
  onWaterCostInput: function(e) {
    var value = e.detail.value
    // 只允许输入数字和小数点
    value = value.replace(/[^\d.]/g, '')
    // 确保只有一个小数点
    var parts = value.split('.')
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('')
    }
    this.setData({
      waterCost: value
    })
    this.savePageState()
  },

  // 电费输入
  onElectricityCostInput: function(e) {
    var value = e.detail.value
    // 只允许输入数字和小数点
    value = value.replace(/[^\d.]/g, '')
    // 确保只有一个小数点
    var parts = value.split('.')
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('')
    }
    this.setData({
      electricityCost: value
    })
    this.savePageState()
  },

  // 其他费用输入
  onOtherCostInput: function(e) {
    var value = e.detail.value
    // 只允许输入数字和小数点
    value = value.replace(/[^\d.]/g, '')
    // 确保只有一个小数点
    var parts = value.split('.')
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('')
    }
    this.setData({
      otherCost: value
    })
    this.savePageState()
  },

  // 用户名输入
  onUserNameInput: function(e) {
    var index = e.currentTarget.dataset.index
    var value = e.detail.value
    var users = this.data.users
    users[index].userName = value
    // 清除错误状态
    users[index].hasError = false
    this.setData({
      users: users
    })
    this.savePageState()
  },

  // 比例输入
  onUserRatioInput: function(e) {
    var index = e.currentTarget.dataset.index
    var value = e.detail.value
    // 只允许输入数字
    value = value.replace(/[^\d]/g, '')
    var users = this.data.users
    users[index].userRatio = value
    // 清除错误状态
    users[index].hasError = false
    this.setData({
      users: users
    })
    this.savePageState()
  },

  // 添加用户
  addUser: function() {
    var users = this.data.users
    var newId = users.length > 0 ? Math.max.apply(Math, users.map(function(u) { return u.id })) + 1 : 1
    users.push({
      id: newId,
      userName: '',
      userRatio: '1',
      selected: false,
      deleted: false,
      hasError: false  // 新用户默认无错误
    })
    this.setData({
      users: users
    })
    this.savePageState()
  },

  // 处理底部按钮点击
  handleBottomButton: function() {
    if (this.data.showResult) {
      // 返回查询模式
      this.setData({
        showResult: false,
        totalAmount: '',
        userResults: []
      })
      return
    }
    
    var action = this.data.bottomButtonAction
    
    if (action === 'query') {
      this.queryData()
    } else if (action === 'confirmQuery') {
      // 先检查是否还有信息不全的用户
      var users = this.data.users
      var hasIncompleteUsers = users.some(function(user) {
        return !user.userName || !user.userRatio || user.userRatio === ''
      })
      
      if (!hasIncompleteUsers) {
        // 如果所有用户信息都完整，直接执行查询
        this.setData({
          bottomButtonText: '查询',
          bottomButtonAction: 'query',
          hasValidationError: false,
          validationMessage: ''
        })
        this.executeQuery()
      } else {
        // 否则显示确认对话框
        var self = this
        wx.showModal({
          title: '确认查询',
          content: '确认查询会自动删除信息不全的内容，是否继续？',
          success: function(res) {
            if (res.confirm) {
              self.executeQuery()
            }
          }
        })
      }
    } else if (action === 'back') {
      // 返回查询模式
      this.setData({
        deleteMode: null,
        bottomButtonText: '查询',
        bottomButtonAction: 'query',
        hasValidationError: false,
        validationMessage: ''
      })
      // 清除所有选中状态和错误状态
      var users = this.data.users
      users.forEach(function(user) {
        user.selected = false
        user.hasError = false
      })
      this.setData({
        users: users
      })
    } else if (action === 'delete') {
      this.deleteSelectedUsers()
    } else if (action === 'reset') {
      // 重置模式：清除所有用户数据
      this.resetAllUsers()
    }
  },

  // 检查是否有用户被选中
  hasSelectedUsers: function() {
    return this.data.users.some(function(user) {
      return user.selected
    })
  },

  // 删除选中的用户
  deleteSelectedUsers: function() {
    var users = this.data.users
    var selectedUsers = users.filter(function(user) { return user.selected })
    
    if (selectedUsers.length === 0) {
      wx.showToast({
        title: '请选择要删除的用户',
        icon: 'none',
        duration: 2000
      })
      return
    }
    
    var self = this
    wx.showModal({
      title: '确认删除',
      content: '确定要删除选中的' + selectedUsers.length + '个用户吗？',
      success: function(res) {
        if (res.confirm) {
          // 完全移除选中的用户
          var updatedUsers = users.filter(function(user) { return !user.selected })
          
          // 重新编号用户ID
          var renumberedUsers = updatedUsers.map(function(user, index) {
            return {
              id: index + 1,
              userName: user.userName,
              userRatio: user.userRatio,
              selected: false,
              deleted: false,
              hasError: false  // 重置错误状态
            }
          })
          
          self.setData({
            users: renumberedUsers,
            deleteMode: 'select',
            bottomButtonText: '退出删除模式',
            bottomButtonAction: 'back'
          })
          
          wx.showToast({
            title: '删除成功',
            icon: 'success',
            duration: 1500
          })
        }
      }
    })
  },

  // 重置所有用户数据
  resetAllUsers: function() {
    var self = this
    wx.showModal({
      title: '确认重置',
      content: '确定要重置所有用户数据吗？此操作不可恢复。',
      success: function(res) {
        if (res.confirm) {
          // 重置为1个空用户
          self.setData({
            users: [{
              id: 1,
              userName: '',
              userRatio: '1',
              selected: false,
              deleted: false,
              hasError: false  // 重置后用户无错误
            }],
            deleteMode: 'select',
            bottomButtonText: '退出删除模式',
            bottomButtonAction: 'back',
            hasValidationError: false,
            validationMessage: ''
          })
          
          wx.showToast({
            title: '重置成功',
            icon: 'success',
            duration: 1500
          })
        }
      }
    })
  },

  // 查询功能
  queryData: function() {
    var data = this.data
    var waterCost = data.waterCost
    var electricityCost = data.electricityCost
    var otherCost = data.otherCost
    var users = data.users
    
    // 如果是确认查询模式，直接执行查询逻辑
    if (data.bottomButtonAction === 'confirmQuery') {
      this.executeQuery()
      return
    }

    // 验证输入
    if (!waterCost && !electricityCost && !otherCost) {
      wx.showToast({
        title: '请至少输入一项费用',
        icon: 'none',
        duration: 2000
      })
      return
    }

    // 检查用户信息完整性，标记有错误的用户
    var hasIncompleteUsers = false
    var updatedUsers = users.map(function(user) {
      var hasError = !user.userName || !user.userRatio || user.userRatio === ''
      if (hasError) {
        hasIncompleteUsers = true
      }
      // 使用Object.assign替代对象展开运算符
      var updatedUser = Object.assign({}, user)
      updatedUser.hasError = hasError
      return updatedUser
    })

    // 更新用户错误状态
    this.setData({
      users: updatedUsers
    })

    // 如果有信息不全的用户
    if (hasIncompleteUsers) {
      // 改变按钮状态为确认查询
      this.setData({
        bottomButtonText: '确认查询',
        bottomButtonAction: 'confirmQuery',
        hasValidationError: true,
        validationMessage: '确认查询会自动删除信息不全的内容'
      })
      
      // 显示提示信息
      wx.showToast({
        title: '请完善信息或确认删除',
        icon: 'none',
        duration: 2000
      })
      return
    }

    // 重置按钮状态，确保不是确认查询模式
    this.setData({
      bottomButtonText: '查询',
      bottomButtonAction: 'query',
      hasValidationError: false,
      validationMessage: ''
    })

    // 如果所有信息都完整，直接执行查询
    this.executeQuery()
  },

  // 执行实际查询逻辑
  executeQuery: function() {
    var data = this.data
    var waterCost = data.waterCost
    var electricityCost = data.electricityCost
    var otherCost = data.otherCost
    var users = data.users
    
    // 过滤掉有错误的用户（信息不全的用户）
    var validUsers = users.filter(function(user) { 
      return user.userName && user.userRatio && user.userRatio !== '' 
    })
    
    if (validUsers.length === 0) {
      wx.showToast({
        title: '没有有效的用户信息',
        icon: 'none',
        duration: 2000
      })
      return
    }

    // 计算总费用
    var totalCost = parseFloat(waterCost || 0) + parseFloat(electricityCost || 0) + parseFloat(otherCost || 0)
    
    // 计算总比例
    var totalRatio = validUsers.reduce(function(sum, user) { return sum + parseFloat(user.userRatio || 0) }, 0)
    
    // 计算每个用户应分摊费用
    var userResults = []
    validUsers.forEach(function(user) {
      var userCost = totalCost * (parseFloat(user.userRatio || 0) / totalRatio)
      var percentage = (parseFloat(user.userRatio || 0) / totalRatio * 100).toFixed(2)
      userResults.push({
        name: user.userName,
        amount: userCost.toFixed(2),
        ratio: percentage + '%'
      })
    })

    // 更新用户列表，移除信息不全的用户
    this.setData({
      users: validUsers.map(function(user, index) {
        // 使用Object.assign替代对象展开运算符
        var updatedUser = Object.assign({}, user)
        updatedUser.id = index + 1
        updatedUser.hasError = false
        return updatedUser
      }),
      bottomButtonText: '查询',
      bottomButtonAction: 'query',
      hasValidationError: false,
      validationMessage: '',
      // 显示结果
      showResult: true,
      totalAmount: totalCost.toFixed(2),
      userResults: userResults
    })
  },

  onShareAppMessage() {
    return {
      title: '馨冬万能小屋 - 水电费平摊',
      path: '/pages/utility/utility'
    }
  }
})