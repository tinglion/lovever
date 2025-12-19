// enum-range-slider.ts
Component({
  properties: {
    // 标题
    title: {
      type: String,
      value: "",
    },
    // 枚举值列表
    items: {
      type: Array,
      value: [],
    },
    // 最小值索引
    minIndex: {
      type: Number,
      value: 0,
    },
    // 最大值索引
    maxIndex: {
      type: Number,
      value: 0,
    },
  },

  data: {
    trackPadding: 48, // rpx
    trackGap: 4, //rpx
    trackWidth: 0, // 轨道宽度（实际测量）
    segmentWidth: 0, // 每段宽度
    labelWidth: 0, // 每个标签宽度
    labels: [] as Array<{ value: string; left: number }>, // 标签数据（包含位置信息）
    minValueIndex: 0, // 当前最小值索引
    maxValueIndex: 0, // 当前最大值索引
    minThumbPosition: 0, // 最小值滑块位置
    maxThumbPosition: 0, // 最大值滑块位置
    labelStyle: "", // 标签样式
    segments: [] as Array<null>, // 段数数组
    isMaxAtEnd: false, // 最大值是否在末端

    // 拖拽状态
    dragging: {
      isDragging: false,
      type: "", // 'min' | 'max'
    },
  },

  lifetimes: {
    ready() {
      if (this.properties.items && this.properties.items.length > 0) {
        this.measureTrackWidth();
      }
    },
  },

  observers: {
    "items, minIndex, maxIndex": function (items, minIdx, maxIdx) {
      if (items && items.length > 0) {
        this.measureTrackWidth();
      }
    },
  },

  methods: {
    // 测量轨道实际宽度
    measureTrackWidth() {
      const query = this.createSelectorQuery();
      query.select(".range-track").boundingClientRect();
      query.exec((res) => {
        if (res && res[0]) {
          console.log(res[0]);
          const trackWidth = (res[0] as any).width * 2; // px转rpx，使用四舍五入
          this.initializeSlider(trackWidth);
        }
      });
    },

    // 初始化滑块
    initializeSlider(trackWidth: number) {
      const items = this.properties.items;
      const minIdx = this.properties.minIndex;
      const maxIdx = this.properties.maxIndex;
      const itemCount = items.length;

      // 简化计算：直接使用均分的逻辑宽度，不考虑gap的复杂计算
      const segmentWidth = trackWidth / itemCount;
      const labelWidth = (trackWidth - this.data.trackGap * (itemCount - 1)) / itemCount;

      // 生成标签数据，标签位于每个段的中心
      const labels = items.map((item, index) => {
        const left = segmentWidth * index + segmentWidth / 2;
        return {
          value: typeof item === "string" ? item : item.value || item.toString(),
          left: left, // 确保位置为整数
        };
      });

      // 生成段数数组
      const segments = new Array(itemCount).fill(null);

      // 左闭右开：确保索引在有效范围内，并保证最大值大于最小值
      let minValueIndex = Math.max(0, Math.min(minIdx, itemCount - 2)); // 最小值不能超过倒数第二个
      let maxValueIndex = Math.max(1, Math.min(maxIdx, itemCount)); // 最大值不能小于第一个

      // 左闭右开：如果初始值违反规则，则调整
      if (minValueIndex >= maxValueIndex) {
        minValueIndex = Math.max(0, maxValueIndex - 1);
      }

      // 计算滑块位置
      const minThumbPosition = segmentWidth * minValueIndex;
      let maxThumbPosition;
      const isMaxAtEnd = maxValueIndex === itemCount;

      if (isMaxAtEnd) {
        // 最后一个端点位于轨道最右端
        maxThumbPosition = trackWidth;
      } else {
        maxThumbPosition = segmentWidth * maxValueIndex;
      }

      const data = {
        trackWidth,
        segmentWidth, // 统一使用相同的宽度
        labelWidth,
        labels,
        segments,
        minValueIndex,
        maxValueIndex,
        minThumbPosition,
        maxThumbPosition,
        isMaxAtEnd,
        labelStyle: `width: ${labelWidth / 2}px;`,
      };
      console.log("初始化数据:", data);
      this.setData(data);
    },

    // 触摸开始
    onThumbStart(e: any) {
      const type = e.currentTarget.dataset.type;
      this.setData({
        "dragging.isDragging": true,
        "dragging.type": type,
      });
    },

    // 触摸移动
    onThumbMove(e: any) {
      if (!this.data.dragging.isDragging) return;

      const touch = e.touches[0];
      const type = this.data.dragging.type;

      // 获取滑块轨道的位置信息
      const query = this.createSelectorQuery();
      query.select(".range-track").boundingClientRect();
      query.exec((res) => {
        if (res && res[0]) {
          const trackRect = res[0] as any;
          const relativeX = (touch.clientX - trackRect.left) * 2; // px转rpx
          const trackWidth = trackRect.width * 2; // px转rpx

          // 计算最近的索引
          const index = this.getNearestIndex(relativeX, trackWidth);
          this.updateThumbPosition(type, index);
        }
      });
    },

    // 触摸结束
    onThumbEnd() {
      this.setData({
        "dragging.isDragging": false,
        "dragging.type": "",
      });

      // 获取当前选择值
      const minValue = this.properties.items[this.data.minValueIndex];
      const maxValue = this.properties.items[this.data.maxValueIndex - 1];

      const data = {
        minIndex: this.data.minValueIndex,
        maxIndex: this.data.maxValueIndex,
        minValue: minValue,
        maxValue: maxValue,
      };
      console.log(data);

      // 触发变化事件
      this.triggerEvent("change", data);
    },

    // 获取最近的索引
    getNearestIndex(relativeX: number, trackWidth: number): number {
      const itemCount = this.properties.items.length;
      const segmentWidth = this.data.segmentWidth; // 使用统一的分段宽度

      // 计算每个端点的位置
      let minDistance = Infinity;
      let nearestIndex = 0;

      for (let i = 0; i <= itemCount; i++) {
        let position;
        if (i === itemCount) {
          // 最后一个端点位于轨道最右端
          position = trackWidth;
        } else {
          // 其他端点的位置
          position = segmentWidth * i;
        }

        const distance = Math.abs(relativeX - position);

        if (distance < minDistance) {
          minDistance = distance;
          nearestIndex = i;
        }
      }

      return nearestIndex;
    },

    // 更新滑块位置
    updateThumbPosition(type: string, index: number) {
      const segmentWidth = this.data.segmentWidth; // 使用统一的分段宽度

      if (type === "min") {
        // 左闭右开：最小值必须小于最大值
        const maxAllowedIndex = this.data.maxValueIndex - 1;
        const finalIndex = Math.min(index, maxAllowedIndex);
        const finalPosition = segmentWidth * finalIndex;

        this.setData({
          minValueIndex: finalIndex,
          minThumbPosition: finalPosition,
        });
      } else {
        // 左闭右开：最大值必须大于最小值
        const minAllowedIndex = this.data.minValueIndex + 1;
        const finalIndex = Math.max(index, minAllowedIndex);

        let finalPosition;
        const isMaxAtEnd = finalIndex === this.properties.items.length;

        if (isMaxAtEnd) {
          // 最后一个端点位于轨道最右端
          finalPosition = this.data.trackWidth;
        } else {
          finalPosition = segmentWidth * finalIndex;
        }

        this.setData({
          maxValueIndex: finalIndex,
          maxThumbPosition: finalPosition,
          isMaxAtEnd,
        });
      }
    },

    // 设置值（供父组件调用）
    setValues(minIndex: number, maxIndex: number) {
      // 重新测量轨道宽度
      this.measureTrackWidth();

      const itemCount = this.properties.items.length;

      // 确保索引有效且最大值大于最小值
      let minIdx = Math.max(0, Math.min(minIndex, itemCount - 2));
      let maxIdx = Math.max(1, Math.min(maxIndex, itemCount));

      // 左闭右开：如果违反规则，则调整
      if (minIdx >= maxIdx) {
        minIdx = Math.max(0, maxIdx - 1);
      }

      const segmentWidth = this.data.segmentWidth; // 使用统一的分段宽度
      const minPosition = segmentWidth * minIdx;
      let maxPosition;
      const isMaxAtEnd = maxIdx === this.properties.items.length;

      if (isMaxAtEnd) {
        // 最后一个端点位于轨道最右端
        maxPosition = this.data.trackWidth;
      } else {
        maxPosition = segmentWidth * maxIdx;
      }

      this.setData({
        minValueIndex: minIdx,
        maxValueIndex: maxIdx,
        minThumbPosition: minPosition,
        maxThumbPosition: maxPosition,
        isMaxAtEnd,
      });
    },
  },
});
