// 商品发布配置 v8.2
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  Search, Package, Clock, CheckCircle2, Settings,
  ChevronDown, ChevronUp, X, Save, Send,
  DollarSign, Award, Zap, PauseCircle, Share2,
  Gift, Users, Plus, Layers, Tag,
  Calendar, Trash2, AlertCircle, RefreshCw, TrendingUp, XCircle, Loader2,
  Heart, FileText, ShoppingCart, HelpCircle,
} from "lucide-react";
import { DISTRIBUTION_LEVELS } from "./config/levelConfig";
import { generateCompleteProducts } from "./productDataGenerator";
import { hasValidWechatCpsAccount, isWechatCpsProduct } from "./cpsAccountBinding";

// ==================== 数据接口 ====================

interface ListingProduct {
  id: string;
  name: string;
  image: string;
  project?: string;
  supplier: string;
  source: "wishlist" | "to-list" | "purchased" | "threshold" | "combo";
  productType: "normal" | "cross-border" | "medicine" | "virtual" | "local-life" | "knowledge" | "business-service" | "cps";
  positioning: "daily" | "seasonal" | "trending" | "niche" | "premium";
  form: "physical" | "virtual" | "service" | "combo";
  supplyMethods: {
    wholesale?: { enabled: boolean; price: number; minQty?: number };
    dropship?: { enabled: boolean; price: number };
    cps?: { enabled: boolean; commission: number; platform?: string };
  };
  paymentChannels: {
    selfOperated?: string[];
    officialProxy?: string[];
    cpsPromotion?: string[];
  };
  pricing: {
    wholesalePrice?: number;
    dropshipPrice?: number;
    cpsCommission?: number;
    cpsRate?: number;
    suggestedRetail: number;
    expectedProfit: number;
  };
  configProgress: {
    pricing: boolean;
    supply: boolean;
    payment: boolean;
    cps: boolean;
    auth: boolean;
    shipping: boolean;
    details: boolean;
  };
  authStatus: "completed" | "pending" | "in-review" | "required";
  inventory: {
    stock?: number;
    presale?: number;
    dropship?: boolean;
  };
  status?: "draft" | "configured" | "listed" | "paused" | "out-of-stock";
  configGroup: "default" | "custom";
  reviewStatus?: "in-review" | "rejected";
  rejectionReason?: string;
  salesData?: {
    totalSales: number;
    monthlySales: number;
    shareCount: number;
    conversionRate: number;
  };
}

interface ComboProduct {
  id: string;
  name: string;
  coverImage: string;
  subProducts: { id: string; image: string; quantity: number }[];
  type: "combo" | "threshold" | "gift" | "member" | "activity" | "virtual";
  comboPrice: number;
  originalPrice: number;
  discount: number;
  expectedProfit: number;
  status: "draft" | "listed" | "paused";
  supplyMethods: string[];
  paymentChannels: string[];
  cpsChannels?: string[];
  officialChannels?: string[];
  salesData?: { totalSales: number; monthlySales: number; shareCount: number; conversionRate: number };
}

const getPublishBlockers = (product: ListingProduct) => {
  const blockers: string[] = [];
  if (!product.configProgress.details) blockers.push("商品资料");
  if (!product.configProgress.pricing || (!product.configProgress.cps && product.supplyMethods.cps?.enabled)) {
    blockers.push("价格与模式");
  }
  if (!product.configProgress.auth || product.authStatus !== "completed") blockers.push("发布范围与授权");
  if (!product.configProgress.supply || !product.configProgress.payment || !product.configProgress.shipping) {
    blockers.push("履约结算");
  }
  return [...new Set(blockers)];
};

const getListingSourceLabel = (source: ListingProduct["source"]) => ({
  wishlist: "选品中心 · 代销选品",
  "to-list": "进货采购 · 待上架",
  purchased: "进货采购 · 库存现货",
  threshold: "进货采购 · 授权门槛",
  combo: "上架配置 · 组合套餐",
}[source]);

/**
 * 进货采购与上架配置共用的商品适配器。
 * 采购页的 supplyMethods 是字符串数组；上架配置内部使用结构化对象。
 * 这里统一完成一次映射，避免 CPS/代发/批采在两个页面出现不同判断。
 */
const PURCHASE_METHOD_RULES = {
  wholesale: /批采|批发|批量|预采购|囤货|进货/,
  dropship: /一件代发|代发|厂家直发|海外直邮|直邮|自动发货/,
  cps: /CPS|联盟|推客|分销/,
};

const normalizeListingProductType = (value: unknown): ListingProduct["productType"] => {
  const type = String(value || "normal").toLowerCase();
  if (["cross-border", "cross_border", "crossborder"].includes(type)) return "cross-border";
  if (["local-life", "local_service", "local-service"].includes(type)) return "local-life";
  if (["business-service", "enterprise", "business_service"].includes(type)) return "business-service";
  if (["medicine", "health", "healthcare"].includes(type)) return "medicine";
  if (["knowledge", "course"].includes(type)) return "knowledge";
  if (["virtual", "virtual-rights"].includes(type)) return "virtual";
  if (type === "cps") return "cps";
  return "normal";
};

const getPurchaseMethodNames = (product: any): string[] => {
  if (Array.isArray(product?.supplyMethods)) return product.supplyMethods.filter(Boolean).map(String);
  if (product?.supplyMethods && typeof product.supplyMethods === "object") {
    return Object.entries(product.supplyMethods)
      .filter(([, value]: any) => value?.enabled)
      .map(([key]) => key === "wholesale" ? "批采" : key === "dropship" ? "一件代发" : key === "CPS推广");
  }
  return product?.supplyMethod ? [String(product.supplyMethod)] : [];
};

const adaptPurchaseProductToListing = (initialProduct: any): ListingProduct => {
  const productType = normalizeListingProductType(initialProduct?.productType);
  const methodNames = getPurchaseMethodNames(initialProduct);
  const hasWholesale = Boolean(Number(initialProduct?.bulkPrice ?? 0) > 0) || methodNames.some((method) => PURCHASE_METHOD_RULES.wholesale.test(method));
  const hasDropship = Boolean(Number(initialProduct?.dropshipPrice ?? 0) > 0) || methodNames.some((method) => PURCHASE_METHOD_RULES.dropship.test(method));
  const cpsChannels = Array.isArray(initialProduct?.cpsChannels) ? initialProduct.cpsChannels.filter(Boolean) : [];
  const hasCps = productType === "cps" || cpsChannels.length > 0 || methodNames.some((method) => PURCHASE_METHOD_RULES.cps.test(method));
  // 采购页的 price 是对外成交价；marketPrice 在“已采购”卡片中会被临时映射为代发价，不能拿它覆盖成交价。
  const retail = Number(initialProduct?.price ?? initialProduct?.retailPrice ?? initialProduct?.marketPrice ?? 0);
  const bulkPrice = hasWholesale ? Number(initialProduct?.bulkPrice ?? initialProduct?.cost ?? 0) : 0;
  const dropshipPrice = hasDropship ? Number(initialProduct?.dropshipPrice ?? (Number(initialProduct?.cost ?? 0) * 1.3) ?? 0) : 0;
  const cpsRate = Number(initialProduct?.commissionRate ?? initialProduct?.cpsConfig?.commissionRate ?? 0);
  const cpsCommission = Number(initialProduct?.commission ?? initialProduct?.cpsConfig?.commission ?? initialProduct?.cpsCommission ?? (productType === "cps" ? initialProduct?.profit : 0) ?? 0);
  const needsAuth = Boolean(initialProduct?.needsAuth);
  const authStatus = initialProduct?.authStatus === "authorized" || initialProduct?.authStatus === "completed" ? "completed" : needsAuth ? (initialProduct?.authStatus === "applying" || initialProduct?.authStatus === "pending" ? "pending" : "required") : "completed";
  const officialChannels = Array.isArray(initialProduct?.officialChannels) ? initialProduct.officialChannels.filter(Boolean) : [];
  const initialSource = ["wishlist", "to-list", "purchased", "threshold", "combo"].includes(initialProduct?.source) ? initialProduct.source : (initialProduct?.userStatus === "purchased" ? "purchased" : "to-list");
  const form: ListingProduct["form"] = productType === "local-life" || productType === "business-service" ? "service" : productType === "virtual" || productType === "knowledge" || productType === "cps" ? "virtual" : initialProduct?.productFormat === "combo" ? "combo" : "physical";
  const sourceNeedsDetails = Boolean(initialProduct?.name && initialProduct?.image);

  return {
    id: String(initialProduct?.id || `purchase-${Date.now()}`),
    name: initialProduct?.name || "待上架商品",
    image: initialProduct?.image || "",
    project: initialProduct?.projectName || initialProduct?.project || "平台通用选品",
    supplier: initialProduct?.supplier || "平台选品中心",
    source: initialSource,
    productType,
    positioning: ["daily", "seasonal", "trending", "niche", "premium"].includes(initialProduct?.positioning) ? initialProduct.positioning : "daily",
    form,
    supplyMethods: {
      wholesale: hasWholesale ? { enabled: true, price: bulkPrice, minQty: Number(initialProduct?.minBulkQty ?? 1) || 1 } : undefined,
      dropship: hasDropship ? { enabled: true, price: dropshipPrice } : undefined,
      cps: hasCps ? { enabled: true, commission: cpsCommission, platform: cpsChannels[0] } : undefined,
    },
    paymentChannels: {
      selfOperated: officialChannels.length ? officialChannels : undefined,
      officialProxy: Array.isArray(initialProduct?.officialProxyChannels) ? initialProduct.officialProxyChannels : undefined,
      cpsPromotion: hasCps ? cpsChannels : undefined,
    },
    pricing: {
      wholesalePrice: hasWholesale ? bulkPrice : undefined,
      dropshipPrice: hasDropship ? dropshipPrice : undefined,
      cpsCommission: hasCps ? cpsCommission : undefined,
      cpsRate: hasCps && cpsRate > 0 ? cpsRate : undefined,
      suggestedRetail: retail,
      expectedProfit: Number(initialProduct?.profit ?? Math.max(0, retail - (hasWholesale ? bulkPrice : dropshipPrice))) || 0,
    },
    configProgress: {
      pricing: Boolean(retail > 0 || productType === "cps"),
      supply: hasWholesale || hasDropship || hasCps,
      payment: officialChannels.length > 0 || cpsChannels.length > 0,
      cps: !hasCps || cpsChannels.length > 0 || cpsCommission > 0,
      auth: authStatus === "completed",
      shipping: productType === "cps" || productType === "virtual" || productType === "knowledge" || hasDropship || Number(initialProduct?.stock ?? initialProduct?.myStock ?? 0) > 0,
      details: sourceNeedsDetails,
    },
    authStatus,
    inventory: {
      stock: Number(initialProduct?.stock ?? initialProduct?.myStock ?? 0) || 0,
      presale: Number(initialProduct?.presaleStock ?? 0) || 0,
      dropship: hasDropship,
    },
    status: initialProduct?.onShelf || initialProduct?.isListed || initialProduct?.status === "listed" ? "listed" : "draft",
    configGroup: initialProduct?.configGroup === "custom" ? "custom" : "default",
    reviewStatus: undefined,
    salesData: initialProduct?.salesData,
  };
};

// ==================== 数据生成 ====================

const UNSPLASH_IDS = [
  "1542291026-7eec264c27ff", "1585386959984-a4155224a1ad",
  "1523275335684-37898b6baf30", "1491553895911-0055eca6402d",
  "1526170375885-4d8ecf77b99f", "1461896836934-ffe607ba8211",
  "1543269865-cbf427effbad", "1592078615290-033ee584e267",
  "1500917293891-ef795e70e1f6", "1504274066651-8d31a536b11a",
  "1512621776951-a57141f2eefd", "1608571423902-eed4a5ad8108",
  "1556909172-54557c7e4fb7", "1550583724-b2692b85b150", "1565299624946-b28f40a0ae38",
];

const REJECTION_REASONS = [
  "商品主图分辨率不足，请上传1:1比例高清图片",
  "商品描述内容缺失，请补充产品规格参数",
];

function makeProducts(count: number, idPrefix: string, allConfigured = false, allListed = false): ListingProduct[] {
  const purchaseCatalog = generateCompleteProducts();
  const statuses: ListingProduct["status"][] = ["listed", "listed", "listed", "paused", "out-of-stock"];

  return Array.from({ length: count }, (_, i) => {
    const seed = i + 1;
    const canonical = adaptPurchaseProductToListing({ ...purchaseCatalog[i % purchaseCatalog.length], id: `${idPrefix}-${seed}` });

    const baseProgress = {
      pricing: allConfigured || allListed || canonical.configProgress.pricing,
      supply: allConfigured || allListed || canonical.configProgress.supply,
      payment: allListed || canonical.configProgress.payment,
      cps: allListed || canonical.configProgress.cps,
      auth: allListed || canonical.configProgress.auth,
      shipping: allConfigured || allListed || canonical.configProgress.shipping,
      details: allListed || canonical.configProgress.details,
    };

    const reviewStatus: ListingProduct["reviewStatus"] =
      (!allConfigured && !allListed && seed === 2) ? "in-review"
      : (!allConfigured && !allListed && seed === 5) ? "rejected"
      : undefined;

    return {
      ...canonical,
      configProgress: baseProgress,
      status: allListed ? statuses[i % statuses.length] : allConfigured ? "configured" : "draft",
      reviewStatus,
      rejectionReason: reviewStatus === "rejected" ? REJECTION_REASONS[i % REJECTION_REASONS.length] : undefined,
      salesData: allListed ? canonical.salesData : undefined,
    };
  });
}

