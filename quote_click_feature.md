# 首页名言点击更换功能实现

## 功能说明
用户现在可以通过点击首页顶部的名人名言区域来更换不同的名言。

## 实现的修改

### 1. WXML文件修改 (`pages/index/index.wxml`)
- 在名言区域的容器 `<view class="quote-section">` 上添加了点击事件绑定：
  ```xml
  <view class="quote-section" bindtap="getRandomQuote">
  ```

### 2. WXSS文件修改 (`pages/index/index.wxss`)
- 为名言区域添加了点击效果：
  ```css
  .quote-section {
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .quote-section:active {
    transform: scale(0.98);
    opacity: 0.8;
  }
  ```
- 添加了用户提示：
  ```css
  .quote-section::after {
    content: '🔄 点击换一句';
    position: absolute;
    bottom: 5rpx;
    right: 20rpx;
    font-size: 16rpx;
    color: rgba(255, 255, 255, 0.7);
    background: rgba(0, 0, 0, 0.3);
    padding: 4rpx 8rpx;
    border-radius: 10rpx;
  }
  ```

### 3. JS文件 (`pages/index/index.js`)
- 已存在的 `getRandomQuote()` 方法被复用：
  ```javascript
  getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length)
    const selectedQuote = quotes[randomIndex]
    
    const quoteLength = selectedQuote.text.length
    const isLongQuote = quoteLength > 15
    
    this.setData({
      currentQuote: {
        text: selectedQuote.text,
        author: selectedQuote.author,
        isLong: isLongQuote
      }
    })
  }
  ```

## 功能特点
1. **丰富的名言库**：包含50条精选的中外名人名言
2. **智能布局**：根据名言长度自动选择单行或双行显示
3. **视觉反馈**：点击时有缩放和透明度变化效果
4. **用户引导**：右下角显示"🔄 点击换一句"提示
5. **随机性**：每次点击都会随机选择不同的名言

## 使用方法
用户只需点击首页顶部图片下方的名言区域，即可看到新的名言内容。每次点击都会随机显示一条不同的名言。

## 技术细节
- 使用微信小程序的事件绑定机制 `bindtap`
- 利用CSS3的 `transform` 和 `transition` 实现点击动画
- 通过 `Math.random()` 实现名言的随机选择
- 根据文字长度自动切换显示样式（>15字为长名言）