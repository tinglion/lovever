// 使用示例
Page({
  data: {
    // 颜色等级
    colorItems: ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'],
    colorMinIndex: 2, // F
    colorMaxIndex: 5, // I
    
    // 切工等级
    cutItems: ['Excellent', 'Very Good', 'Good', 'Fair'],
    cutMinIndex: 0, // Excellent
    cutMaxIndex: 1, // Very Good
  },

  // 颜色范围变化
  onColorChange(e: any) {
    console.log('颜色范围变化:', e.detail);
    this.setData({
      colorMinIndex: e.detail.minIndex,
      colorMaxIndex: e.detail.maxIndex
    });
  },

  // 切工范围变化
  onCutChange(e: any) {
    console.log('切工范围变化:', e.detail);
    this.setData({
      cutMinIndex: e.detail.minIndex,
      cutMaxIndex: e.detail.maxIndex
    });
  }
});