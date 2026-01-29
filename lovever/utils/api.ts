// API基础URL配置
const API_BASE_URL = "http://127.0.0.1:9901/api";
const OSS_HOST = "https://sting-test2.oss-cn-wulanchabu.aliyuncs.com/aid/lovever";

// API接口定义
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

import {
  getCrownStyleOptions,
  getFluorescenceOptions,
  getRingMaterialOptions,
  getRingStyleOptions,
  getStoneClarityOptions,
  getStoneColorOptions,
  getStoneCutOptions,
  getStoneShapeOptions,
  OptionColor,
} from "./enum";

// 戒指选项接口定义
export interface RingOptionItem {
  id: string;
  name?: string;
  iconClass?: string;
  image?: string;
  karat?: string;
  colorClass?: string;
  label?: string;
  disabled?: boolean; // 是否禁用
  available?: boolean; // 是否可用（接口返回的有效选项）
  color?: string; // 选项颜色状态: OptionColor.DEFAULT(默认) OptionColor.AVAILABLE(有效) OptionColor.SELECTED(选中)
}

export interface RingOptionsSection {
  id: string;
  title: string;
  type: "icon" | "weight" | "input" | "description";
  options?: RingOptionItem[];
  selected?: string;
  page?: number; // 当前页码
  pageSize?: number; // 每页大小
  total?: number; // 总数
  hasMore?: boolean; // 是否有更多
}

// 网络请求封装
function request<T>(url: string, method: "GET" | "POST" = "GET", data?: any): Promise<ApiResponse<T>> {
  return new Promise((resolve, reject) => {
    const fullUrl = `${API_BASE_URL}${url}`;
    console.log(`API请求: ${method} ${fullUrl}`, data);

    wx.request({
      url: fullUrl,
      method,
      data,
      header: {
        "content-type": "application/json",
      },
      success: (res) => {
        console.log(`API响应: ${fullUrl}`, res);
        if (res.statusCode === 200) {
          resolve(res.data as ApiResponse<T>);
        } else {
          reject(new Error(`请求失败: ${res.statusCode}`));
        }
      },
      fail: (error) => {
        console.error(`API失败: ${fullUrl}`, error);
        reject(error);
      },
    });
  });
}

// AI 3D设计过滤选项请求参数
export interface AI3DFilterParams {
  stoneShape?: string;
  stoneWeight?: string;
  crownStyle?: string;
  crownMaterial?: string;
  ringStyle?: string;
  ringMaterial?: string;
  page?: number;
  pageSize?: number;
}

// AI 3D设计过滤选项响应
export interface AI3DFilterResponse {
  filter_options_all: [];
  filter_options_current: [];
  results: [];
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    hasMore: boolean;
  };
}

// 获取戒指选项配置（带过滤参数）
// 返回接口中的有效选项ID集合，用于与默认选项合并
export async function getRingOptionsFromApi(filters?: AI3DFilterParams): Promise<{
  sections: RingOptionsSection[];
  availableOptionIds: Record<string, Set<string>>;
}> {
  try {
    const response = await request<AI3DFilterResponse>("/aid/ai3d_design_filter_options", "GET", filters || {});
    if (response.data && response.data.filter_options_all) {
      const options_avail = response.data.filter_options_current;
      // 提取每个section的有效选项ID
      const availableOptionIds: Record<string, Set<string>> = {};

      for (const key in options_avail) {
        // 转为驼峰格式
        const key2 = key.replace(/_(\w)/g, (_, c) => c.toUpperCase());
        const section = options_avail[key];
        availableOptionIds[key2] = new Set(section);
      }

      return {
        sections: options_avail,
        availableOptionIds,
      };
    }

    return { sections: [], availableOptionIds: {} };
  } catch (error) {
    console.error("获取戒指选项失败:", error);
    return { sections: [], availableOptionIds: {} };
  }
}

// 获取戒指选项配置（合并默认选项和API有效选项）
export async function getRingOptions(
  filters?: AI3DFilterParams,
  currentSelected?: Record<string, string>,
): Promise<RingOptionsSection[]> {
  // 1. 获取默认的全部选项
  const defaultSections = getDefaultRingOptions();

  // 2. 从API获取有效选项
  const { availableOptionIds } = await getRingOptionsFromApi(filters);

  // 3. 合并：默认选项显示全部，API有效选项突出显示
  const mergedSections = defaultSections.map((section) => {
    if (section.options) {
      const availableIds = availableOptionIds[section.id] || new Set<string>();
      const selectedId = currentSelected?.[section.id] || section.selected;

      section.options = section.options.map((option) => {
        // 根据状态设置颜色（使用 OptionColor 常量）
        if (option.id === selectedId) {
          option.color = OptionColor.SELECTED; // 选中
          option.available = true;
          option.disabled = false;
        } else if (availableIds.has(option.id)) {
          option.color = OptionColor.AVAILABLE; // 有效可选
          option.available = true;
          option.disabled = false;
        } else {
          option.color = OptionColor.DEFAULT; // 默认全部
          option.available = false;
          option.disabled = true;
        }
        return option;
      });

      // 更新选中状态
      if (selectedId) {
        section.selected = selectedId;
      }
    }
    return section;
  });

  return mergedSections;
}

