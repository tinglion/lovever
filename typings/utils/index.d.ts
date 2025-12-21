// 工具类型定义

import { Product, Jewel, Order, User } from '../domain';

// 工具函数类型
export interface Validator<T = any> {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: T) => boolean | string;
  message?: string;
}

export interface ValidationRule<T = any> {
  field: string;
  validators: Validator<T>[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: { [key: string]: string[] };
}

// 数据转换工具类型
export interface DataTransformer<T, R> {
  (data: T): R;
}

export interface DataMapper<T> {
  [key: string]: DataTransformer<any, any>;
}

// 缓存工具类型
export interface CacheItem<T = any> {
  data: T;
  timestamp: number;
  ttl: number;
}

export interface CacheConfig {
  ttl?: number;
  maxSize?: number;
  strategy?: 'lru' | 'fifo' | 'lfu';
  onEvict?: (key: string, value: any) => void;
}

// 防抖节流类型
export interface DebounceConfig {
  delay: number;
  immediate?: boolean;
}

export interface ThrottleConfig {
  delay: number;
  trailing?: boolean;
  leading?: boolean;
}

// 格式化工具类型
export interface FormatConfig {
  currency?: string;
  locale?: string;
  style?: 'decimal' | 'currency' | 'percent';
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

export interface DateFormatConfig {
  format?: string;
  locale?: string;
  timeZone?: string;
}

// 常用工具函数类型
export type AsyncFunction<T = any> = (...args: any[]) => Promise<T>;
export type SyncFunction<T = any> = (...args: any[]) => T;
export type EventHandler<T = any> = (event: T) => void;
export type Comparator<T = any> = (a: T, b: T) => number;
export type Predicate<T = any> = (value: T) => boolean;
export type Mapper<T = any, R = any> = (value: T, index: number) => R;
export type Reducer<T = any, R = any> = (accumulator: R, value: T, index: number) => R;

// 状态管理工具类型
export interface StateManager<T = any> {
  state: T;
  setState: (state: Partial<T> | ((prevState: T) => Partial<T>)) => void;
  subscribe: (listener: (state: T) => void) => () => void;
  getState: () => T;
  reset: () => void;
}

export interface Store<T = any> extends StateManager<T> {
  dispatch: <A extends { type: string; payload?: any }>(action: A) => void;
  select: <R>(selector: (state: T) => R) => R;
}

// HTTP 工具类型
export interface HttpRequestConfig {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  data?: any;
  params?: any;
  headers?: any;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  validateStatus?: (status: number) => boolean;
  onUploadProgress?: (progressEvent: any) => void;
  onDownloadProgress?: (progressEvent: any) => void;
}

export interface HttpResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: any;
  config: HttpRequestConfig;
}

export interface HttpError extends Error {
  config: HttpRequestConfig;
  code?: string;
  request?: any;
  response?: HttpResponse;
}

// 文件工具类型
export interface FileOptions {
  type?: string;
  name?: string;
  size?: number;
  lastModified?: number;
}

export interface ImageOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'jpeg' | 'png' | 'webp' | 'gif';
  progressive?: boolean;
}

export interface VideoOptions {
  width?: number;
  height?: number;
  duration?: number;
  format?: 'mp4' | 'webm' | 'ogg';
  quality?: 'low' | 'medium' | 'high';
}

// 存储工具类型
export interface StorageOptions {
  prefix?: string;
  ttl?: number;
  serialize?: (value: any) => string;
  deserialize?: (value: string) => any;
}

export interface StorageItem<T = any> {
  key: string;
  value: T;
  timestamp?: number;
  ttl?: number;
}

// 日志工具类型
export interface LogEntry {
  level: 'error' | 'warn' | 'info' | 'debug';
  message: string;
  timestamp: number;
  data?: any;
  tags?: string[];
  userId?: string;
  sessionId?: string;
}

export interface LoggerConfig {
  level: LogEntry['level'];
  transports: ('console' | 'file' | 'remote')[];
  format?: 'json' | 'text';
  maxFileSize?: number;
  maxFiles?: number;
  endpoint?: string;
}

// 微信小程序专用工具类型
export interface WxStorageOptions {
  key: string;
  data?: any;
  success?: (res: any) => void;
  fail?: (res: any) => void;
  complete?: (res: any) => void;
}

export interface WxLocationOptions {
  type?: 'wgs84' | 'gcj02';
  altitude?: boolean;
  success?: (res: any) => void;
  fail?: (res: any) => void;
  complete?: (res: any) => void;
}

export interface WxScanCodeOptions {
  onlyFromCamera?: boolean;
  scanType?: string[];
  success?: (res: any) => void;
  fail?: (res: any) => void;
  complete?: (res: any) => void;
}

