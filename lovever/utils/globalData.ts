// 全局数据管理工具
import { RingOptionsSection } from "../../typings/api";
import type { IAppOption } from "../../typings";

class GlobalDataManager {
  private static instance: GlobalDataManager;
  
  private constructor() {}
  
  public static getInstance(): GlobalDataManager {
    if (!GlobalDataManager.instance) {
      GlobalDataManager.instance = new GlobalDataManager();
    }
    return GlobalDataManager.instance;
  }
  
  // 设置首饰信息
  setJewelInfo(jewelInfo: Partial<Jewel>): void {
    const app = getApp<IAppOption>();
    if (app) {
      app.globalData.jewelInfo = { ...app.globalData.jewelInfo, ...jewelInfo };
      wx.setStorageSync('jewelInfo', app.globalData.jewelInfo);
    }
  }
  
  // 获取首饰信息
  getJewelInfo(): Jewel | undefined {
    const app = getApp<IAppOption>();
    if (!app) return undefined;
    
    if (!app.globalData.jewelInfo) {
      // 从本地存储恢复
      app.globalData.jewelInfo = wx.getStorageSync('jewelInfo') || {};
    }
    return app.globalData.jewelInfo;
  }
  
  // 清空首饰信息
  clearJewelInfo(): void {
    const app = getApp<IAppOption>();
    if (app) {
      app.globalData.jewelInfo = undefined;
      wx.removeStorageSync('jewelInfo');
      console.log('首饰信息已清空');
    }
  }
  
  // 通过产品设置珠宝信息
  setJewelInfoByProduct(product: AnyProduct): void {
    const jewelInfo: Partial<Jewel> = {
      referProduct: product,
      // 拷贝Product属性到Jewel
      id: product.id,
      type: product.type,
      boxType: product.boxType,
      sku: product.sku,
      image: product.image,
      content: product.content,
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      currency: product.currency,
      hasHeartIcon: product.hasHeartIcon,
      aiGenerated: product.aiGenerated,
      tags: product.tags,
      description: product.description,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      isActive: product.isActive,
      // Product包含的设计和宝石信息
      designInfo: product.designInfo,
      stoneInfo: product.stoneInfo,
    };

    this.setJewelInfo(jewelInfo);
  }

  // 更新现有珠宝的referProduct
  updateJewelInfoReferProduct(product: AnyProduct): void {
    const currentJewelInfo = this.getJewelInfo();
    if (currentJewelInfo) {
      const updatedJewelInfo: Partial<Jewel> = {
        ...currentJewelInfo,
        referProduct: product,
        // 同步更新Product属性
        id: product.id,
        type: product.type,
        boxType: product.boxType,
        image: product.image,
        content: product.content,
        title: product.title,
        price: product.price,
        originalPrice: product.originalPrice,
        currency: product.currency,
        hasHeartIcon: product.hasHeartIcon,
        aiGenerated: product.aiGenerated,
        tags: product.tags,
        sku: product.sku,
        description: product.description,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
        isActive: product.isActive,
        designInfo: product.designInfo || currentJewelInfo.designInfo,
        stoneInfo: product.stoneInfo || currentJewelInfo.stoneInfo,
      };
      
      this.setJewelInfo(updatedJewelInfo);
    } else {
      // 如果没有现有的jewelInfo，则创建新的
      this.setJewelInfoByProduct(product);
    }
  }
  
  // 更新设计信息
  updateDesignInfo(designInfo: Partial<DesignInfo>): void {
    const currentJewelInfo = this.getJewelInfo();
    if (currentJewelInfo) {
      const updatedJewelInfo: Partial<Jewel> = {
        ...currentJewelInfo,
        designInfo: {
          ...currentJewelInfo.designInfo,
          ...designInfo,
        },
      };
      this.setJewelInfo(updatedJewelInfo);
    }
  }
  
  // 更新宝石信息
  updateStoneInfo(stoneInfo: Partial<StoneInfo>): void {
    const currentJewelInfo = this.getJewelInfo();
    if (currentJewelInfo) {
      const updatedJewelInfo: Partial<Jewel> = {
        ...currentJewelInfo,
        stoneInfo: {
          ...currentJewelInfo.stoneInfo,
          ...stoneInfo,
        },
      };
      this.setJewelInfo(updatedJewelInfo);
    }
  }

  // 更新参考宝石
  updateReferStone(stoneProduct: StoneProduct): void {
    const currentJewelInfo = this.getJewelInfo();
    if (currentJewelInfo) {
      const updatedJewelInfo: Partial<Jewel> = {
        ...currentJewelInfo,
        referStone: stoneProduct,
      };
      this.setJewelInfo(updatedJewelInfo);
    }
  }
  
