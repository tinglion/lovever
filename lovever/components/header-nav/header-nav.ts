// header-nav.ts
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
      value: "LingLong",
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
    // 是否显示搜索按钮
    showSearch: {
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
  },
  methods: {
    onShareTap() {
      this.triggerEvent("share");
    },
    onFavoriteTap() {
      this.triggerEvent("favorite");
    },
    onSearchTap() {
      this.triggerEvent("search");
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
          // console.log("胶囊按钮信息:", capsuleInfo);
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

            // 头部现在直接使用胶囊按钮的top和height，无需额外计算
            const headerTop = this.data.capsuleTop;
            const headerHeight = capsuleHeightRpx;

            // 通知页面头部尺寸已更新
            this.triggerEvent("headerReady", {
              headerHeight: headerHeight,
              headerTop: headerTop
            });

            // 计算右侧按钮区域的可用宽度
            // 屏幕宽度 - 胶囊按钮左侧距离 - 胶囊按钮宽度 - 右边距
            const screenWidth = systemInfo.screenWidth || 375;
            const screenWidthRpx = Math.round(screenWidth * 2);
            const availableWidth =
              screenWidthRpx - Math.round(capsuleInfo.left * 2) - capsuleWidthRpx - this.data.capsuleRightMargin;

            console.log("胶囊按钮信息:", {
              position: capsuleInfo,
              headerTop: headerTop,
              headerHeight: headerHeight,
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
      }
    },
  },
  lifetimes: {
    attached() {
      console.log("头部导航组件已加载");
      this.getSystemInfo();
    },
  },
});
