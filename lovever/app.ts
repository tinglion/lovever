/// <reference path="../typings/index.d.ts" />

// app.ts
import { RingOptionsSection } from "./utils/api";
import { ThemeManager, ThemeMode } from "./utils/theme";
import AuthManager from "./utils/auth";
import type { IAppOption } from "../typings";

App<IAppOption>({
  globalData: {
    userInfo: undefined,
    jewelInfo: undefined,
    ringOptions: undefined,
    favorites: [],
    cart: [],
    notifications: [],
    themeMode: ThemeMode.DARK, // 默认黑夜模式
    config: {
      apiBaseUrl: 'https://api.example.com',
      wechatAppId: 'your-app-id',
      version: '1.0.0',
      environment: 'development'
    }
  },
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 不要重置 globalData，保持初始数据结构
    // this.globalData = {};  // 这行会导致数据丢失

    // 初始化主题（默认黑夜模式）
    const themeMode = ThemeManager.getTheme();
    this.globalData.themeMode = themeMode;
    this.applyTheme(themeMode);

    // 检查登录状态
    this.checkLoginStatus();
  },

  /**
   * 检查登录状态
   * 在应用启动时立即检查用户是否已登录
   * 已登录用户直接跳转到首页，未登录用户停留在登录页
   */
  checkLoginStatus() {
    const isLoggedIn = AuthManager.isLoggedIn();
    console.log('用户登录状态:', isLoggedIn);

    if (isLoggedIn) {
      console.log('用户已登录，跳转到首页');
      // 加载用户信息
      const userInfo = AuthManager.getUserInfo();
      if (userInfo) {
        this.setUserInfo(userInfo);
      }

      // 已登录用户跳转到首页
      wx.switchTab({
        url: '/pages/index/index',
        fail: () => {
          // 如果不是tab页，使用redirectTo
          wx.redirectTo({
            url: '/pages/index/index',
          });
        }
      });
    } else {
      console.log('用户未登录，停留在登录页');
      // 未登录用户已经在登录页（因为登录页是首页），无需跳转
    }
  },

  /**
   * 应用主题到全局
   */
  applyTheme(themeMode: ThemeMode) {
    this.globalData.themeMode = themeMode;
    // 更新所有已打开的页面
    const pages = getCurrentPages();
    pages.forEach(page => {
      page.setData({ themeMode });
    });
  },

  /**
   * 切换主题
   */
  toggleTheme() {
    const newTheme = ThemeManager.toggleTheme();
    this.applyTheme(newTheme);
    return newTheme;
  },

  /**
   * 获取当前主题
   */
  getCurrentTheme(): ThemeMode {
    return this.globalData.themeMode || ThemeMode.DARK;
  },

  /**
   * 设置主题
   */
  setTheme(themeMode: ThemeMode) {
    ThemeManager.setTheme(themeMode);
    this.applyTheme(themeMode);
  },
  
  // 设置首饰信息
  setJewelInfo(jewelInfo: any) {
    this.globalData.jewelInfo = { ...this.globalData.jewelInfo, ...jewelInfo };
    // 同时保存到本地存储，确保跨页面数据持久化
    wx.setStorageSync('jewelInfo', this.globalData.jewelInfo);
  },
  
  // 获取首饰信息
  getJewelInfo(): any | undefined {
    if (!this.globalData.jewelInfo) {
      // 从本地存储恢复
      this.globalData.jewelInfo = wx.getStorageSync('jewelInfo') || {};
    }
    return this.globalData.jewelInfo;
  },
  
  // 清空首饰信息
  clearJewelInfo() {
    this.globalData.jewelInfo = undefined;
    wx.removeStorageSync('jewelInfo');
  },
  

  
  // 设置戒指选项配置
  setRingOptions(options: RingOptionsSection[]) {
    this.globalData.ringOptions = options;
    wx.setStorageSync('ringOptions', options);
  },
  
  // 获取戒指选项配置
  getRingOptions(): RingOptionsSection[] | undefined {
    if (!this.globalData.ringOptions) {
      // 从本地存储恢复
      this.globalData.ringOptions = wx.getStorageSync('ringOptions') || [];
    }
    return this.globalData.ringOptions;
  },
  
  // 设置用户信息
  setUserInfo(userInfo: any) {
    this.globalData.userInfo = userInfo;
    wx.setStorageSync('userInfo', userInfo);
  },
  
  // 获取用户信息
  getUserInfo(): any | undefined {
    if (!this.globalData.userInfo) {
      // 从本地存储恢复
      this.globalData.userInfo = wx.getStorageSync('userInfo');
    }
    return this.globalData.userInfo;
  },
  
  // 清空用户信息
  clearUserInfo() {
    this.globalData.userInfo = undefined;
    wx.removeStorageSync('userInfo');
  },
  
  // 添加到收藏
  async addToFavorites(jewelInfo: Jewel) {
    try {
      const favorites = this.getFavorites();
      favorites.push({
        id: Date.now().toString(),
        userId: 'current-user', // TODO: 获取实际用户ID
        jewelInfo,
        createdAt: new Date()
      });
      this.globalData.favorites = favorites;
      wx.setStorageSync('favorites', favorites);
    } catch (error) {
      console.error('添加收藏失败:', error);
    }
  },
  
  // 从收藏移除
  async removeFromFavorites(jewelId: string) {
    try {
      const favorites = this.getFavorites();
      const filteredFavorites = favorites.filter(fav => fav.id !== jewelId);
      this.globalData.favorites = filteredFavorites;
      wx.setStorageSync('favorites', filteredFavorites);
    } catch (error) {
      console.error('移除收藏失败:', error);
    }
  },
  
  // 获取收藏列表
  getFavorites() {
    if (!this.globalData.favorites) {
      // 从本地存储恢复
      this.globalData.favorites = wx.getStorageSync('favorites') || [];
    }
    return this.globalData.favorites;
  },
  
  // 添加到购物车
  async addToCart(jewelInfo: Jewel) {
    try {
      const cart = this.getCart();
      cart.push({
        id: Date.now().toString(),
        userId: 'current-user', // TODO: 获取实际用户ID
        jewelInfo,
        quantity: 1,
        addedAt: new Date()
      });
      this.globalData.cart = cart;
      wx.setStorageSync('cart', cart);
    } catch (error) {
      console.error('添加购物车失败:', error);
    }
  },
  
  // 从购物车移除
  async removeFromCart(cartItemId: string) {
    try {
      const cart = this.getCart();
      const filteredCart = cart.filter(item => item.id !== cartItemId);
      this.globalData.cart = filteredCart;
      wx.setStorageSync('cart', filteredCart);
    } catch (error) {
      console.error('移除购物车失败:', error);
    }
  },
  
  // 获取购物车
  getCart() {
    if (!this.globalData.cart) {
      // 从本地存储恢复
      this.globalData.cart = wx.getStorageSync('cart') || [];
    }
    return this.globalData.cart;
  },
  
  // 清空购物车
  async clearCart() {
    try {
      this.globalData.cart = [];
      wx.setStorageSync('cart', []);
    } catch (error) {
      console.error('清空购物车失败:', error);
    }
  },
  
  // 显示加载中
  showLoading(title: string = '加载中...') {
    wx.showLoading({
      title,
      mask: true
    });
  },
  
  // 隐藏加载中
  hideLoading() {
    wx.hideLoading();
  },
  
  // 显示提示信息
  showToast(title: string, icon: 'success' | 'error' | 'loading' | 'none' = 'none') {
    wx.showToast({
      title,
      icon,
      duration: 2000
    });
  },
  
  // 页面导航
  async navigateTo(url: string) {
    return new Promise<void>((resolve, reject) => {
      wx.navigateTo({
        url,
        success: () => resolve(),
        fail: (error) => reject(error)
      });
    });
  },
  
  // 页面重定向
  async redirectTo(url: string) {
    return new Promise<void>((resolve, reject) => {
      wx.redirectTo({
        url,
        success: () => resolve(),
        fail: (error) => reject(error)
      });
    });
  },
  
  // 切换标签页
  async switchTab(url: string) {
    return new Promise<void>((resolve, reject) => {
      wx.switchTab({
        url,
        success: () => resolve(),
        fail: (error) => reject(error)
      });
    });
  },
})