# Love Ever - 珠宝定制小程序

一个基于微信小程序的珠宝定制平台，提供戒指、钻石等珠宝的个性化定制服务。

## 项目概述

Love Ever 是一个高端珠宝定制小程序，用户可以通过交互式界面自定义戒指设计，选择钻石，并通过AI辅助完成珠宝定制。

### 核心功能

- **产品展示** - 珠宝产品浏览、分类、搜索和过滤
- **戒指定制** - 交互式戒指设计器，包含主石形状、戒冠、戒圈等多维度定制
- **钻石选择** - 详细的钻石参数展示和配对系统
- **AI设计** - AI辅助的珠宝设计和描述生成
- **用户管理** - 用户认证、个人信息、订单管理
- **地址管理** - 收货地址的增删改查
- **主题系统** - 支持明暗主题切换

## 技术栈

- **框架**: 微信小程序 + Glass Easel 组件框架
- **语言**: TypeScript
- **样式**: WXSS + Font Awesome
- **API**: RESTful API
- **状态管理**: 全局数据管理器（GlobalDataManager）

## 项目结构

```
lovever/
├── pages/              # 页面
│   ├── index/         # 首页
│   ├── ring/          # 戒指定制
│   ├── jewel/         # 珠宝详情
│   ├── stone/         # 钻石详情
│   ├── chooseStone/   # 选择钻石
│   ├── chat/          # AI聊天设计
│   ├── mine/          # 个人中心
│   ├── address/       # 地址列表
│   ├── addressEdit/   # 编辑地址
│   └── login/         # 登录授权页面
│
├── components/         # 组件
│   ├── header-nav/    # 导航栏
│   ├── bg-decoration/ # 背景装饰
│   ├── bottom-actions/ # 底部操作栏
│   ├── options-drawer/ # 选项抽屉
│   ├── steps-indicator/ # 步骤指示器
│   ├── enum-range-slider/ # 范围滑块
│   └── continuous-scale/ # 连续标度
│
├── utils/             # 工具函数
│   ├── api.ts         # API接口
│   ├── globalData.ts  # 全局数据管理
│   ├── theme.ts       # 主题管理
│   ├── enum.ts        # 枚举定义
│   ├── navigation.ts  # 导航工具
│   ├── auth.ts        # 认证工具
│   └── ...
│
├── mock/              # Mock数据
│   └── products.ts    # 产品数据
│
├── styles/            # 全局样式
│   ├── theme.wxss     # 主题样式
│   ├── common-layout.wxss
│   ├── product-card.wxss
│   └── ...
│
├── assets/            # 静态资源
│   ├── images/        # 图片
│   └── fonts/         # 字体
│
└── typings/           # 类型定义
    ├── domain/        # 业务类型
    ├── api/           # API类型
    └── ...
```

## 快速开始

### 环境要求

- 微信开发者工具
- Node.js >= 14
- TypeScript >= 5.9

### 安装依赖

```bash
npm install
```

### 开发

1. 使用微信开发者工具打开项目
2. 配置 `project.config.json` 中的 `appid`
3. 启动开发服务器

### 配置

在 `lovever/utils/api.ts` 中配置 API 地址：

```typescript
const API_BASE_URL = "http://your-api-domain.com/api";
const OSS_HOST = "https://your-oss-domain.com";
```

## 核心功能说明

### 1. 用户认证

应用启动时会检查用户登录状态，未登录用户会被引导到登录页面进行授权。

详细说明请查看：[用户认证文档](./lovever/pages/login/README.md)

### 2. 戒指定制流程

1. 用户从首页进入戒指定制页面
2. 选择主石形状、重量等基础参数
3. 选择戒冠风格和材质
4. 选择戒圈风格和材质
5. 可选择刻字和尺寸
6. 查看定制效果并确认

详细说明请查看：[定制流程文档](./lovever/pages/ring/README.md)

### 3. 全局数据管理

使用 `GlobalDataManager` 单例模式管理应用状态：

```typescript
import { globalData } from "./utils/globalData";

// 保存数据
globalData.setJewelInfo({
  designInfo: { ... }
});

// 读取数据
const jewelInfo = globalData.getJewelInfo();
```

详细说明请查看：[数据管理文档](./lovever/utils/JewelInfo-README.md)

### 4. API集成

所有API调用统一通过 `utils/api.ts` 管理：

```typescript
import { getProductList, getRingOptions } from "./utils/api";

// 获取产品列表
const products = await getProductList({ type: "ring", page: 1 });

// 获取戒指选项
const options = await getRingOptions();
```

### 5. 主题系统

支持明暗主题切换：

```typescript
import { ThemeManager } from "./utils/theme";

// 切换主题
ThemeManager.toggleTheme();

// 检查当前主题
if (ThemeManager.isDarkMode()) {
  // 暗色主题逻辑
}
```

## 类型系统

项目使用 TypeScript 提供完整的类型安全。所有类型定义在 `typings/` 目录下。

详细说明请查看：[类型系统文档](./typings/README.md)

## API文档

### 产品相关

- `GET /aid/ai3d_product_list` - 获取产品列表
- `GET /aid/ai3d_stone_list` - 获取钻石列表
- `GET /aid/ai3d_design_filter_options` - 获取设计选项

### 用户相关

- `POST /user/login` - 用户登录
- `POST /user/register` - 用户注册
- `GET /user/info` - 获取用户信息
- `PUT /user/info` - 更新用户信息

### 订单相关

- `POST /order/create` - 创建订单
- `GET /order/list` - 获取订单列表
- `GET /order/:id` - 获取订单详情

详细API文档请参考后端接口文档。

## 开发规范

### 代码风格

- 使用 TypeScript 严格模式
- 遵循 ESLint 规则
- 使用驼峰命名法
- 组件和页面使用 PascalCase
- 工具函数使用 camelCase

### 提交规范

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试相关
chore: 构建/工具链相关
```

### 分支管理

- `main` - 主分支，保持稳定
- `develop` - 开发分支
- `feature/*` - 功能分支
- `bugfix/*` - 修复分支

## 部署

### 小程序发布

1. 使用微信开发者工具上传代码
2. 在微信公众平台提交审核
3. 审核通过后发布

### 后端部署

请参考后端项目的部署文档。

## 常见问题

### Q: 如何处理图片资源？

A: 图片资源统一存储在OSS，通过 `OSS_HOST` 配置访问。

### Q: 如何添加新的页面？

A:
1. 在 `pages/` 下创建页面文件夹
2. 在 `app.json` 的 `pages` 数组中注册页面路径
3. 使用 `navigation.ts` 中的工具函数进行页面跳转

### Q: 如何调试API？

A: 在 `utils/api.ts` 中设置 `USE_MOCK_DATA = true` 使用 Mock 数据。

## 性能优化

- 使用图片懒加载
- 数据分页加载
- 合理使用 `setData` 减少渲染开销
- 使用防抖节流优化频繁操作

## 安全性

- 所有API请求需要认证token
- 敏感数据加密存储
- 输入验证和XSS防护
- HTTPS通信

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交变更
4. 推送到分支
5. 创建 Pull Request

## 许可证

[MIT License](LICENSE)

## 联系方式

- 项目负责人: [姓名]
- 邮箱: [邮箱]
- 问题反馈: [GitHub Issues]

## 更新日志

### v0.0.1 (2026-02-06)
- 初始版本发布
- 完成核心定制功能
- 实现用户认证系统
- 添加主题切换功能