function makeComboProducts(count: number): ComboProduct[] {
  const names = [
    "新人入门礼包", "会员专享超值套餐", "跨境母婴3件套",
    "健康营养组合装", "智能数码配件包", "美妆护肤大礼盒",
    "知识付费年卡套餐", "本地服务体验券包", "企业采购批发组合", "CPS推广引流包",
  ];
  const types: ComboProduct["type"][] = ["combo", "threshold", "gift", "member", "activity", "virtual"];

  return Array.from({ length: count }, (_, i) => {
    const seed = i + 1;
    const orig = Math.round(200 + (seed * 73) % 800);
    const combo = Math.round(orig * 0.75);
    const discount = orig - combo;
    const profit = Math.round(combo * 0.35);
    const subCount = 2 + (seed % 4);

    return {
      id: `combo-${seed}`,
      name: `${names[i % names.length]}${i >= names.length ? ` ${Math.floor(i / names.length) + 1}代` : ""}`,
      coverImage: `https://images.unsplash.com/photo-${UNSPLASH_IDS[(i * 2) % UNSPLASH_IDS.length]}?w=400&q=80`,
      subProducts: Array.from({ length: subCount }, (_, j) => ({
        id: `sub-${i}-${j}`,
        image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[(i + j) % UNSPLASH_IDS.length]}?w=200&q=80`,
        quantity: j === 0 ? (seed % 3) + 1 : 1,
      })),
      type: types[i % types.length],
      comboPrice: combo,
      originalPrice: orig,
      discount,
      expectedProfit: profit,
      status: i < 8 ? "listed" : i < 11 ? "paused" : "draft",
      supplyMethods: ["批发", "代发"],
      paymentChannels: ["自营收款"],
      cpsChannels: seed % 2 === 0 ? ["淘宝", "京东"] : undefined,
      officialChannels: ["视频号", "小程序"],
      salesData: i < 8 ? {
        totalSales: (seed * 89) % 1000 + 200,
        monthlySales: (seed * 43) % 150 + 20,
        shareCount: (seed * 17) % 80 + 10,
        conversionRate: ((seed * 11) % 80) / 10 + 8,
      } : undefined,
    };
  });
}

const PRODUCT_TYPE_LABELS: Record<ListingProduct["productType"], string> = {
  normal: "普通实物",
  "cross-border": "跨境商品",
  medicine: "保健品",
  virtual: "虚拟商品",
  "local-life": "本地生活",
  knowledge: "知识付费",
  "business-service": "企业服务",
  cps: "CPS商品",
};

const POSITIONING_LABELS: Record<ListingProduct["positioning"], string> = {
  daily: "日销",
  seasonal: "季节",
  trending: "爆款",
  niche: "小众",
  premium: "高端",
};

const FORM_LABELS: Record<ListingProduct["form"], string> = {
  physical: "实物",
  virtual: "虚拟",
  service: "服务",
  combo: "组合",
};

function getListingMeta(seed: number) {
  return {
    code: `P${String(seed).padStart(3, "0")}`,
    category: seed % 2 === 0 ? "生态" : "日用品",
    date: "上品 24年01月15日",
  };
}

function getListingSourceBadge(source: ListingProduct["source"]) {
  if (source === "purchased" || source === "to-list") {
    return { label: "库存现货", className: "bg-green-50 text-green-700 border-green-200" };
  }
  if (source === "threshold" || source === "combo") {
    return { label: source === "threshold" ? "门槛套餐" : "组合商品", className: "bg-orange-50 text-orange-700 border-orange-200" };
  }
  return { label: "代销选品", className: "bg-blue-50 text-blue-700 border-blue-200" };
}

function getListingMetrics(product: ListingProduct, pct: number, missingCount: number) {
  const sales = product.salesData?.totalSales ?? 5444;
  const monthly = product.salesData?.monthlySales ?? Math.max(48, Math.round(sales / 12));
  const share = product.salesData?.shareCount ?? Math.max(24, Math.round(sales * 0.08));
  const conversion = product.salesData?.conversionRate ?? 6.4;

  return missingCount > 0
    ? [
        { label: "完成", value: `${pct}%` },
        { label: "缺项", value: String(missingCount) },
        { label: "收益", value: `¥${product.pricing.expectedProfit}` },
        { label: "授权", value: product.authStatus === "completed" ? "✓" : "待" },
      ]
    : [
        { label: "总销", value: sales > 10000 ? `${(sales / 10000).toFixed(1)}w` : String(sales) },
        { label: "月销", value: String(monthly) },
        { label: "分享", value: String(share) },
        { label: "转化", value: `${conversion}%` },
      ];
}

function renderListingTags(
  product: ListingProduct,
  missingItems: { key: string; label: string }[],
  onClickMissingItem?: (section: string) => void,
) {
  const sourceBadge = getListingSourceBadge(product.source);
  const supplyTags: { label: string; className: string }[] = [];
  if (product.supplyMethods.wholesale?.enabled) supplyTags.push({ label: "批采", className: "border-violet-300 bg-violet-50 text-violet-700" });
  if (product.supplyMethods.dropship?.enabled) supplyTags.push({ label: "一件代发", className: "border-blue-300 bg-blue-50 text-blue-700" });
  if (product.supplyMethods.cps?.enabled) supplyTags.push({ label: product.supplyMethods.cps.platform || "CPS佣金", className: "border-pink-300 bg-pink-50 text-pink-700" });

  const channels = [
    ...(product.paymentChannels.selfOperated || []),
    ...(product.paymentChannels.officialProxy || []),
    ...(product.paymentChannels.cpsPromotion || []),
  ].slice(0, 3);
  const channelPalette = ["bg-emerald-600 text-white", "bg-black text-[#CCFF00]", "bg-violet-600 text-white"];

  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-1">
        <span className="text-[9px] px-1.5 py-1 rounded-[4px] font-black bg-black text-[#CCFF00] leading-none shadow-sm">
          {PRODUCT_TYPE_LABELS[product.productType]}
        </span>
        <span className="text-[9px] px-1.5 py-1 rounded-[4px] font-bold border border-gray-200 bg-white text-gray-500 leading-none">
          {POSITIONING_LABELS[product.positioning]}
        </span>
        <span className="text-[9px] px-1.5 py-1 rounded-[4px] font-bold border border-gray-200 bg-white text-gray-500 leading-none">
          {FORM_LABELS[product.form]}
        </span>
        <span className={`text-[9px] px-1.5 py-1 rounded-[4px] font-bold border leading-none ${sourceBadge.className}`}>
          {sourceBadge.label}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1">
        {supplyTags.slice(0, 3).map((tag) => (
          <span key={tag.label} className={`text-[9px] px-1.5 py-1 rounded-[4px] font-bold border leading-none ${tag.className}`}>
            {tag.label}
          </span>
        ))}
        {product.authStatus === "completed" && (
          <span className="text-[9px] px-1.5 py-1 rounded-[4px] font-black bg-green-500 text-white leading-none">已授权</span>
        )}
        {missingItems.slice(0, 3).map((item) => {
          const content = `缺${item.label.replace("规则", "").replace("方式", "")}`;
          if (onClickMissingItem) {
            return (
              <button
                key={item.key}
                onClick={() => onClickMissingItem(item.key)}
                className="text-[9px] px-1.5 py-1 rounded-[4px] font-bold border border-red-200 bg-red-50 text-red-500 leading-none hover:bg-red-100"
              >
                {content}
              </button>
            );
          }
          return (
            <span key={item.key} className="text-[9px] px-1.5 py-1 rounded-[4px] font-bold border border-red-200 bg-red-50 text-red-500 leading-none">
              {content}
            </span>
          );
        })}
        {channels.map((channel, index) => (
          <span
            key={`${channel}-${index}`}
            className={`flex h-4 min-w-4 items-center justify-center rounded-[3px] px-1 text-[8px] font-black leading-none ${channelPalette[index % channelPalette.length]}`}
            title={channel}
          >
            {channel.slice(0, 1)}
          </span>
        ))}
      </div>
    </div>
  );
}

function renderListingStockParams(product: ListingProduct, missingCount: number) {
  const stockValue = product.inventory.stock != null
    ? String(product.inventory.stock)
    : product.inventory.dropship
      ? "代发"
      : "待设";
  const channelCount = [
    ...(product.paymentChannels.selfOperated || []),
    ...(product.paymentChannels.officialProxy || []),
    ...(product.paymentChannels.cpsPromotion || []),
  ].length;
  const authLabel = product.authStatus === "completed" ? "已授权" : product.authStatus === "pending" ? "待授权" : "需授权";

  return (
    <div className="grid grid-cols-2 gap-2 font-sans">
      <div className="bg-gray-50 flex items-center justify-between rounded-[4px] border border-gray-100 px-[6px] py-[3px] shadow-sm min-w-0">
        <div className="flex items-center gap-1 min-w-0">
          <span className="text-[10px] text-gray-500 font-medium shrink-0">库存</span>
          <span className="font-bold text-black text-[11px] leading-none font-mono truncate">{stockValue}</span>
        </div>
        <span className="text-[8px] text-black bg-[#CCFF00] px-0.5 rounded-[2px] leading-none py-0.5 font-bold shrink-0">
          {product.inventory.dropship ? "代发" : "24H"}
        </span>
      </div>
      <div className="bg-white flex items-center justify-between rounded-[4px] border border-dashed border-gray-300 px-[6px] py-[3px] shadow-sm min-w-0">
        <div className="flex items-center gap-1 min-w-0">
          <span className="text-[10px] text-gray-500 font-medium shrink-0">渠道</span>
          <span className="font-bold text-black text-[11px] leading-none font-mono">{channelCount || "-"}</span>
        </div>
        <span className={`text-[8px] px-0.5 rounded-[2px] leading-none py-0.5 font-bold shrink-0 ${
          missingCount > 0 ? "bg-red-50 text-red-500" : "bg-green-50 text-green-700"
        }`}>
          {missingCount > 0 ? `缺${missingCount}` : authLabel}
        </span>
      </div>
    </div>
  );
}

// ==================== 主组件 ====================

export default function MiniPlatformSupply({
  onNavigate,
  initialProduct,
  initialSection,
  onPublished,
}: {
  onNavigate: (page: string, params?: any) => void;
  initialProduct?: any;
  initialSection?: string | null;
  onPublished?: (product: ListingProduct) => void;
}) {
  const [activeTab, setActiveTab] = useState<"pending" | "combo" | "auth" | "history" | "configured">("pending");
  const [searchQuery, setSearchQuery] = useState("");
  const [showConfigDrawer, setShowConfigDrawer] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ListingProduct | null>(null);

  // 筛选和排序状态
  const [activeFilters, setActiveFilters] = useState<{
    productType: string[];
    source: string[];
    authStatus: string[];
  }>({ productType: [], source: [], authStatus: [] });
  const [activeSortBy, setActiveSortBy] = useState<string>("default");

  // 顶部筛选 state
  const [sourceFilter, setSourceFilter] = useState<'all' | 'purchased' | 'wishlist'>('all');
  const [configFilter, setConfigFilter] = useState<'standard' | 'special'>('standard');

  // ✅ 数据源改为 useState 管理
  const [pendingProducts, setPendingProducts] = useState<ListingProduct[]>(() => makeProducts(28, "pending"));
  const [configuredProducts, setConfiguredProducts] = useState<ListingProduct[]>(() => makeProducts(12, "cfg", true, false));
  const [listedProducts, setListedProducts] = useState<ListingProduct[]>(() => makeProducts(20, "listed", true, true));
  const [comboProducts, setComboProducts] = useState<ComboProduct[]>(() => makeComboProducts(14));

  // 新增状态：13项交互弹层
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [showSortDrawer, setShowSortDrawer] = useState(false);
  const [showComboModal, setShowComboModal] = useState(false);
  const [editingCombo, setEditingCombo] = useState<ComboProduct | null>(null);
  const [showSharePanel, setShowSharePanel] = useState<{ type: "product" | "combo"; item: any } | null>(null);
  const [showDataDrawer, setShowDataDrawer] = useState<ListingProduct | null>(null);
  const [showOrdersDrawer, setShowOrdersDrawer] = useState<ListingProduct | null>(null);
  const [showRestockModal, setShowRestockModal] = useState<ListingProduct | null>(null);

  // 问号提示状态
  const [activeTooltip, setActiveTooltip] = useState<"combo" | "purchased" | "wishlist" | "special" | null>(null);
  const [showResubmitModal, setShowResubmitModal] = useState<ListingProduct | null>(null);
  const [showQuickWizard, setShowQuickWizard] = useState<ListingProduct | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState<ListingProduct | null>(null);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState<ListingProduct | null>(null);
  const [showValidationModal, setShowValidationModal] = useState<ListingProduct | null>(null);
  const [configDrawerActiveSection, setConfigDrawerActiveSection] = useState<string | null>(null);
  const [showDeleteComboConfirm, setShowDeleteComboConfirm] = useState<ComboProduct | null>(null);
  const [showRuleDrawer, setShowRuleDrawer] = useState<ComboProduct | null>(null);

  const ensureWechatCpsAccount = (product: ListingProduct) => {
    if (product.supplyMethods.cps?.enabled && isWechatCpsProduct(product) && !hasValidWechatCpsAccount()) {
      toast.info("请先在平台设置绑定微信小店 CPS 的 MCN / 团长账号");
      onNavigate("platform_config", { returnTo: "platform_supply", productData: product, focus: "cps" });
      return false;
    }
    return true;
  };

  useEffect(() => {
    if (!initialProduct?.id) return;

    const listingProduct = adaptPurchaseProductToListing(initialProduct);
    if (!ensureWechatCpsAccount(listingProduct)) {
      setSelectedProduct(null);
      setShowConfigDrawer(false);
      return;
    }

    const isListedProduct = listingProduct.status === "listed";
    if (isListedProduct) {
      setListedProducts((products) => [listingProduct, ...products.filter((product) => product.id !== listingProduct.id)]);
      setActiveTab("history");
      setSelectedProduct(null);
      setShowConfigDrawer(false);
      return;
    }

    setPendingProducts((products) => [listingProduct, ...products.filter((product) => product.id !== listingProduct.id)]);
    setActiveTab("pending");
    setSelectedProduct(listingProduct);
    setConfigDrawerActiveSection(initialSection || null);
    setShowConfigDrawer(true);
  }, [initialProduct, initialSection]);

  // Loading 状态管理
  const [loadingActions, setLoadingActions] = useState<Record<string, boolean>>({});

  // Loading 辅助函数
  const startLoading = (key: string) => setLoadingActions(prev => ({ ...prev, [key]: true }));
  const stopLoading = (key: string) => setLoadingActions(prev => ({ ...prev, [key]: false }));

  const kpi = useMemo(() => ({
    pending: pendingProducts.length,
    configured: configuredProducts.length,
    listed: listedProducts.length,
    combo: comboProducts.length,
    activeProjects: 4,
    monthlyNewListed: 8,
  }), [pendingProducts, configuredProducts, listedProducts, comboProducts]);

  const filterProducts = (list: ListingProduct[]) => {
    let filtered = [...list];

    // 应用顶部来源筛选
    if (sourceFilter !== 'all') {
      filtered = filtered.filter(p => p.source === sourceFilter);
    }

    if (configFilter === "special") {
      filtered = filtered.filter(p => (p.configGroup || "default") === "custom");
    } else {
      filtered = filtered.filter(p => (p.configGroup || "default") === "default");
    }

    // 应用搜索（商品名、类目、渠道、来源）
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.productType.toLowerCase().includes(q) ||
        p.source.toLowerCase().includes(q)
      );
    }

    // 应用筛选
    if (activeFilters.productType.length > 0) {
      filtered = filtered.filter(p => activeFilters.productType.includes(p.productType));
    }
    if (activeFilters.source.length > 0) {
      filtered = filtered.filter(p => activeFilters.source.includes(p.source));
    }
    if (activeFilters.authStatus.length > 0) {
      filtered = filtered.filter(p => activeFilters.authStatus.includes(p.authStatus));
    }

    // 应用排序
    if (activeSortBy === "profit-desc") {
      filtered.sort((a, b) => b.pricing.expectedProfit - a.pricing.expectedProfit);
    } else if (activeSortBy === "profit-asc") {
      filtered.sort((a, b) => a.pricing.expectedProfit - b.pricing.expectedProfit);
    } else if (activeSortBy === "price-desc") {
      filtered.sort((a, b) => b.pricing.suggestedRetail - a.pricing.suggestedRetail);
    } else if (activeSortBy === "price-asc") {
      filtered.sort((a, b) => a.pricing.suggestedRetail - b.pricing.suggestedRetail);
    } else if (activeSortBy === "newest") {
      filtered.sort((a, b) => b.id.localeCompare(a.id));
    }

    return filtered;
  };

  // ✅ 状态变更 handlers
  const handleSaveDraft = (product: ListingProduct) => {
    // 保存草稿：根据商品当前所在列表处理
    const inPending = pendingProducts.some(p => p.id === product.id);
    const inConfigured = configuredProducts.some(p => p.id === product.id);

    if (inPending) {
      // 从配置待办移到发布草稿
      setPendingProducts(prev => prev.filter(p => p.id !== product.id));
      setConfiguredProducts(prev => [...prev, { ...product, status: "configured" }]);
    } else if (inConfigured) {
      // 已在发布草稿，更新它
      setConfiguredProducts(prev => prev.map(p => p.id === product.id ? { ...product, status: "configured" } : p));
    } else {
      // 新商品，添加到发布草稿
      setConfiguredProducts(prev => [...prev, { ...product, status: "configured" }]);
    }
    toast.success("配置已保存为草稿");
  };

  const handlePublishProduct = (product: ListingProduct) => {
    if (!ensureWechatCpsAccount(product)) return;
    const blockers = getPublishBlockers(product);
    if (blockers.length > 0) {
      toast.error(`暂不能发布，请先完成：${blockers.join("、")}`);
      return;
    }

    // 确认发布：从配置待办或发布草稿移到在售商品
    const inPending = pendingProducts.some(p => p.id === product.id);
    const inConfigured = configuredProducts.some(p => p.id === product.id);

    if (inPending) {
      setPendingProducts(prev => prev.filter(p => p.id !== product.id));
    }
    if (inConfigured) {
      setConfiguredProducts(prev => prev.filter(p => p.id !== product.id));
    }

    // 添加到在售商品（避免重复）
    setListedProducts(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.map(p => p.id === product.id ? { ...product, status: "listed", salesData: product.salesData || { totalSales: 0, monthlySales: 0, shareCount: 0, conversionRate: 0 } } : p);
      }
      return [...prev, { ...product, status: "listed", salesData: { totalSales: 0, monthlySales: 0, shareCount: 0, conversionRate: 0 } }];
    });

    toast.success("商品已发布并进入在售状态");
    onPublished?.({ ...product, status: "listed" });
  };

  const handleToggleProductStatus = (productId: string) => {
    // 暂停/恢复商品
    setListedProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, status: p.status === "paused" ? "listed" : "paused" } : p
    ));
  };

  const handleDelistProduct = (productId: string) => {
    // 下架商品
    const product = listedProducts.find(p => p.id === productId);
    if (product) {
      setListedProducts(prev => prev.filter(p => p.id !== productId));
      setPendingProducts(prev => [...prev, { ...product, status: "draft" }]);
    }
  };

  const handleRestockProduct = (productId: string, qty: number) => {
    setListedProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, inventory: { ...p.inventory, stock: (p.inventory.stock || 0) + qty } } : p
    ));
  };

  const handlePublishCombo = (comboId: string) => {
    setComboProducts(prev => prev.map(c =>
      c.id === comboId ? { ...c, status: "listed" } : c
    ));
    toast.success("套餐已发布并进入在售状态");
  };

  const handleToggleComboStatus = (comboId: string) => {
    setComboProducts(prev => prev.map(c =>
      c.id === comboId ? { ...c, status: c.status === "paused" ? "listed" : "paused" } : c
    ));
  };

  // 提交审核 handler
  const handleSubmitReview = async (product: ListingProduct) => {
    if (!ensureWechatCpsAccount(product)) return;
    const key = `submit-${product.id}`;
    startLoading(key);

    await new Promise(resolve => setTimeout(resolve, 1200)); // Mock delay

    setPendingProducts(prev => prev.map(p =>
      p.id === product.id ? { ...p, reviewStatus: "in-review" } : p
    ));

    stopLoading(key);
    toast.success(`已提交发布审核：${product.name}`);
  };

  // 默认配置发布 handler（打开向导）
  const handleQuickListing = (product: ListingProduct) => {
    if (!ensureWechatCpsAccount(product)) return;
    setShowQuickWizard(product);
  };

  // 默认配置发布完成 handler
  const handleQuickListingComplete = async (product: ListingProduct) => {
    if (product.authStatus !== "completed") {
      toast.error("授权条件尚未完成，已保留在配置待办");
      return;
    }

    const key = `quick-${product.id}`;
    startLoading(key);

    await new Promise(resolve => setTimeout(resolve, 1500)); // Mock delay

    // 从配置待办移到在售商品
    setPendingProducts(prev => prev.filter(p => p.id !== product.id));
    setListedProducts(prev => [...prev, {
      ...product,
      status: "listed",
      salesData: { totalSales: 0, monthlySales: 0, shareCount: 0, conversionRate: 0 },
      configProgress: {
        pricing: true,
        supply: true,
        payment: true,
        cps: true,
        auth: true,
        shipping: true,
        details: true,
      }
    }]);

    stopLoading(key);
    setShowQuickWizard(null);
    toast.success(`默认配置发布成功：${product.name}`);
    onPublished?.({ ...product, status: "listed" });
  };

  // 确认发布（带loading）
  const handlePublishProductWithLoading = async (product: ListingProduct) => {
    const key = `publish-${product.id}`;
    startLoading(key);

    await new Promise(resolve => setTimeout(resolve, 1200)); // Mock delay

    handlePublishProduct(product);
    stopLoading(key);
  };

  // 暂停/恢复（带loading）
  const handleToggleProductStatusWithLoading = async (productId: string, productName: string) => {
    const key = `toggle-${productId}`;
    const product = listedProducts.find(p => p.id === productId);
    const newStatus = product?.status === "paused" ? "恢复" : "暂停";

    startLoading(key);
    await new Promise(resolve => setTimeout(resolve, 800));

    handleToggleProductStatus(productId);
    stopLoading(key);
    toast.success(`已${newStatus}：${productName}`);
  };

  // 下架（带loading）
  const handleDelistProductWithLoading = async (productId: string, productName: string) => {
    const key = `delist-${productId}`;
    startLoading(key);

    await new Promise(resolve => setTimeout(resolve, 1000));

    handleDelistProduct(productId);
    stopLoading(key);
    toast.success(`已停售：${productName}`);
  };

  // 修改重提（确认后变成审核中）
  const handleResubmitReview = async (product: ListingProduct) => {
    if (!ensureWechatCpsAccount(product)) return;
    const key = `resubmit-${product.id}`;
    startLoading(key);

    await new Promise(resolve => setTimeout(resolve, 1200));

    setPendingProducts(prev => prev.map(p =>
      p.id === product.id ? { ...p, reviewStatus: "in-review", rejectionReason: undefined } : p
    ));

    stopLoading(key);
    setShowResubmitModal(null);
    toast.success(`已重新提交发布审核：${product.name}`);
  };

  // 移除发布草稿商品
  const handleRemoveConfigured = (productId: string) => {
    setConfiguredProducts(prev => prev.filter(p => p.id !== productId));
  };

  // 确认发布套餐（带loading）
  const handlePublishComboWithLoading = async (comboId: string) => {
    const key = `publish-combo-${comboId}`;
    startLoading(key);

    await new Promise(resolve => setTimeout(resolve, 1200));

    handlePublishCombo(comboId);
    stopLoading(key);
  };

  // 暂停/恢复组合（带loading）
  const handleToggleComboStatusWithLoading = async (comboId: string) => {
    const key = `toggle-combo-${comboId}`;
    const combo = comboProducts.find(c => c.id === comboId);

    startLoading(key);
    await new Promise(resolve => setTimeout(resolve, 800));

    handleToggleComboStatus(comboId);
    stopLoading(key);
    toast.success(combo?.status === "paused" ? `已恢复：${combo?.name}` : `已暂停：${combo?.name}`);
  };

  // 删除组合
  const handleDeleteCombo = (comboId: string) => {
    setComboProducts(prev => prev.filter(c => c.id !== comboId));
  };

  // 新建/编辑组合（保存handler）
  const handleSaveCombo = async (comboData: Partial<ComboProduct>) => {
    const key = 'save-combo';
    startLoading(key);

    await new Promise(resolve => setTimeout(resolve, 1000));

    if (editingCombo) {
      // 编辑
      setComboProducts(prev => prev.map(c =>
        c.id === editingCombo.id ? { ...c, ...comboData } : c
      ));
      toast.success(`组合已更新：${comboData.name || editingCombo.name}`);
    } else {
      // 新建
      const newCombo: ComboProduct = {
        id: `COMBO-${Date.now()}`,
        name: comboData.name || '新组合',
        coverImage: comboData.coverImage || UNSPLASH_IDS[Math.floor(Math.random() * UNSPLASH_IDS.length)],
        subProducts: comboData.subProducts || [],
        type: comboData.type || 'combo',
        comboPrice: comboData.comboPrice || 0,
        originalPrice: comboData.originalPrice || 0,
        discount: (comboData.originalPrice || 0) - (comboData.comboPrice || 0),
        expectedProfit: comboData.expectedProfit || 0,
        status: 'draft',
        supplyMethods: comboData.supplyMethods || ['批发'],
        paymentChannels: comboData.paymentChannels || [],
        cpsChannels: comboData.cpsChannels,
        officialChannels: comboData.officialChannels,
      };
      setComboProducts(prev => [newCombo, ...prev]);
      toast.success(`新建组合成功：${newCombo.name}`);
    }

    stopLoading(key);
    setShowComboModal(false);
    setEditingCombo(null);
  };

  // 可售授权数据（四块结构）
  interface AuthProduct {
    id: string;
    name: string;
    image: string;
    category: string;
    supplier: string;
    wholesalePrice: number;
    suggestedRetail: number;
    profit: number;
    stock: number;
    level: 'D1' | 'D2' | 'D3' | 'D4' | 'D5'; // 适用渠道等级
  }

  // 1. 平台商品池（平台开放给我的）
  const [upstreamProducts, setUpstreamProducts] = useState<AuthProduct[]>([
    {
      id: 'UP-001', name: '蓝牙降噪耳机Pro', image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[0]}?w=400&q=80`,
      category: '数码电子', supplier: '品质供应商A', wholesalePrice: 180, suggestedRetail: 540, profit: 360, stock: 500, level: 'D1'
    },
    {
      id: 'UP-002', name: '进口乳清蛋白粉', image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[1]}?w=400&q=80`,
      category: '营养保健', supplier: '跨境直采C', wholesalePrice: 120, suggestedRetail: 360, profit: 240, stock: 300, level: 'D2'
    },
    {
      id: 'UP-003', name: '智能手表旗舰版', image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[2]}?w=400&q=80`,
      category: '智能穿戴', supplier: '官方授权D', wholesalePrice: 280, suggestedRetail: 840, profit: 560, stock: 200, level: 'D1'
    },
    {
      id: 'UP-004', name: '美妆护肤套装', image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[3]}?w=400&q=80`,
      category: '美妆个护', supplier: '品质供应商A', wholesalePrice: 150, suggestedRetail: 450, profit: 300, stock: 400, level: 'D3'
    },
    {
      id: 'UP-005', name: '有机坚果礼盒', image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[4]}?w=400&q=80`,
      category: '食品饮料', supplier: '优选厂家B', wholesalePrice: 80, suggestedRetail: 240, profit: 160, stock: 600, level: 'D2'
    },
  ]);

  // 2. 已选可售商品（我从平台商品池选择发布的商品）
  const [myOperatingProducts, setMyOperatingProducts] = useState<(AuthProduct & { addedDate: string })[]>([
    {
      id: 'UP-001', name: '蓝牙降噪耳机Pro', image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[0]}?w=400&q=80`,
      category: '数码电子', supplier: '品质供应商A', wholesalePrice: 180, suggestedRetail: 540, profit: 360, stock: 500, level: 'D1',
      addedDate: '05/20'
    },
    {
      id: 'UP-003', name: '智能手表旗舰版', image: `https://images.unsplash.com/photo-${UNSPLASH_IDS[2]}?w=400&q=80`,
      category: '智能穿戴', supplier: '官方授权D', wholesalePrice: 280, suggestedRetail: 840, profit: 560, stock: 200, level: 'D1',
      addedDate: '05/21'
    },
  ]);

  // 3. 渠道商可见（我选择开放给渠道商的商品ID集合）
  const [openToDownstream, setOpenToDownstream] = useState<Set<string>>(new Set(['UP-001']));

  // 4. 模拟渠道列表（用于"可见预览"）
  const downstreamAgents = [
    { id: 'DS-001', name: '财运便利店D2渠道商', level: 'D2' },
    { id: 'DS-002', name: '考生星球D3渠道商', level: 'D3' },
    { id: 'DS-003', name: '张总·区域D2', level: 'D2' },
  ];

  // 商品授权操作 handlers
  const handleAddToMyOperating = (productId: string) => {
    const product = upstreamProducts.find(p => p.id === productId);
    if (!product) return;
    const exists = myOperatingProducts.some(p => p.id === productId);
    if (exists) {
      toast.info(`已在可售清单中：${product.name}`);
      return;
    }
    setMyOperatingProducts(prev => [...prev, { ...product, addedDate: '05/24' }]);
    toast.success(`已加入可售清单：${product.name}`);
  };

  const handleRemoveFromMyOperating = (productId: string) => {
    const product = myOperatingProducts.find(p => p.id === productId);
    if (!product) return;
    setMyOperatingProducts(prev => prev.filter(p => p.id !== productId));
    // 同时从"渠道商可见"中移除
    setOpenToDownstream(prev => {
      const next = new Set(prev);
      next.delete(productId);
      return next;
    });
    toast.success(`已移除：${product.name}`);
  };

  const handleToggleOpenToDownstream = (productId: string) => {
    const product = myOperatingProducts.find(p => p.id === productId);
    if (!product) return;
    setOpenToDownstream(prev => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
        toast.success(`已关闭渠道商可见：${product.name}`);
      } else {
        next.add(productId);
        toast.success(`已开放给渠道商：${product.name}`);
      }
      return next;
    });
  };


  const pendingVisibleProducts = filterProducts(pendingProducts);
  const listedVisibleProducts = filterProducts(listedProducts);
  const configuredVisibleProducts = filterProducts(configuredProducts);

  const tabs = [
    { id: "pending" as const, label: "配置待办", count: pendingVisibleProducts.length },
    { id: "combo" as const, label: "套餐管理", count: comboProducts.length },
    { id: "auth" as const, label: "可售授权", count: myOperatingProducts.length },
    { id: "history" as const, label: "在售商品", count: listedVisibleProducts.length },
    { id: "configured" as const, label: "发布草稿", count: configuredVisibleProducts.length },
  ];

  const currentListCount =
    activeTab === "pending" ? pendingVisibleProducts.length :
    activeTab === "history" ? listedVisibleProducts.length :
    activeTab === "configured" ? configuredVisibleProducts.length :
    activeTab === "combo" ? comboProducts.length :
    myOperatingProducts.length;

  const activeSourceLabel = sourceFilter === "all" ? "全部来源" : sourceFilter === "purchased" ? "库存现货" : "代销选品";
  const activeConfigLabel = configFilter === "standard" ? "默认配置" : "自定义配置";
  const showListStatus = activeTab !== "auth" && activeTab !== "combo";

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="bg-[#CCFF00] rounded-b-[24px] shadow-sm relative overflow-hidden shrink-0 z-30 px-3 pt-2 pb-2.5">

        <div className="relative z-10 space-y-1.5">

          {/* 搜索框 + 筛选/排序 */}
          <div className="bg-white/85 backdrop-blur-md rounded-[10px] h-9 flex items-center px-2.5 shadow-sm">
            <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="搜商品、类目、供应商、渠道"
              className="flex-1 ml-2 text-[11px] font-medium bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="ml-1 text-gray-400 hover:text-gray-600 shrink-0">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <div className="w-px h-4 bg-gray-300 mx-2"></div>
            <button aria-label="排序" onClick={() => setShowSortDrawer(true)} className="p-1.5 rounded-[7px] bg-black/10 hover:bg-black/20 transition-colors shrink-0">
              <TrendingUp className="w-3 h-3 text-black/60" />
            </button>
            <div className="w-px h-4 bg-gray-300 mx-2"></div>
            <button aria-label="筛选" onClick={() => setShowFilterDrawer(true)} className="p-1.5 rounded-[7px] bg-black/10 hover:bg-black/20 transition-colors shrink-0">
              <Tag className="w-3 h-3 text-black/60" />
            </button>
          </div>

          {/* Tab 导航 */}
          <div className="flex bg-black/10 p-0.5 rounded-[12px]">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-1.5 rounded-[10px] text-[10px] font-black transition-all flex items-center justify-center gap-0.5 relative ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                {tab.label}
                {tab.id === "combo" && (
                  <div className="relative inline-flex">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTooltip(activeTooltip === "combo" ? null : "combo");
                      }}
                      className="w-2.5 h-2.5 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-all active:scale-90 ml-0.5 cursor-pointer"
                    >
                      <HelpCircle className="w-2 h-2 text-black/40" />
                    </div>
                    <AnimatePresence>
                      {activeTooltip === "combo" && (
                        <>
                          <div
                            className="fixed inset-0 z-[100]"
                            onClick={() => setActiveTooltip(null)}
                          />
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 5 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 5 }}
                            transition={{ duration: 0.15 }}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-[101] w-44 bg-black rounded-lg shadow-lg p-2 border border-[#CCFF00]/30"
                          >
                            <div className="text-[9px] text-[#CCFF00]/90 leading-relaxed">
                              用于把多个商品组合成一个可发布套餐，例如组合装、赠品包、门槛礼包。套餐保存后进入发布配置流程。
                            </div>
                            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black border-l border-t border-[#CCFF00]/30 transform rotate-45" />
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                )}
                <span className={`text-[9px] font-mono ${activeTab === tab.id ? "text-[#CCFF00]/70" : "text-black/25"}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* 第一行筛选：来源（可售授权Tab和套餐管理Tab不显示） */}
          {activeTab !== "auth" && activeTab !== "combo" && (
            <div className="flex gap-1.5">
              {[
                { id: 'all', label: '全部来源', tooltip: null },
                { id: 'purchased', label: '库存现货', tooltip: '平台已采购或已入库的商品，适合需要库存、补货、履约管理的发布场景。' },
                { id: 'wishlist', label: '代销选品', tooltip: '平台不先入库，从商品池选择商品代销；成交后由对应履约方处理发货。' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setSourceFilter(item.id as typeof sourceFilter)}
                  className={`flex-1 py-1.5 rounded-[10px] text-[10px] font-black transition-all relative ${
                    sourceFilter === item.id
                      ? 'bg-black text-[#CCFF00] shadow-sm'
                      : 'bg-white/60 text-gray-600 hover:bg-white/80'
                  }`}
                >
                  <span className="flex items-center justify-center gap-0.5">
                    {item.label}
                    {item.tooltip && (
                      <div className="relative inline-flex">
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTooltip(activeTooltip === item.id ? null : item.id as any);
                          }}
                          className="w-2.5 h-2.5 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-all active:scale-90 cursor-pointer"
                        >
                          <HelpCircle className="w-2 h-2 text-black/40" />
                        </div>
                        <AnimatePresence>
                          {activeTooltip === item.id && (
                            <>
                              <div
                                className="fixed inset-0 z-[100]"
                                onClick={() => setActiveTooltip(null)}
                              />
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 5 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 5 }}
                                transition={{ duration: 0.15 }}
                                className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-[101] w-44 bg-black rounded-lg shadow-lg p-2 border border-[#CCFF00]/30"
                              >
                                <div className="text-[9px] text-[#CCFF00]/90 leading-relaxed">
                                  {item.tooltip}
                                </div>
                                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black border-l border-t border-[#CCFF00]/30 transform rotate-45" />
                              </motion.div>
                            </>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </span>
                </button>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* ── Tab 内容 ────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        {showListStatus && (
          <>
            <div className="px-3 pt-2 pb-1 flex items-center justify-between text-[10px] text-gray-500">
              <span className="font-bold text-gray-700">{tabs.find(t => t.id === activeTab)?.label} · {currentListCount} 个</span>
              <span>{activeSourceLabel} / {activeConfigLabel}</span>
            </div>
            <div className="px-3 pb-2">
              <div className="bg-white border border-gray-100 rounded-2xl px-2 py-2 shadow-sm">
                <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
                  {[
                    { id: "standard" as const, label: "默认配置" },
                    { id: "special" as const, label: "自定义配置" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setConfigFilter(item.id)}
                      className={`min-w-[92px] flex-1 px-3 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap transition-all ${
                        configFilter === item.id
                          ? "bg-black text-[#CCFF00]"
                          : "bg-gray-50 text-gray-600 border border-gray-200"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
        <AnimatePresence mode="wait">

          {activeTab === "pending" && (
            <motion.div key="pending" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }} className="p-2">
              {pendingVisibleProducts.length === 0 ? (
                <EmptyListState
                  title="暂无符合条件的待配置商品"
                  desc="可以调整来源、配置模式或清空搜索关键词后再查看。"
                  actionLabel="重置筛选"
                  onAction={() => {
                    setSearchQuery("");
                    setSourceFilter("all");
                    setConfigFilter("standard");
                    setActiveFilters({ productType: [], source: [], authStatus: [] });
                  }}
                />
              ) : pendingVisibleProducts.map(p => (
                <PendingCard
                  key={p.id}
                  product={p}
                  onConfigure={() => { if (!ensureWechatCpsAccount(p)) return; setSelectedProduct(p); setShowConfigDrawer(true); }}
                  onSubmitReview={() => handleSubmitReview(p)}
                  onQuickListing={() => handleQuickListing(p)}
                  onClickMissingItem={(section) => {
                    if (!ensureWechatCpsAccount(p)) return;
                    setSelectedProduct(p);
                    setConfigDrawerActiveSection(section);
                    setShowConfigDrawer(true);
                  }}
                  onResubmit={() => setShowResubmitModal(p)}
                  loadingActions={loadingActions}
                />
              ))}
            </motion.div>
          )}

          {activeTab === "combo" && (
            <motion.div key="combo" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }} className="p-2">
              <button
                onClick={() => { setEditingCombo(null); setShowComboModal(true); }}
                className="w-full py-2.5 rounded-2xl bg-black text-[#CCFF00] text-[12px] font-black flex items-center justify-center gap-2 mb-2"
              >
                <Plus className="w-4 h-4" />新建套餐
              </button>
              {comboProducts.length === 0 ? (
                <EmptyListState
                  title="暂无套餐"
                  desc="可以把多个商品组合成新人礼包、赠品包或活动套装。"
                  actionLabel="新建套餐"
                  onAction={() => { setEditingCombo(null); setShowComboModal(true); }}
                />
              ) : comboProducts.map(c => (
                <ComboCard
                  key={c.id}
                  combo={c}
                  onEdit={() => { setEditingCombo(c); setShowComboModal(true); }}
                  onPublish={() => handlePublishComboWithLoading(c.id)}
                  onPause={() => handleToggleComboStatusWithLoading(c.id)}
                  onShare={() => setShowSharePanel({ type: "combo", item: c })}
                  onDelete={() => setShowDeleteComboConfirm(c)}
                  onViewRule={() => setShowRuleDrawer(c)}
                  loadingActions={loadingActions}
                />
              ))}
            </motion.div>
          )}

          {activeTab === "auth" && (
            <motion.div key="auth" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }} className="p-2 space-y-3">
              <AuthTab
                upstreamProducts={upstreamProducts}
                myOperatingProducts={myOperatingProducts}
                openToDownstream={openToDownstream}
                downstreamAgents={downstreamAgents}
                onAddToMyOperating={handleAddToMyOperating}
                onRemoveFromMyOperating={handleRemoveFromMyOperating}
                onToggleOpenToDownstream={handleToggleOpenToDownstream}
                loadingActions={loadingActions}
              />
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div key="history" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }} className="p-2 space-y-3">
              {listedVisibleProducts.length === 0 ? (
                <EmptyListState
                  title="暂无符合条件的在售商品"
                  desc="可以切换来源、配置模式或清空搜索后再查看。"
                  actionLabel="重置筛选"
                  onAction={() => {
                    setSearchQuery("");
                    setSourceFilter("all");
                    setConfigFilter("standard");
                    setActiveFilters({ productType: [], source: [], authStatus: [] });
                  }}
                />
              ) : (
                <HistoryTab
                  products={listedVisibleProducts}
                  setShowDataDrawer={setShowDataDrawer}
                  setShowOrdersDrawer={setShowOrdersDrawer}
                  setShowRestockModal={setShowRestockModal}
                  setShowSharePanel={setShowSharePanel}
                  setSelectedProduct={setSelectedProduct}
                  setShowConfigDrawer={setShowConfigDrawer}
                  onToggleStatus={handleToggleProductStatusWithLoading}
                  onDelist={handleDelistProductWithLoading}
                  loadingActions={loadingActions}
                />
              )}
            </motion.div>
          )}

          {activeTab === "configured" && (
            <motion.div key="configured" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }} className="p-2">
              {configuredVisibleProducts.length === 0 ? (
                <EmptyListState
                  title="暂无符合条件的发布草稿"
                  desc="已保存但未发布的商品会出现在这里。"
                  actionLabel="重置筛选"
                  onAction={() => {
                    setSearchQuery("");
                    setSourceFilter("all");
                    setConfigFilter("standard");
                    setActiveFilters({ productType: [], source: [], authStatus: [] });
                  }}
                />
              ) : configuredVisibleProducts.map(p => (
                <ConfiguredCard
                  key={p.id}
                  product={p}
                  onEdit={() => { setSelectedProduct(p); setShowConfigDrawer(true); }}
                  onPublish={() => handlePublishProductWithLoading(p)}
                  onPreview={() => setShowPreviewModal(p)}
                  onRemove={() => setShowRemoveConfirm(p)}
                  onShowValidation={() => setShowValidationModal(p)}
                  loadingActions={loadingActions}
                />
              ))}
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ── 配置抽屉 ─────────────────────────────────────────── */}
      {selectedProduct && (
        <ConfigDrawer
          open={showConfigDrawer}
          product={selectedProduct}
          activeSection={configDrawerActiveSection}
          onClose={() => {
            setShowConfigDrawer(false);
            setSelectedProduct(null);
            setConfigDrawerActiveSection(null);
          }}
          onSave={(draftProduct) => {
            handleSaveDraft(draftProduct);
            setShowConfigDrawer(false);
            setSelectedProduct(null);
            setConfigDrawerActiveSection(null);
          }}
          onPublish={(draftProduct) => {
            handlePublishProduct(draftProduct);
            setShowConfigDrawer(false);
            setSelectedProduct(null);
            setConfigDrawerActiveSection(null);
          }}
        />
      )}

      {/* ── 筛选弹层 ─────────────────────────────────────────── */}
      <FilterDrawer
        open={showFilterDrawer}
        onClose={() => setShowFilterDrawer(false)}
        initialFilters={activeFilters}
        onApply={(filters) => setActiveFilters(filters)}
      />

      {/* ── 排序弹层 ─────────────────────────────────────────── */}
      <SortDrawer
        open={showSortDrawer}
        onClose={() => setShowSortDrawer(false)}
        initialSort={activeSortBy}
        onApply={(sortBy) => setActiveSortBy(sortBy)}
      />

      {/* ── 组合套餐弹窗 ─────────────────────────────────────── */}
      <ComboModal
        open={showComboModal}
        combo={editingCombo}
        onClose={() => { setShowComboModal(false); setEditingCombo(null); }}
        onSave={handleSaveCombo}
        isLoading={loadingActions['save-combo']}
        availableProducts={[...pendingProducts, ...configuredProducts, ...listedProducts]}
      />

      {/* ── 删除组合确认弹窗 ─────────────────────────────────── */}
      {showDeleteComboConfirm && (
        <DeleteComboConfirmModal
          combo={showDeleteComboConfirm}
          onClose={() => setShowDeleteComboConfirm(null)}
          onConfirm={() => {
            handleDeleteCombo(showDeleteComboConfirm.id);
            setShowDeleteComboConfirm(null);
            toast.success(`已删除：${showDeleteComboConfirm.name}`);
          }}
        />
      )}

      {/* ── 规则抽屉 ─────────────────────────────────────────── */}
      {showRuleDrawer && (
        <RuleDrawer
          combo={showRuleDrawer}
          onClose={() => setShowRuleDrawer(null)}
        />
      )}


      {/* ── 分享面板 ─────────────────────────────────────────── */}
      {showSharePanel && (
        <SharePanel
          type={showSharePanel.type}
          item={showSharePanel.item}
          onClose={() => setShowSharePanel(null)}
        />
      )}


      {/* ── 数据详情弹层 ─────────────────────────────────────── */}
      {showDataDrawer && (
        <DataDrawer
          product={showDataDrawer}
          onClose={() => setShowDataDrawer(null)}
        />
      )}

      {/* ── 订单列表弹层 ─────────────────────────────────────── */}
      {showOrdersDrawer && (
        <OrdersDrawer
          product={showOrdersDrawer}
          onClose={() => setShowOrdersDrawer(null)}
        />
      )}

      {/* ── 补货弹窗 ─────────────────────────────────────────── */}
      {showRestockModal && (
        <RestockModal
          product={showRestockModal}
          onClose={() => setShowRestockModal(null)}
          onSave={(qty) => {
            handleRestockProduct(showRestockModal.id, qty);
            toast.success(`补货 ${qty} 件成功`);
            setShowRestockModal(null);
          }}
        />
      )}

      {/* ── 默认配置发布向导 ───────────────────────────────────── */}
      {showQuickWizard && (
        <QuickWizardModal
          product={showQuickWizard}
          onClose={() => setShowQuickWizard(null)}
          onComplete={() => handleQuickListingComplete(showQuickWizard)}
          isLoading={loadingActions[`quick-${showQuickWizard.id}`]}
        />
      )}

      {/* ── 提交审核确认弹窗 ─────────────────────────────────── */}
      {showResubmitModal && (
        <ResubmitModal
          product={showResubmitModal}
          onClose={() => setShowResubmitModal(null)}
          onConfirm={() => handleResubmitReview(showResubmitModal)}
          isLoading={loadingActions[`resubmit-${showResubmitModal.id}`]}
        />
      )}

      {/* ── 预览弹窗 ─────────────────────────────────────────── */}
      {showPreviewModal && (
        <PreviewModal
          product={showPreviewModal}
          onClose={() => setShowPreviewModal(null)}
        />
      )}

      {/* ── 移除确认弹窗 ─────────────────────────────────────── */}
      {showRemoveConfirm && (
        <RemoveConfirmModal
          product={showRemoveConfirm}
          onClose={() => setShowRemoveConfirm(null)}
          onConfirm={() => {
            handleRemoveConfigured(showRemoveConfirm.id);
            setShowRemoveConfirm(null);
            toast.success(`已移除：${showRemoveConfirm.name}`);
          }}
        />
      )}

      {/* ── 发布校验弹窗 ─────────────────────────────────────── */}
      {showValidationModal && (
        <ValidationModal
          product={showValidationModal}
          onClose={() => setShowValidationModal(null)}
          onFix={() => {
            setSelectedProduct(showValidationModal);
            setShowValidationModal(null);
            setShowConfigDrawer(true);
          }}
        />
      )}
    </div>
  );
}