// 产品列表请求参数
export interface ProductListParams {
  type?: string; // 产品类型: ring, stone, earring, necklace, bracelet
  page?: number;
  limit?: number; // API使用limit而非pageSize
  filters?: {
    shape?: string;
    colorRange?: { min: number; max: number };
    clarityRange?: { min: number; max: number };
    cutRange?: { min: number; max: number };
    caratRange?: { min: number; max: number };
    priceRange?: { min: number; max: number };
  };
}

// API返回的产品项（snake_case）
export interface ApiProductItem {
  id: number;
  type: string;
  box_type: string;
  sku: string;
  image: string;
  images?: string[];
  content?: string;
  title?: string;
  description?: string;
  price: string;
  original_price?: string;
  currency: string;
  has_heart_icon?: boolean;
  ai_generated?: boolean;
  tags?: string[] | null;
  is_active?: boolean;
  sort_order?: number;
  status?: number;
  design?: number;
  stone?: number;
  design_obj?: any;
  stone_obj?: any;
  create_datetime?: string;
  update_datetime?: string;
}

// 产品列表响应（直接返回结构，非包装在data中）
export interface ProductListApiResponse {
  code: number;
  msg: string;
  page: number;
  limit: number;
  total: number;
  data: ApiProductItem[];
}

// API返回的宝石项（snake_case）
export interface ApiStoneItem {
  id: number;
  certificate?: string;
  certificate_url?: string;
  shape?: string;
  carat?: string;
  color?: string;
  clarity?: string;
  cut?: string;
  polish?: string;
  symmetry?: string;
  fluorescence?: string;
  table?: string;
  pavilion?: string;
  depth?: string;
  girdle?: string;
  dimensions?: string;
  ratio?: string;
  origin?: string;
  treatment?: string;
  description?: string;
  status?: number;
  create_datetime?: string;
  update_datetime?: string;
}

// 宝石列表响应
export interface StoneListApiResponse {
  code: number;
  msg: string;
  page: number;
  limit: number;
  total: number;
  data: ApiStoneItem[];
}

// 转换API stone_obj到前端StoneInfo格式
function transformStoneObj(stoneObj: any): StoneInfo | undefined {
  if (!stoneObj) return undefined;

  return {
    certificate: stoneObj.certificate || "",
    certificateUrl: stoneObj.certificate_url || "",
    shape: stoneObj.shape || "",
    carat: stoneObj.carat || "",
    color: stoneObj.color || "",
    clarity: stoneObj.clarity || "",
    cut: stoneObj.cut || "",
    polish: stoneObj.polish || "",
    symmetry: stoneObj.symmetry || "",
    fluorescence: stoneObj.fluorescence || "",
    table: stoneObj.table || "",
    pavilion: stoneObj.pavilion || "",
    depth: stoneObj.depth || "",
    girdle: stoneObj.girdle || "",
    dimensions: stoneObj.dimensions || "",
    ratio: stoneObj.ratio || "",
    origin: stoneObj.origin || "",
    treatment: stoneObj.treatment || "",
    description: stoneObj.description || "",
  };
}

// 转换API design_obj到前端DesignInfo格式
function transformDesignObj(designObj: any): DesignInfo | undefined {
  if (!designObj) return undefined;

  return {
    stoneShape: designObj.stone_shape || designObj.stoneShape || "",
    stoneWeight: designObj.stone_weight || designObj.stoneWeight || "",
    crownStyle: designObj.crown_style || designObj.crownStyle || "",
    crownMaterial: designObj.crown_material || designObj.crownMaterial || "",
    ringStyle: designObj.ring_style || designObj.ringStyle || "",
    ringMaterial: designObj.ring_material || designObj.ringMaterial || "",
    engraving: designObj.engraving || "",
    description: designObj.description || "",
    selectedSize: designObj.selected_size || designObj.selectedSize || "6",
  };
}

