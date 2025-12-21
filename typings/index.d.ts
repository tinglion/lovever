/// <reference path="./types/index.d.ts" />
/// <reference path="./domain/index.d.ts" />
/// <reference path="./api/index.d.ts" />
/// <reference path="./ui/index.d.ts" />
/// <reference path="../lovever/utils/enum.ts" />
/// <reference path="./utils/index.d.ts" />

// 类型导入，使此文件成为模块
import type { 
  Product, 
  StoneProduct, 
  ImageProduct, 
  TextProduct, 
  AnyProduct,
  StoneDetail,
  FavoriteDesign,
  CartItem,
  Notification,
  Design,
  Jewel,
  ProductType,
  BoxType,
  OrderStatus,
  DesignStyle
} from './domain';
import type { RingOptionsSection } from './api';

// 导出主要接口
export type { 
  IAppOption, 
  Product, 
  StoneProduct, 
  ImageProduct, 
  TextProduct, 
  AnyProduct,
  StoneDetail,
  Jewel,
  ProductType,
  BoxType,
  OrderStatus,
  DesignStyle
};

// 全局类型声明 - 使这些类型在全局范围内可用
declare global {
  // 枚举类型
  const ProductType: typeof ProductType;
  const BoxType: typeof BoxType;
  const OrderStatus: typeof OrderStatus;
  const DesignStyle: typeof DesignStyle;
  
  // 接口类型
  type Product = Product;
  type StoneProduct = StoneProduct;
  type ImageProduct = ImageProduct;
  type TextProduct = TextProduct;
  type AnyProduct = StoneProduct | ImageProduct | TextProduct;
  type StoneDetail = StoneDetail;
  type Jewel = Jewel;
  type Design = Design;
  type DesignInfo = Design;
  type StoneInfo = StoneInfo;
}

// 注意：不再重新声明全局函数，使用微信小程序原生的类型定义
// App, getApp, Page, Component 等函数已在 typings/types/wx/ 中定义

// 应用全局配置接口
interface IAppOption {
  globalData: {
    userInfo?: any;
    jewel?: Jewel; // 使用domain中已定义的Jewel类型
    ringOptions?: RingOptionsSection[];
    favorites?: FavoriteDesign[];
    cart?: CartItem[];
    notifications?: Notification[];
    config?: {
      apiBaseUrl: string;
      wechatAppId: string;
      version: string;
      environment: 'development' | 'staging' | 'production';
    };
  };
  userInfoReadyCallback?: (res: any) => void;
  onLaunch?: () => void;
  onShow?: (options: any) => void;
  onHide?: () => void;
  onError?: (error: string) => void;
  onPageNotFound?: (options: any) => void;
  
  // Jewel数据结构管理方法（直接使用Jewel类型）
  setJewel?(jewel: Partial<Jewel>): void;
  getJewel?(): Jewel | undefined;
  clearJewel?(): void;
  updateDesignInfo?(designInfo: Partial<Design>): void;
  updateStoneInfo?(stoneInfo: Partial<any>): void;
  
  // 戒指选项管理方法
  setRingOptions?(options: RingOptionsSection[]): void;
  getRingOptions?(): RingOptionsSection[] | undefined;
  
  // 用户相关方法
  setUserInfo?(userInfo: any): void;
  getUserInfo?(): any | undefined;
  clearUserInfo?(): void;
  
  // 收藏相关方法
  addToFavorites?(jewel: Jewel): Promise<void>;
  removeFromFavorites?(jewelId: string): Promise<void>;
  getFavorites?(): FavoriteDesign[];
  
  // 购物车相关方法
  addToCart?(jewel: Jewel): Promise<void>;
  removeFromCart?(cartItemId: string): Promise<void>;
  getCart?(): CartItem[];
  clearCart?(): Promise<void>;
  
  // 工具方法
  showLoading?(title?: string): void;
  hideLoading?(): void;
  showToast?(title: string, icon?: 'success' | 'error' | 'loading' | 'none'): void;
  navigateTo?(url: string): Promise<void>;
  redirectTo?(url: string): Promise<void>;
  switchTab?(url: string): Promise<void>;
  
  // 允许其他自定义方法
  [key: string]: any;
}



// 微信小程序常用 API 类型扩展
interface WxAPIExtension {
  // 存储 API
  setStorageSync(key: string, data: any): void;
  getStorageSync(key: string): any;
  removeStorageSync(key: string): void;
  clearStorageSync(): void;
  
  // 异步存储 API
  setStorage(options: { key: string; data: any; success?: () => void; fail?: () => void; complete?: () => void }): void;
  getStorage(options: { key: string; success: (res: { data: any }) => void; fail?: () => void; complete?: () => void }): void;
  removeStorage(options: { key: string; success?: () => void; fail?: () => void; complete?: () => void }): void;
  clearStorage(options?: { success?: () => void; fail?: () => void; complete?: () => void }): void;
  
  // 网络请求
  request<T = any>(options: {
    url: string;
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    data?: any;
    header?: Record<string, string>;
    success?: (res: { data: T; statusCode: number }) => void;
    fail?: (error: any) => void;
    complete?: () => void;
  }): void;
  
  // 导航
  navigateTo(options: { url: string; success?: () => void; fail?: () => void; complete?: () => void }): void;
  redirectTo(options: { url: string; success?: () => void; fail?: () => void; complete?: () => void }): void;
  switchTab(options: { url: string; success?: () => void; fail?: () => void; complete?: () => void }): void;
  navigateBack(options?: { delta?: number; success?: () => void; fail?: () => void; complete?: () => void }): void;
  
  // 提示
  showToast(options: {
    title: string;
    icon?: 'success' | 'error' | 'loading' | 'none';
    duration?: number;
    success?: () => void;
    fail?: () => void;
    complete?: () => void;
  }): void;
  
  showLoading(options?: {
    title?: string;
    mask?: boolean;
    success?: () => void;
    fail?: () => void;
    complete?: () => void;
  }): void;
  
  hideToast(options?: { success?: () => void; fail?: () => void; complete?: () => void }): void;
  hideLoading(options?: { success?: () => void; fail?: () => void; complete?: () => void }): void;
  
  // 系统
  getSystemInfoSync(): {
    platform: string;
    system: string;
    version: string;
    SDKVersion: string;
    windowWidth: number;
    windowHeight: number;
    pixelRatio: number;
    language: string;
    statusBarHeight: number;
  };
  
  getSystemInfo(options: {
    success: (res: any) => void;
    fail?: () => void;
    complete?: () => void;
  }): void;
  
  // 网络状态
  getNetworkType(options: { success: (res: { networkType: string }) => void; fail?: () => void; complete?: () => void }): void;
}

// 扩展 wx 全局对象
declare const wx: WxAPIExtension;