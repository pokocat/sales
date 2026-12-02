// 商品数据生成工具 - 根据项目生成完整的商品数据
import { projectMarketData, type Project } from './projectData';
import type { SupplyLifecycleStatus } from '@aiopc/supply-domain';

// 商品接口（与MiniAgentPurchase保持一致）
export interface PurchaseProduct {
  id: string;
  supplierId: string;
  quoteConfigId: string;
  name: string;
  supplier: string;
  image: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  stock: number;
  presaleStock: number;
  sales: number;
  monthSales: number;
  rating: number;
  reviews: number;
  category: string;
  productType: string;
  tags: string[];
  aiScore: number;
  shareUsers: number;
  status: 'active';
  supplyMethod: string; // 主要进货形式
  supplyMethods: string[]; // 支持的多个进货形式（3-4个）
  supplyStatus?: string;
  userStatus?: 'none' | 'in_cart' | 'listing' | 'favorited' | 'purchased';
  sku?: string; // 商品货号
  
  // 项目关联
  projectId: string;
  projectName: string;
  
  // S2B2C价格体系
  bulkPrice: number;
  dropshipPrice: number;
  freightFee?: number; // 系统预配置的单批运费
  lotTrackingEnabled?: boolean; // 商品是否启用生产批号/效期追踪
  commission: number;       // CPS佣金
  commissionRate: number;   // CPS佣金率
  minBulkQty: number;
  priceSteps?: {
    qty: number;
    price: number;
  }[];
  
  // 库存数据
  myStock: number;
  lowStockAlert: number;
  purchaseDate?: string;
  onShelf: boolean;
  
  // 官方收单渠道
  officialChannels: string[];
  settlementType: 'official' | 'direct' | 'both';
  
  // CPS联盟平台
  cpsChannels: string[]; // 支持的CPS平台列表

  // 商品形态
  productFormat?: 'single' | 'combo' | 'gift_pack' | 'threshold_pack' | 'member_pack' | 'activity_pack' | 'virtual_combo';
  productPositioning?: 'threshold' | 'traffic' | 'profit' | 'hot' | 'repurchase' | 'image' | 'activity' | 'seasonal' | 'gift' | 'member';

  // 组合商品子商品列表
  comboItems?: Array<{
    image: string;
    name: string;
    quantity: number;
  }>;

  // 组合商品原价和优惠
  originalPrice?: number;
  discount?: number;

  // 授权和配置状态
  needsAuth?: boolean;        // 是否需要授权
  authStatus?: 'authorized' | 'not_authorized' | 'applying' | 'need_conditions' | 'need_threshold';
  authProject?: string;       // 所属授权项目名称
  needsChannel?: boolean;     // 是否需要绑定收单渠道
  needsCPS?: boolean;         // 是否需要配置CPS
  lifecycleStatus: SupplyLifecycleStatus;
}

// 官方收单渠道数量计算
function getChannelCount(supplyMethod: string): number {
  if (supplyMethod.includes('CPS') || supplyMethod === 'CPS推广') {
    return Math.floor(Math.random() * 2) + 5; // 5-6个
  }
  
  if (supplyMethod.includes('一件代发') || supplyMethod.includes('直邮')) {
    if (Math.random() < 0.9) {
      return Math.floor(Math.random() * 2) + 4; // 4-5个
    }
    return 0;
  }
  
  if (supplyMethod.includes('囤货') || supplyMethod.includes('批发') || supplyMethod.includes('预采购')) {
    if (Math.random() < 0.7) {
      return Math.floor(Math.random() * 2) + 5; // 5-6个
    }
    return 0;
  }
  
  if (supplyMethod.includes('自动发货') || supplyMethod.includes('虚拟')) {
    if (Math.random() < 0.9) {
      return Math.floor(Math.random() * 2) + 4; // 4-5个
    }
    return 0;
  }
  
  // 其他情况：70%概率有5-6个渠道
  if (Math.random() < 0.7) {
    return Math.floor(Math.random() * 2) + 5; // 5-6个
  }
  
  return 0;
}