// 转换API产品项到前端格式
function transformApiProduct(item: ApiProductItem): AnyProduct {
  return {
    id: item.id,
    type: item.type as any,
    boxType: item.box_type as any,
    sku: item.sku,
    image: `${OSS_HOST}${item.image}`,
    images: item.images?.map((img) => (img.startsWith("http") ? img : `${OSS_HOST}${img}`)),
    content: item.content,
    title: item.title,
    name: item.title,
    description: item.description,
    price: parseFloat(item.price),
    originalPrice: item.original_price ? parseFloat(item.original_price) : undefined,
    currency: item.currency,
    hasHeartIcon: item.has_heart_icon,
    aiGenerated: item.ai_generated,
    tags: item.tags || [],
    isActive: item.is_active,
    status: item.status,
    sortOrder: item.sort_order,
    createdAt: item.create_datetime,
    updatedAt: item.update_datetime,
    designInfo: transformDesignObj(item.design_obj),
    stoneInfo: transformStoneObj(item.stone_obj),
    designId: item.design,
    stoneId: item.stone,
  } as AnyProduct;
}

// 转换API宝石项到前端格式
function transformApiStone(item: ApiStoneItem): AnyProduct {
  // 使用枚举函数获取中文名称
  const shapeName = getStoneShapeOptions().find((opt) => opt.value === item.shape)?.label || item.shape || "";
  const cutName = getStoneCutOptions().find((opt) => opt.value === item.cut)?.label || item.cut || "";

  const stoneInfo: StoneInfo = {
    certificate: item.certificate || "",
    certificateUrl: item.certificate_url || "",
    shape: item.shape || "",
    carat: item.carat || "",
    color: item.color || "",
    clarity: item.clarity || "",
    cut: item.cut || "",
    polish: item.polish || "",
    symmetry: item.symmetry || "",
    fluorescence: item.fluorescence || "",
    table: item.table || "",
    pavilion: item.pavilion || "",
    depth: item.depth || "",
    girdle: item.girdle || "",
    dimensions: item.dimensions || "",
    ratio: item.ratio || "",
    origin: item.origin || "",
    treatment: item.treatment || "",
    description: item.description || "",
  };

  return {
    id: item.id,
    type: "stone",
    boxType: "image",
    sku: `STONE-${item.id}`,
    image: `${OSS_HOST}/assets/images/stone_001.png`, // 默认宝石图片
    title: `${item.carat || ""} 克拉 ${item.color || ""} 色 ${item.clarity || ""} ${shapeName}钻石`,
    name: `${shapeName}钻石 ${item.carat || ""}克拉`,
    description:
      item.description || `${item.carat}克拉${shapeName}钻石，${item.color}色，${item.clarity}净度，${cutName}切工`,
    price: 0, // API未返回价格，需要后端补充
    currency: "CNY",
    hasHeartIcon: true,
    tags: ["真品", "天然", item.certificate || ""].filter(Boolean),
    stoneInfo: stoneInfo,
    createdAt: item.create_datetime,
    updatedAt: item.update_datetime,
  } as AnyProduct;
}

// 获取产品列表（戒指等）
export async function getProductList(params?: ProductListParams): Promise<AnyProduct[]> {
  try {
    // API直接返回ProductListApiResponse结构，不是包装在ApiResponse中
    const response = await request<ProductListApiResponse>("/aid/ai3d_product_list", "GET", params || {});

    // response.data 就是 ProductListApiResponse
    const apiResponse = response as unknown as ProductListApiResponse;
    console.log("API返回产品列表:", apiResponse.data);
    if (apiResponse && apiResponse.data && apiResponse.data && apiResponse.data.length > 0) {
      return apiResponse.data.map(transformApiProduct);
    }

    return [];
  } catch (error) {
    console.error("获取产品列表失败:", error);
    return [];
  }
}

// 获取宝石列表
export async function getStoneList(params?: ProductListParams): Promise<AnyProduct[]> {
  try {
    // API直接返回StoneListApiResponse结构
    const response = await request<StoneListApiResponse>("/aid/ai3d_stone_list", "GET", params || {});

    // response 就是 StoneListApiResponse
    const apiResponse = response as unknown as StoneListApiResponse;
    console.log("API返回宝石列表:", apiResponse.data);

    if (apiResponse && apiResponse.data && apiResponse.data.length > 0) {
      return apiResponse.data.map(transformApiStone);
    }

    return [];
  } catch (error) {
    console.error("获取宝石列表失败:", error);
    return [];
  }
}