// 数据验证工具类型
export interface SchemaValidator {
  validate: (data: any) => ValidationResult;
  isValid: (data: any) => boolean;
  getErrors: (data: any) => string[];
  addRule: (field: string, rule: ValidationRule) => void;
  removeRule: (field: string) => void;
}

// 事件系统类型
export interface EventEmitter {
  on: (event: string, listener: EventHandler) => void;
  off: (event: string, listener: EventHandler) => void;
  emit: (event: string, ...args: any[]) => void;
  once: (event: string, listener: EventHandler) => void;
  removeAllListeners: (event?: string) => void;
  listenerCount: (event: string) => number;
}

// Promise 工具类型
export interface PromiseWithCancel<T> extends Promise<T> {
  cancel: () => void;
}

export interface TimeoutError extends Error {
  code: 'TIMEOUT';
  timeout: number;
}

// 类型守卫工具类型
export type TypeGuard<T> = (value: unknown) => value is T;

export interface TypeGuards {
  isString: TypeGuard<string>;
  isNumber: TypeGuard<number>;
  isBoolean: TypeGuard<boolean>;
  isArray: TypeGuard<unknown[]>;
  isObject: TypeGuard<object>;
  isFunction: TypeGuard<Function>;
  isDate: TypeGuard<Date>;
  isNull: TypeGuard<null>;
  isUndefined: TypeGuard<undefined>;
  isNullOrUndefined: TypeGuard<null | undefined>;
}

// 数组工具类型
export interface ArrayUtils {
  chunk: <T>(array: T[], size: number) => T[][];
  uniq: <T>(array: T[]) => T[];
  uniqBy: <T>(array: T[], key: keyof T | ((item: T) => any)) => T[];
  groupBy: <T>(array: T[], key: keyof T | ((item: T) => any)) => { [key: string]: T[] };
  sortBy: <T>(array: T[], key: keyof T | ((item: T) => any), direction?: 'asc' | 'desc') => T[];
  flatten: <T>(array: (T | T[])[]) => T[];
  zip: <T, U>(arrays: [T[], U[]]) => [T, U][];
  difference: <T>(array: T[], ...arrays: T[][]) => T[];
  intersection: <T>(...arrays: T[][]) => T[];
  partition: <T>(array: T[], predicate: Predicate<T>) => [T[], T[]];
  sample: <T>(array: T[], count?: number) => T[];
}

// 对象工具类型
export interface ObjectUtils {
  pick: <T extends object, K extends keyof T>(obj: T, keys: K[]) => Pick<T, K>;
  omit: <T extends object, K extends keyof T>(obj: T, keys: K[]) => Omit<T, K>;
  merge: <T extends object, U extends object>(obj1: T, obj2: U) => T & U;
  deepClone: <T>(obj: T) => T;
  isEqual: (a: any, b: any) => boolean;
  isEmpty: (value: any) => boolean;
  get: (obj: any, path: string, defaultValue?: any) => any;
  set: (obj: any, path: string, value: any) => void;
  has: (obj: any, path: string) => boolean;
  keys: (obj: any) => string[];
  values: <T>(obj: { [key: string]: T }) => T[];
  entries: <T>(obj: { [key: string]: T }) => [string, T][];
  fromPairs: <T>(pairs: [string, T][]) => { [key: string]: T };
}

// 字符串工具类型
export interface StringUtils {
  capitalize: (str: string) => string;
  camelCase: (str: string) => string;
  kebabCase: (str: string) => string;
  snakeCase: (str: string) => string;
  truncate: (str: string, length: number, omission?: string) => string;
  padStart: (str: string, length: number, padString?: string) => string;
  padEnd: (str: string, length: number, padString?: string) => string;
  template: (template: string, data: any) => string;
  escape: (str: string) => string;
  unescape: (str: string) => string;
  slugify: (str: string) => string;
  uuid: () => string;
  random: (length?: number, charset?: string) => string;
  hashCode: (str: string) => number;
}

// 日期工具类型
export interface DateUtils {
  format: (date: Date | string | number, format: string) => string;
  parse: (dateString: string, format: string) => Date;
  add: (date: Date, amount: number, unit: string) => Date;
  subtract: (date: Date, amount: number, unit: string) => Date;
  diff: (date1: Date, date2: Date, unit: string) => number;
  isBefore: (date1: Date, date2: Date) => boolean;
  isAfter: (date1: Date, date2: Date) => boolean;
  isSame: (date1: Date, date2: Date, unit?: string) => boolean;
  startOf: (date: Date, unit: string) => Date;
  endOf: (date: Date, unit: string) => Date;
  now: () => Date;
  timezone: (date: Date, timezone: string) => Date;
  relativeTime: (date: Date | string | number) => string;
}

