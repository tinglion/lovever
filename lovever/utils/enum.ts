// 枚举类型定义

// 产品相关枚举
export enum ProductType {
  RING = "ring",
  STONE = "stone",
  EARRING = "earring",
  NECKLACE = "necklace",
  BRACELET = "bracelet",
}

export enum BoxType {
  IMAGE = "image",
  TEXT = "text",
  VIDEO = "video",
}

export enum ProductStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  DRAFT = "draft",
  ARCHIVED = "archived",
}

// 设计相关枚举
export enum DesignStyle {
  CLASSIC = "classic",
  MODERN = "modern",
  VINTAGE = "vintage",
  CUSTOM = "custom",
  MINIMALIST = "minimalist",
  LUXURY = "luxury",
  BOHEMIAN = "bohemian",
  ART_DECO = "art_deco",
}

export enum StoneShape {
  ROUND = "round",
  PRINCESS = "princess",
  EMERALD = "emerald",
  ASSCHER = "asscher",
  MARQUISE = "marquise",
  OVAL = "oval",
  PEAR = "pear",
  CUSHION = "cushion",
  HEART = "heart",
  RADIANT = "radiant",
}

export enum StoneColor {
  D = "D",
  E = "E",
  F = "F",
  G = "G",
  H = "H",
  I = "I",
  J = "J",
  K = "K",
  L = "L",
  M = "M",
}

export enum StoneClarity {
  FL = "FL",
  IF = "IF",
  VVS1 = "VVS1",
  VVS2 = "VVS2",
  VS1 = "VS1",
  VS2 = "VS2",
  SI1 = "SI1",
  SI2 = "SI2",
  I1 = "I1",
  I2 = "I2",
  I3 = "I3",
}

export enum StoneCut {
  EXCELLENT = "excellent",
  VERY_GOOD = "very_good",
  GOOD = "good",
  FAIR = "fair",
  POOR = "poor",
}

export enum StonePolish {
  EXCELLENT = "excellent",
  VERY_GOOD = "very_good",
  GOOD = "good",
  FAIR = "fair",
  POOR = "poor",
}

export enum StoneSymmetry {
  EXCELLENT = "excellent",
  VERY_GOOD = "very_good",
  GOOD = "good",
  FAIR = "fair",
  POOR = "poor",
}

export enum StoneFluorescence {
  NONE = "none",
  FAINT = "faint",
  MEDIUM = "medium",
  STRONG = "strong",
  VERY_STRONG = "very_strong",
}

// 材质相关枚举
export enum MetalType {
  GOLD_14K_YELLOW = "gold_14k_yellow",
  GOLD_14K_WHITE = "gold_14k_white",
  GOLD_14K_ROSE = "gold_14k_rose",
  GOLD_18K_YELLOW = "gold_18k_yellow",
  GOLD_18K_WHITE = "gold_18k_white",
  GOLD_18K_ROSE = "gold_18k_rose",
  GOLD_24K = "gold_24k",
  PLATINUM = "platinum",
  PALLADIUM = "palladium",
  SILVER = "silver",
  TITANIUM = "titanium",
  TUNGSTEN = "tungsten",
}

export enum GemstoneType {
  DIAMOND = "diamond",
  RUBY = "ruby",
  SAPPHIRE = "sapphire",
  EMERALD = "emerald",
  PEARL = "pearl",
  OPAL = "opal",
  TOPAZ = "topaz",
  AMETHYST = "amethyst",
  AQUAMARINE = "aquamarine",
  GARNET = "garnet",
  PERIDOT = "peridot",
  CITRINE = "citrine",
  TANZANITE = "tanzanite",
  MOISSANITE = "moissanite",
}

// 订单相关枚举
export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  PAID = "paid",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
  RETURNED = "returned",
}

export enum PaymentStatus {
  PENDING = "pending",
  PAID = "paid",
  FAILED = "failed",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
  PARTIALLY_REFUNDED = "partially_refunded",
}

export enum PaymentMethod {
  WECHAT_PAY = "wechat_pay",
  ALIPAY = "alipay",
  BANK_CARD = "bank_card",
  CREDIT_CARD = "credit_card",
  PAYPAL = "paypal",
  APPLE_PAY = "apple_pay",
  GOOGLE_PAY = "google_pay",
}

