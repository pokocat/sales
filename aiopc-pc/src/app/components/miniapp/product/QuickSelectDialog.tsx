import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { notifyOrderCreated } from "@aiopc/erp-sync";
import {
  X,
  ShoppingCart,
  Plus,
  Minus,
  MapPin,
  User,
  Check,
  Clock,
  Zap,
  Package,
  AlertCircle,
  Users,
  Warehouse,
  Calendar,
  Search,
  ChevronRight,
  ChevronDown,
  Home,
  TruckIcon,
  Building2,
  Sparkles,
  Megaphone,
  UserPlus,
  ClipboardList,
  List as ListIcon,
  Image as ImageIcon,
  HelpCircle,
  FileText,
} from "lucide-react";
import { AddAddressDialog } from "./AddAddressDialog";
import { ImageWithFallback } from "../../figma/ImageWithFallback";
import { OrderConfirmView } from "./OrderConfirmView";
import { PaymentView } from "./PaymentView";
import { OrderDetailDialog } from "./OrderDetailDialog";

interface QuickSelectDialogProps {
  open: boolean;
  onClose: () => void;
  onCpsPromotion?: () => void;
  /** 从“立即经营”明确进入代发或囤货，避免弹窗用智能推荐覆盖用户选择。 */
  initialIntent?: 'dropship' | 'stock';
  /** 平台端视图：隐藏 CPS 模式、去向只留 2（云仓/自营实体仓）、支持批量阶梯价 */
  isPlatform?: boolean;
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    sourceOriginalPrice: number;
    promotionPrice?: number;
    type: 'physical' | 'virtual' | 'knowledge';
    sku?: string;
    supplierAvatar?: string;
    supplierWechat?: string;
    supplier?: string;
    sourceMode?: 'self' | 'dropship';
    productCategory?: string;
    productType?: string;
    category?: string;
    orderChannel?: string;
    tags?: string[];
    inStock?: number;
    outStock?: number;
    supplyMethods?: string[];
    cpsChannels?: string[];
    officialChannels?: string[];
    marketStock?: number;
    presaleCount?: number;
    canPromote?: boolean;
    cpsCommission?: number;
    cpsRate?: number;
  };
}

const formatDisplayPrice = (value: number | null | undefined, fallback = '待配置') => {
  if (value === null || value === undefined || !Number.isFinite(Number(value)) || Number(value) <= 0) return fallback;
  return `¥${Number(value).toLocaleString('zh-CN', { maximumFractionDigits: 2 })}`;
};

const SKU_OPTIONS = [
  { color: '科技蓝', size: '300ml', stock: 560, price: 75, colorCode: '#00D9FF' },
  { color: '科技蓝', size: '500ml', stock: 1280, price: 68, colorCode: '#00D9FF' },
  { color: '科技蓝', size: '1000ml', stock: 328, price: 65, colorCode: '#00D9FF' },
  { color: '霓虹紫', size: '300ml', stock: 422, price: 75, colorCode: '#B833FF' },
  { color: '霓虹紫', size: '500ml', stock: 856, price: 68, colorCode: '#B833FF' },
  { color: '霓虹紫', size: '1000ml', stock: 215, price: 65, colorCode: '#B833FF' },
  { color: '黑客黑', size: '500ml', stock: 2100, price: 68, colorCode: '#1a1a1a' },
  { color: '赛博红', size: '500ml', stock: 432, price: 68, colorCode: '#FF0055' },
];
/** 规则③：批发价无起量门槛，1件也是批发价
 *  - 平台身份（大批量采货）：min=1（允许 1 件试采）
 *  - 渠道身份（传统小B）：min=10（保持原有 10 件起批）
 *  - CPS 模式：不锁起订（min=0，纯推广单数）
 */
const SKU_MIN_ORDER_AGENT = 10;
const SKU_MIN_ORDER_PLATFORM = 1;
const MIN_ORDER_MODE_CPS = 0;

const normalizeSkuQuantity = (quantity: number, stock: number, minOrder = 1) => {
  if (!Number.isFinite(quantity) || quantity <= 0 || stock < minOrder) return 0;
  return Math.max(minOrder, Math.min(Math.floor(quantity), stock));
};