// 工具函数：打乱数组
function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// 根据供货方式和官方渠道，智能分配CPS平台
function getCpsChannels(supplyMethod: string, officialChannels: string[]): string[] {
  const cpsChannels = [];
  
  // CPS平台与官方渠道的映射关系
  const channelToCpsMap: Record<string, string> = {
    'wechat_video': 'wechat_shop',      // 视频号 -> 微信小店CPS
    'taobao': 'taobao_union',           // 淘宝 -> 淘宝联盟
    'platform_miniapp': 'wechat_shop',  // 平台小程序 -> 微信小店CPS
    'douyin': 'douyin_union',           // 抖音 -> 抖音精选联盟
    'pinduoduo': 'pdd_union',           // 拼多多 -> 拼多多联盟
    'xiaohongshu': 'xiaohongshu_union', // 小红书 -> 小红书联盟
    // 跨境电商渠道暂不支持CPS
  };
  
  // 所有可用的CPS平台（11个）
  const allCps = [
    'wechat_shop',       // 微信小店
    'taobao_union',      // 淘宝联盟
    'jd_union',          // 京东联盟
    'pdd_union',         // 拼多多联盟
    'douyin_union',      // 抖音精选联盟
    'kuaishou_union',    // 快手联盟
    'xiaohongshu_union', // 小红书联盟
    'meituan_union',     // 美团联盟
    'suning_union',      // 苏宁联盟
    'vip_union',         // 唯品会联盟
    'dewu_union',        // 得物联盟
  ];
  
  // 如果是CPS推广类型，必有CPS平台
  if (supplyMethod.includes('CPS')) {
    // 优先添加微信小店CPS
    cpsChannels.push('wechat_shop');
    
    // 根据官方渠道添加对应的CPS
    officialChannels.forEach(channel => {
      const cpsChannel = channelToCpsMap[channel];
      if (cpsChannel && !cpsChannels.includes(cpsChannel)) {
        cpsChannels.push(cpsChannel);
      }
    });
    
    // 如果还没有足够的CPS平台，随机添加3-6个
    const targetCount = Math.floor(Math.random() * 4) + 3; // 3-6个CPS平台
    while (cpsChannels.length < targetCount && cpsChannels.length < allCps.length) {
      const randomCps = allCps[Math.floor(Math.random() * allCps.length)];
      if (!cpsChannels.includes(randomCps)) {
        cpsChannels.push(randomCps);
      }
    }
    
    return cpsChannels;
  }
  
  // 非CPS商品，70%概率有CPS平台（如果有官方渠道）
  if (officialChannels.length > 0 && Math.random() < 0.7) {
    // 根据官方渠道添加对应的CPS
    officialChannels.forEach(channel => {
      const cpsChannel = channelToCpsMap[channel];
      if (cpsChannel && !cpsChannels.includes(cpsChannel) && Math.random() < 0.6) {
        cpsChannels.push(cpsChannel);
      }
    });
    
    // 如果有微信相关渠道，优先添加微信小店CPS
    if ((officialChannels.includes('wechat_video') || officialChannels.includes('platform_miniapp')) 
        && !cpsChannels.includes('wechat_shop')) {
      cpsChannels.unshift('wechat_shop');
    }
    
    // 随机添加1-3个额外的CPS平台
    const extraCount = Math.floor(Math.random() * 3) + 1; // 1-3个
    const shuffled = shuffleArray(allCps.filter(cps => !cpsChannels.includes(cps)));
    for (let i = 0; i < extraCount && i < shuffled.length; i++) {
      cpsChannels.push(shuffled[i]);
    }
  }
  
  // 没有官方渠道的商品，30%概率也可能有CPS（独立的CPS链接）
  if (officialChannels.length === 0 && Math.random() < 0.3) {
    // 随机添加2-4个CPS平台
    const count = Math.floor(Math.random() * 3) + 2; // 2-4个
    const shuffled = shuffleArray(allCps);
    for (let i = 0; i < count; i++) {
      cpsChannels.push(shuffled[i]);
    }
  }
  
  return cpsChannels;
}

