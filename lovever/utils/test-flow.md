# 数据流测试用例

## 测试场景：从 Stone 页面跳转到 Jewel 页面

### 1. 在 Stone 页面点击"搭配这颗宝石"按钮

**预期行为：**
1. `stone.ts` 的 `onActionClick()` 被调用
2. `saveStoneInfoToGlobal()` 保存石头信息到全局数据
3. 跳转到 `/pages/jewel/jewel`

**保存的数据结构：**
```typescript
{
  referProduct: {
    id: "100",
    name: "定制钻石", 
    sku: "26980940",
    price: "$15,067",
    image: "/assets/images/stone_001.png",
    type: "stone"
  },
  stoneInfo: {
    certificate: "查看证书",
    shape: "圆形",
    carat: "1.00",
    color: "H",
    clarity: "VS2",
    cut: "Very Good",
    // ... 其他石头属性
  }
}
```

### 2. Jewel 页面加载

**预期行为：**
1. `jewel.ts` 的 `onLoad()` 调用 `loadJewelInfo()`
2. 从全局数据读取保存的石头信息
3. 更新页面显示：
   - `selectedRingImage`: 显示石头图片
   - `gemInfo`: 显示详细的石头属性
   - `productDetails`: 包含石头明细
   - `selectedSize`: 默认为 "6"

**显示内容：**
- 产品明细显示：钻石名称、SKU、价格
- 宝石信息：证书、形状、克拉、颜色、净度、切工等
- 默认戒指尺寸：6号

## 验证步骤

1. **启动 Stone 页面**
   ```bash
   # 在小程序中打开石头选择页面
   ```

2. **查看控制台输出**
   ```
   Stone page loaded {id: "100"}
   石头信息已保存到全局数据
   ```

3. **点击按钮跳转**
   ```
   Action button clicked - 跳转到完成页面
   ```

4. **检查 Jewel 页面**
   ```
   完成定制页面加载
   加载的首饰信息: {...}
   已更新完成页面数据 {...}
   ```

## 数据一致性检查

### Stone 页面保存的数据：
```typescript
const savedData = globalData.getJewelInfo();
console.log('保存的数据:', savedData);
```

### Jewel 页面读取的数据：
```typescript
const loadedData = globalData.getJewelInfo();
console.log('读取的数据:', loadedData);
```

**验证点：**
- `savedData.referProduct.id` === `loadedData.referProduct.id`
- `savedData.stoneInfo.carat` === `loadedData.stoneInfo.carat`
- `savedData.stoneInfo.shape` === `loadedData.stoneInfo.shape`

## 常见问题排查

### 问题1：页面显示空白
**原因：** 全局数据未正确加载
**解决：** 检查 `globalData.getJewelInfo()` 返回值

### 问题2：石头信息不显示
**原因：** `stoneInfo` 为空
**解决：** 检查 `saveStoneInfoToGlobal()` 是否被调用

### 问题3：图片路径错误
**原因：** 图片路径未正确处理
**解决：** 确保 `image` 字段包含正确路径

### 问题4：数据不完整
**原因：** 合并逻辑问题
**解决：** 检查 `existingJewelInfo` 的使用