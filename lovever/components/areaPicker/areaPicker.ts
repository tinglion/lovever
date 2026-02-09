// areaPicker.ts
import { getAreaList, AreaItem } from "../../utils/api";

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    // 是否显示组件
    visible: {
      type: Boolean,
      value: false,
      observer: function(newVal: boolean) {
        if (newVal) {
          this.initPicker();
        }
      }
    },
    // 初始地区值 [省, 市, 区]
    value: {
      type: Array,
      value: []
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    // 地区数据
    provinces: [] as AreaItem[],
    cities: [] as AreaItem[],
    districts: [] as AreaItem[],
    
    // 选中的值
    selectedProvince: '',
    selectedCity: '',
    selectedDistrict: '',
    
    // 选中的代码
    selectedProvinceCode: '',
    selectedCityCode: '',
    selectedDistrictCode: '',
    
    // 当前显示的级别
    selectedLevel: 'province' as 'province' | 'city' | 'district',
    
    // 加载锁，防止竞态条件
    isLoading: false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 初始化选择器
     */
    async initPicker() {
      if (this.data.isLoading) return;
      
      try {
        this.setData({ isLoading: true, selectedLevel: 'province' });
        await this.loadProvinces();
        this.setData({ isLoading: false });
      } catch (error) {
        console.error('初始化地区选择器失败:', error);
        this.setData({ isLoading: false });
      }
    },

    /**
     * 加载省份列表
     */
    async loadProvinces() {
      try {
        const response = await getAreaList();
        if (response.code === 2000 || response.code === 0) {
          this.setData({ provinces: response.data });
        } else {
          throw new Error(response.message || '获取省份列表失败');
        }
      } catch (error) {
        console.error('加载省份失败:', error);
        throw error;
      }
    },

    /**
     * 加载城市列表
     */
    async loadCities(provinceCode: string) {
      try {
        const response = await getAreaList(provinceCode);
        if (response.code === 2000 || response.code === 0) {
          this.setData({ cities: response.data });
        } else {
          throw new Error(response.message || '获取城市列表失败');
        }
      } catch (error) {
        console.error('加载城市失败:', error);
        throw error;
      }
    },

    /**
     * 加载区县列表
     */
    async loadDistricts(cityCode: string) {
      try {
        const response = await getAreaList(cityCode);
        if (response.code === 2000 || response.code === 0) {
          this.setData({ districts: response.data });
        } else {
          throw new Error(response.message || '获取区县列表失败');
        }
      } catch (error) {
        console.error('加载区县失败:', error);
        throw error;
      }
    },

    /**
     * 选择省份
     */
    async onProvinceSelect(e: any) {
      if (this.data.isLoading) return;
      
      const { code, name } = e.currentTarget.dataset;
      
      console.log('选择省份:', code, name);
      
      try {
        this.setData({ isLoading: true });
        
        // 如果是新的省份，加载城市
        if (code !== this.data.selectedProvinceCode) {
          await this.loadCities(code);
        }
        
        // 更新选择并切换到城市选择
        this.setData({
          selectedProvince: name,
          selectedProvinceCode: code,
          selectedCity: '',
          selectedCityCode: '',
          selectedDistrict: '',
          selectedDistrictCode: '',
          selectedLevel: 'city',
          isLoading: false
        });
        
        console.log('省份选择完成，当前数据:', this.data);
      } catch (error) {
        console.error('选择省份失败:', error);
        this.setData({ isLoading: false });
        wx.showToast({ title: '加载城市列表失败', icon: 'none' });
      }
    },

    /**
     * 选择城市
     */
    async onCitySelect(e: any) {
      if (this.data.isLoading) return;
      
      const { code, name } = e.currentTarget.dataset;
      
      console.log('选择城市:', code, name);
      
      try {
        this.setData({ isLoading: true });
        
        // 如果是新的城市，加载区县
        if (code !== this.data.selectedCityCode) {
          await this.loadDistricts(code);
        }
        
        // 更新选择并切换到区县选择
        this.setData({
          selectedCity: name,
          selectedCityCode: code,
          selectedDistrict: '',
          selectedDistrictCode: '',
          selectedLevel: 'district',
          isLoading: false
        });
        
        console.log('城市选择完成，当前数据:', this.data);
      } catch (error) {
        console.error('选择城市失败:', error);
        this.setData({ isLoading: false });
        wx.showToast({ title: '加载区县列表失败', icon: 'none' });
      }
    },

    /**
     * 选择区县
     */
    onDistrictSelect(e: any) {
      const { code, name } = e.currentTarget.dataset;
      
      // 选中区县
      this.setData({ 
        selectedDistrict: name,
        selectedDistrictCode: code || ''
      });
    },

    /**
     * 切换到省份选择
     */
    switchToProvince() {
      this.setData({ selectedLevel: 'province' });
    },

    /**
     * 切换到城市选择
     */
    switchToCity() {
      if (this.data.selectedProvince) {
        this.setData({ selectedLevel: 'city' });
      }
    },

    /**
     * 切换到区县选择
     */
    switchToDistrict() {
      if (this.data.selectedProvince && this.data.selectedCity) {
        this.setData({ selectedLevel: 'district' });
      }
    },

    /**
     * 确认选择
     */
    confirmSelection() {
      const { selectedProvince, selectedCity, selectedDistrict, selectedProvinceCode, selectedCityCode, selectedDistrictCode } = this.data;
      
      console.log('确认选择:', {
        selectedProvince,
        selectedCity,
        selectedDistrict,
        selectedProvinceCode,
        selectedCityCode,
        selectedDistrictCode
      });
      
      if (selectedProvince && selectedCity && selectedDistrict) {
        const region = [selectedProvince, selectedCity, selectedDistrict];
        
        console.log('触发确认事件:', region);
        
        // 触发确认事件，将选择结果传递给父组件
        this.triggerEvent('confirm', {
          value: region,
          province: selectedProvince,
          provinceCode: selectedProvinceCode,
          city: selectedCity,
          cityCode: selectedCityCode,
          district: selectedDistrict,
          districtCode: selectedDistrictCode
        });
        
        console.log('触发关闭事件');
        
        // 触发 visibleChange 事件，通知父组件关闭
        this.triggerEvent('visiblechange', false);
        
        // 重置选择器
        this.resetPicker();
      } else {
        wx.showToast({ title: '请完整选择省市区', icon: 'none' });
      }
    },

    /**
     * 取消选择
     */
    onCancel() {
      // 触发取消事件
      this.triggerEvent('cancel');
      // 触发 visibleChange 事件，通知父组件关闭
      this.triggerEvent('visiblechange', false);
      // 重置选择器
      this.resetPicker();
    },

    /**
     * 重置选择器
     */
    resetPicker() {
      this.setData({
        provinces: [],
        cities: [],
        districts: [],
        selectedProvince: '',
        selectedCity: '',
        selectedDistrict: '',
        selectedProvinceCode: '',
        selectedCityCode: '',
        selectedDistrictCode: '',
        selectedLevel: 'province',
        isLoading: false
      });
    },

    /**
     * 阻止事件冒泡
     */
    preventBubble() {
      // 空函数，用于阻止事件冒泡
    }
  }
});
