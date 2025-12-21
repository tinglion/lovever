# JewelInfo 全局数据管理系统

## 概述

JewelInfo 是一个用于管理首饰定制信息的全局数据系统，支持跨页面数据共享和持久化存储。

## 数据结构

### JewelInfo 接口

```typescript
interface JewelInfo {
  // 参考产品
  referProduct?: {
    id: string;
    name: string;
    sku: string;
    price: string;
    image: string;
    type: string;
  };
  
  // 设计属性
  designInfo?: {
    stoneShape: string;      // 主石形状
    stoneWeight: string;     // 主石重量
    crownStyle: string;      // 戒冠造型
    crownMaterial: string;   // 戒冠材质
    ringStyle: string;       // 戒圈造型
    ringMaterial: string;    // 戒圈材质
    engraving?: string;      // 刻字
    description?: string;    // 戒指描述
    selectedSize: string;    // 戒指尺寸
  };
  
  // 石头属性
  stoneInfo?: {
    certificate: string;
    shape: string;
    carat: string;
    color: string;
    clarity: string;
    cut: string;
    polish: string;
    symmetry: string;
    fluorescence: string;
    table: string;
    pavilion: string;
    depth: string;
    girdle: string;
    dimensions: string;
    ratio: string;
  };
}
```

## 使用方法

### 1. 导入全局数据管理器

```typescript
import { globalData } from "../../utils/globalData";
```

### 2. 保存数据

```typescript
// 保存设计信息
globalData.setJewelInfo({
  designInfo: {
    stoneShape: 'circle',
    stoneWeight: '1to15',
    crownStyle: 'four-prong',
    crownMaterial: '14k-white',
    ringStyle: 'single-diamond',
    ringMaterial: 'ring-14k-white',
    engraving: 'Love Forever',
    selectedSize: '6'
  }
});

// 保存石头信息
globalData.setJewelInfo({
  stoneInfo: {
    certificate: 'GIA-123456',
    shape: '圆形',
    carat: '1.01',
    color: 'H',
    clarity: 'VS2',
    cut: 'Very Good',
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: '无',
    table: '71.0',
    pavilion: '尖',
    depth: '78.0',
    girdle: '刻面稍厚到厚',
    dimensions: '5.13x5.13x4 mm',
    ratio: '1.00'
  }
});

// 保存参考产品信息
globalData.setJewelInfo({
  referProduct: {
    id: '1001',
    name: '经典圆形钻戒',
    sku: '26980940',
    price: '$10,764',
    image: '/assets/images/stone_001.png',
    type: 'ring'
  }
});
```

### 3. 读取数据

```typescript
// 获取完整的首饰信息
const jewelInfo = globalData.getJewelInfo();

if (jewelInfo) {
  console.log('设计信息:', jewelInfo.designInfo);
  console.log('石头信息:', jewelInfo.stoneInfo);
  console.log('参考产品:', jewelInfo.referProduct);
}
```

### 4. 清空数据

```typescript
// 清空所有首饰信息
globalData.clearJewelInfo();
```

### 5. 从页面数据自动构建

```typescript
// 在页面中使用，自动构建 JewelInfo
globalData.buildJewelInfoFromPageData(this.data);
```

## 页面集成示例

### Ring 页面 (戒指定制)

```typescript
// ring.ts
import { globalData } from "../../utils/globalData";

Page({
  data: {
    // 页面数据...
  },

  // 选择选项时保存
  selectOption(e: any) {
    // 更新页面数据
    this.setData({
      optionsSections: updatedSections,
    });
    
    // 保存到全局数据
    this.saveToGlobalData();
  },

  // 保存方法
  saveToGlobalData() {
    globalData.buildJewelInfoFromPageData(this.data);
  },

  // 确认设计
  confirmDesign() {
    this.saveToGlobalData();
    wx.navigateTo({
      url: "/pages/jewel/jewel",
    });
  }
});
```

### Jewel 页面 (完成定制)

```typescript
// jewel.ts
import { globalData } from "../../utils/globalData";

Page({
  onLoad() {
    // 从全局数据加载
    this.loadJewelInfo();
  },

  loadJewelInfo() {
    const jewelInfo = globalData.getJewelInfo();
    
    if (jewelInfo) {
      // 更新页面显示
      this.setData({
        selectedRingImage: jewelInfo.referProduct?.image,
        gemInfo: this.formatGemInfo(jewelInfo.stoneInfo),
        selectedSize: jewelInfo.designInfo?.selectedSize,
        // ...
      });
    }
  }
});
```

### Stone 页面 (宝石选择)

```typescript
// stone.ts
import { globalData } from "../../utils/globalData";

Page({
  loadStoneData(stoneData: StoneProduct) {
    // 保存石头信息到全局数据
    globalData.setJewelInfo({
      stoneInfo: this.formatStoneInfo(stoneData),
      referProduct: {
        id: stoneData.id.toString(),
        name: stoneData.name,
        sku: stoneData.sku,
        price: stoneData.price,
        image: stoneData.image,
        type: 'stone'
      }
    });
  }
});
```

## 数据持久化

- 全局数据会自动保存到微信小程序的本地存储 (`wx.setStorageSync`)
- 应用重启后数据会自动恢复
- 支持跨页面数据共享

## 注意事项

1. **数据同步**: 页面数据变更后记得调用保存方法
2. **数据清理**: 订单完成后建议清空全局数据
3. **错误处理**: 所有数据操作都有错误处理机制
4. **类型安全**: 使用 TypeScript 接口确保类型安全

## API 参考

### GlobalDataManager 类

| 方法 | 描述 | 参数 | 返回值 |
|------|------|------|--------|
| `setJewelInfo()` | 设置首饰信息 | `Partial<JewelInfo>` | `void` |
| `getJewelInfo()` | 获取首饰信息 | 无 | `JewelInfo \| undefined` |
| `clearJewelInfo()` | 清空首饰信息 | 无 | `void` |
| `buildJewelInfoFromPageData()` | 从页面数据构建 | `pageData: any` | `void` |
| `setRingOptions()` | 设置戒指选项 | `RingOptionsSection[]` | `void` |
| `getRingOptions()` | 获取戒指选项 | 无 | `RingOptionsSection[] \| undefined` |