export enum ShippingMethod {
  STANDARD = "standard",
  EXPRESS = "express",
  OVERNIGHT = "overnight",
  INTERNATIONAL = "international",
  PICKUP = "pickup",
}

// 用户相关枚举
export enum UserGender {
  UNKNOWN = 0,
  MALE = 1,
  FEMALE = 2,
}

export enum UserRole {
  CUSTOMER = "customer",
  ADMIN = "admin",
  DESIGNER = "designer",
  SALES = "sales",
  MANAGER = "manager",
}

export enum UserStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SUSPENDED = "suspended",
  DELETED = "deleted",
}

// AI 相关枚举
export enum AIGenerationStatus {
  PENDING = "pending",
  PROCESSING = "processing",
  COMPLETED = "completed",
  FAILED = "failed",
  CANCELLED = "cancelled",
}

export enum AIModelType {
  STABLE_DIFFUSION = "stable_diffusion",
  DALL_E = "dall_e",
  MIDJOURNEY = "midjourney",
  CUSTOM = "custom",
}

export enum AIGenerationQuality {
  DRAFT = "draft",
  STANDARD = "standard",
  HIGH = "high",
  ULTRA = "ultra",
}

// 通知相关枚举
export enum NotificationType {
  ORDER_STATUS = "order_status",
  PAYMENT_STATUS = "payment_status",
  SHIPPING_STATUS = "shipping_status",
  PROMOTION = "promotion",
  SYSTEM = "system",
  RECOMMENDATION = "recommendation",
  REVIEW = "review",
  AI_GENERATION = "ai_generation",
}

export enum NotificationPriority {
  LOW = "low",
  NORMAL = "normal",
  HIGH = "high",
  URGENT = "urgent",
}

// 优惠券相关枚举
export enum CouponType {
  PERCENTAGE = "percentage",
  FIXED_AMOUNT = "fixed_amount",
  FREE_SHIPPING = "free_shipping",
  BUY_X_GET_Y = "buy_x_get_y",
  BUNDLE_DISCOUNT = "bundle_discount",
}

export enum CouponStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  EXPIRED = "expired",
  USED = "used",
  DEPLETED = "depleted",
}

// 评价相关枚举
export enum ReviewStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
  HIDDEN = "hidden",
}

export enum ReviewRating {
  ONE = 1,
  TWO = 2,
  THREE = 3,
  FOUR = 4,
  FIVE = 5,
}

// 文件相关枚举
export enum FileUploadStatus {
  PENDING = "pending",
  UPLOADING = "uploading",
  COMPLETED = "completed",
  FAILED = "failed",
  CANCELLED = "cancelled",
}

export enum FileType {
  IMAGE = "image",
  VIDEO = "video",
  DOCUMENT = "document",
  AUDIO = "audio",
  ARCHIVE = "archive",
}

// 日志相关枚举
export enum LogLevel {
  ERROR = "error",
  WARN = "warn",
  INFO = "info",
  DEBUG = "debug",
  TRACE = "trace",
}

export enum LogCategory {
  API = "api",
  USER = "user",
  ORDER = "order",
  PAYMENT = "payment",
  AI = "ai",
  SYSTEM = "system",
  ERROR = "error",
}

// 地区相关枚举
export enum Country {
  CHINA = "CN",
  UNITED_STATES = "US",
  UNITED_KINGDOM = "GB",
  JAPAN = "JP",
  SOUTH_KOREA = "KR",
  CANADA = "CA",
  AUSTRALIA = "AU",
  GERMANY = "DE",
  FRANCE = "FR",
  ITALY = "IT",
  SPAIN = "ES",
}

export enum Currency {
  CNY = "CNY",
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
  JPY = "JPY",
  KRW = "KRW",
  CAD = "CAD",
  AUD = "AUD",
  CHF = "CHF",
  HKD = "HKD",
}

// 系统相关枚举
export enum Environment {
  DEVELOPMENT = "development",
  STAGING = "staging",
  PRODUCTION = "production",
  TESTING = "testing",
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
  GATEWAY_TIMEOUT = 504,
}

