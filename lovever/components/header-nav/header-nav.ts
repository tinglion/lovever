// header-nav.ts
import { navigateToHome, navigateToMine } from "../../utils/navigation";
import { ThemeManager, ThemeMode } from "../../utils/theme";
import { APP_NAME } from "../../utils/config";

Component({
  properties: {
    // 安全区域顶部距离（可选，组件会自动获取）
    safeAreaInsetTop: {
      type: Number,
      value: 0,
    },
    // 状态栏高度（可选，组件会自动获取）
    statusBarHeight: {
      type: Number,
      value: 40,
    },
    // 品牌名称
    brandName: {
      type: String,
      value: APP_NAME,
    },
    // 是否显示主题切换按钮
    showTheme: {
      type: Boolean,
      value: true,
    },
    // 是否显示分享按钮
    showShare: {
      type: Boolean,
      value: true,
    },
    // 是否显示收藏按钮
    showFavorite: {
      type: Boolean,
      value: true,
    },
    // 是否显示用户按钮
    showUser: {
      type: Boolean,
      value: true,
    },
    // 是否显示头像
    showAvatar: {
      type: Boolean,
      value: true,
    },
    // 是否显示分割线
    showDivider: {
      type: Boolean,
      value: true,
    },
    // 小程序胶囊按钮区域宽度（微信小程序胶囊按钮约87px）
    capsuleWidth: {
      type: Number,
      value: 174, // rpx (87 * 2)
    },
    // 小程序胶囊按钮高度（微信小程序胶囊按钮约32px）
    capsuleHeight: {
      type: Number,
      value: 64, // rpx (32 * 2)
    },
    // 小程序胶囊按钮距离右侧的距离
    capsuleRightMargin: {
      type: Number,
      value: 16, // rpx
    },
    // 是否启用小程序适配
    enableMiniProgramAdapt: {
      type: Boolean,
      value: true,
    },
  },
  data: {
    systemInfo: null as any,
    capsuleInfo: null as any,
    capsuleTop: 0,
    themeMode: ThemeMode.DARK,
  },
  methods: {
    onBrandTap() {
      console.log("品牌名称点击 - 跳转首页");
      navigateToHome();
    },
    onShareTap() {
      this.triggerEvent("share");
    },
    onFavoriteTap() {
      this.triggerEvent("favorite");
    },
    onSearchTap() {
      this.triggerEvent("search");
    },
    onUserTap() {
      console.log("用户图标点击 - 跳转个人中心");
      navigateToMine();
    },
    onThemeTap() {
      const newTheme = ThemeManager.toggleTheme();
      this.setData({ themeMode: newTheme });
      // 通知父组件主题已切换
      this.triggerEvent("themeChange", { themeMode: newTheme });
    },
    getSystemInfo() {
      try {
        const systemInfo = wx.getSystemInfoSync();
        const statusBarHeight = systemInfo.statusBarHeight || 0;
        const safeAreaInsetTop = systemInfo.safeArea.top || 0;

        this.setData({
          systemInfo: systemInfo,
          statusBarHeight: Math.round(statusBarHeight * 2), // px转rpx
          safeAreaInsetTop: safeAreaInsetTop,
        });

        // 向父组件传递系统信息
        this.triggerEvent("systemInfoReady", {
          statusBarHeight: Math.round(statusBarHeight * 2),
          safeAreaInsetTop: safeAreaInsetTop,
          systemInfo: systemInfo,
        });

        // 如果是小程序环境，获取胶囊按钮信息
        if (this.data.enableMiniProgramAdapt && typeof wx.getMenuButtonBoundingClientRect === "function") {
          const capsuleInfo = wx.getMenuButtonBoundingClientRect();
          console.log("胶囊按钮信息:", capsuleInfo);

          const capsuleTop = Math.round(capsuleInfo.top * 2); // px转rpx
          this.setData({
            capsuleInfo: capsuleInfo,
            capsuleTop: capsuleTop,
          });

          // 基于胶囊按钮信息进行精确计算
          if (capsuleInfo.width && capsuleInfo.height) {
            const capsuleWidthRpx = Math.round(capsuleInfo.width * 2); // px转rpx
            const capsuleHeightRpx = Math.round(capsuleInfo.height * 2);

            // 更新胶囊按钮尺寸
            this.setData({
              capsuleWidth: capsuleWidthRpx,
              capsuleHeight: capsuleHeightRpx,
            });

            // 计算实际的 header 底部位置
            const headerBottom = capsuleInfo.top + capsuleInfo.height;

            // 通知页面头部尺寸已更新
            this.triggerEvent("headerReady", {
              headerHeight: capsuleInfo.height,
              headerTop: capsuleInfo.top,
              headerBottom: headerBottom, // header 底部位置,主内容区应该从这里开始
              statusBarHeight: statusBarHeight,
            });

            // 计算右侧按钮区域的可用宽度
            // 屏幕宽度 - 胶囊按钮左侧距离 - 胶囊按钮宽度 - 右边距
            const screenWidth = systemInfo.screenWidth || 375;
            const screenWidthRpx = Math.round(screenWidth * 2);
            const availableWidth =
              screenWidthRpx - Math.round(capsuleInfo.left * 2) - capsuleWidthRpx - this.data.capsuleRightMargin;

            console.log("胶囊按钮信息:", {
              position: capsuleInfo,
              availableWidth,
            });
          }
        }
      } catch (error) {
        console.error("获取系统信息失败:", error);
        // 使用默认值
        this.setData({
          statusBarHeight: 100,
          safeAreaInsetTop: 0,
        });

        // 降级处理:发送默认高度
        this.triggerEvent("headerReady", {
          headerHeight: 32,
          headerTop: 0,
          headerBottom: 44, // 默认 header 底部位置
          statusBarHeight: 20,
        });
      }
    },
  },
  lifetimes: {
    attached() {
      console.log("头部导航组件已加载");
      this.getSystemInfo();
      // 初始化主题
      const themeMode = ThemeManager.getTheme();
      this.setData({ themeMode });
    },
  },
});
