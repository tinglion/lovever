// options-drawer.ts
Component({
  properties: {
    // 是否显示抽屉
    visible: {
      type: Boolean,
      value: false,
    },
    // 是否显示滚动条
    showScrollbar: {
      type: Boolean,
      value: true,
    },
    // 初始位置百分比 (20-50)
    initialTop: {
      type: Number,
      value: 50,
    },
    // 是否显示遮罩层
    showMask: {
      type: Boolean,
      value: false,
    },
    // 抽屉最小显示范围百分比 (0-80)
    minRange: {
      type: Number,
      value: 20,
    },
    // 抽屉最大显示范围百分比 (20-100)
    maxRange: {
      type: Number,
      value: 80,
    },
  },

  data: {
    // 抽屉位置
    top: 100, // 默认位置百分比
    isExpanded: false, // 是否展开状态
    topStyle: "", // 位置样式
    heightStyle: "", // 高度样式
    currentTop: 100, // 当前拖拽位置
  },

  observers: {
    visible(visible) {
      console.log("options-drawer visible 变化:", visible);
      if (visible) {
        this.showDrawer();
      } else {
        this.hideDrawer();
      }
    },
  },

  lifetimes: {
    attached() {
      console.log("options-drawer 组件已挂载");
      // 初始化时设置为屏幕外位置
      this.setDrawerStyle(100);
      this.setData({
        top: 100,
        currentTop: 100,
        isExpanded: false,
      });
    },

    ready() {
      console.log("options-drawer 组件已准备就绪");
      // 确保组件完全渲染后再处理显示逻辑
    },
  },

  methods: {
    // 获取抽屉样式
    setDrawerStyle(top: number) {
      this.setTopStyle(top);
      setTimeout(() => {
        this.setHeightStyle(100 - top);
      }, 300);
    },

    // 设置位置样式
    setTopStyle(top: number) {
      this.setData({
        topStyle: `top: ${top}vh;`,
      });
    },

    // 设置高度样式
    setHeightStyle(top: number) {
      const height = 100 - top;
      this.setData({
        heightStyle: `height: ${height}vh;`,
      });
    },

    // 获取抽屉实际位置，考虑范围限制
    getActualTop(top: number) {
      const minTop = 100 - this.data.maxRange;
      const maxTop = 100 - this.data.minRange;
      return Math.max(minTop, Math.min(maxTop, top));
    },

    // 显示抽屉
    showDrawer() {
      let initialTop = this.data.initialTop;
      // 应用范围限制
      initialTop = this.getActualTop(initialTop);

      // 判断是否为展开状态（基于中点值）
      const minTop = 100 - this.data.maxRange;
      const maxTop = 100 - this.data.minRange;
      const midPoint = (minTop + maxTop) / 2;

      console.log("显示抽屉，目标位置:", initialTop, "范围:", { minTop, maxTop, midPoint });
      this.setData({
        top: initialTop,
        currentTop: initialTop,
        isExpanded: initialTop < midPoint,
      });

      // 显示抽屉时同时更新top和height
      this.setTopStyle(initialTop);
      this.setHeightStyle(initialTop);
    },

    // 隐藏抽屉
    hideDrawer() {
      this.setData({
        top: 100,
        currentTop: 100,
        isExpanded: false,
      });

      // 隐藏抽屉时先修改top，延迟修改height
      this.setTopStyle(100);
      setTimeout(() => {
        this.setHeightStyle(100);
      }, 300);
    },
    // 切换抽屉显示状态
    toggleDrawer() {
      const newVisible = !this.data.visible;
      this.setData({ visible: newVisible });
      this.triggerEvent("toggle", { visible: newVisible });
    },

    // 抽屉头部点击展开/收起
    toggleDrawerExpand() {
      const isExpanded = !this.data.isExpanded;

      // 根据范围设置展开/收起位置
      const minTop = 100 - this.data.maxRange; // 展开时的top值
      const maxTop = 100 - this.data.minRange; // 收起时的top值

      const newTop = isExpanded ? minTop : maxTop;

      // 先设置位置样式，触发位移动画
      this.setData({
        top: newTop,
        currentTop: newTop,
      });
      this.setTopStyle(newTop);

      // 延迟后更新状态，触发状态相关的视觉变化
      setTimeout(() => {
        console.log(`change ${newTop}`);
        this.setData({
          isExpanded,
        });
        this.setHeightStyle(100 - newTop);
        this.triggerEvent("expand", { isExpanded, top: newTop });
      }, 300);
    },

    // 拖拽处理
    handleDrawerMove(e: any) {
      const touch = e.touches[0];
      const clientY = touch.clientY;
      const systemInfo = wx.getSystemInfoSync();
      const windowHeight = systemInfo.windowHeight;
      const currentTop = this.data.currentTop;

      // 计算新的位置，使用clientY计算top位置
      let newTop = (clientY / windowHeight) * 100;

      // 应用范围限制
      newTop = this.getActualTop(newTop);

      // 判断是否为展开状态（基于中点值）
      const minTop = 100 - this.data.maxRange;
      const maxTop = 100 - this.data.minRange;
      const midPoint = (minTop + maxTop) / 2;
      const isExpanded = newTop < midPoint;

      this.setData({
        currentTop: newTop,
        isExpanded,
        top: newTop,
      });

      // 拖拽时同时更新top和height（保证实时响应）
      this.setTopStyle(newTop);
      if (currentTop >= newTop) {
        this.setHeightStyle(newTop);
      } else {
        setTimeout(() => {
          this.setHeightStyle(newTop);
        }, 500);
      }

      this.triggerEvent("move", { top: newTop, isExpanded });
    },

    handleDrawerEnd() {
      // 结束拖拽时设置最终位置，停在当前位置
      const currentTop = this.data.currentTop;

      // 根据范围计算中点值
      const minTop = 100 - this.data.maxRange;
      const maxTop = 100 - this.data.minRange;
      const midPoint = (minTop + maxTop) / 2;

      // 确保在有效范围内（防止超出范围）
      let finalTop = this.getActualTop(currentTop);
      const isExpanded = finalTop < midPoint;

      // 设置最终位置
      this.setData({
        top: finalTop,
        currentTop: finalTop,
        isExpanded,
      });

      // 拖拽结束时同时设置样式（保持当前状态）
      this.setTopStyle(finalTop);
      if (currentTop >= finalTop) {
        this.setHeightStyle(finalTop);
      } else {
        setTimeout(() => {
          this.setHeightStyle(finalTop);
        }, 500);
      }

      this.triggerEvent("end", { top: finalTop, isExpanded });
    },

    // 空方法防止事件冒泡
    noop() {},
  },
});