export enum ResponseStatus {
  SUCCESS = "success",
  ERROR = "error",
  WARNING = "warning",
  INFO = "info",
}

// 缓存相关枚举
export enum CacheStrategy {
  NO_CACHE = "no_cache",
  CACHE_FIRST = "cache_first",
  NETWORK_FIRST = "network_first",
  STALE_WHILE_REVALIDATE = "stale_while_revalidate",
  CACHE_ONLY = "cache_only",
  NETWORK_ONLY = "network_only",
}

export enum CacheTTL {
  SHORT = 300, // 5分钟
  MEDIUM = 1800, // 30分钟
  LONG = 3600, // 1小时
  VERY_LONG = 86400, // 24小时
  NEVER = -1,
}

// 主题相关枚举
export enum ThemeMode {
  LIGHT = "light",
  DARK = "dark",
  AUTO = "auto",
}

export enum ColorScheme {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  SUCCESS = "success",
  WARNING = "warning",
  ERROR = "error",
  INFO = "info",
  NEUTRAL = "neutral",
}

// 排序相关枚举
export enum SortDirection {
  ASC = "asc",
  DESC = "desc",
}

export enum SortField {
  CREATED_AT = "created_at",
  UPDATED_AT = "updated_at",
  PRICE = "price",
  NAME = "name",
  POPULARITY = "popularity",
  RATING = "rating",
}

// 戒指设计风格相关枚举
export enum CrownStyle {
  FOUR_PRONG = "four-prong",
  SIX_PRONG = "six-prong",
  CLASSIC = "classic",
  PAVE = "pave",
  UNIQUE = "unique",
  TWO_PRONG = "two-prong",
  THREE_PRONG = "three-prong",
}

export enum RingStyle {
  SINGLE_DIAMOND = "single-diamond",
  FRENCH_MICRO = "french-micro",
  TIGER_CLAW = "tiger-claw",
  NAIL_SET = "nail-set",
  KNIFE_SINGLE = "knife-single",
}

// 映射函数：枚举值到中文显示名称
export const getStoneShapeName = (shape: string): string => {
  const shapeNames: Record<string, string> = {
    [StoneShape.ROUND]: "圆形",
    [StoneShape.PRINCESS]: "公主方形",
    [StoneShape.EMERALD]: "祖母绿形",
    [StoneShape.ASSCHER]: "阿斯切形",
    [StoneShape.MARQUISE]: "马眼形",
    [StoneShape.OVAL]: "椭圆形",
    [StoneShape.PEAR]: "梨形",
    [StoneShape.CUSHION]: "枕形",
    [StoneShape.HEART]: "心形",
    [StoneShape.RADIANT]: "雷地恩形",
  };
  return shapeNames[shape] || shape;
};

export const getMetalTypeName = (metal: string): string => {
  const metalNames: Record<string, string> = {
    [MetalType.GOLD_14K_WHITE]: "14k白金",
    [MetalType.GOLD_14K_YELLOW]: "14k黄金",
    [MetalType.GOLD_14K_ROSE]: "14k玫瑰金",
    [MetalType.GOLD_18K_WHITE]: "18k白金",
    [MetalType.GOLD_18K_YELLOW]: "18k黄金",
    [MetalType.GOLD_18K_ROSE]: "18k玫瑰金",
    [MetalType.GOLD_24K]: "24k黄金",
    [MetalType.PLATINUM]: "铂金",
    [MetalType.PALLADIUM]: "钯金",
    [MetalType.SILVER]: "银",
    [MetalType.TITANIUM]: "钛金",
    [MetalType.TUNGSTEN]: "钨金",
  };
  return metalNames[metal] || metal;
};

export const getStoneColorName = (color: string): string => {
  return color; // 颜色等级直接显示字母
};

// 选项颜色状态常量
export const OptionColor = {
  DEFAULT: "#dddddd", // 默认全部 - 浅灰色
  AVAILABLE: "#444444", // 有效可选 - 深灰色
  SELECTED: "#000000", // 选中 - 黑色
} as const;

