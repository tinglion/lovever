# OptionsDrawer 抽屉组件

这是一个可复用的抽屉组件，支持拖拽、展开收起等功能。

## 功能特性

- 🎯 拖拽定位：支持上下拖拽调整抽屉位置
- 📱 响应式设计：适配不同屏幕尺寸
- 🎨 可自定义样式：支持初始位置、滚动条等配置
- 🔌 插槽机制：内容完全由使用方定义
- 📡 事件回调：提供丰富的交互事件

## 使用方法

### 1. 在页面 json 文件中引入组件

```json
{
  "usingComponents": {
    "options-drawer": "../../components/options-drawer/options-drawer"
  }
}
```

### 2. 在 wxml 中使用

```xml
<options-drawer 
  visible="{{isDrawerVisible}}" 
  show-scrollbar="{{true}}"
  initial-top="{{50}}"
  bind:toggle="onDrawerToggle"
  bind:expand="onDrawerExpand"
  bind:move="onDrawerMove"
  bind:end="onDrawerEnd">
  <view slot="drawer-slot">
    <!-- 你的内容 -->
    <view class="options-container">
      <!-- 各种选项 -->
    </view>
  </view>
</options-drawer>
```

### 3. 在页面 ts 中处理事件

```typescript
Page({
  data: {
    isDrawerVisible: false
  },

  // 显示/隐藏抽屉
  toggleDrawer() {
    this.setData({
      isDrawerVisible: !this.data.isDrawerVisible
    });
  },

  // 抽屉状态改变事件
  onDrawerToggle(e: any) {
    const { visible } = e.detail;
    this.setData({ isDrawerVisible: visible });
  },

  // 抽屉展开/收起事件
  onDrawerExpand(e: any) {
    const { isExpanded, top } = e.detail;
    console.log('抽屉展开状态:', isExpanded, top);
  },

  // 拖拽移动事件
  onDrawerMove(e: any) {
    const { top, isExpanded } = e.detail;
    console.log('抽屉移动:', top, isExpanded);
  },

  // 拖拽结束事件
  onDrawerEnd(e: any) {
    const { top, isExpanded } = e.detail;
    console.log('拖拽结束:', top, isExpanded);
  }
});
```

## 属性说明

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| visible | Boolean | false | 是否显示抽屉 |
| show-scrollbar | Boolean | true | 是否显示滚动条 |
| initial-top | Number | 50 | 初始位置百分比 (0-100) |

## 事件说明

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| toggle | 抽屉显示/隐藏状态改变 | `{ visible: boolean }` |
| expand | 抽屉展开/收起状态改变 | `{ isExpanded: boolean, top: number }` |
| move | 拖拽移动时触发 | `{ top: number, isExpanded: boolean }` |
| end | 拖拽结束时触发 | `{ top: number, isExpanded: boolean }` |

## 插槽

| 插槽名 | 说明 |
|--------|------|
| drawer-slot | 抽屉内容区域 |

## 样式说明

组件的样式已经内置，可以通过修改组件的 wxss 文件来自定义样式。主要的样式类包括：

- `.options-drawer` - 抽屉主容器
- `.drawer-header` - 抽屉头部
- `.handle-bar` - 拖拽把手
- `.drawer-content` - 内容区域

## 注意事项

1. 组件会自动处理遮罩层的显示/隐藏
2. 拖拽位置限制在 20vh - 50vh 之间
3. 拖拽结束后会自动吸附到最近的预设位置（20vh 或 50vh）
4. 内容区域使用 slot 插槽，完全由使用方控制
5. 组件使用了小程序的 enhanced 滚动特性，提供更好的滚动体验