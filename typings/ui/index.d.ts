// UI 组件相关类型定义

import { Product, ProductType, BoxType, DesignStyle } from '../domain';

// 页面通用状态
export interface PageState {
  loading: boolean;
  error?: string;
  refreshing?: boolean;
  hasMore?: boolean;
}

// 列表页面状态
export interface ListPageState<T> extends PageState {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  filters?: FilterState;
}

// 过滤器状态
export interface FilterState {
  keyword?: string;
  type?: ProductType;
  priceRange?: [number, number];
  materials?: string[];
  styles?: DesignStyle[];
  sortBy?: string;
  expanded?: boolean;
}

// 产品卡片配置
export interface ProductCardConfig {
  showHeartIcon?: boolean;
  showPrice?: boolean;
  showOriginalPrice?: boolean;
  showTags?: boolean;
  showSKU?: boolean;
  imageSize?: 'small' | 'medium' | 'large';
  onClick?: (product: Product) => void;
  onHeartClick?: (product: Product) => void;
}

// 轮播图配置
export interface SwiperConfig {
  autoplay?: boolean;
  interval?: number;
  duration?: number;
  circular?: boolean;
  indicatorDots?: boolean;
  indicatorColor?: string;
  indicatorActiveColor?: string;
}

// 弹窗配置
export interface ModalConfig {
  title?: string;
  content?: string;
  showCancel?: boolean;
  cancelText?: string;
  confirmText?: string;
  success?: (res: any) => void;
  fail?: (res: any) => void;
  complete?: (res: any) => void;
}

// 抽屉配置
export interface DrawerConfig {
  title?: string;
  placement?: 'left' | 'right' | 'top' | 'bottom';
  width?: number | string;
  height?: number | string;
  closable?: boolean;
  maskClosable?: boolean;
  onClose?: () => void;
}

// 表单相关
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'radio' | 'checkbox' | 'textarea' | 'date' | 'custom';
  required?: boolean;
  placeholder?: string;
  options?: FormOption[];
  rules?: FormRule[];
  defaultValue?: any;
  disabled?: boolean;
  hidden?: boolean;
}

export interface FormOption {
  label: string;
  value: any;
  disabled?: boolean;
}

export interface FormRule {
  type: 'required' | 'min' | 'max' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any) => boolean | string;
}

export interface FormData {
  [key: string]: any;
}

export interface FormState {
  data: FormData;
  errors: { [key: string]: string };
  touched: { [key: string]: boolean };
  submitting: boolean;
}

// 按钮配置
export interface ButtonConfig {
  type?: 'primary' | 'secondary' | 'danger' | 'warning' | 'success' | 'info';
  size?: 'small' | 'medium' | 'large';
  shape?: 'square' | 'round' | 'circle';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  block?: boolean;
  ghost?: boolean;
}

// 标签页配置
export interface TabConfig {
  key: string;
  title: string;
  badge?: number | string;
  disabled?: boolean;
  render?: () => any;
}

// 步骤条配置
export interface StepConfig {
  title: string;
  description?: string;
  icon?: string;
  status?: 'wait' | 'process' | 'finish' | 'error';
}

// 图片相关
export interface ImageConfig {
  mode?: 'scaleToFill' | 'aspectFit' | 'aspectFill' | 'widthFix' | 'heightFix' | 'top' | 'bottom' | 'center' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right';
  lazy?: boolean;
  showMenuByLongpress?: boolean;
  onError?: (err: any) => void;
  onLoad?: (e: any) => void;
}

// 加载状态
export interface LoadingState {
  spinning?: boolean;
  delay?: number;
  indicator?: string;
  tip?: string;
  size?: 'small' | 'default' | 'large';
}

// 空状态配置
export interface EmptyState {
  image?: string;
  imageStyle?: any;
  description?: string;
  actions?: any[];
}

// 错误边界配置
export interface ErrorBoundaryConfig {
  fallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: any) => void;
  onReset?: () => void;
}

// 网格配置
export interface GridConfig {
  columns: number;
  gap?: number;
  responsive?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
}

// 搜索框配置
export interface SearchBoxConfig {
  placeholder?: string;
  showCancel?: boolean;
  focus?: boolean;
  maxLength?: number;
  debounceTime?: number;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  onCancel?: () => void;
  onFocus?: (e: any) => void;
  onBlur?: (e: any) => void;
}

// 选择器配置
export interface PickerConfig {
  mode?: 'selector' | 'multiSelector' | 'time' | 'date' | 'region';
  range?: any[];
  rangeKey?: string;
  value?: number | number[];
  start?: string;
  end?: string;
  fields?: {
    year?: string;
    month?: string;
    day?: string;
  };
  disabled?: boolean;
  onChange?: (e: any) => void;
  onCancel?: (e: any) => void;
}

// 滑块配置
export interface SliderConfig {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  showValue?: boolean;
  disabled?: boolean;
  blockSize?: number;
  activeColor?: string;
  backgroundColor?: string;
  trackColor?: string;
  onChange?: (e: any) => void;
  onChanging?: (e: any) => void;
}

// 开关配置
export interface SwitchConfig {
  checked?: boolean;
  disabled?: boolean;
  color?: string;
  onChange?: (e: any) => void;
}

// 评分配置
export interface RateConfig {
  count?: number;
  value?: number;
  disabled?: boolean;
  allowHalf?: boolean;
  color?: string;
  voidColor?: string;
  disabledColor?: string;
  onChange?: (value: number) => void;
}

// 上传配置
export interface UploadConfig {
  url?: string;
  name?: string;
  header?: any;
  formData?: any;
  filePath?: string;
  file?: any;
  accept?: 'all' | 'media' | 'image' | 'video' | 'file';
  maxSize?: number;
  maxCount?: number;
  multiple?: boolean;
  compressed?: boolean;
  camera?: string;
  maxDuration?: number;
  uploadText?: string;
  previewSize?: number;
  onPreview?: (file: any) => void;
  onDelete?: (file: any) => void;
  onBeforeUpload?: (file: any) => boolean | Promise<boolean>;
  onUploadSuccess?: (res: any) => void;
  onUploadError?: (err: any) => void;
}

// 拖拽相关
export interface DragConfig {
  disabled?: boolean;
  axis?: 'x' | 'y' | 'both';
  bounds?: any;
  position?: { x: number; y: number };
  onStart?: (e: any) => void;
  onDrag?: (e: any) => void;
  onStop?: (e: any) => void;
}

// 虚拟列表配置
export interface VirtualListConfig {
  height: number;
  itemHeight: number;
  itemSize?: (index: number) => number;
  overscan?: number;
  scrollToIndex?: number;
  scrollToAlignment?: 'auto' | 'smart' | 'center' | 'end' | 'start';
  onScroll?: (scrollTop: number) => void;
  onItemsRendered?: (props: any) => void;
}

// 手势相关
export interface GestureConfig {
  threshold?: number;
  direction?: 'horizontal' | 'vertical' | 'both';
  disabled?: boolean;
  onTap?: (e: any) => void;
  onDoubleTap?: (e: any) => void;
  onLongPress?: (e: any) => void;
  onSwipe?: (e: any) => void;
  onPinch?: (e: any) => void;
  onRotate?: (e: any) => void;
}

// 主题相关
export interface ThemeConfig {
  primaryColor?: string;
  secondaryColor?: string;
  successColor?: string;
  warningColor?: string;
  errorColor?: string;
  infoColor?: string;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  borderRadius?: number;
  fontSize?: {
    small?: number;
    medium?: number;
    large?: number;
  };
  spacing?: {
    small?: number;
    medium?: number;
    large?: number;
  };
}