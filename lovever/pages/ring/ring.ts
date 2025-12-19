// ring.ts
import { getRingOptions, RingOptionsSection } from "../../utils/api";

interface OptionItem {
  id: string;
  name: string;
  iconClass?: string;
  image?: string;
  karat?: string;
  colorClass?: string;
  label?: string;
}

Page({
  data: {
    // 默认戒指图片
    selectedRingImage: "/assets/images/stone_001.png",

    // 刻字文本
    engravingText: "",

    // SKU代码
    skuCode: "S08W14H01W14B",

    // 戒指描述
    ringDescription:
      "这款镶嵌密镶钻石的经典教堂式订婚戒指是表达爱意的完美之选。戒指饰有精致优雅的四爪镶嵌，尽显高贵气质。",

    // 产品信息
    productId: "",
    productType: "",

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
    
    // 加载选项配置
    this.loadRingOptions();
    
    // 接收传递的参数
    if (options.productId && options.productType) {
      this.loadProductData(options.productId, options.productType);
    }
    
    this.updateDrawerPosition();
  },

  // 加载戒指选项配置
  async loadRingOptions() {
    try {
      this.setData({ isLoadingOptions: true });
      
      const optionsSections = await getRingOptions();
      
      this.setData({
        optionsSections,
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
          selectedRingImage: ringImage,
          ringDescription: ringDescription,
          productId: productId,
          productType: productType,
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
        return { ...section, selected: optionId };
      }
      return section;
    });

    this.setData({
      optionsSections,
    });

    console.log(`选择${sectionId}:`, optionId);
  },

  // 刻字输入处理
  onEngravingInput(e: any) {
    const value = e.detail.value;
    this.setData({
      engravingText: value,
    });
    console.log("刻字输入:", value);
  },

  // 描述输入处理
  onDescriptionInput(e: any) {
    const value = e.detail.value;
    this.setData({
      ringDescription: value,
    });
    console.log("描述输入:", value);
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

    this.setData({
      optionsSections,
      engravingText: "",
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
        return section?.selected || "";
      };

      const getOptionName = (sectionId: string, optionId: string) => {
        const section = this.data.optionsSections.find((s) => s.id === sectionId);
        const option = section?.options?.find((o) => o.id === optionId);
        return option?.name || option?.label || "";
      };

      const favoriteDesign = {
        id: `ring_${new Date().getTime()}`,
        stoneShape: getSelectedValue("stoneShape"),
        stoneWeight: getSelectedValue("stoneWeight"),
        crownStyle: getSelectedValue("crownStyle"),
        crownMaterial: getSelectedValue("crownMaterial"),
        ringStyle: getSelectedValue("ringStyle"),
        ringMaterial: getSelectedValue("ringMaterial"),
        engravingText: this.data.engravingText,
        skuCode: this.data.skuCode,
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
          stoneShape: this.data.optionsSections.find((s) => s.id === "stoneShape")?.selected,
          stoneWeight: this.data.optionsSections.find((s) => s.id === "stoneWeight")?.selected,
          crownStyle: this.data.optionsSections.find((s) => s.id === "crownStyle")?.selected,
          crownMaterial: this.data.optionsSections.find((s) => s.id === "crownMaterial")?.selected,
          ringStyle: this.data.optionsSections.find((s) => s.id === "ringStyle")?.selected,
          ringMaterial: this.data.optionsSections.find((s) => s.id === "ringMaterial")?.selected,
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
    const getSectionData = (sectionId: string) => {
      const section = this.data.optionsSections.find((s) => s.id === sectionId);
      const selectedId = section?.selected || "";
      const option = section?.options?.find((o) => o.id === selectedId);
      return {
        value: selectedId,
        name: option?.name || option?.label || "",
      };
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
      engravingText: this.data.engravingText || "无刻字",
      skuCode: this.data.skuCode,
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
          // 关闭抽屉
          this.setData({
            isDrawerVisible: false,
            drawerTop: 100,
            currentTop: 100,
            drawerStyle: "top: 100vh; height: 0vh;",
          });
          
          // 跳转到下一步或完成页面
          wx.showToast({
            title: "设计已确认",
            icon: "success",
            duration: 2000,
            success: () => {
              // 可以跳转到下一步页面
              // wx.navigateTo({
              //   url: '/pages/ring-confirm/ring-confirm'
              // });
            },
          });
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
  },
});
