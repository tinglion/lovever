# 枚举刻度尺组件 (enum-range-slider)

一个可复用的双滑块范围选择组件，支持枚举类型的选择。

## 使用方法

### 1. 引入组件

在页面的 json 文件中注册组件：

```json
{
  "usingComponents": {
    "enum-range-slider": "../../components/enum-range-slider/enum-range-slider"
  }
}
```

### 2. 在 wxml 中使用

```xml
<enum-range-slider 
  width="{{702}}"
  items="{{colorItems}}"
  min-index="{{selectedMinIndex}}"
  max-index="{{selectedMaxIndex}}"
  bindchange="onRangeChange"
/>
```

### 3. 在 ts 中处理数据

```typescript
Page({
  data: {
    colorItems: ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'],
    selectedMinIndex: 2,
    selectedMaxIndex: 7
  },

  onRangeChange(e: any) {
    console.log('范围变化:', e.detail);
    // e.detail 包含:
    // - minIndex: 最小值索引
    // - maxIndex: 最大值索引  
    // - minValue: 最小值
    // - maxValue: 最大值
  }
});
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| width | Number | 702 | 组件总宽度 (rpx) |
| items | Array | [] | 枚举值数组，可以是字符串数组或对象数组 |
| min-index | Number | 0 | 最小值的索引 |
| max-index | Number | 0 | 最大值的索引 |

## 事件说明

| 事件名 | 说明 | 参数 |
|--------|------|------|
| change | 范围变化时触发 | { minIndex, maxIndex, minValue, maxValue } |

## 功能特性

- ✅ 双滑块拖拽支持
- ✅ 自动吸附到最近的刻度
- ✅ 精确的标签居中对齐
- ✅ 滑块碰撞检测（min不大于max，max不小于min）
- ✅ 支持任意数量的枚举值
- ✅ 响应式设计
- ✅ 流畅的动画效果

## 使用场景

- 颜色等级选择 (D, E, F, G, H, I, J, K, L, M)
- 净度等级选择 (IF, VVS1, VVS2, VS1, VS2, SI1, SI2, I1, I2, I3)
- 切工等级选择 (Excellent, Very Good, Good, Fair)
- 价格区间选择
- 克拉范围选择
- 任何枚举类型的范围选择