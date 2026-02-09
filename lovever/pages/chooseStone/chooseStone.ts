// chooseStone.ts - 选择宝石页面
import { getStoneList } from "../../utils/api";
import { globalData } from "../../utils/globalData";
import { ProductType } from "../../utils/enum";
import { ThemeManager, ThemeMode } from "../../utils/theme";

Page({
  data: {
    // 布局相关
    contentTop: 86, // 主内容区顶部位置 (默认值: header 44px + steps 42px)
    headerBottom: 44, // header 底部位置 (默认值)

    stones: [] as StoneProduct[],
    stoneColumns: [] as StoneProduct[][], // 瀑布流列数据
    imageHeights: {} as { [key: string]: number }, // 图片高度缓存
    selectedStone: undefined as StoneProduct | undefined, // 选中的宝石
    loading: true,
    error: false,
    // 抽屉相关
    drawerVisible: false, // 抽屉可见性，初始为false，等待数据加载完成
    jewelInfo: undefined as any,

    // 主题模式
    themeMode: ThemeMode.DARK,
  },

  onLoad(options: any) {
    console.log("ChooseStone page loaded", options);
    console.log("页面路径：", getCurrentPages());

    // 初始化主题
    const themeMode = ThemeManager.getTheme();
    this.setData({ themeMode });

    // 从全局加载jewelInfo
    this.loadGlobalJewelInfo();

    this.loadStones();
  },

  // 接收头部组件传递的尺寸信息
  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    this.setData({ headerBottom }); // 保存 headerBottom 供 steps-indicator 使用
    this.updateContentTop(headerBottom, this.data.contentTop - 44); // 减去默认 header 高度,得到 steps 高度
  },

  // 接收步骤指示器组件传递的尺寸信息
  onStepsReady(e: any) {
    const { stepsHeight } = e.detail;
    this.updateContentTop(this.data.contentTop - 42, stepsHeight); // 减去默认 steps 高度
  },

  // 更新主内容区顶部位置
  updateContentTop(headerBottom?: number, stepsHeight?: number) {
    const actualHeaderBottom = headerBottom !== undefined ? headerBottom : 44;
    const actualStepsHeight = stepsHeight !== undefined ? stepsHeight : 42;
    const newContentTop = actualHeaderBottom + actualStepsHeight;

    console.log('更新主内容区位置:', { headerBottom: actualHeaderBottom, stepsHeight: actualStepsHeight, contentTop: newContentTop });

    this.setData({
      contentTop: newContentTop
    });
  },

  // 加载全局jewelInfo
  loadGlobalJewelInfo() {
    try {
      const jewelInfo = globalData.getJewelInfo();
      console.log("从全局加载的jewelInfo:", jewelInfo);

      if (jewelInfo) {
        this.setData({
          jewelInfo: jewelInfo,
        });

        // 检查是否有已选中的宝石
        if (jewelInfo.designInfo && jewelInfo.designInfo.stone) {
          this.setData({
            selectedStone: jewelInfo.designInfo.stone as StoneProduct,
          });
        }

        // 检查是否所有数据都已加载完成
        this.checkDataAndShowDrawer();
      }
    } catch (error) {
      console.error("加载全局jewelInfo失败:", error);
    }
  },

  // 检查数据加载状态并显示抽屉
  checkDataAndShowDrawer() {
    // 只有当石头数据和jewelInfo都加载完成时才显示抽屉
    if (!this.data.loading && this.data.jewelInfo) {
      setTimeout(() => {
        this.setData({
          drawerVisible: true,
        });
        console.log("所有数据加载完成，抽屉已显示");
      }, 100);
    }
  },

  async loadStones() {
    this.setData({ loading: true, error: false });

    try {
      const stones = await getStoneList({ page: 1, limit: 20 });
      console.log("Loaded stones:", stones);

      if (stones && stones.length > 0) {
        // 创建瀑布流数据
        const columns = this.createWaterfallColumns(stones);
        this.setData({
          stones: stones,
          stoneColumns: columns,
          loading: false,
          error: false,
        });

        // 检查是否所有数据都已加载完成
        this.checkDataAndShowDrawer();
      } else {
        this.setData({
          loading: false,
          error: true,
        });
        wx.showToast({
          title: "未找到宝石信息",
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error loading stones:", error);
      this.setData({
        loading: false,
        error: true,
      });
      wx.showToast({
        title: "加载失败",
        icon: "error",
      });
    }
  },

  // 点击石头打开详情页
  onStoneTap(e: any) {
    const stone = e.currentTarget.dataset.stone;
    console.log("Stone tapped:", stone);

    // 打开宝石详情页面
    wx.navigateTo({
      url: "/pages/stone/stone?id=" + stone.id,
    });
  },

  // 收藏按钮点击
  toggleFavorite() {
    console.log("Toggle favorite");
  },

  // 完成设计按钮点击
  completeDesign() {
    if (!this.data.selectedStone) {
      wx.showToast({
        title: "请先选择宝石",
        icon: "none",
      });
      return;
    }

    // 更新全局jewelInfo中的宝石信息
    if (this.data.jewelInfo) {
      const updatedJewelInfo = {
        ...this.data.jewelInfo,
        designInfo: {
          ...this.data.jewelInfo.designInfo,
          stone: this.data.selectedStone,
        },
        // 同时更新stoneInfo
        stoneInfo: this.data.selectedStone.stoneInfo || this.data.jewelInfo.stoneInfo,
      };
      globalData.setJewelInfo(updatedJewelInfo);
      console.log("Updated jewelInfo with stone:", updatedJewelInfo);
    }

    // 跳转到完成定制页面
    wx.navigateTo({
      url: "/pages/jewel/jewel",
    });
  },

  onShare() {
    console.log("Share clicked");
  },

  onFavorite() {
    console.log("Favorite clicked");
  },

  onSearch() {
    console.log("Search clicked");
  },

  // 返回功能
  goBack() {
    console.log("返回上一页");
    wx.navigateBack({
      delta: 1,
    });
  },

  retryLoad() {
    this.loadStones();
  },

  onReady() {
    console.log("ChooseStone page ready");
  },

  // 抽屉组件事件处理
  onDrawerToggle(e: any) {
    console.log("抽屉切换状态:", e.detail);
    this.setData({
      drawerVisible: e.detail.visible,
    });
  },

  onDrawerExpand(e: any) {
    console.log("抽屉展开状态:", e.detail);
  },

  onDrawerMove() {
    // 抽屉移动事件
  },

  onDrawerEnd() {
    // 抽屉移动结束事件
  },

  onShow() {
    console.log("ChooseStone page show");
    // 页面显示时,恢复之前选中的宝石
    try {
      const jewelInfo = globalData.getJewelInfo();
      if (jewelInfo && jewelInfo.designInfo && jewelInfo.designInfo.stone) {
        this.setData({
          selectedStone: jewelInfo.designInfo.stone as StoneProduct,
        });
      }
    } catch (error) {
      console.error("恢复选中宝石失败:", error);
    }
  },

  onHide() {
    console.log("ChooseStone page hide");
  },

  onUnload() {
    console.log("ChooseStone page unload");
  },

  // 创建瀑布流列数据
  createWaterfallColumns(stones: StoneProduct[], columnCount: number = 2): StoneProduct[][] {
    const columns: StoneProduct[][] = [];
    const heights: number[] = [];

    // 初始化列
    for (let i = 0; i < columnCount; i++) {
      columns[i] = [];
      heights[i] = 0;
    }

    // 分配石头到各列
    stones.forEach((stone) => {
      // 找到最短的列
      let minHeightIndex = 0;
      for (let i = 1; i < columnCount; i++) {
        if (heights[i] < heights[minHeightIndex]) {
          minHeightIndex = i;
        }
      }

      // 添加到最短的列
      columns[minHeightIndex].push(stone);
      // 更新列高度（使用随机高度模拟）
      const imageHeight = this.data.imageHeights[stone.id] || Math.random() * 200 + 250;
      heights[minHeightIndex] += imageHeight;
    });

    return columns;
  },

  // 图片加载完成
  onImageLoad(e: any) {
    const { id } = e.currentTarget.dataset;
    const { width, height } = e.detail;

    // 计算适合的显示高度
    const imageWidth = 335; // rpx
    const imageHeight = Math.floor((height / width) * imageWidth);

    // 更新图片高度缓存
    this.setData({
      [`imageHeights.${id}`]: imageHeight,
    });

    // 重新计算瀑布流布局
    const columns = this.createWaterfallColumns(this.data.stones);
    this.setData({
      stoneColumns: columns,
    });
  },
});
