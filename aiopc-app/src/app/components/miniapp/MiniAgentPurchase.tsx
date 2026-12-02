// 渠道进货采购页面 - v3.0.0 项目化选品系统
import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { OrderPurchasePlan } from "./OrderPurchasePlan";
import { CompactListPager } from "./CompactListPager";
import {
  ChevronLeft,
  ShoppingCart,
  Package,
  Clock,
  TrendingUp,
  Filter,
  Search,
  Plus,
  Check,
  X,
  AlertCircle,
  Zap,
  DollarSign,
  Star,
  BarChart3,
  ChevronDown,
  Heart,
  ShoppingBag,
  Truck,
  Store,
  Tag,
  Minus,
  CheckCircle2,
  Box,
  Sparkles,
  ArrowUpDown,
  Layers,
  Grid,
  XCircle,
  History,
  MoreVertical,
  Flame,
  TrendingDown,
  BarChart2,
  Trash2,
  Play,
  Globe,
  Briefcase,
  CreditCard,
  Wallet,
  Info,
  HelpCircle,
  Home,
  Target,
  Share2,
  Lock,
  Link,
  Settings,
  ShieldCheck,
  ClipboardList,
} from "lucide-react";
import { ProductCard } from "./ProductCard";
import { PurchaseListTab } from "./PurchaseListTab";
import { MyOrdersTab } from "./MyOrdersTab";
import { ProjectSelector } from "./ProjectSelector";
import { ChannelSetupModal } from "./ChannelSetupModal";
import { ProductShareModal } from "./ProductShareModal";
import { CartBadgeProvider, useCartBadge } from "./CartBadgeContext";
import {
  generateCompleteProducts,
  type PurchaseProduct as GeneratedProduct,
} from "./productDataGenerator";
import {
  getAgentProjectStatus,
  channelConfig,
  projectMarketData,
  type PlatformOrderPurchaseIntent,
  type Project,
} from "./projectData";
import { FilterDrawer, type FilterState } from "./FilterDrawer";
import { SortMenu, type SortOption } from "./SortMenu";
import { AddToCartModal } from "./AddToCartModal";
import { AddToListModal } from "./AddToListModal";
import { CPSConfigModal } from "./CPSConfigModal";
import { AuthApplyModal } from "./AuthApplyModal";
import {
  getPlatformLogoStyle,
  getScaledSpriteLogoStyle,
} from "../../config/platformLogos";
import {
  hasValidWechatCpsAccount,
  isWechatCpsProduct,
} from "./cpsAccountBinding";

interface MiniAgentPurchaseProps {
  onBack: () => void;
  onNavigate?: (page: string, params?: any) => void;
  role?: "agent" | "supplier" | "platform";
  initialProjectId?: string | null;
  initialProductIds?: string[];
  initialProducts?: any[];
  publishedProductIds?: string[];
  platformOrderPurchaseIntent?: PlatformOrderPurchaseIntent | null;
  onPlatformOrderIntentConsumed?: () => void;
  onProcurementCreated?: (plan: PlatformOrderPurchaseIntent) => void;
  onProcurementCompleted?: (result: {
    sourceOrderId: string;
    sourceOrderAllocations?: ProcurementAllocation[];
    procurementMode: "stock";
    procurementOrderId: string;
    productId: string;
    productName: string;
    quantity: number;
    destinationType?: "cloud" | "physical" | "customer";
  }) => void;
  onProcurementProgress?: (result: {
    sourceOrderId: string;
    sourceOrderIds?: string[];
    sourceOrderAllocations?: ProcurementAllocation[];
    procurementOrderId: string;
    stage: "arrived";
  }) => void;
}

interface PurchaseProduct extends GeneratedProduct {}

type ProcurementAllocation = {
  sourceOrderId: string;
  productId?: string;
  supplierId?: string;
  quoteConfigId?: string;
  productName?: string;
  warehouse?: "cloud" | "physical";
  quantity: number;
  existingQuantity?: number;
  purchaseQuantity?: number;
  recipientName?: string;
  recipientPhone?: string;
  recipientCity?: string;
  recipientAddress?: string;
};

interface MyOrder {
  id: string;
  orderDate: string;
  totalAmount: number;
  itemCount: number;
  status: "pending" | "confirmed" | "shipping" | "completed";
  products: {
    name: string;
    quantity: number;
    price: number;
  }[];
}

type SupplyCategoryId = "wholesale" | "dropship" | "cps";
type SupplyCategoryFilter = "all" | SupplyCategoryId;

const supplyCategoryMethodMap: Record<string, string[]> = {
  wholesale: [
    "批采",
    "批发采购",
    "批量采购",
    "预采购",
    "囤货批发",
    "现货批发",
    "批发",
  ],
  dropship: [
    "一件代发",
    "海外直邮",
    "虚拟发货",
    "自动发货",
    "代发",
  ],
  cps: [
    "CPS推广",
    "CPS",
    "淘宝联盟",
    "京东联盟",
    "抖音联盟",
    "视频号分销",
    "快手联盟",
    "联盟",
  ],
};

const supplyFormMethodMap: Record<string, string[]> = {
  wholesale: [
    "批采",
    "批发",
    "批发采购",
    "批量采购",
    "预采购",
    "囤货批发",
    "现货批发",
  ],
  wholesale_collect: [
    "批采+代收",
    "批发+官方代收",
    "批发+官方代收单",
    "预采购+官方代销",
    "官方代销",
  ],
  exclusive: ["独家授权", "独家"],
  oem: ["OEM贴牌", "OEM", "贴牌"],
  brand_auth: ["品牌授权"],
  co_brand: ["联名", "联名定制"],
  dropship: ["一件代发", "代发"],
  dropship_collect: ["一件代发+官方代收", "代发+代收"],
  overseas: ["海外直邮", "跨境直邮", "直邮"],
  bonded: ["保税仓", "保税"],
  domestic_spot: ["国内现货", "现货"],
  brand_direct: ["品牌直供"],
  virtual_code: ["虚拟码交付", "虚拟商品", "官方代销+虚拟码"],
  cps_all: ["CPS推广", "纯CPS", "CPS", "联盟"],
  cps_wechat: ["微信小店CPS", "视频号分销"],
  cps_taobao: ["淘宝联盟CPS", "淘宝联盟"],
  cps_jd: ["京东联盟CPS", "京东联盟"],
  cps_pdd: ["拼多多联盟CPS", "拼多多联盟"],
  cps_douyin: ["抖音精选CPS", "抖音联盟"],
  cps_kuaishou: ["快手联盟CPS", "快手联盟"],
  cps_xiaohongshu: ["小红书CPS"],
  cps_meituan: ["美团联盟CPS"],
  cps_dewu: ["得物CPS"],
};

const productMatchesSupplyMode = (
  product: any,
  category: SupplyCategoryFilter,
  form: string,
) => {
  const methodsToCheck = (
    product.supplyMethods || [product.supplyMethod]
  ).filter(Boolean);
  const cpsToCheck = product.cpsChannels || [];
  const includesAny = (keywords: string[]) =>
    methodsToCheck.some((method: string) =>
      keywords.some(
        (keyword) => method.includes(keyword) || keyword.includes(method),
      ),
    ) || cpsToCheck.some((channel: string) => keywords.includes(channel));

  if (
    category !== "all" &&
    !includesAny(supplyCategoryMethodMap[category] || [])
  ) {
    return false;
  }

  if (form && form !== "all" && !includesAny(supplyFormMethodMap[form] || [])) {
    return false;
  }

  return true;
};

const productMatchesSupplyCategories = (
  product: any,
  categories: SupplyCategoryId[],
  form: string,
) => {
  if (
    categories.length > 0 &&
    !categories.some((category) =>
      productMatchesSupplyMode(product, category, ""),
    )
  ) {
    return false;
  }

  if (
    form &&
    form !== "all" &&
    !productMatchesSupplyMode(product, "all", form)
  ) {
    return false;
  }

  return true;
};

// 新增：采购订单接口（我的进货订单）
interface ProcurementOrder {
  specification?: string;
  sourceChain?: { name: string; badge?: string; detail?: string; avatar?: string }[];
  orderQuantity?: number;
  existingQuantity?: number;
  allocatedQuantity?: number;
  surplusQuantity?: number;
  id: string;
  orderDate: string;
  productId: string;
  supplierId?: string;
  quoteConfigId?: string;
  productName: string;
  productImage: string;
  supplier: string;
  quantity: number;
  unitPrice: number; // 实际采购单价
  totalCost: number; // 总成本
  status: "pending" | "confirmed" | "in_transit" | "arrived" | "cancelled";
  arrivalDate?: string; // 预计到货日期
  actualArrivalDate?: string; // 实际到货日期
  // 新增物流信息字段
  orderType: "procurement" | "agent" | "customer"; // 订单类型：进货订单/渠道订单/客户订单
  warehouseType: "cloud" | "physical" | "address"; // 平台采购收货去向
  recipient: "self" | "agent" | "agent_customer" | "self_customer"; // 收货对象：自己/渠道商/渠道商客户/自己客户
  // 收货地址信息（与立即进货页面保持一致）
  addressType: "cloud" | "physical" | "agent" | "customer"; // 地址类型：云仓配送/实体仓/渠道商发货/客户地址
  recipientName: string; // 收货人姓名/仓库名称
  recipientPhone?: string; // 收货人电话
  shippingAddress: string; // 详细地址
  destination?: string;
  projectName?: string;
  projectNames?: string[];
  channel?: string;
  addressTag?: string; // 地址标签：默认、公司、主仓等
  tags?: (
    "self_procurement" | "forward_to_superior" | "subordinate_procurement"
  )[]; // 订单标签
  sourcePlatformOrderId?: string;
  sourcePlatformOrderIds?: string[];
  sourceOrderAllocations?: ProcurementAllocation[];
  procurementRequestId?: string;
  freightStatus?: "configured";
  shippingFee?: number;
  procurementMode?: "stock";
  completed?: boolean;
  operationHistory?: { time: string; action: string; operator: string }[];
}

const procurementOrdersByScope = new Map<string, ProcurementOrder[]>();

export const getPlatformProcurementSettlementRecords = () =>
  (procurementOrdersByScope.get("platform:all-projects") ?? []).filter(
    (order) => Boolean(order.procurementRequestId && order.sourcePlatformOrderId),
  );

// 新增：销售订单接口（客户从我这里购买）
interface SalesOrder {
  id: string;
  orderDate: string;
  customerName: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  customerPaid: number; // 客户支付金额
  fulfillmentType: "from-stock" | "dropship" | "forward-to-superior"; // 履约方式
  cost: number; // 我的成本
  profit: number; // 我的利润
  profitRate: number; // 毛利率
  status:
    | "pending"
    | "awaiting-decision"
    | "awaiting-stock"
    | "shipped"
    | "delivered"
    | "completed";
  shippingDate?: string;
  tags?: ("direct_sales" | "forward_fulfillment" | "dropship_sales")[]; // 订单标签
  projectName?: string;
  channel?: string;
  destination?: string;
}

// 进货清单徽章按钮组件
function PurchaseListButton({
  activeTab,
  listItems,
  onClick,
}: {
  activeTab: string;
  listItems: string[];
  onClick: () => void;
}) {
  const { getTotalBadgeCount } = useCartBadge();
  const badgeCount = getTotalBadgeCount();

  return (
    <button
      onClick={onClick}
      className={`flex-1 h-8 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
        activeTab === "list"
          ? "bg-black text-[#CCFF00] shadow-sm"
          : "text-black/65 hover:text-black/80"
      }`}
    >
      <ClipboardList className="w-3 h-3" />
      进货清单
      {badgeCount > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#CCFF00] text-black rounded-full text-[10px] font-black flex items-center justify-center border-2 border-white shadow-lg">
          {badgeCount > 99 ? "99+" : badgeCount}
        </span>
      )}
    </button>
  );
}

