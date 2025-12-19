// 产品数据Mock接口
export interface Product {
  id: number;
  type: "ring" | "stone";
  boxType: "image" | "text";
  image?: string;
  content?: string;
  title?: string;
  price?: number;
  hasHeartIcon?: boolean;
  aiGenerated?: boolean;
}
// 生成1000~100000之间的随机数
function generateRandomPrice(): number {
  return Math.floor(Math.random() * (100000 - 1000 + 1)) + 1000;
}

// 扩展Product接口
export interface StoneProduct extends Product {
  type: "stone";
  image: string;
  title: string;
  price: number;
  tags?: string[];
  color?: string;
  clarity?: string;
  cut?: string;
  sku?: string;
  description?: string;
  details?: StoneDetail[];
}

export interface StoneDetail {
  name: string;
  value: string;
  highlighted?: boolean;
  clickable?: boolean;
}

export interface ImageProduct extends Product {
  type: "ring";
  boxType: "image";
  image: string;
  hasHeartIcon?: boolean;
}

export interface TextProduct extends Product {
  type: "ring";
  boxType: "text";
  content: string;
  aiGenerated?: boolean;
}

export type AnyProduct = StoneProduct | ImageProduct | TextProduct;

const productsAll: AnyProduct[] = [
  {
    id: 1,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 3.png",
    hasHeartIcon: true,
  },
  {
    id: 2,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
  },
  {
    id: 3,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 8.png",
    hasHeartIcon: true,
  },
  {
    id: 4,
    type: "ring",
    boxType: "text",
    content: "镶嵌密镶钻石的经典教堂式订婚戒指，表达爱意的完美之选，饰有精致优雅的四爪镶嵌，尽显高贵气质。",
    aiGenerated: true,
  },
  {
    id: 5,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
  },
  {
    id: 6,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 8.png",
    hasHeartIcon: true,
  },
  {
    id: 7,
    type: "ring",
    boxType: "text",
    content:
      "教堂式小巧密镶订婚戒指，饰以四爪镶嵌标志性戒托，镶嵌密镶钻石的经典教堂式订婚戒指，表达爱意的完美之选，饰有精致优雅的四爪镶嵌，尽显高贵气质。教堂式小巧密镶订婚戒指，饰以四爪镶嵌标志性戒托。",
    aiGenerated: true,
  },
  {
    id: 8,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
  },
  {
    id: 9,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 8.png",
    hasHeartIcon: true,
  },
  {
    id: 10,
    type: "ring",
    boxType: "image",
    image: "../../assets/images/image 9.png",
    hasHeartIcon: true,
  },
];
for (let i = 0; i < 10; i++) {
  const item: StoneProduct = {
    id: i + 100,
    type: "stone",
    boxType: "image",
    image: "../../assets/images/stone_001.png",
    title: "GL 1.00 克拉 H-SL1 极佳切工公主方形钻石",
    price: generateRandomPrice(),
    tags: ['真品', '稀有', '天然'],
    color: 'H Color',
    clarity: 'VS2 Clarity',
    cut: 'Very Good Cut',
    sku: '26980940',
    description: '这颗1.01克拉的公主方形钻石，颜色为H色，净度为VS2，比例极佳，并附有IGI钻石鉴定证书。',
    details: [
      { name: '证书', value: '查看证书', highlighted: true, clickable: true },
      { name: '形状', value: '公主切', highlighted: false },
      { name: '克拉', value: '1.01', highlighted: true },
      { name: '颜色', value: 'H', highlighted: false },
      { name: '净度', value: 'VS2', highlighted: true },
      { name: '切工', value: 'Very Good', highlighted: false },
      { name: '抛光', value: 'Excellent', highlighted: true },
      { name: '对称', value: 'Excellent', highlighted: false },
      { name: '荧光', value: '无', highlighted: true },
      { name: '台面', value: '71.0', highlighted: false },
      { name: '底小面', value: '尖', highlighted: true },
      { name: '深度', value: '78.0', highlighted: false },
      { name: '腰棱', value: '刻面稍厚到厚', highlighted: true },
      { name: '长/宽', value: '5.13x5.13x4 mm', highlighted: false },
      { name: '长/宽比', value: '1.00', highlighted: true }
    ]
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
  return product && product.type === "stone" ? product as StoneProduct : undefined;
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