// 根据供货方式确定结算类型
function getSettlementType(supplyMethod: string, hasChannels: boolean): 'official' | 'direct' | 'both' {
  if (supplyMethod.includes('CPS')) {
    return 'official'; // CPS只能官方结算
  }
  
  if (hasChannels && Math.random() < 0.3) {
    return 'both'; // 30%概率支持双模式
  }
  
  if (hasChannels) {
    return 'official';
  }
  
  return 'direct';
}

// 智能分配进货形式（3-4个），与筛选器一致
function assignSupplyMethods(primaryMethod: string): string[] {
  // 所有可选的进货形式（与筛选器一致）
  const allMethods = [
    '一件代发',
    '预采购',
    '预采购+官方代销',
    '独家授权',
    'OEM贴牌',
    '纯CPS',
    '虚拟商品',
    '海外直邮',
    '服务交付',
  ];

  // 根据主要进货形式，定义相关的进货形式组合
  const methodGroups: Record<string, string[]> = {
    '一件代发': ['一件代发', '预采购', '预采购+官方代销', '独家授权'],
    '预采购': ['预采购', '一件代发', '预采购+官方代销', 'OEM贴牌'],
    '预采购+官方代销': ['预采购+官方代销', '预采购', '独家授权', '一件代发'],
    '独家授权': ['独家授权', '预采购+官方代销', 'OEM贴牌', '一件代发'],
    'OEM贴牌': ['OEM贴牌', '独家授权', '预采购', '预采购+官方代销'],
    '纯CPS': ['纯CPS', '预采购+官方代销', '虚拟商品', '一件代发'],
    '虚拟商品': ['虚拟商品', '纯CPS', '预采购+官方代销', '服务交付'],
    '海外直邮': ['海外直邮', '一件代发', '预采购', '预采购+官方代销'],
    '服务交付': ['服务交付', '虚拟商品', '预采购+官方代销', '一件代发'],
  };

  // 获取相关的进货形式组合，如果没有预设则随机选择
  const relatedMethods = methodGroups[primaryMethod] || shuffleArray([...allMethods]).slice(0, 4);
  
  // 确保主要形式在第一位
  const result = [primaryMethod];
  
  // 从相关形式中选择2-3个其他形式
  const count = Math.floor(Math.random() * 2) + 2; // 2-3个额外形式
  const otherMethods = relatedMethods.filter(m => m !== primaryMethod);
  
  for (let i = 0; i < count && i < otherMethods.length; i++) {
    result.push(otherMethods[i]);
  }
  
  return result; // 返回3-4个进货形式
}

