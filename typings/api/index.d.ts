// API 接口类型定义

import { 
  Product, 
  User, 
  Jewel, 
  Order, 
  FavoriteDesign, 
  AIGenerationRequest,
  AIGenerationResult,
  PaginatedResponse,
  ApiResponse,
  CartItem,
  Review,
  Coupon,
  Promotion,
  Notification,
  Address,
  ProductStats,
  UserStats
} from '../domain';

// RingOptionsSection 相关接口定义（从 lovever/utils/api.ts 整合）
export interface RingOptionItem {
  id: string;
  name?: string;
  iconClass?: string;
  image?: string;
  karat?: string;
  colorClass?: string;
  label?: string;
}

export interface RingOptionsSection {
  id: string;
  title: string;
  type: "icon" | "weight" | "input" | "description" | "single" | "multiple" | "range";
  options?: RingOptionItem[];
  selected?: string | string[] | { min: number; max: number };
  required?: boolean;
}

// 通用请求参数
export interface BaseParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// 产品相关 API
export interface ProductListParams extends BaseParams {
  keyword?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  materials?: string[];
  styles?: string[];
  tags?: string[];
}

export interface ProductDetailParams {
  id: string;
  includeStats?: boolean;
  includeReviews?: boolean;
}

export interface ProductRecommendParams {
  productId: string;
  limit?: number;
  type?: 'similar' | 'popular' | 'new';
}

