// 枚举类型定义

// 产品相关枚举
export enum ProductType {
  RING = 'ring',
  STONE = 'stone',
  EARRING = 'earring',
  NECKLACE = 'necklace',
  BRACELET = 'bracelet'
}

export enum BoxType {
  IMAGE = 'image',
  TEXT = 'text',
  VIDEO = 'video'
}

export enum ProductStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DRAFT = 'draft',
  ARCHIVED = 'archived'
}

// 设计相关枚举
export enum DesignStyle {
  CLASSIC = 'classic',
  MODERN = 'modern',
  VINTAGE = 'vintage',
  CUSTOM = 'custom',
  MINIMALIST = 'minimalist',
  LUXURY = 'luxury',
  BOHEMIAN = 'bohemian',
  ART_DECO = 'art_deco'
}

export enum StoneShape {
  ROUND = 'round',
  PRINCESS = 'princess',
  EMERALD = 'emerald',
  ASSCHER = 'asscher',
  MARQUISE = 'marquise',
  OVAL = 'oval',
  PEAR = 'pear',
  CUSHION = 'cushion',
  HEART = 'heart',
  RADIANT = 'radiant'
}

export enum StoneColor {
  D = 'D',
  E = 'E',
  F = 'F',
  G = 'G',
  H = 'H',
  I = 'I',
  J = 'J',
  K = 'K',
  L = 'L',
  M = 'M'
}

export enum StoneClarity {
  FL = 'FL',
  IF = 'IF',
  VVS1 = 'VVS1',
  VVS2 = 'VVS2',
  VS1 = 'VS1',
  VS2 = 'VS2',
  SI1 = 'SI1',
  SI2 = 'SI2',
  I1 = 'I1',
  I2 = 'I2',
  I3 = 'I3'
}

export enum StoneCut {
  EXCELLENT = 'excellent',
  VERY_GOOD = 'very_good',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor'
}

export enum StonePolish {
  EXCELLENT = 'excellent',
  VERY_GOOD = 'very_good',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor'
}

export enum StoneSymmetry {
  EXCELLENT = 'excellent',
  VERY_GOOD = 'very_good',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor'
}

export enum StoneFluorescence {
  NONE = 'none',
  FAINT = 'faint',
  MEDIUM = 'medium',
  STRONG = 'strong',
  VERY_STRONG = 'very_strong'
}

// 材质相关枚举
export enum MetalType {
  GOLD_14K_YELLOW = 'gold_14k_yellow',
  GOLD_14K_WHITE = 'gold_14k_white',
  GOLD_14K_ROSE = 'gold_14k_rose',
  GOLD_18K_YELLOW = 'gold_18k_yellow',
  GOLD_18K_WHITE = 'gold_18k_white',
  GOLD_18K_ROSE = 'gold_18k_rose',
  GOLD_24K = 'gold_24k',
  PLATINUM = 'platinum',
  PALLADIUM = 'palladium',
  SILVER = 'silver',
  TITANIUM = 'titanium',
  TUNGSTEN = 'tungsten'
}

export enum GemstoneType {
  DIAMOND = 'diamond',
  RUBY = 'ruby',
  SAPPHIRE = 'sapphire',
  EMERALD = 'emerald',
  PEARL = 'pearl',
  OPAL = 'opal',
  TOPAZ = 'topaz',
  AMETHYST = 'amethyst',
  AQUAMARINE = 'aquamarine',
  GARNET = 'garnet',
  PERIDOT = 'peridot',
  CITRINE = 'citrine',
  TANZANITE = 'tanzanite',
  MOISSANITE = 'moissanite'
}

// 订单相关枚举
export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PAID = 'paid',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
  RETURNED = 'returned'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
  PARTIALLY_REFUNDED = 'partially_refunded'
}

export enum PaymentMethod {
  WECHAT_PAY = 'wechat_pay',
  ALIPAY = 'alipay',
  BANK_CARD = 'bank_card',
  CREDIT_CARD = 'credit_card',
  PAYPAL = 'paypal',
  APPLE_PAY = 'apple_pay',
  GOOGLE_PAY = 'google_pay'
}

export enum ShippingMethod {
  STANDARD = 'standard',
  EXPRESS = 'express',
  OVERNIGHT = 'overnight',
  INTERNATIONAL = 'international',
  PICKUP = 'pickup'
}

// 用户相关枚举
export enum UserGender {
  UNKNOWN = 0,
  MALE = 1,
  FEMALE = 2
}

export enum UserRole {
  CUSTOMER = 'customer',
  ADMIN = 'admin',
  DESIGNER = 'designer',
  SALES = 'sales',
  MANAGER = 'manager'
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  DELETED = 'deleted'
}

// AI 相关枚举
export enum AIGenerationStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum AIModelType {
  STABLE_DIFFUSION = 'stable_diffusion',
  DALL_E = 'dall_e',
  MIDJOURNEY = 'midjourney',
  CUSTOM = 'custom'
}

