// API接口定义
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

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
  return [
    {
      id: "stoneShape",
      title: "主石形状",
      type: "icon",
      selected: "circle",
      options: [
        { id: "circle", name: "圆形", iconClass: "circle" },
        { id: "princess", name: "公主切", iconClass: "square" },
        { id: "cushion", name: "垫形", iconClass: "cushion" },
        { id: "emerald", name: "雷迪恩形", iconClass: "emerald" },
        { id: "oval", name: "椭圆形", iconClass: "oval" },
      ],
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
      id: "crownStyle",
      title: "戒冠造型",
      type: "icon",
      selected: "four-prong",
      options: [
        { id: "four-prong", name: "四爪镶", image: "/assets/images/cat_stone.svg" },
        { id: "six-prong", name: "六爪镶", image: "/assets/images/cat_stone.svg" },
        { id: "classic", name: "经典", image: "/assets/images/cat_stone.svg" },
        { id: "pave", name: "围镶", image: "/assets/images/cat_stone.svg" },
        { id: "unique", name: "奇异", image: "/assets/images/cat_stone.svg" },
      ],
    },
    {
      id: "crownMaterial",
      title: "戒冠材质",
      type: "icon",
      selected: "14k-white",
      options: [
        { id: "14k-white", name: "14k白金", karat: "14", colorClass: "white-gold" },
        { id: "14k-yellow", name: "14k黄金", karat: "14", colorClass: "yellow-gold" },
        { id: "14k-rose", name: "14k玫瑰金", karat: "14", colorClass: "rose-gold" },
        { id: "18k-white", name: "18k白金", karat: "18", colorClass: "white-gold" },
        { id: "18k-yellow", name: "18k黄金", karat: "18", colorClass: "yellow-gold" },
      ],
    },
    {
      id: "ringStyle",
      title: "戒圈造型",
      type: "icon",
      selected: "single-diamond",
      options: [
        { id: "single-diamond", name: "单钻", image: "/assets/images/cat_ring.svg" },
        { id: "french-micro", name: "法式微镶", image: "/assets/images/cat_ring.svg" },
        { id: "tiger-claw", name: "虎爪镶", image: "/assets/images/cat_ring.svg" },
        { id: "nail-set", name: "起钉镶", image: "/assets/images/cat_ring.svg" },
        { id: "knife-single", name: "刀锋单钻", image: "/assets/images/cat_ring.svg" },
      ],
    },
    {
      id: "ringMaterial",
      title: "戒圈材质",
      type: "icon",
      selected: "ring-14k-white",
      options: [
        { id: "ring-14k-white", name: "14k白金", karat: "14", colorClass: "white-gold" },
        { id: "ring-14k-yellow", name: "14k黄金", karat: "14", colorClass: "yellow-gold" },
        { id: "ring-14k-rose", name: "14k玫瑰金", karat: "14", colorClass: "rose-gold" },
        { id: "ring-18k-white", name: "18k白金", karat: "18", colorClass: "white-gold" },
        { id: "ring-18k-yellow", name: "18k黄金", karat: "18", colorClass: "yellow-gold" },
      ],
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