export interface ProductStatsParams {
  productId: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

// 用户相关 API
export interface UserProfileParams {
  includeStats?: boolean;
  includePreferences?: boolean;
}

export interface UserUpdateParams {
  nickname?: string;
  avatar?: string;
  phone?: string;
  email?: string;
  gender?: number;
  birthday?: Date;
  preferences?: any;
}

export interface UserAddressParams {
  id?: string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault?: boolean;
}

export interface UserStatsParams {
  userId?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

// 珠宝设计相关 API
export interface JewelCreateParams {
  referProduct: {
    id: string;
    name: string;
    sku: string;
    price: string;
    image: string;
    type: string;
  };
  designInfo: {
    stoneShape: string;
    stoneWeight: string;
    crownStyle: string;
    crownMaterial: string;
    ringStyle: string;
    ringMaterial: string;
    engraving?: string;
    description?: string;
    selectedSize: string;
    designNotes?: string;
  };
  stoneInfo?: {
    certificate: string;
    shape: string;
    carat: string;
    color: string;
    clarity: string;
    cut: string;
    polish: string;
    symmetry: string;
    fluorescence: string;
    table: string;
    pavilion: string;
    depth: string;
    girdle: string;
    dimensions: string;
    ratio: string;
  };
}

export interface JewelUpdateParams extends Partial<JewelCreateParams> {
  id: string;
  status?: 'draft' | 'saved' | 'ordered';
}

export interface JewelListParams extends BaseParams {
  status?: 'draft' | 'saved' | 'ordered';
  productType?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

// 订单相关 API
export interface OrderCreateParams {
  jewelInfo: Jewel;
  shippingAddress: Address;
  billingAddress?: Address;
  couponCode?: string;
  notes?: string;
}

export interface OrderUpdateParams {
  id: string;
  status?: string;
  paymentMethod?: string;
  shippingAddress?: Address;
  notes?: string;
}

export interface OrderListParams extends BaseParams {
  status?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  keyword?: string;
}

export interface OrderPaymentParams {
  orderId: string;
  paymentMethod: string;
  return_url?: string;
  notify_url?: string;
}

// 收藏相关 API
export interface FavoriteCreateParams {
  jewelInfo: Jewel;
  name?: string;
  notes?: string;
  isPublic?: boolean;
}

export interface FavoriteUpdateParams {
  id: string;
  name?: string;
  notes?: string;
  isPublic?: boolean;
}

export interface FavoriteListParams extends BaseParams {
  isPublic?: boolean;
  keyword?: string;
}

// AI 生成相关 API
export interface AIGenerateParams extends AIGenerationRequest {
  maxResults?: number;
  quality?: 'draft' | 'standard' | 'high';
}

export interface AIGenerationListParams extends BaseParams {
  status?: 'processing' | 'completed' | 'failed';
  productType?: string;
}

export interface AIGenerationFeedbackParams {
  id: string;
  rating: number;
  feedback?: string;
  selectedResults?: string[];
}

// 购物车相关 API
export interface CartAddParams {
  jewelInfo: Jewel;
  quantity?: number;
}

export interface CartUpdateParams {
  id: string;
  quantity?: number;
}

export interface CartListParams extends BaseParams {
  // 购物车通常不需要额外参数
}

// 评价相关 API
export interface ReviewCreateParams {
  orderId: string;
  jewelId: string;
  rating: number;
  content?: string;
  images?: string[];
  isAnonymous?: boolean;
}

export interface ReviewUpdateParams {
  id: string;
  rating?: number;
  content?: string;
  images?: string[];
  isAnonymous?: boolean;
}

export interface ReviewListParams extends BaseParams {
  jewelId?: string;
  userId?: string;
  rating?: number;
  sortBy?: 'createdAt' | 'rating' | 'helpful';
  keyword?: string;
}

// 优惠券相关 API
export interface CouponValidateParams {
  code: string;
  orderAmount?: number;
  productIds?: string[];
}

export interface CouponListParams extends BaseParams {
  status?: 'available' | 'used' | 'expired';
  type?: string;
}

export interface CouponReceiveParams {
  code?: string;
  couponId?: string;
}

// 营销活动相关 API
export interface PromotionListParams extends BaseParams {
  isActive?: boolean;
  type?: string;
}

// 通知相关 API
export interface NotificationListParams extends BaseParams {
  type?: string;
  isRead?: boolean;
  keyword?: string;
}

export interface NotificationUpdateParams {
  ids: string[];
  isRead: boolean;
}

// 搜索相关 API
export interface SearchSuggestionParams {
  keyword: string;
  limit?: number;
  type?: 'product' | 'jewel' | 'all';
}

export interface SearchHistoryParams {
  limit?: number;
  type?: string;
}

export interface SearchHotParams {
  limit?: number;
  category?: string;
}

// 文件上传相关 API
export interface UploadParams {
  type: 'image' | 'video' | 'document';
  category?: string;
  purpose?: 'avatar' | 'product' | 'design' | 'review';
}

export interface UploadResponse {
  url: string;
  fileId: string;
  size: number;
  type: string;
  name: string;
}

// 统计相关 API
export interface AnalyticsParams {
  dateRange: {
    start: Date;
    end: Date;
  };
  metrics: string[];
  dimensions?: string[];
  filters?: any;
}

// 微信支付相关 API
export interface WechatPayParams {
  orderId: string;
  body: string;
  totalFee: number;
  spbillCreateIp: string;
  notifyUrl: string;
  tradeType: 'JSAPI' | 'APP' | 'H5' | 'NATIVE';
  openid?: string;
}

export interface WechatPayResponse {
  appId: string;
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: string;
  paySign: string;
}

// 微信登录相关 API
export interface WechatLoginParams {
  code: string;
  userInfo?: {
    nickname: string;
    avatar: string;
    gender: number;
    country: string;
    province: string;
    city: string;
  };
}

export interface WechatLoginResponse {
  token: string;
  openid: string;
  sessionKey: string;
  userInfo?: User;
  isNewUser: boolean;
}

// API 响应类型映射
export interface ApiResponses {
  // 产品相关
  'product.list': PaginatedResponse<Product>;
  'product.detail': ApiResponse<Product>;
  'product.recommend': ApiResponse<Product[]>;
  'product.stats': ApiResponse<ProductStats>;

  // 用户相关
  'user.profile': ApiResponse<User>;
  'user.update': ApiResponse<User>;
  'user.address.list': ApiResponse<Address[]>;
  'user.address.create': ApiResponse<Address>;
  'user.address.update': ApiResponse<Address>;
  'user.address.delete': ApiResponse<void>;
  'user.stats': ApiResponse<UserStats>;

