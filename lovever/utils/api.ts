// API接口定义
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

import { 
  getStoneShapeOptions, 
  getRingMaterialOptions, 
  getStoneColorOptions, 
  getStoneClarityOptions, 
  getStoneCutOptions,
  getFluorescenceOptions,
  getCrownStyleOptions,
  getRingStyleOptions,
  StoneColor,
  StoneClarity,
  StoneCut,
  StoneFluorescence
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
}

export interface RingOptionsSection {
  id: string;
  title: string;
  type: "icon" | "weight" | "input" | "description";
  options?: RingOptionItem[];
  selected?: string;
}

// 网络请求封装
function request<T>(url: string, method: "GET" | "POST" = "GET", data?: any): Promise<ApiResponse<T>> {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `https://lovever.life/api${url}`, // 替换为实际的API域名
      method,
      data,
      header: {
        "content-type": "application/json",
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data as ApiResponse<T>);
        } else {
          reject(new Error(`请求失败: ${res.statusCode}`));
        }
      },
      fail: (error) => {
        reject(error);
      },
    });
  });
}

// 获取戒指选项配置
export async function getRingOptions(): Promise<RingOptionsSection[]> {
  try {
    const response = await request<RingOptionsSection[]>("/ring/options");
    return response.data;
  } catch (error) {
    console.error("获取戒指选项失败:", error);
    // 如果接口失败，返回默认配置
    return getDefaultRingOptions();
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
      options: stoneShapeOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        iconClass: opt.key === 'circle' ? 'circle' : 
                  opt.key === 'princess' ? 'square' :
                  opt.key === 'cushion' ? 'cushion' :
                  opt.key === 'emerald' ? 'emerald' :
                  opt.key === 'oval' ? 'oval' : 'circle'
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
    {
      id: "stoneColor",
      title: "宝石颜色",
      type: "icon",
      selected: StoneColor.H,
      options: stoneColorOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        iconClass: "color"
      })),
    },
    {
      id: "stoneClarity",
      title: "宝石净度",
      type: "icon", 
      selected: StoneClarity.VS2,
      options: stoneClarityOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        iconClass: "clarity"
      })),
    },
    {
      id: "stoneCut",
      title: "宝石切工",
      type: "icon",
      selected: StoneCut.VERY_GOOD,
      options: stoneCutOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        iconClass: "cut"
      })),
    },
    {
      id: "crownStyle",
      title: "戒冠造型",
      type: "icon",
      selected: "four-prong",
      options: crownStyleOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        image: "/assets/images/cat_stone.svg"
      })),
    },
    {
      id: "crownMaterial",
      title: "戒冠材质",
      type: "icon",
      selected: "14k-white",
      options: ringMaterialOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        karat: opt.value.includes('14k') ? "14" : "18",
        colorClass: opt.value.includes('white') ? "white-gold" :
                   opt.value.includes('yellow') ? "yellow-gold" :
                   opt.value.includes('rose') ? "rose-gold" : "white-gold"
      })),
    },
    {
      id: "ringStyle",
      title: "戒圈造型",
      type: "icon",
      selected: "single-diamond",
      options: ringStyleOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        image: "/assets/images/cat_ring.svg"
      })),
    },
    {
      id: "ringMaterial",
      title: "戒圈材质",
      type: "icon",
      selected: "ring-14k-white",
      options: ringMaterialOptions.map(opt => ({
        id: `ring-${opt.key}`,
        name: opt.label,
        karat: opt.value.includes('14k') ? "14" : "18",
        colorClass: opt.value.includes('white') ? "white-gold" :
                   opt.value.includes('yellow') ? "yellow-gold" :
                   opt.value.includes('rose') ? "rose-gold" : "white-gold"
      })),
    },
    {
      id: "stoneFluorescence",
      title: "宝石荧光",
      type: "icon",
      selected: StoneFluorescence.NONE,
      options: fluorescenceOptions.map(opt => ({
        id: opt.key,
        name: opt.label,
        iconClass: "fluorescence"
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
