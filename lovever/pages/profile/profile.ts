/// <reference path="../../../typings/index.d.ts" />

// profile.ts
import { ThemeMode } from "../../utils/theme";
import { updateUserProfile, OSS_HOST } from "../../utils/api";
import { setUserInfo } from "../../utils/auth";
import type { IAppOption } from "../../../typings";

Page({
  data: {
    themeMode: ThemeMode.DARK,
    contentTop: 44,
    headerBottom: 44,

    userInfo: {
      avatar: '',
      nickname: '',
      gender: 0,
      birthday: '',
      userId: ''
    },

    saving: false,

    // 性别选项
    genderOptions: [
      { value: 0, label: '保密' },
      { value: 1, label: '男' },
      { value: 2, label: '女' }
    ],
    genderIndex: 0,
    genderText: '保密',

    showGender: false,
    showDate: false
  },

  onLoad() {
    this.loadUserInfo();
  },

  onShow() {
    this.loadUserInfo();
  },

  onHeaderReady(e: any) {
    const { headerBottom } = e.detail;
    this.setData({
      headerBottom,
      contentTop: headerBottom,
    });
  },

  loadUserInfo() {
    const app = getApp<IAppOption>();
    const userInfo = app.getUserInfo();

    if (userInfo) {
      // 设置性别索引和文字
      let genderIndex = 0;
      const genderOptions = this.data.genderOptions;
      for (let i = 0; i < genderOptions.length; i++) {
        if (genderOptions[i].value === userInfo.gender) {
          genderIndex = i;
          break;
        }
      }

      this.setData({
        userInfo: {
          avatar: userInfo.avatarUrl || '',
          nickname: userInfo.nickName || '',
          gender: userInfo.gender || 0,
          birthday: userInfo.birthday || '',
          userId: userInfo.userId || ''
        },
        genderIndex,
        genderText: genderOptions[genderIndex].label
      });
    }
  },

  onChooseAvatar(e: any) {
    const { avatarUrl } = e.detail;
    this.setData({
      'userInfo.avatar': avatarUrl
    });
  },

  onNicknameInput(e: any) {
    this.setData({
      'userInfo.nickname': e.detail.value
    });
  },

  showGenderPicker() {
    this.setData({ showGender: true });
  },

  onGenderChange(e: any) {
    const index = parseInt(e.detail.value);
    const gender = this.data.genderOptions[index].value;
    this.setData({
      genderIndex: index,
      genderText: this.data.genderOptions[index].label,
      'userInfo.gender': gender,
      showGender: false
    });
  },

  showDatePicker() {
    this.setData({ showDate: true });
  },

  onDateChange(e: any) {
    this.setData({
      'userInfo.birthday': e.detail.value,
      showDate: false
    });
  },

  async onSave() {
    const { userInfo } = this.data;

    // 验证
    if (!userInfo.nickname) {
      wx.showToast({
        title: '请输入昵称',
        icon: 'none'
      });
      return;
    }

    this.setData({ saving: true });

    try {
      // 如果头像选择了本地临时路径，需要先上传
      let avatarUrl = userInfo.avatar;
      if (avatarUrl && avatarUrl.startsWith('wxfile://')) {
        avatarUrl = await this.uploadAvatar(avatarUrl);
      }

      // 调用更新接口
      await updateUserProfile({
        nickName: userInfo.nickname,
        avatarUrl: avatarUrl,
        gender: userInfo.gender,
        birthday: userInfo.birthday,
        userId: userInfo.userId
      });

      // 更新本地存储
      const app = getApp<IAppOption>();
      const currentInfo = app.getUserInfo();
      if (currentInfo) {
        const updatedInfo = {
          ...currentInfo,
          nickName: userInfo.nickname,
          avatarUrl: avatarUrl,
          gender: userInfo.gender,
          birthday: userInfo.birthday
        };
        setUserInfo(updatedInfo);
      }

      wx.showToast({
        title: '保存成功',
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateBack();
      }, 1500);

    } catch (error) {
      console.error('保存失败:', error);
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    } finally {
      this.setData({ saving: false });
    }
  },

  // 上传头像到 OSS
  uploadAvatar(filePath: string): Promise<string> {
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: `${OSS_HOST}/upload`, // 假设有上传接口，需要根据实际情况调整
        filePath,
        name: 'file',
        header: {
          'content-type': 'multipart/form-data'
        },
        success: (res) => {
          try {
            const data = JSON.parse(res.data);
            if (data.code === 0 || data.code === 2000) {
              resolve(data.data.url || data.data.fileUrl);
            } else {
              reject(new Error(data.message || '上传失败'));
            }
          } catch (e) {
            reject(e);
          }
        },
        fail: (error) => {
          // 如果上传失败，直接使用临时路径（仅本地有效）
          console.warn('头像上传失败，使用临时路径:', error);
          resolve(filePath);
        }
      });
    });
  }
});
