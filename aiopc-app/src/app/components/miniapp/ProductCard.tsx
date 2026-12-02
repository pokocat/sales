import { motion } from 'motion/react';
import {
  Sparkles,
  Package,
  TrendingUp,
  ShieldCheck,
  CheckCircle,
  FileText,
  Minus,
  Plus,
  Trash2,
  Truck,
  CheckCircle2,
  Heart,
  ShoppingCart,
  Zap,
  Building2,
  ShoppingBag,
  DollarSign,
  Layers,
  Tag,
  Target,
  Share2,
  Send,
  ChevronDown,
  XCircle,
  Eye,
  Gift,
  ClipboardList,
  Settings,
  Megaphone,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useState } from 'react';
import { AddToListDialog } from './product/AddToListDialog';
import { QuickSelectDialog } from './product/QuickSelectDialog';
import { CpsPromotionDialog } from './product/CpsPromotionDialog';
import { ListingConfigPanel, type ListingProduct } from './product/ListingConfigPanel';
import { ProductRouteChoiceDialog } from './product/ProductRouteChoiceDialog';
import { AddToCartDialog } from './product/AddToCartDialog';
import { ProductShareDialog } from './product/ProductShareDialog';
import { toast } from 'sonner';
import { useCartBadge } from './CartBadgeContext';
import { getPlatformLogoStyle, getScaledSpriteLogoStyle } from '../../config/platformLogos';
import { getInventoryStatus, getInventoryStatusLabel } from '@aiopc/business-rules';
import { hasValidWechatCpsAccount, isWechatCpsProduct } from './cpsAccountBinding';

// ProductCard Component - Optimized for mobile cyberpunk design
interface ProductCardProps {
  product: any;
  index: number;
  mode: 'selection' | 'audit' | 'supply' | 'cart' | 'order' | 'purchased'; // 扩展模式：新增 purchased
  productTypes: Array<{ id: string; name: string }>;
  isBatchMode?: boolean;
  isSelected?: boolean;
  onCardClick?: () => void;
  onToggleSelect?: () => void;
  onNavigate?: (page: string, data?: any) => void;
  showSupplierInfo?: boolean; // 是否显示供应商信息（平台邀约）
  onAddToList?: (productId: string) => void; // 加入清单回调
  onQuickSelect?: (productId: string) => void; // 立即选品回调
  onAuthAction?: (product: any, action: string) => void; // 授权/配置动作回调
  onUpdateProduct?: (product: any) => void; // 上架配置保存后写回
  workflowStage?: 'supply-preselection' | 'platform-selection';
  isInList?: boolean; // 是否在清单中
  initialFavorited?: boolean; // 初始收藏状态（收藏夹使用）
  
  // Cart 模式专属参数
  cartQuantity?: number; // 购物车数量
  onUpdateQuantity?: (id: string, delta: number) => void; // 数量调整回调
  onRemoveFromCart?: (id: string) => void; // 从购物车删除
  promotionThreshold?: number; // 优惠门槛（默认10件）
  
  // Order 模式专属参数
  orderStatus?: string; // 订单状态
  orderTime?: string; // 下单时间
  orderQuantity?: number; // 订单数量
  orderNumber?: string; // 订单号
  onViewOrderDetail?: (orderId: string) => void; // 查看订单详情
  
  // Purchased 模式专属参数
  purchasedProps?: {
    myStock: number;           // 我的库存
    lowStockAlert: number;     // 低库存警戒线
    onShelf: boolean;          // 是否上架
    bulkPrice: number;         // 批发价（进货成本）
    onRestock?: () => void;    // 补货回调
    onToggleShelf?: () => void; // 上架/下架回调
    onViewOrders?: () => void;  // 查看订单回调
    ordersCount?: number;       // 进货订单数量
    procurementRecords?: Array<{  // 采购记录列表
      id: string;
      date: string;           // 采购时间
      quantity: number;       // 采购数量
      unitPrice: number;      // 采购单价
      totalCost: number;      // 总成本
      status: 'pending' | 'confirmed' | 'in_transit' | 'arrived' | 'cancelled';
      arrivalDate?: string;   // 预计/实际到货日期
      orderType: 'procurement' | 'agent' | 'customer';  // 订单类型
      // 收货地址信息（与立即进货页面一致）
      addressType: 'cloud' | 'physical' | 'agent' | 'customer'; // 地址类型
      recipientName: string;  // 收货人姓名/仓库名称
      recipientPhone?: string; // 收货人电话
      shippingAddress: string; // 详细地址
      addressTag?: string;    // 地址标签：默认、公司、主仓等
    }>;
    onViewOrderDetail?: (record: any) => void;  // 查看单个订单详情回调
    onListingConfig?: () => void;  // 打开上架配置中心
  };

  // 授权/状态显示参数
  authStatus?: {
    type: 'authorized' | 'on_shelf' | 'on_sale' | 'need_channel' | 'need_cps_config' | 'need_auth' | 'unauthorized';
    label?: string; // 自定义标签文字
    message?: string; // 状态提示信息（用于顶部状态栏）
  };

  // 组合商品参数
  comboItems?: Array<{
    image: string;
    name: string;
    quantity: number;
  }>;

  // 隐藏操作按钮（用于关联商品等场景）
  hideActions?: boolean;

  // 价格行下方插槽
  belowPriceContent?: React.ReactNode;

  /** 角色身份：平台端进货时隐藏 CPS + 只留 2 去向 + 批量阶梯价 */
  role?: "agent" | "supplier" | "platform";
}

