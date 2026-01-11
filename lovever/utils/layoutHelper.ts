// layoutHelper.ts - 布局辅助函数 (相对定位版本)

/**
 * 页面布局数据接口
 * 注意: 采用相对定位布局后,不再需要动态计算 contentTop
 */
export interface PageLayoutData {
  headerBottom: number; // header 底部位置 (用于传递给 steps-indicator)
  capsuleTop?: number; // 胶囊按钮top位置 (可选,用于调试)
}

/**
 * 布局配置
 */
export interface LayoutConfig {
  hasSteps?: boolean; // 是否有 steps-indicator (保留用于兼容性)
  headerSpacing?: number; // header 底部额外间距 (已废弃,相对定位不需要)
}

/**
 * 获取初始化的布局数据
 * @param config 布局配置 (可选,保留用于兼容性)
 * @returns 初始化的布局数据
 *
 * 注意: 相对定位布局下,只需要保存 headerBottom 用于传递给 steps-indicator
 */
export function getInitialLayoutData(config: LayoutConfig = {}): PageLayoutData {
  return {
    headerBottom: 44, // 默认 header 高度,会在 onHeaderReady 时更新
  };
}

/**
 * 布局 Mixin - 用于处理动态布局计算
 * 提供统一的布局处理方法
 *
 * 注意: 相对定位布局下,主要用于接收和保存 headerBottom
 */
export const LayoutMixin = {
  /**
   * 处理 header 就绪事件
   * @param context 页面上下文 (this)
   * @param e 事件对象
   * @param config 布局配置 (可选)
   */
  handleHeaderReady(context: any, e: any, config: LayoutConfig = {}) {
    const { headerBottom } = e.detail;

    // 只需要保存 headerBottom,供 steps-indicator 使用
    context.setData({ headerBottom });

    console.log('Header 就绪 (相对定位):', {
      headerBottom,
    });
  },

  /**
   * 处理 steps 就绪事件
   * @param context 页面上下文 (this)
   * @param e 事件对象
   * @param config 布局配置 (可选)
   */
  handleStepsReady(context: any, e: any, config: LayoutConfig = {}) {
    const { stepsHeight } = e.detail;

    // 保存 stepsHeight (可选,用于调试或其他用途)
    context.setData({ stepsHeight });

    console.log('Steps 就绪 (相对定位):', {
      stepsHeight,
    });
  },
};

/**
 * 创建布局处理方法
 * @param config 布局配置
 * @returns 包含 onHeaderReady 和 onStepsReady 方法的对象
 *
 * @example
 * // 在页面中使用
 * import { createLayoutHandlers } from '../../utils/layoutHelper';
 *
 * Page({
 *   data: {
 *     ...getInitialLayoutData(),
 *     // 其他数据
 *   },
 *
 *   ...createLayoutHandlers(),
 *
 *   // 其他方法
 * });
 */
export function createLayoutHandlers(config: LayoutConfig = {}) {
  return {
    onHeaderReady(e: any) {
      LayoutMixin.handleHeaderReady(this, e, config);
    },
    onStepsReady(e: any) {
      LayoutMixin.handleStepsReady(this, e, config);
    },
  };
}