export const getStoneClarityName = (clarity: string): string => {
  const clarityNames: Record<string, string> = {
    [StoneClarity.FL]: "FL",
    [StoneClarity.IF]: "IF",
    [StoneClarity.VVS1]: "VVS1",
    [StoneClarity.VVS2]: "VVS2",
    [StoneClarity.VS1]: "VS1",
    [StoneClarity.VS2]: "VS2",
    [StoneClarity.SI1]: "SI1",
    [StoneClarity.SI2]: "SI2",
    [StoneClarity.I1]: "I1",
    [StoneClarity.I2]: "I2",
    [StoneClarity.I3]: "I3",
  };
  return clarityNames[clarity] || clarity;
};

export const getStoneCutName = (cut: string): string => {
  const cutNames: Record<string, string> = {
    [StoneCut.EXCELLENT]: "极佳",
    [StoneCut.VERY_GOOD]: "很好",
    [StoneCut.GOOD]: "好",
    [StoneCut.FAIR]: "一般",
    [StoneCut.POOR]: "差",
  };
  return cutNames[cut] || cut;
};

export const getFluorescenceName = (fluorescence: string): string => {
  const fluorescenceNames: Record<string, string> = {
    [StoneFluorescence.NONE]: "无",
    [StoneFluorescence.FAINT]: "微弱",
    [StoneFluorescence.MEDIUM]: "中等",
    [StoneFluorescence.STRONG]: "强",
    [StoneFluorescence.VERY_STRONG]: "极强",
  };
  return fluorescenceNames[fluorescence] || fluorescence;
};

export const getCrownStyleName = (style: string): string => {
  const crownStyleNames: Record<string, string> = {
    [CrownStyle.TWO_PRONG]: "二爪镶",
    [CrownStyle.THREE_PRONG]: "三爪镶",
    [CrownStyle.FOUR_PRONG]: "四爪镶",
    [CrownStyle.SIX_PRONG]: "六爪镶",
    [CrownStyle.CLASSIC]: "经典",
    [CrownStyle.PAVE]: "围镶",
    [CrownStyle.UNIQUE]: "奇异",
  };
  return crownStyleNames[style] || style;
};

export const getRingStyleName = (style: string): string => {
  const ringStyleNames: Record<string, string> = {
    [RingStyle.SINGLE_DIAMOND]: "单钻",
    [RingStyle.FRENCH_MICRO]: "法式微镶",
    [RingStyle.TIGER_CLAW]: "虎爪镶",
    [RingStyle.NAIL_SET]: "起钉镶",
    [RingStyle.KNIFE_SINGLE]: "刀锋单钻",
  };
  return ringStyleNames[style] || style;
};

// API选项配置（使用标准枚举）
export const getRingMaterialOptions = () => [
  { key: "14k_white", label: getMetalTypeName(MetalType.GOLD_14K_WHITE), value: MetalType.GOLD_14K_WHITE },
  { key: "14k-yellow", label: getMetalTypeName(MetalType.GOLD_14K_YELLOW), value: MetalType.GOLD_14K_YELLOW },
  { key: "14k-rose", label: getMetalTypeName(MetalType.GOLD_14K_ROSE), value: MetalType.GOLD_14K_ROSE },
  { key: "18k_white", label: getMetalTypeName(MetalType.GOLD_18K_WHITE), value: MetalType.GOLD_18K_WHITE },
  { key: "18k-yellow", label: getMetalTypeName(MetalType.GOLD_18K_YELLOW), value: MetalType.GOLD_18K_YELLOW },
  { key: "18k-rose", label: getMetalTypeName(MetalType.GOLD_18K_ROSE), value: MetalType.GOLD_18K_ROSE },
  { key: "platinum", label: getMetalTypeName(MetalType.PLATINUM), value: MetalType.PLATINUM },
];

