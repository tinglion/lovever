# 全局类型定义统一指南

## 概述

本文档描述了 typings 文件夹中全局类型定义的统一结构和规范。

## 文件结构

```
typings/
├── index.d.ts           # 主入口文件，所有全局声明的汇总
├── types/               # 微信小程序官方类型和基础类型
│   └── wx/             # 微信小程序 API 类型扩展
├── domain/             # 核心业务领域类型定义
├── api/                # API 接口类型定义
├── ui/                 # UI 组件相关类型
├── enums/              # 枚举类型定义
└── utils/              # 工具函数类型定义
```

## 主要统一内容

### 1. 全局函数声明

所有微信小程序的全局函数都在 `index.d.ts` 中统一声明：

```typescript
declare module {} {
  declare global {
    function App<T extends IAppOption>(options: T): void;
    function Page<T extends WechatMiniprogram.Page.Options<any, any>>(options: T): void;
    function Component<T extends WechatMiniprogram.Component.Options<any, any, any, any>>(options: T): void;
    function getApp<T extends IAppOption>(): T;
  }
}
```

### 2. 首饰信息接口 (Jewel)

使用 `domain/index.d.ts` 中已定义的 Jewel 接口：

```typescript
interface Jewel extends Product {
  userId?: string;
  referProduct: AnyProduct;
  totalPrice?: number;
  status?: "draft" | "saved" | "ordered";
  previewImages?: string[];
  designCode?: string;
}
```

### 3. 产品类型定义

统一了 `lovever/mock/products.ts` 中的产品类型：

```typescript
interface Product { /* 基础产品 */ }
interface StoneProduct extends Product { /* 石头产品 */ }
interface ImageProduct extends Product { /* 图片产品 */ }
interface TextProduct extends Product { /* 文本产品 */ }
type AnyProduct = StoneProduct | ImageProduct | TextProduct;
```

### 4. API 接口类型

整合了 `lovever/utils/api.ts` 中的接口定义：

```typescript
// 在 api/index.d.ts 中
export interface RingOptionItem { /* 选项项 */ }
export interface RingOptionsSection { /* 选项组 */ }
```

### 5. 微信小程序 API 扩展

提供了常用的微信小程序 API 类型安全扩展：

```typescript
interface WxAPIExtension {
  // 存储、网络、导航、提示等常用 API
  setStorageSync(key: string, data: any): void;
  getStorageSync(key: string): any;
  request<T = any>(options: RequestOptions): void;
  // ... 更多 API
}
```

## 避免重复定义的原则

1. **统一入口**: 所有全局类型定义通过 `index.d.ts` 统一引用
2. **模块分离**: 不同领域的类型定义分散到对应的模块文件中
3. **类型复用**: 使用 `import` 和 `export` 避免重复定义
4. **集中管理**: 全局函数和 wx 对象扩展在 `index.d.ts` 中集中声明

## 使用指南

### 在页面中使用

```typescript
// 直接使用全局函数
Page({
  data: {
    jewel: undefined as Jewel | undefined
  },
  
  onLoad() {
    const app = getApp<IAppOption>();
    this.setData({
      jewel: app.globalData.jewel
    });
  }
});
```

### 在组件中使用

```typescript
Component({
  properties: {
    product: {
      type: Object,
      value: null as AnyProduct | null
    }
  },
  
  methods: {
    navigateToDetail() {
      wx.navigateTo({ url: '/pages/detail/detail' });
    }
  }
});
```

### 在工具函数中使用

```typescript
import { Jewel } from '../domain';

// 使用统一定义的类型
const jewel: Jewel = {
  id: '1',
  type: ProductType.RING,
  referProduct: {
    id: '1',
    name: '戒指',
    sku: 'SKU001',
    price: '1000',
    image: '/images/ring.jpg',
    type: 'ring'
  },
  // ... 其他属性
};
```

## 更新规范

1. **新增类型**: 根据类型所属领域添加到对应的模块文件中
2. **修改类型**: 统一在 typings 文件夹中修改，避免在业务代码中重复定义
3. **全局扩展**: 新的全局函数或 wx API 扩展添加到 `index.d.ts`
4. **文档同步**: 更新类型定义后同步更新此文档

## 主要补充的全局定义

### 1. 全局 App 类型声明

在 `typings/index.d.ts` 中补充了微信小程序的全局函数声明：