export function ProductCard({
  product,
  index,
  mode,
  productTypes,
  isBatchMode = false,
  isSelected = false,
  onCardClick,
  onToggleSelect,
  onNavigate,
  showSupplierInfo = false,
  onAddToList,
  onQuickSelect,
  onAuthAction,
  workflowStage,
  isInList = false,
  initialFavorited = false,

  // Cart 模式专属参数
  cartQuantity,
  onUpdateQuantity,
  onRemoveFromCart,
  promotionThreshold = 10,

  // Order 模式专属参数
  orderStatus,
  orderTime,
  orderQuantity,
  orderNumber,
  onViewOrderDetail,

  // Purchased 模式专属参数
  purchasedProps,

  // 授权/状态显示参数
  authStatus,

  // 组合商品参数
  comboItems,

  // 隐藏操作按钮
  hideActions = false,

  // 价格行下方插槽
  belowPriceContent,

  // 角色身份
  role = "agent",
}: ProductCardProps) {
  
  // 计算数据
  const dealPrice = mode === 'audit' 
    ? Math.round((product.price + product.cost) / 2)
    : Math.round((product.price + product.marketPrice) / 2);
  
  const margin = mode === 'audit'
    ? Math.round(((product.price - product.cost) / product.price) * 100)
    : (dealPrice ? Math.round(((dealPrice - product.price) / dealPrice) * 100) : 0);

  // 状态标签 - 双标签模式
  const getStatusBadge = () => {
    if (mode === 'cart') {
      // 购物车模式：不显示标签
      return null;
    } else if (mode === 'order') {
      // 订单模式：根据订单状态显示不同标签
      const statusConfig: Record<string, { text: string; color: string; border: string; glow?: boolean }> = {
        'pending': { text: '待支付', color: 'bg-orange-500 text-white', border: 'border-orange-500/30', glow: true },
        'paid': { text: '已支付', color: 'bg-blue-500 text-white', border: 'border-blue-500/30', glow: true },
        'shipped': { text: '已发货', color: 'bg-purple-500 text-white', border: 'border-purple-500/30', glow: true },
        'delivered': { text: '已送达', color: 'bg-green-500 text-white', border: 'border-green-500/30', glow: true },
        'completed': { text: '已完成', color: 'bg-black text-[#CCFF00]', border: 'border-[#CCFF00]/30', glow: true },
        'cancelled': { text: '已取消', color: 'bg-gray-500 text-white', border: 'border-gray-500/30', glow: false },
        'refund': { text: '退款中', color: 'bg-red-500 text-white', border: 'border-red-500/30', glow: true },
      };
      const status = orderStatus || 'pending';
      const config = statusConfig[status] || statusConfig['pending'];
      const glowClass = config.glow ? 'shadow-[0_0_8px_rgba(204,255,0,0.3)]' : ''

      return (
        <span className={`${config.color} px-1.5 py-0.5 rounded text-[8px] font-bold border ${config.border} ${glowClass}`}>
          {config.text}
        </span>
      );
    } else if (mode === 'audit') {
      return <span className="bg-black text-[#CCFF00] px-1.5 py-0.5 rounded text-[8px] font-bold border border-[#CCFF00]/30">待审核</span>;
    } else if (mode === 'supply') {
      // 供品中心：这里只显示选品操作状态，授权状态统一放在卡片右上角
      const supplyStatus = product.supplyStatus || 'browsing';
      const statusConfig: Record<string, { text: string; color: string; border: string }> = {
        'browsing': {
          text: '待选品',
          color: 'bg-[#CCFF00] text-black',
          border: 'border-black'
        },
        'favorited': {
          text: '已收藏',
          color: 'bg-[#CCFF00] text-black',
          border: 'border-[#CCFF00] border-2'
        },
        'purchased': {
          text: '已进货',
          color: 'bg-black text-[#CCFF00]',
          border: 'border-[#CCFF00]'
        },
        'in-cart': {
          text: '已加购物车',
          color: 'bg-transparent text-black',
          border: 'border-[#CCFF00] border-2'
        },
        'off-shelf': {
          text: '已下架',
          color: 'bg-transparent text-gray-400',
          border: 'border-gray-300'
        },
        // 兼容旧数据
        'supply-pool': { text: '待选品', color: 'bg-[#CCFF00] text-black', border: 'border-black' },
        'added-to-list': { text: '已收藏', color: 'bg-transparent text-[#CCFF00]', border: 'border-[#CCFF00] border-2' },
        'on-sale': { text: '已进货', color: 'bg-black text-[#CCFF00]', border: 'border-[#CCFF00]' },
        'my-hot-sale': { text: '已进货', color: 'bg-black text-[#CCFF00]', border: 'border-[#CCFF00]' },
      };

      const config = statusConfig[supplyStatus] || statusConfig['browsing'];
      return (
        <span className={`${config.color} px-1.5 py-0.5 rounded text-[8px] font-bold border ${config.border} shadow-sm`}>
          {config.text}
        </span>
      );
    } else if (mode === 'selection') {
      const transferred = product.flowStatus === '已转进货采购';
      return (
        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border shadow-sm ${
          transferred
            ? 'bg-black text-[#CCFF00] border-black'
            : 'bg-[#CCFF00] text-black border-black'
        }`}>
          {product.flowStatus || '待经营决策'}
        </span>
      );
    } else if (mode === 'purchased') {
      // 已采购模式：显示库存状态和上架状态
      if (!purchasedProps) return null;
      
      const isLowStock = purchasedProps.myStock <= purchasedProps.lowStockAlert;
      const isOnShelf = purchasedProps.onShelf;
      
      return (
        <div className="flex items-center gap-1">
          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
            isOnShelf 
              ? 'bg-[#CCFF00] text-black' 
              : 'bg-gray-100 text-gray-600'
          }`}>
            {isOnShelf ? '✓ 已上架' : '未上架'}
          </span>
        </div>
      );
    } else {
      return <span className="bg-black text-[#CCFF00] px-1.5 py-0.5 rounded text-[8px] font-bold border border-[#CCFF00]/30">已上架</span>;
    }
  };

  const getAuthUi = () => {
    if (!authStatus) return null;
    const isApplying = authStatus.label === '申请中';
    const config: Record<string, {
      label: string;
      action: string;
      badgeClass: string;
      icon: 'check' | 'shield' | 'settings' | 'wait';
      hint?: string;
      actionable: boolean;
    }> = {
      authorized: {
        label: '可进货',
        action: product.productType === 'cps' ? '推广赚佣' : '立即进货',
        badgeClass: 'bg-black text-[#CCFF00] border-black',
        icon: 'check',
        actionable: false
      },
      on_shelf: {
        label: '已上架',
        action: '已上架',
        badgeClass: 'bg-green-50 text-green-700 border-green-200',
        icon: 'check',
        actionable: false
      },
      on_sale: {
        label: '已开卖',
        action: '已开卖',
        badgeClass: 'bg-green-50 text-green-700 border-green-200',
        icon: 'check',
        actionable: false
      },
      need_auth: {
        label: isApplying ? '申请中' : '未授权',
        action: isApplying ? '查看进度' : '申请授权',
        badgeClass: isApplying
          ? 'bg-orange-50 text-orange-700 border-orange-200'
          : 'bg-gray-100 text-gray-600 border-gray-200',
        icon: isApplying ? 'wait' : 'shield',
        hint: authStatus.message || (isApplying ? '授权申请审核中' : `未获得「${product.authProject || '项目'}」授权，申请通过后可经营`),
        actionable: true
      },
      need_channel: {
        label: '需绑定渠道',
        action: '去绑定',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
        icon: 'settings',
        hint: authStatus.message || '绑定收单渠道后可进货和销售',
        actionable: true
      },
      need_cps_config: {
        label: '需配置CPS',
        action: '去配置',
        badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
        icon: 'settings',
        hint: authStatus.message || '配置CPS平台后可推广赚佣',
        actionable: true
      },
      unauthorized: {
        label: '未授权',
        action: '申请授权',
        badgeClass: 'bg-gray-100 text-gray-600 border-gray-200',
        icon: 'shield',
        hint: authStatus.message || '请先完成授权后再操作',
        actionable: true
      }
    };
    return config[authStatus.type] || null;
  };

  const authUi = getAuthUi();
  const isUnavailableAuth = Boolean(
    authStatus &&
    (authStatus.type === 'unauthorized' || (authStatus.type === 'need_auth' && authStatus.label !== '申请中'))
  );

  const getAuthIcon = (icon: 'check' | 'shield' | 'settings' | 'wait') => {
    if (icon === 'check') return <CheckCircle2 className="w-3 h-3" />;
    if (icon === 'settings') return <Settings className="w-3 h-3" />;
    if (icon === 'wait') return <ChevronDown className="w-3 h-3 -rotate-90" />;
    return <ShieldCheck className="w-3 h-3" />;
  };

  const isAuthBlocked = Boolean(authUi?.actionable);

  const getAuthCardTone = () => {
    const base = {
      cardClass: 'bg-white border-gray-200 hover:border-[#CCFF00]',
      bodyClass: 'bg-white',
      hintClass: 'border-orange-100 bg-orange-50 text-orange-700'
    };
    if (mode !== 'supply' || !authStatus || !authUi) return base;
    if (authStatus.type === 'authorized' || authStatus.type === 'on_shelf' || authStatus.type === 'on_sale') {
      return base;
    }
    if (authStatus.type === 'need_auth' && authStatus.label === '申请中') {
      return {
        cardClass: 'bg-[#FFFCF2] border-amber-200 hover:border-amber-300 opacity-[0.96]',
        bodyClass: 'bg-[#FFFCF2]',
        hintClass: 'border-amber-100 bg-amber-50 text-amber-700'
      };
    }
    if (authStatus.type === 'need_auth') {
      return {
        cardClass: 'bg-gray-50 border-gray-200 hover:border-gray-300',
        bodyClass: 'bg-gray-50',
        hintClass: 'border-gray-200 bg-gray-100 text-gray-600'
      };
    }
    if (authStatus.type === 'need_channel') {
      return {
        cardClass: 'bg-[#F5FAFF] border-blue-200 hover:border-blue-300',
        bodyClass: 'bg-[#F5FAFF]',
        hintClass: 'border-blue-100 bg-blue-50 text-blue-700'
      };
    }
    if (authStatus.type === 'need_cps_config') {
      return {
        cardClass: 'bg-[#FBF7FF] border-purple-200 hover:border-purple-300',
        bodyClass: 'bg-[#FBF7FF]',
        hintClass: 'border-purple-100 bg-purple-50 text-purple-700'
      };
    }
    if (authStatus.type === 'unauthorized') {
      return {
        cardClass: 'bg-gray-50 border-gray-200 hover:border-gray-300',
        bodyClass: 'bg-gray-50',
        hintClass: 'border-gray-200 bg-gray-100 text-gray-600'
      };
    }
    return base;
  };

  const authCardTone = getAuthCardTone();
  const sourceMap: Record<string, { label: string; className: string }> = {
    platform: {
      label: '供应链平台',
      className: 'border-blue-200 bg-blue-50 text-blue-700',
    },
    supplier: {
      label: '供应商供货',
      className: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    },
    self: {
      label: '自营上架',
      className: 'border-lime-300 bg-[#10140A] text-[#CCFF00]',
    },
  };
  const renderSourceBadge = () => {
    if (!product.source || mode === 'cart') return null;
    const sourceMeta = sourceMap[product.source] || {
      label: product.source,
      className: 'border-gray-200 bg-gray-50 text-gray-600',
    };
    return (
      <span className={`h-5 shrink-0 rounded-[6px] border px-1.5 text-[8px] font-black leading-none flex items-center shadow-[0_1px_2px_rgba(15,23,42,0.05)] ${sourceMeta.className}`}>
        {sourceMeta.label}
      </span>
    );
  };
  // 日期显示
  const getDateDisplay = () => {
    if (mode === 'cart') {
      return null; // 购物车模式不显示时间
    } else if (mode === 'order') {
      return orderTime || '下单时间 24年01月20日';
    } else if (mode === 'audit') {
      return `${product.submitDate} 14:30`;
    } else {
      return '上品 24年01月15日';
    }
  };

  // 左侧指标数据
  const getLeftMetrics = () => {
    if (mode === 'audit') {
      return [
        { label: '潜力', value: product.marketPotential },
        { label: '质量', value: product.qualityScore },
        { label: '评分', value: (product.aiScore / 10).toFixed(1) },
        { label: '转化', value: 'High' }
      ];
    } else {
      return [
        { label: '总销', value: product.sales > 10000 ? (product.sales / 10000).toFixed(1) + 'w' : product.sales },
        { label: '月销', value: (product.sales / 12).toFixed(0) },
        { label: '分享', value: (product.sales * 0.08).toFixed(0) },
        { label: '转化', value: ((product.sales % 50) / 10 + 2).toFixed(1) + '%' }
      ];
    }
  };

  // 完整度/合规度标签
  const getQualityBadge = () => {
    if (mode === 'audit') {
      return (
        <div className="bg-[#CCFF00] text-black px-1 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center justify-center gap-1 w-full text-center leading-tight border border-black/5">
          <ShieldCheck className="w-3 h-3 text-black/70" />
          资料 {product.completeness || product.completenessScore || 92}%
        </div>
      );
    } else {
      return (
        <div className="bg-[#CCFF00] text-black px-1 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center justify-center gap-1 w-full text-center leading-tight border border-black/5">
          资料 {product.completeness || product.completenessScore || 98}%
        </div>
      );
    }
  };

  // 库存数据
  const getStockData = () => {
    if (mode === 'audit') {
      return {
        stock: product.stock,
        presale: product.presaleStock
      };
    } else {
      return {
        stock: (product.sales * 0.15).toFixed(0),
        presale: (product.sales * 0.05).toFixed(0)
      };
    }
  };

  // 价格数据
  const getPriceData = () => {
    if (mode === 'audit') {
      return {
        cost: product.cost,
        distribution: product.cost,
        deal: Math.round((product.price + product.cost) / 2),
        retail: product.price,
        bulkPrice: product.bulkPrice || product.cost,
        dropshipPrice: product.dropshipPrice || Math.round(product.cost * 1.2),
      };
    } else {
      // CPS产品特殊处理
      if (product.productType === 'cps') {
        // CPS商品：显示佣金数据
        const commission = product.profit || 0;
        const commissionRate = product.profitMargin || 0;
        const productPrice = product.price || (commission > 0 && commissionRate > 0 ? Math.round(commission / (commissionRate / 100)) : 0);
        
        return {
          cost: 0, // CPS零成本
          distribution: commission,
          deal: commission,
          retail: productPrice,
          commission: commission, // 佣金
          commissionRate: commissionRate, // 佣金率
          isCPS: true,
        };
      }
      
      // S2B2C模式：优先使用新的价格字段
      const bulkPrice = product.bulkPrice || product.cost || product.price;
      const dropshipPrice = product.dropshipPrice || Math.round(bulkPrice * 1.3); // 一件代发比进货价高30%
      const suggestedRetail = product.price || Math.round(bulkPrice * 2); // 成交价是进货价的2倍
      
      // CPS佣金计算：确保 CPS佣金 < 一件代发利润
      // 一件代发利润 = 成交价 - 一件代发价
      const dropshipProfit = suggestedRetail - dropshipPrice;
      // CPS佣金 = 一件代发利润的65%，确保CPS佣金更低
      const defaultCommission = Math.round(dropshipProfit * 0.65);
      const commission = product.commission || product.cpsCommission || product.profit || defaultCommission;
      const commissionRate = product.commissionRate || product.cpsCommissionRate || Math.round((commission / suggestedRetail) * 100);
      
      return {
        cost: bulkPrice, // 批量囤货价
        distribution: bulkPrice,
        deal: dealPrice,
        retail: product.marketPrice || suggestedRetail,
        bulkPrice: bulkPrice,
        dropshipPrice: dropshipPrice,
        commission: commission, // CPS佣金
        commissionRate: commissionRate, // CPS佣金率
        bulkProfit: suggestedRetail - bulkPrice,
        dropshipProfit: suggestedRetail - dropshipPrice,
        bulkMargin: Math.round(((suggestedRetail - bulkPrice) / suggestedRetail) * 100),
        dropshipMargin: Math.round(((suggestedRetail - dropshipPrice) / suggestedRetail) * 100),
      };
    }
  };

  const stockData = getStockData();
  const priceData = getPriceData();
  // ====== 平台身份门禁：平台是「发布者/补货者」不是「推广赚佣者」 ======
  // 所有渠道商专属 UI（CPS推广赚佣按钮、CpsPromotionDialog、入口路由选择）在这里统一判断
  const isPlatformRole = role === 'platform';
  const hasCps = Boolean(
    product.productType === 'cps' ||
    product.supplyMethods?.cps?.enabled ||
    product.cpsCommission != null ||
    product.commission != null ||
    product.commissionRate != null ||
    (Array.isArray(product.cpsChannels) && product.cpsChannels.length > 0) ||
    (typeof product.supplyMethod === 'string' && /CPS|联盟/i.test(product.supplyMethod)) ||
    (Array.isArray(product.supplyMethods) && product.supplyMethods.some((method: string) => /CPS|联盟/i.test(method)))
  );
  const hasPurchasePath = Boolean(
    product.productType !== 'cps' ||
    product.supplyMethods?.wholesale?.enabled ||
    product.supplyMethods?.dropship?.enabled ||
    (Array.isArray(product.supplyMethods) && product.supplyMethods.some((method: string) => /批|代发|供货/.test(method)))
  );
  const isPureCps = hasCps && !hasPurchasePath;
  const isHybridRoute = hasCps && hasPurchasePath;
  const metrics = getLeftMetrics();
  // 商品审核、供品中心和选品中心使用同一张信息密度卡，避免同一商品在相邻流程里反复改变主图和卡片高度。
  const usesCatalogCardDensity = mode === 'audit' || mode === 'supply' || mode === 'selection';
  const mediaSizeClass = usesCatalogCardDensity ? 'w-28' : 'w-32';
  const mediaFrameClass = usesCatalogCardDensity ? 'w-28 h-28' : 'w-32 h-32';
  const visiblePriceCount = [
    priceData.bulkPrice != null,
    priceData.dropshipPrice != null,
    priceData.commission != null && priceData.commission > 0,
    priceData.retail != null,
  ].filter(Boolean).length || 1;
  const showBusinessMetrics = mode === 'audit' || mode === 'supply' || mode === 'selection' || mode === 'purchased';
  const rawTotalSales = product.salesData?.totalSales ?? product.totalSales ?? product.stats?.sales ?? product.sales ?? 32000;
  const numericTotalSales = typeof rawTotalSales === 'number'
    ? rawTotalSales
    : Number.parseFloat(String(rawTotalSales).replace(/[^\d.]/g, '')) * (String(rawTotalSales).includes('w') ? 10000 : 1) || 32000;
  const totalSalesLabel = typeof rawTotalSales === 'string' ? rawTotalSales : numericTotalSales >= 10000 ? `${(numericTotalSales / 10000).toFixed(1)}w+` : String(numericTotalSales);
  const monthlySales = product.salesData?.monthlySales ?? product.monthlySales ?? Math.round(numericTotalSales / 12);
  const shareCount = product.salesData?.shareCount ?? product.shareCount ?? product.shares ?? Math.round(numericTotalSales * 0.08);
  const conversionRate = product.salesData?.conversionRate ?? product.conversionRate ?? product.conversion ?? '2.0';

  // Cart Badge Context - 购物车徽章数字管理
  const { addToFavorites, removeFromFavorites, addToCart: addToCartBadge } = useCartBadge();

  // Add to List Dialog State
  const [isAddToListDialogOpen, setIsAddToListDialogOpen] = useState(false);
  const handleAddToList = () => {
    setIsAddToListDialogOpen(true);
  };
  const handleAddToListClose = () => {
    setIsAddToListDialogOpen(false);
  };

  // Quick Select Dialog State
  const [isQuickSelectDialogOpen, setIsQuickSelectDialogOpen] = useState(false);
  const [purchaseIntent, setPurchaseIntent] = useState<'dropship' | 'stock' | undefined>();
  const handleQuickSelect = (intent?: 'dropship' | 'stock') => {
    setPurchaseIntent(intent);
    setIsQuickSelectDialogOpen(true);
  };
  const handleQuickSelectClose = () => {
    setIsQuickSelectDialogOpen(false);
    setPurchaseIntent(undefined);
  };

  // CPS 与进货是两条独立履约链路：混合商品可分别选择，纯 CPS 不进入进货付款流程。
  const [isCpsPromotionDialogOpen, setIsCpsPromotionDialogOpen] = useState(false);
  const handleCpsPromotion = () => setIsCpsPromotionDialogOpen(true);
  const handleCpsPromotionClose = () => setIsCpsPromotionDialogOpen(false);

  // 上架配置面板：need_cps_config / need_channel / on_pending 动作统一打开这里
  const [isListingPanelOpen, setIsListingPanelOpen] = useState(false);
  const [listingFocusTab, setListingFocusTab] = useState<'basic' | 'supply' | 'cps' | 'channels'>('basic');
  const openListingPanel = (focus?: 'basic' | 'supply' | 'cps' | 'channels') => {
    if (isPlatformRole && focus === 'cps' && isWechatCpsProduct(product) && !hasValidWechatCpsAccount()) {
      toast.info('请先绑定微信小店 CPS 的 MCN / 团长账号');
      onNavigate?.('platform_config', { returnTo: 'purchase', productData: product, focus: 'cps' });
      return;
    }
    setListingFocusTab(focus ?? 'basic');
    setIsListingPanelOpen(true);
  };
  const handleListingSave = (next: ListingProduct) => {
    if (isPlatformRole && isWechatCpsProduct(next) && next.supplyMethods?.includes('cps') && !hasValidWechatCpsAccount()) {
      toast.info('请先绑定微信小店 CPS 的 MCN / 团长账号');
      onNavigate?.('platform_config', { returnTo: 'purchase', productData: product, focus: 'cps' });
      return;
    }
    // mock 写回：onSave 回调里外部组件通常会更新 product；
    // 这里留 toast + 可选事件（onAuthAction/onUpdateProduct），避免改未实现的接口
    onAuthAction?.(product, 'listing_saved');
    onUpdateProduct?.({
      ...product,
      ...next,
    } as any);
  };

  const [isProductRouteChoiceOpen, setIsProductRouteChoiceOpen] = useState(false);
  const handleProductRouteChoiceClose = () => setIsProductRouteChoiceOpen(false);
  const handleProductRouteChoicePurchase = () => {
    setIsProductRouteChoiceOpen(false);
    handleQuickSelect('stock');
  };
  const handleProductRouteChoiceDropship = () => {
    setIsProductRouteChoiceOpen(false);
    handleQuickSelect('dropship');
  };
  const handleProductRouteChoicePromotion = () => {
    setIsProductRouteChoiceOpen(false);
    handleCpsPromotion();
  };

  // Add to Cart Dialog State
  const [isAddToCartDialogOpen, setIsAddToCartDialogOpen] = useState(false);
  const handleAddToCart = () => {
    setIsAddToCartDialogOpen(true);
  };
  const handleAddToCartClose = () => {
    setIsAddToCartDialogOpen(false);
  };

  // Favorite State - 收藏夹中的商品默认已收藏（实心爱心）
  const [isFavorited, setIsFavorited] = useState(Boolean(initialFavorited || isInList));
  const handleToggleFavorite = () => {
    const newState = !isFavorited;
    setIsFavorited(newState);
    
    // 更新进货清单徽章数字
    if (newState) {
      addToFavorites();
      toast('已加入收藏夹');
    } else {
      removeFromFavorites();
      toast('已取消收藏');
    }
  };

  // 采购记录展开状态
  const [showAllRecords, setShowAllRecords] = useState(false);

  // Share State
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const handleShare = () => {
    setIsShareDialogOpen(true);
  };
  const handleShareClose = () => {
    setIsShareDialogOpen(false);
  };

  const productTypeLabelMap: Record<string, string> = {
    'physical': '普通实物',
    'normal': '普通实物',
    'combo': '组合商品',
    'cross_border': '跨境商品',
    'cross-border': '跨境商品',
    'medicine': '药品保健',
    'virtual': '虚拟权益',
    'local_service': '本地生活',
    'local-life': '本地生活',
    'knowledge': '知识付费',
    'enterprise': '企业服务',
    'business-service': '企业服务',
    'cps': 'CPS佣金',
  };

  const productFormatLabelMap: Record<string, string> = {
    single: '单品',
    combo: '组合套餐',
    threshold_pack: '门槛礼包',
    gift_pack: '赠品包',
    member_pack: '会员专享包',
    activity_pack: '活动套装',
    virtual_combo: '虚拟组合包',
  };

  const productPositioningLabelMap: Record<string, string> = {
    threshold: '门槛品',
    traffic: '引流品',
    profit: '利润品',
    hot: '爆款品',
    repurchase: '复购品',
    image: '形象品',
    activity: '活动品',
    seasonal: '季节品',
    gift: '赠品',
    member: '会员专享',
  };

  const channelConfigMap: Record<string, { name: string; brandColor: string; shortName: string }> = {
    wechat_video: { name: '微信小店', brandColor: '#07C160', shortName: '微' },
    douyin: { name: '抖音', brandColor: '#111827', shortName: '抖' },
    pinduoduo: { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
    pdd: { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
    taobao: { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
    xiaohongshu: { name: '小红书', brandColor: '#FF2442', shortName: '红' },
    kuaishou: { name: '快手', brandColor: '#FF5000', shortName: '快' },
    platform_miniapp: { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },
    caiyun_miniapp: { name: '财运便利店', brandColor: '#16A34A', shortName: '财' },
    kaosheng_miniapp: { name: '考生星球', brandColor: '#2563EB', shortName: '考' },
    nutrition_miniapp: { name: '营养补充剂', brandColor: '#65A30D', shortName: '营' },
    jingyan_miniapp: { name: '惊艳知识付费', brandColor: '#9333EA', shortName: '惊' },
    aisinger_miniapp: { name: 'AI歌手', brandColor: '#DB2777', shortName: '歌' },
    aiad_miniapp: { name: 'AI超级广告', brandColor: '#EA580C', shortName: '广' },
    aimedia_miniapp: { name: 'AI自媒体', brandColor: '#0891B2', shortName: '媒' },
    aiip_miniapp: { name: 'AI创始人IP', brandColor: '#4F46E5', shortName: 'IP' },
    zhishixingqiu: { name: '知识星球', brandColor: '#2563EB', shortName: '星' },
    private_domain: { name: '私域成交', brandColor: '#6D28D9', shortName: '私' },
    amazon: { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' },
    aliexpress: { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
    ebay: { name: 'eBay', brandColor: '#E53238', shortName: 'E' },
    shopee: { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
    lazada: { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' },
    wish: { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
    independent: { name: '独立站', brandColor: '#6366F1', shortName: '独' },
    temu: { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
  };

  const getSupplyTagTone = (method: string, index: number) => {
    const supplyMethodColorMap: Record<string, { border: string; bg: string; text: string }> = {
      '一件代发': { border: '#93C5FD', bg: '#EFF6FF', text: '#1D4ED8' },
      '批采': { border: '#86EFAC', bg: '#F0FDF4', text: '#15803D' },
      '囤货批发': { border: '#86EFAC', bg: '#F0FDF4', text: '#15803D' },
      '批采+代收': { border: '#C4B5FD', bg: '#F5F3FF', text: '#6D28D9' },
      '代发+代收': { border: '#C4B5FD', bg: '#F5F3FF', text: '#6D28D9' },
      '虚拟码': { border: '#67E8F9', bg: '#ECFEFF', text: '#0E7490' },
      '直邮': { border: '#A5B4FC', bg: '#EEF2FF', text: '#4338CA' },
      '独家': { border: '#FCD34D', bg: '#FFFBEB', text: '#B45309' },
      'OEM': { border: '#FDBA74', bg: '#FFF7ED', text: '#C2410C' },
      'CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '微信CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '淘宝CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '京东CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '拼多多CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '抖音CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '快手CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
      '小红书CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
    };
    const fallbackColors = [
      { border: '#CBD5E1', bg: '#F8FAFC', text: '#475569' },
      { border: '#BAE6FD', bg: '#F0F9FF', text: '#0369A1' },
      { border: '#DDD6FE', bg: '#F5F3FF', text: '#7C3AED' },
    ];
    return supplyMethodColorMap[method] || fallbackColors[index % fallbackColors.length];
  };

  const cpsChannelLabelMap: Record<string, string> = {
    wechat_shop: '微信CPS',
    taobao_union: '淘宝CPS',
    jd_union: '京东CPS',
    pdd_union: '拼多多CPS',
    douyin_union: '抖音CPS',
    kuaishou_union: '快手CPS',
    xiaohongshu_union: '小红书CPS',
    meituan_union: '美团CPS',
    suning_union: '苏宁CPS',
    vip_union: '唯品会CPS',
    dewu_union: '得物CPS',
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
    const rawMethods = (product.supplyMethods && product.supplyMethods.length > 0 ? product.supplyMethods : [product.supplyMethod])
      .filter(Boolean);
    const rawHasCps = rawMethods.some((method: string) => method.includes('CPS') || method.includes('联盟'));
    const cpsTags = rawHasCps && product.cpsChannels?.length
      ? product.cpsChannels.map((channel: string) => cpsChannelLabelMap[channel]).filter(Boolean)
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

  const renderSelectionTags = () => {
    const typeLabel = productTypeLabelMap[product.productType] || productTypes.find((type) => type.id === product.productType)?.name || product.productType;
    const formatValue = product.productFormat || product.productForm;
    const formatLabel = productFormatLabelMap[formatValue] || formatValue;
    const positioningValue = product.productPositioning || product.positioning || product.positioningType;
    const positioningLabel = productPositioningLabelMap[positioningValue] || positioningValue;
    const supplyTags = getSelectionSupplyTags();
    const visibleSupplyTags = supplyTags.slice(0, 4);
    const channels = product.officialChannels && product.officialChannels.length > 0
      ? product.officialChannels
      : product.productType === 'cross-border'
        ? ['taobao', 'douyin', 'nutrition_miniapp']
        : [];
    const visibleChannels = channels.slice(0, 5);

    return (
      <div className="space-y-0.5">
        <div className="flex items-center gap-0.5 min-w-0">
          {typeLabel && (
            <span className="h-[18px] px-1.5 rounded-[5px] bg-gray-900 text-[#CCFF00] text-[8px] font-black leading-none flex items-center shrink-0">
              {typeLabel}
            </span>
          )}
          {formatLabel && (
            <span className="h-[18px] px-1.5 rounded-[5px] bg-white border border-gray-200 text-gray-700 text-[8px] font-bold leading-none flex items-center truncate max-w-[72px]">
              {formatLabel}
            </span>
          )}
          {positioningLabel && (
            <span className="h-[18px] px-1.5 rounded-[5px] bg-white border border-gray-200 text-gray-700 text-[8px] font-bold leading-none flex items-center truncate max-w-[72px]">
              {positioningLabel}
            </span>
          )}
        </div>

        {supplyTags.length > 0 && (
          <div className="flex items-center gap-1 min-w-0">
            <div className="flex-1 flex items-center gap-0.5 min-w-0 flex-wrap max-h-[38px] overflow-hidden">
              {visibleSupplyTags.map((method: string, index: number) => {
                const tone = getSupplyTagTone(method, index);
                return (
                  <span
                    key={`${method}-${index}`}
                    className="h-[18px] px-1.5 rounded-[5px] border text-[7.5px] font-black leading-none flex items-center whitespace-nowrap"
                    style={{ backgroundColor: tone.bg, borderColor: tone.border, color: tone.text }}
                  >
                    {method}
                  </span>
                );
              })}
              {supplyTags.length > visibleSupplyTags.length && (
                <span className="h-[18px] px-1.5 rounded-[5px] bg-gray-100 border border-gray-200 text-[7.5px] font-black text-gray-500 leading-none flex items-center">
                  +{supplyTags.length - visibleSupplyTags.length}
                </span>
              )}
            </div>
          </div>
        )}

        {channels.length > 0 && (
          <div className="flex items-center gap-1 min-w-0">
            <div className="flex items-center gap-0.5 min-w-0 overflow-hidden">
              {visibleChannels.map((channelId: string) => {
                const logoId = channelId === 'pdd' ? 'pinduoduo' : channelId;
                const logoStyle = getPlatformLogoStyle(logoId);
                const spriteStyle = getScaledSpriteLogoStyle(logoId, 38, 18);
                const isLight = !logoStyle.useLogo && logoStyle.backgroundColor === '#CCFF00';
                return (
                  <div
                    key={channelId}
                    className={`relative w-[18px] h-[18px] rounded-[5px] overflow-hidden border border-gray-200 shadow-[0_1px_2px_rgba(15,23,42,0.06)] shrink-0 bg-white ${isLight ? 'text-black' : 'text-white'}`}
                    style={{ backgroundColor: logoStyle.useLogo ? '#fff' : logoStyle.backgroundColor }}
                    title={logoStyle.platformName}
                  >
                    {spriteStyle ? (
                      <div
                        className="absolute left-1/2 top-1/2 h-[18px] w-[38px] -translate-x-1/2 -translate-y-1/2"
                        style={{ ...spriteStyle, backgroundRepeat: 'no-repeat' }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[8px] font-black leading-none">
                        {logoStyle.shortName || channel.shortName}
                      </div>
                    )}
                  </div>
                );
              })}
              {channels.length > visibleChannels.length && (
                <div className="h-[18px] min-w-[18px] px-1 rounded-[5px] bg-gray-100 border border-gray-200 text-gray-500 text-[7.5px] font-black leading-none flex items-center justify-center">
                  +{channels.length - visibleChannels.length}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSelectionMetaBlock = () => (
    <>
      {mode !== 'cart' && showSupplierInfo && product.supplierAvatar && (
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

      {renderSelectionTags()}

      {mode === 'supply' && (product.marketStock !== undefined || product.presaleCount !== undefined) && (
        <div className="flex items-center justify-between text-[9px] bg-red-50 border border-red-200 rounded px-1.5 py-1 mt-0.5">
          <span className="text-gray-600 font-medium">选品中心</span>
          <div className="flex items-center gap-1.5">
            {product.marketStock !== undefined && (
              <span className="text-gray-700">
                现货 <span className="font-bold text-black">{product.marketStock}</span>
              </span>
            )}
            {product.presaleCount !== undefined && product.presaleCount > 0 && (
              <span className="text-red-600">
                预售 <span className="font-bold">{product.presaleCount}</span>
              </span>
            )}
          </div>
        </div>
      )}
      {mode === 'supply' && product.presaleCount !== undefined && product.presaleCount > 0 && (
        <p className="text-[8px] text-red-600 font-bold flex items-center gap-0.5">
          ⚠️ 已有 {product.presaleCount} 人预售，建议尽快备货
        </p>
      )}
    </>
  );

  return (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={() => {
        if (isBatchMode) {
          onToggleSelect?.();
        }
      }}
      className={`rounded-[20px] shadow-sm border relative overflow-hidden group transition-all mb-3 flex flex-col ${
        isBatchMode
          ? (isSelected ? 'border-black ring-1 ring-black' : 'border-gray-100 opacity-90')
          : authCardTone.cardClass
      }`}
    >
      {/* Batch Mode Overlay */}
      {isBatchMode && (
        <div className="absolute top-3 right-3 z-50 pointer-events-none">
          {isSelected ? (
            <CheckCircle className="w-6 h-6 text-[#CCFF00] fill-black" />
          ) : (
            <div className="w-6 h-6 rounded-full border-2 border-gray-200 bg-white" />
          )}
        </div>
      )}

      {/* 经营权限状态：卡片右上角统一展示，商品图角标只保留商品属性 */}
      {authUi && !isBatchMode && (
        <div className={`absolute top-2 right-2 z-40 h-6 px-2 rounded-full border shadow-sm flex items-center gap-1 ${authUi.badgeClass}`}>
          {getAuthIcon(authUi.icon)}
          <span className="text-[9px] font-black leading-none whitespace-nowrap">{authUi.label}</span>
        </div>
      )}

      {/* 轻灰遮盖层 - 未授权产品，保留卡片可读性和底部申请动作 */}
      {isUnavailableAuth && !isBatchMode && (
        <div className="absolute inset-0 z-30 pointer-events-none rounded-[20px] bg-gray-100/45" />
      )}

      {/* Main Card Content */}
      <div 
        onClick={() => {
          if (isBatchMode) return;
          if (onCardClick) {
            onCardClick();
            return;
          }
          onNavigate?.('product-detail', { productId: product.id, productData: product });
        }}
	        className={`p-2 group flex flex-col gap-1.5 cursor-pointer ${authCardTone.bodyClass}`}
      >
        {/* Info Row - First Line Above Image */}
	        <div className={`flex items-center justify-between w-full ${authUi ? 'pr-20' : ''}`}>
          <div className="flex items-center gap-2">
            <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{String(index + 1).padStart(2, '0')}</span>
            {mode === 'audit' ? (
              <div className="flex items-center gap-1">
                <span className="font-medium text-gray-400 text-[10px] font-mono">{product.platformId || product.id}</span>
                <span className="text-[8px] text-gray-400 font-medium">·平台</span>
              </div>
            ) : mode === 'supply' ? (
              <div className="flex items-center gap-1">
                <span className="font-medium text-gray-400 text-[10px] font-mono">{product.id}</span>
                <span className="text-[8px] text-purple-600 font-bold">·生态</span>
              </div>
            ) : (
              <span className="font-medium text-gray-400 text-[10px] font-mono">{product.id}</span>
            )}
            {mode !== 'cart' && getDateDisplay() && (
              <span className="text-[10px] text-gray-400">{getDateDisplay()}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {renderSourceBadge()}
            {getStatusBadge()}
          </div>
        </div>

        {/* Basic Card Content (Image + Info) */}
        <div className="flex gap-2">
          {/* Left: Image (w-32) + Metrics */}
          <div className={`${mediaSizeClass} shrink-0 flex flex-col gap-1`}>
            <div className={`${mediaFrameClass} bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 group-hover:border-[#CCFF00] transition-colors shadow-sm`}>
              <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
              
              {/* 采购准入分：在选品前即可判断该商品是否适合进入当前渠道。 */}
              {mode !== 'purchased' && (
                <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[8px] font-black shadow-sm leading-none z-10">
                  准入 {product.aiScore ?? 92}
                </div>
              )}

              {/* 库存状态角标（purchased 模式） */}
              {mode === 'purchased' && purchasedProps && (() => {
                const status = getInventoryStatus(purchasedProps.myStock);
                const className = status === 'danger'
                  ? 'bg-red-500 text-white'
                  : status === 'warning'
                    ? 'bg-amber-500 text-white'
                    : status === 'abundant'
                      ? 'bg-[#CCFF00] text-black border border-black/10'
                      : 'bg-green-500 text-white';
                return <div className={`absolute top-0 right-0 text-[8px] font-black px-1.5 py-0.5 rounded-bl ${className}`}>
                  {status === 'danger' ? '⚠️ ' : status === 'abundant' ? '📦 ' : '✓ '}{getInventoryStatusLabel(status)}
                </div>;
              })()}
            </div>

            {/* 组合商品：子商品小图 */}
            {comboItems && comboItems.length > 0 && (
              <div className="flex items-center gap-1 mt-1">
                {comboItems.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="relative w-8 h-8 bg-gray-100 rounded border border-gray-200 overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {item.quantity > 1 && (
                      <div className="absolute bottom-0 right-0 bg-black text-[#CCFF00] text-[7px] font-bold px-0.5 leading-none rounded-tl">
                        ×{item.quantity}
                      </div>
                    )}
                  </div>
                ))}
                {comboItems.length > 3 && (
                  <div className="w-8 h-8 bg-gray-100 rounded border border-dashed border-gray-300 flex items-center justify-center flex-shrink-0">
                    <span className="text-[8px] font-bold text-gray-500">+{comboItems.length - 3}</span>
                  </div>
                )}
              </div>
            )}

            {mode !== 'cart' && (
              <>
                {getQualityBadge()}
                {showBusinessMetrics && (
                  <div className="grid grid-cols-2 gap-x-1 gap-y-1 pt-0.5">
                    {[
                      ['总销', totalSalesLabel],
                      ['月销', String(monthlySales)],
                      ['分享', String(shareCount)],
                      ['转化', `${String(conversionRate).replace(/%$/, '')}%`],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-center gap-0.5 whitespace-nowrap">
                        <span className="text-[8px] font-medium leading-none text-gray-500">{label}</span>
                        <span className="font-mono text-[11px] font-black leading-none text-gray-900">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

          </div>

          {/* Right: Info */}
          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
            <div className="flex flex-col gap-0.5">
              <h3 className="font-bold text-gray-900 line-clamp-1 leading-tight mb-0.5 text-[14px]">
                {product.name}
              </h3>
              
              {/* CPS专属标识（黄绿黑配色） */}
              {product.productType === 'cps' && (
                <div className="flex items-center gap-1 mb-0.5">
                  <Sparkles className="w-3 h-3 text-gray-600" />
                  <span className="text-[9px] font-bold text-black">推广赚佣·零库存风险</span>
                </div>
              )}

              {mode === 'supply' && authUi?.hint && (
                <div className={`flex items-center gap-1 rounded-[4px] border px-1.5 py-1 text-[9px] font-bold leading-none ${authCardTone.hintClass}`}>
                  {getAuthIcon(authUi.icon)}
                  <span className="truncate">{authUi.hint}</span>
                </div>
              )}
              
              {mode === 'cart' ? (
                <details className="group">
                  <summary className="flex items-center justify-center py-1.5 text-[10px] text-gray-400 font-bold cursor-pointer list-none hover:text-black hover:bg-gray-50 transition-colors select-none gap-1 rounded">
                    <span>查看详细标签</span>
                    <ChevronDown className="w-3 h-3 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="border-t border-gray-100 pt-1 mt-1"></div>
                  <div className="flex flex-col gap-0.5">
                    {renderSelectionMetaBlock()}
                  </div>
                  <div className="hidden">
                {/* Supplier Info - 购物车模式隐藏 */}
                {mode !== 'cart' && showSupplierInfo && product.supplierAvatar && (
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

                {/* Tags Row 1: 产品类型、商品定位、商品形态 */}
                <div className="flex flex-wrap gap-1 items-center">
                  {/* 产品类型 - Product Type */}
                  {product.productType && (() => {
                    const productTypeMap: Record<string, string> = {
                      'cross-border': '🌏 跨境电商',
                      'cps': '💰 CPS分销',
                      'knowledge': '📚 知识付费',
                      'medicine': '💊 药品保健',
                      'normal': '📦 普通商品',
                      'local-life': '🏪 本地生活',
                      'business-service': '🏢 企业服务',
                    };
                    return (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                        {productTypeMap[product.productType] || product.productType}
                      </span>
                    );
                  })()}

                  {/* 商品定位 - Product Positioning (if exists) */}
                  {product.positioning && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                      {product.positioning}
                    </span>
                  )}

                  {/* 商品形态 - Product Form (if exists) */}
                  {product.productForm && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                      {product.productForm}
                    </span>
                  )}
                </div>

                {/* Tags Row 2: 供货方式、CPS平台 */}
                <div className="flex items-center gap-1 flex-wrap">
                  {/* 供货方式 - Supply Methods */}
                  {product.supplyMethods && product.supplyMethods
                    .filter((method: string) => method !== '纯CPS')
                    .slice(0, 4)
                    .map((method: string, index: number) => {
                      // 进货形式与筛选器一致的颜色映射
                      const supplyMethodColorMap: Record<string, { border: string; bg: string }> = {
                        '一件代发': { border: '#60A5FA', bg: '#F0F9FF' },        // blue
                        '批发': { border: '#34D399', bg: '#F0FDF4' },            // green
                        '囤货批发': { border: '#34D399', bg: '#F0FDF4' },        // green
                        '批发+官方代收单': { border: '#A78BFA', bg: '#FAF5FF' }, // purple
                        '独家授权': { border: '#FBBF24', bg: '#FFFBEB' },        // amber
                        'OEM贴牌': { border: '#FB923C', bg: '#FFF7ED' },         // orange
                        '海外直邮': { border: '#818CF8', bg: '#EEF2FF' },        // indigo
                      };

                      // 获取对应颜色，如果没有匹配则使用默认颜色列表循环
                      const colors = supplyMethodColorMap[method] || (() => {
                        const fallbackColors = [
                          { border: '#A78BFA', bg: '#FAF5FF' }, // 紫色
                          { border: '#FBBF24', bg: '#FFFBEB' }, // 黄色
                          { border: '#FB923C', bg: '#FFF7ED' }, // 橙色
                          { border: '#22D3EE', bg: '#ECFEFF' }, // 青色
                        ];
                        return fallbackColors[index % fallbackColors.length];
                      })();

                      return (
                        <span
                          key={method}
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

                  {/* CPS 平台渠道 - 显示CPS标签（微信CPS、淘宝CPS等）- 使用粉色系 */}
                  {product.cpsChannels && product.cpsChannels.length > 0 && (
                    <>
                      {product.cpsChannels.slice(0, 6).map((cpsId: string) => {
                        // CPS平台配置 - 显示完整CPS名称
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
                            className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none hover:shadow-md"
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
                      {product.cpsChannels.length > 6 && (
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
                          +{product.cpsChannels.length - 6}
                        </span>
                      )}
                    </>
                  )}
                </div>

                {/* Tags Row 3: 收单渠道 - Official Channels */}
                {product.officialChannels && product.officialChannels.length > 0 && (
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                    <div className="flex items-center gap-0.5 flex-wrap">
                      {product.officialChannels.slice(0, 5).map((channelId: string) => {
                        // 与筛选器保持一致的收单渠道配置（包含跨境电商渠道）
                        const channelConfig: Record<string, { name: string; brandColor: string; shortName: string }> = {
                          // 国内渠道
                          'wechat_video': { name: '视频号', brandColor: '#07C160', shortName: '视' },
                          'douyin': { name: '抖音小店', brandColor: '#000000', shortName: '抖' },
                          'pinduoduo': { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
                          'taobao': { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
                          'xiaohongshu': { name: '小红书', brandColor: '#FF2442', shortName: '红' },
                          'platform_miniapp': { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },

                          // 跨境电商渠道
                          'amazon': { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' },
                          'aliexpress': { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
                          'ebay': { name: 'eBay', brandColor: '#E53238', shortName: 'E' },
                          'shopee': { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
                          'lazada': { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' },
                          'wish': { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
                          'independent': { name: '独立站', brandColor: '#6366F1', shortName: '独' },
                          'temu': { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
                        };
                        const channel = channelConfig[channelId];
                        if (!channel) return null;

                        return (
                          <div
                            key={channelId}
                            className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                            style={{ backgroundColor: channel.brandColor }}
                            title={channel.name}
                          >
                            {channel.shortName}
                          </div>
                        );
                      })}
                      {/* 超过5个时显示"+N" */}
                      {product.officialChannels.length > 5 && (
                        <div className="flex items-center justify-center w-4 h-4 rounded-sm bg-gray-300 text-gray-600 text-[8px] font-bold leading-none">
                          +{product.officialChannels.length - 5}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 跨境电商产品的默认收单渠道 */}
                {product.productType === 'cross-border' && (!product.officialChannels || product.officialChannels.length === 0) && (
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                    <div className="flex items-center gap-0.5 flex-wrap">
                      {/* 天猫国际店 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#FF6A00' }}
                        title="天猫国际店"
                      >
                        天
                      </div>
                      {/* 抖音跨境国际店 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#000000' }}
                        title="抖音跨境国际店"
                      >
                        抖
                      </div>
                      {/* 京东跨境国际店 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#E3393C' }}
                        title="京东跨境国际店"
                      >
                        京
                      </div>
                      {/* 营养补充剂会员制平台 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-black text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#CCFF00' }}
                        title="营养补充剂会员制平台"
                      >
                        营
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Market Stock Alert - 选品中���数据（仅supply模式） */}
                {mode === 'supply' && (product.marketStock !== undefined || product.presaleCount !== undefined) && (
                  <div className="flex items-center justify-between text-[9px] bg-red-50 border border-red-200 rounded px-1.5 py-1 mt-0.5">
                    <span className="text-gray-600 font-medium">选品中心</span>
                    <div className="flex items-center gap-1.5">
                      {product.marketStock !== undefined && (
                        <span className="text-gray-700">
                          现货 <span className="font-bold text-black">{product.marketStock}</span>
                        </span>
                      )}
                      {product.presaleCount !== undefined && product.presaleCount > 0 && (
                        <span className="text-red-600">
                          预售 <span className="font-bold">{product.presaleCount}</span>
                        </span>
                      )}
                    </div>
                  </div>
                )}
                {mode === 'supply' && product.presaleCount !== undefined && product.presaleCount > 0 && (
                  <p className="text-[8px] text-red-600 font-bold flex items-center gap-0.5">
                    ⚠️ 已有 {product.presaleCount} 人预售，建议尽快备货
                  </p>
                )}
                  </div>
                </details>
              ) : (
                <div className="flex flex-col gap-0.5">
                  {renderSelectionMetaBlock()}
                  <div className="hidden">
                {/* Supplier Info - 购物车模式隐藏 */}
                {mode !== 'cart' && showSupplierInfo && product.supplierAvatar && (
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

                {/* Tags Row 1: 产品类型、商品定位、商品形态 */}
                <div className="flex flex-wrap gap-1 items-center">
                  {/* 产品类型 - Product Type */}
                  {product.productType && (() => {
                    const productTypeMap: Record<string, string> = {
                      'cross-border': '🌏 跨境电商',
                      'cps': '💰 CPS分销',
                      'knowledge': '📚 知识付费',
                      'medicine': '💊 药品保健',
                      'normal': '📦 普通商品',
                      'local-life': '🏪 本地生活',
                      'business-service': '🏢 企业服务',
                    };
                    return (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                        {productTypeMap[product.productType] || product.productType}
                      </span>
                    );
                  })()}

                  {/* 商品定位 - Product Positioning (if exists) */}
                  {product.positioning && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                      {product.positioning}
                    </span>
                  )}

                  {/* 商品形态 - Product Form (if exists) */}
                  {product.productForm && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                      {product.productForm}
                    </span>
                  )}
                </div>

                {/* Tags Row 2: 供货方式、CPS平台 */}
                <div className="flex items-center gap-1 flex-wrap">
                  {/* 供货方式 - Supply Methods */}
                  {product.supplyMethods && product.supplyMethods
                    .filter((method: string) => method !== '纯CPS')
                    .slice(0, 4)
                    .map((method: string, index: number) => {
                      // 进货形式与筛选器一致的颜色映射
                      const supplyMethodColorMap: Record<string, { border: string; bg: string }> = {
                        '一件代发': { border: '#60A5FA', bg: '#F0F9FF' },        // blue
                        '批发': { border: '#34D399', bg: '#F0FDF4' },            // green
                        '囤货批发': { border: '#34D399', bg: '#F0FDF4' },        // green
                        '批发+官方代收单': { border: '#A78BFA', bg: '#FAF5FF' }, // purple
                        '独家授权': { border: '#FBBF24', bg: '#FFFBEB' },        // amber
                        'OEM贴牌': { border: '#FB923C', bg: '#FFF7ED' },         // orange
                        '海外直邮': { border: '#818CF8', bg: '#EEF2FF' },        // indigo
                      };

                      // 获取对应颜色，如果没有匹配则使用默认颜色列表循环
                      const colors = supplyMethodColorMap[method] || (() => {
                        const fallbackColors = [
                          { border: '#A78BFA', bg: '#FAF5FF' }, // 紫色
                          { border: '#FBBF24', bg: '#FFFBEB' }, // 黄色
                          { border: '#FB923C', bg: '#FFF7ED' }, // 橙色
                          { border: '#22D3EE', bg: '#ECFEFF' }, // 青色
                        ];
                        return fallbackColors[index % fallbackColors.length];
                      })();

                      return (
                        <span
                          key={method}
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

                  {/* CPS 平台渠道 - 显示CPS标签（微信CPS、淘宝CPS等）- 使用粉色系 */}
                  {product.cpsChannels && product.cpsChannels.length > 0 && (
                    <>
                      {product.cpsChannels.slice(0, 6).map((cpsId: string) => {
                        // CPS平台配置 - 显示完整CPS名称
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
                            className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none hover:shadow-md"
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
                      {product.cpsChannels.length > 6 && (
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
                          +{product.cpsChannels.length - 6}
                        </span>
                      )}
                    </>
                  )}
                </div>

                {/* Tags Row 3: 收单渠道 - Official Channels */}
                {product.officialChannels && product.officialChannels.length > 0 && (
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                    <div className="flex items-center gap-0.5 flex-wrap">
                      {product.officialChannels.slice(0, 5).map((channelId: string) => {
                        // 与筛选器保持一致的收单渠道配置（包含跨境电商渠道）
                        const channelConfig: Record<string, { name: string; brandColor: string; shortName: string }> = {
                          // 国内渠道
                          'wechat_video': { name: '视频号', brandColor: '#07C160', shortName: '视' },
                          'douyin': { name: '抖音小店', brandColor: '#000000', shortName: '抖' },
                          'pinduoduo': { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
                          'taobao': { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
                          'xiaohongshu': { name: '小红书', brandColor: '#FF2442', shortName: '红' },
                          'platform_miniapp': { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },

                          // 跨境电商渠道
                          'amazon': { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' },
                          'aliexpress': { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
                          'ebay': { name: 'eBay', brandColor: '#E53238', shortName: 'E' },
                          'shopee': { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
                          'lazada': { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' },
                          'wish': { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
                          'independent': { name: '独立站', brandColor: '#6366F1', shortName: '独' },
                          'temu': { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
                        };
                        const channel = channelConfig[channelId];
                        if (!channel) return null;

                        return (
                          <div
                            key={channelId}
                            className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                            style={{ backgroundColor: channel.brandColor }}
                            title={channel.name}
                          >
                            {channel.shortName}
                          </div>
                        );
                      })}
                      {/* 超过5个时显示"+N" */}
                      {product.officialChannels.length > 5 && (
                        <div className="flex items-center justify-center w-4 h-4 rounded-sm bg-gray-300 text-gray-600 text-[8px] font-bold leading-none">
                          +{product.officialChannels.length - 5}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 跨境电商产品的默认收单渠道 */}
                {product.productType === 'cross-border' && (!product.officialChannels || product.officialChannels.length === 0) && (
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                    <div className="flex items-center gap-0.5 flex-wrap">
                      {/* 天猫国际店 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#FF6A00' }}
                        title="天猫国际店"
                      >
                        天
                      </div>
                      {/* 抖音跨境国际店 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#000000' }}
                        title="抖音跨境国际店"
                      >
                        抖
                      </div>
                      {/* 京东跨境国际店 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#E3393C' }}
                        title="京东跨境国际店"
                      >
                        京
                      </div>
                      {/* 营养补充剂会员制平台 */}
                      <div
                        className="flex items-center justify-center w-4 h-4 rounded-sm text-black text-[9px] font-bold leading-none"
                        style={{ backgroundColor: '#CCFF00' }}
                        title="营养补充剂会员制平台"
                      >
                        营
                      </div>
                    </div>
                  </div>
                )}

                {/* Market Stock Alert - 选品中心数据（仅supply模式） */}
                {mode === 'supply' && (product.marketStock !== undefined || product.presaleCount !== undefined) && (
                  <div className="flex items-center justify-between text-[9px] bg-red-50 border border-red-200 rounded px-1.5 py-1 mt-0.5">
                    <span className="text-gray-600 font-medium">选品中心</span>
                    <div className="flex items-center gap-1.5">
                      {product.marketStock !== undefined && (
                        <span className="text-gray-700">
                          现货 <span className="font-bold text-black">{product.marketStock}</span>
                        </span>
                      )}
                      {product.presaleCount !== undefined && product.presaleCount > 0 && (
                        <span className="text-red-600">
                          预售 <span className="font-bold">{product.presaleCount}</span>
                        </span>
                      )}
                    </div>
                  </div>
                )}
                {mode === 'supply' && product.presaleCount !== undefined && product.presaleCount > 0 && (
                  <p className="text-[8px] text-red-600 font-bold flex items-center gap-0.5">
                    ⚠️ 已有 {product.presaleCount} 人预售，建议尽快备货
                  </p>
                )}
              </div>
              </div>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              {mode !== 'cart' && (
                <div className="grid grid-cols-2 gap-2 font-sans">
                  {mode === 'purchased' && purchasedProps ? (
                    <>
                      <div className="flex items-center justify-between rounded-[4px] border border-gray-100 bg-gray-50 px-[6px] py-[3px] shadow-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-medium text-gray-500">现货</span>
                          <span className={`font-mono text-[11px] font-bold leading-none ${purchasedProps.myStock <= purchasedProps.lowStockAlert ? 'text-red-600' : 'text-black'}`}>
                            {purchasedProps.myStock}
                          </span>
                        </div>
                        <span className="rounded-[2px] bg-[#CCFF00] px-1 py-0.5 text-[8px] font-bold leading-none text-black">24H发货</span>
                      </div>
                      <div className="flex items-center justify-between rounded-[4px] border border-dashed border-gray-300 bg-white px-[6px] py-[3px] shadow-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-medium text-gray-500">出/入库</span>
                          <span className="font-mono text-[10px] font-bold leading-none text-black">↓{Math.floor(purchasedProps.myStock * 0.25)}/↑{Math.floor(purchasedProps.myStock * 0.4)}</span>
                        </div>
                      </div>
                    </>
                  ) : isPureCps ? (
                    <>
                      <div className="flex items-center justify-between rounded-[4px] border border-gray-100 bg-gray-50 px-[6px] py-[3px] shadow-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-medium text-gray-500">可推广库存</span>
                          <span className="text-[11px] font-bold leading-none text-black">∞</span>
                        </div>
                        <span className="rounded-[2px] bg-[#CCFF00] px-1 py-0.5 text-[8px] font-bold leading-none text-black">不限量</span>
                      </div>
                      <div className="flex items-center justify-between rounded-[4px] border border-dashed border-gray-300 bg-white px-[6px] py-[3px] shadow-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-medium text-gray-500">履约方式</span>
                          <span className="text-[10px] font-bold leading-none text-black">平台结算</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between rounded-[4px] border border-gray-100 bg-gray-50 px-[6px] py-[3px] shadow-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-medium text-gray-500">现货</span>
                          <span className="font-mono text-[11px] font-bold leading-none text-black">{stockData.stock}</span>
                        </div>
                        <span className="rounded-[2px] bg-[#CCFF00] px-1 py-0.5 text-[8px] font-bold leading-none text-black">24H发货</span>
                      </div>
                      <div className="flex items-center justify-between rounded-[4px] border border-dashed border-gray-300 bg-white px-[6px] py-[3px] shadow-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] font-medium text-gray-500">预售</span>
                          <span className="font-mono text-[11px] font-bold leading-none text-black">{stockData.presale}</span>
                        </div>
                        <span className="rounded-[2px] bg-gray-100 px-1 py-0.5 text-[8px] font-medium leading-none text-gray-500">3-7天发货</span>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Price Section */}
              {mode === 'cart' ? (
                // 购物车模式：单价 × 数量 = 小计
                <div className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-2 border border-gray-200">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">单价</span>
                      <span className="font-mono font-bold text-black">¥{priceData.bulkPrice}</span>
                      <span className="text-gray-400">×</span>
                      <span className="text-gray-600">数量</span>
                      <span className="font-black text-black">{cartQuantity || 1}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-600">=</span>
                      <span className="font-mono font-black text-black text-sm">¥{((priceData.bulkPrice || 0) * (cartQuantity || 1)).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ) : product.productType === 'cross-border' ? (
                // 跨境电商：预采购+代销CPS双模式对比
                <div className="flex items-end justify-between px-0.5 gap-1">
                  {/* 左列：囤货模式（推荐） */}
                  {priceData.bulkPrice != null && (
                    <div className="flex flex-col items-start gap-0.5">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">进货价</span>
                        {priceData.bulkProfit != null && priceData.retail != null && priceData.retail > 0 && (
                          <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none tracking-tighter">
                            {Math.round((priceData.bulkProfit / priceData.retail) * 100)}%
                          </span>
                        )}
                      </div>
                      <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{priceData.bulkPrice}</span>
                    </div>
                  )}

                  {/* 新增列：代发价格 */}
                  {priceData.dropshipPrice != null && (
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">代发价</span>
                        {priceData.dropshipProfit != null && priceData.retail != null && priceData.retail > 0 && (
                          <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none tracking-tighter">
                            {Math.round((priceData.dropshipProfit / priceData.retail) * 100)}%
                          </span>
                        )}
                      </div>
                      <span className="text-[14px] font-bold text-black leading-none font-mono">¥{priceData.dropshipPrice}</span>
                    </div>
                  )}

                  {/* 中列：CPS代发模式 */}
                  {priceData.commission != null && priceData.commission > 0 && (
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">CPS佣金</span>
                        {priceData.commissionRate != null && (
                          <span className="text-[7px] font-black bg-black text-[#CCFF00] px-1 py-0.5 rounded-[2px] leading-none">{priceData.commissionRate}%</span>
                        )}
                      </div>
                      <span className="text-[14px] font-bold text-black leading-none font-mono">¥{priceData.commission}</span>
                    </div>
                  )}

                  {/* 右列：成交价 */}
                  {priceData.retail != null && (
                    <div className="flex flex-col items-center gap-0.5">
                      <span className="text-[9px] text-gray-600 leading-none scale-90 mx-[0px] my-[4px] font-bold whitespace-nowrap">成交价</span>
                      <span className="text-[12px] font-bold text-gray-600 leading-none font-mono">¥{priceData.retail}</span>
                    </div>
                  )}
                </div>
              ) : product.productType === 'cps' ? (
                // CPS产品：显示佣金和佣金率（黄绿黑配色）
                <div className="flex items-end justify-between px-0.5 gap-1">
                  <div className="flex flex-col items-start gap-0.5">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">推广佣金</span>
                      <span className="text-[8px] font-black text-[#CCFF00] bg-black px-1 py-[3px] rounded-[2px] leading-none flex items-center shadow-sm">
                        <Sparkles className="w-2 h-2 mr-0.5" />
                        {priceData.commissionRate?.toFixed(0)}%
                      </span>
                    </div>
                    <span className="font-black text-black leading-none font-mono text-[16px] tracking-tight">¥{priceData.commission}</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-[10px] text-black leading-none scale-90 font-bold mx-[0px] my-[4px]">商品价</span>
                    <span className="text-[14px] font-bold text-black leading-none font-mono">¥{priceData.retail}</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <div className="px-1.5 py-0.5 rounded bg-[#CCFF00] mb-0.5 border border-black/10">
                      <span className="text-[8px] font-bold text-black leading-none">零成本</span>
                    </div>
                    <span className="text-[14px] font-bold text-gray-800 leading-none font-mono">¥0</span>
                  </div>
                </div>
              ) : (
                // 普通商品：统一的4价格体系（条件渲染）
                <div
                  className="grid items-end gap-1 px-0.5"
                  style={{ gridTemplateColumns: `repeat(${visiblePriceCount}, minmax(0, 1fr))` }}
                >
                  {/* 左列：囤货批发进货价 - 条件渲染 */}
                  {priceData.bulkPrice != null && (
                    <div className="flex min-w-0 flex-col items-start gap-0.5">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">进货价</span>
                        {mode === 'audit' && (
                          <span className="text-[8px] font-black text-[#CCFF00] bg-black px-1 py-[3px] rounded-[2px] leading-none flex items-center shadow-sm">
                            <TrendingUp className="w-2 h-2 mr-0.5" />
                            {margin}%
                          </span>
                        )}
                        {priceData.bulkProfit != null && priceData.retail != null && priceData.retail > 0 && (
                          <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none tracking-tighter">
                            {Math.round((priceData.bulkProfit / priceData.retail) * 100)}%
                          </span>
                        )}
                      </div>
                      <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{priceData.bulkPrice}</span>
                    </div>
                  )}

                  {/* 中左列：代发价格 - 条件渲染 */}
                  {priceData.dropshipPrice != null && (
                    <div className="flex min-w-0 flex-col items-center gap-0.5">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">代发价</span>
                        {priceData.dropshipProfit != null && priceData.retail != null && priceData.retail > 0 && (
                          <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none tracking-tighter">
                            {Math.round((priceData.dropshipProfit / priceData.retail) * 100)}%
                          </span>
                        )}
                      </div>
                      <span className="text-[14px] font-bold text-black leading-none font-mono">¥{priceData.dropshipPrice}</span>
                    </div>
                  )}

                  {/* 中右列：CPS佣金 - 条件渲染 */}
                  {priceData.commission != null && priceData.commission > 0 && (
                    <div className="flex min-w-0 flex-col items-center gap-0.5">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">CPS佣金</span>
                        {priceData.commissionRate != null && (
                          <span className="text-[7px] font-black bg-black text-[#CCFF00] px-1 py-0.5 rounded-[2px] leading-none">{priceData.commissionRate}%</span>
                        )}
                      </div>
                      <span className="text-[14px] font-bold text-black leading-none font-mono">¥{priceData.commission}</span>
                    </div>
                  )}

                  {/* 右列：成交价 - 条件渲染 */}
                  {priceData.retail != null && (
                    <div className="flex min-w-0 flex-col items-end gap-0.5">
                      <span className="text-[9px] text-gray-600 leading-none scale-90 mx-[0px] my-[4px] font-bold whitespace-nowrap">成交价</span>
                      <span className="text-[12px] font-bold text-gray-600 leading-none font-mono">¥{priceData.retail}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              {mode === 'cart' ? (
                // 购物车模式：[- 数量 +] [加入收藏] [删除]
                <div className="flex items-center gap-2 mt-2">
                  {/* 数量调整器 */}
                  <div className="flex items-center gap-1 bg-gray-50 rounded-lg border border-gray-200 p-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateQuantity?.(product.id, -1);
                      }}
                      className="w-6 h-6 bg-white rounded flex items-center justify-center text-gray-700 hover:bg-gray-100 active:scale-95 transition-all border border-gray-200"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-10 text-center text-xs font-black text-black">
                      {cartQuantity || 1}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateQuantity?.(product.id, 1);
                      }}
                      className="w-6 h-6 bg-white rounded flex items-center justify-center text-gray-700 hover:bg-gray-100 active:scale-95 transition-all border border-gray-200"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* 加入收藏按钮 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFavorite();
                    }}
                    className="flex-1 h-8 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold hover:bg-gray-100 active:scale-95 transition-all flex items-center justify-center gap-1"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                  </button>

                  {/* 删除按钮 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFromCart?.(product.id);
                    }}
                    className="h-8 px-3 bg-red-500/10 text-red-600 rounded-lg text-xs font-bold border border-red-500/20 hover:bg-red-500/20 active:scale-95 transition-all flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : mode === 'order' ? (
                // 订单模式：订单信 + 操作按钮
                <div className="space-y-2 mt-1">
                  {/* 订单数量和金额 */}
                  <div className="bg-gradient-to-r from-[#CCFF00]/10 to-transparent rounded-lg p-2 border border-[#CCFF00]/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600 font-medium">订单数量</span>
                      <span className="text-sm font-black text-black">{orderQuantity || 10} 件</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 font-medium">订单金额</span>
                      <span className="text-sm font-black text-black">¥{((orderQuantity || 10) * priceData.cost).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  {/* 订单号 */}
                  {orderNumber && (
                    <div className="flex items-center gap-1 text-[10px] text-gray-500">
                      <span>订单号:</span>
                      <span className="font-mono font-bold text-gray-700">{orderNumber}</span>
                    </div>
                  )}
                  
                  {/* 操作按钮 */}
                  <div className="grid grid-cols-2 gap-2">
                    {orderStatus === 'shipped' || orderStatus === 'delivered' ? (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // 查看物流
                          }}
                          className="h-7 flex items-center justify-center bg-white border border-gray-200 rounded-[4px] text-[10px] font-bold text-gray-600 hover:text-black hover:border-black hover:bg-gray-50 active:scale-95 transition-all gap-1"
                        >
                          <Truck className="w-3 h-3" />
                          查看物流
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewOrderDetail?.(product.id);
                          }}
                          className="h-7 bg-black text-[#CCFF00] text-[10px] font-bold rounded-[4px] flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all hover:bg-gray-800"
                        >
                          <FileText className="w-3 h-3" />
                          订单详情
                        </button>
                      </>
                    ) : orderStatus === 'completed' ? (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // 再次购买
                          }}
                          className="h-7 flex items-center justify-center bg-white border border-gray-200 rounded-[4px] text-[10px] font-bold text-gray-600 hover:text-black hover:border-black hover:bg-gray-50 active:scale-95 transition-all gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          再次购买
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewOrderDetail?.(product.id);
                          }}
                          className="h-7 bg-black text-[#CCFF00] text-[10px] font-bold rounded-[4px] flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all hover:bg-gray-800"
                        >
                          <FileText className="w-3 h-3" />
                          订单详情
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewOrderDetail?.(product.id);
                        }}
                        className="col-span-2 h-7 bg-black text-[#CCFF00] text-[10px] font-bold rounded-[4px] flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all hover:bg-gray-800"
                      >
                        <FileText className="w-3 h-3" />
                        查看订单详情
                      </button>
                    )}
                  </div>
                </div>
              ) : mode === 'audit' ? (
                !isBatchMode && (
                  <div className="mt-1">
                    <button 
                      onClick={(e) => { 
                        e.stopPropagation();
                        onNavigate?.('product-audit-detail', { 
                          productId: product.id,
                          productData: product 
                        });
                      }}
                      className="w-full h-8 bg-black text-[#CCFF00] text-[11px] font-bold rounded-[6px] flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all hover:bg-gray-800 leading-none relative overflow-hidden group/main"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>去审核</span>
                    </button>
                  </div>
                )
              ) : mode === 'purchased' ? (
                // 已采购模式：价格信息 + 操作按钮
                purchasedProps && (
                  <div className="space-y-2 mt-1">
                    
                    {/* 操作按钮组 */}
                    {/* 三个按钮一行 */}
                      {/* 三个按钮一行显示 */}
                      <div className="flex gap-2">
                        {/* 左侧：购物车+补货按钮组 */}
                        <div className="flex-1 flex h-7 rounded-[4px] overflow-hidden shadow-sm">
                          {/* +购物车 - 黄绿色 */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart();
                            }}
                            className="flex-[1] flex items-center justify-center bg-[#CCFF00] text-black hover:bg-[#b8e600] active:scale-95 transition-all"
                            title="加入购物车"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <ShoppingCart className="w-3.5 h-3.5" />
                          </button>

                          {/* 补货 - 黑底黄绿字 */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickSelect();
                            }}
                            className="flex-[2] flex items-center justify-center text-[#CCFF00] bg-black hover:bg-gray-800 active:scale-95 transition-all gap-1"
                            title="立即补货"
                          >
                            <Zap className="w-3.5 h-3.5 fill-current stroke-[0.5]" />
                            <span className="text-[11px] font-black">
                              {getInventoryStatus(purchasedProps.myStock) === 'danger' ? '⚠️ 立即补货' : '立即补货'}
                            </span>
                          </button>
                        </div>

                        {/* 右侧：上架/下架按钮 */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (purchasedProps.onShelf) purchasedProps.onToggleShelf?.();
                            else purchasedProps.onListingConfig?.();
                          }}
                          className={`flex-shrink-0 h-7 px-3 flex items-center justify-center rounded-[4px] text-[11px] font-bold transition-all active:scale-95 gap-1 shadow-sm ${
                            purchasedProps.onShelf
                              ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                              : 'bg-black text-[#CCFF00] hover:bg-gray-800'
                          }`}
                        >
                          {purchasedProps.onShelf ? (
                            <>
                              <XCircle className="w-3.5 h-3.5" />
                              下架
                            </>
                          ) : (
                            <>
                              <Settings className="w-3.5 h-3.5" />
                              上架配置
                            </>
                          )}
                        </button>
                      </div>
                  </div>
                )
              ) : workflowStage === 'supply-preselection' ? (
                product.flowStatus === '已加入选品中心' ? (
                  <div className="flex h-8 w-full items-center justify-center rounded-[4px] border border-[#CCFF00]/60 bg-[#F6FFE3] text-[11px] font-semibold text-[#507300]">
                    已加入选品中心
                  </div>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickSelect?.(product.id);
                    }}
                    className="h-8 w-full rounded-[4px] bg-black text-[11px] font-black text-[#CCFF00] shadow-sm transition-all hover:bg-gray-800 active:scale-[0.98]"
                  >
                    加入选品中心
                  </button>
                )
              ) : workflowStage === 'platform-selection' ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickSelect?.(product.id);
                  }}
                  className="h-8 w-full rounded-[4px] bg-black text-[11px] font-black text-[#CCFF00] shadow-sm transition-all hover:bg-gray-800 active:scale-[0.98]"
                >
                  进入进货采购
                </button>
              ) : !hideActions ? (
                <div className="flex gap-2">
                  {/* 分享按钮 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare();
                    }}
                    className="h-7 w-7 flex items-center justify-center bg-white rounded-[4px] active:scale-95 transition-all border border-gray-200 text-gray-600 hover:text-black hover:border-black hover:bg-gray-100 group/share"
                    title="分享商品"
                  >
                    <Send className="w-3.5 h-3.5 group-hover/share:scale-110 transition-transform" />
                  </button>

                  {/* 收藏按钮 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFavorite();
                    }}
                    className={`h-7 w-7 flex items-center justify-center bg-white rounded-[4px] active:scale-95 transition-all group/fav ${
                      isFavorited
                        ? 'border border-black text-[#CCFF00]'
                        : 'border border-gray-200 text-gray-600 hover:text-black hover:border-black hover:bg-gray-100'
                    }`}
                    title={isFavorited ? '取消收藏' : '加入收藏夹'}
                  >
                    <Heart className={`w-3.5 h-3.5 transition-transform ${isFavorited ? 'fill-[#CCFF00] stroke-black stroke-[1.5]' : 'group-hover/fav:scale-110'}`} />
                  </button>

                  {/* 三按钮布局：+清单 | [+车|进货] - 根据授权状态动态调整 */}
                  <div className="flex-1 flex gap-1 h-7">
                    {/* 按钮1：+清单（加入待上架/待开卖） - 所有状态都显示 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToList?.(product.id);
                      }}
                      className={`flex-[0.8] flex items-center justify-center rounded-[4px] active:scale-95 transition-all shadow-md ${
                        isInList ? 'bg-[#CCFF00]/30' : 'bg-white'
                      }`}
                      title={mode === 'supply' ? '加入待上架清单' : '加入待开卖清单'}
                    >
                      <Plus className={`w-3.5 h-3.5 ${isInList ? 'text-black' : 'text-gray-400'}`} />
                      <ClipboardList className={`w-3.5 h-3.5 stroke-[1.5] ${isInList ? 'text-black fill-[#CCFF00]' : 'text-gray-400'}`} />
                    </button>

                    {/* CPS-only 商品：平台端 → 显示「上架配置」；渠道端 → 显示「推广赚佣」 */}
                    {isPureCps && !isAuthBlocked && (
                      isPlatformRole ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openListingPanel(
                              authStatus?.type === 'need_cps_config' ? 'cps'
                                : authStatus?.type === 'need_channel' ? 'channels'
                                : 'cps'
                            );
                          }}
                          className="flex-1 flex h-7 items-center justify-center gap-1 rounded-[4px] bg-black text-[11px] font-black text-[#CCFF00] shadow-sm active:scale-95"
                          title={authStatus?.type === 'on_sale' || authStatus?.type === 'on_shelf' ? '更新上架配置' : '配置上架信息'}
                        >
                          <Settings className="h-3.5 w-3.5" />
                          {authStatus?.type === 'on_sale' || authStatus?.type === 'on_shelf' ? '更新上架' : '上架配置'}
                        </button>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCpsPromotion();
                          }}
                          className="flex-1 flex h-7 items-center justify-center gap-1 rounded-[4px] bg-black text-[11px] font-black text-[#CCFF00] shadow-sm active:scale-95"
                          title="推广赚佣"
                        >
                          <Megaphone className="h-3.5 w-3.5" />
                          推广赚佣
                        </button>
                      )
                    )}
                    {isHybridRoute && !isAuthBlocked && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isPlatformRole && authStatus && authStatus.actionable
                            && (authStatus.type === 'need_cps_config' || authStatus.type === 'need_channel'
                                || authStatus.type === 'need_auth' || authStatus.type === 'on_pending')) {
                            openListingPanel(
                              authStatus.type === 'need_cps_config' ? 'cps'
                                : authStatus.type === 'need_channel' ? 'channels'
                                : 'supply'
                            );
                          } else if (!isPlatformRole) {
                            setIsProductRouteChoiceOpen(true);
                          } else {
                            handleQuickSelect('stock');
                          }
                        }}
                        className="flex-1 flex h-7 items-center justify-center gap-1 rounded-[4px] bg-black text-[11px] font-black text-[#CCFF00] shadow-sm active:scale-95"
                        title={
                          isPlatformRole
                            ? (mode === 'purchased' || authStatus?.type === 'on_shelf' || authStatus?.type === 'on_sale'
                                ? '继续补货（平台批发采购）'
                                : authStatus?.actionable ? `${authStatus.action} / 立即经营` : '立即经营')
                            : '立即经营'
                        }
                      >
                        {isPlatformRole && (mode === 'purchased' || authStatus?.type === 'on_shelf' || authStatus?.type === 'on_sale') ? (
                          <><Package className="h-3.5 w-3.5" />补货</>
                        ) : isPlatformRole && authStatus?.actionable ? (
                          <><Settings className="h-3.5 w-3.5" />{authStatus.action}</>
                        ) : (
                          <><Zap className="h-3.5 w-3.5" />立即经营</>
                        )}
                      </button>
                    )}
	                    {!hasCps && !isAuthBlocked && (
	                      <div className="flex-[2] flex h-7 rounded-[4px] overflow-hidden shadow-sm">
                        {/* +购物车 - 黄绿色 */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart();
                          }}
                          className="flex-[1] flex items-center justify-center bg-[#CCFF00] text-black hover:bg-[#b8e600] active:scale-95 transition-all"
                          title="加入进货车"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>

	                        {/* 立即经营 - 单一路径商品直接进入对应配置 */}
	                        <button
	                          onClick={(e) => {
	                            e.stopPropagation();
	                            handleQuickSelect('stock');
	                          }}
	                          className="flex-[2] flex items-center justify-center hover:bg-gray-800 active:scale-95 transition-all bg-black text-[#CCFF00]"
	                          title="立即经营"
	                        >
	                          <span className="text-[11px] font-black">
                            {authStatus && authStatus.type === 'on_shelf'
                              ? '已上架'
                              : authStatus && authStatus.type === 'on_sale'
                              ? '已开卖'
                              : '立即经营'
                            }
	                          </span>
	                        </button>

                      </div>
	                    )}
	                    {isAuthBlocked && authUi && (
	                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isPlatformRole && isWechatCpsProduct(product) && !hasValidWechatCpsAccount()) {
                            toast.info('请先绑定微信小店 CPS 的 MCN / 团长账号');
                            onNavigate?.('platform_config', { returnTo: 'purchase', productData: product, focus: 'cps' });
                            return;
                          }
                          // 根据认证类型把焦点跳到对应用户最关心的区块
	                          switch (authStatus?.type) {
	                            case 'need_cps_config':
	                              openListingPanel('cps');
	                              break;
	                            case 'need_channel':
	                              openListingPanel('channels');
	                              break;
	                            case 'on_pending':
	                            case 'need_auth':
	                            default:
	                              openListingPanel('supply');
	                          }
	                          // 保留回调让父级可以埋点
	                          onAuthAction?.(product, authUi.action);
	                        }}
	                        className="flex-[2] h-7 rounded-[4px] bg-black text-[#CCFF00] text-[11px] font-black shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1"
	                        title={authUi.hint || authUi.action}
	                      >
	                        {getAuthIcon(authUi.icon)}
                        <span>{isPlatformRole && isWechatCpsProduct(product) && !hasValidWechatCpsAccount() ? '绑定 CPS 账号' : authUi.action}</span>
	                      </button>
	                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Below Price Content - Full Width Slot */}
        {belowPriceContent && (
          <div className="px-2 pb-2">
            {belowPriceContent}
          </div>
        )}
      </div>

      {/* Expanded Details Section - 购物车模式和隐藏操作模式隐藏 */}
      {mode !== 'cart' && !hideActions && (
      <details className="group border-t border-gray-100 bg-gray-50/50">
        <summary className="flex items-center justify-center py-2.5 text-[10px] text-gray-400 font-bold cursor-pointer list-none hover:text-black hover:bg-gray-50 transition-colors select-none gap-1">
          <span>{mode === 'purchased' ? '查看采购记录' : '查看数据分析详情'}</span>
          {mode === 'purchased' && purchasedProps?.ordersCount && purchasedProps.ordersCount > 0 && (
            <span className="ml-1 px-1.5 py-0.5 bg-[#CCFF00] text-black text-[9px] font-black rounded">
              {purchasedProps.ordersCount}
            </span>
          )}
          <ChevronDown className="w-3 h-3 group-open:rotate-180 transition-transform" />
        </summary>
        
        <div className="px-3 pb-3 pt-0">
          {mode === 'purchased' && purchasedProps?.procurementRecords ? (
            /* 采购记录列表 */
            <>
              {purchasedProps.procurementRecords.length > 0 ? (
                <>
                  {/* 滚动容器 - 展开全部时添加最大高度和滚动 */}
                  <div className={`space-y-1.5 ${showAllRecords ? 'max-h-[400px] overflow-y-auto pr-1' : ''}`}>
                    {purchasedProps.procurementRecords
                      .slice(0, showAllRecords ? purchasedProps.procurementRecords.length : 3)
                      .map((record, index) => (
                  <div
                      key={record.id}
                      onClick={() => {
                        if (purchasedProps?.onViewOrderDetail) {
                          purchasedProps.onViewOrderDetail(record);
                        }
                      }}
                      className="bg-white p-2.5 rounded-lg border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer active:scale-[0.98]"
                    >
                    <div className="flex flex-col gap-1">
                      {/* 第一行：订单号 + 状态 + 订单类型 */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-mono font-bold text-black">
                            {record.id}
                          </span>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                            record.status === 'arrived' ? 'bg-[#CCFF00] text-black' :
                            record.status === 'in_transit' ? 'bg-black text-[#CCFF00]' :
                            record.status === 'confirmed' ? 'bg-gray-100 text-gray-700' :
                            record.status === 'cancelled' ? 'bg-gray-100 text-gray-400' :
                            'bg-orange-50 text-orange-600'
                          }`}>
                            {record.status === 'arrived' ? '已到货' :
                             record.status === 'in_transit' ? '运输中' :
                             record.status === 'confirmed' ? '已确认' :
                             record.status === 'cancelled' ? '已取消' : '待确认'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-[8px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 font-bold">
                            {record.orderType === 'procurement' ? '进货订单' :
                             record.orderType === 'agent' ? '渠道订单' : '客户订单'}
                          </span>
                          <ChevronDown className="w-3 h-3 text-gray-400 -rotate-90 flex-shrink-0" />
                        </div>
                      </div>

                      {/* 第二行：时间 + 数量单价 | 收货信息 + 总金额 */}
                      <div className="flex items-end justify-between">
                        <div className="flex items-center gap-1.5 text-[9px] text-gray-500">
                          <span>{record.date}</span>
                          <span>•</span>
                          <span>{record.quantity}件 × ¥{record.unitPrice}</span>
                        </div>
                        <div className="flex flex-col items-end gap-0.5">
                          {/* 收货地址信息 */}
                          <div className="flex items-center gap-1 text-[8px]">
                            <span className="text-gray-500">
                              {record.addressType === 'cloud' ? '云仓' :
                               record.addressType === 'physical' ? '实体仓' :
                               record.addressType === 'agent' ? '渠道商' : '客户'}:
                            </span>
                            <span className="text-gray-700 font-medium truncate max-w-[100px]">
                              {record.recipientName}
                            </span>
                          </div>
                          {/* 到货日期 */}
                          {(() => {
                            if (!record.arrivalDate) return null;

                            if (record.status === 'arrived') {
                              return (
                                <span className="text-[8px] text-green-600 font-medium">
                                  已到货 {record.arrivalDate.slice(5)}
                                </span>
                              );
                            }

                            if (record.status === 'in_transit') {
                              return (
                                <span className="text-[8px] text-blue-600 font-medium">
                                  预计 {record.arrivalDate.slice(5)}
                                </span>
                              );
                            }

                            return null;
                          })()}
                          <span className="text-[12px] font-bold font-mono text-black">
                            ¥{record.totalCost.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                    ))}
                  </div>

                  {/* 查看全部按钮 - 超过3条记录时显示 */}
                  {purchasedProps.procurementRecords.length > 3 && (
                    <button
                      onClick={() => setShowAllRecords(!showAllRecords)}
                      className="w-full mt-2 py-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl text-[10px] font-bold text-gray-600 transition-colors flex items-center justify-center gap-1"
                    >
                      {showAllRecords ? (
                        <>
                          <ChevronDown className="w-3 h-3 rotate-180" />
                          <span>收起记录</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3 h-3" />
                          <span>查看全部 {purchasedProps.procurementRecords.length} 条记录</span>
                        </>
                      )}
                    </button>
                  )}
                </>
              ) : (
                <div className="bg-gray-50 p-6 rounded-xl text-center">
                  <Package className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <div className="text-[10px] text-gray-400">暂无采购记录</div>
                </div>
              )}
            </>
          ) : (
            /* 原数据分析内容 */
            <div className="space-y-3">
              {/* Analysis Card */}
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <h4 className="font-bold text-[10px] mb-2.5 flex items-center gap-1.5 px-1">
                  <DollarSign className="w-3 h-3 text-gray-500" />
                  收益与政策分析
                </h4>
              
              <div className="space-y-3">
                {/* Row 1: Tiers & Policy */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Tiers */}
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="text-[9px] font-bold text-gray-500 mb-2 flex items-center gap-1">
                      <Layers className="w-2.5 h-2.5" /> 建议阶梯价
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { l: '1-9件', p: priceData.cost },
                        { l: '10-49', p: (priceData.cost * 0.95).toFixed(0) },
                        { l: '50+', p: (priceData.cost * 0.9).toFixed(0) }
                      ].map((t, i) => (
                        <div key={i} className="flex flex-col items-center justify-center bg-white py-1.5 rounded border border-gray-100 shadow-sm">
                          <span className="text-[8px] text-gray-400 scale-90 mb-0.5">{t.l}</span>
                          <span className="font-mono font-bold text-black text-[10px] leading-none">¥{t.p}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Policy */}
                  <div className="bg-gray-50 rounded-lg p-2">
                    <div className="text-[9px] font-bold text-gray-500 mb-2 flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5" /> 营销政策
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 align-content-start pt-0.5">
                      {['首单-10', '满500送50', '会员9折', '破损包赔'].map((tag, t) => (
                        <span key={t} className="text-[9px] font-bold text-gray-700 flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-[#CCFF00] ring-1 ring-inset ring-black/20"></span>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Row 2: Price Comparison */}
                <div>
                  <div className="text-[9px] font-bold text-gray-500 mb-1.5 flex items-center gap-1">
                    <TrendingUp className="w-2.5 h-2.5" /> 全网官方比价
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-gray-50 p-1.5 rounded-lg text-center border border-gray-100 relative overflow-hidden">
                      <div className="text-[8px] text-gray-400 mb-0.5">天猫旗舰店</div>
                      <div className="font-mono font-bold text-gray-900 text-xs">¥{priceData.retail || (priceData.cost * 1.5).toFixed(0)}</div>
                    </div>
                    <div className="bg-gray-50 p-1.5 rounded-lg text-center border border-gray-100 relative overflow-hidden">
                      <div className="text-[8px] text-gray-400 mb-0.5">京东自营</div>
                      <div className="font-mono font-bold text-gray-900 text-xs">¥{(priceData.retail || priceData.cost * 1.5) + 20}</div>
                    </div>
                    <div className="bg-gray-50 p-1.5 rounded-lg text-center border border-gray-100 relative overflow-hidden">
                      <div className="text-[8px] text-gray-400 mb-0.5">抖音商城</div>
                      <div className="font-mono font-bold text-gray-900 text-xs">¥{(priceData.retail || priceData.cost * 1.5) - 10}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Score Dimensions - Optimized Horizontal Scroll */}
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-3 px-3 scrollbar-hide">
              {/* Box 1: Basic Info */}
              <div className="min-w-[160px] bg-white rounded-lg p-2.5 border border-gray-200 shadow-sm relative overflow-hidden shrink-0">
                <div className="absolute top-0 right-0 w-8 h-8 bg-[linear-gradient(135deg,transparent_50%,#CCFF00_50%)] opacity-20"></div>
                <div className="flex items-center justify-between mb-2 relative z-10">
                  <div className="font-bold text-[10px] text-black flex items-center gap-1.5">
                    <Package className="w-3 h-3" />
                    基础信息
                  </div>
                  <span className="text-[8px] px-1 py-0.5 bg-black text-[#CCFF00] font-medium rounded-[2px] font-mono">30%</span>
                </div>
                <div className="grid grid-cols-4 gap-1 relative z-10">
                  {[
                    { label: '基础', score: 98 },
                    { label: '主图', score: 95 },
                    { label: '详情', score: 95 },
                    { label: 'SKU', score: 95 }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center justify-center w-full">
                      <span className="text-[8px] text-gray-400 scale-75 whitespace-nowrap origin-center">{item.label}</span>
                      <span className="text-[10px] font-bold font-mono text-black leading-none mb-0.5">{item.score}</span>
                      <div className="w-full h-0.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-black" style={{ width: `${item.score}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box 2: Strategy */}
              <div className="min-w-[160px] bg-white rounded-lg p-2.5 border border-gray-200 shadow-sm relative overflow-hidden shrink-0">
                <div className="absolute top-0 right-0 w-8 h-8 bg-[linear-gradient(135deg,transparent_50%,#CCFF00_50%)] opacity-20"></div>
                <div className="flex items-center justify-between mb-2 relative z-10">
                  <div className="font-bold text-[10px] text-black flex items-center gap-1.5">
                    <Target className="w-3 h-3" />
                    策略定价
                  </div>
                  <span className="text-[8px] px-1 py-0.5 bg-black text-[#CCFF00] font-medium rounded-[2px] font-mono">30%</span>
                </div>
                <div className="grid grid-cols-4 gap-1 relative z-10">
                  {[
                    { label: '定价', score: 98 },
                    { label: '利润', score: 95 },
                    { label: '竞品', score: 92 },
                    { label: '控价', score: 96 }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center justify-center w-full">
                      <span className="text-[8px] text-gray-400 scale-75 whitespace-nowrap origin-center">{item.label}</span>
                      <span className="text-[10px] font-bold font-mono text-black leading-none mb-0.5">{item.score}</span>
                      <div className="w-full h-0.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-black" style={{ width: `${item.score}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box 3: Materials */}
              <div className="min-w-[160px] bg-white rounded-lg p-2.5 border border-gray-200 shadow-sm relative overflow-hidden shrink-0">
                <div className="absolute top-0 right-0 w-8 h-8 bg-[linear-gradient(135deg,transparent_50%,#CCFF00_50%)] opacity-20"></div>
                <div className="flex items-center justify-between mb-2 relative z-10">
                  <div className="font-bold text-[10px] text-black flex items-center gap-1.5">
                    <Share2 className="w-3 h-3" />
                    推广素材
                  </div>
                  <span className="text-[8px] px-1 py-0.5 bg-black text-[#CCFF00] font-medium rounded-[2px] font-mono">20%</span>
                </div>
                <div className="grid grid-cols-4 gap-1 relative z-10">
                  {[
                    { label: '朋友圈', score: 90 },
                    { label: '社群', score: 95 },
                    { label: '视频', score: 98 },
                    { label: '直播', score: 92 }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center justify-center w-full">
                      <span className="text-[8px] text-gray-400 scale-75 whitespace-nowrap origin-center">{item.label}</span>
                      <span className="text-[10px] font-bold font-mono text-black leading-none mb-0.5">{item.score}</span>
                      <div className="w-full h-0.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-black" style={{ width: `${item.score}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box 4: Fulfillment */}
              <div className="min-w-[160px] bg-white rounded-lg p-2.5 border border-gray-200 shadow-sm relative overflow-hidden shrink-0">
                <div className="absolute top-0 right-0 w-8 h-8 bg-[linear-gradient(135deg,transparent_50%,#CCFF00_50%)] opacity-20"></div>
                <div className="flex items-center justify-between mb-2 relative z-10">
                  <div className="font-bold text-[10px] text-black flex items-center gap-1.5">
                    <Zap className="w-3 h-3" />
                    履约服务
                  </div>
                  <span className="text-[8px] px-1 py-0.5 bg-black text-[#CCFF00] font-medium rounded-[2px] font-mono">20%</span>
                </div>
                <div className="grid grid-cols-4 gap-1 relative z-10">
                  {[
                    { label: '发货', score: 98 },
                    { label: '库存', score: 95 },
                    { label: '售后', score: 99 },
                    { label: '响应', score: 96 }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center justify-center w-full">
                      <span className="text-[8px] text-gray-400 scale-75 whitespace-nowrap origin-center">{item.label}</span>
                      <span className="text-[10px] font-bold font-mono text-black leading-none mb-0.5">{item.score}</span>
                      <div className="w-full h-0.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-black" style={{ width: `${item.score}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </details>
      )}

      {/* Add to List Dialog */}
      <AddToListDialog
        open={isAddToListDialogOpen}
        onClose={handleAddToListClose}
        product={{
          id: product.id,
          name: product.name,
          image: product.image,
          stock: stockData.stock,
          sourceOriginalPrice: priceData.cost,
          type: product.type || 'physical'
        }}
      />

      {/* Quick Select Dialog */}
      <QuickSelectDialog
        open={isQuickSelectDialogOpen}
        onClose={handleQuickSelectClose}
        initialIntent={purchaseIntent}
        onCpsPromotion={() => {
          handleQuickSelectClose();
          // 平台身份：平台不做 CPS 推广，QSD 里点击 推广 CPS → 直接打开上架配置面板 CPS 区
          if (isPlatformRole) {
            openListingPanel('cps');
          } else {
            handleCpsPromotion();
          }
        }}
        isPlatform={role === 'platform'}
        product={{
          id: product.id,
          name: product.name,
          image: product.image,
          stock: stockData.stock,
          sourceOriginalPrice: priceData.cost,
          promotionPrice: priceData.retail,
          type: product.type || 'physical',
          // 添加完整的产品信息字段
          sku: product.sku,
          supplier: product.supplier,
          supplierAvatar: product.supplierAvatar,
          supplierWechat: product.supplierWechat,
          sourceMode: product.sourceMode,
          productCategory: product.productCategory,
          productType: product.productType,
          orderChannel: product.orderChannel,
          tags: product.tags,
          inStock: product.inStock,
          outStock: product.outStock,
          supplyMethods: product.supplyMethods,
          cpsChannels: product.cpsChannels,
          officialChannels: product.officialChannels,
          marketStock: product.marketStock,
          presaleCount: product.presaleCount,
          category: product.category,
          canPromote: isHybridRoute,
          cpsCommission:
            product.supplyMethods?.cps?.commission ??
            product.cpsCommission ??
            product.commission ??
            priceData.commission,
          cpsRate:
            product.supplyMethods?.cps?.commissionRate ??
            product.cpsCommissionRate ??
            product.commissionRate ??
            priceData.commissionRate,
        }}
      />

      {/* CPS 推广 Dialog：平台身份是发布者不做渠道商推广 → 强制不挂载 */}
      {!isPlatformRole && (
        <CpsPromotionDialog
          open={isCpsPromotionDialogOpen}
          onClose={handleCpsPromotionClose}
          product={{
            id: product.id,
            name: product.name,
            image: product.image,
            sku: product.sku,
            sourceOriginalPrice: priceData.cost,
            promotionPrice: priceData.retail,
            cpsCommission:
              product.supplyMethods?.cps?.commission ??
              product.cpsCommission ??
              product.commission ??
              priceData.commission,
            cpsRate:
              product.supplyMethods?.cps?.commissionRate ??
              product.cpsCommissionRate ??
              product.commissionRate ??
              priceData.commissionRate,
            cpsChannels:
              product.cpsChannels ??
              (product.supplyMethods?.cps?.platform ? [product.supplyMethods.cps.platform] : []),
            projectId: product.projectId,
            projectName: product.projectName,
            cpsClassify: product.cpsClassify,
          }}
        />
      )}

      <ListingConfigPanel
        open={isListingPanelOpen}
        onClose={() => setIsListingPanelOpen(false)}
        focusTab={listingFocusTab}
        onSave={handleListingSave}
        product={{
          id: product.id,
          name: product.name,
          image: product.image,
          sku: product.sku,
          sourceOriginalPrice: priceData.cost,
          dropshipPrice: priceData.dropshipPrice,
          stockWholesalePrice: priceData.bulkPrice,
          promotionPrice: priceData.retail,
          cpsRate:
            product.supplyMethods?.cps?.commissionRate ??
            product.cpsCommissionRate ??
            product.commissionRate ??
            priceData.commissionRate,
          cpsCommission:
            product.supplyMethods?.cps?.commission ??
            product.cpsCommission ??
            product.commission ??
            priceData.commission,
          supplyMethods: [
            ...(priceData.bulkPrice != null ? ['stock' as const] : []),
            ...(priceData.dropshipPrice != null ? ['dropship' as const] : []),
            ...(hasCps ? ['cps' as const] : []),
          ],
          cpsChannels:
            product.cpsChannels ??
            (product.supplyMethods?.cps?.platform ? [product.supplyMethods.cps.platform] : []),
          officialChannels: product.officialChannels ?? product.orderChannel ? [product.orderChannel].filter(Boolean) : [],
          onShelf:
            authStatus?.type === 'on_shelf' || authStatus?.type === 'on_sale',
        }}
      />

      <ProductRouteChoiceDialog
        open={isProductRouteChoiceOpen}
        onClose={handleProductRouteChoiceClose}
        onStock={handleProductRouteChoicePurchase}
        onDropship={handleProductRouteChoiceDropship}
        onPromote={handleProductRouteChoicePromotion}
        supportsCps={hasCps}
        supportsDropship={Boolean(
          product.supplyMethods?.dropship?.enabled ||
          (Array.isArray(product.supplyMethods) && product.supplyMethods.some((method: string) => /代发|直发/.test(method))) ||
          (typeof product.supplyMethod === 'string' && /代发|直发/.test(product.supplyMethod))
        )}
        supportsStock={Boolean(
          product.supplyMethods?.wholesale?.enabled ||
          (Array.isArray(product.supplyMethods) && product.supplyMethods.some((method: string) => /批|囤货|进货/.test(method))) ||
          (typeof product.supplyMethod === 'string' && /批|囤货|进货/.test(product.supplyMethod))
        )}
        product={{ name: product.name, image: product.image }}
      />

      {/* Add to Cart Dialog */}
      <AddToCartDialog
        open={isAddToCartDialogOpen}
        onClose={handleAddToCartClose}
        product={{
          id: product.id,
          name: product.name,
          image: product.image,
          stock: stockData.stock,
          presaleStock: stockData.presale,
          sourceOriginalPrice: priceData.cost,
          type: product.type || 'physical',
          sku: product.sku,
          supplierAvatar: product.supplierAvatar,
          supplierWechat: product.supplierWechat,
          supplier: product.supplier,
          sourceMode: product.sourceMode,
          productCategory: product.productCategory,
          productType: product.productType,
          productFormat: product.productFormat || product.productForm,
          productPositioning: product.productPositioning || product.positioning || product.positioningType,
          category: product.category,
          orderChannel: product.orderChannel,
          tags: product.tags,
          inStock: product.inStock,
          outStock: product.outStock,
          supplyMethods: product.supplyMethods,
          supplyMethod: product.supplyMethod,
          cpsChannels: product.cpsChannels,
          officialChannels: product.officialChannels,
          marketStock: product.marketStock,
          presaleCount: product.presaleCount,
          // === 对齐 ProductCard 主卡参数（供 AddToCartDialog 显示 Top行/准入/资料/4指标/4价格列） ===
          aiScore: product.aiScore,
          completeness: product.completeness || product.completenessScore,
          sales: typeof rawTotalSales === 'string' ? numericTotalSales : rawTotalSales,
          salesLabel: totalSalesLabel,
          monthlySales,
          shareCount,
          conversionRate: String(conversionRate).replace(/%$/, ''),
          bulkPrice: priceData.bulkPrice,
          dropshipPrice: priceData.dropshipPrice,
          commission: priceData.commission,
          commissionRate: priceData.commissionRate,
          retailPrice: priceData.retail,
          bulkMargin: priceData.bulkMargin,
          dropshipMargin: priceData.dropshipMargin,
          listNo: product.listNo ?? 1,
          ecoTag: product.ecoTag ?? '生态',
          shelfDate: product.submitDate ?? product.shelfDate ?? '24年01月15日',
          statusBadge: product.statusBadge ?? product.operationalStatus ?? '',
        }}
      />

      {/* Product Share Dialog */}
      <ProductShareDialog
        open={isShareDialogOpen}
        onClose={handleShareClose}
        product={{
          id: product.id,
          name: product.name,
          image: product.image,
          sourceOriginalPrice: priceData.cost,
          officialChannels: product.officialChannels || [],
          projectId: product.projectId,
          projectName: product.projectName,
          cpsClassify: product.cpsClassify,
        }}
      />
      
      {/* 购物车促销提示条 - cart 模式专属 */}
      {mode === 'cart' && cartQuantity && promotionThreshold && (
        <div className={`border-t px-3 py-2 flex items-center gap-2 ${
          cartQuantity >= promotionThreshold
            ? 'bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-100'
            : 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-100'
        }`}>
          <Gift className={`w-3.5 h-3.5 ${cartQuantity >= promotionThreshold ? 'text-orange-600' : 'text-blue-600'}`} />
          <span className={`text-[10px] font-bold ${cartQuantity >= promotionThreshold ? 'text-orange-700' : 'text-blue-700'}`}>
            {cartQuantity >= promotionThreshold
              ? '🎉 已达到批发起订量，享受最优价格！'
              : `💡 再买 ${promotionThreshold - cartQuantity} 件享批发优惠价！`
            }
          </span>
        </div>
      )}
    </motion.div>
  );
}