// 数字工具类型
export interface NumberUtils {
  format: (num: number, format?: FormatConfig) => string;
  round: (num: number, precision?: number) => number;
  floor: (num: number, precision?: number) => number;
  ceil: (num: number, precision?: number) => number;
  random: (min?: number, max?: number) => number;
  clamp: (num: number, min: number, max: number) => number;
  isInteger: (num: number) => boolean;
  isFloat: (num: number) => boolean;
  toPercentage: (num: number, total: number, precision?: number) => number;
  formatFileSize: (bytes: number) => string;
  formatDuration: (seconds: number) => string;
}

// URL 工具类型
export interface URLUtils {
  parse: (url: string) => {
    protocol: string;
    host: string;
    hostname: string;
    port?: string;
    pathname: string;
    search: string;
    hash: string;
    query: { [key: string]: string };
  };
  build: (parts: Partial<ReturnType<URLUtils['parse']>>) => string;
  join: (...paths: string[]) => string;
  sanitize: (url: string) => string;
  isValid: (url: string) => boolean;
  getQueryParams: (url?: string) => { [key: string]: string };
  setQueryParam: (key: string, value: string, url?: string) => string;
  removeQueryParam: (key: string, url?: string) => string;
}

// 微信小程序专用工具
export interface WxUtils {
  login: () => Promise<{ code: string }>;
  getUserInfo: () => Promise<any>;
  getLocation: (options?: WxLocationOptions) => Promise<any>;
  chooseImage: (options?: any) => Promise<any>;
  uploadFile: (filePath: string, name: string) => Promise<any>;
  downloadFile: (url: string) => Promise<any>;
  setStorage: (key: string, data: any) => Promise<void>;
  getStorage: (key: string) => Promise<any>;
  removeStorage: (key: string) => Promise<void>;
  scanCode: (options?: WxScanCodeOptions) => Promise<any>;
  makePhoneCall: (phoneNumber: string) => Promise<void>;
  showModal: (options: any) => Promise<any>;
  showToast: (title: string, icon?: string) => Promise<void>;
  navigateTo: (url: string) => Promise<void>;
  redirectTo: (url: string) => Promise<void>;
  switchTab: (url: string) => Promise<void>;
  navigateBack: (delta?: number) => Promise<void>;
}

// 验证工具类型
export interface ValidationUtils {
  email: (email: string) => boolean;
  phone: (phone: string, country?: string) => boolean;
  url: (url: string) => boolean;
  idCard: (idCard: string) => boolean;
  creditCard: (cardNumber: string) => boolean;
  password: (password: string, strength?: 'weak' | 'medium' | 'strong') => boolean;
  username: (username: string) => boolean;
  chinese: (text: string) => boolean;
  english: (text: string) => boolean;
  number: (value: string) => boolean;
  integer: (value: string) => boolean;
  float: (value: string) => boolean;
  date: (date: string, format?: string) => boolean;
  color: (color: string) => boolean;
  hex: (hex: string) => boolean;
  base64: (base64: string) => boolean;
  ip: (ip: string, version?: 4 | 6) => boolean;
  domain: (domain: string) => boolean;
}

// 加密工具类型
export interface CryptoUtils {
  md5: (data: string) => string;
  sha1: (data: string) => string;
  sha256: (data: string) => string;
  base64Encode: (data: string) => string;
  base64Decode: (data: string) => string;
  aesEncrypt: (data: string, key: string, iv?: string) => string;
  aesDecrypt: (encryptedData: string, key: string, iv?: string) => string;
  rsaEncrypt: (data: string, publicKey: string) => string;
  rsaDecrypt: (encryptedData: string, privateKey: string) => string;
  generateSalt: (length?: number) => string;
  hashPassword: (password: string, salt?: string) => { hash: string; salt: string };
  verifyPassword: (password: string, hash: string, salt: string) => boolean;
}

// 性能监控工具类型
export interface PerformanceUtils {
  mark: (name: string) => void;
  measure: (name: string, startMark: string, endMark: string) => void;
  getEntriesByName: (name: string) => any[];
  getEntriesByType: (type: string) => any[];
  clearMarks: (name?: string) => void;
  clearMeasures: (name?: string) => void;
  now: () => number;
  time: (fn: Function) => { result: any; duration: number };
  memory: () => {
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
  };
}

// 设备信息工具类型
export interface DeviceUtils {
  isMobile: () => boolean;
  isIOS: () => boolean;
  isAndroid: () => boolean;
  isWeChat: () => boolean;
  getBrowserInfo: () => any;
  getOperatingSystem: () => string;
  getScreenResolution: () => { width: number; height: number };
  getViewportSize: () => { width: number; height: number };
  getPixelRatio: () => number;
  getConnectionType: () => string;
  getBatteryLevel: () => Promise<number>;
  getLanguage: () => string;
  getTimezone: () => string;
  isOnline: () => boolean;
  isTouchDevice: () => boolean;
}

// 工具类型已在接口定义时自动导出，无需重复导出