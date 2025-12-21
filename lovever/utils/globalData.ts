// 全局数据管理工具
import { RingOptionsSection } from "../../typings/api";

// JewelInfo 接口已在全局类型中定义，此处引用即可
import type { JewelInfo, IAppOption } from "../../typings";

class GlobalDataManager {
  private static instance: GlobalDataManager;
  
  private constructor() {}
  
  public static getInstance(): GlobalDataManager {
    if (!GlobalDataManager.instance) {
      GlobalDataManager.instance = new GlobalDataManager();
    }
    return GlobalDataManager.instance;
  }
  
  // 设置首饰信息（兼容旧接口）
  setJewelInfo(jewelInfo: Partial<JewelInfo>): void {
    this.setJewel(jewelInfo as unknown as Partial<Jewel>);
  }
  
  // 兼容旧方法：获取首饰信息（保持向后兼容）
  getJewelInfo(): JewelInfo | undefined {
    const jewel = this.getJewel();
    if (!jewel) return undefined;
    
    // 将Jewel转换为JewelInfo格式（为了向后兼容）
    return {
      referProduct: jewel.referProduct,
      designInfo: jewel.designInfo,
      stoneInfo: jewel.stoneInfo,
      // 扩展JewelInfo以包含额外属性
      ...(jewel as any),
    };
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
  
  // 简化版：通过产品设置珠宝信息
  setJewelByProduct(product: AnyProduct): void {
    const jewel: Partial<Jewel> = {
      referProduct: product,
      // id: product.id, // 不需要
      // sku: product.sku,
      // 拷贝Product基类属性到Jewel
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
      description: product.description,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      isActive: product.isActive,
      // Product包含的设计和宝石信息
      designInfo: product.designInfo,
      stoneInfo: product.stoneInfo,
    };
    
    this.setJewel(jewel);
  }

  // 更新现有珠宝的referProduct
  updateJewelReferProduct(product: AnyProduct): void {
    const currentJewel = this.getJewel();
    if (currentJewel) {
      const updatedJewel: Partial<Jewel> = {
        ...currentJewel,
        referProduct: product,
        // 同步更新Product基类属性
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
        designInfo: product.designInfo || currentJewel.designInfo,
        stoneInfo: product.stoneInfo || currentJewel.stoneInfo,
      };
      
      this.setJewel(updatedJewel);
    } else {
      // 如果没有现有的jewel，则创建新的
      this.setJewelByProduct(product);
    }
  }

  // 设置珠宝对象（新的数据结构）
  setJewel(jewel: Partial<Jewel>): void {
    const app = getApp<IAppOption>();
    if (app) {
      // 保存新结构的jewel对象
      app.globalData.jewel = jewel as Jewel;
      wx.setStorageSync('jewel', jewel);
      
      // 同时更新JewelInfo以保持兼容性
      const currentJewelInfo = app.globalData.jewelInfo || {};
      const updatedJewelInfo: JewelInfo = {
        ...currentJewelInfo,
        ...jewel,
        // 确保关键字段从新的jewel对象中提取
        referProduct: jewel.referProduct || currentJewelInfo.referProduct,
        designInfo: jewel.designInfo || currentJewelInfo.designInfo,
        stoneInfo: jewel.stoneInfo as any || currentJewelInfo.stoneInfo,
      };
      
      app.globalData.jewelInfo = updatedJewelInfo;
      wx.setStorageSync('jewelInfo', updatedJewelInfo);
      console.log('珠宝信息已更新:', updatedJewelInfo);
    }
  }
  
  // 获取珠宝对象
  getJewel(): Jewel | undefined {
    const app = getApp<IAppOption>();
    if (app && app.globalData.jewel) {
      return app.globalData.jewel;
    }
    
    // 如果没有新结构，尝试从旧结构转换
    const jewelInfo = this.getJewelInfo();
    if (!jewelInfo || !jewelInfo.referProduct) return undefined;
    
    // 将JewelInfo转换为Jewel对象（包含Product基类属性）
    const jewel: Jewel = {
      // 基础属性（从Product继承）
      id: jewelInfo.referProduct.id,
      type: jewelInfo.referProduct.type as any,
      boxType: 'image' as any, // 默认值
      image: jewelInfo.referProduct.image,
      price: jewelInfo.referProduct.price ? parseFloat(String(jewelInfo.referProduct.price)) : undefined,
      designInfo: jewelInfo.designInfo,
      stoneInfo: jewelInfo.stoneInfo as any,
      // Jewel特有属性
      referProduct: jewelInfo.referProduct as AnyProduct,
      userId: jewelInfo.userId,
      totalPrice: jewelInfo.totalPrice,
      status: jewelInfo.status as any,
      previewImages: jewelInfo.previewImages,
      designCode: jewelInfo.designCode,
    };
    
    return jewel;
  }
  
  // 更新设计信息
  updateDesignInfo(designInfo: Partial<DesignInfo>): void {
    const currentJewel = this.getJewel();
    if (currentJewel) {
      const updatedJewel: Partial<Jewel> = {
        ...currentJewel,
        designInfo: {
          ...currentJewel.designInfo,
          ...designInfo,
        },
      };
      this.setJewel(updatedJewel);
    }
  }
  
  // 更新宝石信息
  updateStoneInfo(stoneInfo: Partial<StoneInfo>): void {
    const currentJewel = this.getJewel();
    if (currentJewel) {
      const updatedJewel: Partial<Jewel> = {
        ...currentJewel,
        stoneInfo: {
          ...currentJewel.stoneInfo,
          ...stoneInfo,
        },
      };
      this.setJewel(updatedJewel);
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
    const jewel: Partial<Jewel> = {};
    
    // 构建参考产品信息（作为AnyProduct）
    if (pageData.id && pageData.type) {
      jewel.referProduct = {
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
      console.log('构建referProduct:', jewel.referProduct);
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
      
      jewel.designInfo = {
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
      
      console.log('构建designInfo:', jewel.designInfo);
      console.log('designOptions:', designOptions);
      console.log('designNames:', designNames);
    }
    
    // 构建石头信息
    if (pageData.gemInfo) {
      const gem = pageData.gemInfo;
      jewel.stoneInfo = {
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
      jewel.id = product.id;
      jewel.type = product.type;
      jewel.boxType = product.boxType;
      jewel.image = product.image;
      jewel.content = product.content;
      jewel.title = product.title;
      jewel.price = product.price;
      jewel.originalPrice = product.originalPrice;
      jewel.tags = product.tags;
      jewel.sku = product.sku;
      jewel.description = product.description;
    }
    
    console.log('最终构建的jewel:', jewel);
    this.setJewel(jewel);
  }
  

}

// 导出单例实例
export const globalData = GlobalDataManager.getInstance();