  // 设置戒指选项配置
  setRingOptions(options: RingOptionsSection[]): void {
    const app = getApp<IAppOption>();
    if (app) {
      app.globalData.ringOptions = options;
      wx.setStorageSync('ringOptions', options);
    }
  }
  
  // 获取戒指选项配置
  getRingOptions(): RingOptionsSection[] | undefined {
    const app = getApp<IAppOption>();
    if (app) {
      if (!app.globalData.ringOptions) {
        // 从本地存储恢复
        app.globalData.ringOptions = wx.getStorageSync('ringOptions') || [];
      }
      // 类型转换，确保兼容性
      return app.globalData.ringOptions as any;
    }
    return undefined;
  }
  
  // 从页面数据构建首饰信息
  buildJewelInfoFromPageData(pageData: any): void {
    console.log('buildJewelInfoFromPageData called with:', pageData);
    const jewelInfo: Partial<Jewel> = {};
    
    // 构建参考产品信息（作为AnyProduct）
    if (pageData.id && pageData.type) {
      jewelInfo.referProduct = {
        id: pageData.id,
        type: pageData.type,
        boxType: pageData.boxType || 'image',
        image: pageData.image || '',
        title: pageData.title || '定制戒指',
        price: pageData.price ? parseFloat(String(pageData.price)) : undefined,
        sku: pageData.sku || '',
        description: pageData.description || '',
        designInfo: pageData.designInfo,
        stoneInfo: pageData.stoneInfo,
      } as AnyProduct;
      console.log('构建referProduct:', jewelInfo.referProduct);
    }
    
    // 构建设计信息
    if (pageData.optionsSections) {
      const designOptions: any = {};
      const designNames: any = {}; // 保存显示名称
      
      pageData.optionsSections.forEach((section: RingOptionsSection) => {
        designOptions[section.id] = section.selected;
        
        // 获取选中的选项名称
        if (section.options && section.selected) {
          const selectedOption = section.options.find((opt: any) => opt.id === section.selected);
          if (selectedOption) {
            designNames[section.id] = selectedOption.name || selectedOption.label || section.selected;
          }
        }
      });
      
      jewelInfo.designInfo = {
        stoneShape: designNames.stoneShape || designOptions.stoneShape || '',
        stoneWeight: designNames.stoneWeight || designOptions.stoneWeight || '',
        crownStyle: designNames.crownStyle || designOptions.crownStyle || '',
        crownMaterial: designNames.crownMaterial || designOptions.crownMaterial || '',
        ringStyle: designNames.ringStyle || designOptions.ringStyle || '',
        ringMaterial: designNames.ringMaterial || designOptions.ringMaterial || '',
        engraving: pageData.engravingText || '',
        description: pageData.ringDescription || '',
        selectedSize: pageData.selectedSize || '6',
        designNotes: '',
        customizations: []
      };
      
      console.log('构建designInfo:', jewelInfo.designInfo);
      console.log('designOptions:', designOptions);
      console.log('designNames:', designNames);
    }
    
    // 构建石头信息
    if (pageData.gemInfo) {
      const gem = pageData.gemInfo;
      jewelInfo.stoneInfo = {
        certificate: gem.certificate.value || '',
        certificateUrl: gem.certificate.url || '',
        shape: gem.shape.value || '',
        carat: gem.carat.value || '',
        color: gem.color.value || '',
        clarity: gem.clarity.value || '',
        cut: gem.cut.value || '',
        polish: gem.polish.value || '',
        symmetry: gem.symmetry.value || '',
        fluorescence: gem.fluorescence.value || '',
        table: gem.table.value || '',
        pavilion: gem.pavilion.value || '',
        depth: gem.depth.value || '',
        girdle: gem.girdle.value || '',
        dimensions: gem.dimensions.value || '',
        ratio: gem.ratio.value || '',
        origin: gem.origin.value || '',
        treatment: gem.treatment.value || ''
      };
    }
    
    // 从产品数据中提取基础Product属性
    if (pageData.product) {
      const product = pageData.product as any;
      jewelInfo.id = product.id;
      jewelInfo.type = product.type;
      jewelInfo.boxType = product.boxType;
      jewelInfo.image = product.image;
      jewelInfo.content = product.content;
      jewelInfo.title = product.title;
      jewelInfo.price = product.price;
      jewelInfo.originalPrice = product.originalPrice;
      jewelInfo.tags = product.tags;
      jewelInfo.sku = product.sku;
      jewelInfo.description = product.description;
    }
    
    console.log('最终构建的jewelInfo:', jewelInfo);
    this.setJewelInfo(jewelInfo);
  }
  

}

// 导出单例实例
export const globalData = GlobalDataManager.getInstance();