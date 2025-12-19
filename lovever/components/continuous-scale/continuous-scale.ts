// continuous-scale.ts
Component({
  properties: {
    // 标题
    title: {
      type: String,
      value: "范围选择",
    },
    // 单位
    unit: {
      type: String,
      value: "",
    },
    // 最小值
    minValue: {
      type: Number,
      value: 0,
    },
    // 最大值
    maxValue: {
      type: Number,
      value: 100,
    },
    // 默认选择的最小值
    defaultMin: {
      type: Number,
      value: 0,
    },
    // 默认选择的最大值
    defaultMax: {
      type: Number,
      value: 100,
    },
    // 是否整数刻度
    isInteger: {
      type: Boolean,
      value: false,
    },
    // 刻度间隔
    step: {
      type: Number,
      value: 1,
    },
  },

  data: {
    // 当前选中的最小值
    selectedMin: 0,
    // 当前选中的最大值
    selectedMax: 100,
    // 最小值的百分比位置
    minPercent: 0,
    // 最大值的百分比位置
    maxPercent: 100,
    // 刻度标记
    scaleMarks: [] as Array<{value: number | null; percent: number; isMain: boolean}>,
    // 当前拖拽的滑块类型
    currentThumb: null as "min" | "max" | null,
    // 是否正在拖拽
    isDragging: false,
  },

  observers: {
    "minValue, maxValue, defaultMin, defaultMax": function () {
      this.initScale();
    },
  },

  lifetimes: {
    attached() {
      this.initScale();
    },
  },

  methods: {
    // 根据step进行精确四舍五入
    roundToStep(value: number, step: number, minValue: number): number {
      // 计算相对于最小值的步数
      const stepsFromMin = (value - minValue) / step;
      // 四舍五入到最近的步数
      const roundedSteps = Math.round(stepsFromMin);
      // 计算最终值
      const finalValue = roundedSteps * step + minValue;
      
      // 处理浮点精度问题
      const precision = this.getDecimalPlaces(step);
      if (precision > 0) {
        return Math.round(finalValue * Math.pow(10, precision)) / Math.pow(10, precision);
      }
      return finalValue;
    },

    // 获取小数位数
    getDecimalPlaces(num: number): number {
      const str = num.toString();
      if (str.indexOf('.') !== -1 && str.indexOf('e-') === -1) {
        return str.split('.')[1].length;
      } else if (str.indexOf('e-') !== -1) {
        const parts = str.split('e-');
        return parseInt(parts[1], 10);
      }
      return 0;
    },

    // 初始化刻度尺
    initScale() {
      const { minValue, maxValue, defaultMin, defaultMax, step, isInteger } = this.data;

      // 根据step对默认值进行四舍五入
      let selectedMin = this.roundToStep(defaultMin, step, minValue);
      let selectedMax = this.roundToStep(defaultMax, step, minValue);

      // 确保在有效范围内
      selectedMin = Math.max(minValue, Math.min(maxValue, selectedMin));
      selectedMax = Math.max(minValue, Math.min(maxValue, selectedMax));

      // 确保最小值不大于最大值
      const finalMin = Math.min(selectedMin, selectedMax);
      const finalMax = Math.max(selectedMin, selectedMax);

      // 计算百分比位置
      const range = maxValue - minValue;
      const minPercent = ((finalMin - minValue) / range) * 100;
      const maxPercent = ((finalMax - minValue) / range) * 100;

      // 生成刻度标记
      const scaleMarks = this.generateScaleMarks(minValue, maxValue, step, isInteger);

      this.setData({
        selectedMin: finalMin,
        selectedMax: finalMax,
        minPercent,
        maxPercent,
        scaleMarks,
      });
    },

    // 生成刻度标记
    generateScaleMarks(minVal: number, maxVal: number, stepValue: number, isInt: boolean) {
      const marks = [];
      const range = maxVal - minVal;
      const markCount = Math.min(11, Math.floor(range / stepValue) + 1); // 最多11个主刻度

      for (let i = 0; i < markCount; i++) {
        const value = minVal + (range * i) / (markCount - 1);
        const percent = (i / (markCount - 1)) * 100;

        marks.push({
          value: isInt ? Math.round(value) : parseFloat(value.toFixed(2)),
          percent,
          isMain: true,
        });

        // 在主刻度之间添加次刻度
        if (i < markCount - 1 && markCount <= 7) {
          const subPercent = percent + 100 / (markCount - 1) / 2;
          marks.push({
            value: null,
            percent: subPercent,
            isMain: false,
          });
        }
      }

      return marks;
    },

    // 滑块触摸开始
    onThumbTouchStart(e: any) {
      const thumbType = e.currentTarget.dataset.thumb;
      this.setData({
        currentThumb: thumbType,
        isDragging: true,
      });
    },

    // 滑块触摸移动
    onThumbTouchMove(e: any) {
      if (!this.data.isDragging) return;

      const { currentThumb } = this.data;
      const { clientX } = e.touches[0];

      if (currentThumb) {
        this.updateThumbPosition(clientX, currentThumb);
      }
    },

    // 滑块触摸结束
    onThumbTouchEnd() {
      if (this.data.isDragging) {
        // 只在拖拽结束时触发事件
        this.triggerChangeEvent();
      }
      this.setData({
        currentThumb: null,
        isDragging: false,
      });
    },

    // 轨道触摸事件（点击轨道直接跳转）
    onTrackTouchStart(e: any) {
      const { clientX } = e.touches[0];
      this.jumpToPosition(clientX);
    },

    // 轨道触摸移动
    onTrackTouchMove(e: any) {
      // 轨道触摸移动时不做处理，只在触摸开始时处理点击
    },

    // 轨道触摸结束
    onTrackTouchEnd() {
      // 轨道触摸结束时不需要额外触发事件，因为jumpToPosition已经触发了
    },

    // 更新滑块位置
    updateThumbPosition(clientX: number, thumbType: "min" | "max") {
      const query = this.createSelectorQuery();
      query.select(".scale-track").boundingClientRect();
      query.exec((res: any) => {
        if (res && res[0]) {
          const { left, width } = res[0];
          const relativeX = clientX - left;
          const percent = Math.max(0, Math.min(100, (relativeX / width) * 100));

          const { minValue, maxValue, selectedMin, selectedMax, isInteger, step } = this.data;
          const range = maxValue - minValue;
          let newValue = minValue + (range * percent) / 100;

          // 根据步长精确四舍五入
          newValue = this.roundToStep(newValue, step, minValue);

          // 限制在范围内
          newValue = Math.max(minValue, Math.min(maxValue, newValue));

          if (isInteger) {
            newValue = Math.round(newValue);
          }

          // 更新数据
          if (thumbType === "min") {
            // 确保最小值不大于最大值
            if (newValue <= selectedMax) {
              const minPercent = ((newValue - minValue) / range) * 100;
              this.setData({
                selectedMin: newValue,
                minPercent,
              });
            }
          } else {
            // 确保最大值不小于最小值
            if (newValue >= selectedMin) {
              const maxPercent = ((newValue - minValue) / range) * 100;
              this.setData({
                selectedMax: newValue,
                maxPercent,
              });
            }
          }
        }
      });
    },

    // 点击轨道跳转到指定位置
    jumpToPosition(clientX: number) {
      const { selectedMin, selectedMax, minValue, maxValue } = this.data;
      const range = maxValue - minValue;

      const query = this.createSelectorQuery();
      query.select(".scale-track").boundingClientRect();
      query.exec((res: any) => {
        if (res && res[0]) {
          const { left, width } = res[0];
          const relativeX = clientX - left;
          const percent = Math.max(0, Math.min(100, (relativeX / width) * 100));

          let newValue = minValue + (range * percent) / 100;

          // 根据步长精确四舍五入
          const { step, isInteger } = this.data;
          newValue = this.roundToStep(newValue, step, minValue);

          // 限制在范围内
          newValue = Math.max(minValue, Math.min(maxValue, newValue));

          if (isInteger) {
            newValue = Math.round(newValue);
          }

          // 判断离哪个滑块更近
          const minDistance = Math.abs(newValue - selectedMin);
          const maxDistance = Math.abs(newValue - selectedMax);

          if (minDistance < maxDistance) {
            // 更新最小值
            if (newValue <= selectedMax) {
              const minPercent = ((newValue - minValue) / range) * 100;
              this.setData({
                selectedMin: newValue,
                minPercent,
              });
              // 点击轨道时立即触发事件
              this.triggerChangeEvent();
            }
          } else {
            // 更新最大值
            if (newValue >= selectedMin) {
              const maxPercent = ((newValue - minValue) / range) * 100;
              this.setData({
                selectedMax: newValue,
                maxPercent,
              });
              // 点击轨道时立即触发事件
              this.triggerChangeEvent();
            }
          }
        }
      });
    },

    // 触发变化事件
    triggerChangeEvent() {
      const { selectedMin, selectedMax } = this.data;
      this.triggerEvent("change", {
        min: selectedMin,
        max: selectedMax,
      });
    },

    // 获取当前值
    getValue() {
      return {
        min: this.data.selectedMin,
        max: this.data.selectedMax,
      };
    },

    // 设置值
    setValue(min: number, max: number) {
      const { minValue, maxValue, step } = this.data;
      
      // 根据step对值进行四舍五入
      let validMin = this.roundToStep(min, step, minValue);
      let validMax = this.roundToStep(max, step, minValue);
      
      // 确保在有效范围内
      validMin = Math.max(minValue, Math.min(maxValue, validMin));
      validMax = Math.max(minValue, Math.min(maxValue, validMax));
      
      const finalMin = Math.min(validMin, validMax);
      const finalMax = Math.max(validMin, validMax);

      const range = maxValue - minValue;
      const minPercent = ((finalMin - minValue) / range) * 100;
      const maxPercent = ((finalMax - minValue) / range) * 100;

      this.setData({
        selectedMin: finalMin,
        selectedMax: finalMax,
        minPercent,
        maxPercent,
      });

      this.triggerEvent("change", {
        min: finalMin,
        max: finalMax,
      });
    },
  },
});
