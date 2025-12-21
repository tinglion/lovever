// stone.ts
import { getStoneProduct } from "../../mock/products";

import { globalData } from "../../utils/globalData";

// 扩展 StoneProduct 接口，添加需要的属性
interface ExtendedStoneProduct extends StoneProduct {
  name?: string;
  certificate?: string;
  shape?: string;
  carat?: string;
  polish?: string;
  symmetry?: string;
  fluorescence?: string;
  table?: string;
  pavilion?: string;
  depth?: string;
  girdle?: string;
  dimensions?: string;
  ratio?: string;
}

Page({
  data: {
    stoneData: null as ExtendedStoneProduct | null,
    loading: true,
    error: false,
  },

  onLoad(options: any) {
    console.log("Stone page loaded", options);
    this.loadStoneData(options.id || 100); // 默认使用第一个宝石的ID
  },

  loadStoneData(id: number) {
    this.setData({ loading: true, error: false });

    try {
      const stoneProduct = getStoneProduct(id);
      if (stoneProduct) {
        this.setData({
          stoneData: stoneProduct,
          loading: false,
          error: false,
        });

        // 保存石头信息到全局数据
        this.saveStoneInfoToGlobal(stoneProduct);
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
    if(!stoneProduct.stoneInfo){
      return
    }
    try {
      // 使用新的数据结构更新石头信息
      globalData.updateStoneInfo({
        // 优先使用新结构中的stoneInfo，如果没有则从现有属性中提取
        certificate:
          stoneProduct.stoneInfo.certificate || (stoneProduct as ExtendedStoneProduct).certificate || "查看证书",
        certificateUrl: stoneProduct.stoneInfo.certificateUrl || "#",
        shape: stoneProduct.stoneInfo.shape || (stoneProduct as ExtendedStoneProduct).shape || "圆形",
        carat: stoneProduct.stoneInfo.carat || (stoneProduct as ExtendedStoneProduct).carat || "1.00",
        color: stoneProduct.stoneInfo.color || stoneProduct.color || "H",
        clarity: stoneProduct.stoneInfo.clarity || stoneProduct.clarity || "VS2",
        cut: stoneProduct.stoneInfo.cut || stoneProduct.cut || "Very Good",
        polish: stoneProduct.stoneInfo.polish || (stoneProduct as ExtendedStoneProduct).polish || "Excellent",
        symmetry: stoneProduct.stoneInfo.symmetry || (stoneProduct as ExtendedStoneProduct).symmetry || "Excellent",
        fluorescence:
          stoneProduct.stoneInfo.fluorescence || (stoneProduct as ExtendedStoneProduct).fluorescence || "无",
        table: stoneProduct.stoneInfo.table || (stoneProduct as ExtendedStoneProduct).table || "71.0",
        pavilion: stoneProduct.stoneInfo.pavilion || (stoneProduct as ExtendedStoneProduct).pavilion || "尖",
        depth: stoneProduct.stoneInfo.depth || (stoneProduct as ExtendedStoneProduct).depth || "78.0",
        girdle: stoneProduct.stoneInfo.girdle || (stoneProduct as ExtendedStoneProduct).girdle || "刻面稍厚到厚",
        dimensions:
          stoneProduct.stoneInfo.dimensions || (stoneProduct as ExtendedStoneProduct).dimensions || "5.13x5.13x4 mm",
        ratio: stoneProduct.stoneInfo.ratio || (stoneProduct as ExtendedStoneProduct).ratio || "1.00",
        origin: stoneProduct.stoneInfo.origin || "天然",
        treatment: stoneProduct.stoneInfo.treatment || "无",
      });

      // 更新产品引用信息
      globalData.updateJewelReferProduct(stoneProduct);

      console.log("石头信息已保存到全局数据（新结构）");
      console.log("完整的珠宝信息:", globalData.getJewel());
    } catch (error) {
      console.error("保存石头信息失败:", error);
    }
  },

  onActionClick() {
    console.log("Action button clicked - 跳转到完成页面");

    // 确保石头信息已保存到全局数据
    if (this.data.stoneData) {
      this.saveStoneInfoToGlobal(this.data.stoneData);
    }

    // 直接跳转到完成页面 (jewel页面)
    wx.navigateTo({
      url: `/pages/jewel/jewel`,
    });
  },
});
