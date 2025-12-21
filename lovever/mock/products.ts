// 产品数据Mock接口
import { ProductType, BoxType } from "../utils/enum";

// 生成1000~100000之间的随机数
function generateRandomPrice(): number {
  return Math.floor(Math.random() * (100000 - 1000 + 1)) + 1000;
}

// 接口定义已移至 typings/domain/index.d.ts

// 基础设计信息
const defaultDesignInfo: DesignInfo = {
  stoneShape: "椭圆形",
  stoneWeight: "1.0",
  crownStyle: "四爪镶嵌",
  crownMaterial: "18K白金",
  ringStyle: "经典",
  ringMaterial: "18K白金",
  selectedSize: "14",
  description: "经典四爪镶嵌",
};

// 基础宝石信息
const defaultStoneInfo: StoneInfo = {
  certificate: "IGI",
  certificateUrl: "#",
  shape: "圆形",
  carat: "1.0",
  color: "H",
  clarity: "VS2",
  cut: "Very Good",
  polish: "Excellent",
  symmetry: "Excellent",
  fluorescence: "无",
  table: "57.0",
  pavilion: "43.0",
  depth: "62.5",
  girdle: "中等",
  dimensions: "6.5x6.5x4.0",
  ratio: "1.00",
  origin: "天然",
  treatment: "无",
};

