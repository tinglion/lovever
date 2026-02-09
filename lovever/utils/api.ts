// API基础URL配置
// const API_BASE_URL = "http://127.0.0.1:9902/api";
const API_BASE_URL = "http://192.168.31.94:9902/api";
// const API_BASE_URL = "http://192.168.110.12:9902/api";
// const API_BASE_URL = "http://10.59.60.30:9902/api";
// const API_BASE_URL = "http://8.130.50.197:9902/api";

export const OSS_HOST = "https://sting-test2.oss-cn-wulanchabu.aliyuncs.com/aid/lovever";

// API接口定义
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

import { getToken, logout, setToken } from "./auth";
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

// ============ 用户认证相关 API ============

import { LoginResponse, UserInfo } from "./auth";

/**
 * 刷新token的锁，防止并发刷新
 */
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

/**
 * 添加订阅者
 */
function subscribeTokenRefresh(callback: (token: string) => void) {
  refreshSubscribers.push(callback);
}

/**
 * 通知订阅者token已刷新
 */
function onTokenRefreshed(token: string) {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
}

/**
 * 刷新token
 */
async function refreshAuthToken(): Promise<string> {
  try {
    const response = await request<{
      token: string;
      expiresIn: number;
      userInfo: UserInfo;
    }>("/aid/user/refresh_token", "POST");

    if (response.code === 0 || response.code === 2000) {
      const { token, expiresIn } = response.data;
      setToken(token, expiresIn);
      return token;
    }
    throw new Error(response.message || "刷新token失败");
  } catch (error) {
    console.error("刷新token失败:", error);
    logout();
    throw error;
  }
}

/**
 * 网络请求封装
 * @param url - 请求URL
 * @param method - 请求方法
 * @param data - 请求数据
 * @param skipAuth - 是否跳过鉴权（默认false）
 */
