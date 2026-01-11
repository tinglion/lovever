/// <reference path="../../../typings/index.d.ts" />

// address.ts
interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  isDefault: boolean;
  translateX?: number;
}

Page({
  data: {
    addressList: [] as Address[],
    showDeleteModal: false,
    deleteTargetId: '',
    touchStartX: 0,
    touchStartY: 0,
  },

  onLoad() {
    this.loadAddressList();
  },

  // 加载地址列表
  loadAddressList() {
    // TODO: 从服务器或本地存储加载地址列表
    // 这里使用模拟数据
    const mockData: Address[] = [
      {
        id: '1',
        name: '张三',
        phone: '13112341234',
        address: '北京市朝阳区东四环远洋国际中心A座7-118',
        isDefault: true
      },
      {
        id: '2',
        name: '李四',
        phone: '13887654321',
        address: '上海市浦东新区陆家嘴环路1000号',
        isDefault: false
      }
    ];

    this.setData({
      addressList: mockData
    });
  },

  // 添加地址
  onAddAddress() {
    wx.navigateTo({
      url: '/pages/addressEdit/addressEdit'
    });
  },

  // 编辑地址
  onEditAddress(e: any) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/addressEdit/addressEdit?id=${id}`
    });
  },

  // 删除地址 (显示确认弹窗)
  onDeleteAddress(e: any) {
    const { id } = e.currentTarget.dataset;
    this.setData({
      showDeleteModal: true,
      deleteTargetId: id
    });
  },

  // 取消删除
  onCancelDelete() {
    this.setData({
      showDeleteModal: false,
      deleteTargetId: ''
    });
  },

  // 确认删除
  onConfirmDelete() {
    const { deleteTargetId, addressList } = this.data;

    const newList = addressList.filter(item => item.id !== deleteTargetId);

    this.setData({
      addressList: newList,
      showDeleteModal: false,
      deleteTargetId: ''
    });

    wx.showToast({
      title: '删除成功',
      icon: 'success'
    });

    // TODO: 同步到服务器
  },

  // 阻止事件冒泡
  stopPropagation() {},

  // 触摸开始
  onTouchStart(e: any) {
    const touch = e.touches[0];
    this.setData({
      touchStartX: touch.clientX,
      touchStartY: touch.clientY
    });
  },

  // 触摸移动
  onTouchMove(e: any) {
    const touch = e.touches[0];
    const { touchStartX, touchStartY } = this.data;
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;

    // 判断是否为横向滑动
    if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX < -20) {
      const { id } = e.currentTarget.dataset;
      const { addressList } = this.data;
      const newList = addressList.map(item => {
        if (item.id === id) {
          return { ...item, translateX: Math.max(deltaX * 2, -150) };
        } else {
          return { ...item, translateX: 0 };
        }
      });
      this.setData({
        addressList: newList
      });
    }
  },

  // 触摸结束
  onTouchEnd(e: any) {
    const { id } = e.currentTarget.dataset;
    const { addressList } = this.data;
    const item = addressList.find(addr => addr.id === id);

    if (item && item.translateX && item.translateX < -75) {
      // 滑动超过一半,保持展开
      const newList = addressList.map(addr => {
        if (addr.id === id) {
          return { ...addr, translateX: -150 };
        } else {
          return { ...addr, translateX: 0 };
        }
      });
      this.setData({
        addressList: newList
      });
    } else {
      // 回弹
      const newList = addressList.map(addr => ({
        ...addr,
        translateX: 0
      }));
      this.setData({
        addressList: newList
      });
    }
  },

  // 长按处理
  onLongPress(e: any) {
    // 可以用于拖拽排序
    console.log('长按', e);
  }
});
