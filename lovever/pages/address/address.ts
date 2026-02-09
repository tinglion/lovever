/// <reference path="../../../typings/index.d.ts" />

import { ThemeMode } from "../../utils/theme";
import { getAddressList, deleteAddress, Address } from "../../utils/api";
import AuthManager from "../../utils/auth";

Page({
  data: {
    themeMode: ThemeMode.DARK,
    contentTop: 86,       // header 44px + steps 42px
    headerBottom: 44,
    addressList: [] as Address[],
    showDeleteModal: false,
    deleteTargetId: '',
    touchStartX: 0,
    touchStartY: 0,
    loading: false,
  },

  onLoad() {
    this.loadAddressList();
  },

  // 接收头部组件传递的尺寸信息
  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    this.setData({ headerBottom });
    this.updateContentTop(headerBottom, undefined);
  },

  // 接收步骤指示器组件传递的尺寸信息
  onStepsReady(e: any) {
    const { stepsHeight } = e.detail;
    this.updateContentTop(undefined, stepsHeight);
  },

  // 更新主内容区顶部位置
  updateContentTop(headerBottom?: number, stepsHeight?: number) {
    const actualHeaderBottom = headerBottom !== undefined ? headerBottom : this.data.headerBottom;
    const actualStepsHeight = stepsHeight !== undefined ? stepsHeight : 42;
    const newContentTop = actualHeaderBottom + actualStepsHeight;
    this.setData({ contentTop: newContentTop });
  },

  onShow() {
    // 每次显示页面时刷新地址列表
    this.loadAddressList();
  },

  // 加载地址列表
  async loadAddressList() {
    try {
      this.setData({ loading: true });

      // 获取当前用户信息
      const userInfo = AuthManager.getUserInfo();
      if (!userInfo || !userInfo.id) {
        wx.showToast({
          title: '请先登录',
          icon: 'none'
        });
        return;
      }

      // 调用API获取地址列表
      const response = await getAddressList(userInfo.id);

      if (response.code === 2000 || response.code === 0) {
        this.setData({
          addressList: response.data || []
        });
      } else {
        throw new Error(response.message || '获取地址列表失败');
      }

    } catch (error: any) {
      console.error('加载地址列表失败:', error);
      wx.showToast({
        title: error.message || '加载失败',
        icon: 'none'
      });
    } finally {
      this.setData({ loading: false });
    }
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
  async onConfirmDelete() {
    const { deleteTargetId } = this.data;

    try {
      // 获取当前用户信息
      const userInfo = AuthManager.getUserInfo();
      if (!userInfo || !userInfo.id) {
        wx.showToast({
          title: '请先登录',
          icon: 'none'
        });
        return;
      }

      // 调用API删除地址
      const response = await deleteAddress(deleteTargetId, userInfo.id);

      if (response.code === 2000 || response.code === 0) {
        wx.showToast({
          title: '删除成功',
          icon: 'success'
        });

        // 关闭弹窗
        this.setData({
          showDeleteModal: false,
          deleteTargetId: ''
        });

        // 重新加载列表
        this.loadAddressList();
      } else {
        throw new Error(response.message || '删除失败');
      }

    } catch (error: any) {
      console.error('删除地址失败:', error);
      wx.showToast({
        title: error.message || '删除失败',
        icon: 'error'
      });

      // 关闭弹窗
      this.setData({
        showDeleteModal: false,
        deleteTargetId: ''
      });
    }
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