export function MiniAgentPurchase({
  onBack,
  onNavigate,
  role = "agent",
  initialProjectId = null,
  initialProductIds = [],
  initialProducts = [],
  publishedProductIds = [],
  platformOrderPurchaseIntent = null,
  onPlatformOrderIntentConsumed,
  onProcurementCreated,
  onProcurementCompleted,
  onProcurementProgress,
}: MiniAgentPurchaseProps) {
  const transferredProductIds =
    initialProductIds.length > 0
      ? initialProductIds
      : initialProducts.map((product) => product?.id).filter(Boolean);
  const hasTransferredProducts = transferredProductIds.length > 0;
  // 项目相关状态
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initialProjectId,
  );
  const [myChannels, setMyChannels] = useState<string[]>([]); // 我擅长的渠道
  const [showChannelSetup, setShowChannelSetup] = useState(false); // 渠道设置弹窗
  const [showChannelDropdown, setShowChannelDropdown] = useState(false); // 收单渠道下拉菜单
  const [enableChannelMatch, setEnableChannelMatch] = useState(false); // 是否启用渠道匹配筛选
  const [showProjectSelector, setShowProjectSelector] = useState(false); // 项目选择器弹窗
  const [resumeChannelBinding, setResumeChannelBinding] = useState(false);
  const [projectInfoExpanded, setProjectInfoExpanded] = useState(true); // 项目信息卡是否展开

  const [activeTab, setActiveTab] = useState<
    "products" | "list" | "cart" | "orders" | "favorites"
  >(hasTransferredProducts ? "list" : "products");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderType, setOrderType] = useState<
    "todo" | "all" | "procurement" | "sales" | "subordinate"
  >("all");
  const [orderSearchQuery, setOrderSearchQuery] = useState("");
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>("all");
  const [orderFilterTags, setOrderFilterTags] = useState<string[]>([]);
  const [orderDateRange, setOrderDateRange] = useState<
    "all" | "today" | "week" | "month"
  >("all");
  const [orderSortBy, setOrderSortBy] = useState<
    "date_desc" | "date_asc" | "amount_desc" | "amount_asc"
  >("date_desc");
  const [orderShowFilters, setOrderShowFilters] = useState(false);
  const [orderBatchMode, setOrderBatchMode] = useState(false);
  const [orderSelectedOrders, setOrderSelectedOrders] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<
    | "ai"
    | "profit"
    | "sales"
    | "price_asc"
    | "price_desc"
    | "stock"
    | "cps_commission"
    | "bulk_profit"
    | "dropship_profit"
    | "newest"
    | "authorized"
    | "channel_match"
  >("ai");
  const [showFilters, setShowFilters] = useState(false);
  const [localBatchMode, setLocalBatchMode] = useState(false);
  const [localSelectedIds, setLocalSelectedIds] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<Map<string, number>>(new Map());
  const [showCheckout, setShowCheckout] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(["P001", "P002"]); // 收藏的商品ID
  const [selectedCartItems, setSelectedCartItems] = useState<string[]>([]); // 购物车中选中的商品

  // 新增：进货清单相关状态
  const [listItems, setListItems] = useState<string[]>(transferredProductIds); // 待上架/待开卖清单中的商品ID
  const [listedItems, setListedItems] = useState<string[]>(publishedProductIds);
  const [showListDrawer, setShowListDrawer] = useState(false); // 清单抽屉
  const [showQuantityPicker, setShowQuantityPicker] = useState(false); // 数量选择器
  const [selectedProductForPicker, setSelectedProductForPicker] = useState<
    string | null
  >(null); // 选中要加入购物车的商品
  const [pickerQuantity, setPickerQuantity] = useState(1); // 数量选择器的数量

  // 新增：进货清单子Tab状态
  const [listSubTab, setListSubTab] = useState<
    | "all"
    | "unauthorized"
    | "authorized"
    | "favorited"
    | "cart"
    | "pending"
    | "listed"
    | "purchased"
  >(hasTransferredProducts ? "pending" : "all");

  // 新增：进货订单状态管理（扩展至所有有库存商品的采购记录）
  const procurementScope = `${role}:${initialProjectId ?? "all-projects"}`;
  const [procurementOrdersList, setProcurementOrdersListState] = useState<
    ProcurementOrder[]
  >(() => {
    const saved = procurementOrdersByScope.get(procurementScope);
    if (saved) return saved;
    const initial: ProcurementOrder[] = [
    // ===== P001商品的采购记录 =====
    // 1. 已到货 - 发往云仓
    {
      id: "PRO20260420001",
      orderDate: "2026-04-20 10:15",
      productId: "P001",
      productName: "华为智能手环 7 Pro",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "华为生态链官方",
      quantity: 50,
      unitPrice: 45,
      totalCost: 2250,
      status: "arrived",
      arrivalDate: "2026-04-22",
      actualArrivalDate: "2026-04-22 09:30",
      orderType: "procurement",
      warehouseType: "cloud",
      recipient: "self",
      addressType: "cloud",
      recipientName: "广州天河仓库",
      shippingAddress: "广州市天河区科技园1号",
      addressTag: "主仓",
    },
    // 2. 运输中 - 给渠道商发货
    {
      id: "PRO20260418002",
      orderDate: "2026-04-18 14:30",
      productId: "P001",
      productName: "华为智能手环 7 Pro",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "深圳华为专营店",
      quantity: 30,
      unitPrice: 48,
      totalCost: 1440,
      status: "in_transit",
      arrivalDate: "2026-04-26",
      orderType: "agent",
      warehouseType: "address",
      recipient: "agent",
      addressType: "agent",
      recipientName: "张伟",
      recipientPhone: "138****1234",
      shippingAddress: "广东省广州市天河区珠江新城花城大道123号",
      addressTag: "默认",
    },
    // 3. 已确认 - 发往实体仓
    {
      id: "PRO20260415003",
      orderDate: "2026-04-15 16:45",
      productId: "P001",
      productName: "华为智能手环 7 Pro",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "华为生态链官方",
      quantity: 20,
      unitPrice: 46,
      totalCost: 920,
      status: "confirmed",
      arrivalDate: "2026-04-25",
      orderType: "procurement",
      warehouseType: "physical",
      recipient: "self",
      addressType: "physical",
      recipientName: "广州番禺实体仓",
      recipientPhone: "138****6789",
      shippingAddress: "广州市番禺区大石街道工业园8号",
    },
    // 4. 待确认 - 给自己客户发货
    {
      id: "PRO20260410004",
      orderDate: "2026-04-10 11:20",
      productId: "P001",
      productName: "华为智能手环 7 Pro",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "广州华为授权店",
      quantity: 15,
      unitPrice: 50,
      totalCost: 750,
      status: "pending",
      orderType: "customer",
      warehouseType: "cloud",
      recipient: "self_customer",
      addressType: "customer",
      recipientName: "李明",
      recipientPhone: "139****5678",
      shippingAddress: "广东省深圳市南山区科技园南区深圳湾1号",
    },
    // 5. 已取消
    {
      id: "PRO20260405005",
      orderDate: "2026-04-05 09:30",
      productId: "P001",
      productName: "华为智能手环 7 Pro",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "杭州华为体验店",
      quantity: 100,
      unitPrice: 42,
      totalCost: 4200,
      status: "cancelled",
      orderType: "procurement",
      warehouseType: "cloud",
      recipient: "self",
      addressType: "cloud",
      recipientName: "深圳南山仓库",
      shippingAddress: "深圳市南山区高新园",
    },
    // 6. 已到货 - 最早的一次采购
    {
      id: "PRO20260401006",
      orderDate: "2026-04-01 15:50",
      productId: "P001",
      productName: "华为智能手环 7 Pro",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "华为生态链官方",
      quantity: 10,
      unitPrice: 52,
      totalCost: 520,
      status: "arrived",
      arrivalDate: "2026-04-03",
      actualArrivalDate: "2026-04-03 14:20",
      orderType: "procurement",
      warehouseType: "cloud",
      recipient: "self",
      addressType: "cloud",
      recipientName: "北京朝阳仓库",
      shippingAddress: "北京市朝阳区CBD",
    },

    // ===== P002商品的采购记录 =====
    {
      id: "PRO20260422101",
      orderDate: "2026-04-22 14:20",
      productId: "P002",
      productName: "小米智能温控保温杯",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "小米生态链",
      quantity: 100,
      unitPrice: 35,
      totalCost: 3500,
      status: "arrived",
      arrivalDate: "2026-04-24",
      actualArrivalDate: "2026-04-24 10:15",
      orderType: "procurement",
      warehouseType: "cloud",
      recipient: "self",
      addressType: "cloud",
      recipientName: "广州天河仓库",
      shippingAddress: "广州市天河区科技园1号",
      addressTag: "主仓",
    },
    {
      id: "PRO20260415102",
      orderDate: "2026-04-15 09:30",
      productId: "P002",
      productName: "小米智能温控保温杯",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "小米官方旗舰店",
      quantity: 50,
      unitPrice: 38,
      totalCost: 1900,
      status: "in_transit",
      arrivalDate: "2026-04-28",
      orderType: "agent",
      warehouseType: "address",
      recipient: "agent",
      addressType: "agent",
      recipientName: "张伟",
      recipientPhone: "138****1234",
      shippingAddress: "广东省深圳市南山区科技园南区深圳湾1号",
      addressTag: "公司",
    },

    // ===== P004商品的采购记录 =====
    {
      id: "PRO20260420201",
      orderDate: "2026-04-20 16:45",
      productId: "P004",
      productName: "美的智能破壁机",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "美的官方供应商",
      quantity: 30,
      unitPrice: 280,
      totalCost: 8400,
      status: "arrived",
      arrivalDate: "2026-04-22",
      actualArrivalDate: "2026-04-22 15:30",
      orderType: "procurement",
      warehouseType: "physical",
      recipient: "self",
      addressType: "physical",
      recipientName: "深圳宝安实体仓",
      recipientPhone: "139****4321",
      shippingAddress: "深圳市宝安区西乡街道物流园区A栋",
    },
    {
      id: "PRO20260410202",
      orderDate: "2026-04-10 11:00",
      productId: "P004",
      productName: "美的智能破壁机",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "京东自营",
      quantity: 20,
      unitPrice: 295,
      totalCost: 5900,
      status: "confirmed",
      arrivalDate: "2026-04-26",
      orderType: "customer",
      warehouseType: "cloud",
      recipient: "self_customer",
      addressType: "customer",
      recipientName: "王芳",
      recipientPhone: "136****9876",
      shippingAddress: "广东省东莞市南城区鸿福路188号",
    },

    // ===== P007商品的采购记录 =====
    {
      id: "PRO20260418301",
      orderDate: "2026-04-18 10:20",
      productId: "P007",
      productName: "戴森吸尘器V15",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "戴森官方授权",
      quantity: 10,
      unitPrice: 2800,
      totalCost: 28000,
      status: "arrived",
      arrivalDate: "2026-04-20",
      actualArrivalDate: "2026-04-20 09:15",
      orderType: "procurement",
      warehouseType: "cloud",
      recipient: "self",
      addressType: "cloud",
      recipientName: "广州天河仓库",
      shippingAddress: "广州市天河区科技园1号",
      addressTag: "主仓",
    },
    {
      id: "PRO20260405302",
      orderDate: "2026-04-05 14:30",
      productId: "P007",
      productName: "戴森吸尘器V15",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "戴森直营店",
      quantity: 5,
      unitPrice: 2650,
      totalCost: 13250,
      status: "pending",
      orderType: "agent",
      warehouseType: "address",
      recipient: "agent_customer",
      addressType: "customer",
      recipientName: "赵强",
      recipientPhone: "135****2468",
      shippingAddress: "北京市海淀区中关村大街1号",
    },
    ];
    procurementOrdersByScope.set(procurementScope, initial);
    return initial;
  });
  const setProcurementOrdersList = (update: React.SetStateAction<ProcurementOrder[]>) => {
    setProcurementOrdersListState((current) => {
      const next = typeof update === "function" ? update(current) : update;
      procurementOrdersByScope.set(procurementScope, next);
      return next;
    });
  };

  const [purchasePlan, setPurchasePlan] = useState<PlatformOrderPurchaseIntent | null>(null);
  const [stockShipping, setStockShipping] = useState<any>(null);
  const [shippingWarehouse, setShippingWarehouse] = useState("cloud");
  const [shippingTracking, setShippingTracking] = useState("");
  const [shippedOrderIds, setShippedOrderIds] = useState<string[]>([]);
  useEffect(() => {
    if (platformOrderPurchaseIntent) setPurchasePlan(platformOrderPurchaseIntent);
  }, [platformOrderPurchaseIntent]);
  const confirmPurchasePlan = (handoff: PlatformOrderPurchaseIntent) => {
    const purchaseLines = handoff.purchaseLines ?? [{
      productId: handoff.productId,
      supplierId: handoff.supplierId || "supplier-unassigned",
      quoteConfigId: handoff.quoteConfigId || `QUOTE-${handoff.productId}-V1`,
      projectNames: handoff.projectName ? [handoff.projectName] : [],
      productName: handoff.productName,
      supplier: handoff.supplier || "上游供应商",
      specification: handoff.specification,
      productImage: handoff.productImage,
      orderQuantity: handoff.orderQuantity ?? handoff.quantity,
      existingQuantity: handoff.existingQuantity ?? 0,
      allocatedQuantity: handoff.allocatedQuantity ?? handoff.quantity,
      surplusQuantity: handoff.surplusQuantity ?? 0,
      quantity: handoff.quantity,
      unitPrice: handoff.unitPrice ?? 0,
      freightAmount: handoff.totalFreight ?? 0,
      totalCost: handoff.totalCost ?? 0,
      destinationType: handoff.destinationType === "physical" ? "physical" as const : "cloud" as const,
      sourceOrderAllocations: handoff.sourceOrderAllocations?.map((allocation) => ({ sourceOrderId: allocation.sourceOrderId, productId: handoff.productId, supplierId: handoff.supplierId || "supplier-unassigned", quoteConfigId: handoff.quoteConfigId || `QUOTE-${handoff.productId}-V1`, productName: handoff.productName, warehouse: handoff.destinationType === "physical" ? "physical" as const : "cloud" as const, quantity: allocation.quantity, existingQuantity: allocation.existingQuantity ?? 0, purchaseQuantity: allocation.purchaseQuantity ?? allocation.quantity, recipientName: allocation.recipientName, recipientPhone: allocation.recipientPhone, recipientCity: allocation.recipientCity, recipientAddress: allocation.recipientAddress })) ?? [{ sourceOrderId: handoff.sourceOrderId, productId: handoff.productId, supplierId: handoff.supplierId || "supplier-unassigned", quoteConfigId: handoff.quoteConfigId || `QUOTE-${handoff.productId}-V1`, productName: handoff.productName, warehouse: handoff.destinationType === "physical" ? "physical" as const : "cloud" as const, quantity: handoff.orderQuantity ?? handoff.quantity, existingQuantity: 0, purchaseQuantity: handoff.orderQuantity ?? handoff.quantity }],
    }];
    const purchaseOrders = purchaseLines.map((line, index) => {
      const allocations = line.sourceOrderAllocations;
      const purchasedOrderIds = Array.from(new Set(allocations.filter((allocation) => (allocation.purchaseQuantity ?? allocation.quantity) > 0).map((allocation) => allocation.sourceOrderId)));
      const sourceOrderIds = purchasedOrderIds.length ? purchasedOrderIds : allocations[0] ? [allocations[0].sourceOrderId] : [];
      return {
        id: `PO-${handoff.procurementRequestId ?? handoff.sourceOrderId}-${index + 1}`,
        procurementRequestId: handoff.procurementRequestId,
        orderDate: new Date().toLocaleString("zh-CN").replace(/\//g, "-"),
        productId: line.productId,
        supplierId: line.supplierId,
        quoteConfigId: line.quoteConfigId,
        projectNames: line.projectNames,
        productName: line.productName,
        specification: line.specification,
        productImage: line.productImage || "",
        supplier: line.supplier,
        quantity: line.quantity,
        orderQuantity: line.orderQuantity,
        existingQuantity: line.existingQuantity,
        allocatedQuantity: line.allocatedQuantity,
        surplusQuantity: line.surplusQuantity,
        unitPrice: line.unitPrice,
        totalCost: line.totalCost,
        shippingFee: line.freightAmount,
        status: "confirmed" as const,
        arrivalDate: "待供应商确认",
        orderType: "procurement" as const,
        warehouseType: line.destinationType,
        recipient: "self" as const,
        addressType: line.destinationType,
        recipientName: line.destinationType === "cloud" ? "平台云仓" : "平台实体仓",
        recipientPhone: undefined,
        shippingAddress: "平台仓收货地址按项目配置",
        destination: line.destinationType === "cloud" ? "平台云仓" : "平台实体仓",
        projectName: line.projectNames.length === 1 ? line.projectNames[0] : line.projectNames.length > 1 ? "多项目" : handoff.projectName,
        sourcePlatformOrderId: sourceOrderIds[0],
        sourcePlatformOrderIds: sourceOrderIds,
        sourceOrderAllocations: allocations,
        sourceChain: handoff.sourceChain,
        procurementMode: handoff.procurementMode,
        freightStatus: "configured" as const,
        operationHistory: [{ time: new Date().toISOString(), action: "由订单管理生成合并采购单", operator: "平台" }],
      };
    });
    setProcurementOrdersList((orders) => {
      if (orders.some((order) => order.procurementRequestId === handoff.procurementRequestId))
        return orders;
      return [...purchaseOrders, ...orders];
    });
    setActiveTab("orders");
    setOrderType("procurement");
    setPurchasePlan(null);
    onProcurementCreated?.(handoff);
    onPlatformOrderIntentConsumed?.();
  };

  const handleProcurementArrival = (order: ProcurementOrder) => {
    if (
      order.completed ||
      (order.status !== "confirmed" && order.status !== "in_transit")
    ) {
      return;
    }

    const actualArrivalDate = new Date()
      .toLocaleString("zh-CN")
      .replace(/\//g, "-");
    const autoPutaway = order.addressType === "cloud";

    setProcurementOrdersList((orders) =>
      orders.map((item) =>
        item.id === order.id
          ? {
              ...item,
              status: "arrived",
              completed: autoPutaway,
              actualArrivalDate,
              operationHistory: [...(item.operationHistory || []), { time: actualArrivalDate, action: autoPutaway ? "云仓到货同步，已自动入库" : "已同步到仓，等待人工入库" , operator: "平台" }],
            }
          : item,
      ),
    );

    if (autoPutaway && order.procurementMode === "stock") {
      const currentDate = new Date().toISOString().split("T")[0];
      setProductInventory((inventory) => {
        const next = new Map(inventory);
        const existing = next.get(order.productId);
        next.set(order.productId, {
          myStock: (existing?.myStock || 0) + order.quantity,
          purchaseDate: existing?.purchaseDate || currentDate,
          onShelf: existing?.onShelf || false,
        });
        return next;
      });
      if (order.sourcePlatformOrderId) {
        onProcurementCompleted?.({
          sourceOrderId: order.sourcePlatformOrderId,
          sourceOrderAllocations: order.sourceOrderAllocations,
          procurementMode: "stock",
          procurementOrderId: order.id,
          productId: order.productId,
          productName: order.productName,
          quantity: order.quantity,
          destinationType: "cloud",
        });
      }
      toast.success("云仓到货已自动入库，订单可继续处理");
      return;
    }

    if (order.sourcePlatformOrderId) {
      onProcurementProgress?.({
        sourceOrderId: order.sourcePlatformOrderId,
        sourceOrderIds: order.sourcePlatformOrderIds,
        sourceOrderAllocations: order.sourceOrderAllocations,
        procurementOrderId: order.id,
        stage: "arrived",
      });
    }

    toast.success("已同步到仓状态，请继续完成入库");
  };

  const updateProcurementOrder = (orderId: string, patch: Partial<ProcurementOrder>) => {
    setProcurementOrdersList((orders) => orders.map((item) => item.id === orderId ? { ...item, ...patch } : item));
  };

  const handleProcurementCompletion = (order: ProcurementOrder) => {
    if (order.completed || order.status !== "arrived") return;
    setProcurementOrdersList((orders) =>
      orders.map((item) =>
        item.id === order.id
          ? {
              ...item,
              completed: true,
              actualArrivalDate:
                item.actualArrivalDate ||
                new Date().toLocaleString("zh-CN").replace(/\//g, "-"),
              operationHistory: [...(item.operationHistory || []), { time: new Date().toISOString(), action: "确认采购入库", operator: "平台" }],
            }
          : item,
      ),
    );
    if (order.procurementMode === "stock") {
      const currentDate = new Date().toISOString().split("T")[0];
      setProductInventory((inventory) => {
        const next = new Map(inventory);
        const existing = next.get(order.productId);
        next.set(order.productId, {
          myStock: (existing?.myStock || 0) + order.quantity,
          purchaseDate: existing?.purchaseDate || currentDate,
          onShelf: existing?.onShelf || false,
        });
        return next;
      });
    }
    if (order.sourcePlatformOrderId) {
      onProcurementCompleted?.({
        sourceOrderId: order.sourcePlatformOrderId,
        sourceOrderAllocations: order.sourceOrderAllocations,
        procurementMode: "stock",
        procurementOrderId: order.id,
        productId: order.productId,
        productName: order.productName,
        quantity: order.quantity,
        destinationType: order.addressType === "cloud" ? "cloud" : order.addressType === "physical" ? "physical" : "customer",
      });
    }
    toast.success("已确认采购入库，库存已更新");
  };

  // 新增：商品库存状态管理（productId -> {stock, purchaseDate, onShelf}）
  const [productInventory, setProductInventory] = useState<
    Map<
      string,
      {
        myStock: number;
        purchaseDate: string;
        onShelf: boolean;
      }
    >
  >(
    new Map([
      ["P001", { myStock: 30, purchaseDate: "2026-03-25", onShelf: true }],
      ["P002", { myStock: 20, purchaseDate: "2026-03-28", onShelf: true }],
      ["P004", { myStock: 15, purchaseDate: "2026-03-20", onShelf: true }],
      ["P007", { myStock: 3, purchaseDate: "2026-03-15", onShelf: false }],
    ]),
  );

  // ===== Phase 3: 新增状态管理 =====

  // 订单详情弹窗
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<ProcurementOrder | null>(
    null,
  );

  // 数据分析看板
  const [showDataAnalytics, setShowDataAnalytics] = useState(false);
  const [analyticsDateRange, setAnalyticsDateRange] = useState<
    "7d" | "30d" | "90d"
  >("30d");

  // 批量操作模式
  const [batchEditMode, setBatchEditMode] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  // 批量操作类型
  const [showBatchActionSheet, setShowBatchActionSheet] = useState(false);
  const [batchActionType, setBatchActionType] = useState<
    "shelf" | "unshelf" | "price" | "restock" | null
  >(null);

  // 批量定价
  const [showBatchPriceDialog, setShowBatchPriceDialog] = useState(false);
  const [batchPriceType, setBatchPriceType] = useState<"fixed" | "rate">(
    "rate",
  );
  const [batchPriceValue, setBatchPriceValue] = useState("");

  // 批量补货
  const [showBatchRestockDialog, setShowBatchRestockDialog] = useState(false);
  const [batchRestockQuantity, setBatchRestockQuantity] = useState(10);

  // ===== 新版筛选和排序状态 =====
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showStockDropdown, setShowStockDropdown] = useState(false);
  const [currentSort, setCurrentSort] = useState<SortOption>("ai_recommended");
  const [channelMatchPriority, setChannelMatchPriority] = useState(false); // 渠道匹配优先开关
  const [filterState, setFilterState] = useState<FilterState>({
    productTypes: [],
    categories: [],
    positioning: [],
    formats: [],
    scenarios: [],
    supplyMethods: [],
    channels: [],
    authStatus: [],
    stockStatus: [],
  });
  const drawerFilterCount = Object.entries(filterState).reduce(
    (sum, [key, arr]) => (key === "stockStatus" ? sum : sum + arr.length),
    0,
  );

  // ===== 业务弹窗状态 =====
  const [showAddToCartModal, setShowAddToCartModal] = useState(false);
  const [showAddToListModal, setShowAddToListModal] = useState(false);
  const [showCPSConfigModal, setShowCPSConfigModal] = useState(false);
  const [showAuthApplyModal, setShowAuthApplyModal] = useState(false);
  const [cartModalMode, setCartModalMode] = useState<"cart" | "immediate">(
    "cart",
  );
  const [modalProduct, setModalProduct] = useState<any>(null);
  const [cpsConfiguredProductIds, setCpsConfiguredProductIds] = useState<
    string[]
  >([]);

  // 筛选相关状态
  const [displayMode, setDisplayMode] = useState<
    "standard" | "detailed" | "list" | "decoration"
  >("standard"); // 展示模式
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>([
    "all",
  ]);
  const [selectedSupplyMethods, setSelectedSupplyMethods] = useState<string[]>([
    "all",
  ]);
  const [selectedSources, setSelectedSources] = useState<string[]>(["all"]);
  const [selectedOfficialChannels, setSelectedOfficialChannels] = useState<
    string[]
  >([]); // 官方渠道
  const [selectedSettlementMethod, setSelectedSettlementMethod] =
    useState<string>("全部"); // 结算方式
  const [selectedCpsChannels, setSelectedCpsChannels] = useState<string[]>([]); // CPS���台
  // 新增筛选字段
  const [selectedProductCategories, setSelectedProductCategories] = useState<
    string[]
  >(["all"]); // 商品类目
  const [selectedProductPositions, setSelectedProductPositions] = useState<
    string[]
  >(["all"]); // 商品定位
  const [selectedProductFormats, setSelectedProductFormats] = useState<
    string[]
  >(["all"]); // 商品形态
  const [selectedOperationScenarios, setSelectedOperationScenarios] = useState<
    string[]
  >(["all"]); // 运营场景
  // 库存归属已删除 - 不适合进货采购场景

  // 三层Tab筛选状态
  const [supplyCategories, setSupplyCategories] = useState<SupplyCategoryId[]>(
    [],
  ); // L1: 供货大类，空数组表示全部
  const [supplyForm, setSupplyForm] = useState<string>(""); // L2: 供货形式（空字符串表示不筛选）
  const [authFilter, setAuthFilter] = useState<string>("all"); // L3: 授权状态筛选
  const [listSupplyCategories, setListSupplyCategories] = useState<
    SupplyCategoryId[]
  >([]);
  const [listSupplyForm, setListSupplyForm] = useState<string>("");
  const canFilterSources = role === "platform";

  useEffect(() => {
    if (!canFilterSources) {
      setSelectedSources(["all"]);
    }
  }, [canFilterSources]);

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20); // 每页显示数量，可调节
  const [showItemsPerPageSheet, setShowItemsPerPageSheet] = useState(false); // 每页数量筛选面板

  // 筛选选项定义
  const sources = [
    { id: "all", name: "全部货源" },
    { id: "platform", name: "供应链平台" },
    { id: "third-party", name: "供应商供货" },
    { id: "self-operated", name: "自营上架" },
  ];

  const supplyMethods = [
    { id: "all", name: "全部", tag: null, color: "gray" },
    { id: "dropship", name: "一件代发", tag: "推荐", color: "blue" },
    { id: "presale", name: "批采", tag: null, color: "green" },
    { id: "presale_official", name: "批采+代收", tag: null, color: "purple" },
    { id: "exclusive", name: "独家", tag: null, color: "amber" },
    { id: "oem", name: "OEM", tag: null, color: "orange" },
    { id: "overseas", name: "直邮", tag: null, color: "indigo" },
  ];

  // CPS平台配置 - 微信小店CPS放最前面
  const cpsChannels = [
    {
      id: "wechat_shop",
      name: "微信",
      count: 458,
      brandColor: "#07C160",
      shortName: "微",
    },
    {
      id: "taobao_union",
      name: "淘宝",
      count: 1234,
      brandColor: "#FF6A00",
      shortName: "淘",
    },
    {
      id: "jd_union",
      name: "京东",
      count: 987,
      brandColor: "#E2231A",
      shortName: "京",
    },
    {
      id: "pdd_union",
      name: "拼多多",
      count: 876,
      brandColor: "#E02E24",
      shortName: "拼",
    },
    {
      id: "douyin_union",
      name: "抖音",
      count: 654,
      brandColor: "#000000",
      shortName: "抖",
    },
    {
      id: "kuaishou_union",
      name: "快手",
      count: 523,
      brandColor: "#FF6600",
      shortName: "快",
    },
    {
      id: "xiaohongshu_union",
      name: "小红书",
      count: 412,
      brandColor: "#FF2442",
      shortName: "红",
    },
    {
      id: "meituan_union",
      name: "美团",
      count: 345,
      brandColor: "#FFD100",
      shortName: "美",
    },
    {
      id: "suning_union",
      name: "苏宁",
      count: 289,
      brandColor: "#FF6100",
      shortName: "苏",
    },
    {
      id: "vip_union",
      name: "唯品会",
      count: 267,
      brandColor: "#DB3652",
      shortName: "唯",
    },
    {
      id: "dewu_union",
      name: "得物",
      count: 198,
      brandColor: "#000000",
      shortName: "得",
    },
  ];

  // 官方渠道选项 - 对齐FilterDrawer收单渠道配置
  const officialChannels = [
    {
      id: "wechat_video",
      name: "微信小店",
      brandColor: "#07C160",
      shortName: "微",
      count: 0,
    },
    {
      id: "douyin",
      name: "抖音",
      brandColor: "#111827",
      shortName: "抖",
      count: 0,
    },
    {
      id: "taobao",
      name: "淘宝",
      brandColor: "#FF6A00",
      shortName: "淘",
      count: 0,
    },
    {
      id: "pinduoduo",
      name: "拼多多",
      brandColor: "#E02E24",
      shortName: "拼",
      count: 0,
    },
    {
      id: "xiaohongshu",
      name: "小红书",
      brandColor: "#FF2442",
      shortName: "红",
      count: 0,
    },
    {
      id: "kuaishou",
      name: "快手",
      brandColor: "#FF5000",
      shortName: "快",
      count: 0,
    },
    {
      id: "caiyun_miniapp",
      name: "财运便利店",
      brandColor: "#16A34A",
      shortName: "财",
      count: 0,
    },
    {
      id: "kaosheng_miniapp",
      name: "考生星球",
      brandColor: "#2563EB",
      shortName: "考",
      count: 0,
    },
    {
      id: "nutrition_miniapp",
      name: "营养补充剂",
      brandColor: "#65A30D",
      shortName: "营",
      count: 0,
    },
    {
      id: "jingyan_miniapp",
      name: "惊艳知识付费",
      brandColor: "#9333EA",
      shortName: "惊",
      count: 0,
    },
    {
      id: "aisinger_miniapp",
      name: "AI歌手",
      brandColor: "#DB2777",
      shortName: "歌",
      count: 0,
    },
    {
      id: "aiad_miniapp",
      name: "AI超级广告",
      brandColor: "#EA580C",
      shortName: "广",
      count: 0,
    },
    {
      id: "aimedia_miniapp",
      name: "AI自媒体",
      brandColor: "#0891B2",
      shortName: "媒",
      count: 0,
    },
    {
      id: "aiip_miniapp",
      name: "AI创始人IP",
      brandColor: "#4F46E5",
      shortName: "IP",
      count: 0,
    },
    {
      id: "zhishixingqiu",
      name: "知识星球",
      brandColor: "#2563EB",
      shortName: "星",
      count: 0,
    },
    {
      id: "private_domain",
      name: "私域成交",
      brandColor: "#6D28D9",
      shortName: "私",
      count: 0,
    },
  ];

  const stockQuantityOptions = [
    { id: "all", name: "全部库存" },
    { id: "stock_0_100", name: "≤100件" },
    { id: "stock_100_1000", name: "100-1000件" },
    { id: "stock_1000_5000", name: "1000-5000件" },
    { id: "stock_5000_plus", name: "5000件以上" },
    { id: "no_stock_needed", name: "无需库存" },
  ];

  const renderChannelLogo = (channelId: string) => {
    const logoStyle = getPlatformLogoStyle(channelId);
    const spriteStyle = getScaledSpriteLogoStyle(channelId, 34, 16);
    const isLight =
      !logoStyle.useLogo && logoStyle.backgroundColor === "#CCFF00";

    return (
      <span
        className={`relative rounded-[4px] overflow-hidden border border-gray-200 shrink-0 ${isLight ? "text-black" : "text-white"}`}
        style={{
          width: 18,
          height: 18,
          backgroundColor: spriteStyle ? "#fff" : logoStyle.backgroundColor,
        }}
        title={logoStyle.platformName}
      >
        {spriteStyle ? (
          <span
            className="absolute left-1/2 top-1/2 h-4 w-[34px] -translate-x-1/2 -translate-y-1/2"
            style={{ ...spriteStyle, backgroundRepeat: "no-repeat" }}
          />
        ) : (
          <span className="w-full h-full flex items-center justify-center text-[7px] font-black leading-none">
            {logoStyle.shortName}
          </span>
        )}
      </span>
    );
  };

  // 结算方式选项
  const settlementMethods = ["全部", "直接收款", "官方代收", "平台代收"];

  // 库存归属选项已删除 - 在进货采购场景中，渠道商关心的是供应商库存状态，而非库存归属

  // 商品类目（15种）
  const productCategories = [
    { id: "all", name: "全部类目" },
    { id: "food", name: "食品饮品" },
    { id: "daily", name: "日用品" },
    { id: "home", name: "家居家纺" },
    { id: "beauty", name: "美妆个护" },
    { id: "health", name: "健康营养" },
    { id: "baby", name: "母婴宠物" },
    { id: "clothing", name: "服饰鞋包" },
    { id: "digital", name: "数码电子" },
    { id: "stationery", name: "文具办公" },
    { id: "education", name: "教育培训" },
    { id: "enterprise", name: "企业服务" },
    { id: "local", name: "本地生活" },
    { id: "medical", name: "医疗健康" },
    { id: "entertainment", name: "文娱内容" },
    { id: "virtual", name: "虚拟权益" },
  ];

  // 商品定位（10种）
  const productPositions = [
    { id: "all", name: "全部定位" },
    { id: "threshold", name: "门槛品" },
    { id: "traffic", name: "引流品" },
    { id: "profit", name: "利润品" },
    { id: "explosive", name: "爆款品" },
    { id: "repurchase", name: "复购品" },
    { id: "image", name: "形象品" },
    { id: "activity", name: "活动品" },
    { id: "seasonal", name: "季节品" },
    { id: "gift", name: "赠品" },
    { id: "vip", name: "会员专享" },
  ];

  // 商品形态（7种）
  const productFormats = [
    { id: "all", name: "全部形态" },
    { id: "single", name: "单品" },
    { id: "combo", name: "组合套餐" },
    { id: "threshold_pack", name: "门槛礼包" },
    { id: "gift_pack", name: "赠品包" },
    { id: "vip_pack", name: "会员专享包" },
    { id: "activity_pack", name: "活动套装" },
    { id: "virtual_pack", name: "虚拟组合包" },
  ];

  // 运营场景（13种）
  const operationScenarios = [
    { id: "all", name: "全部场景" },
    { id: "flash_sale", name: "今日秒杀" },
    { id: "group_buy", name: "每日团购" },
    { id: "newbie", name: "新人专区" },
    { id: "limited_time", name: "限时抢购" },
    { id: "vip_only", name: "会员专享" },
    { id: "agent_threshold", name: "渠道门槛专区" },
    { id: "hot_picks", name: "爆款推荐" },
    { id: "high_profit", name: "利润专区" },
    { id: "repurchase_zone", name: "复购专区" },
    { id: "community", name: "社群团购" },
    { id: "live", name: "直播带货" },
    { id: "festival", name: "节日活动" },
    { id: "homepage", name: "首页推荐" },
  ];

  // 多选辅助函数
  const toggleSelection = (
    current: string[],
    value: string,
    allValue: string,
  ) => {
    if (value === allValue) return [allValue];
    const filtered = current.filter((v) => v !== allValue);
    if (filtered.includes(value)) {
      const newSelection = filtered.filter((v) => v !== value);
      return newSelection.length === 0 ? [allValue] : newSelection;
    }
    return [...filtered, value];
  };

  // 产品类型定义（8种）
  const productTypes = [
    { id: "all", name: "全部类型" },
    { id: "normal", name: "📦 普通实物" },
    { id: "cross-border", name: "🌏 跨境商品" },
    { id: "medicine", name: "💊 药品保健" },
    { id: "virtual", name: "🎟️ 虚拟码卡" },
    { id: "local-life", name: "🏪 本地生活" },
    { id: "knowledge", name: "📚 知识付费" },
    { id: "business-service", name: "🏢 企业服务" },
    { id: "cps", name: "💰 CPS佣金" },
  ];

  // 三层Tab配置数据
  // L1: 供货大类配置
  const supplyCategoryConfig = [
    { id: "all", name: "全部", count: 0 },
    { id: "wholesale", name: "批采", count: 0 },
    { id: "dropship", name: "一件代发", count: 0 },
    { id: "cps", name: "平台CPS", count: 0 },
  ];

  // L2: 供货形式配置（根据供货大类动态变化，对齐FilterDrawer）
  const supplyFormConfig: Record<
    string,
    Array<{ id: string; name: string }>
  > = {
    wholesale: [
      { id: "wholesale", name: "批采" },
      { id: "wholesale_collect", name: "批采+代收" },
      { id: "exclusive", name: "独家" },
      { id: "oem", name: "OEM" },
    ],
    dropship: [
      { id: "dropship", name: "一件代发" },
      { id: "dropship_collect", name: "代发+代收" },
      { id: "overseas", name: "直邮" },
      { id: "virtual_code", name: "虚拟码" },
    ],
    cps: [
      { id: "cps_wechat", name: "微信CPS" },
      { id: "cps_taobao", name: "淘宝CPS" },
      { id: "cps_jd", name: "京东CPS" },
      { id: "cps_pdd", name: "拼多多CPS" },
      { id: "cps_douyin", name: "抖音CPS" },
      { id: "cps_kuaishou", name: "快手CPS" },
      { id: "cps_xiaohongshu", name: "小红书CPS" },
      { id: "cps_meituan", name: "美团CPS" },
      { id: "cps_dewu", name: "得物CPS" },
    ],
  };

  // L3: 授权状态配置
  const authFilterConfig = [
    { id: "all", name: "全部", count: 0 },
    { id: "authorized", name: "已授权", count: 0 },
    { id: "need_auth", name: "未授权", count: 0 },
    { id: "applying", name: "申请中", count: 0 },
  ];

  // Mock data - 可采购商品（已废弃，使用项目化数据生成器）
  /* const availableProducts: PurchaseProduct[] = [
    {
      id: "P001",
      name: "小米智能温控保温杯",
      supplier: "小米生态链",
      image: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      price: 199,
      cost: 89,
      profit: 110,
      profitMargin: 55.3,
      stock: 1250,
      presaleStock: 5000,
      sales: 3420,
      monthSales: 1234,
      rating: 4.8,
      reviews: 856,
      category: "日�����������������",
      productType: "normal",
      tags: ["利润品", "引流品"],
      aiScore: 92,
      shareUsers: 856,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "supply-pool",
      userStatus: "none",
    },
    {
      id: "P002",
      name: "美国AccuMega高纯EPA3000鱼油 60粒/瓶，550mg/粒",
      supplier: "跨境保健品直供",
      image: "https://picsum.photos/seed/5d3fee927c44645f/800/800",
      price: 299,
      cost: 145,
      profit: 154,
      profitMargin: 51.5,
      stock: 800,
      presaleStock: 1200,
      sales: 5600,
      monthSales: 2100,
      rating: 4.9,
      reviews: 1200,
      category: "保健品",
      productType: "cross-border",
      tags: ["进口", "高端"],
      aiScore: 88,
      shareUsers: 1500,
      status: "active",
      supplyMethod: "海外直邮",
      supplyStatus: "platform-hot",
      userStatus: "none",
    },
    {
      id: "P003",
      name: "onda溶脂仪器瘦腿体验",
      supplier: "本地美容院",
      image: "https://picsum.photos/seed/645f01998b5da15e/800/800",
      price: 168,
      cost: 68,
      profit: 100,
      profitMargin: 59.5,
      stock: 1500,
      presaleStock: 2000,
      sales: 1200,
      monthSales: 450,
      rating: 4.7,
      reviews: 320,
      category: "美容体验",
      productType: "local-life",
      tags: ["体验券", "季节性"],
      aiScore: 85,
      shareUsers: 320,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "new",
      userStatus: "none",
    },
    {
      id: "P004",
      name: "罗莱家纺4件套",
      supplier: "罗莱家纺官方",
      image: "https://picsum.photos/seed/luolai-bedding/800/800",
      price: 89,
      cost: 45,
      profit: 44,
      profitMargin: 49.4,
      stock: 2500,
      presaleStock: 7500,
      sales: 8900,
      monthSales: 3200,
      rating: 4.6,
      reviews: 2100,
      category: "家居用品",
      productType: "normal",
      tags: ["爆款", "高复购"],
      aiScore: 90,
      shareUsers: 2100,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "on-sale-by-multiple",
      userStatus: "none",
    },
    {
      id: "P005",
      name: "视频号微信小店推客链������高纬父母训练营》",
      supplier: "视频号联盟",
      image: "https://images.unsplash.com/photo-1676397217532-ee3cbcc02f8c?w=400",
      price: 0,
      cost: 0,
      profit: 180,
      profitMargin: 100,
      stock: 999999,
      presaleStock: 999999,
      sales: 12000,
      monthSales: 4500,
      rating: 4.9,
      reviews: 3200,
      category: "CPS分销",
      productType: "cps",
      tags: ["高佣金", "零库存"],
      aiScore: 95,
      shareUsers: 3200,
      status: "active",
      supplyMethod: "CPS推广",
      supplyStatus: "platform-hot",
      userStatus: "none",
    },
    {
      id: "P006",
      name: "Ai获客引流师",
      supplier: "AI营销学院",
      image: "https://images.unsplash.com/photo-1762330918491-f4288a62adb8?w=400",
      price: 199,
      cost: 39,
      profit: 160,
      profitMargin: 80.4,
      stock: 999999,
      presaleStock: 999999,
      sales: 6800,
      monthSales: 2300,
      rating: 4.8,
      reviews: 1800,
      category: "在线课程",
      productType: "knowledge",
      tags: ["虚拟商品", "高利润"],
      aiScore: 91,
      shareUsers: 1800,
      status: "active",
      supplyMethod: "自动发货",
      supplyStatus: "supply-pool",
      userStatus: "none",
    },
    {
      id: "P007",
      name: "司美格鲁肽",
      supplier: "健康保健品专营",
      image: "https://images.unsplash.com/photo-1768403305881-a7a82fd63512?w=400",
      price: 268,
      cost: 128,
      profit: 140,
      profitMargin: 52.2,
      stock: 680,
      presaleStock: 1500,
      sales: 3200,
      monthSales: 1100,
      rating: 4.9,
      reviews: 980,
      category: "保健品",
      productType: "medicine",
      tags: ["热销", "处方药"],
      aiScore: 87,
      shareUsers: 980,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "new",
      userStatus: "none",
    },
    {
      id: "P008",
      name: "企业财税咨询服务包",
      supplier: "云账房",
      image: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=400",
      price: 2999,
      cost: 1200,
      profit: 1799,
      profitMargin: 60.0,
      stock: 100,
      presaleStock: 300,
      sales: 450,
      monthSales: 180,
      rating: 4.7,
      reviews: 156,
      category: "企业服务",
      productType: "business-service",
      tags: ["B2B", "高客单"],
      aiScore: 83,
      shareUsers: 156,
      status: "active",
      supplyMethod: "服务交付",
      supplyStatus: "supply-pool",
      userStatus: "none",
    },
    {
      id: "P009",
      name: "美国AccuMega Brain+高纯DHA+虾青素藻油 60粒/瓶，500mg/粒",
      supplier: "跨境保健品直供",
      image: "https://images.unsplash.com/photo-1665860455418-017fa50d29bc?w=400",
      price: 599,
      cost: 268,
      profit: 331,
      profitMargin: 55.3,
      stock: 450,
      presaleStock: 800,
      sales: 2800,
      monthSales: 950,
      rating: 4.8,
      reviews: 720,
      category: "保健品",
      productType: "cross-border",
      tags: ["进口", "利润品"],
      aiScore: 89,
      shareUsers: 720,
      status: "active",
      supplyMethod: "海外直邮",
      supplyStatus: "on-sale-by-multiple",
      userStatus: "in_cart",
    },
    {
      id: "P010",
      name: "视频号微信小店推客链接 桑黄冻干粉礼盒",
      supplier: "视频号联盟",
      image: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      price: 0,
      cost: 0,
      profit: 95,
      profitMargin: 100,
      stock: 999999,
      presaleStock: 999999,
      sales: 28000,
      monthSales: 8900,
      rating: 4.9,
      reviews: 5600,
      category: "CPS分销",
      productType: "cps",
      tags: ["零成本", "爆款"],
      aiScore: 94,
      shareUsers: 5600,
      status: "active",
      supplyMethod: "CPS推广",
      supplyStatus: "platform-hot",
      userStatus: "listing",
    },
    {
      id: "P011",
      name: "短视频运营实战训练营",
      supplier: "抖音课堂",
      image: "https://images.unsplash.com/photo-1762330918491-f4288a62adb8?w=400",
      price: 399,
      cost: 99,
      profit: 300,
      profitMargin: 75.2,
      stock: 999999,
      presaleStock: 999999,
      sales: 4200,
      monthSales: 1580,
      rating: 4.7,
      reviews: 1200,
      category: "在线课程",
      productType: "knowledge",
      tags: ["爆款", "虚拟商品"],
      aiScore: 88,
      shareUsers: 1200,
      status: "active",
      supplyMethod: "自动发货",
      supplyStatus: "new",
      userStatus: "in_cart",
    },
    {
      id: "P012",
      name: "贝纳鲁肽",
      supplier: "健康保健品专营",
      image: "https://images.unsplash.com/photo-1680265158261-5fd6ba5d9959?w=400",
      price: 328,
      cost: 158,
      profit: 170,
      profitMargin: 51.8,
      stock: 920,
      presaleStock: 2000,
      sales: 5600,
      monthSales: 1900,
      rating: 4.8,
      reviews: 1450,
      category: "保健品",
      productType: "medicine",
      tags: ["复购品", "处方药"],
      aiScore: 92,
      shareUsers: 1450,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "platform-hot",
      userStatus: "listing",
    },
    {
      id: "P013",
      name: "商业广告设计服务",
      supplier: "创意设计工作室",
      image: "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?w=400",
      price: 1888,
      cost: 800,
      profit: 1088,
      profitMargin: 57.6,
      stock: 50,
      presaleStock: 150,
      sales: 280,
      monthSales: 95,
      rating: 4.9,
      reviews: 89,
      category: "企业服务",
      productType: "business-service",
      tags: ["定制服务", "高利润"],
      aiScore: 86,
      shareUsers: 89,
      status: "active",
      supplyMethod: "服务交付",
      supplyStatus: "on-sale-by-multiple",
      userStatus: "none",
    },
    {
      id: "P014",
      name: "本地生活美食优惠券",
      supplier: "美团联盟",
      image: "https://picsum.photos/seed/645f01998b5da15e/800/800",
      price: 100,
      cost: 85,
      profit: 15,
      profitMargin: 15.0,
      stock: 999999,
      presaleStock: 999999,
      sales: 15000,
      monthSales: 5200,
      rating: 4.6,
      reviews: 3800,
      category: "本地生活",
      productType: "local-life",
      tags: ["高复购", "引流品"],
      aiScore: 84,
      shareUsers: 3800,
      status: "active",
      supplyMethod: "电子券",
      supplyStatus: "platform-hot",
      userStatus: "listing",
    },
    {
      id: "P015",
      name: "【组合套餐】小米智能家居三件套",
      supplier: "小米生态链官方",
      image: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      price: 899,
      cost: 550,
      profit: 349,
      profitMargin: 38.8,
      stock: 180,
      presaleStock: 500,
      sales: 1200,
      monthSales: 420,
      rating: 4.9,
      reviews: 680,
      category: "智能家居",
      productType: "combo",
      tags: ["组合套餐", "高性价比"],
      aiScore: 91,
      shareUsers: 680,
      status: "active",
      supplyMethod: "批量采购",
      supplyStatus: "new",
      userStatus: "none",
    },
    {
      id: "P016",
      name: "【CPS佣金】拼多多-御泥坊面膜礼盒",
      supplier: "拼多多联盟",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
      price: 0,
      cost: 0,
      profit: 28.5,
      profitMargin: 100,
      stock: 999999,
      presaleStock: 999999,
      sales: 35000,
      monthSales: 12000,
      rating: 4.8,
      reviews: 8900,
      category: "CPS分销",
      productType: "cps",
      tags: ["高佣金", "零库存"],
      aiScore: 96,
      shareUsers: 8900,
      status: "active",
      supplyMethod: "CPS推广",
      supplyStatus: "platform-hot",
      userStatus: "none",
    },
    {
      id: "P017",
      name: "一件代发-韩国进口面膜50片装",
      supplier: "美妆直供仓",
      image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400",
      price: 139,
      cost: 68,
      profit: 71,
      profitMargin: 51.1,
      stock: 0,
      presaleStock: 5000,
      sales: 8900,
      monthSales: 3200,
      rating: 4.7,
      reviews: 2100,
      category: "美妆护肤",
      productType: "normal",
      tags: ["一件代发", "无需囤货"],
      aiScore: 89,
      shareUsers: 2100,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "on-sale-by-multiple",
      userStatus: "none",
    },
    {
      id: "P018",
      name: "【组合套餐】夏季防晒美白护肤套装",
      supplier: "护肤品专营店",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
      price: 368,
      cost: 185,
      profit: 183,
      profitMargin: 49.7,
      stock: 256,
      presaleStock: 800,
      sales: 4500,
      monthSales: 1650,
      rating: 4.8,
      reviews: 1890,
      category: "美妆护肤",
      productType: "combo",
      tags: ["组合套餐", "季节性"],
      aiScore: 90,
      shareUsers: 1890,
      status: "active",
      supplyMethod: "预采购+官方代销",
      supplyStatus: "platform-hot",
      userStatus: "none",
    },
    {
      id: "P019",
      name: "【CPS佣金】抖音-健身训练营课程",
      supplier: "抖音联盟",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400",
      price: 0,
      cost: 0,
      profit: 119.7,
      profitMargin: 100,
      stock: 999999,
      presaleStock: 999999,
      sales: 18000,
      monthSales: 6500,
      rating: 4.9,
      reviews: 4200,
      category: "CPS分销",
      productType: "cps",
      tags: ["高佣金", "知识付费"],
      aiScore: 93,
      shareUsers: 4200,
      status: "active",
      supplyMethod: "CPS推广",
      supplyStatus: "new",
      userStatus: "in_cart",
    },
    {
      id: "P020",
      name: "一件代发-蓝牙无线耳机Pro Max",
      supplier: "数码配件工厂",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
      price: 168,
      cost: 89,
      profit: 79,
      profitMargin: 47.0,
      stock: 0,
      presaleStock: 8000,
      sales: 12500,
      monthSales: 4800,
      rating: 4.6,
      reviews: 3200,
      category: "数码配件",
      productType: "normal",
      tags: ["一件代发", "热销"],
      aiScore: 88,
      shareUsers: 3200,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "platform-hot",
      userStatus: "listing",
    },
  ]; */

  // 使用项目化的商品数据生成器
  const availableProducts: PurchaseProduct[] = useMemo(() => {
    const generatedProducts = generateCompleteProducts();
    const transferredProducts = initialProducts
      .filter(
        (product) =>
          product?.id &&
          !generatedProducts.some((existing) => existing.id === product.id),
      )
      .map(
        (product) =>
          ({
            id: product.id,
            name: product.name || "待采购商品",
            image: product.image || "",
            price: product.marketPrice ?? product.price ?? 0,
            cost: product.cost ?? product.price ?? 0,
            profit:
              product.profit ??
              Math.max(
                0,
                (product.marketPrice ?? product.price ?? 0) -
                  (product.cost ?? product.price ?? 0),
              ),
            profitMargin: product.profitMargin ?? 0,
            stock: product.stock ?? 0,
            presaleStock: product.presaleStock ?? 0,
            sales: product.sales ?? 0,
            monthSales: product.monthSales ?? 0,
            rating: product.rating ?? 4.8,
            reviews: product.reviews ?? 0,
            category: product.category || "候选商品",
            productType: product.productType || "normal",
            tags: product.tags || [],
            aiScore: product.aiScore ?? 90,
            shareUsers: product.shareUsers ?? 0,
            status: "active",
            supplyMethod: product.supplyMethod || "一件代发",
            supplyMethods: product.supplyMethods || [
              product.supplyMethod || "一件代发",
            ],
            supplyStatus: "platform-selected",
            officialChannels: product.officialChannels || [],
            cpsChannels: product.cpsChannels || [],
            userStatus: "none",
          }) as PurchaseProduct,
      );
    return [...transferredProducts, ...generatedProducts];
  }, [initialProducts]);

  // 扩展产品数据，合并库存状态
  const enrichedProducts: PurchaseProduct[] = useMemo(() => {
    return availableProducts.map((product) => {
      // 从productInventory状态获取库存信息
      const inventory = productInventory.get(product.id);
      const isPurchased = !!inventory && inventory.myStock > 0;
      const isFavorited = favoriteIds.includes(product.id);

      // 使用状态中的库存数据覆盖生成的数据
      const myStock = inventory?.myStock || product.myStock;
      const purchaseDate = inventory?.purchaseDate || product.purchaseDate;
      const onShelf = inventory?.onShelf ?? product.onShelf;

      return {
        ...product,
        myStock,
        purchaseDate,
        onShelf,
        // 选品中心转入的商品需要进入待上架视图，而不仅是增加清单数量。
        isListed: listedItems.includes(product.id),
        isPending:
          !listedItems.includes(product.id) &&
          (listItems.includes(product.id) || product.isPending),
        cpsConfigured:
          cpsConfiguredProductIds.includes(product.id) || product.cpsConfigured,
        userStatus: isPurchased
          ? "purchased"
          : isFavorited
            ? "favorited"
            : product.userStatus,
      };
    });
  }, [
    availableProducts,
    productInventory,
    favoriteIds,
    listItems,
    listedItems,
    cpsConfiguredProductIds,
  ]);

  useEffect(() => {
    if (transferredProductIds.length === 0) return;
    setListItems((items) =>
      Array.from(new Set([...items, ...transferredProductIds])),
    );
    setListSubTab("pending");
    setActiveTab("list");
  }, [transferredProductIds.join("|")]);

  useEffect(() => {
    if (publishedProductIds.length === 0) return;
    setListedItems((items) =>
      Array.from(new Set([...items, ...publishedProductIds])),
    );
    setListItems((items) =>
      items.filter((id) => !publishedProductIds.includes(id)),
    );
  }, [publishedProductIds.join("|")]);

  // 项目筛选和渠道匹配逻辑
  const filteredAndMatchedProducts = useMemo(() => {
    let result = enrichedProducts;

    // 1. 项目筛选
    if (selectedProjectId) {
      result = result.filter((p) => p.projectId === selectedProjectId);
    }

    // 2. 计算渠道匹配度
    const productsWithMatch = result.map((product) => {
      let channelMatchLevel: "perfect" | "partial" | "none" = "none";

      if (myChannels.length > 0 && product.officialChannels.length > 0) {
        const matchedCount = product.officialChannels.filter((ch) =>
          myChannels.includes(ch),
        ).length;
        if (
          matchedCount === myChannels.length &&
          matchedCount === product.officialChannels.length
        ) {
          channelMatchLevel = "perfect"; // ��美匹配
        } else if (matchedCount > 0) {
          channelMatchLevel = "partial"; // 部分匹配
        }
      }

      return {
        ...product,
        channelMatchLevel,
      };
    });

    // 3. 如果启用渠道匹配筛选，优先展��匹配��商品
    if (enableChannelMatch && myChannels.length > 0) {
      return productsWithMatch.sort((a, b) => {
        const matchOrder = { perfect: 0, partial: 1, none: 2 };
        return (
          matchOrder[a.channelMatchLevel] - matchOrder[b.channelMatchLevel]
        );
      });
    }

    return productsWithMatch;
  }, [enrichedProducts, selectedProjectId, myChannels, enableChannelMatch]);

  // 应用所有筛选条件（产品类型、进货形式、CPS平台、官方渠道等）
  const finalFilteredProducts = useMemo(() => {
    let result = filteredAndMatchedProducts;

    // 三层Tab筛选 - L1: 供货大类筛选
    if (supplyCategories.length > 0) {
      result = result.filter((p) =>
        productMatchesSupplyCategories(p, supplyCategories, ""),
      );
    }

    // 三层Tab筛选 - L2: 供货形式筛选
    if (supplyForm && supplyForm !== "all") {
      result = result.filter((p) =>
        productMatchesSupplyMode(p, "all", supplyForm),
      );
    }

    // 三层Tab筛选 - L3: 授权状态筛选
    if (authFilter !== "all") {
      result = result.filter((p) => {
        const authStatus = p.needsAuth
          ? p.authStatus === "authorized"
            ? "authorized"
            : p.authStatus === "applying"
              ? "applying"
              : "need_auth"
          : "authorized"; // 不需要授权的视为已授权
        return authStatus === authFilter;
      });
    }

    // 0. 搜索关键词筛选
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((p) => {
        // 搜索商品名称
        if (p.name.toLowerCase().includes(query)) return true;
        // 搜索供应商
        if (p.supplier?.toLowerCase().includes(query)) return true;
        // 搜索SKU（如果有）
        if (p.sku?.toLowerCase().includes(query)) return true;
        // 搜索商品类型
        const productType = productTypes.find((t) => t.id === p.productType);
        if (productType?.name.toLowerCase().includes(query)) return true;
        // 搜索标签
        if (p.tags?.some((tag: string) => tag.toLowerCase().includes(query)))
          return true;
        // 搜索进货方式
        if (p.supplyMethod?.toLowerCase().includes(query)) return true;
        return false;
      });
    }

    // 新增：使用filterState进行筛选
    // 产品类型筛选
    if (filterState.productTypes.length > 0) {
      result = result.filter((p) =>
        filterState.productTypes.includes(p.productType),
      );
    }

    // 商品类目筛选
    if (filterState.categories.length > 0) {
      result = result.filter(
        (p) =>
          p.productCategory &&
          filterState.categories.includes(p.productCategory),
      );
    }

    // 商品定位筛选
    if (filterState.positioning.length > 0) {
      result = result.filter(
        (p) =>
          p.productPositioning &&
          filterState.positioning.includes(p.productPositioning),
      );
    }

    // 商品形态筛选
    if (filterState.formats.length > 0) {
      result = result.filter(
        (p) => p.productFormat && filterState.formats.includes(p.productFormat),
      );
    }

    // 运营场景筛选
    if (filterState.scenarios.length > 0) {
      result = result.filter(
        (p) =>
          p.operationScenarios &&
          filterState.scenarios.some((s) => p.operationScenarios?.includes(s)),
      );
    }

    // 供货方式筛选
    if (filterState.supplyMethods.length > 0) {
      const filterMethodMap: Record<string, string[]> = {
        wholesale: [
          "批采",
          "批发",
          "批发采购",
          "批量采购",
          "预采购",
          "囤货批发",
          "现货批发",
        ],
        dropship: ["一件代发", "代发"],
        wholesale_collect: [
          "批采+代收",
          "批发+官方代收",
          "批发+官方代收单",
          "预采购+官方代销",
          "官方代销",
        ],
        dropship_collect: ["代发+代收", "一件代发+官方代收"],
        cps_all: ["CPS推广", "纯CPS", "CPS", "联盟"],
        cps_wechat: ["微信小店CPS", "视频号分销", "wechat_shop"],
        cps_taobao: ["淘宝联盟CPS", "淘宝联盟", "taobao_union"],
        cps_jd: ["京东联盟CPS", "京东联盟", "jd_union"],
        cps_pdd: ["拼多多联盟CPS", "拼多多联盟", "pdd_union"],
        cps_douyin: ["抖音精选CPS", "抖音联盟", "douyin_union"],
        cps_kuaishou: ["快手联盟CPS", "快手联盟", "kuaishou_union"],
        cps_xiaohongshu: ["小红书CPS", "xiaohongshu_union"],
        cps_meituan: ["美团联盟CPS", "meituan_union"],
        cps_dewu: ["得物CPS", "dewu_union"],
        overseas: ["海外直邮", "跨境直邮", "直邮"],
        bonded: ["保税仓", "保税"],
        domestic_spot: ["国内现货", "现货"],
        brand_direct: ["品牌直供"],
        virtual_code: ["虚拟码交付", "虚拟商品", "官方代销+虚拟码"],
        exclusive: ["独家授权", "独家"],
        oem: ["OEM贴牌", "OEM", "贴牌"],
        brand_auth: ["品牌授权"],
        co_brand: ["联名", "联名定制"],
      };

      result = result.filter((p) => {
        const methodsToCheck = p.supplyMethods || [p.supplyMethod];
        const cpsToCheck = p.cpsChannels || [];
        return filterState.supplyMethods.some((method) => {
          const keywords = filterMethodMap[method] || [method];
          return (
            methodsToCheck.some((m: string) =>
              keywords.some(
                (keyword) => m.includes(keyword) || keyword.includes(m),
              ),
            ) || cpsToCheck.some((cps: string) => keywords.includes(cps))
          );
        });
      });
    }

    // 授权状态筛选
    if (filterState.authStatus.length > 0) {
      result = result.filter((p) => {
        const authStatus = p.authStatus || "authorized";
        return filterState.authStatus.includes(authStatus);
      });
    }

    // 库存状态筛选
    if (filterState.stockStatus.length > 0) {
      result = result.filter((p) => {
        const stock = Number(p.stock || 0);
        const isNoStockNeeded =
          p.productType === "cps" ||
          p.productType === "virtual" ||
          (p.supplyMethods || []).some(
            (method: string) =>
              method.includes("虚拟") || method.includes("CPS"),
          );
        return filterState.stockStatus.some((status) => {
          if (status === "no_stock_needed") return isNoStockNeeded;
          if (status === "stock_0_100") return !isNoStockNeeded && stock <= 100;
          if (status === "stock_100_1000") return stock > 100 && stock <= 1000;
          if (status === "stock_1000_5000")
            return stock > 1000 && stock <= 5000;
          if (status === "stock_5000_plus") return stock > 5000;
          return false;
        });
      });
    }

    // 1. 产品类型筛选
    if (!selectedProductTypes.includes("all")) {
      result = result.filter((p) =>
        selectedProductTypes.includes(p.productType),
      );
    }

    // 2. 进货形式筛选
    if (!selectedSupplyMethods.includes("all")) {
      result = result.filter((p) => {
        // 检查商品的主要进货形式或支持的多种进货形式
        const methodsToCheck = p.supplyMethods || [p.supplyMethod];
        return selectedSupplyMethods.some((method) => {
          // 映射筛选器ID到实际的进货形式名称
          const methodMap: Record<string, string[]> = {
            dropship: ["一件代发", "代发"],
            presale: [
              "批采",
              "批发",
              "批发采购",
              "批量采购",
              "预采购",
              "囤货批发",
              "现货批发",
            ],
            presale_official: [
              "批采+代收",
              "批发+官方代收",
              "批发+官方代收单",
              "预采购+官方代销",
              "官方代销",
            ],
            exclusive: ["独家授权", "独家"],
            oem: ["OEM贴牌", "OEM", "贴牌"],
            virtual: ["虚拟商品", "虚拟码交付", "官方代销+虚拟码"],
            overseas: ["海外直邮", "跨境直邮", "直邮"],
            service: ["服务交付"],
          };
          const methodNames = methodMap[method] || [method];
          return methodsToCheck.some((m: string) =>
            methodNames.some(
              (methodName) => m.includes(methodName) || methodName.includes(m),
            ),
          );
        });
      });
    }

    // 3. CPS联盟平台筛选
    if (selectedCpsChannels.length > 0) {
      result = result.filter((p) => {
        if (!p.cpsChannels || p.cpsChannels.length === 0) return false;
        // 商品至少有一个选中的CPS平台
        return selectedCpsChannels.some((cps) => p.cpsChannels.includes(cps));
      });
    }

    // 4. 官方收单渠道筛选
    if (selectedOfficialChannels.length > 0) {
      result = result.filter((p) => {
        if (!p.officialChannels || p.officialChannels.length === 0)
          return false;
        // 商品至少有一个选中的官方渠道
        return selectedOfficialChannels.some((ch) =>
          p.officialChannels.includes(ch),
        );
      });
    }

    // 5. 结算方式筛选
    if (selectedSettlementMethod !== "全部") {
      result = result.filter((p) => {
        if (selectedSettlementMethod === "直接收款")
          return p.settlementType === "direct" || p.settlementType === "both";
        if (selectedSettlementMethod === "官方代收")
          return p.settlementType === "official" || p.settlementType === "both";
        if (selectedSettlementMethod === "平台代收")
          return p.settlementType === "official" || p.settlementType === "both";
        return true;
      });
    }

    // 6. 货源筛选
    if (canFilterSources && !selectedSources.includes("all")) {
      result = result.filter((p) => {
        const supplierName = p.supplier || "";
        const sourceValue = p.source || p.supplySource || p.supplyOrigin || "";

        return selectedSources.some((source) => {
          if (source === "platform") {
            return (
              sourceValue === "供应链平台" ||
              sourceValue === "platform" ||
              supplierName.includes("平台") ||
              supplierName.includes("官方")
            );
          }
          if (source === "self-operated") {
            return (
              sourceValue === "自营上架" ||
              sourceValue === "self-operated" ||
              supplierName.includes("自营")
            );
          }
          if (source === "third-party") {
            return (
              sourceValue === "供应商供货" ||
              sourceValue === "third-party" ||
              (!supplierName.includes("平台") &&
                !supplierName.includes("官方") &&
                !supplierName.includes("自营"))
            );
          }
          return false;
        });
      });
    }

    // 9. 商品类目筛选
    if (!selectedProductCategories.includes("all")) {
      result = result.filter((p) => {
        // 商品可能有productCategory字段，如果没有则通过产品名称或标签推断
        return selectedProductCategories.some((catId) => {
          if (p.productCategory) return p.productCategory === catId;
          // 根据类目名称模糊匹配
          const category = productCategories.find((c) => c.id === catId);
          if (category) {
            return (
              p.name.includes(category.name) ||
              p.category?.includes(category.name)
            );
          }
          return false;
        });
      });
    }

    // 10. 商品定位筛选
    if (!selectedProductPositions.includes("all")) {
      result = result.filter((p) => {
        // 商品的position字段或tags中包含定位信息
        return selectedProductPositions.some((posId) => {
          const position = productPositions.find((pos) => pos.id === posId);
          if (position && p.tags) {
            return p.tags.includes(position.name);
          }
          return false;
        });
      });
    }

    // 11. 商品形态筛选
    if (!selectedProductFormats.includes("all")) {
      result = result.filter((p) => {
        // 商品的productFormat字段
        return selectedProductFormats.some((formatId) => {
          if (p.productFormat) return p.productFormat === formatId;
          // 默认单品
          return formatId === "single";
        });
      });
    }

    // 12. 运营场景筛选
    if (!selectedOperationScenarios.includes("all")) {
      result = result.filter((p) => {
        // 商品的operationScenarios数组字段
        if (p.operationScenarios && p.operationScenarios.length > 0) {
          return selectedOperationScenarios.some((scenarioId) =>
            p.operationScenarios.includes(scenarioId),
          );
        }
        return false;
      });
    }

    return result;
  }, [
    filteredAndMatchedProducts,
    searchQuery,
    selectedProductTypes,
    selectedSupplyMethods,
    selectedCpsChannels,
    selectedOfficialChannels,
    selectedSettlementMethod,
    selectedSources,
    canFilterSources,
    selectedProductCategories,
    selectedProductPositions,
    selectedProductFormats,
    selectedOperationScenarios,
    productTypes,
    filterState,
    supplyCategories,
    supplyForm,
    authFilter,
  ]);

  // 排序逻辑
  const sortedProducts = useMemo(() => {
    let result = [...finalFilteredProducts];

    // 渠道匹配优先
    if (channelMatchPriority && myChannels.length > 0) {
      result.sort((a, b) => {
        const matchOrder = { perfect: 0, partial: 1, none: 2 };
        const aMatch = a.channelMatchLevel || "none";
        const bMatch = b.channelMatchLevel || "none";
        return matchOrder[aMatch] - matchOrder[bMatch];
      });
      return result;
    }

    // 根据排序选项排序
    switch (currentSort) {
      case "ai_recommended":
        result.sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0));
        break;
      case "profit_rate":
        result.sort((a, b) => {
          const aProfitRate =
            a.profit && a.price ? (a.profit / a.price) * 100 : 0;
          const bProfitRate =
            b.profit && b.price ? (b.profit / b.price) * 100 : 0;
          return bProfitRate - aProfitRate;
        });
        break;
      case "sales":
        result.sort((a, b) => (b.monthlySales || 0) - (a.monthlySales || 0));
        break;
      case "price_low_high":
        result.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case "price_high_low":
        result.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case "stock_sufficient":
        result.sort((a, b) => (b.stock || 0) - (a.stock || 0));
        break;
      case "cps_commission":
        result.sort((a, b) => (b.cpsCommission || 0) - (a.cpsCommission || 0));
        break;
      case "wholesale_profit":
        result.sort((a, b) => {
          const aWholesaleProfit =
            (a.price || 0) - (a.wholesalePrice || a.price || 0);
          const bWholesaleProfit =
            (b.price || 0) - (b.wholesalePrice || b.price || 0);
          return bWholesaleProfit - aWholesaleProfit;
        });
        break;
      case "dropship_profit":
        result.sort((a, b) => (b.profit || 0) - (a.profit || 0));
        break;
      case "newly_added":
        // 假设商品有addedDate字段，或者使用ID作为添加时间的渠道商
        result.sort((a, b) => {
          const aDate = new Date(a.addedDate || a.id).getTime();
          const bDate = new Date(b.addedDate || b.id).getTime();
          return bDate - aDate;
        });
        break;
      case "authorized_sellable":
        result.sort((a, b) => {
          const aAuth = a.authStatus === "authorized" ? 1 : 0;
          const bAuth = b.authStatus === "authorized" ? 1 : 0;
          return bAuth - aAuth;
        });
        break;
      case "channel_match":
        result.sort((a, b) => {
          const matchOrder = { perfect: 0, partial: 1, none: 2 };
          const aMatch = a.channelMatchLevel || "none";
          const bMatch = b.channelMatchLevel || "none";
          return matchOrder[aMatch] - matchOrder[bMatch];
        });
        break;
      default:
        break;
    }

    return result;
  }, [finalFilteredProducts, currentSort, channelMatchPriority, myChannels]);

  const listSupplyFilteredProducts = useMemo(() => {
    return (enrichedProducts || []).filter((product) =>
      productMatchesSupplyCategories(
        product,
        listSupplyCategories,
        listSupplyForm,
      ),
    );
  }, [enrichedProducts, listSupplyCategories, listSupplyForm]);

  // 计算总页数
  const totalPages = useMemo(() => {
    return Math.ceil(sortedProducts.length / itemsPerPage);
  }, [sortedProducts.length, itemsPerPage]);

  // 当筛选条件变化时，重置到第一页
  React.useEffect(() => {
    setCurrentPage(1);
  }, [sortedProducts.length]);

  // Mock data - 我的采购订单
  const myOrders: MyOrder[] = [
    {
      id: "AO20240401",
      orderDate: "2024-04-01 14:30",
      totalAmount: 8970,
      itemCount: 50,
      status: "pending",
      products: [
        { name: "智能手环 Pro", quantity: 30, price: 180 },
        { name: "蓝牙耳机 Mini", quantity: 20, price: 120 },
      ],
    },
    {
      id: "AO20240330",
      orderDate: "2024-03-30 10:15",
      totalAmount: 12000,
      itemCount: 100,
      status: "shipping",
      products: [
        { name: "时尚运动背包", quantity: 50, price: 80 },
        { name: "创意文具礼���", quantity: 50, price: 45 },
      ],
    },
    {
      id: "AO20240328",
      orderDate: "2024-03-28 16:20",
      totalAmount: 5400,
      itemCount: 30,
      status: "completed",
      products: [{ name: "智能手环 Pro", quantity: 30, price: 180 }],
    },
  ];

  // 新增：我的进货采购订单（批量进货到云仓的订单）
  const procurementOrders: ProcurementOrder[] = [
    {
      id: "PRO20260325001",
      orderDate: "2026-03-25 14:30",
      productId: "P001",
      productName: "小米智能温控保温杯",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      supplier: "小米生态链",
      quantity: 50,
      unitPrice: 65,
      totalCost: 3250,
      status: "arrived",
      arrivalDate: "2026-03-27",
      actualArrivalDate: "2026-03-27 09:30",
      tags: ["self_procurement"],
      projectName: "小米智能家居项目",
      channel: "微信小店",
      destination: "广州云仓",
      relatedOrderId: "SO20260403001",
      note: "紧急补货，优先入库处理",
      priority: "urgent",
      operationHistory: [
        { time: "2026-03-25 14:30", action: "创建订单", operator: "系统" },
        {
          time: "2026-03-25 14:32",
          action: "设置紧急优先级",
          operator: "管理员",
        },
        {
          time: "2026-03-26 08:00",
          action: "供应商确认",
          operator: "小米生态链",
        },
        {
          time: "2026-03-27 09:30",
          action: "货物到达",
          operator: "仓库管理员",
        },
        {
          time: "2026-03-27 10:15",
          action: "入库完成",
          operator: "仓库管理员",
        },
      ],
    },
    {
      id: "PRO20260328002",
      orderDate: "2026-03-28 10:15",
      productId: "P004",
      productName: "罗莱家纺4件套",
      productImage: "https://picsum.photos/seed/luolai-bedding/800/800",
      supplier: "罗莱家纺官方",
      quantity: 30,
      unitPrice: 43,
      totalCost: 1290,
      status: "in_transit",
      arrivalDate: "2026-04-02",
      tags: ["subordinate_procurement"],
      projectName: "家纺好物项目",
      channel: "抖音小店",
      destination: "下级渠道商-李老板",
      priority: "high",
      operationHistory: [
        { time: "2026-03-28 10:15", action: "创建订单", operator: "系统" },
        {
          time: "2026-03-28 10:20",
          action: "下级渠道商确认",
          operator: "李老板",
        },
        {
          time: "2026-03-29 14:00",
          action: "供应商发货",
          operator: "罗莱家纺官方",
        },
      ],
    },
    {
      id: "PRO20260402003",
      orderDate: "2026-04-02 16:20",
      productId: "P007",
      productName: "司美格鲁肽",
      productImage:
        "https://images.unsplash.com/photo-1768403305881-a7a82fd63512?w=400",
      supplier: "健康保健品专营",
      quantity: 15,
      unitPrice: 122,
      totalCost: 1830,
      status: "confirmed",
      arrivalDate: "2026-04-05",
      tags: ["self_procurement"],
      projectName: "健康保健品项目",
      channel: "官方代收",
      destination: "深圳实体仓",
    },
  ];

  // 新增：我的销售订单（客户从我这里购买，显示履约方式和利润）
  const salesOrders: SalesOrder[] = [
    {
      id: "SO20260403001",
      orderDate: "2026-04-03 10:30",
      customerName: "微信好友-张小姐",
      productId: "P001",
      productName: "小米智能温控保温杯",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      quantity: 2,
      customerPaid: 398,
      fulfillmentType: "from-stock",
      cost: 130,
      profit: 268,
      profitRate: 67.3,
      status: "shipped",
      shippingDate: "2026-04-03 15:30",
      tags: ["direct_sales"],
      projectName: "小米智能家居项目",
      channel: "微信小店",
      destination: "客户地址-广州天河",
      relatedOrderId: "PRO20260325001",
      priority: "high",
      operationHistory: [
        { time: "2026-04-03 10:30", action: "创建订单", operator: "系统" },
        { time: "2026-04-03 10:35", action: "客户付款", operator: "张小姐" },
        {
          time: "2026-04-03 11:00",
          action: "从库存发货",
          operator: "仓库管理员",
        },
        { time: "2026-04-03 15:30", action: "快递揽收", operator: "顺丰快递" },
      ],
    },
    {
      id: "SO20260404002",
      orderDate: "2026-04-04 14:15",
      customerName: "抖音粉丝-李先生",
      productId: "P004",
      productName: "罗莱家纺4件套",
      productImage: "https://picsum.photos/seed/luolai-bedding/800/800",
      quantity: 1,
      customerPaid: 89,
      fulfillmentType: "from-stock",
      cost: 43,
      profit: 46,
      profitRate: 51.7,
      status: "delivered",
      tags: ["direct_sales"],
      projectName: "家纺好物项目",
      channel: "抖音小店",
      destination: "客户地址-深圳南山",
    },
    {
      id: "SO20260405003",
      orderDate: "2026-04-05 09:20",
      customerName: "社群成员-王女士",
      productId: "P002",
      productName: "美国AccuMega高纯EPA3000鱼油",
      productImage: "https://picsum.photos/seed/5d3fee927c44645f/800/800",
      quantity: 1,
      customerPaid: 299,
      fulfillmentType: "dropship",
      cost: 157,
      profit: 142,
      profitRate: 47.5,
      status: "pending",
      tags: ["dropship_sales"],
      projectName: "保健品项目",
      channel: "CPS推广",
      destination: "客户地址-北京朝阳",
    },
    {
      id: "SO20260406004",
      orderDate: "2026-04-06 11:15",
      customerName: "微信好友-赵先生",
      productId: "P001",
      productName: "小米智能温控保温杯",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      quantity: 5,
      customerPaid: 995,
      fulfillmentType: "from-stock",
      cost: 325,
      profit: 670,
      profitRate: 67.3,
      status: "awaiting-decision",
      tags: ["direct_sales"],
      projectName: "小米智能家居项目",
      channel: "微信小店",
      destination: "待决策",
      note: "客户要求加急发货，请尽快决策履约方式",
    },
  ];

  // 新增：下级订单（下级渠道商产生的订单，我获得佣金）
  const subordinateOrders = [
    {
      id: "SUB20260405001",
      orderDate: "2026-04-05 11:30",
      agentName: "李老板",
      agentLevel: "二级渠道",
      productName: "小米智能温控保温杯",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      quantity: 5,
      orderAmount: 995,
      myCommission: 149.25,
      commissionRate: 15,
      orderType: "sales" as const,
      status: "confirmed" as const,
      tags: ["subordinate_sales"],
      projectName: "小米智能家居项目",
      destination: "李老板客户",
    },
    {
      id: "SUB20260404002",
      orderDate: "2026-04-04 16:20",
      agentName: "王经理",
      agentLevel: "二级渠道",
      productName: "美国AccuMega高纯EPA3000鱼油",
      productImage: "https://picsum.photos/seed/5d3fee927c44645f/800/800",
      quantity: 10,
      orderAmount: 2990,
      myCommission: 448.5,
      commissionRate: 15,
      orderType: "procurement" as const,
      status: "completed" as const,
      tags: ["subordinate_procurement"],
      projectName: "保健品项目",
      destination: "王经理云仓",
    },
    {
      id: "SUB20260403003",
      orderDate: "2026-04-03 09:15",
      agentName: "张老板",
      agentLevel: "二级渠道",
      productName: "罗莱家纺4件套",
      productImage: "https://picsum.photos/seed/luolai-bedding/800/800",
      quantity: 1,
      orderAmount: 599,
      myCommission: 59.9,
      commissionRate: 10,
      orderType: "threshold" as const,
      status: "pending" as const,
      tags: ["subordinate_threshold"],
      projectName: "家纺好物项目",
      destination: "待确认",
    },
    {
      id: "SUB20260402004",
      orderDate: "2026-04-02 14:50",
      agentName: "赵总",
      agentLevel: "三级渠道",
      productName: "小米智能温控保温杯",
      productImage: "https://picsum.photos/seed/8713cdd45bdcea817/800/800",
      quantity: 3,
      orderAmount: 597,
      myCommission: 59.7,
      commissionRate: 10,
      orderType: "sales" as const,
      status: "confirmed" as const,
      tags: ["subordinate_sales"],
      projectName: "小米智能家居项目",
      destination: "赵总客户",
    },
  ];

  const cartCount = Array.from(cartItems.values()).reduce(
    (sum, qty) => sum + qty,
    0,
  );
  const cartTotal = Array.from(cartItems.entries()).reduce((sum, [id, qty]) => {
    const product = enrichedProducts.find((p) => p.id === id);
    return sum + (product?.cost || 0) * qty;
  }, 0);

  // 购物车相关计算
  const cartProductIds = Array.from(cartItems.keys());
  const selectedCount = selectedCartItems.length;
  const selectedTotal = Array.from(cartItems.entries()).reduce(
    (sum, [id, qty]) => {
      if (selectedCartItems.includes(id)) {
        const product = enrichedProducts.find((p) => p.id === id);
        return sum + (product?.cost || 0) * qty;
      }
      return sum;
    },
    0,
  );
  const selectedProfit = Array.from(cartItems.entries()).reduce(
    (sum, [id, qty]) => {
      if (selectedCartItems.includes(id)) {
        const product = enrichedProducts.find((p) => p.id === id);
        return sum + (product?.profit || 0) * qty;
      }
      return sum;
    },
    0,
  );

  const handleAddToCart = (productId: string, quantity: number = 1) => {
    const newCart = new Map(cartItems);
    const currentQty = newCart.get(productId) || 0;
    newCart.set(productId, currentQty + quantity);
    setCartItems(newCart);
  };

  const handleUpdateCart = (productId: string, delta: number) => {
    const newCart = new Map(cartItems);
    const currentQty = newCart.get(productId) || 0;
    const newQty = Math.max(1, currentQty + delta);

    if (newQty <= 0) {
      newCart.delete(productId);
    } else {
      newCart.set(productId, newQty);
    }
    setCartItems(newCart);
  };

  const handleRemoveFromCart = (productId: string) => {
    const newCart = new Map(cartItems);
    newCart.delete(productId);
    setCartItems(newCart);
  };

  // 新增：加入清单处理
  const handleAddToList = (productId: string) => {
    if (!listItems.includes(productId)) {
      setListItems((prev) => [...prev, productId]);
      const product = enrichedProducts.find((p) => p.id === productId);
      toast.success(`已加入清单`, {
        description: product?.name || "商品",
        duration: 2000,
      });
    } else {
      toast.info("商品已在清单中");
    }
  };

  // 新增：从清单移除
  const handleRemoveFromList = (productId: string) => {
    setListItems((prev) => prev.filter((id) => id !== productId));
    toast.success("已从清单移除");
  };

  // 新增：立即选品（打开数量选择器）
  const handleQuickSelect = (productId: string) => {
    setSelectedProductForPicker(productId);
    setPickerQuantity(1);
    setShowQuantityPicker(true);
  };

  const handleAuthAction = (product: any, action: string) => {
    setModalProduct(product);
    if (action === "申请授权" || action === "查看进度") {
      setShowAuthApplyModal(true);
      return;
    }
    if (action === "去配置") {
      setShowCPSConfigModal(true);
      return;
    }
    if (action === "去绑定") {
      if (!selectedProjectId) {
        setResumeChannelBinding(true);
        setShowProjectSelector(true);
        toast.info("先选择经营项目，再绑定收单渠道");
        return;
      }
      toast.info("请先绑定该项目支持的收单渠道");
      setShowChannelSetup(true);
      return;
    }
    toast.info(action);
  };

  // 快速详情抽屉状态
  const [showQuickDetail, setShowQuickDetail] = useState(false);
  const [quickDetailProduct, setQuickDetailProduct] =
    useState<PurchaseProduct | null>(null);

  // 打开快速详情抽屉
  const handleShowQuickDetail = (product: PurchaseProduct) => {
    setQuickDetailProduct(product);
    setShowQuickDetail(true);
  };

  const handleShowProductDetail = (product: PurchaseProduct) => {
    if (onNavigate) {
      onNavigate("product-detail", {
        productId: product.id,
        productData: product,
      });
      return;
    }
    handleShowQuickDetail(product);
  };

  // 分享弹窗状态
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareProduct, setShareProduct] = useState<PurchaseProduct | null>(
    null,
  );

  // 打开分享弹窗
  const handleShare = (product: PurchaseProduct) => {
    setShareProduct(product);
    setShowShareModal(true);
  };

  // 新增：确认数量并加入购物车（Phase 2优化版）
  const handleConfirmQuantity = () => {
    if (selectedProductForPicker) {
      const product = enrichedProducts.find(
        (p) => p.id === selectedProductForPicker,
      );
      if (!product) return;

      const isBulk = pickerQuantity >= product.minBulkQty;
      const currentPrice = isBulk ? product.bulkPrice : product.dropshipPrice;
      const total = currentPrice * pickerQuantity;

      handleAddToCart(selectedProductForPicker, pickerQuantity);
      setShowQuantityPicker(false);
      setSelectedProductForPicker(null);
      setPickerQuantity(1);

      toast.success(`已加入购物车`, {
        description: `${product?.name} × ${pickerQuantity}件 ${isBulk ? "(批量囤货)" : "(代发)"} · ¥${total.toLocaleString()}`,
        duration: 2500,
      });
    }
  };

  // 新�������：从清单批量加入购物车
  const handleAddListToCart = () => {
    listItems.forEach((id) => {
      handleAddToCart(id, 1);
    });
    setListItems([]);
    setShowListDrawer(false);
    toast.success("清单商品已全部加入购物车", {
      description: `共 ${listItems.length} 件商品`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-500";
      case "confirmed":
        return "bg-blue-500";
      case "shipping":
        return "bg-purple-500";
      case "completed":
        return "bg-[#CCFF00]";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "待确认";
      case "confirmed":
        return "已确认";
      case "shipping":
        return "配送中";
      case "completed":
        return "已完成";
      default:
        return status;
    }
  };

  // ===== Phase 3: 新增功能函数 =====

  // 订���详情：查看订单详情
  const handleViewOrderDetail = (order: ProcurementOrder) => {
    setSelectedOrder(order);
    setShowOrderDetail(true);
  };

  // 批量操作：进入/退出批量编辑模式
  const toggleBatchEditMode = () => {
    setBatchEditMode(!batchEditMode);
    setSelectedProductIds([]);
  };

  // 批量操作：全选/取消全选
  const handleSelectAll = () => {
    const purchasedProducts = enrichedProducts.filter((p) => p.myStock > 0);
    if (selectedProductIds.length === purchasedProducts.length) {
      setSelectedProductIds([]);
    } else {
      setSelectedProductIds(purchasedProducts.map((p) => p.id));
    }
  };

  // 批量操作：切换单个商品选中状态
  const toggleProductSelection = (productId: string) => {
    setSelectedProductIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  // 批量上架
  const handleBatchShelf = () => {
    setProductInventory((prev) => {
      const newInventory = new Map(prev);
      selectedProductIds.forEach((id) => {
        const existing = newInventory.get(id);
        if (existing) {
          newInventory.set(id, { ...existing, onShelf: true });
        }
      });
      return newInventory;
    });
    toast.success(`已批量上架 ${selectedProductIds.length} 件商品`);
    setBatchEditMode(false);
    setSelectedProductIds([]);
  };

  // 批量下架
  const handleBatchUnshelf = () => {
    setProductInventory((prev) => {
      const newInventory = new Map(prev);
      selectedProductIds.forEach((id) => {
        const existing = newInventory.get(id);
        if (existing) {
          newInventory.set(id, { ...existing, onShelf: false });
        }
      });
      return newInventory;
    });
    toast.success(`已批量下架 ${selectedProductIds.length} 件商品`);
    setBatchEditMode(false);
    setSelectedProductIds([]);
  };

  // 批量定价：确认
  const handleConfirmBatchPrice = () => {
    if (!batchPriceValue) {
      toast.error("请输入价格");
      return;
    }

    const value = parseFloat(batchPriceValue);
    if (isNaN(value) || value <= 0) {
      toast.error("请输入有效的价格");
      return;
    }

    // 这里应该更新商品的零售价，由于当前数据结构没有单独存储零售价，我们用toast模拟
    if (batchPriceType === "fixed") {
      toast.success(
        `已将 ${selectedProductIds.length} 件商品价格设为 ¥${value}`,
      );
    } else {
      toast.success(
        `已将 ${selectedProductIds.length} 件商品按 ${value}% 调价`,
      );
    }

    setShowBatchPriceDialog(false);
    setBatchPriceValue("");
    setBatchEditMode(false);
    setSelectedProductIds([]);
  };

  // 批量补货：确认
  const handleConfirmBatchRestock = () => {
    if (batchRestockQuantity < 1) {
      toast.error("补货数量至少为1件");
      return;
    }

    let totalCost = 0;
    const orders: ProcurementOrder[] = [];

    selectedProductIds.forEach((productId) => {
      const product = enrichedProducts.find((p) => p.id === productId);
      if (product) {
        const unitPrice = product.bulkPrice;
        const cost = unitPrice * batchRestockQuantity;
        totalCost += cost;

        // 生成订单
        const orderId = `PRO${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}${String(new Date().getDate()).padStart(2, "0")}${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`;
        const currentDate = new Date()
          .toISOString()
          .slice(0, 16)
          .replace("T", " ");

        orders.push({
          id: orderId,
          orderDate: currentDate,
          productId: product.id,
          productName: product.name,
          productImage: product.image,
          supplier: product.supplier,
          quantity: batchRestockQuantity,
          unitPrice: unitPrice,
          totalCost: cost,
          status: "confirmed",
          arrivalDate: "待供应商确认",
          orderType: "procurement",
          warehouseType: "physical",
          recipient: "self",
          addressType: "physical",
          recipientName: "实体仓",
          shippingAddress: "待确认实体仓",
        });
      }
    });

    // 更新订单列表
    setProcurementOrdersList((prev) => [...orders, ...prev]);

    toast.success(`批量补货采购单已创建`, {
      description: `${selectedProductIds.length} 件商品 × ${batchRestockQuantity}件/商品 · 总成本 ¥${totalCost.toLocaleString()}，实际到货并确认入库后才会增加库存。`,
      duration: 3000,
    });

    setShowBatchRestockDialog(false);
    setBatchRestockQuantity(10);
    setBatchEditMode(false);
    setSelectedProductIds([]);
  };

  // 数据分析：计算统计数据
  const calculateAnalytics = () => {
    // 从进货订单计算统计
    const totalOrders = procurementOrdersList.length;
    const totalCost = procurementOrdersList.reduce(
      (sum, order) => sum + order.totalCost,
      0,
    );
    const totalItems = procurementOrdersList.reduce(
      (sum, order) => sum + order.quantity,
      0,
    );

    // 库存统计
    const purchasedProducts = enrichedProducts.filter((p) => p.myStock > 0);
    const totalInventoryValue = purchasedProducts.reduce(
      (sum, p) => sum + p.bulkPrice * p.myStock,
      0,
    );
    const shelvedCount = purchasedProducts.filter((p) => p.onShelf).length;
    const unshelvedCount = purchasedProducts.filter((p) => !p.onShelf).length;
    const lowStockCount = purchasedProducts.filter(
      (p) => p.myStock <= (p.lowStockAlert || 5),
    ).length;

    return {
      totalOrders,
      totalCost,
      totalItems,
      totalProducts: purchasedProducts.length,
      totalInventoryValue,
      shelvedCount,
      unshelvedCount,
      lowStockCount,
    };
  };

  // FilterPanel Component
  const FilterPanel = ({ isOpen }: { isOpen: boolean }) => {
    const [showHelp, setShowHelp] = useState(false);

    if (!isOpen) return null;
    return (
      <AnimatePresence>
        <motion.div
          initial={{ height: 0, opacity: 0, y: -10 }}
          animate={{ height: "auto", opacity: 1, y: 0 }}
          exit={{ height: 0, opacity: 0, y: -10 }}
          className="px-4 bg-white border-b border-gray-100 relative z-20 mx-4 rounded-2xl mb-4 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
        >
          {/* 可滚动内容区域 */}
          <div className="max-h-[60vh] overflow-y-auto py-3 space-y-4 no-scrollbar">
            {/* 筛选标题 */}
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-black text-sm text-black flex items-center gap-2">
                <Filter className="w-4 h-4" />
                筛选条件
              </h3>
              <button
                onClick={() => setShowHelp(true)}
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-black hover:text-[#CCFF00] flex items-center justify-center transition-all group border border-gray-200 hover:border-black"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>

            {/* 帮助说明弹窗 */}
            <AnimatePresence>
              {showHelp && (
                <>
                  {/* 背景遮罩 */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowHelp(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                  />

                  {/* 帮助面板 */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="fixed inset-4 z-50 flex items-center justify-center"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden border-2 border-black">
                      {/* 标题栏 */}
                      <div className="bg-black text-[#CCFF00] px-5 py-4 flex items-center justify-between border-b-2 border-[#CCFF00]">
                        <div className="flex items-center gap-2">
                          <Info className="w-5 h-5" />
                          <h3 className="font-black text-base">
                            筛选项使用指南
                          </h3>
                        </div>
                        <button
                          onClick={() => setShowHelp(false)}
                          className="w-8 h-8 rounded-full bg-[#CCFF00] hover:bg-white flex items-center justify-center transition-all"
                        >
                          <X className="w-5 h-5 text-black" />
                        </button>
                      </div>

                      {/* 内容区域 */}
                      <div className="overflow-y-auto max-h-[calc(80vh-70px)] p-5 space-y-4 no-scrollbar">
                        {/* 货源来源 */}
                        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Layers className="w-4 h-4 text-black" />
                            <h4 className="font-black text-xs text-black uppercase">
                              货源来源
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                            <li>
                              <span className="font-bold text-black">
                                • 全部货源：
                              </span>
                              显示所有可用货源的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 平台供应商：
                              </span>
                              平台官方认证的供应商提供的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 自有品牌��
                              </span>
                              平台自营或独家经销的品牌商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 自营上架：
                              </span>
                              平台自营或独家经销的品牌商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 全部货源：
                              </span>
                              显示所有可用货源的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 平台供应商：
                              </span>
                              平台官方认证的供应商提供的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 全部货源：
                              </span>
                              显示所有可用货源的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 平台供应商：
                              </span>
                              平台官方认证的供应商提供的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 自营上架：
                              </span>
                              平台自营或独家经销的品牌商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 第三方商城：
                              </span>
                              来自第三方合作商城的商品
                            </li>
                          </ul>
                        </div>

                        {/* 产品类型 */}
                        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Package className="w-4 h-4 text-black" />
                            <h4 className="font-black text-xs text-black uppercase">
                              产品类型
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                            <li>
                              <span className="font-bold text-black">
                                • 全部类型：
                              </span>
                              显示所有类型的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 普通实物：
                              </span>
                              日常实物商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 跨境商品：
                              </span>
                              海外直邮、跨境保税等国际商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 药品保健：
                              </span>
                              保健食品、营养补充剂等健康类商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 虚拟码卡：
                              </span>
                              兑换码、充值卡、虚拟权益等无需物流商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 本地生活：
                              </span>
                              本地服务、门店券等
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 知识付费：
                              </span>
                              课程、会员等虚拟知识类产品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 企业服务：
                              </span>
                              面向企业的B2B服务产品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • CPS佣金：
                              </span>
                              佣金制分销商品，无需囤货按单结算
                            </li>
                          </ul>
                        </div>

                        {/* 进货形式 */}
                        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Grid className="w-4 h-4 text-black" />
                            <h4 className="font-black text-xs text-black uppercase">
                              进货形式
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                            <li>
                              <span className="font-bold text-black">
                                • 一件代发：
                              </span>
                              渠道无需预先囤货；客户订单产生后由平台创建采购/履约任务。供应商按平台采购单和指定地址供货，平台回到原订单逐单跟踪履约。{" "}
                              <span className="text-[#CCFF00] bg-black px-1 py-0.5 rounded text-[8px]">
                                推荐
                              </span>
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 预采购：
                              </span>
                              先收集订单，达到起订量后统一采购发货
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 预采购+官方代销：
                              </span>
                              预采购模式+平台官方代收款 ⭐
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 独家授权：
                              </span>
                              品牌方独家授权渠道商，竞争少利润高 💎
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • OEM贴牌：
                              </span>
                              可贴自己的品牌标签 🏷️
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 虚拟商品：
                              </span>
                              课程、会员、兑换码等无需物流的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 海外直邮：
                              </span>
                              从海外直接发货到国内
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 服务交付：
                              </span>
                              服务类商品，无需物流配送
                            </li>
                          </ul>
                        </div>

                        {/* CPS平台 */}
                        <div className="bg-gradient-to-br from-[#CCFF00]/10 to-transparent rounded-lg p-3 border-2 border-[#CCFF00]">
                          <div className="flex items-center gap-2 mb-2">
                            <Grid className="w-4 h-4 text-black" />
                            <h4 className="font-black text-xs text-black uppercase">
                              CPS联盟平台{" "}
                              <span className="text-[#CCFF00] bg-black px-1.5 py-0.5 rounded text-[8px] ml-1">
                                佣金
                              </span>
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                            <li>
                              <span className="font-bold text-black">
                                • 微信CPS：
                              </span>
                              微信小店佣金分销，适合私域流量变现
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 淘宝CPS：
                              </span>
                              淘宝联盟海量商品，按成交佣金结算
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 京东CPS：
                              </span>
                              京东联盟品质商品，品牌信任度高
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 拼多多CPS：
                              </span>
                              拼多多联盟低价爆款，转化率高
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 抖音CPS：
                              </span>
                              抖音精选联盟，视频直播带货首选
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 独立站CPS：
                              </span>
                              独立电商平台的佣金分销
                            </li>
                          </ul>
                        </div>

                        {/* 官方收单渠道 */}
                        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Store className="w-4 h-4 text-black" />
                            <h4 className="font-black text-xs text-black uppercase">
                              官方收单渠道
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                            <li>
                              <span className="font-bold text-black">
                                • 视频号：
                              </span>
                              微信视频号小店官方收单
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 抖音小店：
                              </span>
                              抖音小店官方收单
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 拼多多：
                              </span>
                              拼多多平台官方收单
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 淘宝：
                              </span>
                              淘宝平台官方收单
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 小红书：
                              </span>
                              小红书商城官方收单
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 平台小程序：
                              </span>
                              本平台自有小程序收单
                            </li>
                          </ul>
                        </div>

                        {/* 结算方式 */}
                        <div className="bg-gradient-to-br from-red-50 to-transparent rounded-lg p-3 border-2 border-red-200">
                          <div className="flex items-center gap-2 mb-2">
                            <CreditCard className="w-4 h-4 text-red-600" />
                            <h4 className="font-black text-xs text-black uppercase">
                              结算方式{" "}
                              <span className="text-white bg-red-500 px-1.5 py-0.5 rounded text-[8px] ml-1">
                                重要
                              </span>
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                            <li>
                              <span className="font-bold text-black">
                                • 直接收款：
                              </span>
                              客户付款直���到你的账户，资金周转快，但需自行处理退款售后
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 官方代收：
                              </span>
                              客户付款先到平台官方账户，订单完成后结算给你。资金更安全，到账周期7-15天
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 平台代收：
                              </span>
                              由本平台代收代付，提供担保��易和售后支持
                            </li>
                          </ul>
                        </div>

                        {/* 标签筛选 */}
                        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Tag className="w-4 h-4 text-black" />
                            <h4 className="font-black text-xs text-black uppercase">
                              标签筛选
                            </h4>
                          </div>
                          <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                            <li>
                              <span className="font-bold text-black">
                                • 爆款：
                              </span>
                              销��高、口碑好的热销商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 利润品：
                              </span>
                              利润率高的赚钱商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 引流品：
                              </span>
                              低价高频，适合引流拓客
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 复购品：
                              </span>
                              回购率高的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 门槛：
                              </span>
                              需要特殊资质或授权的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 赠品：
                              </span>
                              适合作为赠品的商品
                            </li>
                            <li>
                              <span className="font-bold text-black">
                                • 季节性：
                              </span>
                              季节性销售的商品
                            </li>
                          </ul>
                        </div>

                        {/* 其他说明 */}
                        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="w-4 h-4 text-blue-600" />
                            <h4 className="font-black text-xs text-blue-900 uppercase">
                              温馨提示
                            </h4>
                          </div>
                          <p className="text-[10px] text-blue-700 leading-relaxed">
                            选择���选条件时可以多选，筛选条件支持多选组合，系统会自动匹配符合所有条件的商品。
                            <span className="font-bold">新手渠道商建议：</span>
                            优先选择"一件代发+官方代收"模���，零库存零风险轻松起步！
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* 货源来源：仅平台运营可按来源归属筛选 */}
            {canFilterSources && (
              <div>
                <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  货源来源
                </div>
                <div className="flex flex-wrap gap-2">
                  {sources.map((s) => (
                    <button
                      key={s.id}
                      onClick={() =>
                        setSelectedSources(
                          toggleSelection(selectedSources, s.id, "all"),
                        )
                      }
                      className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border transition-all ${
                        selectedSources.includes(s.id)
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 产品类型 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Package className="w-3 h-3" />
                产品类型
              </div>
              <div className="flex flex-wrap gap-1.5">
                {productTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() =>
                      setSelectedProductTypes(
                        toggleSelection(selectedProductTypes, type.id, "all"),
                      )
                    }
                    className={`text-[10px] px-1.5 py-0.5 rounded-[4px] font-bold shadow-sm transition-all leading-none ${
                      selectedProductTypes.includes(type.id)
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                    style={{ borderWidth: "0.7px" }}
                  >
                    {type.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 供货/合作 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Grid className="w-3 h-3" />
                供货/合作
              </div>
              <div className="flex flex-wrap gap-1.5">
                {supplyMethods.map((method) => {
                  const isSelected = selectedSupplyMethods.includes(method.id);
                  // 颜色配置映射 - 现代简洁风格，浅色背景+彩色边框
                  const colorStyles = {
                    gray: {
                      border: "#D1D5DB",
                      activeBorder: "#6B7280",
                      bg: "#F9FAFB",
                      activeBg: "#F3F4F6",
                    },
                    blue: {
                      border: "#60A5FA",
                      activeBorder: "#3B82F6",
                      bg: "#F0F9FF",
                      activeBg: "#DBEAFE",
                    },
                    green: {
                      border: "#34D399",
                      activeBorder: "#10B981",
                      bg: "#F0FDF4",
                      activeBg: "#D1FAE5",
                    },
                    purple: {
                      border: "#A78BFA",
                      activeBorder: "#8B5CF6",
                      bg: "#FAF5FF",
                      activeBg: "#EDE9FE",
                    },
                    amber: {
                      border: "#FBBF24",
                      activeBorder: "#F59E0B",
                      bg: "#FFFBEB",
                      activeBg: "#FEF3C7",
                    },
                    orange: {
                      border: "#FB923C",
                      activeBorder: "#F97316",
                      bg: "#FFF7ED",
                      activeBg: "#FFEDD5",
                    },
                    cyan: {
                      border: "#22D3EE",
                      activeBorder: "#06B6D4",
                      bg: "#ECFEFF",
                      activeBg: "#CFFAFE",
                    },
                    indigo: {
                      border: "#818CF8",
                      activeBorder: "#6366F1",
                      bg: "#EEF2FF",
                      activeBg: "#E0E7FF",
                    },
                    pink: {
                      border: "#F472B6",
                      activeBorder: "#EC4899",
                      bg: "#FDF2F8",
                      activeBg: "#FCE7F3",
                    },
                  };
                  const colors =
                    colorStyles[method.color as keyof typeof colorStyles] ||
                    colorStyles.gray;

                  return (
                    <button
                      key={method.id}
                      onClick={() =>
                        setSelectedSupplyMethods(
                          toggleSelection(
                            selectedSupplyMethods,
                            method.id,
                            "all",
                          ),
                        )
                      }
                      className="text-[10px] px-3 py-1.5 rounded-md font-bold transition-all relative hover:shadow-md"
                      style={{
                        backgroundColor: isSelected
                          ? colors.activeBg
                          : colors.bg,
                        borderWidth: "1.5px",
                        borderStyle: "solid",
                        borderColor: isSelected
                          ? colors.activeBorder
                          : colors.border,
                        color: isSelected ? colors.activeBorder : "#6B7280",
                        transform: isSelected ? "scale(1.05)" : "scale(1)",
                      }}
                    >
                      {method.name}
                      {method.tag && (
                        <span className="ml-1 text-[8px] px-1.5 py-0.5 rounded-md bg-black text-[#CCFF00] font-black">
                          {method.tag}
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* CPS平台选项 - 统一粉色系 */}
                {cpsChannels.map((channel) => {
                  const isSelected = selectedCpsChannels.includes(channel.id);
                  return (
                    <button
                      key={channel.id}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedCpsChannels((prev) =>
                            prev.filter((id) => id !== channel.id),
                          );
                        } else {
                          setSelectedCpsChannels((prev) => [
                            ...prev,
                            channel.id,
                          ]);
                        }
                      }}
                      className="text-[10px] px-3 py-1.5 rounded-md font-bold transition-all flex items-center gap-1 hover:shadow-md"
                      style={{
                        backgroundColor: isSelected ? "#FCE7F3" : "#FDF2F8",
                        borderWidth: "1.5px",
                        borderStyle: "solid",
                        borderColor: isSelected ? "#EC4899" : "#F472B6",
                        color: isSelected ? "#EC4899" : "#6B7280",
                        transform: isSelected ? "scale(1.05)" : "scale(1)",
                      }}
                    >
                      <div
                        className="w-3 h-3 rounded-full flex items-center justify-center text-[6px] font-black text-white"
                        style={{ backgroundColor: channel.brandColor }}
                      >
                        {channel.shortName}
                      </div>
                      {channel.name}CPS
                    </button>
                  );
                })}

                {/* 独立平台CPS - 灰色系 */}
                <button
                  onClick={() => {
                    const isSelected =
                      selectedCpsChannels.includes("independent");
                    if (isSelected) {
                      setSelectedCpsChannels((prev) =>
                        prev.filter((id) => id !== "independent"),
                      );
                    } else {
                      setSelectedCpsChannels((prev) => [
                        ...prev,
                        "independent",
                      ]);
                    }
                  }}
                  className="text-[10px] px-3 py-1.5 rounded-md font-bold transition-all flex items-center gap-1 hover:shadow-md"
                  style={{
                    backgroundColor: selectedCpsChannels.includes("independent")
                      ? "#F3F4F6"
                      : "#F9FAFB",
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    borderColor: selectedCpsChannels.includes("independent")
                      ? "#6B7280"
                      : "#D1D5DB",
                    color: selectedCpsChannels.includes("independent")
                      ? "#6B7280"
                      : "#6B7280",
                    transform: selectedCpsChannels.includes("independent")
                      ? "scale(1.05)"
                      : "scale(1)",
                  }}
                >
                  <div className="w-3 h-3 rounded-full flex items-center justify-center text-[6px] font-black bg-gray-500 text-white">
                    独
                  </div>
                  独立站CPS
                </button>
              </div>
            </div>

            {/* 官方收单渠道 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Store className="w-3 h-3" />
                官方收单渠道
              </div>
              <div className="flex flex-wrap gap-2">
                {officialChannels.map((channel) => {
                  const isSelected = selectedOfficialChannels.includes(
                    channel.id,
                  );
                  return (
                    <button
                      key={channel.id}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedOfficialChannels((prev) =>
                            prev.filter((id) => id !== channel.id),
                          );
                        } else {
                          setSelectedOfficialChannels((prev) => [
                            ...prev,
                            channel.id,
                          ]);
                        }
                      }}
                      className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {/* 品牌Logo圆形标识 */}
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black ${
                          isSelected ? "text-white" : "text-white"
                        }`}
                        style={{
                          backgroundColor: isSelected
                            ? channel.brandColor
                            : channel.brandColor,
                          opacity: isSelected ? 1 : 0.8,
                        }}
                      >
                        {channel.shortName}
                      </div>
                      {channel.name}
                      <span className="text-[8px] opacity-60">
                        ({channel.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 结算方式 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <CreditCard className="w-3 h-3" />
                结算方式
              </div>
              <div className="flex flex-wrap gap-1.5">
                {settlementMethods.map((method) => (
                  <button
                    key={method}
                    onClick={() => setSelectedSettlementMethod(method)}
                    className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                      selectedSettlementMethod === method
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {/* 商品类目 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Layers className="w-3 h-3" />
                商品类目
              </div>
              <div className="flex flex-wrap gap-1.5">
                {productCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() =>
                      setSelectedProductCategories(
                        toggleSelection(
                          selectedProductCategories,
                          category.id,
                          "all",
                        ),
                      )
                    }
                    className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                      selectedProductCategories.includes(category.id)
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 商品定位 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Target className="w-3 h-3" />
                商品定位
              </div>
              <div className="flex flex-wrap gap-1.5">
                {productPositions.map((position) => (
                  <button
                    key={position.id}
                    onClick={() =>
                      setSelectedProductPositions(
                        toggleSelection(
                          selectedProductPositions,
                          position.id,
                          "all",
                        ),
                      )
                    }
                    className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                      selectedProductPositions.includes(position.id)
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {position.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 商品形态 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Package className="w-3 h-3" />
                商品形态
              </div>
              <div className="flex flex-wrap gap-1.5">
                {productFormats.map((format) => (
                  <button
                    key={format.id}
                    onClick={() =>
                      setSelectedProductFormats(
                        toggleSelection(
                          selectedProductFormats,
                          format.id,
                          "all",
                        ),
                      )
                    }
                    className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                      selectedProductFormats.includes(format.id)
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {format.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 运营场景 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                运营场景
              </div>
              <div className="flex flex-wrap gap-1.5">
                {operationScenarios.map((scenario) => (
                  <button
                    key={scenario.id}
                    onClick={() =>
                      setSelectedOperationScenarios(
                        toggleSelection(
                          selectedOperationScenarios,
                          scenario.id,
                          "all",
                        ),
                      )
                    }
                    className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                      selectedOperationScenarios.includes(scenario.id)
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {scenario.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  };

  // 获取当前选中的项目信息
  const currentProject = useMemo(() => {
    if (!selectedProjectId) return null;
    return projectMarketData.find((p) => p.id === selectedProjectId);
  }, [selectedProjectId]);

  // 项目精选商品（AI评分最高的前8个）
  const featuredProducts = useMemo(() => {
    if (!selectedProjectId) return [];
    return filteredAndMatchedProducts
      .filter((p) => p.projectId === selectedProjectId)
      .sort((a, b) => b.aiScore - a.aiScore)
      .slice(0, 8);
  }, [filteredAndMatchedProducts, selectedProjectId]);

  // 项目信息卡组件
  const ProjectInfoCard = () => {
    return null;
  };

  // 项目精选商品组件
  const ProjectFeaturedProducts = () => {
    if (!selectedProjectId || featuredProducts.length === 0) return null;

    return null;
  };

  const getActiveFilterChips = () => {
    const optionLabel = (
      options: Array<{ id: string; name: string }>,
      id: string,
    ) => options.find((option) => option.id === id)?.name || id;
    const supplyFormOptions = Object.values(supplyFormConfig).flat();
    const sortLabelMap: Record<string, string> = {
      ai_recommended: "智能推荐",
      profit_rate: "利润率",
      sales: "销量",
      price_low_high: "低价优先",
      price_high_low: "高价优先",
      stock_sufficient: "库存优先",
      cps_commission: "CPS佣金",
      wholesale_profit: "批采利润",
      dropship_profit: "代发利润",
      newly_added: "新品",
      authorized_sellable: "已授权",
      channel_match: "渠道匹配",
    };
    const chips: Array<{ key: string; label: string; onRemove: () => void }> =
      [];

    if (searchQuery.trim()) {
      chips.push({
        key: "search",
        label: `搜索:${searchQuery.trim()}`,
        onRemove: () => setSearchQuery(""),
      });
    }
    if (currentSort !== "ai_recommended") {
      chips.push({
        key: "sort",
        label: sortLabelMap[currentSort] || "排序",
        onRemove: () => setCurrentSort("ai_recommended"),
      });
    }
    myChannels.forEach((channelId) => {
      chips.push({
        key: `channel-${channelId}`,
        label: optionLabel(officialChannels, channelId),
        onRemove: () =>
          setMyChannels((prev) => prev.filter((id) => id !== channelId)),
      });
    });
    filterState.stockStatus.forEach((stockId) => {
      chips.push({
        key: `stock-${stockId}`,
        label: optionLabel(stockQuantityOptions, stockId),
        onRemove: () =>
          setFilterState((prev) => ({
            ...prev,
            stockStatus: prev.stockStatus.filter((id) => id !== stockId),
          })),
      });
    });
    filterState.supplyMethods.forEach((methodId) => {
      const supplyOptions = [
        { id: "wholesale", name: "批采" },
        { id: "dropship", name: "一件代发" },
        { id: "wholesale_collect", name: "批采+代收" },
        { id: "dropship_collect", name: "代发+代收" },
        ...supplyFormOptions,
      ];
      chips.push({
        key: `drawer-supply-${methodId}`,
        label: optionLabel(supplyOptions, methodId),
        onRemove: () =>
          setFilterState((prev) => ({
            ...prev,
            supplyMethods: prev.supplyMethods.filter((id) => id !== methodId),
          })),
      });
    });
    filterState.channels.forEach((channelId) => {
      chips.push({
        key: `drawer-channel-${channelId}`,
        label: optionLabel(officialChannels, channelId),
        onRemove: () =>
          setFilterState((prev) => ({
            ...prev,
            channels: prev.channels.filter((id) => id !== channelId),
          })),
      });
    });

    return chips;
  };

  const renderActiveFilterChips = () => {
    const chips = getActiveFilterChips();
    if (chips.length === 0) return null;

    return (
      <div className="overflow-x-auto scrollbar-hide -mx-0.5">
        <div className="flex items-center gap-1 min-w-max px-0.5">
          {chips.slice(0, 8).map((chip) => (
            <button
              key={chip.key}
              onClick={chip.onRemove}
              className="h-5 px-1.5 rounded-full bg-white/85 border border-black/10 text-[8px] font-black text-black/70 flex items-center gap-1 shadow-sm"
              title="点击移除筛选"
            >
              <span className="max-w-[72px] truncate">{chip.label}</span>
              <X className="w-2.5 h-2.5 text-black/35" />
            </button>
          ))}
          {chips.length > 8 && (
            <span className="h-5 px-1.5 rounded-full bg-black/10 text-[8px] font-black text-black/50 flex items-center">
              +{chips.length - 8}
            </span>
          )}
        </div>
      </div>
    );
  };

  const renderFilterTools = ({
    includeFilter = true,
    includeChannelStock = true,
  }: { includeFilter?: boolean; includeChannelStock?: boolean } = {}) => (
    <div className="flex items-center gap-1 shrink-0">
      {includeFilter && (
        <button
          onClick={() => setShowFilterDrawer(true)}
          aria-label="筛选"
          className={`h-7 w-7 rounded-[8px] text-[8px] font-black transition-all flex items-center justify-center shadow-sm relative ${
            drawerFilterCount > 0
              ? "bg-black text-[#CCFF00]"
              : "bg-white text-gray-700 border border-gray-200"
          }`}
        >
          <Filter className="w-3 h-3" />
          {drawerFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[13px] h-3 px-1 bg-red-500 rounded-full text-[7px] font-black text-white leading-3 text-center">
              {drawerFilterCount}
            </span>
          )}
        </button>
      )}

      {includeChannelStock && (
        <div className="relative">
          <button
            onClick={() => setShowChannelDropdown(!showChannelDropdown)}
            className="h-7 px-2 rounded-[8px] text-[8px] font-black transition-all flex items-center bg-black text-[#CCFF00] shadow-sm"
          >
            {myChannels.length > 0 ? `收单${myChannels.length}` : "收单"}
          </button>

          {showChannelDropdown && (
            <div
              className="fixed inset-0 z-[998]"
              onClick={() => setShowChannelDropdown(false)}
            />
          )}

          {showChannelDropdown && (
            <div className="fixed left-1/2 bottom-4 -translate-x-1/2 w-[calc(100vw-32px)] max-w-[360px] bg-white border border-gray-200 rounded-2xl shadow-2xl z-[999] overflow-hidden">
              <div className="bg-white px-3 py-2 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="h-1 w-8 rounded-full bg-gray-200" />
                  <span className="text-[13px] font-black text-gray-900">
                    收单渠道
                  </span>
                  {myChannels.length > 0 && (
                    <span className="text-[10px] font-black text-black bg-[#CCFF00] px-1.5 py-0.5 rounded-full">
                      {myChannels.length}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setShowChannelDropdown(false)}
                  className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-2 max-h-[54vh] overflow-y-auto grid grid-cols-2 gap-1.5">
                {officialChannels.map((channel) => {
                  const isSelected = myChannels.includes(channel.id);
                  return (
                    <button
                      key={channel.id}
                      onClick={() => {
                        if (isSelected) {
                          setMyChannels((prev) =>
                            prev.filter((id) => id !== channel.id),
                          );
                        } else {
                          setMyChannels((prev) => [...prev, channel.id]);
                        }
                      }}
                      className={`h-8 px-2 rounded-lg text-[10px] transition-all flex items-center gap-1.5 border ${
                        isSelected
                          ? "bg-black text-[#CCFF00] border-black"
                          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      {renderChannelLogo(channel.id)}
                      <span className="flex-1 font-bold text-left truncate">
                        {channel.name}
                      </span>
                      {isSelected && (
                        <Check className="w-3 h-3 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {includeChannelStock && (
        <div className="relative">
          <button
            onClick={() => setShowStockDropdown(!showStockDropdown)}
            className={`h-7 px-2 rounded-[8px] text-[8px] font-black transition-all flex items-center shadow-sm ${
              filterState.stockStatus.length > 0
                ? "bg-black text-[#CCFF00]"
                : "bg-white text-gray-700 border border-gray-200"
            }`}
          >
            库存
            {filterState.stockStatus.length > 0 && (
              <span className="ml-0.5 h-3 min-w-3 px-0.5 rounded-full bg-[#CCFF00] text-black text-[7px] font-black leading-3 text-center">
                1
              </span>
            )}
          </button>

          {showStockDropdown && (
            <div
              className="fixed inset-0 z-[998]"
              onClick={() => setShowStockDropdown(false)}
            />
          )}

          {showStockDropdown && (
            <div className="fixed left-1/2 bottom-4 -translate-x-1/2 w-[calc(100vw-32px)] max-w-[320px] bg-white border border-gray-200 rounded-2xl shadow-2xl z-[999] overflow-hidden">
              <div className="px-3 py-2 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="h-1 w-8 rounded-full bg-gray-200" />
                  <span className="text-[13px] font-black text-gray-900">
                    库存数量
                  </span>
                </div>
                <button
                  onClick={() => setShowStockDropdown(false)}
                  className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-2 grid grid-cols-2 gap-1.5">
                {stockQuantityOptions.map((option) => {
                  const selected =
                    option.id === "all"
                      ? filterState.stockStatus.length === 0
                      : filterState.stockStatus.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      onClick={() => {
                        setFilterState((prev) => ({
                          ...prev,
                          stockStatus: option.id === "all" ? [] : [option.id],
                        }));
                        setShowStockDropdown(false);
                      }}
                      className={`h-8 px-2 rounded-lg text-[10px] font-bold flex items-center justify-between border ${
                        selected
                          ? "bg-black text-[#CCFF00] border-black"
                          : "text-gray-700 hover:bg-gray-50 border-gray-200"
                      }`}
                    >
                      <span>{option.name}</span>
                      {selected && <Check className="w-3 h-3" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  const renderViewTool = () => (
    <button
      onClick={() => {
        const modes: Array<"standard" | "list"> = ["standard", "list"];
        const currentIndex = modes.indexOf(displayMode);
        const nextIndex = (currentIndex + 1) % modes.length;
        setDisplayMode(modes[nextIndex]);
      }}
      className="h-5 px-1.5 rounded-[6px] text-[8px] font-black transition-all flex items-center gap-0.5 bg-white text-black shadow-sm border border-black"
    >
      {displayMode === "standard" && <Grid className="w-2.5 h-2.5" />}
      {displayMode === "list" && <BarChart2 className="w-2.5 h-2.5" />}
      {displayMode === "standard" ? "卡片" : "列表"}
    </button>
  );

  return (
    <CartBadgeProvider>
      <div className="h-full bg-[#F5F7F9] flex flex-col relative">
        {purchasePlan && <OrderPurchasePlan key={purchasePlan.procurementRequestId ?? purchasePlan.sourceOrderId} intent={purchasePlan} products={enrichedProducts} onConfirm={confirmPurchasePlan} onCancel={() => { setPurchasePlan(null); onPlatformOrderIntentConsumed?.(); onBack(); }} />}
        {stockShipping && <div className="absolute inset-0 z-50 flex items-end bg-black/40"><section role="dialog" aria-label="库存发货" className="w-full rounded-t-3xl bg-white p-4 space-y-3"><h2 className="font-black">库存发货</h2><p className="text-xs">{stockShipping.productName} · {stockShipping.quantity} 件</p><label className="block text-xs">发货仓库<select className="ml-2 rounded border p-2" value={shippingWarehouse} onChange={e=>setShippingWarehouse(e.target.value)}><option value="cloud">云仓</option><option value="physical">实体仓</option></select></label><p className="text-xs text-gray-500">本商品总库存 {productInventory.get(stockShipping.productId)?.myStock ?? 0} 件；仓库可用量需出库核实。</p><input aria-label="物流单号" placeholder="填写物流单号" value={shippingTracking} onChange={e=>setShippingTracking(e.target.value)} className="w-full rounded-xl border p-2 text-sm" /><div className="flex gap-2"><button className="flex-1 rounded-xl border p-2" onClick={()=>setStockShipping(null)}>返回</button><button disabled={!shippingTracking.trim() || (productInventory.get(stockShipping.productId)?.myStock ?? 0) < stockShipping.quantity} className="flex-1 rounded-xl bg-black p-2 text-[#CCFF00] disabled:opacity-40" onClick={()=>{setProductInventory(current=>{const next=new Map(current);const item=next.get(stockShipping.productId);if(item)next.set(stockShipping.productId,{...item,myStock:item.myStock-stockShipping.quantity});return next;});setShippedOrderIds(ids=>[...ids,stockShipping.id]);setStockShipping(null);toast.success("已记录发货");}}>确认发货</button></div></section></div>}
        {/* Fixed Header with Tab Navigation */}
        <div className="bg-[#CCFF00] rounded-b-[24px] shadow-sm relative overflow-hidden shrink-0 z-30 p-3">
          {/* Decor - 装饰光晕 */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

          <div className="relative z-10 space-y-2">
            {/* Tab Navigation - 主Tab按钮 */}
            <div className="flex bg-black/10 p-0.5 rounded-[13px] relative">
              <button
                onClick={() => setActiveTab("products")}
                className={`flex-1 h-8 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                  activeTab === "products"
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/65 hover:text-black/80"
                }`}
              >
                <ShoppingBag className="w-3 h-3" />
                找货选品
              </button>
              <PurchaseListButton
                activeTab={activeTab}
                listItems={listItems}
                onClick={() => setActiveTab("list")}
              />
              <button
                onClick={() => setActiveTab("orders")}
                className={`flex-1 h-8 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                  activeTab === "orders"
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/65 hover:text-black/80"
                }`}
              >
                <Clock className="w-3 h-3" />
                我的订单
              </button>
            </div>

            {activeTab === "products" && (
              <div className="space-y-1.5">
                <div>
                  <div className="grid grid-cols-4 gap-2">
                    {supplyCategoryConfig.map((category) => {
                      const isAll = category.id === "all";
                      const categoryId = category.id as SupplyCategoryId;
                      const active = isAll
                        ? supplyCategories.length === 0
                        : supplyCategories.includes(categoryId);
                      return (
                        <button
                          key={category.id}
                          onClick={() => {
                            if (isAll) {
                              setSupplyCategories([]);
                            } else {
                              setSupplyCategories((current) =>
                                current.includes(categoryId)
                                  ? current.filter((id) => id !== categoryId)
                                  : [...current, categoryId],
                              );
                            }
                            setSupplyForm("");
                          }}
                          className={`h-8 rounded-[12px] border px-2 text-[10px] font-black whitespace-nowrap transition-all flex items-center justify-center ${
                            active
                              ? "bg-black text-[#CCFF00] border-black shadow-[0_4px_10px_rgba(0,0,0,0.14)]"
                              : "bg-white text-gray-700 border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:text-black"
                          }`}
                        >
                          {category.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {supplyCategories.length > 0 && (
                  <div className="overflow-x-auto scrollbar-hide">
                    <div className="flex gap-1.5 min-w-max">
                      {supplyCategories
                        .flatMap((category) => supplyFormConfig[category] || [])
                        .map((form) => {
                          const active = supplyForm === form.id;
                          return (
                            <button
                              key={form.id}
                              onClick={() => setSupplyForm(form.id)}
                              className={`h-[22px] shrink-0 rounded-full border px-2.5 text-[10px] font-normal whitespace-nowrap transition-all flex items-center justify-center ${
                                active
                                  ? "bg-black text-[#CCFF00] border-black shadow-[0_2px_6px_rgba(0,0,0,0.10)]"
                                  : "bg-white/90 text-gray-700 border-white/80 shadow-[0_1px_4px_rgba(0,0,0,0.035)] hover:text-black"
                              }`}
                            >
                              {form.name}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "list" && (
              <div className="space-y-1.5">
                <div>
                  <div className="grid grid-cols-4 gap-2">
                    {supplyCategoryConfig.map((category) => {
                      const isAll = category.id === "all";
                      const categoryId = category.id as SupplyCategoryId;
                      const active = isAll
                        ? listSupplyCategories.length === 0
                        : listSupplyCategories.includes(categoryId);
                      const label = isAll ? "全部方式" : category.name;
                      return (
                        <button
                          key={`header-list-${category.id}`}
                          onClick={() => {
                            if (isAll) {
                              setListSupplyCategories([]);
                            } else {
                              setListSupplyCategories((current) =>
                                current.includes(categoryId)
                                  ? current.filter((id) => id !== categoryId)
                                  : [...current, categoryId],
                              );
                            }
                            setListSupplyForm("");
                          }}
                          className={`h-8 rounded-[12px] border px-2 text-[10px] font-black whitespace-nowrap transition-all flex items-center justify-center ${
                            active
                              ? "bg-black text-[#CCFF00] border-black shadow-[0_4px_10px_rgba(0,0,0,0.14)]"
                              : "bg-white text-gray-700 border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:text-black"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {listSupplyCategories.length > 0 && (
                  <div className="overflow-x-auto scrollbar-hide">
                    <div className="flex gap-1.5 min-w-max">
                      {listSupplyCategories
                        .flatMap((category) => supplyFormConfig[category] || [])
                        .map((form) => {
                          const active = listSupplyForm === form.id;
                          return (
                            <button
                              key={`header-list-form-${form.id}`}
                              onClick={() =>
                                setListSupplyForm(active ? "" : form.id)
                              }
                              className={`h-[22px] shrink-0 rounded-full border px-2.5 text-[10px] font-normal whitespace-nowrap transition-all flex items-center justify-center ${
                                active
                                  ? "bg-black text-[#CCFF00] border-black shadow-[0_2px_6px_rgba(0,0,0,0.10)]"
                                  : "bg-white/90 text-gray-700 border-white/80 shadow-[0_1px_4px_rgba(0,0,0,0.035)] hover:text-black"
                              }`}
                            >
                              {form.name}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "orders" && (
              <div className="grid grid-cols-4 gap-2">
                {[
                  {
                    id: "all" as const,
                    label: "全部订单",
                  },
                  { id: "sales" as const, label: "出货订单" },
                  { id: "procurement" as const, label: "我的进货" },
                  { id: "subordinate" as const, label: "下级订单" },
                ].map((tab) => {
                  const active = orderType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setOrderType(tab.id);
                        setOrderFilterStatus("all");
                        setOrderFilterTags([]);
                        setOrderShowFilters(false);
                      }}
                      className={`h-8 rounded-[12px] border px-2 text-[10px] font-black whitespace-nowrap transition-all flex items-center justify-center ${
                        active
                          ? "bg-black text-[#CCFF00] border-black shadow-[0_4px_10px_rgba(0,0,0,0.14)]"
                          : "bg-white text-gray-700 border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:text-black"
                      }`}
                    >
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Search & Filter Bar - 搜索和筛选栏 */}
            <div className="bg-black/10 p-1.5 rounded-[13px] flex items-center gap-1">
              {/* Search Input Area */}
              <div className="flex-1 min-w-[106px] bg-white rounded-[8px] h-7 flex items-center shadow-sm px-2.5 py-0">
                <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
                <input
                  type="text"
                  value={
                    activeTab === "orders" ? orderSearchQuery : searchQuery
                  }
                  onChange={(e) => {
                    if (activeTab === "orders") {
                      setOrderSearchQuery(e.target.value);
                    } else {
                      setSearchQuery(e.target.value);
                    }
                  }}
                  placeholder={
                    activeTab === "orders"
                      ? "搜索订单号、商品、客户..."
                      : "搜索爆款商品..."
                  }
                  className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
                />
              </div>

              {(activeTab === "products" || activeTab === "list") &&
                renderFilterTools({ includeChannelStock: false })}

              {/* Sort Button */}
              {activeTab !== "orders" && (
                <button
                  onClick={() => setShowSortMenu(!showSortMenu)}
                  className="h-7 px-2 rounded-[8px] transition-all flex items-center justify-center shadow-sm bg-white text-gray-700 hover:text-black relative text-[8px] font-black"
                >
                  <ArrowUpDown className="w-2.5 h-2.5" />
                  <span className="ml-0.5">排序</span>
                  {currentSort !== "ai_recommended" && (
                    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#CCFF00] rounded-full border border-black" />
                  )}
                </button>
              )}
              {(activeTab === "products" || activeTab === "list") &&
                renderFilterTools({ includeFilter: false })}

              {activeTab === "orders" && (
                <>
                  <button
                    onClick={() => setOrderShowFilters(!orderShowFilters)}
                    className={`h-7 px-2 rounded-[8px] transition-all flex items-center justify-center shadow-sm relative text-[8px] font-black gap-0.5 ${
                      orderShowFilters ||
                      orderFilterStatus !== "all" ||
                      orderFilterTags.length > 0
                        ? "bg-black text-[#CCFF00]"
                        : "bg-white text-gray-700 hover:text-black"
                    }`}
                  >
                    <Filter className="w-2.5 h-2.5" />
                    筛选
                    {(orderFilterStatus !== "all" ||
                      orderFilterTags.length > 0) && (
                      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#CCFF00] rounded-full border border-black" />
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setOrderBatchMode(!orderBatchMode);
                      setOrderSelectedOrders([]);
                    }}
                    className={`h-7 px-2 rounded-[8px] transition-all flex items-center justify-center shadow-sm relative text-[8px] font-black gap-0.5 ${
                      orderBatchMode
                        ? "bg-black text-[#CCFF00]"
                        : "bg-white text-gray-700 hover:text-black"
                    }`}
                  >
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    {orderBatchMode
                      ? `${orderSelectedOrders.length}单`
                      : "批量"}
                  </button>
                </>
              )}

              {/* Filter Button */}
              {false && (
                <button
                  onClick={() => setShowFilterDrawer(true)}
                  className="h-7 w-7 rounded-[8px] transition-all flex items-center justify-center shadow-sm bg-black text-[#CCFF00] hover:bg-gray-800 relative"
                >
                  <Filter className="w-2.5 h-2.5" />
                  {drawerFilterCount > 0 && (
                    <div className="absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-1 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-[8px] font-bold text-white leading-none">
                        {drawerFilterCount}
                      </span>
                    </div>
                  )}
                </button>
              )}
            </div>

            {activeTab === "products" && canFilterSources && (
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex gap-1.5 min-w-max">
                  {sources.map((source) => {
                    const active = selectedSources.includes(source.id);
                    return (
                      <button
                        key={`header-source-${source.id}`}
                        onClick={() =>
                          setSelectedSources(
                            toggleSelection(selectedSources, source.id, "all"),
                          )
                        }
                        className={`h-7 shrink-0 rounded-[10px] border px-3 text-[10px] font-bold transition-all ${
                          active
                            ? "bg-black text-[#CCFF00] border-black shadow-[0_3px_8px_rgba(0,0,0,0.12)]"
                            : "bg-white/90 text-gray-800 border-white/80 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
                        }`}
                      >
                        {source.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {(activeTab === "products" || activeTab === "list") &&
              renderActiveFilterChips()}

            {/* 收单渠道和展示模式切换按钮组 - 仅在"选品中心"Tab激活时显示 */}
            {false && activeTab === "products" && (
              <div className="flex justify-between items-center gap-1">
                {/* 渠道匹配优先开关 */}
                <button
                  onClick={() => setChannelMatchPriority(!channelMatchPriority)}
                  className={`px-2 py-0.5 rounded-md text-[8px] font-bold transition-all flex items-center gap-1 ${
                    channelMatchPriority
                      ? "bg-black text-[#CCFF00]"
                      : "bg-white/60 text-gray-600 border border-gray-300"
                  }`}
                >
                  <Target className="w-2.5 h-2.5" />
                  渠道匹配
                  {channelMatchPriority && <Check className="w-2.5 h-2.5" />}
                </button>

                <div className="flex gap-1">
                  {/* 收单渠道按钮 */}
                  <div className="relative">
                    <button
                      onClick={() =>
                        setShowChannelDropdown(!showChannelDropdown)
                      }
                      className="px-1.5 py-0.5 rounded-md text-[8px] font-bold transition-all flex items-center gap-0.5 bg-black text-[#CCFF00] shadow-sm hover:bg-gray-900"
                    >
                      <Store className="w-2.5 h-2.5" />
                      {myChannels.length > 0
                        ? `收单(${myChannels.length})`
                        : "收单"}
                      <svg
                        className={`w-2.5 h-2.5 transition-transform ${showChannelDropdown ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {/* 点击外部关闭下拉菜单的遮罩 */}
                    {showChannelDropdown && (
                      <div
                        className="fixed inset-0 z-[998]"
                        onClick={() => setShowChannelDropdown(false)}
                      />
                    )}

                    {/* 下拉菜单 - 白底极简风格 */}
                    {showChannelDropdown && (
                      <div className="fixed left-1/2 bottom-4 -translate-x-1/2 w-[calc(100vw-32px)] max-w-[360px] bg-white border border-gray-200 rounded-2xl shadow-2xl z-[999] overflow-hidden">
                        {/* 标题栏 */}
                        <div className="bg-white px-3 py-2 flex items-center justify-between border-b border-gray-100">
                          <div className="flex items-center gap-2">
                            <div className="h-1 w-8 rounded-full bg-gray-200" />
                            <span className="text-[13px] font-black text-gray-900">
                              收单渠道
                            </span>
                            {myChannels.length > 0 && (
                              <span className="text-[10px] font-black text-black bg-[#CCFF00] px-1.5 py-0.5 rounded-full">
                                {myChannels.length}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => setShowChannelDropdown(false)}
                            className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        {/* 渠道列表 */}
                        <div className="p-2 max-h-[54vh] overflow-y-auto grid grid-cols-2 gap-1.5">
                          {officialChannels.map((channel) => {
                            const isSelected = myChannels.includes(channel.id);
                            return (
                              <button
                                key={channel.id}
                                onClick={() => {
                                  if (isSelected) {
                                    setMyChannels((prev) =>
                                      prev.filter((id) => id !== channel.id),
                                    );
                                  } else {
                                    setMyChannels((prev) => [
                                      ...prev,
                                      channel.id,
                                    ]);
                                  }
                                }}
                                className={`h-8 px-2 rounded-lg text-[10px] transition-all flex items-center gap-1.5 border ${
                                  isSelected
                                    ? "bg-black text-[#CCFF00] border-black"
                                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                }`}
                              >
                                {renderChannelLogo(channel.id)}
                                <span className="flex-1 font-bold text-left truncate">
                                  {channel.name}
                                </span>
                                {isSelected && (
                                  <Check className="w-3 h-3 flex-shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 库存数量按钮 */}
                  <div className="relative">
                    <button
                      onClick={() => setShowStockDropdown(!showStockDropdown)}
                      className={`px-1.5 py-0.5 rounded-md text-[8px] font-bold transition-all flex items-center gap-0.5 shadow-sm ${
                        filterState.stockStatus.length > 0
                          ? "bg-black text-[#CCFF00]"
                          : "bg-white/70 text-gray-700 border border-gray-300"
                      }`}
                    >
                      <Package className="w-2.5 h-2.5" />
                      库存
                      {filterState.stockStatus.length > 0 && (
                        <span className="ml-0.5 h-3 min-w-3 px-0.5 rounded-full bg-[#CCFF00] text-black text-[7px] font-black leading-3 text-center">
                          1
                        </span>
                      )}
                      <ChevronDown
                        className={`w-2.5 h-2.5 transition-transform ${showStockDropdown ? "rotate-180" : ""}`}
                      />
                    </button>

                    {showStockDropdown && (
                      <div
                        className="fixed inset-0 z-[998]"
                        onClick={() => setShowStockDropdown(false)}
                      />
                    )}

                    {showStockDropdown && (
                      <div className="fixed left-1/2 bottom-4 -translate-x-1/2 w-[calc(100vw-32px)] max-w-[320px] bg-white border border-gray-200 rounded-2xl shadow-2xl z-[999] overflow-hidden">
                        <div className="px-3 py-2 flex items-center justify-between border-b border-gray-100">
                          <div className="flex items-center gap-2">
                            <div className="h-1 w-8 rounded-full bg-gray-200" />
                            <span className="text-[13px] font-black text-gray-900">
                              库存数量
                            </span>
                          </div>
                          <button
                            onClick={() => setShowStockDropdown(false)}
                            className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="p-2 grid grid-cols-2 gap-1.5">
                          {stockQuantityOptions.map((option) => {
                            const selected =
                              option.id === "all"
                                ? filterState.stockStatus.length === 0
                                : filterState.stockStatus.includes(option.id);
                            return (
                              <button
                                key={option.id}
                                onClick={() => {
                                  setFilterState((prev) => ({
                                    ...prev,
                                    stockStatus:
                                      option.id === "all" ? [] : [option.id],
                                  }));
                                  setShowStockDropdown(false);
                                }}
                                className={`h-8 px-2 rounded-lg text-[10px] font-bold flex items-center justify-between border ${
                                  selected
                                    ? "bg-black text-[#CCFF00] border-black"
                                    : "text-gray-700 hover:bg-gray-50 border-gray-200"
                                }`}
                              >
                                <span>{option.name}</span>
                                {selected && <Check className="w-3 h-3" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      const modes: Array<
                        "standard" | "detailed" | "list" | "decoration"
                      > = ["standard", "detailed", "list", "decoration"];
                      const currentIndex = modes.indexOf(displayMode);
                      const nextIndex = (currentIndex + 1) % modes.length;
                      setDisplayMode(modes[nextIndex]);
                    }}
                    className="px-1.5 py-0.5 rounded-md text-[8px] font-bold transition-all flex items-center gap-0.5 bg-white text-black shadow-sm hover:bg-gray-50 border border-black"
                  >
                    {displayMode === "standard" && (
                      <>
                        <Grid className="w-2.5 h-2.5" />
                        标准
                      </>
                    )}
                    {displayMode === "detailed" && (
                      <>
                        <Layers className="w-2.5 h-2.5" />
                        详细
                      </>
                    )}
                    {displayMode === "list" && (
                      <>
                        <svg
                          className="w-2.5 h-2.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <line x1="8" y1="6" x2="21" y2="6" />
                          <line x1="8" y1="12" x2="21" y2="12" />
                          <line x1="8" y1="18" x2="21" y2="18" />
                          <line x1="3" y1="6" x2="3.01" y2="6" />
                          <line x1="3" y1="12" x2="3.01" y2="12" />
                          <line x1="3" y1="18" x2="3.01" y2="18" />
                        </svg>
                        列表
                      </>
                    )}
                    {displayMode === "decoration" && (
                      <>
                        <Sparkles className="w-2.5 h-2.5" />
                        装修
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Content Area - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === "products" && (
              <motion.div
                key="products"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full bg-[#F5F7F9]"
              >
                <FilterPanel isOpen={showFilters} />

                {/* 项目信息卡 */}
                {selectedProjectId && (
                  <>
                    <ProjectInfoCard />
                    <ProjectFeaturedProducts />
                  </>
                )}

                <div className="px-4 pt-1 pb-0.5 bg-[#F5F7F9]">
                  <div className="overflow-x-auto scrollbar-hide">
                    <div className="flex gap-1 min-w-max">
                      {authFilterConfig.map((auth) => {
                        const active = authFilter === auth.id;

                        return (
                          <button
                            key={auth.id}
                            onClick={() => setAuthFilter(auth.id)}
                            className={`h-5 shrink-0 rounded-[8px] border px-2.5 text-[9px] font-semibold whitespace-nowrap transition-all flex items-center justify-center gap-1 ${
                              active
                                ? "bg-black text-[#CCFF00] border-black shadow-[0_4px_10px_rgba(0,0,0,0.14)]"
                                : "bg-white text-gray-700 border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:text-black"
                            }`}
                          >
                            <span>{auth.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Products List */}
                <div className="flex-1 overflow-y-auto px-[16px] py-[0px] m-[0px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  {(() => {
                    const totalPages = Math.max(
                      1,
                      Math.ceil(sortedProducts.length / itemsPerPage),
                    );

                    return (
                      <>
                        <CompactListPager
                          label={selectedProjectId ? "全部商品" : "所有货源"}
                          count={sortedProducts.length}
                          currentPage={currentPage}
                          totalPages={totalPages}
                          itemsPerPage={itemsPerPage}
                          onItemsPerPageChange={(value) => {
                            setItemsPerPage(value);
                            setCurrentPage(1);
                          }}
                          onPageChange={setCurrentPage}
                          viewControl={renderViewTool()}
                        />

                        {/* 商品展示区域 - 根据展示模式切换 */}
                        {(() => {
                          const startIndex = (currentPage - 1) * itemsPerPage;
                          const endIndex = startIndex + itemsPerPage;
                          const paginatedProducts = sortedProducts.slice(
                            startIndex,
                            endIndex,
                          );
                          return paginatedProducts.map((product, index) => {
                            const isSelected = localSelectedIds.includes(
                              product.id,
                            );

                            // 映射数据结构以适配ProductCard
                            const mappedProduct = {
                              ...product,
                              marketPrice: product.price,
                              submitDate: "2024-01-15",
                              // 确保授权相关字段传递给 ProductCard
                              needsAuth: product.needsAuth,
                              authStatus: product.authStatus,
                              authProject: product.authProject,
                            };

                            // 标准卡片模式（使用现有 ProductCard）
                            if (displayMode === "standard") {
                              return (
                                <ProductCard
                                  key={product.id}
                                  product={mappedProduct}
                                  index={index}
                                  mode="supply"
                                  productTypes={productTypes}
                                  role={role}
                                  isBatchMode={localBatchMode}
                                  isSelected={isSelected}
                                  onToggleSelect={() => {
                                    if (localSelectedIds.includes(product.id)) {
                                      setLocalSelectedIds((prev) =>
                                        prev.filter((i) => i !== product.id),
                                      );
                                    } else {
                                      setLocalSelectedIds((prev) => [
                                        ...prev,
                                        product.id,
                                      ]);
                                    }
                                  }}
                                  onCardClick={() => {
                                    if (!localBatchMode) {
                                      handleShowProductDetail(mappedProduct);
                                    }
                                  }}
                                  onNavigate={onNavigate}
                                  onAddToList={handleAddToList}
                                  onQuickSelect={handleQuickSelect}
                                  onAuthAction={handleAuthAction}
                                  isInList={listItems.includes(product.id)}
                                  comboItems={product.comboItems}
                                  authStatus={
                                    // 授权状态必须始终传给商品卡，避免切到“未授权”筛选后丢失灰遮罩
                                    product.needsAuth
                                      ? {
                                          type:
                                            product.authStatus === "authorized"
                                              ? ("authorized" as const)
                                              : ("need_auth" as const),
                                          label:
                                            product.authStatus === "authorized"
                                              ? "已授权"
                                              : product.authStatus ===
                                                  "applying"
                                                ? "申请中"
                                                : "未授权",
                                          message:
                                            product.authStatus === "authorized"
                                              ? undefined
                                              : product.authStatus ===
                                                  "applying"
                                                ? `授权申请审核中 - ${product.authProject || ""}`
                                                : `未获得「${product.authProject || "项目"}」授权，申请通过后可经营`,
                                        }
                                      : undefined
                                  }
                                />
                              );
                            }

                            // 列表模式 - 紧凑列表显示，适合批量操作
                            if (displayMode === "list") {
                              return (
                                <div
                                  key={product.id}
                                  onClick={() => {
                                    if (!localBatchMode) {
                                      handleShowProductDetail(mappedProduct);
                                    }
                                  }}
                                  className={`bg-white border-b px-3 py-2 hover:bg-gray-50 transition-colors cursor-pointer flex items-center gap-3 relative ${
                                    product.needsAuth &&
                                    product.authStatus !== "authorized"
                                      ? "border-l-4 border-l-orange-500 bg-orange-50/30"
                                      : "border-gray-100"
                                  }`}
                                >
                                  {/* 授权状态小角标 */}
                                  {product.needsAuth &&
                                    product.authStatus !== "authorized" && (
                                      <div className="absolute top-1 right-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                                      </div>
                                    )}
                                  {/* 批量选择 */}
                                  {localBatchMode && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (
                                          localSelectedIds.includes(product.id)
                                        ) {
                                          setLocalSelectedIds((prev) =>
                                            prev.filter(
                                              (i) => i !== product.id,
                                            ),
                                          );
                                        } else {
                                          setLocalSelectedIds((prev) => [
                                            ...prev,
                                            product.id,
                                          ]);
                                        }
                                      }}
                                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                                        isSelected
                                          ? "bg-black border-black"
                                          : "bg-white border-gray-300"
                                      }`}
                                    >
                                      {isSelected && (
                                        <Check className="w-3 h-3 text-[#CCFF00]" />
                                      )}
                                    </button>
                                  )}

                                  {/* 商品图片 */}
                                  <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                                    <img
                                      src={product.image}
                                      alt={product.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>

                                  {/* 商品信息 */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1 mb-0.5">
                                      <h4 className="text-[10px] font-bold text-black truncate">
                                        {product.name}
                                      </h4>
                                      {product.needsAuth &&
                                        product.authStatus !== "authorized" && (
                                          <div className="px-1 py-0.5 rounded bg-orange-500 flex-shrink-0">
                                            <span className="text-[6px] font-bold text-white">
                                              未授权
                                            </span>
                                          </div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 mt-0.5">
                                      <span className="text-[8px] text-gray-500">
                                        {product.supplier}
                                      </span>
                                      <div className="px-1 py-0.5 rounded bg-black">
                                        <span className="text-[7px] font-bold text-white">
                                          {product.supplyMethod}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* 价格 */}
                                  <div className="flex flex-col items-end flex-shrink-0">
                                    <span className="text-[11px] font-bold text-black">
                                      ¥{product.cost}
                                    </span>
                                    <div className="px-1 py-0.5 rounded bg-green-50 border border-green-200 mt-0.5">
                                      <span className="text-[7px] font-bold text-green-600">
                                        {product.profitMargin.toFixed(0)}%
                                      </span>
                                    </div>
                                  </div>

                                  {/* 操作按钮 */}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAddToList(product.id);
                                    }}
                                    className="w-6 h-6 rounded bg-white border border-black flex items-center justify-center flex-shrink-0 hover:bg-gray-50"
                                  >
                                    <Plus className="w-3 h-3 text-black" />
                                  </button>
                                </div>
                              );
                            }

                            // 装修模式 - 用于挑选首页/活动商品
                            if (displayMode === "decoration") {
                              return (
                                <div
                                  key={product.id}
                                  onClick={() => {
                                    if (!localBatchMode) {
                                      handleShowProductDetail(mappedProduct);
                                    }
                                  }}
                                  className={`bg-white rounded-lg overflow-hidden relative hover:shadow-lg transition-all cursor-pointer ${
                                    product.needsAuth &&
                                    product.authStatus !== "authorized"
                                      ? "border-2 border-orange-300"
                                      : "border-2 border-gray-200 hover:border-[#CCFF00]"
                                  }`}
                                >
                                  {/* 授权状态角标 */}
                                  {product.needsAuth &&
                                    product.authStatus !== "authorized" && (
                                      <div className="absolute top-0 left-0 bg-orange-500 text-white px-2 py-0.5 rounded-br-lg z-10">
                                        <span className="text-[7px] font-bold">
                                          未授权
                                        </span>
                                      </div>
                                    )}

                                  {/* 选中指示器 */}
                                  {isSelected && (
                                    <div className="absolute top-0 right-0 w-8 h-8 bg-[#CCFF00] rounded-bl-lg flex items-center justify-center z-10">
                                      <Check className="w-4 h-4 text-black" />
                                    </div>
                                  )}

                                  {/* 商品图片 */}
                                  <div className="relative w-full aspect-square bg-gray-100">
                                    <img
                                      src={product.image}
                                      alt={product.name}
                                      className="w-full h-full object-cover"
                                    />
                                    {/* 叠加信息 */}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                                      <div className="flex items-center gap-1">
                                        <div className="px-1.5 py-0.5 rounded bg-[#CCFF00]">
                                          <span className="text-[7px] font-bold text-black">
                                            {product.supplyMethod}
                                          </span>
                                        </div>
                                        <div className="px-1.5 py-0.5 rounded bg-green-500">
                                          <span className="text-[7px] font-bold text-white">
                                            {product.profitMargin.toFixed(0)}%
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* 商品信息 */}
                                  <div className="p-2">
                                    <h4 className="text-[9px] font-bold text-black line-clamp-2 mb-1">
                                      {product.name}
                                    </h4>
                                    <div className="flex items-center justify-between">
                                      <span className="text-[11px] font-bold text-black">
                                        ¥{product.cost}
                                      </span>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (
                                            localSelectedIds.includes(
                                              product.id,
                                            )
                                          ) {
                                            setLocalSelectedIds((prev) =>
                                              prev.filter(
                                                (i) => i !== product.id,
                                              ),
                                            );
                                          } else {
                                            setLocalSelectedIds((prev) => [
                                              ...prev,
                                              product.id,
                                            ]);
                                          }
                                        }}
                                        className={`px-2 py-1 rounded text-[7px] font-bold transition-all ${
                                          isSelected
                                            ? "bg-[#CCFF00] text-black"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                                      >
                                        {isSelected ? "已选" : "选择"}
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              );
                            }

                            // 详细卡片模式 - 显示更多价格/渠道/库存信息
                            return (
                              <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => {
                                  if (!localBatchMode) {
                                    handleShowProductDetail(mappedProduct);
                                  }
                                }}
                                className={`bg-white rounded-lg overflow-hidden relative hover:border-gray-300 transition-all cursor-pointer ${
                                  product.needsAuth &&
                                  product.authStatus !== "authorized"
                                    ? "border-2 border-orange-300 shadow-[0_0_0_3px_rgba(251,146,60,0.1)]"
                                    : "border border-gray-200"
                                }`}
                              >
                                {/* 授权状态角标 - 右上角 */}
                                {product.needsAuth && (
                                  <div className="absolute top-0 right-0 z-20">
                                    {product.authStatus === "authorized" ? (
                                      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white px-2 py-1 rounded-bl-lg rounded-tr-lg flex items-center gap-1 shadow-lg">
                                        <Check className="w-3 h-3" />
                                        <span className="text-[8px] font-bold">
                                          已授权
                                        </span>
                                      </div>
                                    ) : (
                                      <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white px-2 py-1 rounded-bl-lg rounded-tr-lg flex items-center gap-1 shadow-lg animate-pulse">
                                        <Lock className="w-3 h-3" />
                                        <span className="text-[8px] font-bold">
                                          未授权
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* 未授权商品蒙层 */}
                                {product.needsAuth &&
                                  product.authStatus !== "authorized" && (
                                    <div className="absolute inset-0 bg-white/40 backdrop-blur-[0.5px] z-10 pointer-events-none rounded-lg">
                                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent"></div>
                                    </div>
                                  )}

                                {/* 批量选择模式 */}
                                {localBatchMode && (
                                  <div className="absolute top-3 left-3 z-20">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (
                                          localSelectedIds.includes(product.id)
                                        ) {
                                          setLocalSelectedIds((prev) =>
                                            prev.filter(
                                              (i) => i !== product.id,
                                            ),
                                          );
                                        } else {
                                          setLocalSelectedIds((prev) => [
                                            ...prev,
                                            product.id,
                                          ]);
                                        }
                                      }}
                                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                        isSelected
                                          ? "bg-black border-black"
                                          : "bg-white border-gray-300"
                                      }`}
                                    >
                                      {isSelected && (
                                        <Check className="w-4 h-4 text-[#CCFF00]" />
                                      )}
                                    </button>
                                  </div>
                                )}

                                {/* 主要内容 */}
                                <div className="p-3">
                                  {/* 商品图片和基本信息 */}
                                  <div className="flex gap-3 mb-3">
                                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                                      <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <h4 className="text-[11px] font-bold text-black line-clamp-2 mb-1.5">
                                        {product.name}
                                      </h4>
                                      <p className="text-[9px] text-gray-500 font-medium mb-2">
                                        {product.supplier}
                                      </p>

                                      {/* 价格信息 - 根据商品类型显示 */}
                                      <div className="flex items-center gap-2">
                                        {product.productType === "cps" ? (
                                          // CPS商品：显示佣金和佣金率
                                          <>
                                            <div className="flex items-baseline gap-0.5">
                                              <span className="text-[8px] font-bold text-purple-400">
                                                佣金
                                              </span>
                                              <span className="text-[11px] font-bold text-purple-600">
                                                ¥{product.profit}
                                              </span>
                                            </div>
                                            <div className="px-1.5 py-0.5 rounded bg-purple-50 border border-purple-200">
                                              <span className="text-[8px] font-bold text-purple-600">
                                                {product.profitMargin.toFixed(
                                                  0,
                                                )}
                                                %
                                              </span>
                                            </div>
                                            <div className="px-1.5 py-0.5 rounded bg-yellow-50 border border-yellow-200">
                                              <span className="text-[8px] font-bold text-yellow-600">
                                                零成本
                                              </span>
                                            </div>
                                          </>
                                        ) : product.productType === "combo" ? (
                                          // 组合套餐：显示套餐价和优惠
                                          <>
                                            <div className="flex items-baseline gap-0.5">
                                              <span className="text-[8px] font-bold text-gray-400">
                                                套餐价
                                              </span>
                                              <span className="text-[11px] font-bold text-black">
                                                ¥{product.price}
                                              </span>
                                            </div>
                                            <div className="w-px h-2.5 bg-gray-200"></div>
                                            <div className="flex items-baseline gap-0.5">
                                              <span className="text-[8px] font-bold text-gray-400">
                                                利润
                                              </span>
                                              <span className="text-[11px] font-bold text-green-600">
                                                ¥{product.profit}
                                              </span>
                                            </div>
                                            <div className="px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200">
                                              <span className="text-[8px] font-bold text-blue-600">
                                                套餐
                                              </span>
                                            </div>
                                          </>
                                        ) : (
                                          // 普通商品：显示成本和利润
                                          <>
                                            <div className="flex items-baseline gap-0.5">
                                              <span className="text-[8px] font-bold text-gray-400">
                                                成本
                                              </span>
                                              <span className="text-[11px] font-bold text-black">
                                                ¥{product.cost}
                                              </span>
                                            </div>
                                            <div className="w-px h-2.5 bg-gray-200"></div>
                                            <div className="flex items-baseline gap-0.5">
                                              <span className="text-[8px] font-bold text-gray-400">
                                                利润
                                              </span>
                                              <span className="text-[11px] font-bold text-green-600">
                                                ¥{product.profit}
                                              </span>
                                            </div>
                                            <div className="px-1.5 py-0.5 rounded bg-green-50 border border-green-200">
                                              <span className="text-[8px] font-bold text-green-600">
                                                {product.profitMargin.toFixed(
                                                  0,
                                                )}
                                                %
                                              </span>
                                            </div>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* 进货形式标签 */}
                                  <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                                    {/* 授权状态标签 - 优先显示 */}
                                    {product.needsAuth && (
                                      <div
                                        className={`px-2 py-1 rounded-lg border flex items-center gap-1 ${
                                          product.authStatus === "authorized"
                                            ? "bg-green-500 border-green-600"
                                            : "bg-orange-500 border-orange-600 animate-pulse"
                                        }`}
                                      >
                                        {product.authStatus === "authorized" ? (
                                          <>
                                            <Check className="w-2.5 h-2.5 text-white" />
                                            <span className="text-[9px] font-bold text-white">
                                              已授权
                                            </span>
                                          </>
                                        ) : (
                                          <>
                                            <Lock className="w-2.5 h-2.5 text-white" />
                                            <span className="text-[9px] font-bold text-white">
                                              未授权
                                            </span>
                                          </>
                                        )}
                                      </div>
                                    )}

                                    {/* 进货形式 */}
                                    <div
                                      className={`px-2 py-1 rounded-lg border ${
                                        product.productType === "cps"
                                          ? "bg-gradient-to-r from-purple-600 to-purple-500 border-purple-600"
                                          : product.productType === "combo"
                                            ? "bg-gradient-to-r from-blue-600 to-blue-500 border-blue-600"
                                            : "bg-black border-black"
                                      }`}
                                    >
                                      <span className="text-[9px] font-bold text-white">
                                        {product.supplyMethod}
                                      </span>
                                    </div>

                                    {/* 产品类型 */}
                                    <div className="px-2 py-1 rounded-lg bg-white border border-gray-200">
                                      <span className="text-[9px] font-bold text-gray-600">
                                        {productTypes.find(
                                          (t) => t.id === product.productType,
                                        )?.name || product.category}
                                      </span>
                                    </div>

                                    {/* 其他标签 */}
                                    {product.tags &&
                                      product.tags
                                        .slice(0, 1)
                                        .map((tag: string) => (
                                          <div
                                            key={tag}
                                            className="px-2 py-1 rounded-lg bg-white border border-gray-200"
                                          >
                                            <span className="text-[9px] font-bold text-gray-400">
                                              {tag}
                                            </span>
                                          </div>
                                        ))}
                                  </div>

                                  {/* 供货配置 - 与筛选器风格统一 */}
                                  <div
                                    className={`rounded-lg p-2.5 border mb-3 ${
                                      product.needsAuth &&
                                      product.authStatus !== "authorized"
                                        ? "bg-orange-50/50 border-orange-200"
                                        : "bg-gray-50 border-gray-200"
                                    }`}
                                  >
                                    {/* 授权状态信息 - 未授权商品显示 */}
                                    {product.needsAuth && (
                                      <div className="mb-2 pb-2 border-b border-gray-200">
                                        <div className="flex items-center gap-1 mb-1">
                                          <Lock className="w-2.5 h-2.5 text-orange-500" />
                                          <span className="text-[8px] font-bold text-orange-500 uppercase">
                                            授权状态
                                          </span>
                                        </div>
                                        {product.authStatus === "authorized" ? (
                                          <div className="flex items-center gap-1">
                                            <Check className="w-3 h-3 text-green-600" />
                                            <span className="text-[9px] font-bold text-green-600">
                                              已获得授权，可正常使用
                                            </span>
                                          </div>
                                        ) : (
                                          <div className="space-y-1">
                                            <div className="flex items-center gap-1">
                                              <AlertCircle className="w-3 h-3 text-orange-600" />
                                              <span className="text-[9px] font-bold text-orange-600">
                                                未授权，申请项目授权后使用
                                              </span>
                                            </div>
                                            {product.authProject && (
                                              <div className="text-[8px] text-gray-500">
                                                所属项目：
                                                <span className="font-bold text-gray-700">
                                                  {product.authProject}
                                                </span>
                                              </div>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    )}

                                    <div className="grid grid-cols-3 gap-2 mb-2">
                                      {/* 供货模式 */}
                                      <div>
                                        <div className="flex items-center gap-1 mb-1">
                                          <Package className="w-2.5 h-2.5 text-gray-400" />
                                          <span className="text-[8px] font-bold text-gray-400 uppercase">
                                            供货
                                          </span>
                                        </div>
                                        <span className="text-[9px] font-bold text-black">
                                          {product.supplyMethod.includes("代发")
                                            ? "一件代发"
                                            : "批量采购"}
                                        </span>
                                      </div>

                                      {/* 结算方式 */}
                                      <div>
                                        <div className="flex items-center gap-1 mb-1">
                                          <CreditCard className="w-2.5 h-2.5 text-gray-400" />
                                          <span className="text-[8px] font-bold text-gray-400 uppercase">
                                            结算
                                          </span>
                                        </div>
                                        <span className="text-[9px] font-bold text-black">
                                          {product.supplyMethod.includes("官方")
                                            ? "官方"
                                            : "直收"}
                                        </span>
                                      </div>

                                      {/* 库存数量 - CPS和一件代发不显示库存 */}
                                      <div>
                                        <div className="flex items-center gap-1 mb-1">
                                          <Box className="w-2.5 h-2.5 text-gray-400" />
                                          <span className="text-[8px] font-bold text-gray-400 uppercase">
                                            库存
                                          </span>
                                        </div>
                                        {product.productType === "cps" ? (
                                          <span className="text-[9px] font-bold text-purple-600">
                                            无限
                                          </span>
                                        ) : product.supplyMethod.includes(
                                            "一件代发",
                                          ) ? (
                                          <span className="text-[9px] font-bold text-blue-600">
                                            无需囤货
                                          </span>
                                        ) : (
                                          <span className="text-[9px] font-bold text-black">
                                            {product.stock}
                                          </span>
                                        )}
                                      </div>
                                    </div>

                                    {/* 组合套餐内容 */}
                                    {product.productType === "combo" && (
                                      <div className="pt-2 border-t border-gray-200">
                                        <div className="flex items-center gap-1 mb-1.5">
                                          <Layers className="w-2.5 h-2.5 text-blue-400" />
                                          <span className="text-[8px] font-bold text-blue-400 uppercase">
                                            套餐内容
                                          </span>
                                        </div>
                                        <div className="space-y-1">
                                          <div className="text-[9px] text-gray-600">
                                            • 智能台灯 x1
                                          </div>
                                          <div className="text-[9px] text-gray-600">
                                            • 智能插座 x2
                                          </div>
                                          <div className="text-[9px] text-gray-600">
                                            • 温湿度传感器 x1
                                          </div>
                                        </div>
                                      </div>
                                    )}

                                    {/* CPS佣金详情 */}
                                    {product.productType === "cps" && (
                                      <div className="pt-2 border-t border-gray-200">
                                        <div className="flex items-center gap-1 mb-1.5">
                                          <DollarSign className="w-2.5 h-2.5 text-purple-400" />
                                          <span className="text-[8px] font-bold text-purple-400 uppercase">
                                            推广详情
                                          </span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2 text-[9px]">
                                          <div>
                                            <span className="text-gray-400">
                                              商品价格：
                                            </span>
                                            <span className="font-bold text-black">
                                              ¥{product.price || 190}
                                            </span>
                                          </div>
                                          <div>
                                            <span className="text-gray-400">
                                              佣金率：
                                            </span>
                                            <span className="font-bold text-purple-600">
                                              {product.profitMargin.toFixed(0)}%
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    )}

                                    {/* 官方收单渠道 - 仅限支持官方代销的商品 */}
                                    {product.supplyMethod.includes("官方") && (
                                      <div className="pt-2 border-t border-gray-200">
                                        <div className="flex items-center gap-1 mb-1.5">
                                          <Store className="w-2.5 h-2.5 text-gray-400" />
                                          <span className="text-[8px] font-bold text-gray-400 uppercase">
                                            可用渠道
                                          </span>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                          {[
                                            {
                                              name: "视频号",
                                              color: "#07C160",
                                              short: "视",
                                            },
                                            {
                                              name: "抖音",
                                              color: "#000000",
                                              short: "抖",
                                            },
                                            {
                                              name: "拼多多",
                                              color: "#E02E24",
                                              short: "拼",
                                            },
                                            {
                                              name: "小红书",
                                              color: "#FF2442",
                                              short: "红",
                                            },
                                            {
                                              name: "淘宝",
                                              color: "#FF6A00",
                                              short: "淘",
                                            },
                                            {
                                              name: "财运便利店",
                                              color: "#CCFF00",
                                              short: "财",
                                            },
                                            {
                                              name: "考生星球",
                                              color: "#4A90E2",
                                              short: "考",
                                            },
                                            {
                                              name: "营养补充剂",
                                              color: "#10B981",
                                              short: "营",
                                            },
                                            {
                                              name: "惊艳知识付费",
                                              color: "#8B5CF6",
                                              short: "惊",
                                            },
                                            {
                                              name: "AI歌手",
                                              color: "#EC4899",
                                              short: "AI歌",
                                            },
                                            {
                                              name: "AI超级广告",
                                              color: "#F59E0B",
                                              short: "AI广",
                                            },
                                            {
                                              name: "AI自媒体",
                                              color: "#06B6D4",
                                              short: "AI媒",
                                            },
                                            {
                                              name: "AI创始人IP",
                                              color: "#EF4444",
                                              short: "AI IP",
                                            },
                                          ].map((channel) => (
                                            <div
                                              key={channel.name}
                                              className="w-5 h-5 rounded-full flex items-center justify-center border-2"
                                              style={{
                                                backgroundColor: channel.color,
                                                borderColor:
                                                  channel.color === "#CCFF00"
                                                    ? "#000000"
                                                    : channel.color,
                                              }}
                                            >
                                              <span
                                                className="text-[8px] font-bold"
                                                style={{
                                                  color:
                                                    channel.color ===
                                                      "#CCFF00" ||
                                                    channel.color === "#E02E24"
                                                      ? "#000000"
                                                      : "#FFFFFF",
                                                }}
                                              >
                                                {channel.short}
                                              </span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  {/* 操作按钮 - 与筛选器按钮风格统一 */}
                                  <div className="flex gap-2">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleAddToList(product.id);
                                      }}
                                      className={`flex-1 h-9 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 border ${
                                        listItems.includes(product.id)
                                          ? "bg-white text-black border-gray-300"
                                          : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                                      }`}
                                    >
                                      {listItems.includes(product.id) ? (
                                        <>
                                          <Check className="w-3.5 h-3.5" />
                                          已加清单
                                        </>
                                      ) : (
                                        <>
                                          <Plus className="w-3.5 h-3.5" />
                                          加入清单
                                        </>
                                      )}
                                    </button>
                                    {/* 主操作按钮 - 根据商品类型和状态动态变化 */}
                                    {(() => {
                                      // 判断商品状态
                                      const needsAuth =
                                        product.authStatus !== "authorized" &&
                                        product.needsAuth;
                                      const needsChannel = product.needsChannel;
                                      const isCPS =
                                        product.productType === "cps";
                                      const isCombo =
                                        product.productType === "combo";
                                      const isDropship =
                                        product.supplyMethod?.includes("代发");

                                      // 优先级1：需要授权
                                      if (needsAuth) {
                                        return (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleAuthAction(
                                                product,
                                                product.authStatus ===
                                                  "applying"
                                                  ? "查看进度"
                                                  : "申请授权",
                                              );
                                            }}
                                            className="flex-1 h-9 rounded-lg text-[11px] font-bold bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-orange-200 relative overflow-hidden group"
                                          >
                                            {/* 动画光效 */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                            <Lock className="w-3.5 h-3.5 relative z-10" />
                                            <span className="relative z-10">
                                              {product.authStatus === "applying"
                                                ? "查看进度"
                                                : "申请授权"}
                                            </span>
                                          </button>
                                        );
                                      }

                                      // 平台端微信小店 CPS：先完成 MCN / 团长账号绑定，再处理普通收单渠道。
                                      if (
                                        role === "platform" &&
                                        isCPS &&
                                        isWechatCpsProduct(product) &&
                                        !hasValidWechatCpsAccount()
                                      ) {
                                        return (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              toast.info(
                                                "请先绑定微信小店 CPS 的 MCN / 团长账号",
                                              );
                                              onNavigate?.("platform_config", {
                                                returnTo: "purchase",
                                                productData: product,
                                                focus: "cps",
                                              });
                                            }}
                                            className="flex-1 h-9 rounded-lg text-[11px] font-bold bg-black text-[#CCFF00] hover:bg-gray-800 transition-all flex items-center justify-center gap-1.5"
                                          >
                                            <Link className="w-3.5 h-3.5" />
                                            绑定 CPS 账号
                                          </button>
                                        );
                                      }

                                      // 优先级2：需要绑定渠道
                                      if (needsChannel) {
                                        return (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleAuthAction(
                                                product,
                                                "去绑定",
                                              );
                                            }}
                                            className="flex-1 h-9 rounded-lg text-[11px] font-bold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center justify-center gap-1.5"
                                          >
                                            <Link className="w-3.5 h-3.5" />
                                            绑定渠道
                                          </button>
                                        );
                                      }

                                      // 优先级3：CPS商品
                                      if (isCPS) {
                                        return (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              if (
                                                role === "platform" &&
                                                isWechatCpsProduct(product) &&
                                                !hasValidWechatCpsAccount()
                                              ) {
                                                toast.info(
                                                  "请先绑定微信小店 CPS 的 MCN / 团长账号",
                                                );
                                                onNavigate?.(
                                                  "platform_config",
                                                  {
                                                    returnTo: "purchase",
                                                    productData: product,
                                                    focus: "cps",
                                                  },
                                                );
                                                return;
                                              }
                                              if (role === "platform") {
                                                onNavigate?.(
                                                  "platform_supply",
                                                  {
                                                    source: "purchase_cps",
                                                    productData: product,
                                                    focus: "cps",
                                                  },
                                                );
                                                return;
                                              }
                                              toast.info("打开CPS配置弹窗...");
                                            }}
                                            className="flex-1 h-9 rounded-lg text-[11px] font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 transition-all flex items-center justify-center gap-1.5"
                                          >
                                            <Settings className="w-3.5 h-3.5" />
                                            配置推广
                                          </button>
                                        );
                                      }

                                      // 优先级4：组合套餐
                                      if (isCombo) {
                                        return (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleShowProductDetail(
                                                mappedProduct,
                                              );
                                            }}
                                            className="flex-1 h-9 rounded-lg text-[11px] font-bold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center justify-center gap-1.5"
                                          >
                                            <Layers className="w-3.5 h-3.5" />
                                            查看套餐
                                          </button>
                                        );
                                      }

                                      // 优先级5：一件代发
                                      if (isDropship) {
                                        return (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleQuickSelect(product.id);
                                            }}
                                            className="flex-1 h-9 rounded-lg text-[11px] font-bold bg-black text-[#CCFF00] hover:bg-gray-800 transition-all flex items-center justify-center gap-1.5 border border-black"
                                          >
                                            <Truck className="w-3.5 h-3.5" />
                                            立即代发
                                          </button>
                                        );
                                      }

                                      // 默认：立即进货
                                      return (
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleQuickSelect(product.id);
                                          }}
                                          className="flex-1 h-9 rounded-lg text-[11px] font-bold bg-black text-[#CCFF00] hover:bg-gray-800 transition-all flex items-center justify-center gap-1.5 border border-black"
                                        >
                                          <ShoppingCart className="w-3.5 h-3.5" />
                                          立即进货
                                        </button>
                                      );
                                    })()}
                                  </div>
                                </div>
                              </motion.div>
                            );
                          });
                        })()}
                      </>
                    );
                  })()}
                </div>
              </motion.div>
            )}

            {activeTab === "list" && (
              <motion.div
                key="list"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full bg-[#F5F7F9]"
              >
                <div className="px-4 pt-1.5 pb-1 bg-[#F5F7F9] overflow-x-auto scrollbar-hide">
                  <div className="flex gap-2 min-w-max">
                    {[
                      {
                        id: "all",
                        label: "全部",
                        icon: ShoppingBag,
                        count:
                          listItems.length +
                          favoriteIds.length +
                          (cartItems?.size || 0),
                      },
                      {
                        id: "unauthorized",
                        label: "未授权",
                        icon: Lock,
                        count: listSupplyFilteredProducts.filter(
                          (p) => p.needsAuth && p.authStatus !== "authorized",
                        ).length,
                      },
                      {
                        id: "authorized",
                        label: "已授权",
                        icon: CheckCircle2,
                        count: listSupplyFilteredProducts.filter(
                          (p) => p.needsAuth && p.authStatus === "authorized",
                        ).length,
                      },
                      {
                        id: "favorited",
                        label: "待决策",
                        icon: Heart,
                        count: listSupplyFilteredProducts.filter((p) =>
                          favoriteIds.includes(p.id),
                        ).length,
                      },
                      {
                        id: "cart",
                        label: "准备进货",
                        icon: ShoppingCart,
                        count: cartItems?.size || 0,
                      },
                      {
                        id: "pending",
                        label: "待上架",
                        icon: Clock,
                        count: listItems.length,
                      },
                      {
                        id: "listed",
                        label: "已上架",
                        icon: CheckCircle2,
                        count: listedItems.length,
                      },
                      {
                        id: "purchased",
                        label: "已采购",
                        icon: Box,
                        count: listSupplyFilteredProducts.filter(
                          (p) => p.myStock > 0,
                        ).length,
                      },
                    ].map((tab) => {
                      const active = listSubTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setListSubTab(tab.id as any)}
                          className={`h-7 px-3 rounded-[11px] text-[10px] font-semibold whitespace-nowrap transition-all flex items-center justify-center gap-1.5 border ${
                            active
                              ? "bg-black text-[#CCFF00] border-black shadow-[0_4px_10px_rgba(0,0,0,0.14)]"
                              : "bg-white text-gray-700 border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:text-black"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="sticky top-0 z-10 bg-[#F5F7F9] flex items-center justify-between px-4 pt-0.5 pb-1.5">
                  <div className="text-[10px] font-medium text-gray-600">
                    {(() => {
                      const listStats: Record<
                        string,
                        { label: string; count: number }
                      > = {
                        all: {
                          label: "清单商品",
                          count:
                            listItems.length +
                            favoriteIds.length +
                            (cartItems?.size || 0),
                        },
                        unauthorized: {
                          label: "未授权商品",
                          count: listSupplyFilteredProducts.filter(
                            (p) => p.needsAuth && p.authStatus !== "authorized",
                          ).length,
                        },
                        authorized: {
                          label: "已授权商品",
                          count: listSupplyFilteredProducts.filter(
                            (p) => p.needsAuth && p.authStatus === "authorized",
                          ).length,
                        },
                        favorited: {
                          label: "待决策商品",
                          count: listSupplyFilteredProducts.filter((p) =>
                            favoriteIds.includes(p.id),
                          ).length,
                        },
                        cart: {
                          label: "准备进货",
                          count: cartItems?.size || 0,
                        },
                        pending: {
                          label: "待上架商品",
                          count: listItems.length,
                        },
                        listed: {
                          label: "已上架商品",
                          count: listedItems.length,
                        },
                        purchased: {
                          label: "已采购商品",
                          count: listSupplyFilteredProducts.filter(
                            (p) => p.myStock > 0,
                          ).length,
                        },
                      };
                      const current = listStats[listSubTab] ?? listStats.all;
                      return `${current.label} (${current.count})`;
                    })()}
                    <span className="ml-2 text-gray-400">第1/1页</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      disabled
                      className="w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center bg-gray-100 text-gray-400 cursor-not-allowed"
                    >
                      ←
                    </button>
                    <div className="flex items-center gap-0.5">
                      <span className="w-6 h-4 px-0.5 rounded text-[9px] font-bold text-center bg-white text-black border-[0.5px] border-black shadow-md leading-4">
                        1
                      </span>
                      <span className="text-[8px] text-gray-500">/ 1</span>
                    </div>
                    <button
                      disabled
                      className="w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center bg-gray-100 text-gray-400 cursor-not-allowed"
                    >
                      →
                    </button>
                    <div className="w-px h-4 bg-gray-300 mx-0.5"></div>
                    {renderViewTool()}
                  </div>
                </div>
                <PurchaseListTab
                  listSubTab={listSubTab}
                  setListSubTab={setListSubTab}
                  enrichedProducts={listSupplyFilteredProducts}
                  favoriteIds={favoriteIds}
                  setFavoriteIds={setFavoriteIds}
                  handleQuickSelect={handleQuickSelect}
                  setActiveTab={setActiveTab}
                  role={role}
                  batchEditMode={batchEditMode}
                  toggleBatchEditMode={toggleBatchEditMode}
                  selectedProductIds={selectedProductIds}
                  toggleProductSelection={toggleProductSelection}
                  showDataAnalytics={showDataAnalytics}
                  setShowDataAnalytics={setShowDataAnalytics}
                  procurementOrdersList={procurementOrdersList}
                  handleViewOrderDetail={handleViewOrderDetail}
                  handleAuthAction={handleAuthAction}
                  hasBoundChannels={myChannels.length > 0}
                  onNavigate={onNavigate}
                />
              </motion.div>
            )}

            {activeTab === "cart" && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="pb-32 bg-[#F5F7F9] min-h-full"
              >
                {/* 购物车页Header（主UI白卡风格，移除赛博渐变/网格） */}
                <div className="bg-white px-4 pt-3 pb-4 mb-3 relative border-b border-gray-100 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
                  {/* Row 1: Back + Title */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveTab("products")}
                      className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all border border-gray-200"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <div className="flex-1">
                      <h1 className="text-xl font-black text-gray-950 flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 text-black" />
                        我的购物车
                      </h1>
                      <p className="text-[11px] font-bold text-gray-500 mt-0.5">
                        共 {cartCount} 件商品 · 总计{" "}
                        <span className="text-gray-900 font-black">
                          ¥{cartTotal.toLocaleString()}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Row 2: Stats Cards（主UI白卡小规格，移除赛博半透明玻璃态） */}
                  {cartItems.size > 0 && (
                    <div className="grid grid-cols-3 gap-2 mt-3">
                      <div className="bg-gray-50 rounded-xl p-2.5 border border-gray-200">
                        <div className="text-[9px] text-gray-500 font-black mb-0.5">
                          商品件数
                        </div>
                        <div className="text-lg font-black text-gray-950 font-mono">
                          {cartCount}
                        </div>
                      </div>
                      <div className="bg-[#F6FFE3] rounded-xl p-2.5 border border-[#CCFF00]/40">
                        <div className="text-[9px] text-[#507300] font-black mb-0.5">
                          采购成本
                        </div>
                        <div className="text-lg font-black text-gray-950 font-mono">
                          ¥{cartTotal.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-green-50 rounded-xl p-2.5 border border-green-200">
                        <div className="text-[9px] text-green-700 font-black mb-0.5">
                          预估利润
                        </div>
                        <div className="text-lg font-black text-green-700 font-mono">
                          ¥
                          {Array.from(cartItems.entries())
                            .reduce((sum, [id, qty]) => {
                              const product = enrichedProducts.find(
                                (p) => p.id === id,
                              );
                              return sum + (product?.profit || 0) * qty;
                            }, 0)
                            .toLocaleString()}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {cartItems.size === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 px-5">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center mb-6 relative border border-gray-200 shadow-sm"
                    >
                      <ShoppingCart className="w-12 h-12 text-gray-400" />
                    </motion.div>
                    <p className="text-gray-900 font-black text-lg mb-2">
                      购物车空空如也
                    </p>
                    <p className="text-gray-500 font-medium text-sm mb-6 text-center">
                      快去选�����中心挑选心仪��商品吧
                    </p>
                    <button
                      onClick={() => setActiveTab("products")}
                      className="px-8 py-3 bg-black text-[#CCFF00] rounded-xl font-black hover:bg-gray-900 transition-all flex items-center gap-2 shadow-lg"
                    >
                      <Package className="w-4 h-4" />
                      去选品中心
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Select All Bar */}
                    <div className="px-4 mb-3">
                      <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100 flex items-center justify-between">
                        <button
                          onClick={() => {
                            if (
                              selectedCartItems.length === cartProductIds.length
                            ) {
                              setSelectedCartItems([]);
                            } else {
                              setSelectedCartItems([...cartProductIds]);
                            }
                          }}
                          className="flex items-center gap-2.5 flex-1"
                        >
                          <div
                            className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
                              selectedCartItems.length === cartProductIds.length
                                ? "bg-black border-black"
                                : "border-gray-300 bg-white"
                            }`}
                          >
                            {selectedCartItems.length ===
                              cartProductIds.length && (
                              <Check className="w-3.5 h-3.5 text-[#CCFF00]" />
                            )}
                          </div>
                          <span className="text-sm font-black text-gray-900">
                            {selectedCartItems.length === cartProductIds.length
                              ? "全不选"
                              : "全选"}
                          </span>
                          {selectedCartItems.length > 0 &&
                            selectedCartItems.length <
                              cartProductIds.length && (
                              <span className="text-xs font-bold text-gray-500">
                                ({selectedCartItems.length}/
                                {cartProductIds.length})
                              </span>
                            )}
                        </button>

                        {selectedCartItems.length > 0 && (
                          <button
                            onClick={() => {
                              selectedCartItems.forEach((id) =>
                                handleRemoveFromCart(id),
                              );
                              setSelectedCartItems([]);
                            }}
                            className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-black hover:bg-red-100 transition-colors flex items-center gap-1.5"
                          >
                            <X className="w-3.5 h-3.5" />
                            删除选中
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Cart Items List */}
                    <div className="px-4 space-y-3">
                      {Array.from(cartItems.entries()).map(
                        ([productId, quantity], index) => {
                          const product = enrichedProducts.find(
                            (p) => p.id === productId,
                          );
                          if (!product) return null;

                          const isSelected =
                            selectedCartItems.includes(productId);
                          const subtotal = product.cost * quantity;
                          const estimatedProfit = product.profit * quantity;
                          const profitRate = (
                            (product.profit / product.cost) *
                            100
                          ).toFixed(1);

                          return (
                            <motion.div
                              key={productId}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className={`bg-white rounded-2xl overflow-hidden shadow-sm border-2 transition-all ${
                                isSelected ? "border-black" : "border-gray-100"
                              }`}
                            >
                              {/* Product Header with Selection */}
                              <div className="p-4 flex gap-3">
                                {/* Select Checkbox */}
                                <button
                                  onClick={() => {
                                    if (isSelected) {
                                      setSelectedCartItems((prev) =>
                                        prev.filter((id) => id !== productId),
                                      );
                                    } else {
                                      setSelectedCartItems((prev) => [
                                        ...prev,
                                        productId,
                                      ]);
                                    }
                                  }}
                                  className="shrink-0 mt-1"
                                >
                                  <div
                                    className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
                                      isSelected
                                        ? "bg-black border-black"
                                        : "border-gray-300 bg-white hover:border-gray-400"
                                    }`}
                                  >
                                    {isSelected && (
                                      <Check className="w-3.5 h-3.5 text-[#CCFF00]" />
                                    )}
                                  </div>
                                </button>

                                {/* Product Image */}
                                <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 relative">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                  />
                                  {/* Tags Overlay */}
                                  {product.tags.length > 0 && (
                                    <div className="absolute bottom-1 left-1 right-1 flex gap-1 flex-wrap">
                                      {product.tags.slice(0, 2).map((tag) => (
                                        <span
                                          key={tag}
                                          className="text-[8px] px-1.5 py-0.5 bg-black/70 text-[#CCFF00] rounded font-black backdrop-blur-sm"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>

                                {/* Product Info */}
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-black text-black mb-1 line-clamp-2 leading-tight">
                                    {product.name}
                                  </h4>
                                  <p className="text-[10px] font-medium text-gray-500 mb-2 flex items-center gap-1">
                                    <Store className="w-3 h-3" />
                                    {product.supplier}
                                  </p>

                                  {/* Price Info */}
                                  <div className="flex items-center gap-2 mb-2">
                                    <div className="flex items-center gap-1">
                                      <span className="text-xs font-bold text-gray-500">
                                        成本
                                      </span>
                                      <span className="text-sm font-black text-black">
                                        ¥{product.cost}
                                      </span>
                                    </div>
                                    <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                                    <div className="flex items-center gap-1">
                                      <span className="text-xs font-bold text-gray-500">
                                        利润
                                      </span>
                                      <span className="text-sm font-black text-green-600">
                                        ¥{product.profit}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Quantity Controls */}
                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() => {
                                        if (quantity > 1) {
                                          handleUpdateCart(productId, -1);
                                        }
                                      }}
                                      disabled={quantity <= 1}
                                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                                        quantity <= 1
                                          ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                      }`}
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="text-sm font-black text-black min-w-[45px] text-center px-2 py-1 bg-gray-50 rounded-lg">
                                      {quantity}
                                    </span>
                                    <button
                                      onClick={() =>
                                        handleUpdateCart(productId, 1)
                                      }
                                      className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-all text-gray-700"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => {
                                        handleRemoveFromCart(productId);
                                        setSelectedCartItems((prev) =>
                                          prev.filter((id) => id !== productId),
                                        );
                                      }}
                                      className="ml-auto w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center hover:bg-red-100 transition-all"
                                    >
                                      <X className="w-3.5 h-3.5 text-red-500" />
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Summary Footer */}
                              <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 px-4 py-3 border-t border-gray-100">
                                <div className="grid grid-cols-3 gap-3">
                                  <div>
                                    <div className="text-[9px] text-gray-500 font-bold mb-0.5 uppercase tracking-wide">
                                      采购小计
                                    </div>
                                    <div className="text-base font-black text-black">
                                      ¥{subtotal.toLocaleString()}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-[9px] text-gray-500 font-bold mb-0.5 uppercase tracking-wide">
                                      预估利润
                                    </div>
                                    <div className="text-base font-black text-green-600">
                                      ¥{estimatedProfit.toLocaleString()}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-[9px] text-gray-500 font-bold mb-0.5 uppercase tracking-wide">
                                      利润率
                                    </div>
                                    <div className="text-base font-black text-blue-600">
                                      {profitRate}%
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          );
                        },
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <MyOrdersTab
                  procurementOrders={procurementOrdersList}
                  onConfirmProcurementArrival={handleProcurementArrival}
                  onConfirmProcurementCompletion={handleProcurementCompletion}
                  onUpdateProcurementOrder={updateProcurementOrder}
                  salesOrders={salesOrders.map(order => shippedOrderIds.includes(order.id) ? { ...order, status: "shipped" as const } : order)}
                  subordinateOrders={subordinateOrders.map(order => shippedOrderIds.includes(order.id) ? { ...order, status: "shipped" as const } : order)}
                  onOrderShipping={(order, method) => {
                    if (method === "stock") { setStockShipping(order); setShippingTracking(""); return; }
                    const product = enrichedProducts.find(item => item.id === order.productId);
                    setPurchasePlan({ sourceOrderId: order.id, sourceChain: "customerName" in order ? [{name:order.customerName,badge:"下单客户"},...(order.channel ? [{name:order.channel,badge:"订单来源"}] : [])] : [{name:order.agentName,badge:order.agentLevel,detail:"订单来源渠道"}], productId: order.productId, productName: order.productName, productImage: order.productImage, quantity: order.quantity, availableStock: productInventory.get(order.productId)?.myStock ?? 0, recipientName: "customerName" in order ? order.customerName : order.agentName, recipientPhone: "", recipientCity: order.destination ?? "待核实收件地址", destinationAddress: order.destination, orderSource: "agentName" in order ? "agent_stock" : "retail", unitPrice: product?.bulkPrice ?? 0, priceTiers: product?.priceSteps?.map(step => ({minimum: step.qty, unitPrice: step.price})), procurementMode: "stock", projectName: order.projectName });
                  }}
                  onGoToProducts={() => setActiveTab("products")}
                  controls={{
                    orderType,
                    setOrderType,
                    filterStatus: orderFilterStatus,
                    setFilterStatus: setOrderFilterStatus,
                    filterTags: orderFilterTags,
                    setFilterTags: setOrderFilterTags,
                    showFilters: orderShowFilters,
                    setShowFilters: setOrderShowFilters,
                    searchQuery: orderSearchQuery,
                    setSearchQuery: setOrderSearchQuery,
                    dateRange: orderDateRange,
                    setDateRange: setOrderDateRange,
                    sortBy: orderSortBy,
                    setSortBy: setOrderSortBy,
                    batchMode: orderBatchMode,
                    setBatchMode: setOrderBatchMode,
                    selectedOrders: orderSelectedOrders,
                    setSelectedOrders: setOrderSelectedOrders,
                  }}
                />
              </motion.div>
            )}

            {activeTab === "favorites" && (
              <motion.div
                key="favorites"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-[#F5F7F9] min-h-full pb-6"
              >
                {/* Header */}
                <div className="bg-white px-5 py-6 mb-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveTab("products")}
                      className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <div className="flex-1">
                      <h2 className="text-xl font-black text-black">
                        我的收藏
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="px-5">
                  {favoriteIds.length === 0 ? (
                    <div className="text-center py-20">
                      <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gray-100 flex items-center justify-center">
                        <Heart className="w-10 h-10 text-gray-300" />
                      </div>
                      <p className="text-gray-500 font-semibold text-lg mb-2">
                        暂无收藏
                      </p>
                      <p className="text-gray-400 text-sm mb-6">
                        快去选品中心添加心仪商品吧
                      </p>
                      <button
                        onClick={() => setActiveTab("products")}
                        className="px-8 py-3 bg-gray-900 text-white rounded-xl text-base font-bold hover:bg-gray-800 transition-colors"
                      >
                        添加收藏
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {enrichedProducts
                        .filter((p) => favoriteIds.includes(p.id))
                        .map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            role={role}
                          />
                        ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 购物车底部结算栏（重复段已移除，统一使用下方 Cart Bottom Bar 渲染） */}

        {/* Cart Bottom Bar - 购物车底部栏（主UI白卡风格，对齐截图规格） */}
        {activeTab === "cart" && cartItems.size > 0 && (
          <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white rounded-t-2xl border-t border-gray-200 px-4 py-3 z-30 shadow-[0_-6px_24px_rgba(0,0,0,0.06)] pb-[calc(12px+env(safe-area-inset-bottom))]">
            <div className="flex items-center gap-3">
              {/* Left: Select All + Info */}
              <div className="flex-1">
                <button
                  onClick={() => {
                    if (selectedCartItems.length === cartProductIds.length) {
                      setSelectedCartItems([]);
                    } else {
                      setSelectedCartItems([...cartProductIds]);
                    }
                  }}
                  className="flex items-center gap-2 mb-1.5"
                >
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                      selectedCartItems.length === cartProductIds.length
                        ? "bg-[#CCFF00] border-[#CCFF00]"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {selectedCartItems.length === cartProductIds.length && (
                      <Check className="w-3 h-3 text-black" strokeWidth={3} />
                    )}
                  </div>
                  <span className="text-[12px] font-black text-gray-800">
                    全选
                  </span>
                </button>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="inline-flex items-center rounded-[4px] bg-[#F6FFE3] px-1.5 py-0.5 border border-[#CCFF00]/40 text-[10px] font-black text-[#507300] leading-none">
                    已选{" "}
                    {selectedCartItems.length > 0 ? selectedCount : cartCount}{" "}
                    件
                  </span>
                  <span className="text-gray-400 text-[10px] font-bold">
                    / {cartProductIds.length}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[10px] text-gray-500 font-bold leading-none">
                    合计:
                  </span>
                  <span className="text-[19px] font-black text-gray-950 font-mono leading-none">
                    ¥
                    {(selectedCartItems.length > 0
                      ? selectedTotal
                      : cartTotal
                    ).toLocaleString()}
                  </span>
                </div>
                {selectedCartItems.length > 0 && selectedProfit > 0 && (
                  <p className="text-[10px] text-green-700 font-black mt-1 inline-flex items-center rounded-[4px] bg-green-50 border border-green-200 px-1.5 py-0.5 leading-none">
                    预估利润 ¥{selectedProfit.toLocaleString()}
                  </p>
                )}
              </div>

              {/* Right: Checkout Button — 黑底霓虹绿胶囊+硬投影（ProductCard「立即经营」同款规格） */}
              <button
                onClick={() => {
                  if (selectedCartItems.length === 0) {
                    setSelectedCartItems([...cartProductIds]);
                  }
                  setShowCheckout(true);
                }}
                className="px-5 py-3 bg-black text-[#CCFF00] rounded-xl font-black shadow-[0_2px_0_#000] active:scale-95 hover:bg-gray-900 transition-all whitespace-nowrap flex flex-col items-center border border-black"
              >
                <span className="text-[13px] leading-tight">去结算</span>
                <span className="text-[9px] font-bold leading-none opacity-80 mt-0.5">
                  ({selectedCartItems.length > 0 ? selectedCount : cartCount})
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Checkout Modal */}
        <AnimatePresence>
          {showCheckout && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end justify-center">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="w-full max-w-2xl bg-white rounded-t-[32px] overflow-hidden"
              >
                {/* Header（主UI白卡风格，移除赛博黑渐变+霓虹描边） */}
                <div className="bg-white px-5 py-5 relative">
                  <div className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="w-16 h-16 bg-[#CCFF00] rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-black"
                    >
                      <CheckCircle2 className="w-8 h-8 text-black" />
                    </motion.div>
                    <h3 className="text-xl font-black text-gray-950 mb-1">
                      确认采购订单
                    </h3>
                    <p className="text-sm text-gray-500 font-bold">
                      商品将自动存入云仓库
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="px-5 py-5 max-h-[60vh] overflow-y-auto">
                  {/* Selected Products List */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-black text-gray-900">
                        订单商品
                      </h4>
                      <span className="text-xs font-bold text-gray-500">
                        {selectedCartItems.length > 0
                          ? selectedCount
                          : cartCount}{" "}
                        件
                      </span>
                    </div>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {Array.from(cartItems.entries())
                        .filter(
                          ([id]) =>
                            selectedCartItems.length === 0 ||
                            selectedCartItems.includes(id),
                        )
                        .map(([productId, quantity]) => {
                          const product = enrichedProducts.find(
                            (p) => p.id === productId,
                          );
                          if (!product) return null;

                          return (
                            <div
                              key={productId}
                              className="flex items-center gap-3 bg-gray-50 rounded-xl p-3"
                            >
                              <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-black text-black line-clamp-1">
                                  {product.name}
                                </p>
                                <p className="text-[10px] text-gray-500 font-medium">
                                  ¥{product.cost} × {quantity}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-black text-black">
                                  ¥{(product.cost * quantity).toLocaleString()}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-4 mb-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-600">
                        商品数量
                      </span>
                      <span className="text-sm font-black text-black">
                        {selectedCartItems.length > 0
                          ? selectedCount
                          : cartCount}{" "}
                        件
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-600">
                        采购总额
                      </span>
                      <span className="text-lg font-black text-black">
                        ¥
                        {(selectedCartItems.length > 0
                          ? selectedTotal
                          : cartTotal
                        ).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <span className="text-sm font-bold text-green-600">
                        预估利润
                      </span>
                      <span className="text-lg font-black text-green-600">
                        ¥
                        {(selectedCartItems.length > 0
                          ? selectedProfit
                          : Array.from(cartItems.entries()).reduce(
                              (sum, [id, qty]) => {
                                const product = enrichedProducts.find(
                                  (p) => p.id === id,
                                );
                                return sum + (product?.profit || 0) * qty;
                              },
                              0,
                            )
                        ).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Payment Method (可选) */}
                  <div className="mb-4">
                    <h4 className="text-sm font-black text-gray-900 mb-2">
                      支付方式
                    </h4>
                    <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
                      <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-[#CCFF00]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-black text-black">
                          账户余额
                        </p>
                        <p className="text-[10px] text-gray-500 font-medium">
                          立即支付
                        </p>
                      </div>
                      <Check className="w-5 h-5 text-[#CCFF00]" />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex gap-3">
                  <button
                    onClick={() => setShowCheckout(false)}
                    className="flex-1 py-3.5 bg-white text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-colors border border-gray-200"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      // Phase 2: 完整的结算流程
                      const ordersToProcess =
                        selectedCartItems.length > 0
                          ? Array.from(cartItems.entries()).filter(([id]) =>
                              selectedCartItems.includes(id),
                            )
                          : Array.from(cartItems.entries());

                      // 生成进货订单
                      const newOrders: ProcurementOrder[] = ordersToProcess
                        .map(([productId, quantity]) => {
                          const product = enrichedProducts.find(
                            (p) => p.id === productId,
                          );
                          if (!product) return null;

                          const isBulk = quantity >= product.minBulkQty;
                          const unitPrice = isBulk
                            ? product.bulkPrice
                            : product.dropshipPrice;

                          return {
                            id: `PRO${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}${String(new Date().getDate()).padStart(2, "0")}${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
                            orderDate: new Date()
                              .toLocaleString("zh-CN", {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                              .replace(/\//g, "-"),
                            productId: product.id,
                            productName: product.name,
                            productImage: product.image,
                            supplier: product.supplier,
                            quantity,
                            unitPrice,
                            totalCost: unitPrice * quantity,
                            status: "confirmed" as const,
                            arrivalDate: "待供应商确认",
                          };
                        })
                        .filter(Boolean) as ProcurementOrder[];

                      // 更新进货订单列表
                      setProcurementOrdersList((prev) => [
                        ...newOrders,
                        ...prev,
                      ]);

                      // 清空购物车中已结算的商品
                      if (selectedCartItems.length > 0) {
                        const newCart = new Map(cartItems);
                        selectedCartItems.forEach((id) => newCart.delete(id));
                        setCartItems(newCart);
                        setSelectedCartItems([]);
                      } else {
                        setCartItems(new Map());
                      }

                      setShowCheckout(false);

                      // 显示成功提示
                      toast.success("采购成功！", {
                        description: `已采购 ${newOrders.length} 种商品，总计 ¥${newOrders.reduce((sum, order) => sum + order.totalCost, 0).toLocaleString()}`,
                        duration: 3000,
                      });

                      // 跳转到进货清单的已采购子Tab
                      setActiveTab("list");
                      setListSubTab("purchased");
                    }}
                    className="flex-1 py-3.5 bg-gradient-to-r from-black to-gray-800 text-[#CCFF00] rounded-xl font-black hover:from-gray-900 hover:to-gray-700 transition-all shadow-lg"
                  >
                    确认支付
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* List Drawer - 进货清单抽�� */}
        <AnimatePresence>
          {showListDrawer && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowListDrawer(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              />

              {/* Drawer */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
              >
                {/* Header（主UI白卡风格，移除赛博渐变+霓虹网格） */}
                <div className="bg-white px-5 py-5 relative border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setShowListDrawer(false)}
                      className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all border border-gray-200"
                    >
                      <X className="w-5 h-5 text-gray-700" />
                    </button>
                    <div className="flex-1">
                      <h2 className="text-xl font-black text-gray-950 flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-black" />
                        进货清单
                      </h2>
                      <p className="text-[11px] font-bold text-gray-500 mt-0.5">
                        已选{" "}
                        <span className="text-gray-900 font-black">
                          {listItems.length}
                        </span>{" "}
                        件待采购商品
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4">
                  {listItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20">
                      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <ShoppingBag className="w-10 h-10 text-gray-400" />
                      </div>
                      <p className="text-gray-500 font-bold mb-2">清单为空</p>
                      <p className="text-gray-400 text-sm">
                        快去选品中心添加商品吧
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {listItems.map((productId, index) => {
                        const product = enrichedProducts.find(
                          (p) => p.id === productId,
                        );
                        if (!product) return null;

                        return (
                          <motion.div
                            key={productId}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                          >
                            <div className="flex gap-3">
                              <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-black text-black mb-1 line-clamp-2">
                                  {product.name}
                                </h4>
                                <p className="text-xs text-gray-500 font-medium mb-2">
                                  {product.supplier}
                                </p>
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-1">
                                    <span className="text-xs font-bold text-gray-500">
                                      成本
                                    </span>
                                    <span className="text-sm font-black text-black">
                                      ¥{product.cost}
                                    </span>
                                  </div>
                                  <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                                  <div className="flex items-center gap-1">
                                    <span className="text-xs font-bold text-gray-500">
                                      利润
                                    </span>
                                    <span className="text-sm font-black text-green-600">
                                      ¥{product.profit}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-2 mt-3">
                              <button
                                onClick={() => {
                                  handleQuickSelect(productId);
                                  setShowListDrawer(false);
                                }}
                                className="flex-1 py-2.5 bg-black text-white rounded-xl text-xs font-black hover:bg-gray-800 transition-colors flex items-center justify-center gap-1.5"
                              >
                                <ShoppingCart className="w-3.5 h-3.5" />
                                加入购物车
                              </button>
                              <button
                                onClick={() => handleRemoveFromList(productId)}
                                className="px-4 py-2.5 bg-red-50 text-red-500 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors flex items-center justify-center"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Footer */}
                {listItems.length > 0 && (
                  <div className="px-5 py-4 bg-gray-50 border-t border-gray-200">
                    <button
                      onClick={handleAddListToCart}
                      className="w-full py-3.5 bg-gradient-to-r from-black to-gray-800 text-[#CCFF00] rounded-xl font-black hover:from-gray-900 hover:to-gray-700 transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      全部加入购物车 ({listItems.length})
                    </button>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Quantity Picker Modal - 数量选择器 */}
        <AnimatePresence>
          {showQuantityPicker && selectedProductForPicker && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-5">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-sm bg-white rounded-3xl overflow-hidden"
              >
                {/* Product Info */}
                <div className="bg-gradient-to-br from-gray-900 to-black p-5">
                  {(() => {
                    const product = enrichedProducts.find(
                      (p) => p.id === selectedProductForPicker,
                    );
                    if (!product) return null;

                    return (
                      <div className="flex gap-3">
                        <div className="w-16 h-16 bg-gray-700 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-black text-white mb-1 line-clamp-2">
                            {product.name}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-gray-400">
                              成本价
                            </span>
                            <span className="text-base font-black text-[#CCFF00]">
                              ¥{product.cost}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Quantity Picker */}
                <div className="p-6">
                  <h3 className="text-lg font-black text-black mb-4 text-center">
                    选择采购数量
                  </h3>

                  {/* 批量 vs 代发 价格对比 */}
                  {(() => {
                    const product = enrichedProducts.find(
                      (p) => p.id === selectedProductForPicker,
                    );
                    if (!product) return null;

                    const isBulk = pickerQuantity >= product.minBulkQty;
                    const currentPrice = isBulk
                      ? product.bulkPrice
                      : product.dropshipPrice;
                    const savingsPerUnit =
                      product.dropshipPrice - product.bulkPrice;
                    const totalSavings = isBulk
                      ? savingsPerUnit * pickerQuantity
                      : 0;

                    return (
                      <div className="mb-6">
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          {/* 批量囤货 */}
                          <div
                            className={`relative p-3 rounded-xl border-2 transition-all ${
                              isBulk
                                ? "border-[#CCFF00] bg-[#CCFF00]/10"
                                : "border-gray-200 bg-gray-50"
                            }`}
                          >
                            {isBulk && (
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#CCFF00] rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-black" />
                              </div>
                            )}
                            <div className="flex items-center gap-1 mb-1">
                              <Package className="w-3 h-3 text-gray-600" />
                              <span className="text-[10px] font-black text-gray-600 uppercase">
                                批量囤货
                              </span>
                            </div>
                            <div className="text-lg font-black text-black">
                              ¥{product.bulkPrice}
                            </div>
                            <div className="text-[10px] text-gray-500 font-medium">
                              ≥{product.minBulkQty}件
                            </div>
                          </div>

                          {/* 单件代发 */}
                          <div
                            className={`relative p-3 rounded-xl border-2 transition-all ${
                              !isBulk
                                ? "border-[#CCFF00] bg-[#CCFF00]/10"
                                : "border-gray-200 bg-gray-50"
                            }`}
                          >
                            {!isBulk && (
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#CCFF00] rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-black" />
                              </div>
                            )}
                            <div className="flex items-center gap-1 mb-1">
                              <Truck className="w-3 h-3 text-gray-600" />
                              <span className="text-[10px] font-black text-gray-600 uppercase">
                                单件代发
                              </span>
                            </div>
                            <div className="text-lg font-black text-black">
                              ¥{product.dropshipPrice}
                            </div>
                            <div className="text-[10px] text-gray-500 font-medium">
                              1件起
                            </div>
                          </div>
                        </div>

                        {/* 囤货激励提示 */}
                        {isBulk && totalSavings > 0 && (
                          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-2.5 flex items-center gap-2">
                            <Flame className="w-4 h-4 text-green-600 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] font-black text-green-700">
                                囤货省 ¥{totalSavings.toLocaleString()}
                              </p>
                              <p className="text-[10px] text-green-600 font-medium">
                                每件多赚 ¥{savingsPerUnit}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Number Input */}
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <button
                      onClick={() =>
                        setPickerQuantity(Math.max(1, pickerQuantity - 1))
                      }
                      disabled={pickerQuantity <= 1}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                        pickerQuantity <= 1
                          ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                          : "bg-black text-[#CCFF00] hover:bg-gray-800"
                      }`}
                    >
                      <Minus className="w-5 h-5" />
                    </button>

                    <input
                      type="number"
                      value={pickerQuantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 1;
                        setPickerQuantity(Math.max(1, Math.min(999, val)));
                      }}
                      className="w-24 h-12 text-center text-2xl font-black text-black bg-gray-50 rounded-xl border-2 border-gray-200 focus:border-black focus:outline-none"
                    />

                    <button
                      onClick={() =>
                        setPickerQuantity(Math.min(999, pickerQuantity + 1))
                      }
                      className="w-12 h-12 bg-black text-[#CCFF00] rounded-xl flex items-center justify-center hover:bg-gray-800 transition-all"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Quick Select */}
                  {(() => {
                    const product = enrichedProducts.find(
                      (p) => p.id === selectedProductForPicker,
                    );
                    if (!product) return null;

                    return (
                      <div className="flex gap-2 mb-6">
                        {[product.minBulkQty, 50, 100].map((num) => (
                          <button
                            key={num}
                            onClick={() => setPickerQuantity(num)}
                            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${
                              pickerQuantity === num
                                ? "bg-black text-[#CCFF00]"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {num}件
                          </button>
                        ))}
                      </div>
                    );
                  })()}

                  {/* Total */}
                  {(() => {
                    const product = enrichedProducts.find(
                      (p) => p.id === selectedProductForPicker,
                    );
                    if (!product) return null;

                    const isBulk = pickerQuantity >= product.minBulkQty;
                    const currentPrice = isBulk
                      ? product.bulkPrice
                      : product.dropshipPrice;
                    const total = currentPrice * pickerQuantity;

                    // 计算利润（基于建议零售价）
                    const revenue = product.price * pickerQuantity;
                    const profit = revenue - total;
                    const profitMargin = ((profit / revenue) * 100).toFixed(1);

                    return (
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 mb-6 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-gray-600">
                            采购金额
                          </span>
                          <span className="text-xl font-black text-black">
                            ¥{total.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                          <span className="text-sm font-bold text-green-600">
                            预估利润
                          </span>
                          <div className="text-right">
                            <div className="text-lg font-black text-green-600">
                              ¥{profit.toLocaleString()}
                            </div>
                            <div className="text-[10px] text-green-500 font-medium">
                              毛利率 {profitMargin}%
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setShowQuantityPicker(false);
                        setSelectedProductForPicker(null);
                        setPickerQuantity(1);
                      }}
                      className="flex-1 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleConfirmQuantity}
                      className="flex-1 py-3.5 bg-gradient-to-r from-black to-gray-800 text-[#CCFF00] rounded-xl font-black hover:from-gray-900 hover:to-gray-700 transition-all shadow-lg"
                    >
                      确认
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* ===== Phase 3: 新增UI组件 ===== */}

        {/* 订单详情弹窗 */}
        <AnimatePresence>
          {showOrderDetail && selectedOrder && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-3xl max-w-md w-full max-h-[85vh] overflow-hidden shadow-2xl"
              >
                {/* Header */}
                <div className="bg-gradient-to-br from-black to-gray-800 p-5 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-3xl opacity-10"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-lg font-black">进货订单详情</h2>
                      <button
                        onClick={() => setShowOrderDetail(false)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs text-gray-400">
                      订单号：{selectedOrder.id}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-4 overflow-y-auto max-h-[60vh]">
                  {/* 商品信息 */}
                  <div className="flex gap-3 p-4 bg-gray-50 rounded-2xl">
                    <img
                      src={selectedOrder.productImage}
                      alt={selectedOrder.productName}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-black text-sm mb-1 line-clamp-2">
                        {selectedOrder.productName}
                      </div>
                      <div className="text-[10px] text-gray-500 mb-2">
                        供应商：{selectedOrder.supplier}
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-gray-600">
                          数量：{selectedOrder.quantity}件
                        </span>
                        <span className="text-gray-600">
                          单价：¥{selectedOrder.unitPrice}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 订单状态时间线 */}
                  <div className="space-y-3">
                    <div className="text-xs font-black text-gray-700">
                      订单状态
                    </div>
                    <div className="space-y-2 pl-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 w-2 h-2 rounded-full bg-[#CCFF00] flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="text-xs font-black mb-1">已到货</div>
                          <div className="text-[10px] text-gray-500">
                            {selectedOrder.actualArrivalDate ||
                              selectedOrder.arrivalDate ||
                              "-"}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="mt-1 w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="text-xs font-black mb-1">已确认</div>
                          <div className="text-[10px] text-gray-500">
                            系统自动确认
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="mt-1 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="text-xs font-black mb-1">
                            订单创建
                          </div>
                          <div className="text-[10px] text-gray-500">
                            {selectedOrder.orderDate}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 费用明细 */}
                  <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-2xl space-y-2">
                    <div className="text-xs font-black text-gray-700 mb-3">
                      费用明细
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">商品成本</span>
                      <span className="font-black">
                        ¥
                        {(
                          selectedOrder.unitPrice * selectedOrder.quantity
                        ).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">物流费用</span>
                      <span className="font-black text-green-600">
                        ¥0（包邮）
                      </span>
                    </div>
                    <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                      <span className="text-sm font-black">订单总额</span>
                      <span className="text-lg font-black text-[#CCFF00] [-webkit-text-stroke:0.5px_black]">
                        ¥{selectedOrder.totalCost.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* 利润预估 */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-2xl">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <div className="text-xs font-black text-green-700">
                        利润预估
                      </div>
                    </div>
                    <div className="text-[10px] text-gray-600 mb-2">
                      按建议零售价销售，每件可赚取约 ¥63 利润
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">预估总利润</span>
                      <span className="text-lg font-black text-green-600">
                        ¥{(63 * selectedOrder.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-gray-100">
                  <button
                    onClick={() => setShowOrderDetail(false)}
                    className="w-full py-3 bg-black text-[#CCFF00] rounded-2xl text-sm font-black hover:bg-gray-900 transition-all"
                  >
                    关闭
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 数据分析看板 */}
        <AnimatePresence>
          {showDataAnalytics &&
            (() => {
              const analytics = calculateAnalytics();
              return (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end justify-center">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 30 }}
                    className="bg-white rounded-t-3xl max-w-md w-full max-h-[90vh] overflow-hidden shadow-2xl"
                  >
                    {/* Header */}
                    <div className="bg-gradient-to-br from-black to-gray-800 p-5 text-white relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-3xl opacity-10"></div>
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-[#CCFF00]" />
                            <h2 className="text-lg font-black">数据分析</h2>
                          </div>
                          <button
                            onClick={() => setShowDataAnalytics(false)}
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        {/* 时���范围选择 */}
                        <div className="flex gap-2 mt-3">
                          {[
                            { value: "7d", label: "7天" },
                            { value: "30d", label: "30天" },
                            { value: "90d", label: "90天" },
                          ].map((range) => (
                            <button
                              key={range.value}
                              onClick={() =>
                                setAnalyticsDateRange(range.value as any)
                              }
                              className={`px-3 py-1.5 rounded-full text-xs font-black transition-all ${
                                analyticsDateRange === range.value
                                  ? "bg-[#CCFF00] text-black"
                                  : "bg-white/10 text-white hover:bg-white/20"
                              }`}
                            >
                              {range.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-4 overflow-y-auto max-h-[70vh]">
                      {/* 核心指标 */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl">
                          <div className="text-[10px] text-blue-600 mb-1 font-black">
                            进货订单
                          </div>
                          <div className="text-2xl font-black text-blue-700">
                            {analytics.totalOrders}
                          </div>
                          <div className="text-[9px] text-blue-500 mt-1">
                            笔
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-2xl">
                          <div className="text-[10px] text-purple-600 mb-1 font-black">
                            总采购量
                          </div>
                          <div className="text-2xl font-black text-purple-700">
                            {analytics.totalItems}
                          </div>
                          <div className="text-[9px] text-purple-500 mt-1">
                            件
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-2xl">
                          <div className="text-[10px] text-orange-600 mb-1 font-black">
                            采购成本
                          </div>
                          <div className="text-xl font-black text-orange-700">
                            ¥{(analytics.totalCost / 1000).toFixed(1)}K
                          </div>
                          <div className="text-[9px] text-orange-500 mt-1">
                            累计
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl">
                          <div className="text-[10px] text-green-600 mb-1 font-black">
                            库存价值
                          </div>
                          <div className="text-xl font-black text-green-700">
                            ¥{(analytics.totalInventoryValue / 1000).toFixed(1)}
                            K
                          </div>
                          <div className="text-[9px] text-green-500 mt-1">
                            当前
                          </div>
                        </div>
                      </div>

                      {/* 库存统计 */}
                      <div className="bg-gray-50 p-4 rounded-2xl space-y-3">
                        <div className="text-xs font-black text-gray-700">
                          库存概况
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                              <span className="text-xs text-gray-600">
                                已采购商品
                              </span>
                            </div>
                            <span className="text-sm font-black">
                              {analytics.totalProducts}款
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-green-500"></div>
                              <span className="text-xs text-gray-600">
                                已上架
                              </span>
                            </div>
                            <span className="text-sm font-black text-green-600">
                              {analytics.shelvedCount}款
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                              <span className="text-xs text-gray-600">
                                未上架
                              </span>
                            </div>
                            <span className="text-sm font-black text-gray-500">
                              {analytics.unshelvedCount}款
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-red-500"></div>
                              <span className="text-xs text-gray-600">
                                库存预警
                              </span>
                            </div>
                            <span className="text-sm font-black text-red-600">
                              {analytics.lowStockCount}款
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 建议与提示 */}
                      <div className="bg-gradient-to-br from-[#CCFF00]/10 to-[#CCFF00]/5 p-4 rounded-2xl border border-[#CCFF00]/20">
                        <div className="flex items-start gap-3">
                          <Sparkles className="w-5 h-5 text-[#CCFF00] flex-shrink-0 mt-0.5 [-webkit-text-stroke:0.5px_black]" />
                          <div className="flex-1 space-y-2">
                            <div className="text-xs font-black">优化建议</div>
                            {analytics.lowStockCount > 0 && (
                              <div className="text-[10px] text-gray-600 flex items-start gap-1.5">
                                <span className="text-red-500">•</span>
                                <span>
                                  有 {analytics.lowStockCount}{" "}
                                  款商品库存不足，建议及时补货
                                </span>
                              </div>
                            )}
                            {analytics.unshelvedCount > 0 && (
                              <div className="text-[10px] text-gray-600 flex items-start gap-1.5">
                                <span className="text-orange-500">•</span>
                                <span>
                                  有 {analytics.unshelvedCount}{" "}
                                  款商品未上架，可考虑上架销售
                                </span>
                              </div>
                            )}
                            <div className="text-[10px] text-gray-600 flex items-start gap-1.5">
                              <span className="text-green-500">•</span>
                              <span>批量囤货相比代发可节省约 27% 成本</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })()}
        </AnimatePresence>

        {/* 批量操作底部栏 */}
        <AnimatePresence>
          {batchEditMode && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]"
            >
              <div className="max-w-md mx-auto flex items-center gap-3">
                <button
                  onClick={handleSelectAll}
                  className="px-4 py-2 rounded-xl border-2 border-gray-300 text-xs font-black text-gray-700 hover:border-gray-400 transition-all"
                >
                  {selectedProductIds.length ===
                  enrichedProducts.filter((p) => p.myStock > 0).length
                    ? "取消全选"
                    : "全选"}
                </button>
                <div className="flex-1 text-xs text-gray-600">
                  已选{" "}
                  <span className="font-black text-black">
                    {selectedProductIds.length}
                  </span>{" "}
                  件
                </div>
                <button
                  onClick={() => {
                    if (selectedProductIds.length === 0) {
                      toast.error("请先选择商品");
                      return;
                    }
                    setShowBatchActionSheet(true);
                  }}
                  className="px-5 py-2 bg-black text-[#CCFF00] rounded-xl text-xs font-black hover:bg-gray-900 transition-all"
                >
                  批量操作
                </button>
                <button
                  onClick={toggleBatchEditMode}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 批量操作选择面板 */}
        <AnimatePresence>
          {showBatchActionSheet && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50"
                onClick={() => setShowBatchActionSheet(false)}
              />
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30 }}
                className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 p-5 space-y-2 shadow-[0_-10px_30px_rgba(0,0,0,0.2)]"
              >
                <div className="text-center text-sm font-black text-gray-700 mb-4">
                  选择批量操作（已选{selectedProductIds.length}件）
                </div>

                <button
                  onClick={() => {
                    handleBatchShelf();
                    setShowBatchActionSheet(false);
                  }}
                  className="w-full py-3.5 bg-green-50 text-green-700 rounded-2xl text-sm font-black hover:bg-green-100 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  批量上架
                </button>

                <button
                  onClick={() => {
                    handleBatchUnshelf();
                    setShowBatchActionSheet(false);
                  }}
                  className="w-full py-3.5 bg-gray-50 text-gray-700 rounded-2xl text-sm font-black hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  批量下架
                </button>

                <button
                  onClick={() => {
                    setShowBatchActionSheet(false);
                    setShowBatchPriceDialog(true);
                  }}
                  className="w-full py-3.5 bg-blue-50 text-blue-700 rounded-2xl text-sm font-black hover:bg-blue-100 transition-all flex items-center justify-center gap-2"
                >
                  <Tag className="w-4 h-4" />
                  批量定价
                </button>

                <button
                  onClick={() => {
                    setShowBatchActionSheet(false);
                    setShowBatchRestockDialog(true);
                  }}
                  className="w-full py-3.5 bg-orange-50 text-orange-700 rounded-2xl text-sm font-black hover:bg-orange-100 transition-all flex items-center justify-center gap-2"
                >
                  <Package className="w-4 h-4" />
                  批量补货
                </button>

                <button
                  onClick={() => setShowBatchActionSheet(false)}
                  className="w-full py-3.5 bg-gray-100 text-gray-600 rounded-2xl text-sm font-black hover:bg-gray-200 transition-all mt-2"
                >
                  取消
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* 每页数量筛选面板 */}
        <AnimatePresence>
          {showItemsPerPageSheet && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50"
                onClick={() => setShowItemsPerPageSheet(false)}
              />
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30 }}
                className="fixed bottom-0 left-1/2 -translate-x-1/2 w-32 bg-white rounded-t-3xl z-50 p-3 space-y-1.5 shadow-[0_-10px_30px_rgba(0,0,0,0.2)]"
              >
                <div className="text-center text-[10px] font-black text-gray-700 mb-2">
                  每页显示
                </div>

                {[10, 20, 50, 100, 200].map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setItemsPerPage(size);
                      setCurrentPage(1);
                      setShowItemsPerPageSheet(false);
                    }}
                    className={`w-full py-2 rounded-xl text-xs font-black transition-all ${
                      itemsPerPage === size
                        ? "bg-black text-[#CCFF00] shadow-md"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {size}条
                  </button>
                ))}

                <button
                  onClick={() => setShowItemsPerPageSheet(false)}
                  className="w-full py-2 bg-gray-100 text-gray-600 rounded-xl text-[10px] font-black hover:bg-gray-200 transition-all mt-1"
                >
                  取消
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* 批量定价弹窗 */}
        <AnimatePresence>
          {showBatchPriceDialog && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-3xl max-w-sm w-full shadow-2xl"
              >
                <div className="p-5 border-b border-gray-100">
                  <h3 className="text-lg font-black">批量定价</h3>
                  <div className="text-xs text-gray-500 mt-1">
                    已选择 {selectedProductIds.length} 件商品
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {/* 定价方式选择 */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setBatchPriceType("rate")}
                      className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${
                        batchPriceType === "rate"
                          ? "bg-black text-[#CCFF00]"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      按比例调价
                    </button>
                    <button
                      onClick={() => setBatchPriceType("fixed")}
                      className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${
                        batchPriceType === "fixed"
                          ? "bg-black text-[#CCFF00]"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      统一价格
                    </button>
                  </div>

                  {/* 价格输入 */}
                  <div>
                    <label className="text-xs font-black text-gray-700 mb-2 block">
                      {batchPriceType === "rate"
                        ? "加价比例 (%)"
                        : "统一价格 (¥)"}
                    </label>
                    <input
                      type="number"
                      value={batchPriceValue}
                      onChange={(e) => setBatchPriceValue(e.target.value)}
                      placeholder={
                        batchPriceType === "rate"
                          ? "例如：30 (加价30%)"
                          : "例如：128"
                      }
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm font-black focus:border-black focus:outline-none"
                    />
                  </div>

                  {/* 说明 */}
                  <div className="bg-blue-50 p-3 rounded-xl">
                    <div className="text-[10px] text-blue-600">
                      {batchPriceType === "rate" ? (
                        <>💡 提示：在进货价基础上加价指定比例，例如30%</>
                      ) : (
                        <>💡 提示：将所有选中商品设置为相同的零售价</>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5 border-t border-gray-100 flex gap-3">
                  <button
                    onClick={() => {
                      setShowBatchPriceDialog(false);
                      setBatchPriceValue("");
                    }}
                    className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-2xl text-sm font-black hover:bg-gray-200 transition-all"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleConfirmBatchPrice}
                    className="flex-1 py-3 bg-black text-[#CCFF00] rounded-2xl text-sm font-black hover:bg-gray-900 transition-all"
                  >
                    确认
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 批量补货弹窗 */}
        <AnimatePresence>
          {showBatchRestockDialog && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-3xl max-w-sm w-full shadow-2xl"
              >
                <div className="p-5 border-b border-gray-100">
                  <h3 className="text-lg font-black">批量补货</h3>
                  <div className="text-xs text-gray-500 mt-1">
                    已选择 {selectedProductIds.length} 件商品
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {/* 补货数量 */}
                  <div>
                    <label className="text-xs font-black text-gray-700 mb-2 block">
                      每件商品补货数量
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          setBatchRestockQuantity(
                            Math.max(1, batchRestockQuantity - 10),
                          )
                        }
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-all"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        type="number"
                        value={batchRestockQuantity}
                        onChange={(e) =>
                          setBatchRestockQuantity(
                            Math.max(1, parseInt(e.target.value) || 1),
                          )
                        }
                        className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-center text-lg font-black focus:border-black focus:outline-none"
                      />
                      <button
                        onClick={() =>
                          setBatchRestockQuantity(batchRestockQuantity + 10)
                        }
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* 快捷选择 */}
                  <div className="flex gap-2">
                    {[10, 20, 50, 100].map((qty) => (
                      <button
                        key={qty}
                        onClick={() => setBatchRestockQuantity(qty)}
                        className="flex-1 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-xs font-black transition-all"
                      >
                        {qty}件
                      </button>
                    ))}
                  </div>

                  {/* 费用预估 */}
                  <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-2xl space-y-2 border border-gray-100">
                    <div className="text-xs font-black text-gray-700">
                      费用预估
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">商品数量</span>
                      <span className="font-black">
                        {selectedProductIds.length}款
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">每款补货</span>
                      <span className="font-black">
                        {batchRestockQuantity}件
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">总补货量</span>
                      <span className="font-black">
                        {selectedProductIds.length * batchRestockQuantity}件
                      </span>
                    </div>
                    <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                      <span className="text-sm font-black">预估成本</span>
                      <span className="text-lg font-black text-orange-600">
                        ¥
                        {(() => {
                          const total = selectedProductIds.reduce((sum, id) => {
                            const product = enrichedProducts.find(
                              (p) => p.id === id,
                            );
                            return (
                              sum +
                              (product
                                ? product.bulkPrice * batchRestockQuantity
                                : 0)
                            );
                          }, 0);
                          return total.toLocaleString();
                        })()}
                      </span>
                    </div>
                  </div>

                  {/* 说明 */}
                  <div className="bg-blue-50 p-3 rounded-xl">
                    <div className="text-[10px] text-blue-600">
                      💡 提示：将为每件商品补货 {batchRestockQuantity}{" "}
                      件，使用批量价采购
                    </div>
                  </div>
                </div>

                <div className="p-5 border-t border-gray-100 flex gap-3">
                  <button
                    onClick={() => {
                      setShowBatchRestockDialog(false);
                      setBatchRestockQuantity(10);
                    }}
                    className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-2xl text-sm font-black hover:bg-gray-200 transition-all"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleConfirmBatchRestock}
                    className="flex-1 py-3 bg-black text-[#CCFF00] rounded-2xl text-sm font-black hover:bg-gray-900 transition-all"
                  >
                    确认补货
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 项目选择器弹窗 */}
        <AnimatePresence>
          {showProjectSelector && (
            <>
              {/* 背景遮罩 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setShowProjectSelector(false);
                  setResumeChannelBinding(false);
                }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              />

              {/* 项目选择面板 */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl max-h-[80vh] overflow-hidden"
              >
                {/* 标题栏 */}
                <div className="bg-black text-[#CCFF00] px-5 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Store className="w-5 h-5" />
                    <h3 className="font-black text-base">选择项目</h3>
                  </div>
                  <button
                    onClick={() => {
                      setShowProjectSelector(false);
                      setResumeChannelBinding(false);
                    }}
                    className="w-8 h-8 rounded-full bg-[#CCFF00] hover:bg-white flex items-center justify-center transition-all"
                  >
                    <X className="w-5 h-5 text-black" />
                  </button>
                </div>

                {/* 项目列表 */}
                <div className="overflow-y-auto max-h-[calc(80vh-70px)] p-4 space-y-2">
                  {/* 我的项目 */}
                  {projectMarketData.map((project) => {
                    const agentStatus = getAgentProjectStatus(project.id);
                    if (agentStatus?.status !== "approved") return null;

                    const isSelected = selectedProjectId === project.id;

                    return (
                      <button
                        key={project.id}
                        onClick={() => {
                          setSelectedProjectId(project.id);
                          setShowProjectSelector(false);
                          if (resumeChannelBinding) {
                            setResumeChannelBinding(false);
                            setShowChannelSetup(true);
                          }
                          toast.success(`已切换至：${project.name}`);
                        }}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                          isSelected
                            ? "border-black bg-black text-[#CCFF00]"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border-2 ${
                              isSelected
                                ? "bg-[#CCFF00] border-[#CCFF00]"
                                : "bg-gray-50 border-gray-200"
                            }`}
                          >
                            {project.supplierLogo}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h4
                                className={`font-black text-sm ${
                                  isSelected ? "text-[#CCFF00]" : "text-black"
                                }`}
                              >
                                {project.name}
                              </h4>
                              {isSelected && (
                                <CheckCircle2 className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
                              )}
                            </div>
                            <div
                              className={`text-[10px] font-medium mb-2 ${
                                isSelected
                                  ? "text-[#CCFF00]/70"
                                  : "text-gray-500"
                              }`}
                            >
                              {project.productsCount}个商品 ·{" "}
                              {project.profitRange[0]}-{project.profitRange[1]}
                              %利润
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {project.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                    isSelected
                                      ? "bg-[#CCFF00]/20 text-[#CCFF00]"
                                      : "bg-gray-100 text-gray-600"
                                  }`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}

                  {/* 去项目市场 */}
                  <button
                    onClick={() => {
                      setShowProjectSelector(false);
                      onNavigate?.("project_market");
                    }}
                    className="w-full p-4 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:border-black hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5 text-gray-600" />
                    <span className="text-sm font-bold text-gray-600">
                      去项目市场申请更多项目
                    </span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* 渠道设置弹窗 */}
        <ChannelSetupModal
          isOpen={showChannelSetup}
          onClose={() => setShowChannelSetup(false)}
          selectedProjectId={selectedProjectId}
          myChannels={myChannels}
          onSave={(channels) => {
            setMyChannels(channels);
            setShowChannelSetup(false);
            toast.success(`已配置${channels.length}个收单渠道`);
          }}
        />

        {/* 商品快速详情抽屉 */}
        <AnimatePresence>
          {showQuickDetail && quickDetailProduct && (
            <>
              {/* 遮罩 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-[9998]"
                onClick={() => setShowQuickDetail(false)}
              />

              {/* 抽屉内容 */}
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-[9999] max-h-[85vh] overflow-hidden flex flex-col"
              >
                {/* 顶部拖拽指示条 */}
                <div className="flex items-center justify-center py-3 border-b border-gray-100">
                  <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
                </div>

                {/* 滚动内容区 */}
                <div className="flex-1 overflow-y-auto px-4 pb-4">
                  {/* 商品基础信息 */}
                  <div className="flex gap-3 py-3 border-b border-gray-100">
                    <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={quickDetailProduct.image}
                        alt={quickDetailProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[13px] font-bold text-black mb-1 line-clamp-2">
                        {quickDetailProduct.name}
                      </h3>
                      <p className="text-[10px] text-gray-500 mb-2">
                        {quickDetailProduct.supplier}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            if (favoriteIds.includes(quickDetailProduct.id)) {
                              setFavoriteIds((prev) =>
                                prev.filter(
                                  (id) => id !== quickDetailProduct.id,
                                ),
                              );
                              toast.success("已取消收藏");
                            } else {
                              setFavoriteIds((prev) => [
                                ...prev,
                                quickDetailProduct.id,
                              ]);
                              toast.success("已收藏");
                            }
                          }}
                          className="p-1.5 rounded bg-gray-100 hover:bg-gray-200"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${favoriteIds.includes(quickDetailProduct.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                          />
                        </button>
                        <button
                          onClick={() => {
                            setShowQuickDetail(false);
                            onNavigate?.("product-detail", {
                              productId: quickDetailProduct.id,
                              productData: quickDetailProduct,
                            });
                          }}
                          className="px-2 py-1.5 rounded bg-black text-white text-[9px] font-bold"
                        >
                          查看完整详情
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 核心运营数据 */}
                  <div className="py-3 border-b border-gray-100">
                    <h4 className="text-[10px] font-bold text-gray-400 mb-2 uppercase">
                      运营数据
                    </h4>
                    <div className="grid grid-cols-4 gap-2">
                      <div className="text-center">
                        <div className="text-[13px] font-bold text-black">
                          {quickDetailProduct.totalSales || 0}
                        </div>
                        <div className="text-[8px] text-gray-500">总销量</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[13px] font-bold text-black">
                          {quickDetailProduct.monthlySales || 0}
                        </div>
                        <div className="text-[8px] text-gray-500">月销量</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[13px] font-bold text-black">
                          {quickDetailProduct.shareCount || 0}
                        </div>
                        <div className="text-[8px] text-gray-500">分享数</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[13px] font-bold text-black">
                          {quickDetailProduct.conversionRate || 0}%
                        </div>
                        <div className="text-[8px] text-gray-500">转化率</div>
                      </div>
                    </div>
                  </div>

                  {/* 标签信息 */}
                  <div className="py-3 border-b border-gray-100">
                    <h4 className="text-[10px] font-bold text-gray-400 mb-2 uppercase">
                      商品标签
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      <div className="px-2 py-1 rounded bg-black text-white text-[9px] font-bold">
                        {quickDetailProduct.supplyMethod}
                      </div>
                      <div className="px-2 py-1 rounded bg-gray-100 text-gray-700 text-[9px] font-bold">
                        {productTypes.find(
                          (t) => t.id === quickDetailProduct.productType,
                        )?.name || quickDetailProduct.category}
                      </div>
                      {quickDetailProduct.tags
                        ?.slice(0, 3)
                        .map((tag: string) => (
                          <div
                            key={tag}
                            className="px-2 py-1 rounded bg-gray-100 text-gray-600 text-[9px] font-bold"
                          >
                            {tag}
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* 价格与供货方式 */}
                  <div className="py-3 border-b border-gray-100">
                    <h4 className="text-[10px] font-bold text-gray-400 mb-2 uppercase">
                      价格信息
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">
                          批发价
                        </span>
                        <span className="text-[13px] font-bold text-black">
                          ¥{quickDetailProduct.bulkPrice}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">
                          代发价
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[13px] font-bold text-black">
                            ¥{quickDetailProduct.dropshipPrice}
                          </span>
                          <div className="px-1.5 py-0.5 rounded bg-green-50 border border-green-200">
                            <span className="text-[8px] font-bold text-green-600">
                              {(
                                (quickDetailProduct.profit /
                                  quickDetailProduct.price) *
                                100
                              ).toFixed(0)}
                              %
                            </span>
                          </div>
                        </div>
                      </div>
                      {quickDetailProduct.cpsCommission &&
                        quickDetailProduct.cpsCommission > 0 && (
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-gray-500">
                              CPS佣金
                            </span>
                            <span className="text-[13px] font-bold text-purple-600">
                              ¥{quickDetailProduct.cpsCommission}
                            </span>
                          </div>
                        )}
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">
                          建议售价
                        </span>
                        <span className="text-[13px] font-bold text-gray-900">
                          ¥{quickDetailProduct.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 库存/履约摘要 */}
                  <div className="py-3 border-b border-gray-100">
                    <h4 className="text-[10px] font-bold text-gray-400 mb-2 uppercase">
                      库存信息
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">
                          现货库存
                        </div>
                        <div className="text-[12px] font-bold text-black">
                          {quickDetailProduct.stock || 0} 件
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">
                          最低起订
                        </div>
                        <div className="text-[12px] font-bold text-black">
                          {quickDetailProduct.minBulkQty || 1} 件
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 底部固定操作栏 */}
                <div className="border-t border-gray-200 p-3 bg-white space-y-2">
                  {/* 第一行：主要操作按钮 */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        handleAddToList(quickDetailProduct.id);
                      }}
                      className="flex-1 h-10 rounded-lg bg-white border-2 border-black text-black text-[11px] font-bold hover:bg-gray-50 transition-colors"
                    >
                      加入清单
                    </button>
                    <button
                      onClick={() => {
                        handleQuickSelect(quickDetailProduct.id);
                        setShowQuickDetail(false);
                      }}
                      className="flex-1 h-10 rounded-lg bg-[#CCFF00] text-black text-[11px] font-bold hover:bg-[#b8e600] transition-colors"
                    >
                      加入进货车
                    </button>
                    <button
                      onClick={() => {
                        handleQuickSelect(quickDetailProduct.id);
                        setShowQuickDetail(false);
                      }}
                      className="flex-1 h-10 rounded-lg bg-black text-[#CCFF00] text-[11px] font-bold hover:bg-gray-900 transition-all border border-black shadow-[0_2px_0_#000] active:scale-95"
                    >
                      立即进货
                    </button>
                  </div>
                  {/* 第二行：分享按钮 */}
                  <button
                    onClick={() => {
                      handleShare(quickDetailProduct);
                      setShowQuickDetail(false);
                    }}
                    className="w-full h-9 rounded-lg bg-gray-100 text-gray-700 text-[10px] font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    分享商品
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* 商品分享弹窗 */}
        <ProductShareModal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          product={shareProduct}
          userRole="agent"
        />

        {/* 筛选抽屉 */}
        <FilterDrawer
          isOpen={showFilterDrawer}
          onClose={() => setShowFilterDrawer(false)}
          currentFilters={filterState}
          onApplyFilters={(filters) => setFilterState(filters)}
        />

        {/* 排序菜单 */}
        <SortMenu
          isOpen={showSortMenu}
          onClose={() => setShowSortMenu(false)}
          currentSort={currentSort}
          onSelectSort={(sort) => setCurrentSort(sort)}
        />

        {/* 加入进货车/立即批发弹窗 */}
        {modalProduct && (
          <AddToCartModal
            isOpen={showAddToCartModal}
            onClose={() => setShowAddToCartModal(false)}
            product={modalProduct}
            mode={cartModalMode}
            onConfirm={(productId, quantity, mode) => {
              if (mode === "cart") {
                handleAddToCart(productId, quantity);
              } else {
                toast.success(`立即批发 ${quantity} 件`);
              }
            }}
          />
        )}

        {/* 加入待上架/待开卖弹窗 */}
        {modalProduct && (
          <AddToListModal
            isOpen={showAddToListModal}
            onClose={() => setShowAddToListModal(false)}
            product={modalProduct}
            userRole="agent"
            onConfirm={(productId, note) => {
              handleAddToList(productId);
            }}
          />
        )}

        {/* CPS配置弹窗 */}
        {modalProduct && (
          <CPSConfigModal
            isOpen={showCPSConfigModal}
            onClose={() => setShowCPSConfigModal(false)}
            product={modalProduct}
            onConfirm={(productId, config) => {
              setCpsConfiguredProductIds((ids) =>
                Array.from(new Set([...ids, productId])),
              );
              setShowCPSConfigModal(false);
              toast.success(`CPS配置成功`);
              onNavigate?.("platform_supply", {
                source: "purchase_pending",
                productData: {
                  ...modalProduct,
                  cpsConfig: config,
                  cpsConfigured: true,
                },
              });
            }}
          />
        )}

        {/* 授权申请弹窗 */}
        {modalProduct && (
          <AuthApplyModal
            isOpen={showAuthApplyModal}
            onClose={() => setShowAuthApplyModal(false)}
            product={modalProduct}
            projectContext={{
              mode: selectedProjectId ? "single" : "multi",
              currentProjectId: selectedProjectId,
              currentProjectName:
                currentProject?.name ||
                modalProduct.authProject ||
                modalProduct.projectName,
              availableProjectsCount: projectMarketData.length,
              inviterLevel: "D2",
              applicantBossLevel: 3,
            }}
            userRole="agent"
            onConfirm={(productId, application) => {
              toast.success("授权申请已提交");
            }}
          />
        )}
      </div>
    </CartBadgeProvider>
  );
}