function request<T>(
  url: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  data?: any,
  skipAuth: boolean = false,
): Promise<ApiResponse<T>> {
  return new Promise((resolve, reject) => {
    const fullUrl = `${API_BASE_URL}${url}`;
    console.log(`API请求: ${method} ${fullUrl}`, data);

    // 获取token
    const token = getToken();

    const header: any = {
      "content-type": "application/json",
    };

    // 如果需要鉴权且token存在，添加Authorization头
    if (!skipAuth && token) {
      header["Authorization"] = `JWT ${token}`;
    }

    wx.request({
      url: fullUrl,
      method: method as any,
      data,
      header,
      success: async (res) => {
        console.log(`API响应: ${fullUrl}`, res);

        // 处理401未授权错误
        if (res.statusCode === 401) {
          if (isRefreshing) {
            // 如果正在刷新token，将请求加入队列
            return new Promise<void>((resolveRefresh) => {
              subscribeTokenRefresh((newToken) => {
                header["Authorization"] = `JWT ${newToken}`;
                // 重新发起请求
                wx.request({
                  url: fullUrl,
                  method: method as any,
                  data,
                  header,
                  success: (retryRes) => {
                    if (retryRes.statusCode === 200) {
                      resolve(retryRes.data as ApiResponse<T>);
                    } else {
                      reject(new Error(`请求失败: ${retryRes.statusCode}`));
                    }
                  },
                  fail: (error) => {
                    reject(error);
                  },
                });
                resolveRefresh();
              });
            });
          }

          // 开始刷新token
          isRefreshing = true;
          try {
            const newToken = await refreshAuthToken();
            isRefreshing = false;
            onTokenRefreshed(newToken);

            // 使用新token重新发起请求
            header["Authorization"] = `JWT ${newToken}`;
            wx.request({
              url: fullUrl,
              method: method as any,
              data,
              header,
              success: (retryRes) => {
                if (retryRes.statusCode === 200) {
                  resolve(retryRes.data as ApiResponse<T>);
                } else {
                  reject(new Error(`请求失败: ${retryRes.statusCode}`));
                }
              },
              fail: (error) => {
                reject(error);
              },
            });
          } catch (refreshError) {
            isRefreshing = false;
            reject(refreshError);
            return;
          }
        } else if (res.statusCode === 200) {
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

/**
 * 微信登录
 * @param code - 微信登录code
 * @returns Promise<LoginResponse>
 */
export async function loginWithCode(
  code: string,
  profileData?: { nickName?: string; avatarUrl?: string },
): Promise<LoginResponse> {
  try {
    const postData: any = { code };
    if (profileData && profileData.nickName) {
      postData.nickName = profileData.nickName;
    }
    if (profileData && profileData.avatarUrl) {
      postData.avatarUrl = profileData.avatarUrl;
    }

    const response = await request<{
      token: string;
      expiresIn: number;
      userInfo: UserInfo;
    }>("/aid/user/wx_login", "POST", postData, true); // 登录接口不需要鉴权

    return {
      code: response.code,
      message: response.message,
      data: response.data,
    };
  } catch (error) {
    console.error("微信登录失败:", error);
    throw error;
  }
}

/**
 * 刷新token
 * @returns Promise<LoginResponse>
 */
export async function refreshToken(): Promise<LoginResponse> {
  try {
    const response = await request<{
      token: string;
      expiresIn: number;
      userInfo: UserInfo;
    }>("/user/refresh_token", "POST");

    return {
      code: response.code,
      message: response.message,
      data: response.data,
    };
  } catch (error) {
    console.error("刷新token失败:", error);
    throw error;
  }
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
  pagination: {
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
  results?: any[];
}> {
  try {
    let snakeCaseFilters: any = undefined;

    // 将驼峰格式转换为下划线格式，以匹配API要求
    if (filters) {
      const camelToSnakeMap: Record<string, string> = {
        stoneShape: "stone_shape",
        stoneWeight: "stone_weight",
        crownStyle: "crown_style",
        crownMaterial: "crown_material",
        ringStyle: "ring_style",
        ringMaterial: "ring_material",
        pageSize: "page_size",
      };
      snakeCaseFilters = {};
      for (const key in filters) {
        const snakeKey = camelToSnakeMap[key] || key;
        // 只添加非undefined的参数
        if ((filters as any)[key] !== undefined) {
          snakeCaseFilters[snakeKey] = (filters as any)[key];
        }
      }
    }

    const response = await request<AI3DFilterResponse>("/aid/ai3d_design_filter_options", "GET", snakeCaseFilters);
    if (response.data && response.data.filter_options_all) {
      const options_avail = response.data.filter_options_current;
      // 提取每个section的有效选项ID
      const availableOptionIds: Record<string, Set<string>> = {};

      for (const key in options_avail) {
        // 保持下划线格式，不转换为驼峰
        availableOptionIds[key] = new Set(options_avail[key]);
      }

      return {
        sections: options_avail,
        availableOptionIds,
        results: response.data.results,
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
): Promise<{
  sections: RingOptionsSection[];
  firstResult?: any;
}> {
  // 1. 获取默认的全部选项
  const defaultSections = getDefaultRingOptions();

  // 2. 从API获取有效选项
  const { availableOptionIds, results } = await getRingOptionsFromApi(filters);

  // 用第一个结果更新jewelInfo信息
  const firstResult = results && results.length > 0 ? results[0] : undefined;

  // 建立驼峰到下划线的映射
  const camelToSnakeMap: Record<string, string> = {
    stoneShape: "stone_shape",
    stoneWeight: "stone_weight",
    stoneColor: "stone_color",
    stoneClarity: "stone_clarity",
    stoneCut: "stone_cut",
    stoneFluorescence: "stone_fluorescence",
    crownStyle: "crown_style",
    crownMaterial: "crown_material",
    ringStyle: "ring_style",
    ringMaterial: "ring_material",
  };

  // 3. 合并：默认选项显示全部，API有效选项突出显示
  const mergedSections = defaultSections.map((section) => {
    if (section.options) {
      // 使用下划线格式的key从API结果中获取可用选项
      const snakeKey = camelToSnakeMap[section.id] || section.id;
      const availableIds = availableOptionIds[snakeKey] || new Set<string>();
      let selectedId = section.selected;
      if (currentSelected) {
        selectedId = currentSelected[section.id];
      }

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

  return {
    sections: mergedSections,
    firstResult,
  };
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
  price: number;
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
    price: stoneObj.price || null,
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
  let images: string[] = [];
  if (item.images && item.images.length > 0) {
    images = item.images.map((img) => (img.startsWith("http") ? img : `${OSS_HOST}${img}`));
  }
  return {
    id: item.id,
    type: item.type as any,
    boxType: item.box_type as any,
    sku: item.sku,
    image: `${OSS_HOST}${item.image}`,
    images: images,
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
  let shapeName = item.shape || "";
  const stoneShapeOption = getStoneShapeOptions().find((opt) => opt.value === item.shape);
  if (stoneShapeOption) {
    shapeName = stoneShapeOption.label;
  }

  let cutName = item.cut || "";
  const cutOption = getStoneCutOptions().find((opt) => opt.value === item.cut);
  if (cutOption) {
    cutName = cutOption.label;
  }

  const stoneInfo: StoneInfo = {
    certificate: item.certificate || "",
    certificateUrl: item.certificate_url || "",
    price: item.price,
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
    price: item.price,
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
        iconClass: opt.key === "circle" ? "round" : opt.key,
      })),
    },
    {
      id: "stoneWeight",
      title: "主石重量",
      type: "weight",
      selected: "1to15",
      options: [
        { id: "below0.5", label: "0.5 ct以下" },
        { id: "0.5to1", label: "0.5~1 ct" },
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
        image: OSS_HOST + "/assets/images/crownStyle/" + opt.key + ".svg",
      })),
    },
    {
      id: "crownMaterial",
      title: "戒冠材质",
      type: "icon",
      selected: "gold_14k_white",
      options: ringMaterialOptions.map((opt) => ({
        id: `gold_${opt.key}`,
        name: opt.label,
        karat: opt.value.includes("14k") ? "14" : "18",
        colorClass: opt.value.includes("white")
          ? "white_gold"
          : opt.value.includes("yellow")
            ? "yellow_gold"
            : opt.value.includes("rose")
              ? "rose_gold"
              : "white_gold",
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
        image: OSS_HOST + "/assets/images/ringStyle/" + opt.key + ".svg",
      })),
    },
    {
      id: "ringMaterial",
      title: "戒圈材质",
      type: "icon",
      selected: "gold_14k_white",
      options: ringMaterialOptions.map((opt) => ({
        id: `gold_${opt.key}`,
        name: opt.label,
        karat: opt.value.includes("14k") ? "14" : "18",
        colorClass: opt.value.includes("white")
          ? "white_gold"
          : opt.value.includes("yellow")
            ? "yellow_gold"
            : opt.value.includes("rose")
              ? "rose_gold"
              : "white_gold",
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

/**
 * 更新用户资料
 * @param userInfo - 用户信息（包含userId等字段）
 * @returns Promise<ApiResponse<UserInfo>>
 */
export async function updateUserProfile(
  userInfo: Partial<UserInfo> & { userId?: string | number },
): Promise<ApiResponse<UserInfo>> {
  try {
    const response = await request<UserInfo>("/aid/user/profile", "POST", userInfo);
    return response;
  } catch (error) {
    console.error("更新用户资料失败:", error);
    throw error;
  }
}

/**
 * 绑定手机号
 * @param encryptedData - 加密数据
 * @param iv - 初始向量
 * @returns Promise<ApiResponse<any>>
 */
export async function bindPhoneNumber(encryptedData: string, iv: string): Promise<ApiResponse<any>> {
  try {
    const response = await request<any>("/aid/user/bind_phone", "POST", {
      encryptedData,
      iv,
    });
    return response;
  } catch (error) {
    console.error("绑定手机号失败:", error);
    throw error;
  }
}

/**
 * 获取用户信息
 * @returns Promise<ApiResponse<UserInfo>>
 */
export async function getUserInfo(): Promise<ApiResponse<UserInfo>> {
  try {
    const response = await request<UserInfo>("/aid/user/info", "GET");
    return response;
  } catch (error) {
    console.error("获取用户信息失败:", error);
    throw error;
  }
}

/**
 * 地址接口定义
 */
export interface Address {
  id?: number | string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  provinceCode?: string; // 省份代码
  cityCode?: string; // 城市代码
  districtCode?: string; // 区县代码
  detail: string;
  region?: string[];
  address?: string; // 完整地址（后端返回）
  isDefault: boolean;
  user?: number | string;
  userId?: number | string;
  translateX?: number; // 前端UI用
}

/**
 * 获取用户地址列表
 * @param userId - 用户ID
 * @returns Promise<ApiResponse<Address[]>>
 */
export async function getAddressList(userId: number | string): Promise<ApiResponse<Address[]>> {
  try {
    const response = await request<Address[]>(`/aid/user_address/`, "GET");
    return response;
  } catch (error) {
    console.error("获取地址列表失败:", error);
    throw error;
  }
}

/**
 * 获取单个地址详情
 * @param addressId - 地址ID
 * @param userId - 用户ID
 * @returns Promise<ApiResponse<Address>>
 */
export async function getAddressDetail(
  addressId: number | string,
  userId: number | string,
): Promise<ApiResponse<Address>> {
  try {
    const response = await request<Address>(`/aid/user_address/${addressId}/?userId=${userId}`, "GET");
    return response;
  } catch (error) {
    console.error("获取地址详情失败:", error);
    throw error;
  }
}

/**
 * 添加地址
 * @param address - 地址信息
 * @returns Promise<ApiResponse<Address>>
 */
export async function addAddress(address: Address): Promise<ApiResponse<Address>> {
  try {
    const response = await request<Address>("/aid/user_address/", "POST", address);
    return response;
  } catch (error) {
    console.error("添加地址失败:", error);
    throw error;
  }
}

/**
 * 更新地址
 * @param addressId - 地址ID
 * @param address - 地址信息
 * @returns Promise<ApiResponse<Address>>
 */
export async function updateAddress(
  addressId: number | string,
  address: Partial<Address>,
): Promise<ApiResponse<Address>> {
  try {
    const response = await request<Address>(`/aid/user_address/${addressId}/`, "PUT", address);
    return response;
  } catch (error) {
    console.error("更新地址失败:", error);
    throw error;
  }
}

/**
 * 删除地址
 * @param addressId - 地址ID
 * @param userId - 用户ID
 * @returns Promise<ApiResponse<any>>
 */
export async function deleteAddress(addressId: number | string, userId: number | string): Promise<ApiResponse<any>> {
  try {
    const response = await request<any>(`/aid/user_address/${addressId}/?userId=${userId}`, "DELETE");
    return response;
  } catch (error) {
    console.error("删除地址失败:", error);
    throw error;
  }
}

/**
 * 设置默认地址
 * @param addressId - 地址ID
 * @param userId - 用户ID
 * @returns Promise<ApiResponse<Address>>
 */
export async function setDefaultAddress(
  addressId: number | string,
  userId: number | string,
): Promise<ApiResponse<Address>> {
  try {
    const response = await request<Address>(`/aid/user_address/${addressId}/set_default/?userId=${userId}`, "POST");
    return response;
  } catch (error) {
    console.error("设置默认地址失败:", error);
    throw error;
  }
}

// 地区接口定义（与后端统一数据结构）
export interface AreaItem {
  id: number;
  name: string;
  code: string;
  level: number;
  pinyin: string;
  initials: string;
  enable: boolean;
  pcode?: string;
  hasChild?: boolean;
}

/**
 * 获取地区列表
 * @param pcode - 父级地区编码，不传则获取省级列表
 * @returns Promise<ApiResponse<AreaItem[]>>
 */
export async function getAreaList(pcode?: string): Promise<ApiResponse<AreaItem[]>> {
  try {
    const params = pcode ? { pcode } : {};
    const response = await request<AreaItem[]>("/aid/info/area", "GET", params);
    return response;
  } catch (error) {
    console.error("获取地区列表失败:", error);
    throw error;
  }
}
