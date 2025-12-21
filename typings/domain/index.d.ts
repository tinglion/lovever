// 核心业务类型定义

// 底层基础信息接口

// 设计信息
interface Design {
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
  customizations?: Customization[];
}

// 保持向后兼容的别名
type DesignInfo = Design;

interface Customization {
  type: string;
  value: string;
  additionalPrice?: number;
}

// 宝石详细信息
interface StoneInfo {
  certificate: string;
  certificateUrl?: string;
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
  origin?: string;
  treatment?: string;
}

// 基础产品接口 - 包含Design和StoneInfo以及其他基础属性
interface Product {
  // 基础标识
  id: string | number;
  type: ProductType;
  sku?: string;
  
  // 展示内容
  boxType: BoxType;
  image?: string;
  content?: string;
  title?: string;
  description?: string;
  
  // 价格信息
  price?: number;
  originalPrice?: number;
  currency?: string;
  
  // 标记和状态
  hasHeartIcon?: boolean;
  aiGenerated?: boolean;
  tags?: string[];
  isActive?: boolean;
  
  // 时间信息
  createdAt?: Date;
  updatedAt?: Date;
  
  // 包含设计信息和宝石信息
  designInfo?: DesignInfo;
  stoneInfo?: StoneInfo;
}

// Mock产品扩展接口（用于mock数据）
interface StoneProduct extends Product {
  type: ProductType.STONE;
  image: string;
  title: string;
  price: number;
  name?: string;
  tags?: string[];
  color?: string;
  clarity?: string;
  cut?: string;
  certificate?: string;
  shape?: string;
  carat?: string;
  polish?: string;
  symmetry?: string;
  fluorescence?: string;
  table?: string;
  pavilion?: string;
  depth?: string;
  girdle?: string;
  dimensions?: string;
  ratio?: string;
  details?: StoneDetail[];
}

interface StoneDetail {
  name: string;
  value: string;
  highlighted?: boolean;
  clickable?: boolean;
}

interface ImageProduct extends Product {
  type: ProductType.RING;
  boxType: BoxType.IMAGE;
  image: string;
  hasHeartIcon?: boolean;
}

interface TextProduct extends Product {
  type: ProductType.RING;
  boxType: BoxType.TEXT;
  content: string;
  aiGenerated?: boolean;
}

type AnyProduct = StoneProduct | ImageProduct | TextProduct;

// 完整珠宝信息 - 继承自Product并增加referProduct属性
interface Jewel extends Product {
  userId?: string;
  referProduct: AnyProduct;
  totalPrice?: number;
  status?: "draft" | "saved" | "ordered";
  previewImages?: string[];
  designCode?: string;
}

// 用户相关接口
interface User {
  id: string;
  openid: string;
  nickname: string;
  avatar: string;
  phone?: string;
  email?: string;
  gender?: 0 | 1 | 2; // 0=未知, 1=男, 2=女
  birthday?: Date;
  address?: Address;
  preferences?: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

interface Address {
  id: string;
  userId: string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault: boolean;
}

interface UserPreferences {
  favoriteStyles: DesignStyle[];
  favoriteMaterials: string[];
  priceRange: {
    min: number;
    max: number;
  };
  notifications: {
    orderStatus: boolean;
    promotions: boolean;
    recommendations: boolean;
  };
}

// 收藏设计
interface FavoriteDesign {
  id: string;
  userId: string;
  jewelInfo: Jewel;
  name?: string;
  notes?: string;
  isPublic: boolean;
  likes: number;
  createdAt: Date;
}

// 订单相关接口
interface Order {
  id: string;
  orderNo: string;
  userId: string;
  jewelInfo: Jewel;
  totalPrice: number;
  discountAmount?: number;
  finalPrice: number;
  status: OrderStatus;
  paymentMethod?: string;
  paymentStatus?: "pending" | "paid" | "failed" | "refunded";
  shippingAddress?: Address;
  billingAddress?: Address;
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  trackingNumber?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface OrderItem {
  id: string;
  orderId: string;
  jewelId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

// AI 生成相关接口
interface AIGenerationRequest {
  prompt: string;
  productType: ProductType;
  preferences?: DesignPreferences;
  styleHints?: string[];
  budgetRange?: {
    min: number;
    max: number;
  };
}

interface DesignPreferences {
  style: DesignStyle;
  materials: string[];
  colors: string[];
  features: string[];
}

interface AIGenerationResult {
  id: string;
  request: AIGenerationRequest;
  images: string[];
  descriptions: string[];
  metadata?: {
    confidence: number;
    processingTime: number;
    model: string;
  };
  suggestions?: string[];
  createdAt: Date;
}

// API 响应通用接口
interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  code?: number;
  timestamp?: number;
}

interface PaginatedResponse<T = any> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// 搜索和过滤接口
interface SearchParams {
  keyword?: string;
  type?: ProductType;
  minPrice?: number;
  maxPrice?: number;
  materials?: string[];
  styles?: DesignStyle[];
  sortBy?: "price" | "createdAt" | "popularity";
  sortOrder?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}

interface FilterOptions {
  types: ProductType[];
  priceRanges: { label: string; min: number; max: number }[];
  materials: string[];
  styles: DesignStyle[];
  shapes: string[];
}

// 购物车相关
interface CartItem {
  id: string;
  userId: string;
  jewelInfo: Jewel;
  quantity: number;
  addedAt: Date;
}

// 评价相关
interface Review {
  id: string;
  userId: string;
  orderId: string;
  jewelId: string;
  rating: number; // 1-5
  content?: string;
  images?: string[];
  isAnonymous: boolean;
  helpfulCount: number;
  createdAt: Date;
}

// 营销相关
interface Coupon {
  id: string;
  code: string;
  name: string;
  description?: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  applicableProducts?: string[];
  startDate: Date;
  endDate: Date;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
}

interface Promotion {
  id: string;
  name: string;
  description?: string;
  type: "discount" | "bundle" | "gift";
  conditions: PromotionCondition[];
  rewards: PromotionReward[];
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}

interface PromotionCondition {
  type: "minAmount" | "productType" | "userLevel";
  value: any;
}

interface PromotionReward {
  type: "discount" | "freeShipping" | "gift";
  value: any;
}

// 通知相关
interface Notification {
  id: string;
  userId: string;
  type: "order" | "promotion" | "system" | "recommendation";
  title: string;
  content: string;
  data?: any; // 额外数据，如订单ID等
  isRead: boolean;
  createdAt: Date;
  readAt?: Date;
}

// 统计相关
interface UserStats {
  totalOrders: number;
  totalSpent: number;
  favoriteStyles: DesignStyle[];
  lastOrderDate?: Date;
  averageOrderValue: number;
}

interface ProductStats {
  views: number;
  favorites: number;
  orders: number;
  averageRating: number;
  reviewCount: number;
}
