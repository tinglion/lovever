// stone.ts
import { getStoneProduct } from "../../mock/products";
import { getStoneList } from "../../utils/api";
import { globalData } from "../../utils/globalData";

Page({
  data: {
    // 布局相关
    contentTop: 86, // 主内容区顶部位置 (默认值: header 44px + steps 42px)
    headerBottom: 44, // header 底部位置 (默认值)
    currentStep: 1,

    stoneProduct: null as StoneProduct | null,
    loading: true,
    error: false,
  },

  onLoad(options: any) {
    console.log("Stone page loaded", options);
    // 优先从全局数据获取宝石信息
    const jewelInfo = globalData.getJewelInfo();
    if (jewelInfo && jewelInfo.referProduct && jewelInfo.referProduct.type === "stone") {
      // 如果全局数据中有宝石信息，直接使用
      this.setData({
        stoneProduct: jewelInfo.referProduct as StoneProduct,
        loading: false,
        error: false,
      });
    } else if (options.id) {
      // 否则根据ID加载
      this.loadStoneData(parseInt(options.id));
    } else {
      // 没有ID，尝试加载列表中的第一个
      this.loadStoneFromApi();
    }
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

  // 从API加载宝石列表
  async loadStoneFromApi() {
    this.setData({ loading: true, error: false });

    try {
      const stones = await getStoneList({ page: 1, limit: 10 });
      if (stones && stones.length > 0) {
        const stoneProduct = stones[0] as StoneProduct;
        this.setData({
          stoneProduct: stoneProduct,
          loading: false,
          error: false,
        });
        console.log("从API加载宝石数据成功:", stoneProduct);
      } else {
        // API返回空数据，使用mock数据
        console.log("API返回空数据，使用mock数据");
        this.loadStoneData(100);
      }
    } catch (error) {
      console.error("从API加载宝石数据失败:", error);
      // API失败时使用mock数据
      this.loadStoneData(100);
    }
  },

  loadStoneData(id: number) {
    this.setData({ loading: true, error: false });

    try {
      const stoneProduct = getStoneProduct(id);
      if (stoneProduct) {
        this.setData({
          stoneProduct: stoneProduct,
          loading: false,
          error: false,
        });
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
      console.error("Error loading stone data:", error);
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

  onShare() {
    console.log("Share clicked");
  },

  onFavorite() {
    console.log("Favorite clicked");
  },

  onSearch() {
    console.log("Search clicked");
  },

  selectTool(e: any) {
    const tool = e.currentTarget.dataset.tool;
    console.log("Selected tool:", tool);

    switch (tool) {
      case "view":
        wx.showToast({
          title: "查看模式",
          icon: "none",
        });
        break;
      case "compare":
        wx.showToast({
          title: "对比模式",
          icon: "none",
        });
        break;
      case "analysis":
        wx.showToast({
          title: "分析模式",
          icon: "none",
        });
        break;
      case "ar":
        wx.showToast({
          title: "AR模式",
          icon: "none",
        });
        break;
    }
  },

  viewCertificate() {
    console.log("View certificate");
    wx.showToast({
      title: "查看证书",
      icon: "none",
    });
  },

  retryLoad() {
    this.loadStoneData(100); // 重试加载默认宝石数据
  },

  // 保存石头信息到全局数据
  saveStoneInfoToGlobal(stoneProduct: StoneProduct) {
    if (!stoneProduct.stoneInfo) {
      return;
    }
    try {
      globalData.updateReferStone(stoneProduct);

      // 直接使用 stoneInfo 更新石头信息
      globalData.updateStoneInfo(stoneProduct.stoneInfo);

      console.log("石头信息已保存到全局数据");
      console.log("完整的首饰信息:", globalData.getJewelInfo());
    } catch (error) {
      console.error("保存石头信息失败:", error);
    }
  },

  onActionClick() {
    console.log("Action button clicked - 跳转到完成页面");

    // 确保石头信息已保存到全局数据
    if (this.data.stoneProduct) {
      this.saveStoneInfoToGlobal(this.data.stoneProduct);
    }

    // 直接跳转到完成页面 (jewel页面)
    wx.navigateTo({
      url: `/pages/jewel/jewel`,
    });
  },
});
