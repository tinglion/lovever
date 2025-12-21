# Product结构修改总结

## 修改的文件

### 1. `typings/domain/index.d.ts`
**Product接口结构优化**
- 将属性按功能分组重新组织
- 添加了更清晰的注释
- 保持了原有的所有属性

**新的结构分组：**
```typescript
interface Product {
  // 基础标识
  id: string | number;
  type: ProductType;
  sku?: string;
  
  // 展示内容
  boxType: BoxType;
  image?: string;
  content?: string;
  title?: string;
  description?: string;
  
  // 价格信息
  price?: number;
  originalPrice?: number;
  currency?: string;
  
  // 标记和状态
  hasHeartIcon?: boolean;
  aiGenerated?: boolean;
  tags?: string[];
  isActive?: boolean;
  
  // 时间信息
  createdAt?: Date;
  updatedAt?: Date;
  
  // 包含设计信息和宝石信息
  designInfo?: DesignInfo;
  stoneInfo?: StoneInfo;
}
```

### 2. `lovever/mock/products.ts`
**Mock数据增强**

#### 戒指产品 (1-10号产品)
为每个戒指产品添加了以下属性：
- `sku`: 唯一的商品编码 (格式: S08W14H01W14B, S08W14H02W14B...)
- `price`: 产品价格
- `originalPrice`: 原价 (用于显示折扣)
- `currency`: 货币类型 (统一为"CNY")
- `tags`: 产品标签 (如"热销", "经典", "简约"等)

#### 石头产品 (100-109号产品)
为每个石头产品添加了以下属性：
- `originalPrice`: 原价 (为价格的1.2倍)
- `currency`: 货币类型 ("CNY")
- `sku`: 石头专用编码 (格式: STONE1000, STONE1001...)
- `tags`: 更丰富的标签，增加了"IGI证书"

### 3. `lovever/pages/ring/ring.ts` 和相关页面
**页面数据结构统一化**

#### 字段名统一修改
```typescript
data: {
  // 统一使用Product接口标准字段名
  id: "",                    // 原: productId
  type: "",                  // 原: productType  
  image: "/assets/images/stone_001.png",  // 原: selectedRingImage
  sku: "S08W14H01W14B",     // 原: skuCode
  
  // 新增属性
  price: 0,
  originalPrice: 0,
  currency: "CNY",
  tags: [],
  // ... 其他属性
}
```

#### 方法更新
1. **loadFromReferProduct方法**: 
   - 新增加载`price`, `originalPrice`, `currency`, `tags`属性
   - 统一字段名为`id`, `type`, `image`, `sku`
   - 保持向后兼容

2. **loadProductData方法**:
   - 新增从product对象加载完整产品信息
   - 包括价格、货币、标签等属性
   - 统一使用标准字段名

### 4. `lovever/pages/jewel/jewel.ts`
**Jewel页面字段统一**

#### 字段映射
- `selectedRingImage` → `image`
- `skuCode` → `sku`

### 5. `lovever/pages/chat/chat.ts`
**Chat页面字段统一**

#### 字段映射
- `selectedRingImage` → `image`
- `skuCode` → `sku`

### 6. `lovever/utils/globalData.ts`
**全局数据构建方法更新**

#### buildJewelInfoFromPageData方法
- 更新字段映射以匹配新的页面数据结构
- 支持完整的产品信息传递（包含价格等新属性）

### 7. 模板文件更新

#### `lovever/pages/ring/ring.wxml`
- `{{selectedRingImage}}` → `{{image}}`
- `{{skuCode}}` → `{{sku}}`

#### `lovever/pages/jewel/jewel.wxml`  
- `{{selectedRingImage}}` → `{{image}}`

## 统一的字段映射

| 页面字段 | Product接口字段 | 说明 | 示例 |
|---------|---------------|------|------|
| `productId` | `id` | 产品ID统一使用 | "1" |
| `productType` | `type` | 产品类型统一使用 | "ring" |
| `selectedRingImage` | `image` | 图片字段统一使用 | "/assets/images/..." |
| `skuCode` | `sku` | SKU字段统一使用 | "S08W14H01W14B" |

## 新增的产品属性说明

| 属性名 | 类型 | 必填 | 说明 | 示例 |
|--------|------|------|------|------|
| `sku` | string | 否 | 商品编码 | "S08W14H01W14B" |
| `price` | number | 否 | 当前售价 | 28800 |
| `originalPrice` | number | 否 | 原价 | 32000 |
| `currency` | string | 否 | 货币类型 | "CNY" |
| `tags` | string[] | 否 | 产品标签 | ["热销", "经典"] |

## 数据流说明

1. **产品选择流程**: 
   - 首页选择产品 → ring页面加载 → 完整产品信息展示

2. **数据来源优先级**:
   - 优先1: `jewelInfo.designInfo`
   - 优先2: `jewelInfo.referProduct` 
   - 优先3: URL参数中的`productId`
   - 优先4: 默认数据

3. **Mock数据结构**:
   - 戒指产品: 主要展示设计感和工艺
   - 石头产品: 主要展示宝石参数和证书信息

## 向后兼容性

- 所有现有接口保持不变
- 新增属性都是可选的 (`?`)
- 现有页面可以继续正常工作
- 新属性提供更丰富的产品信息展示

## 后续建议

1. **UI展示**: 可以利用新增的`price`和`originalPrice`显示折扣信息
2. **标签系统**: 利用`tags`属性实现产品分类和筛选
3. **SKU系统**: 完善商品编码规则，便于库存管理
4. **货币支持**: `currency`属性为未来多币种支持做准备