function EmptyListState({
  title,
  desc,
  actionLabel,
  onAction,
}: {
  title: string;
  desc: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="min-h-[220px] flex items-center justify-center px-4">
      <div className="w-full rounded-[18px] bg-white border border-dashed border-gray-200 p-5 text-center shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-gray-100 mx-auto mb-3 flex items-center justify-center">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        <div className="text-[13px] font-black text-gray-900">{title}</div>
        <div className="text-[10px] text-gray-400 leading-relaxed mt-1.5">{desc}</div>
        <button
          onClick={onAction}
          className="mt-4 h-9 px-4 rounded-xl bg-black text-[#CCFF00] text-[11px] font-black"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}

// ==================== 待配置卡片 ====================

function PendingCard({
  product,
  onConfigure,
  onSubmitReview,
  onQuickListing,
  onClickMissingItem,
  onResubmit,
  loadingActions,
}: {
  product: ListingProduct;
  onConfigure: () => void;
  onSubmitReview: () => void;
  onQuickListing: () => void;
  onClickMissingItem: (section: string) => void;
  onResubmit: () => void;
  loadingActions: Record<string, boolean>;
}) {
  const seed = parseInt(product.id.split("-")[1]) || 1;

  const isSubmitting = loadingActions[`submit-${product.id}`];
  const isQuickListing = loadingActions[`quick-${product.id}`];

  const configLabels: Record<string, string> = {
    pricing: "售价策略", supply: "履约方式", payment: "收款渠道",
    cps: "CPS规则", auth: "可售授权", shipping: "运费规则", details: "商品详情",
  };
  const missingItems = Object.entries(product.configProgress)
    .filter(([, v]) => !v).map(([k]) => ({ key: k, label: configLabels[k] }));
  if (product.authStatus !== "completed" && !missingItems.some(item => item.key === "auth")) {
    missingItems.push({ key: "auth", label: "可售授权" });
  }

  const done = Object.values(product.configProgress).filter(Boolean).length - (product.configProgress.auth && product.authStatus !== "completed" ? 1 : 0);
  const total = Object.keys(product.configProgress).length;
  const pct = Math.round((done / total) * 100);
  const allConfigured = missingItems.length === 0;
  const isInReview = product.reviewStatus === "in-review";
  const isRejected = product.reviewStatus === "rejected";

  const primaryCost = product.pricing.wholesalePrice ?? product.pricing.dropshipPrice ?? 0;
  const expectedMargin = Math.max(0, product.pricing.suggestedRetail - primaryCost);
  const meta = getListingMeta(seed);
  const leftMetrics = getListingMetrics(product, pct, missingItems.length);

  return (
    <div className={`bg-white rounded-[26px] shadow-sm border overflow-hidden mb-3 flex flex-col transition-all ${
      isRejected ? "border-red-300" : isInReview ? "border-yellow-300" : "border-gray-200 hover:border-black"
    }`}>
      {/* 审核状态条 — 仿 ProductCard authStatus 顶部色条 */}
      {isInReview && (
        <div className="bg-gradient-to-r from-yellow-500 to-orange-400 text-white px-3 py-1.5 flex items-center justify-between rounded-t-[20px]">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            <span className="text-[10px] font-black">平台审核中，预计1-2个工作日</span>
          </div>
        </div>
      )}
      {isRejected && (
        <div className="bg-gradient-to-r from-red-500 to-red-400 text-white px-3 py-1.5 flex items-center gap-1.5 rounded-t-[20px]">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span className="text-[10px] font-bold leading-tight line-clamp-1">{product.rejectionReason}</span>
        </div>
      )}

      <div className="p-3 flex flex-col gap-2">
        {/* 顶部信息行 */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{String(seed).padStart(2, "0")}</span>
            <span className="font-bold text-gray-400 text-[10px] font-mono">{meta.code}</span>
            <span className="text-[10px] text-gray-300">·</span>
            <span className="font-black text-purple-500 text-[10px]">{meta.category}</span>
            <span className="text-[10px] text-gray-400 truncate">{meta.date}</span>
          </div>
          <div className="flex items-center gap-1">
            {isInReview && <span className="bg-yellow-100 text-yellow-700 border border-yellow-200 px-1.5 py-0.5 rounded-[3px] text-[8px] font-bold flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />审核中</span>}
            {isRejected && <span className="bg-red-100 text-red-700 border border-red-200 px-1.5 py-0.5 rounded-[3px] text-[8px] font-bold">已拒绝</span>}
            {!isInReview && !isRejected && (
              <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold ${
                allConfigured ? "bg-black text-[#CCFF00] border-transparent" : "bg-gray-100 text-gray-600 border-gray-200"
              }`}>{allConfigured ? "配置完成" : `${pct}%`}</span>
            )}
          </div>
        </div>

        {/* 主体：左图 / 右信息列，跟进货采购商品卡保持一致 */}
        <div className="flex gap-3">

          <div className="w-32 shrink-0 flex flex-col gap-1">
            <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 hover:border-[#CCFF00] transition-colors shadow-sm">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[8px] font-black leading-none flex items-center gap-0.5">
                <Zap className="w-2.5 h-2.5" />AI {92 + (seed % 8)}
              </div>
              {product.authStatus === "completed" && (
                <div className="absolute top-1 right-1 bg-green-500 text-white px-1 py-0.5 rounded-[3px] text-[8px] font-bold leading-none">✓授权</div>
              )}
            </div>
            <div className={`px-1 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center justify-center gap-1 w-full text-center leading-tight border border-black/5 ${
              allConfigured ? "bg-black text-[#CCFF00]" : "bg-[#CCFF00] text-black border border-black/10"
            }`}>
              {allConfigured ? "配置就绪" : `缺 ${missingItems.length} 项`}
            </div>
            <div className="grid grid-cols-2 gap-y-1.5 mt-1">
              {leftMetrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-center gap-1">
                  <span className="text-[8px] text-gray-500 scale-90">{metric.label}</span>
                  <span className="font-bold text-gray-900 text-[12px] leading-none font-mono">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5 gap-1">
            <div className="flex flex-col gap-1">
              <h3 className="font-black text-gray-950 line-clamp-2 leading-tight text-[15px]">{product.name}</h3>
              {product.project && (
                <div className="text-[9px] text-gray-400 truncate">{product.project}</div>
              )}

              {renderListingTags(product, !isInReview && !isRejected ? missingItems : [], onClickMissingItem)}
            </div>

            {/* 价格区 + 按钮 */}
            <div className="flex flex-col gap-2">
              {renderListingStockParams(product, missingItems.length)}
              {/* 价格行：最多3列 — 主成本价 | CPS佣金(若有) | 建议售价 */}
              <div className="flex items-end justify-between px-0.5 gap-1">
                {/* 主成本价：批发优先，其次代发 */}
                {product.pricing.wholesalePrice != null ? (
                  <div className="flex flex-col items-start gap-0.5">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">进货价</span>
                      <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none">
                        {Math.round(((product.pricing.suggestedRetail - product.pricing.wholesalePrice) / product.pricing.suggestedRetail) * 100)}%
                      </span>
                    </div>
                    <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{product.pricing.wholesalePrice}</span>
                  </div>
                ) : product.pricing.dropshipPrice != null ? (
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap mb-0.5">代发价</span>
                    <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{product.pricing.dropshipPrice}</span>
                  </div>
                ) : null}
                {/* CPS佣金（仅在有CPS时显示） */}
                {product.pricing.cpsCommission != null && product.supplyMethods.cps?.enabled && (
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap mb-0.5">CPS佣</span>
                    <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{product.pricing.cpsCommission}</span>
                  </div>
                )}
                {/* 建议售价 */}
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-[9px] text-gray-400 leading-none font-medium whitespace-nowrap mb-0.5">毛利</span>
                  <span className="text-[13px] font-black text-lime-700 leading-none font-mono">¥{expectedMargin}</span>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-[9px] text-gray-500 leading-none font-bold whitespace-nowrap mb-0.5">成交价</span>
                  <span className="text-[13px] font-bold text-gray-600 leading-none font-mono">¥{product.pricing.suggestedRetail}</span>
                </div>
              </div>

              {/* 操作按钮 */}
              {isInReview ? (
                <div className="w-full py-2 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-700 text-[11px] font-bold flex items-center justify-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />审核中，等待平台处理
                </div>
              ) : isRejected ? (
                <div className="grid grid-cols-2 gap-1.5">
                  <button onClick={onConfigure}
                    className="h-8 rounded-lg bg-white border border-gray-200 text-gray-700 text-[10px] font-bold flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
                    <Settings className="w-3 h-3" />修改配置
                  </button>
                  <button onClick={onResubmit}
                    className="h-8 rounded-lg bg-red-500 text-white text-[10px] font-black flex items-center justify-center gap-1 hover:bg-red-600 transition-colors">
                    <RefreshCw className="w-3 h-3" />修改重提
                  </button>
                </div>
              ) : allConfigured ? (
                <div className="grid grid-cols-2 gap-1.5">
                  <button onClick={onConfigure}
                    className="h-8 rounded-lg bg-white border border-gray-200 text-gray-700 text-[10px] font-bold flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
                    <Settings className="w-3 h-3" />编辑配置
                  </button>
                  <button
                    onClick={onSubmitReview}
                    disabled={isSubmitting}
                    className="h-8 rounded-lg bg-black text-[#CCFF00] text-[10px] font-black flex items-center justify-center gap-1 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    {isSubmitting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                    {isSubmitting ? "提交中..." : "提交发布审核"}
                  </button>
                </div>
              ) : (
                <div className="flex h-8 rounded-lg overflow-hidden border border-black shadow-sm">
                  <button
                    onClick={onQuickListing}
                    disabled={isQuickListing}
                    className="w-24 bg-[#CCFF00] text-black text-[10px] font-black flex items-center justify-center gap-0.5 hover:bg-[#b8e600] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    {isQuickListing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                    默认配置
                  </button>
                  <button onClick={onConfigure}
                    className="flex-1 bg-black text-[#CCFF00] text-[10px] font-black flex items-center justify-center gap-1 hover:bg-gray-800 transition-colors">
                    <Settings className="w-3 h-3" />补全配置
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <details className="group border-t border-gray-100 bg-gray-50/60">
        <summary className="flex items-center justify-center py-2 text-[10px] text-gray-400 font-bold cursor-pointer list-none hover:text-black hover:bg-gray-50 transition-colors select-none gap-1">
          <span>查看发布配置详情</span>
          <ChevronDown className="w-3 h-3 group-open:rotate-180 transition-transform" />
        </summary>
        <div className="px-3 pb-3 grid grid-cols-3 gap-1.5">
          {[
            { label: "供应商", value: product.supplier },
            { label: "库存", value: product.inventory.stock ? `${product.inventory.stock}` : product.inventory.dropship ? "代发" : "-" },
            { label: "渠道", value: [...(product.paymentChannels.selfOperated || []), ...(product.paymentChannels.officialProxy || [])].length || "-" },
          ].map(item => (
            <div key={item.label} className="bg-white rounded-lg border border-gray-100 p-2 text-center">
              <div className="text-[8px] text-gray-400">{item.label}</div>
              <div className="text-[10px] font-black text-gray-900 truncate mt-0.5">{item.value}</div>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

// ==================== 发布草稿卡片 ====================

function ConfiguredCard({
  product,
  onEdit,
  onPublish,
  onPreview,
  onRemove,
  onShowValidation,
  loadingActions,
}: {
  product: ListingProduct;
  onEdit: () => void;
  onPublish: () => void;
  onPreview: () => void;
  onRemove: () => void;
  onShowValidation: () => void;
  loadingActions: Record<string, boolean>;
}) {
  const seed = parseInt(product.id.split("-")[1]) || 1;

  const isPublishing = loadingActions[`publish-${product.id}`];

  const done = Object.values(product.configProgress).filter(Boolean).length - (product.configProgress.auth && product.authStatus !== "completed" ? 1 : 0);
  const total = Object.keys(product.configProgress).length;
  const canPublish = done === total && product.authStatus === "completed";
  const pct = Math.round((done / total) * 100);

  const configLabels: Record<string, string> = {
    pricing: "售价策略", supply: "履约方式", payment: "收款渠道",
    cps: "CPS规则", auth: "可售授权", shipping: "运费规则", details: "商品详情",
  };
  const missingItems = Object.entries(product.configProgress)
    .filter(([, v]) => !v).map(([k]) => ({ key: k, label: configLabels[k] }));
  if (product.authStatus !== "completed" && !missingItems.some(item => item.key === "auth")) {
    missingItems.push({ key: "auth", label: "可售授权" });
  }

  const primaryCost = product.pricing.wholesalePrice ?? product.pricing.dropshipPrice ?? 0;
  const expectedMargin = Math.max(0, product.pricing.suggestedRetail - primaryCost);
  const meta = getListingMeta(seed);
  const leftMetrics = getListingMetrics(product, pct, missingItems.length);

  return (
    <div className={`bg-white rounded-[26px] shadow-sm border overflow-hidden mb-3 flex flex-col transition-all ${
      canPublish ? "border-green-300 hover:border-green-500" : "border-gray-200 hover:border-black"
    }`}>
      {/* 发布草稿就绪状态条 */}
      {canPublish && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-400 text-white px-3 py-1.5 flex items-center justify-between rounded-t-[20px]">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3" />
            <span className="text-[10px] font-black">发布草稿已就绪，可确认发布</span>
          </div>
        </div>
      )}

      <div className="p-3 flex flex-col gap-2">
        {/* 顶部信息行 */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{String(seed).padStart(2, "0")}</span>
            <span className="font-bold text-gray-400 text-[10px] font-mono">{meta.code}</span>
            <span className="text-[10px] text-gray-300">·</span>
            <span className="font-black text-purple-500 text-[10px]">{meta.category}</span>
            <span className="text-[10px] text-gray-400 truncate">{meta.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold ${
              canPublish ? "bg-black text-[#CCFF00] border-transparent" : "bg-gray-100 text-gray-600 border-gray-200"
            }`}>{canPublish ? "配置完成" : `${pct}%`}</span>
          </div>
        </div>

        {/* 主体：左图 / 右信息列，保持和待配置卡、进货采购卡一致 */}
        <div className="flex gap-3">

          <div className="w-32 shrink-0 flex flex-col gap-1">
            <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 hover:border-[#CCFF00] transition-colors shadow-sm">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[8px] font-black leading-none flex items-center gap-0.5">
                <Zap className="w-2.5 h-2.5" />AI {92 + (seed % 8)}
              </div>
              {product.authStatus === "completed" && (
                <div className="absolute top-1 right-1 bg-green-500 text-white px-1 py-0.5 rounded-[3px] text-[8px] font-bold leading-none">✓授权</div>
              )}
            </div>
            <div className={`px-1 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center justify-center gap-1 w-full text-center leading-tight border border-black/5 ${
              canPublish ? "bg-black text-[#CCFF00]" : "bg-[#CCFF00] text-black border border-black/10"
            }`}>
              {canPublish ? "发布就绪" : `缺 ${missingItems.length} 项`}
            </div>
            <div className="grid grid-cols-2 gap-y-1.5 mt-1">
              {leftMetrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-center gap-1">
                  <span className="text-[8px] text-gray-500 scale-90">{metric.label}</span>
                  <span className="font-bold text-gray-900 text-[12px] leading-none font-mono">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 右列：名称 → 标签层 → 价格区 → 按钮 */}
          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5 gap-1">
            <div className="flex flex-col gap-1">
              <h3 className="font-black text-gray-950 line-clamp-2 leading-tight text-[15px]">{product.name}</h3>
              {product.project && (
                <div className="text-[9px] text-gray-400 truncate">{product.project}</div>
              )}

              {renderListingTags(product, missingItems)}
            </div>

            {/* 价格区 + 按钮 */}
            <div className="flex flex-col gap-2">
              {renderListingStockParams(product, missingItems.length)}
              <div className="flex items-end justify-between px-0.5 gap-1">
                {product.pricing.wholesalePrice != null ? (
                  <div className="flex flex-col items-start gap-0.5">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">进货价</span>
                      <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none">
                        {Math.round(((product.pricing.suggestedRetail - product.pricing.wholesalePrice) / product.pricing.suggestedRetail) * 100)}%
                      </span>
                    </div>
                    <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{product.pricing.wholesalePrice}</span>
                  </div>
                ) : product.pricing.dropshipPrice != null ? (
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap mb-0.5">代发价</span>
                    <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{product.pricing.dropshipPrice}</span>
                  </div>
                ) : null}
                {product.pricing.cpsCommission != null && product.supplyMethods.cps?.enabled && (
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap mb-0.5">CPS佣</span>
                    <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{product.pricing.cpsCommission}</span>
                  </div>
                )}
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-[9px] text-gray-400 leading-none font-medium whitespace-nowrap mb-0.5">毛利</span>
                  <span className="text-[13px] font-black text-lime-700 leading-none font-mono">¥{expectedMargin}</span>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-[9px] text-gray-500 leading-none font-bold whitespace-nowrap mb-0.5">成交价</span>
                  <span className="text-[13px] font-bold text-gray-600 leading-none font-mono">¥{product.pricing.suggestedRetail}</span>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="space-y-1.5">
                {/* 第一行：编辑、预览、移除 */}
                <div className="grid grid-cols-3 gap-1.5">
                  <button onClick={onEdit}
                    className="h-8 rounded-lg bg-white border border-gray-200 text-gray-700 text-[9px] font-bold flex items-center justify-center gap-0.5 hover:bg-gray-50 transition-colors">
                    <Settings className="w-2.5 h-2.5" />编辑
                  </button>
                  <button onClick={onPreview}
                    className="h-8 rounded-lg bg-white border border-gray-200 text-gray-700 text-[9px] font-bold flex items-center justify-center gap-0.5 hover:bg-gray-50 transition-colors">
                    <Search className="w-2.5 h-2.5" />预览
                  </button>
                  <button onClick={onRemove}
                    className="h-8 rounded-lg bg-red-50 text-red-600 border border-red-100 text-[9px] font-bold flex items-center justify-center gap-0.5 hover:bg-red-100 transition-colors">
                    <Trash2 className="w-2.5 h-2.5" />移除
                  </button>
                </div>
                {/* 第二行：确认发布/补全配置 */}
                <button
                  onClick={canPublish ? onPublish : onShowValidation}
                  disabled={isPublishing}
                  className={`w-full h-8 rounded-lg text-[10px] font-black flex items-center justify-center gap-1 transition-colors shadow-sm ${
                    canPublish && !isPublishing ? "bg-black text-[#CCFF00] hover:bg-gray-800" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  } ${isPublishing ? "cursor-not-allowed opacity-50" : ""}`}>
                  {isPublishing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                  {isPublishing ? "发布中..." : canPublish ? "确认发布" : "补全配置"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <details className="group border-t border-gray-100 bg-gray-50/60">
        <summary className="flex items-center justify-center py-2 text-[10px] text-gray-400 font-bold cursor-pointer list-none hover:text-black hover:bg-gray-50 transition-colors select-none gap-1">
          <span>查看发布草稿详情</span>
          <ChevronDown className="w-3 h-3 group-open:rotate-180 transition-transform" />
        </summary>
        <div className="px-3 pb-3 grid grid-cols-3 gap-1.5">
          {[
            { label: "供应商", value: product.supplier },
            { label: "库存", value: product.inventory.stock ? `${product.inventory.stock}` : product.inventory.dropship ? "代发" : "-" },
            { label: "渠道", value: [...(product.paymentChannels.selfOperated || []), ...(product.paymentChannels.officialProxy || [])].length || "-" },
          ].map(item => (
            <div key={item.label} className="bg-white rounded-lg border border-gray-100 p-2 text-center">
              <div className="text-[8px] text-gray-400">{item.label}</div>
              <div className="text-[10px] font-black text-gray-900 truncate mt-0.5">{item.value}</div>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

// ==================== 组合套餐卡片 ====================

function ComboCard({
  combo,
  onEdit,
  onPublish,
  onPause,
  onShare,
  onDelete,
  onViewRule,
  loadingActions,
}: {
  combo: ComboProduct;
  onEdit: () => void;
  onPublish: () => void;
  onPause: () => void;
  onShare: () => void;
  onDelete: () => void;
  onViewRule: () => void;
  loadingActions: Record<string, boolean>;
}) {
  const isPublishing = loadingActions[`publish-combo-${combo.id}`];
  const isToggling = loadingActions[`toggle-combo-${combo.id}`];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const typeMap: Record<string, { text: string; color: string; icon: any }> = {
    combo: { text: "组合套餐", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Layers },
    threshold: { text: "门槛礼包", color: "bg-purple-100 text-purple-700 border-purple-200", icon: Award },
    gift: { text: "赠品包", color: "bg-pink-100 text-pink-700 border-pink-200", icon: Gift },
    member: { text: "会员专享", color: "bg-orange-100 text-orange-700 border-orange-200", icon: Users },
    activity: { text: "活动套装", color: "bg-green-100 text-green-700 border-green-200", icon: Zap },
    virtual: { text: "虚拟组合", color: "bg-cyan-100 text-cyan-700 border-cyan-200", icon: Tag },
  };
  const typeInfo = typeMap[combo.type] || typeMap.combo;
  const TypeIcon = typeInfo.icon;

  const statusMap: Record<string, { label: string; color: string }> = {
    listed: { label: "在售", color: "bg-black text-[#CCFF00] border-transparent" },
    paused: { label: "已暂停", color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
    draft: { label: "草稿", color: "bg-gray-100 text-gray-600 border-gray-200" },
  };
  const statusInfo = statusMap[combo.status] || statusMap.draft;

  const displayed = combo.subProducts.slice(0, 3);
  const remaining = combo.subProducts.length - displayed.length;

  return (
    <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 hover:border-black overflow-hidden transition-all mb-2.5 flex flex-col">
      <div className="p-2 flex flex-col gap-1">
        {/* 顶部信息行 */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{combo.id.replace("combo-", "").padStart(2, "0")}</span>
            <span className="font-medium text-gray-400 text-[10px] font-mono">{combo.id}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="px-1.5 py-0.5 rounded border border-gray-300 bg-white text-gray-700 text-[8px] font-bold">
              {typeInfo.text}
            </span>
            <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold ${
              combo.status === "listed"
                ? "bg-black text-[#CCFF00] border-black"
                : combo.status === "paused"
                ? "bg-white text-black border-black"
                : "bg-gray-100 text-gray-600 border-gray-300"
            }`}>
              {statusInfo.label}
            </span>
          </div>
        </div>

        {/* 主体：左图+完整度 + 右信息+价格+按钮 */}
        <div className="flex gap-2">
          {/* 左侧：封面图 + 完整度（紧贴） */}
          <div className="w-32 shrink-0 flex flex-col gap-1">
            {/* 商品图 */}
            <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 hover:border-[#CCFF00] transition-colors shadow-sm">
              <img src={combo.coverImage} alt={combo.name} className="w-full h-full object-cover" />
              {combo.discount > 0 && (
                <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[8px] font-black leading-none">
                  省¥{combo.discount}
                </div>
              )}
            </div>

            {/* 完整度标签（紧贴图片） */}
            <div className="bg-[#CCFF00] text-black px-1 py-0.5 rounded-[4px] text-[8px] font-bold flex items-center justify-center gap-1 border border-black/5 leading-tight">
              完整度 100%
            </div>
            <div className="grid grid-cols-2 gap-y-1">
              {[
                { label: "子品", value: combo.subProducts.length },
                { label: "让利", value: `¥${combo.discount}` },
                { label: "收益", value: `¥${combo.expectedProfit}` },
                { label: "状态", value: statusInfo.label },
              ].map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-center gap-1">
                  <span className="text-[8px] text-gray-500 scale-90">{metric.label}</span>
                  <span className="font-bold text-gray-900 text-[11px] leading-none font-mono">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧：名称 + 标签 + 价格+按钮底部区 */}
          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
            <div className="flex flex-col gap-0.5">
              <h3 className="font-bold text-gray-900 line-clamp-1 leading-tight text-[14px]">{combo.name}</h3>

              {/* 子商品小图行 */}
              <div className="flex items-center gap-1 mt-0.5">
                {displayed.map(sub => (
                  <div key={sub.id} className="relative w-7 h-7 bg-gray-100 rounded border border-gray-200 overflow-hidden shrink-0">
                    <img src={sub.image} alt="" className="w-full h-full object-cover" />
                    {sub.quantity > 1 && (
                      <div className="absolute bottom-0 right-0 bg-black text-[#CCFF00] text-[7px] font-bold px-0.5 leading-none rounded-tl">
                        ×{sub.quantity}
                      </div>
                    )}
                  </div>
                ))}
                {remaining > 0 && (
                  <div className="w-7 h-7 bg-gray-100 rounded border border-dashed border-gray-300 flex items-center justify-center shrink-0">
                    <span className="text-[8px] font-bold text-gray-500">+{remaining}</span>
                  </div>
                )}
              </div>

              {/* 履约方式标签（黑黄灰体系） */}
              <div className="flex items-center gap-1 flex-wrap mt-0.5">
                {combo.supplyMethods.map((m, i) => (
                  <span key={i} className="px-1 py-0.5 rounded-[3px] bg-gray-50 border border-gray-300 text-gray-700 font-bold leading-none text-[8px]">
                    {m}
                  </span>
                ))}
                {combo.cpsChannels?.slice(0, 1).map((c, i) => (
                  <span key={i} className="px-1 py-0.5 rounded-[3px] bg-gray-50 border border-gray-300 text-gray-700 font-bold leading-none text-[8px]">
                    {c}CPS
                  </span>
                ))}
              </div>
            </div>

            {/* 底部操作区：价格行 + 按钮行 */}
            <div className="flex flex-col gap-1 mt-1">
              {/* 第一行：横排价格 */}
              <div className="flex items-center gap-3">
                {/* 套餐价 */}
                <div className="flex items-center gap-1">
                  <span className="text-[8px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[3px] text-black leading-none border border-black shadow-[1px_1px_0_black]">套餐价</span>
                  <span className="font-black text-black leading-none font-mono text-[13px]">¥{combo.comboPrice}</span>
                  <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none">
                    -{Math.round((1 - combo.comboPrice / combo.originalPrice) * 100)}%
                  </span>
                </div>

                {/* 预计收益 */}
                <div className="flex items-center gap-1">
                  <span className="text-[8px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[3px] text-black leading-none border border-black shadow-[1px_1px_0_black]">收益</span>
                  <span className="font-black text-black leading-none font-mono text-[13px]">¥{combo.expectedProfit}</span>
                </div>

                {/* 原价合计 */}
                <div className="flex items-center gap-1">
                  <span className="text-[8px] text-gray-500 leading-none font-bold">原价</span>
                  <span className="text-[11px] font-bold text-gray-400 leading-none font-mono line-through">¥{combo.originalPrice}</span>
                </div>
              </div>

              {/* 第二行：P5风格按钮条 */}
              <div className="flex gap-1">
                {/* 左侧：3个图标按钮 */}
                <button
                  onClick={onShare}
                  className="w-7 h-7 rounded-[4px] bg-white border border-gray-300 text-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0">
                  <Send className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => toast.success("已收藏套餐")}
                  className="w-7 h-7 rounded-[4px] bg-white border border-gray-300 text-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0">
                  <Heart className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => toast.success("查看组合明细")}
                  className="w-7 h-7 rounded-[4px] bg-white border border-gray-300 text-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0">
                  <FileText className="w-3.5 h-3.5" />
                </button>

                {/* 右侧：组合按钮（购物车 + 主按钮） */}
                <div className="flex flex-1 rounded-[4px] overflow-hidden border border-black">
                  {/* 左半：购物车按钮 */}
                  <button
                    onClick={() => toast.success("已加入发布草稿")}
                    className="w-9 h-7 bg-[#CCFF00] text-black flex items-center justify-center hover:bg-[#b8e600] transition-colors shrink-0">
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                  {/* 右半：主按钮 */}
                  <button
                    onClick={combo.status === "draft" ? onPublish : onShare}
                    disabled={isPublishing}
                    className="flex-1 h-7 bg-black text-[#CCFF00] text-[9px] font-black flex items-center justify-center gap-0.5 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    {combo.status === "draft" ? (
                      <>
                        {isPublishing ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                  {isPublishing ? "发布中..." : "确认发布"}
                      </>
                    ) : (
                      "分享推广"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <details className="group border-t border-gray-100 bg-gray-50/60">
        <summary className="flex items-center justify-center py-2 text-[10px] text-gray-400 font-bold cursor-pointer list-none hover:text-black hover:bg-gray-50 transition-colors select-none gap-1">
          <span>查看套餐规则</span>
          <ChevronDown className="w-3 h-3 group-open:rotate-180 transition-transform" />
        </summary>
        <div className="px-3 pb-3 grid grid-cols-3 gap-1.5">
          {[
            { label: "类型", value: typeInfo.text },
            { label: "履约", value: combo.supplyMethods.slice(0, 2).join("/") || "-" },
            { label: "渠道", value: combo.paymentChannels.slice(0, 2).join("/") || "-" },
          ].map(item => (
            <div key={item.label} className="bg-white rounded-lg border border-gray-100 p-2 text-center">
              <div className="text-[8px] text-gray-400">{item.label}</div>
              <div className="text-[10px] font-black text-gray-900 truncate mt-0.5">{item.value}</div>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

// ==================== 商品授权 Tab（商品可售授权）====================

function AuthTab({
  upstreamProducts,
  myOperatingProducts,
  openToDownstream,
  downstreamAgents,
  onAddToMyOperating,
  onRemoveFromMyOperating,
  onToggleOpenToDownstream,
  loadingActions,
}: {
  upstreamProducts: Array<{
    id: string;
    name: string;
    image: string;
    category: string;
    supplier: string;
    wholesalePrice: number;
    suggestedRetail: number;
    profit: number;
    stock: number;
    level: 'D1' | 'D2' | 'D3' | 'D4' | 'D5';
  }>;
  myOperatingProducts: Array<{
    id: string;
    name: string;
    image: string;
    category: string;
    supplier: string;
    wholesalePrice: number;
    suggestedRetail: number;
    profit: number;
    stock: number;
    level: 'D1' | 'D2' | 'D3' | 'D4' | 'D5';
    addedDate: string;
  }>;
  openToDownstream: Set<string>;
  downstreamAgents: Array<{ id: string; name: string; level: string }>;
  onAddToMyOperating: (productId: string) => void;
  onRemoveFromMyOperating: (productId: string) => void;
  onToggleOpenToDownstream: (productId: string) => void;
  loadingActions: Record<string, boolean>;
}) {
  const [authSubTab, setAuthSubTab] = useState<"upstream" | "operating" | "downstream" | "visible">("upstream");

  // 可见预览 = 已选可售商品中开放给渠道商的那些
  const downstreamVisibleProducts = myOperatingProducts.filter(p => openToDownstream.has(p.id));

  return (
    <>
      {/* 授权子标签导航 */}
      <div className="mb-2 bg-white rounded-[16px] border border-gray-100 p-1 flex gap-1">
        <button
          onClick={() => setAuthSubTab("upstream")}
          className={`flex-1 py-2 px-2 rounded-xl text-[10px] font-bold transition-all ${
            authSubTab === "upstream"
              ? "bg-black text-[#CCFF00] shadow-sm"
              : "bg-white text-gray-500 hover:bg-gray-50"
          }`}
        >
          平台商品池
        </button>
        <button
          onClick={() => setAuthSubTab("operating")}
          className={`flex-1 py-2 px-2 rounded-xl text-[10px] font-bold transition-all ${
            authSubTab === "operating"
              ? "bg-black text-[#CCFF00] shadow-sm"
              : "bg-white text-gray-500 hover:bg-gray-50"
          }`}
        >
          已选可售
        </button>
        <button
          onClick={() => setAuthSubTab("downstream")}
          className={`flex-1 py-2 px-2 rounded-xl text-[10px] font-bold transition-all ${
            authSubTab === "downstream"
              ? "bg-black text-[#CCFF00] shadow-sm"
              : "bg-white text-gray-500 hover:bg-gray-50"
          }`}
        >
          渠道商可见
        </button>
        <button
          onClick={() => setAuthSubTab("visible")}
          className={`flex-1 py-2 px-2 rounded-xl text-[10px] font-bold transition-all ${
            authSubTab === "visible"
              ? "bg-black text-[#CCFF00] shadow-sm"
              : "bg-white text-gray-500 hover:bg-gray-50"
          }`}
        >
          可见预览
        </button>
      </div>

      {/* 业务口径说明 */}
      <div className="bg-gray-50/50 rounded-xl border border-gray-100 p-2.5 mb-2">
        <div className="flex items-start gap-1.5">
          <AlertCircle className="w-3 h-3 text-gray-400 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="text-[9px] text-gray-500 leading-relaxed">
              渠道商只能看到平台开放给其等级和渠道范围内的商品。平台会按品牌授权、渠道等级、销售渠道和准入门槛控制可售范围，避免越级查看或越权销售。
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {authSubTab === "upstream" && (
          <motion.div
            key="upstream"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden mb-2">
              <div className="p-2 space-y-2">
                {upstreamProducts.map(product => {
                  const isAdded = myOperatingProducts.some(p => p.id === product.id);
                  return (
                    <div key={product.id} className="bg-white rounded-[20px] border border-gray-100 hover:border-black transition-all overflow-hidden shadow-sm">
                      <div className="flex gap-2 p-2">
                        <div className="w-24 h-24 shrink-0 relative">
                          <img src={product.image} alt={product.name} className="w-full h-full rounded-lg object-cover border border-gray-200" />
                          <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[7px] font-black leading-none">
                            平台开放
                          </div>
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                          <div>
                            <div className="text-[13px] font-bold text-gray-900 truncate mb-0.5">{product.name}</div>
                            <div className="text-[8px] text-gray-400 mb-1">{product.category}</div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-1 py-0.5 rounded-[3px] border border-gray-200 bg-gray-50 text-gray-600 text-[7px] font-bold">{product.level}</span>
                              <span className="text-[8px] text-gray-500">批发 ¥{product.wholesalePrice}</span>
                              <span className="text-[8px] text-gray-500">建议 ¥{product.suggestedRetail}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[8px] text-gray-400">库存 {product.stock}</span>
                              <span className="text-[8px] text-green-600 font-medium">收益 ¥{product.profit}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="px-2 pb-2">
                        <button
                          onClick={() => onAddToMyOperating(product.id)}
                          disabled={isAdded}
                          className={`w-full h-7 rounded-[4px] text-[10px] font-black transition-all flex items-center justify-center gap-1 ${
                            isAdded
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                              : 'bg-black text-[#CCFF00] hover:bg-black/90'
                          }`}
                        >
                          {isAdded ? <><CheckCircle2 className="w-2.5 h-2.5" />已加入</> : <><Plus className="w-2.5 h-2.5" />加入可售清单</>}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {authSubTab === "operating" && (
          <motion.div
            key="operating"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden mb-2">
              <div className="p-2">
                {myOperatingProducts.length === 0 ? (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-gray-100 mx-auto mb-2 flex items-center justify-center">
                      <Package className="w-6 h-6 text-gray-400" />
                    </div>
                    <div className="text-[11px] text-gray-400">暂无可售商品</div>
                    <div className="text-[9px] text-gray-400 mt-0.5">从「平台商品池」中选择商品</div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {myOperatingProducts.map(product => {
                      const isOpen = openToDownstream.has(product.id);
                      return (
                        <div key={product.id} className="bg-white rounded-[20px] border border-gray-100 hover:border-black transition-all overflow-hidden shadow-sm">
                          <div className="flex gap-2 p-2">
                            <div className="w-24 h-24 shrink-0 relative">
                              <img src={product.image} alt={product.name} className="w-full h-full rounded-lg object-cover border border-gray-200" />
                              <div className={`absolute top-1 left-1 px-1 py-0.5 rounded-[3px] text-[7px] font-black leading-none ${
                                isOpen ? 'bg-[#CCFF00] text-black' : 'bg-black text-[#CCFF00]'
                              }`}>
                                {isOpen ? '渠道商可见' : '已可售'}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                              <div>
                                <div className="text-[13px] font-bold text-gray-900 truncate mb-0.5">{product.name}</div>
                                <div className="text-[8px] text-gray-400 mb-1">{product.category} · {product.addedDate}</div>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="px-1 py-0.5 rounded-[3px] border border-gray-200 bg-gray-50 text-gray-600 text-[7px] font-bold">{product.level}</span>
                                  <span className="text-[8px] text-gray-500">批发 ¥{product.wholesalePrice}</span>
                                  <span className="text-[8px] text-green-600 font-medium">收益 ¥{product.profit}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="px-2 pb-2 grid grid-cols-2 gap-1.5">
                            <button
                              onClick={() => onToggleOpenToDownstream(product.id)}
                              className={`h-7 rounded-[4px] text-[10px] font-black transition-all flex items-center justify-center gap-1 ${
                                isOpen
                                  ? 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                                  : 'bg-black text-[#CCFF00] hover:bg-black/90'
                              }`}
                            >
                              {isOpen ? <><XCircle className="w-2.5 h-2.5" />关闭可见</> : <><Share2 className="w-2.5 h-2.5" />开放渠道商</>}
                            </button>
                            <button
                              onClick={() => onRemoveFromMyOperating(product.id)}
                              className="h-7 rounded-[4px] bg-red-50 border border-red-200 text-red-700 text-[10px] font-bold hover:bg-red-100 transition-all flex items-center justify-center gap-1"
                            >
                              <Trash2 className="w-2.5 h-2.5" />移除
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {authSubTab === "downstream" && (
          <motion.div
            key="downstream"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden mb-2">
              <div className="p-2">
                {openToDownstream.size === 0 ? (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-gray-100 mx-auto mb-2 flex items-center justify-center">
                      <Share2 className="w-6 h-6 text-gray-400" />
                    </div>
                    <div className="text-[11px] text-gray-400">暂未开放任何商品给渠道商</div>
                    <div className="text-[9px] text-gray-400 mt-0.5">在「已选可售」中点击「开放渠道商」</div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {downstreamVisibleProducts.map(product => (
                      <div key={product.id} className="p-2 rounded-[20px] border border-gray-100 bg-white hover:border-black transition-all shadow-sm">
                        <div className="flex gap-2">
                          <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover shrink-0 border border-gray-200" />
                          <div className="flex-1 min-w-0">
                            <div className="text-[12px] font-bold text-gray-900 truncate mb-0.5">{product.name}</div>
                            <div className="text-[8px] text-gray-400 mb-1">{product.category}</div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-1 py-0.5 rounded-[3px] border border-gray-200 bg-gray-50 text-gray-600 text-[7px] font-bold">{product.level}</span>
                              <span className="text-[8px] text-gray-500">批发 ¥{product.wholesalePrice}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {authSubTab === "visible" && (
          <motion.div
            key="visible"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-2">
                {downstreamAgents.map(agent => (
                  <div key={agent.id} className="mb-2 last:mb-0">
                    <div className="flex items-center gap-2 mb-1.5 px-2 py-1.5 bg-gray-50 rounded-lg border border-gray-100">
                      <Users className="w-3 h-3 text-gray-500 shrink-0" />
                      <div className="text-[10px] font-bold text-gray-900">{agent.name}</div>
                      <span className="px-1 py-0.5 rounded-[3px] bg-[#CCFF00] text-black text-[7px] font-bold ml-auto">{agent.level}</span>
                      <span className="text-[8px] text-gray-500 font-medium">{downstreamVisibleProducts.length}个商品</span>
                    </div>
                    {downstreamVisibleProducts.length === 0 ? (
                      <div className="py-4 text-center bg-gray-50 rounded-lg border border-gray-100">
                        <div className="text-[10px] text-gray-400">该渠道商暂时看不到任何商品</div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-1.5">
                        {downstreamVisibleProducts.map(product => (
                          <div key={product.id} className="p-1.5 rounded-lg border border-gray-100 bg-white hover:border-black/20 transition-all">
                            <img src={product.image} alt={product.name} className="w-full h-16 rounded-md object-cover mb-1 border border-gray-200" />
                            <div className="text-[9px] font-bold text-gray-900 truncate">{product.name}</div>
                            <div className="text-[7px] text-gray-400 truncate">{product.category}</div>
                            <div className="flex items-center justify-between mt-0.5">
                              <span className="text-[8px] text-gray-600 font-medium">¥{product.wholesalePrice}</span>
                              <span className="px-1 py-0.5 rounded-[3px] bg-gray-50 border border-gray-200 text-gray-600 text-[7px] font-bold">{product.level}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ==================== 在售商品 Tab（v8.2 + 数据分析）====================

const LISTING_TREND = [
  { day: "05/18", count: 2 },
  { day: "05/19", count: 4 },
  { day: "05/20", count: 3 },
  { day: "05/21", count: 6 },
  { day: "05/22", count: 5 },
  { day: "05/23", count: 8 },
  { day: "05/24", count: 7 },
];

function HistoryTab({
  products,
  setShowDataDrawer,
  setShowOrdersDrawer,
  setShowRestockModal,
  setShowSharePanel,
  setSelectedProduct,
  setShowConfigDrawer,
  onToggleStatus,
  onDelist,
  loadingActions,
}: {
  products: ListingProduct[];
  setShowDataDrawer: (p: ListingProduct | null) => void;
  setShowOrdersDrawer: (p: ListingProduct | null) => void;
  setShowRestockModal: (p: ListingProduct | null) => void;
  setShowSharePanel: (panel: { type: "product" | "combo"; item: any } | null) => void;
  setSelectedProduct: (p: ListingProduct | null) => void;
  setShowConfigDrawer: (show: boolean) => void;
  onToggleStatus: (productId: string, productName: string) => void;
  onDelist: (productId: string, productName: string) => void;
  loadingActions: Record<string, boolean>;
}) {
  const SUPPLY_ORDERS = [
    { id: "SO-001", product: "蓝牙降噪耳机Pro", buyer: "财运便利店D1渠道商", qty: 50, amount: "¥6,800", status: "completed", date: "05/20" },
    { id: "SO-002", product: "进口乳清蛋白粉", buyer: "D2区域渠道商·张总", qty: 20, amount: "¥3,200", status: "shipping", date: "05/21" },
    { id: "SO-003", product: "智能手表旗舰版", buyer: "考生星球D1", qty: 5, amount: "¥8,900", status: "pending", date: "05/22" },
    { id: "SO-004", product: "美妆护肤套装", buyer: "D3地区渠道商·李经理", qty: 30, amount: "¥4,500", status: "completed", date: "05/18" },
    { id: "SO-005", product: "有机坚果礼盒", buyer: "营养补充剂平台", qty: 100, amount: "¥12,000", status: "shipping", date: "05/23" },
  ];

  const statusConfig: Record<string, { label: string; color: string }> = {
    completed: { label: "已完成", color: "bg-green-100 text-green-700" },
    shipping: { label: "发货中", color: "bg-blue-100 text-blue-700" },
    pending: { label: "待处理", color: "bg-yellow-100 text-yellow-700" },
  };

  return (
    <>
      {/* 在售商品概览 */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="text-[13px] font-black text-gray-900">在售商品概览</div>
          <div className="text-[9px] text-gray-400 mt-0.5">共 {products.length} 个商品 · 查看销售、订单与履约状态</div>
        </div>
        <div className="p-2 space-y-2.5">
          {products.slice(0, 6).map((p, idx) => {
            const statusText = p.status === "paused" ? "已暂停" : p.status === "out-of-stock" ? "缺货" : "在售";
            const statusCls = p.status === "paused"
              ? "bg-yellow-100 text-yellow-700 border-yellow-200"
              : p.status === "out-of-stock"
              ? "bg-red-100 text-red-700 border-red-200"
              : "bg-black text-[#CCFF00] border-black";
            const metrics = [
              { label: "月销", value: p.salesData?.monthlySales ?? 0 },
              { label: "分享", value: p.salesData?.shareCount ?? 0 },
              { label: "转化", value: `${p.salesData?.conversionRate?.toFixed(1) ?? "0.0"}%` },
              { label: "收益", value: `¥${p.pricing.expectedProfit}` },
            ];
            return (
              <div key={p.id} className="bg-white rounded-[20px] border border-gray-100 hover:border-black shadow-sm overflow-hidden transition-all">
                <div className="p-2 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{String(idx + 1).padStart(2, "0")}</span>
                      <span className="font-medium text-gray-400 text-[10px] font-mono">{p.id}</span>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold ${statusCls}`}>{statusText}</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-24 shrink-0 flex flex-col gap-1">
                      <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-200 bg-gray-100 shadow-sm">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="bg-[#CCFF00] text-black px-1 py-0.5 rounded-[4px] text-[8px] font-bold text-center border border-black/5 leading-tight">
                        在售监控
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-1">
                      <div>
                        <div className="text-[13px] font-bold text-gray-900 truncate">{p.name}</div>
                        <div className="text-[9px] text-gray-400 truncate mt-0.5">{p.supplier}</div>
                        <div className="grid grid-cols-4 gap-1 mt-1.5">
                          {metrics.map(metric => (
                            <div key={metric.label} className="bg-gray-50 rounded-[6px] border border-gray-100 p-1 text-center">
                              <div className="text-[8px] text-gray-400">{metric.label}</div>
                              <div className="text-[10px] font-black text-gray-900 leading-none mt-0.5">{metric.value}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">售价</span>
                          <span className="ml-1 text-[13px] font-black text-black font-mono">¥{p.pricing.suggestedRetail}</span>
                        </div>
                        <div className="flex h-7 rounded-[4px] overflow-hidden border border-black shadow-sm">
                          <button onClick={() => setShowDataDrawer(p)} className="w-8 bg-white text-gray-700 flex items-center justify-center border-r border-gray-200">
                            <TrendingUp className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setShowOrdersDrawer(p)} className="w-8 bg-white text-gray-700 flex items-center justify-center border-r border-gray-200">
                            <Clock className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setShowSharePanel({ type: "product", item: p })} className="w-8 bg-[#CCFF00] text-black flex items-center justify-center">
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button onClick={() => setShowRestockModal(p)}
                      className="h-7 rounded-[4px] bg-white border border-gray-200 text-[9px] font-bold text-gray-600 flex items-center justify-center gap-0.5 hover:bg-gray-50">
                      <Package className="w-2.5 h-2.5" />补货
                    </button>
                    <button
                      onClick={() => onToggleStatus(p.id, p.name)}
                      disabled={loadingActions[`toggle-${p.id}`]}
                      className={`h-7 rounded-[4px] border text-[9px] font-bold flex items-center justify-center gap-0.5 disabled:opacity-50 ${p.status === "paused" ? "bg-green-50 border-green-200 text-green-700" : "bg-yellow-50 border-yellow-200 text-yellow-700"}`}>
                      {loadingActions[`toggle-${p.id}`] ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : <PauseCircle className="w-2.5 h-2.5" />}
                      {loadingActions[`toggle-${p.id}`] ? "处理中" : p.status === "paused" ? "恢复" : "暂停"}
                    </button>
                    <button
                      onClick={() => onDelist(p.id, p.name)}
                      disabled={loadingActions[`delist-${p.id}`]}
                      className="h-7 rounded-[4px] bg-red-50 border border-red-200 text-[9px] font-bold text-red-700 flex items-center justify-center gap-0.5 disabled:opacity-50">
                      {loadingActions[`delist-${p.id}`] ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : <XCircle className="w-2.5 h-2.5" />}
                      {loadingActions[`delist-${p.id}`] ? "停售中" : "停售"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {products.length > 6 && (
          <div className="px-4 py-2.5 text-center text-[10px] text-gray-400 bg-gray-50">
            还有 {products.length - 6} 个商品
          </div>
        )}
      </div>

      {/* 履约订单流水 */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="text-[13px] font-black text-gray-900">履约订单流水</div>
          <div className="text-[9px] text-gray-400 mt-0.5">最近7天</div>
        </div>
        {SUPPLY_ORDERS.map(order => {
          const status = statusConfig[order.status];
          return (
            <div key={order.id} className="px-4 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between mb-1.5">
                <div className="text-[11px] font-bold text-gray-900 truncate flex-1 mr-2">{order.product}</div>
                <span className={`px-2 py-0.5 rounded-[3px] text-[8px] font-bold shrink-0 ${status.color}`}>{status.label}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-gray-500 truncate max-w-[120px]">{order.buyer}</span>
                  <span className="text-[9px] text-gray-400 shrink-0">×{order.qty}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[12px] font-black text-gray-900">{order.amount}</span>
                  <span className="text-[9px] text-gray-400">{order.date}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 数据分析 */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-black flex items-center justify-center">
            <TrendingUp className="w-3.5 h-3.5 text-[#CCFF00]" />
          </div>
          <div className="text-[13px] font-black text-gray-900">数据分析</div>
        </div>

        <div className="px-4 pt-3 pb-2">
          <div className="text-[10px] font-bold text-gray-600 mb-2">近7天发布趋势</div>
          <ResponsiveContainer width="100%" height={100}>
            <LineChart data={LISTING_TREND} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis key="x" dataKey="day" tick={{ fontSize: 8, fill: "#aaa" }} tickLine={false} axisLine={false} />
              <YAxis key="y" tick={{ fontSize: 8, fill: "#aaa" }} tickLine={false} axisLine={false} width={20} />
              <Tooltip key="tooltip"
                contentStyle={{ fontSize: 10, padding: "4px 8px", borderRadius: "6px", border: "1px solid #e5e7eb", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
                labelStyle={{ color: "#555", fontWeight: "bold" }}
                formatter={(value: number) => [`${value}个`, "发布数"]}
              />
              <Line key="line" type="monotone" dataKey="count" stroke="#000" strokeWidth={2}
                isAnimationActive={false}
                dot={{ fill: "#CCFF00", stroke: "#000", strokeWidth: 2, r: 3 }}
                activeDot={{ r: 5, fill: "#CCFF00", stroke: "#000", strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="px-4 pb-3">
          <div className="text-[10px] font-bold text-gray-600 mb-2">W-Coin 收益</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "本月已结算", value: "1,240", color: "text-black" },
              { label: "待结算", value: "380", color: "text-yellow-600" },
              { label: "累计总收益", value: "8,620", color: "text-green-600" },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl p-2 border border-gray-100 text-center">
                <div className={`text-[15px] font-black ${s.color} leading-none`}>
                  {s.value}<span className="text-[9px] font-bold ml-0.5">W</span>
                </div>
                <div className="text-[8px] text-gray-400 mt-1 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 pb-4 border-t border-gray-50 pt-3">
          <div className="text-[10px] font-bold text-gray-600 mb-2">销售概览</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "总成交额", value: "¥128,400" },
              { label: "平均转化率", value: "12.4%" },
              { label: "总分享次数", value: "2,180" },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl p-2 border border-gray-100 text-center">
                <div className="text-[13px] font-black text-gray-900 leading-none">{s.value}</div>
                <div className="text-[8px] text-gray-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// ==================== 配置抽屉 ====================

function ConfigDrawer({ open, product, onClose, onSave, onPublish, activeSection }: {
  open: boolean; product: ListingProduct; onClose: () => void; onSave: (product: ListingProduct) => void; onPublish: (product: ListingProduct) => void; activeSection?: string | null;
}) {
  const [draftProduct, setDraftProduct] = useState(product);
  const [activeSectionId, setActiveSectionId] = useState("sourceData");
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    if (open) setDraftProduct(product);
  }, [open, product]);

  const updateDraft = (updater: (current: ListingProduct) => ListingProduct) => {
    setDraftProduct(current => updater(current));
  };

  const sectionAlias: Record<string, string> = {
    basic: "sourceData",
    details: "sourceData",
    pricing: "pricingMode",
    cps: "pricingMode",
    supply: "fulfillmentSettlement",
    inventory: "fulfillmentSettlement",
    payment: "fulfillmentSettlement",
    shipping: "fulfillmentSettlement",
    auth: "publishScope",
    publish: "publishScope",
  };

  // 自动展开缺失的配置项
  useEffect(() => {
    if (open) {
      setActiveSectionId(activeSection ? (sectionAlias[activeSection] || activeSection) : "sourceData");
    }
  }, [activeSection, open]);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSaving(false);
    onSave(draftProduct);
  };

  const handlePublish = async () => {
    const missing = getMissingItems();
    if (missing.length > 0) {
      toast.error(`请先完成：${missing.join("、")}`);
      return;
    }
    setIsPublishing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsPublishing(false);
    onPublish(draftProduct);
  };

  const getMissingItems = () => {
    const missing: string[] = [];
    if (!draftProduct.configProgress.details) missing.push("商品资料");
    if (!draftProduct.configProgress.pricing || (!draftProduct.configProgress.cps && draftProduct.supplyMethods.cps?.enabled)) missing.push("价格与模式");
    if (!draftProduct.configProgress.auth || draftProduct.authStatus !== "completed") missing.push("发布范围与授权");
    if (!draftProduct.configProgress.supply || !draftProduct.configProgress.payment || !draftProduct.configProgress.shipping) missing.push("履约结算");
    return missing;
  };

  const sections = [
    { id: "sourceData", title: "商品资料", icon: Package, desc: "继承上货资料 · 仅补前台展示", required: true },
    { id: "pricingMode", title: "价格与模式", icon: Layers, desc: "成交价 · D1-D5模式 · 分润/CPS", required: true },
    { id: "publishScope", title: "发布范围", icon: Users, desc: "上架渠道 · 可售身份 · 授权条件", required: true },
    { id: "fulfillmentSettlement", title: "履约结算", icon: ShoppingCart, desc: "库存/代发 · 运费 · 收款结算", required: true },
  ];

  const getCompletionStatus = (sectionId: string) => {
    const statusMap: Record<string, boolean> = {
      sourceData: draftProduct.configProgress.details,
      pricingMode: draftProduct.configProgress.pricing && (draftProduct.configProgress.cps || !draftProduct.supplyMethods.cps?.enabled),
      publishScope: draftProduct.configProgress.auth && draftProduct.authStatus === "completed",
      fulfillmentSettlement: draftProduct.configProgress.supply && draftProduct.configProgress.payment && draftProduct.configProgress.shipping,
    };
    return statusMap[sectionId] ?? false;
  };
  const completedCount = sections.filter(sec => getCompletionStatus(sec.id)).length;
  const activeStepIndex = Math.max(1, sections.findIndex(sec => sec.id === activeSectionId) + 1);
  const activeSectionMeta = sections[activeStepIndex - 1] || sections[0];
  const ActiveSectionIcon = activeSectionMeta.icon;
  const goToStep = (step: number) => {
    const next = sections[Math.min(Math.max(step, 1), sections.length) - 1];
    if (next) setActiveSectionId(next.id);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/55 backdrop-blur-[1px] z-[100]" onClick={onClose} />
          <motion.div
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="absolute left-0 right-0 bottom-0 z-[101] max-h-[90%] bg-white rounded-t-[28px] shadow-[0_-18px_48px_rgba(0,0,0,0.22)] flex flex-col overflow-hidden"
          >
            <div className="bg-white px-4 pt-3 pb-2 border-b border-gray-100 shrink-0">
              <div className="flex items-center justify-between mb-3">
                <div className="min-w-0">
                  <h2 className="font-black text-[18px] text-gray-950 leading-tight">上架发布配置</h2>
                  <p className="text-[10px] text-gray-400 font-bold mt-0.5">沿用上货资料，融合平台模式后发布</p>
                </div>
                <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors ml-3 shrink-0">
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>

              <div className="rounded-2xl bg-gray-50 border border-gray-100 p-2.5 flex gap-2 mb-3">
                <img src={draftProduct.image} alt={draftProduct.name} className="w-14 h-14 rounded-xl object-cover bg-white border border-gray-200 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-black text-gray-950 line-clamp-2 leading-tight">{draftProduct.name}</div>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded-full bg-[#CCFF00] text-black text-[8px] font-black">发布前配置</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-white border border-gray-200 text-gray-500 text-[8px] font-bold">
                      {completedCount}/{sections.length} 已完成
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-2 border border-gray-100">
                <div className="flex items-center justify-between gap-1">
                  {sections.map((sec, index) => {
                    const step = index + 1;
                    const active = activeStepIndex === step;
                    const done = getCompletionStatus(sec.id);
                    return (
                      <button
                        key={sec.id}
                        onClick={() => setActiveSectionId(sec.id)}
                        className={`flex-1 h-8 rounded-xl text-[9px] font-black transition-all ${
                          active
                            ? "bg-black text-[#CCFF00] shadow-sm"
                            : done
                              ? "bg-white text-gray-700 border border-gray-200"
                              : "bg-transparent text-gray-400"
                        }`}
                      >
                        {done && !active ? "✓ " : `${step} `}
                        {sec.title.replace("与模式", "").replace("发布范围", "发布").replace("履约结算", "履约")}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#F5F7F9] px-3 py-3">
              <div className="mb-2 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${getCompletionStatus(activeSectionMeta.id) ? "bg-[#CCFF00]" : "bg-black"}`}>
                    <ActiveSectionIcon className={`h-4 w-4 ${getCompletionStatus(activeSectionMeta.id) ? "text-black" : "text-[#CCFF00]"}`} />
                  </div>
                  <div>
                    <div className="text-[14px] font-black text-gray-950">第 {activeStepIndex} 步 · {activeSectionMeta.title}</div>
                    <div className="text-[10px] font-bold text-gray-400">{activeSectionMeta.desc}</div>
                  </div>
                </div>
                <span className={`rounded-full px-2 py-1 text-[9px] font-black ${getCompletionStatus(activeSectionMeta.id) ? "bg-[#F1FFD0] text-[#557400]" : "bg-red-50 text-red-600"}`}>
                  {getCompletionStatus(activeSectionMeta.id) ? "已完成" : "待配置"}
                </span>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
                {activeSectionMeta.id === "sourceData" && <DrawerSectionSourceData product={draftProduct} onUpdate={updateDraft} />}
                {activeSectionMeta.id === "pricingMode" && <DrawerSectionPricingMode product={draftProduct} onUpdate={updateDraft} />}
                {activeSectionMeta.id === "publishScope" && <DrawerSectionPublishScope product={draftProduct} getMissingItems={getMissingItems} />}
                {activeSectionMeta.id === "fulfillmentSettlement" && <DrawerSectionFulfillmentSettlement product={draftProduct} onUpdate={updateDraft} />}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button type="button" disabled={activeStepIndex === 1} onClick={() => goToStep(activeStepIndex - 1)} className="h-10 flex-1 rounded-xl bg-white text-[11px] font-black text-gray-500 border border-gray-200 disabled:opacity-40">上一步</button>
                <button type="button" onClick={() => goToStep(activeStepIndex + 1)} disabled={activeStepIndex === sections.length} className="h-10 flex-[1.4] rounded-xl bg-black text-[11px] font-black text-[#CCFF00] disabled:opacity-40">{activeStepIndex === sections.length ? "已到最后一步" : `下一步：${sections[activeStepIndex]?.title || "完成"}`}</button>
              </div>
            </div>

            <div className="bg-white border-t border-gray-100 px-3 py-3 shrink-0">
              <div className="flex gap-2">
              <button onClick={handleSave} disabled={isSaving}
                className="flex-1 h-11 bg-gray-100 text-gray-700 rounded-2xl text-[13px] font-black flex items-center justify-center gap-2 hover:bg-gray-50 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
                {isSaving ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    保存中...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    保存草稿
                  </>
                )}
              </button>
              <button onClick={handlePublish} disabled={isPublishing}
                className="flex-[1.4] h-11 bg-black text-[#CCFF00] rounded-2xl text-[14px] font-black flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_8px_22px_rgba(0,0,0,0.18)]">
                {isPublishing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    发布中...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    确认发布
                  </>
                )}
              </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── 抽屉子区块 ──

function DrawerSectionSourceData({ product, onUpdate }: { product: ListingProduct; onUpdate: (updater: (current: ListingProduct) => ListingProduct) => void }) {
  const typeLabel: Record<string, string> = {
    normal: "普通实物",
    "cross-border": "跨境商品",
    medicine: "保健/药品",
    virtual: "虚拟商品",
    "local-life": "本地生活",
    knowledge: "知识付费",
    "business-service": "企业服务",
    cps: "CPS商品",
  };
  const seed = parseInt(product.id.split("-")[1]) || 1;
  const inheritedFields = [
    { label: "资料来源", value: getListingSourceLabel(product.source) },
    { label: "商品分类", value: typeLabel[product.productType] || product.productType },
    { label: "品牌/供应商", value: product.supplier },
    { label: "SPU编码", value: `SPU-${String(seed).padStart(5, "0")}` },
  ];
  const [frontTitle, setFrontTitle] = useState(product.name);

  useEffect(() => setFrontTitle(product.name), [product.id, product.name]);

  const confirmSourceData = () => {
    const nextTitle = frontTitle.trim() || product.name;
    onUpdate(current => ({
      ...current,
      name: nextTitle,
      configProgress: { ...current.configProgress, details: Boolean(nextTitle) },
    }));
    toast.success("商品资料已确认");
  };

  return (
    <div className="space-y-2 pt-1">
      <div className="rounded-2xl bg-white border border-gray-200 p-2.5 flex gap-2">
        <img src={product.image} alt={product.name} className="w-14 h-14 rounded-xl object-cover border border-gray-100 bg-gray-50 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-black text-gray-950 leading-tight line-clamp-2">{product.name}</div>
          <div className="mt-1 flex flex-wrap gap-1">
            <span className="px-1.5 py-0.5 rounded-full bg-[#CCFF00] text-black text-[8px] font-black">继承上货资料</span>
            <span className="px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[8px] font-bold">可补前台标题/卖点</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {inheritedFields.map(item => (
          <div key={item.label} className="rounded-xl bg-white border border-gray-200 p-2">
            <div className="text-[9px] text-gray-400 font-bold mb-0.5">{item.label}</div>
            <div className="text-[11px] text-gray-900 font-black truncate">{item.value}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-gray-100 border border-gray-200 p-2.5">
        <div className="text-[10px] font-black text-gray-700 mb-1">发布页展示补充</div>
        <div className="grid grid-cols-2 gap-2">
          <label className="rounded-lg bg-white border border-gray-200 px-2 py-1.5 min-w-0">
            <div className="text-[8px] text-gray-400 mb-0.5">前台标题</div>
            <input value={frontTitle} onChange={event => setFrontTitle(event.target.value)} className="w-full min-w-0 bg-transparent text-[10px] font-bold text-gray-900 outline-none" />
          </label>
          <div className="rounded-lg bg-white border border-gray-200 px-2 py-1.5">
            <div className="text-[8px] text-gray-400 mb-0.5">推荐卖点</div>
            <div className="text-[10px] font-bold text-gray-900 truncate">AI已生成，可编辑</div>
          </div>
        </div>
        <button onClick={confirmSourceData} className="mt-2 h-8 w-full rounded-lg bg-black text-[#CCFF00] text-[10px] font-black">确认商品资料</button>
      </div>
    </div>
  );
}

function DrawerSectionPricingMode({ product, onUpdate }: { product: ListingProduct; onUpdate: (updater: (current: ListingProduct) => ListingProduct) => void }) {
  const [retail, setRetail] = useState(String(product.pricing.suggestedRetail || ""));
  const retailNumber = Number(retail) || 0;
  const cost = product.pricing.wholesalePrice || product.pricing.dropshipPrice || retailNumber * 0.5;
  const margin = Math.max(0, retailNumber - cost);
  const grossRate = retailNumber > 0 ? (((retailNumber - cost) / retailNumber) * 100).toFixed(1) : "0.0";
  const activeLevels = DISTRIBUTION_LEVELS.slice(0, 5);
  const enabledMethods = [
    product.supplyMethods.wholesale?.enabled ? "批发" : null,
    product.supplyMethods.dropship?.enabled ? "代发" : null,
    product.supplyMethods.cps?.enabled ? "CPS" : null,
  ].filter(Boolean);

  return (
    <div className="space-y-2 pt-1">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-white border border-gray-200 p-2">
          <div className="text-[8px] text-gray-400 font-bold">成交价</div>
          <input value={retail} inputMode="decimal" onChange={event => setRetail(event.target.value)} className="mt-0.5 w-full bg-transparent text-[15px] font-black text-black outline-none" aria-label="建议成交价" />
        </div>
        <div className="rounded-xl bg-[#F4FFD5] border border-[#CCFF00] p-2">
          <div className="text-[8px] text-lime-700 font-bold">平台毛利</div>
          <div className="text-[15px] font-black text-lime-800">¥{margin}</div>
        </div>
        <div className="rounded-xl bg-white border border-gray-200 p-2">
          <div className="text-[8px] text-gray-400 font-bold">毛利率</div>
          <div className="text-[15px] font-black text-black">{grossRate}%</div>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-gray-200 p-2.5">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-[11px] font-black text-gray-900">沿用平台模式配置</div>
            <div className="text-[9px] text-gray-400">D1-D5 渠道身份、供货折扣和权限默认继承</div>
          </div>
          <span className="px-2 py-1 rounded-full bg-black text-[#CCFF00] text-[9px] font-black">默认模式</span>
        </div>
        <div className="grid grid-cols-5 gap-1">
          {activeLevels.map(level => (
            <div key={level.id} className="rounded-lg bg-gray-50 border border-gray-100 px-1 py-1.5 text-center">
              <div className="text-[9px] font-black text-gray-900">{level.id}</div>
              <div className="text-[8px] text-gray-500 truncate">{level.name}</div>
              <div className="mt-0.5 text-[9px] font-black text-lime-700">{level.discount}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-gray-100 border border-gray-200 p-2.5 flex items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-black text-gray-700">当前商品特殊项</div>
          <div className="text-[9px] text-gray-400 mt-0.5">{enabledMethods.length ? enabledMethods.join(" / ") : "未开启特殊履约"}</div>
        </div>
        {product.supplyMethods.cps?.enabled && (
          <div className="text-right">
            <div className="text-[8px] text-gray-400">CPS佣金{product.pricing.cpsRate ? ` · ${product.pricing.cpsRate}%` : ""}</div>
            <div className="text-[13px] font-black text-orange-600">¥{product.pricing.cpsCommission || product.supplyMethods.cps.commission}</div>
          </div>
        )}
      </div>
      <button
        onClick={() => {
          onUpdate(current => ({
            ...current,
            pricing: { ...current.pricing, suggestedRetail: retailNumber, expectedProfit: Math.max(0, retailNumber - cost) },
            configProgress: { ...current.configProgress, pricing: retailNumber > 0, cps: current.supplyMethods.cps?.enabled ? Boolean(current.pricing.cpsCommission || current.supplyMethods.cps?.commission) : current.configProgress.cps },
          }));
          toast.success("价格与模式已确认");
        }}
        className="h-8 w-full rounded-lg bg-black text-[#CCFF00] text-[10px] font-black"
      >确认价格与模式</button>
    </div>
  );
}

function DrawerSectionPublishScope({ product, getMissingItems }: { product: ListingProduct; getMissingItems: () => string[] }) {
  const missing = getMissingItems();
  const canPublish = missing.length === 0;
  const [publishMode, setPublishMode] = useState<'immediate' | 'scheduled' | 'draft'>('immediate');
  const [agentVisible, setAgentVisible] = useState(true);
  const [comboEnabled, setComboEnabled] = useState(product.form === "combo");
  const [publishChannels, setPublishChannels] = useState(["平台商城", "渠道端"]);
  const activeLevels = DISTRIBUTION_LEVELS.filter(level => level.role === "agent");

  return (
    <div className="space-y-2 pt-1">
      <div className={`rounded-xl border p-2.5 ${canPublish ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
        <div className="flex items-center gap-1.5">
          {canPublish ? <CheckCircle2 className="w-3.5 h-3.5 text-green-600" /> : <AlertCircle className="w-3.5 h-3.5 text-red-600" />}
          <div className={`text-[10px] font-black ${canPublish ? "text-green-700" : "text-red-700"}`}>
            {canPublish ? "发布检查已通过" : `仍缺少 ${missing.join("、")}`}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-gray-200 p-2.5">
        <div className="text-[10px] font-black text-gray-700 mb-2">发布到哪里</div>
        <div className="grid grid-cols-3 gap-2">
          {["平台商城", "渠道端", "私域店铺"].map(channel => (
            <button key={channel} onClick={() => setPublishChannels(current => current.includes(channel) ? current.filter(item => item !== channel) : [...current, channel])} className={`rounded-xl border py-2 text-[10px] font-black ${publishChannels.includes(channel) ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-400'}`}>
              {channel}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-gray-200 p-2.5">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-[10px] font-black text-gray-700">可售身份</div>
            <div className="text-[9px] text-gray-400">继承模式配置，可对单品例外调整</div>
          </div>
          <button
            onClick={() => setAgentVisible(v => !v)}
            className={`w-10 h-5 rounded-full relative transition-colors ${agentVisible ? "bg-black" : "bg-gray-200"}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${agentVisible ? "left-[22px]" : "left-0.5"}`} />
          </button>
        </div>
        <div className="flex gap-1">
          {activeLevels.map(level => (
            <span key={level.id} className="flex-1 rounded-lg bg-gray-50 border border-gray-100 py-1 text-center text-[9px] font-black text-gray-800">
              {level.id}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-gray-100 border border-gray-200 p-2.5">
        <div className="flex gap-1.5 mb-2">
          {[
            { id: "immediate" as const, label: "立即上架" },
            { id: "scheduled" as const, label: "定时上架" },
            { id: "draft" as const, label: "放入仓库" },
          ].map(item => (
            <button key={item.id} onClick={() => setPublishMode(item.id)}
              className={`flex-1 h-8 rounded-lg text-[10px] font-black border ${
                publishMode === item.id ? "bg-black text-[#CCFF00] border-black" : "bg-white text-gray-500 border-gray-200"
              }`}>
              {item.label}
            </button>
          ))}
        </div>
        <button onClick={() => setComboEnabled(v => !v)}
          className="w-full h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-between px-2">
          <span className="text-[10px] font-bold text-gray-700">允许加入组合商品</span>
          <span className={`text-[9px] font-black ${comboEnabled ? "text-lime-700" : "text-gray-400"}`}>{comboEnabled ? "已开启" : "关闭"}</span>
        </button>
      </div>
    </div>
  );
}

function DrawerSectionFulfillmentSettlement({ product, onUpdate }: { product: ListingProduct; onUpdate: (updater: (current: ListingProduct) => ListingProduct) => void }) {
  const [stock, setStock] = useState(String(product.inventory.stock || ""));
  const channels = [
    ...(product.paymentChannels.selfOperated || []),
    ...(product.paymentChannels.officialProxy || []),
    ...(product.paymentChannels.cpsPromotion || []),
  ];
  const methods = [
    product.supplyMethods.wholesale?.enabled ? { label: "批发囤货", desc: `进货价 ¥${product.supplyMethods.wholesale.price}` } : null,
    product.supplyMethods.dropship?.enabled ? { label: "一件代发", desc: `代发价 ¥${product.supplyMethods.dropship.price}` } : null,
    product.supplyMethods.cps?.enabled ? { label: "CPS推广", desc: `${product.supplyMethods.cps.platform || "外部平台"} · 佣金 ¥${product.supplyMethods.cps.commission}` } : null,
  ].filter(Boolean) as { label: string; desc: string }[];

  return (
    <div className="space-y-2 pt-1">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-white border border-gray-200 p-2">
          <div className="text-[8px] text-gray-400 font-bold">库存</div>
          <input value={stock} inputMode="numeric" onChange={event => setStock(event.target.value)} className="mt-0.5 w-full bg-transparent text-[14px] font-black text-black outline-none" aria-label="可售库存" />
        </div>
        <div className="rounded-xl bg-white border border-gray-200 p-2">
          <div className="text-[8px] text-gray-400 font-bold">发货</div>
          <div className="text-[14px] font-black text-black">{product.inventory.dropship ? "代发" : "现货"}</div>
        </div>
        <div className="rounded-xl bg-white border border-gray-200 p-2">
          <div className="text-[8px] text-gray-400 font-bold">运费</div>
          <div className="text-[14px] font-black text-black">默认</div>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-gray-200 p-2.5">
        <div className="text-[10px] font-black text-gray-700 mb-2">履约方式</div>
        <div className="space-y-1.5">
          {methods.length ? methods.map(method => (
            <div key={method.label} className="rounded-xl bg-gray-50 border border-gray-100 px-2 py-1.5 flex items-center justify-between">
              <span className="text-[10px] font-black text-gray-800">{method.label}</span>
              <span className="text-[9px] text-gray-500">{method.desc}</span>
            </div>
          )) : (
            <div className="rounded-xl bg-red-50 border border-red-100 px-2 py-2 text-[10px] font-bold text-red-600">未配置履约方式</div>
          )}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-gray-200 p-2.5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[10px] font-black text-gray-700">收款与结算</div>
          <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[8px] font-black">默认继承平台</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {channels.length ? channels.map((c, i) => (
            <span key={`${c}-${i}`} className="px-2 py-1 rounded-lg bg-gray-50 border border-gray-200 text-[9px] font-bold text-gray-600">{c}</span>
          )) : (
            <span className="text-[10px] text-gray-400">未配置收款渠道</span>
          )}
        </div>
      </div>
      <button
        onClick={() => {
          const hasFulfillment = methods.length > 0;
          onUpdate(current => ({
            ...current,
            inventory: { ...current.inventory, stock: Number(stock) || 0 },
            configProgress: { ...current.configProgress, supply: hasFulfillment, payment: channels.length > 0, shipping: hasFulfillment },
          }));
          toast.success("履约与结算已确认");
        }}
        className="h-8 w-full rounded-lg bg-black text-[#CCFF00] text-[10px] font-black"
      >确认履约与结算</button>
    </div>
  );
}

function DrawerSectionPricing({ product, retail }: { product: ListingProduct; retail: number }) {
  const cost = product.pricing.wholesalePrice || product.pricing.dropshipPrice || retail * 0.5;
  const margin = (((retail - cost) / retail) * 100).toFixed(1);
  return (
    <div className="space-y-2 pt-1">
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg bg-blue-50 border border-blue-200">
          <div className="text-[9px] text-blue-600 mb-0.5">建议售价</div>
          <div className="text-[16px] font-black text-blue-800">¥{retail}</div>
        </div>
        <div className="p-2 rounded-lg bg-green-50 border border-green-200">
          <div className="text-[9px] text-green-600 mb-0.5">预计收益</div>
          <div className="text-[16px] font-black text-green-800">¥{product.pricing.expectedProfit}</div>
        </div>
      </div>
      {product.pricing.cpsCommission && (
        <div className="p-2 rounded-lg bg-orange-50 border border-orange-200">
          <div className="text-[9px] text-orange-600 mb-0.5">CPS佣金</div>
          <div className="text-[16px] font-black text-orange-800">¥{product.pricing.cpsCommission}</div>
        </div>
      )}
      <div className="rounded-xl bg-white p-2 border border-gray-200">
        <div className="text-[9px] text-gray-400 mt-0.5">毛利率预览：<span className="text-black font-bold">{margin}%</span></div>
      </div>
    </div>
  );
}

// ── 履约配置区（v8.2 交互式 toggle）──

function DrawerSectionSupply({ product }: { product: ListingProduct }) {
  const [wholesaleEnabled, setWholesaleEnabled] = useState(!!product.supplyMethods.wholesale?.enabled);
  const [dropshipEnabled, setDropshipEnabled] = useState(!!product.supplyMethods.dropship?.enabled);
  const [cpsEnabled, setCpsEnabled] = useState(!!product.supplyMethods.cps?.enabled);

  const initPrice = product.supplyMethods.wholesale?.price || 80;
  const [wholesaleTiers, setWholesaleTiers] = useState([
    { minQty: "1", maxQty: "9", price: String(initPrice) },
    { minQty: "10", maxQty: "49", price: String(Math.round(initPrice * 0.9)) },
    { minQty: "50", maxQty: "", price: String(Math.round(initPrice * 0.8)) },
  ]);
  const [paymentTerms, setPaymentTerms] = useState<"prepay" | "net30" | "net60">("prepay");
  const [dropshipPrice, setDropshipPrice] = useState(String(product.supplyMethods.dropship?.price || 0));
  const [shippingFee, setShippingFee] = useState("8");
  const [leadMin, setLeadMin] = useState("1");
  const [leadMax, setLeadMax] = useState("3");
  const [cpsRate, setCpsRate] = useState("10");
  const [cookieDays, setCookieDays] = useState("7");
  const [settleCycle, setSettleCycle] = useState("monthly");

  // 保存状态
  const [savedWholesale, setSavedWholesale] = useState(false);
  const [savedDropship, setSavedDropship] = useState(false);
  const [savedCps, setSavedCps] = useState(false);

  const handleSaveWholesale = async () => {
    setSavedWholesale(true);
    toast.success("批发配置已保存");
    setTimeout(() => setSavedWholesale(false), 2000);
  };

  const handleSaveDropship = async () => {
    setSavedDropship(true);
    toast.success("代发配置已保存");
    setTimeout(() => setSavedDropship(false), 2000);
  };

  const handleSaveCps = async () => {
    setSavedCps(true);
    toast.success("CPS规则已保存");
    setTimeout(() => setSavedCps(false), 2000);
  };

  const inputCls = "bg-white border border-gray-200 text-gray-800 text-[11px] px-2 py-1.5 rounded-lg w-full focus:border-gray-400 outline-none";

  const Sw = ({ on, toggle }: { on: boolean; toggle: () => void }) => (
    <button onClick={toggle}
      className={`relative w-10 h-5 rounded-full transition-colors shrink-0 ${on ? "bg-black" : "bg-gray-200"}`}>
      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );

  const payTermOptions: { value: "prepay" | "net30" | "net60"; label: string }[] = [
    { value: "prepay", label: "预付款" },
    { value: "net30", label: "Net30" },
    { value: "net60", label: "Net60" },
  ];

  const channels = [
    ...(product.paymentChannels.selfOperated || []),
    ...(product.paymentChannels.officialProxy || []),
  ];

  return (
    <div className="space-y-2 pt-1">

      {/* 批发囤货 */}
      <div className={`rounded-xl border overflow-hidden ${wholesaleEnabled ? "border-black" : "border-gray-200"}`}>
        <div className="flex items-center justify-between bg-white px-3 py-3 gap-2">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
              <Package className="w-3.5 h-3.5 text-green-700" />
            </div>
            <div className="min-w-0">
              <div className="text-[12px] font-bold text-gray-900">批发履约</div>
              <div className="text-[9px] text-gray-400">渠道商批量采购，按库存履约</div>
            </div>
          </div>
          <Sw on={wholesaleEnabled} toggle={() => setWholesaleEnabled(v => !v)} />
        </div>
        <AnimatePresence>
          {wholesaleEnabled && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.16 }} className="overflow-hidden">
              <div className="border-t border-gray-100 bg-gray-50 p-2 space-y-2">
                <div>
                  <div className="text-[10px] font-bold text-gray-700 mb-1.5">批发价阶梯</div>
                  <div className="space-y-1.5">
                    {wholesaleTiers.map((tier, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <input type="number" value={tier.minQty} readOnly
                          className="w-12 bg-white border border-gray-200 text-gray-500 text-[10px] px-1.5 py-1 rounded text-center" />
                        <span className="text-[9px] text-gray-400">–</span>
                        <input type="number" value={tier.maxQty} placeholder="不限"
                          onChange={e => { const u = [...wholesaleTiers]; u[i] = { ...u[i], maxQty: e.target.value }; setWholesaleTiers(u); }}
                          className="w-12 bg-white border border-gray-200 text-gray-800 text-[10px] px-1.5 py-1 rounded text-center" />
                        <span className="text-[9px] text-gray-400">件</span>
                        <input type="number" value={tier.price} placeholder="单价"
                          onChange={e => { const u = [...wholesaleTiers]; u[i] = { ...u[i], price: e.target.value }; setWholesaleTiers(u); }}
                          className="flex-1 bg-white border border-gray-200 text-gray-800 text-[10px] px-2 py-1 rounded" />
                        <span className="text-[9px] text-gray-400">元</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setWholesaleTiers([...wholesaleTiers, { minQty: "100", maxQty: "", price: "" }])}
                    className="mt-1.5 text-[9px] text-gray-600 border border-gray-200 px-2.5 py-1 rounded-lg bg-white hover:bg-gray-100">
                    + 添加阶梯
                  </button>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-700 mb-1.5">付款条款</div>
                  <div className="flex gap-1.5">
                    {payTermOptions.map(t => (
                      <button key={t.value} onClick={() => setPaymentTerms(t.value)}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
                          paymentTerms === t.value ? "bg-black text-[#CCFF00] border-black" : "bg-white text-gray-600 border-gray-200"
                        }`}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleSaveWholesale}
                  className={`w-full py-2 rounded-lg text-[11px] font-bold transition-all ${
                    savedWholesale
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-black text-[#CCFF00] hover:bg-gray-800"
                  }`}>
                  {savedWholesale ? "✓ 已保存" : "保存批发配置"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 一件代发 */}
      <div className={`rounded-xl border overflow-hidden ${dropshipEnabled ? "border-black" : "border-gray-200"}`}>
        <div className="flex items-center justify-between bg-white px-3 py-3 gap-2">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
              <Send className="w-3.5 h-3.5 text-blue-700" />
            </div>
            <div className="min-w-0">
              <div className="text-[12px] font-bold text-gray-900">一件代发</div>
              <div className="text-[9px] text-gray-400">零库存，订单自动转发履约</div>
            </div>
          </div>
          <Sw on={dropshipEnabled} toggle={() => setDropshipEnabled(v => !v)} />
        </div>
        <AnimatePresence>
          {dropshipEnabled && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.16 }} className="overflow-hidden">
              <div className="border-t border-gray-100 bg-gray-50 p-2 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] text-gray-500 font-medium block mb-1">成本价 (元)</label>
                    <input type="number" value={dropshipPrice} onChange={e => setDropshipPrice(e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className="text-[9px] text-gray-500 font-medium block mb-1">配送费 (元)</label>
                    <input type="number" value={shippingFee} onChange={e => setShippingFee(e.target.value)} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="text-[9px] text-gray-500 font-medium block mb-1">发货时效 (天)</label>
                  <div className="flex items-center gap-2">
                    <input type="number" value={leadMin} placeholder="最快" onChange={e => setLeadMin(e.target.value)} className={inputCls} />
                    <span className="text-gray-400 text-[10px] shrink-0">~</span>
                    <input type="number" value={leadMax} placeholder="最慢" onChange={e => setLeadMax(e.target.value)} className={inputCls} />
                  </div>
                </div>
                <button
                  onClick={handleSaveDropship}
                  className={`w-full py-2 rounded-lg text-[11px] font-bold transition-all ${
                    savedDropship
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-black text-[#CCFF00] hover:bg-gray-800"
                  }`}>
                  {savedDropship ? "✓ 已保存" : "保存代发配置"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CPS推广 */}
      <div className={`rounded-xl border overflow-hidden ${cpsEnabled ? "border-black" : "border-gray-200"}`}>
        <div className="flex items-center justify-between bg-white px-3 py-3 gap-2">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
              <DollarSign className="w-3.5 h-3.5 text-orange-700" />
            </div>
            <div className="min-w-0">
              <div className="text-[12px] font-bold text-gray-900">CPS推广</div>
              <div className="text-[9px] text-gray-400">分享赚佣金，按成交计费</div>
            </div>
          </div>
          <Sw on={cpsEnabled} toggle={() => setCpsEnabled(v => !v)} />
        </div>
        <AnimatePresence>
          {cpsEnabled && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.16 }} className="overflow-hidden">
              <div className="border-t border-gray-100 bg-gray-50 p-2 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] text-gray-500 font-medium block mb-1">佣金比例 (%)</label>
                    <input type="number" value={cpsRate} min="1" max="100" onChange={e => setCpsRate(e.target.value)} className={inputCls} />
                  </div>
                  <div>
                    <label className="text-[9px] text-gray-500 font-medium block mb-1">Cookie有效期 (天)</label>
                    <input type="number" value={cookieDays} onChange={e => setCookieDays(e.target.value)} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="text-[9px] text-gray-500 font-medium block mb-1">结算周期</label>
                  <div className="flex gap-1.5">
                    {[{ value: "daily", label: "每日" }, { value: "weekly", label: "每周" }, { value: "monthly", label: "每月" }].map(t => (
                      <button key={t.value} onClick={() => setSettleCycle(t.value)}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
                          settleCycle === t.value ? "bg-black text-[#CCFF00] border-black" : "bg-white text-gray-600 border-gray-200"
                        }`}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleSaveCps}
                  className={`w-full py-2 rounded-lg text-[11px] font-bold transition-all ${
                    savedCps
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-black text-[#CCFF00] hover:bg-gray-800"
                  }`}>
                  {savedCps ? "✓ 已保存" : "保存CPS规则"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {channels.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl p-3">
          <div className="text-[10px] font-bold text-gray-700 mb-1.5">收款渠道</div>
          <div className="flex flex-wrap gap-1">
            {channels.map((c, i) => (
              <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-[3px] text-[9px] font-medium">{c}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── 新增区块组件 ──

function DrawerSectionBasic({ product }: { product: ListingProduct }) {
  return (
    <div className="space-y-2 pt-1">
      <div className="bg-white border border-gray-200 rounded-lg p-2">
        <div className="text-[10px] font-bold text-gray-700 mb-1">商品名称</div>
        <div className="text-[12px] text-gray-900">{product.name}</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-2">
        <div className="text-[10px] font-bold text-gray-700 mb-1">商品类型</div>
        <div className="text-[12px] text-gray-900 capitalize">{product.productType}</div>
      </div>
    </div>
  );
}

function DrawerSectionPayment({ product }: { product: ListingProduct }) {
  return (
    <div className="space-y-2 pt-1">
      {/* 自营收款 */}
      {product.paymentChannels.selfOperated && product.paymentChannels.selfOperated.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-2">
          <div className="text-[10px] font-bold text-gray-700 mb-1">自营收款</div>
          <div className="flex flex-wrap gap-1">
            {product.paymentChannels.selfOperated.map((c, i) => (
              <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-[3px] text-[9px] font-medium">{c}</span>
            ))}
          </div>
        </div>
      )}

      {/* 官方代收 */}
      {product.paymentChannels.officialProxy && product.paymentChannels.officialProxy.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-2">
          <div className="text-[10px] font-bold text-gray-700 mb-1">官方代收</div>
          <div className="flex flex-wrap gap-1">
            {product.paymentChannels.officialProxy.map((c, i) => (
              <span key={i} className="px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-[3px] text-[9px] font-medium">{c}</span>
            ))}
          </div>
        </div>
      )}

      {/* CPS推广收款 */}
      {product.paymentChannels.cpsPromotion && product.paymentChannels.cpsPromotion.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-2">
          <div className="text-[10px] font-bold text-gray-700 mb-1">CPS推广收款</div>
          <div className="flex flex-wrap gap-1">
            {product.paymentChannels.cpsPromotion.map((c, i) => (
              <span key={i} className="px-2 py-0.5 bg-orange-50 text-orange-700 border border-orange-200 rounded-[3px] text-[9px] font-medium">{c}</span>
            ))}
          </div>
        </div>
      )}

      {/* 未配置提示 */}
      {(!product.paymentChannels.selfOperated || product.paymentChannels.selfOperated.length === 0) &&
       (!product.paymentChannels.officialProxy || product.paymentChannels.officialProxy.length === 0) &&
       (!product.paymentChannels.cpsPromotion || product.paymentChannels.cpsPromotion.length === 0) && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
          <div className="text-[10px] text-gray-400">未配置收款渠道</div>
        </div>
      )}
    </div>
  );
}

function DrawerSectionCPS({ product }: { product: ListingProduct }) {
  const [selectedPlatform, setSelectedPlatform] = useState(product.supplyMethods.cps?.platform || "淘宝CPS");
  const [commissionRate, setCommissionRate] = useState(String(product.supplyMethods.cps?.commission || 10));
  const [settleCycle, setSettleCycle] = useState<'T+1' | 'T+7' | 'T+30'>('T+7');

  const cpsPlatforms = ["淘宝CPS", "京东CPS", "拼多多CPS", "抖音CPS", "快手CPS"];

  const handleCycleChange = (cycle: 'T+1' | 'T+7' | 'T+30') => {
    setSettleCycle(cycle);
    toast.success(`已选择 ${cycle} 结算周期`);
  };

  return (
    <div className="space-y-2 pt-1">
      {product.supplyMethods.cps?.enabled ? (
        <>
          <div className="bg-white border border-gray-200 rounded-lg p-2.5">
            <div className="text-[10px] font-bold text-gray-700 mb-1.5">CPS平台</div>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {cpsPlatforms.map(platform => (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                    selectedPlatform === platform
                      ? "bg-black text-[#CCFF00] border-black"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-2.5">
            <div className="text-[10px] font-bold text-gray-700 mb-1.5">佣金金额（元）</div>
            <input
              type="number"
              value={commissionRate}
              onChange={e => setCommissionRate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-[12px] font-bold focus:outline-none focus:border-black"
              placeholder="输入佣金金额"
            />
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-2.5">
            <div className="text-[10px] font-bold text-gray-700 mb-1.5">结算周期</div>
            <div className="flex gap-1.5">
              {(["T+1", "T+7", "T+30"] as const).map(cycle => (
                <button
                  key={cycle}
                  onClick={() => handleCycleChange(cycle)}
                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
                    settleCycle === cycle
                      ? "bg-black text-[#CCFF00] border-black"
                      : "bg-white text-gray-600 border-gray-200 hover:border-black"
                  }`}
                >
                  {cycle}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
          <div className="text-[10px] text-gray-400 mb-2">CPS未开启</div>
          <div className="text-[9px] text-gray-400">请在"履约方式"中开启CPS</div>
        </div>
      )}
    </div>
  );
}

function DrawerSectionInventory({ product }: { product: ListingProduct }) {
  return (
    <div className="space-y-2 pt-1">
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">当前库存</div>
        <div className="text-[14px] font-black text-gray-900">{product.inventory.stock || 0} 件</div>
      </div>
      {product.inventory.presale && (
        <div className="bg-white border border-gray-200 rounded-lg p-2">
          <div className="text-[10px] font-bold text-gray-700 mb-1">预售库存</div>
          <div className="text-[14px] font-black text-gray-900">{product.inventory.presale} 件</div>
        </div>
      )}
    </div>
  );
}

function DrawerSectionShipping({ product }: { product: ListingProduct }) {
  return (
    <div className="space-y-2 pt-1">
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">运费模板</div>
        <div className="text-[11px] text-gray-600">使用默认运费模板</div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">配送方式</div>
        <div className="text-[11px] text-gray-600">快递配送 · 3-5个工作日</div>
      </div>
    </div>
  );
}

function DrawerSectionDetails({ product }: { product: ListingProduct }) {
  return (
    <div className="space-y-2 pt-1">
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">商品图片</div>
        <img src={product.image} alt={product.name} className="w-24 h-24 rounded-lg object-cover border border-gray-200" />
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">商品详情</div>
        <div className="text-[10px] text-gray-500">点击上传商品详情图</div>
      </div>
    </div>
  );
}

function DrawerSectionScenario({ product }: { product: ListingProduct }) {
  const [scenarios, setScenarios] = useState({
    flash: false,
    group: false,
    limit: false,
  });

  const handleToggle = (key: 'flash' | 'group' | 'limit', label: string) => {
    setScenarios(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success(`${!scenarios[key] ? '已加入' : '已取消'} ${label}`);
  };

  const items = [
    { key: 'flash' as const, label: '今日秒杀' },
    { key: 'group' as const, label: '每日团购' },
    { key: 'limit' as const, label: '限时优惠' },
  ];

  return (
    <div className="space-y-2 pt-1">
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">营销活动</div>
        <div className="space-y-1.5">
          {items.map(item => (
            <div key={item.key} className="flex items-center justify-between py-1">
              <span className="text-[10px] text-gray-600">{item.label}</span>
              <button
                onClick={() => handleToggle(item.key, item.label)}
                className={`relative w-10 h-5 rounded-full transition-colors ${
                  scenarios[item.key] ? 'bg-black' : 'bg-gray-200'
                }`}
              >
                <div className={`absolute top-0.5 w-4 h-4 rounded-full shadow transition-all ${
                  scenarios[item.key] ? 'bg-[#CCFF00] left-[22px]' : 'bg-white left-0.5'
                }`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DrawerSectionPublish({ product, getMissingItems }: { product: ListingProduct; getMissingItems: () => string[] }) {
  const missing = getMissingItems();
  const canPublish = missing.length === 0;
  const [publishMode, setPublishMode] = useState<'immediate' | 'scheduled'>('immediate');
  const [notifyEnabled, setNotifyEnabled] = useState(true);

  const handlePublishModeChange = (mode: 'immediate' | 'scheduled') => {
    setPublishMode(mode);
    toast.success(mode === 'immediate' ? '已选择立即发布' : '已切换为定时发布');
  };

  const handleNotifyToggle = () => {
    setNotifyEnabled(!notifyEnabled);
    toast.success(!notifyEnabled ? '已开启推送通知' : '已关闭推送通知');
  };

  return (
    <div className="space-y-2 pt-1">
      {/* 发布前校验 */}
      {!canPublish && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-2.5">
          <div className="flex items-center gap-1.5 mb-1.5">
            <AlertCircle className="w-3 h-3 text-red-600" />
            <div className="text-[10px] font-bold text-red-700">发布前检查</div>
          </div>
          <div className="text-[10px] text-red-600 leading-relaxed">
            缺少以下必填项：
            <div className="mt-1 space-y-0.5">
              {missing.map(item => (
                <div key={item} className="flex items-center gap-1">
                  <XCircle className="w-2.5 h-2.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {canPublish && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-2.5">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-green-600" />
            <div className="text-[10px] font-bold text-green-700">✓ 配置完成，可以发布</div>
          </div>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">发布方式</div>
        <div className="flex gap-2">
          <button
            onClick={() => handlePublishModeChange('immediate')}
            className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
              publishMode === 'immediate'
                ? 'bg-black text-[#CCFF00] border-black'
                : 'bg-white text-gray-600 border-gray-200 hover:border-black'
            }`}
          >
            立即发布
          </button>
          <button
            onClick={() => handlePublishModeChange('scheduled')}
            className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${
              publishMode === 'scheduled'
                ? 'bg-black text-[#CCFF00] border-black'
                : 'bg-white text-gray-600 border-gray-200 hover:border-black'
            }`}
          >
            定时发布
          </button>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-1.5">推送通知</div>
        <div className="flex items-center justify-between">
          <div className="text-[10px] text-gray-500">发布后推送给关注用户</div>
          <button
            onClick={handleNotifyToggle}
            className={`relative w-10 h-5 rounded-full transition-colors ${
              notifyEnabled ? 'bg-black' : 'bg-gray-200'
            }`}
          >
            <div className={`absolute top-0.5 w-4 h-4 rounded-full shadow transition-all ${
              notifyEnabled ? 'bg-[#CCFF00] left-[22px]' : 'bg-white left-0.5'
            }`} />
          </button>
        </div>
      </div>
    </div>
  );
}

function DrawerSectionAuth({ product }: { product: ListingProduct }) {
  const authStatusConfig: Record<string, { label: string; color: string }> = {
    completed: { label: "✓ 授权完整", color: "bg-green-50 text-green-700 border-green-200" },
    pending: { label: "⏳ 待补授权", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
    "in-review": { label: "🔍 人工确认中", color: "bg-blue-50 text-blue-700 border-blue-200" },
    required: { label: "⚠️ 缺少授权", color: "bg-red-50 text-red-700 border-red-200" },
  };
  const status = authStatusConfig[product.authStatus] || authStatusConfig.required;

  return (
    <div className="space-y-2 pt-1">
      <div className={`px-3 py-2 rounded-lg text-[11px] font-medium border ${status.color}`}>
        可售授权：{status.label}
      </div>

      {/* 品牌授权信息 */}
      <div className="bg-white border border-gray-200 rounded-lg p-2.5">
        <div className="text-[10px] font-bold text-gray-700 mb-2">品牌授权</div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-500">授权主体</span>
            <span className="text-[11px] font-black text-gray-900">品牌官方授权</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-500">授权证明</span>
            <span className="text-[11px] font-bold text-green-600">✓ 已上传</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-500">授权有效期</span>
            <span className="text-[11px] font-black text-gray-900">2026-12-31</span>
          </div>
        </div>
      </div>

      {/* 可售范围 */}
      <div className="bg-white border border-gray-200 rounded-lg p-2.5 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-500">可售渠道</span>
          <span className="text-[11px] font-black text-gray-900">全渠道</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-500">可售区域</span>
          <span className="text-[11px] font-black text-gray-900">全国</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-500">商品可售结论</span>
          <span className="text-[11px] font-bold text-green-600">✓ 可售</span>
        </div>
      </div>

      {product.authStatus !== "completed" && (
        <button onClick={() => toast.info("可售授权未完成，请补充授权资料")}
          className="w-full h-9 bg-purple-500 text-white rounded-lg text-[11px] font-bold hover:bg-purple-600 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5">
          <Award className="w-3.5 h-3.5" />补充授权资料
        </button>
      )}
    </div>
  );
}


// ==================== 筛选弹层 ====================
function FilterDrawer({ open, onClose, initialFilters, onApply }: {
  open: boolean;
  onClose: () => void;
  initialFilters: { productType: string[]; source: string[]; authStatus: string[] };
  onApply: (filters: { productType: string[]; source: string[]; authStatus: string[] }) => void;
}) {
  const [productType, setProductType] = useState<string[]>(initialFilters.productType);
  const [source, setSource] = useState<string[]>(initialFilters.source);
  const [authStatus, setAuthStatus] = useState<string[]>(initialFilters.authStatus);

  useEffect(() => {
    setProductType(initialFilters.productType);
    setSource(initialFilters.source);
    setAuthStatus(initialFilters.authStatus);
  }, [initialFilters]);

  const types = [
    { value: "normal", label: "📦 普通" },
    { value: "cross-border", label: "🌏 跨境" },
    { value: "medicine", label: "💊 药品" },
    { value: "virtual", label: "🔮 虚拟" },
    { value: "local-life", label: "🏪 本地" },
    { value: "knowledge", label: "📚 知识" },
    { value: "cps", label: "💰 CPS" },
  ];

  const sources = [
    { value: "purchased", label: "库存现货" },
    { value: "wishlist", label: "代销选品" },
    { value: "combo", label: "套餐商品" },
  ];

  const authStatuses = [
    { value: "completed", label: "已授权" },
    { value: "pending", label: "待授权" },
    { value: "required", label: "需授权" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-[100] flex items-end" onClick={onClose}>
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
            className="w-full bg-white rounded-t-[24px] max-h-[80vh] overflow-y-auto">
            
            <div className="sticky top-0 bg-white border-b border-gray-100 px-3 py-2 flex items-center justify-between rounded-t-[24px]">
              <span className="text-[14px] font-black">筛选条件</span>
              <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 space-y-3">
              {/* 商品类型 */}
              <div>
                <div className="text-[12px] font-bold text-gray-900 mb-1.5">商品类型</div>
                <div className="flex flex-wrap gap-2">
                  {types.map(t => {
                    const selected = productType.includes(t.value);
                    return (
                      <button key={t.value}
                        onClick={() => setProductType(prev => selected ? prev.filter(v => v !== t.value) : [...prev, t.value])}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                          selected ? "bg-black text-[#CCFF00] border-black" : "bg-white text-gray-600 border-gray-200"
                        }`}>
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 来源 */}
              <div>
                <div className="text-[12px] font-bold text-gray-900 mb-1.5">商品来源</div>
                <div className="flex flex-wrap gap-2">
                  {sources.map(s => {
                    const selected = source.includes(s.value);
                    return (
                      <button key={s.value}
                        onClick={() => setSource(prev => selected ? prev.filter(v => v !== s.value) : [...prev, s.value])}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                          selected ? "bg-black text-[#CCFF00] border-black" : "bg-white text-gray-600 border-gray-200"
                        }`}>
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 授权状态 */}
              <div>
                <div className="text-[12px] font-bold text-gray-900 mb-1.5">授权状态</div>
                <div className="flex flex-wrap gap-2">
                  {authStatuses.map(a => {
                    const selected = authStatus.includes(a.value);
                    return (
                      <button key={a.value}
                        onClick={() => setAuthStatus(prev => selected ? prev.filter(v => v !== a.value) : [...prev, a.value])}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                          selected ? "bg-black text-[#CCFF00] border-black" : "bg-white text-gray-600 border-gray-200"
                        }`}>
                        {a.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2 pt-1">
                <button onClick={() => {
                  setProductType([]);
                  setSource([]);
                  setAuthStatus([]);
                  onApply({ productType: [], source: [], authStatus: [] });
                  toast.success("筛选已重置");
                  onClose();
                }}
                  className="flex-1 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px] font-bold">
                  重置
                </button>
                <button onClick={() => {
                  onApply({ productType, source, authStatus });
                  toast.success("筛选已应用");
                  onClose();
                }}
                  className="flex-1 h-10 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black hover:bg-gray-800">
                  应用筛选
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==================== 排序弹层 ====================
function SortDrawer({ open, onClose, initialSort, onApply }: {
  open: boolean;
  onClose: () => void;
  initialSort: string;
  onApply: (sortBy: string) => void;
}) {
  const [sortBy, setSortBy] = useState(initialSort);

  useEffect(() => {
    setSortBy(initialSort);
  }, [initialSort]);

  const options = [
    { value: "default", label: "默认排序", desc: "按添加时间" },
    { value: "profit-desc", label: "收益从高到低", desc: "按预计收益排序" },
    { value: "progress-asc", label: "完成度从低到高", desc: "优先处理未完成" },
    { value: "price-asc", label: "价格从低到高", desc: "按建议售价" },
    { value: "price-desc", label: "价格从高到低", desc: "按建议售价" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-[100] flex items-end" onClick={onClose}>
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
            className="w-full bg-white rounded-t-[24px]">
            
            <div className="px-3 py-2 border-b border-gray-100 flex items-center justify-between">
              <span className="text-[14px] font-black">排序方式</span>
              <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 space-y-2">
              {options.map(opt => (
                <button key={opt.value}
                  onClick={() => {
                    setSortBy(opt.value);
                    onApply(opt.value);
                    toast.success(`已切换到：${opt.label}`);
                    onClose();
                  }}
                  className={`w-full p-2 rounded-xl border text-left transition-colors ${
                    sortBy === opt.value ? "bg-black text-[#CCFF00] border-black" : "bg-white border-gray-200 hover:border-gray-300"
                  }`}>
                  <div className={`text-[12px] font-bold ${sortBy === opt.value ? "text-[#CCFF00]" : "text-gray-900"}`}>
                    {opt.label}
                  </div>
                  <div className={`text-[10px] mt-0.5 ${sortBy === opt.value ? "text-[#CCFF00]/70" : "text-gray-400"}`}>
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==================== 组合套餐弹窗 ====================
function ComboModal({
  open,
  combo,
  onClose,
  onSave,
  isLoading,
  availableProducts,
}: {
  open: boolean;
  combo: ComboProduct | null;
  onClose: () => void;
  onSave: (data: Partial<ComboProduct>) => void;
  isLoading: boolean;
  availableProducts: ListingProduct[];
}) {
  const [name, setName] = useState(combo?.name || "");
  const [comboType, setComboType] = useState<ComboProduct["type"]>(combo?.type || "combo");
  const [comboPrice, setComboPrice] = useState(String(combo?.comboPrice || ""));
  const [expectedProfit, setExpectedProfit] = useState(String(combo?.expectedProfit || "50"));
  const [thresholdAmount, setThresholdAmount] = useState("299");

  // 商品选择相关状态
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProducts, setSelectedProducts] = useState<{ product: ListingProduct; quantity: number; isMain?: boolean }[]>([]);
  const [showProductSelector, setShowProductSelector] = useState(false);

  // 初始化：编辑模式下恢复已选商品
  useEffect(() => {
    if (combo && combo.subProducts && combo.subProducts.length > 0) {
      const restored = combo.subProducts.map(sub => {
        const product = availableProducts.find(p => p.id === sub.id);
        return product ? { product, quantity: sub.quantity } : null;
      }).filter(Boolean) as { product: ListingProduct; quantity: number }[];
      setSelectedProducts(restored);
    } else {
      setSelectedProducts([]);
    }
  }, [combo, availableProducts]);

  // 搜索过滤商品
  const filteredProducts = useMemo(() => {
    return availableProducts.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [availableProducts, searchTerm]);

  // 自动计算原价
  const calculatedOriginalPrice = useMemo(() => {
    return selectedProducts.reduce((sum, item) => {
      const price = item.product.pricing.suggestedRetail || item.product.pricing.wholesalePrice || 0;
      return sum + (price * item.quantity);
    }, 0);
  }, [selectedProducts]);

  // 添加商品
  const handleAddProduct = (product: ListingProduct) => {
    const existing = selectedProducts.find(item => item.product.id === product.id);
    if (!existing) {
      setSelectedProducts([...selectedProducts, { product, quantity: 1 }]);
    }
  };

  // 移除商品
  const handleRemoveProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(item => item.product.id !== productId));
  };

  // 更新数量
  const handleUpdateQuantity = (productId: string, delta: number) => {
    setSelectedProducts(selectedProducts.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // 标记为主商品（赠品包）
  const handleToggleMain = (productId: string) => {
    setSelectedProducts(selectedProducts.map(item => ({
      ...item,
      isMain: item.product.id === productId,
    })));
  };

  // 保存
  const handleSave = () => {
    const data: Partial<ComboProduct> = {
      name,
      type: comboType,
      originalPrice: calculatedOriginalPrice,
      comboPrice: parseFloat(comboPrice || "0"),
      expectedProfit: parseFloat(expectedProfit || "0"),
      subProducts: selectedProducts.map(item => ({
        id: item.product.id,
        image: item.product.image,
        quantity: item.quantity,
      })),
      coverImage: selectedProducts[0]?.product.image || UNSPLASH_IDS[0],
      supplyMethods: ['批发', '一件代发'],
      paymentChannels: ['官方代收'],
    };
    onSave(data);
  };

  const types: { value: ComboProduct["type"]; label: string }[] = [
    { value: "combo", label: "组合装" },
    { value: "threshold", label: "满减包" },
    { value: "gift", label: "赠品包" },
    { value: "member", label: "会员专享" },
    { value: "activity", label: "活动套餐" },
    { value: "virtual", label: "虚拟卡券" },
  ];

  const isProductSelected = (productId: string) => {
    return selectedProducts.some(item => item.product.id === productId);
  };

  const canSave = name && comboPrice && selectedProducts.length >= (comboType === "combo" ? 2 : 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/55 backdrop-blur-[1px] z-[100] flex items-end" onClick={onClose}>
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-t-[28px] w-full max-h-[90vh] overflow-hidden flex flex-col shadow-[0_-18px_48px_rgba(0,0,0,0.22)]">

            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-3 rounded-t-[28px] z-10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[18px] font-black text-gray-950 leading-tight">{combo ? "编辑组合商品" : "新建组合商品"}</div>
                  <div className="text-[10px] text-gray-400 font-bold mt-0.5">从上架商品池选择商品，配置套餐价格和发布规则</div>
                </div>
                <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: "已选商品", value: `${selectedProducts.length}` },
                  { label: "原价合计", value: `¥${calculatedOriginalPrice.toFixed(0)}` },
                  { label: "套餐类型", value: types.find(t => t.value === comboType)?.label || "组合" },
                ].map(item => (
                  <div key={item.label} className="rounded-xl bg-gray-50 border border-gray-100 px-2 py-1.5">
                    <div className="text-[8px] text-gray-400 font-bold">{item.label}</div>
                    <div className="text-[12px] font-black text-gray-900 truncate">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="overflow-y-auto flex-1 p-3 space-y-3 bg-[#F5F7F9]">
              {/* 套餐名称 */}
              <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                <label className="text-[11px] text-gray-500 font-medium block mb-1">套餐名称</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="例如：新人入门礼包"
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-[12px] focus:outline-none focus:border-black" />
              </div>

              {/* 套餐类型 */}
              <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                <label className="text-[11px] text-gray-500 font-medium block mb-1">套餐类型</label>
                <div className="grid grid-cols-3 gap-2">
                  {types.map(t => (
                    <button key={t.value}
                      onClick={() => setComboType(t.value)}
                      className={`py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                        comboType === t.value ? "bg-black text-[#CCFF00] border-black" : "bg-white text-gray-600 border-gray-200"
                      }`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 满减包：金额门槛 */}
              {comboType === "threshold" && (
                <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                  <label className="text-[11px] text-gray-500 font-medium block mb-1">满减门槛金额 (元)</label>
                  <input type="number" value={thresholdAmount} onChange={e => setThresholdAmount(e.target.value)}
                    placeholder="例如：299"
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-[12px] focus:outline-none focus:border-black" />
                </div>
              )}

              {/* 选择商品 */}
              <div className="border border-gray-100 rounded-2xl p-3 bg-white shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] text-gray-700 font-bold">选择商品</label>
                  <button
                    onClick={() => setShowProductSelector(!showProductSelector)}
                    className="text-[10px] font-bold text-black hover:text-[#CCFF00] transition-colors">
                    {showProductSelector ? "收起" : "展开选品池"}
                  </button>
                </div>

                {/* 搜索 */}
                {showProductSelector && (
                  <div className="mb-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        placeholder="搜索商品名称或供应商"
                        className="w-full pl-8 pr-3 py-1.5 border border-gray-200 rounded-lg text-[11px] focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                )}

                {/* 商品池 */}
                {showProductSelector && (
                  <div className="max-h-64 overflow-y-auto space-y-1.5 mb-3">
                    {filteredProducts.slice(0, 20).map(product => {
                      const selected = isProductSelected(product.id);
                      const price = product.pricing.suggestedRetail || product.pricing.wholesalePrice || 0;
                      const profit = product.pricing.expectedProfit || 0;
                      const stockLabel = product.inventory.stock ? `库存${product.inventory.stock}` : product.inventory.dropship ? "代发" : "无货";

                      return (
                        <div key={product.id}
                          className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
                            selected ? "bg-black/5 border-black" : "bg-white border-gray-200 hover:border-gray-300"
                          }`}>
                          <img src={product.image}
                            className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-[11px] font-bold text-gray-900 truncate">{product.name}</div>
                            <div className="text-[9px] text-gray-500">{product.supplier}</div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] font-bold text-black">售价¥{price}</span>
                              <span className="text-[9px] text-green-600">收益¥{profit}</span>
                              <span className="text-[8px] text-gray-400">{stockLabel}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => selected ? handleRemoveProduct(product.id) : handleAddProduct(product)}
                            className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-colors flex-shrink-0 ${
                              selected ? "bg-gray-200 text-gray-600" : "bg-black text-[#CCFF00] hover:bg-gray-800"
                            }`}>
                            {selected ? "已选" : "添加"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 已选商品 */}
                <div>
                  <div className="text-[10px] text-gray-600 font-bold mb-1.5">
                    已选商品 ({selectedProducts.length})
                    {comboType === "combo" && selectedProducts.length < 2 && (
                      <span className="ml-1 text-amber-600">（组合装至少需要2个商品）</span>
                    )}
                  </div>
                  {selectedProducts.length === 0 ? (
                    <div className="text-center py-4 text-[10px] text-gray-400">
                      请从上方商品池选择商品
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {selectedProducts.map((item, idx) => {
                        const price = item.product.pricing.suggestedRetail || item.product.pricing.wholesalePrice || 0;
                        return (
                          <div key={item.product.id}
                            className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200">
                            <img src={item.product.image}
                              className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-[10px] font-bold text-gray-900 truncate">{item.product.name}</div>
                              <div className="text-[9px] text-gray-500">单价 ¥{price}</div>
                            </div>
                            {comboType === "gift" && (
                              <button
                                onClick={() => handleToggleMain(item.product.id)}
                                className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                  item.isMain ? "bg-[#CCFF00] text-black" : "bg-gray-100 text-gray-500"
                                }`}>
                                {item.isMain ? "主商品" : "赠品"}
                              </button>
                            )}
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleUpdateQuantity(item.product.id, -1)}
                                className="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold">
                                -
                              </button>
                              <span className="w-8 text-center text-[11px] font-bold">{item.quantity}</span>
                              <button
                                onClick={() => handleUpdateQuantity(item.product.id, 1)}
                                className="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold">
                                +
                              </button>
                            </div>
                            <button
                              onClick={() => handleRemoveProduct(item.product.id)}
                              className="w-6 h-6 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* 价格设置 */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                <div>
                  <label className="text-[11px] text-gray-500 font-medium block mb-1">
                    原价合计 (元)
                    <span className="ml-1 text-[9px] text-amber-600">自动计算</span>
                  </label>
                  <div className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-[12px] font-bold bg-gray-50 text-gray-600">
                    ¥{calculatedOriginalPrice.toFixed(2)}
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-gray-500 font-medium block mb-1">套餐售价 (元)</label>
                  <input type="number" value={comboPrice} onChange={e => setComboPrice(e.target.value)}
                    placeholder="优惠后价格"
                    className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-[12px] focus:outline-none focus:border-black" />
                </div>
              </div>

              {/* 预计收益 */}
              <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                <label className="text-[11px] text-gray-500 font-medium block mb-1">预计收益 (元)</label>
                <input type="number" value={expectedProfit} onChange={e => setExpectedProfit(e.target.value)}
                  placeholder="预估收益"
                  className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-[12px] focus:outline-none focus:border-black" />
              </div>

              {/* 优惠金额显示 */}
              {calculatedOriginalPrice > 0 && parseFloat(comboPrice || "0") > 0 && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-3 border border-green-100 shadow-sm">
                  <div className="text-[10px] text-green-700 mb-0.5">优惠金额</div>
                  <div className="text-[20px] font-black text-green-900">
                    ¥{(calculatedOriginalPrice - parseFloat(comboPrice || "0")).toFixed(2)}
                  </div>
                  <div className="text-[9px] text-green-600 mt-0.5">
                    用户节省 {Math.round((1 - parseFloat(comboPrice || "1") / calculatedOriginalPrice) * 100)}%
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 p-3 bg-white">
              {!canSave && (
                <div className="mb-2 text-center text-[10px] text-amber-600 font-bold">
                  {!name && "请填写套餐名称"}
                  {name && !comboPrice && "请填写套餐售价"}
                  {name && comboPrice && selectedProducts.length === 0 && "请先选择套餐商品"}
                  {name && comboPrice && comboType === "combo" && selectedProducts.length < 2 && "组合装至少需要2个商品"}
                </div>
              )}
              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  disabled={isLoading}
                  className="flex-1 h-11 rounded-2xl bg-gray-100 text-gray-700 text-[12px] font-black disabled:opacity-50">
                  取消
                </button>
                <button
                  onClick={handleSave}
                  disabled={isLoading || !canSave}
                  className="flex-[1.4] h-11 rounded-2xl bg-black text-[#CCFF00] text-[12px] font-black flex items-center justify-center gap-1 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_8px_22px_rgba(0,0,0,0.18)]">
                  {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {isLoading ? "保存中..." : "保存套餐"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==================== 分享面板 ====================
function SharePanel({ type, item, onClose }: { type: "product" | "combo"; item: any; onClose: () => void }) {
  const shareUrl = `https://platform.example.com/share/${type}/${item.id}`;
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px] z-[100] flex items-end" onClick={onClose}>
        <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          className="w-full bg-white rounded-t-[28px] shadow-[0_-18px_48px_rgba(0,0,0,0.22)] overflow-hidden">
          
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <div>
              <div className="text-[18px] font-black text-gray-950 leading-tight">分享{type === "product" ? "商品" : "组合"}</div>
              <div className="text-[10px] text-gray-400 font-bold mt-0.5">生成分享链接、海报和渠道素材</div>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="p-3 space-y-3 bg-[#F5F7F9]">
            {/* 预览卡片 */}
            <div className="bg-white rounded-2xl p-2.5 flex gap-2 border border-gray-100 shadow-sm">
              <img src={type === "product" ? item.image : item.coverImage} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-bold text-gray-900 truncate">{item.name}</div>
                {type === "combo" && (
                  <div className="text-[10px] text-gray-400 mt-0.5">
                    {item.subProducts.length}件商品
                  </div>
                )}
                <div className="text-[14px] font-black text-gray-900 mt-1">
                  ¥{type === "product" ? item.pricing.suggestedRetail : item.comboPrice}
                </div>
              </div>
            </div>

            {/* 分享链接 */}
            <div>
              <label className="text-[11px] text-gray-500 font-medium block mb-1">分享链接</label>
              <div className="flex gap-2">
                <input type="text" value={shareUrl} readOnly
                  className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-[11px] bg-gray-50" />
                <button onClick={copyLink}
                  className="px-3 h-8 rounded-lg bg-black text-[#CCFF00] text-[11px] font-black hover:bg-gray-800">
                  {copied ? "已复制" : "复制"}
                </button>
              </div>
            </div>

            {/* 分享渠道 */}
            <div>
              <div className="text-[11px] text-gray-500 font-medium mb-2">分享到</div>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { icon: "💬", label: "微信", color: "bg-green-100" },
                  { icon: "📱", label: "朋友圈", color: "bg-blue-100" },
                  { icon: "🔗", label: "复制链接", color: "bg-gray-100" },
                  { icon: "📸", label: "生成海报", color: "bg-purple-100" },
                ].map(ch => (
                  <button key={ch.label} onClick={() => { toast.success(`已分享到${ch.label}`); onClose(); }}
                    className={`${ch.color} rounded-xl p-3 flex flex-col items-center gap-1`}>
                    <div className="text-[20px]">{ch.icon}</div>
                    <div className="text-[9px] font-bold text-gray-700">{ch.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}


// ==================== 数据详情弹层 ====================
function DataDrawer({ product, onClose }: { product: ListingProduct; onClose: () => void }) {
  const weekData = [
    { day: "周一", sales: 12, revenue: 2400 },
    { day: "周二", sales: 19, revenue: 3800 },
    { day: "周三", sales: 15, revenue: 3000 },
    { day: "周四", sales: 22, revenue: 4400 },
    { day: "周五", sales: 18, revenue: 3600 },
    { day: "周六", sales: 25, revenue: 5000 },
    { day: "周日", sales: 20, revenue: 4000 },
  ];

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px] z-[100] flex items-end" onClick={onClose}>
        <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          className="w-full bg-white rounded-t-[28px] max-h-[82vh] overflow-hidden flex flex-col shadow-[0_-18px_48px_rgba(0,0,0,0.22)]">
          
          <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between rounded-t-[28px] shrink-0">
            <div>
              <div className="text-[18px] font-black text-gray-950 leading-tight">数据详情</div>
              <div className="text-[10px] text-gray-400 font-bold mt-0.5">销售、分享与转化表现</div>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="p-3 space-y-3 bg-[#F5F7F9] overflow-y-auto">
            {/* 商品信息 */}
            <div className="flex gap-2 rounded-2xl bg-white border border-gray-100 p-2.5 shadow-sm">
              <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-bold text-gray-900">{product.name}</div>
              </div>
            </div>

            {/* 关键指标 */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "总销量", value: product.salesData?.totalSales || 0, unit: "件" },
                { label: "月销量", value: product.salesData?.monthlySales || 0, unit: "件" },
                { label: "分享次数", value: product.salesData?.shareCount || 0, unit: "次" },
                { label: "转化率", value: product.salesData?.conversionRate || 0, unit: "%" },
              ].map(kpi => (
                <div key={kpi.label} className="bg-white rounded-2xl p-2 text-center border border-gray-100 shadow-sm">
                  <div className="text-[16px] font-black text-gray-900">{kpi.value}{kpi.unit}</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">{kpi.label}</div>
                </div>
              ))}
            </div>

            {/* 趋势图 */}
            <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
              <div className="text-[11px] font-bold text-gray-900 mb-1.5">近7天销量趋势</div>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={weekData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                  <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis key="xaxis" dataKey="day" tick={{ fontSize: 9, fill: "#aaa" }} tickLine={false} axisLine={false} />
                  <YAxis key="yaxis" tick={{ fontSize: 9, fill: "#aaa" }} tickLine={false} axisLine={false} width={25} />
                  <Tooltip
                    key="tooltip"
                    contentStyle={{ fontSize: 10, padding: "4px 8px", borderRadius: "6px", border: "1px solid #e5e7eb" }}
                    formatter={(value: number, name: string) => [value, name === "sales" ? "销量" : "收入"]}
                  />
                  <Line key="sales-line" type="monotone" dataKey="sales" stroke="#000" strokeWidth={2}
                    dot={{ fill: "#CCFF00", stroke: "#000", strokeWidth: 2, r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================== 订单列表弹层 ====================
function OrdersDrawer({ product, onClose }: { product: ListingProduct; onClose: () => void }) {
  const mockOrders = [
    { id: "ORD-001", buyer: "D1-张总", qty: 50, amount: 4500, status: "completed", date: "05/20 14:23" },
    { id: "ORD-002", buyer: "D2-李经理", qty: 20, amount: 1800, status: "shipping", date: "05/21 09:15" },
    { id: "ORD-003", buyer: "D3-王店长", qty: 10, amount: 900, status: "pending", date: "05/22 16:47" },
    { id: "ORD-004", buyer: "D4-赵总", qty: 5, amount: 450, status: "completed", date: "05/23 11:30" },
  ];

  const statusConfig: Record<string, { label: string; color: string }> = {
    completed: { label: "已完成", color: "bg-green-100 text-green-700" },
    shipping: { label: "配送中", color: "bg-blue-100 text-blue-700" },
    pending: { label: "待发货", color: "bg-yellow-100 text-yellow-700" },
  };

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px] z-[100] flex items-end" onClick={onClose}>
        <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          className="w-full bg-white rounded-t-[28px] max-h-[82vh] overflow-hidden flex flex-col shadow-[0_-18px_48px_rgba(0,0,0,0.22)]">
          
          <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between rounded-t-[28px] shrink-0">
            <div>
              <div className="text-[18px] font-black text-gray-950 leading-tight">履约订单</div>
              <div className="text-[10px] text-gray-400 font-bold mt-0.5">查看采购、发货和渠道商履约状态</div>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          <div className="p-3 space-y-2 bg-[#F5F7F9] overflow-y-auto">
            {mockOrders.map(order => {
              const status = statusConfig[order.status];
              return (
                <div key={order.id} className="bg-white border border-gray-100 rounded-2xl p-2.5 shadow-sm">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="text-[11px] font-bold text-gray-900">{order.id}</div>
                    <span className={`px-1.5 py-0.5 rounded-[3px] text-[9px] font-bold ${status.color}`}>
                      {status.label}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-gray-500">购买方</span>
                      <span className="font-bold text-gray-900">{order.buyer}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-gray-500">数量</span>
                      <span className="font-bold text-gray-900">{order.qty} 件</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-gray-500">金额</span>
                      <span className="font-black text-gray-900 text-[12px]">¥{order.amount}</span>
                    </div>
                    <div className="flex items-center justify-between text-[9px]">
                      <span className="text-gray-400">下单时间</span>
                      <span className="text-gray-400">{order.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================== 补货弹窗 ====================
function RestockModal({ product, onClose, onSave }: { product: ListingProduct; onClose: () => void; onSave: (qty: number) => void }) {
  const [qty, setQty] = useState("");
  const currentStock = product.inventory.stock || 0;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={onClose}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-[24px] w-full max-w-sm">
            
            <div className="px-3 py-2 border-b border-gray-100 flex items-center justify-between">
              <span className="text-[14px] font-black">补货</span>
              <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 space-y-3">
              {/* 商品信息 */}
              <div className="flex gap-2">
                <img src={product.image} alt={product.name} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold text-gray-900 truncate">{product.name}</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">当前库存：{currentStock} 件</div>
                </div>
              </div>

              {/* 补货数量 */}
              <div>
                <label className="text-[11px] text-gray-500 font-medium block mb-1">补货数量</label>
                <input type="number" value={qty} onChange={e => setQty(e.target.value)}
                  placeholder="请输入补货数量"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-[14px] font-bold focus:outline-none focus:border-black" />
              </div>

              {/* 预计库存 */}
              <div className="bg-blue-50 rounded-xl p-2 border border-blue-100">
                <div className="text-[10px] text-blue-700 mb-0.5">补货后库存</div>
                <div className="text-[20px] font-black text-blue-900">
                  {currentStock + (parseInt(qty) || 0)} 件
                </div>
              </div>

              <div className="flex gap-2">
                <button onClick={onClose}
                  className="flex-1 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px] font-bold">
                  取消
                </button>
                <button onClick={() => onSave(parseInt(qty) || 0)}
                  disabled={!qty || parseInt(qty) <= 0}
                  className="flex-1 h-10 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black hover:bg-gray-800 disabled:opacity-50">
                  确认补货
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
    </AnimatePresence>
  );
}

// ==================== 默认配置发布向导 ====================
function QuickWizardModal({
  product,
  onClose,
  onComplete,
  isLoading,
}: {
  product: ListingProduct;
  onClose: () => void;
  onComplete: () => void;
  isLoading: boolean;
}) {
  const [step, setStep] = useState(1);
  const [price, setPrice] = useState(String(product.pricing.suggestedRetail || ""));
  const [stock, setStock] = useState("100");

  const steps = [
    { num: 1, label: "设置售价" },
    { num: 2, label: "设置库存" },
    { num: 3, label: "确认发布" },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
        onClick={onClose}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-[24px] w-full max-w-md">

          {/* Header */}
          <div className="px-3 py-2 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#CCFF00] bg-black rounded p-0.5" />
              <span className="text-[14px] font-black">默认配置发布</span>
            </div>
            <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="px-3 pt-3 pb-2">
            <div className="flex items-center justify-between">
              {steps.map((s, idx) => (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-black ${
                      step >= s.num ? "bg-black text-[#CCFF00]" : "bg-gray-200 text-gray-400"
                    }`}>
                      {s.num}
                    </div>
                    <span className={`text-[9px] mt-1 font-medium ${step >= s.num ? "text-black" : "text-gray-400"}`}>
                      {s.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${step > s.num ? "bg-black" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-3 space-y-3">
            {/* Product Info */}
            <div className="flex gap-2 pb-2 border-b border-gray-100">
              <img src={product.image} alt={product.name} className="w-14 h-14 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold text-gray-900 truncate">{product.name}</div>
              </div>
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-2">
                  <div>
                    <label className="text-[11px] text-gray-500 font-medium block mb-1">零售价格</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] font-bold text-gray-400">¥</span>
                      <input
                        type="number"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        placeholder="请输入售价"
                        className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg text-[14px] font-bold focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-2 border border-blue-100">
                    <div className="text-[9px] text-blue-600 mb-0.5">建议售价</div>
                    <div className="text-[16px] font-black text-blue-900">¥{product.pricing.suggestedRetail}</div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-2">
                  <div>
                    <label className="text-[11px] text-gray-500 font-medium block mb-1">初始库存</label>
                    <input
                      type="number"
                      value={stock}
                      onChange={e => setStock(e.target.value)}
                      placeholder="请输入库存数量"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-[14px] font-bold focus:outline-none focus:border-black"
                    />
                  </div>
                  <div className="bg-green-50 rounded-xl p-2 border border-green-100">
                    <div className="text-[9px] text-green-600 mb-0.5">当前设置</div>
                    <div className="text-[16px] font-black text-green-900">{stock || 0} 件</div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-2">
                  <div className="bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/5 rounded-xl p-3 border border-[#CCFF00]/30">
                    <div className="text-[11px] font-medium text-gray-600 mb-1.5">发布确认</div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-gray-500">售价</span>
                        <span className="text-[13px] font-black text-gray-900">¥{price || "0"}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-gray-500">库存</span>
                        <span className="text-[13px] font-black text-gray-900">{stock || "0"} 件</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-2 border border-yellow-100">
                    <div className="text-[9px] text-yellow-700 leading-relaxed">
                      确认后商品将进入可售状态，用户可以看到并购买此商品
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Buttons */}
            <div className="flex gap-2 pt-1">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  disabled={isLoading}
                  className="flex-1 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px] font-bold disabled:opacity-50">
                  上一步
                </button>
              )}
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={(step === 1 && !price) || (step === 2 && !stock)}
                  className="flex-1 h-10 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black hover:bg-gray-800 disabled:opacity-50">
                  下一步
                </button>
              ) : (
                <button
                  onClick={onComplete}
                  disabled={isLoading || !price || !stock}
                  className="flex-1 h-10 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black flex items-center justify-center gap-1 hover:bg-gray-800 disabled:opacity-50">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      发布中...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      确认发布
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================== 提交审核确认弹窗 ====================
function ResubmitModal({
  product,
  onClose,
  onConfirm,
  isLoading,
}: {
  product: ListingProduct;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}) {
  const isRejected = product.reviewStatus === "rejected";

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={onClose}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-[24px] w-full max-w-sm">
            
            <div className="p-3 text-center">
              <div className={`w-14 h-14 rounded-full ${isRejected ? "bg-red-100" : "bg-green-100"} flex items-center justify-center mx-auto mb-2`}>
                {isRejected ? (
                  <RefreshCw className="w-7 h-7 text-red-600" />
                ) : (
                  <Send className="w-7 h-7 text-green-600" />
                )}
              </div>

              <div className="text-[15px] font-black text-gray-900 mb-1">
                {isRejected ? "重新提交发布审核" : "提交发布审核"}
              </div>
              <div className="text-[11px] text-gray-500 mb-3">
                {isRejected
                  ? "商品将重新进入平台审核流程，预计1-2个工作日完成"
                  : "商品将提交平台审核，通过后进入可售状态"}
              </div>

              {/* 商品信息 */}
              <div className="bg-gray-50 rounded-xl p-2 mb-3 flex gap-2">
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-[11px] font-bold text-gray-900 truncate">{product.name}</div>
                  <div className="text-[12px] font-black text-gray-900 mt-0.5">¥{product.pricing.suggestedRetail}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  disabled={isLoading}
                  className="flex-1 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px] font-bold disabled:opacity-50">
                  取消
                </button>
                <button
                  onClick={onConfirm}
                  disabled={isLoading}
                  className={`flex-1 h-10 rounded-xl text-white text-[12px] font-black flex items-center justify-center gap-1 disabled:opacity-50 ${
                    isRejected ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"
                  }`}>
                  {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {isLoading ? "提交中..." : "确认提交"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
    </AnimatePresence>
  );
}

// ==================== 商品预览弹窗 ====================
function PreviewModal({ product, onClose }: { product: ListingProduct; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
        onClick={onClose}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-[24px] w-full max-w-md max-h-[90vh] overflow-auto">

          {/* Header */}
          <div className="px-3 py-2 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white rounded-t-[24px]">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              <span className="text-[14px] font-black">商品预览</span>
            </div>
            <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="p-3 space-y-3">
            {/* 商品图片 */}
            <div className="w-full aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            {/* 商品信息 */}
            <div>
              <h3 className="text-[16px] font-black text-gray-900 mb-1">{product.name}</h3>
            </div>

            {/* 价格 */}
            <div className="bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/5 rounded-xl p-3 border border-[#CCFF00]/30">
              <div className="text-[11px] text-gray-600 mb-0.5">零售价</div>
              <div className="text-[24px] font-black text-gray-900">¥{product.pricing.suggestedRetail}</div>
              {product.pricing.wholesalePrice && (
                <div className="text-[10px] text-gray-500 mt-0.5">
                  进货价 ¥{product.pricing.wholesalePrice} · 预计收益 ¥{product.pricing.expectedProfit}
                </div>
              )}
            </div>

            {/* 配置信息 */}
            <div className="bg-gray-50 rounded-xl p-2 space-y-1.5">
              <div className="text-[11px] font-bold text-gray-900">配置详情</div>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(product.configProgress).map(([key, value]) => {
                  const labels: Record<string, string> = {
                    pricing: "售价", supply: "履约", payment: "收款",
                    cps: "CPS", auth: "授权", shipping: "运费", details: "详情",
                  };
                  return (
                    <div key={key} className="flex items-center gap-1">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                        value ? "bg-green-500" : "bg-gray-300"
                      }`}>
                        {value && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      <span className={`text-[9px] ${value ? "text-gray-900 font-bold" : "text-gray-400"}`}>
                        {labels[key] || key}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 提示 */}
            <div className="bg-blue-50 rounded-lg p-2 border border-blue-100">
              <div className="text-[9px] text-blue-700 leading-relaxed">
                这是商品在平台上的预览效果，实际展示可能会根据平台规则调整
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full h-10 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black hover:bg-gray-800">
              关闭预览
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================== 移除确认弹窗 ====================
function RemoveConfirmModal({
  product,
  onClose,
  onConfirm,
}: {
  product: ListingProduct;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
        onClick={onClose}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-[24px] w-full max-w-sm">

          <div className="p-3 text-center">
            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-2">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <div className="text-[15px] font-black text-gray-900 mb-1">确认移除商品？</div>
            <div className="text-[11px] text-gray-500 mb-3">
              商品将从发布草稿中移除，不会进入可售状态
            </div>

            {/* 商品信息 */}
            <div className="bg-gray-50 rounded-xl p-2 mb-3 flex gap-2">
              <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
              <div className="flex-1 min-w-0 text-left">
                <div className="text-[11px] font-bold text-gray-900 truncate">{product.name}</div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px] font-bold">
                取消
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 h-10 rounded-xl bg-red-600 text-white text-[12px] font-black hover:bg-red-700">
                确认移除
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================== 发布校验弹窗 ====================
function ValidationModal({
  product,
  onClose,
  onFix,
}: {
  product: ListingProduct;
  onClose: () => void;
  onFix: () => void;
}) {
  const configLabels: Record<string, string> = {
    pricing: "售价策略", supply: "履约方式", payment: "收款渠道",
    cps: "CPS规则", auth: "可售授权", shipping: "运费规则", details: "商品详情",
  };
  const missingItems = Object.entries(product.configProgress)
    .filter(([, v]) => !v)
    .map(([k]) => ({ key: k, label: configLabels[k] || k }));
  if (product.authStatus !== "completed" && !missingItems.some(item => item.key === "auth")) {
    missingItems.push({ key: "auth", label: "可售授权" });
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
        onClick={onClose}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-[24px] w-full max-w-sm">

          <div className="p-3">
            <div className="w-14 h-14 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-2">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="text-[15px] font-black text-gray-900 mb-1 text-center">配置未完成</div>
            <div className="text-[11px] text-gray-500 mb-3 text-center">
              以下配置项尚未完成，请先完善再确认发布
            </div>

            {/* 商品信息 */}
            <div className="bg-gray-50 rounded-xl p-2 mb-2 flex gap-2">
              <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
              <div className="flex-1 min-w-0 text-left">
                <div className="text-[11px] font-bold text-gray-900 truncate">{product.name}</div>
              </div>
            </div>

            {/* 缺失项列表 */}
            <div className="bg-red-50 rounded-xl p-2 mb-3 border border-red-100">
              <div className="text-[10px] font-bold text-red-700 mb-1.5">待完成项 ({missingItems.length})</div>
              <div className="space-y-1">
                {missingItems.map((item, idx) => (
                  <div key={item.key} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-red-200 flex items-center justify-center text-[9px] font-bold text-red-700">
                      {idx + 1}
                    </div>
                    <span className="text-[10px] text-red-900 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px] font-bold">
                稍后处理
              </button>
              <button
                onClick={onFix}
                className="flex-1 h-10 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black flex items-center justify-center gap-1 hover:bg-gray-800">
                <Settings className="w-3.5 h-3.5" />
                去完善
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================== 删除组合确认弹窗 ====================
function DeleteComboConfirmModal({
  combo,
  onClose,
  onConfirm,
}: {
  combo: ComboProduct;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
        onClick={onClose}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-[24px] w-full max-w-sm">

          <div className="p-3 text-center">
            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-2">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <div className="text-[15px] font-black text-gray-900 mb-1">确认删除组合？</div>
            <div className="text-[11px] text-gray-500 mb-3">
              删除后无法恢复，请谨慎操作
            </div>

            {/* 组合信息 */}
            <div className="bg-gray-50 rounded-xl p-2 mb-3">
              <div className="flex gap-2">
                <img src={combo.coverImage} alt={combo.name} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-[11px] font-bold text-gray-900 truncate">{combo.name}</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">组合价 ¥{combo.comboPrice}</div>
                  <div className="text-[9px] text-gray-400">原价 ¥{combo.originalPrice}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px] font-bold">
                取消
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 h-10 rounded-xl bg-red-600 text-white text-[12px] font-black hover:bg-red-700">
                确认删除
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================== 规则抽屉 ====================
function RuleDrawer({
  combo,
  onClose,
}: {
  combo: ComboProduct;
  onClose: () => void;
}) {
  const typeRules: Record<ComboProduct["type"], { title: string; rules: { label: string; value: string }[] }> = {
    threshold: {
      title: "门槛礼包规则",
      rules: [
        { label: "触发条件", value: "订单满 ¥299 可领取" },
        { label: "使用限制", value: "每个用户限领 1 次" },
        { label: "有效期", value: "领取后 7 天内有效" },
        { label: "叠加规则", value: "不可与其他优惠叠加" },
        { label: "退款说明", value: "订单退款后礼包自动失效" },
      ],
    },
    gift: {
      title: "赠品包规则",
      rules: [
        { label: "赠送条件", value: "购买指定商品自动赠送" },
        { label: "赠品数量", value: "每单限赠 1 份" },
        { label: "有效期", value: "随订单一起发货" },
        { label: "退货说明", value: "主商品退货需退回赠品" },
        { label: "适用范围", value: "全国包邮（偏远除外）" },
      ],
    },
    member: {
      title: "会员专享规则",
      rules: [
        { label: "会员等级", value: "仅限 VIP2 及以上会员" },
        { label: "购买限制", value: "每月限购 3 次" },
        { label: "优惠力度", value: "比普通用户优惠 30%" },
        { label: "积分翻倍", value: "购买可获得 2 倍积分" },
        { label: "专属客服", value: "享受 1v1 专属服务" },
      ],
    },
    combo: {
      title: "组合套餐规则",
      rules: [
        { label: "组合优惠", value: "比单买节省 ¥" + combo.discount },
        { label: "库存说明", value: "以子商品最低库存为准" },
        { label: "发货方式", value: "子商品分别发货" },
        { label: "退货政策", value: "支持单个子商品退货" },
        { label: "售后服务", value: "享受原厂质保" },
      ],
    },
    activity: {
      title: "活动套装规则",
      rules: [
        { label: "活动时间", value: "2026-05-27 至 2026-06-30" },
        { label: "限购数量", value: "每人限购 5 套" },
        { label: "特价说明", value: "活动期间特价，不可退换" },
        { label: "库存有限", value: "售完即止，不补货" },
        { label: "发货时效", value: "72小时内发货" },
      ],
    },
    virtual: {
      title: "虚拟组合规则",
      rules: [
        { label: "发放方式", value: "购买后即时发放到账户" },
        { label: "使用期限", value: "自领取日起 30 天有效" },
        { label: "转赠规则", value: "支持转赠给好友" },
        { label: "退款说明", value: "未使用可全额退款" },
        { label: "客服支持", value: "7×24小时在线客服" },
      ],
    },
  };

  const ruleInfo = typeRules[combo.type] || typeRules.combo;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[100] flex items-end justify-center"
        onClick={onClose}>
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-t-[24px] w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">

          {/* Header */}
          <div className="px-3 py-2 border-b border-gray-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-blue-600" />
              <span className="text-[14px] font-black">{ruleInfo.title}</span>
            </div>
            <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {/* 组合信息卡片 */}
            <div className="bg-gradient-to-br from-[#CCFF00]/10 to-[#CCFF00]/5 rounded-xl p-2 border border-[#CCFF00]/30">
              <div className="flex gap-2">
                <img src={combo.coverImage} alt={combo.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-bold text-gray-900 truncate">{combo.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[14px] font-black text-gray-900">¥{combo.comboPrice}</span>
                    <span className="text-[11px] text-gray-400 line-through">¥{combo.originalPrice}</span>
                    <span className="text-[9px] bg-red-500 text-white px-1 py-0.5 rounded-[3px] font-bold">
                      省¥{combo.discount}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 规则列表 */}
            <div className="space-y-2">
              {ruleInfo.rules.map((rule, idx) => (
                <div key={idx} className="bg-white rounded-xl p-2 border border-gray-100">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                      <span className="text-[11px] font-black">{idx + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-bold text-gray-900 mb-0.5">{rule.label}</div>
                      <div className="text-[10px] text-gray-600">{rule.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 提示 */}
            <div className="bg-yellow-50 rounded-xl p-2 border border-yellow-100">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
                <div className="text-[10px] text-yellow-800 leading-relaxed">
                  以上规则仅供参考，实际以平台最新公告为准。如有疑问请联系客服咨询。
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-gray-100 shrink-0">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-black text-[#CCFF00] text-[12px] font-black">
              我知道了
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
