// 主题管理工具
export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark'
}

const THEME_STORAGE_KEY = 'theme_mode';
const DEFAULT_THEME = ThemeMode.DARK; // 默认黑夜模式

export class ThemeManager {
  /**
   * 获取当前主题
   */
  static getTheme(): ThemeMode {
    try {
      const theme = wx.getStorageSync(THEME_STORAGE_KEY);
      return theme || DEFAULT_THEME;
    } catch (error) {
      console.error('获取主题失败:', error);
      return DEFAULT_THEME;
    }
  }

  /**
   * 设置主题
   */
  static setTheme(theme: ThemeMode) {
    try {
      wx.setStorageSync(THEME_STORAGE_KEY, theme);
      this.applyTheme(theme);
    } catch (error) {
      console.error('设置主题失败:', error);
    }
  }

  /**
   * 切换主题
   */
  static toggleTheme() {
    const currentTheme = this.getTheme();
    const newTheme = currentTheme === ThemeMode.LIGHT ? ThemeMode.DARK : ThemeMode.LIGHT;
    this.setTheme(newTheme);
    return newTheme;
  }

  /**
   * 应用主题到页面
   */
  static applyTheme(theme: ThemeMode) {
    try {
      const pages = getCurrentPages();
      if (pages.length > 0) {
        const currentPage = pages[pages.length - 1];
        currentPage.setData({ themeMode: theme });
      }
    } catch (error) {
      console.error('应用主题失败:', error);
    }
  }

  /**
   * 是否为黑夜模式
   */
  static isDarkMode(): boolean {
    return this.getTheme() === ThemeMode.DARK;
  }

  /**
   * 是否为白天模式
   */
  static isLightMode(): boolean {
    return this.getTheme() === ThemeMode.LIGHT;
  }
}
