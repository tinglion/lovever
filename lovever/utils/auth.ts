/**
 * 用户认证工具函数
 * 处理微信登录、token管理、登录状态检查等
 */

import { getAppInstance } from "./app-utils";

/**
 * Token存储的key
 */
const TOKEN_KEY = 'auth_token';
const TOKEN_EXPIRE_KEY = 'auth_token_expire';
const USER_INFO_KEY = 'userInfo';

/**
 * 用户信息接口
 */
export interface UserInfo {
  id: string | number;
  openId?: string;
  unionId?: string;
  nickName?: string;
  avatarUrl?: string;
  phoneNumber?: string;
  email?: string;
  createdAt?: string;
}

/**
 * 登录响应接口
 */
export interface LoginResponse {
  code: number;
  message: string;
  data: {
    token: string;
    expiresIn: number; // token有效期（秒）
    userInfo: UserInfo;
  };
}

/**
 * 认证管理器
 */
class AuthManager {

  /**
   * 检查是否已登录
   */
  static isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    // 检查token是否过期
    const expireTime = wx.getStorageSync(TOKEN_EXPIRE_KEY);
    if (expireTime && Date.now() > expireTime) {
      this.logout();
      return false;
    }

    return true;
  }

  /**
   * 获取存储的token
   */
  static getToken(): string | null {
    try {
      return wx.getStorageSync(TOKEN_KEY) || null;
    } catch (error) {
      console.error('获取token失败:', error);
      return null;
    }
  }

  /**
   * 保存token
   * @param token - 认证token
   * @param expiresIn - 有效期（秒）
   */
  static setToken(token: string, expiresIn: number = 7200): void {
    try {
      wx.setStorageSync(TOKEN_KEY, token);
      // 计算过期时间（当前时间 + 有效期）
      const expireTime = Date.now() + expiresIn * 1000;
      wx.setStorageSync(TOKEN_EXPIRE_KEY, expireTime);
    } catch (error) {
      console.error('保存token失败:', error);
    }
  }

  /**
   * 清除token
   */
  static clearToken(): void {
    try {
      wx.removeStorageSync(TOKEN_KEY);
      wx.removeStorageSync(TOKEN_EXPIRE_KEY);
    } catch (error) {
      console.error('清除token失败:', error);
    }
  }

  /**
   * 保存用户信息
   */
  static setUserInfo(userInfo: UserInfo): void {
    try {
      wx.setStorageSync(USER_INFO_KEY, userInfo);
      const app = getAppInstance();
      if (app) {
        app.setUserInfo(userInfo);
      }
    } catch (error) {
      console.error('保存用户信息失败:', error);
    }
  }

  /**
   * 获取用户信息
   */
  static getUserInfo(): UserInfo | null {
    try {
      return wx.getStorageSync(USER_INFO_KEY) || null;
    } catch (error) {
      console.error('获取用户信息失败:', error);
      return null;
    }
  }

  /**
   * 清除用户信息
   */
  static clearUserInfo(): void {
    try {
      wx.removeStorageSync(USER_INFO_KEY);
      const app = getAppInstance();
      if (app) {
        app.clearUserInfo();
      }
    } catch (error) {
      console.error('清除用户信息失败:', error);
    }
  }

  /**
   * 微信登录
   * @returns Promise<{code: string}> 微信登录code
   */
  static wxLogin(): Promise<{ code: string }> {
    return new Promise((resolve, reject) => {
      wx.login({
        success: (res) => {
          if (res.code) {
            resolve({ code: res.code });
          } else {
            reject(new Error('微信登录失败：未获取到code'));
          }
        },
        fail: (error) => {
          reject(error);
        },
      });
    });
  }

  /**
   * 完整的登录流程
   * 1. 微信登录获取code
   * 2. 将code发送到后端换取token和用户信息
   * 3. 保存token和用户信息
   *
   * @param loginApi - 登录API函数
   * @returns Promise<UserInfo>
   */
  static async login(loginApi: (code: string, profileData?: any) => Promise<LoginResponse>, profileData?: { nickName?: string; avatarUrl?: string }): Promise<UserInfo> {
    try {
      // 1. 微信登录获取code
      const { code } = await this.wxLogin();

      // 2. 调用后端登录接口（带上昵称和头像）
      const response = await loginApi(code, profileData);

      // 检查响应码（后端成功返回2000）
      if (response.code !== 2000 && response.code !== 0) {
        throw new Error(response.message || '登录失败');
      }

      // 3. 保存token和用户信息
      const { token, expiresIn, userInfo } = response.data;
      this.setToken(token, expiresIn);
      this.setUserInfo(userInfo);

      return userInfo;
    } catch (error) {
      console.error('登录失败:', error);
      throw error;
    }
  }

  /**
   * 退出登录
   */
  static logout(): void {
    this.clearToken();
    this.clearUserInfo();

    // 清除其他相关数据
    const app = getApp();
    if (app) {
      app.clearJewelInfo();
      app.clearCart();
    }
  }

  /**
   * 检查登录状态，未登录则跳转到登录页
   * @param currentPageUrl - 当前页面URL，用于登录后返回
   * @returns boolean - 是否已登录
   */
  static checkLoginAndRedirect(currentPageUrl?: string): boolean {
    if (!this.isLoggedIn()) {
      const redirectUrl = currentPageUrl
        ? `/pages/login/login?redirect=${encodeURIComponent(currentPageUrl)}`
        : '/pages/login/login';

      wx.redirectTo({
        url: redirectUrl,
        fail: () => {
          // 如果redirect失败（可能因为页面栈限制），使用reLaunch
          wx.reLaunch({
            url: redirectUrl,
          });
        },
      });
      return false;
    }
    return true;
  }

  /**
   * 刷新token
   * @param refreshApi - 刷新token的API函数
   */
  static async refreshToken(refreshApi: () => Promise<LoginResponse>): Promise<void> {
    try {
      const response = await refreshApi();

      if (response.code !== 0) {
        throw new Error(response.message || '刷新token失败');
      }

      const { token, expiresIn } = response.data;
      this.setToken(token, expiresIn);
    } catch (error) {
      console.error('刷新token失败:', error);
      // 刷新失败，清除登录状态
      this.logout();
      throw error;
    }
  }

  /**
   * 获取手机号（需要通过button组件触发）
   * 这个方法通常在button的 getphonenumber 事件中调用
   *
   * @param event - 微信button事件对象
   * @param bindPhoneApi - 绑定手机号的API函数
   */
  static async bindPhoneNumber(
    event: any,
    bindPhoneApi: (encryptedData: string, iv: string) => Promise<any>
  ): Promise<void> {
    try {
      if (event.detail.errMsg !== 'getPhoneNumber:ok') {
        throw new Error('获取手机号失败');
      }

      const { encryptedData, iv } = event.detail;

      // 调用后端接口解密手机号
      await bindPhoneApi(encryptedData, iv);

      wx.showToast({
        title: '绑定成功',
        icon: 'success',
      });
    } catch (error) {
      console.error('绑定手机号失败:', error);
      wx.showToast({
        title: '绑定失败',
        icon: 'error',
      });
      throw error;
    }
  }
}

/**
 * 导出单例
 */
export default AuthManager;

/**
 * 便捷导出的函数
 */
export const isLoggedIn = () => AuthManager.isLoggedIn();
export const getToken = () => AuthManager.getToken();
export const setToken = (token: string, expiresIn?: number) => AuthManager.setToken(token, expiresIn);
export const getUserInfo = () => AuthManager.getUserInfo();
export const setUserInfo = (userInfo: UserInfo) => AuthManager.setUserInfo(userInfo);
export const logout = () => AuthManager.logout();
export const checkLoginAndRedirect = (currentPageUrl?: string) => AuthManager.checkLoginAndRedirect(currentPageUrl);
export const wxLogin = () => AuthManager.wxLogin();