// 默认戒指选项配置（作为fallback）
function getDefaultRingOptions(): RingOptionsSection[] {
  // 使用标准枚举配置
  const stoneShapeOptions = getStoneShapeOptions();
  const ringMaterialOptions = getRingMaterialOptions();
  const stoneColorOptions = getStoneColorOptions();
  const stoneClarityOptions = getStoneClarityOptions();
  const stoneCutOptions = getStoneCutOptions();
  const fluorescenceOptions = getFluorescenceOptions();
  const crownStyleOptions = getCrownStyleOptions();
  const ringStyleOptions = getRingStyleOptions();

  return [
    {
      id: "stoneShape",
      title: "主石形状",
      type: "icon",
      selected: "circle",
      options: stoneShapeOptions.map((opt) => ({
        id: opt.key,
        name: opt.label,
        iconClass:
          opt.key === "circle"
            ? "circle"
            : opt.key === "princess"
              ? "square"
              : opt.key === "cushion"
                ? "cushion"
                : opt.key === "emerald"
                  ? "emerald"
                  : opt.key === "oval"
                    ? "oval"
                    : "circle",
      })),
    },
    {
      id: "stoneWeight",
      title: "主石重量",
      type: "weight",
      selected: "1to15",
      options: [
        { id: "below05", label: "0.5 ct以下" },
        { id: "05to1", label: "0.5~1 ct" },
        { id: "1to15", label: "1~1.5 ct" },
        { id: "15to2", label: "1.5~2 ct" },
      ],
    },
    // {
    //   id: "stoneColor",
    //   title: "宝石颜色",
    //   type: "icon",
    //   selected: StoneColor.H,
    //   options: stoneColorOptions.map(opt => ({
    //     id: opt.key,
    //     name: opt.label,
    //     iconClass: "color"
    //   })),
    // },
    // {
    //   id: "stoneClarity",
    //   title: "宝石净度",
    //   type: "icon",
    //   selected: StoneClarity.VS2,
    //   options: stoneClarityOptions.map(opt => ({
    //     id: opt.key,
    //     name: opt.label,
    //     iconClass: "clarity"
    //   })),
    // },
    // {
    //   id: "stoneCut",
    //   title: "宝石切工",
    //   type: "icon",
    //   selected: StoneCut.VERY_GOOD,
    //   options: stoneCutOptions.map(opt => ({
    //     id: opt.key,
    //     name: opt.label,
    //     iconClass: "cut"
    //   })),
    // },
    // {
    //   id: "stoneFluorescence",
    //   title: "宝石荧光",
    //   type: "icon",
    //   selected: StoneFluorescence.NONE,
    //   options: fluorescenceOptions.map(opt => ({
    //     id: opt.key,
    //     name: opt.label,
    //     iconClass: "fluorescence"
    //   })),
    // },
    {
      id: "crownStyle",
      title: "戒冠造型",
      type: "icon",
      selected: "four-prong",
      options: crownStyleOptions.map((opt) => ({
        id: opt.key,
        name: opt.label,
        image: "/assets/images/cat_stone.svg",
      })),
    },
    {
      id: "crownMaterial",
      title: "戒冠材质",
      type: "icon",
      selected: "14k-white",
      options: ringMaterialOptions.map((opt) => ({
        id: opt.key,
        name: opt.label,
        karat: opt.value.includes("14k") ? "14" : "18",
        colorClass: opt.value.includes("white")
          ? "white-gold"
          : opt.value.includes("yellow")
            ? "yellow-gold"
            : opt.value.includes("rose")
              ? "rose-gold"
              : "white-gold",
      })),
    },
    {
      id: "ringStyle",
      title: "戒圈造型",
      type: "icon",
      selected: "single-diamond",
      options: ringStyleOptions.map((opt) => ({
        id: opt.key,
        name: opt.label,
        image: "/assets/images/cat_ring.svg",
      })),
    },
    {
      id: "ringMaterial",
      title: "戒圈材质",
      type: "icon",
      selected: "ring-14k-white",
      options: ringMaterialOptions.map((opt) => ({
        id: `ring-${opt.key}`,
        name: opt.label,
        karat: opt.value.includes("14k") ? "14" : "18",
        colorClass: opt.value.includes("white")
          ? "white-gold"
          : opt.value.includes("yellow")
            ? "yellow-gold"
            : opt.value.includes("rose")
              ? "rose-gold"
              : "white-gold",
      })),
    },
    {
      id: "engraving",
      title: "刻字",
      type: "input",
    },
    {
      id: "description",
      title: "戒指描述",
      type: "description",
    },
  ];
}
