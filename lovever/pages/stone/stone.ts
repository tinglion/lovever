// stone.ts
import { getStoneProduct } from "../../mock/products";
import { getStoneList } from "../../utils/api";
import { globalData } from "../../utils/globalData";
import { ThemeManager, ThemeMode } from "../../utils/theme";

Page({
  data: {
    themeMode: ThemeMode.DARK,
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
    // 优先从全局数据获取宝石信息（从 chooseStone 页面传递）
    const jewelInfo = globalData.getJewelInfo();
    console.log("全局 jewelInfo:", jewelInfo);

    if (jewelInfo && jewelInfo.designInfo && jewelInfo.designInfo.stone) {
      // 如果全局数据中有选中的宝石信息，直接使用
      this.setData({
        stoneProduct: jewelInfo.designInfo.stone as StoneProduct,
        loading: false,
        error: false,
      });
      console.log("从全局数据加载选中的宝石:", jewelInfo.designInfo.stone);
    } else if (jewelInfo && jewelInfo.referStone) {
      // 如果全局数据中有 referStone，直接使用
      this.setData({
        stoneProduct: jewelInfo.referStone as StoneProduct,
        loading: false,
        error: false,
      });
      console.log("从全局数据 referStone 加载宝石:", jewelInfo.referStone);
    } else if (options.id) {
      // 否则根据ID加载
      console.log("根据ID加载宝石:", options.id);
      this.loadStoneById(options.id);
    } else {
      // 没有ID，尝试加载列表中的第一个
      console.log("从API加载宝石列表第一个");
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
        this.loadStoneById(100);
      }
    } catch (error) {
      console.error("从API加载宝石数据失败:", error);
      // API失败时使用mock数据
      this.loadStoneById(100);
    }
  },

  // 根据ID加载宝石（从API列表中查找）
  async loadStoneById(id: string | number) {
    this.setData({ loading: true, error: false });

    try {
      // 从API获取宝石列表，然后找到对应ID的石头
      const stones = await getStoneList({ page: 1, limit: 100 });
      const stoneProduct = stones.find(s => s.id == id) as StoneProduct;

      if (stoneProduct) {
        this.setData({
          stoneProduct: stoneProduct,
          loading: false,
          error: false,
        });
        console.log("从API找到宝石:", stoneProduct);
      } else {
        // 如果API找不到，尝试从mock数据查找
        const mockStone = getStoneProduct(typeof id === 'number' ? id : parseInt(id));
        if (mockStone) {
          this.setData({
            stoneProduct: mockStone,
            loading: false,
            error: false,
          });
          console.log("从Mock找到宝石:", mockStone);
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
      }
    } catch (error) {
      console.error("Error loading stone by id:", error);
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
      const jewelInfo = globalData.getJewelInfo();
      if (jewelInfo) {
        // 更新designInfo.stone字段，这样chooseStone页面才能正确读取选中状态
        const updatedJewelInfo = {
          ...jewelInfo,
          designInfo: {
            ...jewelInfo.designInfo,
            stone: stoneProduct,
          },
        };
        globalData.setJewelInfo(updatedJewelInfo);
        console.log("石头信息已保存到全局数据（designInfo.stone）");
        console.log("完整的首饰信息:", globalData.getJewelInfo());
      }
    } catch (error) {
      console.error("保存石头信息失败:", error);
    }
  },

  onActionClick() {
    console.log("Action button clicked - 返回选石头页并选中");

    // 确保石头信息已保存到全局数据
    if (this.data.stoneProduct) {
      this.saveStoneInfoToGlobal(this.data.stoneProduct);
    }

    // 返回到选择宝石页面
    wx.navigateBack({
      delta: 1,
    });
  },
});
