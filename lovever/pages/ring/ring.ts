// ring.ts
import { getRingOptions, RingOptionsSection } from "../../utils/api";
import { globalData } from "../../utils/globalData";
import { getMockProduct } from "../../mock/products";

Page({
  data: {
    // 本地珠宝信息变量 - 统一管理所有数据
    jewelInfo: null as any,

    // 抽屉状态
    isDrawerVisible: false,
    drawerTop: 50, // 默认位置百分比50vh
    isDrawerExpanded: false, // 是否展开状态
    drawerStyle: "", // 动态样式
    currentTop: 50, // 当前拖拽位置

    // 所有选项整合到一个数组 - 初始为空，将从接口加载
    optionsSections: [] as RingOptionsSection[],

    // 步骤指示器状态
    currentStep: 0,
    stepText: "调整款式",

    // 其他状态
    isFavorite: false,
    is3DView: false,

    // 拖拽相关
    isDragging: false,
    startY: 0,
    currentHeight: 70,

    // 加载状态
    isLoadingOptions: false,
  },

  onLoad(options: any) {
    console.log("戒指定制页面加载", options);

    // 初始化本地jewelInfo并按优先级加载数据
    this.initJewelInfo(options);

    // 加载选项配置
    this.loadRingOptions().then(() => {
      this.applyDesignToOptions();
      this.updateDrawerPosition();
    });
  },

  // 初始化本地珠宝信息变量
  initJewelInfo(options: any) {
    console.log("=== initJewelInfo 开始 ===");
    console.log("options:", options);
    const product = getMockProduct(parseInt(options.productId));

    // 优先级1: 从全局数据获取jewelInfo
    let localJewelInfo: any = globalData.getJewelInfo();
    console.log("localJewelInfo:", localJewelInfo);

    if (localJewelInfo) {
      if (localJewelInfo.designInfo) {
        console.log("优先级1: 从全局jewelInfo.designInfo加载数据");
      } else if (localJewelInfo.referProduct) {
        console.log("优先级2: 从全局jewelInfo.referProduct加载数据");
        localJewelInfo.designInfo = localJewelInfo.referProduct.designInfo;
      }
    } else if (product) {
      console.log("优先级3: 从productId创建本地数据");

      // 使用 globalData 的 setJewelByProduct 方法初始化
      globalData.setJewelByProduct(product);

      // 获取初始化后的 jewelInfo
      localJewelInfo = globalData.getJewelInfo();

      console.log("通过产品初始化的jewelInfo:", localJewelInfo);
    } else {
      console.log("优先级4: 创建默认珠宝信息");
      localJewelInfo = this.createDefaultJewelInfo();
    }

    // 设置到本地data中
    this.setData({ jewelInfo: localJewelInfo });
  },

  // 创建默认珠宝信息
  createDefaultJewelInfo() {
    return {
      referProduct: {
        id: "",
        type: "ring",
        image: "/assets/images/stone_001.png",
        sku: "S08W14H01W14B",
        price: 0,
        originalPrice: 0,
        currency: "CNY",
        tags: [],
      },
      designInfo: this.createDefaultDesignInfo(),
    };
  },

  // 创建默认设计信息
  createDefaultDesignInfo() {
    return {
      stoneShape: "圆形",
      stoneWeight: "1-1.5ct",
      crownStyle: "四爪镶",
      crownMaterial: "14K白金",
      ringStyle: "单钻",
      ringMaterial: "14K白金",
      engraving: "love forever",
      description:
        "这款镶嵌密镶钻石的经典教堂式订婚戒指是表达爱意的完美之选。戒指饰有精致优雅的四爪镶嵌，尽显高贵气质。",
    };
  },

  // 将设计信息应用到选项配置
  applyDesignToOptions() {
    const { jewelInfo, optionsSections } = this.data;
    if (!jewelInfo.designInfo || !optionsSections.length) return;

    console.log("应用设计信息到选项配置:", jewelInfo.designInfo);

    const designInfo = jewelInfo.designInfo;
    const updatedOptionsSections = (optionsSections as any[]).map((section: any) => {
      let selectedValue = "";
      switch (section.id) {
        case "stoneShape":
          selectedValue = this.mapDesignValueToOptionId(designInfo.stoneShape, section) || "";
          break;
        case "stoneWeight":
          selectedValue = this.mapDesignValueToOptionId(designInfo.stoneWeight, section) || "";
          break;
        case "crownStyle":
          selectedValue = this.mapDesignValueToOptionId(designInfo.crownStyle, section) || "";
          break;
        case "crownMaterial":
          selectedValue = this.mapDesignValueToOptionId(designInfo.crownMaterial, section) || "";
          break;
        case "ringStyle":
          selectedValue = this.mapDesignValueToOptionId(designInfo.ringStyle, section) || "";
          break;
        case "ringMaterial":
          selectedValue = this.mapDesignValueToOptionId(designInfo.ringMaterial, section) || "";
          break;
        default:
          selectedValue = (section.selected as string) || "";
      }
      console.log(`选项 ${section.id} 设置为: ${selectedValue}`);
      return { ...section, selected: selectedValue };
    });

    this.setData({ optionsSections: updatedOptionsSections });
  },

  // 更新本地设计信息
  updateDesignInfo(field: string, value: any) {
    let { jewelInfo } = this.data;
    if (!jewelInfo) {
      // 如果jewelInfo不存在，创建默认的
      jewelInfo = {
        designInfo: this.createDefaultDesignInfo(),
      };
    } else if (!jewelInfo.designInfo) {
      jewelInfo.designInfo = this.createDefaultDesignInfo();
    }

    jewelInfo.designInfo[field] = value;
    this.setData({ jewelInfo });
    console.log(`更新设计信息 ${field}:`, value);
  },

  // 更新本地参考产品信息
  updateReferProduct(field: string, value: any) {
    let { jewelInfo } = this.data;
    if (!jewelInfo) {
      // 如果jewelInfo不存在，创建默认的
      jewelInfo = {
        referProduct: {
          id: "",
          type: "ring",
          image: "/assets/images/stone_001.png",
          sku: "S08W14H01W14B",
          price: 0,
          originalPrice: 0,
          currency: "CNY",
          tags: [],
        },
      };
    } else if (!jewelInfo.referProduct) {
      jewelInfo.referProduct = {
        id: "",
        type: "ring",
        image: "/assets/images/stone_001.png",
        sku: "S08W14H01W14B",
        price: 0,
        originalPrice: 0,
        currency: "CNY",
        tags: [],
      };
    }

    jewelInfo.referProduct[field] = value;
    this.setData({ jewelInfo });
    console.log(`更新参考产品信息 ${field}:`, value);
  },

  // 辅助方法：将designInfo中的值映射到选项的ID
  mapDesignValueToOptionId(designValue: any, section: any): string | null {
    if (!designValue || !section.options) {
      console.log(`mapDesignValueToOptionId: 缺少参数. designValue=${designValue}, options=${!!section.options}`);
      return null;
    }

    console.log(`映射 ${section.id}: "${designValue}" 到选项ID`);

    // 直接查找匹配的选项
    let matchedOption = section.options.find(
      (opt: any) => opt.id === designValue || opt.name === designValue || opt.label === designValue
    );

    if (matchedOption) {
      console.log(`直接匹配成功: ${matchedOption.id}`);
      return matchedOption.id;
    }

    // 模糊匹配（部分匹配）
    matchedOption = section.options.find(
      (opt: any) =>
        (opt.name && opt.name.includes(designValue)) ||
        designValue.includes(opt.name || "") ||
        (opt.label && opt.label.includes(designValue)) ||
        designValue.includes(opt.label || "")
    );

    if (matchedOption) {
      console.log(`模糊匹配成功: ${matchedOption.id}`);
      return matchedOption.id;
    }

    // 特殊映射规则
    const specialMappings: Record<string, Record<string, string>> = {
      stoneShape: {
        圆形: "circle",
        公主方形: "princess",
        椭圆形: "oval",
        枕形: "cushion",
        雷地恩形: "emerald",
      },
      crownStyle: {
        四爪镶: "four-prong",
        六爪镶: "six-prong",
        经典: "classic",
        围镶: "pave",
        奇异: "unique",
      },
      crownMaterial: {
        "14K白金": "14k-white",
        "18K白金": "18k-white",
        "14k白金": "14k-white",
        "18k白金": "18k-white",
        铂金: "14k-white", // 铂金映射到白色
      },
      ringStyle: {
        单钻: "single-diamond",
        法式微镶: "french-micro",
        虎爪镶: "tiger-claw",
        起钉镶: "nail-set",
        刀锋单钻: "knife-single",
      },
      ringMaterial: {
        "14K白金": "ring-14k-white",
        "18K白金": "ring-18k-white",
        "14k白金": "ring-14k-white",
        "18k白金": "ring-18k-white",
      },
    };

    const mapping = specialMappings[section.id];
    if (mapping && mapping[designValue]) {
      const mappedId = mapping[designValue];
      console.log(`特殊映射成功: "${designValue}" -> "${mappedId}"`);
      return mappedId;
    }

    console.log(`映射失败: "${designValue}" 没有找到对应的选项`);
    console.log(
      `可用选项:`,
      section.options.map((opt: any) => ({ id: opt.id, name: opt.name, label: opt.label }))
    );

    return null;
  },

  // 加载戒指选项配置
  async loadRingOptions() {
    try {
      this.setData({ isLoadingOptions: true });
      console.log("开始加载戒指选项配置...");

      // 先尝试从全局数据加载
      let optionsSections = globalData.getRingOptions();

      if (!optionsSections || optionsSections.length === 0) {
        console.log("全局数据中没有选项，从接口加载...");
        // 如果全局数据中没有，则从接口加载
        optionsSections = await getRingOptions();
        globalData.setRingOptions(optionsSections);
      } else {
        console.log("从全局数据加载选项配置:", optionsSections.length, "个选项");
      }

      this.setData({
        optionsSections: optionsSections as any,
        isLoadingOptions: false,
      });

      console.log("戒指选项配置加载成功:", optionsSections);
    } catch (error) {
      console.error("加载戒指选项配置失败:", error);
      this.setData({ isLoadingOptions: false });

      wx.showToast({
        title: "加载配置失败",
        icon: "error",
      });
    }
  },

  // 加载产品数据
  loadProductData(productId: string, productType: string) {
    try {
      console.log("开始加载产品数据:", { productId, productType });

      // 导入产品数据
      const { getMockProduct } = require("../../mock/products");
      const product = getMockProduct(parseInt(productId));

      if (product) {
        console.log("加载的产品数据:", product);

        let ringImage = "";
        let ringDescription = "";

        if (product.type === "ring") {
          if (product.boxType === "image" && product.image) {
            // 处理图片路径，替换为正确的路径
            ringImage = product.image.replace("../../assets/", "/assets/");
          } else if (product.boxType === "text" && product.content) {
            ringDescription = product.content;
          }
        } else if (product.type === "stone" && product.image) {
          // 处理图片路径，替换为正确的路径
          ringImage = product.image.replace("../../assets/", "/assets/");
        }

        // 如果没有找到图片，使用默认图片
        if (!ringImage) {
          ringImage = "/assets/images/stone_001.png";
        }

        // 如果没有找到描述，使用默认描述
        if (!ringDescription) {
          ringDescription =
            "这款镶嵌密镶钻石的经典教堂式订婚戒指是表达爱意的完美之选。戒指饰有精致优雅的四爪镶嵌，尽显高贵气质。";
        }

        this.setData({
          image: ringImage,
          ringDescription: ringDescription,
          id: productId,
          type: productType,
          price: product.price || 0,
          originalPrice: product.originalPrice || 0,
          currency: product.currency || "CNY",
          tags: product.tags || [],
          sku: product.sku || "S08W14H01W14B",
        });

        console.log("已更新戒指图片:", ringImage);
      } else {
        console.warn("未找到产品数据，使用默认配置");
        wx.showToast({
          title: "未找到产品信息",
          icon: "none",
        });
      }
    } catch (error) {
      console.error("加载产品数据失败:", error);
      wx.showToast({
        title: "数据加载失败",
        icon: "error",
      });
    }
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

  // 统一的选项选择处理
  selectOption(e: any) {
    const sectionId = e.currentTarget.dataset.section;
    const optionId = e.currentTarget.dataset.id;

    const optionsSections = this.data.optionsSections.map((section) => {
      if (section.id === sectionId) {
        const selectedOption = section.options.find((opt: any) => opt.id === optionId);
        console.log(`选择${sectionId}: ${optionId}`, selectedOption);

        // 更新本地设计信息
        if (selectedOption) {
          this.updateDesignInfo(sectionId, selectedOption.name || selectedOption.label);
        }

        return { ...section, selected: optionId };
      }
      return section;
    });

    this.setData({
      optionsSections,
    });

    console.log("更新后的optionsSections:", optionsSections);
  },

  // 刻字输入处理
  onEngravingInput(e: any) {
    const value = e.detail.value;
    console.log("刻字输入:", value);

    // 更新本地设计信息
    this.updateDesignInfo("engraving", value);
  },

  // 描述输入处理
  onDescriptionInput(e: any) {
    const value = e.detail.value;
    console.log("描述输入:", value);

    // 更新本地设计信息
    this.updateDesignInfo("description", value);
  },

  // 抽屉头部点击展开/收起
  toggleDrawerExpand() {
    const isExpanded = !this.data.isDrawerExpanded;
    const newTop = isExpanded ? 20 : 50; // 20对应80%显示，50对应50%显示
    const height = 100 - newTop; // 计算抽屉可见高度
    this.setData({
      isDrawerExpanded: isExpanded,
      drawerTop: newTop,
      currentTop: newTop,
      drawerStyle: `top: ${newTop}vh; height: ${height}vh;`,
    });
  },

  // 拖拽处理
  handleDrawerMove(e: any) {
    const touch = e.touches[0];
    const clientY = touch.clientY;
    const systemInfo = wx.getSystemInfoSync();
    const windowHeight = systemInfo.windowHeight;
    // const windowInfo = wx.getWindowInfo();

    // 计算新的位置（20% - 50%），使用clientY计算top位置
    // 20vh = 底部80%显示，50vh = 底部50%显示
    let newTop = (clientY / windowHeight) * 100;
    newTop = Math.max(20, Math.min(50, newTop)); // 限制在20vh-50vh之间

    const isExpanded = newTop < 35; // 35作为判断展开/收起的阈值
    const height = 100 - newTop; // 计算抽屉可见高度

    this.setData({
      currentTop: newTop,
      isDrawerExpanded: isExpanded,
      drawerTop: newTop,
      drawerStyle: `top: ${newTop}vh; height: ${height}vh;`,
    });
  },

  handleDrawerEnd() {
    // 结束拖拽时设置最终位置，添加吸附效果
    let finalTop = this.data.currentTop;

    // 根据拖拽位置吸附到最近的预设位置
    if (finalTop < 35) {
      finalTop = 20; // 吸附到80%显示位置
    } else {
      finalTop = 50; // 吸附到50%显示位置
    }

    const isExpanded = finalTop < 35;
    const height = 100 - finalTop; // 计算抽屉可见高度

    this.setData({
      drawerTop: finalTop,
      currentTop: finalTop,
      isDrawerExpanded: isExpanded,
      drawerStyle: `top: ${finalTop}vh; height: ${height}vh;`,
    });
  },

  // 获取当前设计摘要 - 使用本地jewelInfo
  getCurrentDesignSummary() {
    const { jewelInfo } = this.data;
    if (!jewelInfo) {
      return {
        title: "定制戒指",
        description: "暂无设计信息",
        image: "/assets/images/stone_001.png",
        price: "待定",
      };
    }

    const summary = {
      title: `${jewelInfo.designInfo.stoneShape || "经典"} ${jewelInfo.designInfo.crownStyle || "教堂式"}戒指`,
      description: "",
      image: jewelInfo.referProduct.image || "/assets/images/stone_001.png",
      price: "待定",
    };

    // 构建描述
    const parts: string[] = [];
    if (jewelInfo.designInfo.stoneShape && jewelInfo.designInfo.stoneWeight) {
      parts.push(`${jewelInfo.designInfo.stoneShape} ${jewelInfo.designInfo.stoneWeight}`);
    }
    if (jewelInfo.designInfo.crownMaterial) {
      parts.push(jewelInfo.designInfo.crownMaterial);
    }
    if (jewelInfo.designInfo.ringStyle && jewelInfo.designInfo.ringMaterial) {
      parts.push(`${jewelInfo.designInfo.ringStyle} ${jewelInfo.designInfo.ringMaterial}`);
    }
    if (jewelInfo.designInfo.engraving) {
      parts.push(`刻字: ${jewelInfo.designInfo.engraving}`);
    }

    summary.description = parts.join(" | ");

    return summary;
  },

  // 空方法防止事件冒泡
  noop() {},

  // 显示/隐藏抽屉
  toggleDrawer() {
    const isVisible = !this.data.isDrawerVisible;
    const top = isVisible ? 50 : 100; // 显示时50vh，隐藏时100vh
    const height = isVisible ? 50 : 0; // 显示时50vh高度，隐藏时0高度

    this.setData({
      isDrawerVisible: isVisible,
      isDrawerExpanded: false, // 重置展开状态
      drawerTop: top,
      currentTop: top,
      drawerStyle: `top: ${top}vh; height: ${height}vh;`,
    });
  },

  // 快捷操作
  resetSelection() {
    console.log("重置选择");
    const defaultOptions = ["circle", "1to15", "four-prong", "14k-white", "single-diamond", "ring-14k-white"];
    const optionsSections = this.data.optionsSections.map((section, index) => {
      if (section.type !== "input" && section.type !== "description") {
        return { ...section, selected: defaultOptions[index] };
      }
      return section;
    });

    // 重置本地设计信息为默认值
    const defaultDesignInfo = this.createDefaultDesignInfo();

    this.setData({
      optionsSections,
      jewelInfo: {
        ...this.data.jewelInfo,
        designInfo: defaultDesignInfo,
      },
    });

    wx.showToast({
      title: "已重置",
      icon: "success",
    });
  },

  toggleView() {
    console.log("切换视图");
    // 可以切换不同的展示模式
    wx.showToast({
      title: "视图已切换",
      icon: "success",
    });
  },

  toggle3DView() {
    this.setData({
      is3DView: !this.data.is3DView,
    });
    wx.showToast({
      title: this.data.is3DView ? "3D模式已开启" : "3D模式已关闭",
      icon: "success",
    });
  },

  // 收藏功能
  toggleFavorite() {
    const newState = !this.data.isFavorite;
    this.setData({
      isFavorite: newState,
    });

    if (newState) {
      // 收藏时保存设计到收藏列表
      const getSelectedValue = (sectionId: string) => {
        const section = this.data.optionsSections.find((s) => s.id === sectionId);
        return section.selected || "";
      };

      const getOptionName = (sectionId: string, optionId: string) => {
        const section = this.data.optionsSections.find((s) => s.id === sectionId);
        const option = section.options.find((o) => o.id === optionId);
        return option.name || option.label || "";
      };

      const favoriteDesign = {
        id: `ring_${new Date().getTime()}`,
        stoneShape: getSelectedValue("stoneShape"),
        stoneWeight: getSelectedValue("stoneWeight"),
        crownStyle: getSelectedValue("crownStyle"),
        crownMaterial: getSelectedValue("crownMaterial"),
        ringStyle: getSelectedValue("ringStyle"),
        ringMaterial: getSelectedValue("ringMaterial"),
        engravingText: this.data.jewelInfo.designInfo.engraving || "love forever",
        sku: this.data.jewelInfo.referProduct.sku || "S08W14H01W14B",
        timestamp: new Date().getTime(),
        // 保存显示名称
        stoneShapeName: getOptionName("stoneShape", getSelectedValue("stoneShape")),
        stoneWeightName: getOptionName("stoneWeight", getSelectedValue("stoneWeight")),
        crownStyleName: getOptionName("crownStyle", getSelectedValue("crownStyle")),
        crownMaterialName: getOptionName("crownMaterial", getSelectedValue("crownMaterial")),
        ringStyleName: getOptionName("ringStyle", getSelectedValue("ringStyle")),
        ringMaterialName: getOptionName("ringMaterial", getSelectedValue("ringMaterial")),
      };

      // 保存到收藏列表
      try {
        const favorites = wx.getStorageSync("favorites") || [];
        favorites.push(favoriteDesign);
        wx.setStorageSync("favorites", favorites);

        wx.showToast({
          title: "已添加到收藏",
          icon: "success",
        });
      } catch (error) {
        console.error("收藏失败:", error);
        wx.showToast({
          title: "收藏失败",
          icon: "error",
        });
      }
    } else {
      // 取消收藏
      try {
        let favorites = wx.getStorageSync("favorites") || [];
        const currentDesign = {
          stoneShape: this.data.optionsSections.find((s) => s.id === "stoneShape").selected,
          stoneWeight: this.data.optionsSections.find((s) => s.id === "stoneWeight").selected,
          crownStyle: this.data.optionsSections.find((s) => s.id === "crownStyle").selected,
          crownMaterial: this.data.optionsSections.find((s) => s.id === "crownMaterial").selected,
          ringStyle: this.data.optionsSections.find((s) => s.id === "ringStyle").selected,
          ringMaterial: this.data.optionsSections.find((s) => s.id === "ringMaterial").selected,
        };

        // 简单的匹配逻辑（实际应用中可能需要更复杂的匹配）
        favorites = favorites.filter((fav: any) => {
          return !(
            fav.stoneShape === currentDesign.stoneShape &&
            fav.stoneWeight === currentDesign.stoneWeight &&
            fav.crownStyle === currentDesign.crownStyle &&
            fav.crownMaterial === currentDesign.crownMaterial &&
            fav.ringStyle === currentDesign.ringStyle &&
            fav.ringMaterial === currentDesign.ringMaterial
          );
        });

        wx.setStorageSync("favorites", favorites);

        wx.showToast({
          title: "已取消收藏",
          icon: "success",
        });
      } catch (error) {
        console.error("取消收藏失败:", error);
      }
    }

    console.log("收藏状态:", newState);
  },

  completeDesign() {
    console.log("完成调整");

    // 从optionsSections中提取选中的值和名称
    /**
 * 根据sectionId获取选中的选项信息
 * @param {string} sectionId - 选项分区的ID
 * @returns {{value: string, name: string}} 包含选中选项的value和name的对象
 */
const getSectionData = (sectionId: string) => {
      const section = this.data.optionsSections.find((s) => s.id === sectionId);
      if (section) {
        const selectedId = section.selected || "";
        const option = section.options.find((o) => o.id === selectedId);
        return {
          value: selectedId,
          name: option.name || option.label || "",
        };
      }
    };

    const stoneShape = getSectionData("stoneShape");
    const stoneWeight = getSectionData("stoneWeight");
    const crownStyle = getSectionData("crownStyle");
    const crownMaterial = getSectionData("crownMaterial");
    const ringStyle = getSectionData("ringStyle");
    const ringMaterial = getSectionData("ringMaterial");

    const finalDesign = {
      stoneShape: stoneShape.name,
      stoneWeight: stoneWeight.name,
      crownStyle: crownStyle.name,
      crownMaterial: crownMaterial.name,
      ringStyle: ringStyle.name,
      ringMaterial: ringMaterial.name,
      engravingText: this.data.jewelInfo.designInfo.engraving || "无刻字",
      sku: this.data.jewelInfo.referProduct.sku || "S08W14H01W14B",
    };

    console.log("最终设计方案:", finalDesign);

    // 构建确认内容
    let confirmContent = `您的设计已确认：\n`;
    confirmContent += `主石：${finalDesign.stoneShape} ${finalDesign.stoneWeight}\n`;
    confirmContent += `戒冠：${finalDesign.crownStyle} ${finalDesign.crownMaterial}\n`;
    confirmContent += `戒圈：${finalDesign.ringStyle} ${finalDesign.ringMaterial}\n`;
    confirmContent += `刻字：${finalDesign.engravingText}`;

    // 显示确认对话框
    wx.showModal({
      title: "确认设计",
      content: confirmContent,
      confirmText: "确认",
      cancelText: "继续编辑",
      success: (res) => {
        if (res.confirm) {
          console.log("用户确认设计，准备跳转到选择宝石页面");

          // 保存设计到全局数据
          this.saveToGlobalData();

          // 显示成功提示并跳转
          wx.showToast({
            title: "设计已确认",
            icon: "success",
            duration: 1000,
            success: () => {
              console.log("Toast显示完成，开始跳转");
            },
          });
          // 跳转到选择宝石页面
          wx.navigateTo({
            url: "/pages/chooseStone/chooseStone",
            success: () => {
              console.log("成功跳转到选择宝石页面");
            },
            fail: (error) => {
              console.error("跳转失败:", error);
            },
          });
        } else {
          console.log("用户取消确认");
        }
      },
    });
  },

  // 保存到全局数据 - 简化版本，直接使用本地jewelInfo赋值
  saveToGlobalData() {
    try {
      const { jewelInfo } = this.data;
      if (jewelInfo) {
        globalData.setJewelInfo(jewelInfo);
        console.log("本地jewelInfo已保存到全局数据");
      }
    } catch (error) {
      console.error("保存全局数据失败:", error);
    }
  },

  // 确认设计并跳转到完成页面
  confirmDesign() {
    console.log("=== 确认设计按钮被点击 ===");
    console.log(
      "当前页面栈:",
      getCurrentPages().map((page) => page.route)
    );

    // 保存当前设计到全局数据
    this.saveToGlobalData();

    // 获取本地珠宝信息用于确认
    const { jewelInfo } = this.data;

    // 构建确认内容
    let confirmContent = "您的设计已确认：\n";
    if (jewelInfo && jewelInfo.designInfo) {
      const design = jewelInfo.designInfo;
      confirmContent += `主石：${design.stoneShape} ${design.stoneWeight}\n`;
      confirmContent += `戒冠：${design.crownStyle} ${design.crownMaterial}\n`;
      confirmContent += `戒圈：${design.ringStyle} ${design.ringMaterial}\n`;
      confirmContent += `刻字：${design.engraving || "无刻字"}`;
    }

    // 显示确认对话框
    wx.showModal({
      title: "确认设计",
      content: confirmContent,
      confirmText: "确认",
      cancelText: "再修改一下",
      success: (res) => {
        console.log("Modal result:", res);
        if (res.confirm) {
          console.log("用户确认，准备跳转到选择宝石页面");

          // 方法1：直接跳转
          wx.navigateTo({
            url: "/pages/chooseStone/chooseStone",
            success: () => {
              console.log("成功跳转到选择宝石页面");
            },
            fail: (error) => {
              console.error("直接跳转失败，尝试备用方案:", error);
            },
          });
        } else {
          console.log("用户取消确认");
        }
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
    // 页面卸载时保存当前状态到全局数据
    this.saveToGlobalData();
  },
});
