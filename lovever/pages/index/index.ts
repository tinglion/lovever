/// <reference path="../../../typings/index.d.ts" />

// index.ts
import { loadProductsAsync } from "../../mock/products";
import { globalData } from "../../utils/globalData";
import { getInitialLayoutData } from "../../utils/layoutHelper";

Page({
  data: {
    activeCategory: "diamond",
    activeIcon: "ring",
    // 布局相关 - 使用布局辅助工具初始化
    ...getInitialLayoutData({ hasSteps: false, headerSpacing: 12 }),
    imageHeights: {} as Record<string, number>,
    productsList: [[], []] as Array<Array<AnyProduct>>,
    showFilterDrawer: false,
    // 过滤器选项数据
    filterOptions: {
      shapes: [
        { id: "round", name: "圆形", active: true, icon: "circle" },
        { id: "princess", name: "公主方形", active: false, icon: "square" },
        { id: "cushion", name: "枕形", active: false, icon: "cushion" },
        { id: "radiant", name: "雷迪恩形", active: false, icon: "radiant" },
        { id: "oval", name: "椭圆形", active: false, icon: "oval" },
      ],
      colors: ["M", "L", "K", "J", "I", "H", "G", "F", "E", "D"],
      clarities: ["M", "L", "K", "J", "I", "H", "G", "F", "E", "D"],
      cuts: ["M", "L", "K", "J"],
      caratValues: { min: 1.0, max: 6.0 },
      priceValues: { min: 1538, max: 384400 },
    },
    // 当前选中的值
    selectedFilters: {
      shape: "round",
      colorRange: { min: 4, max: 7 }, // I-H
      clarityRange: { min: 4, max: 7 }, // I-H
      cutRange: { min: 2, max: 3 }, // K-J
      caratRange: { min: 1.0, max: 3.0 },
      priceRange: { min: 5000, max: 50000 },
    },
  },

  onLoad() {
    this.loadProducts(this.data.activeIcon);
  },

  // 接收头部组件传递的尺寸信息
  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    const spacing = 12; // index 页面有额外间距
    this.setData({
      headerBottom,
      contentTop: headerBottom + spacing,
    });
    console.log('Header 就绪 - 更新布局:', {
      headerBottom,
      spacing,
      contentTop: headerBottom + spacing,
    });
  },
  async loadProducts(type: string | string[]) {
    try {
      console.log("重新加载产品数据...");
      const products: AnyProduct[] = await loadProductsAsync(type);
      const productsList = this.distributeToColumns(products);

      this.setData({
        productsList,
      });

      console.log("产品数据重新加载完成");
    } catch (error) {
      console.error("加载产品数据失败:", error);
      wx.showToast({
        title: "数据加载失败",
        icon: "error",
      });
    }
  },
  distributeToColumns(products: AnyProduct[]) {
    const column1: AnyProduct[] = [];
    const column2: AnyProduct[] = [];

    products.forEach((product, index) => {
      if (index % 2 === 0) {
        column1.push(product);
      } else {
        column2.push(product);
      }
    });

    return [column1, column2];
  },

  // 选择图标
  async onIconTap(e: any) {
    const icon = e.currentTarget.dataset.icon || e.currentTarget.dataset.type;
    this.setData({
      activeIcon: icon,
    });

    this.loadProducts(icon);
  },

  // 选择分类
  onCategoryTap(e: any) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      activeCategory: category,
    });
  },

  // 分享功能
  onShareTap() {
    wx.showActionSheet({
      itemList: ["分享给朋友", "分享到朋友圈", "保存图片"],
      success: (res) => {
        console.log("分享选择：", res.tapIndex);
        wx.showToast({
          title: "分享成功",
          icon: "success",
        });
      },
    });
  },

  // 收藏功能
  onFavoriteTap() {
    wx.showToast({
      title: "已添加到收藏",
      icon: "success",
    });
  },

  // 搜索功能
  onSearchTap() {
    wx.navigateTo({
      url: "/pages/search/search",
    });
  },

  // 过滤器抽屉
  onFilterTap() {
    this.setData({
      showFilterDrawer: true,
    });
  },

  // 关闭过滤器抽屉
  onFilterClose() {
    this.setData({
      showFilterDrawer: false,
    });
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 空方法，用于阻止事件冒泡
  },

  // 选择宝石形状
  onShapeSelect(e: any) {
    const shape = e.currentTarget.dataset.shape;
    const shapes = this.data.filterOptions.shapes.map((item) => ({
      ...item,
      active: item.id === shape,
    }));

    this.setData({
      "filterOptions.shapes": shapes,
      "selectedFilters.shape": shape,
    });
  },

  // 设置功能
  onSettingsTap() {
    wx.navigateTo({
      url: "/pages/settings/settings",
    });
  },

  // 图片加载完成事件
  onImageLoad(e: any) {
    const { id } = e.currentTarget.dataset;
    const { width, height } = e.detail;
    const containerWidth = 375; // rpx转px的基准值，约为750rpx/2
    const scale = containerWidth / width;
    const imageHeight = height * scale;

    this.setData({
      [`imageHeights.${id}`]: imageHeight,
    });
  },

  // 产品点击
  onProductTap(e: any) {
    const productId = e.currentTarget.dataset.id;
    const productType = e.currentTarget.dataset.type;
    const boxType = e.currentTarget.dataset.boxType;

    // 查找完整产品信息
    const allProducts = this.data.productsList.flat();
    const product = allProducts.find((p: AnyProduct) => p.id === productId);

    if (product) {
      // 使用简化版方法，直接设置珠宝信息
      globalData.setJewelInfoByProduct(product);

      console.log("产品信息已保存到全局jewel:", product);
    }

    let url = `/pages/ring/ring?productId=${productId}&productType=${productType}`;
    if (productType === "stone") {
      url = `/pages/stone/stone?productId=${productId}&productType=${productType}`;
    } else if (productType === "ring") {
      if (boxType === "text") {
        url = `/pages/chat/chat?productId=${productId}&productType=${productType}`;
      }
    }

    wx.navigateTo({
      url: url,
      success: () => {
        // console.log("成功跳转到戒指定制页面");
      },
      fail: (error) => {
        console.error("跳转失败:", error);
        wx.showToast({
          title: "页面跳转失败",
          icon: "error",
        });
      },
    });
  },

  // 颜色范围变化
  onColorRangeChange(e: any) {
    this.setData({
      "selectedFilters.colorRange.min": e.detail.minIndex,
      "selectedFilters.colorRange.max": e.detail.maxIndex,
    });
  },

  // 净度范围变化
  onClarityRangeChange(e: any) {
    this.setData({
      "selectedFilters.clarityRange.min": e.detail.minIndex,
      "selectedFilters.clarityRange.max": e.detail.maxIndex,
    });
  },

  // 切工范围变化
  onCutRangeChange(e: any) {
    this.setData({
      "selectedFilters.cutRange.min": e.detail.minIndex,
      "selectedFilters.cutRange.max": e.detail.maxIndex,
    });
  },

  // 克拉范围变化
  onCaratRangeChange(e: any) {
    this.setData({
      "selectedFilters.caratRange.min": e.detail.min,
      "selectedFilters.caratRange.max": e.detail.max,
    });
    console.log("克拉范围变化:", e.detail);
  },

  // 价格范围变化
  onPriceRangeChange(e: any) {
    this.setData({
      "selectedFilters.priceRange.min": e.detail.min,
      "selectedFilters.priceRange.max": e.detail.max,
    });
    console.log("价格范围变化:", e.detail);
  },

  // 滑块触摸事件处理（保留原有的简单实现）
  onRangeTouchStart(e: any) {
    console.log("触摸开始", e.currentTarget.dataset);
  },

  onRangeTouchMove() {
    console.log("触摸移动");
  },

  onRangeTouchEnd() {
    console.log("触摸结束");
  },
});