export const getStoneShapeOptions = () => [
  { key: "circle", label: getStoneShapeName(StoneShape.ROUND), value: StoneShape.ROUND },
  { key: "princess", label: getStoneShapeName(StoneShape.PRINCESS), value: StoneShape.PRINCESS },
  { key: "emerald", label: getStoneShapeName(StoneShape.EMERALD), value: StoneShape.EMERALD },
  { key: "asscher", label: getStoneShapeName(StoneShape.ASSCHER), value: StoneShape.ASSCHER },
  { key: "marquise", label: getStoneShapeName(StoneShape.MARQUISE), value: StoneShape.MARQUISE },
  { key: "oval", label: getStoneShapeName(StoneShape.OVAL), value: StoneShape.OVAL },
  { key: "pear", label: getStoneShapeName(StoneShape.PEAR), value: StoneShape.PEAR },
  { key: "cushion", label: getStoneShapeName(StoneShape.CUSHION), value: StoneShape.CUSHION },
  { key: "heart", label: getStoneShapeName(StoneShape.HEART), value: StoneShape.HEART },
  { key: "radiant", label: getStoneShapeName(StoneShape.RADIANT), value: StoneShape.RADIANT },
];

export const getStoneColorOptions = () => [
  { key: StoneColor.D, label: StoneColor.D, value: StoneColor.D },
  { key: StoneColor.E, label: StoneColor.E, value: StoneColor.E },
  { key: StoneColor.F, label: StoneColor.F, value: StoneColor.F },
  { key: StoneColor.G, label: StoneColor.G, value: StoneColor.G },
  { key: StoneColor.H, label: StoneColor.H, value: StoneColor.H },
  { key: StoneColor.I, label: StoneColor.I, value: StoneColor.I },
  { key: StoneColor.J, label: StoneColor.J, value: StoneColor.J },
  { key: StoneColor.K, label: StoneColor.K, value: StoneColor.K },
  { key: StoneColor.L, label: StoneColor.L, value: StoneColor.L },
  { key: StoneColor.M, label: StoneColor.M, value: StoneColor.M },
];

export const getStoneClarityOptions = () => [
  { key: StoneClarity.FL, label: getStoneClarityName(StoneClarity.FL), value: StoneClarity.FL },
  { key: StoneClarity.IF, label: getStoneClarityName(StoneClarity.IF), value: StoneClarity.IF },
  { key: StoneClarity.VVS1, label: getStoneClarityName(StoneClarity.VVS1), value: StoneClarity.VVS1 },
  { key: StoneClarity.VVS2, label: getStoneClarityName(StoneClarity.VVS2), value: StoneClarity.VVS2 },
  { key: StoneClarity.VS1, label: getStoneClarityName(StoneClarity.VS1), value: StoneClarity.VS1 },
  { key: StoneClarity.VS2, label: getStoneClarityName(StoneClarity.VS2), value: StoneClarity.VS2 },
  { key: StoneClarity.SI1, label: getStoneClarityName(StoneClarity.SI1), value: StoneClarity.SI1 },
  { key: StoneClarity.SI2, label: getStoneClarityName(StoneClarity.SI2), value: StoneClarity.SI2 },
  { key: StoneClarity.I1, label: getStoneClarityName(StoneClarity.I1), value: StoneClarity.I1 },
  { key: StoneClarity.I2, label: getStoneClarityName(StoneClarity.I2), value: StoneClarity.I2 },
  { key: StoneClarity.I3, label: getStoneClarityName(StoneClarity.I3), value: StoneClarity.I3 },
];

export const getStoneCutOptions = () => [
  { key: StoneCut.EXCELLENT, label: getStoneCutName(StoneCut.EXCELLENT), value: StoneCut.EXCELLENT },
  { key: StoneCut.VERY_GOOD, label: getStoneCutName(StoneCut.VERY_GOOD), value: StoneCut.VERY_GOOD },
  { key: StoneCut.GOOD, label: getStoneCutName(StoneCut.GOOD), value: StoneCut.GOOD },
  { key: StoneCut.FAIR, label: getStoneCutName(StoneCut.FAIR), value: StoneCut.FAIR },
  { key: StoneCut.POOR, label: getStoneCutName(StoneCut.POOR), value: StoneCut.POOR },
];