  // 珠宝相关
  'jewel.create': ApiResponse<Jewel>;
  'jewel.update': ApiResponse<Jewel>;
  'jewel.detail': ApiResponse<Jewel>;
  'jewel.list': PaginatedResponse<Jewel>;
  'jewel.delete': ApiResponse<void>;

  // 订单相关
  'order.create': ApiResponse<Order>;
  'order.update': ApiResponse<Order>;
  'order.detail': ApiResponse<Order>;
  'order.list': PaginatedResponse<Order>;
  'order.payment': ApiResponse<WechatPayResponse>;
  'order.cancel': ApiResponse<Order>;

  // 收藏相关
  'favorite.create': ApiResponse<FavoriteDesign>;
  'favorite.update': ApiResponse<FavoriteDesign>;
  'favorite.detail': ApiResponse<FavoriteDesign>;
  'favorite.list': PaginatedResponse<FavoriteDesign>;
  'favorite.delete': ApiResponse<void>;

  // AI 生成相关
  'ai.generate': ApiResponse<AIGenerationResult>;
  'ai.list': PaginatedResponse<AIGenerationResult>;
  'ai.detail': ApiResponse<AIGenerationResult>;
  'ai.feedback': ApiResponse<void>;

  // 购物车相关
  'cart.add': ApiResponse<CartItem>;
  'cart.update': ApiResponse<CartItem>;
  'cart.list': ApiResponse<CartItem[]>;
  'cart.delete': ApiResponse<void>;
  'cart.clear': ApiResponse<void>;

  // 评价相关
  'review.create': ApiResponse<Review>;
  'review.update': ApiResponse<Review>;
  'review.list': PaginatedResponse<Review>;
  'review.delete': ApiResponse<void>;

  // 优惠券相关
  'coupon.list': ApiResponse<Coupon[]>;
  'coupon.validate': ApiResponse<Coupon>;
  'coupon.receive': ApiResponse<void>;

  // 营销活动相关
  'promotion.list': ApiResponse<Promotion[]>;

  // 通知相关
  'notification.list': PaginatedResponse<Notification>;
  'notification.update': ApiResponse<void>;
  'notification.clear': ApiResponse<void>;

  // 搜索相关
  'search.suggestion': ApiResponse<string[]>;
  'search.history': ApiResponse<string[]>;
  'search.hot': ApiResponse<string[]>;

  // 文件上传
  'upload.image': ApiResponse<UploadResponse>;
  'upload.video': ApiResponse<UploadResponse>;
  'upload.document': ApiResponse<UploadResponse>;

  // 微信相关
  'wechat.login': ApiResponse<WechatLoginResponse>;
  'wechat.pay': ApiResponse<WechatPayResponse>;

  // 统计相关
  'analytics.dashboard': ApiResponse<any>;
  'analytics.products': ApiResponse<any>;
  'analytics.orders': ApiResponse<any>;
  'analytics.users': ApiResponse<any>;
}

// WebSocket 消息类型
export interface WebSocketMessage {
  type: 'notification' | 'order_update' | 'ai_result' | 'system';
  data: any;
  timestamp: number;
  id: string;
}

// 缓存相关
export interface CacheConfig {
  ttl?: number; // 生存时间（秒）
  key?: string; // 自定义缓存键
  refreshOnStale?: boolean; // 过期时自动刷新
}

// 请求拦截器配置
export interface RequestInterceptorConfig {
  loading?: boolean; // 是否显示加载状态
  showError?: boolean; // 是否自动显示错误信息
  retry?: number; // 重试次数
  cache?: CacheConfig; // 缓存配置
  transform?: (data: any) => any; // 数据转换
}

// 响应拦截器配置
export interface ResponseInterceptorConfig {
  showMessage?: boolean; // 是否显示成功消息
  transform?: (data: any) => any; // 数据转换
  cache?: CacheConfig; // 缓存配置
}