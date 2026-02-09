// pages/login/login.ts
import AuthManager from "../../utils/auth";
import { loginWithCode } from "../../utils/api";
import { ThemeMode } from "../../utils/theme";
import { APP_NAME, APP_SLOGAN } from "../../utils/config";

Page({
  data: {
    themeMode: ThemeMode.DARK,
    loading: false,
    redirectUrl: '/pages/index/index',
    avatarUrl: '',
    nickName: '',
    appName: APP_NAME,
    appSlogan: APP_SLOGAN,
  },

  onLoad(options: { redirect?: string }) {
    // 初始化主题 - 登录页固定使用 dark 主题
    this.setData({
      themeMode: ThemeMode.DARK,
    });

    // 获取重定向URL
    if (options.redirect) {
      this.setData({
        redirectUrl: decodeURIComponent(options.redirect),
      });
    }

    // 读取本地存储的用户信息，显示头像和昵称
    const userInfo = AuthManager.getUserInfo();
    if (userInfo) {
      this.setData({
        avatarUrl: userInfo.avatarUrl || '',
        nickName: userInfo.nickName || '',
      });
    }

    // 如果已经登录，立即跳转（无延迟）
    if (AuthManager.isLoggedIn()) {
      console.log('用户已登录，跳转到首页');
      this.navigateAfterLogin();
    }

    // 尝试获取微信昵称
    this.tryGetWeChatNickname();
  },

  /**
   * 尝试获取微信昵称
   */
  async tryGetWeChatNickname() {
    // 微信新接口 chooseNickname 由用户主动触发，无法自动获取
    // 这里留空，由用户点击昵称按钮手动填写
    console.log('请用户点击昵称按钮填写昵称');
  },

  /**
   * 选择头像
   */
  onChooseAvatar(e: any) {
    const { avatarUrl } = e.detail;
    this.setData({ avatarUrl });
    console.log('选择头像:', avatarUrl);
  },

  /**
   * 昵称输入
   */
  onNicknameInput(e: any) {
    const nickName = e.detail.value;
    this.setData({ nickName });
    console.log('输入昵称:', nickName);
  },

  /**
   * 微信一键登录
   */
  async handleWxLogin() {
    if (this.data.loading) return;

    // 验证是否填写了昵称和头像
    const { nickName, avatarUrl } = this.data;
    if (!nickName) {
      wx.showToast({
        title: '请先填写昵称',
        icon: 'none',
        duration: 2000,
      });
      return;
    }
    if (!avatarUrl) {
      wx.showToast({
        title: '请先选择头像',
        icon: 'none',
        duration: 2000,
      });
      return;
    }

    try {
      this.setData({ loading: true });

      const profileData = { nickName, avatarUrl };
      console.log('登录用户信息:', profileData);

      // 调用登录接口
      await AuthManager.login(loginWithCode, profileData);

      wx.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 1500,
      });

      setTimeout(() => {
        this.navigateAfterLogin();
      }, 1500);
    } catch (error: any) {
      console.error('登录失败:', error);

      wx.showToast({
        title: error.message || '登录失败',
        icon: 'error',
        duration: 2000,
      });

      this.setData({ loading: false });
    }
  },

  /**
   * 登录成功后的页面跳转
   */
  navigateAfterLogin() {
    const { redirectUrl } = this.data;

    if (redirectUrl) {
      // 跳转到指定页面
      wx.redirectTo({
        url: redirectUrl,
        fail: () => {
          // 如果跳转失败，回到首页
          wx.switchTab({
            url: '/pages/index/index',
          });
        },
      });
    } else {
      // 默认跳转到首页
      wx.switchTab({
        url: '/pages/index/index',
      });
    }
  },

  /**
   * 跳过登录（如果允许游客模式）
   * 注意：根据业务需求决定是否提供此功能
   */
  handleSkipLogin() {
    wx.showModal({
      title: '提示',
      content: '未登录将无法使用完整功能，确定要跳过吗？',
      success: (res) => {
        if (res.confirm) {
          wx.switchTab({
            url: '/pages/index/index',
          });
        }
      },
    });
  },

  /**
   * 查看用户协议
   */
  handleViewUserAgreement() {
    wx.navigateTo({
      url: '/pages/agreement/agreement',
    });
  },

  /**
   * 查看隐私政策
   */
  handleViewPrivacyPolicy() {
    wx.navigateTo({
      url: '/pages/privacy/privacy',
    });
  },
});
