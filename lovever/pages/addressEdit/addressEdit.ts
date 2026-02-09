/// <reference path="../../../typings/index.d.ts" />

import { addAddress, Address, getAddressDetail, updateAddress } from "../../utils/api";
import AuthManager from "../../utils/auth";
import { ThemeMode } from "../../utils/theme";

// addressEdit.ts
interface FormData {
  name: string;
  phone: string;
  region: string[];
  provinceCode: string;
  cityCode: string;
  districtCode: string;
  detail: string;
  isDefault: boolean;
}

Page({
  data: {
    themeMode: ThemeMode.DARK,
    // 布局相关
    contentTop: 86,       // header 44px + steps 42px
    headerBottom: 44,

    // 表单相关
    isEdit: false,
    addressId: '',
    formData: {
      name: '',
      phone: '',
      region: [] as string[],
      provinceCode: '',
      cityCode: '',
      districtCode: '',
      detail: '',
      isDefault: false
    } as FormData,
    showRegionPicker: false,
    loading: false,
    
    // 地区选择相关
    showAreaPicker: false,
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

  // 加载地址数据
  async loadAddressData(id: string) {
    try {
      this.setData({ loading: true });

      // 获取当前用户信息
      const userInfo = AuthManager.getUserInfo();
      if (!userInfo || !userInfo.id) {
        wx.showToast({
          title: '请先登录',
          icon: 'none'
        });
        setTimeout(() => wx.navigateBack(), 1500);
        return;
      }

      // 调用API获取地址详情
      const response = await getAddressDetail(id, userInfo.id);

      if (response.code === 2000 || response.code === 0) {
        const addressData = response.data;

        this.setData({
          formData: {
            name: addressData.name,
            phone: addressData.phone,
            region: addressData.region || [addressData.province, addressData.city, addressData.district],
            provinceCode: addressData.provinceCode || '',
            cityCode: addressData.cityCode || '',
            districtCode: addressData.districtCode || '',
            detail: addressData.detail,
            isDefault: addressData.isDefault
          }
        });
      } else {
        throw new Error(response.message || '获取地址失败');
      }

    } catch (error: any) {
      console.error('加载地址数据失败:', error);
      wx.showToast({
        title: error.message || '加载失败',
        icon: 'none'
      });
      setTimeout(() => wx.navigateBack(), 1500);
    } finally {
      this.setData({ loading: false });
    }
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
    // 直接显示地区选择器组件
    this.setData({ 
      showAreaPicker: true
    });
  },

  // 地区选择器确认事件处理
  onAreaPickerConfirm(e: any) {
    const { value, provinceCode, cityCode, districtCode } = e.detail;
    
    if (value && value.length === 3) {
      this.setData({
        'formData.region': value,
        'formData.provinceCode': provinceCode,
        'formData.cityCode': cityCode,
        'formData.districtCode': districtCode
      }, () => {
        // setData 回调中检查更新后的数据
        console.log('setData 回调，更新后的 formData:', this.data.formData);
        console.log('region 数组:', this.data.formData.region);
        console.log('region 长度:', this.data.formData.region.length);
        console.log('region 字符串:', this.data.formData.region.join(' '));
      });
      wx.showToast({ title: '地区选择成功', icon: 'success' });
    } else {
      console.log('数据无效:', value);
    }
  },

  // 地区选择器关闭事件处理
  onAreaPickerVisibleChange(e: any) {
    console.log('收到关闭事件:', e);
    const value = typeof e.detail === 'boolean' ? e.detail : (e.detail ? e.detail.value : false);
    console.log('解析的值:', value);
    this.setData({
      showAreaPicker: value
    });
  },

  // 地区选择器取消事件处理
  onAreaPickerCancel() {
    // 取消事件由组件内部处理，这里可以添加额外逻辑
  },

  // 地区选择完成（兼容旧方法名）
  onRegionChange(e: any) {
    this.setData({
      'formData.region': e.detail.value,
      showRegionPicker: false
    });
  },

  // 地区选择取消（兼容旧方法名）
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
  async onSave() {
    const { formData, isEdit, addressId } = this.data;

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

    if (false && formData.region.length === 0) {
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

      // 构造地址数据
      const addressData: Address = {
        userId: userInfo.id,
        user: userInfo.id,
        // user_id: userInfo.id,
        name: formData.name,
        phone: formData.phone,
        province: formData.region[0] || '',
        city: formData.region[1] || '',
        district: formData.region[2] || '',
        region: formData.region,
        provinceCode: formData.provinceCode,
        cityCode: formData.cityCode,
        districtCode: formData.districtCode,
        detail: formData.detail,
        isDefault: formData.isDefault
      };

      let response;
      if (isEdit && addressId) {
        // 更新地址
        addressData.id = addressId;
        response = await updateAddress(addressId, addressData);
      } else {
        // 新增地址
        response = await addAddress(addressData);
      }

      if (response.code === 2000 || response.code === 0) {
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
      } else {
        throw new Error(response.message || '保存失败');
      }

    } catch (error: any) {
      console.error('保存地址失败:', error);
      wx.showToast({
        title: error.message || '保存失败',
        icon: 'error'
      });
    } finally {
      this.setData({ loading: false });
    }
  }
});