export enum AIGenerationQuality {
  DRAFT = 'draft',
  STANDARD = 'standard',
  HIGH = 'high',
  ULTRA = 'ultra'
}

// 通知相关枚举
export enum NotificationType {
  ORDER_STATUS = 'order_status',
  PAYMENT_STATUS = 'payment_status',
  SHIPPING_STATUS = 'shipping_status',
  PROMOTION = 'promotion',
  SYSTEM = 'system',
  RECOMMENDATION = 'recommendation',
  REVIEW = 'review',
  AI_GENERATION = 'ai_generation'
}

export enum NotificationPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent'
}

// 优惠券相关枚举
export enum CouponType {
  PERCENTAGE = 'percentage',
  FIXED_AMOUNT = 'fixed_amount',
  FREE_SHIPPING = 'free_shipping',
  BUY_X_GET_Y = 'buy_x_get_y',
  BUNDLE_DISCOUNT = 'bundle_discount'
}

export enum CouponStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
  USED = 'used',
  DEPLETED = 'depleted'
}

// 评价相关枚举
export enum ReviewStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  HIDDEN = 'hidden'
}

export enum ReviewRating {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5
}

// 文件相关枚举
export enum FileUploadStatus {
  PENDING = 'pending',
  UPLOADING = 'uploading',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum FileType {
  IMAGE = 'image',
  VIDEO = 'video',
  DOCUMENT = 'document',
  AUDIO = 'audio',
  ARCHIVE = 'archive'
}

// 日志相关枚举
export enum LogLevel {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug',
  TRACE = 'trace'
}

export enum LogCategory {
  API = 'api',
  USER = 'user',
  ORDER = 'order',
  PAYMENT = 'payment',
  AI = 'ai',
  SYSTEM = 'system',
  ERROR = 'error'
}

// 地区相关枚举
export enum Country {
  CHINA = 'CN',
  UNITED_STATES = 'US',
  UNITED_KINGDOM = 'GB',
  JAPAN = 'JP',
  SOUTH_KOREA = 'KR',
  CANADA = 'CA',
  AUSTRALIA = 'AU',
  GERMANY = 'DE',
  FRANCE = 'FR',
  ITALY = 'IT',
  SPAIN = 'ES'
}

export enum Currency {
  CNY = 'CNY',
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  JPY = 'JPY',
  KRW = 'KRW',
  CAD = 'CAD',
  AUD = 'AUD',
  CHF = 'CHF',
  HKD = 'HKD'
}

// 系统相关枚举
export enum Environment {
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  PRODUCTION = 'production',
  TESTING = 'testing'
}

export enum ApiResponseCode {
  SUCCESS = 200,
  CREATED = 201,
  ACCEPTED = 202,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  METHOD_NOT_ALLOWED = 405,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  TOO_MANY_REQUESTS = 429,
  INTERNAL_SERVER_ERROR = 500,
  NOT_IMPLEMENTED = 501,
  BAD_GATEWAY = 502,
  SERVICE_UNAVAILABLE = 503,
  GATEWAY_TIMEOUT = 504
}

export enum ResponseStatus {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info'
}

// 缓存相关枚举
export enum CacheStrategy {
  NO_CACHE = 'no_cache',
  CACHE_FIRST = 'cache_first',
  NETWORK_FIRST = 'network_first',
  STALE_WHILE_REVALIDATE = 'stale_while_revalidate',
  CACHE_ONLY = 'cache_only',
  NETWORK_ONLY = 'network_only'
}

export enum CacheTTL {
  SHORT = 300, // 5分钟
  MEDIUM = 1800, // 30分钟
  LONG = 3600, // 1小时
  VERY_LONG = 86400, // 24小时
  NEVER = -1
}

// 主题相关枚举
export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
  AUTO = 'auto'
}

export enum ColorScheme {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  SUCCESS = 'success',
  WARNING = 'warning',
  ERROR = 'error',
  INFO = 'info',
  NEUTRAL = 'neutral'
}

// 排序相关枚举
export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc'
}

export enum SortField {
  CREATED_AT = 'created_at',
  UPDATED_AT = 'updated_at',
  PRICE = 'price',
  NAME = 'name',
  POPULARITY = 'popularity',
  RATING = 'rating'
}

// 导出所有枚举的联合类型
export type ProductTypeUnion = `${ProductType}`;
export type DesignStyleUnion = `${DesignStyle}`;
export type StoneShapeUnion = `${StoneShape}`;
export type StoneColorUnion = `${StoneColor}`;
export type StoneClarityUnion = `${StoneClarity}`;
export type OrderStatusUnion = `${OrderStatus}`;
export type PaymentMethodUnion = `${PaymentMethod}`;
export type UserRoleUnion = `${UserRole}`;
export type NotificationTypeUnion = `${NotificationType}`;
export type CouponTypeUnion = `${CouponType}`;
export type LogLevelUnion = `${LogLevel}`;
export type EnvironmentUnion = `${Environment}`;