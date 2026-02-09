// pages/privacy/privacy.ts
import { ThemeMode } from "../../utils/theme";
import { APP_NAME, APP_EMAIL_PRIVACY } from "../../utils/config";

Page({
  data: {
    themeMode: ThemeMode.DARK,
    appName: APP_NAME,
    appEmailPrivacy: APP_EMAIL_PRIVACY,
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
      title: `${APP_NAME} 隐私政策`,
      path: '/pages/privacy/privacy',
    };
  },
});
