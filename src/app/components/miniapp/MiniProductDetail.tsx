import { useRef, useState, type TouchEvent } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Share2, Heart, Star, TrendingUp, 
  ShieldCheck, Package, Clock, Copy, ChevronRight, 
  Zap, ShoppingBag, Store, AlertCircle, CheckCircle,
  Download, BarChart3, MessageSquare, DollarSign, Layers, Tag, Target, Sparkles, Building2, ImageIcon, Video
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { getPlatformLogoStyle, SPRITE_CONFIG } from '../../config/platformLogos';

interface ProductDetailProps {
  productId: string | null;
  productData?: any;
  onBack: () => void;
  onAuthAction?: (product: any, action: string) => void;
  role?: 'agent' | 'supplier' | 'platform'; // 用户角色：代理/供应商/平台
  auditMode?: {
    score: number;
    issueCount: number;
    requiredIssueCount?: number;
    approvalBlockedReason?: string;
    reason: string;
    onSupplement: () => void;
    onBlacklist: () => void;
    onApprove: () => void;
    onAssetAssistant?: (action: 'optimize' | 'create', target: string, channelId?: string) => void;
  };
}

// 产品类型配置系统
const productTypeConfig: Record<string, {
  name: string;
  emoji: string;
  priceLayout: 'standard' | 'cross-border' | 'cps' | 'knowledge' | 'service';
  showStock: boolean;
  showLogistics: boolean;
  specialFields: string[];
}> = {
  'normal': {
    name: '普通商品',
    emoji: '📦',
    priceLayout: 'standard',
    showStock: true,
    showLogistics: true,
    specialFields: []
  },
  'cross-border': {
    name: '跨境电商',
    emoji: '🌏',
    priceLayout: 'cross-border',
    showStock: true,
    showLogistics: true,
    specialFields: ['关税', '清关', '海外仓']
  },
  'cps': {
    name: 'CPS分销',
    emoji: '💰',
    priceLayout: 'cps',
    showStock: false,
    showLogistics: false,
    specialFields: ['佣金率', '推广链接']
  },
  'knowledge': {
    name: '知识付费',
    emoji: '📚',
    priceLayout: 'knowledge',
    showStock: false,
    showLogistics: false,
    specialFields: ['课程时长', '课程大纲']
  },
  'medicine': {
    name: '药品保健',
    emoji: '💊',
    priceLayout: 'standard',
    showStock: true,
    showLogistics: true,
    specialFields: ['成分', '功效', '禁忌']
  },
  'local-life': {
    name: '本地生活',
    emoji: '🏪',
    priceLayout: 'service',
    showStock: false,
    showLogistics: false,
    specialFields: ['门店地址', '营业时间']
  },
  'business-service': {
    name: '企业服务',
    emoji: '🏢',
    priceLayout: 'service',
    showStock: false,
    showLogistics: false,
    specialFields: ['服务周期', '交付方式']
  }
};

// 产品类型列表（与筛选器保持一致）
const productTypes = [
  { id: 'all', name: '全部' },
  { id: 'normal', name: '普通商品' },
  { id: 'cross-border', name: '跨境电商' },
  { id: 'cps', name: 'CPS分销' },
  { id: 'knowledge', name: '知识付费' },
  { id: 'medicine', name: '药品保健' },
  { id: 'local-life', name: '本地生活' },
  { id: 'business-service', name: '企业服务' },
];

const toPriceNumber = (value: unknown) => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value.replace(/[^\d.-]/g, ''));
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};

const pickPriceNumber = (...values: unknown[]) => {
  for (const value of values) {
    const normalized = toPriceNumber(value);
    if (normalized !== null) return normalized;
  }
  return null;
};

const fallbackHeroImages = {
  cup: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&h=900&fit=crop',
  home: 'https://picsum.photos/seed/luolai-bedding/900/900',
  beauty: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900&h=900&fit=crop',
  electronics: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&h=900&fit=crop',
  default: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&h=900&fit=crop',
};

const pickHeroImage = (rawProduct: any) => {
  const source = rawProduct.image || rawProduct.images?.[0];
  if (source && typeof source === 'string' && !source.startsWith('figma:asset')) {
    return source;
  }

  const haystack = `${rawProduct.name || rawProduct.title || ''} ${rawProduct.category || ''} ${rawProduct.productCategory || ''}`;
  if (/杯|水壶|保温|瓶/.test(haystack)) return fallbackHeroImages.cup;
  if (/家纺|家居|床|四件套/.test(haystack)) return fallbackHeroImages.home;
  if (/美妆|护肤|面膜|香水/.test(haystack)) return fallbackHeroImages.beauty;
  if (/耳机|手机|数码|电子/.test(haystack)) return fallbackHeroImages.electronics;
  return fallbackHeroImages.default;
};

type ProductMedia = {
  id: string;
  kind: 'image' | 'video';
  category: 'main' | 'scene' | 'detail' | 'video';
  label: string;
  src: string;
};

type HeroMediaCategory = Exclude<ProductMedia['category'], 'detail'>;

const heroMediaLabels: Record<HeroMediaCategory, string> = {
  main: '主图',
  scene: '场景',
  video: '视频',
};

const collectMediaUrls = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.flatMap((item) => collectMediaUrls(item));
  return [value].flatMap((item) => {
    if (typeof item === 'string') return [item];
    if (item && typeof item === 'object' && typeof (item as { url?: unknown }).url === 'string') {
      return [(item as { url: string }).url];
    }
    return [];
  }).filter((url) => Boolean(url) && !url.startsWith('figma:asset'));
};

const buildProductMedia = (rawProduct: any): ProductMedia[] => {
  const media: ProductMedia[] = [];
  const seen = new Set<string>();
  const add = (kind: ProductMedia['kind'], category: ProductMedia['category'], label: string, src: string) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    media.push({ id: `${category}-${media.length}`, kind, category, label, src });
  };

  const heroSource = pickHeroImage(rawProduct);
  add('image', 'main', '基础主图', heroSource);
  collectMediaUrls([rawProduct.mainImage, rawProduct.mainImages, rawProduct.images, rawProduct.image])
    .forEach((src) => add('image', 'main', '基础主图', src));

  // Keep the local preview demonstrable when the mock audit item only has one source image.
  // Real products use their uploaded mainImages array and never enter this development-only branch.
  const demoProduct = import.meta.env.DEV && (
    rawProduct.id === 'P001' ||
    rawProduct.id === 'LOCAL001' ||
    /智能温控保温杯/.test(`${rawProduct.name || rawProduct.title || ''}`)
  );
  if (demoProduct && media.filter((item) => item.category === 'main').length < 5 && heroSource.startsWith('http')) {
    ['top', 'bottom', 'left', 'right'].forEach((crop) => {
      const separator = heroSource.includes('?') ? '&' : '?';
      add('image', 'main', '基础主图', `${heroSource}${separator}demoCrop=${crop}&crop=${crop}`);
    });
  }
  collectMediaUrls([rawProduct.sceneImage, rawProduct.sceneImages, rawProduct.lifestyleImages])
    .forEach((src) => add('image', 'scene', '场景图', src));
  collectMediaUrls([rawProduct.detailImage, rawProduct.detailImages])
    .forEach((src) => add('image', 'detail', '详情图', src));
  collectMediaUrls([rawProduct.videos, rawProduct.productVideo, rawProduct.videoUrl])
    .forEach((src) => add('video', 'video', '基础视频', src));

  return media;
};

