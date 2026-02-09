# 登录页面文档

## 概述

登录页面提供用户授权和注册功能，使用微信授权登录方式，确保用户能够安全便捷地访问应用。

## 功能特性

### 1. 微信一键登录
- 使用微信官方授权登录
- 自动获取微信登录code
- 后端验证并生成token
- 安全可靠的认证机制

### 2. 登录状态管理
- 自动检测登录状态
- Token有效期管理
- 登录过期自动跳转
- 支持登录后重定向

### 3. 用户体验优化
- 优雅的UI设计
- 明暗主题支持
- 加载状态反馈
- 友好的错误提示

## 页面结构

```
pages/login/
├── login.ts          # 页面逻辑
├── login.wxml        # 页面结构
├── login.wxss        # 页面样式
├── login.json        # 页面配置
└── README.md         # 本文档
```

## 使用方式

### 页面跳转

#### 1. 从app.ts自动检查

应用启动时会自动检查登录状态：

```typescript
// app.ts
checkLoginStatus() {
  setTimeout(() => {
    if (!AuthManager.isLoggedIn()) {
      wx.redirectTo({
        url: '/pages/login/login'
      });
    }
  }, 1500);
}
```

#### 2. 手动跳转到登录页

```typescript
// 不带重定向
wx.navigateTo({
  url: '/pages/login/login'
});

// 带重定向（登录后返回指定页面）
wx.navigateTo({
  url: '/pages/login/login?redirect=/pages/mine/mine'
});
```

#### 3. 在页面中检查登录

```typescript
// 在页面onLoad中检查
onLoad() {
  const currentPageUrl = '/pages/mine/mine';
  if (!AuthManager.checkLoginAndRedirect(currentPageUrl)) {
    return; // 未登录，已自动跳转到登录页
  }

  // 已登录，继续执行页面逻辑
  this.loadUserData();
}
```

### 登录流程

```
1. 用户点击"微信一键登录"按钮
   ↓
2. 调用 wx.login() 获取微信code
   ↓
3. 将code发送到后端 POST /user/wx_login
   ↓
4. 后端验证code，返回token和用户信息
   ↓
5. 前端保存token和用户信息到本地
   ↓
6. 跳转到目标页面（或首页）
```

## API接口

### 登录接口

```typescript
POST /user/wx_login

// 请求
{
  code: string  // 微信登录code
}

// 响应
{
  code: 0,
  message: "登录成功",
  data: {
    token: string,        // 认证token
    expiresIn: number,    // 有效期（秒）
    userInfo: {
      id: string,
      openId: string,
      unionId?: string,
      nickName?: string,
      avatarUrl?: string
    }
  }
}
```

### 刷新Token接口（可选）

```typescript
POST /user/refresh_token

// 响应
{
  code: 0,
  message: "刷新成功",
  data: {
    token: string,
    expiresIn: number
  }
}
```

## 认证工具（AuthManager）

### 主要方法

```typescript
// 检查是否已登录
AuthManager.isLoggedIn(): boolean

// 获取token
AuthManager.getToken(): string | null

// 保存token
AuthManager.setToken(token: string, expiresIn?: number): void

// 获取用户信息
AuthManager.getUserInfo(): UserInfo | null

// 保存用户信息
AuthManager.setUserInfo(userInfo: UserInfo): void

// 退出登录
AuthManager.logout(): void

// 检查登录并跳转
AuthManager.checkLoginAndRedirect(currentPageUrl?: string): boolean

// 微信登录
AuthManager.wxLogin(): Promise<{code: string}>

// 获取用户资料
AuthManager.wxGetUserProfile(): Promise<any>

// 完整登录流程
AuthManager.login(loginApi: Function): Promise<UserInfo>
```

### 使用示例

```typescript
import AuthManager from "../../utils/auth";

// 检查登录状态
if (AuthManager.isLoggedIn()) {
  console.log('已登录');
  const userInfo = AuthManager.getUserInfo();
} else {
  console.log('未登录');
}

// 退出登录
handleLogout() {
  AuthManager.logout();
  wx.reLaunch({
    url: '/pages/login/login'
  });
}

// 在需要登录的页面检查
onLoad() {
  if (!AuthManager.checkLoginAndRedirect('/pages/mine/mine')) {
    return; // 已跳转到登录页
  }
  // 继续执行
}
```

## 数据存储

### 本地存储的Key

- `auth_token` - 认证token
- `auth_token_expire` - token过期时间戳
- `userInfo` - 用户信息对象

### Token管理

Token保存在本地存储中，并记录过期时间：

```typescript
// 保存时
wx.setStorageSync('auth_token', token);
wx.setStorageSync('auth_token_expire', Date.now() + expiresIn * 1000);

// 检查时
const token = wx.getStorageSync('auth_token');
const expireTime = wx.getStorageSync('auth_token_expire');
if (Date.now() > expireTime) {
  // token已过期
}
```

