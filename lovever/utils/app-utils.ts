// app-utils.ts - 小程序应用工具函数
import type { IAppOption } from "../../../typings";

/**
 * 获取应用实例
 */
export function getAppInstance(): IAppOption {
  return getApp<IAppOption>();
}
