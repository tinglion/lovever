# 布局辅助工具使用指南

## 概述

`layoutHelper.ts` 提供了统一的页面布局计算逻辑,用于处理 header、steps-indicator 和 main-content 之间的动态定位。

## 核心概念

### 布局层级结构

```
page (固定容器)
├── header-nav (固定定位)
├── steps-indicator (固定定位,基于 header 计算)
└── main-content (绝对定位,基于 header + steps 计算)
```

### 计算公式

```typescript
contentTop = headerBottom + stepsHeight + spacing

其中:
- headerBottom: header 组件的实际底部位置 (默认 44px)
- stepsHeight: steps-indicator 组件的实际高度 (默认 42px,无 steps 时为 0)
- spacing: 可选的额外间距 (如 index 页面的 12px)
```

## API 文档

### 1. `getInitialLayoutData(config?: LayoutConfig): PageLayoutData`

获取页面初始化的布局数据。

**参数:**
- `config.hasSteps`: 是否有 steps-indicator 组件
- `config.headerSpacing`: header 底部额外间距

**返回值:**
```typescript
{
  contentTop: number,    // 主内容区顶部位置
  headerBottom: number,  // header 底部位置
  stepsHeight?: number   // steps 高度 (仅在 hasSteps=true 时)
}
```

**示例:**
```typescript
// 有 steps-indicator 的页面
data: {
  ...getInitialLayoutData({ hasSteps: true }),
  // 其他数据
}

// 无 steps-indicator,但有额外间距的页面 (如 index)
data: {
  ...getInitialLayoutData({ hasSteps: false, headerSpacing: 12 }),
  // 其他数据
}
```

### 2. `calculateContentTop(headerBottom, stepsHeight?, spacing?): number`

计算主内容区顶部位置的纯函数。

**参数:**
- `headerBottom`: header 底部位置
- `stepsHeight`: steps 高度 (可选)
- `spacing`: 额外间距 (可选)

**返回值:** 计算后的 contentTop 值

**示例:**
```typescript
const contentTop = calculateContentTop(44, 42, 0); // 86
const contentTop = calculateContentTop(44, 0, 12);  // 56 (index 页面)
```

### 3. `createLayoutHandlers(config?: LayoutConfig)`

创建标准的布局处理方法 (推荐用于简单场景)。

**返回值:**
```typescript
{
  onHeaderReady(e: any): void,
  onStepsReady(e: any): void,
  updateContentTop(headerBottom?, stepsHeight?): void
}
```

**注意:** 由于微信小程序的限制,不能直接展开这个对象。需要手动实现方法。

## 使用示例

### 示例 1: 有 steps-indicator 的页面 (ring, stone, jewel, chooseStone, chat)

```typescript
// ring.ts
import { calculateContentTop } from "../../utils/layoutHelper";

Page({
  data: {
    // 布局相关
    contentTop: 86,        // header 44 + steps 42
    headerBottom: 44,      // 默认 header 高度

    // 其他数据
    jewelInfo: null,
  },

  onLoad(options: any) {
    // 页面逻辑
  },

  // 接收头部组件传递的尺寸信息
  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    this.setData({ headerBottom }); // 保存供 steps-indicator 使用

    const stepsHeight = this.data.stepsHeight || 42;
    const contentTop = calculateContentTop(headerBottom, stepsHeight);

    this.setData({ contentTop });
  },

  // 接收步骤指示器组件传递的尺寸信息
  onStepsReady(e: any) {
    const { stepsHeight } = e.detail;
    const headerBottom = this.data.headerBottom || 44;
    const contentTop = calculateContentTop(headerBottom, stepsHeight);

    this.setData({ stepsHeight, contentTop });
  },
});
```

### 示例 2: 无 steps-indicator,有额外间距的页面 (index)

```typescript
// index.ts
import { calculateContentTop } from "../../utils/layoutHelper";

Page({
  data: {
    // 布局相关
    contentTop: 56,        // header 44 + spacing 12
    headerBottom: 44,      // 默认 header 高度

    // 其他数据
    products: [],
  },

  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    const spacing = 12; // index 页面特有的间距
    const contentTop = calculateContentTop(headerBottom, 0, spacing);

    this.setData({ headerBottom, contentTop });
  },
});
```

### 示例 3: 使用 LayoutMixin (高级用法)

