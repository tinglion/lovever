// pages/agreement/agreement.ts
import { ThemeMode } from "../../utils/theme";
import { APP_NAME, APP_EMAIL_SUPPORT } from "../../utils/config";

Page({
  data: {
    themeMode: ThemeMode.DARK,
    appName: APP_NAME,
    appEmailSupport: APP_EMAIL_SUPPORT,
  },

  onLoad() {
    // 固定使用暗色主题
    this.setData({
      themeMode: ThemeMode.DARK,
    });
  },

  /**
   * 分享配置
   */
  onShareAppMessage() {
    return {
      title: `${APP_NAME} 用户协议`,
      path: '/pages/agreement/agreement',
    };
  },
});
