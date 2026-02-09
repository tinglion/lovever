// jewel.ts
import { globalData } from "../../utils/globalData";
import {
  getMetalTypeName,
  getStoneShapeName,
  getStoneColorName,
  getStoneClarityName,
  getStoneCutName,
  getCrownStyleName,
  getRingStyleName,
} from "../../utils/enum";
import { ThemeManager, ThemeMode } from "../../utils/theme";

Page({
  data: {
    themeMode: ThemeMode.DARK,
    // 布局相关
    contentTop: 86, // 主内容区顶部位置 (默认值: header 44px + steps 42px)
    headerBottom: 44, // header 底部位置 (默认值)

    // 首饰信息（从全局数据加载）
    jewelInfo: null as Jewel | null,

    // 选中的缩略图
    selectedThumbnail: "",

    // 可选戒指尺寸列表
    ringSizes: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5"],

    // 产品明细（基于jewelInfo动态生成）
    productDetails: [] as Array<{ id: string; name: string; sku: string; price: string; icon: string }>,

    // 宝石规格信息（整理为数组形式便于展示）
    gemSpecifications: [] as Array<{ label: string; value: string; isClickable?: boolean }>,

    // 设计规格信息（整理为数组形式便于展示）
    designSpecifications: [] as Array<{ label: string; value: string; isClickable?: boolean }>,

    // 抽屉状态
    isDrawerVisible: false,
    drawerTop: 50,
    isDrawerExpanded: false,
    drawerStyle: "",
    currentTop: 50,

    // 数据加载状态
    isDataLoaded: false,

    // 步骤指示器状态
    currentStep: 2,
    stepText: "完成定制",

    // 其他状态
    isFavorite: false,
    is3DView: false,

    // 拖拽相关
    isDragging: false,
    startY: 0,
    currentHeight: 70,
  },

  onLoad(options: any) {
    console.log("完成定制页面加载", options);

    // 从全局数据加载首饰信息，加载完再初始化抽屉
    this.loadJewelInfoFromGlobal();

    // 更新抽屉位置
    this.updateDrawerPosition();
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

    console.log("更新主内容区位置:", {
      headerBottom: actualHeaderBottom,
      stepsHeight: actualStepsHeight,
      contentTop: newContentTop,
    });

    this.setData({
      contentTop: newContentTop,
    });
  },

  // 从全局加载首饰信息，加载完再初始化抽屉
  loadJewelInfoFromGlobal() {
    try {
      // 从全局数据获取jewelInfo
      const jewelInfo = globalData.getJewelInfo();
      if (jewelInfo) {
        console.log("从全局数据加载首饰信息:", jewelInfo);
        this.updatePageData(jewelInfo);

        // 数据加载完成后初始化抽屉
        this.setData({
          isDataLoaded: true,
          isDrawerVisible: true,
        });
      } else {
        console.error("未找到全局首饰信息");
        wx.showToast({
          title: "数据加载失败",
          icon: "error",
          duration: 2000,
        });
      }
    } catch (error) {
      console.error("加载首饰信息失败:", error);
      wx.showToast({
        title: "数据加载失败",
        icon: "error",
        duration: 2000,
      });
    }
  },

  // 根据全局jewelInfo更新页面数据
  updatePageData(jewelInfo: Jewel) {
    const pageData: any = {
      jewelInfo: jewelInfo,
      productDetails: this.buildProductDetails(jewelInfo),
      gemSpecifications: this.buildGemSpecifications(jewelInfo.stoneInfo),
      designSpecifications: this.buildDesignSpecifications(jewelInfo.designInfo),
    };

    this.setData(pageData);
    console.log("页面数据已更新完成:", pageData);
  },

  // 构建产品明细列表
  buildProductDetails(jewelInfo: Jewel): Array<{ id: string; name: string; sku: string; price: string; icon: string }> {
    const details: Array<{ id: string; name: string; sku: string; price: string; icon: string }> = [];

    if (jewelInfo.referProduct) {
      const ringName = jewelInfo.designInfo ? this.buildRingDisplayName(jewelInfo.designInfo) : "经典订婚戒指";
      const ringPrice = jewelInfo.referProduct.price || jewelInfo.price || 0;

      details.push({
        id: "ring",
        name: ringName,
        sku: jewelInfo.referProduct.sku || jewelInfo.sku || "26980940",
        price: `$${ringPrice.toLocaleString()}`,
        icon: "ring",
      });
    }

    // 如果有石头信息，添加钻石明细
    if (jewelInfo.stoneInfo) {
      const stonePrice = jewelInfo.stoneInfo.price || 0;
      details.push({
        id: "diamond",
        name: this.buildDiamondDisplayName(jewelInfo.stoneInfo),
        sku:
          (jewelInfo.referStone && jewelInfo.referStone.sku) ||
          (jewelInfo.referProduct && jewelInfo.referProduct.sku) ||
          jewelInfo.sku ||
          "26980940",
        price: `$${stonePrice.toLocaleString()}`,
        icon: "diamond",
      });
    }

    return details;
  },

  // 构建宝石规格数组
  buildGemSpecifications(stoneInfo: StoneInfo | undefined) {
    if (!stoneInfo) {
      return [];
    }

    // 使用标准枚举和映射函数
    return [
      {
        label: "证书",
        value: stoneInfo.certificate || "查看证书",
        isClickable: true,
      },
      {
        label: "形状",
        value: getStoneShapeName(stoneInfo.shape) || "公主方形",
      },
      {
        label: "克拉",
        value: stoneInfo.carat || "1.01",
      },
      {
        label: "颜色",
        value: getStoneColorName(stoneInfo.color) || "H",
      },
      {
        label: "净度",
        value: getStoneClarityName(stoneInfo.clarity) || "VS2",
      },
      {
        label: "切工",
        value: getStoneCutName(stoneInfo.cut) || "很好",
      },
      {
        label: "抛光",
        value: stoneInfo.polish || "极佳",
      },
      {
        label: "对称",
        value: stoneInfo.symmetry || "极佳",
      },
      {
        label: "荧光",
        value: stoneInfo.fluorescence || "无",
      },
      {
        label: "台面",
        value: stoneInfo.table || "71.0",
      },
      {
        label: "底小面",
        value: stoneInfo.pavilion || "尖",
      },
      {
        label: "深度",
        value: stoneInfo.depth || "78.0",
      },
      {
        label: "腰棱",
        value: stoneInfo.girdle || "刻面稍厚到厚",
      },
      {
        label: "长/宽",
        value: stoneInfo.dimensions || "5.13x5.13x4 mm",
      },
      {
        label: "长/宽比",
        value: stoneInfo.ratio || "1.00",
      },
    ];
  },

  // 构建设计规格数组
  buildDesignSpecifications(
    designInfo: DesignInfo | undefined,
  ): Array<{ label: string; value: string; isClickable?: boolean }> {
    if (!designInfo) {
      return [];
    }

    const specifications: Array<{ label: string; value: string; isClickable?: boolean }> = [];

    // 主石形状 - 优先从 stone 对象获取
    if (designInfo.stone && (designInfo.stone as StoneProduct).stoneInfo) {
      const stoneInfo = (designInfo.stone as StoneProduct).stoneInfo;
      const shapeName = getStoneShapeName(stoneInfo.shape);
      if (shapeName) {
        specifications.push({
          label: "主石形状",
          value: shapeName,
        });
      }
    } else if (designInfo.stoneShape) {
      specifications.push({
        label: "主石形状",
        value: designInfo.stoneShape,
      });
    }

    // 主石重量 - 优先从 stone 对象获取
    if (designInfo.stone && (designInfo.stone as StoneProduct).stoneInfo) {
      const stoneInfo = (designInfo.stone as StoneProduct).stoneInfo;
      if (stoneInfo.carat) {
        specifications.push({
          label: "主石重量",
          value: `${stoneInfo.carat}ct`,
        });
      }
    } else if (designInfo.stoneWeight) {
      specifications.push({
        label: "主石重量",
        value: designInfo.stoneWeight,
      });
    }

    // 戒冠造型
    if (designInfo.crownStyle) {
      specifications.push({
        label: "皇冠造型",
        value: designInfo.crownStyle,
      });
    }

    // 戒冠材质
    if (designInfo.crownMaterial) {
      specifications.push({
        label: "皇冠材质",
        value: designInfo.crownMaterial,
      });
    }

    // 戒圈造型
    if (designInfo.ringStyle) {
      specifications.push({
        label: "戒圈造型",
        value: designInfo.ringStyle,
      });
    }

    // 戒圈材质
    if (designInfo.ringMaterial) {
      specifications.push({
        label: "戒圈材质",
        value: designInfo.ringMaterial,
      });
    }

    // 戒指尺寸
    if (designInfo.selectedSize) {
      specifications.push({
        label: "戒指尺寸",
        value: `${designInfo.selectedSize}号`,
      });
    }

    // 刻字
    if (designInfo.engraving) {
      specifications.push({
        label: "刻字",
        value: designInfo.engraving,
        isClickable: true,
      });
    }

    // 设计描述
    if (designInfo.description) {
      specifications.push({
        label: "设计描述",
        value: designInfo.description,
      });
    }

    // 设计备注
    if (designInfo.designNotes) {
      specifications.push({
        label: "设计备注",
        value: designInfo.designNotes,
      });
    }

    // 自定义选项
    if (designInfo.customizations && designInfo.customizations.length > 0) {
      designInfo.customizations.forEach((custom, index) => {
        specifications.push({
          label: `自定义${index + 1}`,
          value: `${custom.type}: ${custom.value}${custom.additionalPrice ? ` (+¥${custom.additionalPrice})` : ""}`,
        });
      });
    }

    // 如果没有数据，返回默认设计信息
    if (specifications.length === 0) {
      specifications.push(
        {
          label: "主石形状",
          value: "圆形",
        },
        {
          label: "主石重量",
          value: "1-1.5ct",
        },
        {
          label: "皇冠造型",
          value: "四爪镶",
        },
        {
          label: "皇冠材质",
          value: "14K白金",
        },
        {
          label: "戒圈造型",
          value: "单钻",
        },
        {
          label: "戒圈材质",
          value: "14K白金",
        },
        {
          label: "戒指尺寸",
          value: "6号",
        },
        {
          label: "刻字",
          value: "love forever",
          isClickable: true,
        },
      );
    }

    return specifications;
  },

  // 构建戒指显示名称
  buildRingDisplayName(designInfo: DesignInfo): string {
    // 处理材质映射
    const materialKey = designInfo.ringMaterial || "14k_white";
    let materialName = "";

    if (materialKey.includes("14k_white") || materialKey.includes("gold_14k_white")) {
      materialName = getMetalTypeName("gold_14k_white");
    } else if (materialKey.includes("14k-yellow") || materialKey.includes("ring-14k-yellow")) {
      materialName = getMetalTypeName("gold_14k_yellow");
    } else if (materialKey.includes("14k-rose") || materialKey.includes("ring-14k-rose")) {
      materialName = getMetalTypeName("gold_14k_rose");
    } else if (materialKey.includes("18k_white") || materialKey.includes("gold_18k_white")) {
      materialName = getMetalTypeName("gold_18k_white");
    } else if (materialKey.includes("18k-yellow") || materialKey.includes("ring-18k-yellow")) {
      materialName = getMetalTypeName("gold_18k_yellow");
    } else {
      materialName = getMetalTypeName("gold_14k_white");
    }

    // 处理风格映射
    const crownStyle = getCrownStyleName(designInfo.crownStyle) || "四爪镶";
    const ringStyle = getRingStyleName(designInfo.ringStyle) || "单钻";

    return `${materialName}材质${crownStyle}${ringStyle}订婚戒指`;
  },

  // 构建钻石显示名称
  buildDiamondDisplayName(stoneInfo: StoneInfo): string {
    if (!stoneInfo) return "GL 1.00 克拉 H-VS2 很好切工圆形钻石";

    const carat = stoneInfo.carat || "1.00";
    const color = getStoneColorName(stoneInfo.color) || "H";
    const clarity = getStoneClarityName(stoneInfo.clarity) || "VS2";
    const cut = getStoneCutName(stoneInfo.cut) || "很好";
    const shape = getStoneShapeName(stoneInfo.shape) || "圆形";

    return `GL ${carat} 克拉 ${color}-${clarity} ${cut}切工${shape}钻石`;
  },

  // 更新抽屉位置和高度
  updateDrawerPosition() {
    const top = this.data.drawerTop;
    const height = 100 - top; // 计算抽屉可见高度
    this.setData({
      drawerStyle: `top: ${top}vh; height: ${height}vh;`,
    });
  },

  // 导航栏事件处理
  onShare() {
    console.log("分享按钮点击");
    wx.showShareMenu({
      withShareTicket: true,
      success: () => {
        console.log("分享成功");
      },
    });
  },

  onFavorite() {
    console.log("收藏按钮点击");
    this.setData({
      isFavorite: !this.data.isFavorite,
    });
    wx.showToast({
      title: this.data.isFavorite ? "已收藏" : "取消收藏",
      icon: "success",
    });
  },

  onSearch() {
    console.log("搜索按钮点击");
    wx.navigateTo({
      url: "/pages/search/search",
    });
  },

  // 选择戒指缩略图
  selectRingThumbnail(e: any) {
    const image = e.currentTarget.dataset.image;
    console.log("选择缩略图:", image);
    this.setData({
      selectedThumbnail: image,
    });
  },

  // 戒指尺寸选择
  selectSize(e: any) {
    const size = e.currentTarget.dataset.size;

    // 更新本地jewelInfo
    this.setData({
      "jewelInfo.designInfo.selectedSize": size,
    });

    // 同时更新到全局数据
    globalData.setJewelInfo({
      designInfo: {
        selectedSize: size,
      },
    } as Partial<Jewel>);

    console.log("选择戒指尺寸:", size);
  },

  // 查看证书或刻字详情
  viewCertificate(e: any) {
    const item = e.currentTarget.dataset.item;
    console.log("查看详情:", item);

    if (item && item.label === "刻字") {
      wx.showModal({
        title: "刻字内容",
        content: item.value || "love forever",
        showCancel: false,
        confirmText: "确定",
      });
    } else if (item && item.label === "证书") {
      wx.showToast({
        title: "正在打开证书",
        icon: "loading",
      });
      // 这里可以跳转到证书页面或显示证书详情
      setTimeout(() => {
        wx.showModal({
          title: "宝石证书",
          content: "GIA 证书编号: 1234567890\n鉴定等级: 优秀\n详细信息请查看完整证书",
          showCancel: false,
          confirmText: "确定",
        });
      }, 1000);
    } else {
      wx.showToast({
        title: "功能开发中",
        icon: "none",
      });
    }
  },

  // 返回功能
  goBack() {
    console.log("返回上一页");
    wx.navigateBack({
      delta: 1,
    });
  },

  // 重置设计
  resetDesign() {
    console.log("重置设计");
    wx.showModal({
      title: "重置设计",
      content: "确定要重置所有设计选择吗？",
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: "设计已重置",
            icon: "success",
          });
        }
      },
    });
  },

  // 查看详情
  viewDetails() {
    console.log("查看详情");
    wx.showToast({
      title: "查看详情",
      icon: "none",
    });
  },

  // 切换收藏
  toggleFavorite() {
    this.setData({
      isFavorite: !this.data.isFavorite,
    });
    wx.showToast({
      title: this.data.isFavorite ? "已收藏" : "取消收藏",
      icon: "success",
    });
  },

  // 查看3D
  view3D() {
    console.log("查看3D");
    wx.showToast({
      title: "3D视图开发中",
      icon: "none",
    });
  },

  // 放大
  zoomIn() {
    console.log("放大");
    wx.showToast({
      title: "放大功能开发中",
      icon: "none",
    });
  },

  // 旋转设计
  rotateDesign() {
    console.log("旋转设计");
    wx.showToast({
      title: "旋转功能开发中",
      icon: "none",
    });
  },

  // 空方法防止事件冒泡
  noop() {},

  // 确认条款并下单
  confirmOrder() {
    console.log("确认条款并下单");

    // 从全局数据获取最新的首饰信息
    const globalJewelInfo = globalData.getJewelInfo();
    const currentData = this.data;

    // 构建确认内容
    let confirmContent = `订单确认：\n`;
    if (currentData.jewelInfo && currentData.jewelInfo.designInfo) {
      confirmContent += `戒指尺寸：${currentData.jewelInfo.designInfo.selectedSize || "6"}号\n`;
    }

    if (currentData.productDetails.length > 0) {
      confirmContent += `产品：${(currentData.productDetails[0] as any).name || "未知产品"}\n`;
    }

    if (currentData.productDetails.length > 1) {
      confirmContent += `宝石：${(currentData.productDetails[1] as any).name || "未知宝石"}\n`;
    }

    // 计算总价格
    const totalPrice = this.calculateTotalPrice();
    confirmContent += `总价格：${totalPrice}`;

    // 显示确认对话框
    wx.showModal({
      title: "确认订单",
      content: confirmContent,
      confirmText: "确认下单",
      cancelText: "再看看",
      success: ({ confirm }) => {
        if (confirm) {
          this.submitOrder(globalJewelInfo);
        }
      },
    });
  },

  // 计算总价格
  calculateTotalPrice(): string {
    let total = 0;
    this.data.productDetails.forEach((detail: any) => {
      const price = parseFloat(detail.price.replace(/[$,]/g, ""));
      total += price;
    });
    return `$${total.toLocaleString()}`;
  },

  // 提交订单
  submitOrder(jewelInfo: Jewel | undefined) {
    console.log("提交订单:", jewelInfo);

    wx.showToast({
      title: "订单已提交",
      icon: "success",
      duration: 2000,
      success: () => {
        // 清空全局首饰信息
        globalData.clearJewelInfo();

        // 跳转到订单页面或支付页面
        // wx.navigateTo({
        //   url: '/pages/order/order'
        // });
      },
    });
  },

  // 分享设计
  shareDesign() {
    console.log("分享设计");
    wx.showActionSheet({
      itemList: ["分享给朋友", "保存到相册", "复制链接"],
      success: () => {
        wx.showToast({
          title: "分享成功",
          icon: "success",
        });
      },
    });
  },

  onReady() {
    console.log("戒指定制页面准备完成");
  },

  onShow() {
    console.log("戒指定制页面显示");
  },

  onHide() {
    console.log("戒指定制页面隐藏");
  },

  onUnload() {
    console.log("戒指定制页面卸载");
  },
});
