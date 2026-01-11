/// <reference path="../../../typings/index.d.ts" />

// addressEdit.ts
interface FormData {
  name: string;
  phone: string;
  region: string[];
  detail: string;
  isDefault: boolean;
}

Page({
  data: {
    // 布局相关
    contentTop: 44,
    headerBottom: 44,

    // 表单相关
    isEdit: false,
    addressId: '',
    formData: {
      name: '',
      phone: '',
      region: [] as string[],
      detail: '',
      isDefault: false
    } as FormData,
    showRegionPicker: false
  },

  onLoad(options: any) {
    if (options.id) {
      this.setData({
        isEdit: true,
        addressId: options.id
      });
      this.loadAddressData(options.id);
    }
  },

  // 接收头部组件传递的尺寸信息
  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    this.setData({
      headerBottom,
      contentTop: headerBottom,
    });
  },

  // 加载地址数据
  loadAddressData(id: string) {
    // TODO: 从服务器或本地存储加载地址数据
    // 这里使用模拟数据
    const mockData: FormData = {
      name: '张三',
      phone: '13112341234',
      region: ['北京市', '市辖区', '朝阳区'],
      detail: '东四环远洋国际中心A座7-118',
      isDefault: true
    };

    this.setData({
      formData: mockData
    });
  },

  // 输入收货人姓名
  onNameInput(e: any) {
    this.setData({
      'formData.name': e.detail.value
    });
  },

  // 输入联系电话
  onPhoneInput(e: any) {
    this.setData({
      'formData.phone': e.detail.value
    });
  },

  // 选择地区
  onSelectRegion() {
    this.setData({
      showRegionPicker: true
    });
    // 触发 picker 的点击
    setTimeout(() => {
      const query = wx.createSelectorQuery();
      query.select('picker').node();
      query.exec();
    }, 100);
  },

  // 地区选择完成
  onRegionChange(e: any) {
    this.setData({
      'formData.region': e.detail.value,
      showRegionPicker: false
    });
  },

  // 地区选择取消
  onRegionCancel() {
    this.setData({
      showRegionPicker: false
    });
  },

  // 输入详细地址
  onDetailInput(e: any) {
    this.setData({
      'formData.detail': e.detail.value
    });
  },

  // 设为默认地址
  onDefaultChange(e: any) {
    this.setData({
      'formData.isDefault': e.detail.value
    });
  },

  // 保存
  onSave() {
    const { formData, isEdit } = this.data;

    // 验证表单
    if (!formData.name.trim()) {
      wx.showToast({
        title: '请输入收货人姓名',
        icon: 'none'
      });
      return;
    }

    if (!formData.phone.trim()) {
      wx.showToast({
        title: '请输入联系电话',
        icon: 'none'
      });
      return;
    }

    // 验证手机号格式
    const phoneReg = /^1[3-9]\d{9}$/;
    if (!phoneReg.test(formData.phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }

    if (formData.region.length === 0) {
      wx.showToast({
        title: '请选择所在地区',
        icon: 'none'
      });
      return;
    }

    if (!formData.detail.trim()) {
      wx.showToast({
        title: '请输入详细地址',
        icon: 'none'
      });
      return;
    }

    // TODO: 保存到服务器或本地存储
    wx.showToast({
      title: isEdit ? '修改成功' : '添加成功',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    });
  }
});
