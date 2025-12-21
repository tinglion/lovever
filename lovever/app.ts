/// <reference path="../typings/index.d.ts" />

// app.ts
import { RingOptionsSection } from "./utils/api";
import type { IAppOption } from "../typings";
import type { Jewel } from "../typings/domain";

App<IAppOption>({
  globalData: {
    userInfo: undefined,
    jewelInfo: undefined,
    jewel: undefined,
    ringOptions: undefined,
    favorites: [],
    cart: [],
    notifications: [],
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

    // 初始化全局数据
    this.globalData = {};

    // 登录
    wx.login({
      success: res => {
        console.log(res.code)
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      },
    })
  },
  
  // 设置首饰信息 (兼容旧的 JewelInfo)
  setJewelInfo(jewelInfo: any) {
    this.globalData.jewelInfo = { ...this.globalData.jewelInfo, ...jewelInfo };
    // 同时保存到本地存储，确保跨页面数据持久化
    wx.setStorageSync('jewelInfo', this.globalData.jewelInfo);
  },
  
  // 获取首饰信息 (兼容旧的 JewelInfo)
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
  
  // 设置完整的首饰信息 (新的 Jewel 接口)
  setJewel(jewel: Partial<Jewel>) {
    // 确保 referProduct 是必需的
    const currentJewel = this.globalData.jewel || {};
    const updatedJewel: Partial<Jewel> = {
      ...currentJewel,
      ...jewel,
    };
    
    // 确保 referProduct 存在（如果有的话）
    if (updatedJewel.referProduct) {
      this.globalData.jewel = updatedJewel as Jewel;
      wx.setStorageSync('jewel', this.globalData.jewel);
    }
  },
  
  // 获取完整的首饰信息 (新的 Jewel 接口)
  getJewel(): Jewel | undefined {
    if (!this.globalData.jewel) {
      // 从本地存储恢复
      this.globalData.jewel = wx.getStorageSync('jewel');
    }
    return this.globalData.jewel;
  },
  
  // 清空完整的首饰信息
  clearJewel() {
    this.globalData.jewel = undefined;
    wx.removeStorageSync('jewel');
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