export const getFluorescenceOptions = () => [
  { key: StoneFluorescence.NONE, label: getFluorescenceName(StoneFluorescence.NONE), value: StoneFluorescence.NONE },
  { key: StoneFluorescence.FAINT, label: getFluorescenceName(StoneFluorescence.FAINT), value: StoneFluorescence.FAINT },
  {
    key: StoneFluorescence.MEDIUM,
    label: getFluorescenceName(StoneFluorescence.MEDIUM),
    value: StoneFluorescence.MEDIUM,
  },
  {
    key: StoneFluorescence.STRONG,
    label: getFluorescenceName(StoneFluorescence.STRONG),
    value: StoneFluorescence.STRONG,
  },
  {
    key: StoneFluorescence.VERY_STRONG,
    label: getFluorescenceName(StoneFluorescence.VERY_STRONG),
    value: StoneFluorescence.VERY_STRONG,
  },
];

export const getCrownStyleOptions = () => [
  { key: CrownStyle.TWO_PRONG, label: getCrownStyleName(CrownStyle.TWO_PRONG), value: CrownStyle.TWO_PRONG },
  { key: CrownStyle.THREE_PRONG, label: getCrownStyleName(CrownStyle.THREE_PRONG), value: CrownStyle.THREE_PRONG },
  { key: CrownStyle.FOUR_PRONG, label: getCrownStyleName(CrownStyle.FOUR_PRONG), value: CrownStyle.FOUR_PRONG },
  { key: CrownStyle.SIX_PRONG, label: getCrownStyleName(CrownStyle.SIX_PRONG), value: CrownStyle.SIX_PRONG },
  { key: CrownStyle.CLASSIC, label: getCrownStyleName(CrownStyle.CLASSIC), value: CrownStyle.CLASSIC },
  { key: CrownStyle.PAVE, label: getCrownStyleName(CrownStyle.PAVE), value: CrownStyle.PAVE },
  { key: CrownStyle.UNIQUE, label: getCrownStyleName(CrownStyle.UNIQUE), value: CrownStyle.UNIQUE },
];

export const getRingStyleOptions = () => [
  { key: RingStyle.SINGLE_DIAMOND, label: getRingStyleName(RingStyle.SINGLE_DIAMOND), value: RingStyle.SINGLE_DIAMOND },
  { key: RingStyle.FRENCH_MICRO, label: getRingStyleName(RingStyle.FRENCH_MICRO), value: RingStyle.FRENCH_MICRO },
  { key: RingStyle.TIGER_CLAW, label: getRingStyleName(RingStyle.TIGER_CLAW), value: RingStyle.TIGER_CLAW },
  { key: RingStyle.NAIL_SET, label: getRingStyleName(RingStyle.NAIL_SET), value: RingStyle.NAIL_SET },
  { key: RingStyle.KNIFE_SINGLE, label: getRingStyleName(RingStyle.KNIFE_SINGLE), value: RingStyle.KNIFE_SINGLE },
];

// 导出所有枚举的联合类型
export type ProductTypeUnion = `${ProductType}`;
export type DesignStyleUnion = `${DesignStyle}`;
export type StoneShapeUnion = `${StoneShape}`;
export type StoneColorUnion = `${StoneColor}`;
export type StoneClarityUnion = `${StoneClarity}`;
export type CrownStyleUnion = `${CrownStyle}`;
export type RingStyleUnion = `${RingStyle}`;
export type OrderStatusUnion = `${OrderStatus}`;
export type PaymentMethodUnion = `${PaymentMethod}`;
export type UserRoleUnion = `${UserRole}`;
export type NotificationTypeUnion = `${NotificationType}`;
export type CouponTypeUnion = `${CouponType}`;
export type LogLevelUnion = `${LogLevel}`;
export type EnvironmentUnion = `${Environment}`;

