// stone.ts
import { getStoneProduct, StoneProduct } from '../../mock/products';

Page({
  data: {
    stoneData: null as StoneProduct | null,
    loading: true,
    error: false
  },

  onLoad(options: any) {
    console.log('Stone page loaded', options);
    this.loadStoneData(options.id || 100); // 默认使用第一个宝石的ID
  },

  loadStoneData(id: number) {
    this.setData({ loading: true, error: false });
    
    try {
      const stoneProduct = getStoneProduct(id);
      if (stoneProduct) {
        this.setData({ 
          stoneData: stoneProduct,
          loading: false,
          error: false
        });
      } else {
        this.setData({ 
          loading: false,
          error: true
        });
        wx.showToast({
          title: '未找到宝石信息',
          icon: 'error'
        });
      }
    } catch (error) {
      console.error('Error loading stone data:', error);
      this.setData({ 
        loading: false,
        error: true
      });
      wx.showToast({
        title: '加载失败',
        icon: 'error'
      });
    }
  },

  onShare() {
    console.log('Share clicked');
  },

  onFavorite() {
    console.log('Favorite clicked');
  },

  onSearch() {
    console.log('Search clicked');
  },

  selectTool(e: any) {
    const tool = e.currentTarget.dataset.tool;
    console.log('Selected tool:', tool);
    
    switch(tool) {
      case 'view':
        wx.showToast({
          title: '查看模式',
          icon: 'none'
        });
        break;
      case 'compare':
        wx.showToast({
          title: '对比模式',
          icon: 'none'
        });
        break;
      case 'analysis':
        wx.showToast({
          title: '分析模式',
          icon: 'none'
        });
        break;
      case 'ar':
        wx.showToast({
          title: 'AR模式',
          icon: 'none'
        });
        break;
    }
  },

  viewCertificate() {
    console.log('View certificate');
    wx.showToast({
      title: '查看证书',
      icon: 'none'
    });
  },

  retryLoad() {
    this.loadStoneData(100); // 重试加载默认宝石数据
  },

  onActionClick() {
    console.log('Action button clicked');
    wx.showToast({
      title: '开始搭配宝石',
      icon: 'none'
    });
  }
});