// 基础商品数据（原有的，但去掉项目相关字段）
export const baseProductsData = [
  // ========== 案例商品：展示不同按钮状态 ==========
  {
    id: 'DEMO_001',
    name: '【案例】茅台飞天53度500ml - 需要授权商品',
    supplier: '茅台官方授权',
    image: 'https://picsum.photos/seed/8713cdd45bdcea817/800/800',
    price: 2999,
    cost: 1800,
    category: '酒水',
    productType: 'normal',
    supplyMethod: '批发采购',
    projectId: 'proj_caiyun',
    // 特殊状态：需要授权
    needsAuth: true,
    authStatus: 'not_authorized',
  },
  {
    id: 'DEMO_002',
    name: '【案例】官方代销虚拟充值卡 - 需要绑定渠道',
    supplier: '三大运营商联盟',
    image: 'https://picsum.photos/seed/f2dddff10fce8c5c/800/800',
    price: 100,
    cost: 98,
    category: '虚拟权益',
    productType: 'virtual',
    supplyMethod: '官方代销+虚拟码',
    projectId: 'proj_caiyun',
    // 特殊状态：需要绑定收单渠道
    needsChannel: true,
  },
  {
    id: 'DEMO_003',
    name: '【案例】拼多多美妆礼盒 - CPS推广商品',
    supplier: '拼多多联盟',
    image: 'https://picsum.photos/seed/76faf8f617b56e6f/800/800',
    price: 0,
    cost: 45.8, // 佣金
    category: 'CPS分销',
    productType: 'cps',
    supplyMethod: 'CPS推广',
    projectId: 'proj_caiyun',
    // 特殊状态：需要配置CPS
    needsCPS: true,
  },
  {
    id: 'DEMO_004',
    name: '【案例】智能家居三件套 - 组合套餐商品',
    supplier: '小米生态链官方',
    image: 'https://picsum.photos/seed/8713cdd45bdcea817/800/800',
    price: 899,
    cost: 550,
    category: '智能家居',
    productType: 'combo',
    supplyMethod: '批量采购',
    projectId: 'proj_caiyun',
  },
  {
    id: 'DEMO_005',
    name: '【案例】韩国面膜50片装 - 一件代发商品',
    supplier: '美妆直供仓',
    image: 'https://picsum.photos/seed/f2dddff10fce8c5c/800/800',
    price: 139,
    cost: 68,
    category: '美妆护肤',
    productType: 'normal',
    supplyMethod: '一件代发',
    projectId: 'proj_caiyun',
  },
  {
    id: 'DEMO_006',
    name: '【案例】茶叶礼盒装500g - 批发采购商品',
    supplier: '武夷山茶业',
    image: 'https://picsum.photos/seed/76faf8f617b56e6f/800/800',
    price: 388,
    cost: 180,
    category: '食品饮品',
    productType: 'normal',
    supplyMethod: '批发采购',
    projectId: 'proj_caiyun',
  },
  // 平台订单履约主数据：订单行直接引用这些统一 SKU，不允许再以销售价反推采购价。
  {
    id: 'ORDER_NUTRITION_PROBIOTIC',
    name: '益生菌高端营养套装',
    supplier: '营养补充剂供应商',
    image: 'https://picsum.photos/seed/order-probiotic/800/800',
    price: 1125,
    cost: 650,
    category: '保健品',
    productType: 'combo',
    supplyMethod: '批采+代收',
    projectId: 'proj_nutrition',
    needsAuth: false,
    freightFee: 18,
    supplierId: 'supplier-nutrition',
    quoteConfigId: 'QUOTE-ORDER_NUTRITION_PROBIOTIC-V1',
  },
  {
    id: 'ORDER_NUTRITION_FISH_OIL',
    name: '万益蓝高纯 EPA 鱼油 60粒',
    supplier: '跨境保健品直供',
    image: 'https://picsum.photos/seed/order-fish-oil/800/800',
    price: 620,
    cost: 300,
    category: '保健品',
    productType: 'cross-border',
    supplyMethod: '批采+代收',
    projectId: 'proj_nutrition',
    needsAuth: false,
    freightFee: 22,
    supplierId: 'supplier-cross-border-health',
    quoteConfigId: 'QUOTE-ORDER_NUTRITION_FISH_OIL-V1',
  },
  {
    id: 'ORDER_NUTRITION_VITAMIN_B',
    name: '维生素B族复合片',
    supplier: '营养补充剂供应商',
    image: 'https://picsum.photos/seed/order-vitamin-b/800/800',
    price: 310,
    cost: 300,
    category: '保健品',
    productType: 'normal',
    supplyMethod: '批采+代收',
    projectId: 'proj_nutrition',
    needsAuth: false,
    freightFee: 12,
    supplierId: 'supplier-nutrition',
    quoteConfigId: 'QUOTE-ORDER_NUTRITION_VITAMIN_B-V1',
  },
  {
    id: 'ORDER_NUTRITION_GIFT_SET',
    name: '全能30瓶礼盒',
    supplier: '王大山优质供应商',
    image: 'https://picsum.photos/seed/order-nutrition-gift/800/800',
    price: 398,
    cost: 236.36,
    category: '保健品',
    productType: 'combo',
    supplyMethod: '批采+代收',
    projectId: 'proj_nutrition',
    needsAuth: false,
    freightFee: 14,
    supplierId: 'supplier-wang',
    quoteConfigId: 'QUOTE-ORDER_NUTRITION_GIFT_SET-V1',
  },
  {
    id: 'ORDER_AUDIO_HEADPHONES',
    name: '无线降噪耳机',
    supplier: '李科技电子批发中心',
    image: 'https://picsum.photos/seed/order-wireless-headphones/800/800',
    price: 290,
    cost: 350,
    category: '数码配件',
    productType: 'normal',
    supplyMethod: '批采+代收',
    projectId: 'proj_caiyun',
    needsAuth: false,
    freightFee: 16,
    supplierId: 'supplier-li',
    quoteConfigId: 'QUOTE-ORDER_AUDIO_HEADPHONES-V1',
  },
  // ========== 正式商品数据 ==========
  {
    id: 'P001',
    name: '小米智能温控保温杯',
    supplier: '小米生态链',
    image: 'https://picsum.photos/seed/8713cdd45bdcea817/800/800',
    price: 199,
    cost: 89,
    category: '日用品',
    productType: 'normal',
    supplyMethod: '一件代发',
    projectId: 'proj_caiyun', // 财运便利店
    // 已获得授权
    needsAuth: true,
    authStatus: 'authorized',
    authProject: '小米智能家居项目',
  },
  {
    id: 'P002',
    name: '美国AccuMega高纯EPA3000鱼油 60粒/瓶，550mg/粒',
    supplier: '跨境保健品直供',
    image: 'https://picsum.photos/seed/5d3fee927c44645f/800/800',
    price: 299,
    cost: 145,
    category: '保健品',
    productType: 'cross-border',
    supplyMethod: '海外直邮',
    projectId: 'proj_nutrition', // 营养补充剂平台
    // 需要授权
    needsAuth: true,
    authStatus: 'not_authorized',
    authProject: '营养补充剂平台',
  },
  {
    id: 'P003',
    name: 'onda溶脂仪器瘦腿体验',
    supplier: '本地美容院',
    image: 'https://picsum.photos/seed/645f01998b5da15e/800/800',
    price: 168,
    cost: 68,
    category: '美容体验',
    productType: 'local-life',
    supplyMethod: '服务交付',
    projectId: 'proj_caiyun',
  },
  {
    id: 'P004',
    name: '罗莱家纺4件套',
    supplier: '罗莱家纺官方',
    image: 'https://picsum.photos/seed/luolai-bedding/800/800',
    price: 89,
    cost: 45,
    category: '家居用品',
    productType: 'normal',
    supplyMethod: '一件代发',
    projectId: 'proj_caiyun',
    // 需要授权
    needsAuth: true,
    authStatus: 'not_authorized',
    authProject: '家纺好物项目',
  },
  {
    id: 'P005',
    name: '视频号微信小店推客链接《高纬父母训练营》',
    supplier: '视频号联盟',
    image: 'https://images.unsplash.com/photo-1676397217532-ee3cbcc02f8c?w=400',
    price: 0,
    cost: 0,
    category: 'CPS分销',
    productType: 'cps',
    supplyMethod: '纯CPS',
    projectId: 'proj_jingyan', // 惊艳知识付费平台
  },
  {
    id: 'P006',
    name: 'Ai获客引流师',
    supplier: 'AI营销学院',
    image: 'https://images.unsplash.com/photo-1762330918491-f4288a62adb8?w=400',
    price: 199,
    cost: 39,
    category: '在线课程',
    productType: 'knowledge',
    supplyMethod: '虚拟商品',
    projectId: 'proj_jingyan', // 惊艳知识付费平台
  },
  {
    id: 'P007',
    name: '司美格鲁肽',
    supplier: '健康保健品专营',
    image: 'https://images.unsplash.com/photo-1768403305881-a7a82fd63512?w=400',
    price: 268,
    cost: 128,
    category: '保健品',
    productType: 'medicine',
    supplyMethod: '一件代发',
    projectId: 'proj_nutrition',
    // 需要授权 - 正在申请中
    needsAuth: true,
    authStatus: 'applying',
    authProject: '营养补充剂平台',
  },
  {
    id: 'P008',
    name: '企业财税咨询服务包',
    supplier: '云账房',
    image: 'https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=400',
    price: 2999,
    cost: 1200,
    category: '企业服务',
    productType: 'business-service',
    supplyMethod: '服务交付',
    projectId: 'proj_caiyun',
  },
  {
    id: 'P009',
    name: '美国AccuMega Brain+高纯DHA+虾青素藻油 60粒/瓶，500mg/粒',
    supplier: '跨境保健品直供',
    image: 'https://images.unsplash.com/photo-1665860455418-017fa50d29bc?w=400',
    price: 599,
    cost: 268,
    category: '保健品',
    productType: 'cross-border',
    supplyMethod: '海外直邮',
    projectId: 'proj_nutrition',
  },
  {
    id: 'P010',
    name: '视频号微信小店推客链接 桑黄冻干粉礼盒',
    supplier: '视频号联盟',
    image: 'https://picsum.photos/seed/8713cdd45bdcea817/800/800',
    price: 0,
    cost: 0,
    category: 'CPS分销',
    productType: 'cps',
    supplyMethod: '纯CPS',
    projectId: 'proj_jingyan',
  },
  {
    id: 'P011',
    name: '短视频运营实战训练营',
    supplier: '抖音课堂',
    image: 'https://images.unsplash.com/photo-1762330918491-f4288a62adb8?w=400',
    price: 399,
    cost: 99,
    category: '在线课程',
    productType: 'knowledge',
    supplyMethod: '虚拟商品',
    projectId: 'proj_aimedia', // AI自媒体一人公司
  },
  {
    id: 'P012',
    name: '贝纳鲁肽',
    supplier: '健康保健品专营',
    image: 'https://images.unsplash.com/photo-1680265158261-5fd6ba5d9959?w=400',
    price: 328,
    cost: 158,
    category: '保健品',
    productType: 'medicine',
    supplyMethod: '预采购',
    projectId: 'proj_nutrition',
  },
  {
    id: 'P013',
    name: '完美日记小细跟口红',
    supplier: '完美日记',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400',
    price: 79,
    cost: 32,
    category: '美妆',
    productType: 'normal',
    supplyMethod: '纯CPS',
    projectId: 'proj_caiyun',
  },
  {
    id: 'P014',
    name: '花西子空气蜜粉',
    supplier: '花西子官方',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
    price: 159,
    cost: 68,
    category: '美妆',
    productType: 'normal',
    supplyMethod: '独家授权',
    projectId: 'proj_caiyun',
  },
  {
    id: 'P015',
    name: '小米手环8 Pro',
    supplier: '小米科技',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400',
    price: 399,
    cost: 280,
    category: '数码配件',
    productType: 'normal',
    supplyMethod: '预采购',
    projectId: 'proj_caiyun',
  },
  {
    id: 'P016',
    name: 'iPhone 15 Pro Max',
    supplier: '苹果授权经销',
    image: 'https://picsum.photos/seed/iphone15promax/800/800',
    price: 9999,
    cost: 8800,
    category: '手机',
    productType: 'normal',
    supplyMethod: '预采购+官方代销',
    projectId: 'proj_caiyun',
  },
  {
    id: 'P017',
    name: '职场商务礼仪培训',
    supplier: '知学教育',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400',
    price: 599,
    cost: 150,
    category: '在线课程',
    productType: 'knowledge',
    supplyMethod: '纯CPS',
    projectId: 'proj_kaosheng', // 考生星球教育社群
  },
  {
    id: 'P018',
    name: '投资理财实战课',
    supplier: '知学教育',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400',
    price: 999,
    cost: 250,
    category: '在线课程',
    productType: 'knowledge',
    supplyMethod: '预采购+官方代销',
    projectId: 'proj_kaosheng',
  },
  {
    id: 'P019',
    name: '薇诺娜舒敏保湿特护霜',
    supplier: '薇诺娜官方',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
    price: 198,
    cost: 95,
    category: '护肤',
    productType: 'normal',
    supplyMethod: '独家授权',
    projectId: 'proj_caiyun',
  },
  {
    id: 'P020',
    name: 'AirPods Pro 2',
    supplier: '苹果授权经销',
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
    price: 1899,
    cost: 1650,
    category: '数码配件',
    productType: 'normal',
    supplyMethod: 'OEM贴牌',
    projectId: 'proj_caiyun',
  },
];