## UI组件说明

### 主要元素

1. **Logo区域**
   - 应用图标（💎）
   - 应用名称："Love Ever"
   - 副标题："珠宝定制 · 铭记永恒"

2. **登录按钮**
   - 微信一键登录按钮
   - 加载状态显示
   - 禁用态处理

3. **功能说明**
   - 安全便捷提示
   - 隐私保护说明
   - 服务特色介绍

4. **协议声明**
   - 用户协议链接
   - 隐私政策链接

### 主题支持

支持明暗两种主题：

```wxss
/* 暗色主题 */
.login-container.dark {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #ffffff;
}

/* 亮色主题 */
.login-container.light {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%);
  color: #333333;
}
```

## 安全性考虑

### 1. Token安全
- Token只保存在本地，不暴露给其他页面
- Token有有效期限制
- 过期自动清除并跳转登录

### 2. 数据传输
- 所有API请求使用HTTPS
- 敏感信息加密传输
- 防止中间人攻击

### 3. 用户隐私
- 只获取必要的用户信息
- 遵守微信平台规范
- 用户协议和隐私政策声明

## 错误处理

### 常见错误

```typescript
// 微信登录失败
try {
  await AuthManager.wxLogin();
} catch (error) {
  wx.showToast({
    title: '登录失败，请重试',
    icon: 'error'
  });
}

// 后端登录接口失败
try {
  await AuthManager.login(loginWithCode);
} catch (error) {
  if (error.code === 401) {
    wx.showToast({ title: '登录已过期' });
  } else {
    wx.showToast({ title: '网络错误' });
  }
}
```

### 错误码说明

- `401` - 未授权或token过期
- `403` - 权限不足
- `500` - 服务器错误

## 测试指南

### 测试场景

1. **首次登录**
   - 清除本地存储
   - 启动应用
   - 验证是否跳转到登录页
   - 点击登录按钮
   - 验证登录成功后跳转

2. **已登录状态**
   - 已有有效token
   - 启动应用
   - 验证不跳转到登录页
   - 验证用户信息正确加载

3. **Token过期**
   - 修改token过期时间为过去
   - 启动应用
   - 验证自动跳转到登录页

4. **登录后重定向**
   - 从mine页面未登录状态访问
   - 跳转到登录页
   - 登录成功后
   - 验证返回mine页面

### Mock数据测试

在开发环境可以使用mock数据：

```typescript
// 在login.ts中模拟登录
async handleWxLogin() {
  // Mock模式
  const mockUserInfo = {
    id: 'mock-user-001',
    nickName: '测试用户',
    avatarUrl: '/assets/images/default-avatar.png'
  };

  AuthManager.setToken('mock-token-123456', 7200);
  AuthManager.setUserInfo(mockUserInfo);

  this.navigateAfterLogin();
}
```

## 最佳实践

### 1. 在需要登录的页面添加检查

```typescript
Page({
  onLoad() {
    // 第一步：检查登录
    if (!AuthManager.checkLoginAndRedirect(
      `/pages/mine/mine`
    )) {
      return;
    }

    // 第二步：加载页面数据
    this.loadPageData();
  }
});
```

### 2. 在API请求中添加token

```typescript
function request(url: string, method: string, data: any) {
  const token = AuthManager.getToken();

  return wx.request({
    url,
    method,
    data,
    header: {
      'Authorization': `Bearer ${token}`,
      'content-type': 'application/json'
    }
  });
}
```

### 3. 处理token过期

```typescript
// 在API响应拦截器中
if (response.statusCode === 401) {
  AuthManager.logout();
  wx.reLaunch({
    url: '/pages/login/login'
  });
}
```

## 常见问题

### Q: 为什么要延迟检查登录状态？

A: 延迟1.5秒是为了避免影响首页的加载体验。用户可以先看到首页内容，然后再进行登录检查。

### Q: 如何实现"记住登录状态"？

A: Token保存在本地存储中，只要token未过期，用户关闭小程序后再打开仍然保持登录状态。

### Q: 如何处理网络请求失败？

A: 在登录失败时显示错误提示，并允许用户重试。对于网络问题，可以提供"稍后再试"或"跳过"选项（如果支持游客模式）。

### Q: 是否支持游客模式？

A: 当前实现要求用户必须登录。如果需要游客模式，可以在login.wxml中取消 `wx:if="{{ false }}"` 显示跳过按钮。

### Q: 如何刷新token？

A: 可以在API请求失败时（401错误）自动调用 `AuthManager.refreshToken()` 刷新token。

## 更新日志

### v1.0.0 (2026-02-06)
- 初始版本
- 实现微信一键登录
- 支持token管理
- 支持登录状态检查
- 支持登录后重定向
- 明暗主题支持

## 相关文档

- [用户认证工具文档](../../utils/auth.ts)
- [API接口文档](../../utils/api.ts)
- [主项目文档](../../../README.md)