```typescript
import { LayoutMixin } from "../../utils/layoutHelper";

Page({
  data: {
    contentTop: 86,
    headerBottom: 44,
  },

  onHeaderReady(e: any) {
    LayoutMixin.handleHeaderReady(this, e, { hasSteps: true });
  },

  onStepsReady(e: any) {
    LayoutMixin.handleStepsReady(this, e);
  },
});
```

## WXML 模板

### 有 steps-indicator 的页面

```xml
<view class="page">
  <header-nav
    brand-name="LingLong"
    bindheaderReady="onHeaderReady">
  </header-nav>

  <steps-indicator
    current-step="{{currentStep}}"
    header-bottom="{{headerBottom}}"
    bind:stepsReady="onStepsReady">
  </steps-indicator>

  <view class="main-content" style="top: {{contentTop}}px;">
    <!-- 页面内容 -->
  </view>
</view>
```

### 无 steps-indicator 的页面

```xml
<view class="page">
  <header-nav
    brand-name="LingLong"
    bindheaderReady="onHeaderReady">
  </header-nav>

  <view class="main-content" style="top: {{contentTop}}px;">
    <!-- 页面内容 -->
  </view>
</view>
```

## WXSS 样式

```css
page {
  width: 100%;
  height: 100vh;
  background: white;
  overflow: hidden;
  padding-top: constant(safe-area-inset-top);
  padding-top: env(safe-area-inset-top);
}

.page {
  width: 100%;
  height: 100vh;
  position: relative;
  background: white;
}

.main-content {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  /* top 通过内联 style 动态设置 */
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
```

## 注意事项

1. **必须在 WXML 中绑定事件**: `bindheaderReady="onHeaderReady"` 和 `bind:stepsReady="onStepsReady"`

2. **必须传递 headerBottom 给 steps-indicator**: `header-bottom="{{headerBottom}}"`

3. **初始值很重要**: 设置合理的默认值可以避免页面闪烁
   - 有 steps: `contentTop: 86` (44 + 42)
   - 无 steps: `contentTop: 44`
   - 有额外间距: `contentTop: 56` (44 + 12)

4. **使用 calculateContentTop**: 推荐使用这个纯函数而不是手动计算,确保逻辑一致

5. **console.log 用于调试**: 可以在开发时查看布局计算过程,生产环境可以移除

## 迁移指南

### 从旧代码迁移

**旧代码:**
```typescript
onHeaderReady(e: any) {
  const { headerBottom } = e.detail;
  this.updateContentTop(headerBottom, this.data.contentTop - 44);
},

updateContentTop(headerBottom?: number, stepsHeight?: number) {
  const actualHeaderBottom = headerBottom !== undefined ? headerBottom : 44;
  const actualStepsHeight = stepsHeight !== undefined ? stepsHeight : 42;
  const newContentTop = actualHeaderBottom + actualStepsHeight;

  this.setData({ contentTop: newContentTop });
},
```

**新代码:**
```typescript
onHeaderReady(e: any) {
  const { headerBottom } = e.detail;
  this.setData({ headerBottom });

  const stepsHeight = this.data.stepsHeight || 42;
  const contentTop = calculateContentTop(headerBottom, stepsHeight);
  this.setData({ contentTop });
},

onStepsReady(e: any) {
  const { stepsHeight } = e.detail;
  const headerBottom = this.data.headerBottom || 44;
  const contentTop = calculateContentTop(headerBottom, stepsHeight);

  this.setData({ stepsHeight, contentTop });
},
```

## 最佳实践

1. ✅ **统一使用 `calculateContentTop`**: 所有布局计算都通过这个函数
2. ✅ **保持数据同步**: 总是更新 `headerBottom` 和 `stepsHeight`
3. ✅ **使用有意义的默认值**: 避免 undefined 导致的问题
4. ✅ **添加日志**: 开发时记录布局变化便于调试
5. ✅ **避免硬编码**: 不要直接写死高度值,使用动态计算

## 常见问题

### Q: 为什么不能直接展开 createLayoutHandlers?
A: 微信小程序的 Page() 不支持对象方法的展开语法,需要手动定义方法。

### Q: 如何调试布局问题?
A: 查看控制台输出的 "Header 就绪" 和 "Steps 就绪" 日志,检查计算值是否正确。

### Q: index 页面为什么有额外的 12px 间距?
A: 这是设计要求,在 header 底部和内容区之间增加视觉间距。

### Q: 如果 header 高度变化怎么办?
A: 系统会自动接收 `onHeaderReady` 事件并重新计算,无需手动处理。