```typescript
declare global {
  function App<T extends IAppOption>(options: T): void;
  function Page<T extends WechatMiniprogram.Page.Options<any, any>>(options: T): void;
  function Component<T extends WechatMiniprogram.Component.Options<any, any, any, any>>(options: T): void;
  function getApp<T extends IAppOption>(): T;
}
```

### 2. 微信小程序 API 扩展类型

新增了 `WxAPI` 命名空间和 `WxAPIExtension` 接口，包含常用的微信小程序 API 类型定义：

- 存储相关：`setStorage`, `getStorage`, `removeStorage` 等
- 网络请求：`request`
- 提示框：`showToast`, `hideToast`, `showLoading`, `hideLoading`
- 导航：`navigateTo`, `redirectTo`, `switchTab`
- 登录：`login`
- 系统信息：`getSystemInfo`

### 3. 应用全局配置接口

完善了 `IAppOption` 接口，包含：

- **全局数据**：`globalData` 包含用户信息、珠宝信息、收藏、购物车等
- **生命周期钩子**：`onLaunch`, `onShow`, `onHide`, `onError`
- **工具方法**：数据管理、导航、提示等便捷方法

### 4. Mock 产品类型定义

从 `lovever/mock/products.ts` 导出并统一了产品相关类型：

- `Product`：基础产品接口
- `StoneProduct`：石头产品扩展接口
- `ImageProduct`：图片产品接口
- `TextProduct`：文本产品接口
- `AnyProduct`：联合产品类型
- `StoneDetail`：石头详细信息接口

### 5. RingOptionsSection 接口

在 `api/index.d.ts` 中补充了戒指选项相关接口：

- `RingOptionsSection`：选项分组接口
- `RingOptionItem`：选项项目接口

## 类型导出策略

### 主入口文件 (`typings/index.d.ts`)

- 引用所有模块类型定义
- 声明全局类型和接口
- 提供统一的全局类型访问

### 模块化组织

- **domain**：核心业务实体和领域模型
- **api**：API 接口参数和响应类型
- **enums**：所有枚举类型
- **ui**：UI 组件配置和状态类型
- **utils**：工具函数和通用类型
- **types**：基础类型和微信小程序官方类型

## 兼容性说明

### TypeScript 版本

- 支持 TypeScript 4.x 及以上版本
- 兼容微信小程序类型定义

### 微信小程序类型

- 完全兼容 `@types/wechat-miniprogram` 官方类型定义
- 扩展而非覆盖原有类型声明

## 使用示例

### 在页面中使用

```typescript
Page({
  data: {
    product: null as AnyProduct | null
  },
  
  onLoad() {
    const app = getApp<IAppOption>();
    const jewel = app.globalData.jewel;
    
    wx.showToast({
      title: '加载完成',
      icon: 'success'
    });
  }
});
```

### 在组件中使用

```typescript
Component({
  properties: {
    title: {
      type: String,
      value: ''
    }
  },
  
  methods: {
    handleClick() {
      wx.navigateTo({
        url: '/pages/detail/detail'
      });
    }
  }
});
```

### 类型导入使用

```typescript
import { Product, Jewel, RingOptionsSection } from '../../domain';
import { ApiResponse } from '../../api';
import { ProductType } from '../../enums';
```

## 维护规范

### 添加新类型

1. **领域相关**：添加到 `domain/index.d.ts`
2. **API 相关**：添加到 `api/index.d.ts`
3. **枚举类型**：添加到 `enums/index.d.ts`
4. **UI 组件**：添加到 `ui/index.d.ts`
5. **工具类型**：添加到 `utils/index.d.ts`

### 命名规范

- 接口使用 PascalCase：`IAppOption`
- 类型使用 PascalCase：`Product`, `Jewel`
- 枚举使用 PascalCase：`ProductType`
- 命名空间使用 PascalCase：`WxAPI`

### 导出规范

- 所有类型通过模块文件导出
- 全局类型在 `index.d.ts` 中声明
- 避免重复导出，保持类型一致性

## 注意事项

1. **全局声明冲突**：避免重复声明全局类型
2. **循环引用**：注意模块间的引用关系
3. **类型覆盖**：新增类型应覆盖现有使用场景
4. **版本兼容**：保持与微信小程序 API 版本同步

## 更新日志

- **2025-12-20**：统一全局类型定义，补充微信小程序 API 扩展
- 完善应用配置接口，添加 Mock 产品类型定义
- 修复 TypeScript 类型冲突问题
- 建立模块化类型导出结构