// 设计值到选项ID的映射配置
// 用于将designInfo中的中文名称映射到选项的ID
export const designValueToOptionIdMappings: Record<string, Record<string, string>> = {
  stoneShape: {
    [getStoneShapeName(StoneShape.ROUND)]: "circle",
    [getStoneShapeName(StoneShape.PRINCESS)]: "princess",
    [getStoneShapeName(StoneShape.OVAL)]: "oval",
    [getStoneShapeName(StoneShape.CUSHION)]: "cushion",
    [getStoneShapeName(StoneShape.EMERALD)]: "emerald",
    [getStoneShapeName(StoneShape.ASSCHER)]: "asscher",
    [getStoneShapeName(StoneShape.MARQUISE)]: "marquise",
    [getStoneShapeName(StoneShape.PEAR)]: "pear",
    [getStoneShapeName(StoneShape.HEART)]: "heart",
    [getStoneShapeName(StoneShape.RADIANT)]: "radiant",
  },
  stoneColor: Object.values(StoneColor).reduce(
    (acc, color) => ({ ...acc, [getStoneColorName(color)]: color }),
    {} as Record<string, string>,
  ),
  stoneClarity: Object.values(StoneClarity).reduce(
    (acc, clarity) => ({ ...acc, [getStoneClarityName(clarity)]: clarity }),
    {} as Record<string, string>,
  ),
  stoneCut: Object.values(StoneCut).reduce(
    (acc, cut) => ({ ...acc, [getStoneCutName(cut)]: cut }),
    {} as Record<string, string>,
  ),
  stoneFluorescence: Object.values(StoneFluorescence).reduce(
    (acc, fluorescence) => ({ ...acc, [getFluorescenceName(fluorescence)]: fluorescence }),
    {} as Record<string, string>,
  ),
  crownStyle: {
    [getCrownStyleName(CrownStyle.TWO_PRONG)]: "two-prong",
    [getCrownStyleName(CrownStyle.THREE_PRONG)]: "three-prong",
    [getCrownStyleName(CrownStyle.FOUR_PRONG)]: "four-prong",
    [getCrownStyleName(CrownStyle.SIX_PRONG)]: "six-prong",
    [getCrownStyleName(CrownStyle.CLASSIC)]: "classic",
    [getCrownStyleName(CrownStyle.PAVE)]: "pave",
    [getCrownStyleName(CrownStyle.UNIQUE)]: "unique",
  },
  crownMaterial: {
    [getMetalTypeName(MetalType.GOLD_14K_WHITE)]: "14k_white",
    [getMetalTypeName(MetalType.GOLD_18K_WHITE)]: "18k_white",
    [getMetalTypeName(MetalType.GOLD_14K_YELLOW)]: "14k-yellow",
    [getMetalTypeName(MetalType.GOLD_18K_YELLOW)]: "18k-yellow",
    [getMetalTypeName(MetalType.GOLD_14K_ROSE)]: "14k-rose",
    [getMetalTypeName(MetalType.GOLD_18K_ROSE)]: "18k-rose",
    [getMetalTypeName(MetalType.PLATINUM)]: "14k_white",
  },
  ringStyle: {
    [getRingStyleName(RingStyle.SINGLE_DIAMOND)]: "single-diamond",
    [getRingStyleName(RingStyle.FRENCH_MICRO)]: "french-micro",
    [getRingStyleName(RingStyle.TIGER_CLAW)]: "tiger-claw",
    [getRingStyleName(RingStyle.NAIL_SET)]: "nail-set",
    [getRingStyleName(RingStyle.KNIFE_SINGLE)]: "knife-single",
  },
  ringMaterial: {
    [getMetalTypeName(MetalType.GOLD_14K_WHITE)]: "gold_14k_white",
    [getMetalTypeName(MetalType.GOLD_18K_WHITE)]: "gold_18k_white",
    [getMetalTypeName(MetalType.GOLD_14K_YELLOW)]: "ring-14k-yellow",
    [getMetalTypeName(MetalType.GOLD_18K_YELLOW)]: "ring-18k-yellow",
    [getMetalTypeName(MetalType.GOLD_14K_ROSE)]: "ring-14k-rose",
    [getMetalTypeName(MetalType.GOLD_18K_ROSE)]: "ring-18k-rose",
    [getMetalTypeName(MetalType.PLATINUM)]: "gold_14k_white",
  },
};

// 根据sectionId和设计值获取选项ID
export function mapDesignValueToOptionId(sectionId: string, designValue: string): string | null {
  if (!designValue) return null;

  const mapping = designValueToOptionIdMappings[sectionId];
  if (mapping && mapping[designValue]) {
    return mapping[designValue];
  }

  // 如果没有映射，尝试直接返回（可能已经是ID）
  return designValue;
}