export function MiniProductDetail({ productId, productData, onBack, onAuthAction, role = 'supplier', auditMode }: ProductDetailProps) {
  const [activeTab, setActiveTab] = useState(auditMode ? '商品基础' : '商品详情');
  const [activeMarketingScope, setActiveMarketingScope] = useState('base');
  const [activeMediaCategory, setActiveMediaCategory] = useState<HeroMediaCategory>('main');
  const [activeMediaPosition, setActiveMediaPosition] = useState<Record<HeroMediaCategory, number>>({ main: 0, scene: 0, video: 0 });
  const heroTouchStartX = useRef<number | null>(null);
  const detailTabs = auditMode ? ['商品基础', '策略定价', '供应履约', '推广素材'] : ['商品详情', '推广素材', '销售数据'];
  
  // Mock数据
  const mockProduct = {
    id: productId || 'P001',
    title: '智能温控保温杯 Pro Max',
    subtitle: '24h长效保温 | 智能显温 | 316不锈钢',
    images: [
      'https://picsum.photos/seed/8713cdd45bdcea817/800/800',
      'https://picsum.photos/seed/5d3fee927c44645f/800/800'
    ],
    price: {
      distribution: 89.00,
      retail: 199.00,
      market: 299.00,
      profit: 110.00,
      margin: 55
    },
    stats: {
      sales: '3.2w+',
      rating: 4.9,
      reviewCount: 856,
      rank: 1
    },
    supplier: {
      name: '极客优品供应链',
      level: 'KA核心商家',
      score: 4.9
    },
    aiAnalysis: {
      score: 92,
      tags: ['高利润', '复购强', '季节性爆品'],
      reason: '随着气温降低，保温杯品类搜索量环比上涨 300%。该产品具备智能显温差异化功能，建议作为冬季引流款。'
    },
    productType: 'normal'
  };

  // 数据标准化处理
  const rawProduct = productData || mockProduct;
  const media = buildProductMedia(rawProduct);
  const heroMedia = media.filter((item) => item.category !== 'detail');
  const detailMedia = media.filter((item) => item.category === 'detail');
  const priceObject = typeof rawProduct.price === 'object' && rawProduct.price !== null ? rawProduct.price : {};
  const singlePrice = typeof rawProduct.price === 'object' ? null : rawProduct.price;
  const basePrice = pickPriceNumber(rawProduct.bulkPrice, rawProduct.cost, singlePrice, rawProduct.pricing?.cost, (priceObject as any).cost, 89) || 89;
  
  const product = {
    id: rawProduct.id,
    title: rawProduct.name || rawProduct.title,
    subtitle: rawProduct.subtitle || '',
    images: [heroMedia.find((item) => item.kind === 'image')?.src || pickHeroImage(rawProduct)],
    media: heroMedia,
    detailMedia,
    productType: rawProduct.productType || 'normal',
    price: {
      distribution: pickPriceNumber(rawProduct.pricing?.distribution, (priceObject as any).distribution, rawProduct.distributionPrice, basePrice) || 89,
      retail: pickPriceNumber(rawProduct.pricing?.retail, (priceObject as any).retail, rawProduct.retailPrice, 199) || 199,
      market: pickPriceNumber(rawProduct.pricing?.market, (priceObject as any).market, rawProduct.marketPrice, 299) || 299,
      profit: pickPriceNumber(rawProduct.pricing?.profit, (priceObject as any).profit, rawProduct.profit, 110) || 110,
      margin: pickPriceNumber(rawProduct.pricing?.margin, (priceObject as any).margin, rawProduct.profitMargin, 55) || 55,
      cost: pickPriceNumber(rawProduct.pricing?.cost, (priceObject as any).cost, rawProduct.cost, basePrice) || 89,
      commission: pickPriceNumber(rawProduct.pricing?.commission, rawProduct.commission, rawProduct.profit, 0) || 0,
      commissionRate: pickPriceNumber(rawProduct.pricing?.commissionRate, rawProduct.commissionRate, 0) || 0,
      // S2B2C价格体系：进货价、一件代发、CPS佣金
      bulkPrice: pickPriceNumber(rawProduct.bulkPrice, rawProduct.cost, (priceObject as any).bulkPrice, (priceObject as any).cost, singlePrice, basePrice) || 89,
      dropshipPrice: pickPriceNumber(rawProduct.dropshipPrice, (priceObject as any).dropshipPrice) || Math.round(basePrice * 1.3), // 一件代发比进货价高30%
      listPrice: pickPriceNumber(rawProduct.listPrice, (priceObject as any).listPrice, rawProduct.retailPrice, 199) || 199,
    },
    stats: {
      sales: rawProduct.stats?.sales || rawProduct.sales || '3.2w+',
      salesNumber: typeof (rawProduct.stats?.sales || rawProduct.sales) === 'number' 
        ? (rawProduct.stats?.sales || rawProduct.sales) 
        : 32000,
      rating: rawProduct.stats?.rating || rawProduct.rating || 4.9,
      reviewCount: rawProduct.stats?.reviewCount || rawProduct.reviews || 856,
      rank: rawProduct.stats?.rank || 1,
      stock: rawProduct.stats?.stock || rawProduct.stock || 1250,
      presale: rawProduct.stats?.presale || rawProduct.presaleStock || 5000,
    },
    supplier: {
      name: rawProduct.supplier?.name || rawProduct.supplier || '优质供应链',
      level: rawProduct.supplier?.level || 'KA核心商家',
      score: rawProduct.supplier?.score || rawProduct.supplierScore || 4.9,
      avatar: rawProduct.supplierAvatar || '',
      wechat: rawProduct.supplierWechat || '店长'
    },
    aiAnalysis: {
      score: rawProduct.aiScore || rawProduct.aiAnalysis?.score || 92,
      tags: rawProduct.tags || rawProduct.aiAnalysis?.tags || ['高利润', '复购强'],
      reason: rawProduct.aiAnalysis?.reason || '该产品具有较高的市场潜力和利润空间，建议重点关注。'
    },
    sourceMode: rawProduct.sourceMode || '一件代发',
    productCategory: rawProduct.productCategory || '',
    supplyMethods: rawProduct.supplyMethods || [rawProduct.sourceMode || '一件代发'], // 支持的多个进货形式
    cpsChannels: rawProduct.cpsChannels || [],
    officialChannels: rawProduct.officialChannels || [],
    needsAuth: Boolean(rawProduct.needsAuth || rawProduct.authStatus === 'unauthorized' || rawProduct.authStatus === 'applying'),
    authStatus: rawProduct.authStatus || (rawProduct.needsAuth ? 'unauthorized' : 'authorized'),
    authProject: rawProduct.authProject || rawProduct.projectName || rawProduct.project?.name || '',
    projectName: rawProduct.projectName || rawProduct.authProject || rawProduct.project?.name || '',
    authMessage: rawProduct.authMessage || rawProduct.authorizationMessage || '',
  };
  const heroMediaGroups = (['main', 'scene', 'video'] as HeroMediaCategory[])
    .map((category) => ({ category, items: product.media.filter((item) => item.category === category) }))
    .filter((group) => group.items.length > 0);
  const activeMediaGroup = heroMediaGroups.find((group) => group.category === activeMediaCategory) || heroMediaGroups[0];
  const activeMediaCategoryKey = activeMediaGroup?.category || 'main';
  const safeActiveMediaIndex = Math.min(activeMediaPosition[activeMediaCategoryKey], Math.max((activeMediaGroup?.items.length || 1) - 1, 0));
  const activeMedia = activeMediaGroup?.items[safeActiveMediaIndex];
  const hasBlockingAuditIssues = Boolean(auditMode && (auditMode.requiredIssueCount || 0) > 0);
  const blockingIssueCount = auditMode?.requiredIssueCount || 0;

  // 获取产品类型配置
  const typeConfig = productTypeConfig[product.productType] || productTypeConfig['normal'];
  const isApplyingAuth = product.needsAuth && product.authStatus === 'applying';
  const isAuthBlocked = product.needsAuth && product.authStatus !== 'authorized';
  const authProjectName = product.authProject || product.projectName || '当前项目';
  const authActionLabel = isApplyingAuth ? '查看进度' : '申请授权';
  const authStatusLabel = isApplyingAuth ? '申请中' : isAuthBlocked ? '未授权' : '已授权';
  const authTone = isApplyingAuth
    ? {
      wrap: 'bg-amber-50 border-amber-200',
      icon: 'bg-amber-100 text-amber-700',
      pill: 'bg-amber-100 text-amber-700 border-amber-200',
      text: 'text-amber-800',
    }
    : isAuthBlocked
      ? {
        wrap: 'bg-gray-50 border-gray-200',
        icon: 'bg-gray-900 text-[#CCFF00]',
        pill: 'bg-gray-900 text-[#CCFF00] border-gray-900',
        text: 'text-gray-700',
      }
      : {
        wrap: 'bg-emerald-50 border-emerald-200',
        icon: 'bg-emerald-100 text-emerald-700',
        pill: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        text: 'text-emerald-800',
      };

  const categoryName = product.productCategory ||
    productTypes.find((type) => type.id === product.productType)?.name ||
    typeConfig.name;

  const detailFields = [
    { label: '商品货号', value: rawProduct.sku || rawProduct.spu || rawProduct.productCode || product.id },
    { label: '商品分类', value: categoryName },
    { label: '商品类型', value: typeConfig.name },
    { label: '供货方式', value: product.supplyMethods?.join(' / ') || product.sourceMode },
    { label: '供应商', value: product.supplier.name },
    { label: '发货时效', value: typeConfig.showLogistics ? '24H现货 / 3-7天预售' : '无需物流' },
    { label: '库存能力', value: typeConfig.showStock ? `现货 ${product.stats.stock} · 预售 ${product.stats.presale}` : '服务/虚拟交付' },
    { label: '授权项目', value: authProjectName },
  ].filter((item) => item.value);

  const auditBasicFields = [
    { label: '商品标题', value: product.title },
    { label: '商品类目', value: rawProduct.category || categoryName },
    { label: '商品类型', value: rawProduct.productTypeLabel || typeConfig.name },
    { label: '品牌', value: rawProduct.brand || '待补充' },
    { label: '商品条形码', value: rawProduct.barcode || '待补充' },
    { label: '规格型号', value: rawProduct.specs || '待补充' },
    { label: '计量单位', value: rawProduct.unit || '待补充' },
    { label: '物流重量', value: rawProduct.weight ? `${rawProduct.weight} kg` : '待补充' },
    { label: '材质成分', value: rawProduct.material || '待补充' },
    { label: '产地 / 发货地', value: rawProduct.origin || '待补充' },
  ];
  const auditPricingFields = [
    { label: '供货成本', value: `¥${product.price.cost}` },
    { label: '建议零售价', value: `¥${product.price.retail}` },
    { label: '一件代发价', value: `¥${product.price.dropshipPrice}` },
    { label: '预计毛利率', value: `${product.price.margin}%` },
  ];
  const auditFulfillmentFields = [
    { label: '供货方式', value: product.supplyMethods?.join(' / ') || product.sourceMode },
    { label: '现货库存', value: rawProduct.supplyModes?.includes('available') ? `${product.stats.stock} 件` : '未开启' },
    { label: '现货时效', value: rawProduct.supplyModes?.includes('available') ? (rawProduct.availableDeliveryTime || '待补充') : '—' },
    { label: '预售库存', value: rawProduct.supplyModes?.includes('presale') ? `${product.stats.presale} 件` : '未开启' },
    { label: '预售时长', value: rawProduct.supplyModes?.includes('presale') ? (rawProduct.presaleDuration ? `${rawProduct.presaleDuration} 天` : '待补充') : '—' },
    { label: '运费设置', value: rawProduct.shippingType || '待补充' },
  ];
  const auditMarketingMaterials = [
    { id: 'scene', label: '场景图', value: rawProduct.sceneAssetCount ?? rawProduct.sceneImages?.length ?? 0, total: 5, description: '真实使用场景、人群与氛围表达', Icon: ImageIcon },
    { id: 'video', label: '商品视频', value: rawProduct.videoAssetCount ?? rawProduct.videos?.length ?? 0, total: 5, description: '功能演示、开箱、口播与短视频素材', Icon: Video },
    { id: 'marketing-main', label: '营销主图', value: rawProduct.marketingAssetSummary?.main || 0, total: 3, description: '投放、种草与活动主视觉', Icon: Target },
    { id: 'marketing-banner', label: '营销 Banner', value: rawProduct.marketingAssetSummary?.banner || 0, total: 3, description: '渠道横幅、利益点与活动头图', Icon: ImageIcon },
  ];
  const auditMarketingAssetCount = auditMarketingMaterials.reduce((total, item) => total + Number(item.value), 0);
  const auditMarketingCapacity = auditMarketingMaterials.reduce((total, item) => total + item.total, 0);
  const auditMarketingChannels = [
    { id: 'douyin', name: '抖音商城', note: '内容电商 · 强卖点与短视频' },
    { id: 'kuaishou', name: '快手小店', note: '信任成交 · 场景与口碑' },
    { id: 'wechat', name: '微信小店', note: '私域成交 · 简洁详情与分享' },
    { id: 'taobao', name: '淘宝', note: '搜索货架 · 属性与长图详情' },
    { id: 'jd', name: '京东', note: '品质货架 · 参数与服务保障' },
  ];
  const activeMarketingChannel = auditMarketingChannels.find((channel) => activeMarketingScope === `channel-${channel.id}`);
  const generatedMarketingChannelIds = rawProduct.marketingChannelVersions || [];

  const handleAuthClick = () => {
    if (onAuthAction) {
      onAuthAction(product, authActionLabel);
      return;
    }

    toast.info(isApplyingAuth ? '授权申请审核中' : '请先申请项目授权', {
      description: `${authProjectName} · 授权通过后可经营当前商品`,
    });
  };

  const selectHeroMediaCategory = (category: HeroMediaCategory) => {
    setActiveMediaCategory(category);
  };

  const moveWithinMediaGroup = (direction: -1 | 1) => {
    if (!activeMediaGroup || activeMediaGroup.items.length < 2) return;
    setActiveMediaPosition((current) => ({
      ...current,
      [activeMediaGroup.category]: (safeActiveMediaIndex + direction + activeMediaGroup.items.length) % activeMediaGroup.items.length,
    }));
  };

  const handleHeroTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    heroTouchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleHeroTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = heroTouchStartX.current;
    heroTouchStartX.current = null;
    if (startX == null || !activeMediaGroup || activeMediaGroup.items.length < 2) return;
    const deltaX = event.changedTouches[0]?.clientX - startX;
    if (Math.abs(deltaX) < 36) return;
    moveWithinMediaGroup(deltaX > 0 ? -1 : 1);
  };

  const handleAuditApprove = () => {
    if (hasBlockingAuditIssues) {
      setActiveTab('商品基础');
      toast.error(auditMode?.approvalBlockedReason || `请先补齐 ${blockingIssueCount} 项准入资料`);
      auditMode?.onSupplement();
      return;
    }
    auditMode?.onApprove();
  };

  // 价格展示逻辑
  const renderPriceSection = () => {
    if (typeConfig.priceLayout === 'cross-border') {
      return (
        <div className="flex items-end justify-between px-0.5 gap-1">
          {/* 左列：囤货模式（推荐） */}
          {product.price.bulkPrice != null && (
            <div className="flex flex-col items-start gap-0.5">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">进货价</span>
              </div>
              <span className="font-black text-black leading-none font-mono text-[16px] tracking-tight">¥{product.price.bulkPrice}</span>
            </div>
          )}
          
          {/* 新增列：一件代发模式 */}
          {product.price.dropshipPrice != null && (
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">一件代发</span>
              </div>
              <span className="text-[16px] font-bold text-black leading-none font-mono">¥{product.price.dropshipPrice}</span>
            </div>
          )}
          
          {/* 中列：CPS代发模式 */}
          {product.price.commission != null && product.price.commission > 0 && (
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">CPS佣金</span>
                {product.price.commissionRate != null && (
                  <span className="text-[7px] font-black bg-black text-[#CCFF00] px-1 py-0.5 rounded-[2px] leading-none">{product.price.commissionRate}%</span>
                )}
              </div>
              <span className="text-[16px] font-bold text-black leading-none font-mono">¥{product.price.commission}</span>
            </div>
          )}
          
          {/* 右列：成交价 */}
          {product.price.retail != null && (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[9px] text-gray-600 leading-none scale-90 mx-[0px] my-[4px] font-bold">成交价</span>
              <span className="text-[14px] font-bold text-gray-600 leading-none font-mono">¥{product.price.retail}</span>
            </div>
          )}
          
          {/* 最右列：零售价（划掉） */}
          {product.price.listPrice != null && (
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-[9px] text-gray-400 leading-none scale-90 mx-[0px] my-[4px] font-bold">零售价</span>
              <span className="text-[14px] font-bold text-gray-400 leading-none font-mono line-through">¥{product.price.listPrice}</span>
            </div>
          )}
        </div>
      );
    } else if (typeConfig.priceLayout === 'cps') {
      return (
        <div className="flex items-end justify-between px-1 gap-2">
          <div className="flex flex-col items-start gap-0.5">
            <div className="flex items-center gap-1 mb-0.5">
              <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">推广佣金</span>
              <span className="text-[7px] font-black bg-black text-[#CCFF00] px-1 py-0.5 rounded-[2px] leading-none">{product.price.commissionRate?.toFixed(0)}%</span>
            </div>
            <span className="font-black text-black leading-none font-mono text-[20px] tracking-tight">¥{product.price.commission}</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] text-black leading-none font-bold mb-1">商品价</span>
            <span className="text-[16px] font-bold text-black leading-none font-mono">¥{product.price.retail}</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <div className="px-1.5 py-0.5 rounded bg-[#CCFF00] mb-0.5 border border-black/10">
              <span className="text-[8px] font-bold text-black leading-none">零成本</span>
            </div>
            <span className="text-[16px] font-bold text-gray-800 leading-none font-mono">¥0</span>
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex items-end justify-between px-0.5 gap-1">
          {/* 左列：囤货模式（推荐） */}
          {product.price.bulkPrice != null && (
            <div className="flex flex-col items-start gap-0.5">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">进货价</span>
              </div>
              <span className="font-black text-black leading-none font-mono text-[16px] tracking-tight">¥{product.price.bulkPrice}</span>
            </div>
          )}
          
          {/* 新增列：一件代发模式 */}
          {product.price.dropshipPrice != null && (
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">一件代发</span>
              </div>
              <span className="text-[16px] font-bold text-black leading-none font-mono">¥{product.price.dropshipPrice}</span>
            </div>
          )}
          
          {/* 中列：CPS代发模式 */}
          {product.price.commission != null && product.price.commission > 0 && (
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">CPS佣金</span>
                {product.price.commissionRate != null && (
                  <span className="text-[7px] font-black bg-black text-[#CCFF00] px-1 py-0.5 rounded-[2px] leading-none">{product.price.commissionRate}%</span>
                )}
              </div>
              <span className="text-[16px] font-bold text-black leading-none font-mono">¥{product.price.commission}</span>
            </div>
          )}
          
          {/* 右列：成交价 */}
          {product.price.retail != null && (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[9px] text-gray-600 leading-none scale-90 mx-[0px] my-[4px] font-bold">成交价</span>
              <span className="text-[14px] font-bold text-gray-600 leading-none font-mono">¥{product.price.retail}</span>
            </div>
          )}
          
          {/* 最右列：零售价（划掉） */}
          {product.price.listPrice != null && (
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-[9px] text-gray-400 leading-none scale-90 mx-[0px] my-[4px] font-bold">零售价</span>
              <span className="text-[14px] font-bold text-gray-400 leading-none font-mono line-through">¥{product.price.listPrice}</span>
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] relative overflow-hidden">
      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-28 no-scrollbar">
        {/* Product Image */}
        <div
          className="relative aspect-square w-full bg-white overflow-hidden touch-pan-y"
          onTouchStart={handleHeroTouchStart}
          onTouchEnd={handleHeroTouchEnd}
        >
          {activeMedia?.kind === 'video' ? (
            <video
              key={activeMedia.id}
              src={activeMedia.src}
              poster={product.images[0]}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full bg-black object-cover object-top"
            />
          ) : (
            <ImageWithFallback src={activeMedia?.src || product.images[0]} className="w-full h-full object-cover object-top" />
          )}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/35 via-white/10 to-transparent" />
          {isAuthBlocked && (
            <div className="absolute inset-0 bg-gray-100/45 backdrop-grayscale-[0.2]" />
          )}
          <div className="absolute bottom-3 left-4 bg-black/80 backdrop-blur-md text-[#CCFF00] px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border border-[#CCFF00]/20">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-black italic">{auditMode ? `准入 ${auditMode.score}` : `AI 严选指数 ${product.aiAnalysis.score}`}</span>
          </div>
          {activeMediaGroup && activeMediaGroup.items.length > 1 && (
            <div className="absolute bottom-3 left-1/2 z-10 flex max-w-[calc(100%-176px)] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-xl border border-white/30 bg-black/75 p-1.5 shadow-lg backdrop-blur-md no-scrollbar">
              {activeMediaGroup.items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`查看${heroMediaLabels[activeMediaCategoryKey]}第${index + 1}张`}
                  aria-current={safeActiveMediaIndex === index}
                  onClick={() => setActiveMediaPosition((current) => ({ ...current, [activeMediaCategoryKey]: index }))}
                  className={`h-9 w-9 shrink-0 overflow-hidden rounded-lg border-2 transition-transform ${safeActiveMediaIndex === index ? 'scale-105 border-[#CCFF00]' : 'border-transparent opacity-70'}`}
                >
                  {item.kind === 'video' ? (
                    <span className="flex h-full w-full items-center justify-center bg-gray-900 text-white"><Video className="h-3.5 w-3.5" /></span>
                  ) : (
                    <ImageWithFallback src={item.src} alt={`${heroMediaLabels[activeMediaCategoryKey]}缩略图 ${index + 1}`} className="h-full w-full object-cover" />
                  )}
                </button>
              ))}
            </div>
          )}
          <div className="absolute bottom-[58px] right-4 z-10 flex gap-2">
            <button aria-label="分享商品" onClick={() => toast.success('商品分享链接已复制')} className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-600 shadow-md backdrop-blur-md active:scale-95">
              <Share2 className="h-4 w-4" />
            </button>
            <button aria-label="收藏商品" onClick={() => toast.success('已收藏商品')} className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-100 bg-white/95 text-gray-600 shadow-md backdrop-blur-md active:scale-95">
              <Heart className="h-4 w-4" />
            </button>
          </div>
          {heroMediaGroups.length > 1 && (
            <div className="absolute bottom-3 right-4 flex max-w-[calc(100%-126px)] items-center gap-1 rounded-full border border-white/25 bg-black/80 p-1 shadow-lg backdrop-blur-md">
              {heroMediaGroups.map((group) => {
                const active = group.category === activeMediaCategoryKey;
                const Icon = group.category === 'video' ? Video : ImageIcon;
                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => selectHeroMediaCategory(group.category)}
                    aria-pressed={active}
                    aria-label={`切换至${heroMediaLabels[group.category]}`}
                    className={`flex h-7 items-center gap-1 rounded-full px-2 text-[9px] font-black transition-colors ${active ? 'bg-[#CCFF00] text-black' : 'text-white/85 hover:bg-white/15'}`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{heroMediaLabels[group.category]}{group.items.length > 1 ? ` ${group.items.length}` : ''}</span>
                  </button>
                );
              })}
            </div>
          )}
          {activeMediaGroup && activeMediaGroup.items.length > 1 && (
            <div className="absolute left-4 top-3 flex h-7 items-center gap-1 rounded-full bg-white/90 px-1 shadow-sm backdrop-blur-md">
              <button type="button" aria-label={`查看上一张${heroMediaLabels[activeMediaCategoryKey]}`} onClick={() => moveWithinMediaGroup(-1)} className="flex h-6 w-6 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100">
                <ChevronRight className="h-3.5 w-3.5 rotate-180" />
              </button>
              <span className="min-w-7 text-center text-[9px] font-black text-gray-700">{safeActiveMediaIndex + 1}/{activeMediaGroup.items.length}</span>
              <button type="button" aria-label={`查看下一张${heroMediaLabels[activeMediaCategoryKey]}`} onClick={() => moveWithinMediaGroup(1)} className="flex h-6 w-6 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100">
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Price & Title Section */}
        <div className="bg-white -mt-3 rounded-t-[20px] relative z-10 p-4 shadow-sm mb-2">
           <div className="mb-4">
               <div className="flex items-start justify-between gap-3 mb-2.5">
                 <h1 className="text-xl font-black text-gray-900 leading-tight min-w-0">
                   {product.title}
                 </h1>
                 {auditMode ? (
                   <span className="shrink-0 mt-0.5 rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-black leading-none text-amber-700">待审核</span>
                 ) : (
                   <span className={`shrink-0 mt-0.5 px-2 py-1 rounded-full border text-[10px] font-black leading-none whitespace-nowrap ${authTone.pill}`}>
                     {authStatusLabel}
                   </span>
                 )}
               </div>
               
               <div className="flex flex-col gap-1.5 mt-1">
                  <div className="flex flex-wrap gap-1.5 items-center">
                      <span className="text-[10px] px-1.5 py-1 rounded-[4px] font-bold border border-[#CCFF00] bg-[#CCFF00]/10 text-black leading-none flex items-center gap-1">
                          {typeConfig.emoji} {typeConfig.name}
                      </span>
                      
                      {product.aiAnalysis.tags.slice(0, 1).map((tag: string) => (
                         <span key={tag} className="text-[10px] px-1.5 py-1 rounded-[4px] font-bold border border-gray-100 bg-white text-gray-400 leading-none">
                            {tag}
                         </span>
                      ))}
                      {product.aiAnalysis.tags.length > 1 && (
                        <span className="text-[10px] px-1.5 py-1 rounded-[4px] font-bold border border-gray-200 bg-gray-50 text-gray-500 leading-none">
                          +{product.aiAnalysis.tags.length - 1}
                        </span>
                      )}
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200 flex items-center gap-1">
                         <Package className="w-2.5 h-2.5" />
                         {product.sourceMode}
                      </span>
                      
                      {/* 供货方式标签 - 显示所有进货形式（过滤掉"纯CPS"和主要供货方式） */}
                      {product.supplyMethods && product.supplyMethods
                        .filter((method: string) => method !== '纯CPS' && method !== product.sourceMode)
                        .slice(0, 2)
                        .map((method: string, index: number) => {
                          // 为不同的进货形式分配边框和背景颜色
                          const colorConfig = [
                            { border: '#A78BFA', bg: '#FAF5FF' }, // 紫色
                            { border: '#FBBF24', bg: '#FFFBEB' }, // 黄色
                            { border: '#FB923C', bg: '#FFF7ED' }, // 橙色
                          ];
                          const colors = colorConfig[index % colorConfig.length];
                          
                          return (
                            <span 
                              key={method} 
                              className="px-1.5 py-1 rounded-[3px] font-bold leading-none text-[9px]"
                              style={{ 
                                backgroundColor: colors.bg,
                                borderWidth: '1.5px',
                                borderStyle: 'solid',
                                borderColor: colors.border,
                                color: '#6B7280'
                              }}
                            >
                              {method}
                            </span>
                          );
                        })}
                      {product.supplyMethods &&
                        product.supplyMethods.filter((method: string) => method !== '纯CPS' && method !== product.sourceMode).length > 2 && (
                          <span className="text-[9px] px-1.5 py-1 rounded-[3px] font-bold leading-none bg-gray-50 border border-gray-200 text-gray-500">
                            +{product.supplyMethods.filter((method: string) => method !== '纯CPS' && method !== product.sourceMode).length - 2}
                          </span>
                      )}
                      
                      {/* CPS平台渠道标签 - 使用粉色系 */}
                      {product.cpsChannels && product.cpsChannels.length > 0 && (
                        <>
                          {product.cpsChannels.slice(0, 3).map((cpsId: string) => {
                            // CPS平台配置
                            const cpsConfig: Record<string, { displayName: string; fullName: string }> = {
                              'wechat_shop': { displayName: '微信CPS', fullName: '微信小店CPS' },
                              'taobao_union': { displayName: '淘宝CPS', fullName: '淘宝联盟CPS' },
                              'jd_union': { displayName: '京东CPS', fullName: '京东联盟CPS' },
                              'pdd_union': { displayName: '拼多多CPS', fullName: '拼多多联盟CPS' },
                              'douyin_union': { displayName: '抖音CPS', fullName: '抖音精选联盟CPS' },
                              'kuaishou_union': { displayName: '快手CPS', fullName: '快手联盟CPS' },
                              'xiaohongshu_union': { displayName: '小红书CPS', fullName: '小红书联盟CPS' },
                              'meituan_union': { displayName: '美团CPS', fullName: '美团联盟CPS' },
                              'suning_union': { displayName: '苏宁CPS', fullName: '苏宁联盟CPS' },
                              'vip_union': { displayName: '唯品会CPS', fullName: '唯品会联盟CPS' },
                              'dewu_union': { displayName: '得物CPS', fullName: '得物联盟CPS' },
                            };
                            const cps = cpsConfig[cpsId];
                            if (!cps) return null;
                            
                            return (
                              <span 
                                key={cpsId} 
                                className="text-[9px] px-1.5 py-1 rounded-[3px] font-bold leading-none"
                                style={{ 
                                  backgroundColor: '#FDF2F8',
                                  borderWidth: '1.5px',
                                  borderStyle: 'solid',
                                  borderColor: '#F472B6',
                                  color: '#6B7280'
                                }}
                                title={cps.fullName}
                              >
                                {cps.displayName}
                              </span>
                            );
                          })}
                          {product.cpsChannels.length > 3 && (
                            <span 
                              className="text-[9px] px-1.5 py-1 rounded-[3px] font-bold leading-none"
                              style={{ 
                                backgroundColor: '#F9FAFB',
                                borderWidth: '1.5px',
                                borderStyle: 'solid',
                                borderColor: '#D1D5DB',
                                color: '#6B7280'
                              }}
                            >
                              +{product.cpsChannels.length - 3}
                            </span>
                          )}
                        </>
                      )}
                      
                      {/* 官方收单渠道Logo - 独立一行 */}
                      {product.officialChannels && product.officialChannels.length > 0 && (
                        <div className="flex items-center gap-1 flex-wrap w-full">
                          <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                          <div className="flex items-center gap-0.5 flex-wrap">
                            {product.officialChannels.slice(0, 5).map((channelId: string) => {
                              const logoStyle = getPlatformLogoStyle(channelId);
                              
                              return (
                                <div
                                  key={channelId}
                                  className="relative w-5 h-5 rounded-[3px] overflow-hidden border border-gray-200"
                                  style={{ 
                                    backgroundColor: logoStyle.useLogo ? '#fff' : logoStyle.backgroundColor 
                                  }}
                                  title={logoStyle.platformName}
                                >
                                  {logoStyle.useLogo ? (
                                    <div
                                      className="w-full h-full"
                                      style={{
                                        backgroundImage: logoStyle.backgroundImage,
                                        backgroundPosition: logoStyle.backgroundPosition,
                                        backgroundSize: `${SPRITE_CONFIG.logoWidth * 6}px ${SPRITE_CONFIG.logoHeight * 8}px`,
                                        backgroundRepeat: 'no-repeat'
                                      }}
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-white text-[9px] font-bold leading-none">
                                      {logoStyle.shortName}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                            {/* 超过5个时显示"+N" */}
                            {product.officialChannels.length > 5 && (
                              <div className="flex items-center justify-center w-5 h-5 rounded-[3px] bg-gray-100 text-gray-600 text-[8px] font-bold leading-none border border-gray-200">
                                +{product.officialChannels.length - 5}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* 跨境电商产品的默认收单渠道 */}
                      {product.productType === 'cross-border' && (!product.officialChannels || product.officialChannels.length === 0) && (
                        <div className="flex items-center gap-1 flex-wrap w-full">
                          <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                          <div className="flex items-center gap-0.5 flex-wrap">
                            {['tmall', 'douyin', 'jd', 'platform_miniapp'].map((channelId) => {
                              const logoStyle = getPlatformLogoStyle(channelId);
                              
                              return (
                                <div
                                  key={channelId}
                                  className="relative w-5 h-5 rounded-[3px] overflow-hidden border border-gray-200"
                                  style={{ 
                                    backgroundColor: logoStyle.useLogo ? '#fff' : logoStyle.backgroundColor 
                                  }}
                                  title={logoStyle.platformName}
                                >
                                  {logoStyle.useLogo ? (
                                    <div
                                      className="w-full h-full"
                                      style={{
                                        backgroundImage: logoStyle.backgroundImage,
                                        backgroundPosition: logoStyle.backgroundPosition,
                                        backgroundSize: `${SPRITE_CONFIG.logoWidth * 6}px ${SPRITE_CONFIG.logoHeight * 8}px`,
                                        backgroundRepeat: 'no-repeat'
                                      }}
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-white text-[9px] font-bold leading-none">
                                      {logoStyle.shortName}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
	                  </div>
	               </div>
	           </div>

             {auditMode && (
               <button
                 type="button"
                 onClick={() => setActiveTab('商品详情')}
                 className={`mb-3 flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left ${hasBlockingAuditIssues ? 'border-amber-200 bg-amber-50' : 'border-lime-200 bg-lime-50'}`}
               >
                 <div className="flex min-w-0 items-center gap-2">
                   {hasBlockingAuditIssues ? <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" /> : <ShieldCheck className="h-4 w-4 shrink-0 text-lime-700" />}
                   <div className="min-w-0">
                     <div className="text-[11px] font-black text-gray-900">{hasBlockingAuditIssues ? `准入资料待补 ${blockingIssueCount} 项` : '准入资料齐全，可进入审核确认'}</div>
                     <div className="mt-0.5 truncate text-[9px] font-medium text-gray-500">{hasBlockingAuditIssues ? '补齐商品基础信息与图文详情后才可审核通过' : '推广素材可在进入供品中心后继续完善'}</div>
                   </div>
                 </div>
                 <span className="shrink-0 text-[9px] font-black text-gray-700">查看</span>
               </button>
             )}

             {product.needsAuth && (
               <div className={`mb-3 rounded-xl border p-2.5 ${authTone.wrap}`}>
                 <div className="flex items-start gap-2">
                   <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${authTone.icon}`}>
                     {isApplyingAuth ? <Clock className="w-3.5 h-3.5" /> : isAuthBlocked ? <AlertCircle className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                   </div>
                   <div className="min-w-0 flex-1">
                     <div className="flex items-center justify-between gap-2 mb-1">
                       <span className="text-[12px] font-black text-gray-900">项目经营权限</span>
                       <span className={`px-2 py-1 rounded-full border text-[10px] font-black leading-none whitespace-nowrap ${authTone.pill}`}>
                         {authStatusLabel}
                       </span>
                     </div>
                     <p className={`text-[10px] leading-relaxed ${authTone.text}`}>
                       {isApplyingAuth
                         ? `${authProjectName} 授权申请审核中，预计24小时内完成审核，可随时查看进度。`
                         : isAuthBlocked
                           ? `需申请「${authProjectName}」项目授权后经营，本次授权仅针对当前项目和当前商品。`
                           : `已获得「${authProjectName}」项目授权，可经营当前商品。`}
                     </p>
                     {isAuthBlocked && (
                       <div className="mt-1.5 flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                         <CheckCircle className="w-3 h-3 text-gray-400" />
                         <span>价格、库存和素材仅供选品审核参考</span>
                       </div>
                     )}
                   </div>
                 </div>
               </div>
             )}
	           
	           <div className="h-px bg-gray-100 w-full mb-4" />

           <div className="mb-3">
              {renderPriceSection()}
           </div>

           <div className="flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                 <div className="bg-gray-50 flex items-center justify-between rounded-[6px] border border-gray-100 p-2 shadow-sm">
                     <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-gray-500 font-medium">现货库存</span>
                        <span className="font-bold text-black text-[14px] leading-none font-mono">
                           {product.stats.stock || (product.stats.salesNumber * 0.15).toFixed(0)}
                        </span>
                     </div>
                     <span className="text-[10px] text-black bg-[#CCFF00] px-1.5 py-0.5 rounded-[4px] font-bold border border-black/5 shadow-sm">
                        24H发货
                     </span>
                 </div>
                 <div className="bg-white flex items-center justify-between rounded-[6px] border border-dashed border-gray-300 p-2 shadow-sm">
                     <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-gray-500 font-medium">预售库存</span>
                        <span className="font-bold text-gray-900 text-[14px] leading-none font-mono">
                           {product.stats.presale || (product.stats.salesNumber * 0.05).toFixed(0)}
                        </span>
                     </div>
                     <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-[4px] font-medium">
                        3-7天发货
                     </span>
                 </div>
              </div>

              <div className="bg-gray-50/50 rounded-lg p-3 border border-gray-100/50">
                 <div className="flex items-center gap-1.5 mb-2">
                    <BarChart3 className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-[11px] font-bold text-gray-900">全网数据分析</span>
                 </div>
                 
                 <div className="grid grid-cols-4 divide-x divide-gray-200/50">
                     <div className="flex flex-col items-center gap-1 px-1">
                         <span className="text-[10px] text-gray-400">总销量</span>
                         <span className="font-bold text-gray-900 text-[13px] font-mono leading-none">
                            {product.stats.sales}
                         </span>
                     </div>
                     <div className="flex flex-col items-center gap-1 px-1">
                         <span className="text-[10px] text-gray-400">月销量</span>
                         <span className="font-bold text-gray-900 text-[13px] font-mono leading-none">
                            {(product.stats.salesNumber / 12).toFixed(0)}
                         </span>
                     </div>
                     <div className="flex flex-col items-center gap-1 px-1">
                         <span className="text-[10px] text-gray-400">分享数</span>
                         <span className="font-bold text-gray-900 text-[13px] font-mono leading-none">
                            {(product.stats.salesNumber * 0.08).toFixed(0)}
                         </span>
                     </div>
                     <div className="flex flex-col items-center gap-1 px-1">
                         <span className="text-[10px] text-gray-400">转化率</span>
                         <span className="font-bold text-[#CCFF00] bg-black px-1 rounded-[2px] text-[12px] font-mono leading-tight">
                            {((product.stats.salesNumber % 50) / 10 + 2).toFixed(1)}%
                         </span>
                     </div>
                 </div>
              </div>
           </div>
        </div>

        {/* AI Analysis Card */}
        <div className="mx-4 mb-4">
           <div className="bg-black text-white rounded-2xl p-4 relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[60px] opacity-10"></div>
              <div className="flex items-center gap-2 mb-3 relative z-10">
                 <div className="w-6 h-6 rounded-full bg-[#CCFF00] flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-black fill-current" />
                 </div>
                 <span className="text-sm font-bold italic">{auditMode ? 'AI 审核结论' : 'AI 选品官建议'}</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed relative z-10">
                 {auditMode?.reason || product.aiAnalysis.reason}
              </p>
              
              <div className="grid grid-cols-3 gap-3 mt-4 relative z-10">
                 {(auditMode ? [
                   ['商品基础', auditMode.issueCount > 0 ? '待补' : '通过', auditMode.issueCount > 0 ? 'text-amber-300' : 'text-[#CCFF00]'],
                   ['策略定价', '通过', 'text-[#CCFF00]'],
                   ['供应履约', '通过', 'text-[#CCFF00]'],
                   ['推广素材', '待补', 'text-amber-300'],
                 ] : [
                   ['市场潜力', 'High', 'text-[#CCFF00]'],
                   ['竞争程度', 'Medium', 'text-blue-400'],
                   ['风险指数', 'Low', 'text-green-400'],
                 ]).map(([label, value, tone]) => (
                   <div key={label} className="bg-white/10 rounded-lg p-2 text-center backdrop-blur-sm border border-white/5">
                     <div className="text-[9px] text-gray-400 mb-0.5">{label}</div>
                     <div className={`${tone} font-bold text-xs`}>{value}</div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Supplier Info */}
        <div className="mx-4 mb-4 bg-white rounded-xl p-3 shadow-sm flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                 <Store className="w-5 h-5 text-gray-400" />
              </div>
              <div>
                 <div className="text-sm font-bold flex items-center gap-1">
                    {product.supplier.name}
                    <span className="px-1.5 py-0.5 bg-[#CCFF00]/20 text-black text-[9px] rounded-sm scale-90 origin-left">KA</span>
                 </div>
                 <div className="text-[10px] text-gray-400 flex items-center gap-2">
                    <span>商品 128</span>
                    <span>评分 {product.supplier.score}</span>
                 </div>
              </div>
           </div>
           {!auditMode && (
             <button className="px-3 py-1.5 border border-black/10 rounded-full text-[10px] font-bold hover:bg-black hover:text-[#CCFF00] transition-colors">
                进店逛逛
             </button>
           )}
        </div>

        {/* Tabs */}
        <div className="bg-white mt-2 pb-10">
           <div className="flex border-b border-gray-100 sticky top-0 bg-white z-10">
              {detailTabs.map((tab) => (
                 <button 
                   key={tab}
                   onClick={() => setActiveTab(tab)}
                   className={`flex-1 py-3 text-xs font-bold relative transition-colors ${activeTab === tab ? 'text-black' : 'text-gray-400'}`}
                 >
                    {tab}
                    {activeTab === tab && (
                       <motion.div 
                         layoutId="activeTab"
                         className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#CCFF00] rounded-full"
                       />
                    )}
                 </button>
              ))}
           </div>
           
           <div className="p-4 min-h-[300px]">
              {(activeTab === '商品详情' || activeTab === '商品基础') && (
                 <div className="space-y-3">
                    <div className="rounded-xl border border-gray-100 bg-white p-3">
                       <div className="flex items-center justify-between mb-2.5">
                          <div className="flex items-center gap-1.5">
                             <Tag className="w-3.5 h-3.5 text-gray-500" />
                             <span className="text-[12px] font-black text-gray-900">{auditMode ? '基础属性' : '商品详情字段'}</span>
                          </div>
                          <span className="text-[9px] font-bold text-gray-400">自动同步</span>
                       </div>
                       <div className="grid grid-cols-2 gap-2">
                          {(auditMode ? auditBasicFields : detailFields).map((field) => (
                            <div key={field.label} className="rounded-lg bg-gray-50 px-2.5 py-2">
                              <div className="text-[9px] font-bold text-gray-400 mb-1">{field.label}</div>
                              <div className="text-[11px] font-black text-gray-900 leading-snug line-clamp-2">{field.value}</div>
                            </div>
                          ))}
                       </div>
                    </div>
                    <div className="rounded-xl border border-gray-100 bg-white p-3">
                       <div className="flex items-center justify-between mb-2.5">
                          <div className="flex items-center gap-1.5">
                             <Package className="w-3.5 h-3.5 text-gray-500" />
                             <span className="text-[12px] font-black text-gray-900">商品图文详情</span>
                          </div>
                          <span className="text-[9px] font-bold text-gray-400">详情图 / 参数图</span>
                       </div>
                       <p className="mb-3 text-[10px] leading-4 text-gray-500">{rawProduct.description || product.subtitle || '暂无商品图文介绍。'}</p>
                       {product.detailMedia.length > 0 ? (
                         <div className="space-y-2">
                           {product.detailMedia.map((item, index) => (
                             <div key={item.id} className="overflow-hidden rounded-xl border border-gray-100 bg-[#F3F4F6]">
                               <ImageWithFallback src={item.src} alt={`${product.title}详情图 ${index + 1}`} className="h-auto w-full object-contain" />
                             </div>
                           ))}
                         </div>
                       ) : (
                         <div className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-amber-200 bg-amber-50/60 px-4 text-center text-gray-500">
                           <Layers className="mb-1.5 h-5 w-5 text-amber-500" />
                           <span className="text-xs font-black text-gray-700">详情图待补</span>
                           <span className="mt-1 text-[9px] leading-4 text-gray-500">请补充参数图、使用说明或图文详情后重新提交审核</span>
                         </div>
                       )}
                    </div>
                    <div className="text-center text-xs text-gray-400 py-4">
                       - 到底了 -
                    </div>
                 </div>
              )}
              {activeTab === '策略定价' && auditMode && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-gray-100 bg-white p-3">
                    <div className="mb-2.5 flex items-center gap-1.5"><DollarSign className="h-3.5 w-3.5 text-gray-500" /><span className="text-[12px] font-black text-gray-900">策略定价</span><span className="ml-auto text-[9px] font-bold text-gray-400">自动同步</span></div>
                    <div className="grid grid-cols-2 gap-2">{auditPricingFields.map((field) => <div key={field.label} className="rounded-lg bg-gray-50 px-2.5 py-2"><div className="text-[9px] font-bold text-gray-400">{field.label}</div><div className="mt-1 text-[13px] font-black text-gray-900">{field.value}</div></div>)}</div>
                  </div>
                  <div className="rounded-xl border border-lime-200 bg-lime-50 p-3"><p className="text-[10px] font-black text-lime-800">价格说明</p><p className="mt-1 text-[10px] leading-4 text-gray-600">供货成本、建议零售价与代发价格均以编辑页提交内容为准。</p></div>
                </div>
              )}
               {activeTab === '推广素材' && (
                 auditMode ? (
                   <div className="space-y-3">
                     <div className="flex items-start justify-between gap-3 px-0.5">
                       <div>
                         <h3 className="text-[13px] font-black text-gray-900">推广素材</h3>
                         <p className="mt-0.5 text-[9px] font-medium leading-4 text-gray-500">通用素材与渠道内容和编辑页保持同步</p>
                       </div>
                       <span className="shrink-0 rounded-md bg-lime-50 px-2 py-1 text-[9px] font-black text-lime-700">{auditMarketingAssetCount}/{auditMarketingCapacity} 已同步</span>
                     </div>

                     <div className="flex gap-1 overflow-x-auto rounded-xl border border-gray-200 bg-white p-1 shadow-sm no-scrollbar">
                       {[{ id: 'base', label: '通用素材', count: `${auditMarketingAssetCount}/${auditMarketingCapacity}` }, ...auditMarketingChannels.map((channel) => ({ id: `channel-${channel.id}`, label: channel.name, count: generatedMarketingChannelIds.includes(channel.id) ? '已生成' : '待适配' }))].map((item) => (
                         <button
                           key={item.id}
                           type="button"
                           onClick={() => setActiveMarketingScope(item.id)}
                           className={`flex h-12 min-w-[78px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg px-2 transition-colors ${activeMarketingScope === item.id ? 'bg-black text-[#CCFF00]' : 'bg-gray-50 text-gray-500'}`}
                         >
                           <span className="whitespace-nowrap text-[10px] font-black">{item.label}</span>
                           <span className="text-[8px] font-bold opacity-70">{item.count}</span>
                         </button>
                       ))}
                     </div>

                     {activeMarketingScope === 'base' ? (
                       <div className="space-y-2">
                         <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                           <div className="flex items-start justify-between gap-3">
                             <div>
                               <div className="flex items-center gap-1.5"><ImageIcon className="h-4 w-4 text-gray-700" /><h4 className="text-[12px] font-black text-gray-900">通用素材</h4></div>
                               <p className="mt-1 text-[9px] font-medium leading-4 text-gray-500">通用图片、视频与营销视觉，可复用到各销售渠道</p>
                             </div>
                             <button type="button" onClick={() => auditMode.onAssetAssistant?.('optimize', '通用推广素材')} className="flex h-8 shrink-0 items-center gap-1 rounded-lg bg-black px-2.5 text-[9px] font-black text-[#CCFF00]"><Sparkles className="h-3 w-3" />AI 优化</button>
                           </div>
                         </div>

                         {auditMarketingMaterials.map(({ id, label, value, total, description, Icon }) => (
                           <div key={id} className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                             <div className="flex items-start gap-2">
                               <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${id === 'video' ? 'bg-violet-50 text-violet-700' : 'bg-lime-50 text-lime-700'}`}><Icon className="h-3.5 w-3.5" /></span>
                               <div className="min-w-0 flex-1">
                                 <div className="flex items-center gap-1.5"><h4 className="text-[11px] font-black text-gray-900">{label}</h4><span className="rounded bg-gray-100 px-1 py-0.5 text-[8px] font-black text-gray-500">{value}/{total}</span></div>
                                 <p className="mt-0.5 text-[8px] leading-3 font-medium text-gray-400">{description}</p>
                               </div>
                               <span className={`shrink-0 rounded px-1.5 py-0.5 text-[8px] font-black ${value >= total ? 'bg-lime-50 text-lime-700' : 'bg-amber-50 text-amber-700'}`}>{value >= total ? '已就绪' : '待补充'}</span>
                             </div>
                           </div>
                         ))}
                         <p className="px-1 text-[9px] font-medium leading-4 text-gray-400">编辑页中的素材数量、分类与审核预览一致；渠道版本以通用素材为来源生成。</p>
                       </div>
                     ) : activeMarketingChannel ? (
                       <div className="space-y-3">
                         <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                           <div className="flex items-start justify-between gap-3">
                             <div>
                               <div className="flex items-center gap-1.5"><Store className="h-4 w-4 text-gray-700" /><h4 className="text-[12px] font-black text-gray-900">渠道交付清单</h4><span className="rounded bg-lime-50 px-1.5 py-0.5 text-[8px] font-black text-lime-700">{activeMarketingChannel.name}</span></div>
                               <p className="mt-1 text-[9px] font-medium leading-4 text-gray-500">{activeMarketingChannel.note}</p>
                             </div>
                             <span className={`rounded px-1.5 py-0.5 text-[8px] font-black ${generatedMarketingChannelIds.includes(activeMarketingChannel.id) ? 'bg-lime-50 text-lime-700' : 'bg-gray-100 text-gray-500'}`}>{generatedMarketingChannelIds.includes(activeMarketingChannel.id) ? '已生成' : '待适配'}</span>
                           </div>
                           <div className="mt-3 grid grid-cols-2 gap-2">
                             {[
                               ['标题与卖点', Boolean(rawProduct.description)],
                               ['主图与封面', (rawProduct.mainAssetCount ?? product.media.filter((item) => item.category === 'main').length) > 0],
                               ['详情长图', (rawProduct.detailAssetCount ?? product.detailMedia.length) > 0],
                               ['短视频建议', (rawProduct.videoAssetCount ?? rawProduct.videos?.length ?? 0) > 0],
                             ].map(([label, ready]) => <div key={label as string} className={`rounded-lg border p-2 ${ready ? 'border-lime-200 bg-lime-50' : 'border-gray-100 bg-gray-50'}`}><p className="text-[10px] font-black text-gray-800">{label}</p><p className={`mt-1 text-[8px] font-bold ${ready ? 'text-lime-700' : 'text-gray-400'}`}>{ready ? '素材已就绪' : '待补充'}</p></div>)}
                           </div>
                           <button type="button" onClick={() => auditMode.onAssetAssistant?.('create', `${activeMarketingChannel.name}渠道素材`, activeMarketingChannel.id)} className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-black text-[10px] font-black text-[#CCFF00]"><Sparkles className="h-3.5 w-3.5" />{generatedMarketingChannelIds.includes(activeMarketingChannel.id) ? `更新${activeMarketingChannel.name}渠道版本` : `生成${activeMarketingChannel.name}渠道版本`}</button>
                         </div>
                       </div>
                     ) : null}
                   </div>
                 ) : (
                   <div className="grid grid-cols-2 gap-3">
                     <button type="button" className="min-h-32 bg-black/5 rounded-xl flex flex-col items-center justify-center gap-2 p-4 text-center"><Download className="w-6 h-6 text-gray-400" /><span className="text-xs font-bold text-gray-600">下载朋友圈海报</span></button>
                     <button type="button" className="min-h-32 bg-black/5 rounded-xl flex flex-col items-center justify-center gap-2 p-4 text-center"><Copy className="w-6 h-6 text-gray-400" /><span className="text-xs font-bold text-gray-600">复制推广文案</span></button>
                   </div>
                 )
               )}
              {activeTab === '供应履约' && auditMode && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                  {auditFulfillmentFields.map(({ label, value }) => (
                    <div key={label} className="rounded-xl bg-gray-50 px-3 py-3">
                      <div className="text-[9px] font-bold text-gray-400">{label}</div>
                      <div className="mt-1 text-[11px] font-black text-gray-900">{value}</div>
                    </div>
                  ))}
                  </div>
                  <div className="rounded-xl border border-gray-100 bg-white p-3"><div className="text-[10px] font-black text-gray-900">服务保障</div><div className="mt-2 flex flex-wrap gap-1.5">{rawProduct.serviceGuarantees?.length ? rawProduct.serviceGuarantees.map((item: string) => <span key={item} className="rounded-full bg-lime-50 px-2 py-1 text-[9px] font-black text-lime-800">{item}</span>) : <span className="text-[10px] font-medium text-gray-400">待补充</span>}</div></div>
                </div>
              )}
           </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 pl-4 pr-16 py-3 pb-8 z-30 flex gap-3 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
         {!auditMode && <div className="flex gap-4 px-2 items-center">
            <button className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-black">
               <Store className="w-4 h-4" />
               <span className="text-[9px]">店铺</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-black">
               <MessageSquare className="w-4 h-4" />
               <span className="text-[9px]">客服</span>
            </button>
         </div>}

         {auditMode ? (
            <>
              <button onClick={auditMode.onSupplement} className="flex-1 rounded-full bg-gray-100 text-sm font-black text-gray-700 h-10 flex items-center justify-center">退回处理</button>
              <button onClick={auditMode.onBlacklist} className="w-[72px] rounded-full border border-red-200 bg-red-50 text-[11px] font-black text-red-600 h-10 flex items-center justify-center">黑名单</button>
              <button onClick={handleAuditApprove} className="flex-[1.2] bg-black text-[#CCFF00] rounded-full font-black text-sm h-10 flex items-center justify-center gap-2"><ShieldCheck className="w-4 h-4" />{hasBlockingAuditIssues ? '去补齐资料' : '审核通过'}</button>
            </>
         ) : isAuthBlocked ? (
            <button
              onClick={handleAuthClick}
              className="flex-1 bg-gray-900 text-[#CCFF00] rounded-full font-black text-sm h-10 flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
            >
              {isApplyingAuth ? <Clock className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              {authActionLabel}
            </button>
         ) : role === 'agent' ? (
            <>
               <button className="flex-1 bg-black text-white rounded-full font-bold text-sm h-10 flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
                  <ShoppingBag className="w-4 h-4" />
                  加入购物车
               </button>
               <button className="flex-1 bg-[#CCFF00] text-black rounded-full font-bold text-sm h-10 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(204,255,0,0.4)] active:scale-95 transition-transform hover:bg-[#b3ff00]">
                  <Zap className="w-4 h-4 fill-current" />
                  立即购买
               </button>
            </>
         ) : role === 'supplier' ? (
            <>
               <button className="flex-1 bg-black text-white rounded-full font-bold text-sm h-10 flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
                  <ShoppingBag className="w-4 h-4" />
                  加入进货单
               </button>
               <button className="flex-1 bg-[#CCFF00] text-black rounded-full font-bold text-sm h-10 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(204,255,0,0.4)] active:scale-95 transition-transform hover:bg-[#b3ff00]">
                  <Zap className="w-4 h-4 fill-current" />
                  立即铺货
               </button>
            </>
         ) : (
            <>
               <button className="flex-1 bg-gray-100 text-gray-700 rounded-full font-bold text-sm h-10 flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
                  <BarChart3 className="w-4 h-4" />
                  查看数据
               </button>
               <button className="flex-1 bg-[#CCFF00] text-black rounded-full font-bold text-sm h-10 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(204,255,0,0.4)] active:scale-95 transition-transform hover:bg-[#b3ff00]">
                  <Sparkles className="w-4 h-4 fill-current" />
                  管理商品
               </button>
            </>
         )}
      </div>
    </div>
  );
}