export function QuickSelectDialog({ open, onClose, onCpsPromotion, initialIntent, product, isPlatform = false }: QuickSelectDialogProps) {
  const [quantity, setQuantity] = useState(isPlatform ? 500 : 100);
  const [selectedSupplier, setSelectedSupplier] = useState("platform");
  const [addressMode, setAddressMode] = useState<"cloud" | "physical" | "agent" | "customer">(isPlatform ? "cloud" : "cloud");
  const [showAddressHelp, setShowAddressHelp] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState("guangzhou");
  const [selectedPhysicalWarehouse, setSelectedPhysicalWarehouse] = useState("wh1");
  const [selectedAgent, setSelectedAgent] = useState("");
  
  // 订单流程状态
  const [orderStep, setOrderStep] = useState<'select' | 'confirm' | 'payment'>('select');
  const [generatedOrderId, setGeneratedOrderId] = useState("");

  // Tab切换模式：① CPS推广 / ② 批发进货（含 autoShip 开关区分代发/囤货）
  // 平台端：强制 wholesale（平台不推广自己商品）
  const [activeMode, setActiveMode] = useState<'cps' | 'wholesale'>(isPlatform ? 'wholesale' : 'cps');
  const [autoShip, setAutoShip] = useState<boolean>(true);

  // 规则③：1件也是批发价 —— 根据身份+模式计算有效起订门槛
  const getEffectiveMinOrder = (mode: 'cps' | 'wholesale' = activeMode) => {
    if (mode === 'cps') return MIN_ORDER_MODE_CPS;
    return isPlatform ? SKU_MIN_ORDER_PLATFORM : SKU_MIN_ORDER_AGENT;
  };
  const minOrderLabel = (() => {
    const m = getEffectiveMinOrder();
    return m <= 1 ? `${m}件起 · 无门槛` : `${m}件起批`;
  })();

  // 方案C 智能路由：打开弹窗时加一层推荐判断（底层状态机不动，仅设置初始模式 + 提示条）
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [recommendReason, setRecommendReason] = useState('');
  
  // 新增状态：渠道商相关
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedAgents, setExpandedAgents] = useState<string[]>([]);
  const [agentDeliveryType, setAgentDeliveryType] = useState<'agent' | 'agent-customer'>('agent');
  const [agentCustomerAddress, setAgentCustomerAddress] = useState({
    name: "",
    phone: "",
    province: "",
    city: "",
    detail: ""
  });

  // 客户地址管理状态
  const [customerAddressSearch, setCustomerAddressSearch] = useState("");
  const [selectedCustomerAddress, setSelectedCustomerAddress] = useState("");
  const [showNewCustomerAddressForm, setShowNewCustomerAddressForm] = useState(false);
  const [shippingPaymentMethod, setShippingPaymentMethod] = useState<'account' | 'extra'>('account');
  
  // 明细对话框状态
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [editingCustomerId, setEditingCustomerId] = useState("");
  const [customerAddresses, setCustomerAddresses] = useState([
    {
      id: "cust1",
      name: "李明",
      phone: "139****5678",
      province: "广东省",
      city: "深圳市",
      detail: "南山区科技园南区深圳湾科技生态园5栋A座",
      fullAddress: "广东省深圳市南山区科技园南区深圳湾科技生态园5栋A座",
      usedCount: 12,
      lastUsed: "2024-04-08"
    },
    {
      id: "cust2",
      name: "王芳",
      phone: "136****9012",
      province: "广东省",
      city: "广州市",
      detail: "天河区珠江新城花城大道85号",
      fullAddress: "广东省广州市天河区珠江新城花城大道85号",
      usedCount: 8,
      lastUsed: "2024-04-05"
    },
    {
      id: "cust3",
      name: "刘洋",
      phone: "158****3456",
      province: "广东省",
      city: "东莞市",
      detail: "南城区鸿福路188号国际商会大厦",
      fullAddress: "广东省东莞市南城区鸿福路188号国际商会大厦",
      usedCount: 5,
      lastUsed: "2024-04-01"
    },
    {
      id: "cust4",
      name: "陈静",
      phone: "137****7890",
      province: "广东省",
      city: "佛山市",
      detail: "顺德区大良街道德胜广场北塔",
      fullAddress: "广东省佛山市顺德区大良街道德胜广场北塔",
      usedCount: 3,
      lastUsed: "2024-03-28"
    }
  ]);

  // 渠道商地址管理状态
  const [selectedAgentAddress, setSelectedAgentAddress] = useState("addr1");
  const [showAddAddressDialog, setShowAddAddressDialog] = useState(false);
  const [addAddressMode, setAddAddressMode] = useState<'agent' | 'physical'>('agent');
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    address: "",
    isDefault: false
  });
  const [warehouseMeta, setWarehouseMeta] = useState({
    code: "",
    fullCode: "",
    tag: "家",
    customTag: ""
  });
  const [pasteText, setPasteText] = useState("");

  // ================= ProductCard 同款的标签映射 & Helper（确保商品卡参数与进货采购页完全一致）=================
  const productTypeLabelMap: Record<string, string> = {
    'physical': '普通实物', 'normal': '普通实物', 'combo': '组合商品',
    'cross_border': '跨境商品', 'cross-border': '跨境商品', 'medicine': '药品保健',
    'virtual': '虚拟权益', 'local_service': '本地生活', 'local-life': '本地生活',
    'knowledge': '知识付费', 'enterprise': '企业服务', 'business-service': '企业服务', 'cps': 'CPS佣金',
  };
  const productFormatLabelMap: Record<string, string> = {
    single: '单品', combo: '组合套餐', threshold_pack: '门槛礼包', gift_pack: '赠品包',
    member_pack: '会员专享包', activity_pack: '活动套装', virtual_combo: '虚拟组合包',
  };
  const productPositioningLabelMap: Record<string, string> = {
    threshold: '门槛品', traffic: '引流品', profit: '利润品', hot: '爆款品',
    repurchase: '复购品', image: '形象品', activity: '活动品', seasonal: '季节品',
    gift: '赠品', member: '会员专享',
    // 兼容旧数据/异常枚举（与 ProductCard 主卡显示口径一致）
    '高利润': '利润品', '引流款': '引流品', '利润款': '利润品', '爆款': '爆款品',
    '高利润品': '利润品', '常规品': '形象品',
  };
  const channelConfigMap: Record<string, { name: string; brandColor: string; shortName: string }> = {
    wechat_video: { name: '视频号', brandColor: '#07C160', shortName: '视' },
    douyin: { name: '抖音', brandColor: '#111827', shortName: '抖' },
    pinduoduo: { name: '拼多多', brandColor: '#E02E24', shortName: '拼' }, pdd: { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
    taobao: { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
    xiaohongshu: { name: '小红书', brandColor: '#FF2442', shortName: '红' }, kuaishou: { name: '快手', brandColor: '#FF5000', shortName: '快' },
    platform_miniapp: { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },
    caiyun_miniapp: { name: '财运便利店', brandColor: '#16A34A', shortName: '财' },
    kaosheng_miniapp: { name: '考生星球', brandColor: '#2563EB', shortName: '考' },
    nutrition_miniapp: { name: '营养补充剂', brandColor: '#65A30D', shortName: '营' },
    jingyan_miniapp: { name: '惊艳知识付费', brandColor: '#9333EA', shortName: '惊' },
    zhishixingqiu: { name: '知识星球', brandColor: '#2563EB', shortName: '星' },
    private_domain: { name: '私域成交', brandColor: '#6D28D9', shortName: '私' },
    amazon: { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' }, aliexpress: { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
    ebay: { name: 'eBay', brandColor: '#E53238', shortName: 'E' }, shopee: { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
    lazada: { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' }, wish: { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
    independent: { name: '独立站', brandColor: '#6366F1', shortName: '独' }, temu: { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
  };
  const getSupplyTagTone = (method: string, index: number) => {
    const supplyMethodColorMap: Record<string, { border: string; bg: string; text: string }> = {
      '一件代发': { border: '#93C5FD', bg: '#EFF6FF', text: '#1D4ED8' },
      '批采': { border: '#86EFAC', bg: '#F0FDF4', text: '#15803D' }, '囤货批发': { border: '#86EFAC', bg: '#F0FDF4', text: '#15803D' },
      '批采+代收': { border: '#C4B5FD', bg: '#F5F3FF', text: '#6D28D9' }, '代发+代收': { border: '#C4B5FD', bg: '#F5F3FF', text: '#6D28D9' },
      '虚拟码': { border: '#67E8F9', bg: '#ECFEFF', text: '#0E7490' }, '直邮': { border: '#A5B4FC', bg: '#EEF2FF', text: '#4338CA' },
      '独家': { border: '#FCD34D', bg: '#FFFBEB', text: '#B45309' }, 'OEM': { border: '#FDBA74', bg: '#FFF7ED', text: '#C2410C' },
      'CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '微信CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '淘宝CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '京东CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '拼多多CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '抖音CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '快手CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '小红书CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
    };
    const fallbackColors = [
      { border: '#A78BFA', bg: '#FAF5FF', text: '#6D28D9' }, { border: '#FBBF24', bg: '#FFFBEB', text: '#B45309' },
      { border: '#FB923C', bg: '#FFF7ED', text: '#C2410C' }, { border: '#22D3EE', bg: '#ECFEFF', text: '#0E7490' },
    ];
    return supplyMethodColorMap[method] || fallbackColors[index % fallbackColors.length];
  };
  const cpsChannelLabelMap: Record<string, string> = {
    wechat_shop: '微信CPS', taobao_union: '淘宝CPS', jd_union: '京东CPS', pdd_union: '拼多多CPS',
    douyin_union: '抖音CPS', kuaishou_union: '快手CPS', xiaohongshu_union: '小红书CPS',
    meituan_union: '美团CPS', suning_union: '苏宁CPS', vip_union: '唯品会CPS', dewu_union: '得物CPS',
  };
  const normalizeSupplyTag = (method: string) => {
    if (!method) return '';
    if (method.includes('一件代发') && (method.includes('代收') || method.includes('代销'))) return '代发+代收';
    if ((method.includes('批采') || method.includes('批发') || method.includes('批量') || method.includes('预采购')) && (method.includes('代收') || method.includes('代销'))) return '批采+代收';
    if (method.includes('官方代销+虚拟码') || method.includes('虚拟') || method.includes('码')) return '虚拟码';
    if (method.includes('一件代发') || method.includes('厂家直发') || method === '代发') return '一件代发';
    if (method.includes('批采') || method.includes('批发') || method.includes('批量') || method.includes('预采购') || method.includes('囤货')) return '批采';
    if (method.includes('CPS') || method.includes('联盟')) return 'CPS';
    if (method.includes('海外') || method.includes('直邮') || method.includes('跨境直邮')) return '直邮';
    if (method.includes('独家')) return '独家';
    if (method.includes('OEM') || method.includes('贴牌')) return 'OEM';
    if (method.includes('保税')) return '保税仓';
    if (method.includes('品牌直供')) return '品牌直供';
    if (method.includes('品牌授权')) return '品牌授权';
    if (method.includes('联名')) return '联名';
    return method;
  };
  const getSelectionSupplyTags = () => {
    const p = product as any;
    const rawMethods = (p.supplyMethods && p.supplyMethods.length > 0 ? p.supplyMethods : [p.supplyMethod]).filter(Boolean);
    const rawHasCps = rawMethods.some((method: string) => method.includes('CPS') || method.includes('联盟'));
    const cpsTags = rawHasCps && p.cpsChannels?.length
      ? p.cpsChannels.map((channel: string) => cpsChannelLabelMap[channel]).filter(Boolean)
      : [];
    const normalizedTags = rawMethods.map(normalizeSupplyTag).filter(Boolean);
    const priority = ['批采+代收', '代发+代收', '一件代发', '批采', '微信CPS', '抖音CPS', '淘宝CPS', '京东CPS', '拼多多CPS', '快手CPS', '小红书CPS', 'CPS', 'OEM', '独家', '直邮', '保税仓', '虚拟码', '品牌直供', '品牌授权', '联名'];
    const allTags = [...normalizedTags.filter((tag: string) => tag !== 'CPS'), ...cpsTags, ...(normalizedTags.includes('CPS') && cpsTags.length === 0 ? ['CPS'] : [])];
    const deduped = Array.from(new Set(allTags));
    return deduped.sort((a, b) => {
      const aIndex = priority.indexOf(a);
      const bIndex = priority.indexOf(b);
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
    });
  };
  // ======================================================================================================

  // SKU视图模式和数量管理
  const [skuViewMode, setSkuViewMode] = useState<'list' | 'card' | 'matrix' | 'quick' | 'analytics'>('list');
  const [skuQuantities, setSkuQuantities] = useState<Record<string, number>>({});
  // ✅ 抽到组件级别：供Footer和已选列表Header统一使用
  const selectedEntries = Object.entries(skuQuantities)
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]) => ({ key, qty, sku: SKU_OPTIONS.find(sku => `${sku.color}-${sku.size}` === key) }))
    .filter((item): item is { key: string; qty: number; sku: typeof SKU_OPTIONS[number] } => Boolean(item.sku));
  const [selectedSkuColor, setSelectedSkuColor] = useState('科技蓝');
  const [selectedSkuSize, setSelectedSkuSize] = useState('300ml');

  const canPromote = Boolean(onCpsPromotion) && (product.canPromote ?? Boolean(product.cpsCommission || product.cpsRate || product.cpsChannels?.length));
  const normalizedCommission = Number(product.cpsCommission);
  const normalizedRate = Number(product.cpsRate);
  const cpsChannels = product.cpsChannels?.length ? product.cpsChannels : ['微信小店', '抖音小店', '淘宝'];

  // 价格体系计算（与ProductCard保持一致）
  const bulkPrice = product.bulkPrice || product.cost || product.sourceOriginalPrice || product.price;
  const dropshipPrice = product.dropshipPrice || (bulkPrice ? Math.round(bulkPrice * 1.3) : null);
  const retailPrice = product.price || product.promotionPrice || (bulkPrice ? Math.round(bulkPrice * 2) : null);
  const defaultCommission = (retailPrice && dropshipPrice) ? Math.round((retailPrice - dropshipPrice) * 0.65) : null;
  const commission = Number.isFinite(normalizedCommission) && normalizedCommission > 0
    ? Math.round(normalizedCommission)
    : (defaultCommission ?? null);
  const commissionRate = Number.isFinite(normalizedRate) && normalizedRate > 0 && normalizedRate <= 100
    ? normalizedRate
    : (retailPrice && commission ? Math.round((commission / retailPrice) * 100) : null);
  const cpsCommission = commission;
  const cpsRate = commissionRate;
  const bulkProfit = (retailPrice && bulkPrice) ? (retailPrice - bulkPrice) : null;
  const dropshipProfit = (retailPrice && dropshipPrice) ? (retailPrice - dropshipPrice) : null;
  const bulkMargin = (retailPrice && bulkProfit && retailPrice > 0) ? Math.round((bulkProfit / retailPrice) * 100) : null;
  const dropshipMargin = (retailPrice && dropshipProfit && retailPrice > 0) ? Math.round((dropshipProfit / retailPrice) * 100) : null;

  // 统计可见价格列数
  const priceFields = [
    bulkPrice != null,
    dropshipPrice != null,
    commission != null && commission > 0,
    retailPrice != null,
  ];
  const visiblePriceCount = priceFields.filter(Boolean).length || 1;

  useEffect(() => {
    if (open) {
      setSelectedSkuColor('科技蓝');
      setSelectedSkuSize('300ml');
      // 方案C 智能路由：底层状态机不动，打开时根据商品属性推荐初始模式
      // 规则导向：CPS 零风险试水 → 代发低风险 → 囤货高利润（规则 ⑩ 利润阶梯）
      // 平台端：强制批发模式（平台不推广自己的商品，推荐大批量采货到云仓/实体仓）
      // 兜底原则：有批发就走批发（不允许落入" cps 不可用且切不回" 的死状态）
      let recMode: 'cps' | 'wholesale' = 'wholesale';
      let recAutoShip = true;
      let recReason = '推荐批发模式';
      const hasCps = canPromote && (cpsCommission != null || cpsRate != null || cpsChannels.length > 0);
      const hasDropship = dropshipPrice != null;
      const hasBulk = bulkPrice != null;
      if (initialIntent) {
        recMode = 'wholesale';
        recAutoShip = initialIntent === 'dropship';
        recReason = initialIntent === 'dropship'
          ? '已选择一件代发 · 无需提前占用库存'
          : '已选择囤货采购 · 入库后统一履约与补货';
      } else if (isPlatform) {
        // 平台端永远走批发：起订量大 → 默认囤货方向（autoShip=false）
        recMode = 'wholesale';
        recAutoShip = false;
        recReason = '大批量采货 · 到云仓周转 / 到自营实体仓（享批量阶梯价）';
      } else if (hasCps) {
        recMode = 'cps'; recAutoShip = true; recReason = '零风险试水 · 有销量后可升级囤货赚高利润';
      } else if (hasDropship) {
        recMode = 'wholesale'; recAutoShip = true; recReason = '先卖后进 · 低风险启动，无需压货';
      } else if (hasBulk) {
        recMode = 'wholesale'; recAutoShip = false; recReason = '高利润 · 批量进货享低价';
      } else {
        // 全部属性缺失时兜底批发+代发（避免死锁到 cps ）
        recMode = 'wholesale'; recAutoShip = true; recReason = '默认批发模式 · 建议联系供应商补充价格配置';
      }
      setActiveMode(recMode);
      setAutoShip(recAutoShip);
      setRecommendReason(recReason);
      setShowRecommendation(!isPlatform);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialIntent]);

  // 客户地址模块状态
  const [replenishAddress, setReplenishAddress] = useState('');
  const [showCustomerMatch, setShowCustomerMatch] = useState(false);
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [parsedAddress, setParsedAddress] = useState<{
    name?: string;
    phone?: string;
    province?: string;
    city?: string;
    district?: string;
    detailAddress?: string;
    confidence: number;
  } | null>(null);

  // Mock 渠道商地址列表
  const agentAddresses = [
    {
      id: "addr1",
      name: "张伟",
      phone: "138****1234",
      address: "广东省广州市天河区珠江新城花城大道123号",
      isDefault: true,
      tag: "默认",
      stock: 156,
      inbound: 1280,
      outbound: 1124
    },
    {
      id: "addr2",
      name: "张伟",
      phone: "138****1234",
      address: "广东省深圳市南山区科技园南区深圳湾1号",
      isDefault: false,
      tag: "公司",
      stock: 89,
      inbound: 560,
      outbound: 471
    },
    {
      id: "addr3",
      name: "张伟",
      phone: "138****1234",
      address: "广东省东莞市南城区鸿福路188号",
      isDefault: false,
      tag: "仓库",
      stock: 234,
      inbound: 890,
      outbound: 656
    },
  ];

  // 搜索客户地址
  const searchCustomerAddresses = (query: string) => {
    if (!query.trim()) return customerAddresses;
    const lowerQuery = query.toLowerCase();
    return customerAddresses.filter(addr => 
      addr.name.toLowerCase().includes(lowerQuery) ||
      addr.phone.includes(query) ||
      addr.fullAddress.toLowerCase().includes(lowerQuery)
    );
  };

  const filteredCustomerAddresses = searchCustomerAddresses(customerAddressSearch);

  // 智能粘贴解析地址
  const parseAddress = (text: string) => {
    // 正则匹配常见地址格式
    const patterns = {
      // 匹配：姓名 手机号 地址
      pattern1: /^(.+?)\s+(\d{11})\s+(.+)$/,
      // 匹配：姓名，手机号，地址
      pattern2: /^(.+?)，(\d{11})，(.+)$/,
      // 匹配：收货人：XXX 联系电话：XXX 地址：XXX
      pattern3: /收货人[：:]\s*(.+?)\s+联系电话[：:]\s*(\d{11})\s+地址[：:]\s*(.+)/,
      // 匹配：XXX 收 手机号码 地址
      pattern4: /^(.+?)\s*收\s+(\d{11})\s+(.+)$/,
    };

    let name = "";
    let phone = "";
    let fullAddress = "";

    for (const [key, pattern] of Object.entries(patterns)) {
      const match = text.match(pattern);
      if (match) {
        name = match[1].trim();
        phone = match[2].trim();
        fullAddress = match[3].trim();
        break;
      }
    }

    // 如果没有匹配成功，尝试提取手机号
    if (!phone) {
      const phoneMatch = text.match(/(\d{11})/);
      if (phoneMatch) {
        phone = phoneMatch[1];
        const parts = text.split(phone);
        name = parts[0].trim();
        fullAddress = parts[1].trim();
      } else {
        // 无法解析，将全部内容作为地址
        fullAddress = text.trim();
      }
    }

    // 解析地址：提取省、市、详细地址
    let province = "";
    let city = "";
    let detail = "";

    if (fullAddress) {
      // 匹配省份
      const provinceMatch = fullAddress.match(/^(.+?省|.+?自治区|北京市|上海市|天津市|重庆市)/);
      if (provinceMatch) {
        province = provinceMatch[1];
        fullAddress = fullAddress.substring(province.length);
      }

      // 匹配城市
      const cityMatch = fullAddress.match(/^(.+?市|.+?地区|.+?州|.+?盟)/);
      if (cityMatch) {
        city = cityMatch[1];
        detail = fullAddress.substring(city.length).trim();
      } else {
        detail = fullAddress.trim();
      }
    }

    return {
      name,
      phone,
      province,
      city,
      detail,
      address: `${province}${city}${detail}` // 保留完整地址用于向后兼容
    };
  };

  // 应用智能粘贴
  const applySmartPaste = () => {
    const parsed = parseAddress(pasteText);
    setNewAddress(prev => ({
      ...prev,
      name: parsed.name || prev.name,
      phone: parsed.phone || prev.phone,
      address: parsed.address || prev.address
    }));
    setPasteText("");
  };

  // Mock suppliers
  const suppliers = [
    {
      id: "platform",
      name: "平台自营",
      tag: "自营",
      rating: 5.0,
      price: 65,
      deliveryTime: "24小时",
      description: "平台自有库存 · 品质保证",
    },
    {
      id: "supplier1",
      name: "深圳供应商",
      tag: "认证",
      rating: 4.8,
      price: 62,
      deliveryTime: "48小时",
      description: "大型供应商 · 库存充足",
    },
  ];

  // Mock warehouses
  const warehouses = [
    { id: "guangzhou", name: "广州天河仓库", address: "广州市天河区科技园1号", tag: "主仓" },
    { id: "shenzhen", name: "深圳南山仓库", address: "深圳市南山区高新园", tag: "" },
    { id: "beijing", name: "北京朝阳仓库", address: "北京市朝阳区CBD", tag: "" },
  ];

  // 我的实体仓：每个自己的收货地址默认都是一个实体仓
  const [physicalWarehouses, setPhysicalWarehouses] = useState([
    { id: "wh1", code: "OPC-A882***-W001", fullCode: "OPC-A882910-W001", tag: "门店", name: "广州番禺实体仓", address: "广州市番禺区大石街道工业园8号", contact: "李经理 138****6789" },
    { id: "wh2", code: "OPC-A882***-W002", fullCode: "OPC-A882910-W002", tag: "公司", name: "深圳宝安实体仓", address: "深圳市宝安区西乡街道物流园区A栋", contact: "王经理 139****4321" },
    { id: "wh3", code: "OPC-A882***-W003", fullCode: "OPC-A882910-W003", tag: "家", name: "东莞厚街实体仓", address: "东莞市厚街镇家具大道物流中心", contact: "陈经理 137****8765" },
  ]);

  const generateWarehouseCode = () => {
    const platformCode = "OPC";
    const agentCode = "A882910";
    const sequenceCode = `W${String(physicalWarehouses.length + 1).padStart(3, "0")}`;

    return {
      code: `${platformCode}-${agentCode.slice(0, 4)}***-${sequenceCode}`,
      fullCode: `${platformCode}-${agentCode}-${sequenceCode}`,
    };
  };

  // Mock 客户数据库
  const customerDatabase = [
    {
      id: "c1",
      wechatName: "阳光小姐姐",
      realName: "李明",
      phone: "13812345678",
      address: "广东省深圳市福田区华强北路1234号",
      tags: ["老客户", "高消费"],
      orderCount: 28,
      totalSpent: 156800, // 分
    },
    {
      id: "c2",
      wechatName: "Tony",
      realName: "王芳",
      phone: "13923456789",
      address: "广东省广州市天河区珠江新城花城大道88号",
      tags: ["VIP"],
      orderCount: 15,
      totalSpent: 89600,
    },
    {
      id: "c3",
      wechatName: "小红书达人",
      realName: "张丽",
      phone: "13734567890",
      address: "上海市浦东新区陆家嘴环路1000号",
      tags: ["网红", "月均10单"],
      orderCount: 42,
      totalSpent: 234500,
    },
    {
      id: "c4",
      wechatName: "追梦人",
      realName: "刘强",
      phone: "13645678901",
      address: "北京市朝阳区建国路99号",
      tags: ["新客户"],
      orderCount: 3,
      totalSpent: 12800,
    },
    {
      id: "c5",
      wechatName: "美妆控",
      realName: "陈娜",
      phone: "13556789012",
      address: "浙江省杭州市西湖区文三路188号",
      tags: ["老客户", "复购率高"],
      orderCount: 36,
      totalSpent: 178900,
    },
  ];

  // Mock agents - 树形结构的渠道数据
  const agentsTree = [
    {
      id: "a1",
      name: "张伟 (金牌渠道)",
      level: "Lv18 金牌渠道",
      bossLevel: "D2",
      phone: "138****1234",
      address: "广东省广州市天河区珠江新城花城大道123号",
      province: "广东省",
      city: "广州市",
      district: "天河区",
      project: "智能家居项目",
      projectLevel: "D3",
      stock: 156,
      inbound: 1280,
      outbound: 1124,
      orders: 328,
      revenue: "¥128万",
      children: [
        {
          id: "a1-1",
          name: "王芳 (银牌渠道)",
          level: "Lv12 银牌渠道",
          bossLevel: "D3",
          phone: "139****5678",
          address: "广东省深圳市南山区科技园南区",
          province: "广东省",
          city: "深圳市",
          district: "南山区",
          project: "智能家居项目",
          projectLevel: "D4",
          stock: 89,
          inbound: 560,
          outbound: 471,
          orders: 156,
          revenue: "¥56万",
          children: [
            {
              id: "a1-1-1",
              name: "刘洋 (铜牌渠道)",
              level: "Lv6 铜牌渠道",
              bossLevel: "D5",
              phone: "137****9012",
              address: "广东省深圳市福田区华强北路",
              province: "广东省",
              city: "深圳市",
              district: "福田区",
              project: "智能家居项目",
              projectLevel: "D5",
              stock: 23,
              inbound: 180,
              outbound: 157,
              orders: 43,
              revenue: "¥12万",
              children: []
            }
          ]
        },
        {
          id: "a1-2",
          name: "李娜 (银牌渠道)",
          level: "Lv10 银牌渠道",
          bossLevel: "D4",
          phone: "136****3456",
          address: "广东省广州市海珠区琶洲电商园",
          province: "广东省",
          city: "广州市",
          district: "海珠区",
          project: "数码配件项目",
          projectLevel: "D4",
          stock: 67,
          inbound: 420,
          outbound: 353,
          orders: 98,
          revenue: "¥38万",
          children: []
        }
      ]
    },
    {
      id: "a2",
      name: "陈明 (银牌渠道)",
      level: "Lv14 银牌渠道",
      bossLevel: "D2",
      phone: "135****7890",
      address: "广东省东莞市南城区鸿福路",
      province: "广东省",
      city: "东莞市",
      district: "南城区",
      project: "智能家居项目",
      projectLevel: "D2",
      stock: 112,
      inbound: 890,
      outbound: 778,
      orders: 203,
      revenue: "¥76万",
      children: [
        {
          id: "a2-1",
          name: "赵丽 (铜牌渠道)",
          level: "Lv8 铜牌渠道",
          bossLevel: "D5",
          phone: "134****2345",
          address: "广东省佛山市顺德区大良街道",
          province: "广东省",
          city: "佛山市",
          district: "顺德区",
          project: "美妆个护项目",
          projectLevel: "D4",
          stock: 45,
          inbound: 320,
          outbound: 275,
          orders: 67,
          revenue: "¥21万",
          children: []
        }
      ]
    },
    {
      id: "a3",
      name: "周杰 (铜牌渠道)",
      level: "Lv9 铜牌渠道",
      bossLevel: "D4",
      phone: "133****6789",
      address: "广东省珠海市香洲区吉大街道",
      province: "广东省",
      city: "珠海市",
      district: "香洲区",
      project: "数码配件项目",
      projectLevel: "D5",
      stock: 78,
      inbound: 480,
      outbound: 402,
      orders: 89,
      revenue: "¥29万",
      children: []
    }
  ];

  // 扁平化渠道商树
  const flattenAgents = (agents: any[]): any[] => {
    const results: any[] = [];
    for (const agent of agents) {
      results.push(agent);
      if (agent.children && agent.children.length > 0) {
        results.push(...flattenAgents(agent.children));
      }
    }
    return results;
  };

  const mockAgents = flattenAgents(agentsTree);

  // 递归搜索渠道商
  const searchAgents = (agents: any[], query: string): any[] => {
    if (!query.trim()) return agents;
    
    const results: any[] = [];
    const lowerQuery = query.toLowerCase();
    
    for (const agent of agents) {
      const matchesName = agent.name.toLowerCase().includes(lowerQuery);
      const matchesPhone = agent.phone.includes(query);
      const matchesAddress = agent.address.toLowerCase().includes(lowerQuery);
      
      if (matchesName || matchesPhone || matchesAddress) {
        results.push(agent);
      }
      
      if (agent.children && agent.children.length > 0) {
        const childResults = searchAgents(agent.children, query);
        results.push(...childResults);
      }
    }
    
    return results;
  };

  // 递归查找渠道商
  const findAgentById = (agents: any[], agentId: string): any => {
    for (const agent of agents) {
      if (agent.id === agentId) {
        return agent;
      }
      if (agent.children && agent.children.length > 0) {
        const found = findAgentById(agent.children, agentId);
        if (found) return found;
      }
    }
    return null;
  };

  const getAgentDisplayName = (name: string) => name.replace(/\s*\(.+?\)\s*/g, "");

  const platformLevelMeta: Record<string, { name: string; role: string; badgeClass: string; dotClass: string }> = {
    D1: {
      name: "创始人",
      role: "平台层",
      badgeClass: "bg-black text-[#CCFF00] border-black",
      dotClass: "bg-[#CCFF00]"
    },
    D2: {
      name: "核心合伙人",
      role: "平台层",
      badgeClass: "bg-purple-50 text-purple-700 border-purple-100",
      dotClass: "bg-purple-500"
    },
    D3: {
      name: "事业合伙人",
      role: "平台层",
      badgeClass: "bg-blue-50 text-blue-700 border-blue-100",
      dotClass: "bg-blue-500"
    },
    D4: {
      name: "分公司负责人",
      role: "渠道层",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-100",
      dotClass: "bg-amber-500"
    },
    D5: {
      name: "分公司合伙人",
      role: "渠道层",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
      dotClass: "bg-emerald-500"
    }
  };

  const getPlatformLevelMeta = (level: string) => platformLevelMeta[level] || platformLevelMeta.D5;

  // 渲染渠道商树节点
  const renderAgentNode = (agent: any, depth: number = 0) => {
    const isExpanded = expandedAgents.includes(agent.id);
    const isSelected = selectedAgent === agent.id;
    const hasChildren = agent.children && agent.children.length > 0;
    const displayName = getAgentDisplayName(agent.name);
    const bossLevel = agent.bossLevel || "D1";
    const projectLevel = agent.projectLevel || "D1";
    const bossMeta = getPlatformLevelMeta(bossLevel);
    const projectMeta = getPlatformLevelMeta(projectLevel);
    
    return (
      <div key={agent.id} className="space-y-1">
        <button
          onClick={() => {
            setSelectedAgent(agent.id);
            // 选中渠道商后重置发货类型
            setAgentDeliveryType('agent');
            setAgentCustomerAddress({ name: "", phone: "", address: "" });
          }}
          className={`w-full p-2 rounded-lg text-left transition-all ${
            isSelected
              ? "bg-[#F6FFE3] border-2 border-[#CCFF00] shadow-sm"
              : "bg-white hover:bg-gray-50 border border-gray-200"
          }`}
          style={{ marginLeft: `${depth * 10}px` }}
        >
          <div className="flex items-start gap-2">
            {/* 展开/收起按钮 */}
            {hasChildren && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedAgents(prev =>
                    prev.includes(agent.id)
                      ? prev.filter(id => id !== agent.id)
                      : [...prev, agent.id]
                  );
                }}
                className="mt-1.5 flex-shrink-0 cursor-pointer"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-black" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                )}
              </div>
            )}
            
            {!hasChildren && <div className="w-3.5" />}
            <div className={`w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${
              isSelected ? "bg-black border-black" : "bg-gray-100 border-gray-200"
            }`}>
              <span className={`text-[11px] font-black ${isSelected ? "text-[#CCFF00]" : "text-gray-800"}`}>{displayName.slice(0, 1)}</span>
            </div>
            
            {/* 渠道商信息 */}
            <div className="flex-1 min-w-0">
              {/* 第一行：姓名 + Boss等级 + 项目等级 */}
              <div className="flex items-center gap-1 min-w-0 whitespace-nowrap overflow-hidden">
                  <span className={`text-[12px] font-black flex-shrink-0 ${isSelected ? 'text-gray-950' : 'text-gray-900'}`}>
                    {displayName}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-black border flex-shrink-0 ${bossMeta.badgeClass}`}>
                    <span className={`w-1 h-1 rounded-full ${bossMeta.dotClass}`} />
                    Boss {bossLevel}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-black border flex-shrink-0 ${projectMeta.badgeClass}`}>
                    <span className={`w-1 h-1 rounded-full ${projectMeta.dotClass}`} />
                    项目 {projectLevel}
                  </span>
              </div>
              
              {/* 第二行：等级名称 + 项目 + 手机号 + 城市 */}
              <div className="mt-1 flex items-center gap-1.5 text-[10px] text-gray-500 min-w-0 whitespace-nowrap overflow-hidden">
                <span className="text-gray-600 font-bold flex-shrink-0">{bossMeta.name}</span>
                <span className="text-gray-300 flex-shrink-0">·</span>
                <span className="text-gray-600 font-bold flex-shrink-0">{projectMeta.name}</span>
                <span className="text-gray-300 flex-shrink-0">|</span>
                <span className="truncate">{agent.project}</span>
                <span className="text-gray-300 flex-shrink-0">|</span>
                <span className="flex-shrink-0">{agent.phone}</span>
                <span className="text-gray-300 flex-shrink-0">|</span>
                <span className="flex-shrink-0">{agent.city.replace('市', '')}</span>
              </div>
              <div className="mt-1.5 text-[9px] text-gray-500 font-bold whitespace-nowrap overflow-hidden">
                <span className="block truncate">库存 {agent.stock} · 入库 {agent.inbound} · 出库 {agent.outbound}</span>
              </div>
            </div>
            
            {/* 选中标记 */}
            {isSelected && (
              <div className="w-[18px] h-[18px] rounded-full bg-black flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-3 h-3 text-[#CCFF00]" />
              </div>
            )}
          </div>
        </button>
        
        {/* 选中后显示收货方式选择 - 紧跟在该渠道商卡片下方 */}
        {isSelected && (
          <div className="mt-1.5 ml-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
              <TruckIcon className="w-3.5 h-3.5 text-black" />
              <span className="text-[11px] font-black text-gray-900">收货方式</span>
              </div>
              <span className="text-[9px] text-gray-500">给 {displayName}</span>
            </div>
            
            {/* 两个收货方式卡片 - 横向布局 */}
            <div className="grid grid-cols-2 gap-1.5">
              {/* 发到渠道商地址（囤货价） */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAgentDeliveryType('agent');
                  setAgentCustomerAddress({ name: "", phone: "", address: "" });
                }}
                className={`p-2 rounded-lg border-2 transition-all text-left ${
                  agentDeliveryType === 'agent'
                    ? "border-[#CCFF00] bg-[#F6FFE3]"
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-black text-gray-900 whitespace-nowrap">渠道商地址</span>
                      <span className="px-1.5 py-0.5 bg-black text-[#CCFF00] rounded font-bold text-[9px] whitespace-nowrap border border-black shadow-sm">囤货价</span>
                    </div>
                  </div>
                  <div
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      agentDeliveryType === 'agent'
                        ? "border-black bg-black"
                        : "border-gray-300"
                    }`}
                  >
                    {agentDeliveryType === 'agent' && <Check className="w-2.5 h-2.5 text-[#CCFF00]" />}
                  </div>
                </div>
              </button>
              
              {/* 发到渠道商客户地址（代客下单/一件代发） */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAgentDeliveryType('agent-customer');
                }}
                className={`p-2 rounded-lg border transition-all text-left ${
                  agentDeliveryType === 'agent-customer'
                    ? "border-orange-400 bg-orange-50"
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-black text-gray-900 whitespace-nowrap">客户地址</span>
                      <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded font-bold text-[9px] whitespace-nowrap">代客下单</span>
                    </div>
                  </div>
                  <div
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      agentDeliveryType === 'agent-customer'
                        ? "border-orange-500 bg-orange-500"
                        : "border-gray-300"
                    }`}
                  >
                    {agentDeliveryType === 'agent-customer' && <Check className="w-2.5 h-2.5 text-white" />}
                  </div>
                </div>
              </button>
            </div>
            
            {/* 发到渠道商地址 - 显示渠道商的收货地址列表 */}
            {agentDeliveryType === 'agent' && (
              <div className="mt-2 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-black text-gray-900">渠道商常用地址</div>
                    <div className="text-[9px] text-gray-500">默认使用渠道商地址，按囤货价补货入库</div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setAddAddressMode('agent');
                      setShowAddAddressDialog(true);
                    }}
                    className="h-7 px-2.5 rounded-full bg-black text-[#CCFF00] text-[10px] font-black active:scale-95 transition-all flex items-center gap-1 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    新增地址
                  </button>
                </div>

                {/* 渠道商地址列表 */}
                <div className="space-y-1.5">
                  {agentAddresses.map((addr) => (
                    <button
                      key={addr.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAgentAddress(addr.id);
                      }}
                      className={`w-full p-2.5 rounded-xl border-2 transition-all text-left ${
                        selectedAgentAddress === addr.id
                          ? "border-[#CCFF00] bg-[#F6FFE3] shadow-sm"
                          : "border-gray-200 bg-white hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          selectedAgentAddress === addr.id ? 'bg-black' : 'bg-gray-100'
                        }`}>
                          <MapPin className={`w-4 h-4 ${
                            selectedAgentAddress === addr.id ? 'text-[#CCFF00]' : 'text-gray-500'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
	                          <div className="flex items-center gap-1.5 min-w-0 whitespace-nowrap overflow-hidden">
	                            <span className={`text-[11px] font-bold flex-shrink-0 ${
	                              selectedAgentAddress === addr.id ? 'text-gray-950' : 'text-gray-900'
	                            }`}>
	                              {addr.name}
	                            </span>
	                            <span className="text-[11px] text-gray-500 flex-shrink-0">{addr.phone}</span>
	                            {addr.isDefault && (
	                              <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-black rounded-full flex-shrink-0">
	                                默认
	                              </span>
	                            )}
	                            {addr.tag && !addr.isDefault && (
	                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[8px] font-bold rounded-full flex-shrink-0">
	                                {addr.tag}
	                              </span>
	                            )}
	                            <span className="ml-auto px-1.5 py-0.5 bg-green-50 text-green-600 rounded-full text-[8px] font-black flex items-center gap-0.5 flex-shrink-0">
	                              <TruckIcon className="w-2.5 h-2.5" />
	                              包邮
	                            </span>
	                          </div>
	                          <div className="mt-1 text-[10px] text-gray-500 leading-relaxed line-clamp-1">
	                              {addr.address}
	                          </div>
	                          <div className="mt-1.5 text-[9px] text-gray-500 font-bold whitespace-nowrap overflow-hidden">
	                            <span className="block truncate">库存 {addr.stock} · 入库 {addr.inbound} · 出库 {addr.outbound}</span>
	                          </div>
                        </div>
                        {selectedAgentAddress === addr.id && (
                          <Check className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                
                {/* 囤货价提示 */}
                <div className="rounded-xl bg-[#F6FFE3] border border-[#CCFF00]/60 px-3 py-2 text-[10px] text-gray-700 leading-relaxed">
                  <span className="font-black text-black">囤货价模式：</span>
                  货物发送至渠道商本人地址，计入渠道库存与补货记录。
                </div>
              </div>
            )}
            
            {/* 代客下单模式：客户地址选择 */}
            {agentDeliveryType === 'agent-customer' && (
              <div className="mt-2 p-3 bg-white border border-orange-100 rounded-xl space-y-2.5 shadow-sm">
                {/* 警告提示 */}
                <div className="flex items-start gap-2 rounded-lg bg-orange-50 px-3 py-2 text-orange-700 text-[11px]">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>货物将直接发给渠道商的客户，请核实客户收货信息</p>
                </div>
                
                {/* 历史客户地址选择模式 */}
                {!showNewCustomerAddressForm && !editingCustomerId && (
                  <div className="space-y-2">
                    {/* 搜索历史地址 + 新增按钮 */}
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="搜索客户姓名、电话或地址..."
                          value={customerAddressSearch}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setCustomerAddressSearch(e.target.value)}
                          className="w-full h-[36px] pl-8 pr-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-orange-500"
                        />
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowNewCustomerAddressForm(true);
                          setSelectedCustomerAddress("");
                          setEditingCustomerId("");
                          setAgentCustomerAddress({ name: "", phone: "", province: "", city: "", detail: "" });
                        }}
                        className="px-3 py-2 bg-black text-[#CCFF00] rounded-lg text-[12px] font-black active:scale-95 transition-all flex items-center gap-1.5 flex-shrink-0 shadow-sm"
                      >
                        <UserPlus className="w-4 h-4" />
                        新增
                      </button>
                    </div>
                    
                    <div className="max-h-[280px] overflow-y-auto space-y-1.5 custom-scrollbar">
                      {filteredCustomerAddresses.length > 0 ? (
                        filteredCustomerAddresses.map((addr) => {
                          const isSelected = selectedCustomerAddress === addr.id;
                          return (
                            <div
                              key={addr.id}
                              role="button"
                              tabIndex={0}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCustomerAddress(addr.id);
                                setAgentCustomerAddress({
                                  name: addr.name,
                                  phone: addr.phone.replace(/\*/g, ''),
                                  province: addr.province,
                                  city: addr.city,
                                  detail: addr.detail
                                });
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setSelectedCustomerAddress(addr.id);
                                  setAgentCustomerAddress({
                                    name: addr.name,
                                    phone: addr.phone.replace(/\*/g, ''),
                                    province: addr.province,
                                    city: addr.city,
                                    detail: addr.detail
                                  });
                                }
                              }}
                              className={`w-full p-2.5 rounded-xl transition-all text-left border ${
                                isSelected
                                  ? "bg-orange-50 border-orange-300"
                                  : "bg-white hover:bg-gray-50 border-gray-200"
                              }`}
                            >
                              <div className="flex items-start gap-2">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                  isSelected ? "bg-orange-100" : "bg-gray-100"
                                }`}>
                                  <MapPin className={`w-4 h-4 ${isSelected ? "text-orange-600" : "text-gray-500"}`} />
                                </div>
                                <div className="flex-1 min-w-0">
	                                  <div className="flex items-center gap-1.5 mb-1 min-w-0 whitespace-nowrap overflow-hidden">
	                                    <span className={`text-[12px] font-bold flex-shrink-0 ${isSelected ? 'text-orange-700' : 'text-gray-900'}`}>
	                                      {addr.name}
	                                    </span>
	                                    <span className="text-[10px] text-gray-500 flex-shrink-0">{addr.phone}</span>
	                                    <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black flex-shrink-0 ${
	                                      addr.province === '广东省' 
	                                        ? 'bg-green-50 text-green-600'
	                                        : 'bg-orange-50 text-orange-600'
	                                    }`}>
	                                      运费¥{addr.province === '广东省' ? '0' : '18'}
	                                    </span>
	                                    <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded-full text-[8px] font-bold flex-shrink-0">
	                                      {addr.usedCount}次
	                                    </span>
	                                  </div>
                                  <div className="text-[10px] text-gray-500 line-clamp-1">
                                    {addr.fullAddress}
                                  </div>
                                  <div className="text-[9px] text-gray-400 mt-0.5">
                                    上次使用: {addr.lastUsed}
                                  </div>
                                </div>
	                                <div className="flex flex-col items-end gap-1 flex-shrink-0">
	                                  {/* 编辑按钮 */}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingCustomerId(addr.id);
                                      setAgentCustomerAddress({
                                        name: addr.name,
                                        phone: addr.phone.replace(/\*/g, ''),
                                        province: addr.province,
                                        city: addr.city,
                                        detail: addr.detail
                                      });
                                    }}
                                    className="px-2 py-0.5 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 rounded text-[10px] text-gray-500 hover:text-orange-700 transition-all"
                                  >
                                    编辑
                                  </button>
                                  {isSelected && (
                                    <Check className="w-5 h-5 text-orange-600" />
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center py-6 text-gray-500 text-[12px]">
                          未找到相关客户地址
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {/* 新增客户地址表单 */}
                {showNewCustomerAddressForm && (
                  <div className="space-y-2.5">
                    {/* 返回按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowNewCustomerAddressForm(false);
                        setSelectedCustomerAddress("");
                        setCustomerAddressSearch("");
                      }}
                      className="flex items-center gap-2 text-[12px] text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ChevronDown className="w-4 h-4 rotate-90" />
                      返回历史客户列表
                    </button>
                    
                    {/* 智能粘贴地址 */}
                    <div>
                      <label className="block text-[11px] text-gray-600 mb-1">
                        <span className="text-orange-500">●</span> 智能粘贴地址（可选）
                      </label>
                      <div className="relative">
                        <textarea
                          placeholder="粘贴完整地址信息（自动识别姓名、电话、地址）&#10;支持格式：张三 13800138000 广东省广州市天河区XXX"
                          value={pasteText}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setPasteText(e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 pb-10 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const parsed = parseAddress(pasteText);
                            setAgentCustomerAddress(prev => ({
                              ...prev,
                              name: parsed.name || prev.name,
                              phone: parsed.phone || prev.phone,
                              province: parsed.province || prev.province,
                              city: parsed.city || prev.city,
                              detail: parsed.detail || prev.detail
                            }));
                            setPasteText("");
                          }}
                          disabled={!pasteText.trim()}
                          className="absolute bottom-2 right-2 px-3 py-1 bg-black text-[#CCFF00] rounded text-[10px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          识别
                        </button>
                      </div>
                    </div>
                    
                    {/* 客户姓名和手机 - 同一行 */}
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 客户姓名
                        </label>
                        <input
                          type="text"
                          placeholder="请输入客户姓名"
                          value={agentCustomerAddress.name}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 手机号
                        </label>
                        <input
                          type="tel"
                          placeholder="请输入手机号"
                          value={agentCustomerAddress.phone}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    {/* 客户收货地址 */}
                    <div className="space-y-2">
                      <label className="block text-[11px] text-gray-600">
                        <span className="text-orange-500">*</span> 客户收货地址
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="省"
                          value={agentCustomerAddress.province}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, province: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="市"
                          value={agentCustomerAddress.city}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, city: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <textarea
                        placeholder="请输入详细地址（区/县、街道、门牌号等）"
                        value={agentCustomerAddress.detail}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, detail: e.target.value }))}
                        rows={2}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* 确认按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // 验证地址是否完整
                        if (!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                            !agentCustomerAddress.province || !agentCustomerAddress.city || 
                            !agentCustomerAddress.detail) {
                          return;
                        }
                        // 生成新的客户地址ID和完整地址
                        const newAddressId = `new-addr-${Date.now()}`;
                        const fullAddress = `${agentCustomerAddress.province}${agentCustomerAddress.city}${agentCustomerAddress.detail}`;
                        const today = new Date().toISOString().split('T')[0];
                        
                        // 添加到客户地址列表
                        const newAddress = {
                          id: newAddressId,
                          name: agentCustomerAddress.name,
                          phone: agentCustomerAddress.phone,
                          province: agentCustomerAddress.province,
                          city: agentCustomerAddress.city,
                          detail: agentCustomerAddress.detail,
                          fullAddress: fullAddress,
                          usedCount: 1,
                          lastUsed: today
                        };
                        setCustomerAddresses(prev => [newAddress, ...prev]);
                        setSelectedCustomerAddress(newAddressId);
                        setShowNewCustomerAddressForm(false);
                        setCustomerAddressSearch("");
                      }}
                      disabled={!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                                !agentCustomerAddress.province || !agentCustomerAddress.city || 
                                !agentCustomerAddress.detail}
                      className="w-full h-[42px] bg-black text-[#CCFF00] rounded-lg text-[14px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Check className="w-5 h-5" />
                      确认地址
                    </button>
                  </div>
                )}
                
                {/* 编辑客户地址表单 */}
                {editingCustomerId && (
                  <div className="space-y-2.5">
                    {/* 返回按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingCustomerId("");
                        setCustomerAddressSearch("");
                      }}
                      className="flex items-center gap-2 text-[12px] text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ChevronDown className="w-4 h-4 rotate-90" />
                      返回客户列表
                    </button>
                    
                    <div className="p-2 bg-blue-50 border border-blue-100 rounded-lg">
                      <div className="flex items-center gap-2 text-blue-700 text-[11px]">
                        <span className="font-bold">编辑客户地址</span>
                      </div>
                    </div>
                    
                    {/* 智能粘贴地址 */}
                    <div>
                      <label className="block text-[11px] text-gray-600 mb-1">
                        <span className="text-orange-500">●</span> 智能粘贴地址（可选）
                      </label>
                      <div className="relative">
                        <textarea
                          placeholder="粘贴完整地址信息（自动识别姓名、电话、地址）&#10;支持格式：张三 13800138000 广东省广州市天河区XXX"
                          value={pasteText}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setPasteText(e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 pb-10 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const parsed = parseAddress(pasteText);
                            setAgentCustomerAddress(prev => ({
                              ...prev,
                              name: parsed.name || prev.name,
                              phone: parsed.phone || prev.phone,
                              province: parsed.province || prev.province,
                              city: parsed.city || prev.city,
                              detail: parsed.detail || prev.detail
                            }));
                            setPasteText("");
                          }}
                          disabled={!pasteText.trim()}
                          className="absolute bottom-2 right-2 px-3 py-1 bg-black text-[#CCFF00] rounded text-[10px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          识别
                        </button>
                      </div>
                    </div>
                    
                    {/* 客户姓名和手机 - 同一行 */}
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 客户姓名
                        </label>
                        <input
                          type="text"
                          placeholder="请输入客户姓名"
                          value={agentCustomerAddress.name}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-[11px] text-gray-600 mb-1">
                          <span className="text-orange-500">*</span> 手机号
                        </label>
                        <input
                          type="tel"
                          placeholder="请输入手机号"
                          value={agentCustomerAddress.phone}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    
                    {/* 客户收货地址 */}
                    <div className="space-y-2">
                      <label className="block text-[11px] text-gray-600">
                        <span className="text-orange-500">*</span> 客户收货地址
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="省"
                          value={agentCustomerAddress.province}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, province: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="市"
                          value={agentCustomerAddress.city}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, city: e.target.value }))}
                          className="flex-1 min-w-0 h-[36px] px-3 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <textarea
                        placeholder="请输入详细地址（区/县、街道、门牌号等）"
                        value={agentCustomerAddress.detail}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setAgentCustomerAddress(prev => ({ ...prev, detail: e.target.value }))}
                        rows={2}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* 确认修改按钮 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // 验证地址是否完整
                        if (!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                            !agentCustomerAddress.province || !agentCustomerAddress.city || 
                            !agentCustomerAddress.detail) {
                          return;
                        }
                        
                        // 更新客户地址
                        const fullAddress = `${agentCustomerAddress.province}${agentCustomerAddress.city}${agentCustomerAddress.detail}`;
                        setCustomerAddresses(prev => 
                          prev.map(addr => 
                            addr.id === editingCustomerId
                              ? {
                                  ...addr,
                                  name: agentCustomerAddress.name,
                                  phone: agentCustomerAddress.phone,
                                  province: agentCustomerAddress.province,
                                  city: agentCustomerAddress.city,
                                  detail: agentCustomerAddress.detail,
                                  fullAddress: fullAddress
                                }
                              : addr
                          )
                        );
                        setSelectedCustomerAddress(editingCustomerId);
                        setEditingCustomerId("");
                        setCustomerAddressSearch("");
                      }}
                      disabled={!agentCustomerAddress.name || !agentCustomerAddress.phone || 
                                !agentCustomerAddress.province || !agentCustomerAddress.city || 
                                !agentCustomerAddress.detail}
                      className="w-full h-[42px] bg-black text-[#CCFF00] rounded-lg text-[14px] font-black active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Check className="w-5 h-5" />
                      确认修改
                    </button>
                  </div>
                )}
                
                {/* 已选择地址后显示运费支付方式 */}
                {selectedCustomerAddress && !showNewCustomerAddressForm && !editingCustomerId && (
                  <div className="pt-2 border-t border-orange-100 space-y-2">
                    {/* 运费支付方式选择 */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-[11px] font-black text-gray-900">运费支付方式</label>
                        <span className="text-[10px] text-gray-500">直发渠道商客户时生效</span>
                      </div>
                      <div className="space-y-2">
                        {/* 扣渠道商运费账户 */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShippingPaymentMethod('account');
                          }}
                          className={`w-full p-2.5 rounded-lg border-2 transition-all text-left ${
                            shippingPaymentMethod === 'account'
                              ? 'border-[#CCFF00] bg-[#F6FFE3]'
                              : 'border-gray-200 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                shippingPaymentMethod === 'account'
                                  ? 'border-black bg-black'
                                  : 'border-gray-300'
                              }`}>
                                {shippingPaymentMethod === 'account' && <Check className="w-3 h-3 text-[#CCFF00]" />}
                              </div>
                              <div>
                                <div className="text-[12px] font-bold text-gray-900 mb-0.5">扣渠道商运费账户</div>
                                <div className="text-[10px] text-gray-500">从该渠道商运费余额中扣除</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[10px] text-gray-500">账户余额</div>
                              <div className="text-[13px] font-black text-black">¥580</div>
                            </div>
                          </div>
                        </button>
                        
                        {/* 额外支付 */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShippingPaymentMethod('extra');
                          }}
                          className={`w-full p-2.5 rounded-lg border-2 transition-all text-left ${
                            shippingPaymentMethod === 'extra'
                              ? 'border-orange-400 bg-orange-50'
                              : 'border-gray-200 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                shippingPaymentMethod === 'extra'
                                  ? 'border-orange-500 bg-orange-500'
                                  : 'border-gray-300'
                              }`}>
                                {shippingPaymentMethod === 'extra' && <Check className="w-3 h-3 text-white" />}
                              </div>
                              <div>
                                <div className="text-[12px] font-bold text-gray-900 mb-0.5">本单额外支付</div>
                                <div className="text-[10px] text-gray-500">运费计入当前进货订单</div>
                              </div>
                            </div>
                            <div className="text-[13px] font-black text-orange-600">+¥18</div>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {/* 子渠道商 */}
        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {agent.children.map((child: any) => renderAgentNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const filteredAgents = searchAgents(agentsTree, searchQuery);

  // 客户搜索筛选
  const filteredCustomers = customerDatabase.filter(customer =>
    customer.wechatName.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    customer.realName.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    customer.phone.includes(customerSearchQuery)
  );

  // 智能地址解析函数（增强版）
  const parseCustomerAddress = (text: string) => {
    if (!text.trim()) {
      setParsedAddress(null);
      return;
    }

    // 正则提取手机号
    const phonePattern = /1[3-9]\d{9}/;
    const phoneMatch = text.match(phonePattern);
    
    // 识别姓名 (开头2-4个中文字符)
    const namePattern = /^[\u4e00-\u9fa5]{2,4}/;
    const nameMatch = text.match(namePattern);
    
    // 省市区匹配
    const provinceMatch = text.match(/(.+?省|.+?自治区|北京市|上海市|天津市|重庆市)/);
    const cityMatch = text.match(/(.+?市|.+?地区|.+?州|.+?盟)/);
    const districtMatch = text.match(/(.+?区|.+?县|.+?旗)/);
    
    const name = nameMatch ? nameMatch[0] : undefined;
    const phone = phoneMatch ? phoneMatch[0] : undefined;
    const province = provinceMatch ? provinceMatch[0] : undefined;
    const city = cityMatch ? cityMatch[0] : undefined;
    const district = districtMatch ? districtMatch[0] : undefined;
    
    // 计算详细地址（去掉已识别部分）
    let detailAddress = text;
    if (name) detailAddress = detailAddress.replace(name, '');
    if (phone) detailAddress = detailAddress.replace(phone, '');
    if (province) detailAddress = detailAddress.replace(province, '');
    if (city) detailAddress = detailAddress.replace(city, '');
    if (district) detailAddress = detailAddress.replace(district, '');
    detailAddress = detailAddress.trim();
    
    // 计算置信度
    const fields = [name, phone, province, city, district, detailAddress];
    const matchedFields = fields.filter(f => f && f.length > 0).length;
    const confidence = matchedFields / 6;
    
    setParsedAddress({
      name,
      phone,
      province,
      city,
      district,
      detailAddress,
      confidence
    });
  };

  // 选择客户事件处理
  const handleSelectCustomer = (customer: typeof customerDatabase[0]) => {
    setSelectedCustomer(customer.id);
    const fullAddress = `${customer.realName} ${customer.phone} ${customer.address}`;
    setReplenishAddress(fullAddress);
    parseCustomerAddress(fullAddress);
    setShowCustomerMatch(false);
  };

  const currentSupplier = suppliers.find((s) => s.id === selectedSupplier)!;
  const shippingFee = 15;
  const totalCost = currentSupplier.price * quantity + shippingFee;
  const expectedRevenue = 96 * quantity;
  const expectedProfit = expectedRevenue - totalCost;
  const orderDestinationLabel = addressMode === "cloud"
    ? warehouses.find((warehouse) => warehouse.id === selectedWarehouse)?.name || "待选择云仓"
    : addressMode === "physical"
      ? physicalWarehouses.find((warehouse) => warehouse.id === selectedPhysicalWarehouse)?.name || "待选择实体仓"
      : addressMode === "agent"
        ? mockAgents.find((agent) => agent.id === selectedAgent)?.name || "待选择渠道商"
        : selectedCustomer
          ? customerDatabase.find((customer) => customer.id === selectedCustomer)?.address || "待确认客户地址"
          : "待填写客户地址";

  const quickQuantities = [50, 100, 200, 500];

  // ================================================
  // 🎯 统一计算函数（SSOT：Footer / ERP / OrderConfirmView / PaymentView 共用）
  // 业务逻辑对齐：
  //  ① CPS 模式 → 无进货数量概念，关注单商品佣金 + 佣金率
  //  ② 批发模式
  //    - autoShip ON （一件代发）：dropshipPrice × totalQty
  //    - autoShip OFF（囤货进货）：bulkPrice × totalQty
  //  ③ 数量统一从 skuQuantities 汇总，空时回退到 quantity
  //  ④ 售价从 retailPrice 反推，保证利润口径一致
  // ================================================
  const getTotalQuantity = () => {
    const skuSum = Object.values(skuQuantities).reduce((a, b) => a + b, 0);
    return skuSum > 0 ? skuSum : quantity;
  };
  const getSelectedSkuCount = () => {
    return Object.entries(skuQuantities).filter(([, q]) => q > 0).length;
  };
  const getUnitPriceByMode = () => {
    // 返回当前模式下的"基准单价"，用于展示和计算
    if (activeMode === 'cps') {
      return commission ?? null;   // CPS → 佣金/单（非售价）
    }
    if (autoShip) {
      return dropshipPrice ?? bulkPrice ?? currentSupplier.price;
    }
    return bulkPrice ?? dropshipPrice ?? currentSupplier.price;
  };
  const getDisplayAmount = () => {
    // Footer / 订单确认页 / ERP 同步 金额计算（SSOT）
    // CPS：单商品佣金（推广无进货数量概念，有订单后在订单管理里累积）
    // 代发：dropshipPrice × totalQty
    // 囤货：bulkPrice × totalQty
    const totalQty = getTotalQuantity();
    if (activeMode === 'cps') {
      return commission ?? 0;
    }
    const unit = getUnitPriceByMode() ?? 0;
    return unit * totalQty;
  };
  const getOrderAmountForErp = () => {
    // ERP 同步金额：与用户看到的应付金额完全一致（SSOT 规则 ⑬⑭）
    if (activeMode === 'cps') {
      // CPS 订单：用佣金作为订单代表金额（真实代收货款后续从旗舰店 CPS 记录回填）
      return getDisplayAmount();
    }
    return getDisplayAmount();
  };
  const getCpsCommissionForErp = () => {
    // CPS 订单中"已被拿走的佣金"部分，等于 commission（用于后续 cps→自履约时的利润拆分）
    return commission ?? 0;
  };

  const handleConfirm = () => {
    console.log("Replenish confirmed", {
      product: product.id,
      quantity,
      supplier: selectedSupplier,
      addressMode,
      selectedWarehouse,
      selectedAgent,
    });
    // 进入订单确认页面
    setOrderStep('confirm');
  };

  const handleSubmitOrder = () => {
    // 生成订单号
    const orderId = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;
    setGeneratedOrderId(orderId);
    const totalQty = getTotalQuantity();
    const orderAmount = getOrderAmountForErp();
    const flow = activeMode === 'cps' ? 'cps' : autoShip ? 'dropship' : 'stock';
    const cpsCommissionPart = activeMode === 'cps' ? getCpsCommissionForErp() : 0;
    console.log("Order submitted", {
      orderId,
      product: product.id,
      quantity: totalQty,
      totalAmount: orderAmount,
      mode: activeMode,
      flow,
      cpsCommission: cpsCommissionPart,   // CPS 已产生的佣金（后续 cps→自履约时利润=总利润 − 已付佣金）
      retailPrice,
    });
    // ERP 双向同步 · A+方案：订单创建事件后台同步（direct 通道兜底，不阻塞 UI · 规则 ⑬⑭）
    // 金额对齐用户实际看到的应付金额（SSOT）
    notifyOrderCreated({
      orderId,
      productId: product.id,
      quantity: totalQty,
      amount: orderAmount,
      flow,
      // 附加业务元数据（静默忽略，失败不影响订单主流程 · 规则 ⑬）
      cpsCommission: cpsCommissionPart,
      activeMode,
      autoShip,
      retailPrice: retailPrice ?? undefined,
      unitPrice: getUnitPriceByMode() ?? undefined,
    });
    // CPS 模式：生成推广链接（无需支付，直接调用回调）
    // CPS 仍先创建订单 + 同步 ERP → 保证关系链可追踪（cps 带关系链可识别谁卖了多少货 · 产品规则 ⑤）
    if (activeMode === 'cps') {
      onCpsPromotion && onCpsPromotion();
      handleCloseDialog();
      return;
    }
    // 批发模式：进入支付页面
    setOrderStep('payment');
  };

  const handleCancelOrder = () => {
    // 返回选品页面
    setOrderStep('select');
  };

  const handleCloseDialog = () => {
    // 重置所有状态
    setOrderStep('select');
    setGeneratedOrderId("");
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <div key="quick-select-dialog-wrapper" className="fixed inset-0 z-50 flex items-end">
          {/* Backdrop */}
          <motion.div
            key="quick-select-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={orderStep === 'select' ? handleCloseDialog : undefined}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            key="quick-select-content"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative w-full max-h-[90vh] bg-white rounded-t-[32px] overflow-hidden flex flex-col"
          >
          {/* Header */}
          <div className="bg-white px-5 pt-5 pb-4 relative border-b border-gray-100">
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 bg-[#CCFF00] rounded-xl flex items-center justify-center border border-black/10 flex-shrink-0">
                  <ShoppingCart className="w-5 h-5 text-black" />
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <h3 className="text-[19px] leading-6 font-black text-gray-900 whitespace-nowrap">
                    {orderStep === 'select' && (activeMode === 'cps' ? 'CPS 推广配置' : autoShip ? '一件代发配置' : '囤货采购')}
                    {orderStep === 'confirm' && '确认订单'}
                    {orderStep === 'payment' && '订单支付'}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-4 text-gray-500 font-medium break-words">
                    {orderStep === 'select' && '选择数量、收货方式和下单地址'}
                    {orderStep === 'confirm' && '请核对订单信息，确认无误后提交'}
                    {orderStep === 'payment' && '选择支付方式完成订单'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCloseDialog}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200 hover:bg-gray-200 transition-all flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Content */}
          {orderStep === 'select' && (
          <div className="flex-1 overflow-y-auto space-y-4 bg-gray-50 px-5 py-4">
            {/* Legacy simplified card — replaced by full ProductCard-aligned card below */}
            <div className="hidden">
              <div className="flex items-start gap-3">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                  <ImageWithFallback src={product.image} alt={product.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-[15px] font-bold leading-tight text-gray-900">{product.name}</h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex min-w-0 flex-wrap items-center gap-1">
                      {[
                        (product as any).productCategory || (product as any).category || productTypeLabelMap[(product as any).productType || (product as any).type] || '普通商品',
                        (product as any).productFormat || (product as any).productForm,
                        (product as any).productPositioning || (product as any).positioning || (product as any).positioningType,
                      ].filter(Boolean).filter((tag, index, list) => list.indexOf(tag) === index).slice(0, 3).map((tag) => (
                        <span key={String(tag)} className="inline-flex h-[20px] items-center rounded-full border border-gray-200 bg-white px-2 text-[10px] font-bold leading-none text-gray-600">
                          {String(tag)}
                        </span>
                      ))}
                    </div>
                    <div className="flex min-w-0 flex-wrap items-center gap-1">
                      {[
                        ...(((product as any).supplyMethods || []) as string[]),
                        ...(((product as any).tags || []) as string[]),
                      ].filter(Boolean).filter((tag, index, list) => list.indexOf(tag) === index).slice(0, 4).map((tag, index) => {
                        const tone = getSupplyTagTone(String(tag), index);
                        return (
                          <span
                            key={String(tag)}
                            className="inline-flex h-[20px] items-center rounded-[4px] border px-1.5 text-[9px] font-bold leading-none"
                            style={{ backgroundColor: tone.bg, borderColor: tone.border, color: tone.text }}
                          >
                            {String(tag)}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="mt-3 grid items-end gap-1 border-t border-gray-100 pt-2"
                style={{ gridTemplateColumns: `repeat(${visiblePriceCount}, minmax(0, 1fr))` }}
              >
                {bulkPrice != null && (
                  <div className="min-w-0">
                    <span className="block truncate text-[9px] font-semibold text-gray-500">进货价</span>
                    <span className="font-mono text-[14px] font-black leading-tight text-gray-900">¥{bulkPrice}</span>
                  </div>
                )}
                {dropshipPrice != null && (
                  <div className="min-w-0">
                    <span className="block truncate text-[9px] font-semibold text-gray-500">代发价</span>
                    <span className="font-mono text-[14px] font-black leading-tight text-gray-900">¥{dropshipPrice}</span>
                  </div>
                )}
                {commission != null && commission > 0 && (
                  <div className="min-w-0">
                    <span className="block truncate text-[9px] font-semibold text-gray-500">CPS佣金</span>
                    <span className="font-mono text-[14px] font-black leading-tight text-[#4D7C0F]">¥{commission}</span>
                  </div>
                )}
                {retailPrice != null && (
                  <div className="min-w-0 text-right">
                    <span className="block truncate text-[9px] font-semibold text-gray-500">成交价</span>
                    <span className="font-mono text-[14px] font-black leading-tight text-gray-900">¥{retailPrice}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Info Card —— 对齐进货采购页 ProductCard 的参数和 UI 风格 */}
            <div className="bg-white border border-gray-200 rounded-[20px] p-3 shadow-sm">
              {/* Top Info Row: #序号 ID 生态 · 上品 上架日期 | 已进货 */}
              <div className="flex items-center justify-between w-full mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#01</span>
                  <span className="font-medium text-gray-400 text-[10px] font-mono">{product.id || 'P017'}</span>
                  <span className="text-[8px] text-purple-600 font-bold">·生态</span>
                  <span className="text-[10px] text-gray-400">上品 24年01月15日</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="bg-black text-[#CCFF00] px-1.5 py-0.5 rounded text-[8px] font-bold border border-[#CCFF00]/30 shadow-sm">已进货</span>
                </div>
              </div>

              {/* Basic Card Content (Image + Info) */}
              <div className="flex gap-2">
                {/* Left: Image */}
                <div className="w-32 shrink-0 flex flex-col gap-1">
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 shadow-sm">
                    <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Right: Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight mb-0.5 text-[14px]">
                      {product.name}
                    </h3>

                    {/* Supplier Info */}
                    {product.supplierAvatar && (
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <div className="flex items-center gap-1 pl-0.5 pr-1.5 py-0.5 rounded-full bg-gray-50 border border-gray-100 shrink-0">
                          <ImageWithFallback src={product.supplierAvatar || ''} className="w-3.5 h-3.5 rounded-full object-cover" alt="" />
                          <span className="text-[10px] font-bold text-gray-600 leading-none">{product.supplierWechat || '店长'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] text-gray-400 font-medium min-w-0">
                          <Building2 className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{product.supplier}</span>
                        </div>
                      </div>
                    )}

                    {/* ===== Tags Row 1/2/3 —— 严格对齐 ProductCard supply 主卡（L1527-1754）视觉：=====
                        · Row1: 白底圆角+图标 产品类型胶囊 + 白底灰边单品/利润品
                        · Row2: ProductCard L1564-1662同款彩色供货胶囊（紫批采+代收/蓝一件代发/粉色抖微CPS + N）
                        · Row3: 带"收单渠道:"前缀 + w-4 h-4 rounded-sm小方块（knowledge=星/考/私）
                    ========================================================================== */}
                    {(() => {
                      const p = product as any;
                      // Row1产品类型带图标（完全对齐ProductCard L1528-1588图标+文本）
                      const productTypeIconMap: Record<string, { icon: string; label: string; }> = {
                        'cross-border': { icon: '🌏', label: '跨境电商' },
                        'cross_border': { icon: '🌏', label: '跨境电商' },
                        'cps': { icon: '💰', label: 'CPS分销' },
                        'knowledge': { icon: '📚', label: '知识付费' },
                        'medicine': { icon: '💊', label: '药品保健' },
                        'normal': { icon: '📦', label: '普通商品' },
                        'physical': { icon: '📦', label: '普通商品' },
                        'local-life': { icon: '🏪', label: '本地生活' },
                        'local_service': { icon: '🏪', label: '本地生活' },
                        'business-service': { icon: '🏢', label: '企业服务' },
                        'enterprise': { icon: '🏢', label: '企业服务' },
                        'combo': { icon: '🎁', label: '组合商品' },
                        'virtual': { icon: '🎫', label: '虚拟权益' },
                      };
                      const typeInfo = productTypeIconMap[p.productType] || { icon: '📦', label: p.productType || '普通商品' };

                      // format/positioning 强制兜底对齐 ProductCard 主卡（knowledge→单品+利润品）
                      const formatValueRaw = p.productFormat || p.productForm;
                      const formatValue = (() => {
                        if (p.productType === 'combo') return 'combo';
                        if (p.productType === 'knowledge' || ['medicine', 'normal', 'cross-border', 'cross_border', 'physical'].includes(p.productType)) return 'single';
                        return formatValueRaw;
                      })();
                      const formatLabel = productFormatLabelMap[formatValue] || formatValue;
                      const positioningValueRaw = p.productPositioning || p.positioning || p.positioningType;
                      const positioningValue = (() => {
                        if (p.productType === 'knowledge' || ['medicine', 'normal', 'cross-border', 'cross_border', 'physical'].includes(p.productType)) return 'profit';
                        return positioningValueRaw;
                      })();
                      const positioningLabel = productPositioningLabelMap[positioningValue] || positioningValue;

                      // Row2 供货方式（严格对齐ProductCard L1564-1606：supplyMethods 过滤纯CPS + 彩色胶囊 + CPS渠道粉色标签，不用normalize归一化改名，保持"批采+代收"原名不缩水成"批采"）
                      const rawSupplyMethods: string[] = (p.supplyMethods && p.supplyMethods.length > 0 ? p.supplyMethods : [p.supplyMethod]).filter(Boolean);
                      const visibleMethods = rawSupplyMethods.filter((m: string) => m !== '纯CPS').slice(0, 4);
                      const supplyMethodColorMap: Record<string, { border: string; bg: string; }> = {
                        '一件代发': { border: '#60A5FA', bg: '#F0F9FF' },
                        '批发': { border: '#34D399', bg: '#F0FDF4' },
                        '囤货批发': { border: '#34D399', bg: '#F0FDF4' },
                        '批发+官方代收单': { border: '#A78BFA', bg: '#FAF5FF' },
                        '批采+代收': { border: '#A78BFA', bg: '#FAF5FF' },
                        '代发+代收': { border: '#A78BFA', bg: '#FAF5FF' },
                        '独家授权': { border: '#FBBF24', bg: '#FFFBEB' },
                        'OEM贴牌': { border: '#FB923C', bg: '#FFF7ED' },
                        '海外直邮': { border: '#818CF8', bg: '#EEF2FF' },
                      };
                      const fallbackSupplyColors = [
                        { border: '#A78BFA', bg: '#FAF5FF' },
                        { border: '#FBBF24', bg: '#FFFBEB' },
                        { border: '#FB923C', bg: '#FFF7ED' },
                        { border: '#22D3EE', bg: '#ECFEFF' },
                      ];
                      const cpsConfigFull: Record<string, { displayName: string; }> = {
                        wechat_shop: { displayName: '微信CPS' },
                        taobao_union: { displayName: '淘宝CPS' },
                        jd_union: { displayName: '京东CPS' },
                        pdd_union: { displayName: '拼多多CPS' },
                        douyin_union: { displayName: '抖音CPS' },
                        kuaishou_union: { displayName: '快手CPS' },
                        xiaohongshu_union: { displayName: '小红书CPS' },
                        meituan_union: { displayName: '美团CPS' },
                        suning_union: { displayName: '苏宁CPS' },
                        vip_union: { displayName: '唯品会CPS' },
                        dewu_union: { displayName: '得物CPS' },
                      };
                      const rawHasCps = rawSupplyMethods.some((method: string) => method.includes('CPS') || method.includes('联盟'));
                      const cpsDisplayTags: string[] = rawHasCps && p.cpsChannels?.length
                        ? p.cpsChannels.map((cid: string) => cpsConfigFull[cid]?.displayName).filter(Boolean)
                        : [];
                      const extraSupplyCount = (rawSupplyMethods.filter((m: string) => m !== '纯CPS').length > visibleMethods.length)
                        ? (rawSupplyMethods.filter((m: string) => m !== '纯CPS').length - visibleMethods.length)
                        : 0;

                      // Row3 收单渠道（强制兜底：knowledge→星/考/私；带"收单渠道:"前缀；方块尺寸w-4 h-4 rounded-sm同ProductCard L1694-1701）
                      const channels = (() => {
                        if (p.productType === 'knowledge') return ['zhishixingqiu', 'kaosheng_miniapp', 'private_domain'];
                        if (p.officialChannels && p.officialChannels.length > 0) return p.officialChannels;
                        if (p.productType === 'cross-border' || p.productType === 'cross_border') return ['taobao', 'douyin', 'nutrition_miniapp'];
                        return [];
                      })();
                      const visibleChannels = channels.slice(0, 5);

                      return (
                        <div className="flex flex-col gap-0.5">
                          {/* Row 1: 白底图标型type胶囊(知识付费📚) + 白底灰边单品/利润品 · ProductCard L1527-1589 完全同款 */}
                          <div className="flex flex-wrap gap-1 items-center">
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                              {typeInfo.icon} {typeInfo.label}
                            </span>
                            {formatLabel && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                                {formatLabel}
                              </span>
                            )}
                            {positioningLabel && positioningLabel !== formatLabel && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                                {positioningLabel}
                              </span>
                            )}
                          </div>

                          {/* Row 2: 供货方式彩色胶囊 + CPS粉色标签 · ProductCard L1564-1662 同款（px-1 + rounded-[3px] + border 1.5px） */}
                          <div className="flex items-center gap-1 flex-wrap">
                            {visibleMethods.map((method: string, index: number) => {
                              const colors = supplyMethodColorMap[method] || fallbackSupplyColors[index % fallbackSupplyColors.length];
                              return (
                                <span
                                  key={`sm-${method}-${index}`}
                                  className="px-1 py-0.5 rounded-[3px] font-bold leading-none hover:shadow-md text-[8px]"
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
                            {extraSupplyCount > 0 && (
                              <span
                                className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none hover:shadow-md"
                                style={{
                                  backgroundColor: '#F9FAFB',
                                  borderWidth: '1.5px',
                                  borderStyle: 'solid',
                                  borderColor: '#D1D5DB',
                                  color: '#6B7280'
                                }}
                              >
                                +{extraSupplyCount}
                              </span>
                            )}
                            {cpsDisplayTags.length > 0 && (
                              <>
                                {cpsDisplayTags.slice(0, 6).map((name: string, i: number) => (
                                  <span
                                    key={`cps-${name}-${i}`}
                                    className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none hover:shadow-md"
                                    style={{
                                      backgroundColor: '#FDF2F8',
                                      borderWidth: '1.5px',
                                      borderStyle: 'solid',
                                      borderColor: '#F472B6',
                                      color: '#6B7280'
                                    }}
                                  >
                                    {name}
                                  </span>
                                ))}
                                {cpsDisplayTags.length > 6 && (
                                  <span
                                    className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none"
                                    style={{ backgroundColor: '#F9FAFB', borderWidth: '1.5px', borderStyle: 'solid', borderColor: '#D1D5DB', color: '#6B7280' }}
                                  >
                                    +{cpsDisplayTags.length - 6}
                                  </span>
                                )}
                              </>
                            )}
                          </div>

                          {/* Row 3: 收单渠道 · 无前缀 + w-4 h-4 rounded-sm 小方块 · ProductCard 主卡同款 */}
                          {channels.length > 0 && (
                            <div className="flex items-center gap-1 flex-wrap">
                              <div className="flex items-center gap-0.5 flex-wrap">
                                {visibleChannels.map((channelId: string) => {
                                  const cfg = channelConfigMap[channelId];
                                  if (!cfg) return null;
                                  return (
                                    <div
                                      key={channelId}
                                      className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                                      style={{ backgroundColor: cfg.brandColor, color: cfg.brandColor === '#CCFF00' ? '#000' : '#fff' }}
                                      title={cfg.name}
                                    >
                                      {cfg.shortName}
                                    </div>
                                  );
                                })}
                                {channels.length > visibleChannels.length && (
                                  <div className="flex items-center justify-center w-4 h-4 rounded-sm bg-gray-300 text-gray-600 text-[8px] font-bold leading-none">
                                    +{channels.length - visibleChannels.length}
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                  {/* ===== Price Section 移入右列 · 与图片同一水平条带 ===== */}
                  <div
                    className="grid w-full items-end gap-1 px-0 pt-1"
                    style={{ gridTemplateColumns: `repeat(${visiblePriceCount}, minmax(0, 1fr))` }}
                  >
                      {/* 进货价（囤货·激活：批发且非代发） */}
                      {bulkPrice != null && (
                        <div
                          className={`flex min-w-0 flex-col items-start gap-0.5 ${
                            activeMode === 'wholesale' && !autoShip
                              ? ''
                              : 'opacity-55'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-0.5">
                            <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">进货价</span>
                            {bulkMargin != null && (
                              <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none tracking-tighter">
                                {Math.max(0, bulkMargin)}%
                              </span>
                            )}
                          </div>
                          <span className={`leading-none font-mono tracking-tight ${
                            activeMode === 'wholesale' && !autoShip
                              ? 'font-black text-[15px] text-black'
                              : 'font-bold text-[14px] text-black'
                          }`}>¥{bulkPrice}</span>
                        </div>
                      )}
                      {/* 代发价（激活：批发且autoShip开启） */}
                      {dropshipPrice != null && (
                        <div
                          className={`flex min-w-0 flex-col items-center gap-0.5 ${
                            activeMode === 'wholesale' && autoShip
                              ? ''
                              : 'opacity-55'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-0.5">
                            <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">代发价</span>
                            {dropshipMargin != null && (
                              <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none tracking-tighter">
                                {Math.max(0, dropshipMargin)}%
                              </span>
                            )}
                          </div>
                          <span className={`leading-none font-mono ${
                            activeMode === 'wholesale' && autoShip
                              ? 'font-black text-[15px] text-black'
                              : 'font-bold text-[14px] text-black'
                          }`}>¥{dropshipPrice}</span>
                        </div>
                      )}
                      {/* CPS佣金（激活：CPS模式） */}
                      {commission != null && commission > 0 && (
                        <div
                          className={`flex min-w-0 flex-col items-center gap-0.5 ${
                            activeMode === 'cps'
                              ? ''
                              : 'opacity-55'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-0.5">
                            <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">CPS佣金</span>
                            {commissionRate != null && (
                              <span className="text-[7px] font-black bg-black text-[#CCFF00] px-1 py-0.5 rounded-[2px] leading-none">
                                {Math.max(0, commissionRate)}%
                              </span>
                            )}
                          </div>
                          <span className={`leading-none font-mono ${
                            activeMode === 'cps'
                              ? 'font-black text-[15px] text-black'
                              : 'font-bold text-[14px] text-black'
                          }`}>¥{commission}</span>
                        </div>
                      )}
                      {/* 成交价 · items-end + 右对齐 */}
                      {retailPrice != null && (
                        <div className="flex min-w-0 flex-col items-end gap-0.5 opacity-60">
                          <span className="text-[9px] text-gray-600 leading-none scale-90 mx-[0px] my-[4px] font-bold whitespace-nowrap">成交价</span>
                          <span className="text-[12px] font-bold text-gray-600 leading-none font-mono">¥{retailPrice}</span>
                        </div>
                      )}
                    </div>
                </div>
              </div>
            </div>

            {/* 方案C 智能路由：推荐提示条（可关闭，底层状态机不动，仅初始推荐） */}
            {/* 所有模式（CPS / 批发代发 / 批发囤货）都能显示，不被 canPromote 门控 */}
            {showRecommendation && (
              <div className={`flex items-center gap-2 rounded-xl px-3 py-2 border ${
                activeMode === 'cps'
                  ? 'bg-purple-50 border-purple-200'
                  : autoShip
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-amber-50 border-amber-200'
              }`}>
                <span className={`shrink-0 rounded-md text-white text-[9px] font-black px-1.5 py-0.5 ${
                  activeMode === 'cps' ? 'bg-purple-700' : autoShip ? 'bg-blue-700' : 'bg-amber-700'
                }`}>推荐</span>
                <div className="flex-1 leading-tight min-w-0">
                  <div className="text-[10px] text-gray-700 truncate">{recommendReason}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRecommendation(false)}
                  className="shrink-0 text-gray-400 hover:text-gray-600 text-[14px] leading-none px-1"
                  aria-label="关闭推荐提示"
                >×</button>
              </div>
            )}

            {/* 三选一平铺：① CPS推广 / ② 一件代发 / ③ 批发囤货（平台/渠道商都能看到3个Tab） */}
            <div className="space-y-2">
              <div className="flex rounded-2xl bg-gray-50 p-1.5 shadow-sm border border-gray-200 gap-1" role="tablist" aria-label="经营方式">
                {/* ① CPS推广 · 平台也可见；若 canPromote=false 则显示「暂不可用」灰态（平台若未配置CPS参数不可选） */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeMode === 'cps'}
                  disabled={!canPromote}
                  onClick={() => {
                    if (!canPromote) return;
                    setShowRecommendation(false);
                    setActiveMode('cps');
                  }}
                  className={`relative flex-1 rounded-xl px-1 py-2.5 text-[10.5px] font-black transition-all active:scale-95 ${
                    activeMode === 'cps'
                      ? 'bg-black text-[#CCFF00] shadow-[0_2px_0_#000]'
                      : canPromote
                      ? 'text-gray-500 hover:bg-white'
                      : 'text-gray-300 cursor-not-allowed bg-gray-50'
                  }`}
                >
                  <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] mr-1 leading-none ${
                    activeMode === 'cps' ? 'bg-[#CCFF00] text-black' : canPromote ? 'bg-gray-200 text-gray-500' : 'bg-gray-100 text-gray-300'
                  }`}>①</span>
                  CPS推广
                  {!canPromote && (
                    <span className="ml-1 text-[8px] font-bold px-1 rounded bg-gray-200 text-gray-400 align-middle">暂不可用</span>
                  )}
                </button>
                {/* ② 一件代发 */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeMode === 'wholesale' && autoShip}
                  onClick={() => { setShowRecommendation(false); setActiveMode('wholesale'); setAutoShip(true); }}
                  className={`flex-1 rounded-xl px-1 py-2.5 text-[10.5px] font-black transition-all active:scale-95 ${
                    activeMode === 'wholesale' && autoShip
                      ? 'bg-black text-[#CCFF00] shadow-[0_2px_0_#000]'
                      : 'text-gray-500 hover:bg-white'
                  }`}
                >
                  <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] mr-1 leading-none ${
                    activeMode === 'wholesale' && autoShip ? 'bg-[#CCFF00] text-black' : 'bg-gray-200 text-gray-500'
                  }`}>②</span>
                  一件代发
                </button>
                {/* ③ 批发囤货 */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeMode === 'wholesale' && !autoShip}
                  onClick={() => { setShowRecommendation(false); setActiveMode('wholesale'); setAutoShip(false); }}
                  className={`flex-1 rounded-xl px-1 py-2.5 text-[10.5px] font-black transition-all active:scale-95 ${
                    activeMode === 'wholesale' && !autoShip
                      ? 'bg-black text-[#CCFF00] shadow-[0_2px_0_#000]'
                      : 'text-gray-500 hover:bg-white'
                  }`}
                >
                  <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] mr-1 leading-none ${
                    activeMode === 'wholesale' && !autoShip ? 'bg-[#CCFF00] text-black' : 'bg-gray-200 text-gray-500'
                  }`}>③</span>
                  批发囤货
                </button>
              </div>
            </div>

            {/* 规则 ③ + ⑩：平台批量阶梯价对齐文档 §9.4 五档（1件也行 · 无门槛）
               价格链路 §9.1：供应商成本 ¥40 / 代发价 ¥89 / 零售价 ¥128
               利润扣除预估运费 ¥8/单（C端运费由进货方承担·规则⑤） */}
            {activeMode === 'wholesale' && !autoShip && (
              <div className="rounded-2xl border border-[#CCFF00]/60 bg-[#FBFFEF] shadow-sm overflow-hidden">
                <div className="px-3 py-2 flex items-center justify-between border-b border-[#CCFF00]/20 bg-[#F6FFE3]">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-black" />
                    <span className="text-[12px] font-black text-gray-900">平台批量阶梯价</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-black text-[#CCFF00] font-bold">
                      已省 ¥{Math.max(0, Math.round((((product as any).dropshipPrice ?? 88) - getUnitPriceByMode()) * Math.max(getTotalQuantity(), (quantity || 0)))).toLocaleString()}
                    </span>
                  </div>
                  <span className="text-[9px] text-gray-500">运费预估 ¥8/件（规则⑤由进货方出）</span>
                </div>
                <div className="grid grid-cols-5 divide-x divide-[#CCFF00]/20">
                  {(() => {
                    const RETAIL_PRICE = (product as any).retailPrice ?? 128;
                    const DROPSHIP_PRICE = (product as any).dropshipPrice ?? 89;
                    const COST_BASE = DROPSHIP_PRICE;
                    const SHIPPING_EST = 8;
                    const DISCOUNT_TABLE: { range: [number, number] | null; ratio: number; saveLabel: string; tag: string; tagClass?: string; }[] = [
                      { range: [1, 9],    ratio: 1.00, saveLabel: '原价',    tag: '起订',     tagClass: 'bg-gray-100 text-gray-600' },
                      { range: [10, 99],  ratio: 0.73, saveLabel: '省 27%', tag: '试水',     tagClass: 'bg-blue-500 text-white' },
                      { range: [100, 499],ratio: 0.67, saveLabel: '省 33%', tag: '小批',     tagClass: 'bg-black text-[#CCFF00]' },
                      { range: [500, 999],ratio: 0.62, saveLabel: '省 38%', tag: '推荐',     tagClass: 'bg-black text-[#CCFF00]' },
                      { range: null,      ratio: 0.56, saveLabel: '省 44%', tag: '最优价',   tagClass: 'bg-orange-500 text-white' }, // 1000+
                    ];
                    const pricePerTier = DISCOUNT_TABLE.map(t => ({
                      ...t,
                      unitCost: Math.round(COST_BASE * t.ratio),
                      qtyAnchor: t.range ? (t.range[0] === 1 ? 1 : t.range[0]) : 1000,
                    }));
                    const totalQty = getTotalQuantity() || quantity || 0;
                    return pricePerTier.map(tier => {
                      const active = tier.range
                        ? (totalQty >= tier.range[0] && totalQty <= tier.range[1])
                        : (totalQty >= 1000);
                      const rangeLabel = tier.range ? `${tier.range[0]} - ${tier.range[1]} 件` : '1000 件 +';
                      // 规则⑩ 囤货利润 <¥50（都扣运费）：囤货利润 = 零售价 - 阶梯价 - 运费
                      const profitPerUnit = Math.max(0, RETAIL_PRICE - tier.unitCost - SHIPPING_EST);
                      return (
                        <button
                          key={rangeLabel}
                          onClick={() => {
                            const baseQty = tier.qtyAnchor;
                            setQuantity(baseQty);
                            const newSku: Record<string, number> = {};
                            const topSku = SKU_OPTIONS.slice(0, 4);
                            const perSku = Math.max(getEffectiveMinOrder(), Math.floor(baseQty / Math.max(1, topSku.length)));
                            let remainder = baseQty - perSku * topSku.length;
                            topSku.forEach((opt, i) => {
                              const key = `${opt.color}-${opt.size}`;
                              newSku[key] = Math.min(opt.stock, perSku + (i === 0 ? Math.max(0, remainder) : 0));
                            });
                            setSkuQuantities(newSku);
                          }}
                          className={`px-2 py-2 text-left transition-all ${
                            active ? 'bg-[#CCFF00]/25 shadow-[inset_0_2px_0_rgba(0,0,0,0.04)]' : 'hover:bg-[#CCFF00]/10'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="text-[9px] font-bold text-gray-500">{rangeLabel}</span>
                            <span className={`text-[8px] px-1 py-0.5 rounded-full font-black ${tier.tagClass || 'bg-gray-100 text-gray-600'}`}>{tier.tag}</span>
                          </div>
                          <div className="text-[15px] font-black text-black leading-none">
                            ¥{tier.unitCost}
                            <span className="ml-1 text-[9px] font-bold text-gray-400 align-middle">/件</span>
                          </div>
                          <div className={`mt-1 text-[9px] font-bold ${tier.saveLabel.startsWith('省') ? 'text-green-700' : 'text-gray-500'}`}>
                            {tier.saveLabel}
                          </div>
                          {/* 规则⑩ 利润阶梯（囤货 <¥50，扣运费后） */}
                          <div className="mt-0.5 flex items-center gap-0.5 text-[9px] text-gray-500">
                            <span className="font-black text-orange-600">利 ≈ ¥{profitPerUnit}</span>
                          </div>
                        </button>
                      );
                    });
                  })()}
                </div>
              </div>
            )}

            {/* SKU Selection - 规格选择（1688风格） */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="p-3 border-b border-gray-100 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-bold text-gray-900">选择规格</span>
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] font-bold text-gray-600">
                        已选 {Object.values(skuQuantities).reduce((a, b) => a + b, 0)} 件
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-gray-500">按颜色和容量选择本次进货数量</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-xl bg-gray-100 p-1 flex-shrink-0">
                    <button
                      onClick={() => setSkuViewMode('list')}
                      title="列表方式"
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        skuViewMode === 'list'
                          ? 'bg-black text-[#CCFF00] border border-black'
                          : 'text-gray-600 hover:bg-white'
                      }`}
                    >
                      <ListIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSkuViewMode('card')}
                      title="图片卡片"
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        skuViewMode === 'card'
                          ? 'bg-black text-[#CCFF00] border border-black'
                          : 'text-gray-600 hover:bg-white'
                      }`}
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
	              </div>

              {/* 列表视图：先选颜色，再选容量（阿里巴巴式联动规格） */}
              {skuViewMode === 'list' && (() => {
                const colors = Array.from(new Map(SKU_OPTIONS.map(sku => [sku.color, sku])).values());
                const sizes = Array.from(new Set(SKU_OPTIONS.map(sku => sku.size)));
                const selectedSku = SKU_OPTIONS.find(sku => sku.color === selectedSkuColor && sku.size === selectedSkuSize);
                const selectedKey = selectedSku ? `${selectedSku.color}-${selectedSku.size}` : '';
                const selectedQty = selectedKey ? (skuQuantities[selectedKey] || 0) : 0;
                const selectedEntries = Object.entries(skuQuantities)
                  .filter(([, qty]) => qty > 0)
                  .map(([key, qty]) => ({ key, qty, sku: SKU_OPTIONS.find(sku => `${sku.color}-${sku.size}` === key) }))
                  .filter((item): item is { key: string; qty: number; sku: typeof SKU_OPTIONS[number] } => Boolean(item.sku));
                const availableForColor = (color: string) => SKU_OPTIONS.some(sku => sku.color === color);
                const availableForSize = (size: string) => SKU_OPTIONS.some(sku => sku.color === selectedSkuColor && sku.size === size);
                const updateSelectedQty = (nextQty: number) => {
                  if (!selectedKey || !selectedSku) return;
                  const normalizedQty = normalizeSkuQuantity(nextQty, selectedSku.stock);
                  setSkuQuantities({ ...skuQuantities, [selectedKey]: normalizedQty });
                };

                return (
                  <div className="space-y-3 p-3">
                    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
                      <div className="p-3">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-[11px] font-black text-gray-700">颜色</span>
                          <span className="text-[10px] text-gray-400">选择商品颜色</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {colors.map((color) => (
                            <button
                              key={color.color}
                              type="button"
                              disabled={!availableForColor(color.color)}
                              onClick={() => {
                                setSelectedSkuColor(color.color);
                                const firstSize = SKU_OPTIONS.find(sku => sku.color === color.color)?.size;
                                if (firstSize) setSelectedSkuSize(firstSize);
                              }}
                              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-all ${
                                selectedSkuColor === color.color
                                  ? 'border-black bg-black text-[#CCFF00]'
                                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                              } disabled:cursor-not-allowed disabled:opacity-40`}
                            >
                              <span className="h-3 w-3 rounded-full border border-white/80 shadow-sm" style={{ backgroundColor: color.colorCode }} />
                              {color.color}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="border-t border-gray-100 p-3">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-[11px] font-black text-gray-700">容量</span>
                          <span className="text-[10px] text-gray-400">不可用规格已置灰</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sizes.map(size => (
                            <button
                              key={size}
                              type="button"
                              disabled={!availableForSize(size)}
                              onClick={() => {
                                setSelectedSkuSize(size);
                                const sku = SKU_OPTIONS.find(item => item.color === selectedSkuColor && item.size === size);
                                if (sku) {
                                  const key = `${sku.color}-${sku.size}`;
                                  setSkuQuantities(current => ({
                                    ...current,
                                    [key]: normalizeSkuQuantity(current[key] || getEffectiveMinOrder(), sku.stock, getEffectiveMinOrder()),
                                  }));
                                }
                              }}
                              className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-all ${
                                selectedSkuSize === size && availableForSize(size)
                                  ? 'border-black bg-black text-[#CCFF00]'
                                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                              } disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-300`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {selectedSku ? (
                      <div className={`rounded-xl border-2 p-3 ${
                        activeMode === 'cps'
                          ? 'border-[#4B3FE3]/60 bg-gradient-to-br from-[#4B3FE3]/5 to-[#3C2ECA]/3'
                          : 'border-[#CCFF00] bg-[#F6FFE3]'
                      }`}>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2">
                            <div className="h-9 w-9 flex-shrink-0 rounded-lg border border-white" style={{ backgroundColor: selectedSku.colorCode }} />
                            <div className="min-w-0">
                              <div className="truncate text-[13px] font-black text-gray-900">{selectedSku.color} · {selectedSku.size}</div>
                              <div className="mt-1 flex items-center gap-2 text-[10px] text-gray-500">
                                <span className={`rounded px-1.5 py-0.5 font-bold ${activeMode === 'cps' ? 'bg-white text-[#4B3FE3]' : 'bg-white/80 text-green-700'}`}>
                                  库存 {selectedSku.stock}
                                </span>
                                {activeMode === 'cps' ? (
                                  <span className="font-bold text-[#4B3FE3]">建议推广组合 ≥ 1 单 / SKU</span>
                                ) : (
                                  <span>{minOrderLabel}</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            {activeMode === 'cps' ? (
                              <>
                                <div className="text-[10px] text-gray-500">单佣预估</div>
                                <div className="text-[16px] font-black leading-5 text-[#4B3FE3]">
                                  {commission != null ? `¥${commission}` : '—'}
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="text-[10px] text-gray-500">进货价</div>
                                <div className="text-[16px] font-black leading-5 text-gray-950">¥{selectedSku.price}</div>
                              </>
                            )}
                          </div>
                        </div>
                        <div className={`mt-3 flex items-center justify-between gap-3 border-t pt-3 ${
                          activeMode === 'cps' ? 'border-[#4B3FE3]/10' : 'border-[#DCEBAA]'
                        }`}>
                          {activeMode === 'cps' ? (
                            // ✅ CPS专属：佣金率pill + 渠道覆盖图标 + 加入推广开关（完全去掉数量加减器）
                            <>
                              <div className="text-[11px] text-gray-500 flex items-center gap-1.5 min-w-0 flex-wrap">
                                <span className="font-black px-1.5 py-0.5 rounded-[4px] bg-[#4B3FE3]/5 border border-[#4B3FE3]/20 text-[#4B3FE3] leading-none">
                                  佣金率 {cpsRate ? `${cpsRate}%` : '—'}
                                </span>
                                <span className="text-gray-300">·</span>
                                <span className="font-bold text-[10px] text-gray-600 truncate">
                                  覆盖 {cpsChannels?.length || 0} 渠道
                                </span>
                                {/* 渠道覆盖小图标 */}
                                {cpsChannels && cpsChannels.length > 0 && (
                                  <span className="inline-flex items-center gap-0.5">
                                    {cpsChannels.slice(0, 3).map((ch: string) => {
                                      const colorMap: Record<string, string> = {
                                        wechat: '#07C160', douyin: '#000', taobao: '#FF5000',
                                        kuaishou: '#FF6A00', xiaohongshu: '#FE2C55', weibo: '#E6162D',
                                      };
                                      const c = colorMap[ch] ?? '#888';
                                      return (
                                        <span key={ch} className="inline-flex w-4 h-4 rounded-sm items-center justify-center text-[7px] font-black text-white leading-none" style={{ backgroundColor: c }}>
                                          {ch.slice(0, 1).toUpperCase()}
                                        </span>
                                      );
                                    })}
                                  </span>
                                )}
                              </div>
                              {/* 加入推广 Toggle：选中=✔绿色胶囊；未选=+灰色按钮 */}
                              {(() => {
                                const key = `${selectedSku.color}·${selectedSku.size}`;
                                const isPromoted = skuQuantities[key] > 0;
                                return isPromoted ? (
                                  <span className="shrink-0 inline-flex items-center gap-1 h-7 px-2 rounded-lg bg-[#4B3FE3]/10 border border-[#4B3FE3]/30 text-[#4B3FE3] text-[10.5px] font-black">
                                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                    已加入推广
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => updateSelectedQty(1)}
                                    className="shrink-0 inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-[#4B3FE3] text-white text-[10.5px] font-black hover:bg-[#3C2ECA] transition-colors active:scale-95"
                                  >
                                    <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                                    加入推广
                                  </button>
                                );
                              })()}
                            </>
                          ) : (
                            <div className="text-[11px] text-gray-500">小计 <span className="font-black text-gray-950">¥{selectedQty * selectedSku.price}</span></div>
                          )}
                          {/* ✅ 数量加减器仅批发/代发显示，CPS模式完全隐藏（CPS是推广配置不囤货） */}
                          {activeMode !== 'cps' && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateSelectedQty(selectedQty <= getEffectiveMinOrder() ? 0 : selectedQty - 1)}
                              disabled={selectedQty === 0}
                              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-base font-bold text-gray-900 disabled:opacity-40"
                            >-</button>
                            <input
                              type="number"
                              min={getEffectiveMinOrder()}
                              max={selectedSku.stock}
                              value={selectedQty}
                              onChange={e => updateSelectedQty(Number(e.target.value) || 0)}
                              className="h-8 w-14 rounded-lg border border-gray-200 bg-white px-1 text-center text-[12px] font-black text-gray-900 focus:border-black focus:outline-none"
                              aria-label="选择数量"
                            />
                            <button
                              type="button"
                              onClick={() => updateSelectedQty(selectedQty + 1)}
                              disabled={selectedQty >= selectedSku.stock}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-base font-bold bg-black text-[#CCFF00] disabled:opacity-40"
                            >+</button>
                          </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-gray-200 p-4 text-center text-[11px] text-gray-400">当前颜色暂无可用容量</div>
                    )}

                    {selectedEntries.length > 0 && (
                      <div className={`overflow-hidden rounded-xl border bg-white ${activeMode === 'cps' ? 'border-[#4B3FE3]/20' : 'border-gray-100'}`}>
                        <div className={`flex items-center justify-between border-b px-3 py-2 ${activeMode === 'cps' ? 'border-[#4B3FE3]/10 bg-[#4B3FE3]/5' : 'border-gray-100'}`}>
                          <span className={`text-[11px] font-black ${activeMode === 'cps' ? 'text-[#4B3FE3]' : 'text-gray-900'}`}>
                            {activeMode === 'cps' ? '已加入推广' : '已选规格'}
                          </span>
                          <span className={`text-[10px] ${activeMode === 'cps' ? 'text-[#4B3FE3]/70' : 'text-gray-500'}`}>
                            {activeMode === 'cps'
                              ? `${selectedEntries.length} SKU · 预估¥${(((commission ?? 0)) * selectedEntries.length).toFixed(2)}`
                              : `${selectedEntries.length} 组 · ${selectedEntries.reduce((total, item) => total + item.qty, 0)} 件`
                            }
                          </span>
                        </div>
                        <div className="divide-y divide-gray-100">
                          {selectedEntries.map(({ key, qty, sku }) => (
                            <div key={key} className="flex items-center gap-2 px-3 py-2">
                              <button type="button" onClick={() => { setSelectedSkuColor(sku.color); setSelectedSkuSize(sku.size); }} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                                <span className="h-3 w-3 flex-shrink-0 rounded-full" style={{ backgroundColor: sku.colorCode }} />
                                <span className="truncate text-[11px] font-bold text-gray-900">{sku.color} · {sku.size}</span>
                              </button>
                              {activeMode === 'cps' ? (
                                // ✅ CPS行：显示单佣预估 + 已加入图标，不显示数量/价格
                                <>
                                  <span className="text-[11px] font-black text-[#4B3FE3] font-mono">¥{commission ?? '—'}</span>
                                  <span className="inline-flex items-center gap-0.5 text-[9px] bg-[#4B3FE3]/10 text-[#4B3FE3] px-1 py-0.5 rounded font-black">
                                    <Check className="w-2.5 h-2.5" strokeWidth={3} />推广中
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className="text-[11px] font-black text-gray-900">× {qty}</span>
                                  <span className="w-12 text-right text-[11px] font-black text-gray-900">¥{qty * sku.price}</span>
                                </>
                              )}
                              <button type="button" onClick={() => { const next = { ...skuQuantities }; delete next[key]; setSkuQuantities(next); }} className="flex h-5 w-5 items-center justify-center rounded text-gray-400 hover:bg-red-50 hover:text-red-500" title={`删除 ${sku.color} ${sku.size}`}><X className="h-3.5 w-3.5" /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* 卡片视图 */}
              {skuViewMode === 'card' && (
                <div className="p-3 overflow-x-auto">
                  <div className="flex gap-2.5 pb-2">
                  {[
                    { color: '科技蓝', size: '300ml', stock: 560, price: 75, colorCode: '#00D9FF', image: product.image },
                    { color: '科技蓝', size: '500ml', stock: 1280, price: 68, colorCode: '#00D9FF', image: product.image },
                    { color: '科技蓝', size: '1000ml', stock: 328, price: 65, colorCode: '#00D9FF', image: product.image },
                    { color: '霓虹紫', size: '300ml', stock: 422, price: 75, colorCode: '#B833FF', image: product.image },
                    { color: '霓虹紫', size: '500ml', stock: 856, price: 68, colorCode: '#B833FF', image: product.image },
                    { color: '霓虹紫', size: '1000ml', stock: 215, price: 65, colorCode: '#B833FF', image: product.image },
                    { color: '黑客黑', size: '500ml', stock: 2100, price: 68, colorCode: '#1a1a1a', image: product.image },
                    { color: '赛博红', size: '500ml', stock: 432, price: 68, colorCode: '#FF0055', image: product.image },
                  ].map((sku, idx) => {
                    const skuKey = `${sku.color}-${sku.size}`;
                    const skuQty = skuQuantities[skuKey] || 0;
                    const stockStatus = sku.stock > 1000 ? 'abundant' : sku.stock > 500 ? 'normal' : sku.stock > 100 ? 'low' : 'critical';
                    
                    return (
                      <div
                        key={idx}
	                        className={`flex-shrink-0 w-[148px] p-2.5 rounded-xl border-2 transition-all ${
	                          skuQty > 0
	                            ? 'border-[#CCFF00] bg-[#F6FFE3]'
	                            : 'border-gray-100 bg-white hover:bg-gray-50'
	                        }`}
                      >
                        {/* SKU图片 + 标签叠加 */}
                        <div className="relative mb-2">
	                          <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                            <ImageWithFallback 
                              src={sku.image} 
                              alt={`${sku.color} ${sku.size}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          {/* 左上：颜色标签 */}
                          <div
                            className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full border-2 border-white shadow-lg"
                            style={{ backgroundColor: sku.colorCode }}
                          />
                          
                          {/* 右上：库存状态 */}
                          <div className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-black shadow-lg ${
                            stockStatus === 'abundant'
                              ? 'bg-green-500 text-white'
                              : stockStatus === 'normal'
                              ? 'bg-blue-500 text-white'
                              : stockStatus === 'low'
                              ? 'bg-orange-500 text-white'
                              : 'bg-red-500 text-white'
                          }`}>
                            {sku.stock}
                          </div>
                          
                          {/* 底部：颜色名称叠加 */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1.5 rounded-b-lg">
                            <div className="text-[11px] text-white font-bold truncate">{sku.color}</div>
                            <div className="text-[9px] text-gray-300">{sku.size}</div>
                          </div>
                        </div>

                        {/* 紧凑信息区 */}
                        <div className="space-y-1.5">
                          {/* 价格行 */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-baseline gap-0.5">
	                              <span className="text-[8px] text-gray-500">¥</span>
	                              <span className="text-[16px] text-gray-950 font-black leading-none">{sku.price}</span>
	                            </div>
	                            <div className="text-[8px] text-gray-500 font-medium">
	                              {minOrderLabel}
                            </div>
                          </div>

                          {/* 数量选择器 - 紧凑版 */}
	                          <div className="grid grid-cols-[28px_1fr_28px] items-center gap-1 rounded-xl bg-gray-100 p-1">
	                            <button
	                              onClick={() => {
	                                setSkuQuantities({
	                                  ...skuQuantities,
	                                  [skuKey]: skuQty <= getEffectiveMinOrder() ? 0 : normalizeSkuQuantity(skuQty - 1, sku.stock, getEffectiveMinOrder())
	                                });
	                              }}
	                              disabled={skuQty === 0}
		                              className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-900 text-sm leading-none font-bold hover:bg-white active:scale-95 transition-all"
                            >
	                              <span className="block -mt-px">-</span>
	                            </button>
                            <input
                              type="number"
                              value={skuQty}
	                              onChange={(e) => {
	                                setSkuQuantities({
	                                  ...skuQuantities,
	                                  [skuKey]: normalizeSkuQuantity(parseInt(e.target.value) || 0, sku.stock)
	                                });
	                              }}
		                              className="w-full h-7 px-1 bg-white border border-gray-200 rounded-lg text-center text-[12px] leading-7 font-black text-gray-900 focus:border-black focus:outline-none"
                            />
                            <button
	                              onClick={() => {
	                                setSkuQuantities({
	                                  ...skuQuantities,
	                                  [skuKey]: normalizeSkuQuantity(skuQty + 1, sku.stock)
	                                });
	                              }}
	                              disabled={skuQty >= sku.stock}
		                              className="w-7 h-7 bg-black rounded-lg flex items-center justify-center text-[#CCFF00] text-sm leading-none font-bold active:scale-95 transition-all"
                            >
	                              <span className="block -mt-px">+</span>
                            </button>
                          </div>

                          {/* 小计 - 条件显示 */}
                          {skuQty > 0 && (
	                            <div className="pt-1.5 border-t border-gray-100 flex items-center justify-between">
	                              <span className="text-[9px] text-gray-500">小计</span>
	                              <span className="text-[13px] text-gray-950 font-black">
                                ¥{skuQty * sku.price}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  </div>
                </div>
              )}

              {/* 矩阵视图 */}
              {skuViewMode === 'matrix' && (
                <div className="p-3">
                  {/* 矩阵表格：颜色(行) × 尺寸(列) */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <th className="sticky left-0 z-10 bg-black p-2 text-left">
                            <span className="text-[10px] text-gray-400 font-bold">颜色 \ 规格</span>
                          </th>
                          {['300ml', '500ml', '1000ml'].map(size => (
                            <th key={size} className="p-2 bg-white/5">
                              <span className="text-[11px] text-[#CCFF00] font-bold">{size}</span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { color: '科技蓝', colorCode: '#00D9FF', skus: [
                            { size: '300ml', stock: 560, price: 75 },
                            { size: '500ml', stock: 1280, price: 68 },
                            { size: '1000ml', stock: 328, price: 65 }
                          ]},
                          { color: '霓虹紫', colorCode: '#B833FF', skus: [
                            { size: '300ml', stock: 422, price: 75 },
                            { size: '500ml', stock: 856, price: 68 },
                            { size: '1000ml', stock: 215, price: 65 }
                          ]},
                          { color: '黑客黑', colorCode: '#1a1a1a', skus: [
                            { size: '300ml', stock: 0, price: 75 },
                            { size: '500ml', stock: 2100, price: 68 },
                            { size: '1000ml', stock: 0, price: 65 }
                          ]},
                          { color: '赛博红', colorCode: '#FF0055', skus: [
                            { size: '300ml', stock: 0, price: 75 },
                            { size: '500ml', stock: 432, price: 68 },
                            { size: '1000ml', stock: 0, price: 65 }
                          ]},
                        ].map((colorGroup, idx) => (
                          <tr key={idx} className="border-t border-white/10">
                            <td className="sticky left-0 z-10 bg-black p-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-5 h-5 rounded border border-white/30 flex-shrink-0"
                                  style={{ backgroundColor: colorGroup.colorCode }}
                                />
                                <span className="text-[11px] text-white font-bold whitespace-nowrap">
                                  {colorGroup.color}
                                </span>
                              </div>
                            </td>
                            {colorGroup.skus.map((sku, sIdx) => {
                              const skuKey = `${colorGroup.color}-${sku.size}`;
                              const skuQty = skuQuantities[skuKey] || 0;
                              const stockStatus = sku.stock > 1000 ? 'abundant' : sku.stock > 500 ? 'normal' : sku.stock > 100 ? 'low' : sku.stock > 0 ? 'critical' : 'out';
                              
                              return (
                                <td key={sIdx} className={`p-1.5 ${skuQty > 0 ? 'bg-[#CCFF00]/10' : 'bg-white/5'}`}>
                                  {sku.stock > 0 ? (
                                    <div className="space-y-1">
                                      {/* 价格 + 库存 */}
                                      <div className="flex items-center justify-between gap-1">
                                        <span className="text-[11px] text-[#CCFF00] font-black">¥{sku.price}</span>
                                        <span className={`text-[8px] px-1 py-0.5 rounded font-bold ${
                                          stockStatus === 'abundant' ? 'bg-green-500/20 text-green-400' :
                                          stockStatus === 'normal' ? 'bg-blue-500/20 text-blue-400' :
                                          stockStatus === 'low' ? 'bg-orange-500/20 text-orange-400' :
                                          'bg-red-500/20 text-red-400'
                                        }`}>
                                          {sku.stock}
                                        </span>
                                      </div>
                                      {/* 数量输入 */}
                                      <input
                                        type="number"
                                        value={skuQty}
	                                        onChange={(e) => {
	                                          setSkuQuantities({
	                                            ...skuQuantities,
	                                            [skuKey]: normalizeSkuQuantity(parseInt(e.target.value) || 0, sku.stock)
	                                          });
	                                        }}
                                        placeholder="0"
                                        className="w-full h-7 px-1 bg-black border border-white/20 rounded text-center text-[11px] font-bold text-white focus:border-[#CCFF00] focus:outline-none"
                                      />
                                      {/* 快捷按钮 */}
                                      <div className="flex gap-0.5">
                                        <button
                                          onClick={() => setSkuQuantities({ ...skuQuantities, [skuKey]: 10 })}
                                          className="flex-1 py-0.5 bg-white/10 rounded text-[8px] text-gray-400 hover:bg-white/20 hover:text-white transition-all"
                                        >
                                          10
                                        </button>
                                        <button
                                          onClick={() => setSkuQuantities({ ...skuQuantities, [skuKey]: 50 })}
                                          className="flex-1 py-0.5 bg-white/10 rounded text-[8px] text-gray-400 hover:bg-white/20 hover:text-white transition-all"
                                        >
                                          50
                                        </button>
                                        <button
                                          onClick={() => setSkuQuantities({ ...skuQuantities, [skuKey]: 100 })}
                                          className="flex-1 py-0.5 bg-white/10 rounded text-[8px] text-gray-400 hover:bg-white/20 hover:text-white transition-all"
                                        >
                                          100
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="text-center py-2">
                                      <span className="text-[9px] text-gray-600">无货</span>
                                    </div>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 快捷模式 */}
              {skuViewMode === 'quick' && (
                <div className="p-3 space-y-3">
                  {/* 智能配货建议 */}
                  <div className="bg-[#F6FFE3] border border-[#CCFF00]/60 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-black" />
                      <span className="text-[12px] font-bold text-gray-900">智能配货建议</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-500ml': 40,
                            '霓虹紫-500ml': 30,
                            '黑客黑-500ml': 20,
                            '赛博红-500ml': 10
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">上次配比</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">4:3:2:1 经典比例</p>
                      </button>
                      
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-500ml': 50,
                            '霓虹紫-500ml': 30,
                            '黑客黑-500ml': 15,
                            '赛博红-500ml': 5
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">热销配比</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-red-50 text-red-600 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">畅销款优先分配</p>
                      </button>
                      
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-300ml': 25,
                            '科技蓝-500ml': 25,
                            '霓虹紫-300ml': 25,
                            '霓虹紫-500ml': 25
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">均衡配比</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-green-50 text-green-700 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">所有规格平均分配</p>
                      </button>
                      
                      <button
                        onClick={() => {
                          setSkuQuantities({
                            '科技蓝-1000ml': 50,
                            '霓虹紫-1000ml': 50
                          });
                        }}
                        className="p-2.5 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-gray-900">大容量</span>
                          <span className="text-[8px] px-1.5 py-0.5 bg-purple-50 text-purple-700 rounded">100件</span>
                        </div>
                        <p className="text-[9px] text-gray-500">1000ml优先</p>
                      </button>
                    </div>
                  </div>

                  {/* 批量操作 */}
                  <div className="bg-white border border-gray-100 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-4 h-4 text-gray-900" />
                      <span className="text-[12px] font-bold text-gray-900">批量操作</span>
                    </div>
                    <div className="space-y-2">
                      {/* 统一设置数量 */}
                      <div className="flex gap-2">
                        <input
                          type="number"
                          placeholder="输入数量"
                          className="flex-1 h-9 px-3 bg-white border border-gray-200 rounded-lg text-[12px] font-bold text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none"
                          id="batch-quantity"
                        />
                        <button
                          onClick={() => {
                            const qty = parseInt((document.getElementById('batch-quantity') as HTMLInputElement)?.value || '0');
                            if (qty > 0) {
                              setSkuQuantities({
                                '科技蓝-300ml': qty,
                                '科技蓝-500ml': qty,
                                '科技蓝-1000ml': qty,
                                '霓虹紫-300ml': qty,
                                '霓虹紫-500ml': qty,
                                '霓虹紫-1000ml': qty,
                                '黑客黑-500ml': qty,
                                '赛博红-500ml': qty
                              });
                            }
                          }}
                          className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-[11px] font-bold transition-all"
                        >
                          全选设置
                        </button>
                      </div>
                      
                      {/* 清空选择 */}
                      <button
                        onClick={() => setSkuQuantities({})}
                        className="w-full py-2 bg-red-50 text-red-600 border border-red-100 rounded-lg text-[11px] font-bold hover:bg-red-100 transition-all"
                      >
                        清空所有选择
                      </button>
                    </div>
                  </div>

                  {/* 当前已选列表 */}
                  {Object.keys(skuQuantities).length > 0 && (
                    <div className="bg-white border border-gray-100 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[12px] font-bold text-gray-900">当前已选</span>
                        <span className="text-[10px] text-gray-500">
                          共 {Object.values(skuQuantities).reduce((a, b) => a + b, 0)} 件
                        </span>
                      </div>
                      <div className="space-y-1.5 max-h-[200px] overflow-y-auto">
                        {Object.entries(skuQuantities).filter(([_, qty]) => qty > 0).map(([key, qty]) => {
                          const [color, size] = key.split('-');
                          return (
                            <div key={key} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-2 flex-1">
                                <span className="text-[11px] text-gray-900 font-bold">{color}</span>
                                <span className="text-[10px] text-gray-500">{size}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] text-gray-950 font-bold">{qty}件</span>
                                <button
                                  onClick={() => {
                                    const newQty = { ...skuQuantities };
                                    delete newQty[key];
                                    setSkuQuantities(newQty);
                                  }}
                                  className="w-5 h-5 bg-red-500/20 text-red-400 rounded flex items-center justify-center hover:bg-red-500/30 transition-all"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 数据视图 */}
              {skuViewMode === 'analytics' && (
                <div className="p-3 space-y-3">
                  {/* 销售趋势 */}
                  <div className="bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/30 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-3">
                      <TruckIcon className="w-4 h-4 text-blue-400" />
                      <span className="text-[12px] font-bold text-white">📈 7天销售趋势</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        { sku: '科技蓝 500ml', sales: 850, trend: '+12%', color: '#00D9FF' },
                        { sku: '霓虹紫 500ml', sales: 640, trend: '+8%', color: '#B833FF' },
                        { sku: '黑客黑 500ml', sales: 520, trend: '+15%', color: '#1a1a1a' },
                        { sku: '赛博红 500ml', sales: 380, trend: '+5%', color: '#FF0055' },
                        { sku: '科技蓝 1000ml', sales: 290, trend: '-3%', color: '#00D9FF' },
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                              <span className="text-white font-bold">{item.sku}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400">{item.sales}件</span>
                              <span className={`font-bold ${item.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                {item.trend}
                              </span>
                            </div>
                          </div>
                          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#CCFF00] rounded-full transition-all/40"
                              style={{ width: `${(item.sales / 850) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 库存预警 */}
                  <div className="bg-orange-50 border border-orange-200 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <span className="text-[12px] font-black text-orange-700">⚠️ 库存预警</span>
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { sku: '霓虹紫 1000ml', stock: 215, days: 3, level: 'critical' },
                        { sku: '科技蓝 1000ml', stock: 328, days: 5, level: 'warning' },
                        { sku: '赛博红 500ml', stock: 432, days: 6, level: 'normal' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-black rounded-lg">
                          <div className="flex-1">
                            <div className="text-[11px] text-white font-bold mb-0.5">{item.sku}</div>
                            <div className="text-[9px] text-gray-400">预计{item.days}天售罄</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-white font-bold">{item.stock}件</span>
                            <div className={`w-2 h-2 rounded-full ${
                              item.level === 'critical' ? 'bg-red-500 animate-pulse' :
                              item.level === 'warning' ? 'bg-orange-500' : 'bg-green-500'
                            }`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 利润分析（主UI白卡规格，删除赛博黑底+渐变+Sparkles魔法棒） */}
                  <div className="bg-[#FBFFEF] border border-[#D9EEA4] rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-flex w-5 h-5 rounded-md items-center justify-center bg-[#CCFF00] text-black text-[10px]">💰</span>
                      <span className="text-[12px] font-black text-gray-950">利润分析</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-gray-50 rounded-lg p-2 border border-gray-200">
                        <div className="text-[9px] text-gray-500 font-black mb-0.5">平均进价</div>
                        <div className="text-[14px] text-gray-950 font-black font-mono">¥66</div>
                      </div>
                      <div className="bg-[#F6FFE3] rounded-lg p-2 border border-[#CCFF00]/40">
                        <div className="text-[9px] text-[#507300] font-black mb-0.5">建议售价</div>
                        <div className="text-[14px] text-gray-950 font-black font-mono">¥98</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-2 border border-green-200">
                        <div className="text-[9px] text-green-700 font-black mb-0.5">毛利率</div>
                        <div className="text-[14px] text-green-700 font-black font-mono">48.5%</div>
                      </div>
                      <div className="bg-[#FBFFEF] rounded-lg p-2 border border-[#CCFF00]/40">
                        <div className="text-[9px] text-[#507300] font-black mb-0.5">单件利润</div>
                        <div className="text-[14px] text-gray-950 font-black font-mono">¥32</div>
                      </div>
                    </div>
                  </div>

                  {/* 推荐补货量（删除赛博透明边+白字，白卡化） */}
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] font-black text-gray-950">🎯 AI推荐补货</span>
                      <span className="text-[9px] px-2 py-0.5 bg-[#F6FFE3] border border-[#CCFF00]/40 text-[#507300] rounded-[4px] font-black leading-none">
                        基于7天数据
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setSkuQuantities({
                          '科技蓝-500ml': 85,
                          '霓虹紫-500ml': 64,
                          '黑客黑-500ml': 52,
                          '赛博红-500ml': 38,
                          '科技蓝-1000ml': 30,
                          '霓虹紫-1000ml': 25
                        });
                      }}
                      className="w-full py-2.5 bg-[#CCFF00] text-black rounded-lg text-[12px] font-bold hover:bg-[#d4ff33] transition-all border border-black active:scale-95"
                    >
                      一键采用AI推荐 (294件)
                    </button>
                  </div>
                </div>
              )}

              {/* SKU汇总信息 */}
              <div className="p-3 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-gray-500">
                    已选 <span className="text-gray-950 font-bold">{Object.entries(skuQuantities).filter(([, qty]) => qty > 0).length}</span> 组，
                    共 <span className="text-gray-950 font-bold">{Object.values(skuQuantities).reduce((a, b) => a + b, 0)}</span> 件
                  </span>
                  <span className="text-gray-900 font-bold">
                    合计: <span className="text-[16px] text-gray-950 font-black">
                      ¥{Object.entries(skuQuantities).reduce((total, [key, qty]) => {
                        const sku = SKU_OPTIONS.find(sku => `${sku.color}-${sku.size}` === key);
                        return total + (sku ? sku.price * qty : 0);
                      }, 0)}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Address Selection */}
	            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
	              <div className="flex items-center justify-between gap-2 mb-3">
	                <div className="flex items-center gap-2 min-w-0">
	                  <MapPin className="w-4 h-4 text-gray-900 flex-shrink-0" />
	                  <span className="text-[14px] font-bold text-gray-900">收货方式</span>
	                  <button
	                    onClick={(e) => {
	                      e.stopPropagation();
	                      setShowAddressHelp(prev => !prev);
	                    }}
	                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
	                      showAddressHelp
	                        ? "bg-black text-[#CCFF00]"
	                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
	                    }`}
	                    title="查看收货方式说明"
	                  >
	                    <HelpCircle className="w-3.5 h-3.5" />
	                  </button>
	                </div>
	                <span className="text-[10px] text-gray-500 font-medium flex-shrink-0">选择本次进货的去向</span>
	              </div>
	              {showAddressHelp && (
                <div className="mb-3 rounded-xl border border-[#CCFF00]/60 bg-[#F6FFE3] p-3">
                  <div className="text-[12px] font-black text-gray-900 mb-2">收货方式业务说明</div>
	                  <div className="space-y-1.5 text-[10px] leading-relaxed text-gray-700">
	                    <p><span className="font-bold text-gray-950">补充到云仓：</span>货物进入平台云仓库存，适合统一库存管理和后续多渠道调度。</p>
	                    <p><span className="font-bold text-gray-950">发到我的实体仓：</span>自己的每个收货地址都可作为实体仓，可新增地址并作为后续发货仓。</p>
	                    <p><span className="font-bold text-gray-950">发送到我渠道商的地址：</span>给下级渠道商补货，可选择渠道商本人地址或渠道商客户地址（平台可代渠道商发货）。</p>
	                    <p><span className="font-bold text-gray-950">发送到我的客户地址：</span>适合代客下单或一件代发，需填写终端客户收货信息（平台可直发客户）。</p>
	                  </div>
	                </div>
	              )}
	              <div className="space-y-2">
                {/* Cloud Warehouse */}
                <div
                  onClick={() => { setAddressMode("cloud"); setAutoShip(true); }}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left cursor-pointer ${
                    addressMode === "cloud"
                      ? "border-[#CCFF00] bg-[#F6FFE3]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Warehouse className="w-5 h-5 text-black" />
                      <h5 className="text-[14px] font-bold text-gray-900">补充到云仓</h5>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-black text-[#CCFF00] text-[10px] font-black rounded-full border border-black shadow-sm">
                        运费¥0
                      </span>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          addressMode === "cloud"
                            ? "border-black bg-black"
                            : "border-gray-300"
                        }`}
                      >
                        {addressMode === "cloud" && <Check className="w-3 h-3 text-[#CCFF00]" />}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500">虚拟库存管理·支持多仓统一调度·实时查看总库存</p>
                  {addressMode === "cloud" && (
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                      {warehouses.map((wh, idx) => {
                        const isProductWarehouse = idx === 0; // 第一个是产品所在仓
                        const shippingCost = isProductWarehouse ? 0 : 15;
                        return (
                          <button
                            key={wh.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedWarehouse(wh.id);
                            }}
                            className={`w-full p-2 rounded-lg text-left transition-all ${
                              selectedWarehouse === wh.id
                                ? "bg-black text-[#CCFF00]"
                                : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1 mr-2">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="text-xs font-bold">{wh.name}</span>
                                  {isProductWarehouse && (
                                    <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-black rounded">
                                      产品所在仓
                                    </span>
                                  )}
                                  {wh.tag && !isProductWarehouse && (
                                    <span className="px-1.5 py-0.5 bg-gray-200 text-gray-700 text-[8px] font-bold rounded">
                                      {wh.tag}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] opacity-70">{wh.address}</p>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0">
                                {isProductWarehouse ? (
                                  <span className="px-2 py-0.5 bg-black text-[#CCFF00] text-[10px] font-black rounded-full border border-black shadow-sm">
                                    运费¥0
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 bg-orange-50 text-orange-700 text-[10px] font-black rounded-full">
                                    运费¥{shippingCost}
                                  </span>
                                )}
                                {selectedWarehouse === wh.id && <Check className="w-4 h-4 text-[#CCFF00]" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Physical Warehouse */}
                <div
                  onClick={() => { setAddressMode("physical"); setAutoShip(false); }}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left cursor-pointer ${
                    addressMode === "physical"
                      ? "border-[#CCFF00] bg-[#F6FFE3]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
	                  <div className="flex items-start justify-between mb-2">
	                    <div className="flex items-center gap-2">
	                      <Warehouse className="w-5 h-5 text-black" />
	                      <h5 className="text-[14px] font-bold text-gray-900">发到我的实体仓</h5>
	                    </div>
	                    <div className="flex items-center gap-2">
	                      <button
	                        onClick={(e) => {
	                          e.stopPropagation();
	                          setAddressMode("physical");
	                          setAddAddressMode('physical');
		                          setNewAddress({
		                            name: "",
		                            phone: "",
		                            address: "",
		                            isDefault: false
		                          });
                              const generatedWarehouseCode = generateWarehouseCode();
                              setWarehouseMeta({
                                ...generatedWarehouseCode,
                                tag: "家",
                                customTag: ""
                              });
		                          setPasteText("");
		                          setShowAddAddressDialog(true);
		                        }}
		                        className="h-8 px-3 rounded-full bg-black text-[#CCFF00] text-[11px] font-black flex items-center gap-1.5 active:scale-95 transition-all shadow-sm border border-black"
	                      >
		                        <Plus className="w-3.5 h-3.5" />
		                        新增实体仓
	                      </button>
	                      <div
	                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
	                          addressMode === "physical"
                            ? "border-black bg-black"
                            : "border-gray-300"
                        }`}
                      >
                        {addressMode === "physical" && <Check className="w-3 h-3 text-[#CCFF00]" />}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500">每个你的收货地址都是你的虚拟实体仓</p>
                  {addressMode === "physical" && (
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
	                      {physicalWarehouses.map((wh) => (
	                        <button
                          key={wh.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPhysicalWarehouse(wh.id);
                          }}
                          className={`w-full p-2 rounded-lg text-left transition-all ${
                            selectedPhysicalWarehouse === wh.id
                              ? "bg-black text-[#CCFF00]"
                              : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 mr-2">
	                              <div className="flex items-center gap-2 mb-0.5">
	                                <span className="text-xs font-bold">{wh.name}</span>
	                                <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black ${
	                                  selectedPhysicalWarehouse === wh.id
	                                    ? "bg-[#CCFF00]/15 text-[#CCFF00]"
	                                    : "bg-blue-50 text-blue-700"
	                                }`}>
	                                  {wh.tag}
	                                </span>
	                              </div>
	                              <p className="text-[10px] opacity-70 mb-0.5">{wh.address}</p>
	                              <div className="flex items-center gap-2 text-[10px]">
	                                <span className={selectedPhysicalWarehouse === wh.id ? "text-[#CCFF00]/80" : "text-blue-600"}>{wh.contact}</span>
	                                <span className="opacity-50">|</span>
	                                <span className="font-mono opacity-70">{wh.code}</span>
	                              </div>
	                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="px-2 py-0.5 bg-orange-50 text-orange-700 text-[10px] font-black rounded-full">
                                运费¥25
                              </span>
                              {selectedPhysicalWarehouse === wh.id && <Check className="w-4 h-4 text-[#CCFF00]" />}
                            </div>
	                          </div>
	                        </button>
	                      ))}
		                      <p className="px-1 text-[10px] text-gray-500 leading-relaxed">
		                        新增的收货地址会自动作为你的实体仓，用于后续进货发货选择。
		                      </p>
	                    </div>
	                  )}
                </div>

                {/* Agent Address - 完整的渠道商选择交互（平台可代渠道商发货·渠道商也可用）*/}
                <div
                  onClick={() => { setAddressMode("agent"); setAutoShip(false); }}
	                  className={`w-full p-3 rounded-xl border-2 transition-all text-left cursor-pointer ${
	                    addressMode === "agent"
	                      ? "border-[#CCFF00] bg-[#F6FFE3]"
	                      : "border-gray-200 bg-white hover:bg-gray-50"
	                  }`}
                >
		                  <div className="flex items-start justify-between mb-1.5">
		                    <div className="flex items-center gap-1.5">
		                      <Users className="w-4 h-4 text-black" />
		                      <h5 className="text-[13px] font-black text-gray-900">发送到我渠道商的地址</h5>
		                    </div>
		                    <div className="flex items-center gap-1.5">
		                      {selectedAgent && (
		                        <span className="max-w-[86px] truncate px-1.5 py-0.5 bg-black text-[#CCFF00] text-[9px] font-black rounded-full border border-black">
		                          {getAgentDisplayName(findAgentById(agentsTree, selectedAgent)?.name || "")}
		                        </span>
		                      )}
		                      <div
	                        className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
	                          addressMode === "agent"
	                            ? "border-black bg-black"
	                            : "border-gray-300"
	                        }`}
	                      >
	                        {addressMode === "agent" && <Check className="w-2.5 h-2.5 text-[#CCFF00]" />}
	                      </div>
	                    </div>
	                  </div>
		                  <p className="text-[10px] text-gray-500">选择下级渠道商，可发渠道商本人地址或渠道商客户地址。</p>
	                  
	                  {/* 渠道商选择展开内容 */}
	                  {addressMode === "agent" && (
	                    <div className="mt-2 pt-2 border-t border-gray-100 space-y-2">
		                      <div className="rounded-lg bg-white border border-gray-100 p-2 space-y-1.5">
		                        <div className="flex items-center justify-between">
		                          <span className="text-[11px] font-black text-gray-900">选择渠道商</span>
		                          <span className="text-[9px] text-gray-500">共 {filteredAgents.length} 位</span>
		                        </div>
		                      {/* 搜索框 */}
		                      <div className="relative">
		                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
		                        <input
	                          type="text"
	                          placeholder="搜索渠道商姓名、电话、地址..."
	                          value={searchQuery}
	                          onChange={(e) => setSearchQuery(e.target.value)}
		                          className="w-full pl-8 pr-2.5 py-2 bg-white border border-gray-200 rounded-lg text-[12px] text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none transition-colors"
		                        />
		                      </div>
		                      </div>
		                      
		                      {/* 渠道列表 - 完整展开，无滚动限制 */}
		                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-1.5">
	                        <div className="space-y-1">
                          {filteredAgents.length > 0 ? (
                            filteredAgents.map(agent => renderAgentNode(agent, 0))
                          ) : (
                            <div className="text-center py-8 text-gray-500 text-[12px]">
                              <Users className="w-8 h-8 mx-auto mb-2 opacity-30" />
                              <p>未找到匹配的渠道商</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Customer Address - 智能客户地址管理（平台可代客下单·渠道商也可用）*/}
                <div
                  onClick={() => { setAddressMode("customer"); setAutoShip(true); }}
                  className={`w-full p-3 rounded-xl border-2 transition-all text-left cursor-pointer ${
                    addressMode === "customer"
                      ? "border-[#CCFF00] bg-[#F6FFE3]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                        <MapPin className="w-4 h-4 text-[#FF6B35]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h5 className="text-[13px] font-black text-gray-900">发送到我的客户地址</h5>
                          <span className="rounded-full bg-orange-50 px-1.5 py-0.5 text-[9px] font-black text-orange-700">
                            运费¥22
                          </span>
                        </div>
                        <p className="mt-1 text-[10px] font-bold text-gray-500">直接发给终端客户 · 支持历史客户和地址识别</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          addressMode === "customer"
                            ? "border-black bg-black"
                            : "border-gray-300"
                        }`}
                      >
                        {addressMode === "customer" && <Check className="w-3 h-3 text-[#CCFF00]" />}
                      </div>
                    </div>
                  </div>
                  {selectedCustomer && (
                    <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-orange-50 px-2 py-1">
                      <User className="w-3 h-3 text-[#FF6B35]" />
                      <span className="text-[11px] text-[#FF6B35] font-bold">
                        {customerDatabase.find(c => c.id === selectedCustomer)?.realName}
                      </span>
                    </div>
                  )}
                  
                  {/* 客户地址展开内容 */}
                  {addressMode === "customer" && (
                    <div className="mt-3 border-t border-gray-100 pt-3 space-y-3" onClick={(e) => e.stopPropagation()}>
                      {/* 统一搜索输入框 - 支持搜索客户和粘贴地址 */}
                      <div className="rounded-xl border border-gray-200 bg-gray-50 p-2.5">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <label className="flex min-w-0 items-center gap-1.5">
                            <Search className="w-3.5 h-3.5 text-black" />
                            <span className="text-[11px] font-black text-gray-900">客户信息或收货地址</span>
                          </label>
                          <span className="shrink-0 text-[9px] px-1.5 py-0.5 bg-black text-[#CCFF00] rounded font-bold border border-black shadow-sm">
                            {customerDatabase.length}位历史客户
                          </span>
                        </div>
                        <div className="rounded-lg border border-gray-200 bg-white p-2">
                          <textarea
                            value={replenishAddress}
                            onChange={(e) => {
                              setReplenishAddress(e.target.value);
                            }}
                            placeholder="输入姓名/手机号，或粘贴完整收货地址"
                            className="w-full h-[58px] bg-transparent text-[12px] leading-relaxed text-gray-900 placeholder-gray-400 focus:outline-none resize-none"
                          />
                          <div className="mt-1 flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
                            <span className="truncate text-[9px] font-bold text-gray-400">
                              可粘贴：姓名 手机号 省市区 详细地址
                            </span>
                            <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              onClick={() => {
                                setCustomerSearchQuery(replenishAddress);
                              }}
                              className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[10px] font-black text-blue-600 transition-all hover:bg-blue-100"
                            >
                              搜索
                            </button>
                            <button
                              onClick={() => {
                                parseCustomerAddress(replenishAddress);
                              }}
                              className="rounded-lg border border-[#CCFF00]/60 bg-[#F6FFE3] px-2.5 py-1.5 text-[10px] font-black text-black transition-all hover:bg-[#CCFF00]/20"
                            >
                              识别
                            </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 客户匹配结果 - 当输入内容时自动显示 */}
                      {replenishAddress.trim() && filteredCustomers.length > 0 && (
                        <div className="rounded-lg bg-white border border-gray-100 p-2 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-black text-gray-900">匹配到历史客户</span>
                            <span className="text-[9px] text-gray-500">共 {filteredCustomers.length} 位</span>
                          </div>

                          {/* 客户列表 */}
                          <div className="max-h-[188px] overflow-y-auto rounded-lg bg-gray-50 border border-gray-100 p-1.5 space-y-1">
                            {filteredCustomers.map((customer) => {
                              // 判断地址是否匹配
                              const addressMatches = parsedAddress && parsedAddress.phone && 
                                customer.phone.includes(parsedAddress.phone.slice(-4));
                              const isNewAddress = parsedAddress && parsedAddress.detailAddress && 
                                !customer.address.includes(parsedAddress.detailAddress);
                              
                              return (
                                <button
                                  key={customer.id}
                                  onClick={() => handleSelectCustomer(customer)}
                                  className={`w-full p-2 rounded-lg text-left transition-all ${
                                    selectedCustomer === customer.id
                                      ? 'bg-[#F6FFE3] border border-[#CCFF00] shadow-sm'
                                      : 'bg-white border border-gray-200 hover:bg-gray-50'
                                  }`}
                                >
                                  <div className="flex items-start gap-2">
                                    <div className={`w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${
                                      selectedCustomer === customer.id ? "bg-black border-black" : "bg-gray-100 border-gray-200"
                                    }`}>
                                      <span className={`text-[11px] font-black ${
                                        selectedCustomer === customer.id ? "text-[#CCFF00]" : "text-gray-800"
                                      }`}>
                                        {(customer.realName || customer.wechatName).slice(0, 1)}
                                      </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-1 min-w-0 whitespace-nowrap overflow-hidden">
                                        <span className={`text-[12px] font-black flex-shrink-0 ${
                                          selectedCustomer === customer.id ? "text-gray-950" : "text-gray-900"
                                        }`}>
                                          {customer.wechatName}
                                        </span>
                                        <span className="text-[10px] text-gray-400 flex-shrink-0">{customer.realName}</span>
                                        <span className="text-gray-300 flex-shrink-0">|</span>
                                        <span className="text-[10px] text-gray-500 flex-shrink-0">{customer.phone}</span>
                                        {addressMatches && !isNewAddress && (
                                          <span className="ml-auto px-1.5 py-0.5 bg-green-50 text-green-600 text-[8px] font-black rounded-full flex-shrink-0">
                                            地址匹配
                                          </span>
                                        )}
                                        {isNewAddress && (
                                          <span className="ml-auto px-1.5 py-0.5 bg-orange-50 text-orange-700 text-[8px] font-black rounded-full flex-shrink-0">
                                            新地址
                                          </span>
                                        )}
                                      </div>

                                      <div className="mt-1 text-[10px] text-gray-500 leading-relaxed line-clamp-1">
                                        {customer.address}
                                      </div>

                                      <div className="mt-1.5 flex items-center gap-1.5 min-w-0 whitespace-nowrap overflow-hidden">
                                        {customer.tags.slice(0, 2).map(tag => (
                                          <span 
                                            key={tag}
                                            className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[8px] font-bold rounded-full flex-shrink-0"
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                        <span className="text-[9px] text-gray-500 flex-shrink-0">
                                          订单{customer.orderCount}
                                        </span>
                                        <span className="text-gray-300 flex-shrink-0">·</span>
                                        <span className="text-[9px] text-gray-500 flex-shrink-0">
                                          消费¥{(customer.totalSpent / 100).toFixed(0)}
                                        </span>
                                      </div>
                                    </div>

                                    {/* 选中标识 */}
                                    {selectedCustomer === customer.id && (
                                      <div className="w-[18px] h-[18px] rounded-full bg-black flex items-center justify-center flex-shrink-0 mt-1">
                                        <Check className="w-3 h-3 text-[#CCFF00]" />
                                      </div>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 新客户提示 - 当有智能识别结果但未匹配到客户时 */}
                      {replenishAddress.trim() && parsedAddress && parsedAddress.confidence > 0.5 && filteredCustomers.length === 0 && (
                        <div className="bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/30 rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <UserPlus className="w-4 h-4 text-green-400" />
                            <span className="text-[11px] font-bold text-gray-900">新客户</span>
                            <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-[8px] font-bold rounded">
                              将自动添加
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-300">
                            未找到匹配的历史客户，确认订单后将自动添加到客户库
                          </div>
                        </div>
                      )}

                      {/* 智能识别结果（白卡化 · 删除渐变+Sparkles魔法棒） */}
                      {parsedAddress && parsedAddress.confidence > 0 && (
                        <div className="bg-[#FBFFEF] border border-[#D9EEA4] rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="inline-flex w-5 h-5 rounded-md items-center justify-center bg-[#CCFF00] text-black text-[10px]">✦</span>
                            <span className="text-[12px] font-black text-gray-950">智能识别结果</span>
                            <span className="text-[9px] px-1.5 py-0.5 bg-[#F6FFE3] border border-[#CCFF00]/40 text-[#507300] rounded-[4px] font-black leading-none">
                              置信度 {Math.round(parsedAddress.confidence * 100)}%
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {parsedAddress.name && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">收货人</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.name}</div>
                              </div>
                            )}
                            {parsedAddress.phone && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">联系电话</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.phone}</div>
                              </div>
                            )}
                            {parsedAddress.province && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">省份</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.province}</div>
                              </div>
                            )}
                            {parsedAddress.city && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">城市</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.city}</div>
                              </div>
                            )}
                            {parsedAddress.district && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                                <div className="text-[9px] text-gray-400 mb-0.5">区/县</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.district}</div>
                              </div>
                            )}
                            {parsedAddress.detailAddress && (
                              <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100 col-span-2">
                                <div className="text-[9px] text-gray-400 mb-0.5">详细地址</div>
                                <div className="text-[11px] text-gray-900 font-bold">{parsedAddress.detailAddress}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Expected Delivery Time */}
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-[13px] text-gray-900 font-bold">预计到货时间</span>
                </div>
                <span className="text-[14px] text-[#CCFF00] font-black">明天 15:00</span>
              </div>
              <p className="text-[11px] text-gray-400">
                预计补货后总库存: {product.stock + quantity} 件
              </p>
            </div>
          </div>
          )}

          {/* 订单确认页面 */}
          {orderStep === 'confirm' && (
            <OrderConfirmView
              product={product}
              quantity={getTotalQuantity()}
              addressMode={addressMode}
              selectedWarehouse={selectedWarehouse}
              selectedPhysicalWarehouse={selectedPhysicalWarehouse}
              selectedAgent={selectedAgent}
              cloudWarehouses={warehouses}
              physicalWarehouses={physicalWarehouses}
              mockAgents={mockAgents}
              onCancel={handleCancelOrder}
              onSubmit={handleSubmitOrder}
              activeMode={activeMode}
              autoShip={autoShip}
              displayUnitPrice={getUnitPriceByMode() ?? undefined}
              displayTotalAmount={getDisplayAmount()}
              cpsCommissionRate={commissionRate ?? null}
              cpsCommissionPerOrder={commission ?? null}
              retailPrice={retailPrice ?? null}
              shippingFee={activeMode === 'cps' ? 0 : (autoShip ? 0 : shippingFee)}
              selectedSkuCount={getSelectedSkuCount()}
              isConvertible={canPromote && !!(product as any).officialChannels && (product as any).officialChannels.length > 0}
            />
          )}

          {/* 支付页面 - 金额对齐 SSOT 统一计算 */}
          {orderStep === 'payment' && (
            <PaymentView
              orderId={generatedOrderId}
              product={product}
              quantity={getTotalQuantity()}
              totalAmount={getOrderAmountForErp()}
              onClose={handleCloseDialog}
            />
          )}

          {/* Footer - 仅在选品阶段显示（两态模式 + autoShip 联动 · CPS/批发差异化） */}
          {orderStep === 'select' && (
          <div className="border-t border-gray-100 bg-white px-5 py-3">
            <div className="flex items-stretch gap-3">
              {/* ⬇ 左侧：明细卡（CPS/批发差异化 · 外层div 避免与内层明细胶囊button产生HTML非法嵌套） ⬇ */}
              <div
                onClick={() => setShowOrderDetail(true)}
                role="button" tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setShowOrderDetail(true); }}
                className="flex-1 cursor-pointer min-w-0 flex items-center gap-2.5 bg-gray-50 rounded-[16px] px-3 py-2 border border-gray-100 text-left active:scale-[0.98] transition-all hover:bg-gray-100"
              >
                <div className="w-9 h-9 rounded-[12px] bg-[#CCFF00] text-black flex items-center justify-center flex-shrink-0 border border-black">
                  <FileText className="w-4 h-4" strokeWidth={2.5} />
                </div>
                <div className="min-w-0 flex-1">
                  {activeMode === 'cps' ? (
                    <>
                      {/* ✅ CPS专属Footer：推广摘要 + 快速配置胶囊（与批发"数量·总计"结构完全不同） */}
                      <div className="text-[11px] text-gray-900 font-black leading-tight flex items-center gap-1.5 flex-wrap">
                        <span className="font-black px-1.5 py-0.5 rounded-[4px] bg-[#4B3FE3] text-white leading-none text-[9px]">推广</span>
                        <span>已选 {selectedEntries.length} SKU</span>
                        <span className="text-gray-300">·</span>
                        <span className="inline-flex items-baseline gap-0.5 bg-[#4B3FE3]/5 border border-[#4B3FE3]/20 rounded-[5px] px-1.5 py-0.5 leading-none">
                          <span className="text-[10px] text-[#4B3FE3] leading-none">¥</span>
                          <span className="text-[13px] font-black text-[#4B3FE3] font-mono leading-none">{(((commission ?? 0)) * selectedEntries.length).toFixed(2)}</span>
                        </span>
                        <span className="text-gray-300">·</span>
                        <span className="font-bold text-gray-500">{cpsChannels?.length || 0} 渠道</span>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-[10px] leading-tight">
                        {/* ⚙️ 佣金率快速配置胶囊 */}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onOpenListingPanel?.('cps'); }}
                          className="inline-flex items-center gap-0.5 h-6 px-1.5 rounded-md bg-gray-100 border border-gray-200 text-gray-600 font-bold hover:bg-gray-200 transition-colors active:scale-95"
                        >
                          ⚙️ 佣金率
                        </button>
                        {/* 📢 渠道管理快速配置胶囊 */}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onOpenListingPanel?.('channels'); }}
                          className="inline-flex items-center gap-0.5 h-6 px-1.5 rounded-md bg-gray-100 border border-gray-200 text-gray-600 font-bold hover:bg-gray-200 transition-colors active:scale-95"
                        >
                          📢 渠道
                        </button>
                        <span className="text-gray-400 ml-0.5">{cpsRate ? `${cpsRate}% · ${cpsChannels?.length || 0}个已启用` : '待配置'}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* 批发：第1行 = 数量；第2行 = 总计 ¥XXX （删除冗余批发模式标签 / 应付货款→总计） */}
                      <div className="text-[11px] text-gray-900 font-black leading-tight flex items-center gap-1.5 flex-wrap">
                        <span>已选 <span className="text-gray-950 text-[13px]">{getSelectedSkuCount()}</span> 组</span>
                        <span className="text-gray-300">·</span>
                        <span>共 <span className="text-gray-950 text-[13px]">{getTotalQuantity()}</span> 件</span>
                      </div>
                      <div className="text-[11px] text-gray-500 leading-tight mt-1 flex items-center gap-1.5">
                        <span className="font-black text-gray-500">总计</span>
                        <span className="inline-flex items-baseline gap-0.5 bg-gray-50 border border-gray-200 rounded-[5px] px-1.5 py-0.5 leading-none">
                          <span className="text-[10px] text-gray-500 leading-none">¥</span>
                          <span className="text-[13px] font-black text-gray-950 font-mono leading-none">{Number(getDisplayAmount()).toFixed(2)}</span>
                        </span>
                      </div>
                    </>
                  )}
                </div>
                {/* 右侧「明细」入口胶囊：替代裸Chevron，可点击打开订单明细弹窗 */}
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setShowOrderDetail(true); }}
                  className="shrink-0 inline-flex items-center gap-1 h-7 px-2.5 rounded-xl bg-[#F6FFE3] border border-[#CCFF00]/40 text-[#507300] text-[10.5px] font-black active:scale-95 hover:bg-[#edffc9] transition-transform"
                >
                  明细
                  <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.8} />
                </button>
              </div>
              {/* ⬆ 明细卡结束 ⬆ */}

              {/* 右侧：单主按钮（三态文本差异化，按钮样式统一为截图主UI的黄绿胶囊 bg-[#CCFF00]+黑字+硬投影+黑描边） */}
              <button
                type="button"
                onClick={handleConfirm}
                className="flex h-12 items-center justify-center rounded-[16px] px-5 text-[14px] font-black transition-all active:scale-95 whitespace-nowrap shadow-[0_2px_0_#000] border border-black bg-black text-[#CCFF00] min-w-[128px] hover:bg-gray-900"
              >
                {activeMode === 'cps' ? '生成推广链接' : autoShip ? '确认代发' : '确认囤货'}
              </button>
            </div>
          </div>
          )}
        </motion.div>
        
        {/* 添加地址对话框 */}
	        <AddAddressDialog
	          open={showAddAddressDialog}
			          onClose={() => {
			            setShowAddAddressDialog(false);
			            setNewAddress({ name: "", phone: "", address: "", isDefault: false });
                  setWarehouseMeta({ code: "", fullCode: "", tag: "家", customTag: "" });
			            setPasteText("");
			          }}
	          title={addAddressMode === 'physical' ? '新增实体仓地址' : '添加新地址'}
	          subtitle={addAddressMode === 'physical' ? '填写自己的收货地址，保存后自动作为实体仓' : '填写或粘贴完整地址信息'}
	          defaultLabel={addAddressMode === 'physical' ? '设为默认实体仓' : '设为默认地址'}
	          confirmText={addAddressMode === 'physical' ? '确认添加实体仓' : '确认添加'}
	          newAddress={newAddress}
	          setNewAddress={setNewAddress}
		          pasteText={pasteText}
		          setPasteText={setPasteText}
		          warehouseMeta={addAddressMode === 'physical' ? warehouseMeta : undefined}
		          setWarehouseMeta={addAddressMode === 'physical' ? setWarehouseMeta : undefined}
		          onSmartPaste={applySmartPaste}
		          onConfirm={() => {
		            if (addAddressMode === 'physical') {
		              const warehouseId = `physical-${Date.now()}`;
		              const maskedPhone = newAddress.phone.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
		              const warehouseName = newAddress.isDefault ? "默认实体仓" : `${newAddress.name}的实体仓`;
                  const generatedWarehouseCode = warehouseMeta.code ? warehouseMeta : generateWarehouseCode();
                  const warehouseTag = warehouseMeta.tag === "自定义"
                    ? warehouseMeta.customTag.trim() || "自定义"
                    : warehouseMeta.tag;
		              setPhysicalWarehouses(prev => [
		                {
		                  id: warehouseId,
		                  code: generatedWarehouseCode.code,
		                  fullCode: generatedWarehouseCode.fullCode,
		                  tag: warehouseTag,
		                  name: warehouseName,
		                  address: newAddress.address,
		                  contact: `${newAddress.name} ${maskedPhone}`,
	                },
	                ...prev,
	              ]);
	              setSelectedPhysicalWarehouse(warehouseId);
	              setAddressMode("physical");
	            } else {
	              console.log("新增地址:", newAddress);
	            }
		          }}
		        />
        
        {/* 订单明细对话框 */}
        <OrderDetailDialog
          open={showOrderDetail}
          onClose={() => setShowOrderDetail(false)}
          flow={activeMode === 'cps' ? 'cps' : autoShip ? 'dropship' : 'stock'}
          status={activeMode === 'cps' ? '待生成链接' : autoShip ? '待代发' : '待囤货'}
          orderId="提交后生成订单号"
          paymentMethod="账户余额"
          accountBalance={12800}
          unitPrice={currentSupplier.price}
          product={product}
          quantity={quantity}
          shippingFee={shippingFee}
          items={(() => {
            const list = Object.entries(skuQuantities).filter(([, q]) => q > 0);
            if (list.length === 0) return undefined;
            return list.map(([key, qty], idx) => {
              const [color, size] = key.split('-');
              const sku = SKU_OPTIONS.find(x => `${x.color}-${x.size}` === key);
              return {
                id: `sku-${idx}-${key}`,
                name: product.name,
                image: product.image,
                price: sku?.price ?? currentSupplier.price,
                quantity: qty,
                sku: `${color} / ${size}${sku ? ` · ¥${sku.price}` : ''}`,
              };
            });
          })()}
        />
        </div>
      )}
    </AnimatePresence>
  );
}
