// ring.ts
import { getMockProduct } from "../../mock/products";
import type { AnyProduct } from "../../../typings/domain";
import { getRingOptions, RingOptionsSection } from "../../utils/api";
import { ThemeMode } from "../../utils/theme";

interface Message {
  id: string;
  type: "user" | "ai";
  content?: string;
  timestamp: number;
}

Page({
  data: {
    themeMode: ThemeMode.DARK,
    // 布局相关
    contentTop: 86, // 主内容区顶部位置 (默认值: header 44px + steps 42px)
    headerBottom: 44, // header 底部位置 (默认值)

    // AI聊天相关数据
    messages: [] as Message[],
    inputText: "",
    toView: "",
    isLoading: false,
    productId: "", // 传入的提示词id
    productType: "",
    inputPlaceholder: "描述您想要的珠宝...", // 输入框提示文字

    optionsSections: [] as RingOptionsSection[],
    isLoadingOptions: false,

    // 发送状态相关数据
    isSending: false,
    sentMessage: "",
    showResult: false,

    // 生成结果数据
    generatedRings: [] as Array<{
      id: string;
      image: string;
      isFavorite: boolean;
    }>,

    // 保留原有数据以免破坏现有功能
    image: "/assets/images/stone_001.png",
    engravingText: "",
    sku: "S08W14H01W14B",
    ringDescription:
      "这款镶嵌密镶钻石的经典教堂式订婚戒指是表达爱意的完美之选。戒指饰有精致优雅的四爪镶嵌，尽显高贵气质。",

    isDrawerVisible: false,
    drawerTop: 50,
    isDrawerExpanded: false,
    drawerStyle: "",
    currentTop: 50,
    currentStep: 0,
    stepText: "AI文生珠宝",
    isFavorite: false,
    is3DView: false,
    isDragging: false,
    startY: 0,
    currentHeight: 70,
  },

  onLoad(options: any) {
    console.log("AI文生珠宝页面加载", options);

    this.loadRingOptions();

    const productId = options.productId || "";
    this.setData({
      productId,
    });
    this.initChat();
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
  onReady() {
    console.log("AI文生珠宝页面准备完成");
  },

  onShow() {
    console.log("AI文生珠宝页面显示");
  },

  onHide() {
    console.log("AI文生珠宝页面隐藏");
  },

  onUnload() {
    console.log("AI文生珠宝页面卸载");
  },

  // 初始化聊天
  initChat() {   
    const product: AnyProduct | undefined = getMockProduct(parseInt(this.data.productId));
    console.log("product:", product)

    const welcomeMessage: Message = {
      id: "ai-welcome",
      type: "ai",
      content: product.content,
      timestamp: Date.now(),
    };

    this.setData({
      messages: [welcomeMessage],
      toView: "msg-0",
      inputText: product.content,
    });
  },

  // 输入框变化
  onInputChange(e: any) {
    this.setData({
      inputText: e.detail.value,
    });
  },

  // 发送消息
  sendMessage() {
    const inputText = this.data.inputText.trim();
    if (!inputText) return;

    // 添加用户消息
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: "user",
      content: inputText,
      timestamp: Date.now(),
    };

    const newMessages = [...this.data.messages, userMessage];

    this.setData({
      messages: newMessages,
      inputText: "",
      toView: `msg-${newMessages.length - 1}`,
      isLoading: true,
      isSending: true,
      sentMessage: inputText,
    });

    // 模拟AI响应
    setTimeout(() => {
      this.generateAIResponse(inputText);
    }, 3000); // 延长生成时间以显示发送状态
  },

  // 生成戒指结果数据
  generateRingsData() {
    // 从mock数据中获取戒指图片
    const ringImages = [
      "../../assets/images/image 3.png",
      "../../assets/images/image 8.png", 
      "../../assets/images/image 9.png",
      "../../assets/images/stone_001.png"
    ];
    
    const rings = ringImages.map((image, index) => ({
      id: `ring-${Date.now()}-${index}`,
      image: image,
      isFavorite: false
    }));
    
    return rings;
  },

  // 生成AI响应
  generateAIResponse(userInput: string) {

    // 生成戒指数据
    const generatedRings = this.generateRingsData();
    
    this.setData({
      toView: `msg-${this.data.messages.length - 1}`,
      isLoading: false,
      isSending: false,
      showResult: true,
      generatedRings: generatedRings,
    });
  },

  // 切换收藏状态
  toggleFavorite(e: any) {
    const ringId = e.currentTarget.dataset.id;
    const updatedRings = this.data.generatedRings.map(ring => {
      if (ring.id === ringId) {
        return { ...ring, isFavorite: !ring.isFavorite };
      }
      return ring;
    });

    this.setData({
      generatedRings: updatedRings,
    });

    // 显示收藏状态提示
    const toggledRing = updatedRings.find(ring => ring.id === ringId);
    if (toggledRing && toggledRing.isFavorite) {
      wx.showToast({
        title: "已收藏",
        icon: "success",
        duration: 1500,
      });
    } else {
      wx.showToast({
        title: "取消收藏",
        icon: "none",
        duration: 1500,
      });
    }
  },

  // 重新生成
  regenerate() {
    this.setData({
      isSending: true,
      showResult: false,
      isLoading: true,
      generatedRings: [],
    });

    // 模拟重新生成
    setTimeout(() => {
      this.generateAIResponse(this.data.sentMessage);
    }, 3000);
  },
});
