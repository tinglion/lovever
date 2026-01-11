/// <reference path="../../../typings/index.d.ts" />

// mine.ts
Page({
  data: {
    // 布局相关
    contentTop: 44,       // 无 steps-indicator
    headerBottom: 44,     // 默认值

    userInfo: {
      avatar: 'https://via.placeholder.com/150',
      username: '未登录'
    },
    menuList: [
      {
        id: 'address',
        title: '收货地址',
        icon: '../../assets/images/icon_location.svg',
        url: '/pages/address/address'
      },
      {
        id: 'orders',
        title: '我的订单',
        icon: '../../assets/images/icon_order.svg',
        url: '/pages/orders/orders'
      },
      {
        id: 'favorites',
        title: '我的收藏',
        icon: '../../assets/images/icon_favorite.svg',
        url: '/pages/favorites/favorites'
      },
      {
        id: 'service',
        title: '联系客服',
        icon: '../../assets/images/icon_service.svg',
        url: ''
      }
    ]
  },

  onLoad() {
    this.loadUserInfo();
  },

  onShow() {
    // 每次显示页面时刷新用户信息
    this.loadUserInfo();
  },

  // 接收头部组件传递的尺寸信息
  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    this.setData({
      headerBottom,
      contentTop: headerBottom,
    });
    console.log('Header 就绪 - 更新布局:', { headerBottom, contentTop: headerBottom });
  },

  // 加载用户信息
  loadUserInfo() {
    const app = getApp<IAppOption>();
    const userInfo = app.getUserInfo();

    if (userInfo) {
      this.setData({
        userInfo: {
          avatar: userInfo.avatarUrl || 'https://via.placeholder.com/150',
          username: userInfo.nickName || '未登录'
        }
      });
    }
  },

  // 点击头像
  onAvatarTap() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        this.setData({
          'userInfo.avatar': tempFilePath
        });

        // 这里应该上传到服务器
        wx.showToast({
          title: '头像更新成功',
          icon: 'success'
        });
      }
    });
  },

  // 点击用户名
  onUsernameTap() {
    wx.navigateTo({
      url: '/pages/profile/profile'
    });
  },

  // 点击菜单项
  onMenuTap(e: any) {
    const { id, url } = e.currentTarget.dataset;

    if (id === 'service') {
      // 联系客服
      this.contactService();
      return;
    }

    if (url) {
      wx.navigateTo({
        url: url,
        fail: () => {
          wx.showToast({
            title: '功能开发中',
            icon: 'none'
          });
        }
      });
    }
  },

  // 联系客服
  contactService() {
    wx.showModal({
      title: '联系客服',
      content: '客服电话: 400-123-4567\n工作时间: 9:00-18:00',
      showCancel: true,
      confirmText: '拨打电话',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.makePhoneCall({
            phoneNumber: '4001234567',
            fail: () => {
              wx.showToast({
                title: '拨打失败',
                icon: 'error'
              });
            }
          });
        }
      }
    });
  }
});
