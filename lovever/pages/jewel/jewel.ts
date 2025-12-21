// jewel.ts
import { globalData } from "../../utils/globalData";

Page({
  data: {
    // 首饰信息（统一管理所有产品相关数据）
    jewelInfo: {
      // 参考产品
      referProduct: {
        id: "",
        name: "",
        sku: "26980940",
        price: "",
        image: "/assets/images/stone_001.png",
        type: "ring"
      },
      
      // 设计属性
      designInfo: {
        stoneShape: "",
        stoneWeight: "",
        crownStyle: "",
        crownMaterial: "",
        ringStyle: "",
        ringMaterial: "",
        engraving: "",
        description: "",
        selectedSize: "6"
      },
      
      // 石头属性
      stoneInfo: {
        certificate: "查看证书",
        shape: "公主切",
        carat: "1.01",
        color: "H",
        clarity: "VS2",
        cut: "Very Good",
        polish: "Excellent",
        symmetry: "Excellent",
        fluorescence: "无",
        table: "71.0",
        pavilion: "尖",
        depth: "78.0",
        girdle: "刻面稍厚到厚",
        dimensions: "5.13x5.13x4 mm",
        ratio: "1.00"
      }
    },

    // 可选戒指尺寸列表
    ringSizes: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5"],

    // 产品明细（基于jewelInfo动态生成）
    productDetails: [],

    // 抽屉状态
    isDrawerVisible: false,
    drawerTop: 50,
    isDrawerExpanded: false,
    drawerStyle: "",
    currentTop: 50,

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
    
    // 优先从全局数据加载首饰信息
    this.loadJewelInfo();
    
    // 更新抽屉位置
    this.updateDrawerPosition();
  },

  // 加载首饰信息（统一从全局数据读取）
  loadJewelInfo() {
    try {
      // 使用新的数据结构获取Jewel对象
      const jewel = globalData.getJewel();
      
      if (jewel) {
        console.log("从全局数据加载珠宝信息（新结构）:", jewel);
        this.updatePageFromJewel(jewel);
      } else {
        // 兼容旧方法，尝试获取JewelInfo
        const jewelInfo = globalData.getJewelInfo();
        if (jewelInfo) {
          console.log("从全局数据加载首饰信息（兼容模式）:", jewelInfo);
          this.updatePageFromJewelInfo(jewelInfo);
        } else {
          console.warn("未找到全局首饰信息，使用默认配置");
          this.loadDefaultConfiguration();
        }
      }
    } catch (error) {
      console.error("加载首饰信息失败:", error);
      this.loadDefaultConfiguration();
    }
  },

  // 从新的Jewel对象更新页面数据
  updatePageFromJewel(jewel: Jewel) {
    const jewelInfo = {
      referProduct: jewel.referProduct,
      designInfo: jewel.designInfo || {
        stoneShape: "",
        stoneWeight: "",
        crownStyle: "",
        crownMaterial: "",
        ringStyle: "",
        ringMaterial: "",
        engraving: "",
        description: "",
        selectedSize: "6"
      },
      stoneInfo: jewel.stoneInfo || {
        certificate: "查看证书",
        shape: "公主切",
        carat: "1.01",
        color: "H",
        clarity: "VS2",
        cut: "Very Good",
        polish: "Excellent",
        symmetry: "Excellent",
        fluorescence: "无",
        table: "71.0",
        pavilion: "尖",
        depth: "78.0",
        girdle: "刻面稍厚到厚",
        dimensions: "5.13x5.13x4 mm",
        ratio: "1.00"
      }
    };
    
    this.updatePageFromJewelInfo(jewelInfo);
  },

  // 根据首饰信息更新页面数据
  updatePageFromJewelInfo(globalJewelInfo: any) {
    const mergedJewelInfo = {
      referProduct: {
        ...this.data.jewelInfo.referProduct,
        ...globalJewelInfo.referProduct,
        image: globalJewelInfo.referProduct.image || "/assets/images/stone_001.png",
        sku: globalJewelInfo.referProduct.sku || "26980940",
        type: globalJewelInfo.referProduct.type || "ring"
      },
      designInfo: {
        ...this.data.jewelInfo.designInfo,
        ...globalJewelInfo.designInfo,
        selectedSize: globalJewelInfo.designInfo.selectedSize || "6"
      },
      stoneInfo: {
        ...this.data.jewelInfo.stoneInfo,
        ...globalJewelInfo.stoneInfo
      }
    };

    const pageData: any = {
      jewelInfo: mergedJewelInfo,
      // 兼容模板绑定的字段
      image: mergedJewelInfo.referProduct.image,
      sku: mergedJewelInfo.referProduct.sku,
      selectedSize: mergedJewelInfo.designInfo.selectedSize,
      gemInfo: this.buildGemInfoDisplay(mergedJewelInfo.stoneInfo),
      productDetails: this.buildProductDetails(globalJewelInfo)
    };
    
    this.setData(pageData);
    console.log("页面数据已更新完成:", pageData);
    
    // 显示数据加载提示
    wx.showToast({
      title: '数据加载完成',
      icon: 'success',
      duration: 1000
    });
  },

  // 构建宝石信息对象（适配UI显示）
  buildGemInfoDisplay(stoneInfo: any) {
    return {
      certificate: { label: "证书", value: stoneInfo.certificate || "查看证书", underline: true },
      shape: { label: "形状", value: stoneInfo.shape || "公主切" },
      carat: { label: "克拉", value: stoneInfo.carat || "1.01" },
      color: { label: "颜色", value: stoneInfo.color || "H" },
      clarity: { label: "净度", value: stoneInfo.clarity || "VS2" },
      cut: { label: "切工", value: stoneInfo.cut || "Very Good" },
      polish: { label: "抛光", value: stoneInfo.polish || "Excellent" },
      symmetry: { label: "对称", value: stoneInfo.symmetry || "Excellent" },
      fluorescence: { label: "荧光", value: stoneInfo.fluorescence || "无" },
      table: { label: "台面", value: stoneInfo.table || "71.0" },
      pavilion: { label: "底小面", value: stoneInfo.pavilion || "尖" },
      depth: { label: "深度", value: stoneInfo.depth || "78.0" },
      girdle: { label: "腰棱", value: stoneInfo.girdle || "刻面稍厚到厚" },
      dimensions: { label: "长/宽", value: stoneInfo.dimensions || "5.13x5.13x4 mm" },
      ratio: { label: "长/宽比", value: stoneInfo.ratio || "1.00" }
    };
  },

  // 构建产品明细列表
  buildProductDetails(jewelInfo: any) {
    const details = [];
    
    if (jewelInfo.referProduct) {
      const ringName = jewelInfo.designInfo ? 
        this.buildRingDisplayName(jewelInfo.designInfo) : 
        "经典订婚戒指";
      
      details.push({
        id: "ring",
        name: ringName,
        sku: jewelInfo.referProduct.sku || "26980940",
        price: "$10,764",
        icon: "ring"
      });
    }
    
    // 如果有石头信息，添加钻石明细
    if (jewelInfo.stoneInfo) {
      details.push({
        id: "diamond", 
        name: this.buildDiamondDisplayName(jewelInfo.stoneInfo),
        sku: jewelInfo.referProduct.sku || "26980940",
        price: "$15,067",
        icon: "diamond"
      });
    }
    
    return details;
  },

  // 加载默认配置
  loadDefaultConfiguration() {
    console.log("加载默认配置");
    // 保持页面默认数据不变
    wx.showToast({
      title: '使用默认配置',
      icon: 'none',
      duration: 1000
    });
  },

  // 构建戒指显示名称
  buildRingDisplayName(designInfo: any): string {
    const materials = {
      '14k-white': '14k白金',
      '14k-yellow': '14k黄金',
      '14k-rose': '14k玫瑰金',
      '18k-white': '18k白金',
      '18k-yellow': '18k黄金',
      'ring-14k-white': '14k白金',
      'ring-14k-yellow': '14k黄金',
      'ring-14k-rose': '14k玫瑰金',
      'ring-18k-white': '18k白金',
      'ring-18k-yellow': '18k黄金'
    };

    const styles = {
      'four-prong': '四爪镶',
      'six-prong': '六爪镶',
      'classic': '经典',
      'pave': '围镶',
      'unique': '奇异',
      'single-diamond': '单钻',
      'french-micro': '法式微镶',
      'tiger-claw': '虎爪镶',
      'nail-set': '起钉镶',
      'knife-single': '刀锋单钻'
    };

    const ringMaterial = materials[designInfo.ringMaterial as keyof typeof materials] || '14k白金';
    const crownStyle = styles[designInfo.crownStyle as keyof typeof styles] || '四爪镶';
    const ringStyle = styles[designInfo.ringStyle as keyof typeof styles] || '单钻';

    return `${ringMaterial}材质${crownStyle}${ringStyle}订婚戒指`;
  },

  // 构建钻石显示名称
  buildDiamondDisplayName(stoneInfo: any): string {
    if (!stoneInfo) return "GL 1.00 克拉 H-SL1 极佳切工公主方形钻石";
    
    const carat = stoneInfo.carat || "1.00";
    const color = stoneInfo.color || "H";
    const clarity = stoneInfo.clarity || "VS2";
    const cut = stoneInfo.cut || "Very Good";
    const shape = stoneInfo.shape || "公主方形";
    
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

  // 戒指尺寸选择
  selectSize(e: any) {
    const size = e.currentTarget.dataset.size;
    this.setData({
      'jewelInfo.designInfo.selectedSize': size,
      selectedSize: size, // 兼容模板绑定
    });
    console.log("选择戒指尺寸:", size);
    
    // 同时更新到全局数据
    globalData.setJewelInfo({
      designInfo: { 
        stoneShape: '', 
        stoneWeight: '', 
        crownStyle: '', 
        crownMaterial: '', 
        ringStyle: '', 
        ringMaterial: '', 
        selectedSize: size 
      }
    } as Partial<JewelInfo>);
  },

  // 查看证书
  viewCertificate() {
    console.log("查看证书");
    wx.showToast({
      title: "正在打开证书",
      icon: "loading",
    });
    // 这里可以跳转到证书页面或显示证书详情
  },

  // 返回功能
  goBack() {
    console.log("返回上一页");
    wx.navigateBack({
      delta: 1,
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
    confirmContent += `戒指尺寸：${currentData.jewelInfo.designInfo.selectedSize}号\n`;
    
    if (currentData.productDetails.length > 0) {
      confirmContent += `产品：${(currentData.productDetails[0] as any).name || '未知产品'}\n`;
    }
    
    if (currentData.productDetails.length > 1) {
      confirmContent += `宝石：${(currentData.productDetails[1] as any).name || '未知宝石'}\n`;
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
      const price = parseFloat(detail.price.replace(/[$,]/g, ''));
      total += price;
    });
    return `$${total.toLocaleString()}`;
  },

  // 提交订单
  submitOrder(jewelInfo: any) {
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