const productsAll: AnyProduct[] = [
  {
    id: 1,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 3.png",
    hasHeartIcon: true,
    sku: "S08W14H01W14B",
    price: 28800,
    originalPrice: 32000,
    currency: "CNY",
    tags: ["热销", "经典"],
    designInfo: { ...defaultDesignInfo, ringStyle: "教堂式" },
    stoneInfo: { ...defaultStoneInfo, carat: "1.2", color: "G" },
  },
  {
    id: 2,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
    sku: "S08W14H02W14B",
    price: 25800,
    originalPrice: 28000,
    currency: "CNY",
    tags: ["简约", "四爪"],
    designInfo: { ...defaultDesignInfo, ringStyle: "经典四爪" },
    stoneInfo: { ...defaultStoneInfo, carat: "1.0", shape: "公主方形" },
  },
  {
    id: 3,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 8.png",
    hasHeartIcon: true,
    sku: "S08W14H03W14B",
    price: 35800,
    originalPrice: 38000,
    currency: "CNY",
    tags: ["六爪", "经典"],
    designInfo: { ...defaultDesignInfo, ringStyle: "六爪镶嵌" },
    stoneInfo: { ...defaultStoneInfo, carat: "1.5", clarity: "VVS1" },
  },
  {
    id: 4,
    type: ProductType.RING,
    boxType: BoxType.TEXT,
    content: "镶嵌密镶钻石的经典教堂式订婚戒指，表达爱意的完美之选，饰有精致优雅的四爪镶嵌，尽显高贵气质。",
    aiGenerated: true,
    sku: "S08W14H04W14B",
    price: 32000,
    originalPrice: 35000,
    currency: "CNY",
    tags: ["AI生成", "密镶"],
    designInfo: { ...defaultDesignInfo, ringStyle: "密镶教堂式", engraving: "永恒的爱" },
    stoneInfo: { ...defaultStoneInfo, carat: "1.1", cut: "Excellent" },
  },
  {
    id: 5,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
    sku: "S08W14H05W14B",
    price: 22800,
    originalPrice: 25000,
    currency: "CNY",
    tags: ["复古", "经典"],
    designInfo: { ...defaultDesignInfo, ringStyle: "复古" },
    stoneInfo: { ...defaultStoneInfo, carat: "0.8", color: "F" },
  },
  {
    id: 6,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 8.png",
    hasHeartIcon: true,
    sku: "S08W14H06W14B",
    price: 30800,
    originalPrice: 33000,
    currency: "CNY",
    tags: ["现代", "简约"],
    designInfo: { ...defaultDesignInfo, ringStyle: "现代简约" },
    stoneInfo: { ...defaultStoneInfo, carat: "1.3", shape: "椭圆形" },
  },
  {
    id: 7,
    type: ProductType.RING,
    boxType: BoxType.TEXT,
    content:
      "教堂式小巧密镶订婚戒指，饰以四爪镶嵌标志性戒托，镶嵌密镶钻石的经典教堂式订婚戒指，表达爱意的完美之选，饰有精致优雅的四爪镶嵌，尽显高贵气质。教堂式小巧密镶订婚戒指，饰以四爪镶嵌标志性戒托。",
    aiGenerated: true,
    sku: "S08W14H07W14B",
    price: 26800,
    originalPrice: 29000,
    currency: "CNY",
    tags: ["小巧", "铂金"],
    designInfo: { ...defaultDesignInfo, ringStyle: "密镶小巧", crownMaterial: "铂金" },
    stoneInfo: { ...defaultStoneInfo, carat: "0.9", fluorescence: "弱" },
  },
  {
    id: 8,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
    sku: "S08W14H08W14B",
    price: 48800,
    originalPrice: 52000,
    currency: "CNY",
    tags: ["单钻", "奢华"],
    designInfo: { ...defaultDesignInfo, ringStyle: "单钻" },
    stoneInfo: { ...defaultStoneInfo, carat: "2.0", clarity: "VVS2" },
  },
  {
    id: 9,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 8.png",
    hasHeartIcon: true,
    sku: "S08W14H09W14B",
    price: 32800,
    originalPrice: 35000,
    currency: "CNY",
    tags: ["永恒", "经典"],
    designInfo: { ...defaultDesignInfo, ringStyle: "永恒" },
    stoneInfo: { ...defaultStoneInfo, carat: "1.0", color: "D" },
  },
  {
    id: 10,
    type: ProductType.RING,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
    sku: "S08W14H10W14B",
    price: 42800,
    originalPrice: 45000,
    currency: "CNY",
    tags: ["皇家", "复古"],
    designInfo: { ...defaultDesignInfo, ringStyle: "复古皇家" },
    stoneInfo: { ...defaultStoneInfo, carat: "1.8", shape: "枕形" },
  },
];
for (let i = 0; i < 10; i++) {
  const carat = (1.0 + i * 0.1).toFixed(2);
  const shapes = ["圆形", "公主方形", "椭圆形", "梨形", "枕形", "雷地恩形", "马眼形", "心形", "阿斯切形", "祖母绿形"];
  const colors = ["D", "E", "F", "G", "H", "I", "J"];
  const clarities = ["IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"];
  const cuts = ["Excellent", "Very Good", "Good", "Fair", "Poor"];

  const stoneInfo: StoneInfo = {
    certificate: "IGI",
    certificateUrl: "#",
    shape: shapes[i % shapes.length],
    carat: carat,
    color: colors[i % colors.length],
    clarity: clarities[i % clarities.length],
    cut: cuts[i % cuts.length],
    polish: "Excellent",
    symmetry: "Excellent",
    fluorescence: i % 3 === 0 ? "无" : "弱",
    table: (55 + i * 2).toString(),
    pavilion: (43 - i).toString(),
    depth: (60 + i * 0.5).toFixed(1),
    girdle: "中等",
    dimensions: `${6.5 + i * 0.2}x${6.5 + i * 0.2}x${4.0 + i * 0.1}`,
    ratio: "1.00",
    origin: "天然",
    treatment: "无",
  };

  const item: StoneProduct = {
    id: i + 100,
    type: ProductType.STONE,
    boxType: BoxType.IMAGE,
    image: "../../assets/images/stone_001.png",
    title: `GL ${carat} 克拉 ${stoneInfo.color}-${stoneInfo.clarity} ${stoneInfo.cut}切工${stoneInfo.shape}钻石`,
    price: generateRandomPrice(),
    originalPrice: Math.floor(generateRandomPrice() * 1.2),
    currency: "CNY",
    sku: "STONE" + String(1000 + i),
    tags: ["真品", "稀有", "天然", "IGI证书"],
    color: stoneInfo.color + " Color",
    clarity: stoneInfo.clarity + " Clarity",
    cut: stoneInfo.cut + " Cut",
    description: `这颗${carat}克拉的${stoneInfo.shape}钻石，颜色为${stoneInfo.color}色，净度为${stoneInfo.clarity}，${stoneInfo.cut}切工，比例极佳，并附有IGI钻石鉴定证书。`,
    // 添加新的数据结构
    designInfo: defaultDesignInfo, // 石头产品也可以有默认设计信息
    stoneInfo: stoneInfo,
    details: [
      { name: "证书", value: "查看证书", highlighted: true, clickable: true },
      { name: "形状", value: stoneInfo.shape, highlighted: false },
      { name: "克拉", value: stoneInfo.carat, highlighted: true },
      { name: "颜色", value: stoneInfo.color, highlighted: false },
      { name: "净度", value: stoneInfo.clarity, highlighted: true },
      { name: "切工", value: stoneInfo.cut, highlighted: false },
      { name: "抛光", value: stoneInfo.polish, highlighted: true },
      { name: "对称", value: stoneInfo.symmetry, highlighted: false },
      { name: "荧光", value: stoneInfo.fluorescence, highlighted: true },
      { name: "台面", value: stoneInfo.table, highlighted: false },
      { name: "底小面", value: stoneInfo.pavilion, highlighted: true },
      { name: "深度", value: stoneInfo.depth, highlighted: false },
      { name: "腰棱", value: stoneInfo.girdle, highlighted: true },
      { name: "长/宽", value: stoneInfo.dimensions, highlighted: false },
      { name: "长/宽比", value: stoneInfo.ratio, highlighted: true },
    ],
  };
  productsAll.push(item);
}

// 获取产品列表Mock数据
export function getProductsMock(type: string | string[]): AnyProduct[] {
  console.log("getProductsMock", type);
  if (!type) {
    return productsAll;
  }
  if (Array.isArray(type)) {
    return productsAll.filter((item) => type.includes(item.type));
  }
  return productsAll.filter((item) => item.type == type);
}

export function getMockProduct(id: number) {
  return productsAll.find((item) => item.id == id);
}

export function getStoneProduct(id: number): StoneProduct | undefined {
  const product = productsAll.find((item) => item.id == id);
  return product && product.type === "stone" ? (product as StoneProduct) : undefined;
}

// 模拟异步加载产品数据
export function loadProductsAsync(type: string | string[]): Promise<AnyProduct[]> {
  return new Promise((resolve) => {
    // 模拟网络延迟
    setTimeout(() => {
      const products = getProductsMock(type);
      resolve(products);
    }, 100);
  });
}
