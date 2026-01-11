// steps-indicator.ts
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    // 当前步骤（从0开始）
    currentStep: {
      type: Number,
      value: 0,
    },
    // 总步骤数
    totalSteps: {
      type: Number,
      value: 3,
    },
    // 步骤文本
    stepText: {
      type: String,
      value: "",
    },
    // 是否显示返回箭头
    showBackArrow: {
      type: Boolean,
      value: true,
    },
    // header 底部位置 (从父组件传入)
    headerBottom: {
      type: Number,
      value: 44, // 默认 44px
    },
  },

  /**
   * 组件的初始数据
   */
  data: {},

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 获取组件高度并通知父组件
     */
    getStepsHeight() {
      const query = this.createSelectorQuery();
      query.select('.steps-indicator').boundingClientRect();
      query.exec((res) => {
        if (res && res[0]) {
          const height = res[0].height || 42; // 默认 42px
          this.triggerEvent('stepsReady', {
            stepsHeight: height
          });
        }
      });
    },

    /**
     * 返回按钮点击事件
     */
    onBack() {
      // this.triggerEvent('back');
      console.log("返回上一页");
      wx.navigateBack({
        delta: 1,
        fail: () => {
          // 如果无法返回（比如是第一个页面），跳转到首页
          wx.switchTab({
            url: "/pages/index/index",
            fail: () => {
              wx.navigateTo({
                url: "/pages/index/index",
              });
            },
          });
        },
      });
    },
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      // 延迟获取高度,确保 DOM 已渲染
      setTimeout(() => {
        this.getStepsHeight();
      }, 100);
    },
  },
});
