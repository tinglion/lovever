// chooseStone.ts - 选择宝石页面
import { getProductsMock } from "../../mock/products";
import { globalData } from "../../utils/globalData";
import { ProductType } from "../../utils/enum";

Page({
  data: {
    stones: [] as StoneProduct[],
    stoneColumns: [] as StoneProduct[][], // 瀑布流列数据
    imageHeights: {} as { [key: string]: number }, // 图片高度缓存
    loading: true,
    error: false,
    // 抽屉相关
    drawerTranslateY: 50, // 默认显示50%
    drawerStartY: 0,
    isDragging: false,
    drawerHeight: 0,
    jewelInfo: undefined as any,
  },

  onLoad(options: any) {
    console.log("ChooseStone page loaded", options);
    console.log("页面路径：", getCurrentPages());
    
    // 从全局加载jewelInfo
    this.loadGlobalJewelInfo();
    
    this.loadStones();
  },

  // 加载全局jewelInfo
  loadGlobalJewelInfo() {
    try {
      const jewelInfo = globalData.getJewelInfo();
      console.log("从全局加载的jewelInfo:", jewelInfo);
      
      if (jewelInfo) {
        this.setData({
          jewelInfo: jewelInfo
        });
      }
    } catch (error) {
      console.error("加载全局jewelInfo失败:", error);
    }
  },

  loadStones() {
    this.setData({ loading: true, error: false });

    try {
      const stones = getProductsMock(ProductType.STONE) as StoneProduct[];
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

  // 点击石头查看详情
  onStoneTap(e: any) {
    const stone = e.currentTarget.dataset.stone;
    console.log("Stone tapped:", stone);
    
    // 保存选中石头信息到全局数据
    this.saveStoneInfoToGlobal(stone);
    
    // 跳转到石头详情页面
    wx.navigateTo({
      url: `/pages/stone/stone?id=${stone.id}`,
    });
  },

  // 保存石头信息到全局数据
  saveStoneInfoToGlobal(stoneProduct: StoneProduct) {
    if(!stoneProduct.stoneInfo){
      return
    }
    try {
      // 使用新的数据结构更新石头信息
      globalData.updateStoneInfo({
        certificate: stoneProduct.stoneInfo.certificate || "查看证书",
        certificateUrl: stoneProduct.stoneInfo.certificateUrl || "#",
        shape: stoneProduct.stoneInfo.shape || "圆形",
        carat: stoneProduct.stoneInfo.carat || "1.00",
        color: stoneProduct.stoneInfo.color || stoneProduct.color || "H",
        clarity: stoneProduct.stoneInfo.clarity || stoneProduct.clarity || "VS2",
        cut: stoneProduct.stoneInfo.cut || stoneProduct.cut || "Very Good",
        polish: stoneProduct.stoneInfo.polish || "Excellent",
        symmetry: stoneProduct.stoneInfo.symmetry || "Excellent",
        fluorescence: stoneProduct.stoneInfo.fluorescence || "无",
        table: stoneProduct.stoneInfo.table || "71.0",
        pavilion: stoneProduct.stoneInfo.pavilion || "尖",
        depth: stoneProduct.stoneInfo.depth || "78.0",
        girdle: stoneProduct.stoneInfo.girdle || "刻面稍厚到厚",
        dimensions: stoneProduct.stoneInfo.dimensions || "5.13x5.13x4 mm",
        ratio: stoneProduct.stoneInfo.ratio || "1.00",
        origin: stoneProduct.stoneInfo.origin || "天然",
        treatment: stoneProduct.stoneInfo.treatment || "无",
      });

      // 更新产品引用信息
      globalData.updateJewelReferProduct(stoneProduct);

      console.log("石头信息已保存到全局数据");
    } catch (error) {
      console.error("保存石头信息失败:", error);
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
    this.initDrawerHeight();
  },

  // 初始化抽屉高度
  initDrawerHeight() {
    // 获取屏幕信息
    const windowInfo = wx.getWindowInfo();
    const screenHeight = windowInfo.screenHeight || windowInfo.windowHeight;
    
    const query = wx.createSelectorQuery();
    query.select('.stone-drawer').boundingClientRect((rect) => {
      if (rect) {
        // 设置抽屉默认为80%高度
        this.setData({
          drawerHeight: rect.height,
          drawerTranslateY: screenHeight * 0.2 // 显示80%
        });
        console.log("抽屉初始化完成，高度:", rect.height, "默认偏移:", this.data.drawerTranslateY);
      }
    }).exec();
  },

  // 抽屉触摸开始
  onDrawerTouchStart(e: any) {
    const touch = e.touches[0];
    this.setData({
      isDragging: true,
      drawerStartY: touch.clientY,
    });
  },

  // 抽屉触摸移动
  onDrawerTouchMove(e: any) {
    if (!this.data.isDragging) return;
    
    const touch = e.touches[0];
    const currentY = touch.clientY || touch.pageY;
    const deltaY = currentY - this.data.drawerStartY;
    
    // 获取屏幕高度
    const windowInfo = wx.getWindowInfo();
    const screenHeight = windowInfo.screenHeight || windowInfo.windowHeight;
    
    // 限制拖动范围：从50%到80%
    let newTranslateY = this.data.drawerTranslateY + deltaY;
    const minTranslateY = screenHeight * 0.2; // 最大显示80%
    const maxTranslateY = screenHeight * 0.5; // 最小显示50%
    
    // 限制拖动范围
    newTranslateY = Math.max(minTranslateY, Math.min(newTranslateY, maxTranslateY));
    
    this.setData({
      drawerTranslateY: newTranslateY,
      drawerStartY: currentY // 更新起始位置
    });
    
    // 只在拖动头部时阻止默认行为，不干扰列表滚动
    if (e && typeof e.preventDefault === 'function') {
      e.preventDefault();
    }
  },

  // 抽屉触摸结束
  onDrawerTouchEnd() {
    if (!this.data.isDragging) return;
    
    const { drawerTranslateY } = this.data;
    
    // 获取屏幕高度
    const windowInfo = wx.getWindowInfo();
    const screenHeight = windowInfo.screenHeight || windowInfo.windowHeight;
    
    // 计算当前抽屉显示的高度百分比
    const currentDrawerHeight = screenHeight - drawerTranslateY;
    const displayPercentage = currentDrawerHeight / screenHeight;
    
    // 智能回退逻辑：
    // 如果显示高度小于60%，回退到50%
    // 如果显示高度大于70%，回退到80%
    // 否则保持当前位置
    let finalTranslateY = drawerTranslateY;
    
    if (displayPercentage < 0.6) {
      finalTranslateY = screenHeight * 0.5; // 50%显示
    } else if (displayPercentage > 0.7) {
      finalTranslateY = screenHeight * 0.2; // 80%显示
    }
    
    this.setData({
      drawerTranslateY: finalTranslateY,
      isDragging: false
    });
  },

  // 列表触摸开始 - 标记不进行抽屉拖拽
  onListTouchStart(e: any) {
    // 重置拖拽状态，防止抽屉跟随列表滚动
    this.setData({
      isDragging: false
    });
  },

  // 列表触摸移动 - 确保列表滚动不受干扰
  onListTouchMove(e: any) {
    // 确保列表滚动时不会触发抽屉拖拽
    if (!this.data.isDragging) {
      return;
    }
  },

  // 关闭抽屉（完全关闭并返回）
  closeDrawer() {
    // 获取屏幕高度
    const windowInfo = wx.getWindowInfo();
    const screenHeight = windowInfo.screenHeight || windowInfo.windowHeight;
    
    this.setData({
      drawerTranslateY: screenHeight, // 完全移出屏幕
      isDragging: false
    });
    
    // 延迟跳转，等待动画完成
    setTimeout(() => {
      wx.navigateBack();
    }, 300);
  },

  onShow() {
    console.log("ChooseStone page show");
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
      [`imageHeights.${id}`]: imageHeight
    });
    
    // 重新计算瀑布流布局
    const columns = this.createWaterfallColumns(this.data.stones);
    this.setData({
      stoneColumns: columns
    });
  },
});