export function resolvePurchaseMasterIdentity(name: string) {
  const product = baseProductsData.find((item) => item.name === name);
  if (!product) return undefined;
  return {
    productId: product.id,
    sku: `SKU-${product.id}`,
    supplierId: (product as any).supplierId || `supplier:${product.supplier}`,
    supplier: product.supplier,
    quoteConfigId: (product as any).quoteConfigId || `QUOTE-${product.id}-V1`,
  };
}

// 生成完整的商品数据
export function generateCompleteProducts(): PurchaseProduct[] {
  return baseProductsData.map((base) => {
    const project = projectMarketData.find(p => p.id === base.projectId);
    if (!project) {
      throw new Error(`Project not found for product ${base.id}`);
    }

    // 分配收单渠道
    const channelCount = getChannelCount(base.supplyMethod);
    const availableChannels = [...project.supportedChannels];
    const selectedChannels: string[] = [];
    
    // 随机选择渠道
    for (let i = 0; i < channelCount && availableChannels.length > 0; i++) {
      const randomIndex = Math.floor(Math.random() * availableChannels.length);
      selectedChannels.push(availableChannels[randomIndex]);
      availableChannels.splice(randomIndex, 1);
    }

    const settlementType = getSettlementType(base.supplyMethod, selectedChannels.length > 0);

    // 计算利润和利润率
    const profit = base.price > 0 ? base.price - base.cost : base.cost; // CPS商品用cost作为佣金
    const profitMargin = base.price > 0 ? (profit / base.price) * 100 : 100;

    // 生成S2B2C价格
    const bulkPrice = base.cost;
    const dropshipPrice = Math.round(base.cost * 1.3); // 代发价比批发价高30%
    
    // 计算CPS佣金：确保CPS佣金 < 一件代发利润
    const suggestedRetail = base.price || Math.round(bulkPrice * 2);
    const dropshipProfit = suggestedRetail - dropshipPrice; // 一件代发利润
    const commission = Math.round(dropshipProfit * 0.65); // CPS佣金是一件代发利润的65%
    const commissionRate = Math.round((commission / suggestedRetail) * 100); // 佣金率

    // 生成库存数据
    const hasInventory = Math.random() < 0.3; // 30%的商品有库存
    const myStock = hasInventory ? Math.floor(Math.random() * 50) + 5 : 0;

    // 生成其他数据
    const stock = base.supplyMethod.includes('CPS') || base.supplyMethod.includes('虚拟') 
      ? 999999 
      : Math.floor(Math.random() * 2000) + 500;
    
    const sales = Math.floor(Math.random() * 20000) + 1000;
    const monthSales = Math.floor(sales * 0.3);
    const rating = 4.5 + Math.random() * 0.5;
    const reviews = Math.floor(sales * 0.2);

    // 生成标签
    const tags: string[] = [];
    if (profitMargin > 60) tags.push('高利润');
    if (profitMargin > 50) tags.push('利润品');
    if (sales > 10000) tags.push('爆款');
    if (base.supplyMethod.includes('CPS')) tags.push('零库存', '高佣金');
    if (base.productType === 'knowledge') tags.push('虚拟商品');
    if (Math.random() < 0.3) tags.push('引流品');

    const userStatuses: Array<'none' | 'in_cart' | 'listing' | 'favorited'> = ['none', 'none', 'none', 'in_cart', 'listing', 'favorited'];
    const userStatus = userStatuses[Math.floor(Math.random() * userStatuses.length)];

    // 判断商品形态和生成组合商品数据
    const isComboProduct = base.name.includes('套装') || base.name.includes('礼包') || base.name.includes('组合');
    const productFormat: PurchaseProduct['productFormat'] = isComboProduct
      ? (base.name.includes('门槛') ? 'threshold_pack' : base.name.includes('礼包') ? 'gift_pack' : 'combo')
      : 'single';

    // 为组合商品生成子商品小图
    const comboItems = isComboProduct ? [
      {
        image: 'https://picsum.photos/seed/8713cdd45bdcea817/800/800',
        name: '主商品1',
        quantity: Math.floor(Math.random() * 5) + 1,
      },
      {
        image: 'https://picsum.photos/seed/f2dddff10fce8c5c/800/800',
        name: '主商品2',
        quantity: Math.floor(Math.random() * 3) + 1,
      },
      {
        image: 'https://picsum.photos/seed/76faf8f617b56e6f/800/800',
        name: '赠品',
        quantity: 1,
      },
    ] : undefined;

    const originalPrice = isComboProduct ? Math.round(base.price * 1.3) : undefined;
    const discount = isComboProduct ? Math.round((originalPrice! - base.price) / originalPrice! * 100) : undefined;

    const productPositioning: PurchaseProduct['productPositioning'] =
      productFormat === 'threshold_pack' ? 'threshold' :
      productFormat === 'gift_pack' ? 'gift' :
      productFormat === 'member_pack' ? 'member' :
      profitMargin > 55 ? 'profit' :
      sales > 12000 ? 'hot' :
      base.supplyMethod.includes('CPS') ? 'traffic' :
      Math.random() < 0.35 ? 'repurchase' : 'image';

    // 供品中心的状态（渠道商视角 - 我的操作状态）
    const supplyStatuses = [
      'browsing',        // 待选品（30%）
      'favorited',       // 已收藏（20%）
      'purchased',       // 已进货（25%）
      'in-cart',         // 已加购物车（15%）
      'off-shelf',       // 已下架（10%）
    ];
    
    const statusWeights = [30, 20, 25, 15, 10]; // 权重分布
    const randomWeight = Math.random() * 100;
    let cumulativeWeight = 0;
    let supplyStatus = 'browsing';
    
    for (let i = 0; i < statusWeights.length; i++) {
      cumulativeWeight += statusWeights[i];
      if (randomWeight < cumulativeWeight) {
        supplyStatus = supplyStatuses[i];
        break;
      }
    }

    return {
      ...base,
      supplierId: (base as any).supplierId || `supplier:${base.supplier}`,
      quoteConfigId: (base as any).quoteConfigId || `QUOTE-${base.id}-V1`,
      projectName: project.name,
      profit,
      profitMargin: Math.round(profitMargin * 10) / 10,
      stock,
      presaleStock: stock * 2,
      sales,
      monthSales,
      rating: Math.round(rating * 10) / 10,
      reviews,
      tags,
      aiScore: Math.floor(80 + Math.random() * 20),
      shareUsers: reviews,
      status: 'active' as const,
      supplyStatus,
      userStatus,
      sku: `SKU-${base.id}`, // 生成货号
      
      // S2B2C价格体系
      bulkPrice,
      dropshipPrice,
      commission,
      commissionRate,
      minBulkQty: 10,
      priceSteps: [
        { qty: 10, price: bulkPrice },
        { qty: 50, price: Math.round(bulkPrice * 0.95) },
        { qty: 100, price: Math.round(bulkPrice * 0.9) },
      ],
      
      // 库存数据
      myStock,
      lowStockAlert: 5,
      purchaseDate: hasInventory ? '2026-03-20' : undefined,
      onShelf: hasInventory && Math.random() < 0.7,
      
      // 官方收单渠道
      officialChannels: selectedChannels,
      settlementType,
      
      // 支持的多个进货形式
      supplyMethods: assignSupplyMethods(base.supplyMethod),

      // CPS联盟平台
      cpsChannels: getCpsChannels(base.supplyMethod, selectedChannels),

      // 商品形态和组合商品数据
      productFormat,
      productPositioning,
      comboItems,
      originalPrice,
      discount,

      // 授权和配置状态（优先使用预设值，否则随机生成）
      needsAuth: (base as any).needsAuth !== undefined ? (base as any).needsAuth : Math.random() < 0.2,
      authStatus: (base as any).authStatus || (Math.random() < 0.7 ? 'authorized' : (Math.random() < 0.5 ? 'not_authorized' : 'applying')) as 'authorized' | 'not_authorized' | 'applying',
      authProject: (base as any).authProject || project.name,
      needsChannel: (base as any).needsChannel !== undefined ? (base as any).needsChannel : (base.supplyMethod.includes('官方') && Math.random() < 0.15),
      needsCPS: (base as any).needsCPS !== undefined ? (base as any).needsCPS : (base.productType === 'cps' && Math.random() < 0.25),
      // 与 PC 端统一：未授权商品先进入候选池，已授权商品进入待配置池。
      lifecycleStatus: (base as any).authStatus === 'authorized'
        ? 'approved'
        : 'candidate',
    };
  });
}
