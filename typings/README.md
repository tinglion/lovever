# 项目类型定义文档

本目录包含了项目的完整 TypeScript 类型定义，按功能模块进行组织。

## 目录结构

```
typings/
├── index.d.ts          # 主入口文件，引用所有模块
├── types/              # 基础类型定义
│   └── index.d.ts      # 微信小程序基础类型
├── domain/             # 业务领域类型
│   └── index.d.ts      # 核心业务接口定义
├── api/                # API 接口类型
│   └── index.d.ts      # API 请求响应类型
├── ui/                 # UI 组件类型
│   └── index.d.ts      # 界面组件相关类型
├── enums/              # 枚举类型
│   └── index.d.ts      # 所有枚举定义
├── utils/              # 工具类型
│   └── index.d.ts      # 工具函数相关类型
└── README.md           # 本文档
```

## 模块说明

### 1. `types/` - 基础类型
包含微信小程序的基础类型定义，如 `WechatMiniprogram` 相关接口。

### 2. `domain/` - 业务领域类型
定义核心业务实体和逻辑：
- `Product` - 产品基础接口
- `User` - 用户相关接口
- `Jewel` - 珠宝设计接口
- `Order` - 订单相关接口
- `AIGenerationResult` - AI 生成结果接口
- 等等

### 3. `api/` - API 接口类型
定义所有 API 请求和响应的接口：
- 请求参数类型
- 响应数据类型
- 错误处理类型
- 微信支付相关类型

### 4. `ui/` - UI 组件类型
定义界面组件相关的类型：
- 表单字段类型
- 弹窗配置类型
- 按钮配置类型
- 滑块、选择器等组件类型

### 5. `enums/` - 枚举类型
定义项目中使用的所有枚举：
- 产品类型、状态枚举
- 设计样式枚举
- 订单状态枚举
- 支付方式枚举
- 等等

### 6. `utils/` - 工具类型
定义工具函数相关的类型：
- 验证器类型
- 数据转换类型
- 缓存配置类型
- HTTP 请求类型
- 微信小程序工具类型

## 使用指南

### 在应用中引用类型

```typescript
// 引入业务类型
import { Product, User, Jewel } from '../typings/domain';

// 引入枚举
import { ProductType, OrderStatus } from '../typings/enums';

// 引入工具类型
import { Validator, ValidationResult } from '../typings/utils';

// 使用类型
const product: Product = {
  id: '1',
  type: ProductType.RING,
  // ...
};

const status: OrderStatus = OrderStatus.PENDING;
```

### 全局数据管理

在 `app.ts` 中实现类型安全的全局数据管理：

```typescript
import { IAppOption } from '../typings';

App<IAppOption>({
  globalData: {
    jewelInfo: undefined, // 统一使用 jewelInfo
  },
  
  setJewelInfo(jewelInfo: any): void {
    this.globalData.jewelInfo = jewelInfo;
  },
  
  getJewelInfo(): any | undefined {
    return this.globalData.jewelInfo;
  }
});
```

### API 调用类型

```typescript
import { 
  ProductListParams, 
  ApiResponse, 
  PaginatedResponse 
} from '../typings/api';

const params: ProductListParams = {
  page: 1,
  pageSize: 20,
  type: ProductType.RING
};

const response: ApiResponse<PaginatedResponse<Product>> = await getProductList(params);
```

## 类型设计原则

1. **类型安全** - 所有接口都有明确的类型定义
2. **可扩展性** - 使用联合类型和泛型支持扩展
3. **一致性** - 相似概念使用一致的命名和结构
4. **完整性** - 覆盖所有业务场景的接口定义
5. **文档化** - 每个类型都有清晰的注释说明

## 最佳实践

### 1. 优先使用枚举
```typescript
// 好的做法
const status: OrderStatus = OrderStatus.PAID;

// 避免字符串
const status = 'paid'; // 容易出错
```

### 2. 使用联合类型
```typescript
// 好的做法
type ProductType = 'ring' | 'stone' | 'earring';

// 避免泛用 string
const type: string = 'ring'; // 类型不安全
```

### 3. 定义可选属性
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;  // 可选属性
}
```

### 4. 使用泛型提高复用性
```typescript
interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
}
```

## 扩展指南

当需要添加新的类型时：

1. **确定模块** - 根据功能确定在哪个模块中定义
2. **遵循命名规范** - 使用 PascalCase 命名接口和类型
3. **添加注释** - 为复杂类型添加详细注释
4. **更新引用** - 在主入口文件中添加引用
5. **编写文档** - 在 README 中更新文档

## 注意事项

1. **避免循环引用** - 确保类型定义之间没有循环依赖
2. **保持向后兼容** - 修改现有类型时要考虑向后兼容性
3. **定期清理** - 及时删除不再使用的类型定义
4. **版本控制** - 重大类型变更需要考虑版本升级策略

## 常见问题

### Q: 如何处理微信小程序特有的类型？
A: 在 `types/index.d.ts` 中定义微信小程序相关的类型，包括全局 API、组件属性等。

### Q: 如何在多个模块间共享类型？
A: 将共享类型定义在 `domain/index.d.ts` 中，其他模块通过 import 引用。

### Q: 如何处理 API 响应的错误类型？
A: 在 `api/index.d.ts` 中定义统一的错误处理类型，包括 HTTP 错误和业务错误。

### Q: 如何扩展现有接口？
A: 使用 TypeScript 的 `extends` 关键字或交叉类型 `&` 来扩展现有接口。