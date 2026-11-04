import { Fragment, useEffect, useState } from "react"; // force recompile v13 - 简化为2种风格：cyber+minimal
import type { MouseEvent, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Smartphone,
  Layout,
  Palette,
  Sparkles,
  Zap,
  Bot,
  ChevronRight,
  Save,
  Globe,
  Search,
  ShoppingCart,
  User,
  Menu,
  Box,
  Layers,
  FileText,
  Type,
  Image as ImageIcon,
  Grid,
  List,
  CheckCircle,
  CheckCircle2,
  Check,
  GitBranch,
  Settings,
  ArrowLeft,
  Eye,
  Monitor,
  Share2,
  MessageSquare,
  Copy,
  Phone,
  Filter,
  ChevronDown,
  Minus,
  Plus,
  RotateCcw,
  Star,
  Smile,
  Wallet,
  Brain,
  TrendingUp,
  Heart,
  ShoppingBag,
  Building,
  Briefcase,
  IdCard,
  Home,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  ArrowUpDown,
  Clock,
  AlertCircle,
  HelpCircle,
  Crown,
  Database,
  BarChart3,
  Tag,
  Package,
  ShieldCheck,
  Users,
  Award,
  Upload,
  Server,
  DollarSign,
  PieChart,
  Gift,
  Building2,
  UserCheck,
  Store,
  Target,
  Video,
  Truck,
  Calendar,
  Play,
  BookOpen,
  LayoutList,
  Pencil,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { OrderCardContent, OrderMoneySummary, OrderProductLine, type OrderMoneyItem } from "./OrderCardContent";
import { CompactListPager } from "./CompactListPager";
import { isChannelOrderOverdue } from "./channelOrderStatus.mjs";
import { BusinessRuleNote } from "./BusinessRuleNote";
import { resolvePurchaseMasterIdentity } from "./productDataGenerator";
import {
  allocateSettlementAmount,
  calculateCommission,
  evaluateChannelCommission,
  formatSettlementAmount,
  getPurchaseFinancials,
  getSupplierBillFinancialKey,
  getSupplierBillFinancials,
  getSupplierBillProductSummary as summarizeSupplierBillProducts,
  parseSettlementAmount,
} from "./settlementMath.mjs";
import { MiniMessagePage } from "./MiniMessagePage";
import { MiniSupplierInviteChain } from "./MiniSupplierInviteChain";
import { MiniProfitConfig } from "./MiniProfitConfig";
import { MiniProfitConfigWizard } from "./MiniProfitConfigWizard";
import { MiniProfitConfigWorkspace } from "./MiniProfitConfigWorkspace";
import { MiniProfitConfigAI } from "./MiniProfitConfigAI";
import { MiniCommissionDetail } from "./MiniCommissionDetail";
import { MiniSelectionPage } from "./MiniSelectionPage";
import { MiniManagedSelection } from "./MiniManagedSelection";
import { MiniTemplateSelection } from "./MiniTemplateSelection";
import { MiniProductDetail } from "./MiniProductDetail";
import { MiniCrossBorderProductDetail } from "./MiniCrossBorderProductDetail";
import { AuthApplyModal } from "./AuthApplyModal";
import { MiniSupplyChainPage } from "./MiniSupplyChainPage";
import { MiniPurchase } from "./MiniPurchase";
import { getPlatformProcurementSettlementRecords, MiniAgentPurchase } from "./MiniAgentPurchase";
import { MiniAgentWarehouse } from "./MiniAgentWarehouse";
import { CartBadgeProvider } from "./CartBadgeContext";
import { LevelProvider } from "./context/LevelContext";
import { MiniMarketingTasks } from "./MiniMarketingTasks";
import { MiniAIMarketing } from "./MiniAIMarketing";
import { MiniDailyCheckin } from "./MiniDailyCheckin";
import { MiniInviteFission } from "./MiniInviteFission";
import { AgentChannelManagement } from "./AgentChannelManagement";
import { MiniTeamTraining } from "./MiniTeamTraining";
import { MiniCommissionStats } from "./MiniCommissionStats";
import { MiniTeamData } from "./MiniTeamData";
import { MiniDataDashboard } from "./MiniDataDashboard";
import {
  MiniProductAudit,
  MiniSupplyCenter,
  MiniSupplierMgr,
  MiniSelfUpload,
  MiniSelectionManifest,
  MiniProductLibrary,
  SupplierRiskAuditView,
} from "./MiniAppPages";
import { MiniProductAuditDetail } from "./MiniProductAuditDetail";
import { MiniProjectMarket } from "./MiniProjectMarket";
import { MiniProjectDetail, ProjectMiniProgram } from "./MiniProjectDetail";
import { MiniAgentProjectMarket } from "./MiniAgentProjectMarket";
import {
  addBossGrowth,
  bossState,
  getBossInfo,
  getBossLevel,
  orderMgmtIntent,
  projectMarketData,
  setOrderMgmtIntent,
  subscribeBossState,
  type PlatformOrderPurchaseIntent,
} from "./projectData";
import { MiniWeightManagement } from "./MiniWeightManagement";
import { MiniSupplierArchiveList } from "./MiniSupplierArchiveList";
import { MiniInvitePoster } from "./MiniInvitePoster";
import { BossCustomizationPanel } from "./BossCustomizationPanel";
import { ProfilePage } from "./ProfilePage";
import { MiniFortuneStore } from "./MiniFortuneStore";
import { MiniVideoFactory } from "./MiniVideoFactory";
import MiniPlatformProductCenter from "./MiniPlatformProductCenter";
import MiniProductLineCenter from "./MiniProductLineCenter";
import { MiniPlatformSupplierManagement } from "./MiniPlatformSupplierManagement";
import MiniPlatformSupply from "./MiniPlatformSupply";
import MiniSupplierProducts from "./MiniSupplierProducts";
import MiniSupplierAnalysis from "./MiniSupplierAnalysis";
import MiniSupplierPendingOrders from "./MiniSupplierPendingOrders";
import MiniSupplierAfterSales from "./MiniSupplierAfterSales";
import MiniSupplierLogistics from "./MiniSupplierLogistics";
import {
  MiniSupplierSalesData,
  MiniSupplierPendingSettlement,
  MiniSupplierRevenueDetail,
  MiniSupplierWithdrawalApply,
} from "./MiniSupplierFinancePages";
import {
  MiniSupplierInvite,
  MiniSubSuppliers,
  MiniTeamPerformance,
  MiniCommissionIncome,
} from "./MiniSupplierTeamPages";
import MiniKnowledgeHub from "./MiniKnowledgeHub";
import MiniPlatformDashboard from "./MiniPlatformDashboard";
import { MiniChannelManagement } from "./MiniChannelManagement";
import { IconStyleButton } from "./IconStyleButton";
import {
  MiniMarketingCenter,
  MiniActivityManagement,
  MiniMarketingMaterials,
  MiniAgentManagement,
  MiniOrderProcessing,
  MiniDataAnalysis,
  MiniFinancialSettlement,
  MiniDistribution,
  MiniPlatformConfig,
  MiniOperationSettings,
  MiniAgentMode,
  MiniProductOperation,
} from "./MiniAgentPages";
import { MiniAIConfigCenter } from "./MiniAIConfigCenter";
import {
  MiniInviteSupplier,
  MiniSupplierList,
  MiniCategoryManage,
  MiniAgentCommission,
  MiniAgentCommissionConfig,
  MiniWithdrawalAudit,
  MiniFinancialReport,
  MiniProfitConfigNew,
} from "./MiniPlatformPages";
import { AgentPages } from "./AgentPages";
import { MiniPlatformBuild } from "./MiniPlatformBuild";
import {
  MiniUserManagement,
  MiniTeamStructure,
  MiniUserProfile,
  MiniMembership,
  MiniCustomerService,
} from "./MiniPlatformOperations";
import { AgentTeamPages } from "./AgentTeamPages";
import { AgentDataPages } from "./AgentDataPages";
import { MiniKnowledgePlatform } from "./MiniKnowledgePlatform";
import { MiniVideoShowcase } from "./MiniVideoShowcase";
import { MiniShopManagement } from "./MiniShopManagement";
import { MiniOrderCenter } from "./MiniOrderCenter";
import { ChannelStoresManagement } from "./ChannelStoresManagement";
import {
  MiniRoleOperationsPage,
  ROLE_OPERATION_PAGE_IDS,
  ROLE_OPERATION_PAGE_META,
} from "./MiniRoleOperationsPage";
import robotImage from "figma:asset/38cdb59eb8c4edf501d3cd927d14f3ff16aefc13.png";
import { mockProducts } from "../../data/products";

export interface AgentLevel {
  id: string;
  name: string;
  minRevenue: number;
  commissionRate: number;
  color: string;
  iconName: string; // Store icon name as string to avoid serialization issues if needed, or just use component in state (less ideal but works in React)
  roleCategory?: "company" | "agent"; // 添加角色分类
  upgradeCondition?: string; // 添加晋升条件
}

const rawSupplierOrders = [
  {
    id: "PO20260831001",
    settlementId: "S202608-001",
    supplierId: "wang",
    source: "dropship",
    orderedAt: "8/31 09:18",
    shippedAt: "8/31 15:40",
    status: "已发货",
    products: [
      {
        name: "万益蓝高纯 EPA 鱼油 60粒",
        sku: "60粒/盒 · 深海鱼油",
        quantity: "12件",
        image:
          "https://images.unsplash.com/photo-1729708273852-b63222c8b35d?w=400",
      },
      {
        name: "益生菌高端营养套装",
        sku: "30瓶/盒 · 组合装",
        quantity: "18件",
        image: mockProducts.find((p) => p.id === "SAAS001")?.image || "",
      },
      {
        name: "维生素B族复合片",
        sku: "120片/瓶 · 蓝标",
        quantity: "20件",
        image: mockProducts.find((p) => p.id === "MEDICINE001")?.image || "",
      },
    ],
    subOrders: [
      {
        orderId: "A202608310092",
        agentName: "李老板",
        recipientName: "张明",
        recipientPhone: "1380826",
        recipientCity: "杭州",
        shippingAddress: "浙江省杭州市西湖区文三路 90 号 2 幢 1203 室",
        status: "已发货",
        amount: "¥2,532",
        products: [
          {
            name: "万益蓝高纯 EPA 鱼油 60粒",
            quantity: "6件",
            amount: "¥1,200",
          },
          { name: "益生菌高端营养套装", quantity: "6件", amount: "¥1,332" },
        ],
      },
      {
        orderId: "A202608310093",
        agentName: "王经理",
        recipientName: "李娜",
        recipientPhone: "1393344",
        recipientCity: "上海",
        shippingAddress: "上海市徐汇区漕溪北路 88 号 5 幢 602 室",
        status: "部分退款",
        amount: "¥5,670",
        products: [
          {
            name: "益生菌高端营养套装",
            quantity: "6件",
            amount: "¥6,750",
            refund: "−¥1,080",
          },
        ],
      },
      {
        orderId: "A202608310094",
        agentName: "李老板",
        recipientName: "陈晨",
        recipientPhone: "1361234",
        recipientCity: "广州",
        shippingAddress: "广东省广州市天河区体育西路 101 号 8 楼 805 室",
        status: "已发货",
        amount: "¥4,380",
        products: [
          { name: "维生素B族复合片", quantity: "14件", amount: "¥4,380" },
        ],
      },
      {
        orderId: "A202608310095",
        agentName: "赵总",
        recipientName: "刘洋",
        recipientPhone: "1359876",
        recipientCity: "成都",
        shippingAddress: "四川省成都市锦江区东大街 18 号 3 栋 1602 室",
        status: "已发货",
        amount: "¥1,860",
        products: [
          {
            name: "万益蓝高纯 EPA 鱼油 60粒",
            quantity: "6件",
            amount: "¥1,860",
          },
        ],
      },
      {
        orderId: "A202608310096",
        agentName: "王经理",
        recipientName: "周婷",
        recipientPhone: "1376543",
        recipientCity: "武汉",
        shippingAddress: "湖北省武汉市武昌区中南路 66 号 2 栋 903 室",
        status: "已发货",
        amount: "¥2,100",
        products: [
          { name: "维生素B族复合片", quantity: "6件", amount: "¥900" },
          { name: "益生菌高端营养套装", quantity: "6件", amount: "¥1,200" },
        ],
      },
    ],
    subOrderCount: 5,
    totalQuantity: "50件",
    purchaseCost: "¥13,482",
    refund: "−¥0",
    freight: "+¥440",
    adjustment: "¥0",
    payable: "¥16,542",
  },
  {
    id: "PO20260830018",
    settlementId: "S202608-001",
    supplierId: "wang",
    source: "dropship",
    orderedAt: "8/30 16:23",
    shippedAt: "8/30 20:05",
    status: "部分退款",
    products: [
      {
        name: "益生菌高端营养套装",
        sku: "30瓶/盒 · 组合装",
        quantity: "18件",
        image: mockProducts.find((p) => p.id === "SAAS001")?.image || "",
      },
    ],
    subOrders: [
      {
        orderId: "A202608300156",
        agentName: "王经理",
        recipientName: "李娜",
        recipientPhone: "1393344",
        recipientCity: "上海",
        shippingAddress: "上海市徐汇区漕溪北路 88 号 5 幢 602 室",
        status: "部分退款",
        amount: "¥5,670",
        products: [
          {
            name: "益生菌高端营养套装",
            quantity: "18件",
            amount: "¥6,750",
            refund: "−¥1,080",
          },
        ],
      },
    ],
    subOrderCount: 1,
    totalQuantity: "18件",
    purchaseCost: "¥6,210",
    refund: "−¥1,080",
    freight: "+¥180",
    adjustment: "补发 ¥360",
    payable: "¥5,670",
  },
  {
    id: "PO20260829007",
    settlementId: "S202608-001",
    supplierId: "wang",
    source: "agent_stock",
    orderedAt: "8/29 11:45",
    shippedAt: "8/29 18:12",
    status: "售后调整",
    products: [
      {
        name: "维生素B族复合片",
        sku: "120片/瓶 · 蓝标",
        quantity: "20件",
        image: mockProducts.find((p) => p.id === "MEDICINE001")?.image || "",
      },
      {
        name: "全能30瓶礼盒",
        sku: "30瓶/盒 · 礼赠装",
        quantity: "22件",
        image: mockProducts.find((p) => p.id === "DEMO_006")?.image || "",
      },
    ],
    subOrders: [
      {
        orderId: "A202608290088",
        agentName: "李老板",
        recipientName: "李老板",
        recipientPhone: "1380001",
        recipientCity: "杭州",
        shippingAddress: "浙江省杭州市西湖区文三路 90 号 2 幢 1203 室",
        status: "售后调整",
        amount: "¥4,380",
        products: [
          {
            name: "维生素B族复合片",
            quantity: "20件",
            amount: "¥4,380",
            refund: "−¥380",
          },
        ],
      },
      {
        orderId: "A202608290089",
        agentName: "赵总",
        recipientName: "赵总",
        recipientPhone: "1380002",
        recipientCity: "南京",
        shippingAddress: "江苏省南京市鼓楼区中山北路 120 号 1 栋 701 室",
        status: "已发货",
        amount: "¥6,002",
        products: [
          { name: "全能30瓶礼盒", quantity: "22件", amount: "¥6,002" },
        ],
      },
    ],
    subOrderCount: 2,
    totalQuantity: "42件",
    purchaseCost: "¥10,602",
    refund: "−¥1,020",
    freight: "+¥400",
    adjustment: "物流差价 ¥400",
    payable: "¥10,382",
  },
  {
    id: "PO20260831028",
    settlementId: "S202608-002",
    supplierId: "li",
    source: "stock",
    orderedAt: "8/31 13:26",
    shippedAt: "8/31 18:00",
    status: "已发货",
    products: [
      {
        name: "智能温控保温杯",
        sku: "科技蓝 · 500ml",
        quantity: "16件",
        image: mockProducts.find((p) => p.id === "P001")?.image || "",
      },
      {
        name: "无线降噪耳机",
        sku: "曜石黑 · 标准版",
        quantity: "11件",
        image: mockProducts.find((p) => p.id === "LOCAL003")?.image || "",
      },
    ],
    subOrders: [],
    subOrderCount: 0,
    totalQuantity: "27件",
    purchaseCost: "¥4,881",
    refund: "−¥0",
    freight: "+¥360",
    adjustment: "¥0",
    payable: "¥5,241",
  },
  // 多供应商货盘案例：同一平台订单 A202608310092 的另一部分商品由李科技供应商供货。
  {
    id: "PO20260831029",
    settlementId: "S202608-002",
    supplierId: "li",
    source: "dropship",
    orderedAt: "8/31 09:18",
    shippedAt: "8/31 16:10",
    status: "已发货",
    products: [{
      name: "智能温控保温杯",
      sku: "科技蓝 · 500ml",
      quantity: "2件",
      image: mockProducts.find((p) => p.id === "P001")?.image || "",
    }],
    subOrders: [{
      orderId: "A202608310092",
      agentName: "李老板",
      recipientName: "张明",
      recipientPhone: "1380826",
      recipientCity: "杭州",
      shippingAddress: "浙江省杭州市西湖区文三路 90 号 2 幢 1203 室",
      status: "已发货",
      amount: "¥0",
      products: [{ name: "智能温控保温杯", quantity: "2件", amount: "¥0" }],
    }],
    subOrderCount: 1,
    totalQuantity: "2件",
    purchaseCost: "¥560",
    refund: "−¥0",
    freight: "+¥20",
    adjustment: "¥0",
    payable: "¥580",
  },
  {
    id: "PO20260829015",
    settlementId: "S202608-002",
    supplierId: "li",
    source: "dropship",
    orderedAt: "8/29 14:08",
    shippedAt: "8/29 19:20",
    status: "已发货",
    products: [
      {
        name: "无线降噪耳机",
        sku: "曜石黑 · 标准版",
        quantity: "33件",
        image: mockProducts.find((p) => p.id === "LOCAL003")?.image || "",
      },
    ],
    subOrders: [
      {
        orderId: "A202608290234",
        agentName: "钱姐",
        recipientName: "赵敏",
        recipientPhone: "1867788",
        recipientCity: "北京",
        shippingAddress: "北京市朝阳区建国路 88 号 6 栋 1102 室",
        status: "已发货",
        amount: "¥3,225",
        products: [
          { name: "无线降噪耳机", quantity: "11件", amount: "¥3,225" },
        ],
      },
      {
        orderId: "A202608290235",
        agentName: "钱姐",
        recipientName: "孙浩",
        recipientPhone: "1889900",
        recipientCity: "天津",
        shippingAddress: "天津市和平区南京路 189 号 3 栋 502 室",
        status: "已发货",
        amount: "¥2,880",
        products: [
          { name: "无线降噪耳机", quantity: "11件", amount: "¥2,880" },
        ],
      },
      {
        orderId: "A202608290236",
        agentName: "周老板",
        recipientName: "吴芳",
        recipientPhone: "1890011",
        recipientCity: "青岛",
        shippingAddress: "山东省青岛市市南区香港中路 68 号 2 栋 806 室",
        status: "已发货",
        amount: "¥2,580",
        products: [
          { name: "无线降噪耳机", quantity: "11件", amount: "¥2,580" },
        ],
      },
    ],
    subOrderCount: 3,
    totalQuantity: "33件",
    purchaseCost: "¥9,075",
    refund: "−¥0",
    freight: "+¥360",
    adjustment: "¥0",
    payable: "¥9,435",
  },
  {
    id: "PO20260827009",
    settlementId: "S202608-002",
    supplierId: "li",
    source: "stock",
    orderedAt: "8/27 10:52",
    shippedAt: "8/27 16:10",
    status: "已发货",
    products: [
      {
        name: "办公效率设备套装",
        sku: "基础款 · 三件套",
        quantity: "22件",
        image: mockProducts.find((p) => p.id === "BIZ001")?.image || "",
      },
    ],
    subOrders: [],
    subOrderCount: 0,
    totalQuantity: "22件",
    purchaseCost: "¥6,912",
    refund: "−¥0",
    freight: "+¥340",
    adjustment: "¥0",
    payable: "¥7,252",
  },
  {
    id: "PO20260820011",
    settlementId: "S202608-003",
    supplierId: "south",
    source: "stock",
    orderedAt: "8/20 10:15",
    shippedAt: "8/20 16:30",
    status: "已入库",
    products: [{
      name: "营养补充剂套装",
      sku: "组合装 · 已完成结算",
      quantity: "18件",
      image: mockProducts.find((product) => product.id === "MEDICINE001")?.image || "",
    }],
    subOrders: [],
    subOrderCount: 0,
    totalQuantity: "18件",
    purchaseCost: "¥12,600",
    refund: "−¥800",
    freight: "+¥300",
    adjustment: "−¥100",
    payable: "¥12,000",
  },
  {
    id: "PO20260821012",
    settlementId: "S202608-003",
    supplierId: "south",
    source: "stock",
    orderedAt: "8/21 09:40",
    shippedAt: "8/21 17:10",
    status: "已入库",
    products: [{
      name: "便利店首批货品",
      sku: "首批货品 · 已完成结算",
      quantity: "13件",
      image: mockProducts.find((product) => product.id === "BIZ002")?.image || "",
    }],
    subOrders: [],
    subOrderCount: 0,
    totalQuantity: "13件",
    purchaseCost: "¥6,600",
    refund: "¥0",
    freight: "¥0",
    adjustment: "¥0",
    payable: "¥6,600",
  },
];

const supplierUnitPricesBySettlement: Record<string, Record<string, number>> = {
  "S202608-001": {
    "万益蓝高纯 EPA 鱼油 60粒": 300,
    "益生菌高端营养套装": 650,
    "维生素B族复合片": 300,
    "全能30瓶礼盒": 236.36,
  },
  "S202608-002": {
    "智能温控保温杯": 280,
    "无线降噪耳机": 350,
    "办公效率设备套装": 500.91,
  },
  "S202608-003": {
    "营养补充剂套装": 700,
    "便利店首批货品": 507.69,
  },
};

const supplierOrders = rawSupplierOrders.map((order) => {
  const financials = getPurchaseFinancials(
    order,
    supplierUnitPricesBySettlement[order.settlementId] || {},
  );
  return {
    ...order,
    purchaseCost: formatSettlementAmount(financials.goodsAmount),
    refund: formatSettlementAmount(financials.refundAmount),
    freight: `${financials.freightAmount >= 0 ? "+" : ""}${formatSettlementAmount(financials.freightAmount)}`,
    adjustment: formatSettlementAmount(financials.adjustmentAmount),
    payable: formatSettlementAmount(financials.payableAmount),
  };
});

const supplierBillFinancials = getSupplierBillFinancials(
  rawSupplierOrders,
  supplierUnitPricesBySettlement,
);

const supplierOrderImages: Record<string, string> = {
  PO20260831001: supplierOrders[0].products[0].image,
  PO20260830018: supplierOrders[1].products[0].image,
  PO20260829007: supplierOrders[2].products[0].image,
  PO20260831028: supplierOrders[3].products[0].image,
  PO20260829015: supplierOrders[4].products[0].image,
  PO20260827009: supplierOrders[5].products[0].image,
  PO20260820011: supplierOrders[6].products[0].image,
  PO20260821012: supplierOrders[7].products[0].image,
};

const supplierNameById: Record<string, string> = {
  wang: "王大山优质供应商",
  li: "李科技电子批发中心",
  south: "华南成长供应商",
};

type SupplierOrder = (typeof supplierOrders)[number];

// 订单管理 · 复用采购单商品图源
const orderProductImageByName: Record<string, string> = Object.fromEntries(
  supplierOrders.flatMap((order) =>
    order.products.map((p) => [p.name, p.image] as const),
  ),
);

const orderQtySum = (products: { quantity: string }[]) =>
  `${products.reduce((sum, p) => sum + (parseInt(p.quantity, 10) || 0), 0)}件`;

const orderAmountSum = (items: { amount: string }[]) =>
  items.reduce(
    (sum, item) => sum + (Number(item.amount.replace(/[^0-9.-]/g, "")) || 0),
    0,
  );

const formatOrderAmount = (value: number) =>
  `¥${value.toLocaleString("zh-CN")}`;

type OrderPromotion = { name: string; discountAmount?: number };

const promotionMoneyItems = (promotions?: OrderPromotion[]): OrderMoneyItem[] => {
  const activePromotions = (promotions ?? []).filter(
    (promotion) => promotion.name.trim() || (promotion.discountAmount ?? 0) > 0,
  );
  const discountAmount = activePromotions.reduce(
    (total, promotion) => total + Math.max(0, promotion.discountAmount ?? 0),
    0,
  );
  const names = [...new Set(activePromotions.map((promotion) => promotion.name.trim()).filter(Boolean))];
  const label = names.length === 1
    ? `优惠·${names[0]}`
    : names.length > 1
      ? `优惠·${names[0]}等${names.length}项`
      : "优惠";

  return [{
    label,
    value: discountAmount > 0 ? `−${formatOrderAmount(discountAmount)}` : "¥0",
    title: names.join("、") || undefined,
  }];
};

const formatRefundOrderAmount = (amount?: number) =>
  amount == null || amount === 0
    ? "¥0"
    : `−${formatOrderAmount(Math.abs(amount))}`;

type PlatformOrderRow = {
  id: string;
  status: string;
  source: string;
  orderKind?: "channel_purchase" | "dropship";
  deliverTo?: "address" | "cloud_warehouse";
  financeRequired?: boolean;
  financeStatus?: "none" | "pending" | "confirmed" | "rejected";
  reminder?: { type: "pickup" | "order" | "ship"; at: string };
  currentHandler?: { kind: "platform" | "channel"; nodeName?: string; assignedAt?: string };
  followUps?: { at: string; kind: "reminder" | "phone" | "escalation"; target: string }[];
  agentName: string;
  projectName?: string;
  relationshipSnapshot?: Array<{
    nodeName: string;
    relation: "orderer" | "direct_referrer" | "ancestor_referrer" | "company_direct";
  }>;
  agentChain?: string[];
  recipientName: string;
  recipientPhone: string;
  recipientCity: string;
  shippingAddress?: string;
  cancellation?: { kind?: "rejected" | "cancelled"; reason: string; requestedAt: string; settlement: "待退款核对" | "待恢复云仓可提数量" };
    platformNotes?: { id: string; text: string; createdAt: string; operator: string }[];
    recipientChangeHistory?: { previous: { name: string; phone: string; city: string; address: string }; next: { name: string; phone: string; city: string; address: string }; changedAt: string; operator: string }[];
  placedAt: string;
  actionDueAt?: string;
  shippedAt?: string;
  linkedOrderId?: string;
  purchaseOrderId?: string;
  settlementId?: string;
  products: {
    name: string;
    productId?: string;
    supplierId?: string;
    quoteConfigId?: string;
    supplier?: string;
    unitPrice?: number;
    inventory?: { cloud?: number; physical?: number };
    sku?: string;
    skuLabel?: string;
    quantity: string;
    amount: string;
    refund?: string;
  }[];
  totalQuantity: string;
  amount: string;
  promotions?: OrderPromotion[];
  action: string;
  refundAmount?: number;
  shippingFee?: number;
  adjustmentAmount?: number;
  fulfillment?:
    "云仓发货" | "实体仓发货" | "采购入仓" | "延期等货";
  procurementStatus?: "not_started" | "purchasing" | "completed";
  procurementOrderIds?: string[];
  procurementArrivedOrderIds?: string[];
  procurementCompletedOrderIds?: string[];
  procurementRequestId?: string;
  pickupAllocations?: { productName: string; targetSubChannelId: string; targetSubChannelName: string; quantity: number; pickedUpAt: string }[];
  inventoryReservations?: { productName: string; warehouse: InventoryWarehouse; quantity: number; procurementRequestId?: string; procurementOrderId?: string }[];
  procurementCompletedAt?: string;
  availableInventory?: number;
  trackingNumber?: string;
  rejectReason?: string;
};

const getPlatformOrderKind = (
  order: Pick<PlatformOrderRow, "source" | "linkedOrderId">,
): "channel_purchase" | "dropship" =>
  order.source === "dropship" || Boolean(order.linkedOrderId)
    ? "dropship"
    : "channel_purchase";

const getPlatformOrderDeliverTo = (
  order: Pick<PlatformOrderRow, "fulfillment" | "source">,
): "address" | "cloud_warehouse" =>
  order.fulfillment === "云仓发货" || order.fulfillment === "采购入仓"
    ? "cloud_warehouse"
    : "address";

const DEMO_ORDER_INVENTORY: Record<string, { cloud: number; physical: number }> = {
  "万益蓝高纯 EPA 鱼油 60粒": { cloud: 22, physical: 8 },
  "益生菌高端营养套装": { cloud: 3, physical: 6 },
  "维生素B族复合片": { cloud: 0, physical: 4 },
  "全能30瓶礼盒": { cloud: 0, physical: 18 },
  "无线降噪耳机": { cloud: 40, physical: 0 },
};

type InventoryWarehouse = "cloud" | "physical";
type WarehouseInventory = Record<string, { cloud: number; physical: number }>;
type InventoryMovement = { orderId: string; productName: string; warehouse: InventoryWarehouse; quantity: number; reservedQuantity: number };

const demoShippingAddressByCity: Record<string, string> = {
  上海: "上海市徐汇区漕溪北路 88 号 5 幢 602 室",
  北京: "北京市朝阳区建国路 88 号 6 栋 1102 室",
  南京: "江苏省南京市鼓楼区中山北路 120 号 1 栋 701 室",
  厦门: "福建省厦门市思明区湖滨南路 86 号 3 栋 502 室",
  天津: "天津市和平区南京路 189 号 3 栋 502 室",
  宁波: "浙江省宁波市鄞州区天童北路 88 号 2 幢 603 室",
  广州: "广东省广州市天河区体育西路 101 号 8 楼 805 室",
  成都: "四川省成都市锦江区东大街 18 号 3 栋 1602 室",
  杭州: "浙江省杭州市西湖区文三路 90 号 2 幢 1203 室",
  武汉: "湖北省武汉市武昌区中南路 66 号 2 栋 903 室",
  深圳: "广东省深圳市福田区深南大道 2008 号 5 栋 901 室",
  烟台: "山东省烟台市芝罘区南大街 88 号 1 栋 702 室",
  苏州: "江苏省苏州市工业园区星海街 68 号 2 栋 805 室",
  青岛: "山东省青岛市市南区香港中路 68 号 2 栋 806 室",
};

const normalizePlatformOrder = (order: PlatformOrderRow): PlatformOrderRow => ({
  ...order,
  shippingAddress: order.shippingAddress || demoShippingAddressByCity[order.recipientCity],
  orderKind: order.orderKind || getPlatformOrderKind(order),
  deliverTo: order.deliverTo || getPlatformOrderDeliverTo(order),
  financeRequired: order.financeRequired ?? order.source === "agent_stock",
  financeStatus:
    order.financeStatus ||
    (order.status === "待财务确认"
      ? "pending"
      : order.status === "已取消"
        ? "rejected"
        : "none"),
  products: order.products.map((product) => ({
    ...product,
    skuLabel: product.skuLabel?.trim() || product.sku?.trim(),
    ...(() => {
      const identity = resolvePurchaseMasterIdentity(product.name);
      return identity ? { productId: identity.productId, supplierId: identity.supplierId, supplier: identity.supplier, quoteConfigId: identity.quoteConfigId, sku: identity.sku } : {};
    })(),
    inventory: product.inventory ?? DEMO_ORDER_INVENTORY[product.name] ?? { cloud: 0, physical: 0 },
  })),
  availableInventory: order.availableInventory ?? order.products.reduce((total, product) => {
    const stock = product.inventory ?? DEMO_ORDER_INVENTORY[product.name] ?? { cloud: 0, physical: 0 };
    return total + Math.max(stock.cloud, stock.physical);
  }, 0),
});

const agentChainByName: Record<string, string[]> = {
  李老板: ["华东总代", "李老板"],
  王经理: ["华南总代", "王经理"],
  钱姐: ["华北总代", "钱姐"],
  赵总: ["西南总代", "赵总"],
  周老板: ["华东总代", "周老板"],
};

const relationshipSnapshotByOrderer: Record<string, NonNullable<PlatformOrderRow["relationshipSnapshot"]>> = {
  李老板: [{ nodeName: "李老板", relation: "orderer" }, { nodeName: "华东总代", relation: "direct_referrer" }],
  王经理: [{ nodeName: "王经理", relation: "orderer" }, { nodeName: "华南总代", relation: "direct_referrer" }],
  钱姐: [{ nodeName: "钱姐", relation: "orderer" }, { nodeName: "华北总代", relation: "direct_referrer" }],
  赵总: [{ nodeName: "赵总", relation: "orderer" }, { nodeName: "西南总代", relation: "direct_referrer" }],
  周老板: [{ nodeName: "周老板", relation: "orderer" }, { nodeName: "华东总代", relation: "direct_referrer" }],
};

const getOrderRelationshipNodes = (order: PlatformOrderRow) => {
  if (order.relationshipSnapshot?.length) return order.relationshipSnapshot;
  if (relationshipSnapshotByOrderer[order.agentName]) return relationshipSnapshotByOrderer[order.agentName];
  const channelChain = order.agentChain || agentChainByName[order.agentName] || [order.agentName];
  return [...channelChain].reverse().map((nodeName, index) => ({
    nodeName,
    relation: index === 0 ? "orderer" as const : "ancestor_referrer" as const,
  }));
};

const relationshipLabel = (relation: NonNullable<PlatformOrderRow["relationshipSnapshot"]>[number]["relation"], index: number) => {
  if (relation === "orderer") return "下单人";
  if (relation === "direct_referrer") return "直属推荐人";
  if (relation === "company_direct") return "公司直属";
  return index === 2 ? "二级推荐人" : `${index}级推荐人`;
};

const getOrderRelationNodes = (order: PlatformOrderRow) => {
  return getOrderRelationshipNodes(order).map((node) => node.nodeName);
};

const currentOrderHandler = (order: PlatformOrderRow) => {
  if (["待处理", "处理中"].includes(order.status)) {
    return { kind: "platform" as const, name: "平台处理队列", nodeName: null };
  }
  if (order.status !== "待发货" || order.currentHandler?.kind !== "channel") return null;
  const nodeName = order.currentHandler.nodeName;
  if (!nodeName || !getOrderRelationNodes(order).includes(nodeName)) return null;
  return { kind: "channel" as const, name: agentProfileByName[nodeName]?.name || nodeName, nodeName };
};

const channelFollowUpStorageKey = "aiopc-channel-order-follow-ups";
const readChannelFollowUps = (): Record<string, NonNullable<PlatformOrderRow["followUps"]>> => {
  if (typeof window === "undefined") return {};
  try {
    const saved = JSON.parse(window.localStorage.getItem(channelFollowUpStorageKey) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
};

const saveChannelFollowUps = (id: string, followUps: NonNullable<PlatformOrderRow["followUps"]>) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(channelFollowUpStorageKey, JSON.stringify({ ...readChannelFollowUps(), [id]: followUps }));
  } catch {
    // The in-memory order still records the action when browser storage is unavailable.
  }
};

const agentProfileByName: Record<
  string,
  { name: string; wechatName: string; level: string; grade: string; phone?: string }
> = {
  华东总代: {
    name: "陈华",
    wechatName: "华哥供应链",
    level: "全国总代",
    grade: "D4",
    phone: "13901080108",
  },
  杭州区域代理: {
    name: "颜晓西",
    wechatName: "西湖小颜",
    level: "区域代理",
    grade: "D5",
    phone: "13766206620",
  },
  李老板: {
    name: "李文博",
    wechatName: "李姐优选",
    level: "直属代理",
    grade: "D5",
    phone: "13858215821",
  },
  华南总代: {
    name: "梁南",
    wechatName: "华南好物",
    level: "全国总代",
    grade: "D4",
    phone: "13902080208",
  },
  上海区域代理: {
    name: "沈佳",
    wechatName: "沪上精选",
    level: "区域代理",
    grade: "D5",
    phone: "13655665566",
  },
  王经理: {
    name: "王志远",
    wechatName: "王经理严选",
    level: "直属代理",
    grade: "D5",
    phone: "13877997799",
  },
  华北总代: {
    name: "周北",
    wechatName: "北方供应链",
    level: "全国总代",
    grade: "D4",
    phone: "13903080308",
  },
  天津区域代理: {
    name: "津然",
    wechatName: "津门优选",
    level: "区域代理",
    grade: "D5",
    phone: "13711001100",
  },
  钱姐: {
    name: "钱悦",
    wechatName: "钱姐好物",
    level: "直属代理",
    grade: "D5",
    phone: "18822112211",
  },
  西南总代: {
    name: "程西",
    wechatName: "西南好物仓",
    level: "全国总代",
    grade: "D4",
    phone: "13904080408",
  },
  成都区域代理: {
    name: "杜蓉",
    wechatName: "蓉城严选",
    level: "区域代理",
    grade: "D5",
    phone: "13699009900",
  },
  赵总: {
    name: "赵凯",
    wechatName: "赵总优选",
    level: "直属代理",
    grade: "D5",
    phone: "13566886688",
  },
  山东区域代理: {
    name: "鲁欣",
    wechatName: "齐鲁好物",
    level: "区域代理",
    grade: "D5",
    phone: "13722002200",
  },
  周老板: {
    name: "周明",
    wechatName: "周老板精选",
    level: "直属代理",
    grade: "D5",
    phone: "18633773377",
  },
};

// 渠道销售演示支付快照；没有支付和售后凭据的订单只进入候选队列。
const channelSettlementEvidence: Record<string, {
  paymentId: string;
  paidAt: string;
  afterSalesClosedAt: string;
  ruleSnapshotId: string;
  rate: number;
}> = {
  C20260831099: {
    paymentId: "PAY-D-20260831-099",
    paidAt: "8/31 11:30",
    afterSalesClosedAt: "2026-09-07T11:30:00+08:00",
    ruleSnapshotId: "D5-SALES-202608-v1",
    rate: 0.03,
  },
};

const agentAvatarUrl = (name: string) =>
  `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    `realistic professional Chinese business portrait of ${name}, friendly natural expression, clean neutral studio background, square profile photo, natural light`,
  )}&image_size=square`;

const maskPhone = (phone: string) => {
  if (phone.length < 7) return phone;
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
};

const compactAgentLevel = (level: string) =>
  ({ 全国总代: "总代", 区域代理: "区域", 直属代理: "直属" })[
    level
  ] || level;

const gradeColor = (grade: string) =>
  ({
    D5: "bg-[#CCFF00] text-black",
    D4: "bg-purple-500 text-white",
    D3: "bg-amber-400 text-black",
    D2: "bg-gray-400 text-white",
    D1: "bg-[#CD7F32] text-white",
  })[grade] || "bg-gray-500 text-white";

// 渠道商销售订单：旗下渠道商的 C 端销售（「渠道经营」Tab 数据源）
const platformSalesOrders: PlatformOrderRow[] = [
  {
    id: "C20260901002",
    status: "待发货",
    currentHandler: { kind: "channel", nodeName: "李老板" },
    source: "dropship",
    agentName: "李老板",
    recipientName: "周润",
    recipientPhone: "1385566",
    recipientCity: "杭州",
    placedAt: "9/01 08:42",
    products: [
      {
        name: "万益蓝高纯 EPA 鱼油 60粒",
        sku: "60粒/盒 · 深海鱼油",
        quantity: "3件",
        amount: "¥930",
      },
    ],
    totalQuantity: "3件",
    amount: "¥930",
    action: "立即发货",
  },
  {
    id: "C20260901005",
    status: "待发货",
    currentHandler: { kind: "channel", nodeName: "钱姐" },
    source: "dropship",
    agentName: "钱姐",
    recipientName: "孙浩",
    recipientPhone: "1881100",
    recipientCity: "天津",
    placedAt: "9/01 09:15",
    products: [
      {
        name: "无线降噪耳机",
        sku: "曜石黑 · 标准版",
        quantity: "5件",
        amount: "¥1,450",
      },
    ],
    totalQuantity: "5件",
    amount: "¥1,450",
    action: "立即发货",
  },
  {
    id: "C20260901010",
    status: "待发货",
    currentHandler: { kind: "channel", nodeName: "赵总" },
    source: "dropship",
    agentName: "赵总",
    recipientName: "陈静",
    recipientPhone: "1370099",
    recipientCity: "南京",
    placedAt: "9/01 13:22",
    products: [
      {
        name: "益生菌高端营养套装",
        sku: "30瓶/盒 · 组合装",
        quantity: "4件",
        amount: "¥1,480",
      },
    ],
    totalQuantity: "4件",
    amount: "¥1,480",
    action: "立即发货",
  },
  {
    id: "C20260901012",
    status: "待发货",
    currentHandler: { kind: "channel", nodeName: "周老板" },
    source: "dropship",
    agentName: "周老板",
    recipientName: "宋佳",
    recipientPhone: "1882244",
    recipientCity: "烟台",
    placedAt: "9/01 16:55",
    products: [
      {
        name: "万益蓝高纯 EPA 鱼油 60粒",
        sku: "60粒/盒 · 深海鱼油",
        quantity: "2件",
        amount: "¥620",
      },
    ],
    totalQuantity: "2件",
    amount: "¥620",
    action: "立即发货",
  },
  {
    id: "C202608310092",
    status: "已发货",
    source: "dropship",
    agentName: "李老板",
    recipientName: "张明",
    recipientPhone: "1380826",
    recipientCity: "杭州",
    placedAt: "8/31 09:18",
    products: [
      {
        name: "万益蓝高纯 EPA 鱼油 60粒",
        sku: "60粒/盒 · 深海鱼油",
        quantity: "6件",
        amount: "¥1,200",
      },
      {
        name: "益生菌高端营养套装",
        sku: "30瓶/盒 · 组合装",
        quantity: "6件",
        amount: "¥1,332",
      },
    ],
    totalQuantity: "12件",
    amount: "¥2,532",
    action: "查看物流",
  },
  {
    id: "C202608310093",
    status: "退款",
    refundAmount: 1080,
    source: "dropship",
    agentName: "王经理",
    recipientName: "李娜",
    recipientPhone: "1393344",
    recipientCity: "上海",
    placedAt: "8/31 10:05",
    products: [
      {
        name: "益生菌高端营养套装",
        sku: "30瓶/盒 · 组合装",
        quantity: "6件",
        amount: "¥6,750",
        refund: "−¥1,080",
      },
    ],
    totalQuantity: "6件",
    amount: "¥5,670",
    action: "查看详情",
  },
  {
    id: "C20260831088",
    status: "已发货",
    source: "dropship",
    agentName: "王经理",
    recipientName: "徐磊",
    recipientPhone: "1397788",
    recipientCity: "苏州",
    placedAt: "8/31 17:46",
    products: [
      {
        name: "维生素B族复合片",
        sku: "120片/瓶 · 蓝标",
        quantity: "8件",
        amount: "¥1,240",
      },
    ],
    totalQuantity: "8件",
    amount: "¥1,240",
    action: "查看物流",
  },
  {
    id: "C20260831099",
    status: "已签收",
    source: "dropship",
    agentName: "赵总",
    recipientName: "刘洋",
    recipientPhone: "1359876",
    recipientCity: "成都",
    placedAt: "8/31 11:26",
    products: [
      {
        name: "万益蓝高纯 EPA 鱼油 60粒",
        sku: "60粒/盒 · 深海鱼油",
        quantity: "6件",
        amount: "¥1,860",
      },
    ],
    totalQuantity: "6件",
    amount: "¥1,860",
    action: "查看详情",
  },
  {
    id: "C20260901011",
    status: "已发货",
    source: "self_fulfill",
    agentName: "钱姐",
    recipientName: "刘芳",
    recipientPhone: "1864433",
    recipientCity: "天津",
    placedAt: "9/01 15:10",
    products: [
      {
        name: "无线降噪耳机",
        sku: "曜石黑 · 标准版",
        quantity: "2件",
        amount: "¥580",
      },
    ],
    totalQuantity: "2件",
    amount: "¥580",
    action: "查看详情",
  },
  {
    id: "C20260829067",
    status: "已签收",
    source: "self_fulfill",
    agentName: "李老板",
    recipientName: "高敏",
    recipientPhone: "1356611",
    recipientCity: "宁波",
    placedAt: "8/29 12:30",
    products: [
      {
        name: "全能30瓶礼盒",
        sku: "30瓶/盒 · 礼赠装",
        quantity: "2件",
        amount: "¥796",
      },
    ],
    totalQuantity: "2件",
    amount: "¥796",
    action: "查看详情",
  },
  {
    id: "C20260828044",
    status: "已签收",
    source: "dropship",
    agentName: "周老板",
    recipientName: "吴芳",
    recipientPhone: "1890011",
    recipientCity: "青岛",
    placedAt: "8/28 15:37",
    products: [
      {
        name: "无线降噪耳机",
        sku: "曜石黑 · 标准版",
        quantity: "11件",
        amount: "¥2,580",
      },
    ],
    totalQuantity: "11件",
    amount: "¥2,580",
    action: "查看详情",
  },
];

// 渠道订货单：渠道商直接进货 + 旗下订单汇总代发（「渠道订货」Tab 数据源，含已随采购单发货的子订单）
const platformAgentOrders: PlatformOrderRow[] = [
  {
    id: "A20260901012",
    status: "待处理",
    source: "agent_stock",
    agentName: "李老板",
    recipientName: "李老板",
    recipientPhone: "1380001",
    recipientCity: "杭州",
    placedAt: "9/01 10:12",
    products: [{ name: "维生素B族复合片", quantity: "10件", amount: "¥3,100" }],
    totalQuantity: "10件",
    amount: "¥3,100",
    action: "库存发货",
  },
  {
    id: "A20260901013",
    status: "待处理",
    source: "dropship",
    linkedOrderId: "C20260901008",
    agentName: "王经理",
    recipientName: "孙倩",
    recipientPhone: "1372211",
    recipientCity: "深圳",
    placedAt: "9/01 11:35",
    products: [
      { name: "益生菌高端营养套装", quantity: "8件", amount: "¥3,560" },
    ],
    totalQuantity: "8件",
    amount: "¥3,560",
    action: "库存发货",
  },
  {
    id: "A20260901014",
    status: "处理中",
    source: "dropship",
    linkedOrderId: "C20260901011",
    agentName: "赵总",
    recipientName: "郑爽",
    recipientPhone: "1356677",
    recipientCity: "厦门",
    placedAt: "9/01 09:20",
    products: [
      { name: "万益蓝高纯 EPA 鱼油 60粒", quantity: "5件", amount: "¥1,550" },
    ],
    totalQuantity: "5件",
    amount: "¥1,550",
    action: "查看进度",
  },
  ...supplierOrders.flatMap((po) =>
    po.subOrders.map((sub) => ({
      id: sub.orderId,
      status: sub.status,
      source: po.source,
      agentName: sub.agentName,
      recipientName: sub.recipientName,
      recipientPhone: sub.recipientPhone,
      recipientCity: sub.recipientCity,
      shippingAddress: sub.shippingAddress,
      placedAt: po.orderedAt,
      shippedAt: po.shippedAt,
      linkedOrderId: po.source === "dropship" ? `C${sub.orderId.slice(1)}` : "",
      products: sub.products.map((sp) => ({
        name: sp.name,
        quantity: sp.quantity,
        amount: sp.amount,
        refund: sp.refund,
      })),
      totalQuantity: orderQtySum(sub.products),
      amount: sub.amount,
      action: "查看物流",
    })),
  ),
];

// 渠道零售：每笔客户订单明确归属渠道，并保留该渠道的 D 关系链。
const channelRetailOrders: PlatformOrderRow[] = [
  {
    id: "R20260901001",
    status: "待发货",
    source: "retail",
    agentName: "李老板",
    recipientName: "王敏",
    recipientPhone: "1362233",
    recipientCity: "杭州",
    placedAt: "9/01 10:05",
    products: [
      {
        name: "万益蓝高纯 EPA 鱼油 60粒",
        sku: "60粒/盒 · 深海鱼油",
        quantity: "2件",
        amount: "¥620",
      },
    ],
    totalQuantity: "2件",
    amount: "¥620",
    action: "立即发货",
  },
  {
    id: "R20260901002",
    status: "待发货",
    source: "retail",
    agentName: "华南总代",
    recipientName: "刘强",
    recipientPhone: "1875566",
    recipientCity: "深圳",
    placedAt: "9/01 11:48",
    products: [
      {
        name: "益生菌高端营养套装",
        sku: "30瓶/盒 · 组合装",
        quantity: "1件",
        amount: "¥1,125",
      },
    ],
    totalQuantity: "1件",
    amount: "¥1,125",
    action: "立即发货",
  },
      {
        id: "R20260831086",
        status: "已发货",
        source: "retail",
        agentName: "王经理",
    recipientName: "张丽",
    recipientPhone: "1358899",
        recipientCity: "上海",
        placedAt: "8/31 14:20",
        shippedAt: "8/31 16:05",
    products: [
      {
        name: "无线降噪耳机",
        sku: "曜石黑 · 标准版",
        quantity: "1件",
        amount: "¥290",
      },
    ],
    totalQuantity: "1件",
    amount: "¥290",
    action: "查看物流",
  },
      {
        id: "R20260831087",
        status: "已签收",
        source: "retail",
        agentName: "华北总代",
    recipientName: "陈昊",
    recipientPhone: "1381122",
        recipientCity: "北京",
        placedAt: "8/31 16:02",
        shippedAt: "8/31 18:16",
    products: [
      {
        name: "维生素B族复合片",
        sku: "120片/瓶 · 蓝标",
        quantity: "3件",
        amount: "¥939",
      },
    ],
    totalQuantity: "3件",
    amount: "¥939",
    action: "查看详情",
  },
  {
    id: "R20260830021",
    status: "退款",
    source: "retail",
    agentName: "华南总代",
    recipientName: "赵倩",
    recipientPhone: "1896655",
    recipientCity: "广州",
    placedAt: "8/30 19:35",
    products: [
      {
        name: "全能30瓶礼盒",
        sku: "30瓶/盒 · 礼赠装",
        quantity: "1件",
        amount: "¥398",
        refund: "−¥398",
      },
    ],
    totalQuantity: "1件",
    amount: "¥398",
    action: "查看详情",
  },
  {
    id: "R20260830022",
    status: "待处理",
    source: "retail",
    agentName: "李老板",
    recipientName: "周宁",
    recipientPhone: "1368899",
    recipientCity: "杭州",
    placedAt: "8/30 18:10",
    products: [
      { name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "2件", amount: "¥620" },
      { name: "维生素B族复合片", sku: "120片/瓶 · 蓝标", quantity: "3件", amount: "¥939" },
    ],
    totalQuantity: "5件",
    amount: "¥1,559",
    action: "选择发货方式",
    fulfillment: "实体仓发货",
  },
  {
    id: "R20260830023",
    status: "待发货",
    source: "retail",
    agentName: "王经理",
    recipientName: "林悦",
    recipientPhone: "1398822",
    recipientCity: "上海",
    placedAt: "8/30 16:42",
    products: [
      { name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "12件", amount: "¥13,500" },
    ],
    totalQuantity: "12件",
    amount: "¥13,500",
    action: "进货发货",
    fulfillment: "采购入仓",
    shippingFee: 36,
  },
  {
    id: "R20260830024",
    status: "待渠道提货",
    source: "retail",
    agentName: "华南总代",
    deliverTo: "cloud_warehouse",
    recipientName: "华南渠道仓",
    recipientPhone: "1387711",
    recipientCity: "广州",
    placedAt: "8/30 14:20",
    products: [
      { name: "全能30瓶礼盒", sku: "30瓶/盒 · 礼赠装", quantity: "8件", amount: "¥3,184" },
    ],
    totalQuantity: "8件",
    amount: "¥3,184",
    action: "等待渠道提货",
    fulfillment: "云仓发货",
    availableInventory: 8,
  },
  {
    id: "R20260830025",
    status: "已完成",
    source: "retail",
    agentName: "赵总",
    recipientName: "陈思",
    recipientPhone: "1372233",
    recipientCity: "成都",
    placedAt: "8/29 18:12",
    shippedAt: "8/30 10:20",
    products: [
      { name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "4件", amount: "¥1,240" },
    ],
    totalQuantity: "4件",
    amount: "¥1,240",
    action: "查看详情",
    fulfillment: "云仓发货",
  },
  {
    id: "R20260830026",
    status: "已发货",
    source: "retail",
    agentName: "钱姐",
    recipientName: "沈妍",
    recipientPhone: "1865544",
    recipientCity: "天津",
    placedAt: "8/29 15:40",
    shippedAt: "8/30 09:15",
    products: [
      { name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "3件", amount: "¥870" },
    ],
    totalQuantity: "3件",
    amount: "¥870",
    action: "查看物流",
    fulfillment: "实体仓发货",
    trackingNumber: "SF20260830026",
  },
  {
    id: "R20260830027",
    status: "待处理",
    source: "retail",
    agentName: "周老板",
    recipientName: "许晨",
    recipientPhone: "1384455",
    recipientCity: "青岛",
    placedAt: "9/02 08:35",
    products: [
      { name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "3件", amount: "¥930" },
      { name: "全能30瓶礼盒", sku: "30瓶/盒 · 礼赠装", quantity: "2件", amount: "¥796" },
      { name: "维生素B族复合片", sku: "120片/瓶 · 蓝标", quantity: "4件", amount: "¥1,252" },
    ],
    totalQuantity: "9件",
    amount: "¥2,978",
    action: "选择发货方式",
    fulfillment: "实体仓发货",
  },
  {
    id: "R20260830028",
    status: "待发货",
    source: "retail",
    agentName: "华北总代",
    recipientName: "赵琳",
    recipientPhone: "1357788",
    recipientCity: "北京",
    placedAt: "9/02 09:10",
    products: [
      { name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "2件", amount: "¥2,250" },
      { name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "1件", amount: "¥290" },
    ],
    totalQuantity: "3件",
    amount: "¥2,540",
    action: "库存发货",
    fulfillment: "云仓发货",
  },
  {
    id: "R20260830029",
    status: "待发货",
    source: "retail",
    agentName: "李老板",
    recipientName: "唐悦",
    recipientPhone: "1369911",
    recipientCity: "杭州",
    placedAt: "9/02 10:25",
    products: [
      { name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "6件", amount: "¥6,750" },
      { name: "全能30瓶礼盒", sku: "30瓶/盒 · 礼赠装", quantity: "5件", amount: "¥1,990" },
    ],
    totalQuantity: "11件",
    amount: "¥8,740",
    action: "进货发货",
    fulfillment: "采购入仓",
    shippingFee: 54,
  },
  {
    id: "R20260830030",
    status: "已发货",
    source: "retail",
    agentName: "赵总",
    recipientName: "何敏",
    recipientPhone: "1378822",
    recipientCity: "成都",
    placedAt: "8/30 08:40",
    shippedAt: "8/30 09:50",
    products: [
      { name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "5件", amount: "¥1,550" },
      { name: "维生素B族复合片", sku: "120片/瓶 · 蓝标", quantity: "5件", amount: "¥1,565" },
    ],
    totalQuantity: "10件",
    amount: "¥3,115",
    action: "查看物流",
    fulfillment: "实体仓发货",
    trackingNumber: "YT20260830030",
  },
  {
    id: "R20260830031",
    status: "退款",
    source: "retail",
    agentName: "王经理",
    recipientName: "顾楠",
    recipientPhone: "1395566",
    recipientCity: "上海",
    placedAt: "9/02 12:15",
    products: [
      { name: "全能30瓶礼盒", sku: "30瓶/盒 · 礼赠装", quantity: "2件", amount: "¥796", refund: "−¥398" },
      { name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "1件", amount: "¥290" },
    ],
    totalQuantity: "3件",
    amount: "¥688",
    action: "处理售后",
    fulfillment: "云仓发货",
    refundAmount: 398,
  },
];

// 渠道经营：渠道商提交监控指标（「渠道经营」Tab 聚合补充）
const channelBusinessStats: Record<
  string,
  {
    level: string;
    city: string;
    pendingSubmit: number;
    timelyRate: string;
    avgSubmit: string;
  }
> = {
  李老板: {
    level: "D5 · 分公司合伙人",
    city: "杭州",
    pendingSubmit: 2,
    timelyRate: "83%",
    avgSubmit: "1.2h",
  },
  王经理: {
    level: "D5 · 分公司合伙人",
    city: "上海",
    pendingSubmit: 1,
    timelyRate: "68%",
    avgSubmit: "2.6h",
  },
  钱姐: {
    level: "D5 · 分公司合伙人",
    city: "天津",
    pendingSubmit: 0,
    timelyRate: "96%",
    avgSubmit: "0.8h",
  },
  赵总: {
    level: "D4 · 分公司负责人",
    city: "成都",
    pendingSubmit: 3,
    timelyRate: "62%",
    avgSubmit: "4.1h",
  },
  周老板: {
    level: "D4 · 分公司负责人",
    city: "青岛",
    pendingSubmit: 0,
    timelyRate: "90%",
    avgSubmit: "1.5h",
  },
};

function MiniPlatformPurchaseOrders({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState("");
  const [supplierFilter, setSupplierFilter] = useState("全部供应商");
  const [statusFilter, setStatusFilter] = useState("全部状态");

  const filteredOrders = supplierOrders.filter((order) => {
    const productNames = order.products.map((p) => p.name).join(" ");
    const productSkus = order.products.map((p) => p.sku).join(" ");
    const matchesQuery =
      !query.trim() ||
      [order.id, productNames, productSkus].some((value) =>
        value.toLowerCase().includes(query.trim().toLowerCase()),
      );
    const matchesSupplier =
      supplierFilter === "全部供应商" || order.supplierId === supplierFilter;
    const matchesStatus =
      statusFilter === "全部状态" || order.status === statusFilter;
    return matchesQuery && matchesSupplier && matchesStatus;
  });

  const sourceLabel = (source: string) =>
    source === "dropship"
      ? "代发"
      : source === "agent_stock"
        ? "渠道进货"
        : "平台囤货";

  const totalPayable = filteredOrders.reduce(
    (sum, order) => sum + Number(order.payable.replace(/[^0-9.-]/g, "")),
    0,
  );
  const formatAmount = (value: number) => `¥${value.toLocaleString("zh-CN")}`;

  return (
    <div className="h-full overflow-y-auto bg-[#F7F9FB] px-4 pb-8 pt-4">
      <div className="rounded-2xl bg-black p-4 text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#CCFF00]">
              Purchase Ledger
            </div>
            <h1 className="mt-1 text-[22px] font-black tracking-tight">
              采购订单台账
            </h1>
            <p className="mt-1 text-[10px] font-bold text-white/55">
              跨账期、跨供应商追溯采购订单与费用调整
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 px-2.5 py-2 text-right">
            <div className="text-[9px] font-bold text-white/45">当前结果</div>
            <div className="mt-0.5 text-[18px] font-black text-[#CCFF00]">
              {filteredOrders.length} 单
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
          <div>
            <div className="text-[9px] font-bold text-white/45">全量订单</div>
            <div className="mt-1 text-[16px] font-black">
              {supplierOrders.length} 单
            </div>
          </div>
          <div>
            <div className="text-[9px] font-bold text-white/45">当前应付</div>
            <div className="mt-1 text-[16px] font-black text-[#CCFF00]">
              {formatAmount(totalPayable)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
        <div className="flex h-10 items-center gap-2 rounded-xl bg-[#F7F9FB] px-3">
          <Search className="h-4 w-4 shrink-0 text-gray-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索订单号、商品名或 SKU"
            className="min-w-0 flex-1 bg-transparent text-[11px] font-bold text-gray-900 outline-none placeholder:text-gray-400"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="清除搜索"
              className="text-gray-400"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <select
            value={supplierFilter}
            onChange={(event) => setSupplierFilter(event.target.value)}
            className="h-9 rounded-xl bg-[#F7F9FB] px-2 text-[10px] font-black text-gray-600 outline-none"
          >
            <option value="全部供应商">全部供应商</option>
            <option value="wang">王大山优质供应商</option>
            <option value="li">李科技电子批发中心</option>
          </select>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="h-9 rounded-xl bg-[#F7F9FB] px-2 text-[10px] font-black text-gray-600 outline-none"
          >
            <option value="全部状态">全部状态</option>
            <option value="已发货">已发货</option>
            <option value="部分退款">部分退款</option>
            <option value="售后调整">售后调整</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between px-1">
        <div>
          <div className="text-[13px] font-black text-gray-950">
            采购订单明细
          </div>
          <div className="mt-0.5 text-[9px] font-bold text-gray-400">
            按发货时间倒序 · 共 {filteredOrders.length} 单
          </div>
        </div>
        <div className="flex items-center gap-1 text-[9px] font-black text-gray-400">
          <Filter className="h-3.5 w-3.5" />
          已筛选
        </div>
      </div>

      <div className="mt-2 space-y-2">
        {filteredOrders.map((order: SupplierOrder) => {
          const statusColor =
            order.status === "部分退款"
              ? "bg-[#FFF5E8] text-[#B45309]"
              : order.status === "售后调整"
                ? "bg-[#FEE2E2] text-[#DC2626]"
                : "bg-[#F1FFD0] text-[#557400]";
          const products = order.products;
          const showFold = products.length > 3;
          const visibleProducts = showFold ? products.slice(0, 2) : products;
          return (
            <div
              key={order.id}
              className="rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                <span className="shrink-0 font-mono font-black text-gray-950">
                  {order.id}
                </span>
                <span
                  className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${statusColor}`}
                >
                  {order.status}
                </span>
                <span className="min-w-0 flex-1 truncate text-right font-black text-gray-800">
                  {supplierNameById[order.supplierId]}
                </span>
              </div>
              <div className="mt-0.5 text-[8px] text-gray-400">
                {sourceLabel(order.source)}
                <span className="mx-1 text-gray-300">·</span>下单{" "}
                {order.orderedAt}
                <span className="mx-1 text-gray-300">·</span>发货{" "}
                {order.shippedAt}
              </div>
              <div className="mt-2 space-y-2">
                {visibleProducts.map((p) => (
                  <div key={p.name} className="flex items-center gap-2.5">
                    <ImageWithFallback
                      src={p.image}
                      alt={p.name}
                      className="h-12 w-12 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] font-black text-gray-900">
                        {p.name}
                      </div>
                      <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">
                        {p.sku}
                      </div>
                    </div>
                    <div className="shrink-0 text-[11px] font-black text-gray-700">
                      {p.quantity}
                    </div>
                  </div>
                ))}
                {showFold && (
                  <div className="text-center text-[9px] font-bold text-[#557400]">
                    还有 {products.length - 2} 件商品
                  </div>
                )}
              </div>
              <div className="mt-2.5 rounded-[12px] bg-[#F7F9FB] px-3 py-2">
                <div className="text-[9px] font-bold text-gray-500">
                  {order.subOrderCount > 0
                    ? `${order.subOrderCount}笔订单 · 总量 ${order.totalQuantity}`
                    : `总量 ${order.totalQuantity}`}
                </div>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[9px] font-bold text-gray-500">
                  <span>
                    成本 <b className="text-gray-900">{order.purchaseCost}</b>
                  </span>
                  <span>
                    退款 <b className="text-gray-900">{order.refund}</b>
                  </span>
                  <span>
                    运费 <b className="text-gray-900">{order.freight}</b>
                  </span>
                  <span>
                    调整 <b className="text-[#B45309]">{order.adjustment}</b>
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between border-t border-gray-200/60 pt-1.5">
                  <span className="text-[10px] font-black text-gray-600">
                    应付合计
                  </span>
                  <span className="text-[16px] font-black text-gray-950">
                    {order.payable}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        {!filteredOrders.length && (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-4 py-12 text-center text-[12px] font-black text-gray-400">
            没有匹配的采购订单
          </div>
        )}
      </div>

      <button
        onClick={onBack}
        className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black text-[11px] font-black text-[#CCFF00]"
      >
        <ArrowLeft className="h-4 w-4" />
        返回供应结算
      </button>
    </div>
  );
}

function MiniPlatformOrderManagement({
  onBack,
  onBeginPickup,
  channelOrders,
  retailOrders,
  salesOrders,
  onUpdateOrder,
  onBeginProcurement,
  inventoryByProduct,
  onInventoryDispatched,
}: {
  onBack: () => void;
  onBeginPickup: (order: PlatformOrderRow) => void;
  channelOrders: PlatformOrderRow[];
  retailOrders: PlatformOrderRow[];
  salesOrders: PlatformOrderRow[];
  onUpdateOrder: (id: string, patch: Partial<PlatformOrderRow>) => void;
  inventoryByProduct: WarehouseInventory;
  onInventoryDispatched: (movements: InventoryMovement[]) => void;
  onBeginProcurement: (
    order: PlatformOrderRow,
    selectedOrderIds?: string[],
  ) => void;
}) {
  const [orderType, setOrderType] = useState<
    "all" | "pickup" | "channel_biz"
  >(() => (orderMgmtIntent ? "channel_biz" : "all"));
  const [statusFilter, setStatusFilter] = useState(() =>
    "全部",
  );
  const [fulfillmentFilter, setFulfillmentFilter] = useState("全部履约方式");
  const [showFulfillmentFilter, setShowFulfillmentFilter] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedChannel, setSelectedChannel] = useState<string | null>(
    () => orderMgmtIntent?.channel ?? null,
  );
  const [channelBizView, setChannelBizView] = useState<"orders" | "channels">(
    () => orderMgmtIntent?.channel ? "channels" : "orders",
  );
  // 消费渠道管理「查看订单」带来的跳转意图（定位渠道经营 Tab + 指定渠道商）
  useEffect(() => {
    setOrderMgmtIntent(null);
  }, []);
  // 二级页：订单详情 / 物流轨迹（存 id，实时取最新状态）
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [missingLinkedOrder, setMissingLinkedOrder] = useState<string | null>(null);
  const [selectedChainNode, setSelectedChainNode] = useState<{
    orderId: string;
    nodeName: string;
    nodeIndex: number;
  } | null>(null);
  const [logisticsOrderId, setLogisticsOrderId] = useState<string | null>(null);
  const [dispatchOrderId, setDispatchOrderId] = useState<string | null>(null);
  const [dispatchTracking, setDispatchTracking] = useState("");
  const [dispatchAddress, setDispatchAddress] = useState("");
  const [batchMode, setBatchMode] = useState(false);
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [batchDispatchOrderIds, setBatchDispatchOrderIds] = useState<string[]>([]);
  const [batchDispatchTracking, setBatchDispatchTracking] = useState<Record<string, string>>({});
  const [batchDispatchWarehouses, setBatchDispatchWarehouses] = useState<Record<string, InventoryWarehouse>>({});
  useEffect(() => {
    const order = [...channelOrders, ...retailOrders, ...salesOrders].find(item => item.id === dispatchOrderId);
    setDispatchAddress(order?.shippingAddress || "");
  }, [dispatchOrderId]);
  useEffect(() => { setDispatchTracking(""); }, [dispatchOrderId]);
  // 拒绝订单：原因选择（二级 Sheet）
  const [rejectOrderId, setRejectOrderId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string | null>(null);
  const [recipientEditOrderId, setRecipientEditOrderId] = useState<string | null>(null);
  const [recipientDraft, setRecipientDraft] = useState({ name: "", phone: "", city: "", address: "" });
  const [afterSaleOrderId, setAfterSaleOrderId] = useState<string | null>(null);
  const [afterSaleType, setAfterSaleType] = useState<"refund" | "partial_refund" | "replacement" | "close">("refund");
  const [afterSaleAmount, setAfterSaleAmount] = useState("");
  const [noteOrderId, setNoteOrderId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [orderPage, setOrderPage] = useState(1);
  const [orderSort, setOrderSort] = useState<"latest" | "amount">("latest");
  const [orderPageSize, setOrderPageSize] = useState(5);

  const sourceLabel = (source: string) =>
    source === "dropship"
      ? "代发"
      : source === "agent_stock"
        ? "渠道进货"
        : source === "self_fulfill"
          ? "渠道自发"
          : source === "retail"
            ? "渠道零售"
            : "平台囤货";
  const fulfillmentLabel = (fulfillment?: PlatformOrderRow["fulfillment"]) =>
    fulfillment === "采购入仓" || fulfillment === "延期等货"
      ? "库存发货"
      : fulfillment || "待选择";
  const hasActivePurchase = (order: PlatformOrderRow) =>
    !order.cancellation && !["已发货", "已签收", "已完成", "已取消", "退款"].includes(order.status) &&
    order.procurementStatus !== "completed" &&
    (order.procurementStatus === "purchasing" || order.procurementStatus === "arrived" ||
    (order.fulfillment === "采购入仓" && Boolean(order.procurementOrderIds?.length || order.purchaseOrderId)));

  const orderDisplayStatus = (
    order: PlatformOrderRow,
    type: "channel_orders" | "retail" | "all" = "channel_orders",
  ) => {
    if (order.cancellation) return order.cancellation.kind === "rejected" ? "已拒绝" : "售后";
    if (order.status === "待渠道提货") return "待提货";
    if (type === "retail") {
      if (order.status === "待处理") return "待我确认";
      if (order.status === "处理中") return "待我处理";
      if (order.status === "已取消" || order.status === "退款") return "已拒绝";
      if (order.status === "待发货") return "待递交平台";
      if (order.status === "已发货") return "等待上级处理";
      if (order.status === "已签收") return "已完成";
      return order.status;
    }
    if (order.status === "待处理" || order.status === "待确认") {
      return "待处理";
    }
    if (order.financeStatus === "pending" || order.status === "待财务确认") {
      return "待财务确认";
    }
    if (hasActivePurchase(order) || order.status === "待采购" || order.status === "采购处理中" || order.action === "去采购") {
      return "待发货";
    }
    if (order.status === "处理中") return "待发货";
    if (order.status === "已发货") return "已发货";
    if (order.status === "已签收") return "已完成";
    if (order.status === "部分退款" || order.status === "售后调整") return "售后";
    return order.status;
  };

  const orderTask = (
    order: PlatformOrderRow,
    type: "channel_orders" | "retail" | "all" = "channel_orders",
  ) => {
    const status = orderDisplayStatus(order, type);
    if (status === "待确认" || status === "待我确认") return "需要确认是否接单";
    if (status === "待财务确认") return "等待财务确认后继续处理";
    if (status === "待处理") return "需要选择发货方式";
    if (status === "待我处理") return "需要处理渠道订单";
    if (status === "待发货") return "订单尚未发货";
    if (status === "已发货") return "订单已发货，等待签收";
    if (status === "待提货") return "等待下属渠道提货";
    if (status === "售后") return "需要处理售后事项";
    if (status === "已拒绝") return "订单已拒绝";
    return "订单已完成";
  };

  const orderActionLabel = (
    order: PlatformOrderRow,
    type: "channel_orders" | "retail" | "all" = "channel_orders",
  ) => {
    const status = orderDisplayStatus(order, type);
    if (hasActivePurchase(order)) return "查看详情";
    if (status === "待确认" || status === "待我确认") return "库存发货";
    if (status === "待递交平台") return "处理订单";
    if (status === "等待上级处理") return "查看物流";
    if (status === "待财务确认") return "查看详情";
    if (status === "待处理") return "库存发货";
    if (status === "待我处理") return "处理订单";
    if (status === "待发货") return "库存发货";
    if (status === "已发货") return "查看物流";
    if (status === "待提货") return "提货";
    if (status === "售后") return "处理售后";
    return "查看详情";
  };

  // 状态脉冲点（进货采购风格）
  const statusDot = (status: string) =>
    status === "待确认" ||
    status === "待处理" ||
    status === "待采购" ||
    status === "采购处理中" ||
    status === "待我确认" ||
    status === "待我处理" ||
    status === "待发货"
      ? "bg-amber-400"
      : status === "已发货"
        ? "bg-blue-400"
        : status === "已完成"
          ? "bg-green-500"
          : status === "已拒绝"
            ? "bg-gray-400"
            : status === "售后"
              ? "bg-red-400"
              : "bg-gray-400";

  const updateOrder = onUpdateOrder;
  const findOrder = (id: string) =>
    channelOrders.find((o) => o.id === id) ||
    retailOrders.find((o) => o.id === id) ||
    salesOrders.find((o) => o.id === id) ||
    null;
  const orderHasShipped = (order: PlatformOrderRow) =>
    Boolean(order.shippedAt) || ["已发货", "已签收", "已完成", "已入云仓", "待渠道提货", "已提货"].includes(order.status);
  const canCancelOrder = (order: PlatformOrderRow) =>
    !order.cancellation && !orderHasShipped(order) && !["已取消", "退款", "部分退款", "售后调整"].includes(order.status) && !hasActivePurchase(order) && !order.inventoryReservations?.length;
  const cancellationActionLabel = (order: PlatformOrderRow) =>
    ["待确认", "待处理", "待财务确认"].includes(order.status) ? "拒绝订单" : "取消订单";
  const startRecipientEdit = (order: PlatformOrderRow) => {
    setRecipientDraft({
      name: order.recipientName,
      phone: order.recipientPhone,
      city: order.recipientCity,
      address: order.shippingAddress || "",
    });
    setRecipientEditOrderId(order.id);
  };
  const saveRecipientEdit = () => {
    const order = recipientEditOrderId ? findOrder(recipientEditOrderId) : null;
    const next = {
      name: recipientDraft.name.trim(),
      phone: recipientDraft.phone.trim(),
      city: recipientDraft.city.trim(),
      address: recipientDraft.address.trim(),
    };
    if (!order || orderHasShipped(order) || !next.name || !next.phone || !next.city || !next.address) return;
    const previous = { name: order.recipientName, phone: order.recipientPhone, city: order.recipientCity, address: order.shippingAddress || "" };
    updateOrder(order.id, {
      recipientName: next.name,
      recipientPhone: next.phone,
      recipientCity: next.city,
      shippingAddress: next.address,
      recipientChangeHistory: [...(order.recipientChangeHistory || []), { previous, next, changedAt: new Date().toISOString(), operator: "平台" }],
    });
    setRecipientEditOrderId(null);
    toast.success("收件信息已更新");
  };
  const savePlatformNote = () => {
    const order = noteOrderId ? findOrder(noteOrderId) : null;
    const text = noteDraft.trim();
    if (!order || !text) return;
    updateOrder(order.id, {
      platformNotes: [...(order.platformNotes || []), { id: `NOTE-${Date.now()}`, text, createdAt: new Date().toISOString(), operator: "平台" }],
    });
    setNoteDraft("");
    setNoteOrderId(null);
    toast.success("内部备注已保存");
  };
  const beginProcurement = (order: PlatformOrderRow, selectedIds?: string[]) => {
    onBeginProcurement(order, selectedIds);
  };
  const planOrderInventory = (order: PlatformOrderRow) => {
    const reservedFor = (productName: string, warehouse: InventoryWarehouse) => order.inventoryReservations?.filter((reservation) => reservation.productName === productName && reservation.warehouse === warehouse).reduce((total, reservation) => total + reservation.quantity, 0) ?? 0;
    const reservedWarehouses = Array.from(new Set(order.inventoryReservations?.map((reservation) => reservation.warehouse) ?? []));
    const shortage = (warehouse: InventoryWarehouse) => order.products.reduce((total, product) => {
      const available = inventoryByProduct[product.name]?.[warehouse] ?? product.inventory?.[warehouse] ?? 0;
      return total + Math.max((parseInt(product.quantity, 10) || 1) - available - reservedFor(product.name, warehouse), 0);
    }, 0);
    if (reservedWarehouses.length > 1) return { ready: false, shortage: 0, warehouse: reservedWarehouses[0] };
    const cloudShortage = reservedWarehouses.length && reservedWarehouses[0] !== "cloud" ? Number.POSITIVE_INFINITY : shortage("cloud");
    const physicalShortage = reservedWarehouses.length && reservedWarehouses[0] !== "physical" ? Number.POSITIVE_INFINITY : shortage("physical");
    const warehouse: InventoryWarehouse = cloudShortage <= physicalShortage ? "cloud" : "physical";
    return { ready: Math.min(cloudShortage, physicalShortage) === 0, shortage: Math.min(cloudShortage, physicalShortage), warehouse };
  };
  const selectedOrder = selectedOrderId ? findOrder(selectedOrderId) : null;
  const closeOrderDetail = () => {
    setSelectedChainNode(null);
    setSelectedOrderId(null);
  };
  const logisticsOrder = logisticsOrderId ? findOrder(logisticsOrderId) : null;
  const dispatchOrder = dispatchOrderId ? findOrder(dispatchOrderId) : null;
  const rejectOrder = rejectOrderId ? findOrder(rejectOrderId) : null;
  const afterSaleOrder = afterSaleOrderId ? findOrder(afterSaleOrderId) : null;

  // Use the same saved delivery address on order and settlement cards.
  const addressOf = (o: PlatformOrderRow) =>
    o.shippingAddress || "收货地址数据异常";
  const carrierOf = (trackingNumber?: string) => {
    if (!trackingNumber) return "承运商待同步";
    if (trackingNumber.startsWith("SF")) return "顺丰速运";
    if (trackingNumber.startsWith("YT")) return "圆通速递";
    return "承运商待核对";
  };

  const warehouseStep = (o: PlatformOrderRow) =>
    o.fulfillment === "云仓发货"
      ? {
          title: "云仓出库",
          desc: "云仓拣货打包 · 扣减云仓库存（含渠道商托管层）",
        }
      : o.fulfillment === "实体仓发货"
        ? { title: "实体仓出库", desc: "实体仓拣货打包 · 交接承运商" }
        : o.fulfillment === "采购入仓"
            ? {
                title: "采购入仓",
                desc: "按采购单到货入库存管理 · 回到原订单逐单发货",
              }
            : o.fulfillment === "延期等货"
              ? { title: "等待补货", desc: "延期等货 · 到货后继续履约" }
              : { title: "仓库出库", desc: "拣货打包 · 交接承运商" };
  const logisticsSteps = (o: PlatformOrderRow) => [
    {
      title: "下单提交",
      desc: "订单进入平台处理队列",
      time: o.placedAt,
    },
    {
      title: "平台确认",
      desc: "库存核对 · 打印发货任务",
      time: "时间未记录",
    },
    { ...warehouseStep(o), time: o.shippedAt || "发货时间未记录" },
    {
      title: "运输派送",
      desc: `承运中 · 目的地 ${o.recipientCity}`,
      time: "运输时间未记录",
    },
    {
      title: "签收完成",
      desc: `${o.recipientName} 签收`,
      time: ["已签收", "已完成"].includes(o.status) ? "签收时间未记录" : "待签收",
    },
  ];
  const logisticsProgress = (status: string) =>
    status === "待确认" || status === "待处理" || status === "待采购" || status === "采购处理中"
      ? 1
      : status === "待发货"
        ? 2
        : status === "已发货"
          ? 3
          : ["已签收", "已完成"].includes(status)
            ? 5
            : 3;

  const allPlatformOrders = [...channelOrders, ...retailOrders];
  const outboundOrders = allPlatformOrders.filter((order) => order.source !== "agent_stock");
  const pickupOrders = allPlatformOrders.filter(
    (order) =>
      order.deliverTo === "cloud_warehouse" &&
      ["待渠道提货", "已入云仓", "已提货"].includes(order.status),
  );
  const pendingPickupOrders = pickupOrders.filter((order) => order.status !== "已提货");

  const typeTabs = [
    { id: "all" as const, label: "出货订单" },
    { id: "channel_biz" as const, label: "下级订单" },
    { id: "pickup" as const, label: "提货订单" },
  ];
  const pagerRuleText = orderType === "all"
    ? statusFilter === "全部" ? "出货订单" : `${statusFilter}订单`
    : orderType === "channel_biz"
      ? channelBizView === "channels"
        ? statusFilter === "全部" ? "合作渠道" : `${statusFilter}渠道`
        : statusFilter === "全部" ? "下级订单" : `${statusFilter}下级订单`
      : statusFilter === "全部" ? "提货订单逐单查看" : `${statusFilter}提货订单`;
  const tabRules: Record<(typeof typeTabs)[number]["id"], string[]> = {
    all: [
      "出货订单是平台收到客户或渠道订单后形成的原始订单，按库存、采购入库和发货状态推进。",
      "订单号、收件人、地址、包裹和物流单号保持独立；库存不足时才进入采购入库流程。",
    ],
    channel_biz: [
      "下级订单用于查看渠道旗下客户的订单、提交进度和发货结果。",
      "平台可以据此核对渠道是否及时提交、平台是否已处理，以及订单是否完成。",
    ],
    pickup: [
      "提货订单不是新的采购单，而是货物已进入云仓并归属渠道货权后的提货队列。",
      "渠道发起提货，平台确认提货数量后扣减云仓货权，并回写原平台订单状态。",
    ],
  };

  const chipsByType: Record<"all" | "pickup" | "channel_biz", string[]> = {
    all: ["全部", "待处理", "待发货", "已发货", "已完成", "售后"],
    pickup: ["全部", "待提货", "已提货", "异常"],
    channel_biz: ["全部", "待平台处理", "待渠道发货", "已发货", "已完成", "售后", "已逾期"],
  };
  const currentChips = chipsByType[orderType];

  const rowsByType: Record<"all" | "pickup", PlatformOrderRow[]> = {
    all: outboundOrders,
    pickup: pickupOrders,
  };

  const channelBizList = Object.entries(
    salesOrders.reduce<Record<string, { sales: number; orders: number }>>(
      (acc, order) => {
        acc[order.agentName] = acc[order.agentName] || { sales: 0, orders: 0 };
        acc[order.agentName].sales += Number(order.amount.replace(/[^0-9.-]/g, "")) || 0;
        acc[order.agentName].orders += 1;
        return acc;
      },
      {},
    ),
  )
    .map(([name, stat]) => ({
      name,
      ...stat,
      ...(channelBusinessStats[name] || {
        level: "D5 · 分公司合伙人",
        city: "—",
        pendingSubmit: 0,
        timelyRate: "—",
        avgSubmit: "—",
      }),
    }))
    .sort((a, b) => b.sales - a.sales);

  const isLateChannel = (rate: string) => (parseInt(rate, 10) || 100) < 70;
  const isOverdueOrder = isChannelOrderOverdue;
  const isAfterSaleOrder = (order: PlatformOrderRow) => Boolean(order.cancellation) || ["退款", "部分退款", "售后调整"].includes(order.status);
  const channelStatusMatches = (channelName: string, status: string) => {
    if (status === "全部") return true;
    const orders = salesOrders.filter((order) => order.agentName === channelName);
    if (status === "待平台处理") return orders.some((order) => ["待处理", "处理中"].includes(order.status));
    if (status === "待渠道发货") return orders.some((order) => order.status === "待发货");
    if (status === "已发货") return orders.some((order) => order.status === "已发货");
    if (status === "已完成") return orders.some((order) => ["已签收", "已完成"].includes(order.status));
    if (status === "售后") return orders.some(isAfterSaleOrder);
    if (status === "已逾期") return orders.some(isOverdueOrder);
    return false;
  };
  const bizChipCount = (chip: string) =>
    channelBizList.filter((channel) => channelStatusMatches(channel.name, chip)).length;
  const channelOrderChipCount = (chip: string) => {
    if (chip === "全部") return salesOrders.length;
    return salesOrders.filter((order) =>
      (chip === "待平台处理" && ["待处理", "处理中"].includes(order.status))
      || (chip === "待渠道发货" && order.status === "待发货")
      || (chip === "已发货" && order.status === "已发货")
      || (chip === "已完成" && ["已签收", "已完成"].includes(order.status))
      || (chip === "售后" && isAfterSaleOrder(order))
      || (chip === "已逾期" && isOverdueOrder(order)),
    ).length;
  };

  const orderStatusMatches = (order: PlatformOrderRow, status: string) => {
    const displayStatus = orderDisplayStatus(order, "all");
    if (status === "全部") return true;
    if (status === "待处理") return ["待处理", "待财务确认"].includes(displayStatus);
    if (status === "待发货") return displayStatus === "待发货";
    if (status === "已发货") return displayStatus === "已发货";
    if (status === "已完成") return displayStatus === "已完成";
    if (status === "售后") return displayStatus === "售后" || displayStatus === "已拒绝";
    if (status === "待提货") return order.status === "待渠道提货" || order.status === "已入云仓";
    if (status === "已提货") return order.status === "已提货";
    if (status === "异常") return ["已取消", "退款", "部分退款", "售后调整"].includes(order.status);
    return displayStatus === status || order.status === status;
  };

  const currentRows: PlatformOrderRow[] = orderType === "channel_biz" ? [] : rowsByType[orderType];
  const chipCount = (chip: string) =>
    orderType === "channel_biz"
      ? channelBizView === "orders" ? channelOrderChipCount(chip) : bizChipCount(chip)
          : chip === "全部"
        ? currentRows.length
        : currentRows.filter((row) => orderStatusMatches(row, chip)).length;

  const currentTotal = orderAmountSum(currentRows);
  const channelOrderTotal = orderAmountSum(salesOrders);
  const channelTodoCount = new Set(salesOrders.filter((order) => !order.cancellation && ["待处理", "处理中", "待发货"].includes(order.status)).map((order) => order.agentName)).size;
  const pendingOrderCount = currentRows.filter((order) => ["待处理", "待财务确认"].includes(orderDisplayStatus(order, "all"))).length;
  const readyToShipOrderCount = currentRows.filter((order) => orderDisplayStatus(order, "all") === "待发货").length;
  const pendingPickupQuantity = pendingPickupOrders.reduce(
    (total, order) => total + order.products.reduce((productTotal, product) => {
      const required = Number(product.quantity.replace(/[^\d.]/g, "")) || 0;
      const picked = (order.pickupAllocations ?? [])
        .filter((allocation) => allocation.productName === product.name)
        .reduce((pickedTotal, allocation) => pickedTotal + allocation.quantity, 0);
      return productTotal + Math.max(0, required - picked);
    }, 0),
    0,
  );
  const summaryPrimaryLabel =
    orderType === "pickup" ? "云仓可提数量" : orderType === "all" ? "待处理订单" : "下级订单合计";
  const summaryPrimaryValue = orderType === "pickup"
    ? `${pendingPickupQuantity} 件`
    : orderType === "all"
      ? `${pendingOrderCount} 单`
      : formatOrderAmount(channelOrderTotal);
  const summarySecondary =
    orderType === "pickup"
        ? { label: "待提货", value: `${pendingPickupOrders.length} 单` }
        : orderType === "all"
          ? { label: "待发货订单", value: `${readyToShipOrderCount} 单` }
        : { label: "合作渠道商", value: `${channelBizList.length} 家` };
  const summaryTertiary =
    orderType === "pickup"
      ? { label: "提货订单", value: `${pickupOrders.length} 单` }
      : orderType === "all"
        ? { label: "订单总额", value: formatOrderAmount(currentTotal) }
        : { label: "待办渠道", value: `${channelTodoCount} 家` };

  const matchesQuery = (fields: (string | undefined)[]) =>
    !query.trim() || fields.some((field) => (field || "").toLowerCase().includes(query.trim().toLowerCase()));

  const filteredOrders =
    orderType !== "channel_biz"
      ? currentRows.filter((order) => {
          const fulfillmentOk = orderType !== "all" || fulfillmentFilter === "全部履约方式" || fulfillmentLabel(order.fulfillment) === fulfillmentFilter;
          return fulfillmentOk && orderStatusMatches(order, statusFilter) && matchesQuery([order.id, order.agentName, order.recipientName, order.recipientCity, ...order.products.flatMap((product) => [product.name, product.skuLabel, product.sku])]);
        })
      : [];
  const filteredChannels =
    orderType === "channel_biz"
      ? channelBizList.filter((channel) => {
          const chipOk = channelStatusMatches(channel.name, statusFilter);
          return chipOk && matchesQuery([channel.name, channel.city, channel.level]);
        })
      : [];
  const channelOrderRows = orderType === "channel_biz"
    ? salesOrders.filter((order) => {
        const chipOk = statusFilter === "全部"
          || (statusFilter === "待平台处理" && ["待处理", "处理中"].includes(order.status))
          || (statusFilter === "待渠道发货" && order.status === "待发货")
          || (statusFilter === "已发货" && order.status === "已发货")
          || (statusFilter === "已完成" && ["已签收", "已完成"].includes(order.status))
          || (statusFilter === "售后" && isAfterSaleOrder(order))
          || (statusFilter === "已逾期" && isOverdueOrder(order));
        return chipOk && matchesQuery([order.id, order.agentName, order.recipientName, order.recipientCity, ...order.products.map((product) => product.name)]);
      })
    : [];
  const filteredCount = orderType === "channel_biz"
    ? channelBizView === "orders" ? channelOrderRows.length : filteredChannels.length
    : filteredOrders.length;
  const totalOrderPages = Math.max(1, Math.ceil(filteredCount / orderPageSize));
  const safeOrderPage = Math.min(orderPage, totalOrderPages);
  const sortedOrders = [...filteredOrders].sort((a, b) => orderSort === "amount" ? (Number(b.amount.replace(/[^0-9.-]/g, "")) || 0) - (Number(a.amount.replace(/[^0-9.-]/g, "")) || 0) : b.placedAt.localeCompare(a.placedAt));
  const sortedChannelOrders = [...channelOrderRows].sort((a, b) => orderSort === "amount" ? (Number(b.amount.replace(/[^0-9.-]/g, "")) || 0) - (Number(a.amount.replace(/[^0-9.-]/g, "")) || 0) : b.placedAt.localeCompare(a.placedAt));
  const latestChannelOrderAt = salesOrders.reduce<Record<string, number>>((latest, order) => {
    const match = order.placedAt.match(/^(\d+)\/(\d+) (\d+):(\d+)$/);
    if (match) {
      const [, month, day, hour, minute] = match;
      const timestamp = Number(month) * 1_000_000 + Number(day) * 10_000 + Number(hour) * 100 + Number(minute);
      latest[order.agentName] = Math.max(latest[order.agentName] || 0, timestamp);
    }
    return latest;
  }, {});
  const sortedChannels = [...filteredChannels].sort((a, b) => orderSort === "amount" ? b.sales - a.sales : (latestChannelOrderAt[b.name] || 0) - (latestChannelOrderAt[a.name] || 0));
  const pagedOrders = sortedOrders.slice((safeOrderPage - 1) * orderPageSize, safeOrderPage * orderPageSize);
  const pagedChannelOrders = sortedChannelOrders.slice((safeOrderPage - 1) * orderPageSize, safeOrderPage * orderPageSize);
  const pagedChannels = sortedChannels.slice((safeOrderPage - 1) * orderPageSize, safeOrderPage * orderPageSize);
  const selectedBatchOrders = selectedOrderIds.map((id) => findOrder(id)).filter((order): order is PlatformOrderRow => Boolean(order));
  const canProcureOrder = (order: PlatformOrderRow) => !order.cancellation && !hasActivePurchase(order) && !order.procurementOrderIds?.length && !order.purchaseOrderId && !order.inventoryReservations?.length && /待发货|待处理|待平台处理|库存不足|待补货|待采购|采购处理中/.test(order.status) && order.products.length > 0 && order.products.every((line) => Boolean(resolvePurchaseMasterIdentity(line.name)));
  const batchCanProcure = selectedBatchOrders.length > 0 && selectedBatchOrders.every(canProcureOrder);
  const batchDispatchPlan = (() => {
    const available: WarehouseInventory = Object.fromEntries(Object.entries(inventoryByProduct).map(([name, stock]) => [name, { ...stock }]));
    const warehouses: Record<string, InventoryWarehouse> = {};
    for (const order of selectedBatchOrders) {
      const reservedFor = (productName: string, warehouse: InventoryWarehouse) => order.inventoryReservations?.filter((reservation) => reservation.productName === productName && reservation.warehouse === warehouse).reduce((total, reservation) => total + reservation.quantity, 0) ?? 0;
      const reservedWarehouses = Array.from(new Set(order.inventoryReservations?.map((reservation) => reservation.warehouse) ?? []));
      if (reservedWarehouses.length > 1) return { ready: false, warehouses };
      const shortageFor = (warehouse: InventoryWarehouse) => order.products.reduce((total, product) => total + Math.max((parseInt(product.quantity, 10) || 1) - (available[product.name]?.[warehouse] ?? 0) - reservedFor(product.name, warehouse), 0), 0);
      const cloudShortage = reservedWarehouses.length && reservedWarehouses[0] !== "cloud" ? Number.POSITIVE_INFINITY : shortageFor("cloud");
      const physicalShortage = reservedWarehouses.length && reservedWarehouses[0] !== "physical" ? Number.POSITIVE_INFINITY : shortageFor("physical");
      const warehouse: InventoryWarehouse = cloudShortage <= physicalShortage ? "cloud" : "physical";
      const currentShortage = warehouse === "cloud" ? cloudShortage : physicalShortage;
      if (currentShortage > 0) return { ready: false, warehouses };
      warehouses[order.id] = warehouse;
      for (const product of order.products) {
        if (!available[product.name]) available[product.name] = { cloud: 0, physical: 0 };
        available[product.name][warehouse] -= Math.max(0, (parseInt(product.quantity, 10) || 1) - reservedFor(product.name, warehouse));
      }
    }
    return { ready: selectedBatchOrders.length > 0, warehouses };
  })();
  const batchCanDispatch = batchDispatchPlan.ready;

  // 渠道商销售明细（渠道经营 · 下钻）
  const selectedChannelOrders = selectedChannel
    ? salesOrders.filter((o) => o.agentName === selectedChannel)
    : [];
  const selectedStats = selectedChannel
    ? channelBusinessStats[selectedChannel]
    : undefined;

  const orderTypeFor = (order: PlatformOrderRow): "all" | "retail" =>
    "all";

  const channelFollowUpLabel = (order: PlatformOrderRow) => {
    const handler = currentOrderHandler(order);
    if (!handler) return "查看处理进度";
    if (channelReminderCoolingDown(order)) return "已记录催办";
    return handler.kind === "platform" ? "催平台处理" : "催渠道发货";
  };

  const channelReminderCoolingDown = (order: PlatformOrderRow) => {
    const latest = order.followUps?.filter((event) => event.kind === "reminder").at(-1);
    return Boolean(latest && Date.now() - new Date(latest.at).getTime() < 30 * 60 * 1000);
  };

  const recordChannelFollowUp = (
    order: PlatformOrderRow,
    kind: "reminder" | "phone" | "escalation",
    target: string,
  ) => {
    if (kind === "reminder" && channelReminderCoolingDown(order)) {
      toast.info("30 分钟内已记录过催办");
      return;
    }
    updateOrder(order.id, {
      followUps: [...(order.followUps || []), { at: new Date().toISOString(), kind, target }],
    });
    toast.info(kind === "phone" ? "已记录人工联系" : "已记录催办，尚未发送通知");
  };

  // 卡片操作按钮：驱动状态机 / 打开二级页 / 跳转
  const handleAction = (e: MouseEvent, o: PlatformOrderRow) => {
    e.stopPropagation();
    if (orderType === "channel_biz") {
      if (["待处理", "处理中", "待发货"].includes(o.status)) {
        const handler = currentOrderHandler(o);
        if (handler) recordChannelFollowUp(o, "reminder", handler.name);
        else setSelectedOrderId(o.id);
        return;
      }
      if (o.status === "已发货") {
        setLogisticsOrderId(o.id);
        return;
      }
      setSelectedOrderId(o.id);
      return;
    }
    if (hasActivePurchase(o)) return;
    const type = orderTypeFor(o);
    const status = orderDisplayStatus(o, type);
    if (status === "待提货") {
      onBeginPickup(o);
      return;
    }
    if (status === "待确认" || status === "待处理" || status === "待我确认") {
      setDispatchOrderId(o.id);
      return;
    }
    if (status === "待递交平台") {
      setDispatchOrderId(o.id);
      return;
    }
    if (status === "等待上级处理") {
      setLogisticsOrderId(o.id);
      return;
    }
    if (status === "待发货") {
      setDispatchOrderId(o.id);
      return;
    }
    if (status === "已发货") {
      setLogisticsOrderId(o.id);
      return;
    }
    setSelectedOrderId(o.id);
  };

  // 详情页主操作（按状态流转）
  const detailPrimary = (
    o: PlatformOrderRow,
  ): { label: string; run: () => void } => {
    const type = orderTypeFor(o);
    const status = orderDisplayStatus(o, type);
    if (orderType === "channel_biz") {
      if (["待处理", "处理中", "待发货"].includes(o.status))
        return {
          label: channelFollowUpLabel(o),
          run: () => {
            const handler = currentOrderHandler(o);
            if (handler) recordChannelFollowUp(o, "reminder", handler.name);
            else toast.info("当前处理人待确认，暂不能催办");
          },
        };
      if (o.status === "已发货")
        return {
          label: "查看物流",
          run: () => {
            setSelectedOrderId(null);
            setLogisticsOrderId(o.id);
          },
        };
      return { label: "关闭", run: closeOrderDetail };
    }
    if (o.cancellation) return { label: "关闭", run: closeOrderDetail };
    if (hasActivePurchase(o)) return { label: "关闭", run: closeOrderDetail };
    if (status === "待提货")
      return {
        label: "提货",
        run: () => {
          closeOrderDetail();
          onBeginPickup(o);
        },
      };
    if (status === "待确认" || status === "待我确认")
      return {
        label: "库存发货",
        run: () => {
          setSelectedOrderId(null);
          setDispatchOrderId(o.id);
        },
      };
    if (status === "待处理")
      return {
        label: "库存发货",
        run: () => {
          setSelectedOrderId(null);
          setDispatchOrderId(o.id);
        },
      };
    if (status === "待发货")
      return {
        label: "库存发货",
        run: () => { setSelectedOrderId(null); setDispatchOrderId(o.id); },
      };
    if (status === "已发货")
      return {
        label: "查看物流",
        run: () => {
          setSelectedOrderId(null);
          setLogisticsOrderId(o.id);
        },
      };
    if (status === "售后") return { label: "处理售后", run: () => { setAfterSaleOrderId(o.id); setAfterSaleType("refund"); setAfterSaleAmount(""); } };
    return { label: "查看详情", run: () => {} };
  };

  // 费用构成（详情页）
  const feeRows = (o: PlatformOrderRow) => {
    const gross = o.products.reduce(
      (sum, p) => sum + (Number(p.amount.replace(/[^0-9.-]/g, "")) || 0),
      0,
    );
    const refundTotal = o.products.reduce(
      (sum, p) =>
        sum +
        (Math.abs(Number((p.refund || "").replace(/[^0-9.-]/g, ""))) || 0),
      0,
    );
    const rows = [
      { label: "商品金额", value: formatOrderAmount(gross) },
      { label: "运费", value: formatOrderAmount(o.shippingFee ?? 0) },
    ];
    if (refundTotal > 0)
      rows.push({
        label: "退款",
        value: `−${formatOrderAmount(refundTotal).slice(1)}`.replace(
          "−¥",
          "−¥",
        ),
      });
    rows.push({ label: o.financeStatus === "confirmed" ? "实收金额" : "订单金额", value: o.amount, strong: true });
    return rows;
  };

  const renderOrderCard = (o: PlatformOrderRow, index: number) => {
    const isRetail = o.source === "retail";
    const orderTypeForRow = orderTypeFor(o);
    const displayStatus = orderType === "channel_biz" && ["待处理", "处理中", "待发货"].includes(o.status)
      ? o.status === "待发货" ? "待渠道发货" : "待平台处理"
      : orderDisplayStatus(o, orderTypeForRow);
    const actionLabel = orderType === "channel_biz" && ["待处理", "处理中", "待发货"].includes(o.status)
      ? channelFollowUpLabel(o)
      : orderActionLabel(o, orderTypeForRow);
    const hasCardAction = !hasActivePurchase(o) && actionLabel !== "查看详情" && actionLabel !== "已完成" && !(displayStatus === "已发货" && actionLabel === "查看物流");
    const canChooseShipping = orderType !== "channel_biz" && ["待处理", "待确认", "待发货", "待采购", "采购处理中", "处理中"].includes(o.status) && !hasActivePurchase(o) && o.financeStatus !== "pending";
    const isPending = ["待确认", "待处理", "待我确认", "待我处理", "待发货", "待平台处理", "待渠道发货"].includes(displayStatus);
    const isCancelled = displayStatus === "已拒绝";
    const relationshipNodes = getOrderRelationshipNodes(o);
    const relationNodes = getOrderRelationNodes(o);
    const handler = orderType === "channel_biz" ? currentOrderHandler(o) : null;
    const remindOnCooldown = orderType === "channel_biz" && channelReminderCoolingDown(o);
    const inventoryPlan = planOrderInventory(o);
    const primaryProduct = o.products[0];
    const additionalProductCount = Math.max(o.products.length - 1, 0);
    const refundLabel = o.products.find((product) => product.refund)?.refund;
    const actionHint = o.cancellation || hasActivePurchase(o) || ["已发货", "已签收", "已完成", "已取消", "已提货"].includes(o.status)
      ? null
      : o.financeStatus === "pending" ? "待核款"
      : null;
    const statusStyle = isCancelled
      ? "bg-gray-100 text-gray-500"
      : isPending
        ? "bg-[#CCFF00] text-black border-black/20"
        : displayStatus === "已发货"
          ? "bg-[#DCEAFF] text-[#174A8A] border-[#7BAAF7]"
          : displayStatus === "已完成"
            ? "bg-[#DDF7E5] text-[#176B2C] border-[#7DCB91]"
            : displayStatus === "售后"
              ? "bg-red-50 text-red-600"
              : "bg-gray-100 text-gray-700";

    return (
      <motion.div
        key={o.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.04, duration: 0.25 }}
        onClick={() => batchMode ? setSelectedOrderIds((current) => current.includes(o.id) ? current.filter((id) => id !== o.id) : [...current, o.id]) : setSelectedOrderId(o.id)}
        className={`cursor-pointer rounded-[18px] border border-gray-100 bg-white p-3 shadow-[0_5px_16px_rgba(0,0,0,0.06)] transition-all active:scale-[0.99] ${
          isCancelled
            ? "border-gray-200 opacity-70"
            : "border-gray-200 hover:border-gray-300"
        }`}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-gray-100 pb-2.5">
          {batchMode && <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${selectedOrderIds.includes(o.id) ? "border-black bg-black" : "border-gray-300 bg-white"}`} aria-label={selectedOrderIds.includes(o.id) ? "已选择订单" : "选择订单"}>{selectedOrderIds.includes(o.id) && <Check className="h-3 w-3 text-[#CCFF00]" />}</span>}
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="font-mono text-[11px] font-black text-gray-950">{o.id}</span>
            {o.linkedOrderId && <button type="button" aria-label={`打开关联订单 ${o.linkedOrderId}`} onClick={event => { event.stopPropagation(); if (findOrder(o.linkedOrderId!)) setSelectedOrderId(o.linkedOrderId!); else setMissingLinkedOrder(o.linkedOrderId); }} className="text-left font-mono text-[10px] font-black text-[#557400]">关联 {o.linkedOrderId}</button>}
          </div>
          <span className="shrink-0 text-[10px] font-medium text-gray-500">下单 {o.placedAt}</span>
          {(o.shippedAt || ["已发货", "已签收", "已完成"].includes(o.status)) && <span className="shrink-0 text-[10px] font-medium text-gray-500">发货 {o.shippedAt || "时间未记录"}</span>}
          <span className={`ml-auto shrink-0 rounded-full border border-black/15 px-2.5 py-1 text-[11px] font-black shadow-sm ${statusStyle}`}>{displayStatus}</span>
        </div>
        <OrderCardContent
          typographyProfile="supplier-settlement"
          relationshipOnly={orderType === "channel_biz"}
          chainStatus={handler?.kind === "platform" ? "平台处理中" : undefined}
          hint={actionHint}
          parties={relationshipNodes.map((relationship, nodeIndex) => {
            const node = relationship.nodeName;
            const profile = agentProfileByName[node];
            return {
              name: profile?.name || node,
              detail: profile?.phone || (node === o.recipientName ? o.recipientPhone : undefined),
              badge: profile?.grade || (node === o.recipientName ? "客户" : "渠道"),
              badgeClass: profile ? gradeColor(profile.grade) : "bg-gray-600 text-white",
              roleLabel: orderType === "channel_biz" ? relationshipLabel(relationship.relation, nodeIndex) : nodeIndex === 0 ? "下单人" : undefined,
              isCurrent: handler?.nodeName === node,
              linkLabel: "递交",
              avatar: agentAvatarUrl(node),
              onOpen: () => {
                setSelectedOrderId(o.id);
                setSelectedChainNode({ orderId: o.id, nodeName: node, nodeIndex });
              },
            };
          })}
          products={o.products.map(product => ({name:product.name,image:orderProductImageByName[product.name],specification:product.skuLabel || product.sku,quantity:product.quantity,amount:product.amount,unitPrice:product.unitPrice}))}
          settlement={{ goodsLabel:"商品金额", goods:formatOrderAmount(o.products.reduce((sum,product)=>sum+(Number(product.amount.replace(/[^0-9.-]/g,""))||0),0)), refund:formatRefundOrderAmount(o.refundAmount), freight:o.shippingFee == null || o.shippingFee === 0 ? "¥0" : formatOrderAmount(o.shippingFee), promotions:promotionMoneyItems(o.promotions), totalLabel:"合计",total:o.amount }}
          recipient={{ name: o.recipientName, phone: o.recipientPhone, address: addressOf(o) }}
        />
        {orderType === "pickup" && o.pickupAllocations?.length ? (
          <div className="mt-1.5 rounded-[10px] bg-[#F7F9FB] px-2.5 py-1.5 text-[9px] font-bold text-gray-600">
            <span className="text-gray-400">已提给下属渠道</span>
            {o.pickupAllocations.map((allocation) => (
              <span key={`${allocation.pickedUpAt}-${allocation.targetSubChannelId}`} className="ml-2 text-gray-800">
                {allocation.targetSubChannelName} {allocation.quantity}件
              </span>
            ))}
          </div>
        ) : null}
        {o.rejectReason && <p className="mt-2 rounded-xl bg-amber-50 p-2 text-[9px] text-amber-700">取消原因：{o.rejectReason}</p>}



        {!batchMode && (canChooseShipping || hasCardAction) && <div className="mt-2 border-t border-gray-100 pt-2">
          <div className="mini-order-actions">
            {canChooseShipping ? <>{canProcureOrder(o) && <button type="button" onClick={event => { event.stopPropagation(); beginProcurement(o); }} className="mini-button mini-button--secondary">进货发货</button>}<button type="button" disabled={!inventoryPlan.ready} onClick={event => { event.stopPropagation(); setDispatchOrderId(o.id); }} className={`mini-button ${inventoryPlan.ready ? "mini-button--secondary" : "mini-button--disabled"}`}>库存发货</button></> : hasCardAction && <button
              onClick={(e) => handleAction(e, o)}
              disabled={remindOnCooldown}
              className={`mini-button ${remindOnCooldown ? "mini-button--disabled" : "mini-button--primary"}`}
            >{actionLabel}</button>}
          </div>
        </div>}
      </motion.div>
    );
  };

  const renderSheet = (
    open: boolean,
    onClose: () => void,
    children: ReactNode,
  ) => (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 z-40 bg-black/45"
          />
          <motion.div
            key="sheet"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              type: "tween",
              duration: 0.26,
              ease: [0.32, 0.72, 0, 1],
            }}
            className="absolute inset-x-0 bottom-0 z-50 flex max-h-[88%] flex-col rounded-t-[28px] bg-white shadow-2xl"
          >
            <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-gray-200" />
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">
      {/* 荧光绿头部：与进货采购一致 */}
      <div className="bg-[#CCFF00] rounded-b-[24px] shadow-sm relative overflow-hidden shrink-0 z-30 p-3">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />

        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-1.5">
            <div className="flex min-w-0 flex-1 bg-black/10 p-0.5 rounded-[13px]">
              {typeTabs.map((tab) => {
                const active = orderType === tab.id;
                return (
                  <div key={tab.id} className="relative min-w-0 flex-1">
                    <button
                      onClick={() => {
                        setOrderType(tab.id);
                        setStatusFilter(chipsByType[tab.id][0]);
                        setFulfillmentFilter("全部履约方式");
                        setShowFulfillmentFilter(false);
                        setSelectedChannel(null);
                        if (tab.id === "channel_biz") setChannelBizView("orders");
                        setBatchMode(false);
                        setSelectedOrderIds([]);
                        setOrderPage(1);
                      }}
                      className={`flex h-8 w-full items-center justify-center gap-1 rounded-[10px] pr-5 text-[10px] font-black transition-all ${active ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/65 hover:text-black/80"}`}
                    >
                      {tab.id === "pending" && <Clock className="h-3 w-3" />}
                      {tab.id === "all" && <Package className="h-3 w-3" />}
                      {tab.id === "procurement" && <ShoppingCart className="h-3 w-3" />}
                      {tab.id === "pickup" && <Building className="h-3 w-3" />}
                      {tab.id === "channel_biz" && <BarChart3 className="h-3 w-3" />}
                      <span className="truncate">{tab.label}</span>
                    </button>
                    <BusinessRuleNote
                      title={`${tab.label}说明`}
                      children={tabRules[tab.id]}
                      className={`absolute right-0.5 top-1/2 -translate-y-1/2 ${active ? "text-[#CCFF00] hover:bg-white/15 hover:text-white" : "text-black/45"}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* 对应数据卡片：随 Tab 联动 */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-[14px] bg-black p-2.5">
              <div className="text-[8px] font-black text-white/55">
                {summaryPrimaryLabel}
              </div>
              <div className="mt-1 font-mono text-[16px] font-black leading-none text-[#CCFF00]">
                {summaryPrimaryValue}
              </div>
            </div>
            <div className="rounded-[14px] border border-black/10 bg-white p-2.5 shadow-sm">
              <div className="text-[8px] font-black text-gray-500">
                {summarySecondary.label}
              </div>
              <div className="mt-1 font-mono text-[16px] font-black leading-none text-gray-950">
                {summarySecondary.value}
              </div>
            </div>
            <div className="rounded-[14px] border border-black/10 bg-white p-2.5 shadow-sm">
              <div className="text-[8px] font-black text-gray-500">
                {summaryTertiary.label}
              </div>
              <div className="mt-1 truncate font-mono text-[16px] font-black leading-none text-gray-950">
                {summaryTertiary.value}
              </div>
            </div>
          </div>

          {/* 搜索：与进货采购同款设计 */}
          <div className="relative bg-black/10 p-1.5 rounded-[13px] flex items-center gap-1">
            <div className="flex-1 min-w-0 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-2.5">
              <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(event) => { setQuery(event.target.value); setOrderPage(1); }}
                placeholder={
                  orderType === "channel_biz"
                    ? channelBizView === "channels" ? "搜渠道商、城市" : "搜订单号、商品、渠道"
                    : orderType === "pickup"
                      ? "搜索订单号、渠道商、云仓..."
                      : "搜索订单号、商品、渠道商..."
                }
                className="flex-1 min-w-0 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="清除搜索"
                  className="shrink-0 text-gray-400"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
            {orderType === "channel_biz" && !selectedChannel && (
              <div role="group" aria-label="下级订单查看方式" className="flex h-7 shrink-0 items-center rounded-[8px] bg-white/65 p-0.5 shadow-sm">
                {([ ["orders", "订单", LayoutList], ["channels", "渠道", Users] ] as const).map(([view, label, Icon]) => (
                  <button
                    key={view}
                    type="button"
                    aria-label={`按${label}查看`}
                    aria-pressed={channelBizView === view}
                    onClick={() => {
                      if (channelBizView === view) return;
                      setChannelBizView(view);
                      setQuery("");
                      setStatusFilter("全部");
                      setOrderPage(1);
                    }}
                    className={`flex h-6 min-w-[46px] items-center justify-center gap-0.5 rounded-[6px] px-1 text-[9px] font-black transition-colors ${channelBizView === view ? "bg-black text-[#CCFF00]" : "text-black/65"}`}
                  >
                    <Icon className="h-3 w-3" />{label}
                  </button>
                ))}
              </div>
            )}
            <button type="button" aria-label="切换订单排序" onClick={() => { setOrderSort((sort) => sort === "latest" ? "amount" : "latest"); setOrderPage(1); }} className="flex h-7 shrink-0 items-center gap-0.5 rounded-[8px] bg-white px-2 text-[8px] font-black text-gray-700 shadow-sm"><ArrowUpDown className="h-2.5 w-2.5" />{orderSort === "latest" ? "最新" : "金额"}</button>
            {orderType !== "channel_biz" && <button type="button" aria-label="批量操作订单" onClick={() => { setBatchMode((active) => !active); setSelectedOrderIds([]); }} className={`flex h-7 shrink-0 items-center gap-0.5 rounded-[8px] px-2 text-[8px] font-black shadow-sm ${batchMode ? "bg-black text-[#CCFF00]" : "bg-white text-gray-700"}`}><Layers className="h-2.5 w-2.5" />{batchMode ? `${selectedOrderIds.length}单` : "批量"}</button>}
            {orderType === "all" && <button type="button" aria-label="履约方式筛选" onClick={() => setShowFulfillmentFilter((open) => !open)} className={["flex h-7 shrink-0 items-center gap-0.5 rounded-[8px] px-2 text-[8px] font-black shadow-sm", fulfillmentFilter === "全部履约方式" ? "bg-white text-gray-700" : "bg-black text-[#CCFF00]"].join(" ")}><Filter className="h-2.5 w-2.5" />筛选</button>}
            {showFulfillmentFilter && orderType === "all" && <div className="absolute right-1 top-[calc(100%+6px)] z-30 w-40 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl"><p className="px-2 pb-1 text-[9px] font-black text-gray-400">履约方式</p>{["全部履约方式", "云仓发货", "实体仓发货", "采购入库后发货"].map((method) => <button key={method} type="button" onClick={() => { setFulfillmentFilter(method); setShowFulfillmentFilter(false); setOrderPage(1); }} className={["flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[10px] font-black", fulfillmentFilter === method ? "bg-black text-[#CCFF00]" : "text-gray-700 hover:bg-gray-50"].join(" ")}>{method === "全部履约方式" ? "全部" : method}{fulfillmentFilter === method && <Check className="h-3 w-3" />}</button>)}</div>}
          </div>
        </div>
      </div>

      {/* 内容区：随 Tab 切换重挂载入场（不用 AnimatePresence 退出管理，避免退出动画挂起卡死） */}
      <div className="flex-1 overflow-y-auto">
        <motion.div
          key={orderType}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="pb-8"
        >
          {/* 订单状态筛选：header 下方 · 表单上方（吸顶） */}
          <div className="sticky top-0 z-10 bg-[#F5F7F9] px-4 pb-1 pt-2.5">
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex min-w-max gap-1.5 pb-2">
                {currentChips.map((chip) => {
                  const active = statusFilter === chip;
                  const count = chipCount(chip);
                  return (
                    <button
                      key={chip}
                      onClick={() => { setStatusFilter(chip); setOrderPage(1); }}
                      className={`h-[26px] shrink-0 whitespace-nowrap rounded-full border px-2.5 text-[10px] font-black transition-all ${active ? "border-black bg-black text-[#CCFF00] shadow-[0_2px_6px_rgba(0,0,0,0.10)]" : "border-gray-200 bg-white text-gray-700 shadow-[0_1px_4px_rgba(0,0,0,0.035)]"}`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>
            <CompactListPager
              label={pagerRuleText}
              count={filteredCount}
              countText={`共 ${filteredCount} ${orderType === "channel_biz" && channelBizView === "channels" ? "家" : "单"}`}
              currentPage={safeOrderPage}
              totalPages={totalOrderPages}
              itemsPerPage={orderPageSize}
              pageSizeOptions={[5, 10, 20, 50]}
              onItemsPerPageChange={(size) => { setOrderPageSize(size); setOrderPage(1); }}
              onPageChange={setOrderPage}
              viewControl={statusFilter !== currentChips[0] || query ? (
                <span className="flex h-5 shrink-0 items-center rounded-[6px] border border-[#D7E8A0] bg-[#F1FFD0] px-1.5 text-[8px] font-black text-[#557400]">已筛选</span>
              ) : undefined}
            />
          </div>

          {/* 渠道进货单 / 代发单订单卡 */}
          {orderType !== "channel_biz" && (
            <div className="space-y-2.5 px-4 pt-3">
              {batchMode && <div className="flex items-center justify-between rounded-xl border border-[#D7FF4A] bg-[#FAFFF0] px-3 py-2 text-[10px] font-black text-[#557400]"><span>已选择 {selectedOrderIds.length} 单</span><button type="button" onClick={() => setSelectedOrderIds(pagedOrders.map((order) => order.id))} className="rounded-lg bg-black px-2 py-1 text-[#CCFF00]">选择本页</button></div>}
              {pagedOrders.map(renderOrderCard)}
              {!filteredOrders.length && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-14">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-gray-200 bg-gray-100">
                    <Package className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="mt-4 text-[13px] font-black text-gray-900">
                    没有匹配的订单
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-gray-400">
                    调整筛选或搜索条件试试
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 下级订单：逐单监管 */}
          {orderType === "channel_biz" && channelBizView === "orders" && !selectedChannel && (
            <div className="space-y-2.5 px-4 pt-3">
              {pagedChannelOrders.map(renderOrderCard)}
              {!channelOrderRows.length && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-14">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-gray-200 bg-gray-100">
                    <Package className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="mt-4 text-[13px] font-black text-gray-900">没有匹配的下级订单</p>
                  <p className="mt-1 text-[11px] font-medium text-gray-400">调整筛选或搜索条件试试</p>
                </div>
              )}
            </div>
          )}

          {/* 下级订单：按渠道聚合监管 */}
          {orderType === "channel_biz" && channelBizView === "channels" && !selectedChannel && (
            <div className="space-y-2.5 px-4 pt-3">
              {pagedChannels.map((c, index) => {
                const late = isLateChannel(c.timelyRate);
                const latestOrder = salesOrders.filter((order) => order.agentName === c.name).sort((a, b) => b.placedAt.localeCompare(a.placedAt))[0];
                return (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.25 }}
                    className="rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-[14px] font-black text-[#CCFF00]">
                        {c.name[0]}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[12px] font-black text-gray-950">
                            {c.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-black ${c.level.includes("金牌") ? "bg-amber-100 text-amber-700" : c.level.includes("银牌") ? "bg-gray-200 text-gray-600" : "bg-orange-100 text-orange-700"}`}
                          >
                            {c.level}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[8px] font-bold text-gray-400">
                          {c.city} · 本期 {c.orders} 单销售
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-mono text-[13px] font-black text-gray-950">
                          {formatOrderAmount(c.sales)}
                        </div>
                        <div className="text-[8px] font-bold text-gray-400">
                          本期销售
              </div>
            </div>
            </div>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      <div
                        className={`rounded-xl p-1.5 text-center ${c.pendingSubmit > 0 ? "bg-amber-50" : "bg-gray-50"}`}
                      >
                        <div className="text-[8px] font-bold text-gray-500">
                          待提交
                        </div>
                        <div
                          className={`mt-0.5 text-[11px] font-black ${c.pendingSubmit > 0 ? "text-amber-600" : "text-gray-900"}`}
                        >
                          {c.pendingSubmit} 单
                        </div>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-1.5 text-center">
                        <div className="text-[8px] font-bold text-gray-500">
                          提交及时率
                        </div>
                        <div
                          className={`mt-0.5 text-[11px] font-black ${late ? "text-red-500" : "text-gray-900"}`}
                        >
                          {c.timelyRate}
                        </div>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-1.5 text-center">
                        <div className="text-[8px] font-bold text-gray-500">
                          平均提交
                        </div>
                        <div className="mt-0.5 text-[11px] font-black text-gray-900">
                          {c.avgSubmit}
                        </div>
                      </div>
                    </div>
                    {latestOrder && <div className="mt-2 rounded-xl border border-gray-100 bg-gray-50 px-2.5 py-2"><div className="flex items-center justify-between"><span className="text-[9px] font-black text-gray-500">最新订单</span><span className="font-mono text-[8px] font-bold text-gray-400">{latestOrder.id} · {latestOrder.placedAt}</span></div><div className="mt-1 flex items-center justify-between gap-2"><span className="min-w-0 truncate text-[10px] font-black text-gray-900">{latestOrder.products[0]?.name || "渠道客户订单"} · {latestOrder.totalQuantity}</span><span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[8px] font-black text-gray-600">{orderDisplayStatus(latestOrder, "all")}</span></div></div>}
                    <div className="mt-2 flex gap-1.5">
                      {c.pendingSubmit > 0 && <button
                        onClick={() => toast.success(`已提醒 ${c.name} 提交 ${c.pendingSubmit} 笔待处理订单`)}
                        className="flex h-8 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 px-2 text-[9px] font-black text-amber-700 transition-all active:scale-[0.98]"
                      >
                        催提交
                      </button>}
                      <button
                        onClick={() => setSelectedChannel(c.name)}
                        className="flex h-8 flex-1 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00] shadow-sm transition-all active:scale-[0.98]"
                      >
                        查看该渠道订单
                      </button>
                      <button
                        onClick={() => onNavigate("agent_management")}
                        className="flex h-8 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-3 text-[10px] font-black text-gray-600 transition-all active:scale-[0.98]"
                      >
                        渠道商资料
                      </button>
                    </div>
                  </motion.div>
                );
              })}
              {!filteredChannels.length && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-14">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-gray-200 bg-gray-100">
                    <BarChart3 className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="mt-4 text-[13px] font-black text-gray-900">
                    没有匹配的渠道商
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-gray-400">
                    调整筛选或搜索条件试试
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 渠道经营：单个渠道商销售明细（下钻） */}
          {orderType === "channel_biz" && channelBizView === "channels" && selectedChannel && (
            <div className="space-y-2.5 px-4 pt-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                <button
                  onClick={() => setSelectedChannel(null)}
                  className="flex items-center gap-1 text-[10px] font-black text-gray-500"
                >
                  <ArrowLeft className="h-3 w-3" />
                  返回渠道列表
                </button>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black text-[15px] font-black text-[#CCFF00]">
                    {selectedChannel[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-black text-gray-950">
                        {selectedChannel}
                      </span>
                      {selectedStats && (
                        <span
                          className={`shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-black ${selectedStats.level.includes("金牌") ? "bg-amber-100 text-amber-700" : selectedStats.level.includes("银牌") ? "bg-gray-200 text-gray-600" : "bg-orange-100 text-orange-700"}`}
                        >
                          {selectedStats.level}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-[9px] font-bold text-gray-400">
                      {selectedStats?.city || "—"} · 提交及时率{" "}
                      {selectedStats?.timelyRate || "—"} · 平均提交{" "}
                      {selectedStats?.avgSubmit || "—"}
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate("agent_management")}
                    className="shrink-0 rounded-xl border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-[9px] font-black text-gray-600 transition-all active:scale-[0.98]"
                  >
                    资料 →
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <div className="rounded-xl bg-gray-950 p-2 text-center">
                    <div className="text-[8px] font-bold text-white/55">
                      本期销售
                    </div>
                    <div className="mt-0.5 font-mono text-[13px] font-black text-[#CCFF00]">
                      {formatOrderAmount(orderAmountSum(selectedChannelOrders))}
                    </div>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-2 text-center">
                    <div className="text-[8px] font-bold text-gray-500">
                      销售订单
                    </div>
                    <div className="mt-0.5 font-mono text-[13px] font-black text-gray-950">
                      {selectedChannelOrders.length} 单
                    </div>
                  </div>
                </div>
              </div>
              {selectedChannelOrders.map(renderOrderCard)}
              {!selectedChannelOrders.length && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-10">
                  <p className="text-[12px] font-black text-gray-900">
                    本期暂无销售订单
                  </p>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {batchMode && orderType !== "channel_biz" && selectedOrderIds.length > 0 && <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[430px] items-center gap-2 border-t border-white/20 bg-black px-3 py-3 shadow-2xl"><div className="min-w-0 flex-1"><p className="text-[11px] font-black text-white">已选 {selectedOrderIds.length} 单</p><p className="text-[9px] text-white/55">{batchCanProcure ? "按商品、供应商、报价配置拆 PO，可跨项目" : "所选订单含不可采购订单或商品未配置的情况"}</p></div><button type="button" disabled={!batchCanProcure} onClick={() => { const first = selectedBatchOrders[0]; if (first) { beginProcurement(first, selectedOrderIds); setBatchMode(false); setSelectedOrderIds([]); } }} className="rounded-xl bg-[#CCFF00] px-3 py-2 text-[10px] font-black text-black disabled:cursor-not-allowed disabled:opacity-40">合并采购</button><button type="button" disabled={!batchCanDispatch} onClick={() => { setBatchDispatchOrderIds(selectedOrderIds); setBatchDispatchTracking(Object.fromEntries(selectedBatchOrders.map((order) => [order.id, ""]))); setBatchDispatchWarehouses(batchDispatchPlan.warehouses); setBatchMode(false); }} className="rounded-xl border border-white/20 px-3 py-2 text-[10px] font-black text-white disabled:cursor-not-allowed disabled:opacity-30">库存发货</button><button type="button" onClick={() => setSelectedOrderIds([])} className="rounded-xl border border-white/20 px-3 py-2 text-[10px] font-black text-white">清空</button></div>}

      {renderSheet(Boolean(missingLinkedOrder), () => setMissingLinkedOrder(null), <div className="space-y-3 p-4"><h2 className="text-sm font-black">关联订单暂不可用</h2><p className="text-xs text-gray-500">{missingLinkedOrder} 尚未同步或不在当前可查看范围。</p><button onClick={()=>setMissingLinkedOrder(null)} className="mini-button mini-button--secondary">关闭</button></div>)}
      {/* 二级页：订单详情（点击卡片 / 查看详情打开） */}
      {renderSheet(
        !!selectedOrder,
        closeOrderDetail,
        selectedOrder &&
          (() => {
            const o = selectedOrder;
            const primary = detailPrimary(o);
            const isRetail = o.source === "retail";
            const isSelf = o.agentName === o.recipientName;
            const relationshipNodes = getOrderRelationshipNodes(o);
            const relationNodes = getOrderRelationNodes(o);
            const handler = orderType === "channel_biz" ? currentOrderHandler(o) : null;
            const handlerPhone = handler?.nodeName ? agentProfileByName[handler.nodeName]?.phone : undefined;
            const upperNode = handler?.nodeName ? relationNodes[relationNodes.indexOf(handler.nodeName) + 1] : undefined;
            const upperName = upperNode ? agentProfileByName[upperNode]?.name || upperNode : "平台负责人";
            const ordererName = o.agentName;
            const ordererProfile = agentProfileByName[ordererName] || {
              name: ordererName,
              wechatName: `${ordererName}优选`,
              level: "渠道商",
              grade: "D5",
            };
            const relatedSubmissionOrders = [
              o,
              ...salesOrders.filter(
                (order) =>
                  order.id !== o.id &&
                  (order.id === o.linkedOrderId ||
                    order.linkedOrderId === o.id),
                ),
            ].slice(0, 3);
            const progressSteps = [
              { label: "已下单", done: true },
              {
                label: o.deliverTo === "cloud_warehouse" ? "云仓可提" : "已发货",
                done: o.deliverTo === "cloud_warehouse"
                  ? ["待渠道提货", "已提货"].includes(o.status)
                  : Boolean(o.shippedAt),
              },
              {
                label: o.deliverTo === "cloud_warehouse" ? "已提货" : "签收完成",
                done: o.deliverTo === "cloud_warehouse"
                  ? o.status === "已提货"
                  : ["已签收", "已完成"].includes(o.status),
              },
            ];
            return (
              <>
                <div className="flex items-center justify-between px-4 pb-2 pt-2">
                  <div className="text-[13px] font-black text-gray-950">
                    订单详情
                  </div>
                  <button
                    onClick={closeOrderDetail}
                    aria-label="关闭详情"
                    className="rounded-lg bg-gray-100 p-1.5 text-gray-500"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-4">
                  {/* 订单头：黑卡 */}
                  <div className="rounded-2xl bg-gray-950 p-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[13px] font-black text-white">
                        {o.id}
                      </span>
                      <span
                        className={`h-2 w-2 animate-pulse rounded-full ${statusDot(o.status)}`}
                      />
                      <span className="text-[10px] font-bold text-white/70">
                        {orderType === "channel_biz" && ["待处理", "处理中", "待发货"].includes(o.status)
                          ? o.status === "待发货" ? "待渠道发货" : "待平台处理"
                          : orderDisplayStatus(o, orderTypeFor(o))}
                      </span>
                      <span className="ml-auto font-mono text-[18px] font-black text-[#CCFF00]">
                        {o.amount}
                      </span>
                    </div>
                    <div className="mt-1.5 text-[9px] font-bold text-white/45">
                      {sourceLabel(o.source)}
                      <span className="mx-1.5 text-white/25">·</span>下单{" "}
                      {o.placedAt}
                      {o.linkedOrderId ? (
                        <>
                          <span className="mx-1.5 text-white/25">·</span>关联{" "}
                          <span className="font-mono">#{o.linkedOrderId}</span>
                        </>
                      ) : null}
                      <span className="mx-1.5 text-white/25">·</span>
                      {o.products.length} 件商品 · 总量 {o.totalQuantity}
                      {o.fulfillment ? (
                        <>
                          <span className="mx-1.5 text-white/25">·</span>
                          发货 <span className="font-black text-[#CCFF00]">{fulfillmentLabel(o.fulfillment)}</span>
                        </>
                      ) : null}
                      {o.rejectReason && (
                        <>
                          <span className="mx-1.5 text-white/25">·</span>
                          拒绝原因{" "}
                          <span className="font-black text-red-400">
                            {o.rejectReason}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-200 bg-white p-3">
                    <div className="flex items-center justify-between">
                      <div className="text-[11px] font-black text-gray-950">订单进度</div>
                      <span className="text-[8px] font-bold text-gray-400">{orderTask(o, orderTypeFor(o))}</span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-1">
                      {progressSteps.map((step, index) => (
                        <div key={step.label} className="min-w-0 text-center">
                          <div className={`mx-auto flex h-5 w-5 items-center justify-center rounded-full text-[7px] font-black ${step.done ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-400"}`}>{step.done ? <Check className="h-3 w-3" /> : index + 1}</div>
                          <div className={`mt-1 truncate text-[8px] font-black ${step.done ? "text-gray-800" : "text-gray-400"}`}>{step.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {orderType === "channel_biz" && ["待处理", "处理中", "待发货"].includes(o.status) && (
                    <div className="rounded-2xl border border-gray-200 bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-[11px] font-black text-gray-950">当前处理与催办</div>
                        <span className="rounded-md bg-[#CCFF00] px-2 py-1 text-[9px] font-black text-black">{handler?.name || "责任人待确认"}</span>
                      </div>
                      <p className="mt-1.5 text-[9px] text-gray-500">{handler?.kind === "platform" ? "订单在平台处理队列" : handler ? "订单由该渠道负责发货" : "尚未记录发货责任人，请先确认归属"}。催办记录仅保存在本机，未实际发送通知。</p>
                      {handler && <div className="mt-2 flex flex-wrap gap-1.5">
                        {handlerPhone && <a href={`tel:${handlerPhone}`} className="flex h-8 items-center gap-1 rounded-lg border border-gray-200 px-2.5 text-[9px] font-black text-gray-700"><Phone className="h-3 w-3" />拨打电话</a>}
                        {handlerPhone && <button type="button" onClick={() => recordChannelFollowUp(o, "phone", handler.name)} className="h-8 rounded-lg border border-gray-200 px-2.5 text-[9px] font-black text-gray-700">记录已联系</button>}
                        {Boolean(o.followUps?.length) && <button type="button" onClick={() => recordChannelFollowUp(o, "escalation", upperName)} className="h-8 rounded-lg border border-gray-200 px-2.5 text-[9px] font-black text-gray-700">记录升级至{upperName}</button>}
                      </div>}
                      {Boolean(o.followUps?.length) && <div className="mt-2 space-y-1 border-t border-gray-100 pt-2">{o.followUps!.slice().reverse().map((event, index) => <p key={`${event.at}-${index}`} className="text-[9px] text-gray-600"><span className="font-bold text-gray-900">{event.kind === "phone" ? "已电话联系" : event.kind === "escalation" ? "已记录升级" : "已记录催办"}</span> · {event.target} · {new Date(event.at).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })}</p>)}</div>}
                    </div>
                  )}
                  <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-3 border-b border-gray-100 p-3">
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gray-300 to-gray-700 text-[14px] font-black text-white">
                        {ordererName.slice(0, 1)}
                        <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#07C160]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[12px] font-black text-gray-950">
                            {ordererProfile.wechatName}
                          </span>
                          <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-black ${gradeColor(ordererProfile.grade)}`}>
                            {ordererProfile.grade} · {ordererProfile.level}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[9px] font-bold text-gray-400">
                          姓名 {ordererProfile.name} · 本单下单人
                        </div>
                      </div>
                      <div className="rounded-lg bg-black px-2 py-1 text-[8px] font-black text-[#CCFF00]">
                        {isRetail
                          ? "渠道零售"
                          : `${relationNodes.length}级链路`}
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-black text-gray-950">
                          <GitBranch className="h-3.5 w-3.5" />
                          {orderType === "channel_biz" ? "渠道关系链" : "订单递交链路"}
                        </div>
                        <span className="text-[8px] font-bold text-gray-400">
                          点击节点查看详情
                        </span>
                      </div>
                      <div className="mt-3 overflow-x-auto pb-1">
                        <div className="flex min-w-max items-center">
                          {relationshipNodes.map((relationship, nodeIndex) => {
                            const node = relationship.nodeName;
                            const displayIndex = nodeIndex;
                            const profile = agentProfileByName[node] || {
                              name: node,
                              wechatName: `${node}优选`,
                              level: relationshipLabel(relationship.relation, nodeIndex),
                              grade: nodeIndex === 0 ? "D5" : "D4",
                            };
                            return (
                              <div
                                key={`${o.id}-${node}`}
                                className="flex items-center"
                              >
                                {displayIndex > 0 && (
                                  <div className="mx-1 flex items-center">
                                    <div className="h-px w-4 bg-gray-300" />
                                    {orderType !== "channel_biz" && <ChevronRight className="-ml-1 h-3 w-3 text-gray-400" />}
                                  </div>
                                )}
                                <button
                                  onClick={() =>
                                    setSelectedChainNode({
                                      orderId: o.id,
                                      nodeName: node,
                                      nodeIndex,
                                    })
                                  }
                                  className={`w-[92px] rounded-xl border p-2 text-left transition-all active:scale-[0.98] active:border-black ${handler?.nodeName === node ? "border-[#8EAD00] bg-[#F7FFE2]" : "border-gray-200 bg-gray-50"}`}
                                >
                                  <div className="flex items-center gap-1.5">
                                    <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-[10px] font-black text-[#CCFF00]">
                                      {node.slice(0, 1)}
                                      <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white px-1 py-0.5 text-[5px] font-black leading-none shadow-sm ${gradeColor(profile.grade)}`}>
                                        {profile.grade}
                                      </span>
                                    </div>
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1">
                                        <div className="truncate text-[10px] font-black text-gray-950">
                                          {node}
                                        </div>
                                        {nodeIndex === 0 && <span className="shrink-0 rounded bg-black px-1 py-0.5 text-[6px] font-black leading-none text-[#CCFF00]">下单人</span>}
                                      </div>
                                      <div className="truncate text-[8px] font-bold text-gray-400">
                                        {profile.name}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="mt-1.5 text-[8px] font-black text-gray-500">
                                    {handler?.nodeName === node ? "当前处理 · 待发货" : orderType === "channel_biz" ? relationshipLabel(relationship.relation, nodeIndex) : nodeIndex === 0 ? "向平台下单" : `第 ${nodeIndex} 级上级递交`}
                                  </div>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      {orderType === "channel_biz" && <p className="mt-2 text-[9px] text-gray-500">渠道关系不代表订单已经逐级递交；递交记录尚未同步。</p>}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-200 bg-white p-3">
                    <div className="flex items-center justify-between">
                      <div className="text-[11px] font-black text-gray-950">
                        {orderType === "channel_biz" ? "关联订单" : "对应递交订单"}
                      </div>
                      <span className="text-[8px] font-bold text-gray-400">
                        共 {relatedSubmissionOrders.length} 单
                      </span>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {relatedSubmissionOrders.map((order, orderIndex) => (
                        <button
                          key={order.id}
                          onClick={() => {
                            if (findOrder(order.id)) {
                              setSelectedChainNode(null);
                              setSelectedOrderId(order.id);
                            }
                          }}
                          className="flex w-full items-center gap-2 rounded-xl bg-gray-50 px-2.5 py-2 text-left transition-all active:scale-[0.99]"
                        >
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-black font-mono text-[8px] font-black text-[#CCFF00]">
                            {orderIndex + 1}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="truncate font-mono text-[9px] font-black text-gray-950">
                                {order.id}
                              </span>
                              {order.id === o.id && (
                                <span className="shrink-0 rounded bg-[#CCFF00] px-1 py-0.5 text-[7px] font-black text-black">
                                  当前
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 truncate text-[8px] font-bold text-gray-400">
                              收件人 {order.recipientName} ·{" "}
                              {order.recipientCity} · {order.placedAt}
                            </div>
                          </div>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-300" />
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* 收件链路 */}
                  <div className="rounded-2xl border border-gray-200 bg-white p-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[11px] font-black text-gray-950">
                        收件信息
                      </div>
                      <div className="flex items-center gap-1.5">
                        {!orderHasShipped(o) && !o.cancellation && <button type="button" onClick={() => startRecipientEdit(o)} className="flex h-7 items-center gap-1 rounded-lg border border-gray-200 px-2 text-[9px] font-black text-gray-600"><Pencil className="h-3 w-3" />修改收件信息</button>}
                        <span className="rounded-md bg-black px-1.5 py-0.5 text-[8px] font-black text-[#CCFF00]">
                          {isRetail
                            ? "渠道零售"
                            : isSelf
                              ? "渠道商自收"
                              : "代发 · 消费者收件"}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-gray-500">{isRetail ? "订单归属渠道" : "下单渠道商"}</span>
                        <span className="font-black text-gray-900">{o.agentName}</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-gray-500">收件人</span>
                        <span className="font-black text-gray-900">
                          {o.recipientName} · {o.recipientPhone}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-gray-500">
                          收货地址
                        </span>
                        <span className="max-w-[65%] truncate text-right font-bold text-gray-700">
                          {addressOf(o)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-200 bg-white p-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-black text-gray-950">平台内部备注</div>
                        <div className="mt-0.5 text-[8px] font-bold text-gray-400">仅平台处理人员可见，不修改订单交易内容</div>
                      </div>
                      <button type="button" onClick={() => { setNoteOrderId(o.id); setNoteDraft(""); }} className="flex h-7 shrink-0 items-center gap-1 rounded-lg border border-gray-200 px-2 text-[9px] font-black text-gray-600"><MessageSquare className="h-3 w-3" />添加备注</button>
                    </div>
                    {o.platformNotes?.length ? <div className="mt-2 space-y-1.5 border-t border-gray-100 pt-2">{o.platformNotes.slice(-3).reverse().map((note) => <div key={note.id} className="rounded-lg bg-[#F7F9FB] px-2.5 py-2"><p className="break-words text-[10px] leading-4 text-gray-700">{note.text}</p><p className="mt-0.5 text-[8px] font-bold text-gray-400">{note.operator} · {new Date(note.createdAt).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })}</p></div>)}</div> : <p className="mt-2 border-t border-gray-100 pt-2 text-[9px] text-gray-400">暂无内部备注</p>}
                    {o.recipientChangeHistory?.length ? <p className="mt-1 text-[8px] font-bold text-gray-400">收件信息已修改 {o.recipientChangeHistory.length} 次</p> : null}
                  </div>
                  {/* 商品明细（全量） */}
                  <div className="rounded-2xl border border-gray-200 bg-white p-3">
                    <div className="text-[11px] font-black text-gray-950">
                      商品明细
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {o.products.map((p) => (
                        <div
                          key={p.name}
                          className="flex items-center gap-2 rounded-xl bg-gray-50 px-2 py-2"
                        >
                          <ImageWithFallback
                            src={orderProductImageByName[p.name] || ""}
                            alt={p.name}
                            className="h-11 w-11 shrink-0 rounded-lg border border-gray-100 bg-white object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-[11px] font-black text-gray-900">
                              {p.name}
                            </div>
                            <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">
                              {(p.skuLabel || p.sku) ? `${p.skuLabel || p.sku} · ${p.quantity}` : p.quantity}
                            </div>
                          </div>
                          <div className="shrink-0 text-right">
                            <div className="text-[11px] font-black text-gray-900">
                              {p.amount}
                            </div>
                            {p.refund && (
                              <div className="text-[9px] font-black text-[#B45309]">
                                {p.refund}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* 费用构成 */}
                  <div className="rounded-2xl border border-gray-200 bg-white p-3">
                    <div className="text-[11px] font-black text-gray-950">
                      费用构成
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {feeRows(o).map((row) => (
                        <div
                          key={row.label}
                          className={`flex items-center justify-between rounded-xl px-2 py-1.5 text-[10px] ${row.strong ? "bg-gray-950" : "bg-gray-50"}`}
                        >
                          <span
                            className={`font-bold ${row.strong ? "text-white/60" : "text-gray-500"}`}
                          >
                            {row.label}
                          </span>
                          <span
                            className={`font-mono font-black ${row.strong ? "text-[#CCFF00]" : row.label === "退款" ? "text-[#B45309]" : "text-gray-900"}`}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* 底部操作区 */}
                {o.cancellation && <div className="px-4 py-2 text-xs text-amber-700">取消申请已登记：{o.cancellation.reason} · {o.cancellation.settlement}。核对完成前不自动退款或恢复云仓可提数量。</div>}
                {!o.cancellation && !orderHasShipped(o) && !canCancelOrder(o) && <div className="mx-4 mb-2 rounded-xl bg-amber-50 px-3 py-2 text-[9px] font-bold text-amber-800">采购单或库存已关联，需先处理关联单据后才能取消，避免形成无来源采购或锁定库存。</div>}
                <div className="flex gap-2 border-t border-gray-100 p-3 pb-5">
                  {canCancelOrder(o) && <button type="button" onClick={() => { closeOrderDetail(); setRejectOrderId(o.id); setRejectReason(null); }} className="h-10 flex-1 rounded-xl border border-red-200 bg-white text-[10px] font-black text-red-600">{cancellationActionLabel(o)}</button>}
                  <button
                    onClick={closeOrderDetail}
                    className="h-10 flex-1 rounded-xl border border-gray-200 bg-white text-[11px] font-black text-gray-600 transition-all active:scale-[0.98]"
                  >
                    关闭
                  </button>
                  {!hasActivePurchase(o) && <button
                    onClick={primary.run}
                    disabled={orderType === "channel_biz" && channelReminderCoolingDown(o)}
                    className={`h-10 flex-[2] rounded-xl text-[11px] font-black shadow-sm transition-all active:scale-[0.98] ${orderType === "channel_biz" && channelReminderCoolingDown(o) ? "bg-gray-100 text-gray-500" : o.status === "待处理" || o.status === "待发货" || o.status === "处理中" ? "bg-[#CCFF00] text-black" : "bg-black text-[#CCFF00]"}`}
                  >
                    {primary.label}
                  </button>}
                </div>
              </>
            );
          })(),
      )}

      <AnimatePresence>
        {selectedChainNode &&
          selectedOrder &&
          selectedChainNode.orderId === selectedOrder.id &&
          (() => {
            const relationshipNodes = getOrderRelationshipNodes(selectedOrder);
            const chainNodes = getOrderRelationNodes(selectedOrder);
            const selectedRelationship = relationshipNodes[selectedChainNode.nodeIndex];
            const profile = agentProfileByName[selectedChainNode.nodeName] || {
              name: selectedChainNode.nodeName,
              wechatName: selectedOrder.source === "retail" && selectedChainNode.nodeName === selectedOrder.recipientName
                ? selectedChainNode.nodeName
                : `${selectedChainNode.nodeName}优选`,
              level:
                selectedOrder.source === "retail" && selectedChainNode.nodeName === selectedOrder.recipientName
                  ? "零售客户"
                  : selectedRelationship ? relationshipLabel(selectedRelationship.relation, selectedChainNode.nodeIndex) : "渠道关系",
              grade:
                selectedOrder.source === "retail" && selectedChainNode.nodeName === selectedOrder.recipientName
                  ? "客户"
                  : selectedChainNode.nodeIndex === 0 ? "D5" : "D4",
            };
            const nodeOrders = [
              selectedOrder,
              ...[...retailOrders, ...salesOrders].filter((order) => {
                if (order.id === selectedOrder.id) return false;
                return getOrderRelationNodes(order).includes(selectedChainNode.nodeName);
              }),
            ].slice(0, 3);
            return (
              <>
                <motion.div
                  key="chain-node-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setSelectedChainNode(null)}
                  className="absolute inset-0 z-[60] bg-black/55"
                />
                <motion.div
                  key="chain-node-sheet"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{
                    type: "tween",
                    duration: 0.26,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className="absolute inset-x-0 bottom-0 z-[70] flex max-h-[76%] flex-col rounded-t-[28px] bg-white shadow-2xl"
                >
                  <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-gray-200" />
                  <div className="flex items-center justify-between px-4 pb-2 pt-2">
                    <div className="text-[13px] font-black text-gray-950">
                      代理节点详情
                    </div>
                    <button
                      onClick={() => setSelectedChainNode(null)}
                      aria-label="关闭代理节点详情"
                      className="rounded-lg bg-gray-100 p-1.5 text-gray-500"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-4">
                    <div className="rounded-2xl bg-gray-950 p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#CCFF00] text-[16px] font-black text-black">
                          {selectedChainNode.nodeName.slice(0, 1)}
                          <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-gray-950 bg-[#07C160]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[14px] font-black text-white">
                            {profile.wechatName}
                          </div>
                          <div className="mt-0.5 text-[9px] font-bold text-white/50">
                            姓名 {profile.name} · {profile.grade} · {profile.level}
                          </div>
                        </div>
                        <span className={`rounded-lg px-2 py-1 text-[9px] font-black ${gradeColor(profile.grade)}`}>
                          {selectedRelationship ? relationshipLabel(selectedRelationship.relation, selectedChainNode.nodeIndex) : `第 ${selectedChainNode.nodeIndex + 1} 级`}
                        </span>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-gray-200 bg-white p-3">
                      <div className="text-[11px] font-black text-gray-950">
                        {orderType === "channel_biz" ? "完整渠道关系" : "完整递交链路"}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {relationshipNodes.map((relationship, nodeIndex) => {
                          const node = relationship.nodeName;
                          return (
                          <div
                            key={`${selectedOrder.id}-detail-${node}`}
                            className="flex items-center gap-1.5"
                          >
                            {nodeIndex > 0 && (orderType === "channel_biz" ? <span className="h-px w-3 bg-gray-300" aria-label="上下级关系" /> : <ChevronRight className="h-3 w-3 text-gray-300" />)}
                            <span
                              className={`rounded-lg px-2 py-1.5 text-[9px] font-black ${node === selectedChainNode.nodeName ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-500"}`}
                            >
                              {node} · {relationshipLabel(relationship.relation, nodeIndex)}
                            </span>
                          </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-gray-200 bg-white p-3">
                      <div className="flex items-center justify-between">
                        <div className="text-[11px] font-black text-gray-950">
                          {orderType === "channel_biz" ? "相关订单" : "该节点递交订单"}
                        </div>
                        <span className="text-[8px] font-bold text-gray-400">
                          {nodeOrders.length} 单
                        </span>
                      </div>
                      <div className="mt-2 space-y-1.5">
                        {nodeOrders.map((order) => (
                          <button
                            key={`${selectedChainNode.nodeName}-${order.id}`}
                            onClick={() => {
                              setSelectedChainNode(null);
                              setSelectedOrderId(order.id);
                            }}
                            className="flex w-full items-center gap-2 rounded-xl bg-gray-50 px-2.5 py-2 text-left transition-all active:scale-[0.99]"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-mono text-[9px] font-black text-gray-950">
                                {order.id}
                              </div>
                              <div className="mt-0.5 truncate text-[8px] font-bold text-gray-400">
                                收件人 {order.recipientName} ·{" "}
                                {order.recipientPhone}
                              </div>
                            </div>
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-300" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 p-3 pb-5">
                    <button
                      onClick={() => setSelectedChainNode(null)}
                      className="h-10 w-full rounded-xl bg-black text-[11px] font-black text-[#CCFF00] transition-all active:scale-[0.98]"
                    >
                      返回订单详情
                    </button>
                  </div>
                </motion.div>
              </>
            );
          })()}
      </AnimatePresence>

      {/* 二级页：物流轨迹（查看物流打开） */}
      {renderSheet(
        !!logisticsOrder,
        () => setLogisticsOrderId(null),
        logisticsOrder &&
          (() => {
            const o = logisticsOrder;
            const detailType = orderTypeFor(o);
            const detailStatus = orderDisplayStatus(o, detailType);
            const steps = logisticsSteps(o);
            const done = logisticsProgress(detailStatus);
            const afterSale = ["退款", "部分退款", "售后调整"].includes(
              o.status,
            );
            return (
              <>
                <div className="flex items-center justify-between px-4 pb-2 pt-2">
                  <div className="text-[13px] font-black text-gray-950">
                    物流轨迹
                  </div>
                  <button
                    onClick={() => setLogisticsOrderId(null)}
                    aria-label="关闭物流"
                    className="rounded-lg bg-gray-100 p-1.5 text-gray-500"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-4">
                  {/* 快递头卡 */}
                  <div className="rounded-2xl bg-gray-950 p-3.5">
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-[#CCFF00]" />
                      <span className="text-[11px] font-black text-white">
                        {carrierOf(o.trackingNumber)}
                      </span>
                      <span
                        className={`h-2 w-2 animate-pulse rounded-full ${statusDot(detailStatus)}`}
                      />
                      <span className="text-[10px] font-bold text-white/70">
                        {detailStatus}
                      </span>
                      <span className="ml-auto font-mono text-[10px] font-black text-[#CCFF00]">
                        {o.trackingNumber || "物流单号待同步"}
                      </span>
                    </div>
                    <div className="mt-1.5 text-[9px] font-bold text-white/45">
                      {o.recipientName} · {o.recipientPhone}
                      <span className="mx-1.5 text-white/25">·</span>
                      {o.recipientCity}
                    </div>
                  </div>
                  {afterSale && (
                    <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-2.5">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <div className="text-[10px] font-bold leading-relaxed text-amber-700">
                        该订单已进入售后流程（{o.status}
                        ），物流暂停派送，由售后专员跟进处理。
                      </div>
                    </div>
                  )}
                  {/* 时间线 */}
                  <div className="rounded-2xl border border-gray-200 bg-white p-3.5">
                    <div className="text-[11px] font-black text-gray-950">
                      运输节点
                    </div>
                    <div className="mt-3 space-y-0">
                      {steps.map((s, i) => {
                        const stepDone = i < done;
                        const stepCurrent =
                          i === done && !afterSale && done < 5;
                        return (
                          <div key={s.title} className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${stepDone ? "bg-black" : stepCurrent ? "bg-[#CCFF00] shadow-[0_0_0_4px_rgba(204,255,0,0.25)]" : "border-2 border-gray-200 bg-white"}`}
                              >
                                {stepDone && (
                                  <Check className="h-3 w-3 text-[#CCFF00]" />
                                )}
                                {stepCurrent && (
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black" />
                                )}
                              </div>
                              {i < steps.length - 1 && (
                                <div
                                  className={`w-0.5 flex-1 ${stepDone ? "bg-black/70" : "bg-gray-200"}`}
                                  style={{ minHeight: 34 }}
                                />
                              )}
                            </div>
                            <div
                              className={`flex-1 pb-4 ${i === steps.length - 1 ? "pb-0" : ""}`}
                            >
                              <div className="flex items-center justify-between">
                                <span
                                  className={`text-[11px] font-black ${stepDone || stepCurrent ? "text-gray-950" : "text-gray-400"}`}
                                >
                                  {s.title}
                                </span>
                                <span
                                  className={`font-mono text-[9px] font-bold ${stepDone || stepCurrent ? "text-gray-500" : "text-gray-300"}`}
                                >
                                  {stepDone || stepCurrent ? s.time : "待更新"}
                                </span>
                              </div>
                              <div
                                className={`mt-0.5 text-[9px] font-bold ${stepDone || stepCurrent ? "text-gray-400" : "text-gray-300"}`}
                              >
                                {s.desc}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="border-t border-gray-100 p-3 pb-5">
                  <button
                    onClick={() => setLogisticsOrderId(null)}
                    className="h-10 w-full rounded-xl bg-black text-[11px] font-black text-[#CCFF00] shadow-sm transition-all active:scale-[0.98]"
                  >
                    知道了
                  </button>
                </div>
              </>
            );
          })(),
      )}

      {/* 二级页：履约方式派单 */}
      {renderSheet(
        !!dispatchOrder,
        () => setDispatchOrderId(null),
        dispatchOrder &&
          (() => {
            const o = dispatchOrder;
            const requiredUnits = parseInt(o.totalQuantity, 10) || 1;
            const reservedWarehouses = Array.from(new Set(o.inventoryReservations?.map((reservation) => reservation.warehouse) ?? []));
            const reservedFor = (productName: string, warehouse: InventoryWarehouse) => o.inventoryReservations?.filter((reservation) => reservation.productName === productName && reservation.warehouse === warehouse).reduce((sum, reservation) => sum + reservation.quantity, 0) ?? 0;
            const stockReady = (warehouse: InventoryWarehouse) => o.products.length > 0 && reservedWarehouses.length <= 1 && (!reservedWarehouses.length || reservedWarehouses[0] === warehouse) && o.products.every(product => (inventoryByProduct[product.name]?.[warehouse] ?? 0) + reservedFor(product.name, warehouse) >= (parseInt(product.quantity, 10) || 1));
            const stockShortage = (warehouse: InventoryWarehouse) => o.products.reduce((sum, product) => sum + Math.max((parseInt(product.quantity, 10) || 1) - (inventoryByProduct[product.name]?.[warehouse] ?? 0) - reservedFor(product.name, warehouse), 0), 0);
            const hasInventory = stockReady("cloud");
            const hasPhysicalInventory = stockReady("physical");
            // 汇总池：已派向上游的单 + 当前这张
            const poolCount =
              [...channelOrders, ...retailOrders].filter(
                (x) => x.fulfillment === "采购入仓",
              ).length + 1;
            const physicalWarehouseOption = {
              key: "实体仓发货",
              icon: Store,
              desc: "实体仓拣货打包 · 交接承运商",
              eta: "按仓内处理进度",
              next: { status: "处理中", action: "确认发货" },
            };
            const dispatch = (
              fulfillment: string,
              next: { status: string; action: string },
            ) => {
              if (!dispatchTracking.trim() || !dispatchAddress.trim() || !stockReady(fulfillment === "云仓发货" ? "cloud" : "physical") || o.cancellation) return;
              updateOrder(o.id, {
                status: "已发货",
                action: "查看物流",
                shippedAt: new Date().toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }),
                trackingNumber: dispatchTracking.trim(),
                shippingAddress: dispatchAddress.trim(),
                fulfillment,
                rejectReason: undefined,
              });
              const warehouse = fulfillment === "云仓发货" ? "cloud" : "physical";
              onInventoryDispatched(o.products.map((product) => ({ orderId: o.id, productName: product.name, warehouse, quantity: parseInt(product.quantity, 10) || 1, reservedQuantity: Math.min(parseInt(product.quantity, 10) || 1, o.inventoryReservations?.filter((reservation) => reservation.productName === product.name && reservation.warehouse === warehouse).reduce((sum, reservation) => sum + reservation.quantity, 0) ?? 0) })));
              setDispatchOrderId(null);
            };
            return (
              <>
                <div className="flex items-center justify-between px-4 pb-1.5 pt-2">
                  <div>
                    <div className="text-[13px] font-black text-gray-950">
                      库存发货
                    </div>
                    <div className="mt-0.5 font-mono text-[9px] font-bold text-gray-400">
                      {o.id} · {o.amount} · 收件 {o.recipientName}
                    </div>
                  </div>
                  <button
                    onClick={() => setDispatchOrderId(null)}
                    aria-label="关闭派单"
                    className="rounded-lg bg-gray-100 p-1.5 text-gray-500"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
                  <p className="text-xs text-gray-600">收件：{o.recipientName} · {o.recipientCity}</p>
                  <label className="block text-xs font-bold text-gray-600">完整收货地址<input aria-label="完整收货地址" value={dispatchAddress} onChange={event => setDispatchAddress(event.target.value)} placeholder="核对省市区、街道及门牌号" className="mt-2 w-full rounded-xl border p-2" /></label>
                  <label className="block text-xs font-bold text-gray-600">物流单号<input aria-label="出货物流单号" value={dispatchTracking} onChange={event => setDispatchTracking(event.target.value)} placeholder="填写物流单号后选择仓库确认发货" className="mt-2 w-full rounded-xl border p-2" /></label>

                  {/* ② 云仓发货：先判断库存，再决定直接出库或补货 */}
                  {hasInventory ? (
                    <button
                      disabled={!dispatchTracking.trim() || !dispatchAddress.trim()}
                      onClick={() => dispatch("云仓发货", { status: "处理中", action: "确认发货" })}
                      className="flex w-full items-center gap-3 rounded-2xl border border-[#CCFF00] bg-[#F1FFD0] p-3 text-left shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all active:scale-[0.98]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black"><Database className="h-5 w-5 text-[#CCFF00]" /></div>
                      <div className="min-w-0 flex-1"><div className="flex items-center justify-between"><span className="text-[12px] font-black text-gray-950">云仓发货</span><span className="shrink-0 rounded-full bg-[#E7FFC3] px-2 py-0.5 text-[8px] font-black text-[#4C7200]">需求 {requiredUnits} 件</span></div><div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">需求 {requiredUnits} 件 · 库存充足 · 可当日出库</div></div>
                    </button>
                  ) : (
                    <button
                      onClick={() => beginProcurement(o)}
                      className="flex w-full items-center gap-3 rounded-2xl border border-[#CCFF00] bg-[#F1FFD0] p-3 text-left transition-all active:scale-[0.98]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black"><Package className="h-5 w-5 text-[#CCFF00]" /></div>
                      <div className="min-w-0 flex-1"><div className="flex items-center justify-between"><span className="text-[12px] font-black text-gray-950">云仓库存不足</span><span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[8px] font-black text-amber-700">需求 {requiredUnits} 件</span></div><div className="mt-0.5 truncate text-[9px] font-bold text-gray-600">云仓缺口 {stockShortage("cloud")} 件 · 补货后继续发货</div></div>
                    </button>
                  )}

                  {/* ③ 实体仓发货（跟人走） */}
                  <button
                      disabled={!dispatchTracking.trim() || !dispatchAddress.trim() || !hasPhysicalInventory}
                      onClick={() =>
                        dispatch(
                          physicalWarehouseOption.key,
                          physicalWarehouseOption.next,
                        )
                      }
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all active:scale-[0.98] ${hasPhysicalInventory ? "border-gray-200 bg-white hover:border-gray-900" : "cursor-not-allowed border-gray-200 bg-gray-100 opacity-55"}`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
                        <physicalWarehouseOption.icon className="h-5 w-5 text-[#CCFF00]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-black text-gray-950">
                            {physicalWarehouseOption.key}
                          </span>
                          <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[8px] font-black text-gray-600">
                            {physicalWarehouseOption.eta}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-[9px] font-bold text-gray-500">
                          {hasPhysicalInventory ? physicalWarehouseOption.desc : `实体仓库存不足 · 缺口 ${stockShortage("physical")} 件`}
                        </div>
                      </div>
                    </button>

                  <div className="rounded-xl bg-gray-50 p-2.5 text-[9px] font-bold leading-relaxed text-gray-500">
                    实体仓发货表示由已登记的实体仓完成拣货、出库并交接承运商；订单侧不展示具体仓点、地址或归属信息。
                  </div>

                </div>
              </>
            );
          })(),
      )}

      {renderSheet(
        batchDispatchOrderIds.length > 0,
        () => { setBatchDispatchOrderIds([]); setBatchDispatchTracking({}); },
        batchDispatchOrderIds.length > 0 && (() => {
          const orders = batchDispatchOrderIds.map((id) => findOrder(id)).filter((order): order is PlatformOrderRow => Boolean(order));
          const allTrackingFilled = orders.length > 0 && orders.every((order) => Boolean(batchDispatchTracking[order.id]?.trim()));
          return <div className="space-y-3 p-4"><div><h2 className="text-sm font-black">批量库存发货</h2><p className="mt-1 text-xs text-gray-500">系统按 SKU 共用库存池分配仓库；客户地址、包裹和物流单号仍逐笔记录。</p></div><div className="max-h-[52vh] space-y-2 overflow-y-auto">{orders.map((order) => <div key={order.id} className="rounded-xl bg-gray-50 p-3"><div className="flex justify-between text-xs font-black"><span>{order.id}</span><span>{order.recipientName} · {order.recipientCity}</span></div><p className="mt-1 text-[10px] text-gray-500">出库仓：{batchDispatchWarehouses[order.id] === "cloud" ? "云仓" : "实体仓"} · {addressOf(order)}</p><input aria-label={`${order.id}批量物流单号`} value={batchDispatchTracking[order.id] || ""} onChange={(event) => setBatchDispatchTracking((current) => ({ ...current, [order.id]: event.target.value }))} placeholder="填写该订单物流单号" className="mt-2 w-full rounded-lg border bg-white p-2 text-xs" /></div>)}</div><div className="flex gap-2"><button type="button" onClick={() => { setBatchDispatchOrderIds([]); setBatchDispatchTracking({}); setBatchDispatchWarehouses({}); }} className="flex-1 rounded-xl border p-3 text-xs">返回</button><button type="button" disabled={!allTrackingFilled} onClick={() => { const movements: InventoryMovement[] = []; orders.forEach((order) => { const warehouse = batchDispatchWarehouses[order.id]; order.products.forEach((product) => { const quantity = parseInt(product.quantity, 10) || 1; const reservedQuantity = Math.min(quantity, order.inventoryReservations?.filter((reservation) => reservation.productName === product.name && reservation.warehouse === warehouse).reduce((sum, reservation) => sum + reservation.quantity, 0) ?? 0); movements.push({ orderId: order.id, productName: product.name, warehouse, quantity, reservedQuantity }); }); updateOrder(order.id, { status: "已发货", action: "查看物流", shippedAt: new Date().toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }), trackingNumber: batchDispatchTracking[order.id].trim(), fulfillment: warehouse === "cloud" ? "云仓发货" : "实体仓发货" }); }); onInventoryDispatched(movements); setBatchDispatchOrderIds([]); setBatchDispatchTracking({}); setBatchDispatchWarehouses({}); }} className="flex-1 rounded-xl bg-black p-3 text-xs text-[#CCFF00] disabled:opacity-40">确认批量发货</button></div></div>;
        })(),
      )}

      {renderSheet(
        Boolean(afterSaleOrder),
        () => setAfterSaleOrderId(null),
        afterSaleOrder && (() => {
          const o = afterSaleOrder;
          const orderAmount = Number(o.amount.replace(/[^0-9.-]/g, "")) || 0;
          const refundAmount = Math.min(orderAmount, Math.max(0, Number(afterSaleAmount) || 0));
          const options = [
            { id: "refund" as const, label: "全额退款", desc: "订单关闭，按实收金额退款" },
            { id: "partial_refund" as const, label: "部分退款", desc: "保留已交付部分，填写本次退款金额" },
            { id: "replacement" as const, label: "补发商品", desc: "原订单继续处理，补发需要新的物流单号" },
            { id: "close" as const, label: "关闭售后", desc: "维持原订单状态，不产生退款" },
          ];
          const submitAfterSale = () => {
            if (afterSaleType === "refund" && orderAmount <= 0) return;
            if (afterSaleType === "partial_refund" && refundAmount <= 0) return;
            const patch: Partial<PlatformOrderRow> = afterSaleType === "replacement"
              ? { status: "待发货", action: "补发商品", refundAmount: 0 }
              : afterSaleType === "close"
                ? { status: "已完成", action: "售后已关闭" }
                : {
                    status: afterSaleType === "refund" ? "退款" : "部分退款",
                    action: "查看售后结果",
                    refundAmount: afterSaleType === "refund" ? orderAmount : refundAmount,
                  };
            updateOrder(o.id, patch);
            setAfterSaleOrderId(null);
            toast.success(afterSaleType === "replacement" ? "已转入补发待发货" : "售后处理已更新");
          };
          return <div className="flex min-h-0 flex-col"><div className="flex items-center justify-between px-4 pb-2 pt-2"><div><h2 className="text-[13px] font-black text-gray-950">处理售后</h2><p className="mt-0.5 font-mono text-[9px] font-bold text-gray-400">{o.id} · 订单金额 {o.amount}</p></div><button type="button" aria-label="关闭售后处理" onClick={() => setAfterSaleOrderId(null)} className="rounded-lg bg-gray-100 p-1.5 text-gray-500"><X className="h-3.5 w-3.5" /></button></div><div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">{options.map((option) => <button key={option.id} type="button" onClick={() => { setAfterSaleType(option.id); setAfterSaleAmount(option.id === "refund" ? String(orderAmount) : ""); }} className={`w-full rounded-xl border p-3 text-left ${afterSaleType === option.id ? "border-black bg-[#F7FFD6]" : "border-gray-200 bg-white"}`}><div className="flex items-center justify-between"><span className="text-[11px] font-black text-gray-950">{option.label}</span><span className={`flex h-4 w-4 items-center justify-center rounded-full border ${afterSaleType === option.id ? "border-black bg-black text-[#CCFF00]" : "border-gray-300"}`}>{afterSaleType === option.id ? "OK" : ""}</span></div><p className="mt-1 text-[9px] font-bold text-gray-500">{option.desc}</p></button>)}{["refund", "partial_refund"].includes(afterSaleType) && <label className="block text-[10px] font-black text-gray-600">本次退款金额<input aria-label="本次退款金额" type="number" min="0" max={orderAmount} value={afterSaleAmount} onChange={(event) => setAfterSaleAmount(event.target.value)} placeholder={`最多 ¥${orderAmount}`} className="mt-1.5 h-10 w-full rounded-xl border border-gray-200 px-3 text-[12px] font-black text-gray-950 outline-none" /></label>}<p className="rounded-xl bg-gray-50 px-3 py-2 text-[9px] font-bold leading-4 text-gray-500">售后结果会同步到订单金额、状态筛选与后续结算；补发商品需要回到订单填写新的物流单号。</p></div><div className="border-t border-gray-100 p-3 pb-5"><button type="button" onClick={submitAfterSale} className="h-10 w-full rounded-xl bg-black text-[11px] font-black text-[#CCFF00]">确认处理</button></div></div>;
        })(),
      )}

      {/* 二级页：拒绝原因选择（含延期发货档） */}
      {renderSheet(
        !!rejectOrder,
        () => {
          setRejectOrderId(null);
          setRejectReason(null);
        },
        rejectOrder &&
          (() => {
            const o = rejectOrder;
            const actionKind = cancellationActionLabel(o) === "拒绝订单" ? "rejected" : "cancelled";
            const actionTitle = actionKind === "rejected" ? "拒绝订单" : "取消订单";
            const reasons = actionKind === "rejected"
              ? ["不符合接单条件", "订单信息异常", "无法按时履约", "其他原因"]
              : ["渠道/客户申请取消", "收件信息需要变更", "其他原因"];
            return (
              <>
                <div className="flex items-center justify-between px-4 pb-1.5 pt-2">
                  <div>
                    <div className="text-[13px] font-black text-gray-950">{actionTitle}</div>
                    <div className="mt-0.5 font-mono text-[9px] font-bold text-gray-400">
                      {o.id} · {o.amount} · 收件 {o.recipientName}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setRejectOrderId(null);
                      setRejectReason(null);
                    }}
                    aria-label="关闭"
                    className="rounded-lg bg-gray-100 p-1.5 text-gray-500"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
                  <div className="text-[10px] font-black text-gray-500">
                    {actionKind === "rejected" ? "选择拒绝原因" : "选择取消原因（提交后核对退款或恢复云仓可提数量）"}
                  </div>
                  {reasons.map((r) => (
                    <button
                      key={r}
                      onClick={() => setRejectReason(r)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all active:scale-[0.99] ${rejectReason === r ? "border-black bg-gray-50" : "border-gray-200 bg-white"}`}
                    >
                      <span className="text-[11px] font-black text-gray-900">
                        {r}
                      </span>
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${rejectReason === r ? "border-black bg-black" : "border-gray-300"}`}
                      >
                        {rejectReason === r && (
                          <Check className="h-2.5 w-2.5 text-[#CCFF00]" />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="border-t border-gray-100 p-3 pb-5">
                  <button
                    disabled={!rejectReason}
                    onClick={() => {
                      if (!rejectReason) return;
                      updateOrder(o.id, {
                        status: actionKind === "rejected" ? "已取消" : "售后调整",
                        cancellation: { kind: actionKind, reason:rejectReason, requestedAt:new Date().toISOString(), settlement:o.deliverTo === "cloud_warehouse" ? "待恢复云仓可提数量" : "待退款核对"},
                        action: "查看详情",
                        rejectReason,
                      });
                      setRejectOrderId(null);
                      setRejectReason(null);
                    }}
                    className={`h-10 w-full rounded-xl text-[11px] font-black shadow-sm transition-all active:scale-[0.98] ${rejectReason ? "bg-red-500 text-white" : "bg-gray-100 text-gray-400"}`}
                  >
                    {actionKind === "rejected" ? "确认拒绝订单" : "提交取消申请"}
                  </button>
                </div>
              </>
            );
          })(),
      )}

      {renderSheet(
        Boolean(recipientEditOrderId),
        () => setRecipientEditOrderId(null),
        recipientEditOrderId && (
          <div className="flex min-h-0 flex-col">
            <div className="flex items-center justify-between px-4 pb-2 pt-2">
              <div>
                <h2 className="text-[13px] font-black text-gray-950">修改收件信息</h2>
                <p className="mt-0.5 text-[9px] font-bold text-gray-400">发货前可修改，系统保留变更记录</p>
              </div>
              <button type="button" onClick={() => setRecipientEditOrderId(null)} aria-label="关闭收件信息编辑" className="rounded-lg bg-gray-100 p-1.5 text-gray-500"><X className="h-3.5 w-3.5" /></button>
            </div>
            <div className="space-y-2 overflow-y-auto px-4 pb-3">
              <label className="block text-[9px] font-black text-gray-500">收件人<input value={recipientDraft.name} onChange={(event) => setRecipientDraft((current) => ({ ...current, name: event.target.value }))} className="mt-1 h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-[11px] font-bold text-gray-900 outline-none focus:border-black" /></label>
              <label className="block text-[9px] font-black text-gray-500">手机号<input value={recipientDraft.phone} onChange={(event) => setRecipientDraft((current) => ({ ...current, phone: event.target.value }))} inputMode="tel" className="mt-1 h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-[11px] font-bold text-gray-900 outline-none focus:border-black" /></label>
              <label className="block text-[9px] font-black text-gray-500">城市<input value={recipientDraft.city} onChange={(event) => setRecipientDraft((current) => ({ ...current, city: event.target.value }))} className="mt-1 h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-[11px] font-bold text-gray-900 outline-none focus:border-black" /></label>
              <label className="block text-[9px] font-black text-gray-500">详细地址<textarea value={recipientDraft.address} onChange={(event) => setRecipientDraft((current) => ({ ...current, address: event.target.value }))} rows={3} className="mt-1 w-full resize-none rounded-xl border border-gray-200 bg-white px-3 py-2 text-[11px] font-bold text-gray-900 outline-none focus:border-black" /></label>
            </div>
            <div className="border-t border-gray-100 p-3 pb-5">
              <button type="button" disabled={!recipientDraft.name.trim() || !recipientDraft.phone.trim() || !recipientDraft.city.trim() || !recipientDraft.address.trim()} onClick={saveRecipientEdit} className="h-10 w-full rounded-xl bg-black text-[11px] font-black text-[#CCFF00] disabled:cursor-not-allowed disabled:opacity-40">保存收件信息</button>
            </div>
          </div>
        ),
      )}

      {renderSheet(
        Boolean(noteOrderId),
        () => { setNoteOrderId(null); setNoteDraft(""); },
        noteOrderId && (() => {
          const order = findOrder(noteOrderId);
          if (!order) return null;
          return (
            <div className="flex min-h-0 flex-col">
              <div className="flex items-center justify-between px-4 pb-2 pt-2">
                <div>
                  <h2 className="text-[13px] font-black text-gray-950">平台内部备注</h2>
                  <p className="mt-0.5 font-mono text-[9px] font-bold text-gray-400">{order.id} · 仅平台内部可见</p>
                </div>
                <button type="button" onClick={() => { setNoteOrderId(null); setNoteDraft(""); }} aria-label="关闭备注" className="rounded-lg bg-gray-100 p-1.5 text-gray-500"><X className="h-3.5 w-3.5" /></button>
              </div>
              <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-3">
                {(order.platformNotes || []).slice().reverse().map((note) => (
                  <div key={note.id} className="rounded-xl bg-[#F7F9FB] p-2.5">
                    <p className="break-words text-[10px] leading-4 text-gray-800">{note.text}</p>
                    <p className="mt-1 text-[8px] font-bold text-gray-400">{note.operator} · {new Date(note.createdAt).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })}</p>
                  </div>
                ))}
                {!order.platformNotes?.length && <p className="rounded-xl bg-[#F7F9FB] px-3 py-4 text-center text-[10px] text-gray-400">暂无内部备注</p>}
                <label className="block text-[9px] font-black text-gray-500">新增备注<textarea value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} rows={3} placeholder="记录订单处理信息" className="mt-1 w-full resize-none rounded-xl border border-gray-200 bg-white px-3 py-2 text-[11px] font-medium text-gray-900 outline-none focus:border-black" /></label>
              </div>
              <div className="border-t border-gray-100 p-3 pb-5">
                <button type="button" disabled={!noteDraft.trim()} onClick={savePlatformNote} className="h-10 w-full rounded-xl bg-black text-[11px] font-black text-[#CCFF00] disabled:cursor-not-allowed disabled:opacity-40">保存备注</button>
              </div>
            </div>
          );
        })(),
      )}
    </div>
  );
}

function MiniSupplySettlement({
  onNavigate,
  salesOrders,
}: {
  onNavigate: (page: string) => void;
  salesOrders: PlatformOrderRow[];
}) {
  const [activeQueue, setActiveQueue] = useState<
    "payment" | "commission" | "withdrawal"
  >("payment");
  const [queueStatus, setQueueStatus] = useState("全部");
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("全部来源");
  const [statusFilter, setStatusFilter] = useState("全部状态");
  const [cycleFilter, setCycleFilter] = useState("全部账期");
  const [supplierFilter, setSupplierFilter] = useState("全部供应商");
  const [timeFilter, setTimeFilter] = useState("本账期");
  const [orderCostTypeFilter, setOrderCostTypeFilter] = useState<
    "全部" | "平台订单" | "库存补货"
  >("全部");
  const [commissionPayeeFilter, setCommissionPayeeFilter] =
    useState("全部收益归属人");
  const [commissionSourceFilter, setCommissionSourceFilter] =
    useState("全部交易来源");
  const [commissionSupplierFilter, setCommissionSupplierFilter] =
    useState("全部供应商");
  const [commissionProjectFilter, setCommissionProjectFilter] =
    useState("全部项目");
  const [commissionKindFilter, setCommissionKindFilter] = useState("全部 G 角色");
  const [commissionRecordStatusFilter, setCommissionRecordStatusFilter] =
    useState("全部记录状态");
  // 平台每天先处理采购单；按供应商/账期汇总只用于对账与打款。
  const [paymentView, setPaymentView] = useState<"orders" | "suppliers">(
    "orders",
  );
  const [paymentHelpType, setPaymentHelpType] = useState<
    "overview" | "orders" | "suppliers" | null
  >(null);
  // 招募供应商模式的 G1-G5 角色按账期形成结算账单；明细保留订单级来源。
  const [commissionView, setCommissionView] = useState<"records" | "pools">(
    "records",
  );
  // 供应结算只处理供应商推荐佣金；D 渠道销售收益归入渠道管理的独立渠道结算模块。
  const commissionMode = "supplier" as const;
  const [selectedChannelOrder, setSelectedChannelOrder] = useState<any>(null);
  const [activeSheet, setActiveSheet] = useState<
    | null
    | "overview"
    | "report"
    | "filter"
    | "reconcile"
    | "quickReconcile"
    | "settle"
    | "withdrawal"
    | "detail"
    | "commission"
    | "commissionRecord"
    | "paymentHelp"
    | "orderDetail"
    | "channelRecord"
    | "channelBill"
  >(null);
  const usesFixedSettlementSheet =
    activeSheet === "reconcile" || activeSheet === "settle" || activeSheet === "detail";
  const [selectedSettlement, setSelectedSettlement] = useState<any>(null);
  const [selectedCommissionOrder, setSelectedCommissionOrder] =
    useState<any>(null);
  const [traceExpanded, setTraceExpanded] = useState(false);
  const [settlementActionLog, setSettlementActionLog] = useState<
    Record<string, { operator: string; occurredAt: string; voucherId?: string }>
  >({});
  const [settlementEvents, setSettlementEvents] = useState<Array<{
    billId: string;
    action: string;
    from: string;
    to: string;
    operator: string;
    occurredAt: string;
    voucherId?: string;
  }>>([]);
  // 结算弹层内部视图：账单汇总 / 订单（佣金）明细，顶部摘要与底部按钮固定
  const [sheetTab, setSheetTab] = useState<"summary" | "orders">("summary");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedPlatformOrderRow, setSelectedPlatformOrderRow] = useState<any>(null);
  const [expandedPurchaseOrderIds, setExpandedPurchaseOrderIds] = useState<string[]>([]);
  const [settlementListPage, setSettlementListPage] = useState(1);
  const [settlementListPageSize, setSettlementListPageSize] = useState(5);
  useEffect(() => {
    setSettlementListPage(1);
  }, [activeQueue, paymentView, commissionView, queueStatus, query, sourceFilter, statusFilter, cycleFilter, supplierFilter, timeFilter, orderCostTypeFilter, commissionPayeeFilter, commissionSourceFilter, commissionSupplierFilter, commissionProjectFilter, commissionKindFilter, commissionRecordStatusFilter]);
  // 订单明细分页：弹层高度有限，每页 3 单逐页核对
  const [orderPage, setOrderPage] = useState(1);
  const ORDERS_PER_PAGE = 3;
  const queues = [
    {
      id: "payment",
      label: "供应商账款",
      value: "¥18.6万",
      count: "12",
      unit: "笔",
      desc: "按账期核对与支付供应商货款",
      icon: FileText,
    },
    {
      id: "commission",
      label: "佣金结算",
      value: "¥14,688",
      count: "3",
      unit: "张账单",
      desc: "供应商推荐佣金",
      icon: DollarSign,
    },
    {
      id: "withdrawal",
      label: "提现审核",
      value: "9笔",
      count: "9",
      unit: "笔",
      desc: "供应商与 G1-G5 推荐收益提现",
      icon: CreditCard,
    },
  ] as const;
  const initialSettlements = [
    {
      id: "S202608-001",
      name: "王大山优质供应商",
      source: "供应商供货",
      supplierId: "wang",
      cycleKey: "本账期",
      timeKeys: ["本账期", "本周", "本月"],
      billName: "8月下旬发货结算",
      amount: "¥42,800",
      cycle: "8/26–8/31",
      orders: "36单 · 72件",
      status: "待平台复核",
      action: "去对账",
      type: "payment",
      reconciliationDue: "9/02 对账截止",
      paymentDue: "9/05 应付款日",
      orderAmount: "¥65,800",
      purchaseCost: "¥44,200",
      refundDeduction: "−¥2,100",
      freight: "+¥700",
      settlementAdjustment: "¥0",
    },
    {
      id: "S202608-002",
      name: "李科技电子批发中心",
      source: "供应链平台",
      supplierId: "li",
      cycleKey: "本账期",
      timeKeys: ["本账期", "本周", "本月"],
      billName: "8月第4周货款结算",
      amount: "¥31,600",
      cycle: "8/25–8/31",
      orders: "28单 · 49件",
      status: "待打款",
      action: "确认打款",
      type: "payment",
      reconciliationDue: "已于 9/01 对账通过",
      paymentDue: "9/03 应付款日",
      orderAmount: "¥48,600",
      purchaseCost: "¥30,900",
      refundDeduction: "−¥0",
      freight: "+¥700",
      settlementAdjustment: "¥0",
    },
    {
      id: "S202608-003",
      name: "华南成长供应商",
      source: "供应商供货",
      supplierId: "south",
      cycleKey: "上周期",
      timeKeys: ["本月"],
      billName: "8月第3周货款结算",
      amount: "¥18,600",
      cycle: "8/18–8/24",
      orders: "18单 · 31件",
      status: "已结算",
      action: "查看回单",
      type: "payment",
      reconciliationDue: "已于 8/26 对账通过",
      paymentDue: "已于 8/27 完成打款",
      orderAmount: "¥28,800",
      purchaseCost: "¥19,200",
      refundDeduction: "−¥800",
      freight: "+¥300",
      settlementAdjustment: "−¥100",
    },
    // 佣金结算账单：按收款人和账期汇总后确认与打款
    {
      id: "CP202609-001",
      name: "张倩 · G4 供应商推荐佣金结算单",
      payeeName: "张倩",
      payeeId: "BEN-G4-003",
      payeeType: "自然人收益主体",
      accountName: "张倩个人结算账户",
      accountType: "个人账户",
      accountMasked: "招商银行 · 尾号 4821",
      verificationStatus: "实名已核验",
      payeeLevel: "G4 供应商推荐经理",
      promotionRole: "G4 供应商推荐经理",
      roleGroup: "供应商推荐角色（G4-G5）",
      promotionPermission: "供应商招募权限",
      source: "真实交易完成后的供应商推荐佣金",
      poolType: "供应商推荐佣金",
      cycleKey: "本周期",
      timeKeys: ["本周期", "本周", "本月"],
      billName: "9月第1周供应商推荐佣金",
      amount: "¥12,400",
      cycle: "9/01–9/07",
      orders: "8笔佣金",
      status: "待确认",
      action: "确认账单",
      type: "commission",
      confirmDue: "9/09 确认截止",
      paymentDue: "9/10 计划打款",
      baseAmount: "¥155,003",
      transactionAmount: "¥155,003",
      platformPurchaseAmount: "¥120,900",
      profitAmount: "¥34,100",
      commissionRate: "综合 8%",
      taxDeduction: "−¥615",
      payableAmount: "¥11,785",
    },
    {
      id: "CP202609-002",
      name: "杭州一人公司运营服务有限公司 · G2 佣金结算单",
      payeeName: "杭州一人公司运营服务有限公司",
      payeeId: "BEN-G2-008",
      payeeType: "企业收益主体",
      accountName: "杭州一人公司运营服务有限公司结算账户",
      accountType: "对公账户",
      accountMasked: "中国银行 · 尾号 1068",
      verificationStatus: "实名已核验",
      payeeLevel: "G2 供应商管理专员",
      promotionRole: "G2 供应商管理专员",
      roleGroup: "公司角色（G1-G3）",
      promotionPermission: "供应商招募权限",
      source: "真实服务/算力消费后的供应商推荐佣金",
      poolType: "供应商推荐佣金",
      cycleKey: "本周期",
      timeKeys: ["本周期", "本周", "本月"],
      billName: "9月第1周公司角色佣金",
      amount: "¥1,440",
      cycle: "9/01–9/07",
      orders: "2笔佣金",
      status: "待打款",
      action: "确认打款",
      type: "commission",
      confirmDue: "已于 9/06 确认通过",
      paymentDue: "9/08 计划打款",
      baseAmount: "¥118,000",
      transactionAmount: "¥118,000",
      serviceCostAmount: "¥92,000",
      profitAmount: "¥26,000",
      commissionRate: "综合 10%",
      taxDeduction: "−¥87",
      payableAmount: "¥1,353",
    },
    {
      id: "CP202608-031",
      name: "林悦 · G5 供应商推荐佣金结算单",
      payeeName: "林悦",
      payeeId: "BEN-G5-004",
      payeeType: "自然人收益主体",
      accountName: "林悦个人结算账户",
      accountType: "个人账户",
      accountMasked: "支付宝 · 尾号 7390",
      verificationStatus: "实名已核验",
      payeeLevel: "G5 供应商推荐专员",
      promotionRole: "G5 供应商推荐专员",
      roleGroup: "供应商推荐角色（G4-G5）",
      promotionPermission: "供应商招募权限",
      source: "真实交易完成后的供应商推荐佣金",
      poolType: "供应商推荐佣金",
      cycleKey: "上周期",
      timeKeys: ["本月"],
      billName: "8月第4周供应商推荐佣金",
      amount: "¥848",
      cycle: "8/25–8/31",
      orders: "2笔佣金",
      status: "已结算",
      action: "看明细",
      type: "commission",
      confirmDue: "已于 9/02 确认通过",
      paymentDue: "已于 9/03 打款",
      baseAmount: "¥120,000",
      transactionAmount: "¥120,000",
      platformPurchaseAmount: "¥94,000",
      profitAmount: "¥26,000",
      commissionRate: "综合 8%",
      taxDeduction: "−¥51",
      payableAmount: "¥797",
    },
    // 提现申请：风控先行、财务终审，通过后限时放款
    {
      id: "WD202609-001",
      name: "张倩",
      source: "G4 供应商推荐收益提现",
      withdrawType: "G1-G5 推荐收益",
      cycle: "9/18 14:30",
      orders: "风控通过",
      amount: "¥8,600",
      status: "待审核",
      action: "去审核",
      type: "withdrawal",
      fee: "¥8.60",
      netAmount: "¥8,591",
      account: "招商银行 尾号 0826",
      riskResult: "实名一致 · 账户正常",
      slaHint: "9/18 18:00 审核截止",
    },
    {
      id: "WD202609-002",
      name: "杭州优选供应商",
      source: "供应商服务收益提现",
      withdrawType: "供应商",
      cycle: "9/18 11:20",
      orders: "流水复核",
      amount: "¥26,400",
      status: "风控中",
      action: "去复核",
      type: "withdrawal",
      fee: "¥26.40",
      netAmount: "¥26,374",
      account: "农业银行 尾号 5512",
      riskResult: "大额提现 · 触发流水复核",
      slaHint: "9/18 18:00 风控截止",
    },
    {
      id: "WD202609-003",
      name: "林悦",
      source: "G5 供应商推荐收益提现",
      withdrawType: "G1-G5 推荐收益",
      cycle: "9/17 16:45",
      orders: "已放款",
      amount: "¥13,600",
      status: "已通过",
      action: "看回单",
      type: "withdrawal",
      fee: "¥13.60",
      netAmount: "¥13,586",
      account: "建设银行 尾号 9033",
      riskResult: "实名一致 · 账户正常",
      slaHint: "已于 9/17 18:20 登记放款",
    },
  ];
  const [settlements, setSettlements] = useState(() => initialSettlements.map((item) => {
    if (item.type !== "payment") return item;
    const bill = supplierBillFinancials[getSupplierBillFinancialKey(item.id, item.supplierId)];
    if (!bill) return item;
    const linkedSalesAmount = rawSupplierOrders
      .filter((order) => order.settlementId === item.id && order.supplierId === item.supplierId)
      .flatMap((order) => order.subOrders)
      .reduce((total, order) => total + parseSettlementAmount(order.amount), 0);
    return {
      ...item,
      amount: formatSettlementAmount(bill.payableAmount),
      purchaseCost: formatSettlementAmount(bill.goodsAmount),
      refundDeduction: formatSettlementAmount(bill.refundAmount),
      freight: `${bill.freightAmount >= 0 ? "+" : ""}${formatSettlementAmount(bill.freightAmount)}`,
      settlementAdjustment: formatSettlementAmount(bill.adjustmentAmount),
      orderAmount: linkedSalesAmount ? formatSettlementAmount(linkedSalesAmount) : "不适用 · 库存补货",
      orders: `${bill.purchaseOrderCount}张采购单`,
    };
  }));
  const productImageByOrderId: Record<string, string> = {
    ...supplierOrderImages,
    // 佣金明细项目封面：按 project 字段匹配项目调性，复用 mockProducts 稳定图源
    CM2026090101:
      mockProducts.find((product) => product.id === "BIZ002")?.image || "",
    CM2026090102:
      mockProducts.find((product) => product.id === "MEDICINE001")?.image || "",
    CM2026090203:
      mockProducts.find((product) => product.id === "KNOWLEDGE001")?.image ||
      "",
    CM2026090304:
      mockProducts.find((product) => product.id === "KNOWLEDGE003")?.image ||
      "",
    CM2026090205:
      mockProducts.find((product) => product.id === "BIZ004")?.image || "",
    CM2026090306:
      mockProducts.find((product) => product.id === "BIZ001")?.image || "",
    CM2026083110:
      mockProducts.find((product) => product.id === "MEDICINE001")?.image || "",
    CM2026082909:
      mockProducts.find((product) => product.id === "BIZ002")?.image || "",
    // 提现申请人头像：渠道商/供应商，复用 mockProducts 中性图源
    "WD202609-001":
      mockProducts.find((product) => product.id === "LOCAL002")?.image || "",
    "WD202609-002":
      mockProducts.find((product) => product.id === "LOCAL001")?.image || "",
    "WD202609-003":
      mockProducts.find((product) => product.id === "LOCAL005")?.image || "",
  };
  const commissionOrderItems: Record<
    string,
    { productName: string; quantity: string }
  > = {
    CM2026090101: { productName: "益生菌高端营养套装", quantity: "2件" },
    CM2026090102: { productName: "万益蓝高纯 EPA 鱼油 60粒", quantity: "3件" },
    CM2026090203: { productName: "供应商入驻服务包", quantity: "1套" },
    CM2026090304: { productName: "考研冲刺资料包", quantity: "2套" },
    CM2026090405: { productName: "一人公司训练营", quantity: "1份" },
    CM2026090506: { productName: "AI 内容增长年服务", quantity: "1年" },
    CM2026090607: { productName: "个人品牌陪跑服务", quantity: "1期" },
    CM2026090708: { productName: "创业者工具包", quantity: "5套" },
    CM2026090205: { productName: "全域运营年度服务", quantity: "1年" },
    CM2026090306: { productName: "智能选品增值服务", quantity: "1份" },
    CM2026083110: { productName: "营养补充剂套装", quantity: "2件" },
    CM2026082909: { productName: "便利店首批货品", quantity: "6件" },
  };
  // 每笔交易的结算事实快照。后端接入后应由订单、支付、售后和规则快照服务替换。
  const commissionTransactionFacts: Record<
    string,
    {
      supplierId: string;
      supplierName: string;
      transactionSource:
        | "platform_supplier_purchase"
        | "supplier_software_purchase"
        | "supplier_service_purchase"
        | "supplier_compute_purchase";
      transactionSourceLabel: string;
      supplierOrderId: string;
      paymentId: string;
      paidAt: string;
      paymentStatus: string;
      afterSalesStatus: string;
      afterSalesClosedAt: string;
      platformPurchaseAmount?: number;
      serviceCostAmount?: number;
      commissionBaseType: string;
      commissionRuleSnapshotId: string;
    }
  > = {
    CM2026090101: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260901-001",
      paymentId: "PAY20260901-801",
      paidAt: "9/01 10:22",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/08 10:22",
      platformPurchaseAmount: 2789,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090102: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260901-002",
      paymentId: "PAY20260901-802",
      paidAt: "9/01 15:44",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/08 15:44",
      platformPurchaseAmount: 7287,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090203: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "supplier_service_purchase",
      transactionSourceLabel: "供应商入驻服务消费",
      supplierOrderId: "SO20260902-003",
      paymentId: "PAY20260902-803",
      paidAt: "9/02 09:18",
      paymentStatus: "支付完成",
      afterSalesStatus: "服务开通成功",
      afterSalesClosedAt: "9/09 09:18",
      serviceCostAmount: 1404,
      commissionBaseType: "供应商服务消费金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090304: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260903-004",
      paymentId: "PAY20260903-804",
      paidAt: "9/03 20:05",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/10 20:05",
      platformPurchaseAmount: 4844,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090405: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260904-005",
      paymentId: "PAY20260904-805",
      paidAt: "9/04 09:32",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/11 09:32",
      platformPurchaseAmount: 20904,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090506: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "supplier_software_purchase",
      transactionSourceLabel: "供应商软件消费",
      supplierOrderId: "SO20260905-506",
      paymentId: "PAY20260905-806",
      paidAt: "9/05 11:08",
      paymentStatus: "支付完成",
      afterSalesStatus: "软件服务期已生效",
      afterSalesClosedAt: "9/12 11:08",
      serviceCostAmount: 25896,
      commissionBaseType: "供应商消费金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090607: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260906-007",
      paymentId: "PAY20260906-807",
      paidAt: "9/06 16:20",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/13 16:20",
      platformPurchaseAmount: 28041,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090708: {
      supplierId: "SUP-HA-001",
      supplierName: "杭州优选供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260907-008",
      paymentId: "PAY20260907-808",
      paidAt: "9/07 18:05",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/14 18:05",
      platformPurchaseAmount: 29738,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G4-202609-v1",
    },
    CM2026090205: {
      supplierId: "SUP-HD-006",
      supplierName: "华东服务供应商",
      transactionSource: "supplier_service_purchase",
      transactionSourceLabel: "供应商服务消费",
      supplierOrderId: "SO20260902-205",
      paymentId: "PAY20260902-205",
      paidAt: "9/02 11:36",
      paymentStatus: "支付完成",
      afterSalesStatus: "服务交付确认",
      afterSalesClosedAt: "9/09 11:36",
      serviceCostAmount: 9360,
      commissionBaseType: "供应商消费金额",
      commissionRuleSnapshotId: "RC-G2-202609-v2",
    },
    CM2026090306: {
      supplierId: "SUP-HD-006",
      supplierName: "华东服务供应商",
      transactionSource: "supplier_compute_purchase",
      transactionSourceLabel: "供应商算力消费",
      supplierOrderId: "SO20260903-306",
      paymentId: "PAY20260903-306",
      paidAt: "9/03 14:52",
      paymentStatus: "支付完成",
      afterSalesStatus: "服务交付确认",
      afterSalesClosedAt: "9/10 14:52",
      serviceCostAmount: 4680,
      commissionBaseType: "供应商消费金额",
      commissionRuleSnapshotId: "RC-G2-202609-v2",
    },
    CM2026083110: {
      supplierId: "SUP-HN-011",
      supplierName: "华南成长供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260830-110",
      paymentId: "PAY20260830-110",
      paidAt: "8/30 17:40",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/06 17:40",
      platformPurchaseAmount: 4479,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G5-202608-v1",
    },
    CM2026082909: {
      supplierId: "SUP-HN-011",
      supplierName: "华南成长供应商",
      transactionSource: "platform_supplier_purchase",
      transactionSourceLabel: "平台汇总订单进货",
      supplierOrderId: "PO20260829-009",
      paymentId: "PAY20260829-009",
      paidAt: "8/29 13:26",
      paymentStatus: "支付完成",
      afterSalesStatus: "售后窗口已结束",
      afterSalesClosedAt: "9/05 13:26",
      platformPurchaseAmount: 3791,
      commissionBaseType: "订单成交金额",
      commissionRuleSnapshotId: "RC-G5-202608-v1",
    },
  };
  // 推荐归属是供应商招募模式的主数据：角色、收益人和供应商关系分别冻结，历史佣金不随改绑被改写。
  const supplierReferralRelations: Record<
    string,
    {
      referralRelationId: string;
      referrerName: string;
      referrerPayeeId: string;
      referralRole: string;
      referralReviewStatus: string;
      referralEffectiveAt: string;
      referralStatus: string;
    }
  > = {
    "SUP-HA-001": {
      referralRelationId: "SRR-202604-HA001",
      referrerName: "张倩",
      referrerPayeeId: "BEN-G4-003",
      referralRole: "G4 供应商推荐经理",
      referralReviewStatus: "平台审核通过",
      referralEffectiveAt: "2026/04/12 10:30",
      referralStatus: "生效中",
    },
    "SUP-HD-006": {
      referralRelationId: "SRR-202605-HD006",
      referrerName: "杭州一人公司运营服务有限公司",
      referrerPayeeId: "BEN-G2-008",
      referralRole: "G2 供应商管理专员",
      referralReviewStatus: "平台审核通过",
      referralEffectiveAt: "2026/05/08 14:20",
      referralStatus: "生效中",
    },
    "SUP-HN-011": {
      referralRelationId: "SRR-202603-HN011",
      referrerName: "林悦",
      referrerPayeeId: "BEN-G5-004",
      referralRole: "G5 供应商推荐专员",
      referralReviewStatus: "平台审核通过",
      referralEffectiveAt: "2026/03/19 09:45",
      referralStatus: "生效中",
    },
  };
  // 供应商节点展示其授权微信身份；交易与分润仍以 supplierId 作为唯一归属键。
  const supplierWechatProfiles: Record<
    string,
    { wechatName: string; supplierCode: string; companyShortName: string; avatar: string }
  > = {
  };
  // 本地演示照片仅用于 G 节点，不能冒充供应商授权微信资料。
  const commissionPortraits: Record<string, string> = {
    张倩: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
    林悦: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop",
    "杭州一人公司运营服务有限公司": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&h=120&fit=crop",
  };
  const commissionOrders = [
    {
      id: "CM2026090101",
      poolId: "CP202609-001",
      earnedAt: "9/01 10:22",
      project: "财运便利店小程序",
      event: "Ava Lin 首批进货 ¥3,576",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥3,576",
      tax: "−¥17",
      amount: "¥286",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090102",
      poolId: "CP202609-001",
      earnedAt: "9/01 15:44",
      project: "营养补充剂平台",
      event: "Mia Zhou 补货 ¥9,342",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥9,342",
      tax: "−¥45",
      amount: "¥747",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090203",
      poolId: "CP202609-001",
      earnedAt: "9/02 09:18",
      project: "AI自媒体一人公司",
      event: "Sarah 支付供应商入驻服务 ¥1,800",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥1,800",
      tax: "−¥9",
      amount: "¥144",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090304",
      poolId: "CP202609-001",
      earnedAt: "9/03 20:05",
      project: "考生星球教育社群",
      event: "Kevin 首批进货 ¥6,210",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥6,210",
      tax: "−¥30",
      amount: "¥497",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090405",
      poolId: "CP202609-001",
      earnedAt: "9/04 09:32",
      project: "一人公司训练营",
      event: "Lina 购买创业训练营",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥26,800",
      tax: "−¥103",
      amount: "¥2,144",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090506",
      poolId: "CP202609-001",
      earnedAt: "9/05 11:08",
      project: "AI 内容增长服务",
      event: "Mia Zhou 购买年度服务",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥33,200",
      tax: "−¥127",
      amount: "¥2,656",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090607",
      poolId: "CP202609-001",
      earnedAt: "9/06 16:20",
      project: "个人品牌陪跑",
      event: "Sarah 团队续费陪跑服务",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥35,950",
      tax: "−¥138",
      amount: "¥2,876",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090708",
      poolId: "CP202609-001",
      earnedAt: "9/07 18:05",
      project: "创业者工具包",
      event: "Kevin 购买工具包",
      payeeName: "张倩",
      payeeLevel: "G4 供应商推荐经理",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥38,125",
      tax: "−¥146",
      amount: "¥3,050",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090205",
      poolId: "CP202609-002",
      earnedAt: "9/02 11:36",
      project: "全域运营服务",
      event: "王大山 年度服务费 ¥12,000",
      payeeName: "杭州一人公司运营服务有限公司",
      payeeLevel: "G2 供应商管理专员",
      kind: "公司角色佣金",
      rate: "10%",
      base: "¥12,000",
      tax: "−¥58",
      amount: "¥960",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026090306",
      poolId: "CP202609-002",
      earnedAt: "9/03 14:52",
      project: "智能选品服务",
      event: "李科技 增值服务 ¥6,000",
      payeeName: "杭州一人公司运营服务有限公司",
      payeeLevel: "G2 供应商管理专员",
      kind: "公司角色佣金",
      rate: "10%",
      base: "¥6,000",
      tax: "−¥29",
      amount: "¥480",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026083110",
      poolId: "CP202608-031",
      earnedAt: "8/30 17:40",
      project: "营养补充剂平台",
      event: "Ava Lin 补货 ¥5,742",
      payeeName: "林悦",
      payeeLevel: "G5 供应商推荐专员",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥5,742",
      tax: "−¥28",
      amount: "¥459",
      commissionStatus: "已核验",
    },
    {
      id: "CM2026082909",
      poolId: "CP202608-031",
      earnedAt: "8/29 13:26",
      project: "财运便利店小程序",
      event: "Kevin 首批进货 ¥4,860",
      payeeName: "林悦",
      payeeLevel: "G5 供应商推荐专员",
      kind: "供应商推荐佣金",
      rate: "8%",
      base: "¥4,860",
      tax: "−¥23",
      amount: "¥389",
      commissionStatus: "已核验",
    },
  ].map((order) => {
    const pool = settlements.find((item) => item.id === order.poolId);
    const fact = commissionTransactionFacts[order.id];
    const referralRelation = fact
      ? supplierReferralRelations[fact.supplierId]
      : undefined;
    const transactionAmount = Number(order.base.replace(/[^\d.]/g, ""));
    const commissionRate = Number(order.rate.replace(/[^\d.]/g, "")) / 100;
    const platformPurchaseAmount = fact?.platformPurchaseAmount || 0;
    const serviceCostAmount = fact?.serviceCostAmount || 0;
    const costAmount = platformPurchaseAmount + serviceCostAmount;
    const profitAmount = transactionAmount - costAmount;
    const calculation = calculateCommission(
      transactionAmount,
      commissionRate,
      profitAmount,
    );
    const verified = fact?.paymentStatus === "支付完成" &&
      Boolean(fact.afterSalesClosedAt) &&
      referralRelation?.referralReviewStatus === "平台审核通过" &&
      referralRelation.referralStatus === "生效中";
    const commissionAmount = verified && calculation.eligible
      ? calculation.amount
      : 0;
    return {
      ...order,
      amount: formatSettlementAmount(commissionAmount),
      commissionStatus: verified
        ? calculation.eligible ? "已核验" : "已拦截"
        : "待核验",
      ...(commissionOrderItems[order.id] || {}),
      ...fact,
      ...referralRelation,
      commissionSourceLabel:
        fact?.transactionSourceLabel || "待确认交易来源",
      payeeId: pool && "payeeId" in pool ? pool.payeeId : "待绑定",
      payeeType: pool && "payeeType" in pool ? pool.payeeType : "待确认",
      promotionRole:
        pool && "promotionRole" in pool ? pool.promotionRole : order.payeeLevel,
      promotionPermission:
        pool && "promotionPermission" in pool
          ? pool.promotionPermission
          : "待确认",
      accountName:
        pool && "accountName" in pool ? pool.accountName : "待绑定收款账户",
      accountType: pool && "accountType" in pool ? pool.accountType : "待确认",
      accountMasked: pool && "accountMasked" in pool ? pool.accountMasked : "—",
      verificationStatus:
        pool && "verificationStatus" in pool
          ? pool.verificationStatus
          : "待核验",
      transactionAmount,
      platformPurchaseAmount,
      serviceCostAmount,
      profitAmount,
      commissionBaseAmount: transactionAmount,
      commissionRate,
      commissionAmount,
      commissionMethodLabel: `按${fact?.commissionBaseType || "交易金额"}计佣`,
      profitAfterCommission: profitAmount - commissionAmount,
      profitGuardStatus: calculation.eligible
        ? "利润校验通过"
        : "佣金超过利润，已拦截",
    };
  });
  // 同一供应商同一笔真实交易可能产生多位 G 收益人；主卡只展示已生成的佣金记录，不推测未入账分佣。
  const commissionRecipientsByTransaction = commissionOrders.reduce<
    Record<string, Array<{ payeeName: string; payeeLevel: string; commissionAmount: number }>>
  >((groups, order) => {
    const key = `${order.supplierId || "unknown"}:${order.supplierOrderId || order.id}`;
    groups[key] = [
      ...(groups[key] || []),
      {
        payeeName: order.payeeName,
        payeeLevel: order.payeeLevel,
        commissionAmount: order.commissionAmount,
      },
    ];
    return groups;
  }, {});

  const channelCommissionRows = salesOrders
    .filter((order) => ["D4", "D5"].includes(agentProfileByName[order.agentName]?.grade || ""))
    .map((order) => {
      const evidence = channelSettlementEvidence[order.id];
      const amount = parseSettlementAmount(order.amount);
      const calculation = evaluateChannelCommission(
        order.status,
        Boolean(evidence?.paymentId),
        Boolean(evidence?.afterSalesClosedAt && Date.parse(evidence.afterSalesClosedAt) <= Date.now()),
        amount,
        evidence?.rate || 0,
      );
      const profile = agentProfileByName[order.agentName];
      return {
        ...order,
        payeeName: profile.name,
        grade: profile.grade,
        channelChain: agentChainByName[order.agentName] || [order.agentName],
        paymentId: evidence?.paymentId || "待核验",
        paidAt: evidence?.paidAt || "待核验",
        afterSalesClosedAt: evidence?.afterSalesClosedAt
          ? new Date(evidence.afterSalesClosedAt).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
          : "待结束",
        ruleSnapshotId: evidence?.ruleSnapshotId || "待绑定规则快照",
        rate: evidence?.rate || 0,
        commissionAmount: calculation.amount,
        settlementStatus: calculation.status,
      };
    })
    .sort((a, b) => ["可计佣", "待条件", "不计佣"].indexOf(a.settlementStatus) - ["可计佣", "待条件", "不计佣"].indexOf(b.settlementStatus));
  const channelEligibleRows = channelCommissionRows.filter((order) =>
    order.settlementStatus === "可计佣",
  );
  const channelCommissionTotal = channelEligibleRows.reduce(
    (total, order) => total + order.commissionAmount,
    0,
  );
  const channelBills = Object.values(channelEligibleRows.reduce<Record<string, {
    id: string;
    payeeName: string;
    grade: string;
    records: typeof channelEligibleRows;
    amount: number;
  }>>((bills, order) => {
    const key = order.agentName;
    const id = `BILL-D-202608-${order.id}`;
    const bill = bills[key] || { id, payeeName: order.payeeName, grade: order.grade, records: [], amount: 0 };
    bill.records.push(order);
    bill.amount += order.commissionAmount;
    bills[key] = bill;
    return bills;
  }, {}));
  const visibleChannelRows = channelCommissionRows.filter((order) =>
    (queueStatus === "全部" || order.settlementStatus === queueStatus) &&
    (!query.trim() || [order.id, order.agentName, order.payeeName, order.recipientName, order.products.map((product) => product.name).join(" ")].some((value) => value.includes(query.trim()))),
  );
  const visibleChannelBills = channelBills.filter((bill) =>
    (queueStatus === "全部" || queueStatus === "待收款核验") &&
    (!query.trim() || [bill.id, bill.payeeName, bill.grade].some((value) => value.includes(query.trim()))),
  );
  const commissionFinancialSummary = commissionOrders.reduce(
    (summary, order) => ({
      transactionAmount: summary.transactionAmount + order.transactionAmount,
      costAmount:
        summary.costAmount +
        order.platformPurchaseAmount +
        order.serviceCostAmount,
      profitAmount: summary.profitAmount + order.profitAmount,
      commissionAmount: summary.commissionAmount + order.commissionAmount,
    }),
    {
      transactionAmount: 0,
      costAmount: 0,
      profitAmount: 0,
      commissionAmount: 0,
    },
  );
  const formatYuan = (value: number) => `¥${value.toLocaleString()}`;
  const commissionBillSummaryByPool = Object.fromEntries(
    settlements
      .filter((item) => item.type === "commission")
      .map((item) => {
        const records = commissionOrders.filter(
          (order) => order.poolId === item.id && order.commissionStatus === "已核验",
        );
        const summary = records.reduce(
          (total, order) => ({
            transactionAmount:
              total.transactionAmount + order.transactionAmount,
            costAmount:
              total.costAmount +
              order.platformPurchaseAmount +
              order.serviceCostAmount,
            profitAmount: total.profitAmount + order.profitAmount,
            commissionAmount: total.commissionAmount + order.commissionAmount,
            taxAmount:
              total.taxAmount + Number(order.tax.replace(/[^\d.]/g, "")),
          }),
          {
            transactionAmount: 0,
            costAmount: 0,
            profitAmount: 0,
            commissionAmount: 0,
            taxAmount: 0,
          },
        );
        return [
          item.id,
          {
            ...summary,
            payableAmount: summary.commissionAmount - summary.taxAmount,
            recordCount: records.length,
          },
        ];
      }),
  ) as Record<
    string,
    {
      transactionAmount: number;
      costAmount: number;
      profitAmount: number;
      commissionAmount: number;
      taxAmount: number;
      payableAmount: number;
      recordCount: number;
    }
  >;
  const commissionPayableTotal = Object.values(
    commissionBillSummaryByPool,
  ).reduce((total, summary) => total + summary.payableAmount, 0);
  const commissionBills = settlements.filter((item) => item.type === "commission");
  const activeFilterCount =
    activeQueue === "commission"
      ? [
          commissionPayeeFilter !== "全部收益归属人",
          commissionSourceFilter !== "全部交易来源",
          commissionSupplierFilter !== "全部供应商",
          commissionProjectFilter !== "全部项目",
          commissionKindFilter !== "全部 G 角色",
          cycleFilter !== "全部账期",
          commissionRecordStatusFilter !== "全部记录状态",
        ].filter(Boolean).length
      : [
          sourceFilter !== "全部来源",
          statusFilter !== "全部状态",
          cycleFilter !== "全部账期",
          supplierFilter !== "全部供应商",
          timeFilter !== "本账期",
          paymentView === "orders" && orderCostTypeFilter !== "全部",
        ].filter(Boolean).length;
  const supplierFilterLabel =
    supplierFilter === "wang"
      ? "王大山优质供应商"
      : supplierFilter === "li"
        ? "李科技电子批发中心"
        : supplierFilter === "south"
          ? "华南成长供应商"
        : supplierFilter;
  const supplierNameById: Record<string, string> = {
    wang: "王大山优质供应商",
    li: "李科技电子批发中心",
    south: "华南成长供应商",
  };
  const liveProcurementSuppliers = Array.from(
    new Map(
      getPlatformProcurementSettlementRecords().map((purchaseOrder) => [
        purchaseOrder.supplierId || `live:${purchaseOrder.supplier}`,
        purchaseOrder.supplier,
      ]),
    ),
  );
  liveProcurementSuppliers.forEach(([id, name]) => {
    supplierNameById[id] = name;
  });
  const settlementById = Object.fromEntries(
    settlements
      .filter((item) => item.type === "payment")
      .map((item) => [item.id, item]),
  );
  const commissionPoolById = Object.fromEntries(
    settlements
      .filter((item) => item.type === "commission")
      .map((item) => [item.id, item]),
  );
  const getActionStatus = (item: (typeof settlements)[number]) => {
    if (item.type === "withdrawal") return item.status; // 待审核 / 风控中 / 已通过
    if (item.status.includes("打款")) return "待打款";
    if (item.status.includes("结算")) return "已结算";
    if (item.status.includes("确认")) return "待确认";
    return "待对账";
  };
  const matchesProcurementSettlementTime = (
    row: { liveProcurement?: boolean; orderedAt?: string; shippedAt?: string },
    settlement: (typeof settlements)[number] | undefined,
    filter: string,
  ) => {
    if (filter === "全部时间") return true;
    if (row.liveProcurement) {
      if (filter === "本账期") return true;
      const timestamp = Date.parse(row.shippedAt || row.orderedAt || "");
      if (!Number.isFinite(timestamp)) return false;
      const date = new Date(timestamp);
      const now = new Date();
      if (filter === "本月") {
        return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
      }
      if (filter === "本周") {
        const weekStart = new Date(now);
        weekStart.setHours(0, 0, 0, 0);
        weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 7);
        return date >= weekStart && date < weekEnd;
      }
    }
    return Boolean(
      settlement &&
        "timeKeys" in settlement &&
        settlement.timeKeys.includes(filter),
    );
  };
  const sourceLabel = (source: string) =>
    source === "dropship"
      ? "代发"
      : source === "agent_stock"
        ? "渠道进货"
        : "平台囤货";
  // 状态页签匹配：佣金按角色类型过滤，其余按处理状态过滤
  const matchesQueueStatus = (
    item: (typeof settlements)[number],
    status: string,
  ) => {
    if (status === "全部") return true;
    if (
      item.type === "commission" &&
      (status === "公司角色" || status === "供应商推荐角色")
    )
      return (
        "roleGroup" in item &&
        (status === "公司角色"
          ? item.roleGroup === "公司角色（G1-G3）"
          : item.roleGroup === "供应商推荐角色（G4-G5）")
      );
    return getActionStatus(item) === status;
  };
  // 搜索、角色、来源、供应商和账期同源；状态页签只控制列表，不改变财务总量。
  const scopedCommissionOrders = commissionOrders.filter((order) => {
    const pool = commissionPoolById[order.poolId] as
      (typeof settlements)[number] | undefined;
    const keyword = query.trim();
    const matchedQuery =
      !keyword ||
      [
        order.id,
        order.project,
        order.event,
        order.kind,
        order.payeeName,
        order.payeeLevel,
        order.supplierName,
        order.supplierOrderId,
        order.paymentId,
        order.productName,
      ].some((value) => value.includes(keyword));
    const commissionStatus = order.commissionStatus;
    const matchedPayee =
      commissionPayeeFilter === "全部收益归属人" ||
      order.payeeName === commissionPayeeFilter;
    const matchedSource =
      commissionSourceFilter === "全部交易来源" ||
      order.commissionSourceLabel === commissionSourceFilter;
    const matchedSupplier =
      commissionSupplierFilter === "全部供应商" ||
      order.supplierName === commissionSupplierFilter;
    const matchedProject =
      commissionProjectFilter === "全部项目" ||
      order.project === commissionProjectFilter;
    const matchedKind =
      commissionKindFilter === "全部 G 角色" ||
      (commissionKindFilter === "G 公司角色（G1-G3）" && order.kind === "公司角色佣金") ||
      (commissionKindFilter === "G 推荐角色（G4-G5）" && order.kind === "供应商推荐佣金");
    const matchedRecordStatus =
      commissionRecordStatusFilter === "全部记录状态" ||
      commissionStatus === commissionRecordStatusFilter;
    const matchedCycle =
      cycleFilter === "全部账期" ||
      (pool && "cycleKey" in pool && pool.cycleKey === cycleFilter);
    return (
      matchedQuery &&
      matchedPayee &&
      matchedSource &&
      matchedSupplier &&
      matchedProject &&
      matchedKind &&
      matchedRecordStatus &&
      matchedCycle
    );
  });
  const visibleCommissionOrders = scopedCommissionOrders.filter((order) =>
    queueStatus === "全部" || (commissionView === "records"
      ? order.commissionStatus === queueStatus
      : commissionPoolById[order.poolId]?.status === queueStatus),
  );
  const scopedCommissionPoolIds = new Set(scopedCommissionOrders.map((order) => order.poolId));
  const scopedCommissionBills = commissionBills.filter((bill) => scopedCommissionPoolIds.has(bill.id));
  const commissionMetricRecords = commissionView === "pools"
    ? commissionOrders.filter((order) => scopedCommissionPoolIds.has(order.poolId))
    : scopedCommissionOrders;
  const scopedCommissionAmount = (paid: boolean) => commissionMetricRecords
    .filter((order) => order.commissionStatus === "已核验" &&
      (commissionPoolById[order.poolId]?.status === "已结算") === paid)
    .reduce((sum, order) => sum + order.commissionAmount - Math.abs(parseSettlementAmount(order.tax)), 0);
  const scopedPaidCommission = scopedCommissionAmount(true);
  const scopedUnpaidCommission = scopedCommissionAmount(false);
  const visibleSettlements = settlements.filter((item) => {
    const matchedQueue = item.type === activeQueue;
    const matchedQueueStatus = matchesQueueStatus(item, queueStatus);
    const matchedSource =
      activeQueue === "commission" ||
      sourceFilter === "全部来源" ||
      item.source === sourceFilter;
    const matchedStatus =
      activeQueue === "commission" ||
      statusFilter === "全部状态" ||
      item.status.includes(statusFilter);
    const matchedCycle =
      activeQueue === "commission" ||
      cycleFilter === "全部账期" ||
      item.cycle.includes(cycleFilter) ||
      ("cycleKey" in item && item.cycleKey === cycleFilter);
    const matchedSupplier =
      activeQueue === "commission" ||
      item.type !== "payment" ||
      supplierFilter === "全部供应商" ||
      ("supplierId" in item && item.supplierId === supplierFilter);
    const matchedTime =
      activeQueue === "commission" ||
      item.type !== "payment" ||
      timeFilter === "全部时间" ||
      ("timeKeys" in item && item.timeKeys.includes(timeFilter));
    const keyword = query.trim();
    const matchedKeyword =
      activeQueue === "commission" || !keyword ||
      [
        item.name,
        item.source,
        item.status,
        item.cycle,
        "billName" in item ? item.billName : "",
        "account" in item ? item.account : "",
      ].some((value) => value.includes(keyword));
    return (
      matchedQueue &&
      (item.type !== "commission" || scopedCommissionPoolIds.has(item.id)) &&
      matchedQueueStatus &&
      matchedSource &&
      matchedStatus &&
      matchedCycle &&
      matchedSupplier &&
      matchedTime &&
      matchedKeyword
    );
  });
  const visibleSupplierOrders = supplierOrders.filter((order) => {
    const settlement = settlementById[order.settlementId] as
      (typeof settlements)[number] | undefined;
    const actionStatus = settlement ? getActionStatus(settlement) : "待对账";
    const matchedSupplier =
      supplierFilter === "全部供应商" || order.supplierId === supplierFilter;
    const matchedQueueStatus =
      queueStatus === "全部" || actionStatus === queueStatus;
    const matchedTime =
      timeFilter === "全部时间" ||
      (settlement &&
        "timeKeys" in settlement &&
        settlement.timeKeys.includes(timeFilter));
    const normalizedQuery = query.trim();
    const matchedQuery =
      !normalizedQuery ||
      [
        order.id,
        order.products.map((p) => p.name).join(" "),
        order.products.map((p) => p.sku).join(" "),
        supplierNameById[order.supplierId],
      ].some((value) => value.includes(normalizedQuery));
    return matchedSupplier && matchedQueueStatus && matchedTime && matchedQuery;
  });
  const platformOrderById = new Map(
    [...platformAgentOrders, ...channelRetailOrders].map((order) => [order.id, order] as const),
  );
  // 平台订单成本行是供应商采购单的下游明细：一笔平台订单按供货供应商拆成一行，最终再汇总到供应商账期账单。
  const supplierLinkedPlatformOrderCostRows = supplierOrders.flatMap((purchaseOrder) => {
    const totalPurchaseQuantity = purchaseOrder.products.reduce(
      (total, product) =>
        total + Number(product.quantity.replace(/[^\d.]/g, "")),
      0,
    );
    const fallbackUnitPrice =
      totalPurchaseQuantity > 0
        ? Number(purchaseOrder.purchaseCost.replace(/[^\d.]/g, "")) /
          totalPurchaseQuantity
        : 0;
    const parseAmount = (value: string) =>
      Number(value.replace(/[^\d.]/g, "")) || 0;
    const settlement = settlementById[purchaseOrder.settlementId] as
      | (typeof settlements)[number]
      | undefined;
    const toProductLine = (
      product: { name: string; quantity: string },
    ) => {
      const supplierProduct = purchaseOrder.products.find(
        (item) => item.name === product.name,
      );
      const unitPrice = supplierUnitPricesBySettlement[purchaseOrder.settlementId]?.[product.name];
      const quantity = Number(product.quantity.replace(/[^\d.]/g, "")) || 0;
      return {
        name: product.name,
        sku: supplierProduct?.sku || "供应商商品",
        quantity: product.quantity,
        image: supplierProduct?.image || "",
        unitPrice: unitPrice ?? fallbackUnitPrice,
        purchaseAmount: Math.round((unitPrice ?? fallbackUnitPrice) * quantity),
      };
    };
    const purchaseOrderProducts = purchaseOrder.products.map(toProductLine);
    const purchaseOrderRefund = parseSettlementAmount(purchaseOrder.refund);
    const purchaseOrderFreight = parseSettlementAmount(purchaseOrder.freight);
    const purchaseOrderAdjustment = parseSettlementAmount(purchaseOrder.adjustment);
    const subOrderProducts = purchaseOrder.subOrders.map((order) =>
      order.products.map(toProductLine),
    );
    const weights = subOrderProducts.map((products) =>
      products.reduce((total, product) => total + product.purchaseAmount, 0),
    );
    const allocatedRefunds = allocateSettlementAmount(purchaseOrderRefund, weights);
    const allocatedFreights = allocateSettlementAmount(purchaseOrderFreight, weights);
    const allocatedAdjustments = allocateSettlementAmount(purchaseOrderAdjustment, weights);
    const withAllocatedFees = (
      products: ReturnType<typeof toProductLine>[],
      index?: number,
    ) => {
      const goodsAmount = products.reduce(
        (total, product) => total + product.purchaseAmount,
        0,
      );
      const allocatedRefund = index === undefined ? purchaseOrderRefund : allocatedRefunds[index];
      const allocatedFreight = index === undefined ? purchaseOrderFreight : allocatedFreights[index];
      const allocatedAdjustment = index === undefined ? purchaseOrderAdjustment : allocatedAdjustments[index];
      return {
        goodsAmount,
        allocatedRefund,
        allocatedFreight,
        allocatedAdjustment,
        allocatedCost:
          goodsAmount + allocatedRefund + allocatedFreight + allocatedAdjustment,
      };
    };

    if (purchaseOrder.subOrders.length === 0) {
      const feeSummary = withAllocatedFees(purchaseOrderProducts);
      return [
        {
          id: `STOCK-${purchaseOrder.id}`,
          type: "库存补货" as const,
          platformOrderId: `IB${purchaseOrder.id.replace(/^PO/, "")}`,
          purchaseOrderId: purchaseOrder.id,
          settlementId: purchaseOrder.settlementId,
          supplierId: purchaseOrder.supplierId,
          supplierName: supplierNameById[purchaseOrder.supplierId],
          source: sourceLabel(purchaseOrder.source),
          orderedAt: purchaseOrder.orderedAt,
          shippedAt: purchaseOrder.shippedAt,
          products: purchaseOrderProducts,
          totalQuantity: purchaseOrder.totalQuantity,
          ...feeSummary,
          platformOrderAmount: null,
          sourceGoodsAmount: null,
          sourceDiscountAmount: null,
          sourceRefundAmount: null,
          sourceFreightAmount: null,
          procurementCost: feeSummary.allocatedCost,
          orderProfit: null,
          platformOrderStatus: "库存补货",
          settlementStatus: settlement ? getActionStatus(settlement) : "待对账",
          liveProcurement: false,
          freightStatus: "configured",
        },
      ];
    }

    return purchaseOrder.subOrders.map((order, index) => {
      const products = order.products.map((sourceProduct) => ({
        ...toProductLine(sourceProduct),
        orderAmount: parseAmount(sourceProduct.amount),
      }));
      const feeSummary = withAllocatedFees(products, index);
      const platformOrder = platformOrderById.get(order.orderId);
      const sourceGoodsAmount = order.products.reduce(
        (total, product) => total + parseAmount(product.amount),
        0,
      );
      const sourceRefundAmount = order.products.reduce(
        (total, product) => total + parseSettlementAmount(product.refund || "¥0"),
        0,
      );
      const sourceOrderAmount = parseAmount(order.amount);
      const sourceDiscountAmount = Math.max(
        0,
        sourceGoodsAmount + sourceRefundAmount - sourceOrderAmount,
      );
      const sourceAmountMatches =
        sourceGoodsAmount - sourceDiscountAmount + sourceRefundAmount === sourceOrderAmount;
      return {
        id: order.orderId,
        type: "平台订单" as const,
        platformOrderId: order.orderId,
        purchaseOrderId: purchaseOrder.id,
        settlementId: purchaseOrder.settlementId,
        supplierId: purchaseOrder.supplierId,
        supplierName: supplierNameById[purchaseOrder.supplierId],
        source: sourceLabel(purchaseOrder.source),
        orderedAt: purchaseOrder.orderedAt,
        shippedAt: purchaseOrder.shippedAt,
        recipientName: order.recipientName,
        recipientPhone: order.recipientPhone,
        recipientCity: order.recipientCity,
        recipientAddress: platformOrder?.shippingAddress || "收货地址数据异常",
        linkedOrderId: platformOrder?.linkedOrderId,
        promotions: platformOrder?.promotions ?? [],
        products,
        totalQuantity: orderQtySum(order.products),
        ...feeSummary,
        platformOrderAmount: parseAmount(order.amount),
        sourceGoodsAmount,
        sourceDiscountAmount,
        sourceRefundAmount,
        sourceFreightAmount: 0,
        sourceAmountMatches,
        procurementCost: feeSummary.allocatedCost,
        orderProfit: parseAmount(order.amount) - feeSummary.allocatedCost,
        platformOrderStatus: order.status,
        settlementStatus: settlement ? getActionStatus(settlement) : "待对账",
        liveProcurement: false,
        freightStatus: "configured",
      };
    });
  });
  const liveProcurementCostRows = getPlatformProcurementSettlementRecords().flatMap((purchaseOrder) => {
    const settlementMonth = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`;
    const linkedOrders = purchaseOrder.sourceOrderAllocations ?? [];
    const surplus = purchaseOrder.surplusQuantity ?? 0;
    const totalAllocatedQuantity = linkedOrders.reduce((total, allocation) => total + (allocation.purchaseQuantity ?? allocation.quantity), 0) + surplus;
    const configuredFreight = purchaseOrder.shippingFee ?? 0;
    const allocatedFreights = allocateSettlementAmount(
      configuredFreight,
      [...linkedOrders.map((allocation) => allocation.purchaseQuantity ?? allocation.quantity), ...(surplus > 0 ? [surplus] : [])],
    );
    const sourceRows = linkedOrders.flatMap((allocation, allocationIndex) => {
      const allocatedPurchase = allocation.purchaseQuantity ?? allocation.quantity;
      if (allocatedPurchase <= 0) return [];
      const sourceOrder = platformOrderById.get(allocation.sourceOrderId);
      const goodsAmount = Math.round(allocatedPurchase * purchaseOrder.unitPrice);
      const allocatedFreight = totalAllocatedQuantity > 0 ? allocatedFreights[allocationIndex] ?? 0 : 0;
      const platformAmount = sourceOrder ? parseSettlementAmount(sourceOrder.amount) : null;
      return [{
        id: `${allocation.sourceOrderId}-${purchaseOrder.id}`,
        type: "平台订单" as const,
        platformOrderId: allocation.sourceOrderId,
        purchaseOrderId: purchaseOrder.id,
        settlementId: `LIVE-${settlementMonth}`,
        supplierId: purchaseOrder.supplierId || `live:${purchaseOrder.supplier}`,
        supplierName: purchaseOrder.supplier,
        source: "订单补货",
        orderedAt: purchaseOrder.orderDate,
        shippedAt: purchaseOrder.actualArrivalDate,
        recipientName: sourceOrder?.recipientName,
        recipientPhone: sourceOrder?.recipientPhone,
        recipientCity: sourceOrder?.recipientCity,
        recipientAddress: sourceOrder?.shippingAddress || "收货地址数据异常",
        linkedOrderId: sourceOrder?.linkedOrderId,
        promotions: sourceOrder?.promotions ?? [],
        products: [{ name: purchaseOrder.productName, sku: `${purchaseOrder.specification || "采购目录商品"}${purchaseOrder.quoteConfigId ? ` · ${purchaseOrder.quoteConfigId}` : ""}`, quantity: `${allocatedPurchase}件`, image: purchaseOrder.productImage, unitPrice: purchaseOrder.unitPrice, purchaseAmount: goodsAmount }],
        totalQuantity: `${allocatedPurchase}件`,
        goodsAmount,
        allocatedRefund: 0,
        allocatedFreight,
        allocatedAdjustment: 0,
        allocatedCost: goodsAmount + allocatedFreight,
      platformOrderAmount: platformAmount,
      sourceGoodsAmount: sourceOrder ? sourceOrder.products.reduce((total, product) => total + parseSettlementAmount(product.amount), 0) : null,
      sourceDiscountAmount: sourceOrder ? Math.max(0, sourceOrder.products.reduce((total, product) => total + parseSettlementAmount(product.amount), 0) - platformAmount) : null,
      sourceRefundAmount: sourceOrder ? sourceOrder.products.reduce((total, product) => total + parseSettlementAmount(product.refund || "¥0"), 0) : null,
      sourceFreightAmount: sourceOrder ? 0 : null,
      sourceAmountMatches: sourceOrder ? sourceOrder.products.reduce((total, product) => total + parseSettlementAmount(product.amount), 0) === platformAmount : true,
      procurementCost: goodsAmount + allocatedFreight,
        orderProfit: platformAmount === null ? null : platformAmount - goodsAmount - allocatedFreight,
        platformOrderStatus: sourceOrder?.status ?? "采购中",
        settlementStatus: purchaseOrder.status === "arrived" || purchaseOrder.completed ? "待对账" : "待到货",
        liveProcurement: true,
        freightStatus: "configured",
        procurementRequestId: purchaseOrder.procurementRequestId,
      }];
    });
    if (surplus <= 0) return sourceRows;
    const inventoryCost = Math.round(surplus * purchaseOrder.unitPrice);
    const allocatedOrderFreight = sourceRows.reduce((total, row) => total + row.allocatedFreight, 0);
    const inventoryFreight = configuredFreight - allocatedOrderFreight;
    return [...sourceRows, {
      id: `STOCK-${purchaseOrder.id}`,
      type: "库存补货" as const,
      platformOrderId: `库存-${purchaseOrder.procurementRequestId}`,
      purchaseOrderId: purchaseOrder.id,
      settlementId: `LIVE-${settlementMonth}`,
      supplierId: purchaseOrder.supplierId || `live:${purchaseOrder.supplier}`,
      supplierName: purchaseOrder.supplier,
      source: "订单补货余量",
      orderedAt: purchaseOrder.orderDate,
      shippedAt: purchaseOrder.actualArrivalDate,
      products: [{ name: purchaseOrder.productName, sku: `${purchaseOrder.specification || "采购目录商品"}${purchaseOrder.quoteConfigId ? ` · ${purchaseOrder.quoteConfigId}` : ""}`, quantity: `${surplus}件`, image: purchaseOrder.productImage, unitPrice: purchaseOrder.unitPrice, purchaseAmount: inventoryCost }],
      totalQuantity: `${surplus}件`,
      goodsAmount: inventoryCost,
      allocatedRefund: 0,
      allocatedFreight: inventoryFreight,
      allocatedAdjustment: 0,
      allocatedCost: inventoryCost + inventoryFreight,
      platformOrderAmount: null,
      sourceGoodsAmount: null,
      sourceDiscountAmount: null,
      sourceRefundAmount: null,
      sourceFreightAmount: null,
      sourceAmountMatches: true,
      procurementCost: inventoryCost + inventoryFreight,
      orderProfit: null,
      platformOrderStatus: "库存补货",
      settlementStatus: purchaseOrder.status === "arrived" || purchaseOrder.completed ? "待对账" : "待到货",
      liveProcurement: true,
      freightStatus: "configured",
      procurementRequestId: purchaseOrder.procurementRequestId,
    }];
  });
  const platformOrderCostRows = [...supplierLinkedPlatformOrderCostRows, ...liveProcurementCostRows];
  const visiblePlatformOrderCostRows = platformOrderCostRows.filter((row) => {
    const settlement = settlementById[row.settlementId] as
      | (typeof settlements)[number]
      | undefined;
    const matchedSupplier =
      supplierFilter === "全部供应商" || row.supplierId === supplierFilter;
    const matchedStatus =
      queueStatus === "全部" || row.settlementStatus === queueStatus;
    const matchedType =
      orderCostTypeFilter === "全部" || row.type === orderCostTypeFilter;
    const matchedTime = matchesProcurementSettlementTime(row, settlement, timeFilter);
    const keyword = query.trim();
    const matchedKeyword =
      !keyword ||
      [
        row.platformOrderId,
        row.purchaseOrderId,
        row.supplierName,
        row.recipientName || "",
        row.products.map((product) => product.name).join(" "),
        row.products.map((product) => product.sku).join(" "),
      ].some((value) => value.includes(keyword));
    return (
      matchedSupplier &&
      matchedStatus &&
      matchedType &&
      matchedTime &&
      matchedKeyword
    );
  });
  const platformOrderCostCards = Object.values(
    visiblePlatformOrderCostRows.reduce<
      Record<string, (typeof visiblePlatformOrderCostRows)[number][]>
    >((groups, row) => {
      // 平台订单成本按平台订单成卡；同一订单拆给多个供应商时，卡内保留供货拆分。
      const groupKey = row.type === "平台订单"
        ? JSON.stringify(["platform-order", row.platformOrderId])
        : JSON.stringify([row.supplierId, row.settlementId, row.purchaseOrderId]);
      const current = groups[groupKey] || [];
      current.push(row);
      groups[groupKey] = current;
      return groups;
    }, {}),
  ).map((rows) => {
    const firstRow = rows[0];
    const supplierNames = Array.from(
      new Set(rows.map((row) => row.supplierName)),
    );
    const purchaseOrderIds = Array.from(
      new Set(rows.map((row) => row.purchaseOrderId)),
    );
    const products = rows.flatMap((row) => row.products);
    const supplierGroups = Array.from(new Set(rows.map((row) => row.supplierId))).map((supplierId) => {
      const supplierRows = rows.filter((row) => row.supplierId === supplierId);
      return {
        supplierId,
        supplierName: supplierNameById[supplierId] || supplierRows[0]?.supplierName || supplierId,
        purchaseOrderIds: Array.from(new Set(supplierRows.map((row) => row.purchaseOrderId))),
        products: supplierRows.flatMap((row) => row.products),
        allocatedCost: supplierRows.reduce((total, row) => total + row.allocatedCost, 0),
      };
    });
    const productByName = products.reduce<Record<string, (typeof products)[number]>>(
      (result, product) => {
        const key = `${product.name}-${product.sku}-${product.unitPrice}`;
        const current = result[key];
        result[key] = current
          ? {
              ...current,
              quantity: `${Number(current.quantity.replace(/[^\d.]/g, "")) + Number(product.quantity.replace(/[^\d.]/g, ""))}`,
              purchaseAmount: current.purchaseAmount + product.purchaseAmount,
            }
          : product;
        return result;
      },
      {},
    );
    const sourceOrderIds = Array.from(new Set(rows
      .filter((row) => row.type === "平台订单")
      .map((row) => row.platformOrderId)));
    const procurementCost = rows.reduce(
      (total, row) => total + row.procurementCost,
      0,
    );
    return {
      ...firstRow,
      id: `${firstRow.settlementId}:${firstRow.supplierId}:${firstRow.purchaseOrderId}`,
      platformOrderId: firstRow.platformOrderId,
      supplierName: supplierNames.join("、"),
      supplierNames,
      purchaseOrderIds,
      linkedOrderId: undefined,
      sourceOrderIds,
      sourceOrderCount: sourceOrderIds.length,
      splitOrderCount: sourceOrderIds.length,
      supplierGroups,
      products: Object.values(productByName),
      totalQuantity: `${products.reduce((total, product) => total + (Number(product.quantity.replace(/[^\d.]/g, "")) || 0), 0)}件`,
      goodsAmount: rows.reduce((total, row) => total + row.goodsAmount, 0),
      allocatedRefund: rows.reduce(
        (total, row) => total + row.allocatedRefund,
        0,
      ),
      allocatedFreight: rows.reduce(
        (total, row) => total + row.allocatedFreight,
        0,
      ),
      allocatedAdjustment: rows.reduce(
        (total, row) => total + row.allocatedAdjustment,
        0,
      ),
      allocatedCost: procurementCost,
      procurementCost,
      platformOrderAmount: rows.find((row) => row.platformOrderAmount !== null)?.platformOrderAmount ?? null,
      sourceAmountMatches: true,
      sourceGoodsAmount: null,
      sourceDiscountAmount: null,
      sourceRefundAmount: null,
      sourceFreightAmount: null,
      orderProfit: rows.find((row) => row.orderProfit !== null)
        ? (rows.find((row) => row.orderProfit !== null)?.platformOrderAmount || 0) - procurementCost
        : null,
    };
  });
  const settlementListCount = activeQueue === "payment" && paymentView === "orders"
    ? platformOrderCostCards.length
    : activeQueue === "commission" && commissionView === "records"
        ? visibleCommissionOrders.length
        : visibleSettlements.length;
  const settlementListLabel = activeQueue === "payment"
    ? paymentView === "orders" ? "订单成本明细" : "供应商账单"
    : activeQueue === "withdrawal" ? "提现审核"
      : commissionView === "records" ? "佣金来源记录" : "佣金结算账单";
  const settlementListTotalPages = Math.max(1, Math.ceil(settlementListCount / settlementListPageSize));
  const safeSettlementListPage = Math.min(settlementListPage, settlementListTotalPages);
  const settlementListStart = (safeSettlementListPage - 1) * settlementListPageSize;
  const pageSettlementItems = <T,>(items: T[]) => items.slice(settlementListStart, settlementListStart + settlementListPageSize);
  const getSupplierBillProductSummary = (settlementId: string) => {
    const bill = settlements.find((item) => item.id === settlementId && item.type === "payment");
    return bill ? summarizeSupplierBillProducts(bill, supplierOrders, supplierUnitPricesBySettlement) : undefined;
  };
  const selectedSupplierBillProductSummary =
    selectedSettlement?.type === "payment"
      ? getSupplierBillProductSummary(selectedSettlement.id)
      : undefined;
  const selectedSupplierPlatformOrderCount = selectedSettlement?.id
    ? platformOrderCostRows.filter(
        (row) =>
          row.settlementId === selectedSettlement.id &&
          row.type === "平台订单",
      ).length
    : 0;
  const activeMeta = queues.find((item) => item.id === activeQueue)!;
  const getProcessMeta = (item: (typeof settlements)[number]) => {
    if (item.type === "withdrawal") {
      if (item.status === "已驳回")
        return { current: "已驳回", next: "待退回收益余额", urgency: item.slaHint };
      if (item.status === "已通过")
        return {
          current: "已放款",
          next: "归档回单",
          urgency: ("slaHint" in item && item.slaHint) || "已完成",
        };
      if (item.status === "风控中")
        return {
          current: "风控复核",
          next: "财务终审",
          urgency: ("slaHint" in item && item.slaHint) || "今日处理",
        };
      if (item.status === "待放款")
        return { current: "财务已审核", next: "登记放款回单", urgency: item.slaHint };
      return {
        current: "待财务审核",
        next: "财务审核",
        urgency: ("slaHint" in item && item.slaHint) || "今日处理",
      };
    }
    if (item.type === "commission") {
      if (item.status.includes("打款"))
        return {
          current: "打款确认",
          next: "打款后归档",
          urgency: ("paymentDue" in item && item.paymentDue) || "待打款",
        };
      if (item.status.includes("结算"))
        return {
          current: "已打款",
          next: "归档完成",
          urgency: ("paymentDue" in item && item.paymentDue) || "已完成",
        };
      return {
        current: "结算确认",
        next: "确认账单后进入待打款",
        urgency: ("confirmDue" in item && item.confirmDue) || "待确认",
      };
    }
    if (item.status.includes("结算"))
      return {
        current: "已完成打款",
        next: "查看打款回单",
        urgency: ("paymentDue" in item && item.paymentDue) || "已完成",
      };
    if (item.status.includes("打款"))
      return {
        current: "付款确认",
        next: "打款后归档",
        urgency: ("paymentDue" in item && item.paymentDue) || "待付款",
      };
    return {
      current: "平台对账",
      next: "对账通过后待打款",
      urgency:
        ("reconciliationDue" in item && item.reconciliationDue) || "待核对",
    };
  };
  const visibleTotalAmount = visibleSettlements.reduce((sum, item) => {
    const numeric = Number(item.amount.replace(/[^\d.]/g, ""));
    return sum + (Number.isFinite(numeric) ? numeric : 0);
  }, 0);
  const visibleTotalLabel = `¥${visibleTotalAmount.toLocaleString()}`;
  // 供应商账款顶部只汇总同一结算范围内的已付、待付与总额；状态页签仅筛选列表，不改写汇总口径。
  const paymentSummarySettlements = settlements.filter((item) => {
    if (item.type !== "payment") return false;
    const matchedSource =
      sourceFilter === "全部来源" || item.source === sourceFilter;
    const matchedCycle =
      cycleFilter === "全部账期" ||
      item.cycle.includes(cycleFilter) ||
      ("cycleKey" in item && item.cycleKey === cycleFilter);
    const matchedSupplier =
      supplierFilter === "全部供应商" ||
      ("supplierId" in item && item.supplierId === supplierFilter);
    const matchedTime =
      timeFilter === "全部时间" ||
      ("timeKeys" in item && item.timeKeys.includes(timeFilter));
    const keyword = query.trim();
    const matchedKeyword =
      !keyword ||
      [item.name, item.source, item.cycle, item.billName].some((value) =>
        value.includes(keyword),
      );
    return (
      matchedSource &&
      matchedCycle &&
      matchedSupplier &&
      matchedTime &&
      matchedKeyword
    );
  });
  const paymentAmount = (items: (typeof settlements)[number][]) =>
    items.reduce((total, item) => {
      const numeric = Number(item.amount.replace(/[^\d.]/g, ""));
      return total + (Number.isFinite(numeric) ? numeric : 0);
    }, 0);
  const paidSupplierSettlements = paymentSummarySettlements.filter(
    (item) => getActionStatus(item) === "已结算",
  );
  const pendingReconcileSettlements = paymentSummarySettlements.filter(
    (item) => getActionStatus(item) === "待对账",
  );
  const pendingPaymentSettlements = paymentSummarySettlements.filter(
    (item) => getActionStatus(item) === "待打款",
  );
  const paidSupplierAmount = paymentAmount(paidSupplierSettlements);
  const pendingReconcileAmount = paymentAmount(pendingReconcileSettlements);
  const pendingPaymentAmount = paymentAmount(pendingPaymentSettlements);
  const unpaidSupplierAmount = pendingReconcileAmount + pendingPaymentAmount;
  const supplierSettlementTotal = paidSupplierAmount + unpaidSupplierAmount;
  const getActionLabel = (item: (typeof settlements)[number]) => {
    if (item.type === "withdrawal")
      return item.status === "风控中"
        ? "去复核"
        : item.status === "待放款"
          ? "确认放款"
          : item.status === "已通过"
            ? "看回单"
            : item.status === "已驳回"
              ? "查看结果"
              : "去审核";
    if (item.type === "commission")
      return item.status.includes("打款")
        ? "确认打款"
        : item.status.includes("结算")
          ? "看明细"
          : "确认账单";
    if (item.status.includes("结算")) return "看回单";
    if (item.status.includes("打款")) return "去打款";
    if (item.status.includes("确认")) return "确认账单";
    return "去对账";
  };
  const queueMetrics = {
    payment: [
      {
        label: "已付货款",
        value: formatYuan(paidSupplierAmount),
        unit: `${paidSupplierSettlements.length}笔已打款`,
      },
      {
        label: "待付货款",
        value: formatYuan(unpaidSupplierAmount),
        unit: `核对${pendingReconcileSettlements.length} · 打款${pendingPaymentSettlements.length}`,
      },
      {
        label: "结算总额",
        value: formatYuan(supplierSettlementTotal),
        unit: `${paymentSummarySettlements.length}笔账单`,
      },
    ],
    commission: [
      {
        label: "已付佣金",
        value: formatYuan(scopedPaidCommission),
        unit: `${scopedCommissionBills.filter((item) => item.status === "已结算").length}张账单`,
      },
      {
        label: "未付佣金",
        value: formatYuan(scopedUnpaidCommission),
        unit: `${scopedCommissionBills.filter((item) => item.status !== "已结算").length}张账单`,
      },
      {
        label: "佣金合计",
        value: formatYuan(scopedPaidCommission + scopedUnpaidCommission),
        unit: `${scopedCommissionBills.length}张账单`,
      },
    ],
    withdrawal: [
      { label: "待审核", value: `${settlements.filter((item) => item.type === "withdrawal" && item.status === "待审核").length}笔`, unit: "财务待办" },
      { label: "风控中", value: `${settlements.filter((item) => item.type === "withdrawal" && item.status === "风控中").length}笔`, unit: "需复核" },
      { label: "待放款", value: `${settlements.filter((item) => item.type === "withdrawal" && item.status === "待放款").length}笔`, unit: "已审核" },
    ],
  } as const;
  const activeMetrics = queueMetrics[activeQueue];
  const queueStatusTabs = {
    payment: ["全部", "待对账", "待打款", "已结算"],
    commission: ["全部", "待确认", "待打款", "已结算"],
    withdrawal: ["全部", "待审核", "风控中", "待放款", "已通过", "已驳回"],
  } as const;
  const activeStatusTabs = activeQueue === "commission" && commissionView === "records"
    ? ["全部", "待核验", "已核验", "已拦截"]
    : queueStatusTabs[activeQueue];
  const selectedSupplierOrders = selectedSettlement?.id
    ? supplierOrders.filter((order) => order.settlementId === selectedSettlement.id)
    : [];
  const selectedBillSupplierGroups = selectedSettlement?.type === "payment"
    ? Array.from(new Set(supplierOrders
        .filter((order) => order.settlementId === selectedSettlement.id)
        .map((order) => order.supplierId)))
        .map((supplierId) => {
          const orders = supplierOrders.filter((order) => order.settlementId === selectedSettlement.id && order.supplierId === supplierId);
          const financials = supplierBillFinancials[getSupplierBillFinancialKey(selectedSettlement.id, supplierId)];
          const productSummary = summarizeSupplierBillProducts(
            { id: selectedSettlement.id, supplierId },
            supplierOrders,
            supplierUnitPricesBySettlement,
          );
          return {
            supplierId,
            supplierName: supplierNameById[supplierId] || orders[0]?.supplier || supplierId,
            orders,
            financials,
            productSummary,
          };
        })
    : [];
  const selectedBillAggregate = selectedBillSupplierGroups.reduce(
    (sum, group) => ({
      goodsAmount: sum.goodsAmount + (group.financials?.goodsAmount || 0),
      refundAmount: sum.refundAmount + (group.financials?.refundAmount || 0),
      freightAmount: sum.freightAmount + (group.financials?.freightAmount || 0),
      adjustmentAmount: sum.adjustmentAmount + (group.financials?.adjustmentAmount || 0),
      payableAmount: sum.payableAmount + (group.financials?.payableAmount || 0),
    }),
    { goodsAmount: 0, refundAmount: 0, freightAmount: 0, adjustmentAmount: 0, payableAmount: 0 },
  );
  // 订单明细分页切片：弹层内每页固定条数，逐页核对
  const orderTotalPages = Math.max(
    1,
    Math.ceil(selectedSupplierOrders.length / ORDERS_PER_PAGE),
  );
  const safeOrderPage = Math.min(orderPage, orderTotalPages);
  const pagedSupplierOrders = selectedSupplierOrders.slice(
    (safeOrderPage - 1) * ORDERS_PER_PAGE,
    safeOrderPage * ORDERS_PER_PAGE,
  );
  const selectedCommissionOrders = selectedSettlement?.id
    ? commissionOrders.filter((order) =>
        order.poolId === selectedSettlement.id && order.commissionStatus === "已核验",
      )
    : [];
  const selectedCommissionBillSummary = selectedSettlement?.id
    ? commissionBillSummaryByPool[selectedSettlement.id]
    : undefined;
  const selectedCommissionPool = selectedCommissionOrder?.poolId
    ? (commissionPoolById[selectedCommissionOrder.poolId] as
        (typeof settlements)[number] | undefined)
    : undefined;
  const openSettlementSheet = (
    item: (typeof settlements)[number],
    orderId?: string,
    initialTab: "summary" | "orders" = orderId ? "orders" : "summary",
  ) => {
    setSelectedCommissionOrder(null);
    setSelectedPlatformOrderRow(null);
    setSelectedSettlement(item);
    setSelectedOrderId(orderId ?? null);
    setSheetTab(initialTab);
    const orderIndex = orderId
      ? supplierOrders
          .filter((order) => order.settlementId === item.id && order.supplierId === item.supplierId)
          .findIndex((order) => order.id === orderId)
      : -1;
    setOrderPage(
      orderIndex >= 0 ? Math.floor(orderIndex / ORDERS_PER_PAGE) + 1 : 1,
    );
    if (item.type === "withdrawal") {
      setActiveSheet("withdrawal");
    } else if (item.type === "commission") {
      setActiveSheet("commission");
    } else if (item.status.includes("复核")) {
      setActiveSheet("reconcile");
    } else if (item.status.includes("打款")) {
      setActiveSheet("settle");
    } else {
      setActiveSheet("detail");
    }
  };
  const openPlatformOrderDetail = (row: any) => {
    setSelectedCommissionOrder(null);
    setSelectedSettlement(null);
    setSelectedOrderId(null);
    setSelectedPlatformOrderRow(row);
    setActiveSheet("orderDetail");
  };
  const recordSettlementAction = (
    billId: string,
    action: string,
    from: string,
    to: string,
    operator: string,
    voucherId?: string,
  ) => {
    const occurredAt = new Date().toLocaleString("zh-CN", {
      timeZone: "Asia/Shanghai",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    setSettlementActionLog((current) => ({
      ...current,
      [billId]: { operator, occurredAt, voucherId },
    }));
    setSettlementEvents((current) => [
      { billId, action, from, to, operator, occurredAt, voucherId },
      ...current,
    ]);
    return occurredAt;
  };
  const handleSupplierSettlementAction = (targetSettlement = selectedSettlement) => {
    if (!targetSettlement || targetSettlement.type !== "payment") return;
    const billOrders = supplierOrders.filter((order) => order.settlementId === targetSettlement.id);
    if (!billOrders.length) return;
    const from = getActionStatus(targetSettlement);
    if (from !== "待对账" && from !== "待打款") return;
    const to = from === "待对账" ? "待打款" : "已结算";
    const voucherId = to === "已结算" ? `DEMO-VCH-${targetSettlement.id}` : undefined;
    const occurredAt = recordSettlementAction(
      targetSettlement.id,
      from === "待对账" ? "核对采购单" : "登记模拟打款",
      from,
      to,
      from === "待对账" ? "平台财务 · 陈晨" : "平台出纳 · 陈晨",
      voucherId,
    );
    const nextSettlement = {
      ...targetSettlement,
      status: to,
      action: to === "待打款" ? "确认打款" : "查看回单",
      reconciliationDue: to === "待打款" ? `已于 ${occurredAt} 完成对账` : targetSettlement.reconciliationDue,
      paymentDue: to === "已结算" ? `已于 ${occurredAt} 登记模拟打款` : targetSettlement.paymentDue,
    };
    setSettlements((current) => current.map((item) =>
      item.id === targetSettlement.id ? { ...item, ...nextSettlement } : item,
    ));
    setSelectedSettlement(nextSettlement);
    setActiveSheet(null);
  };
  const handleCommissionSettlementAction = () => {
    if (!selectedSettlement || selectedSettlement.type !== "commission") return;
    if (!selectedCommissionBillSummary?.recordCount || selectedSettlement.verificationStatus !== "实名已核验" || !selectedSettlement.accountMasked) return;
    const isConfirming = selectedSettlement.status === "待确认";
    const isPaying = selectedSettlement.status === "待打款";
    if (!isConfirming && !isPaying) {
      setActiveSheet(null);
      return;
    }

    const nextStatus = isConfirming ? "待打款" : "已结算";
    const nextAction = isConfirming ? "确认打款" : "看明细";
    const voucherId = isPaying
      ? `DEMO-VCH-${selectedSettlement.id}`
      : undefined;
    const occurredAt = recordSettlementAction(
      selectedSettlement.id,
      isConfirming ? "确认佣金账单" : "登记模拟打款",
      selectedSettlement.status,
      nextStatus,
      isConfirming ? "平台财务 · 陈晨" : "平台出纳 · 陈晨",
      voucherId,
    );
    const nextPaymentDue = isConfirming
      ? "已确认账单 · 等待财务打款"
      : `已于 ${occurredAt} 登记模拟打款`;

    const nextSettlement = {
      ...selectedSettlement,
      status: nextStatus,
      action: nextAction,
      paymentDue: nextPaymentDue,
    };
    setSettlements((current) =>
      current.map((item) =>
        item.id === selectedSettlement.id
          ? { ...item, ...nextSettlement }
          : item,
      ),
    );
    setSelectedSettlement(nextSettlement);
    setActiveSheet(null);
  };
  const handleWithdrawalAction = (decision: "approve" | "reject" | "review" | "payout") => {
    if (!selectedSettlement || selectedSettlement.type !== "withdrawal") return;
    const from = selectedSettlement.status;
    const to = decision === "reject" ? "已驳回"
      : decision === "review" ? "待审核"
        : decision === "approve" ? "待放款" : "已通过";
    const voucherId = decision === "payout" ? `DEMO-VCH-${selectedSettlement.id}` : undefined;
    const occurredAt = recordSettlementAction(
      selectedSettlement.id,
      decision === "reject" ? "驳回申请" : decision === "review" ? "通过风控复核" : decision === "approve" ? "通过财务审核" : "登记模拟放款",
      from,
      to,
      decision === "review" ? "平台风控 · 陈晨" : "平台财务 · 陈晨",
      voucherId,
    );
    const nextSettlement = {
      ...selectedSettlement,
      status: to,
      action: to === "待放款" ? "确认放款" : to === "已通过" ? "看回单" : to === "已驳回" ? "查看结果" : "去审核",
      orders: to === "已驳回" ? "待退回收益余额" : to === "待放款" ? "财务审核通过" : selectedSettlement.orders,
      slaHint: to === "已通过" ? `已于 ${occurredAt} 登记模拟放款` :
        to === "已驳回" ? `已于 ${occurredAt} 驳回 · 待退回余额` :
          to === "待放款" ? "财务审核通过 · 待放款" : "风控通过 · 待财务审核",
    };
    setSettlements((current) => current.map((item) =>
      item.id === selectedSettlement.id ? { ...item, ...nextSettlement } : item,
    ));
    setSelectedSettlement(nextSettlement);
    setActiveSheet(null);
  };

  return (
    <div className="relative h-full overflow-hidden bg-[#F5F7F9]">
      <div className="h-full overflow-y-auto pb-8 no-scrollbar">
      <div className="shrink-0 rounded-b-[28px] bg-[#CCFF00] p-3 shadow-sm">
        <div className="grid grid-cols-3 gap-1 rounded-[14px] bg-black/10 p-0.5">
          {queues.map((item) => {
            const Icon = item.icon;
            const isActive = activeQueue === item.id;
            return (
              <div key={item.id} className="relative min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveQueue(item.id);
                    setQueueStatus("全部");
                  }}
                  className={`flex h-9 w-full items-center justify-center gap-1 rounded-[11px] px-1 pr-5 text-[10px] font-black transition-all ${
                    isActive
                      ? "bg-black text-[#CCFF00] shadow-sm"
                      : "text-black/45"
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span className="truncate">{item.label}</span>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] ${isActive ? "bg-[#CCFF00] text-black" : "bg-black/10 text-black/45"}`}
                  >
                    {settlements.filter((record) => record.type === item.id).length}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`打开${item.label}说明`}
                  title={`打开${item.label}说明`}
                  onClick={() => { setPaymentHelpType("overview"); setActiveSheet("paymentHelp"); }}
                  className={`absolute right-0.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full ${isActive ? "text-[#CCFF00] hover:bg-white/15" : "text-black/35 hover:bg-black/5"}`}
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {activeMetrics.map((item, index) => (
            <button
              key={`${activeQueue}-${item.label}`}
              onClick={() => {
                if (activeQueue === "withdrawal") setQueueStatus(index === 0 ? "待审核" : index === 1 ? "风控中" : "待放款");
                if (activeQueue === "commission" && index === 0) setActiveSheet("report");
              }}
              className="rounded-[14px] bg-white/80 p-2 text-left text-black shadow-sm"
            >
              <div className="text-[9px] font-black text-black/45">
                {item.label}
              </div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-[16px] font-black leading-none">
                  {item.value}
                </span>
                {activeQueue !== "payment" && <span className="text-[8px] font-black text-black/45">{item.unit}</span>}
              </div>
            </button>
          ))}
        </div>

        {activeQueue === "payment" && (
          <div className="mt-2 space-y-2">
            <div className="grid grid-cols-2 rounded-[14px] bg-black/10 p-1">
              {[
                ["orders", "订单成本明细", "逐笔核对供货与进货金额"],
                ["suppliers", "按供应商对账", "归集账期后核对与打款"],
              ].map(([id, label, desc]) => {
                const active = paymentView === id;
                return (
                  <div key={id} className="relative min-w-0">
                    <button
                      type="button"
                      onClick={() => setPaymentView(id as "orders" | "suppliers")}
                      className={`flex min-h-11 w-full flex-col justify-center rounded-[10px] px-2 py-1.5 pr-6 text-left transition-all ${active ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/45"}`}
                    >
                      <span className="truncate text-[10px] font-black">{label}</span>
                      <span className={`mt-0.5 block truncate text-[8px] font-bold ${active ? "text-white/65" : "text-black/35"}`}>{desc}</span>
                    </button>
                    <button
                      type="button"
                      aria-label={`打开${label}说明`}
                      title={`打开${label}说明`}
                      onClick={() => {
                        setPaymentHelpType(id as "orders" | "suppliers");
                        setActiveSheet("paymentHelp");
                      }}
                      className={`absolute right-1 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full ${active ? "text-[#CCFF00] hover:bg-white/15" : "text-black/35 hover:bg-black/5"}`}
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeQueue === "commission" && (
          <div className="mt-2 space-y-2">
            <div className="grid grid-cols-2 rounded-[14px] bg-black/10 p-1">
              {[
                ["records", "佣金明细", "按供应商真实交易查看每笔佣金来源"],
                ["pools", "佣金结算账单", "按收益归属人与账期归集"],
              ].map(([id, label, desc]) => {
                const active = commissionView === id;
                return (
                  <button
                    key={id}
                    onClick={() => { setCommissionView(id as "records" | "pools"); setQueueStatus("全部"); }}
                    className={`rounded-[10px] px-2 py-1.5 text-left transition-all ${active ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/45"}`}
                  >
                    <span className="block text-[10px] font-black">
                      {label}
                    </span>
                    <span
                      className={`mt-0.5 block text-[8px] font-bold ${active ? "text-white/65" : "text-black/35"}`}
                    >
                      {desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeQueue === "withdrawal" && (
          <div className="mt-2 rounded-[14px] border border-black/10 bg-white/70 px-2.5 py-2 text-[10px] font-black text-gray-700">
            <div className="flex items-center gap-1.5 text-gray-950">
              <ShieldCheck className="h-3.5 w-3.5 text-[#5B8700]" />
              演示批次 <span>9月18日</span>
              <span className="ml-auto rounded-full bg-black px-2 py-0.5 text-[8px] text-[#CCFF00]">
                风控先行 · 财务终审
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[9px] text-gray-500">
              <span>9/18 18:00 审核截止</span>
              <span>财务确认后进入待放款</span>
            </div>
          </div>
        )}

        <div className="mt-2 flex items-center gap-2 rounded-[18px] bg-white/50 p-1.5">
          <div className="flex h-9 flex-1 items-center gap-2 rounded-[12px] bg-white px-3 shadow-sm">
            <Search className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                activeQueue === "payment" && paymentView === "orders"
                  ? "搜索平台订单、采购单、商品或供应商..."
                  : activeQueue === "payment"
                    ? "搜索供应商或账单..."
                    : activeQueue === "commission" && commissionMode === "channel"
                      ? "搜索渠道订单、收益人或客户..."
                    : activeQueue === "commission" &&
                        commissionView === "records"
                      ? "搜索佣金单号、收益归属人或订单来源..."
                      : activeQueue === "commission"
                        ? "搜索收益归属人或结算账单..."
                        : "搜索申请人、账户或状态..."
              }
              className="min-w-0 flex-1 bg-transparent text-[12px] font-bold text-gray-900 outline-none placeholder:text-gray-400"
            />
          </div>
          <>
              <button
                onClick={() => setActiveSheet("filter")}
                className="relative flex h-9 w-9 items-center justify-center rounded-[12px] bg-white text-gray-700 shadow-sm"
                aria-label="筛选"
              >
                <Filter className="h-4 w-4" />
                {activeFilterCount > 0 && (
                  <span className="absolute -mr-5 -mt-5 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[8px] font-black text-[#CCFF00]">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <button onClick={() => setActiveSheet("report")} className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-white text-gray-700 shadow-sm" aria-label="结算报表">
                <BarChart3 className="h-4 w-4" />
              </button>
              <button onClick={() => setActiveSheet("overview")} className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-black text-[#CCFF00] shadow-sm" aria-label="财务总览">
                <Wallet className="h-4 w-4" />
              </button>
          </>
        </div>

        {activeFilterCount > 0 && (
          <div className="mt-2 flex gap-1 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden">
            {[
              ...(activeQueue === "commission"
                ? [
                    commissionPayeeFilter,
                    commissionSourceFilter,
                    commissionSupplierFilter,
                    commissionProjectFilter,
                    commissionKindFilter,
                    commissionRecordStatusFilter,
                    cycleFilter,
                  ]
                : [
                    sourceFilter,
                    statusFilter,
                    cycleFilter,
                    supplierFilterLabel,
                    timeFilter,
                    orderCostTypeFilter,
                  ]),
            ]
              .filter((item) => !item.startsWith("全部") && item !== "本账期")
              .map((item) => (
                <span
                  key={item}
                  className="h-6 shrink-0 rounded-full bg-black/10 px-2.5 text-[9px] font-black leading-6 text-black/55"
                >
                  {item}
                </span>
              ))}
          </div>
        )}
      </div>

      <div className="mx-4 mt-3 space-y-3">
        <div className="px-1">
          <div className="flex gap-1 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden">
            {activeStatusTabs.map((status) => {
              const active = queueStatus === status;
              // 数量统计与各视图过滤逻辑同源：采购订单/佣金明细按记录级统计，其余按结算单级统计
                const count =
                activeQueue === "payment" && paymentView === "orders"
                  ? new Set(platformOrderCostRows.filter((row) => {
                        const settlement = settlementById[
                          row.settlementId
                        ] as (typeof settlements)[number] | undefined;
                        const matchedSupplier =
                          supplierFilter === "全部供应商" ||
                          row.supplierId === supplierFilter;
                        const matchedTime = matchesProcurementSettlementTime(row, settlement, timeFilter);
                        const matchedType =
                          orderCostTypeFilter === "全部" ||
                          row.type === orderCostTypeFilter;
                        const normalizedQuery = query.trim();
                        const matchedQuery =
                          !normalizedQuery ||
                          [
                            row.platformOrderId,
                            row.purchaseOrderId,
                            row.products.map((product) => product.name).join(" "),
                            row.products.map((product) => product.sku).join(" "),
                            row.supplierName,
                          ].some((value) => value.includes(normalizedQuery));
                        return (
                          matchedSupplier &&
                          matchedTime &&
                          matchedType &&
                          matchedQuery &&
                          (status === "全部" ||
                            row.settlementStatus === status)
                        );
                      }).map((row) => row.purchaseOrderId)).size
                  : activeQueue === "payment"
                    ? paymentSummarySettlements.filter(
                        (item) =>
                          status === "全部" ||
                          getActionStatus(item) === status,
                      ).length
                  : activeQueue === "commission" && commissionView === "records"
                    ? status === "全部"
                      ? scopedCommissionOrders.length
                      : scopedCommissionOrders.filter((order) => order.commissionStatus === status).length
                    : activeQueue === "commission"
                      ? scopedCommissionBills.filter((item) => status === "全部" || matchesQueueStatus(item, status)).length
                    : status === "全部"
                      ? settlements.filter((item) => item.type === activeQueue)
                          .length
                      : settlements.filter(
                          (item) =>
                            item.type === activeQueue &&
                            matchesQueueStatus(item, status),
                        ).length;
              return (
                <button
                  key={status}
                  onClick={() => setQueueStatus(status)}
                  className={`h-7 shrink-0 rounded-full px-3 text-[10px] font-black transition-all ${
                    active
                      ? "bg-black text-[#CCFF00]"
                      : "bg-white text-gray-500 shadow-sm"
                  }`}
                >
                  {status}{" "}
                  <span
                    className={active ? "text-[#CCFF00]/70" : "text-gray-400"}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <CompactListPager
          label={settlementListLabel}
          count={settlementListCount}
          countText={`共 ${settlementListCount} ${activeQueue === "payment" && paymentView === "orders" ? "单" : "笔"}`}
          currentPage={safeSettlementListPage}
          totalPages={settlementListTotalPages}
          itemsPerPage={settlementListPageSize}
          pageSizeOptions={[5, 10, 20, 50]}
          onItemsPerPageChange={(size) => { setSettlementListPageSize(size); setSettlementListPage(1); }}
          onPageChange={setSettlementListPage}
        />
        {activeQueue === "commission" && commissionMode === "channel" ? (
          <div className="space-y-2">
            {commissionView === "records" ? pageSettlementItems(visibleChannelRows).map((order) => (
              <button
                key={order.id}
                onClick={() => { setSelectedChannelOrder(order); setActiveSheet("channelRecord"); }}
                className="w-full rounded-[16px] border border-gray-100 bg-white p-3 text-left shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-center gap-2 text-[10px] font-black">
                  <span className="font-mono text-gray-950">{order.id}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[9px] ${order.settlementStatus === "可计佣" ? "bg-[#F1FFD0] text-[#557400]" : "bg-[#FFF5E8] text-[#B45309]"}`}>
                    {order.settlementStatus}
                  </span>
                  <span className="ml-auto text-gray-500">{order.grade}</span>
                </div>
                <div className="mt-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-[12px] font-black text-gray-950">{order.products[0]?.name || "渠道销售订单"} · {order.totalQuantity}</div>
                    <div className="mt-1 truncate text-[9px] font-bold text-gray-500">{order.payeeName} · 客户 {order.recipientName} · {order.status}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-[12px] font-black text-gray-950">{order.amount}</div>
                    <div className="text-[9px] font-black text-[#557400]">佣金 {order.settlementStatus === "可计佣" ? formatYuan(order.commissionAmount) : "待核验"}</div>
                  </div>
                </div>
                <div className="mt-2 rounded-lg bg-[#F7F9FB] px-2 py-1.5 text-[9px] font-bold text-gray-500">
                  {order.settlementStatus === "可计佣"
                    ? `${order.paymentId} · 售后结束 ${order.afterSalesClosedAt} · ${order.ruleSnapshotId}`
                    : order.settlementStatus === "不计佣" ? "退款或取消订单不进入佣金账单" : "缺支付完成或售后结束凭据，不进入佣金账单"}
                </div>
              </button>
            )) : pageSettlementItems(visibleChannelBills).map((bill) => (
              <button
                key={bill.id}
                onClick={() => { setSelectedChannelOrder(bill); setActiveSheet("channelBill"); }}
                className="w-full rounded-[16px] border border-gray-100 bg-white p-3 text-left shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-black text-gray-950">{bill.payeeName} · {bill.grade} 渠道销售佣金</div>
                    <div className="mt-1 text-[9px] font-bold text-gray-500">{bill.id} · {bill.records.length}笔来源订单</div>
                  </div>
                  <div className="shrink-0 text-right text-[17px] font-black text-gray-950">{formatYuan(bill.amount)}</div>
                </div>
                <div className="mt-2 flex items-center justify-between rounded-lg bg-[#F7F9FB] px-2 py-1.5 text-[9px] font-bold text-gray-500">
                  <span>订单级明细已归集</span><span className="text-[#B45309]">待收款账户核验</span>
                </div>
              </button>
            ))}
            {(commissionView === "records" ? visibleChannelRows.length : visibleChannelBills.length) === 0 && (
              <div className="rounded-[16px] bg-white p-5 text-center text-[11px] font-bold text-gray-500">当前条件下没有可归集的渠道佣金记录</div>
            )}
          </div>
        ) : activeQueue === "payment" && paymentView === "orders" ? (
          <div className="space-y-2">
            {pageSettlementItems(platformOrderCostCards).map((row) => {
              const settlement = settlementById[row.settlementId] as
                (typeof settlements)[number] | undefined;
              const statusColor =
                row.settlementStatus === "待打款"
                  ? "bg-[#FFF5E8] text-[#B45309]"
                  : row.settlementStatus === "已结算"
                    ? "bg-gray-100 text-gray-500"
                    : "bg-[#F1FFD0] text-[#557400]";
              const productsExpanded = expandedPurchaseOrderIds.includes(row.platformOrderId);
              const visibleProducts = productsExpanded ? row.products : row.products.slice(0, 2);
              const formatFeeAllocation = (value: number) =>
                value === 0
                  ? "¥0"
                  : `${value > 0 ? "+" : "−"}${formatYuan(Math.abs(value))}`;
              const actionLabel = "查看订单成本";
              const openCostDetail = () => openPlatformOrderDetail(row);
              const openCardAction = () => {
                openPlatformOrderDetail(row);
              };
              return (
                <div
                  key={row.id}
                  onClick={openCostDetail}
                  className="w-full cursor-pointer rounded-[16px] border border-gray-100 bg-white p-2 text-left shadow-[0_4px_14px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.99]"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openCostDetail();
                      }
                    }}
                    className="grid min-w-0 cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-start gap-1 text-[10px] font-bold text-gray-500"
                  >
                    <span className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span className="font-mono font-black text-gray-950">{row.platformOrderId}</span>
                      <span className="rounded-full bg-[#F1FFD0] px-1.5 py-0.5 text-[10px] font-black text-[#557400]">拆分 {row.purchaseOrderIds.length} 张采购单</span>
                      {row.type === "库存补货" && <span className="shrink-0 rounded-full bg-[#F1FFD0] px-1.5 py-0.5 text-[10px] font-black text-[#557400]">库存补货</span>}
                      <span className="flex items-center gap-1 whitespace-nowrap text-[9px] font-medium text-gray-400">
                        <span>下单 {row.orderedAt}</span>
                        <span>发货 {row.shippedAt || "待发货"}</span>
                      </span>
                      {row.liveProcurement && <span className="shrink-0 rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-black text-blue-700">实时采购</span>}
                    </span>
                    <span className={`ml-auto shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-black ${statusColor}`}>
                      {row.settlementStatus}
                    </span>
                  </div>
                  <div className="mt-1">
                    <div className="mb-1 truncate text-[9px] font-bold text-gray-500">供货方：{row.supplierNames.join("、")}</div>
                    <div className="space-y-1">{visibleProducts.map((p) => (
                      <OrderProductLine
                        key={`${p.name}-${p.sku}-${p.unitPrice}`}
                        product={{
                          name: p.name,
                          image: p.image,
                          meta: p.sku,
                          amount: formatYuan(p.purchaseAmount),
                          amountNote: `${Math.abs(Math.round(p.unitPrice * 100) / 100 * (Number(p.quantity.replace(/[^\d.]/g, "")) || 0) - p.purchaseAmount) > 0.01 ? "约" : ""}单价 ${formatYuan(p.unitPrice)} × ${p.quantity.replace(/[^\d.]/g, "")}件`,
                        }}
                      />
                    ))}</div>
                    {row.products.length > 2 && <button
                      type="button"
                      aria-expanded={productsExpanded}
                      onClick={(event) => {
                        event.stopPropagation();
                        setExpandedPurchaseOrderIds((current) => productsExpanded
                          ? current.filter((id) => id !== row.platformOrderId)
                          : [...current, row.platformOrderId]);
                      }}
                      onKeyDown={(event) => event.stopPropagation()}
                      className="block w-full py-0 text-center text-[10px] font-bold leading-4 text-[#557400]"
                    >
                      {productsExpanded ? "收起" : "展开更多"}
                    </button>}
                  </div>
                  <OrderMoneySummary
                    items={[
                      { label: "商品成本", value: formatYuan(row.goodsAmount) },
                      { label: "采购退款", value: formatFeeAllocation(row.allocatedRefund) },
                      { label: "采购运费", value: formatFeeAllocation(row.allocatedFreight) },
                      { label: "结算调整", value: formatFeeAllocation(row.allocatedAdjustment) },
                    ]}
                    totalLabel="订单总成本"
                    total={formatYuan(row.allocatedCost)}
                    action={<button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        openCardAction();
                      }}
                      className="ml-1 min-h-7 rounded-full bg-black px-3 py-1.5 text-[11px] font-black leading-none text-[#CCFF00] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {actionLabel}
                    </button>}
                  />
                </div>
              );
            })}
            {visiblePlatformOrderCostRows.length === 0 && (
              <div className="rounded-[20px] bg-white p-6 text-center text-[12px] font-black text-gray-500">
                暂无匹配订单成本记录
              </div>
            )}
          </div>
        ) : activeQueue === "commission" && commissionView === "records" ? (
          <div className="space-y-2">
            {pageSettlementItems(visibleCommissionOrders).map((order) => {
              const transactionKey = `${order.supplierId || "unknown"}:${order.supplierOrderId || order.id}`;
              const recipients = commissionRecipientsByTransaction[transactionKey] || [];
              const supplierProfile = supplierWechatProfiles[order.supplierId];
              const referral = supplierReferralRelations[order.supplierId];
              const directReferrer = recipients.find((person) => person.payeeName === referral?.referrerName && /^G[45]\b/.test(person.payeeLevel));
              const otherRecipients = recipients.filter((person) => person !== directReferrer);
              const catalogProduct = mockProducts.find((product) => product.name === order.productName);
              const openRecord = () => {
                setSelectedCommissionOrder(order);
                setSelectedSettlement(null);
                setTraceExpanded(false);
                setActiveSheet("commissionRecord");
              };
              return (
                <div
                  key={order.id}
                  role="button"
                  tabIndex={0}
                  onClick={openRecord}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openRecord();
                    }
                  }}
                  className="w-full cursor-pointer rounded-[18px] border border-gray-200 bg-white p-3 text-left shadow-[0_5px_16px_rgba(0,0,0,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-gray-100 pb-2.5">
                    <span className="font-mono text-[11px] font-black text-gray-950">{order.id}</span>
                    <span className="text-[10px] font-medium text-gray-500">产生 {order.earnedAt}</span>
                    <span className={`ml-auto shrink-0 rounded-full border border-black/15 px-2.5 py-1 text-[11px] font-black shadow-sm ${order.commissionStatus === "已核验" ? "bg-[#CCFF00] text-black" : "bg-[#FFF5E8] text-[#B45309]"}`}>{order.commissionStatus}</span>
                  </div>

                  <div className="mini-order-content-chain mt-2 flex min-w-0 items-center gap-1.5">
                    <span className="mini-order-type-section shrink-0 leading-tight">推荐<br />链路</span>
                    <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
                      <div className="flex min-h-10 shrink-0 items-center gap-1.5 px-1">
                        {supplierProfile?.avatar
                          ? <ImageWithFallback src={supplierProfile.avatar} alt={`${supplierProfile.wechatName}微信头像`} className="h-8 w-8 rounded-full object-cover" />
                          : <span aria-label="微信头像待同步" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100"><User className="h-4 w-4 text-gray-400" /></span>}
                        <span className="min-w-0">
                          <span className="mini-order-type-party block">{supplierProfile?.wechatName || "微信资料待同步"}</span>
                          <span className="mt-0.5 block whitespace-nowrap text-[8px] font-semibold text-gray-500">{supplierProfile?.supplierCode || order.supplierId} · {supplierProfile?.companyShortName || order.supplierName}</span>
                        </span>
                      </div>
                      {referral && /^G[45]\b/.test(referral.referralRole) ? <>
                        <span className="flex shrink-0 flex-col items-center leading-none">
                          <span className="mini-order-type-link">推荐</span>
                          <ChevronRight className="mt-0.5 h-3 w-3 rotate-180 text-purple-500" />
                        </span>
                        <div className="flex min-h-10 shrink-0 items-center gap-1.5 px-1">
                          <div className="relative mb-1 h-8 w-8 shrink-0">
                            <ImageWithFallback src={commissionPortraits[referral.referrerName]} alt={`${referral.referrerName}演示照片`} title="演示照片" className="h-8 w-8 rounded-full object-cover" />
                            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-sm border border-white bg-[#CCFF00] px-1 text-[8px] font-black leading-[10px] text-black">{referral.referralRole.split(" ")[0]}</span>
                          </div>
                          <span>
                            <span className="mini-order-type-party block">{referral.referrerName}</span>
                            <span className="mini-order-type-party-detail mt-0.5 block">{directReferrer ? formatYuan(directReferrer.commissionAmount) : "本笔无推荐佣金"}</span>
                          </span>
                        </div>
                      </> : <span className="shrink-0 text-[9px] text-gray-400">推荐关系待同步</span>}
                    </div>
                  </div>
                  {otherRecipients.length > 0 && (
                    <div className="mt-1 flex min-w-0 items-center gap-1.5">
                      <span className="mini-order-type-section shrink-0 leading-tight">收益<br />分配</span>
                      <div className="flex min-w-0 items-center gap-3 overflow-x-auto py-1 no-scrollbar">
                        {otherRecipients.map((person) => <div key={person.payeeName + person.payeeLevel} className="flex shrink-0 items-center gap-1.5">
                          <div className="relative mb-1">
                            <ImageWithFallback src={commissionPortraits[person.payeeName]} alt={`${person.payeeName}演示照片`} title="演示照片" className="h-8 w-8 rounded-full object-cover" />
                            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-sm border border-white bg-purple-500 px-1 text-[8px] font-black leading-[10px] text-white">{person.payeeLevel.split(" ")[0]}</span>
                          </div>
                          <span><span className="mini-order-type-party block max-w-36 truncate">{person.payeeName}</span><span className="mini-order-type-party-detail mt-0.5 block">{formatYuan(person.commissionAmount)}</span></span>
                        </div>)}
                      </div>
                    </div>
                  )}

                  <div className="mt-2">
                    <OrderProductLine product={{
                      name: order.productName,
                      image: orderProductImageByName[order.productName] || catalogProduct?.image,
                      meta: [order.productName === "益生菌高端营养套装" ? "30瓶/盒 · 组合装" : order.productName === "万益蓝高纯 EPA 鱼油 60粒" ? "60粒/盒 · 深海鱼油" : undefined, `${order.transactionSource === "platform_supplier_purchase" ? "供货" : "消费"} ${order.quantity}`].filter(Boolean).join(" · "),
                      amount: formatYuan(order.transactionAmount),
                      amountNote: "交易金额 · 单价待同步",
                    }} />
                  </div>
                  <OrderMoneySummary
                    items={[
                      { label: "成本", value: formatYuan(order.platformPurchaseAmount || order.serviceCostAmount) },
                      { label: "利润", value: formatYuan(order.profitAmount) },
                      { label: "比例", value: order.rate },
                    ]}
                    totalLabel="本笔佣金"
                    total={order.amount}
                  />
                  <div className="mt-1 flex min-w-0 justify-between gap-2 text-[8px] font-medium text-gray-400">
                    <span className="truncate font-mono">{order.supplierOrderId}</span>
                    <span className="truncate">{order.commissionSourceLabel} · {order.project}</span>
                  </div>
                </div>
              );
            })}
            {visibleCommissionOrders.length === 0 && (
              <div className="rounded-[20px] bg-white p-6 text-center text-[12px] font-black text-gray-500">
                暂无匹配佣金记录
              </div>
            )}
          </div>
        ) : (
          <>
          {pageSettlementItems(visibleSettlements).map((item) => {
            const actionStatus = getActionStatus(item);
            const actionLabel = getActionLabel(item);
            const processMeta = getProcessMeta(item);
            const isSupplierPayment = item.type === "payment";
            const supplierBillProductSummary = isSupplierPayment
              ? getSupplierBillProductSummary(item.id)
              : undefined;
            const commissionBillSummary =
              item.type === "commission"
                ? commissionBillSummaryByPool[item.id]
                : undefined;
            return (
              <div
                key={item.id || item.name}
                role="button"
                tabIndex={0}
                onClick={() => openSettlementSheet(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openSettlementSheet(item);
                  }
                }}
                className="rounded-[18px] border border-gray-100 bg-white p-3 shadow-[0_5px_16px_rgba(0,0,0,0.06)] transition-transform focus:outline-none focus:ring-2 focus:ring-[#CCFF00] active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        {item.type === "withdrawal" && (
                          <ImageWithFallback
                            src={productImageByOrderId[item.id]}
                            alt={item.name}
                            className="h-10 w-10 shrink-0 rounded-full border border-gray-100 bg-gray-50 object-cover"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="flex min-w-0 items-center gap-2">
                            <div className="truncate text-[15px] font-black text-gray-950">
                              {item.type === "commission" && "payeeName" in item
                                ? item.payeeName
                                : item.name}
                            </div>
                            {isSupplierPayment && (
                              <span className="shrink-0 rounded-full bg-[#FFF5E8] px-2 py-0.5 text-[9px] font-black text-[#D96B00]">
                                {actionStatus}
                              </span>
                            )}
                          </div>
                          {!isSupplierPayment && (
                            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-black text-gray-400">
                              <span>
                                {item.type === "commission" && "payeeName" in item
                                  ? item.payeeLevel
                                  : item.source}
                              </span>
                              <span className="text-gray-300">·</span>
                              <span>{item.cycle}</span>
                                <span className="text-gray-300">·</span>
                                <span>
                                  {commissionBillSummary
                                    ? `${commissionBillSummary.recordCount}笔佣金`
                                    : item.orders}
                                </span>
                            </div>
                          )}
                        </div>
                      </div>
                      {!isSupplierPayment && (
                        <div className="shrink-0 text-right">
                          <div className="mb-1 text-[8px] font-black text-gray-400">
                            {item.type === "commission" ? item.status === "已结算" ? "已付佣金" : "应付佣金" : "提现金额"}
                          </div>
                          <div className="text-[18px] font-black leading-none text-gray-950">
                            {commissionBillSummary
                              ? formatYuan(commissionBillSummary.payableAmount)
                              : item.amount}
                          </div>
                          {item.type === "commission" &&
                            commissionBillSummary && (
                              <div className="mt-1 text-[9px] font-black text-[#557400]">
                                税前佣金 {formatYuan(commissionBillSummary.commissionAmount)}
                              </div>
                            )}
                          <span className="mt-1 inline-flex rounded-full bg-[#FFF5E8] px-2 py-0.5 text-[9px] font-black text-[#D96B00]">
                            {actionStatus}
                          </span>
                        </div>
                      )}
                    </div>

                    {isSupplierPayment && "orderAmount" in item && (
                      <>
                        <div className="mt-2 flex items-center justify-between rounded-[10px] border border-gray-100 bg-[#FBFCFD] px-2.5 py-1.5 text-[9px] font-black">
                          <span className="text-gray-500">
                            账期 {item.cycle}
                          </span>
                          <span
                            className={
                              item.status.includes("打款")
                                ? "text-[#B45309]"
                                : "text-[#557400]"
                            }
                          >
                            {processMeta.urgency}
                          </span>
                        </div>
                        {supplierBillProductSummary && (
                          <div className="mt-2 border-y border-gray-100 py-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[9px] font-black text-gray-500">
                                账单商品
                              </span>
                              <span className="text-[9px] font-black text-gray-950">
                                {supplierBillProductSummary.purchaseOrderCount}张采购单 · {supplierBillProductSummary.productKindCount}种商品 · {supplierBillProductSummary.totalQuantity}件
                              </span>
                            </div>
                            <div className="mt-2 space-y-2">
                              {supplierBillProductSummary.products
                                .slice(0, 2)
                                .map((product) => (
                                  <div
                                    key={product.name}
                                    className="flex min-w-0 items-center gap-2.5"
                                  >
                                    <ImageWithFallback
                                      src={product.image}
                                      alt={product.name}
                                      className="h-12 w-12 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <div className="truncate text-[12px] font-black text-gray-900">
                                        {product.name}
                                      </div>
                                      <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">
                                        {product.sku}
                                      </div>
                                      <div className="mt-1 flex items-center gap-2 text-[9px] font-black text-gray-600">
                                        <span>
                                          进价 ¥{product.unitPrice.toLocaleString("zh-CN", { maximumFractionDigits: 2 })}/件
                                        </span>
                                        <span className="text-gray-300">·</span>
                                        <span>
                                          合计 ¥{product.purchaseAmount.toLocaleString("zh-CN")}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="shrink-0 text-[11px] font-black text-gray-700">
                                      {product.quantity}件
                                    </div>
                                  </div>
                                ))}
                              {supplierBillProductSummary.products.length > 2 && (
                                <div className="text-center text-[9px] font-bold text-[#557400]">
                                  还有 {supplierBillProductSummary.products.length - 2} 种商品 · 点击查看账单详情
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                        <div className="mt-2.5 rounded-[12px] bg-[#F7F9FB] px-3 py-2">
                          <div className="text-[9px] font-bold text-gray-500">
                            供应商账单结算构成
                          </div>
                          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[9px] font-bold text-gray-500">
                            <span>
                              采购成本 <b className="text-gray-900">{item.purchaseCost}</b>
                            </span>
                            <span>
                              退款 <b className="text-gray-900">{item.refundDeduction}</b>
                            </span>
                            <span>
                              运费 <b className="text-gray-900">{item.freight}</b>
                            </span>
                            <span>
                              调整 <b className="text-[#B45309]">{item.settlementAdjustment || "¥0"}</b>
                            </span>
                          </div>
                          <div className="mt-1.5 flex items-center justify-between border-t border-gray-200/60 pt-1.5">
                            <span className="text-[10px] font-black text-gray-600">
                              本期应付
                            </span>
                            <span className="text-[16px] font-black text-gray-950">
                              {item.amount}
                            </span>
                          </div>
                        </div>
                      </>
                    )}

                    {item.type === "commission" && "baseAmount" in item && (
                      <>
                        <div className="mt-2 flex items-center justify-between rounded-[10px] border border-gray-100 bg-[#FBFCFD] px-2.5 py-1.5 text-[9px] font-black">
                          <span className="text-gray-500">
                            账期 {item.cycle}
                          </span>
                          <span
                            className={
                              item.status.includes("结算")
                                ? "text-gray-400"
                                : "text-[#B45309]"
                            }
                          >
                            {processMeta.urgency}
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-4 gap-1 rounded-[12px] bg-[#F7F9FB] p-2">
                          {[
                            [
                              "成交/消费",
                              commissionBillSummary
                                ? formatYuan(
                                    commissionBillSummary.transactionAmount,
                                  )
                                : "—",
                            ],
                            [
                              "进货/服务成本",
                              commissionBillSummary
                                ? formatYuan(commissionBillSummary.costAmount)
                                : "—",
                            ],
                            [
                              "订单利润",
                              commissionBillSummary
                                ? formatYuan(commissionBillSummary.profitAmount)
                                : "—",
                            ],
                            [
                              "可打款",
                              commissionBillSummary
                                ? formatYuan(
                                    commissionBillSummary.payableAmount,
                                  )
                                : "—",
                            ],
                          ].map(([label, value]) => (
                            <div
                              key={label}
                              className="min-w-0 border-r border-gray-200 last:border-r-0"
                            >
                              <div className="truncate text-[8px] font-bold text-gray-400">
                                {label}
                              </div>
                              <div className="mt-1 truncate text-[10px] font-black text-gray-900">
                                {value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {item.type === "withdrawal" && (
                      <>
                        <div className="mt-2 flex items-center justify-between rounded-[10px] border border-gray-100 bg-[#FBFCFD] px-2.5 py-1.5 text-[9px] font-black">
                          <span className="text-gray-500">
                            申请时间 {item.cycle}
                          </span>
                          <span
                            className={
                              item.status === "已通过"
                                ? "text-gray-400"
                                : item.status === "风控中"
                                  ? "text-[#B45309]"
                                  : "text-[#557400]"
                            }
                          >
                            {processMeta.urgency}
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-4 gap-1 rounded-[12px] bg-[#F7F9FB] p-2">
                          {[
                            ["手续费", "fee" in item ? item.fee : "—"],
                            [
                              "实际到账",
                              "netAmount" in item ? item.netAmount : "—",
                            ],
                            [
                              "到账账户",
                              "account" in item ? item.account : "—",
                            ],
                            [
                              "申请身份",
                              "withdrawType" in item ? item.withdrawType : "—",
                            ],
                          ].map(([label, value]) => (
                            <div
                              key={label}
                              className="min-w-0 border-r border-gray-200 last:border-r-0"
                            >
                              <div className="truncate text-[8px] font-bold text-gray-400">
                                {label}
                              </div>
                              <div className="mt-1 truncate text-[10px] font-black text-gray-900">
                                {value}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-1.5 flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                          <ShieldCheck
                            className={`h-3 w-3 shrink-0 ${item.status === "风控中" ? "text-[#D96B00]" : "text-[#557400]"}`}
                          />
                          <span className="shrink-0">风控校验</span>
                          <span className="truncate text-gray-400">
                            {"riskResult" in item ? item.riskResult : "—"}
                          </span>
                        </div>
                      </>
                    )}

                    <div className={`mt-2 flex items-center gap-2 ${isSupplierPayment ? "justify-end" : "justify-between rounded-[12px] bg-[#F7F9FB] px-2.5 py-2"}`}>
                      {!isSupplierPayment && (
                        <div className="min-w-0 flex-1 truncate text-[10px] font-black text-gray-500">
                          当前：
                          <span className="text-gray-950">
                            {processMeta.current}
                          </span>
                          <span className="mx-1 text-gray-300">·</span>
                          下一步：{processMeta.next}
                        </div>
                      )}
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          openSettlementSheet(item);
                        }}
                        className="h-7 shrink-0 rounded-full bg-black px-3 text-[10px] font-black text-[#CCFF00] shadow-sm"
                      >
                        {actionLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          </>
        )}
        {((activeQueue === "payment" &&
          paymentView === "orders" &&
          visibleSupplierOrders.length === 0) ||
          (activeQueue === "commission" &&
            commissionView === "records" &&
            visibleCommissionOrders.length === 0) ||
          ((activeQueue !== "payment" || paymentView !== "orders") &&
            (activeQueue !== "commission" || commissionView !== "records") &&
            visibleSettlements.length === 0)) && (
          <div className="rounded-[20px] bg-white p-6 text-center shadow-sm">
            <div className="text-[14px] font-black text-gray-900">
              {activeQueue === "payment" && paymentView === "orders"
                ? "暂无匹配采购订单"
                : activeQueue === "commission" && commissionView === "records"
                  ? "暂无匹配佣金记录"
                  : "暂无匹配结算单"}
            </div>
            <div className="mt-1 text-[11px] font-bold text-gray-400">
              换个关键词或切换队列看看
            </div>
          </div>
        )}
      </div>

      </div>
      <AnimatePresence>
        {activeSheet && (
          <motion.div
            data-supplier-bill-sheet={usesFixedSettlementSheet ? "true" : undefined}
            className="absolute inset-0 z-[70] flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveSheet(null);
              setSelectedOrderId(null);
              setSelectedCommissionOrder(null);
              setSelectedPlatformOrderRow(null);
              setSelectedChannelOrder(null);
            }}
          >
            <motion.div
              className={`w-full rounded-t-[28px] bg-white pt-4 shadow-2xl ${usesFixedSettlementSheet ? "flex h-[94%] max-h-[94%] flex-col overflow-hidden px-4 pb-0" : "max-h-[82%] overflow-y-auto px-4 pb-5"}`}
              initial={{ y: 360 }}
              animate={{ y: 0 }}
              exit={{ y: 360 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex shrink-0 items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[18px] font-black text-gray-950">
                    {activeSheet === "overview" && "供应财务总览"}
                    {activeSheet === "report" && "结算报表"}
                    {activeSheet === "filter" && "筛选结算单"}
                    {activeSheet === "reconcile" && "供应商货款对账"}
                    {activeSheet === "quickReconcile" && "确认供应商账单对账"}
                    {activeSheet === "settle" && "确认供应商打款"}
                    {activeSheet === "withdrawal" && "提现审核"}
                    {activeSheet === "detail" && "供应商账单明细"}
                    {activeSheet === "commission" && "佣金结算确认"}
                    {activeSheet === "commissionRecord" && "单笔佣金详情"}
                    {activeSheet === "channelRecord" && "渠道销售佣金来源"}
                    {activeSheet === "channelBill" && "渠道佣金账单"}
                    {activeSheet === "paymentHelp" && "供应结算口径说明"}
                    {activeSheet === "orderDetail" &&
                      (selectedPlatformOrderRow?.type === "库存补货"
                        ? "库存补货详情"
                        : "订单成本详情")}
                  </div>
                  {!(["reconcile", "settle", "detail"] as string[]).includes(activeSheet) && <div className="mt-1 text-[11px] font-bold text-gray-400">
                    {activeSheet === "filter"
                      ? activeQueue === "payment"
                        ? paymentView === "orders"
                          ? "按明细类型、供应商和结算周期筛选"
                          : "按供应商和结算周期筛选"
                        : "来源、状态和账期用于缩小待处理范围"
                      : activeSheet === "commissionRecord"
                        ? selectedCommissionOrder?.payeeName || "佣金记录"
                        : activeSheet === "channelRecord"
                          ? selectedChannelOrder?.id || "渠道订单"
                        : activeSheet === "channelBill"
                          ? selectedChannelOrder?.id || "渠道账单"
                        : activeSheet === "orderDetail"
                          ? selectedPlatformOrderRow?.platformOrderId || "订单成本记录"
                        : selectedSettlement?.name || "供应链财务队列"}
                  </div>}
                </div>
                <button
                  onClick={() => {
                      setActiveSheet(null);
                      setPaymentHelpType(null);
                      setSelectedOrderId(null);
                    setSelectedCommissionOrder(null);
                    setSelectedPlatformOrderRow(null);
                    setSelectedChannelOrder(null);
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-gray-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className={usesFixedSettlementSheet ? "min-h-0 flex-1 overflow-y-auto overscroll-contain pb-28" : ""}>
              {activeSheet === "channelRecord" && selectedChannelOrder && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-black p-3.5 text-white">
                    <div className="text-[10px] font-bold text-white/50">渠道销售来源订单</div>
                    <div className="mt-1 font-mono text-[17px] font-black text-[#CCFF00]">{selectedChannelOrder.id}</div>
                    <div className="mt-2 flex justify-between border-t border-white/10 pt-2 text-[11px] font-black">
                      <span>订单实付 {selectedChannelOrder.amount}</span>
                      <span>应计佣金 {formatYuan(selectedChannelOrder.commissionAmount)}</span>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F7F9FB] p-3">
                    {[
                      ["归属渠道", selectedChannelOrder.agentName],
                      ["收益主体", selectedChannelOrder.payeeName],
                      ["D 角色快照", selectedChannelOrder.grade],
                      ["渠道关系", selectedChannelOrder.channelChain.join(" → ")],
                      ["客户", selectedChannelOrder.recipientName],
                      ["商品与数量", `${selectedChannelOrder.products[0]?.name || "—"} · ${selectedChannelOrder.totalQuantity}`],
                      ["订单状态", selectedChannelOrder.status],
                      ["支付凭据", selectedChannelOrder.paymentId],
                      ["售后结束", selectedChannelOrder.afterSalesClosedAt],
                      ["规则快照", selectedChannelOrder.ruleSnapshotId],
                      ["计佣比例", selectedChannelOrder.rate ? `${selectedChannelOrder.rate * 100}%` : "待核验"],
                      ["计佣状态", selectedChannelOrder.settlementStatus],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-3 border-b border-gray-200 py-2 last:border-b-0">
                        <span className="shrink-0 text-[10px] font-bold text-gray-500">{label}</span>
                        <span className="min-w-0 text-right text-[11px] font-black text-gray-900">{value}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => onNavigate("platform_order_management")} className="h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">查看订单管理</button>
                </div>
              )}

              {activeSheet === "channelBill" && selectedChannelOrder && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-black p-3.5 text-white">
                    <div className="text-[10px] font-bold text-white/50">按收益主体与账期归集</div>
                    <div className="mt-1 text-[22px] font-black text-[#CCFF00]">{formatYuan(selectedChannelOrder.amount)}</div>
                    <div className="mt-2 text-[10px] font-bold text-white/60">{selectedChannelOrder.payeeName} · {selectedChannelOrder.grade} · {selectedChannelOrder.records.length}笔订单</div>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 text-[12px] font-black text-gray-900">来源订单</div>
                    {selectedChannelOrder.records.map((order: any) => (
                      <div key={order.id} className="flex justify-between border-t border-gray-100 py-2 text-[11px] first:border-t-0">
                        <div><div className="font-mono font-black">{order.id}</div><div className="text-[9px] text-gray-500">{order.paymentId} · {order.ruleSnapshotId}</div></div>
                        <div className="font-black text-[#557400]">{formatYuan(order.commissionAmount)}</div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-[#F7DDB8] bg-[#FFF9F0] p-3 text-[11px] font-bold leading-5 text-[#9A5A00]">
                    收款账户与实名状态尚未接入渠道档案，当前账单不能确认打款；计佣金额为演示规则快照计算结果。
                  </div>
                  <button onClick={() => setActiveSheet(null)} className="h-11 w-full rounded-xl bg-gray-100 text-[12px] font-black text-gray-700">返回账单</button>
                </div>
              )}

              {activeSheet === "paymentHelp" && (() => {
                const title = paymentHelpType === "overview" ? "供应结算总览" : paymentHelpType === "suppliers" ? "按供应商对账" : "订单成本明细";
                const steps = paymentHelpType === "suppliers"
                  ? [
                      ["PO 供货", "采购行记录数量、报价、运费与验收"],
                      ["BILL 归集", "按供应商和账期汇总多张采购单"],
                      ["核对构成", "核对商品成本、退款、运费及调整"],
                      ["确认对账", "整张账单转为待打款"],
                      ["付款归档", "登记付款和回单，差异另开调整账单"],
                    ]
                  : [
                      ["来源订单 A / R", "产生商品需求，可由多张采购单履约"],
                      ["合并方案 PR", "汇总库存缺口和采购数量"],
                      ["采购单 PO", "按商品、供应商和报价配置拆单"],
                      ["供应商账单 BILL", "按供应商与账期归集采购单"],
                      ["对账与打款", "确认整张账单后付款并归档"],
                    ];
                return <div className="space-y-3 text-[11px] text-gray-700">
                  <div className="border-b border-gray-200 pb-3">
                    <div className="flex items-center gap-2 text-[13px] font-black text-gray-950"><HelpCircle className="h-4 w-4 text-[#557400]" />{title}</div>
                    <p className="mt-1.5 font-medium leading-relaxed">
                      {paymentHelpType === "overview"
                        ? "供应结算分为供应商货款、G 供应商推荐佣金和提现审核。供应商货款以平台采购单为结算事实；来源订单用于解释采购需求和追溯履约，不直接作为供应商应付金额。D 渠道销售收益由渠道管理的独立渠道结算处理。"
                        : paymentHelpType === "suppliers"
                          ? "这个视图按供应商和账期看整张账单。一张账单可包含多张采购单；每张采购单可以关联多笔来源订单。"
                          : "这个视图按平台采购单 PO 展示成本。一张 PO 可合并多笔来源订单；无来源订单的采购单标为库存补货。"}
                    </p>
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-gray-500">业务链路</div>
                    <div className="mt-2 space-y-0">
                      {steps.map(([step, note], index) => <div key={step} className="flex gap-2.5">
                        <div className="flex w-6 shrink-0 flex-col items-center">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-[10px] font-black text-[#CCFF00]">{index + 1}</span>
                          {index < steps.length - 1 && <span className="h-5 w-px bg-[#B8D874]" />}
                        </div>
                        <div className="min-w-0 pt-0.5"><span className="font-black text-gray-950">{step}</span><span className="ml-1.5 font-medium text-gray-500">{note}</span></div>
                      </div>)}
                    </div>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="text-[10px] font-black text-gray-500">金额与操作口径</div>
                    <p className="mt-1.5 font-medium leading-relaxed">采购单应付 = 商品成本 + 采购退款（负数抵扣）+ 运费 + 结算调整；供应商账单应付为本账期关联采购单的应付合计。客户订单成交额只用于追溯和利润分析，不进入供应商应付。</p>
                    <p className="mt-1.5 font-medium leading-relaxed">点击采购单卡片或“去对账”均进入所属供应商账单：卡片默认定位当前采购单，按钮默认查看账单汇总。只有在底部点击“确认整张账单”后，该账单全部关联采购单才一起转为待打款。真实付款及回单仍待后端接入。</p>
                  </div>
                  {paymentHelpType === "overview" && <div className="border-t border-gray-200 pt-3 font-medium leading-relaxed">G 推荐佣金按供应商真实交易、推荐关系和规则快照计算，按收益人归集；余额提现是独立审核流程，不是每张账单的必经步骤。退款和售后分别回冲原采购行或 G 佣金来源交易。</div>}
                </div>;
              })()}

              {activeSheet === "orderDetail" && selectedPlatformOrderRow && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-black p-3.5 text-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[10px] font-black text-white/50">{selectedPlatformOrderRow.type === "库存补货" ? "库存补货成本" : "订单成本详情"}</div>
                        <div className="mt-1 truncate font-mono text-[18px] font-black text-[#CCFF00]">
                          {selectedPlatformOrderRow.platformOrderId}
                        </div>
                        <div className="mt-1 text-[10px] font-bold text-white/55">采购单 {selectedPlatformOrderRow.purchaseOrderIds.join("、")} · {selectedPlatformOrderRow.supplierName}</div>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/10 px-2 py-1 text-[9px] font-black text-white/75">
                        {selectedPlatformOrderRow.platformOrderStatus}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-2.5">
                      <div>
                        <div className="text-[9px] font-bold text-white/45">成交金额</div>
                        <div className="mt-1 text-[14px] font-black">
                          {selectedPlatformOrderRow.platformOrderAmount === null
                            ? "—"
                            : formatYuan(selectedPlatformOrderRow.platformOrderAmount)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] font-bold text-white/45">采购成本</div>
                        <div className="mt-1 text-[14px] font-black">
                          {formatYuan(selectedPlatformOrderRow.allocatedCost)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] font-bold text-white/45">订单利润</div>
                        <div className={`mt-1 text-[14px] font-black ${selectedPlatformOrderRow.orderProfit === null || selectedPlatformOrderRow.orderProfit >= 0 ? "text-[#CCFF00]" : "text-[#FFB86B]"}`}>
                          {selectedPlatformOrderRow.orderProfit === null
                            ? "—"
                            : formatSettlementAmount(selectedPlatformOrderRow.orderProfit)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 text-[12px] font-black text-gray-950">
                      订单与收货信息
                    </div>
                    {[
                      ["供货供应商", selectedPlatformOrderRow.supplierName],
                      ["订单来源", selectedPlatformOrderRow.source],
                      ["下单时间", selectedPlatformOrderRow.orderedAt],
                      ["发货时间", selectedPlatformOrderRow.shippedAt],
                      ...(selectedPlatformOrderRow.type === "平台订单"
                        ? [
                            ["收货人", selectedPlatformOrderRow.recipientName],
                            ["收货地址", selectedPlatformOrderRow.recipientAddress || "收货地址数据异常"],
                          ]
                        : [["库存用途", "入库后由平台云仓统一调度"]]),
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0">
                        <span className="text-[11px] font-bold text-gray-500">{label}</span>
                        <span className="max-w-[65%] break-words text-right text-[12px] font-black text-gray-950">{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 text-[12px] font-black text-gray-950">成本构成</div>
                    <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#F7F9FB] p-2 text-[9px] font-bold text-gray-500">
                      {[
                        ["商品成本", formatYuan(selectedPlatformOrderRow.goodsAmount)],
                        ["采购退款", formatSettlementAmount(selectedPlatformOrderRow.allocatedRefund)],
                        ["采购运费", formatSettlementAmount(selectedPlatformOrderRow.allocatedFreight)],
                        ["结算调整", formatSettlementAmount(selectedPlatformOrderRow.allocatedAdjustment)],
                      ].map(([label, value]) => (
                        <div key={label} className="min-w-0">
                          <div className="truncate">{label}</div>
                          <div className="mt-0.5 truncate text-[10px] font-black text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 flex items-center justify-between"><div className="text-[12px] font-black text-gray-950">供货拆分</div><span className="text-[10px] font-black text-gray-400">{selectedPlatformOrderRow.totalQuantity}</span></div>
                    <div className="space-y-2">
                      {(selectedPlatformOrderRow.supplierGroups || [{ supplierName: selectedPlatformOrderRow.supplierName, purchaseOrderIds: selectedPlatformOrderRow.purchaseOrderIds, products: selectedPlatformOrderRow.products }]).map((group: any) => (
                        <div key={`${group.supplierId || group.supplierName}-${group.purchaseOrderIds.join("-")}`} className="rounded-xl border border-gray-100 bg-[#F7F9FB] p-2.5">
                          <div className="flex items-center justify-between gap-2 border-b border-gray-200 pb-2"><div className="min-w-0"><p className="truncate text-[11px] font-black text-gray-950">{group.supplierName}</p><p className="mt-0.5 font-mono text-[9px] font-bold text-gray-400">{group.purchaseOrderIds.join("、")}</p></div><span className="shrink-0 rounded-full bg-white px-2 py-1 text-[9px] font-black text-[#557400]">供货来源</span></div>
                          <div className="mt-2 space-y-2">
                            {group.products.map((product: any) => (
                              <div key={`${group.supplierId || group.supplierName}-${product.name}-${product.sku}-${product.unitPrice}`} className="flex items-center gap-2.5">
                                <ImageWithFallback src={product.image} alt={product.name} className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-white object-cover" />
                                <div className="min-w-0 flex-1"><div className="truncate text-[11px] font-black text-gray-900">{product.name}</div><div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{product.sku} · 单价 {formatYuan(product.unitPrice)}</div></div>
                                <div className="shrink-0 text-right"><div className="text-[11px] font-black text-gray-900">{product.quantity}</div><div className="mt-0.5 text-[9px] font-bold text-gray-500">{formatYuan(product.purchaseAmount)}</div></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedPlatformOrderRow.purchaseOrderIds.length > 1 && (
                    <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3 text-[11px] font-bold leading-5 text-[#557400]">
                      本页已汇总该订单关联的 {selectedPlatformOrderRow.purchaseOrderIds.length} 张采购单成本；各采购单分别进入对应供应商账单对账。
                    </div>
                  )}
                  {selectedPlatformOrderRow.purchaseOrderIds.map((purchaseOrderId: string) => {
                    const costRow = platformOrderCostRows.find(
                      (row) => row.platformOrderId === selectedPlatformOrderRow.platformOrderId && row.purchaseOrderId === purchaseOrderId,
                    );
                    const settlement = costRow ? settlementById[costRow.settlementId] : undefined;
                    return <button
                      key={purchaseOrderId}
                      disabled={!settlement}
                      onClick={() => settlement && openSettlementSheet(settlement as any, purchaseOrderId)}
                      className="h-12 w-full rounded-2xl bg-[#CCFF00] text-[13px] font-black text-black disabled:bg-gray-100 disabled:text-gray-400"
                    >
                      {settlement ? `查看 ${purchaseOrderId} 的供应商账单` : `${purchaseOrderId} · 待生成供应商账单`}
                    </button>;
                  })}
                </div>
              )}

              {activeSheet === "overview" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ["待结供应商货款", "¥186,000"],
                      ["待结供应商推荐佣金", "¥14,688"],
                      ["提现待审核", "9 笔"],
                      ["风险冻结金额", "¥8,200"],
                    ].map(([label, value], index) => (
                      <button
                        key={label}
                        className={`rounded-2xl p-3 text-left ${index === 0 ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-950"}`}
                      >
                        <div className="text-[10px] font-black opacity-60">
                          {label}
                        </div>
                        <div className="mt-1 text-[18px] font-black">
                          {value}
                        </div>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveSheet("report")}
                    className="h-12 w-full rounded-2xl bg-[#CCFF00] text-[13px] font-black text-black"
                  >
                    查看结算报表
                  </button>
                </div>
              )}

              {activeSheet === "report" && (
                <div className="space-y-3">
                  <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
                    {["本周", "本月", "待复核", "待打款"].map((tab, index) => (
                      <button
                        key={tab}
                        className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-black ${index === 0 ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-500"}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-2xl bg-[#F7F9FB] p-3">
                    {[
                      ["货款结算", "¥186,000", "12 单"],
                      ["佣金结算", "¥14,688", "3张账单 · 3位收款人"],
                      ["提现审核", "¥48,600", "9 笔"],
                    ].map(([label, value, count]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0"
                      >
                        <div>
                          <div className="text-[12px] font-black text-gray-950">
                            {label}
                          </div>
                          <div className="text-[10px] font-bold text-gray-400">
                            {count}
                          </div>
                        </div>
                        <div className="text-[15px] font-black text-[#5B8700]">
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => onNavigate("financial_report")}
                    className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
                  >
                    进入完整财务报表
                  </button>
                </div>
              )}

              {activeSheet === "filter" && (
                <div className="space-y-4">
                  {activeQueue === "payment" && (
                    <>
                      {paymentView === "orders" && (
                        <div>
                          <div className="mb-2 text-[12px] font-black text-gray-900">
                            明细类型
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {["全部", "平台订单", "库存补货"].map((option) => {
                              const active = orderCostTypeFilter === option;
                              return (
                                <button
                                  key={option}
                                  onClick={() =>
                                    setOrderCostTypeFilter(
                                      option as "全部" | "平台订单" | "库存补货",
                                    )
                                  }
                                  className={`h-9 rounded-full px-3 text-[11px] font-black ${active ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-500"}`}
                                >
                                  {option === "平台订单" ? "关联订单" : option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      <div>
                        <div className="mb-2 text-[12px] font-black text-gray-900">
                          供应商
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            ["全部供应商", "全部供应商"],
                            ["王大山优质供应商", "wang"],
                            ["李科技电子批发中心", "li"],
                            ["华南成长供应商", "south"],
                            ...liveProcurementSuppliers.map(([id, name]) => [name, id]),
                          ].map(([label, value]) => {
                            const active = supplierFilter === value;
                            return (
                              <button
                                key={value}
                                onClick={() => setSupplierFilter(value)}
                                className={`h-9 rounded-full px-3 text-[11px] font-black ${active ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-500"}`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <div className="mb-2 text-[12px] font-black text-gray-900">
                          结算周期
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            ["本账期", "8/26–8/31"],
                            ["本周", "按本周发货完成时间"],
                            ["本月", "按本月发货完成时间"],
                            ["全部时间", "不限制时间"],
                          ].map(([option]) => {
                              const active = timeFilter === option;
                              return (
                                <button
                                  key={option}
                                  onClick={() => setTimeFilter(option)}
                                  className={`h-9 rounded-full px-3 text-[11px] font-black ${active ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-500"}`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                        </div>
                        <div className="mt-1.5 text-[10px] font-bold text-gray-400">
                          {timeFilter === "本账期"
                            ? "当前范围：8/26–8/31，按发货完成时间归集。"
                            : "结算以平台向供应商下单后的发货完成时间归集。"}
                        </div>
                      </div>
                    </>
                  )}
                  {activeQueue === "commission" && (
                    <>
                      {[
                        {
                          title: "收益归属人",
                          value: commissionPayeeFilter,
                          setValue: setCommissionPayeeFilter,
                          options: [
                            "全部收益归属人",
                            ...Array.from(
                              new Set(
                                commissionOrders.map(
                                  (order) => order.payeeName,
                                ),
                              ),
                            ),
                          ],
                        },
                        {
                          title: "交易来源",
                          value: commissionSourceFilter,
                          setValue: setCommissionSourceFilter,
                          options: [
                            "全部交易来源",
                            ...Array.from(
                              new Set(
                                commissionOrders.map(
                                  (order) => order.commissionSourceLabel,
                                ),
                              ),
                            ),
                          ],
                        },
                        {
                          title: "供应商",
                          value: commissionSupplierFilter,
                          setValue: setCommissionSupplierFilter,
                          options: [
                            "全部供应商",
                            ...Array.from(
                              new Set(
                                commissionOrders.map(
                                  (order) => order.supplierName,
                                ),
                              ),
                            ),
                          ],
                        },
                        {
                          title: "所属项目",
                          value: commissionProjectFilter,
                          setValue: setCommissionProjectFilter,
                          options: [
                            "全部项目",
                            ...Array.from(
                              new Set(
                                commissionOrders.map((order) => order.project),
                              ),
                            ),
                          ],
                        },
                        {
                          title: "G 角色类型",
                          value: commissionKindFilter,
                          setValue: setCommissionKindFilter,
                          options: ["全部 G 角色", "G 公司角色（G1-G3）", "G 推荐角色（G4-G5）"],
                        },
                        {
                          title: "账期",
                          value: cycleFilter,
                          setValue: setCycleFilter,
                          options: ["全部账期", "本周期", "上周期"],
                        },
                        {
                          title: "佣金记录状态",
                          value: commissionRecordStatusFilter,
                          setValue: setCommissionRecordStatusFilter,
                          options: [
                            "全部记录状态",
                            "待计算",
                            "已计算",
                            "已核验",
                            "已拦截",
                            "已冻结",
                            "已冲正",
                          ],
                        },
                      ].map((group) => (
                        <div key={group.title}>
                          <div className="mb-2 text-[12px] font-black text-gray-900">
                            {group.title}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {group.options.map((option) => {
                              const active = group.value === option;
                              return (
                                <button
                                  key={option}
                                  onClick={() => group.setValue(option)}
                                  className={`h-9 rounded-full px-3 text-[11px] font-black ${active ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-500"}`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                  {activeQueue === "withdrawal" &&
                    [
                      {
                        title: "来源类型",
                        value: sourceFilter,
                        setValue: setSourceFilter,
                        options: [
                          "全部来源",
                          "供应商供货",
                          "供应链平台",
                          "平台招商",
                          "G1-G5推荐收益提现",
                        ],
                      },
                      {
                        title: "处理状态",
                        value: statusFilter,
                        setValue: setStatusFilter,
                        options: ["全部状态", "复核", "打款", "确认", "审核"],
                      },
                      {
                        title: "账期范围",
                        value: cycleFilter,
                        setValue: setCycleFilter,
                        options: [
                          "全部账期",
                          "本周期",
                          "本账期",
                          "本周",
                          "今日",
                        ],
                      },
                    ].map((group) => (
                      <div key={group.title}>
                        <div className="mb-2 text-[12px] font-black text-gray-900">
                          {group.title}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {group.options.map((option) => {
                            const active = group.value === option;
                            return (
                              <button
                                key={option}
                                onClick={() => group.setValue(option)}
                                className={`h-9 rounded-full px-3 text-[11px] font-black ${
                                  active
                                    ? "bg-black text-[#CCFF00]"
                                    : "bg-[#F7F9FB] text-gray-500"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => {
                        setSourceFilter("全部来源");
                        setStatusFilter("全部状态");
                        setCycleFilter("全部账期");
                        setSupplierFilter("全部供应商");
                        setTimeFilter("本账期");
                        setOrderCostTypeFilter("全部");
                        setCommissionPayeeFilter("全部收益归属人");
                        setCommissionSourceFilter("全部交易来源");
                        setCommissionSupplierFilter("全部供应商");
                        setCommissionProjectFilter("全部项目");
                        setCommissionKindFilter("全部类型");
                        setCommissionRecordStatusFilter("全部记录状态");
                      }}
                      className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600"
                    >
                      重置
                    </button>
                    <button
                      onClick={() => setActiveSheet(null)}
                      className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
                    >
                      查看{" "}
                      {activeQueue === "payment" && paymentView === "orders"
                        ? platformOrderCostCards.length
                        : activeQueue === "commission" &&
                            commissionView === "records"
                          ? visibleCommissionOrders.length
                          : visibleSettlements.length}{" "}
                      条
                    </button>
                  </div>
                </div>
              )}

              {activeSheet === "quickReconcile" && selectedSettlement?.type === "payment" && (() => {
                const amountMatches = selectedBillAggregate.payableAmount > 0;
                const supplierScopeIsValid = true;
                const linkedOrderCount = new Set(selectedSupplierOrders.flatMap((order) => order.subOrders.map((sub) => sub.orderId))).size;
                return <div className="space-y-3">
                  <div className="rounded-2xl bg-black p-3.5 text-white">
                    <div className="text-[10px] font-bold text-white/55">本期供应商账单应付</div>
                    <div className="mt-1 text-[24px] font-black text-[#CCFF00]">{selectedSettlement.amount}</div>
                    <div className="mt-2 border-t border-white/15 pt-2 text-[10px] font-bold text-white/70">
                      {selectedSettlement.id} · {selectedSupplierOrders.length} 张采购单 · {linkedOrderCount} 笔来源订单
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F7F9FB] p-3 text-[11px] font-bold leading-5 text-gray-700">
                    当前从 {selectedOrderId} 进入。确认后将把 <span className="font-black text-gray-950">{selectedSettlement.name} 的整张账单</span>由“待对账”转为“待打款”，包括上述全部采购单，而不只确认当前这一张。
                  </div>
                  {!amountMatches && <div className="rounded-xl bg-[#FFF5E8] p-3 text-[10px] font-bold text-[#B45309]">账单应付与本供应商采购单合计不一致，请先进入明细核对。</div>}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openSettlementSheet(selectedSettlement, selectedOrderId || undefined)}
                      className="h-11 rounded-xl bg-gray-100 text-[11px] font-black text-gray-700"
                    >查看详细账单</button>
                    <button
                      type="button"
                      disabled={!supplierScopeIsValid || !amountMatches || getActionStatus(selectedSettlement) !== "待对账"}
                      onClick={() => handleSupplierSettlementAction()}
                      className="h-11 rounded-xl bg-black text-[11px] font-black text-[#CCFF00] disabled:cursor-not-allowed disabled:opacity-40"
                    >确认整张账单对账</button>
                  </div>
                </div>;
              })()}

              {(activeSheet === "reconcile" ||
                activeSheet === "settle" ||
                activeSheet === "detail") &&
                selectedSettlement && (
                  <div className="space-y-3">
                    {/* 当前供应商本账期的费用构成与应付金额。 */}
                    <div className="rounded-2xl bg-black p-2.5 text-white">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-baseline gap-2">
                          <span className="shrink-0 text-[11px] font-black text-white/55">应付金额</span>
                          <span className="truncate text-[25px] font-black leading-none text-[#CCFF00] tabular-nums">{formatSettlementAmount(selectedBillAggregate.payableAmount)}</span>
                        </div>
                        <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-black text-[#CCFF00]">
                          {getActionStatus(selectedSettlement)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2 border-y border-white/10 py-1.5 text-[11px]">
                        <span className="font-bold text-white/45">对账截止</span>
                        <span className="font-black text-white">{selectedSettlement.reconciliationDue?.match(/\d{1,2}\/\d{1,2}(?:\s+\d{1,2}:\d{2})?/)?.[0] || "—"}</span>
                        <span className="h-3 w-px bg-white/15" />
                        <span className="font-bold text-white/45">应付款日</span>
                        <span className="font-black text-white">{selectedSettlement.paymentDue?.match(/\d{1,2}\/\d{1,2}(?:\s+\d{1,2}:\d{2})?/)?.[0] || "—"}</span>
                      </div>
                      <div className="mt-1.5 grid grid-cols-[1.25fr_1fr_1fr_1fr] gap-1.5">
                        {[
                          ["采购成本", formatSettlementAmount(selectedBillAggregate.goodsAmount)],
                          ["退款", formatSettlementAmount(selectedBillAggregate.refundAmount)],
                          ["运费", `${selectedBillAggregate.freightAmount >= 0 ? "+" : ""}${formatSettlementAmount(selectedBillAggregate.freightAmount)}`],
                          ["调整", formatSettlementAmount(selectedBillAggregate.adjustmentAmount)],
                        ].map(([label, value], index) => <div key={label} className="min-w-0"><p className={`font-bold text-white/45 ${index === 0 ? "text-[10px]" : "text-[9px]"}`}>{label}</p><p className={`mt-0.5 truncate font-black text-white tabular-nums ${index === 0 ? "text-[13px]" : "text-[11px]"}`}>{value}</p></div>)}
                      </div>
                    </div>

                    {/* 汇总与明细分页签：核对构成在「账单汇总」，逐单核对在「订单明细」 */}
                    <div className="grid grid-cols-2 rounded-[14px] bg-[#F7F9FB] p-1">
                      {[
                        ["summary", "账单汇总"],
                        ["orders", `采购单明细（${selectedSupplierOrders.length}）`],
                      ].map(([id, label]) => {
                        const active = sheetTab === id;
                        return (
                          <button
                            key={id}
                            onClick={() =>
                              setSheetTab(id as "summary" | "orders")
                            }
                            className={`rounded-[10px] px-3 py-2 text-left transition-all ${active ? "bg-black shadow-sm" : ""}`}
                          >
                            <span
                              className={`block text-[11px] font-black ${active ? "text-[#CCFF00]" : "text-gray-600"}`}
                            >
                              {label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {sheetTab === "summary" ? (
                      <>
                        <div className="rounded-2xl bg-[#F7F9FB] p-3">
                          {selectedSettlement.type === "payment" ? (
                            <>
                              <div className="flex items-center justify-between gap-3 border-b border-gray-200 py-2">
                                <span className="shrink-0 text-[11px] font-bold text-gray-400">账单名称</span>
                                <span className="min-w-0 truncate text-right text-[12px] font-black text-gray-950">
                                  {selectedSettlement.billName || "供应商账期结算"} · {selectedSettlement.id}
                                </span>
                              </div>
                              <div className="flex items-center justify-between border-b border-gray-200 py-2">
                                <span className="text-[11px] font-bold text-gray-400">账期</span>
                                <span className="text-[12px] font-black text-gray-950">{selectedSettlement.cycle || "—"}</span>
                              </div>
                              <div className="border-b border-gray-200 py-2.5">
                                <div className="mb-2 text-[11px] font-bold text-gray-400">供应商货款</div>
                                <div className="space-y-1.5">
                                  {selectedBillSupplierGroups.map((group) => (
                                    <div key={`bill-amount-${group.supplierId}`} className="flex items-center justify-between gap-3">
                                      <span className="min-w-0 truncate text-[11px] font-bold text-gray-700">{group.supplierName}</span>
                                      <span className="shrink-0 text-[12px] font-black tabular-nums text-gray-950">{formatSettlementAmount(group.financials?.payableAmount || 0)}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="flex items-center justify-between pt-2.5">
                                <span className="text-[11px] font-black text-gray-700">本期应付合计</span>
                                <span className="text-[16px] font-black tabular-nums text-gray-950">{formatSettlementAmount(selectedBillAggregate.payableAmount)}</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center justify-between border-b border-gray-200 py-2">
                                <span className="text-[11px] font-bold text-gray-400">账单名称</span>
                                <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">{selectedSettlement.billName || "结算账单"} · {selectedSettlement.id}</span>
                              </div>
                              <div className="flex items-center justify-between py-2">
                                <span className="text-[11px] font-bold text-gray-400">订单数</span>
                                <span className="text-[12px] font-black text-gray-950">{selectedSettlement.orders || "—"}</span>
                              </div>
                            </>
                          )}
                        </div>

                        {selectedSettlement.type === "payment" && selectedBillSupplierGroups.length > 0 && (
                          <div className="rounded-2xl border border-gray-100 bg-white p-3">
                            <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
                              <div>
                                <p className="text-[13px] font-black text-gray-950">供应商供货商品明细</p>
                                <p className="mt-0.5 text-[11px] text-gray-600">按供应商分别核对商品与应付金额</p>
                              </div>
                              <span className="shrink-0 rounded-full bg-[#F1FFD0] px-2 py-1 text-[10px] font-black text-[#557400]">合计 {formatSettlementAmount(selectedBillAggregate.payableAmount)}</span>
                            </div>
                            <div className="mt-3 space-y-4">
                              {selectedBillSupplierGroups.map((group) => (
                                <div key={group.supplierId} className="rounded-xl bg-[#F7F9FB] p-3">
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="min-w-0 truncate text-[12px] font-black text-gray-950">{group.supplierName} · 供货商品</div>
                                    <div className="shrink-0 text-right">
                                      <div className="text-[13px] font-black text-gray-950">{formatSettlementAmount(group.financials?.payableAmount || 0)}</div>
                                      <div className="text-[10px] font-bold text-gray-500">{group.productSummary.productKindCount} 种 · {group.productSummary.totalQuantity} 件</div>
                                    </div>
                                  </div>
                                  <div className="mt-2 space-y-2">
                                    {group.productSummary.products.map((product) => (
                                      <div key={`${group.supplierId}-${product.name}-${product.sku}-${product.unitPrice}`} className="flex items-center gap-2.5 rounded-lg bg-white p-2">
                                        <ImageWithFallback src={product.image} alt={product.name} className="h-9 w-9 shrink-0 rounded-lg border border-gray-100 bg-white object-cover" />
                                        <div className="min-w-0 flex-1">
                                          <p className="truncate text-[11px] font-black text-gray-900">{product.name}</p>
                                          <p className="mt-0.5 text-[10px] text-gray-500">{product.sku} · 单价 {formatYuan(product.unitPrice)}</p>
                                        </div>
                                        <div className="shrink-0 text-right">
                                          <p className="text-[13px] font-black text-gray-950">{product.quantity} 件</p>
                                          <p className="mt-0.5 text-[11px] font-medium text-gray-700">{formatYuan(product.purchaseAmount)}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {parseSettlementAmount(selectedSettlement.orderAmount) > 0 &&
                          parseSettlementAmount(selectedSettlement.orderAmount) < parseSettlementAmount(selectedSettlement.amount) && (
                            <div className="rounded-2xl border border-[#F7DDB8] bg-[#FFF9F0] p-3 text-[11px] font-bold leading-5 text-[#9A5A00]">
                              <div className="mb-1 flex items-center gap-1.5 text-[12px] font-black">
                                <AlertCircle className="h-3.5 w-3.5" />
                                关联渠道成交低于本期供应商应付
                              </div>
                              请核对采购成本归属与渠道售价；供应商应付仍以已履约采购单为准。
                            </div>
                          )}
                      </>
                    ) : (
                      <div className="rounded-2xl border border-gray-100 bg-white p-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-[12px] font-black text-gray-950">
                              本供应商采购单明细
                            </div>
                            <div className="mt-1 text-[10px] font-bold text-gray-400">
                              当前账单内关联的采购单
                            </div>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#F1FFD0] px-2 py-1 text-[9px] font-black text-[#557400]">
                            {selectedSupplierBillProductSummary
                              ? `${selectedSupplierBillProductSummary.purchaseOrderCount}张采购单`
                              : selectedSettlement.orders}
                          </span>
                        </div>
                        <div className="mt-3 space-y-2">
                          {pagedSupplierOrders.map((order) => {
                            const isSelectedOrder =
                              order.id === selectedOrderId;
                            const statusColor =
                              order.status === "部分退款"
                                ? "bg-[#FFF5E8] text-[#B45309]"
                                : order.status === "售后调整"
                                  ? "bg-[#FEE2E2] text-[#DC2626]"
                                  : "bg-[#F1FFD0] text-[#557400]";
                            const products = order.products;
                            const showFold = products.length > 3;
                            const visibleProducts = showFold
                              ? products.slice(0, 2)
                              : products;
                            return (
                              <div
                                key={order.id}
                                className={`rounded-xl border p-2.5 transition-colors ${isSelectedOrder ? "border-[#B8E600] bg-[#FAFFF0] shadow-[0_0_0_2px_rgba(204,255,0,0.35)]" : "border-gray-100 bg-[#FBFCFD]"}`}
                              >
                                {isSelectedOrder && (
                                  <div className="mb-1.5 text-[9px] font-black text-[#557400]">
                                    当前查看订单
                                  </div>
                                )}
                                <div className="flex items-center gap-1.5">
                                  <span className="shrink-0 font-mono text-[10px] font-black text-gray-950">
                                    {order.id}
                                  </span>
                                  <span
                                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${statusColor}`}
                                  >
                                    {order.status}
                                  </span>
                                  <span className="ml-auto shrink-0 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-black text-gray-500">
                                    {sourceLabel(order.source)}
                                  </span>
                                </div>
                                <div className="mt-2 space-y-1.5">
                                  {visibleProducts.map((p) => (
                                    <div
                                      key={p.name}
                                      className="flex items-center gap-2"
                                    >
                                      <ImageWithFallback
                                        src={p.image}
                                        alt={p.name}
                                        className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover"
                                      />
                                      <div className="min-w-0 flex-1">
                                        <div className="truncate text-[11px] font-black text-gray-800">
                                          {p.name}
                                        </div>
                                        <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">
                                          {p.sku}
                                        </div>
                                      </div>
                                      <div className="shrink-0 text-[10px] font-black text-gray-700">
                                        {p.quantity}
                                      </div>
                                    </div>
                                  ))}
                                  {showFold && (
                                    <div className="text-center text-[8px] font-bold text-[#557400]">
                                      还有 {products.length - 2} 件商品
                                    </div>
                                  )}
                                </div>
                                <div className="mt-2 rounded-[10px] bg-white px-2.5 py-1.5">
                                  <div className="text-[8px] font-bold text-gray-500">
                                    {order.subOrderCount > 0
                                      ? `${order.subOrderCount}笔 · 总量 ${order.totalQuantity}`
                                      : `总量 ${order.totalQuantity}`}
                                  </div>
                                  <div className="mt-0.5 flex flex-wrap gap-x-2 text-[8px] font-bold text-gray-500">
                                    <span>
                                      成本{" "}
                                      <b className="text-gray-900">
                                        {order.purchaseCost}
                                      </b>
                                    </span>
                                    <span>
                                      退款{" "}
                                      <b className="text-gray-900">
                                        {order.refund}
                                      </b>
                                    </span>
                                    <span>
                                      运费{" "}
                                      <b className="text-gray-900">
                                        {order.freight}
                                      </b>
                                    </span>
                                  </div>
                                  <div className="mt-1 flex items-center justify-between border-t border-gray-100 pt-1">
                                    <span className="text-[9px] font-black text-gray-600">
                                      应付
                                    </span>
                                    <span className="text-[14px] font-black text-gray-950">
                                      {order.payable}
                                    </span>
                                  </div>
                                </div>
                                {order.subOrders.length > 0 && (
                                  <div className="mt-2 space-y-2 border-t border-gray-100 pt-2">
                                    <div className="text-[9px] font-black text-gray-500">
                                      对应渠道订单 · 链路溯源
                                    </div>
                                    {order.subOrders.map((sub, sIdx) => {
                                      const isSelf =
                                        sub.agentName === sub.recipientName;
                                      return (
                                        <div
                                          key={sub.orderId}
                                          className="rounded-xl border border-gray-100 bg-white p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                                        >
                                          {/* 头部：序号 + 单号 + 状态 + 金额 */}
                                          <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-black text-[8px] font-black text-[#CCFF00]">
                                              {sIdx + 1}
                                            </span>
                                            <span className="shrink-0 font-mono font-black text-gray-950">
                                              {sub.orderId}
                                            </span>
                                            <span
                                              className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${sub.status === "部分退款" ? "bg-[#FFF5E8] text-[#B45309]" : sub.status === "售后调整" ? "bg-[#FEE2E2] text-[#DC2626]" : "bg-[#F1FFD0] text-[#557400]"}`}
                                            >
                                              {sub.status}
                                            </span>
                                            <span className="ml-auto shrink-0 text-[14px] font-black text-gray-950">
                                              {sub.amount}
                                            </span>
                                          </div>
                                          {/* 链路行 */}
                                          <div className="mt-1.5 flex items-center gap-1 text-[8px] font-bold text-gray-400">
                                            {isSelf ? (
                                              <span className="text-gray-600">
                                                {sub.agentName} · 直接下单
                                              </span>
                                            ) : (
                                              <>
                                                <span className="font-black text-gray-700">
                                                  {sub.agentName}
                                                </span>
                                                <span className="text-gray-300">
                                                  ──→
                                                </span>
                                                <span className="font-black text-gray-700">
                                                  {sub.recipientName}
                                                </span>
                                                <span className="text-gray-400">
                                                  · 收件消费者
                                                </span>
                                              </>
                                            )}
                                            <span className="ml-auto text-gray-400">
                                              {sub.recipientPhone} ·{" "}
                                              {sub.recipientCity}
                                            </span>
                                          </div>
                                          {/* 商品列表：与采购订单卡一致 */}
                                          <div className="mt-2 space-y-2">
                                            {sub.products.map((sp) => {
                                              const pImg =
                                                order.products.find(
                                                  (pp) => pp.name === sp.name,
                                                )?.image || "";
                                              return (
                                                <div
                                                  key={sp.name}
                                                  className="flex items-center gap-2.5"
                                                >
                                                  <ImageWithFallback
                                                    src={pImg}
                                                    alt={sp.name}
                                                    className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover"
                                                  />
                                                  <div className="min-w-0 flex-1">
                                                    <div className="truncate text-[10px] font-black text-gray-900">
                                                      {sp.name}
                                                    </div>
                                                    <div className="mt-0.5 text-[8px] font-bold text-gray-400">
                                                      {sp.quantity}
                                                    </div>
                                                  </div>
                                                  <div className="shrink-0 text-right">
                                                    <div className="text-[10px] font-black text-gray-900">
                                                      {sp.amount}
                                                    </div>
                                                    {sp.refund && (
                                                      <div className="text-[8px] font-black text-[#B45309]">
                                                        {sp.refund}
                                                      </div>
                                                    )}
                                                  </div>
                                                </div>
                                              );
                                            })}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        {/* 翻页：弹层内逐页核对，避免长列表滚动 */}
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <button
                            onClick={() =>
                              setOrderPage(Math.max(1, safeOrderPage - 1))
                            }
                            disabled={safeOrderPage === 1}
                            className={`h-9 rounded-full px-4 text-[10px] font-black transition-all ${safeOrderPage === 1 ? "bg-[#F7F9FB] text-gray-400" : "bg-black text-[#CCFF00] active:scale-[0.97]"}`}
                          >
                            上一页
                          </button>
                          <span className="text-[10px] font-black text-gray-500">
                            {safeOrderPage} / {orderTotalPages} 页 · 共{" "}
                            {selectedSupplierOrders.length} 单
                          </span>
                          <button
                            onClick={() =>
                              setOrderPage(
                                Math.min(orderTotalPages, safeOrderPage + 1),
                              )
                            }
                            disabled={safeOrderPage === orderTotalPages}
                            className={`h-9 rounded-full px-4 text-[10px] font-black transition-all ${safeOrderPage === orderTotalPages ? "bg-[#F7F9FB] text-gray-400" : "bg-black text-[#CCFF00] active:scale-[0.97]"}`}
                          >
                            下一页
                          </button>
                        </div>
                        <div className="mt-3 rounded-xl border border-[#E7EDDA] bg-[#FAFFF0] px-3 py-2 text-[9px] font-bold leading-4 text-[#557400]">
                          采购单与账单金额来自同一组采购行；确认前请核对退款、运费和调整凭据。
                        </div>
                        <button
                          onClick={() => onNavigate("platform_purchase_orders")}
                          className="mt-2.5 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#F7F9FB] text-[11px] font-black text-gray-700"
                        >
                          查看全部采购订单台账
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3 text-[11px] font-bold leading-5 text-[#557400]">
                      当前为前端演示账单。确认操作只更新本页状态和日志，不会调用银行打款或生成真实财务流水。佣金在独立账单核对。
                    </div>
                    {settlementEvents.filter((event) => event.billId === selectedSettlement.id).length > 0 && (
                      <div className="rounded-2xl border border-gray-100 bg-white p-3 text-[10px] font-bold text-gray-600">
                        <div className="mb-2 text-[12px] font-black text-gray-950">操作记录</div>
                        {settlementEvents.filter((event) => event.billId === selectedSettlement.id).map((event, index) => (
                          <div key={`${event.occurredAt}-${index}`} className="border-t border-gray-100 py-2 first:border-t-0">
                            {event.action} · {event.from} → {event.to} · {event.operator} · {event.occurredAt}
                            {event.voucherId && <div className="text-[#557400]">演示凭证 {event.voucherId}</div>}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              {activeSheet === "withdrawal" && (
                <div className="space-y-3">
                  {/* 顶部决策摘要：申请人头像 + 提现金额 + 申请身份，打开即见 */}
                  {selectedSettlement && (
                    <div className="flex items-center gap-3 rounded-2xl bg-black p-3.5">
                      <ImageWithFallback
                        src={productImageByOrderId[selectedSettlement.id]}
                        alt={selectedSettlement.name}
                        className="h-12 w-12 shrink-0 rounded-full border border-white/15 bg-white/10 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[14px] font-black text-white">
                          {selectedSettlement.name}
                        </div>
                        <div className="mt-0.5 truncate text-[10px] font-bold text-white/55">
                          {selectedSettlement.source} ·{" "}
                          {"withdrawType" in selectedSettlement
                            ? selectedSettlement.withdrawType
                            : "G1-G5 推荐收益"}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-[9px] font-black text-white/45">
                          提现金额
                        </div>
                        <div className="mt-0.5 text-[18px] font-black text-[#CCFF00]">
                          {selectedCommissionBillSummary
                            ? formatYuan(
                                selectedCommissionBillSummary.commissionAmount,
                              )
                            : selectedSettlement.amount}
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="rounded-2xl bg-[#F7F9FB] p-3">
                    {[
                      ["申请人", selectedSettlement?.name || "陈运动"],
                      ["提现单号", selectedSettlement?.id || "系统生成中"],
                      ["申请时间", selectedSettlement?.cycle || "今日"],
                      [
                        "申请身份",
                        "withdrawType" in (selectedSettlement || {})
                          ? selectedSettlement.withdrawType
                          : "G1-G5 推荐收益",
                      ],
                      [
                        "到账账户",
                        "account" in (selectedSettlement || {})
                          ? selectedSettlement.account
                          : "招商银行 尾号 0826",
                      ],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0"
                      >
                        <span className="text-[11px] font-bold text-gray-400">
                          {label}
                        </span>
                        <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 text-[12px] font-black text-gray-950">
                      到账金额构成
                    </div>
                    {[
                      ["提现金额", selectedSettlement?.amount || "¥8,600"],
                      [
                        "手续费（0.1%）",
                        "fee" in (selectedSettlement || {})
                          ? selectedSettlement.fee
                          : "¥8.60",
                      ],
                      ["其他费用", "¥0"],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0"
                      >
                        <span className="text-[11px] font-bold text-gray-500">
                          {label}
                        </span>
                        <span className="text-[12px] font-black text-gray-950">
                          {value}
                        </span>
                      </div>
                    ))}
                    <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-2.5">
                      <span className="text-[11px] font-black text-gray-950">
                        实际到账金额
                      </span>
                      <span className="text-[18px] font-black text-[#557400]">
                        {"netAmount" in (selectedSettlement || {})
                          ? selectedSettlement.netAmount
                          : "¥8,591"}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-[12px] font-black text-gray-950">
                        风控校验
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-black ${selectedSettlement?.status === "风控中" ? "bg-[#FFF5E8] text-[#B45309]" : "bg-[#F1FFD0] text-[#557400]"}`}
                      >
                        {"riskResult" in (selectedSettlement || {})
                          ? selectedSettlement.riskResult
                          : "实名一致 · 账户正常"}
                      </span>
                    </div>
                    {[
                      ["实名认证", "与收款账户实名一致", true],
                      ["账户状态", "银行卡正常 · 无冻结记录", true],
                      [
                        "流水核查",
                        selectedSettlement?.status === "风控中"
                          ? "大额提现 · 待复核确认"
                          : "近 30 天无异常流水",
                        selectedSettlement?.status !== "风控中",
                      ],
                    ].map(([label, desc, passed]) => (
                      <div
                        key={label as string}
                        className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0"
                      >
                        <span className="text-[11px] font-bold text-gray-500">
                          {label}
                        </span>
                        <span
                          className={`flex items-center gap-1 text-[11px] font-black ${passed ? "text-[#557400]" : "text-[#B45309]"}`}
                        >
                          {passed ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <AlertCircle className="h-3 w-3" />
                          )}
                          {desc}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3 text-[11px] font-bold leading-5 text-[#557400]">
                    当前为前端演示审核。审核通过后进入待放款；放款登记与余额退回均需真实资金服务接入。
                  </div>
                  {selectedSettlement && settlementEvents.filter((event) => event.billId === selectedSettlement.id).length > 0 && (
                    <div className="rounded-2xl border border-gray-100 bg-white p-3 text-[10px] font-bold text-gray-600">
                      <div className="mb-2 text-[12px] font-black text-gray-950">审核记录</div>
                      {settlementEvents.filter((event) => event.billId === selectedSettlement.id).map((event, index) => (
                        <div key={`${event.occurredAt}-${index}`} className="border-t border-gray-100 py-2 first:border-t-0">
                          {event.action} · {event.from} → {event.to} · {event.operator} · {event.occurredAt}
                          {event.voucherId && <div className="text-[#557400]">演示凭证 {event.voucherId}</div>}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => selectedSettlement?.status === "已通过" || selectedSettlement?.status === "已驳回" ? setActiveSheet(null) : handleWithdrawalAction("reject")}
                      className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600"
                    >
                      {selectedSettlement?.status === "已通过" || selectedSettlement?.status === "已驳回" ? "关闭" : "驳回"}
                    </button>
                    <button
                      onClick={() => selectedSettlement?.status === "已通过" || selectedSettlement?.status === "已驳回" ? setActiveSheet(null) : handleWithdrawalAction(selectedSettlement?.status === "风控中" ? "review" : selectedSettlement?.status === "待放款" ? "payout" : "approve")}
                      className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
                    >
                      {selectedSettlement?.status === "风控中" ? "通过风控复核" :
                        selectedSettlement?.status === "待放款" ? "登记模拟放款" :
                          selectedSettlement?.status === "已通过" || selectedSettlement?.status === "已驳回" ? "查看完成" : "审核通过"}
                    </button>
                  </div>
                </div>
              )}

              {activeSheet === "commissionRecord" &&
                selectedCommissionOrder && (
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-black p-3.5 text-white">
                      <div className="text-[10px] font-black text-white/50">
                        本笔佣金
                      </div>
                      <div className="mt-1 text-[26px] font-black leading-none text-[#CCFF00]">
                        {selectedCommissionOrder.amount}
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-bold text-white/60">
                        <span>{selectedCommissionOrder.id}</span>
                        <span>{selectedCommissionOrder.commissionStatus}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTraceExpanded((value) => !value)}
                      className="w-full rounded-2xl border border-gray-100 bg-white p-3 text-left"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <GitBranch className="h-4 w-4 shrink-0 text-[#557400]" />
                          <div className="min-w-0">
                            <div className="text-[12px] font-black text-gray-950">
                              本次收益分配
                            </div>
                            <div className="mt-0.5 truncate text-[10px] font-bold text-gray-400">
                              从供应商本次交易追溯实际收益人及本笔佣金
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 text-[10px] font-black text-[#557400]">
                          {traceExpanded ? "收起" : "查看"}
                        </span>
                      </div>
                      {traceExpanded && (
                        <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1FFD0] text-[11px] font-black text-[#557400]">
                              供
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-[11px] font-black text-gray-950">
                                {selectedCommissionOrder.supplierName}
                              </div>
                              <div className="mt-0.5 text-[9px] font-bold text-gray-400">
                                被推荐供应商 ·{" "}
                                {selectedCommissionOrder.supplierId} ·{" "}
                                {selectedCommissionOrder.referralRelationId}
                              </div>
                            </div>
                          </div>
                          <div className="border-t border-gray-100 pt-2 text-[9px] font-bold text-gray-400">该笔交易的收益人</div>
                          {(
                            commissionRecipientsByTransaction[
                              `${selectedCommissionOrder.supplierId || "unknown"}:${selectedCommissionOrder.supplierOrderId || selectedCommissionOrder.id}`
                            ] || []
                          ).map((recipient, index) => (
                            <Fragment key={`${recipient.payeeName}-${recipient.payeeLevel}-${index}`}>
                              {index > 0 && <div className="border-t border-gray-100" />}
                              <div className="flex items-center gap-2.5">
                                <ImageWithFallback src={commissionPortraits[recipient.payeeName]} alt={`${recipient.payeeName}演示照片`} title="演示照片" className="h-9 w-9 shrink-0 rounded-full object-cover" />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="truncate text-[11px] font-black text-gray-950">{recipient.payeeName}</span>
                                    <span className="shrink-0 text-[11px] font-black text-[#557400]">{formatYuan(recipient.commissionAmount)}</span>
                                  </div>
                                  <div className="mt-0.5 text-[9px] font-bold text-gray-400">
                                    {recipient.payeeLevel} · 本次实际佣金
                                  </div>
                                </div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      )}
                    </button>
                    <div className="rounded-2xl bg-[#F7F9FB] p-3">
                      {[
                        [
                          "供应商订单号",
                          selectedCommissionOrder.supplierOrderId,
                        ],
                        ["支付单号", selectedCommissionOrder.paymentId],
                        ["支付完成时间", selectedCommissionOrder.paidAt],
                        [
                          "交易来源",
                          selectedCommissionOrder.commissionSourceLabel,
                        ],
                        [
                          "成交/消费金额",
                          formatYuan(selectedCommissionOrder.transactionAmount),
                        ],
                        [
                          "进货/服务成本",
                          formatYuan(
                            selectedCommissionOrder.platformPurchaseAmount ||
                              selectedCommissionOrder.serviceCostAmount,
                          ),
                        ],
                        [
                          "订单利润",
                          formatYuan(selectedCommissionOrder.profitAmount),
                        ],
                        [
                          selectedCommissionOrder.commissionMethodLabel,
                          formatYuan(
                            selectedCommissionOrder.commissionBaseAmount,
                          ),
                        ],
                        ["佣金比例", selectedCommissionOrder.rate],
                        ["本笔佣金", selectedCommissionOrder.amount],
                        [
                          "佣金后利润",
                          formatYuan(
                            selectedCommissionOrder.profitAfterCommission,
                          ),
                        ],
                        ["利润校验", selectedCommissionOrder.profitGuardStatus],
                        ["代扣税费", selectedCommissionOrder.tax],
                        [
                          "规则快照",
                          selectedCommissionOrder.commissionRuleSnapshotId,
                        ],
                        ["支付状态", selectedCommissionOrder.paymentStatus],
                        ["售后状态", selectedCommissionOrder.afterSalesStatus],
                        [
                          "佣金记录状态",
                          selectedCommissionOrder.commissionStatus,
                        ],
                        [
                          "所属账单状态",
                          selectedCommissionPool
                            ? getActionStatus(selectedCommissionPool)
                            : "待确认",
                        ],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0"
                        >
                          <span className="text-[11px] font-bold text-gray-400">
                            {label}
                          </span>
                          <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-gray-100 bg-white p-3">
                      <div className="mb-2 text-[12px] font-black text-gray-950">
                        收益归属与角色快照
                      </div>
                      {[
                        ["收益归属人", selectedCommissionOrder.payeeName],
                        ["G1-G5角色", selectedCommissionOrder.promotionRole],
                        ["收款主体 ID", selectedCommissionOrder.payeeId],
                        ["主体类型", selectedCommissionOrder.payeeType],
                        ["收款账户", selectedCommissionOrder.accountName],
                        ["账户类型", selectedCommissionOrder.accountType],
                        ["账户信息", selectedCommissionOrder.accountMasked],
                        [
                          "实名校验",
                          selectedCommissionOrder.verificationStatus,
                        ],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0"
                        >
                          <span className="text-[11px] font-bold text-gray-500">
                            {label}
                          </span>
                          <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3">
                      <div className="mb-2 text-[12px] font-black text-gray-950">
                        供应商推荐归属
                      </div>
                      {[
                        [
                          "推荐关系 ID",
                          selectedCommissionOrder.referralRelationId,
                        ],
                        ["推荐收益人", selectedCommissionOrder.referrerName],
                        ["角色快照", selectedCommissionOrder.referralRole],
                        [
                          "审核状态",
                          selectedCommissionOrder.referralReviewStatus,
                        ],
                        [
                          "生效时间",
                          selectedCommissionOrder.referralEffectiveAt,
                        ],
                        ["当前状态", selectedCommissionOrder.referralStatus],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between border-b border-[#D7FF4A]/70 py-2 last:border-b-0"
                        >
                          <span className="text-[11px] font-bold text-[#557400]">
                            {label}
                          </span>
                          <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        if (selectedCommissionPool)
                          openSettlementSheet(selectedCommissionPool);
                      }}
                      className="h-12 w-full rounded-2xl bg-[#CCFF00] text-[13px] font-black text-black"
                    >
                      查看所属结算账单
                    </button>
                  </div>
                )}

              {activeSheet === "commission" && selectedSettlement && (
                <div className="space-y-3">
                  {/* 顶部决策摘要：应付佣金与确认进度，不随页签切换 */}
                  <div className="rounded-2xl bg-black p-3.5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[10px] font-black text-white/50">
                          应付佣金合计
                        </div>
                        <div className="mt-1 text-[24px] font-black leading-none text-[#CCFF00]">
                          {selectedCommissionBillSummary
                            ? formatYuan(
                                selectedCommissionBillSummary.commissionAmount,
                              )
                            : selectedSettlement.amount}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-[9px] font-black text-white/45">
                          结算时限
                        </div>
                        <div className="mt-0.5 text-[11px] font-black text-white">
                          {"confirmDue" in selectedSettlement
                            ? selectedSettlement.confirmDue
                            : "待确认"}
                        </div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2.5 border-t border-white/10 pt-2 text-[9px] font-bold text-white/55">
                      <span>
                        {selectedCommissionBillSummary
                          ? `${selectedCommissionBillSummary.recordCount} 笔佣金`
                          : selectedSettlement.orders}
                      </span>
                      <span>
                        成交/消费{" "}
                        {selectedCommissionBillSummary
                          ? formatYuan(
                              selectedCommissionBillSummary.transactionAmount,
                            )
                          : "—"}
                      </span>
                      <span className="ml-auto truncate">
                        {"paymentDue" in selectedSettlement
                          ? selectedSettlement.paymentDue
                          : "确认后生成"}
                      </span>
                    </div>
                  </div>

                  {/* 汇总与明细分页签：构成核对在「账单汇总」，逐笔核对在「佣金明细」 */}
                  <div className="grid grid-cols-2 rounded-[14px] bg-[#F7F9FB] p-1">
                    {[
                      ["summary", "账单汇总", "构成核对"],
                      ["orders", "佣金明细", "逐笔核对"],
                    ].map(([id, label, desc]) => {
                      const active = sheetTab === id;
                      return (
                        <button
                          key={id}
                          onClick={() =>
                            setSheetTab(id as "summary" | "orders")
                          }
                          className={`rounded-[10px] px-3 py-2 text-left transition-all ${active ? "bg-black shadow-sm" : ""}`}
                        >
                          <span
                            className={`block text-[11px] font-black ${active ? "text-[#CCFF00]" : "text-gray-600"}`}
                          >
                            {label}
                          </span>
                          <span
                            className={`mt-0.5 block text-[8px] font-bold ${active ? "text-white/65" : "text-gray-400"}`}
                          >
                            {desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {sheetTab === "summary" ? (
                    <>
                      <div className="rounded-2xl bg-[#F7F9FB] p-3">
                        {[
                          [
                            "收益归属人",
                            selectedSettlement.payeeName ||
                              selectedSettlement.name,
                          ],
                          [
                            "G1-G5角色",
                            selectedSettlement.promotionRole || "待确认",
                          ],
                          [
                            "角色组别",
                            selectedSettlement.roleGroup || "待确认",
                          ],
                          [
                            "招募权限",
                            selectedSettlement.promotionPermission || "待确认",
                          ],
                          [
                            "收款主体 ID",
                            selectedSettlement.payeeId || "待绑定",
                          ],
                          [
                            "主体类型",
                            selectedSettlement.payeeType || "待确认",
                          ],
                          [
                            "收款账户",
                            selectedSettlement.accountName || "待绑定收款账户",
                          ],
                          [
                            "账户类型",
                            selectedSettlement.accountType || "待确认",
                          ],
                          ["账户信息", selectedSettlement.accountMasked || "—"],
                          [
                            "实名校验",
                            selectedSettlement.verificationStatus || "待核验",
                          ],
                          ["结算单号", selectedSettlement.id || "系统生成中"],
                          [
                            "账单名称",
                            selectedSettlement.billName || "佣金结算账单",
                          ],
                          ["佣金周期", selectedSettlement.cycle],
                          [
                            "交易来源",
                            selectedCommissionOrders.length > 0
                              ? Array.from(
                                  new Set(
                                    selectedCommissionOrders.map(
                                      (order) => order.commissionSourceLabel,
                                    ),
                                  ),
                                ).join("、")
                              : "—",
                          ],
                          [
                            "推荐关系",
                            selectedCommissionOrders.length > 0
                              ? `${new Set(selectedCommissionOrders.map((order) => order.referralRelationId)).size} 条有效关系`
                              : "—",
                          ],
                          [
                            "佣金类型",
                            "poolType" in selectedSettlement
                              ? selectedSettlement.poolType
                              : "—",
                          ],
                          [
                            "确认进度",
                            "confirmDue" in selectedSettlement
                              ? selectedSettlement.confirmDue
                              : "待确认",
                          ],
                          [
                            "打款时间",
                            "paymentDue" in selectedSettlement
                              ? selectedSettlement.paymentDue
                              : "确认后生成",
                          ],
                          [
                            "佣金笔数",
                            selectedCommissionBillSummary
                              ? `${selectedCommissionBillSummary.recordCount} 笔`
                              : selectedSettlement.orders,
                          ],
                          [
                            "交易笔数",
                            selectedCommissionBillSummary
                              ? `${selectedCommissionBillSummary.recordCount} 笔`
                              : "—",
                          ],
                          ...(settlementActionLog[selectedSettlement.id]
                            ? [
                                [
                                  "最近操作",
                                  settlementActionLog[selectedSettlement.id]
                                    .operator,
                                ],
                                [
                                  "操作时间",
                                  settlementActionLog[selectedSettlement.id]
                                    .occurredAt,
                                ],
                                [
                                  "打款回单",
                                  settlementActionLog[selectedSettlement.id]
                                    .voucherId || "账单确认，待财务打款",
                                ],
                              ]
                            : []),
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0"
                          >
                            <span className="text-[11px] font-bold text-gray-400">
                              {label}
                            </span>
                            <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl border border-gray-100 bg-white p-3">
                        <div className="mb-2 text-[12px] font-black text-gray-950">
                          应付佣金构成
                        </div>
                        {[
                          [
                            "交易金额",
                            selectedCommissionBillSummary
                              ? formatYuan(
                                  selectedCommissionBillSummary.transactionAmount,
                                )
                              : "—",
                          ],
                          [
                            "平台进货/服务成本",
                            selectedCommissionBillSummary
                              ? formatYuan(
                                  selectedCommissionBillSummary.costAmount,
                                )
                              : "—",
                          ],
                          [
                            "订单利润",
                            selectedCommissionBillSummary
                              ? formatYuan(
                                  selectedCommissionBillSummary.profitAmount,
                                )
                              : "—",
                          ],
                          [
                            "应付佣金",
                            selectedCommissionBillSummary
                              ? formatYuan(
                                  selectedCommissionBillSummary.commissionAmount,
                                )
                              : selectedSettlement.amount,
                          ],
                          [
                            "佣金比例",
                            "commissionRate" in selectedSettlement
                              ? selectedSettlement.commissionRate
                              : "—",
                          ],
                          [
                            "代扣税费",
                            selectedCommissionBillSummary
                              ? `−${formatYuan(selectedCommissionBillSummary.taxAmount)}`
                              : "—",
                          ],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0"
                          >
                            <span className="text-[11px] font-bold text-gray-500">
                              {label}
                            </span>
                            <span className="text-[12px] font-black text-gray-950">
                              {value}
                            </span>
                          </div>
                        ))}
                        <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-2.5">
                          <span className="text-[11px] font-black text-gray-950">
                            可打款金额
                          </span>
                          <span className="text-[18px] font-black text-[#557400]">
                            {selectedCommissionBillSummary
                              ? formatYuan(
                                  selectedCommissionBillSummary.payableAmount,
                                )
                              : selectedSettlement.payableAmount ||
                                selectedSettlement.amount}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-gray-100 bg-white p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[12px] font-black text-gray-950">
                            本结算账单包含的佣金明细
                          </div>
                          <div className="mt-1 text-[10px] font-bold text-gray-400">
                            按订单完成时间计佣 · 每一笔均可核对
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#F1FFD0] px-2 py-1 text-[9px] font-black text-[#557400]">
                          {selectedCommissionBillSummary
                            ? `${selectedCommissionBillSummary.recordCount} 笔`
                            : selectedSettlement.orders}
                        </span>
                      </div>
                      <div className="mt-3 space-y-2">
                        {selectedCommissionOrders.map((order) => (
                          <div
                            key={order.id}
                            className="rounded-xl border border-gray-100 bg-[#FBFCFD] p-2.5"
                          >
                            <div className="flex items-center gap-1.5 border-b border-gray-100 pb-1.5">
                              <span className="shrink-0 font-mono text-[10px] font-black text-gray-950">
                                {order.id}
                              </span>
                              <span
                                className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${order.kind === "公司角色佣金" ? "bg-[#EDE9FE] text-[#5B21B6]" : "bg-[#F1FFD0] text-[#557400]"}`}
                              >
                                {order.kind === "公司角色佣金"
                                  ? "公司角色"
                                  : "供应商推荐角色"}
                              </span>
                              <span className="ml-auto shrink-0 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-black text-gray-500">
                                {order.commissionStatus}
                              </span>
                            </div>
                            <div className="mt-2 flex items-start gap-2.5">
                              <ImageWithFallback
                                src={productImageByOrderId[order.id]}
                                alt={order.project}
                                className="h-14 w-14 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-[11px] font-black text-gray-800">
                                  {order.event}
                                </div>
                                <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">
                                  {order.commissionSourceLabel} ·{" "}
                                  {order.supplierName}
                                </div>
                                <div className="mt-1 truncate text-[9px] font-bold text-gray-500">
                                  {order.supplierOrderId} ·{" "}
                                  {order.paymentStatus} ·{" "}
                                  {order.afterSalesStatus}
                                </div>
                              </div>
                              <div className="shrink-0 text-right">
                                <div className="text-[9px] font-black text-gray-400">
                                  本笔佣金
                                </div>
                                <div className="mt-0.5 text-[14px] font-black text-gray-950">
                                  {order.amount}
                                </div>
                              </div>
                            </div>
                            <div className="mt-2 grid grid-cols-4 gap-1 border-t border-gray-100 pt-2 text-[8px] font-bold text-gray-400">
                              <span>
                                订单金额{" "}
                                <b className="mt-0.5 block text-[10px] text-gray-900">
                                  {formatYuan(order.transactionAmount)}
                                </b>
                              </span>
                              <span>
                                佣金比例{" "}
                                <b className="mt-0.5 block text-[10px] text-gray-900">
                                  {order.rate}
                                </b>
                              </span>
                              <span>
                                代扣税费{" "}
                                <b className="mt-0.5 block text-[10px] text-gray-900">
                                  {order.tax}
                                </b>
                              </span>
                              <span>
                                本笔佣金{" "}
                                <b className="mt-0.5 block text-[10px] text-[#557400]">
                                  {order.amount}
                                </b>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3 text-[11px] font-bold leading-5 text-[#557400]">
                    每笔佣金都对应已完成且通过核验的订单；确认账单后进入待打款，财务完成打款后自动归档。若采用余额提现模式，账单确认后进入收益余额，再由收款人另行发起提现。货款结算在“供应商账款”中独立处理。
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setActiveSheet(null)}
                      className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600"
                    >
                      暂不处理
                    </button>
                    <button
                      onClick={handleCommissionSettlementAction}
                      className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
                    >
                      {selectedSettlement.status.includes("打款")
                        ? "确认打款"
                        : selectedSettlement.status.includes("结算")
                          ? "知道了"
                          : "确认账单"}
                    </button>
                  </div>
                </div>
              )}
              </div>
              {usesFixedSettlementSheet && selectedSettlement && (
                <div
                  className="-mx-4 grid shrink-0 grid-cols-2 gap-2 border-t border-gray-100 bg-white px-4 pt-3 shadow-[0_-8px_20px_rgba(15,23,42,0.06)]"
                  style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
                >
                  <div className="col-span-2 flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-bold text-gray-500">{getActionStatus(selectedSettlement) === "待对账" ? "本次确认整张账单" : "整张账单"} · {selectedSupplierOrders.length} 张采购单</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600"
                  >
                    暂不处理
                  </button>
                  <button
                    type="button"
                    onClick={() => getActionStatus(selectedSettlement) === "已结算" ? setActiveSheet(null) : handleSupplierSettlementAction()}
                    className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {getActionStatus(selectedSettlement) === "已结算" ? "查看完成" :
                      getActionStatus(selectedSettlement) === "待打款" ? "登记模拟打款" : "确认整张账单"}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const readSavedMiniAppPage = () => {
  if (typeof window === "undefined" || !window.localStorage) return null;
  try {
    return window.localStorage.getItem("miniapp-active-page");
  } catch {
    return null;
  }
};

// 搞钱任务：成长值进度卡（做任务增长，达标升级解锁高端项目）
function BossTaskCard() {
  const info = getBossInfo();
  const progress = Math.min(
    100,
    Math.round((bossState.growth / info.nextTarget) * 100),
  );
  return (
    <div className="bg-black text-white p-5 rounded-2xl mb-4 relative overflow-hidden shadow-lg shadow-gray-200">
      <div className="relative z-10">
        <h3 className="text-sm font-bold mb-1 text-gray-400">
          Boss 成长 · {info.name}（Lv{info.level}）
        </h3>
        <div className="text-3xl font-black font-mono mb-4 flex items-baseline">
          {bossState.growth.toLocaleString()}
          <span className="text-sm font-normal text-gray-500 ml-1">
            /{info.nextTarget.toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#CCFF00] shadow-[0_0_10px_#CCFF00] transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        {info.hasNext ? (
          <p className="mt-2 text-[10px] font-bold text-gray-400">
            升级 Lv{info.level + 1} · {info.perk}
          </p>
        ) : (
          <p className="mt-2 text-[10px] font-bold text-[#CCFF00]">
            已达最高等级 · 尊享全部权益
          </p>
        )}
      </div>
      <Zap className="absolute right-[-10px] bottom-[-10px] w-24 h-24 text-[#CCFF00] opacity-20 rotate-[-15deg]" />
    </div>
  );
}

// 搞钱任务列表：完成任务获得成长值，达标自动升级（Lv4 解锁 AI创始人IP 等高端项目）
function BossTaskList() {
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const tasks = [
    {
      id: "selection",
      title: "完成今日选品",
      note: "进入货盘加购 3 款商品",
      growth: 800,
    },
    {
      id: "share",
      title: "分享项目小程序",
      note: "分享给粉丝或朋友圈",
      growth: 600,
    },
    {
      id: "invite",
      title: "邀请 1 位渠道商",
      note: "发送团队邀请链接",
      growth: 1000,
    },
    {
      id: "purchase",
      title: "完成一笔进货",
      note: "任意项目进货下单",
      growth: 1200,
    },
  ];
  const showToast = (message: string, duration: number) => {
    setToast(message);
    window.setTimeout(() => setToast(null), duration);
  };
  const completeTask = (task: (typeof tasks)[number]) => {
    if (doneTasks.includes(task.id)) return;
    const result = addBossGrowth(task.growth);
    setDoneTasks((prev) => [...prev, task.id]);
    if (result.leveledUp) {
      showToast(`🎉 升级成功！Boss Lv${result.after} · 新项目已解锁`, 2600);
    } else {
      showToast(`+${task.growth} 成长值`, 1500);
    }
  };
  return (
    <div className="relative space-y-3">
      {toast && (
        <div className="sticky top-0 z-20 mx-auto w-fit rounded-full bg-black px-4 py-2 text-[11px] font-black text-[#CCFF00] shadow-lg">
          {toast}
        </div>
      )}
      {tasks.map((task) => {
        const done = doneTasks.includes(task.id);
        return (
          <div
            key={task.id}
            className="flex items-center justify-between p-3 border border-gray-100 rounded-xl bg-white"
          >
            <div className="flex items-center gap-3">
              <div
                className={[
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold",
                  done
                    ? "bg-[#E7FFC3] text-[#4C7200]"
                    : "bg-yellow-50 text-yellow-600",
                ].join(" ")}
              >
                {done ? "✓" : "+"}
              </div>
              <div>
                <div className="font-bold text-sm text-gray-800">
                  {task.title}
                </div>
                <div className="text-xs text-gray-400">
                  {task.note} · +{task.growth} 成长值
                </div>
              </div>
            </div>
            <button
              onClick={() => completeTask(task)}
              disabled={done}
              className={[
                "text-xs px-3 py-1.5 rounded-full font-black transition-colors",
                done ? "bg-gray-100 text-gray-400" : "bg-black text-[#CCFF00]",
              ].join(" ")}
            >
              {done ? "已完成" : "去完成"}
            </button>
          </div>
        );
      })}
      <p className="pt-1 text-center text-[10px] font-bold text-gray-400">
        完成搞钱任务获得成长值，升级解锁高端项目申请（如 AI创始人IP）
      </p>
    </div>
  );
}

const readSavedMiniAppRole = () => {
  if (typeof window === "undefined" || !window.localStorage) return null;
  let savedRole: string | null = null;
  try {
    savedRole = window.localStorage.getItem("miniapp-workspace-role");
  } catch {
    savedRole = null;
  }
  return savedRole === "agent" ||
    savedRole === "supplier" ||
    savedRole === "platform"
    ? savedRole
    : null;
};

const saveMiniAppState = (key: string, value: string) => {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Preview can run in storage-restricted environments.
  }
};

export function MiniAppRender({
  initialRole,
  initialPage,
  onRoleChange,
}: {
  initialRole?: "agent" | "supplier" | "platform";
  initialPage?: string;
  onRoleChange?: (role: "agent" | "supplier" | "platform") => void;
}) {
  const [activePage, setActivePage] = useState(() => {
    const saved = initialPage || readSavedMiniAppPage() || "login";
    // 依赖项目ID的页面刷新后 ID 不持久，回退到项目市场，避免落在「项目不存在」死页
    if (saved === "project_detail" || saved === "standalone_miniapp")
      return "market";
    return saved;
  });
  const [pendingPickupOrderId, setPendingPickupOrderId] = useState<string | null>(null);
  const [previousPage, setPreviousPage] = useState<string>("workspace"); // 追踪前一个页面
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [activeAuditProduct, setActiveAuditProduct] = useState<any>(null);
  const [approvedAuditProducts, setApprovedAuditProducts] = useState<any[]>([]);
  const [blacklistedAuditProductIds, setBlacklistedAuditProductIds] = useState<
    string[]
  >([]);
  const [activeListingProduct, setActiveListingProduct] = useState<any>(null);
  const [activeListingSection, setActiveListingSection] = useState<
    string | null
  >(null);
  const [authProgressProduct, setAuthProgressProduct] = useState<any>(null);
  const [showAuthProgressModal, setShowAuthProgressModal] = useState(false);
  const [activeSupplier, setActiveSupplier] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [marketTab, setMarketTab] = useState<"market" | "mine">("market");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null); // 添加项目ID状态
  const [projectDetailBackTo, setProjectDetailBackTo] =
    useState<string>("project_market");
  const [agentMarketBackTo, setAgentMarketBackTo] =
    useState<string>("project_market");
  // 经营类页面的动态返回页：从渠道市场「立即推广」或项目详情的经营入口进入时返回来源页，其余入口默认工作台
  const [purchaseBackTo, setPurchaseBackTo] = useState<string>("workspace");
  // 独立项目小程序：从工具栏「项目小程序」选择打开后，记录来源页供关闭返回
  const [standaloneMiniAppBackTo, setStandaloneMiniAppBackTo] =
    useState<string>("market");
  // Boss 等级动态化：做搞钱任务成长值增长，达标升级解锁高端项目
  const [, setBossVersion] = useState(0);
  useEffect(
    () => subscribeBossState(() => setBossVersion((version) => version + 1)),
    [],
  );
  const currentBossLevel = getBossLevel();
  // 从项目详情「去升级」跳到任务页后，顶部提供返回该详情的入口
  const [taskBackToProjectId, setTaskBackToProjectId] = useState<string | null>(
    null,
  );
  // 记录项目市场的来源页与初始页签，保证返回路径不断链、直达目标页签
  const [projectMarketBackTo, setProjectMarketBackTo] =
    useState<string>("workspace");
  const [marketInitialView, setMarketInitialView] = useState<
    "mine" | "discover" | "applications"
  >("mine");
  const [pendingPurchaseProductIds, setPendingPurchaseProductIds] = useState<
    string[]
  >([]);
  const [pendingPurchaseProducts, setPendingPurchaseProducts] = useState<any[]>(
    [],
  );
  const [publishedPurchaseProductIds, setPublishedPurchaseProductIds] =
    useState<string[]>([]);
  const [platformOrderPurchaseIntent, setPlatformOrderPurchaseIntent] =
    useState<PlatformOrderPurchaseIntent | null>(null);
  const [managedChannelOrders, setManagedChannelOrders] =
    useState<PlatformOrderRow[]>(platformAgentOrders.map(normalizePlatformOrder));
  const [managedRetailOrders, setManagedRetailOrders] =
    useState<PlatformOrderRow[]>(channelRetailOrders.map(normalizePlatformOrder));
  const [managedSalesOrders, setManagedSalesOrders] =
    useState<PlatformOrderRow[]>(() => {
      const savedFollowUps = readChannelFollowUps();
      return platformSalesOrders.map((order) => ({
        ...normalizePlatformOrder(order),
        followUps: Array.isArray(savedFollowUps[order.id]) ? savedFollowUps[order.id] : order.followUps,
      }));
    });
  const [platformInventoryAdjustments, setPlatformInventoryAdjustments] =
    useState<Record<string, number>>({});
  const [platformPhysicalInventoryAdjustments, setPlatformPhysicalInventoryAdjustments] =
    useState<Record<string, number>>({});
  const [platformInventoryDeductions, setPlatformInventoryDeductions] =
    useState<Record<string, { cloud: number; physical: number }>>({});
  const inventoryReservedByProduct = [...managedChannelOrders, ...managedRetailOrders, ...managedSalesOrders].reduce<Record<string, { cloud: number; physical: number }>>((totals, order) => {
    order.inventoryReservations?.forEach((reservation) => {
      if (!totals[reservation.productName]) totals[reservation.productName] = { cloud: 0, physical: 0 };
      totals[reservation.productName][reservation.warehouse] += reservation.quantity;
    });
    return totals;
  }, {});
  const inventoryProductNames = new Set([...Object.keys(DEMO_ORDER_INVENTORY), ...Object.keys(platformInventoryAdjustments), ...Object.keys(platformPhysicalInventoryAdjustments), ...Object.keys(platformInventoryDeductions), ...Object.keys(inventoryReservedByProduct)]);
  const platformInventoryByProduct: WarehouseInventory = Object.fromEntries([...inventoryProductNames].map((productName) => {
    const stock = DEMO_ORDER_INVENTORY[productName] ?? { cloud: 0, physical: 0 };
    const deducted = platformInventoryDeductions[productName] ?? { cloud: 0, physical: 0 };
    const reserved = inventoryReservedByProduct[productName] ?? { cloud: 0, physical: 0 };
    return [productName, {
      cloud: Math.max(0, stock.cloud + (platformInventoryAdjustments[productName] ?? 0) - deducted.cloud - reserved.cloud),
      physical: Math.max(0, stock.physical + (platformPhysicalInventoryAdjustments[productName] ?? 0) - deducted.physical - reserved.physical),
    }];
  }));
  const [transferredSelectionProductIds, setTransferredSelectionProductIds] =
    useState<string[]>([]);

  // Shared State for Agent Levels
  const [agentLevels, setAgentLevels] = useState<AgentLevel[]>([
    {
      id: "1",
      name: "招商专员",
      minRevenue: 0,
      commissionRate: 5,
      color: "bg-blue-50",
      iconName: "Users",
      roleCategory: "agent",
      upgradeCondition: "新人起步等级",
    },
    {
      id: "2",
      name: "招商经理",
      minRevenue: 50000,
      commissionRate: 8,
      color: "bg-cyan-50",
      iconName: "Zap",
      roleCategory: "agent",
      upgradeCondition: "业绩达¥5万，邀请10人",
    },
    {
      id: "3",
      name: "招商主席",
      minRevenue: 200000,
      commissionRate: 10,
      color: "bg-purple-50",
      iconName: "Award",
      roleCategory: "company",
      upgradeCondition: "业绩达¥20万，团队GMV ¥50万",
    },
    {
      id: "4",
      name: "选品总监",
      minRevenue: 500000,
      commissionRate: 12,
      color: "bg-yellow-50",
      iconName: "Star",
      roleCategory: "company",
      upgradeCondition: "业绩达¥50万，负责选品决策",
    },
    {
      id: "5",
      name: "平台总裁",
      minRevenue: 1000000,
      commissionRate: 15,
      color: "bg-red-50",
      iconName: "Crown",
      roleCategory: "company",
      upgradeCondition: "业绩达¥100万，持有平台股份",
    },
  ]);

  // Shared Products Data - 选品中心商品数据（使用统一的20个产品）
  const [purchaseProducts] = useState(mockProducts);

  const updateManagedPlatformOrder = (
    id: string,
    patch: Partial<PlatformOrderRow>,
  ) => {
    if (patch.followUps) saveChannelFollowUps(id, patch.followUps);
    const update = (orders: PlatformOrderRow[]) =>
      orders.map((order) => (order.id === id ? { ...order, ...patch } : order));
    setManagedChannelOrders(update);
    setManagedRetailOrders(update);
    setManagedSalesOrders(update);
  };

  const handleInventoryDispatched = (movements: InventoryMovement[]) => {
    setPlatformInventoryDeductions((current) => {
      const next = { ...current };
      for (const movement of movements) {
        const stock = next[movement.productName] ?? { cloud: 0, physical: 0 };
        next[movement.productName] = { ...stock, [movement.warehouse]: stock[movement.warehouse] + movement.quantity };
      }
      return next;
    });
    const byOrder = new Map<string, InventoryMovement[]>();
    movements.forEach((movement) => byOrder.set(movement.orderId, [...(byOrder.get(movement.orderId) ?? []), movement]));
    for (const [orderId, orderMovements] of byOrder) {
      const order = [...managedChannelOrders, ...managedRetailOrders, ...managedSalesOrders].find((item) => item.id === orderId);
      if (!order?.inventoryReservations?.length) continue;
      let remaining = orderMovements.reduce((sum, movement) => sum + movement.reservedQuantity, 0);
      const inventoryReservations = order.inventoryReservations.map((reservation) => {
        const movementReserved = orderMovements.filter((movement) => movement.productName === reservation.productName && movement.warehouse === reservation.warehouse).reduce((sum, movement) => sum + movement.reservedQuantity, 0);
        const released = Math.min(reservation.quantity, movementReserved, remaining);
        remaining -= released;
        return { ...reservation, quantity: reservation.quantity - released };
      }).filter((reservation) => reservation.quantity > 0);
      updateManagedPlatformOrder(orderId, { inventoryReservations });
    }
  };

  const handlePlatformProcurementCreated = (plan: PlatformOrderPurchaseIntent) => {
    if (plan.procurementRequestId && plan.inventoryAllocations?.length) {
      const currentOrders = [...managedChannelOrders, ...managedRetailOrders, ...managedSalesOrders];
      const alreadyApplied = plan.inventoryAllocations.every((allocation) => {
        const order = currentOrders.find((item) => item.id === allocation.sourceOrderId);
        return Boolean(order && (order.procurementRequestId === plan.procurementRequestId || order.inventoryReservations?.some((reservation) => reservation.procurementRequestId === plan.procurementRequestId)));
      });
      if (alreadyApplied) return;
    }
    const purchaseLines = plan.purchaseLines ?? [{
      sourceOrderAllocations: plan.sourceOrderAllocations ?? [{ sourceOrderId: plan.sourceOrderId, quantity: plan.orderQuantity ?? plan.quantity }],
    }];
    const orderIdsBySource = new Map<string, string[]>();
    purchaseLines.forEach((line, index) => {
      const purchaseOrderId = `PO-${plan.procurementRequestId ?? plan.sourceOrderId}-${index + 1}`;
      line.sourceOrderAllocations.filter((allocation) => allocation.purchaseQuantity > 0).forEach(({ sourceOrderId }) => {
        orderIdsBySource.set(sourceOrderId, [...(orderIdsBySource.get(sourceOrderId) ?? []), purchaseOrderId]);
      });
    });
    const reservationsByOrder = new Map<string, NonNullable<PlatformOrderRow["inventoryReservations"]>>();
    for (const allocation of plan.inventoryAllocations ?? []) {
      if (allocation.existingQuantity <= 0) continue;
      reservationsByOrder.set(allocation.sourceOrderId, [...(reservationsByOrder.get(allocation.sourceOrderId) ?? []), { productName: allocation.productName, warehouse: allocation.warehouse, quantity: allocation.existingQuantity, procurementRequestId: plan.procurementRequestId }]);
    }
    for (const [sourceOrderId, reservations] of reservationsByOrder) {
      const order = [...managedChannelOrders, ...managedRetailOrders, ...managedSalesOrders].find((item) => item.id === sourceOrderId);
      if (!order) continue;
      updateManagedPlatformOrder(order.id, {
        inventoryReservations: order.inventoryReservations?.some((reservation) => reservation.procurementRequestId === plan.procurementRequestId)
          ? order.inventoryReservations
          : [...(order.inventoryReservations ?? []), ...reservations],
      });
    }
    for (const [sourceOrderId, procurementOrderIds] of orderIdsBySource) {
      const sourceOrder = [...managedChannelOrders, ...managedRetailOrders, ...managedSalesOrders].find((item) => item.id === sourceOrderId);
      if (sourceOrder?.procurementRequestId === plan.procurementRequestId) continue;
      updateManagedPlatformOrder(sourceOrderId, {
        status: "待发货",
        action: "库存发货",
        fulfillment: "采购入仓",
        procurementStatus: "purchasing",
        procurementOrderIds,
        procurementRequestId: plan.procurementRequestId,
        procurementArrivedOrderIds: [],
        procurementCompletedOrderIds: [],
        purchaseOrderId: procurementOrderIds[0],
      });
    }
  };

  const handleBeginPlatformProcurement = (
    order: PlatformOrderRow,
    selectedOrderIds?: string[],
  ) => {
    if (!order.products.length) return;
    const allOrders = [...managedChannelOrders, ...managedRetailOrders, ...managedSalesOrders];
    const selectedIds = new Set(selectedOrderIds ?? [order.id]);
    const candidates = allOrders.filter((candidate) => {
      if (!selectedIds.has(candidate.id)) return false;
      if (candidate.cancellation || candidate.procurementStatus || candidate.procurementOrderIds?.length || candidate.purchaseOrderId || candidate.inventoryReservations?.length) return false;
      if (!/待发货|待处理|待平台处理|库存不足|待补货|待采购|采购处理中/.test(candidate.status)) return false;
      return candidate.products.length > 0 && candidate.products.every((line) => Boolean(resolvePurchaseMasterIdentity(line.name)));
    });
    if (!candidates.some((candidate) => candidate.id === order.id) || candidates.length !== selectedIds.size) return;
    const candidateOrderLines = candidates.flatMap((candidate) => candidate.products.map((line) => {
      const identity = resolvePurchaseMasterIdentity(line.name)!;
      const stock = platformInventoryByProduct[line.name] ?? { cloud: 0, physical: 0 };
      return {
        sourceOrderId: candidate.id,
        sourceProductId: identity.productId,
        sourceProductName: line.name,
        sourceProductSku: identity.sku,
        supplierId: identity.supplierId,
        supplier: identity.supplier,
        quoteConfigId: identity.quoteConfigId,
        quantity: parseInt(line.quantity, 10) || 1,
        availableStockByWarehouse: { cloud: stock.cloud, physical: stock.physical },
        requiredWarehouse: candidate.deliverTo === "cloud_warehouse" ? "cloud" : undefined,
        recipientName: candidate.recipientName,
        recipientPhone: candidate.recipientPhone,
        recipientCity: candidate.recipientCity,
        recipientAddress: candidate.shippingAddress || "收货地址数据异常",
        projectName: candidate.projectName,
        productImage: orderProductImageByName[line.name],
      };
    }));
    const plannedQuantity = candidateOrderLines.reduce((total, line) => total + line.quantity, 0);
    const firstLine = candidateOrderLines[0];

    setPlatformOrderPurchaseIntent({
      procurementFlow: selectedOrderIds === undefined ? "single" : "batch",
      sourceOrderId: order.id,
      sourceOrderAllocations: candidateOrderLines.map((line) => ({ sourceOrderId: line.sourceOrderId, quantity: line.quantity, recipientName: line.recipientName, recipientPhone: line.recipientPhone, recipientCity: line.recipientCity, recipientAddress: line.recipientAddress })),
      candidateOrderLines,
      procurementRequestId: `PR-${Date.now()}`,
      sourceChain: getOrderRelationNodes(order).map(name => { const profile = agentProfileByName[name]; return { name: profile?.name || name, badge: profile?.grade || "渠道", detail: profile?.phone, avatar: profile ? agentAvatarUrl(name) : undefined }; }),
      availableStock: firstLine.availableStockByWarehouse.cloud + firstLine.availableStockByWarehouse.physical,
      productId: firstLine.sourceProductId,
      supplierId: firstLine.supplierId,
      quoteConfigId: firstLine.quoteConfigId,
      supplier: firstLine.supplier,
      productName: firstLine.sourceProductName,
      specification: firstLine.sourceProductSku,
      productImage: firstLine.productImage,
      quantity: plannedQuantity,
      recipientName: order.recipientName,
      recipientPhone: order.recipientPhone,
      recipientCity: order.recipientCity,
      destinationType: order.deliverTo === "cloud_warehouse" ? "cloud" : "physical",
      destinationName: order.deliverTo === "cloud_warehouse" ? "平台云仓" : "平台实体仓",
      destinationAddress: `${order.recipientCity}市（按订单收货信息匹配仓库）`,
      projectName: order.projectName,
      sourceProductId: firstLine.sourceProductId,
      sourceProductName: firstLine.sourceProductName,
      sourceProductSku: firstLine.sourceProductSku,
      orderSource: order.source,
      linkedOrderId: order.linkedOrderId,
      unitPrice: undefined,
      totalCost: undefined,
      procurementMode: "stock",
    });
    setActivePage("s2b2c_purchase");
  };

  const handlePlatformProcurementCompleted = ({
    sourceOrderId,
    sourceOrderAllocations,
    procurementMode,
    procurementOrderId,
    productName,
    quantity,
    destinationType,
  }: {
    sourceOrderId: string;
    sourceOrderAllocations?: { sourceOrderId: string; productId?: string; productName?: string; warehouse?: "cloud" | "physical"; quantity: number; existingQuantity?: number; purchaseQuantity?: number }[];
    procurementMode: "stock";
    procurementOrderId: string;
    productName: string;
    quantity: number;
    destinationType?: "cloud" | "physical" | "customer";
  }) => {
    const allocations = sourceOrderAllocations ?? [{ sourceOrderId, quantity }];
    const fulfillmentAllocations = allocations.filter((allocation) => (allocation.purchaseQuantity ?? allocation.quantity) > 0);
    const sourceOrders = [
      ...managedChannelOrders,
      ...managedRetailOrders,
      ...managedSalesOrders,
    ].filter((order) => fulfillmentAllocations.some((allocation) => allocation.sourceOrderId === order.id));
    if (sourceOrders.length && sourceOrders.every((order) => order.procurementCompletedOrderIds?.includes(procurementOrderId))) {
      return;
    }
    const inventoryDestination = destinationType === "cloud" || destinationType === "physical"
      ? destinationType
      : "physical";
    if (procurementMode === "stock") {
      const updateInventory = (current: Record<string, number>) => ({ ...current, [productName]: (current[productName] || 0) + quantity });
      if (inventoryDestination === "cloud") setPlatformInventoryAdjustments(updateInventory);
      else setPlatformPhysicalInventoryAdjustments(updateInventory);
    }
    for (const sourceOrder of sourceOrders) {
      const allocation = fulfillmentAllocations.find((item) => item.sourceOrderId === sourceOrder.id);
      const allocatedQty = allocation?.purchaseQuantity ?? allocation?.quantity ?? 0;
      const completedOrderIds = Array.from(new Set([...(sourceOrder.procurementCompletedOrderIds || []), procurementOrderId]));
      const allProcurementComplete = (sourceOrder.procurementOrderIds ?? [procurementOrderId]).every((id) => completedOrderIds.includes(id));
      const replenishedProducts = sourceOrder.products.map((item) => {
        if (item.name !== productName) return item;
        const stock = item.inventory ?? DEMO_ORDER_INVENTORY[item.name] ?? { cloud: 0, physical: 0 };
        return { ...item, inventory: { ...stock, [inventoryDestination]: (stock[inventoryDestination] ?? 0) + allocatedQty } };
      });
      const cloudPickup = sourceOrder.deliverTo === "cloud_warehouse" && inventoryDestination === "cloud";
      const reservations = allocation?.purchaseQuantity
        ? [...(sourceOrder.inventoryReservations ?? []), { productName: allocation.productName || productName, warehouse: allocation.warehouse || inventoryDestination, quantity: allocation.purchaseQuantity, procurementRequestId: sourceOrder.procurementRequestId, procurementOrderId }]
        : sourceOrder.inventoryReservations;
      const readyToFulfill = replenishedProducts.every((item) => (reservations ?? []).filter((reservation) => reservation.productName === item.name).reduce((sum, reservation) => sum + reservation.quantity, 0) >= (parseInt(item.quantity, 10) || 1));
      updateManagedPlatformOrder(sourceOrder.id, {
        status: cloudPickup && readyToFulfill ? "待渠道提货" : "待发货",
        action: cloudPickup && readyToFulfill ? "等待下属渠道提货" : "库存发货",
        fulfillment: "采购入仓", procurementStatus: allProcurementComplete ? "completed" : "purchasing", procurementCompletedOrderIds: completedOrderIds,
        procurementCompletedAt: allProcurementComplete ? new Date().toISOString() : sourceOrder.procurementCompletedAt, products: replenishedProducts,
        inventoryReservations: reservations,
        availableInventory: (sourceOrder.availableInventory ?? 0) + allocatedQty,
      });
    }
    setPlatformOrderPurchaseIntent(null);
  };

  const handlePlatformProcurementProgress = ({
    sourceOrderId,
    sourceOrderIds,
    sourceOrderAllocations,
    procurementOrderId,
    stage,
  }: {
    sourceOrderId: string;
    sourceOrderIds?: string[];
    sourceOrderAllocations?: { sourceOrderId: string; quantity: number; purchaseQuantity?: number }[];
    procurementOrderId: string;
    stage: "arrived";
  }) => {
    const linkedOrderIds = sourceOrderAllocations
      ? Array.from(new Set(sourceOrderAllocations.filter((allocation) => (allocation.purchaseQuantity ?? allocation.quantity) > 0).map((allocation) => allocation.sourceOrderId)))
      : sourceOrderIds ?? [sourceOrderId];
    linkedOrderIds.forEach((id) => {
      const sourceOrder = [...managedChannelOrders, ...managedRetailOrders, ...managedSalesOrders].find((order) => order.id === id);
      if (!sourceOrder) return;
      const arrivedOrderIds = Array.from(new Set([...(sourceOrder.procurementArrivedOrderIds || []), procurementOrderId]));
      const allArrived = (sourceOrder.procurementOrderIds ?? [procurementOrderId]).every((orderId) => arrivedOrderIds.includes(orderId));
      updateManagedPlatformOrder(id, {
        procurementArrivedOrderIds: arrivedOrderIds,
        procurementStatus: allArrived ? stage : "purchasing",
      });
    });
  };

  const handlePlatformOrderPickupCompleted = ({
    orderId,
    quantity,
    targetSubChannelId,
    targetSubChannelName,
    productName,
  }: {
    orderId: string;
    quantity: number;
    targetSubChannelId?: string;
    targetSubChannelName?: string;
    productName: string;
  }) => {
    const order = [
      ...managedChannelOrders,
      ...managedRetailOrders,
      ...managedSalesOrders,
    ].find((item) => item.id === orderId);
    if (!order || order.status !== "待渠道提货") return;
    const orderedProduct = order.products.find((product) => product.name === productName);
    if (!orderedProduct) return;
    const orderedQuantity = Number(orderedProduct.quantity.replace(/[^\d.]/g, "")) || quantity;
    const pickedUpQuantity = (order.pickupAllocations ?? []).filter((allocation) => allocation.productName === productName).reduce((total, allocation) => total + allocation.quantity, 0) + quantity;
    const nextPickupAllocations = [
      ...(order.pickupAllocations ?? []),
      ...(targetSubChannelId ? [{ productName, targetSubChannelId, targetSubChannelName: targetSubChannelName || targetSubChannelId, quantity, pickedUpAt: new Date().toISOString() }] : []),
    ];
    const allLinesPickedUp = order.products.every((product) => {
      const required = Number(product.quantity.replace(/[^\d.]/g, "")) || 0;
      const allocated = nextPickupAllocations.filter((allocation) => allocation.productName === product.name).reduce((total, allocation) => total + allocation.quantity, 0);
      return allocated >= required;
    });
    updateManagedPlatformOrder(orderId, {
      pickupAllocations: nextPickupAllocations,
      status: allLinesPickedUp ? "已提货" : "待渠道提货",
      action: allLinesPickedUp ? "查看订单" : `提货完成 ${Math.min(pickedUpQuantity, orderedQuantity)}/${orderedQuantity} 件`,
    });
  };

  const copyToClipboard = (text: string) => {
    // Fallback for environments where Clipboard API is blocked
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  };

  const [workspaceRole, setWorkspaceRole] = useState<
    "agent" | "supplier" | "platform"
  >(initialRole || readSavedMiniAppRole() || "agent");

  useEffect(() => {
    onRoleChange?.(workspaceRole);
    saveMiniAppState("miniapp-workspace-role", workspaceRole);
  }, [onRoleChange, workspaceRole]);

  useEffect(() => {
    if (activePage !== "login") {
      saveMiniAppState("miniapp-active-page", activePage);
    }
  }, [activePage]);

  // 监听工具栏「项目小程序」选择事件：直接在模拟器内打开对应项目的独立小程序
  useEffect(() => {
    const launchHandler = (event: Event) => {
      const projectId = (event as CustomEvent<{ projectId: string }>).detail
        ?.projectId;
      if (!projectId) return;
      setActiveProjectId(projectId);
      setStandaloneMiniAppBackTo(
        activePage === "standalone_miniapp"
          ? standaloneMiniAppBackTo
          : activePage,
      );
      setActivePage("standalone_miniapp");
    };
    window.addEventListener("launch-project-miniapp", launchHandler);
    return () =>
      window.removeEventListener("launch-project-miniapp", launchHandler);
  }, [activePage, standaloneMiniAppBackTo]);

  useEffect(() => {
    const supplierPages = new Set([
      "supplier_products",
      "supplier_product_review",
      "product_analysis",
      "supplier_order_management",
      "pending_orders",
      "after_sales",
      "logistics_tracking",
      "sales_data",
      "pending_settlement",
      "revenue_detail",
      "withdrawal_apply",
      "commission_income",
      "sub_suppliers",
    ]);

    if (supplierPages.has(activePage) && workspaceRole !== "supplier") {
      setWorkspaceRole("supplier");
    }
  }, [activePage, workspaceRole]);
  const [viewMode, setViewMode] = useState<"list" | "flow" | "ai">("flow");
  const [activeFlowStep, setActiveFlowStep] = useState(0);
  const [platformScheme, setPlatformScheme] = useState<"D" | "E" | "F" | "G">(
    "E",
  );
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
    new Set(["商品管理", "财务管理"]),
  ); // 默认只展开供应商管理
  const [showSchemeTooltip, setShowSchemeTooltip] = useState<string | null>(
    null,
  );
  const [supplierReviewHeaderMode, setSupplierReviewHeaderMode] = useState<
    false | "review" | "creditMembership" | "creditReport"
  >(false);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [aiConfigTab, setAiConfigTab] = useState<
    "miniapp" | "agent" | "sop" | "wizard"
  >("miniapp");
  const [profitConfigScheme, setProfitConfigScheme] = useState<
    "wizard" | "workspace" | "ai-assistant"
  >("wizard"); // 分润配置方案选择
  const [profitConfigRoleFilter, setProfitConfigRoleFilter] = useState<
    "company" | "agent"
  >("company"); // 分润配置角色过滤（默认公司角色）

  // 渠道商方案和订单量级状态
  const [agentScheme, setAgentScheme] = useState<"original" | "A" | "B" | "C">(
    "C",
  ); // 渠道商方案（默认C-营销驱动型）
  const [orderLevel, setOrderLevel] = useState<
    "light" | "standard" | "professional"
  >("light"); // 订单量级（默认轻量级）
  const [showAgentSchemeTooltip, setShowAgentSchemeTooltip] = useState<
    string | null
  >(null); // 方案提��
  const [supplierScheme, setSupplierScheme] = useState<"S1" | "S2" | "S3">("S1");

  // 方案说明数据
  const schemeInfo = {
    D: {
      name: "标准版",
      desc: "推荐新手｜功能全面但不复杂",
      color: "bg-blue-500",
    },
    E: {
      name: "集合管理型",
      desc: "按供应商、商品、营销、交易等中心收纳操作",
      color: "bg-purple-500",
    },
    F: {
      name: "多Icon操作型",
      desc: "高频动作拆成独立入口，适合熟练运营快速处理",
      color: "bg-green-500",
    },
    G: {
      name: "流程融合推荐型",
      desc: "保留01-04流程，同时融合关键中心和快捷动作",
      color: "bg-gray-500",
    },
  };
  const supplierSchemeInfo = {
    S1: { name: "履约队列", desc: "优先处理待发货、售后和物流异常。" },
    S2: { name: "供应商协同", desc: "优先处理商品、审核、供应商和渠道协同。" },
    S3: { name: "结算对账", desc: "优先查看待结算、收益、提现和结算异常。" },
  };

  const workspaceSchemeOptions =
    workspaceRole === "platform"
      ? ["D", "E", "F", "G"]
      : workspaceRole === "agent"
        ? ["original", "A", "B", "C"]
        : ["S1", "S2", "S3"];
  const activeWorkspaceScheme =
    workspaceRole === "platform"
      ? platformScheme
      : workspaceRole === "agent"
        ? agentScheme
        : supplierScheme;
  const getWorkspaceSchemeLabel = (scheme: string) => {
    if (workspaceRole === "agent") {
      return scheme === "original" ? "原版" : scheme;
    }
    return workspaceRole === "supplier" ? scheme : `${scheme}方案`;
  };
  const getWorkspaceSchemeName = (scheme: string) => {
    if (workspaceRole === "platform") {
      return schemeInfo[scheme as keyof typeof schemeInfo].name;
    }
    if (workspaceRole === "supplier") {
      return supplierSchemeInfo[scheme as keyof typeof supplierSchemeInfo].name;
    }
    return {
      original: "标准综合型",
      A: "货源驱动型",
      B: "团队驱动型",
      C: "营销驱动型",
    }[scheme as "original" | "A" | "B" | "C"];
  };
  const getWorkspaceSchemeDesc = (scheme: string) => {
    if (workspaceRole === "platform") {
      return schemeInfo[scheme as keyof typeof schemeInfo].desc;
    }
    if (workspaceRole === "supplier") {
      return supplierSchemeInfo[scheme as keyof typeof supplierSchemeInfo].desc;
    }
    return {
      original: "保留完整的标准运营流程。",
      A: "优先处理选品、库存与货源协同。",
      B: "优先处理团队、下级与分润协同。",
      C: "优先处理内容营销与私域转化。",
    }[scheme as "original" | "A" | "B" | "C"];
  };

  const platformSchemeDisplay = {
    D: {
      label: "Standard Ops",
      value: "4",
      suffix: " steps",
      title: "标准运营版",
      desc: "保留货源供给、平台设置、营销推广、日常运营四个平台流程。",
      stats: [
        { label: "供应商", value: "128" },
        { label: "商品审核", value: "12" },
        { label: "待处理", value: "8" },
      ],
      highlights: ["4步流程", "标准运营", "平衡管理"],
    },
    E: {
      label: "Center Control",
      value: "8",
      suffix: " centers",
      title: "集合管理型",
      desc: "按供应商、商品、营销、交易与财务中心归集操作，减少跨流程查找。",
      stats: [
        { label: "业务中心", value: "8" },
        { label: "今日待办", value: "29" },
        { label: "经营预警", value: "4" },
      ],
      highlights: ["中心归集", "经营统筹", "跨模块协作"],
    },
    F: {
      label: "Quick Actions",
      value: "49",
      suffix: " tasks",
      title: "多Icon操作型",
      desc: "把审核、发布、订单、提现等高频动作拆成直达入口，适合熟练运营快速处理。",
      stats: [
        { label: "供应商审核", value: "8" },
        { label: "订单处理", value: "15" },
        { label: "提现审核", value: "9" },
      ],
      highlights: ["动作直达", "低层级", "高频操作"],
    },
    G: {
      label: "Flow Control",
      value: "4",
      suffix: " steps",
      title: "流程融合推荐型",
      desc: "保留01-04运营流程，同时把关键中心和快捷动作融合到每个步骤里。",
      stats: [
        { label: "流程步骤", value: "4" },
        { label: "核心入口", value: "25" },
        { label: "AI建议", value: "3" },
      ],
      highlights: ["编号流程", "中心+动作", "推荐方案"],
    },
  };

  // 切换分组展开/收起
  const toggleGroup = (groupName: string) => {
    setCollapsedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(groupName)) {
        newSet.delete(groupName);
      } else {
        newSet.add(groupName);
      }
      return newSet;
    });
  };

  // Verification Code Logic
  const [countdown, setCountdown] = useState(0);
  const [phoneNumber, setPhoneNumber] = useState("");
  const handleSendCode = () => {
    if (countdown > 0) return;
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Navigation Configuration
  const navTabs = [
    { id: "home", icon: MessageSquare, label: "消息" }, // Message List
    { id: "task", icon: Zap, label: "搞钱" },
    { id: "market", icon: ShoppingBag, label: "市场" },
    { id: "workspace", icon: Briefcase, label: "工作" },
    { id: "profile", icon: User, label: "我的" },
  ];

  // Helper to handle chat selection
  const handleChatSelect = (chat: any) => {
    setActiveChat(chat);
    setActivePage("chat_detail");
  };

  const handleSelectionNavigate = (page: string, params?: any) => {
    if (page === "back") {
      setActivePage("workspace");
      return;
    }
    if (page === "purchase") {
      const productIds = params?.productIds || [];
      setPendingPurchaseProductIds(productIds);
      setTransferredSelectionProductIds((ids) =>
        Array.from(new Set([...ids, ...productIds])),
      );
      setPendingPurchaseProducts(
        Array.isArray(params?.productData)
          ? params.productData
          : params?.productData
            ? [params.productData]
            : [],
      );
    }
    setActivePage(page);
    if (params?.productId) {
      setActiveProductId(params.productId);
    }
    if (params?.productData) {
      setActiveAuditProduct(params.productData);
    }
  };

  const handleProductAuthAction = (product: any, action: string) => {
    if (action === "申请授权" || action === "查看进度") {
      setAuthProgressProduct(product);
      setShowAuthProgressModal(true);
    }
  };

  return (
    <LevelProvider>
      <CartBadgeProvider>
        <div className="w-full h-full relative bg-white overflow-hidden flex flex-col">
          {activePage === "login" ? (
            <div className="flex-1 flex flex-col bg-black relative overflow-hidden h-full overflow-y-auto no-scrollbar">
              {/* Background - using Boss style black/green */}
              <div className="absolute inset-0 bg-black z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] bg-[#CCFF00] rounded-full blur-[120px] opacity-10 animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-purple-600 rounded-full blur-[120px] opacity-10"></div>
              </div>

              {/* Top Logo Section */}
              <div className="absolute top-[60px] left-0 w-full px-8 flex justify-between items-center z-40">
                {/* 左侧：BOSS文字 - 强化赛博朋克霓虹效果 */}
                <div className="flex items-end select-none relative">
                  {/* 霓虹光晕背景 */}
                  <div className="absolute -inset-2 bg-[#CCFF00] opacity-20 blur-xl rounded-lg"></div>

                  {/* BOSS文字 */}
                  <span
                    className="font-extrabold text-[28px] leading-none text-[#CCFF00] italic tracking-tighter relative z-10"
                    style={{
                      fontFamily: "system-ui",
                      textShadow:
                        "0 0 10px rgba(204, 255, 0, 0.8), 0 0 20px rgba(204, 255, 0, 0.6), 0 0 30px rgba(204, 255, 0, 0.4), -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                    }}
                  >
                    BOSS
                  </span>

                  {/* 养成式文字 */}
                  <span
                    className="font-black text-[22px] leading-none text-white ml-1 tracking-tighter relative z-10"
                    style={{
                      textShadow:
                        "0 0 8px rgba(255, 255, 255, 0.5), -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                    }}
                  >
                    养成式！
                  </span>

                  {/* 扫描线效果 */}
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_0%,rgba(204,255,0,0.1)_50%,transparent_100%)] bg-[length:100%_4px] pointer-events-none animate-[scan_2s_linear_infinite]"></div>
                </div>

                {/* 右侧：赛博朋克胶囊 - 增强科技感 */}
                <div className="relative">
                  {/* 外发光 */}
                  <div className="absolute inset-0 bg-[#CCFF00] opacity-20 blur-md rounded-full"></div>

                  {/* 主胶囊容器 */}
                  <div className="relative flex items-center bg-black/50 backdrop-blur-md border-2 border-[#CCFF00]/30 rounded-full h-[32px] px-3 gap-3 shadow-[0_0_15px_rgba(204,255,0,0.3)]">
                    {/* 左侧装饰点阵 */}
                    <div className="flex gap-[3px]">
                      <div className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse shadow-[0_0_4px_#CCFF00]"></div>
                      <div className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse [animation-delay:0.2s] shadow-[0_0_4px_#CCFF00]"></div>
                      <div className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse [animation-delay:0.4s] shadow-[0_0_4px_#CCFF00]"></div>
                    </div>

                    {/* 分隔线 - 霓虹效果 */}
                    <div className="w-[1px] h-3.5 bg-gradient-to-b from-transparent via-[#CCFF00] to-transparent shadow-[0_0_4px_#CCFF00]"></div>

                    {/* 右侧核心指示器 */}
                    <div className="relative w-3.5 h-3.5">
                      {/* 旋转边框 */}
                      <div className="absolute inset-0 rounded-full border-[1.5px] border-[#CCFF00] animate-spin [animation-duration:3s] shadow-[0_0_6px_#CCFF00]"></div>
                      {/* 中心点 */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-pulse shadow-[0_0_8px_#CCFF00]"></div>
                      </div>
                    </div>

                    {/* 内部光效流动 */}
                    <div className="absolute inset-0 rounded-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#CCFF00]/20 to-transparent animate-[shimmer_2s_ease-in-out_infinite]"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 flex flex-col pt-40 px-8 relative z-20 pb-10">
                <div className="w-full space-y-5">
                  <div className="text-center mb-8">
                    <h2 className="text-[18px] font-black text-white mb-3 tracking-wide">
                      Boss养成计划启动
                    </h2>
                    <p className="text-[12px] text-gray-400 font-normal tracking-wider">
                      让商业游戏化，让赚钱趣味化，让养成AI化
                    </p>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-4">
                    {/* Phone Input */}
                    <div className="relative">
                      <div className="absolute left-6 top-1/2 -translate-y-1/2">
                        <Smartphone className="w-4 h-4 text-gray-400 stroke-[1.5]" />
                      </div>
                      <input
                        type="text"
                        placeholder="手机号码"
                        className="w-full pl-[50px] pr-[16px] h-[48px] rounded-[30px] border-[1.5px] border-white/20 text-sm font-normal text-white placeholder:text-gray-600 focus:outline-none focus:ring-4 focus:ring-[#CCFF00]/10 focus:border-[#CCFF00] bg-white/5 transition-all shadow-sm"
                      />
                    </div>

                    {/* Code Input */}
                    <div className="relative">
                      <div className="absolute left-6 top-1/2 -translate-y-1/2">
                        <MessageSquare className="w-4 h-4 text-gray-400 stroke-[1.5]" />
                      </div>
                      <input
                        type="text"
                        placeholder="验证码"
                        className="w-full pl-[50px] pr-32 h-[48px] rounded-[30px] border-[1.5px] border-white/20 text-sm font-normal text-white placeholder:text-gray-600 focus:outline-none focus:ring-4 focus:ring-[#CCFF00]/10 focus:border-[#CCFF00] bg-white/5 transition-all shadow-sm"
                      />
                      <button
                        onClick={handleSendCode}
                        disabled={countdown > 0}
                        className={`absolute right-1.5 top-1/2 -translate-y-1/2 h-9 rounded-full px-4 text-[12px] font-bold transition-all flex items-center justify-center ${
                          countdown > 0
                            ? "bg-white/10 text-gray-400 cursor-not-allowed border border-white/10"
                            : "bg-[#CCFF00] hover:bg-[#b3ff00] text-black"
                        }`}
                      >
                        {countdown > 0 ? `${countdown}s` : "发送验证码"}
                      </button>
                    </div>
                  </div>

                  {/* Checkbox */}
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <div className="w-3 h-3 rounded-[3px] bg-[#CCFF00] flex items-center justify-center shadow-sm cursor-pointer">
                      <CheckCircle className="w-2.5 h-2.5 text-black fill-current" />
                    </div>
                    <span className="text-[10px] text-gray-400 font-normal">
                      我已阅读并同意Boss养成系《用户协议》和《隐私政策》
                    </span>
                  </div>

                  {/* Login Button */}
                  <div className="mt-2 relative z-[100] pointer-events-auto">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePage("home");
                      }}
                      className="w-full h-[48px] bg-[#CCFF00] text-black rounded-full text-sm font-bold shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2 relative cursor-pointer z-[100]"
                    >
                      立即启动
                    </button>
                  </div>

                  {/* Third Party Login */}
                  <div className="flex flex-col items-center relative mt-4 mb-2">
                    <div className="flex items-center gap-4 mb-4 w-full px-4">
                      <div className="h-[1px] bg-white/10 flex-1"></div>
                      <span className="text-[10px] text-gray-500 font-medium">
                        其他登录方式
                      </span>
                      <div className="h-[1px] bg-white/10 flex-1"></div>
                    </div>
                    <div className="flex gap-8 relative z-10">
                      <button
                        onClick={() => setActivePage("local_phone_select")}
                        className="w-10 h-10 rounded-full bg-[#29CFFF] flex items-center justify-center text-white shadow-lg shadow-blue-500/20 hover:scale-110 transition-transform"
                      >
                        <Smartphone className="w-5 h-5 fill-current" />
                      </button>
                      <button
                        onClick={() => setActivePage("wechat_auth")}
                        className="w-10 h-10 rounded-full bg-[#07C160] flex items-center justify-center text-white shadow-lg shadow-green-500/20 hover:scale-110 transition-transform"
                      >
                        <div className="relative w-6 h-6">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-full h-full"
                          >
                            <path d="M17.472 14.382c.297-.132.575-.293.833-.486 1.87-1.42 1.87-3.737 0-5.157-1.72-1.304-4.52-1.304-6.24 0-1.734 1.314-1.854 3.414-.306 4.888l-.297 1.637 1.696-.86c.64.215 1.32.327 2.013.328 2.228 0 4.035-1.504 4.035-3.36 0-1.855-1.807-3.36-4.035-3.36s-4.035 1.505-4.035 3.36c0 .822.355 1.577.935 2.15.545.54 1.284.852 2.083.89l-.273 1.51c-.04.22.19.395.39.295l1.597-.803c.594.195 1.226.297 1.865.297 2.07 0 3.748-1.397 3.748-3.12 0-1.722-1.678-3.12-3.748-3.12z" />
                          </svg>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Referrer Info */}
                  <div className="w-full bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 shadow-sm relative z-10 mb-8">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-800 overflow-hidden border border-white/20 shadow-sm shrink-0 mt-0.5">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&q=80"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        {/* Row 1: Role Label + Name + Copy Name */}
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-[#CCFF00]/10 text-[#CCFF00] px-1.5 py-0.5 rounded-[4px] font-medium shrink-0">
                            推荐人
                          </span>
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-xs font-bold text-white truncate">
                              Sarah (张经理)
                            </span>
                            <button
                              className="text-gray-500 hover:text-[#CCFF00] transition-colors p-0.5 cursor-pointer active:scale-95"
                              title="复制名字"
                              onClick={() => copyToClipboard("Sarah (张经理)")}
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {/* Row 2: ID + Copy */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-[10px] text-gray-500">
                            <span>ID:</span>
                            <span className="font-medium text-gray-300">
                              882910
                            </span>
                          </div>
                          <button
                            className="text-gray-500 hover:text-[#CCFF00] transition-colors p-0.5 cursor-pointer active:scale-95"
                            title="复制ID"
                            onClick={() => copyToClipboard("882910")}
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Row 3: WeChat ID + Copy */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-[10px] text-gray-500">
                            <span>微信号:</span>
                            <span className="font-medium text-gray-300">
                              BOSS_SARAH
                            </span>
                          </div>
                          <button
                            className="text-gray-500 hover:text-[#CCFF00] transition-colors p-0.5 cursor-pointer active:scale-95"
                            title="复制微信号"
                            onClick={() => copyToClipboard("BOSS_SARAH")}
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Row 4: Phone + Direct Call */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-[10px] text-gray-500">
                            <span>手机号:</span>
                            <span className="font-medium text-gray-300">
                              138 8888 8888
                            </span>
                          </div>
                          <a
                            href="tel:13888888888"
                            className="flex items-center gap-1 bg-[#CCFF00]/10 hover:bg-[#CCFF00]/20 text-[#CCFF00] px-2 py-0.5 rounded-full transition-colors text-[10px] font-medium no-underline active:scale-95"
                          >
                            <Phone className="w-2.5 h-2.5 fill-current" />
                            拨打
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activePage === "wechat_auth" ? (
            <div
              className="w-full h-full flex flex-col bg-black relative overflow-visible"
              onPointerDown={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="absolute top-[50px] left-0 w-full px-4 flex items-center justify-between z-10">
                <button
                  onClick={() => setActivePage("login")}
                  className="p-2 -ml-2"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
                <span className="text-[17px] font-medium text-white">
                  微信登录
                </span>
                <div className="w-9"></div>
              </div>

              {/* Content */}
              <div className="flex-1 px-8 pt-32 flex flex-col items-center">
                <div className="relative group mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#29CFFF] to-[#4FD1C5] flex items-center justify-center shadow-lg overflow-hidden relative border-2 border-white/10">
                    <span
                      className="font-extrabold text-white text-lg italic tracking-tighter"
                      style={{ fontFamily: "system-ui" }}
                    >
                      Boss
                    </span>
                  </div>
                </div>
                <h2 className="text-lg font-bold text-white mb-8">
                  Boss 养成式
                </h2>

                <div className="w-full border-t border-white/10 mb-8"></div>

                <div className="w-full">
                  <h3 className="text-base font-bold text-white mb-3">
                    申请获取以下权限
                  </h3>
                  <p className="text-sm text-gray-400 mb-6">
                    获得你的公开信息（昵称、头像、地区及性别）
                  </p>

                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">微信用户</p>
                      <p className="text-xs text-gray-400">微信个人信息</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-[#07C160] ml-auto" />
                  </div>
                </div>
              </div>

              {/* Bottom Buttons */}
              <div className="px-8 pb-12 w-full space-y-3">
                <button
                  onClick={() => setActivePage("phone_bind")}
                  className="w-full h-12 bg-[#07C160] text-white rounded-lg text-base font-bold flex items-center justify-center hover:bg-[#06ad56] transition-colors"
                >
                  允许
                </button>
                <button
                  onClick={() => setActivePage("login")}
                  className="w-full h-12 bg-white/10 text-gray-400 rounded-lg text-base font-medium flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  拒绝
                </button>
              </div>
            </div>
          ) : activePage === "local_phone_select" ? (
            <div className="w-full h-full flex flex-col bg-black relative">
              <div className="absolute top-[50px] left-0 w-full px-4 flex items-center z-10">
                <button
                  onClick={() => setActivePage("login")}
                  className="p-2 -ml-2"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center px-8 pb-20">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-6">
                  <Smartphone className="w-10 h-10 text-[#CCFF00]" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">
                  138 **** 8888
                </h2>
                <p className="text-xs text-gray-500 mb-12">
                  中国电信提供认证服务
                </p>

                <button
                  onClick={() => {
                    setPhoneNumber("138 8888 8888");
                    setActivePage("phone_bind");
                    handleSendCode();
                  }}
                  className="w-full h-12 bg-[#CCFF00] text-black rounded-full text-base font-bold flex items-center justify-center shadow-lg shadow-[#CCFF00]/20 hover:scale-[1.02] active:scale-95 transition-all mb-4"
                >
                  本机号码一键登录
                </button>

                <button
                  onClick={() => {
                    setPhoneNumber("");
                    setActivePage("phone_bind");
                  }}
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  使用其他号码
                </button>
              </div>
            </div>
          ) : activePage === "phone_bind" ? (
            <div className="w-full h-full flex flex-col bg-black relative overflow-visible">
              {/* Top Bar */}
              <div className="absolute top-[50px] left-0 w-full px-4 flex items-center justify-between z-10 text-white">
                <button
                  onClick={() => setActivePage("wechat_auth")}
                  className="p-2 -ml-2"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
                <span className="text-[17px] font-medium text-white">
                  ����定��机
                </span>
                <div className="w-9"></div>
              </div>

              <div className="pt-32 pb-10 px-8 flex flex-col w-full h-full">
                <div className="text-center mb-10">
                  <h2 className="text-[20px] font-black text-white mb-3">
                    完善账号信息
                  </h2>
                  <p className="text-[12px] text-gray-400">
                    请绑定手机号以同步您的商业数据
                  </p>
                </div>

                <button
                  onClick={() => setActivePage("register_success")}
                  className="w-full h-12 bg-[#CCFF00] text-black rounded-full text-base font-bold flex items-center justify-center shadow-lg shadow-[#CCFF00]/20 hover:scale-[1.02] active:scale-95 transition-all mb-6 mt-8"
                >
                  <Smartphone className="w-5 h-5 mr-2" />
                  本机号码一键绑定 (138****8888)
                </button>

                {/* One Click Button */}

                <div className="relative flex items-center justify-center mb-8">
                  <div className="h-[1px] bg-white/10 w-full absolute"></div>
                  <span className="bg-black px-3 text-xs text-gray-500 relative z-10">
                    或手动填写
                  </span>
                </div>

                {/* Inputs */}
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2">
                      <Smartphone className="w-4 h-4 text-gray-400 stroke-[1.5]" />
                    </div>
                    <input
                      type="text"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="请输入手机号"
                      className="w-full pl-[50px] pr-[16px] h-[48px] rounded-[30px] border-[1.5px] border-white/20 text-sm font-normal text-white placeholder:text-gray-600 focus:outline-none focus:ring-4 focus:ring-[#CCFF00]/10 focus:border-[#CCFF00] bg-white/5 transition-all"
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2">
                      <MessageSquare className="w-4 h-4 text-gray-400 stroke-[1.5]" />
                    </div>
                    <input
                      type="text"
                      placeholder="验证码"
                      className="w-full pl-[50px] pr-32 h-[48px] rounded-[30px] border-[1.5px] border-white/20 text-sm font-normal text-white placeholder:text-gray-600 focus:outline-none focus:ring-4 focus:ring-[#CCFF00]/10 focus:border-[#CCFF00] bg-white/5 transition-all"
                    />
                    <button
                      onClick={handleSendCode}
                      disabled={countdown > 0}
                      className={`absolute right-1.5 top-1/2 -translate-y-1/2 h-9 rounded-full px-4 text-[12px] font-bold transition-all flex items-center justify-center ${
                        countdown > 0
                          ? "bg-white/10 text-gray-400 cursor-not-allowed border border-white/10"
                          : "bg-[#CCFF00] hover:bg-[#b3ff00] text-black"
                      }`}
                    >
                      {countdown > 0 ? `${countdown}s` : "获取验证码"}
                    </button>
                  </div>
                </div>

                <div className="flex-1"></div>

                {/* Submit */}
                <button
                  onClick={() => setActivePage("register_success")}
                  className="w-full h-12 bg-[#CCFF00] text-black rounded-full text-base font-bold flex items-center justify-center shadow-lg shadow-[#CCFF00]/20 hover:scale-[1.02] active:scale-95 transition-all mt-8"
                >
                  确定并登录
                </button>
              </div>
            </div>
          ) : activePage === "register_success" ? (
            <div className="w-full h-full flex flex-col bg-black relative overflow-visible">
              {/* Top Bar */}
              <div className="absolute top-[50px] left-0 w-full px-4 flex items-center justify-between z-10">
                <button
                  onClick={() => setActivePage("login")}
                  className="p-2 -ml-2"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
                <span className="text-[17px] font-medium text-white">
                  注册成功
                </span>
                <div className="w-9"></div>
              </div>

              <div className="pt-28 pb-10 px-6 flex flex-col items-center w-full overflow-y-auto no-scrollbar">
                {/* Success Header */}
                <div className="flex flex-col items-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-[#CCFF00]/10 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-[#CCFF00] fill-current" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">
                    恭喜成为 Boss
                  </h2>
                  <p className="text-sm text-gray-400">您的专属账号已开通</p>
                </div>

                {/* Wechat Group Card */}
                <div className="w-full bg-gradient-to-br from-[#29CFFF] to-[#4FD1C5] rounded-2xl p-4 text-white mb-6 relative overflow-hidden shadow-lg shadow-cyan-900/20">
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex flex-col items-start">
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className="p-1 bg-white/20 rounded-lg backdrop-blur-sm">
                          <MessageSquare className="w-3.5 h-3.5 text-white fill-current" />
                        </div>
                        <h3 className="text-base font-bold">核心经销商群</h3>
                      </div>
                      <p className="text-[10px] text-white/90 mb-3 max-w-[150px] leading-relaxed font-medium opacity-90">
                        获取最新货源资讯与扶持政策，与 500+ Boss 共同成长
                      </p>
                      <div className="inline-flex items-center gap-1 bg-white/10 border border-white/20 backdrop-blur-md px-2 py-1 rounded-lg text-[9px] text-white font-medium">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>长按二维码加入</span>
                      </div>
                    </div>

                    <div className="w-20 h-20 bg-white p-1.5 rounded-xl shadow-inner shrink-0 rotate-1">
                      <div className="w-full h-full bg-gray-900 flex items-center justify-center text-gray-500 text-xs rounded-lg overflow-hidden">
                        <img
                          src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=WechatGroup"
                          alt="QR Code"
                          className="w-full h-full object-contain mix-blend-multiply opacity-90"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Decor */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full -translate-x-1/2 translate-y-1/2 blur-xl"></div>
                </div>

                {/* Contact Cards Grid Layout */}
                <div className="w-full space-y-3">
                  <h3 className="text-sm font-bold text-white pl-1">
                    专属服务团队
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Referrer Card */}
                    <div className="bg-white/5 rounded-xl p-3 border border-white/10 shadow-sm relative z-10 flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gray-800 overflow-hidden border border-white/10 shadow-sm shrink-0">
                          <ImageWithFallback
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&q=80"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 overflow-hidden">
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] bg-[#CCFF00]/10 text-[#CCFF00] px-1 py-[1px] rounded-[3px] font-medium whitespace-nowrap">
                              推荐人
                            </span>
                          </div>
                          <div
                            className="flex items-center gap-1 cursor-pointer group hover:bg-white/5 px-1 -ml-1 rounded transition-colors"
                            onClick={() => copyToClipboard("Sarah")}
                            title="点击复制微信号"
                          >
                            <p className="text-[11px] font-bold text-white truncate mt-0.5 group-hover:text-[#CCFF00] transition-colors">
                              Sarah
                            </p>
                            <Copy className="w-3 h-3 text-gray-500 group-hover:text-[#CCFF00] transition-colors mt-0.5" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-1 border-t border-white/5">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-gray-500">ID: 882910</span>
                          <button className="text-gray-500 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors">
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-gray-500">WeChat</span>
                          <button className="text-gray-500 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors">
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                        <a
                          href="tel:13888888888"
                          className="flex items-center justify-center gap-1 bg-[#CCFF00] text-black w-full py-1.5 rounded-lg text-[10px] font-bold mt-1 active:scale-95 transition-transform no-underline hover:bg-[#b3ff00]"
                        >
                          <Phone className="w-3 h-3" />
                          <span>拨打电话</span>
                        </a>
                      </div>
                    </div>

                    {/* Support Card */}
                    <div className="bg-white/5 rounded-xl p-3 border border-white/10 shadow-sm relative z-10 flex flex-col justify-between">
                      <div>
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-2">
                          <MessageSquare className="w-4 h-4 fill-current" />
                        </div>
                        <h4 className="text-[11px] font-bold text-white">
                          平台客服
                        </h4>
                        <p className="text-[9px] text-gray-500 mt-0.5 leading-tight">
                          全天在线
                          <br />
                          解答问题
                        </p>
                      </div>

                      <button className="flex items-center justify-center gap-1 bg-white/10 border border-white/10 text-white w-full py-1.5 rounded-lg text-[10px] font-bold mt-2 hover:bg-white/20 active:scale-95 transition-all">
                        联系客服
                      </button>
                    </div>
                  </div>
                </div>

                <div className="w-full h-10"></div>
              </div>

              {/* Bottom Action */}
              <div className="absolute bottom-0 w-full p-6 bg-black border-t border-white/5 pb-10">
                <button
                  onClick={() => setActivePage("home")}
                  className="w-full h-12 bg-[#CCFF00] text-black rounded-full text-base font-bold flex items-center justify-center shadow-lg shadow-[#CCFF00]/20 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  进入经营中心
                </button>
              </div>
            </div>
          ) : activePage === "register_failed" ? (
            <div className="w-full h-full flex flex-col bg-black relative overflow-visible">
              {/* Top Bar */}
              <div className="absolute top-[50px] left-0 w-full px-4 flex items-center justify-between z-10">
                <button
                  onClick={() => setActivePage("login")}
                  className="p-2 -ml-2"
                >
                  <ArrowLeft className="w-5 h-5 text-white" />
                </button>
                <span className="text-[17px] font-medium text-white">
                  注册失败
                </span>
                <div className="w-9"></div>
              </div>

              <div className="pt-32 pb-10 px-6 flex flex-col items-center flex-1 w-full overflow-y-auto no-scrollbar">
                {/* Failed Header */}
                <div className="flex flex-col items-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                    <X className="w-8 h-8 text-red-500 fill-current" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">
                    注册申请未通过
                  </h2>
                  <p className="text-sm text-gray-500 text-center px-4">
                    您的账户审核未通过，暂时无法访问。
                  </p>
                </div>

                {/* Error Info Card */}
                <div className="w-full bg-red-900/10 rounded-xl p-5 border border-red-500/20 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1 h-3 bg-red-500 rounded-full"></div>
                      <div className="absolute w-1 h-3 bg-red-500 rounded-full rotate-90"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-red-400 mb-1">
                        审核驳回原因
                      </h4>
                      <p className="text-xs text-red-300/80 leading-relaxed">
                        系统检测到您的手机号已绑定其他区域经销商账号。根据平台规则，同一手机号不能重复注册不同区域。
                      </p>
                    </div>
                  </div>
                </div>

                {/* Support Contact */}
                <div className="w-full space-y-4">
                  <p className="text-xs text-center text-gray-500">
                    如有疑问，请联系平台客服或推荐人
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="h-12 bg-white/5 text-white rounded-xl flex items-center justify-center gap-2 font-medium border border-white/10 hover:bg-white/10 active:scale-95 transition-all shadow-sm">
                      <MessageSquare className="w-4 h-4 text-gray-400" />
                      联系客服
                    </button>
                    <button className="h-12 bg-white/5 text-white rounded-xl flex items-center justify-center gap-2 font-medium border border-white/10 hover:bg-white/10 active:scale-95 transition-all shadow-sm">
                      <User className="w-4 h-4 text-gray-400" />
                      联系推荐人
                    </button>
                  </div>
                </div>

                <div className="flex-1"></div>

                {/* Bottom Action */}
                <div className="w-full space-y-3 pb-8">
                  <button
                    onClick={() => setActivePage("login")}
                    className="w-full h-12 bg-white/10 text-white rounded-full text-base font-bold flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all"
                  >
                    返回登录页
                  </button>
                  <button className="w-full h-12 text-gray-500 text-sm font-medium flex items-center justify-center hover:text-white transition-colors">
                    重新提交申请
                  </button>
                </div>
              </div>
            </div>
          ) : activePage === "chat_detail" ? (
            // Chat Detail View
            <div className="w-full h-full flex flex-col bg-[#F5F5F5] relative">
              <div className="bg-white px-4 pt-12 pb-2.5 flex items-center justify-between border-b border-gray-100 sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActivePage("home")}
                    className="w-8 h-8 -ml-2 hover:bg-gray-50 rounded-full transition-colors flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-900 rotate-180" />
                  </button>
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0 bg-gray-100">
                      {activeChat?.avatarUrl ? (
                        <img
                          src={activeChat.avatarUrl}
                          alt={activeChat?.name || "AI assistant"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Bot className="w-5 h-5 text-gray-500" />
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-900 leading-none">
                        {activeChat?.name || "User"}
                      </span>
                      <span className="text-[10px] text-gray-400 mt-1">
                        {activeChat?.tag || "AI助手"} · 在线
                      </span>
                    </div>
                  </div>
                </div>
                <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600">
                  <Menu className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 px-4 py-4 overflow-y-auto pb-24 bg-[#F5F5F5]">
                <div className="flex flex-col gap-4">
                  {/* Time */}
                  <div className="flex justify-center">
                    <span className="text-[10px] text-gray-400 bg-gray-200/50 px-2 py-0.5 rounded-full">
                      今天 {activeChat?.time || "10:23"}
                    </span>
                  </div>

                  {/* Msg 1 */}
                  <div className="flex items-start gap-3 animate-in slide-in-from-left-2 duration-300 fade-in">
                    <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                      {activeChat?.avatarUrl ? (
                        <img
                          src={activeChat.avatarUrl}
                          alt={activeChat?.name || "AI assistant"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Bot className="w-4 h-4 text-gray-500" />
                      )}
                    </div>
                    <div className="flex flex-col gap-1 max-w-[82%]">
                      <span className="text-[10px] text-gray-500 ml-1">
                        {activeChat?.tag || "AI助手"}
                      </span>
                      <div className="bg-white p-3.5 rounded-2xl rounded-tl-md shadow-sm border border-gray-100 overflow-hidden relative group">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {activeChat?.msg || "消息提醒"}
                        </h3>
                        <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                          {activeChat?.preview ||
                            "我已经为你整理好这条消息的重点内容。"}
                        </p>

                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 flex gap-3 mb-3 active:bg-gray-100 transition-colors cursor-pointer">
                          <div className="w-11 h-11 rounded-xl bg-black flex items-center justify-center shrink-0">
                            {activeChat?.icon ? (
                              <activeChat.icon className="w-5 h-5 text-[#CCFF00]" />
                            ) : (
                              <Sparkles className="w-5 h-5 text-[#CCFF00]" />
                            )}
                          </div>
                          <div className="flex flex-col justify-center min-w-0">
                            <span className="text-xs font-bold text-gray-900">
                              {activeChat?.category || "业务"}处理建议
                            </span>
                            <span className="text-[10px] text-gray-500 truncate">
                              关键指标 {activeChat?.metric || "--"} · 可立即跟进
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            if (activeChat?.category === "选品") {
                              setWorkspaceRole("supplier");
                              setActivePage("supply_center");
                            } else if (activeChat?.category === "经营") {
                              setActivePage("task");
                            } else {
                              setActivePage("workspace");
                            }
                          }}
                          className="w-full h-8 bg-[#CCFF00] text-black text-xs font-bold rounded-lg hover:bg-[#b3ff00] transition-colors shadow-sm active:scale-95"
                        >
                          {activeChat?.btn || "立即处理"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* User reply */}
                  <div className="flex justify-end animate-in slide-in-from-right-2 duration-300 fade-in delay-100 fill-mode-backwards">
                    <div className="max-w-[78%] bg-[#CCFF00] text-black rounded-2xl rounded-tr-md px-3.5 py-2.5 shadow-sm">
                      <p className="text-xs leading-relaxed font-medium">
                        收到，先帮我把重点事项整理一下。
                      </p>
                    </div>
                  </div>

                  {/* Msg 2 */}
                  <div className="flex items-start gap-3 animate-in slide-in-from-left-2 duration-300 fade-in delay-150 fill-mode-backwards">
                    <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                      {activeChat?.avatarUrl ? (
                        <img
                          src={activeChat.avatarUrl}
                          alt={activeChat?.name || "AI assistant"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Bot className="w-4 h-4 text-gray-500" />
                      )}
                    </div>
                    <div className="flex flex-col gap-2 max-w-[82%]">
                      <div className="bg-white p-3.5 rounded-2xl rounded-tl-md shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 text-sm mb-2">
                          我建议你先看这 3 件事
                        </h3>
                        {[
                          `确认${activeChat?.category || "业务"}事项是否需要今天处理`,
                          `查看指标 ${activeChat?.metric || "--"} 背后的明细`,
                          "处理完成后同步到任务看板，避免遗漏",
                        ].map((text, index) => (
                          <div
                            key={text}
                            className="flex items-start gap-2 py-1.5"
                          >
                            <span className="mt-0.5 w-4 h-4 rounded-full bg-[#CCFF00] text-black text-[10px] font-black flex items-center justify-center shrink-0">
                              {index + 1}
                            </span>
                            <span className="text-xs leading-relaxed text-gray-700">
                              {text}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {["查看详情", "标记已读", "稍后处理"].map((action) => (
                          <button
                            key={action}
                            className="h-8 px-3 rounded-full bg-white border border-gray-100 text-[11px] font-bold text-gray-700 shadow-sm active:bg-gray-50"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-3 pt-2 pb-5">
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                    <Plus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 h-9 rounded-full bg-gray-100 px-3 flex items-center">
                    <span className="text-[12px] text-gray-400">
                      输入消息...
                    </span>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                    <Smile className="w-4 h-4" />
                  </button>
                  <button className="h-9 px-3 rounded-full bg-[#CCFF00] text-black text-[12px] font-black">
                    发送
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // Main App View
            <>
              {/* Header - Dynamic based on page config */}
              {(() => {
                // Page Configuration Object
                const pageConfig: Record<
                  string,
                  {
                    title: string;
                    subtitle: string;
                    level: "primary" | "secondary";
                    backTo?: string;
                  }
                > = {
                  // 一级主页面（黑色底）
                  home: {
                    title: "Boss成长助手",
                    subtitle: "Growth Assistant",
                    level: "primary",
                  },
                  task: {
                    title: "搞钱任务",
                    subtitle: "Daily Tasks",
                    level: "primary",
                  },
                  market: {
                    title: "项目市场",
                    subtitle: "Project Market",
                    level: "primary",
                  },
                  standalone_miniapp: {
                    title: "项目小程序",
                    subtitle: "Standalone Mini App",
                    level: "primary",
                  },
                  profile: {
                    title: "个人中心",
                    subtitle: "Personal Center",
                    level: "primary",
                  },
                  workspace: {
                    title: "工作台",
                    subtitle: "Workspace",
                    level: "primary",
                  },

                  // 二级页面（白色底）
                  supply_chain: {
                    title: "供应链看板",
                    subtitle: "Supply Chain Dashboard",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  platform_supplier_management: {
                    title: "供应商管理",
                    subtitle: "Supplier Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  supplier_mgr: {
                    title: "供应商档案",
                    subtitle: "Supplier Archive",
                    level: "secondary",
                    backTo: "supply_chain",
                  },
                  product_audit: {
                    title: "货盘中心",
                    subtitle: "Supply Catalog Center",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  "product-audit-detail": {
                    title: "商品审核详情",
                    subtitle: "Product Audit",
                    level: "secondary",
                    backTo: "product_audit",
                  },
                  supply_center: {
                    title: "供品中心",
                    subtitle: "Supply Center",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  supply_settlement: {
                    title: "供应结算",
                    subtitle: "Supply Settlement",
                    level: "secondary",
                    backTo: purchaseBackTo,
                  },
                  supplier_risk: {
                    title: "风险审核",
                    subtitle: "Risk Audit",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  profit_config: {
                    title: "分润配置",
                    subtitle: "G1-G5分润等级体系设置",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  recruit_config: {
                    title: "招募配置",
                    subtitle: "Supplier Recruiting Commission",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  sales_profit_config: {
                    title: "销售分润",
                    subtitle: "Sales Commission Config",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  product_profit_config: {
                    title: "商品级分润",
                    subtitle: "Product Commission",
                    level: "secondary",
                    backTo: "profit_config",
                  },
                  self_upload: {
                    title: "商品上货",
                    subtitle: "Product Upload",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  invite_supplier: {
                    title: "邀请供应商",
                    subtitle: "Invite Supplier",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  supplier_invite: {
                    title: "供应链邀请",
                    subtitle: "Supply Partner Invitation",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  commission_detail: {
                    title: "分润明细",
                    subtitle: "Commission Detail",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  agent_commission_config: {
                    title: "G1-G5供应商推荐佣金配置",
                    subtitle: "Supplier Referral Commission",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  platform_commission_config: {
                    title: "D1-D5佣金配置",
                    subtitle: "D1-D5渠道体系设置",
                    level: "secondary",
                    backTo: "platform_mode",
                  },
                  invite_chain: {
                    title: "邀请链路",
                    subtitle: "Invite Chain",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  cloud_warehouse: {
                    title: "库存管理",
                    subtitle: "Inventory Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  purchase: {
                    title: "进货采购",
                    subtitle: "Sourcing Purchase Restock",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  weight_management: {
                    title: "权重管理",
                    subtitle: "Weight Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  selection_manifest: {
                    title: "选品清单",
                    subtitle: "Selection Manifest",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  product_library: {
                    title: "商品库",
                    subtitle: "Product Library",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  supply_selection: {
                    title: "货源选品",
                    subtitle: "Supply Selection",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  project_market: {
                    title: "项目市场",
                    subtitle: "Project Market",
                    level: "secondary",
                    backTo: projectMarketBackTo,
                  },
                  agent_market: {
                    title: "渠道项目市场",
                    subtitle: "Channel Project Market",
                    level: "secondary",
                    backTo: agentMarketBackTo,
                  },
                  project_detail: {
                    title: "项目详情",
                    subtitle: "Project Detail",
                    level: "secondary",
                    backTo: projectDetailBackTo,
                  },
                  marketing_center: {
                    title: "营销中心",
                    subtitle: "Marketing Center",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  activity_management: {
                    title: "活动管理",
                    subtitle: "Activity Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  marketing_materials: {
                    title: "营销素材",
                    subtitle: "Marketing Materials",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  agent_management: {
                    title: "渠道管理",
                    subtitle: "Channel Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  order_processing: {
                    title: "订单处理",
                    subtitle: "Order Processing",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  platform_order_management: {
                    title: "订单管理",
                    subtitle: "Order Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  platform_purchase_orders: {
                    title: "采购订单台账",
                    subtitle: "Purchase Order Ledger",
                    level: "secondary",
                    backTo: "supply_settlement",
                  },
                  data_analysis: {
                    title: "数据分析",
                    subtitle: "Data Analysis",
                    level: "secondary",
                    backTo: purchaseBackTo,
                  },
                  financial_settlement: {
                    title: "财务结算",
                    subtitle: "Financial Settlement",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  distribution: {
                    title: "分销管理",
                    subtitle: "Distribution",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  ai_config_center: {
                    title: "AI配置中心",
                    subtitle: "AI Config Center",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  platform_config: {
                    title: "平台设置",
                    subtitle: "Platform Settings",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  platform_supply: {
                    title: "上架配置",
                    subtitle: "Listing Config",
                    level: "secondary",
                    backTo: purchaseBackTo,
                  },
                  product_line_center: {
                    title: "产品线中心",
                    subtitle: "Product Line Center",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  platform_mode: {
                    title: "模式配置",
                    subtitle: "Platform Mode",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  operation_settings: {
                    title: "运营设置",
                    subtitle: "Operation Settings",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  user_management: {
                    title: "用户管理",
                    subtitle: "User Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  team_structure: {
                    title: "团队结构",
                    subtitle: "Team Structure",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  user_profile: {
                    title: "用户画像",
                    subtitle: "User Profile",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  membership: {
                    title: "会员体系",
                    subtitle: "Membership",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  customer_service: {
                    title: "客户服务",
                    subtitle: "Customer Service",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  category_mgr: {
                    title: "商品分类",
                    subtitle: "Category Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  supplier_list: {
                    title: "供应商列表",
                    subtitle: "Supplier List",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  withdrawal_audit: {
                    title: "提现审核",
                    subtitle: "Withdrawal Audit",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  financial_report: {
                    title: "财务报表",
                    subtitle: "Financial Report",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  invite_poster: {
                    title: "邀请海报",
                    subtitle: "Invite Poster",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  agent_mode: {
                    title: "渠道模式",
                    subtitle: "Channel Mode",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  product_operation: {
                    title: "商品运营",
                    subtitle: "Product Operation",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  fortune_store: {
                    title: "财富商店",
                    subtitle: "Fortune Store",
                    level: "secondary",
                    backTo: "market",
                  },
                  ai_video_factory: {
                    title: "AI视频工厂",
                    subtitle: "AI Video Factory",
                    level: "secondary",
                    backTo: "market",
                  },
                  selection_center: {
                    title: "选品中心",
                    subtitle: "Selection Center",
                    level: "secondary",
                    backTo: "market",
                  },
                  mini_selection: {
                    title: "AI智能选品",
                    subtitle: "AI Smart Selection",
                    level: "secondary",
                    backTo: "selection_center",
                  },
                  mini_template: {
                    title: "选品模版库",
                    subtitle: "Template Library",
                    level: "secondary",
                    backTo: "selection_center",
                  },

                  // 营销模块
                  video_showcase: {
                    title: "视频号橱窗",
                    subtitle: "Video Account Showcase",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  knowledge_hub: {
                    title: "知识付费平台",
                    subtitle: "Knowledge Hub",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  shop_management: {
                    title: "小店管理",
                    subtitle: "Shop Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  channel_stores: {
                    title: "多平台店铺",
                    subtitle: "Channel Stores",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  order_management: {
                    title: "订单中心",
                    subtitle: "Order Management",
                    level: "secondary",
                    backTo: purchaseBackTo,
                  },
                  unified_shipping: {
                    title: "统一发货",
                    subtitle: "Unified Shipping",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  data_dashboard: {
                    title: "数据看板",
                    subtitle: "Data Dashboard",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  channel_analytics: {
                    title: "渠道分析",
                    subtitle: "Channel Analytics",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  advanced_tools: {
                    title: "高级工具",
                    subtitle: "Advanced Tools",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 采购/供应链模块
                  s2b2c_purchase: {
                    title: "进货采购",
                    subtitle: "Purchase Order",
                    level: "secondary",
                    backTo: purchaseBackTo,
                  },
                  financial_details: {
                    title: "财务明细",
                    subtitle: "Financial Details",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  logistics_center: {
                    title: "物流中心",
                    subtitle: "Logistics Center",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  smart_replenishment: {
                    title: "智能补货",
                    subtitle: "Smart Replenishment",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  inventory_turnover: {
                    title: "库存周转",
                    subtitle: "Inventory Turnover",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 内容营销模块
                  ai_marketing_materials: {
                    title: "AI营销素材",
                    subtitle: "AI Marketing Materials",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  video_library: {
                    title: "短视频库",
                    subtitle: "Video Library",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  live_script: {
                    title: "直播话术",
                    subtitle: "Live Script",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  moments_content: {
                    title: "朋友圈素材",
                    subtitle: "Moments Content",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  daily_checkin: {
                    title: "每日打卡",
                    subtitle: "Daily Check-in",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  video_account_promoter: {
                    title: "视频号推客",
                    subtitle: "Video Promoter",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  community_script: {
                    title: "社群话术",
                    subtitle: "Community Script",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 私域裂变/团队模块
                  marketing_tasks: {
                    title: "营销任务中心",
                    subtitle: "Marketing Tasks",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  invite_subordinates: {
                    title: "邀请下级",
                    subtitle: "Invite Subordinates",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  fission_activities: {
                    title: "裂变活动",
                    subtitle: "Fission Activities",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  community_operation: {
                    title: "社群运营",
                    subtitle: "Community Operation",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  team_management: {
                    title: "渠道管理",
                    subtitle: "Channel Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  team_data_dashboard: {
                    title: "团队数据",
                    subtitle: "Team Data",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  invite_fission: {
                    title: "邀请裂变",
                    subtitle: "Invite Fission",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  team_training: {
                    title: "团队培训",
                    subtitle: "Team Training",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  profit_statistics: {
                    title: "分润统计",
                    subtitle: "Profit Statistics",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  subordinate_purchase: {
                    title: "下级进货",
                    subtitle: "Subordinate Purchase",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  subordinate_pickup: {
                    title: "提货",
                    subtitle: "Subordinate Pickup",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  team_performance: {
                    title: "团队业绩",
                    subtitle: "Team Performance",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 渠道模块
                  offline_stores: {
                    title: "线下门店",
                    subtitle: "Offline Stores",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  channel_data: {
                    title: "渠道数据",
                    subtitle: "Channel Data",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  offline_channels: {
                    title: "线下渠道",
                    subtitle: "Offline Channels",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  ecommerce_channels: {
                    title: "传统电商",
                    subtitle: "E-commerce Channels",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  smart_order_center: {
                    title: "智能订单中心",
                    subtitle: "Smart Order Center",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  data_cockpit: {
                    title: "数据驾驶舱",
                    subtitle: "Data Cockpit",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 售后/服务模块
                  after_sales_service: {
                    title: "售后服务",
                    subtitle: "After-sales Service",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  after_sales: {
                    title: "售后",
                    subtitle: "After-sales",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  logistics_tracking: {
                    title: "物流追踪",
                    subtitle: "Logistics Tracking",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 新手/教程模块
                  beginner_package: {
                    title: "新手礼包",
                    subtitle: "Beginner Package",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  beginner_tutorial: {
                    title: "新手教程",
                    subtitle: "Beginner Tutorial",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 供应商模块
                  supplier_products: {
                    title: "商品管理",
                    subtitle: "Product Management",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  supplier_product_review: {
                    title: "审核进度",
                    subtitle: "Product Review Status",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  product_analysis: {
                    title: "素材工场",
                    subtitle: "Material Workshop",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  supplier_order_management: {
                    title: "订单管理",
                    subtitle: "Supplier Orders",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  sub_suppliers: {
                    title: "下级供应商",
                    subtitle: "Sub Suppliers",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 订单/结算模块
                  pending_orders: {
                    title: "待处理订单",
                    subtitle: "Pending Orders",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  sales_data: {
                    title: "销售数据",
                    subtitle: "Sales Data",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  pending_settlement: {
                    title: "待结算",
                    subtitle: "Pending Settlement",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  revenue_detail: {
                    title: "收入明细",
                    subtitle: "Revenue Detail",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  withdrawal_apply: {
                    title: "提现申请",
                    subtitle: "Withdrawal Apply",
                    level: "secondary",
                    backTo: "workspace",
                  },
                  commission_income: {
                    title: "佣金收入",
                    subtitle: "Commission Income",
                    level: "secondary",
                    backTo: "workspace",
                  },

                  // 商品详情模块
                  "product-detail": {
                    title: "商品详情",
                    subtitle: "Product Details",
                    level: "secondary",
                    backTo: "workspace",
                  },
                };

                const operationMeta = ROLE_OPERATION_PAGE_META[activePage];
                const basePageConfig =
                  pageConfig[activePage] ||
                  (operationMeta
                    ? {
                        title: operationMeta.title,
                        subtitle: "Operations Center",
                        level: "secondary" as const,
                        backTo: "workspace",
                      }
                    : {
                        title: "未知页面",
                        subtitle: "Unknown Page",
                        level: "secondary" as const,
                        backTo: "workspace",
                      });
                const currentPageConfig =
                  activePage === "platform_supplier_management" &&
                  supplierReviewHeaderMode
                    ? {
                        ...basePageConfig,
                        title:
                          supplierReviewHeaderMode === "creditReport"
                            ? "企业尽调报告"
                            : supplierReviewHeaderMode === "creditMembership"
                              ? "企业信誉会员"
                              : "供应商审核",
                        subtitle:
                          supplierReviewHeaderMode === "creditReport"
                            ? "Due Diligence Report"
                            : supplierReviewHeaderMode === "creditMembership"
                              ? "Credit Membership"
                              : "Supplier Review",
                      }
                    : basePageConfig;

                const isPrimary = currentPageConfig.level === "primary";
                const isImmersiveDetail = activePage === "product-detail";

                return (
                  <div
                    className={
                      activePage === "channel_stores"
                        ? "hidden"
                        : `pt-14 pb-3 px-5 flex justify-between items-center z-10 overflow-hidden transition-all ${
                            isImmersiveDetail
                              ? "absolute left-0 right-0 top-0 bg-transparent border-b border-transparent pointer-events-auto"
                              : `relative shrink-0 ${
                                  isPrimary
                                    ? "bg-black border-b border-[#CCFF00]/10"
                                    : "bg-white border-b border-gray-100"
                                }`
                          }`
                    }
                  >
                    {/* Background Effects */}
                    {isImmersiveDetail ? null : isPrimary ? (
                      <>
                        {/* Cyber Grid for Primary */}
                        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                          <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.4)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                        </div>
                        {/* Neon Accent Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00]/40 to-transparent"></div>
                        {/* Glow Effect */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-8 bg-[#CCFF00] blur-3xl opacity-[0.08]"></div>
                      </>
                    ) : (
                      <>
                        {/* Subtle Grid for Secondary */}
                        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
                          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.4)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                        </div>
                        {/* Simple Border Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                      </>
                    )}

                    {/* Left: Back/Home Buttons or Title */}
                    {isPrimary ? (
                      // Primary: Show title on left
                      <div className="relative z-10">
                        <h1 className="text-[20px] font-black tracking-tight flex items-center gap-2">
                          <span className="text-white">
                            {currentPageConfig.title}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-pulse"></span>
                        </h1>
                        <p className="text-[10px] text-[#CCFF00]/50 mt-0.5 font-bold uppercase tracking-wider">
                          {currentPageConfig.subtitle}
                        </p>
                      </div>
                    ) : (
                      // Secondary: Show back button
                      <div className="flex items-center gap-2 relative z-10">
                        <button
                          onClick={() => {
                            if (!currentPageConfig.backTo) return;
                            setActivePage(currentPageConfig.backTo);
                            // 离开经营类页面后重置动态返回页，避免其他入口误回来源页
                            if (
                              [
                                "s2b2c_purchase",
                                "platform_supply",
                                "order_management",
                                "supply_settlement",
                                "data_analysis",
                              ].includes(activePage)
                            )
                              setPurchaseBackTo("workspace");
                          }}
                          className={`w-9 h-9 rounded-xl border border-black flex items-center justify-center hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all duration-300 group ${
                            isImmersiveDetail
                              ? "bg-black/85 backdrop-blur-md shadow-lg"
                              : "bg-black"
                          }`}
                        >
                          <ArrowLeft className="w-4 h-4 text-[#CCFF00] group-hover:drop-shadow-[0_0_4px_rgba(204,255,0,0.8)]" />
                        </button>
                        <button
                          onClick={() => setActivePage("workspace")}
                          className={`w-9 h-9 rounded-xl border border-black flex items-center justify-center hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all duration-300 group ${
                            isImmersiveDetail
                              ? "bg-black/85 backdrop-blur-md shadow-lg"
                              : "bg-black"
                          }`}
                        >
                          <Home className="w-4 h-4 text-[#CCFF00] group-hover:drop-shadow-[0_0_4px_rgba(204,255,0,0.8)]" />
                        </button>
                      </div>
                    )}

                    {/* Center: Title (for Secondary pages) */}
                    {!isPrimary && (
                      <div className="flex-1 mx-3 relative z-10">
                        <h1
                          className={`text-[16px] font-black leading-none tracking-tight flex items-center gap-2 ${
                            isImmersiveDetail
                              ? "text-black drop-shadow-[0_1px_8px_rgba(255,255,255,0.75)]"
                              : "text-black"
                          }`}
                        >
                          {currentPageConfig.title}
                          <span className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse"></span>
                        </h1>
                        <p
                          className={`text-[10px] mt-1 font-bold uppercase tracking-wider ${
                            isImmersiveDetail
                              ? "text-gray-700 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]"
                              : "text-gray-500"
                          }`}
                        >
                          {currentPageConfig.subtitle}
                        </p>
                      </div>
                    )}

                    {/* Right: Cyberpunk Action Button */}
                    <div className="relative z-10 group">
                      <div
                        className={`flex items-center gap-2 rounded-xl px-3 py-2 shadow-lg transition-all duration-300 ${
                          isImmersiveDetail
                            ? "bg-black/85 backdrop-blur-md border border-black shadow-black/15 group-hover:shadow-[0_0_15px_rgba(204,255,0,0.3)]"
                            : isPrimary
                              ? "bg-[#1a1a1a] border border-[#CCFF00]/20 shadow-black/10 group-hover:shadow-[0_0_15px_rgba(204,255,0,0.3)]"
                              : "bg-black border border-black shadow-black/10 group-hover:shadow-[0_0_15px_rgba(204,255,0,0.3)]"
                        }`}
                      >
                        <div className="flex gap-1">
                          <div className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse"></div>
                          <div
                            className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                          <div
                            className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse"
                            style={{ animationDelay: "0.4s" }}
                          ></div>
                        </div>
                        <div className="w-[1px] h-3 bg-[#CCFF00]/30"></div>
                        <div className="w-4 h-4 rounded-md border border-[#CCFF00]/50 flex items-center justify-center group-hover:border-[#CCFF00] transition-all">
                          <div className="w-1.5 h-1.5 rounded-sm bg-[#CCFF00] group-hover:shadow-[0_0_8px_rgba(204,255,0,0.8)] transition-all"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto bg-white p-[0px]">
                {activePage === "home" ? (
                  <MiniMessagePage
                    onNavigate={(page) => setActivePage(page)}
                    onChatClick={(message) => {
                      setActiveChat(message);
                      setActivePage("chat_detail");
                    }}
                  />
                ) : activePage === "task" ? (
                  <div className="px-5 mt-4 pb-8">
                    {/* 从项目详情「去升级」跳来时，顶部提供返回详情入口 */}
                    {taskBackToProjectId && (
                      <button
                        onClick={() => {
                          setActiveProjectId(taskBackToProjectId);
                          setProjectDetailBackTo("market");
                          setTaskBackToProjectId(null);
                          setActivePage("project_detail");
                        }}
                        className="mb-3 flex w-full items-center gap-2 rounded-xl border border-black bg-white px-3.5 py-2.5 text-left active:bg-slate-50"
                      >
                        <ArrowLeft className="w-3.5 h-3.5 text-black" />
                        <span className="text-[11px] font-black text-black">
                          返回项目详情 ·{" "}
                          {projectMarketData.find(
                            (item) => item.id === taskBackToProjectId,
                          )?.name ?? ""}
                        </span>
                        <span className="ml-auto rounded-md bg-[#CCFF00] px-1.5 py-0.5 text-[9px] font-black text-black">
                          升级后回来申请
                        </span>
                      </button>
                    )}
                    <BossTaskCard />
                    <BossTaskList />
                  </div>
                ) : activePage === "market" ? (
                  <MiniProjectMarket
                    agentLevel={currentBossLevel}
                    initialView={marketInitialView}
                    onNavigate={(page, params) => {
                      if (page === "project_detail") {
                        setActiveProjectId(params?.projectId ?? null);
                        setProjectDetailBackTo("market");
                        // 记录来源页签，详情返回后回到进入前的 tab
                        if (params?.fromView)
                          setMarketInitialView(params.fromView);
                        setActivePage("project_detail");
                        return;
                      }
                      if (page === "s2b2c_purchase") {
                        setActivePage("s2b2c_purchase");
                        return;
                      }
                      if (page === "platform_config") {
                        setActivePage("platform_config");
                        return;
                      }
                      if (page === "agent_market") {
                        setAgentMarketBackTo("market");
                        setActivePage("agent_market");
                        return;
                      }
                      setActivePage(page);
                    }}
                  />
                ) : activePage === "selection_center" ? (
                  <div className="h-full bg-[#F5F7F9] flex flex-col p-4 relative overflow-hidden">
                    <div className="flex items-center mb-6 relative z-10">
                      <button
                        onClick={() => setActivePage("market")}
                        className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm mr-3 hover:bg-gray-50"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <h2 className="text-lg font-black text-gray-900">
                        选品中心
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-4 relative z-10">
                      {/* Card 1: AI Selection */}
                      <div
                        onClick={() => setActivePage("mini_selection")}
                        className="bg-black rounded-3xl p-6 text-white relative overflow-hidden cursor-pointer shadow-xl shadow-purple-900/20 group hover:scale-[1.02] transition-transform duration-300"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 rounded-full blur-[60px] opacity-30 group-hover:opacity-50 transition-opacity"></div>
                        <div className="relative z-10">
                          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 border border-white/20">
                            <Sparkles className="w-6 h-6 text-purple-400" />
                          </div>
                          <h3 className="text-xl font-bold mb-1">
                            AI 智能选品
                          </h3>
                          <p className="text-xs text-gray-400">
                            基于全网大数据的爆款推荐引擎
                          </p>
                        </div>
                        <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                          <ChevronRight className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      {/* Card 2: Template Library */}
                      <div
                        onClick={() => setActivePage("mini_template")}
                        className="bg-white rounded-3xl p-6 relative overflow-hidden cursor-pointer shadow-sm border border-gray-100 group hover:shadow-md transition-all hover:scale-[1.02] duration-300"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div className="relative z-10">
                          <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-4 border border-gray-100">
                            <Layout className="w-6 h-6 text-black" />
                          </div>
                          <h3 className="text-xl font-bold mb-1 text-gray-900">
                            选品模版库
                          </h3>
                          <p className="text-xs text-gray-500">
                            一键套用高转化详情页模版
                          </p>
                        </div>
                        <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activePage === "mini_selection" ? (
                  <MiniSelectionPage
                    currentIdentity="platform"
                    onNavigate={(page) =>
                      page === "back" && setActivePage("selection_center")
                    }
                  />
                ) : activePage === "mini_template" ? (
                  <MiniTemplateSelection
                    onBack={() => setActivePage("selection_center")}
                  />
                ) : activePage === "workspace" ? (
                  // Workspace Content (Matches AI Operator Configuration Center)
                  <div className="px-4 mt-2 mt-[0px] mr-[0px] mb-[20px] ml-[0px]">
                    {/* Role Switcher - Capsule Style */}
                    <div className="flex p-1.5 bg-white border border-gray-100 rounded-full mb-6 relative shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                      {["agent", "supplier", "platform"].map((role) => (
                        <button
                          key={role}
                          onClick={() => {
                            setWorkspaceRole(role as any);
                            setActiveFlowStep(0);
                          }}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold rounded-full transition-all relative z-10 whitespace-nowrap px-3 ${
                            workspaceRole === role
                              ? "bg-black text-[#CCFF00] shadow-lg shadow-black/20"
                              : "text-gray-400 hover:text-gray-900"
                          }`}
                        >
                          {role === "agent" && (
                            <Briefcase className="w-3.5 h-3.5" />
                          )}
                          {role === "supplier" && (
                            <Building className="w-3.5 h-3.5" />
                          )}
                          {role === "platform" && (
                            <Globe className="w-3.5 h-3.5" />
                          )}
                          {role === "agent"
                            ? "我是渠道商"
                            : role === "supplier"
                              ? "我是供应链"
                              : "我是平台"}
                        </button>
                      ))}
                    </div>

                    {/* Dashboard Card - Pro Style */}
                    <div className="rounded-[32px] p-7 bg-black text-white mb-8 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] relative overflow-hidden group cursor-pointer border border-white/10">
                      <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-[#CCFF00] rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
                      <div className="absolute bottom-[-10%] left-[-10%] w-40 h-40 bg-purple-600 rounded-full blur-[60px] opacity-10 duration-500"></div>

                      <div className="flex justify-between items-start mb-8 relative z-10">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm flex items-center gap-1.5">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-pulse"></div>
                              <span className="text-[10px] text-gray-300 font-bold uppercase tracking-wider leading-none pb-[1px]">
                                {workspaceRole === "agent"
                                  ? "Profit Estimate"
                                  : workspaceRole === "supplier"
                                    ? supplierSchemeInfo[supplierScheme].name
                                    : platformSchemeDisplay[platformScheme]
                                        .label}
                              </span>
                            </div>
                          </div>
                          <div className="text-4xl font-black font-mono tracking-tighter text-white leading-none mt-1">
                            {workspaceRole === "agent"
                              ? "¥12,845"
                              : workspaceRole === "supplier"
                                ? "¥45,230"
                                : platformSchemeDisplay[platformScheme].value}
                            <span className="text-lg text-gray-500 font-bold ml-1">
                              {workspaceRole === "platform"
                                ? platformSchemeDisplay[platformScheme].suffix
                                : ".00"}
                            </span>
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                          <div className="absolute inset-0 bg-[#CCFF00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <TrendingUp className="w-6 h-6 text-[#CCFF00] group-hover:text-black relative z-10 stroke-[1.5px]" />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 relative z-10">
                        {workspaceRole === "agent" ? (
                          <>
                            <div>
                              <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
                                进货总额
                              </div>
                              <div className="font-bold text-sm text-gray-200">
                                ¥8.5w
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
                                下级进货
                              </div>
                              <div className="font-bold text-sm text-gray-200">
                                ¥3.2w
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
                                库存货值
                              </div>
                              <div className="font-bold text-sm text-gray-200">
                                ¥12w
                              </div>
                            </div>
                          </>
                        ) : workspaceRole === "supplier" ? (
                          <>
                            <div>
                              <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
                                今日订单
                              </div>
                              <div className="font-bold text-sm text-gray-200">
                                128
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
                                待发货
                              </div>
                              <div className="font-bold text-sm text-gray-200">
                                45
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
                                退款/售后
                              </div>
                              <div className="font-bold text-sm text-gray-200">
                                2
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            {platformSchemeDisplay[platformScheme].stats.map(
                              (stat) => (
                                <div key={stat.label}>
                                  <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
                                    {stat.label}
                                  </div>
                                  <div className="font-bold text-sm text-gray-200">
                                    {stat.value}
                                  </div>
                                </div>
                              ),
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Agent Scheme and Order Level Selectors - Only show for agent role */}
                    {workspaceRole === "agent" && (
                      <div className="mb-6">
                        {/* Compact Row Selectors */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          {/* Agent Scheme Dropdown */}
                          <div className="relative">
                            <label className="text-[10px] font-black text-gray-400 mb-1.5 px-1 uppercase tracking-wider block">
                              运营方案
                            </label>
                            <div className="relative">
                              <select
                                value={agentScheme}
                                onChange={(e) => {
                                  setAgentScheme(e.target.value as any);
                                  setActiveFlowStep(0);
                                }}
                                className="w-full appearance-none bg-white border-2 border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-[11px] font-bold text-gray-900 cursor-pointer hover:border-black focus:border-black focus:outline-none transition-all shadow-sm"
                              >
                                <option value="original">
                                  原版 - 标准综合型
                                </option>
                                <option value="A">方案A - 货源驱动型</option>
                                <option value="B">方案B - 团队驱动型</option>
                                <option value="C">方案C - 营销驱动型 ⭐</option>
                              </select>
                              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>
                          </div>

                          {/* Order Level Dropdown */}
                          <div className="relative">
                            <label className="text-[10px] font-black text-gray-400 mb-1.5 px-1 uppercase tracking-wider block">
                              订单量级
                            </label>
                            <div className="relative">
                              <select
                                value={orderLevel}
                                onChange={(e) =>
                                  setOrderLevel(e.target.value as any)
                                }
                                className="w-full appearance-none bg-white border-2 border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-[11px] font-bold text-gray-900 cursor-pointer hover:border-black focus:border-black focus:outline-none transition-all shadow-sm"
                              >
                                <option value="light">
                                  轻量级 (&lt;50单/天)
                                </option>
                                <option value="standard">
                                  标准级 (50-200单)
                                </option>
                                <option value="professional">
                                  专业级 (&gt;200单/天)
                                </option>
                              </select>
                              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        </div>

                        {/* Agent Scheme Info Card */}
                        <motion.div
                          key={agentScheme}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-3 border border-gray-200"
                        >
                          <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-lg bg-black text-[#CCFF00] flex items-center justify-center shrink-0">
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-[11px] font-black text-gray-900">
                                  {agentScheme === "C"
                                    ? "方案C - 营销驱动型"
                                    : agentScheme === "A"
                                      ? "方案A - 货源驱动型"
                                      : agentScheme === "B"
                                        ? "方案B - 团队驱动型"
                                        : "原版 - 标准综合型"}
                                </h4>
                                {agentScheme === "C" && (
                                  <span className="text-[8px] px-1.5 py-0.5 bg-[#CCFF00] text-black font-black rounded-full">
                                    推荐
                                  </span>
                                )}
                              </div>
                              <p className="text-[9px] text-gray-600 leading-relaxed">
                                {agentScheme === "C"
                                  ? "专注内容营销和私域裂变，适合新媒体运营能力强的渠道商。4个STEP流程，高效简洁。"
                                  : agentScheme === "A"
                                    ? "强调选品能力和库存周转，适合有供应链优势的渠道商。5个STEP流程，精细化管理。"
                                    : agentScheme === "B"
                                      ? "重视团队裂变和社群运营，适合社交能力强的渠道商。5个STEP流程，团队导向。"
                                      : "平衡各个环节，适合普通渠道日常运营。4个STEP流程，全面覆盖。"}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="text-[8px] text-gray-500">
                                  {agentScheme === "C" ||
                                  agentScheme === "original"
                                    ? "4个STEP"
                                    : "5个STEP"}
                                </span>
                                <span className="text-[8px] text-gray-300">
                                  |
                                </span>
                                <span className="text-[8px] text-gray-500">
                                  {agentScheme === "C"
                                    ? "23-25项功能"
                                    : agentScheme === "A"
                                      ? "22-30项功能"
                                      : agentScheme === "B"
                                        ? "25-27项功能"
                                        : "17-25项功能"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    )}

                    {/* Function Modules */}
                    <div className="pt-[0px] pr-[0px] pb-[32px] pl-[0px] px-[0px] py-[24px]">
                      {(() => {
                        const getModules = () => {
                          if (workspaceRole === "agent") {
                            // 根据选择的方案和订单量级返回不同的模块配置

                            // Helper function to build agent modules
                            const buildAgentModules = () => {
                              // 方案C（4步·营销驱动型）【推荐���
                              if (agentScheme === "C") {
                                const step4BaseItems = [
                                  {
                                    name: "知识付费平台",
                                    icon: Crown,
                                    action: () =>
                                      setActivePage("knowledge_hub"),
                                    badge: "NEW",
                                  },
                                  {
                                    name: "视频号橱窗",
                                    icon: Play,
                                    action: () =>
                                      setActivePage("video_showcase"),
                                    badge: null,
                                  },
                                  {
                                    name: "多店铺管理",
                                    icon: Store,
                                    action: () =>
                                      setActivePage("channel_stores"),
                                    badge: "1/3",
                                  },
                                  {
                                    name: "订单中心",
                                    icon: FileText,
                                    action: () =>
                                      setActivePage("order_management"),
                                    badge: null,
                                  },
                                  {
                                    name: "统一发货",
                                    icon: Truck,
                                    action: () =>
                                      setActivePage("unified_shipping"),
                                    badge: null,
                                  },
                                  {
                                    name: "数据看板",
                                    icon: BarChart3,
                                    action: () =>
                                      setActivePage("data_dashboard"),
                                    badge: null,
                                  },
                                ];

                                const step4ProItems = [
                                  {
                                    name: "渠道分析",
                                    icon: TrendingUp,
                                    action: () =>
                                      setActivePage("channel_analytics"),
                                    badge: null,
                                  },
                                  {
                                    name: "高级工具",
                                    icon: Settings,
                                    action: () =>
                                      setActivePage("advanced_tools"),
                                    badge: null,
                                  },
                                ];

                                return [
                                  {
                                    title: "STEP 1. 商品货源",
                                    subtitle: "Products",
                                    items: [
                                      {
                                        name: "进货采购",
                                        icon: ShoppingBag,
                                        action: () =>
                                          setActivePage("s2b2c_purchase"),
                                        badge: null,
                                      },
                                      {
                                        name: "云仓托管",
                                        icon: Package,
                                        action: () =>
                                          setActivePage("cloud_warehouse"),
                                        badge: null,
                                      },
                                      {
                                        name: "财务明细",
                                        icon: Wallet,
                                        action: () =>
                                          setActivePage("financial_details"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 2. 内容营销",
                                    subtitle: "Content Marketing",
                                    items: [
                                      {
                                        name: "AI营销素材",
                                        icon: Sparkles,
                                        action: () =>
                                          setActivePage(
                                            "ai_marketing_materials",
                                          ),
                                        badge: "AI",
                                      },
                                      {
                                        name: "短视频库",
                                        icon: Video,
                                        action: () =>
                                          setActivePage("video_library"),
                                        badge: null,
                                      },
                                      {
                                        name: "直播话术",
                                        icon: MessageSquare,
                                        action: () =>
                                          setActivePage("live_script"),
                                        badge: null,
                                      },
                                      {
                                        name: "朋友圈素材",
                                        icon: ImageIcon,
                                        action: () =>
                                          setActivePage("moments_content"),
                                        badge: null,
                                      },
                                      {
                                        name: "每日打卡",
                                        icon: Calendar,
                                        action: () =>
                                          setActivePage("daily_checkin"),
                                        badge: null,
                                      },
                                      {
                                        name: "视频号推客",
                                        icon: Play,
                                        action: () =>
                                          setActivePage(
                                            "video_account_promoter",
                                          ),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 3. 私域裂变",
                                    subtitle: "Private Domain Fission",
                                    items: [
                                      {
                                        name: "营销任务中心",
                                        icon: Target,
                                        action: () =>
                                          setActivePage("marketing_tasks"),
                                        badge: null,
                                      },
                                      {
                                        name: "邀请下级",
                                        icon: Users,
                                        action: () =>
                                          setActivePage("invite_subordinates"),
                                        badge: null,
                                      },
                                      {
                                        name: "裂变活动",
                                        icon: Gift,
                                        action: () =>
                                          setActivePage("fission_activities"),
                                        badge: null,
                                      },
                                      {
                                        name: "社群运营",
                                        icon: MessageSquare,
                                        action: () =>
                                          setActivePage("community_operation"),
                                        badge: null,
                                      },
                                      {
                                        name: "渠道管理",
                                        icon: Users,
                                        action: () =>
                                          setActivePage("team_management"),
                                        badge: null,
                                      },
                                      {
                                        name: "团队数据",
                                        icon: BarChart3,
                                        action: () =>
                                          setActivePage("team_data_dashboard"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 4. 交易履约",
                                    subtitle: "Transaction",
                                    items:
                                      orderLevel === "professional"
                                        ? [...step4BaseItems, ...step4ProItems]
                                        : step4BaseItems,
                                  },
                                ];
                              }

                              // 原版方案（4步·标准）
                              if (agentScheme === "original") {
                                let step2Items = [
                                  {
                                    name: "知识付费平台",
                                    icon: Crown,
                                    action: () =>
                                      setActivePage("knowledge_hub"),
                                    badge: "NEW",
                                  },
                                  {
                                    name: "视频号橱窗",
                                    icon: Play,
                                    action: () =>
                                      setActivePage("video_showcase"),
                                    badge: null,
                                  },
                                  {
                                    name: "多店铺管理",
                                    icon: Store,
                                    action: () =>
                                      setActivePage("channel_stores"),
                                    badge: "1/3",
                                  },
                                ];

                                if (orderLevel === "light") {
                                  step2Items.push({
                                    name: "订单中心",
                                    icon: FileText,
                                    action: () =>
                                      setActivePage("order_management"),
                                    badge: null,
                                  });
                                } else if (orderLevel === "standard") {
                                  step2Items.push(
                                    {
                                      name: "线下门店",
                                      icon: Building,
                                      action: () =>
                                        setActivePage("offline_stores"),
                                      badge: null,
                                    },
                                    {
                                      name: "订单中心",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage("order_management"),
                                      badge: null,
                                    },
                                    {
                                      name: "渠道数据",
                                      icon: BarChart3,
                                      action: () =>
                                        setActivePage("channel_data"),
                                      badge: null,
                                    },
                                  );
                                } else {
                                  // professional
                                  step2Items.push(
                                    {
                                      name: "线下渠道",
                                      icon: Building,
                                      action: () =>
                                        setActivePage("offline_channels"),
                                      badge: null,
                                    },
                                    {
                                      name: "传统电商",
                                      icon: ShoppingCart,
                                      action: () =>
                                        setActivePage("ecommerce_channels"),
                                      badge: null,
                                    },
                                    {
                                      name: "智能订单中心",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage("smart_order_center"),
                                      badge: "AI",
                                    },
                                    {
                                      name: "数���驾驶舱",
                                      icon: BarChart3,
                                      action: () =>
                                        setActivePage("data_cockpit"),
                                      badge: null,
                                    },
                                    {
                                      name: "高级工具",
                                      icon: Settings,
                                      action: () =>
                                        setActivePage("advanced_tools"),
                                      badge: null,
                                    },
                                  );
                                }

                                return [
                                  {
                                    title: "STEP 1. 采购提货",
                                    subtitle: "Supply",
                                    items: [
                                      {
                                        name: "进货采购",
                                        icon: ShoppingBag,
                                        action: () =>
                                          setActivePage("s2b2c_purchase"),
                                        badge: null,
                                      },
                                      {
                                        name: "库存管理",
                                        icon: Package,
                                        action: () =>
                                          setActivePage("cloud_warehouse"),
                                        badge: null,
                                      },
                                      {
                                        name: "物流中心",
                                        icon: Truck,
                                        action: () =>
                                          setActivePage("logistics_center"),
                                        badge: null,
                                      },
                                      {
                                        name: "财务明细",
                                        icon: Wallet,
                                        action: () =>
                                          setActivePage("financial_details"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 2. 店铺与渠道",
                                    subtitle: "Channels",
                                    items: step2Items,
                                  },
                                  {
                                    title: "STEP 3. 营销推广",
                                    subtitle: "Marketing",
                                    items: [
                                      {
                                        name: "营销任务中心",
                                        icon: Target,
                                        action: () =>
                                          setActivePage("marketing_tasks"),
                                        badge: null,
                                      },
                                      {
                                        name: "AI营销素材",
                                        icon: Sparkles,
                                        action: () =>
                                          setActivePage(
                                            "ai_marketing_materials",
                                          ),
                                        badge: "AI",
                                      },
                                      {
                                        name: "每日打卡",
                                        icon: Calendar,
                                        action: () =>
                                          setActivePage("daily_checkin"),
                                        badge: null,
                                      },
                                      {
                                        name: "邀请裂变",
                                        icon: Share2,
                                        action: () =>
                                          setActivePage("invite_fission"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 4. 团队数据",
                                    subtitle: "Team & Data",
                                    items: [
                                      {
                                        name: "渠道管理",
                                        icon: Users,
                                        action: () =>
                                          setActivePage("team_management"),
                                        badge: null,
                                      },
                                      {
                                        name: "团队培训",
                                        icon: Award,
                                        action: () =>
                                          setActivePage("team_training"),
                                        badge: null,
                                      },
                                      {
                                        name: "分润统计",
                                        icon: Wallet,
                                        action: () =>
                                          setActivePage("profit_statistics"),
                                        badge: null,
                                      },
                                      {
                                        name: "团队数据",
                                        icon: BarChart3,
                                        action: () =>
                                          setActivePage("team_data_dashboard"),
                                        badge: null,
                                      },
                                      {
                                        name: "数据看板",
                                        icon: TrendingUp,
                                        action: () =>
                                          setActivePage("data_dashboard"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                ];
                              }

                              // 方案A（5步·货源驱动型）
                              if (agentScheme === "A") {
                                // STEP 2动态配置
                                let step2Items = [
                                  {
                                    name: "知识付费平台",
                                    icon: Crown,
                                    action: () =>
                                      setActivePage("knowledge_hub"),
                                    badge: "NEW",
                                  },
                                  {
                                    name: "视频号橱窗",
                                    icon: Play,
                                    action: () =>
                                      setActivePage("video_showcase"),
                                    badge: null,
                                  },
                                  {
                                    name: "多店铺管理",
                                    icon: Store,
                                    action: () =>
                                      setActivePage("channel_stores"),
                                    badge: "1/3",
                                  },
                                ];

                                if (orderLevel === "light") {
                                  step2Items.push({
                                    name: "订单中心",
                                    icon: FileText,
                                    action: () =>
                                      setActivePage("order_management"),
                                    badge: null,
                                  });
                                } else if (orderLevel === "standard") {
                                  step2Items.push(
                                    {
                                      name: "订单中心",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage("order_management"),
                                      badge: null,
                                    },
                                    {
                                      name: "线下门店",
                                      icon: Building,
                                      action: () =>
                                        setActivePage("offline_stores"),
                                      badge: null,
                                    },
                                    {
                                      name: "渠道数据",
                                      icon: BarChart3,
                                      action: () =>
                                        setActivePage("channel_data"),
                                      badge: null,
                                    },
                                  );
                                } else {
                                  // professional
                                  step2Items.push(
                                    {
                                      name: "订单中心",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage("order_management"),
                                      badge: null,
                                    },
                                    {
                                      name: "线下渠道",
                                      icon: Building,
                                      action: () =>
                                        setActivePage("offline_channels"),
                                      badge: null,
                                    },
                                    {
                                      name: "传统电商",
                                      icon: ShoppingCart,
                                      action: () =>
                                        setActivePage("ecommerce_channels"),
                                      badge: null,
                                    },
                                    {
                                      name: "智能订单中心",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage("smart_order_center"),
                                      badge: "AI",
                                    },
                                    {
                                      name: "数据驾驶舱",
                                      icon: BarChart3,
                                      action: () =>
                                        setActivePage("data_cockpit"),
                                      badge: null,
                                    },
                                    {
                                      name: "高级工具",
                                      icon: Settings,
                                      action: () =>
                                        setActivePage("advanced_tools"),
                                      badge: null,
                                    },
                                  );
                                }

                                return [
                                  {
                                    title: "STEP 1. 选品进货",
                                    subtitle: "Selection",
                                    items: [
                                      {
                                        name: "进货采购",
                                        icon: ShoppingBag,
                                        action: () =>
                                          setActivePage("s2b2c_purchase"),
                                        badge: null,
                                      },
                                      {
                                        name: "智能补货",
                                        icon: Package,
                                        action: () =>
                                          setActivePage("smart_replenishment"),
                                        badge: "AI",
                                      },
                                      {
                                        name: "财务明细",
                                        icon: Wallet,
                                        action: () =>
                                          setActivePage("financial_details"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 2. 店铺与渠道",
                                    subtitle: "Channels",
                                    items: step2Items,
                                  },
                                  {
                                    title: "STEP 3. 库存物流",
                                    subtitle: "Inventory & Logistics",
                                    items: [
                                      {
                                        name: "库存管理",
                                        icon: Package,
                                        action: () =>
                                          setActivePage("cloud_warehouse"),
                                        badge: null,
                                      },
                                      {
                                        name: "物流中心",
                                        icon: Truck,
                                        action: () =>
                                          setActivePage("logistics_center"),
                                        badge: null,
                                      },
                                      {
                                        name: "库存周转",
                                        icon: BarChart3,
                                        action: () =>
                                          setActivePage("inventory_turnover"),
                                        badge: null,
                                      },
                                      {
                                        name: "统一发货",
                                        icon: Truck,
                                        action: () =>
                                          setActivePage("unified_shipping"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 4. 团队分销",
                                    subtitle: "Team Distribution",
                                    items: [
                                      {
                                        name: "渠道管理",
                                        icon: Users,
                                        action: () =>
                                          setActivePage("team_management"),
                                        badge: null,
                                      },
                                      {
                                        name: "下级进货",
                                        icon: ShoppingCart,
                                        action: () =>
                                          setActivePage("subordinate_purchase"),
                                        badge: null,
                                      },
                                      {
                                        name: "提货",
                                        icon: Package,
                                        action: () =>
                                          setActivePage("subordinate_pickup"),
                                        badge: null,
                                      },
                                      {
                                        name: "团队数据",
                                        icon: BarChart3,
                                        action: () =>
                                          setActivePage("team_data_dashboard"),
                                        badge: null,
                                      },
                                      {
                                        name: "分润统计",
                                        icon: Wallet,
                                        action: () =>
                                          setActivePage("profit_statistics"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 5. 营销推广",
                                    subtitle: "Marketing",
                                    items: [
                                      {
                                        name: "营销任务中心",
                                        icon: Target,
                                        action: () =>
                                          setActivePage("marketing_tasks"),
                                        badge: null,
                                      },
                                      {
                                        name: "AI营销素材",
                                        icon: Sparkles,
                                        action: () =>
                                          setActivePage(
                                            "ai_marketing_materials",
                                          ),
                                        badge: "AI",
                                      },
                                      {
                                        name: "邀请裂变",
                                        icon: Share2,
                                        action: () =>
                                          setActivePage("invite_fission"),
                                        badge: null,
                                      },
                                      {
                                        name: "每日打卡",
                                        icon: Calendar,
                                        action: () =>
                                          setActivePage("daily_checkin"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                ];
                              }

                              // 方案B（5步·团���驱动型）
                              if (agentScheme === "B") {
                                // STEP 4动态配置
                                let step4Items = [
                                  {
                                    name: "知识付费平台",
                                    icon: Crown,
                                    action: () =>
                                      setActivePage("knowledge_hub"),
                                    badge: "NEW",
                                  },
                                  {
                                    name: "视频号橱窗",
                                    icon: Play,
                                    action: () =>
                                      setActivePage("video_showcase"),
                                    badge: null,
                                  },
                                  {
                                    name: "多店铺管理",
                                    icon: Store,
                                    action: () =>
                                      setActivePage("channel_stores"),
                                    badge: "1/3",
                                  },
                                  {
                                    name: "订单中心",
                                    icon: FileText,
                                    action: () =>
                                      setActivePage("order_management"),
                                    badge: null,
                                  },
                                  {
                                    name: "统一发货",
                                    icon: Truck,
                                    action: () =>
                                      setActivePage("unified_shipping"),
                                    badge: null,
                                  },
                                  {
                                    name: "物流追踪",
                                    icon: Truck,
                                    action: () =>
                                      setActivePage("logistics_tracking"),
                                    badge: null,
                                  },
                                ];

                                if (orderLevel === "professional") {
                                  step4Items.push(
                                    {
                                      name: "售后服务",
                                      icon: Settings,
                                      action: () =>
                                        setActivePage("after_sales_service"),
                                      badge: null,
                                    },
                                    {
                                      name: "渠道数据",
                                      icon: BarChart3,
                                      action: () =>
                                        setActivePage("channel_data"),
                                      badge: null,
                                    },
                                  );
                                }

                                return [
                                  {
                                    title: "STEP 1. 快速起步",
                                    subtitle: "Quick Start",
                                    items: [
                                      {
                                        name: "新手礼包",
                                        icon: Gift,
                                        action: () =>
                                          setActivePage("beginner_package"),
                                        badge: "NEW",
                                      },
                                      {
                                        name: "进货采购",
                                        icon: ShoppingBag,
                                        action: () =>
                                          setActivePage("s2b2c_purchase"),
                                        badge: null,
                                      },
                                      {
                                        name: "���仓托管",
                                        icon: Package,
                                        action: () =>
                                          setActivePage("cloud_warehouse"),
                                        badge: null,
                                      },
                                      {
                                        name: "新手教程",
                                        icon: Award,
                                        action: () =>
                                          setActivePage("beginner_tutorial"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 2. 团队裂变",
                                    subtitle: "Team Growth",
                                    items: [
                                      {
                                        name: "邀请下级",
                                        icon: Users,
                                        action: () =>
                                          setActivePage("invite_subordinates"),
                                        badge: null,
                                      },
                                      {
                                        name: "渠道管理",
                                        icon: Users,
                                        action: () =>
                                          setActivePage("team_management"),
                                        badge: null,
                                      },
                                      {
                                        name: "团队培训",
                                        icon: Award,
                                        action: () =>
                                          setActivePage("team_training"),
                                        badge: null,
                                      },
                                      {
                                        name: "下级进货",
                                        icon: ShoppingCart,
                                        action: () =>
                                          setActivePage("subordinate_purchase"),
                                        badge: null,
                                      },
                                      {
                                        name: "团队数据",
                                        icon: BarChart3,
                                        action: () =>
                                          setActivePage("team_data_dashboard"),
                                        badge: null,
                                      },
                                      {
                                        name: "分润统计",
                                        icon: Wallet,
                                        action: () =>
                                          setActivePage("profit_statistics"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 3. 社群运营",
                                    subtitle: "Community",
                                    items: [
                                      {
                                        name: "AI营销素材",
                                        icon: Sparkles,
                                        action: () =>
                                          setActivePage(
                                            "ai_marketing_materials",
                                          ),
                                        badge: "AI",
                                      },
                                      {
                                        name: "社群话术",
                                        icon: MessageSquare,
                                        action: () =>
                                          setActivePage("community_script"),
                                        badge: null,
                                      },
                                      {
                                        name: "每日打卡",
                                        icon: Calendar,
                                        action: () =>
                                          setActivePage("daily_checkin"),
                                        badge: null,
                                      },
                                      {
                                        name: "营销任务中心",
                                        icon: Target,
                                        action: () =>
                                          setActivePage("marketing_tasks"),
                                        badge: null,
                                      },
                                      {
                                        name: "裂变活动",
                                        icon: Gift,
                                        action: () =>
                                          setActivePage("fission_activities"),
                                        badge: null,
                                      },
                                      {
                                        name: "社群运营",
                                        icon: MessageSquare,
                                        action: () =>
                                          setActivePage("community_operation"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                  {
                                    title: "STEP 4. 订单履约",
                                    subtitle: "Fulfillment",
                                    items: step4Items,
                                  },
                                  {
                                    title: "STEP 5. 收益管理",
                                    subtitle: "Revenue",
                                    items: [
                                      {
                                        name: "财务明细",
                                        icon: Wallet,
                                        action: () =>
                                          setActivePage("financial_details"),
                                        badge: null,
                                      },
                                      {
                                        name: "分润统计",
                                        icon: BarChart3,
                                        action: () =>
                                          setActivePage("profit_statistics"),
                                        badge: null,
                                      },
                                      {
                                        name: "数据看板",
                                        icon: TrendingUp,
                                        action: () =>
                                          setActivePage("data_dashboard"),
                                        badge: null,
                                      },
                                    ],
                                  },
                                ];
                              }

                              // 默认返回方案C
                              return buildAgentModules();
                            };

                            return buildAgentModules();
                          } else if (workspaceRole === "supplier") {
                            const supplierModules = [
                              {
                                title: "STEP 1. 货品管理",
                                items: [
                                  {
                                    name: "商品上货",
                                    icon: Plus,
                                    action: () => setActivePage("self_upload"),
                                    badge: 0,
                                  },
                                  {
                                    name: "商品管理",
                                    icon: Package,
                                    action: () =>
                                      setActivePage("supplier_products"),
                                    badge: 0,
                                  },
                                  {
                                    name: "审核进度",
                                    icon: CheckCircle,
                                    action: () =>
                                      setActivePage("supplier_product_review"),
                                    badge: 5,
                                  },
                                  {
                                    name: "素材工场",
                                    icon: ImageIcon,
                                    action: () =>
                                      setActivePage("product_analysis"),
                                    badge: 0,
                                  },
                                ],
                              },
                              {
                                title: "STEP 2. 履约服务",
                                items: [
                                  {
                                    name: "待发货订单",
                                    icon: FileText,
                                    action: () =>
                                      setActivePage("pending_orders"),
                                    badge: 12,
                                  },
                                  {
                                    name: "订单管理",
                                    icon: ShoppingCart,
                                    action: () =>
                                      setActivePage(
                                        "supplier_order_management",
                                      ),
                                    badge: 0,
                                  },
                                  {
                                    name: "售后处理",
                                    icon: AlertCircle,
                                    action: () => setActivePage("after_sales"),
                                    badge: 3,
                                  },
                                  {
                                    name: "物流追踪",
                                    icon: TrendingUp,
                                    action: () =>
                                      setActivePage("logistics_tracking"),
                                    badge: 0,
                                  },
                                ],
                              },
                              {
                                title: "STEP 3. 财务结算",
                                items: [
                                  {
                                    name: "销售业绩",
                                    icon: BarChart3,
                                    action: () => setActivePage("sales_data"),
                                    badge: 0,
                                  },
                                  {
                                    name: "待结算",
                                    icon: Wallet,
                                    action: () =>
                                      setActivePage("pending_settlement"),
                                    badge: "¥4.5w",
                                  },
                                  {
                                    name: "收益明细",
                                    icon: DollarSign,
                                    action: () =>
                                      setActivePage("revenue_detail"),
                                    badge: 0,
                                  },
                                  {
                                    name: "提现申请",
                                    icon: CreditCard,
                                    action: () =>
                                      setActivePage("withdrawal_apply"),
                                    badge: 0,
                                  },
                                ],
                              },
                              {
                                title: "STEP 4. 渠道协同",
                                items: [
                                  {
                                    name: "我的渠道店铺",
                                    icon: Store,
                                    action: () =>
                                      setActivePage("channel_stores"),
                                    badge: "1/3",
                                  },
                                  {
                                    name: "邀请供应商",
                                    icon: Share2,
                                    action: () =>
                                      setActivePage("supplier_invite"),
                                    badge: 0,
                                  },
                                  {
                                    name: "下级供应商",
                                    icon: Users,
                                    action: () =>
                                      setActivePage("sub_suppliers"),
                                    badge: 8,
                                  },
                                  {
                                    name: "团队业绩",
                                    icon: TrendingUp,
                                    action: () =>
                                      setActivePage("team_performance"),
                                    badge: 0,
                                  },
                                  {
                                    name: "分润收益",
                                    icon: Gift,
                                    action: () =>
                                      setActivePage("commission_income"),
                                    badge: "NEW",
                                  },
                                ],
                              },
                            ];
                            if (supplierScheme === "S2") {
                              return [
                                supplierModules[0],
                                supplierModules[3],
                                supplierModules[1],
                                supplierModules[2],
                              ];
                            }
                            if (supplierScheme === "S3") {
                              return [
                                supplierModules[2],
                                supplierModules[1],
                                supplierModules[0],
                                supplierModules[3],
                              ];
                            }
                            return [
                              supplierModules[1],
                              supplierModules[0],
                              supplierModules[2],
                              supplierModules[3],
                            ];
                          } else {
                            // Platform role - Dynamic scheme support with STEP 1 sub-modules
                            const step1 = {
                              title: "STEP 1. 货源供给",
                              subGroups: [
                                {
                                  id: "供应商管理",
                                  title: "供应商管理",
                                  description: "全平台供应商统筹与评级",
                                  icon: "S",
                                  badge: 3,
                                  items: [
                                    {
                                      name: "邀请供应商",
                                      icon: Share2,
                                      action: () =>
                                        setActivePage("invite_supplier"),
                                    },
                                    {
                                      name: "供应商审核",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage("supplier_risk"),
                                      badge: 3,
                                    },
                                    {
                                      name: "供应商列表",
                                      icon: Building,
                                      action: () =>
                                        setActivePage("supplier_mgr"),
                                    },
                                    {
                                      name: "分润配置",
                                      icon: Settings,
                                      action: () =>
                                        setActivePage("profit_config"),
                                      badge: "⭐",
                                    },
                                  ],
                                },
                                {
                                  id: "渠道店铺",
                                  title: "渠道店铺",
                                  description: "多平台店铺、订单与授权统一管理",
                                  icon: "店",
                                  badge: null,
                                  items: [
                                    {
                                      name: "多平台店铺",
                                      icon: Store,
                                      action: () =>
                                        setActivePage("channel_stores"),
                                    },
                                  ],
                                },
                                {
                                  id: "采购仓储",
                                  title: "采购仓储",
                                  description: "平台采购与仓储物流管理",
                                  icon: "W",
                                  badge: null,
                                  items: [
                                    {
                                      name: "进货采购",
                                      icon: ShoppingBag,
                                      action: () =>
                                        setActivePage("s2b2c_purchase"),
                                    },
                                    {
                                      name: "云仓托管",
                                      icon: Package,
                                      action: () =>
                                        setActivePage("cloud_warehouse"),
                                    },
                                    {
                                      name: "物流追踪",
                                      icon: Truck,
                                      action: () =>
                                        setActivePage("logistics_tracking"),
                                    },
                                    {
                                      name: "库存管理",
                                      icon: Box,
                                      action: () =>
                                        setActivePage("inventory_management"),
                                    },
                                  ],
                                },
                                {
                                  id: "商品管理",
                                  title: "商品管理",
                                  description: "商品全生命周期管理",
                                  icon: "P",
                                  badge: 12,
                                  items: [
                                    {
                                      name: "商品上货",
                                      icon: Plus,
                                      action: () =>
                                        setActivePage("self_upload"),
                                    },
                                    {
                                      name: "商品审核",
                                      icon: CheckCircle,
                                      action: () =>
                                        setActivePage("product_audit"),
                                      badge: 12,
                                    },
                                    {
                                      name: "已上架商品",
                                      icon: Box,
                                      action: () =>
                                        setActivePage("supply_center"),
                                    },
                                    {
                                      name: "商品分类",
                                      icon: Tag,
                                      action: () =>
                                        setActivePage("category_mgr"),
                                    },
                                  ],
                                },
                                {
                                  id: "财务管理",
                                  title: "财务管理",
                                  description: "结算分润与资金流转",
                                  icon: "F",
                                  badge: 3,
                                  items: [
                                    {
                                      name: "财务明细",
                                      icon: Wallet,
                                      action: () =>
                                        setActivePage("financial_details"),
                                    },
                                    {
                                      name: "供应商结算",
                                      icon: CreditCard,
                                      action: () =>
                                        setActivePage("supply_settlement"),
                                      badge: 2,
                                    },
                                    {
                                      name: "渠道佣金",
                                      icon: DollarSign,
                                      action: () =>
                                        setActivePage("commission_detail"),
                                    },
                                    {
                                      name: "提现审核",
                                      icon: Clock,
                                      badge: 1,
                                      action: () =>
                                        setActivePage("withdrawal_audit"),
                                    },
                                    {
                                      name: "财务报表",
                                      icon: Database,
                                      action: () =>
                                        setActivePage("financial_report"),
                                    },
                                  ],
                                },
                              ],
                            };

                            const step1E = {
                              ...step1,
                              subGroups: [
                                {
                                  id: "source_supply",
                                  title: "货源供给",
                                  description:
                                    "先定招募机制，再管供应商与三类货盘流转",
                                  icon: "S",
                                  badge: 12,
                                  items: [
                                    {
                                      name: "招募配置",
                                      icon: Settings,
                                      action: () =>
                                        setActivePage("recruit_config"),
                                      badge: "佣",
                                    },
                                    {
                                      name: "供应商管理",
                                      icon: Building2,
                                      action: () =>
                                        setActivePage(
                                          "platform_supplier_management",
                                        ),
                                      badge: 12,
                                    },
                                    {
                                      name: "货盘中心",
                                      icon: Package,
                                      action: () =>
                                        setActivePage("product_audit"),
                                      badge: 12,
                                    },
                                    {
                                      name: "供应结算",
                                      icon: Wallet,
                                      action: () =>
                                        setActivePage("supply_settlement"),
                                      badge: 9,
                                    },
                                  ],
                                },
                                {
                                  id: "channel_stores",
                                  title: "渠道店铺",
                                  description:
                                    "统一管理销售店铺、订单同步与授权状态",
                                  icon: "店",
                                  items: [
                                    {
                                      name: "多平台店铺",
                                      icon: Store,
                                      action: () =>
                                        setActivePage("channel_stores"),
                                    },
                                  ],
                                },
                              ],
                            };

                            // Scheme D: 平衡型 (3+2+3+2)
                            if (platformScheme === "D") {
                              return [
                                step1,
                                {
                                  title: "STEP 2. 平台设置",
                                  subGroups: [
                                    {
                                      id: "sales_ready",
                                      title: "销售准备配置",
                                      description:
                                        "选品采购 · 上架配置 · 店铺装修 · 模式配置",
                                      icon: "P",
                                      items: [
                                        {
                                          name: "进货采购",
                                          icon: ShoppingCart,
                                          action: () =>
                                            setActivePage("purchase"),
                                        },
                                        {
                                          name: "上架配置",
                                          icon: LayoutList,
                                          action: () =>
                                            setActivePage("platform_supply"),
                                        },
                                        {
                                          name: "平台设置",
                                          icon: Palette,
                                          action: () =>
                                            setActivePage("platform_config"),
                                        },
                                        {
                                          name: "模式配置",
                                          icon: Layers,
                                          action: () =>
                                            setActivePage("platform_mode"),
                                        },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  title: "STEP 3. 营销推广",
                                  items: [
                                    {
                                      name: "营销中心",
                                      icon: Zap,
                                      action: () =>
                                        setActivePage("marketing_center"),
                                      badge: 0,
                                    },
                                    {
                                      name: "推广素材",
                                      icon: ImageIcon,
                                      action: () =>
                                        setActivePage("marketing_materials"),
                                      badge: 0,
                                    },
                                    {
                                      name: "活动管理",
                                      icon: Clock,
                                      action: () =>
                                        setActivePage("activity_management"),
                                      badge: 2,
                                    },
                                    {
                                      name: "分销裂变",
                                      icon: Share2,
                                      action: () =>
                                        setActivePage("distribution"),
                                      badge: 0,
                                    },
                                  ],
                                },
                                {
                                  title: "STEP 4. 日常运营",
                                  items: [
                                    {
                                      name: "渠道管理",
                                      icon: User,
                                      action: () =>
                                        setActivePage("agent_management"),
                                      badge: 0,
                                    },
                                    {
                                      name: "订单管理",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage(
                                          "platform_order_management",
                                        ),
                                      badge: 4,
                                    },
                                    {
                                      name: "数据分析",
                                      icon: BarChart3,
                                      action: () =>
                                        setActivePage("data_analysis"),
                                      badge: 0,
                                    },
                                    {
                                      name: "资金结算",
                                      icon: Wallet,
                                      action: () =>
                                        setActivePage("financial_settlement"),
                                      badge: 1,
                                    },
                                  ],
                                },
                              ];
                            }

                            // Scheme E: 集合管理型
                            if (platformScheme === "E") {
                              return [
                                step1E,
                                {
                                  title: "STEP 2. 平台设置",
                                  subGroups: [
                                    {
                                      id: "sales_ready",
                                      title: "销售准备配置",
                                      description:
                                        "选品采购 · 库存管理 · 上架配置 · 模式配置",
                                      icon: "P",
                                      items: [
                                        {
                                          name: "进货采购",
                                          icon: ShoppingCart,
                                          action: () =>
                                            setActivePage("purchase"),
                                        },
                                        {
                                          name: "库存管理",
                                          icon: Package,
                                          action: () =>
                                            setActivePage("cloud_warehouse"),
                                        },
                                        {
                                          name: "上架配置",
                                          icon: LayoutList,
                                          action: () =>
                                            setActivePage("platform_supply"),
                                        },
                                        {
                                          name: "平台设置",
                                          icon: Palette,
                                          action: () =>
                                            setActivePage("platform_config"),
                                        },
                                        {
                                          name: "模式配置",
                                          icon: Layers,
                                          action: () =>
                                            setActivePage("platform_mode"),
                                        },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  title: "STEP 3. 营销推广",
                                  items: [
                                    {
                                      name: "营销中心",
                                      icon: Zap,
                                      action: () =>
                                        setActivePage("marketing_center"),
                                      badge: 0,
                                    },
                                    {
                                      name: "推广素材",
                                      icon: ImageIcon,
                                      action: () =>
                                        setActivePage("marketing_materials"),
                                      badge: 0,
                                    },
                                    {
                                      name: "活动管理",
                                      icon: Clock,
                                      action: () =>
                                        setActivePage("activity_management"),
                                      badge: 2,
                                    },
                                    {
                                      name: "分销裂变",
                                      icon: Share2,
                                      action: () =>
                                        setActivePage("distribution"),
                                      badge: 0,
                                    },
                                  ],
                                },
                                {
                                  title: "STEP 4. 日常运营",
                                  items: [
                                    {
                                      name: "渠道管理",
                                      icon: User,
                                      action: () =>
                                        setActivePage("agent_management"),
                                      badge: 0,
                                    },
                                    {
                                      name: "订单管理",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage(
                                          "platform_order_management",
                                        ),
                                      badge: 4,
                                    },
                                    {
                                      name: "数据分析",
                                      icon: BarChart3,
                                      action: () =>
                                        setActivePage("data_analysis"),
                                      badge: 0,
                                    },
                                    {
                                      name: "资金结算",
                                      icon: Wallet,
                                      action: () =>
                                        setActivePage("financial_settlement"),
                                      badge: 1,
                                    },
                                  ],
                                },
                              ];
                            }

                            // Scheme F: 多Icon操作型
                            if (platformScheme === "F") {
                              return [
                                {
                                  title: "STEP 1. 供给审核",
                                  items: [
                                    {
                                      name: "邀请供应商",
                                      icon: UserCheck,
                                      action: () =>
                                        setActivePage("invite_supplier"),
                                    },
                                    {
                                      name: "供应商审核",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage("supplier_risk"),
                                      badge: 8,
                                    },
                                    {
                                      name: "商品审核",
                                      icon: CheckCircle,
                                      action: () =>
                                        setActivePage("product_audit"),
                                      badge: 12,
                                    },
                                    {
                                      name: "商品发布",
                                      icon: LayoutList,
                                      action: () =>
                                        setActivePage("platform_supply"),
                                    },
                                  ],
                                },
                                {
                                  title: "STEP 2. 商品管理",
                                  items: [
                                    {
                                      name: "供应商列表",
                                      icon: Building2,
                                      action: () =>
                                        setActivePage("supplier_list"),
                                    },
                                    {
                                      name: "已上架商品",
                                      icon: Box,
                                      action: () =>
                                        setActivePage("supply_center"),
                                    },
                                    {
                                      name: "商品分类",
                                      icon: Tag,
                                      action: () =>
                                        setActivePage("category_mgr"),
                                    },
                                    {
                                      name: "分润配置",
                                      icon: Settings,
                                      action: () =>
                                        setActivePage("profit_config"),
                                    },
                                  ],
                                },
                                {
                                  title: "STEP 3. 渠道商营销",
                                  items: [
                                    {
                                      name: "渠道管理",
                                      icon: User,
                                      action: () =>
                                        setActivePage("agent_management"),
                                    },
                                    {
                                      name: "营销中心",
                                      icon: Zap,
                                      action: () =>
                                        setActivePage("marketing_center"),
                                    },
                                    {
                                      name: "活动管理",
                                      icon: Clock,
                                      action: () =>
                                        setActivePage("activity_management"),
                                      badge: 2,
                                    },
                                    {
                                      name: "推广素材",
                                      icon: ImageIcon,
                                      action: () =>
                                        setActivePage("marketing_materials"),
                                    },
                                  ],
                                },
                                {
                                  title: "STEP 4. 交易结算",
                                  items: [
                                    {
                                      name: "订单管理",
                                      icon: FileText,
                                      action: () =>
                                        setActivePage(
                                          "platform_order_management",
                                        ),
                                      badge: 4,
                                    },
                                    {
                                      name: "提现审核",
                                      icon: CreditCard,
                                      action: () =>
                                        setActivePage("withdrawal_audit"),
                                      badge: 9,
                                    },
                                    {
                                      name: "供应结算",
                                      icon: Wallet,
                                      action: () =>
                                        setActivePage("supply_settlement"),
                                      badge: 9,
                                    },
                                    {
                                      name: "财务报表",
                                      icon: Database,
                                      action: () =>
                                        setActivePage("financial_report"),
                                    },
                                  ],
                                },
                              ];
                            }

                            // Scheme G: 流程融合推荐型
                            return [
                              {
                                title: "STEP 1. 商品货源",
                                items: [
                                  {
                                    name: "供应商中心",
                                    icon: Building2,
                                    action: () =>
                                      setActivePage("supplier_list"),
                                  },
                                  {
                                    name: "商品审核",
                                    icon: CheckCircle,
                                    action: () =>
                                      setActivePage("product_audit"),
                                    badge: 12,
                                  },
                                  {
                                    name: "商品发布",
                                    icon: LayoutList,
                                    action: () =>
                                      setActivePage("platform_supply"),
                                  },
                                  {
                                    name: "已上架商品",
                                    icon: Box,
                                    action: () =>
                                      setActivePage("supply_center"),
                                  },
                                ],
                              },
                              {
                                title: "STEP 2. 内容营销",
                                items: [
                                  {
                                    name: "营销中心",
                                    icon: Zap,
                                    action: () =>
                                      setActivePage("marketing_center"),
                                  },
                                  {
                                    name: "推广素材",
                                    icon: ImageIcon,
                                    action: () =>
                                      setActivePage("marketing_materials"),
                                  },
                                  {
                                    name: "活动管理",
                                    icon: Clock,
                                    action: () =>
                                      setActivePage("activity_management"),
                                    badge: 2,
                                  },
                                  {
                                    name: "分销裂变",
                                    icon: Share2,
                                    action: () => setActivePage("distribution"),
                                  },
                                ],
                              },
                              {
                                title: "STEP 3. 私域裂变",
                                items: [
                                  {
                                    name: "渠道管理",
                                    icon: User,
                                    action: () =>
                                      setActivePage("agent_management"),
                                  },
                                  {
                                    name: "用户管理",
                                    icon: Users,
                                    action: () =>
                                      setActivePage("user_management"),
                                  },
                                  {
                                    name: "团队结构",
                                    icon: Award,
                                    action: () =>
                                      setActivePage("team_structure"),
                                  },
                                  {
                                    name: "邀请海报",
                                    icon: ImageIcon,
                                    action: () =>
                                      setActivePage("invite_poster"),
                                  },
                                ],
                              },
                              {
                                title: "STEP 4. 交易履约",
                                items: [
                                  {
                                    name: "订单管理",
                                    icon: FileText,
                                    action: () =>
                                      setActivePage(
                                        "platform_order_management",
                                      ),
                                    badge: 4,
                                  },
                                  {
                                    name: "提现审核",
                                    icon: CreditCard,
                                    action: () =>
                                      setActivePage("withdrawal_audit"),
                                    badge: 9,
                                  },
                                  {
                                    name: "供应结算",
                                    icon: Wallet,
                                    action: () =>
                                      setActivePage("supply_settlement"),
                                    badge: 9,
                                  },
                                  {
                                    name: "数据分析",
                                    icon: BarChart3,
                                    action: () =>
                                      setActivePage("data_analysis"),
                                  },
                                ],
                              },
                            ];
                          }
                        };

                        const modules = getModules();

                        const renderItems = (items: any[]) => (
                          <div className="grid grid-cols-4 gap-y-6 gap-x-2">
                            {items.map((item: any, i) => {
                              const runItem = () => {
                                if (item.action) {
                                  item.action();
                                  return;
                                }

                                if (item.name === "供应商管理") {
                                  setActivePage("supply_chain");
                                  return;
                                }

                                const routeMap: Record<string, any> = {
                                  商品审核: "product_audit",
                                  供品中心: "supply_center",
                                  供应结算: "supply_settlement",
                                  供应商管理: "supply_chain",
                                  商品上货中心: "self_upload",
                                  智能云仓: "cloud_warehouse",
                                  团队管理: "team_management",
                                  渠道管理: workspaceRole === "agent" ? "team_management" : "agent_management",
                                  团队培训: "team_training",
                                  分润统计: "commission_stats",
                                  团队数据: "team_data",
                                  数据看板: "data_dashboard",
                                  营销任务中心: "marketing_tasks",
                                  AI营销素材: "ai_marketing",
                                  每日打卡: "daily_checkin",
                                  邀请裂变: "invite_fission",
                                };
                                if (routeMap[item.name]) {
                                  setActivePage(routeMap[item.name]);
                                }
                              };

                              return (
                                <IconStyleButton
                                  key={i}
                                  icon={item.icon}
                                  name={item.name}
                                  badge={item.badge}
                                  onClick={runItem}
                                />
                              );
                            })}
                          </div>
                        );

                        return (
                          <>
                            {/* View Mode Toggle Header */}
                            <div className="flex items-center justify-between mb-6 px-1">
                              <h3 className="font-black text-sm text-black flex items-center gap-2">
                                <Layout className="w-4 h-4" />
                                运营流程
                              </h3>
                              <div className="flex items-center gap-2">
                                {/* Workspace Scheme Switcher - keep the same entry for every role */}
                                <div className="flex bg-gray-100 p-0.5 rounded-full border border-gray-200 relative">
                                  {workspaceSchemeOptions.map((scheme) => (
                                    <div key={scheme} className="relative">
                                      <button
                                        onClick={() => {
                                          if (workspaceRole === "platform") {
                                            setPlatformScheme(
                                              scheme as "D" | "E" | "F" | "G",
                                            );
                                            setCollapsedGroups(
                                              new Set(["商品管理", "财务管理"]),
                                            );
                                          } else if (workspaceRole === "agent") {
                                            setAgentScheme(
                                              scheme as
                                                | "original"
                                                | "A"
                                                | "B"
                                                | "C",
                                            );
                                          } else {
                                            setSupplierScheme(
                                              scheme as "S1" | "S2" | "S3",
                                            );
                                          }
                                          setActiveFlowStep(0);
                                        }}
                                        onMouseEnter={() =>
                                          setShowSchemeTooltip(scheme)
                                        }
                                        onMouseLeave={() =>
                                          setShowSchemeTooltip(null)
                                        }
                                        className={`w-7 h-6 rounded-full text-[9px] font-black transition-all ${
                                          activeWorkspaceScheme === scheme
                                            ? "bg-[#CCFF00] text-black shadow-sm"
                                            : "text-gray-400 hover:text-gray-600"
                                        }`}
                                      >
                                        {getWorkspaceSchemeLabel(scheme)}
                                      </button>
                                      {showSchemeTooltip === scheme && (
                                        <motion.div
                                          initial={{ opacity: 0, y: 5 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 w-36 pointer-events-none"
                                        >
                                          <div className="bg-black text-white rounded-xl p-2 shadow-2xl border border-white/10">
                                            <div className="flex items-center gap-1 mb-0.5">
                                              <span className="text-[10px] font-black text-[#CCFF00]">
                                                {getWorkspaceSchemeLabel(scheme)}
                                              </span>
                                              <span className="text-[8px] font-bold text-gray-400">
                                                {getWorkspaceSchemeName(scheme)}
                                              </span>
                                            </div>
                                            <div className="text-[8px] text-gray-400 leading-tight">
                                              {getWorkspaceSchemeDesc(scheme)}
                                            </div>
                                          </div>
                                        </motion.div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                                <div className="flex bg-gray-100 p-1 rounded-full border border-gray-200">
                                  <button
                                    onClick={() => setViewMode("list")}
                                    className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all flex items-center gap-1 ${
                                      viewMode === "list"
                                        ? "bg-white text-black shadow-sm border border-gray-100"
                                        : "text-gray-400 hover:text-gray-600"
                                    }`}
                                  >
                                    <List className="w-3 h-3" />
                                    标准列表
                                  </button>
                                  <button
                                    onClick={() => setViewMode("flow")}
                                    className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all flex items-center gap-1 relative overflow-visible ${
                                      viewMode === "flow" || viewMode === "ai"
                                        ? "bg-white text-black shadow-sm border border-gray-100"
                                        : "text-gray-400 hover:text-gray-600"
                                    }`}
                                  >
                                    <div
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setViewMode("ai");
                                      }}
                                      className="absolute -top-2.5 -right-4 px-1.5 py-[1px] bg-gradient-to-r from-[#CCFF00] to-[#00FF9D] text-black text-[8px] font-black rounded-[4px] shadow-[0_0_10px_rgba(204,255,0,0.8)] transform rotate-6 flex items-center gap-[2px] cursor-pointer hover:scale-110 hover:rotate-0 transition-all z-20"
                                    >
                                      <Sparkles className="w-2 h-2" />
                                      Ai版本
                                    </div>
                                    <Layers className="w-3 h-3" />
                                    人工流程
                                  </button>
                                </div>
                              </div>
                            </div>

                            {viewMode === "list" ? (
                              <div className="space-y-8">
                                {modules.map((group, groupIdx) => (
                                  <div key={groupIdx}>
                                    <h4 className="text-xs font-black text-black mb-4 px-1 uppercase tracking-wider flex items-center gap-2 text-[14px]">
                                      <div className="w-1 h-3 bg-[#CCFF00]"></div>
                                      {group.title}
                                    </h4>
                                    {group.subGroups ? (
                                      // STEP 1 with sub-groups
                                      <div className="space-y-6">
                                        {group.subGroups.map(
                                          (subGroup: any) => (
                                            <div key={subGroup.id}>
                                              <div className="flex items-center gap-2 mb-3 px-1">
                                                <div className="w-7 h-7 rounded-full bg-black text-[#CCFF00] flex items-center justify-center text-xs font-black">
                                                  {subGroup.icon}
                                                </div>
                                                <h5 className="text-xs font-bold text-gray-700">
                                                  {subGroup.title}
                                                </h5>
                                                {subGroup.badge && (
                                                  <span className="px-2 py-0.5 bg-red-500 text-white text-[9px] font-black rounded-full">
                                                    {subGroup.badge}
                                                  </span>
                                                )}
                                              </div>
                                              {renderItems(subGroup.items)}
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    ) : (
                                      // Other steps with flat items
                                      <>
                                        {renderItems(group.items)}

                                        {/* 专业级解锁提示 - 仅渠道商角色显示 */}
                                        {workspaceRole === "agent" && (
                                          <>
                                            {/* 方案C - STEP 4 专业级提示 */}
                                            {agentScheme === "C" &&
                                              group.title.includes(
                                                "交易履约",
                                              ) &&
                                              orderLevel === "professional" && (
                                                <motion.div
                                                  initial={{
                                                    opacity: 0,
                                                    y: -10,
                                                  }}
                                                  animate={{ opacity: 1, y: 0 }}
                                                  className="mt-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-400/30 rounded-xl p-3"
                                                >
                                                  <div className="flex items-center gap-2 mb-1">
                                                    <Award className="w-4 h-4 text-yellow-600" />
                                                    <span className="text-[11px] font-black text-yellow-900">
                                                      专业级已解锁
                                                    </span>
                                                  </div>
                                                  <p className="text-[10px] text-yellow-700 leading-relaxed">
                                                    已为您开启「渠道分析」和「高级工具」，助力业务规模化运营！
                                                  </p>
                                                </motion.div>
                                              )}

                                            {/* 方案A - STEP 2 专业级提示 */}
                                            {agentScheme === "A" &&
                                              group.title.includes(
                                                "店铺与渠道",
                                              ) &&
                                              orderLevel === "professional" && (
                                                <motion.div
                                                  initial={{
                                                    opacity: 0,
                                                    y: -10,
                                                  }}
                                                  animate={{ opacity: 1, y: 0 }}
                                                  className="mt-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-400/30 rounded-xl p-3"
                                                >
                                                  <div className="flex items-center gap-2 mb-1">
                                                    <Award className="w-4 h-4 text-blue-600" />
                                                    <span className="text-[11px] font-black text-blue-900">
                                                      专业级已解锁
                                                    </span>
                                                  </div>
                                                  <p className="text-[10px] text-blue-700 leading-relaxed">
                                                    智能订单中心、数据驾驶舱等5项高级功能已开启！
                                                  </p>
                                                </motion.div>
                                              )}

                                            {/* 方案B - STEP 4 专业级提示 */}
                                            {agentScheme === "B" &&
                                              group.title.includes(
                                                "订单履约",
                                              ) &&
                                              orderLevel === "professional" && (
                                                <motion.div
                                                  initial={{
                                                    opacity: 0,
                                                    y: -10,
                                                  }}
                                                  animate={{ opacity: 1, y: 0 }}
                                                  className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-400/30 rounded-xl p-3"
                                                >
                                                  <div className="flex items-center gap-2 mb-1">
                                                    <Award className="w-4 h-4 text-purple-600" />
                                                    <span className="text-[11px] font-black text-purple-900">
                                                      专业级已解锁
                                                    </span>
                                                  </div>
                                                  <p className="text-[10px] text-purple-700 leading-relaxed">
                                                    售后服务和渠道数��分析功能已为您开启！
                                                  </p>
                                                </motion.div>
                                              )}

                                            {/* 原版 - STEP 2 专业级提示 */}
                                            {agentScheme === "original" &&
                                              group.title.includes(
                                                "店铺与渠道",
                                              ) &&
                                              orderLevel === "professional" && (
                                                <motion.div
                                                  initial={{
                                                    opacity: 0,
                                                    y: -10,
                                                  }}
                                                  animate={{ opacity: 1, y: 0 }}
                                                  className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-400/30 rounded-xl p-3"
                                                >
                                                  <div className="flex items-center gap-2 mb-1">
                                                    <Award className="w-4 h-4 text-green-600" />
                                                    <span className="text-[11px] font-black text-green-900">
                                                      专业级已解锁
                                                    </span>
                                                  </div>
                                                  <p className="text-[10px] text-green-700 leading-relaxed">
                                                    数据驾驶舱、智能订单中心等专业功能已开启！
                                                  </p>
                                                </motion.div>
                                              )}
                                          </>
                                        )}
                                      </>
                                    )}
                                  </div>
                                ))}
                              </div>
                            ) : viewMode === "flow" || viewMode === "ai" ? (
                              <div className="space-y-6">
                                {/* Flow Stepper */}
                                <div className="flex overflow-x-auto gap-3 no-scrollbar pb-2 px-1">
                                  {modules.map((group, idx) => (
                                    <button
                                      key={idx}
                                      onClick={() => setActiveFlowStep(idx)}
                                      className={`flex-1 relative flex flex-col justify-between p-3 h-[70px] rounded-2xl border transition-all duration-300 overflow-hidden group ${
                                        activeFlowStep === idx
                                          ? "bg-black border-black shadow-[0_10px_20px_-10px_rgba(204,255,0,0.4)] scale-105 z-10"
                                          : "bg-white border-gray-100 shadow-sm hover:shadow-md hover:scale-105 z-0"
                                      }`}
                                    >
                                      {/* Top: Number + Flow Icon */}
                                      <div className="w-full flex justify-between items-start z-10">
                                        <span
                                          className={`text-[22px] font-black italic leading-none tracking-tighter transition-colors duration-300 ${
                                            activeFlowStep === idx
                                              ? "text-transparent bg-clip-text bg-gradient-to-br from-[#CCFF00] to-[#b3ff00]"
                                              : "text-black"
                                          }`}
                                        >
                                          0{idx + 1}
                                        </span>
                                        {idx < modules.length - 1 && (
                                          <ChevronRight
                                            className={`w-3.5 h-3.5 -mr-1 transition-colors duration-300 ${
                                              activeFlowStep === idx
                                                ? "text-[#CCFF00]/50"
                                                : "text-gray-300"
                                            }`}
                                          />
                                        )}
                                      </div>

                                      {/* Bottom: Title */}
                                      <span
                                        className={`text-[10px] font-bold whitespace-nowrap z-10 transition-colors duration-300 ${
                                          activeFlowStep === idx
                                            ? "text-white"
                                            : "text-black"
                                        }`}
                                      >
                                        {group.title.split(". ")[1] ||
                                          group.title}
                                      </span>

                                      {/* Active Glow Effect */}
                                      {activeFlowStep === idx && (
                                        <>
                                          <div className="absolute top-0 right-0 w-20 h-20 bg-[#CCFF00] rounded-full blur-[40px] opacity-20 pointer-events-none mix-blend-overlay"></div>
                                          <div className="absolute bottom-0 left-0 w-12 h-12 bg-purple-500 rounded-full blur-[30px] opacity-20 pointer-events-none mix-blend-overlay"></div>
                                        </>
                                      )}
                                    </button>
                                  ))}
                                </div>

                                {/* Current Step Content */}
                                <AnimatePresence mode="wait">
                                  <motion.div
                                    key={`${platformScheme}-${activeFlowStep}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="mt-2"
                                  >
                                    {activeFlowStep === 0 &&
                                    modules[0].subGroups ? (
                                      <div className="space-y-6">
                                        {/* Sub Groups */}
                                        {modules[0].subGroups.map(
                                          (group: any, groupIdx: number) => (
                                            <div key={group.id}>
                                              {/* Group Header */}
                                              <div className="flex justify-between items-center mb-5 group relative">
                                                <div className="flex items-center gap-3">
                                                  <div
                                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                                                      groupIdx === 0
                                                        ? "bg-black border border-black"
                                                        : groupIdx === 1
                                                          ? "bg-gray-50 border border-gray-100"
                                                          : "bg-gradient-to-br from-[#CCFF00] to-[#FFD700] border border-[#CCFF00]"
                                                    }`}
                                                  >
                                                    <span
                                                      className={`font-black text-sm transition-colors ${
                                                        groupIdx === 0
                                                          ? "text-[#CCFF00]"
                                                          : groupIdx === 1
                                                            ? "text-gray-900"
                                                            : "text-black"
                                                      }`}
                                                    >
                                                      {group.icon}
                                                    </span>
                                                  </div>
                                                  <div>
                                                    <div className="flex items-center gap-2">
                                                      <h5 className="font-bold text-sm text-black transition-colors">
                                                        {group.title}
                                                      </h5>
                                                    </div>
                                                    <p className="text-[10px] text-gray-400 font-medium">
                                                      {group.description}
                                                    </p>
                                                  </div>
                                                </div>
                                              </div>

                                              {/* Group Items */}
                                              <div className="grid grid-cols-4 gap-4 px-1 mb-8">
                                                {group.items.map(
                                                  (item: any, i: number) => (
                                                    <IconStyleButton
                                                      key={i}
                                                      icon={item.icon}
                                                      name={item.name}
                                                      badge={item.badge}
                                                      onClick={() =>
                                                        item.action &&
                                                        item.action()
                                                      }
                                                    />
                                                  ),
                                                )}
                                              </div>

                                              {/* Divider */}
                                              {groupIdx <
                                                modules[0].subGroups.length -
                                                  1 && (
                                                <div className="w-full h-px bg-gray-100 mb-6"></div>
                                              )}
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    ) : modules[activeFlowStep]?.subGroups ? (
                                      /* 其他有 subGroups 的步骤（如 STEP 2 平台设置）*/
                                      <div className="space-y-6">
                                        {modules[activeFlowStep].subGroups.map(
                                          (group: any, groupIdx: number) => (
                                            <div key={group.id}>
                                              <div className="flex justify-between items-center mb-5 group relative">
                                                <div className="flex items-center gap-3">
                                                  <div
                                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                                                      groupIdx === 0
                                                        ? "bg-black border border-black"
                                                        : "bg-gradient-to-br from-[#CCFF00] to-[#FFD700] border border-[#CCFF00]"
                                                    }`}
                                                  >
                                                    <span
                                                      className={`font-black text-sm transition-colors ${
                                                        groupIdx === 0
                                                          ? "text-[#CCFF00]"
                                                          : "text-black"
                                                      }`}
                                                    >
                                                      {group.icon}
                                                    </span>
                                                  </div>
                                                  <div>
                                                    <h5 className="font-bold text-sm text-black">
                                                      {group.title}
                                                    </h5>
                                                    <p className="text-[10px] text-gray-400 font-medium">
                                                      {group.description}
                                                    </p>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="grid grid-cols-4 gap-4 px-1 mb-8">
                                                {group.items.map(
                                                  (item: any, i: number) => (
                                                    <IconStyleButton
                                                      key={i}
                                                      icon={item.icon}
                                                      name={item.name}
                                                      badge={item.badge}
                                                      onClick={() =>
                                                        item.action &&
                                                        item.action()
                                                      }
                                                    />
                                                  ),
                                                )}
                                              </div>
                                              {groupIdx <
                                                modules[activeFlowStep]
                                                  .subGroups.length -
                                                  1 && (
                                                <div className="w-full h-px bg-gray-100 mb-6"></div>
                                              )}
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    ) : (
                                      modules[activeFlowStep] &&
                                      renderItems(modules[activeFlowStep].items)
                                    )}
                                  </motion.div>
                                </AnimatePresence>
                              </div>
                            ) : (
                              <div className="space-y-6">
                                <div className="bg-[#111] border border-white/10 p-6 rounded-3xl relative overflow-hidden flex flex-col items-center text-center shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)]">
                                  <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#CCFF00] blur-[80px] opacity-10 rounded-full"></div>
                                  <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-purple-600 blur-[80px] opacity-10 rounded-full"></div>

                                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>

                                  <div className="w-16 h-16 bg-[#1A1A1A] rounded-2xl flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(204,255,0,0.15)] border border-[#CCFF00]/20 relative z-10 overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#CCFF00]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <Sparkles className="w-8 h-8 text-[#CCFF00] drop-shadow-[0_0_8px_rgba(204,255,0,0.8)]" />
                                  </div>
                                  <h3 className="text-lg font-black text-white mb-2 relative z-10 tracking-wide">
                                    AI 智能托管中
                                  </h3>
                                  <p className="text-xs text-gray-400 font-medium mb-8 relative z-10 leading-relaxed">
                                    ���为您自动分配今日最优运营策略
                                    <br />
                                    <span className="text-[#CCFF00]/80">
                                      系统正在全速运行中...
                                    </span>
                                  </p>
                                  <div className="grid grid-cols-2 gap-3 w-full relative z-10">
                                    <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 flex flex-col items-center hover:border-[#CCFF00]/30 transition-colors group">
                                      <div className="text-xl font-black text-white mb-1 group-hover:text-[#CCFF00] transition-colors font-mono tracking-tighter">
                                        85<span className="text-sm">%</span>
                                      </div>
                                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                                        转化率预测
                                      </div>
                                    </div>
                                    <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 flex flex-col items-center hover:border-purple-500/30 transition-colors group">
                                      <div className="text-xl font-black text-white mb-1 group-hover:text-purple-400 transition-colors font-mono tracking-tighter">
                                        +120
                                      </div>
                                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                                        建议上新数
                                      </div>
                                    </div>
                                  </div>
                                  <button className="mt-6 w-full py-3.5 rounded-xl text-xs font-black shadow-[0_0_20px_rgba(204,255,0,0.2)] bg-[#CCFF00] text-black hover:bg-[#b3ff00] transition-all relative z-10 flex items-center justify-center gap-2 group">
                                    <Zap className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    开启全自动挂机模式
                                  </button>
                                </div>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>

                    {/* Quick Access - Only for agent role */}
                    {workspaceRole === "agent" && (
                      <div className="mt-6 mb-4">
                        <h3 className="text-[11px] font-black text-gray-400 mb-3 px-1 uppercase tracking-wider">
                          快捷入口
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                          <button
                            onClick={() => setActivePage("beginner_tutorial")}
                            className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-black/20 active:scale-95 transition-all flex flex-col items-center gap-2 group"
                          >
                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Award className="w-5 h-5" />
                            </div>
                            <span className="text-[11px] font-bold text-gray-900">
                              新手教程
                            </span>
                          </button>

                          <button
                            onClick={() => setActivePage("team_training")}
                            className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-black/20 active:scale-95 transition-all flex flex-col items-center gap-2 group"
                          >
                            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Users className="w-5 h-5" />
                            </div>
                            <span className="text-[11px] font-bold text-gray-900">
                              团队培训
                            </span>
                          </button>

                          <button
                            onClick={() => alert("联系客服功能")}
                            className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-black/20 active:scale-95 transition-all flex flex-col items-center gap-2 group"
                          >
                            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Phone className="w-5 h-5" />
                            </div>
                            <span className="text-[11px] font-bold text-gray-900">
                              联系客服
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Todo List */}
                    {workspaceRole !== "platform" && (
                      <div className="mt-2 pb-6">
                        <h3 className="font-black text-sm text-black mb-4 flex items-center gap-2">
                          <List className="w-4 h-4" />
                          待办��项
                        </h3>
                        <div className="space-y-3">
                          <div className="p-4 bg-white border border-gray-100 rounded-[20px] flex items-center justify-between shadow-sm group hover:border-black transition-all">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                              <span className="text-xs font-bold text-gray-700">
                                3 个待发货订单
                              </span>
                            </div>
                            <button className="text-[10px] px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full font-bold group-hover:bg-black group-hover:text-[#CCFF00] transition-colors">
                              去处理
                            </button>
                          </div>
                          <div className="p-4 bg-white border border-gray-100 rounded-[20px] flex items-center justify-between shadow-sm group hover:border-black transition-all">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                              <span className="text-xs font-bold text-gray-700">
                                2 个商品审核
                              </span>
                            </div>
                            <button
                              onClick={() => setActivePage("product_audit")}
                              className="text-[10px] px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full font-bold group-hover:bg-black group-hover:text-[#CCFF00] transition-colors"
                            >
                              去审核
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : activePage === "profile" ? (
                  <ProfilePage
                    workspaceRole={
                      workspaceRole as "agent" | "supplier" | "platform"
                    }
                    robotImage={robotImage}
                  />
                ) : activePage === "supply_selection" ? (
                  <div className="h-full relative z-0">
                    <MiniSelectionPage
                      currentIdentity="platform"
                      transferredProductIds={transferredSelectionProductIds}
                      onTransferredProductIdsChange={
                        setTransferredSelectionProductIds
                      }
                      onNavigate={(page, params) =>
                        handleSelectionNavigate(page, params)
                      }
                    />
                  </div>
                ) : activePage === "product-detail" ? (
                  <div className="h-full relative z-0">
                    <MiniProductDetail
                      productId={activeProductId}
                      productData={activeAuditProduct}
                      onBack={() =>
                        setActivePage(previousPage || "supply_selection")
                      }
                      onAuthAction={handleProductAuthAction}
                      role={workspaceRole}
                    />
                  </div>
                ) : activePage === "selection-managed" ? (
                  <div className="h-full relative z-0">
                    <MiniManagedSelection
                      onBack={() => setActivePage("supply_selection")}
                    />
                  </div>
                ) : activePage === "selection-templates" ? (
                  <div className="h-full relative z-0">
                    <MiniTemplateSelection
                      onBack={() => setActivePage("supply_selection")}
                    />
                  </div>
                ) : activePage === "weight_management" ? (
                  <div className="h-full relative z-0">
                    <MiniWeightManagement
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "product_audit" ? (
                  <div className="h-full relative z-0">
                    <MiniSelectionPage
                      currentIdentity="platform"
                      initialTab="audit"
                      blacklistedAuditProductIds={blacklistedAuditProductIds}
                      onNavigate={(page, params) =>
                        handleSelectionNavigate(page, params)
                      }
                    />
                  </div>
                ) : activePage === "product-audit-detail" ? (
                  <div className="h-full relative z-0">
                    <MiniProductAuditDetail
                      productData={activeAuditProduct}
                      onBack={() => setActivePage("product_audit")}
                      onApproved={(product) => {
                        setApprovedAuditProducts((products) => [
                          product,
                          ...products.filter((item) => item.id !== product.id),
                        ]);
                        setActivePage("supply_center");
                      }}
                      onBlacklisted={(product) => {
                        setBlacklistedAuditProductIds((ids) =>
                          Array.from(new Set([...ids, product.id])),
                        );
                      }}
                    />
                  </div>
                ) : activePage === "supply_center" ? (
                  <div className="h-full relative z-0">
                    <MiniSelectionPage
                      currentIdentity="platform"
                      initialTab="supply"
                      approvedAuditProducts={approvedAuditProducts}
                      onNavigate={(page, params) =>
                        handleSelectionNavigate(page, params)
                      }
                    />
                  </div>
                ) : activePage === "supply_settlement" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplySettlement
                      onNavigate={(page) => setActivePage(page)}
                      salesOrders={managedSalesOrders}
                    />
                  </div>
                ) : activePage === "supplier_risk" ? (
                  <div className="h-full relative z-0">
                    <SupplierRiskAuditView
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "supplier_mgr" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierArchiveList
                      onBack={() => setActivePage("supply_chain")}
                      initialSupplierName={activeSupplier?.name}
                    />
                  </div>
                ) : activePage === "supply_chain" ? (
                  <div className="h-full relative z-0">
                    <div className="absolute top-4 left-4 z-50">
                      <button
                        onClick={() => setActivePage("workspace")}
                        className="w-8 h-8 bg-white/50 backdrop-blur rounded-full flex items-center justify-center shadow-sm border border-gray-200"
                      >
                        <ArrowLeft className="w-5 h-5 text-black" />
                      </button>
                    </div>
                    <MiniSupplyChainPage
                      currentIdentity="platform"
                      onNavigate={(page, params) => {
                        if (page === "supplier_archive") {
                          setActiveSupplier({
                            id: params.id,
                            name: params.name,
                          });
                          setActivePage("supplier_mgr");
                        }
                      }}
                    />
                  </div>
                ) : activePage === "selection_manifest" ? (
                  <div className="h-full relative z-0">
                    <MiniSelectionManifest
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "product_library" ? (
                  <div className="h-full relative z-0">
                    <MiniProductLibrary
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "purchase" ||
                  activePage === "s2b2c_purchase" ? (
                  <div className="h-full relative z-0">
                    <MiniAgentPurchase
                      onBack={() =>
                        setActivePage(
                          platformOrderPurchaseIntent
                            ? "platform_order_management"
                            : purchaseBackTo,
                        )
                      }
                      role={workspaceRole}
                      initialProductIds={pendingPurchaseProductIds}
                      initialProducts={pendingPurchaseProducts}
                      publishedProductIds={publishedPurchaseProductIds}
                      platformOrderPurchaseIntent={platformOrderPurchaseIntent}
                      onPlatformOrderIntentConsumed={() =>
                        setPlatformOrderPurchaseIntent(null)
                      }
                      onProcurementCompleted={
                        handlePlatformProcurementCompleted
                      }
                      onProcurementCreated={handlePlatformProcurementCreated}
                      onProcurementProgress={handlePlatformProcurementProgress}
                      onNavigate={(page, params) => {
                        if (page === "project_detail") {
                          setActiveProjectId(params?.projectId || null);
                          setProjectDetailBackTo("s2b2c_purchase");
                          setActivePage("project_detail");
                        } else if (page === "project_market") {
                          setProjectMarketBackTo("s2b2c_purchase");
                          setMarketInitialView("mine");
                          setActivePage("project_market");
                        } else if (page === "platform_config") {
                          setPreviousPage(activePage);
                          setActivePage("platform_config");
                        } else if (page === "s2b2c_purchase") {
                          setActivePage("s2b2c_purchase");
                          // 可以在这里传递项目ID参数
                        } else if (page === "platform_supply") {
                          setPreviousPage(activePage);
                          setActiveListingProduct(params?.productData || null);
                          setActiveListingSection(params?.focus || null);
                          setActivePage("platform_supply");
                        } else if (page === "product-detail") {
                          setPreviousPage(activePage); // 记录当前页面
                          setActiveProductId(params?.productId || null);

                          // 增强跨境商品数据
                          let productData = params?.productData;
                          if (productData?.productType === "cross-border") {
                            const cost = productData.cost || 100;
                            const retail = productData.price || cost * 2;
                            const cpsRate = 40;
                            const cpsCommission = Math.round(
                              retail * (cpsRate / 100),
                            );
                            const extraProfit = retail - cost - cpsCommission;

                            productData = {
                              ...productData,
                              images: [
                                productData.image,
                                productData.image,
                                productData.image,
                              ],
                              pricing: {
                                cost: cost,
                                cpsCommission: cpsCommission,
                                cpsRate: cpsRate,
                                retail: retail,
                                extraProfit: extraProfit,
                              },
                              specs: [
                                { id: "spec1", name: "标准装", stock: 500 },
                                { id: "spec2", name: "超值装", stock: 300 },
                              ],
                              stats: {
                                sales: "5.6w+",
                                rating: 4.9,
                                reviewCount: 1256,
                                aiScore: 94,
                              },
                              supplier: {
                                name: productData.supplier || "跨境直采供应链",
                                avatar:
                                  "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
                                level: "跨境KA商家",
                                score: 4.9,
                              },
                              channels: [
                                "天猫国际",
                                "抖音跨境",
                                "京东国际",
                                "平台会员",
                              ],
                              tags: [
                                "正品保障",
                                "海关监管",
                                "原产地直采",
                                "保税仓发货",
                              ],
                              aiAnalysis: {
                                reason:
                                  "跨境保健���类目近期搜索量环比上涨450%，该产品为海外原装进口，具备海关监管码，建议作为引流爆品。囤货模式相比CPS每件多赚¥" +
                                  extraProfit +
                                  "，月销500件预计多赚¥" +
                                  (extraProfit * 500).toLocaleString() +
                                  "。",
                              },
                            };
                          }

                          setActiveAuditProduct(productData);
                          setActivePage("product-detail");
                        }
                      }}
                      initialProjectId={null}
                    />
                  </div>
                ) : activePage === "project_market" ? (
                  <div className="h-full relative z-0">
                    <MiniProjectMarket
                      agentLevel={currentBossLevel}
                      initialView={marketInitialView}
                      onNavigate={(page, params) => {
                        if (page === "project_detail") {
                          setActiveProjectId(params?.projectId || null);
                          setProjectDetailBackTo("project_market");
                          // 记录来源页签，详情返回后回到进入前的 tab
                          if (params?.fromView)
                            setMarketInitialView(params.fromView);
                          setActivePage("project_detail");
                        } else if (page === "s2b2c_purchase") {
                          setActivePage("s2b2c_purchase");
                        } else if (page === "platform_config") {
                          setActivePage("platform_config");
                        } else if (page === "agent_market") {
                          setAgentMarketBackTo("project_market");
                          setActivePage("agent_market");
                        }
                      }}
                    />
                  </div>
                ) : activePage === "standalone_miniapp" ? (
                  /* 工具栏「项目小程序」选择打开：独立项目小程序全屏呈现，顶部可切换、胶囊关闭返回来源页 */
                  <div className="h-full relative z-20">
                    <ProjectMiniProgram
                      project={
                        projectMarketData.find(
                          (item) => item.id === activeProjectId,
                        ) ?? projectMarketData[0]
                      }
                      onClose={() => setActivePage(standaloneMiniAppBackTo)}
                    />
                  </div>
                ) : activePage === "agent_market" ? (
                  <div className="h-full relative z-0">
                    <MiniAgentProjectMarket
                      onOpen={(project) => {
                        setActiveProjectId(project.id);
                        setProjectDetailBackTo("agent_market");
                        setActivePage("project_detail");
                      }}
                      onPromote={(project) => {
                        setPurchaseBackTo("agent_market");
                        setActivePage("s2b2c_purchase");
                      }}
                      onApplyAuth={(project) => {
                        setActiveProjectId(project.id);
                        setProjectDetailBackTo("agent_market");
                        setActivePage("project_detail");
                      }}
                    />
                  </div>
                ) : activePage === "project_detail" ? (
                  <div className="h-full relative z-20">
                    <MiniProjectDetail
                      projectId={activeProjectId || ""}
                      onBack={() => setActivePage(projectDetailBackTo)}
                      onApplySuccess={() => {
                        // 申请提交后直达项目市场的申请记录页签，查看审核时间线
                        setMarketInitialView("applications");
                        setActivePage("market");
                      }}
                      onNavigate={(page) => {
                        // 从项目详情进入经营类页面时记录来源，返回可回到项目详情继续经营
                        if (
                          [
                            "s2b2c_purchase",
                            "platform_supply",
                            "order_management",
                            "supply_settlement",
                            "data_analysis",
                          ].includes(page)
                        ) {
                          setPurchaseBackTo("project_detail");
                        }
                        // 「去升级」跳任务页时记录来源项目，任务页顶部提供返回详情入口
                        if (page === "task" && activeProjectId) {
                          setTaskBackToProjectId(activeProjectId);
                        }
                        setActivePage(page);
                      }}
                      agentLevel={currentBossLevel}
                    />
                  </div>
                ) : activePage === "cloud_warehouse" ? (
                  <div className="h-full relative z-0">
                    <MiniAgentWarehouse
                      onBack={() => setActivePage("workspace")}
                      role={workspaceRole}
                      initialPickupOrderId={pendingPickupOrderId}
                      inventoryAdjustments={platformInventoryAdjustments}
                      platformPickupOrders={[
                        ...managedChannelOrders,
                        ...managedRetailOrders,
                        ...managedSalesOrders,
                      ]
                        .filter((order) => order.status === "待渠道提货")
                        .flatMap((order) => order.products.flatMap((product) => {
                          const required = Number(product.quantity.replace(/[^\d.]/g, "")) || 0;
                          const picked = (order.pickupAllocations ?? []).filter((allocation) => allocation.productName === product.name).reduce((total, allocation) => total + allocation.quantity, 0);
                          const remaining = Math.max(0, required - picked);
                          return remaining > 0 ? [{ id: order.id, productId: product.productId || product.name, productName: product.name, productImage: orderProductImageByName[product.name], sku: product.sku, quantity: remaining, status: order.status }] : [];
                        }))}
                      onPlatformOrderPickupCompleted={
                        (result) => {
                          handlePlatformOrderPickupCompleted(result);
                          setPendingPickupOrderId(null);
                        }
                      }
                    />
                  </div>
                ) : activePage === "self_upload" ? (
                  <div className="h-full relative z-0">
                    <MiniSelfUpload onBack={() => setActivePage("workspace")} />
                  </div>
                ) : activePage === "knowledge_hub" ? (
                  <div className="h-full relative z-0">
                    <MiniKnowledgePlatform
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "video_showcase" ? (
                  <div className="h-full relative z-0">
                    <MiniVideoShowcase
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "shop_management" ? (
                  <div className="h-full relative z-0">
                    <MiniShopManagement
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "channel_stores" ? (
                  <div className="h-full relative z-0">
                    <ChannelStoresManagement
                      role={workspaceRole === "platform" ? "platform" : "agent"}
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "order_management" ||
                  activePage === "smart_order_center" ? (
                  <div className="h-full relative z-0">
                    <MiniOrderCenter
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "invite_chain" ? (
                  <div className="h-full relative z-0 pt-[0px] pr-[0px] pb-[-20px] pl-[0px]">
                    <MiniSupplierInviteChain
                      onBack={() => setActivePage("workspace")}
                      levels={agentLevels}
                    />
                  </div>
                ) : activePage === "commission_detail" ? (
                  <div className="h-full relative z-0">
                    <MiniAgentCommission
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "agent_commission_config" ? (
                  <div className="h-full relative z-0">
                    <MiniAgentCommissionConfig
                      onBack={() => setActivePage("workspace")}
                      mode="profit"
                    />
                  </div>
                ) : activePage === "platform_commission_config" ? (
                  <div className="h-full relative z-0">
                    <MiniAgentCommissionConfig
                      onBack={() => setActivePage("platform_mode")}
                      mode="distribution"
                    />
                  </div>
                ) : activePage === "withdrawal_audit" ? (
                  <div className="h-full relative z-0">
                    <MiniWithdrawalAudit
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "financial_report" ? (
                  <div className="h-full relative z-0">
                    <MiniFinancialReport
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "category_mgr" ? (
                  <div className="h-full relative z-0">
                    <MiniCategoryManage
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "supplier_list" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierList
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "platform_supplier_management" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformSupplierManagement
                      onBack={() => setActivePage("workspace")}
                      onNavigate={(page) => setActivePage(page)}
                      onReviewModeChange={setSupplierReviewHeaderMode}
                    />
                  </div>
                ) : activePage === "profit_config" ||
                  activePage === "recruit_config" ||
                  activePage === "sales_profit_config" ? (
                  <div className="h-full relative z-0">
                    <MiniProfitConfigNew
                      onBack={() => setActivePage("workspace")}
                      levels={agentLevels}
                      onUpdateLevels={setAgentLevels}
                      purchaseProducts={purchaseProducts}
                      onNavigate={(page) => setActivePage(page)}
                      configContext={
                        activePage === "recruit_config"
                          ? "recruit"
                          : activePage === "sales_profit_config"
                            ? "sales"
                            : "profit"
                      }
                    />
                  </div>
                ) : activePage === "product_profit_config" ? (
                  <div className="h-full relative z-0">
                    <MiniProfitConfigNew
                      onBack={() => setActivePage("profit_config")}
                      levels={agentLevels}
                      onUpdateLevels={setAgentLevels}
                      purchaseProducts={purchaseProducts}
                      onNavigate={(page) => setActivePage(page)}
                      directToProductConfig={true}
                    />
                  </div>
                ) : activePage === "invite_supplier" ? (
                  <div className="h-full relative z-0">
                    <MiniInviteSupplier
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "marketing_tasks" ? (
                  <div className="h-full relative z-0">
                    <MiniMarketingTasks
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "ai_marketing" ? (
                  <div className="h-full relative z-0">
                    <MiniAIMarketing
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "daily_checkin" ? (
                  <div className="h-full relative z-0">
                    <MiniDailyCheckin
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "invite_fission" ? (
                  <div className="h-full relative z-0">
                    <MiniInviteFission
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "team_management" ? (
                  <div className="h-full relative z-0">
                    <AgentChannelManagement
                      onBack={() => setActivePage("workspace")}
                      onNavigate={setActivePage}
                    />
                  </div>
                ) : activePage === "team_training" ? (
                  <div className="h-full relative z-0">
                    <MiniTeamTraining
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "commission_stats" ||
                  activePage === "profit_statistics" ? (
                  <div className="h-full relative z-0">
                    <MiniCommissionStats
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "team_data" ||
                  activePage === "team_data_dashboard" ? (
                  <div className="h-full relative z-0">
                    <MiniTeamData onBack={() => setActivePage("workspace")} />
                  </div>
                ) : activePage === "data_dashboard" ? (
                  <div className="h-full relative z-0">
                    <MiniDataDashboard
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "fortune_store" ? (
                  <div className="h-full relative z-0">
                    <MiniFortuneStore onBack={() => setActivePage("market")} />
                  </div>
                ) : activePage === "ai_video_factory" ? (
                  <div className="h-full relative z-0">
                    <MiniVideoFactory onBack={() => setActivePage("market")} />
                  </div>
                ) : activePage === "marketing_center" ? (
                  <div className="h-full relative z-0">
                    <MiniMarketingCenter
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "activity_management" ? (
                  <div className="h-full relative z-0">
                    <MiniActivityManagement
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "marketing_materials" ? (
                  <div className="h-full relative z-0">
                    <MiniMarketingMaterials
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "platform_product_center" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformProductCenter onNavigate={setActivePage} />
                  </div>
                ) : activePage === "product_line_center" ? (
                  <div className="h-full relative z-0">
                    <MiniProductLineCenter onNavigate={setActivePage} />
                  </div>
                ) : activePage === "platform_supply" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformSupply
                      onNavigate={(page, params) => {
                        if (page === "platform_config")
                          setPreviousPage(activePage);
                        setActivePage(page);
                      }}
                      initialProduct={activeListingProduct}
                      initialSection={activeListingSection}
                      onPublished={(product) => {
                        setPublishedPurchaseProductIds((ids) =>
                          Array.from(new Set([...ids, product.id])),
                        );
                      }}
                    />
                  </div>
                ) : activePage === "supplier_products" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierProducts onNavigate={setActivePage} />
                  </div>
                ) : activePage === "supplier_product_review" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierProducts
                      initialTab="review"
                      onNavigate={setActivePage}
                    />
                  </div>
                ) : activePage === "product_analysis" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierAnalysis />
                  </div>
                ) : activePage === "pending_orders" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierPendingOrders />
                  </div>
                ) : activePage === "supplier_order_management" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierPendingOrders
                      initialTab="all"
                      title="订单管理"
                    />
                  </div>
                ) : activePage === "after_sales" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierAfterSales />
                  </div>
                ) : activePage === "logistics_tracking" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierLogistics />
                  </div>
                ) : activePage === "sales_data" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierSalesData />
                  </div>
                ) : activePage === "pending_settlement" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierPendingSettlement onNavigate={setActivePage} />
                  </div>
                ) : activePage === "revenue_detail" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierRevenueDetail />
                  </div>
                ) : activePage === "withdrawal_apply" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierWithdrawalApply />
                  </div>
                ) : activePage === "supplier_invite" ? (
                  <div className="h-full relative z-0">
                    <MiniSupplierInvite />
                  </div>
                ) : activePage === "sub_suppliers" ? (
                  <div className="h-full relative z-0">
                    <MiniSubSuppliers />
                  </div>
                ) : activePage === "team_performance" ? (
                  <div className="h-full relative z-0">
                    <MiniTeamPerformance />
                  </div>
                ) : activePage === "commission_income" ? (
                  <div className="h-full relative z-0">
                    <MiniCommissionIncome />
                  </div>
                ) : activePage === "knowledge_hub" ? (
                  <div className="h-full relative z-0">
                    <MiniKnowledgeHub />
                  </div>
                ) : activePage === "platform_dashboard" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformDashboard />
                  </div>
                ) : activePage === "agent_management" ? (
                  <div className="h-full relative z-0">
                    {workspaceRole === "agent" ? <AgentChannelManagement onBack={() => setActivePage("workspace")} onNavigate={setActivePage} /> :
                    <MiniChannelManagement
                      onBack={() => setActivePage("workspace")}
                      onNavigate={setActivePage}
                    />}
                  </div>
                ) : activePage === "order_processing" ? (
                  <div className="h-full relative z-0">
                    <MiniOrderProcessing
                      onBack={() => setActivePage("workspace")}
                      onNavigateToPurchase={(params) => {
                        // 旧版订单页保留完整的订单详情和履约弹层，补货动作继续带入采购页。
                        if (params?.batchIds && params.batchIds.length) {
                          setPendingPurchaseProductIds(params.batchIds);
                        }
                        setActivePage("s2b2c_purchase");
                      }}
                    />
                  </div>
                ) : activePage === "platform_purchase_orders" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformPurchaseOrders
                      onBack={() => setActivePage("supply_settlement")}
                    />
                  </div>
                ) : activePage === "platform_order_management" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformOrderManagement
                      onBack={() => setActivePage("workspace")}
                      onBeginPickup={(order) => {
                        setPendingPickupOrderId(order.id);
                        setActivePage("cloud_warehouse");
                      }}
                      channelOrders={managedChannelOrders}
                      retailOrders={managedRetailOrders}
                      salesOrders={managedSalesOrders}
                      onUpdateOrder={updateManagedPlatformOrder}
                      onBeginProcurement={handleBeginPlatformProcurement}
                      inventoryByProduct={platformInventoryByProduct}
                      onInventoryDispatched={handleInventoryDispatched}
                    />
                  </div>
                ) : activePage === "data_analysis" ? (
                  <div className="h-full relative z-0">
                    <MiniDataAnalysis
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "financial_settlement" ? (
                  <div className="h-full relative z-0">
                    <MiniFinancialSettlement
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "distribution" ? (
                  <div className="h-full relative z-0">
                    <MiniDistribution
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "ai_config_center" ? (
                  <div className="h-full relative z-0">
                    <MiniAIConfigCenter
                      onBack={() => setActivePage("workspace")}
                      initialTab={aiConfigTab}
                    />
                  </div>
                ) : activePage === "platform_mode" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformBuild
                      onBack={() => setActivePage("workspace")}
                      onNavigate={(page, params) => setActivePage(page)}
                    />
                  </div>
                ) : activePage === "user_management" ? (
                  <div className="h-full relative z-0">
                    <MiniUserManagement
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "team_structure" ? (
                  <div className="h-full relative z-0">
                    <MiniTeamStructure
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "user_profile" ? (
                  <div className="h-full relative z-0">
                    <MiniUserProfile
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "membership" ? (
                  <div className="h-full relative z-0">
                    <MiniMembership onBack={() => setActivePage("workspace")} />
                  </div>
                ) : activePage === "customer_service" ? (
                  <div className="h-full relative z-0">
                    <MiniCustomerService
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "invite_poster" ? (
                  <div className="h-full relative z-0">
                    <MiniInvitePoster
                      onBack={() => setActivePage("workspace")}
                      levels={agentLevels}
                    />
                  </div>
                ) : activePage === "platform_config" ? (
                  <div className="h-full relative z-0">
                    <MiniPlatformConfig
                      onBack={() => setActivePage(previousPage || "workspace")}
                    />
                  </div>
                ) : activePage === "operation_settings" ? (
                  <div className="h-full relative z-0">
                    <MiniOperationSettings
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : activePage === "agent_mode" ? (
                  <div className="h-full relative z-0">
                    <MiniAgentMode onBack={() => setActivePage("workspace")} />
                  </div>
                ) : activePage === "product_operation" ? (
                  <div className="h-full relative z-0">
                    <MiniProductOperation
                      onBack={() => setActivePage("workspace")}
                    />
                  </div>
                ) : ROLE_OPERATION_PAGE_IDS.includes(
                    activePage as (typeof ROLE_OPERATION_PAGE_IDS)[number],
                  ) ? (
                  <MiniRoleOperationsPage
                    pageId={activePage}
                    role={workspaceRole}
                  />
                ) : (
                  <>
                    {/* 渠道商页面组件 */}
                    <AgentPages
                      activePage={activePage}
                      setActivePage={setActivePage}
                    />
                    <AgentTeamPages
                      activePage={activePage}
                      setActivePage={setActivePage}
                    />
                    <AgentDataPages
                      activePage={activePage}
                      setActivePage={setActivePage}
                    />

                    {/* 如果以上组件都返回null，则显示默认消息页面 */}
                    {![
                      "product_selection",
                      "smart_selection",
                      "purchase_order",
                      "financial_details",
                      "ai_marketing_materials",
                      "daily_checkin",
                      "team_management",
                      "team_training",
                      "beginner_tutorial",
                      "marketing_tasks",
                      "order_management",
                      "data_dashboard",
                      "team_data_dashboard",
                      "profit_statistics",
                    ].includes(activePage) && (
                      // Default Home (Message List)
                      <>
                        {/* Hot Q&A Section */}
                        <div className="px-5 mt-4 mb-6">
                          <div className="flex justify-between items-center mb-4">
                            <div className="relative inline-block">
                              <h2 className="text-[17px] font-black text-black relative z-0 tracking-wide flex items-center gap-2">
                                <Zap
                                  className="w-4 h-4 text-[#CCFF00]"
                                  style={{
                                    filter:
                                      "drop-shadow(0 0 4px rgba(204, 255, 0, 0.6))",
                                  }}
                                />
                                <span>任务看板</span>
                              </h2>
                            </div>
                            <div className="w-5 h-5 bg-black rounded-[6px] flex items-center justify-center">
                              <div className="w-2 h-2 bg-[#CCFF00] rounded-[1px]"></div>
                            </div>
                          </div>

                          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 p-[0px]">
                            {[
                              {
                                title: "待审商品",
                                count: 12,
                                desc: "商品上架申请",
                                icon: Package,
                                page: "product_audit",
                                accentColor: "#3B82F6",
                              },
                              {
                                title: "��驻审批",
                                count: 5,
                                desc: "新供应商审核",
                                icon: Building,
                                page: "supplier_audit",
                                accentColor: "#A855F7",
                              },
                              {
                                title: "风险预警",
                                count: 2,
                                desc: "资质异常提醒",
                                icon: AlertCircle,
                                page: "risk_view",
                                accentColor: "#EF4444",
                              },
                            ].map((task, i) => (
                              <div
                                key={i}
                                onClick={() => setActivePage(task.page)}
                                className="w-[150px] h-[86px] flex-shrink-0 bg-white rounded-2xl p-3.5 border-2 border-gray-200 flex flex-col justify-between relative overflow-hidden active:scale-95 transition-all group cursor-pointer hover:border-[#CCFF00] hover:shadow-lg"
                              >
                                {/* 底纹效果 */}
                                <div className="absolute inset-0 opacity-[0.03]">
                                  <div
                                    className="absolute top-0 right-0 w-20 h-20 rounded-full blur-3xl"
                                    style={{
                                      backgroundColor: task.accentColor,
                                    }}
                                  ></div>
                                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#CCFF00] rounded-full blur-2xl"></div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-transparent"></div>

                                {/* 左上角装饰 */}
                                <div
                                  className="absolute top-0 left-0 w-12 h-12 opacity-10"
                                  style={{
                                    background: `linear-gradient(135deg, ${task.accentColor} 0%, transparent 100%)`,
                                  }}
                                ></div>

                                <div className="flex justify-between items-start relative z-10">
                                  <div className="flex flex-col">
                                    <span className="font-black text-[13px] text-black group-hover:text-[#CCFF00] transition-colors">
                                      {task.title}
                                    </span>
                                    <span className="text-[10px] text-gray-500 font-medium mt-0.5">
                                      {task.desc}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 mt-2 relative z-10">
                                  <div
                                    className={`h-1.5 w-1.5 rounded-full ${task.count > 0 ? "animate-pulse shadow-[0_0_6px_rgba(204,255,0,0.8)]" : "bg-gray-300"}`}
                                    style={{
                                      backgroundColor:
                                        task.count > 0
                                          ? task.accentColor
                                          : undefined,
                                    }}
                                  ></div>
                                  <span
                                    className={`text-[10px] font-bold ${task.count > 0 ? "text-black" : "text-gray-400"}`}
                                  >
                                    {task.count} 项待处理
                                  </span>
                                </div>

                                {/* 右下角极光绿装饰线 */}
                                <div className="absolute bottom-0 right-0 w-16 h-0.5 bg-gradient-to-l from-[#CCFF00]/30 to-transparent"></div>
                              </div>
                            ))}
                          </div>
                        </div>
                        {/*


��
                  </div>
                </div>

                {/* Message List */}
                        <div className="px-2 space-y-1">
                          {[
                            {
                              name: "小财神",
                              tag: "财务官",
                              tagColor: "bg-[#FFF8E1] text-[#F57F17]",
                              time: "昨天 08:30",
                              msg: "昨日收益已到账，请核对",
                              btn: "查看账目",
                              badge: 5,
                              sub: "为您核对了昨天的流水，共计营收 12,580 元",
                            },
                            {
                              name: "Boss小秘",
                              tag: "Boss助理",
                              tagColor: "bg-[#E0F2F1] text-[#004D40]",
                              time: "昨天 09:45",
                              msg: "今日日程安排已更新",
                              btn: "查看日报",
                              btnYellow: true,
                              badge: 1,
                              sub: "Boss，今天有3个重要会议，请注意查看",
                            },
                            {
                              name: "心心",
                              tag: "业务管家",
                              tagColor: "bg-[#F5F5F5] text-gray-600",
                              time: "昨天 10:30",
                              msg: "本周客户增长趋势",
                              btn: "查看报表",
                              badge: 2,
                              sub: "本周新增客�� 128 人，环比增长 15%",
                            },
                            {
                              name: "陈院长",
                              tag: "成长教练",
                              tagColor: "bg-[#E0F7FA] text-[#006064]",
                              time: "昨天 10:30",
                              msg: "今日成长计划已生成",
                              btn: "查看计划",
                              badge: 6,
                              sub: "主要是陪伴boss成长，制定成长计划后的跟踪执行等",
                            },
                            {
                              name: "买买",
                              tag: "选品官",
                              tagColor: "bg-[#FFF3E0] text-[#E65100]",
                              time: "昨天 11:15",
                              msg: "请先完成供应商入驻申请",
                              btn: "去申请",
                              badge: 1,
                              sub: "需要完善企业信息后方可对接供应链",
                            },
                            {
                              name: "小���师",
                              tag: "天赋潜能分析师",
                              tagColor: "bg-[#F3E8FF] text-[#7E22CE]",
                              time: "昨天 10:30",
                              msg: "测��测，自己做什么更挣钱",
                              btn: "MBTI测试",
                              badge: 6,
                              sub: "亲，测试越详细，给你的养成计划越精准",
                            },
                          ].map((item, i) => (
                            <motion.div
                              layout
                              key={i}
                              onClick={() => {
                                setActiveChat(item);
                                setActivePage("chat_detail");
                              }}
                              className="group flex gap-3 px-4 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 active:bg-gray-100 transition-all cursor-pointer relative"
                            >
                              <div className="relative flex-shrink-0">
                                {/* Custom Avatars with Growth/Identity Theme */}
                                <div className="relative transition-transform duration-300 group-hover:scale-105">
                                  {item.name === "小财神" && (
                                    <ImageWithFallback
                                      src="https://images.unsplash.com/photo-1760328249114-9010f6065b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHJlbmRlciUyMGNoYXJhY3RlciUyMGN1dGUlMjBib3klMjBidXNpbmVzcyUyMHN1aXQlMjBjYXJ0b29ufGVufDF8fHx8MTc2OTY1OTk0NXww&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="小财神"
                                      className="w-[48px] h-[48px] rounded-full object-cover shadow-md border-2 border-white bg-amber-50"
                                    />
                                  )}
                                  {item.name === "Boss小秘" && (
                                    <ImageWithFallback
                                      src="https://images.unsplash.com/photo-1634896941598-b6b500a502a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHJlbmRlciUyMGNoYXJhY3RlciUyMGN1dGUlMjBnaXJsJTIwb2ZmaWNlJTIwYXNzaXN0YW50JTIwY2FydG9vbnxlbnwxfHx8fDE3Njk2NTk5NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="Boss小秘"
                                      className="w-[48px] h-[48px] rounded-full object-cover shadow-md border-2 border-white bg-emerald-50"
                                    />
                                  )}
                                  {item.name === "心心" && (
                                    <ImageWithFallback
                                      src="https://images.unsplash.com/photo-1733765601550-0d79dc6566e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHJlbmRlciUyMGNoYXJhY3RlciUyMGN1dGUlMjBnaXJsJTIwcGluayUyMGhlYXJ0JTIwbG92ZSUyMGNhcnRvb258ZW58MXx8fHwxNzY5NjU5OTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="心心"
                                      className="w-[48px] h-[48px] rounded-full object-cover shadow-md border-2 border-white bg-rose-50"
                                    />
                                  )}
                                  {item.name === "陈院长" && (
                                    <ImageWithFallback
                                      src="https://images.unsplash.com/photo-1743247299142-8f1c919776c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHJlbmRlciUyMGNoYXJhY3RlciUyMGRvY3RvciUyMG1hbGUlMjBjYXJ0b29ufGVufDF8fHx8MTc2OTY1OTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="陈院长"
                                      className="w-[48px] h-[48px] rounded-full object-cover shadow-md border-2 border-white bg-cyan-50"
                                    />
                                  )}
                                  {item.name === "买买" && (
                                    <ImageWithFallback
                                      src="https://images.unsplash.com/photo-1662234295822-3074512098c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHJlbmRlciUyMGNoYXJhY3RlciUyMGdpcmwlMjBmYXNoaW9uJTIwc2hvcHBpbmclMjBjYXJ0b29ufGVufDF8fHx8MTc2OTY1OTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="买买"
                                      className="w-[48px] h-[48px] rounded-full object-cover shadow-md border-2 border-white bg-orange-50"
                                    />
                                  )}
                                  {item.name === "小法师" && (
                                    <ImageWithFallback
                                      src="https://images.unsplash.com/photo-1628260412297-a3377e45006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHJlbmRlciUyMGNoYXJhY3RlciUyMGJveSUyMHRlY2glMjBnbGFzc2VzJTIwY3JlYXRpdmUlMjBjYXJ0b29ufGVufDF8fHx8MTc2OTY1OTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="小法师"
                                      className="w-[48px] h-[48px] rounded-full object-cover shadow-md border-2 border-white bg-purple-50"
                                    />
                                  )}

                                  {/* Identity Indicator */}
                                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full border border-gray-100 flex items-center justify-center shadow-sm">
                                    <TrendingUp className="w-3 h-3 text-blue-600" />
                                  </div>
                                </div>

                                {/* Notification Badge */}
                                {item.badge > 0 && (
                                  <div className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white font-bold shadow-sm z-10">
                                    {item.badge}
                                  </div>
                                )}
                              </div>

                              <div className="flex-1 min-w-0 flex flex-col justify-center">
                                <div className="flex justify-between items-center mb-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-[15px] text-gray-900 group-hover:text-blue-600 transition-colors">
                                      {item.name}
                                    </span>
                                    <span
                                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium border ${
                                        item.tag === "VIP"
                                          ? "bg-amber-50 text-amber-600 border-amber-100"
                                          : item.tag === "NEW"
                                            ? "bg-green-50 text-green-600 border-green-100"
                                            : "bg-gray-50 text-gray-500 border-gray-100"
                                      }`}
                                    >
                                      {item.tag}
                                    </span>
                                  </div>
                                  <span className="text-[11px] text-gray-400 font-medium">
                                    {item.time}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between gap-4">
                                  <div className="flex-1 min-w-0">
                                    <p className="text-[12px] text-gray-600 font-medium truncate mb-0.5">
                                      {item.msg}
                                    </p>
                                    <div className="flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                      <p className="text-[10px] text-gray-400 truncate">
                                        {item.sub || "成长计���进行中..."}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Action Button / Status */}
                                  <div className="flex-shrink-0">
                                    <div
                                      className={`
                                h-7 px-3 rounded-full flex items-center gap-1 text-[11px] font-bold shadow-sm transition-all
                                ${
                                  item.btnYellow
                                    ? "bg-[#EBFF00] text-black hover:bg-[#D4E600]"
                                    : "bg-gray-900 text-white hover:bg-gray-800"
                                }
                              `}
                                    >
                                      <span>{item.btn}</span>
                                      <ChevronRight className="w-3 h-3 opacity-60" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>

              {/* Cyberpunk AI Flow Switcher / Editor Area - Only visible in AI Flow mode */}
              {activePage === "workspace" && viewMode === "ai" && (
                <div className="absolute inset-y-0 right-0 pointer-events-none z-[90] flex justify-end items-center pr-[15px]">
                  {/* AI Flow Switcher - Modern Clean Palette */}
                  <div className="pointer-events-auto flex flex-col items-center gap-2 bg-white backdrop-blur-xl border border-gray-200 rounded-[24px] py-3 px-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.08)] relative group/palette transition-all duration-300 hover:border-gray-300 hover:shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
                    {/* Background */}
                    <div className="absolute inset-0 rounded-[24px] bg-gradient-to-b from-gray-50 via-transparent to-gray-50 opacity-50 pointer-events-none"></div>

                    {/* 1. 页面装修 (Page Decor) */}
                    <button
                      onClick={() => {
                        setAiConfigTab("miniapp");
                        setActivePage("ai_config_center");
                      }}
                      className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-gray-100 transition-all"
                    >
                      <div className="absolute inset-0 rounded-2xl bg-gray-50 opacity-0 group-hover:opacity-100 transition-colors"></div>
                      <Layout className="w-4 h-4 text-gray-600 group-hover:text-gray-900 transition-colors relative z-10" />
                      <span className="text-[8px] text-gray-500 group-hover:text-gray-900 font-bold relative z-10 tracking-wider">
                        装修
                      </span>

                      {/* Tooltip */}
                      <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none font-bold flex items-center gap-2 shadow-lg">
                        页面装修{" "}
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                      </div>
                    </button>

                    <div className="w-6 h-[1px] bg-gray-200"></div>

                    {/* 2. 渠道模式 (Agent Mode) */}
                    <button
                      onClick={() => {
                        setAiConfigTab("agent");
                        setActivePage("ai_config_center");
                      }}
                      className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-blue-50 transition-all"
                    >
                      <div className="absolute inset-0 rounded-2xl bg-blue-50 opacity-0 group-hover:opacity-100 transition-colors"></div>
                      <Users className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors relative z-10" />
                      <span className="text-[8px] text-gray-500 group-hover:text-blue-600 font-bold relative z-10 tracking-wider">
                        渠道商
                      </span>

                      {/* Tooltip */}
                      <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none font-bold flex items-center gap-2 shadow-lg">
                        渠道模式{" "}
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      </div>
                    </button>

                    <div className="w-6 h-[1px] bg-gray-200"></div>

                    {/* 3. 操盘SOP (Operation SOP) */}
                    <button
                      onClick={() => {
                        setAiConfigTab("sop");
                        setActivePage("ai_config_center");
                      }}
                      className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-purple-50 transition-all"
                    >
                      <div className="absolute inset-0 rounded-2xl bg-purple-50 opacity-0 group-hover:opacity-100 transition-colors"></div>
                      <Check className="w-4 h-4 text-gray-600 group-hover:text-purple-600 transition-colors relative z-10" />
                      <span className="text-[8px] text-gray-500 group-hover:text-purple-600 font-bold relative z-10 tracking-wider">
                        SOP
                      </span>

                      {/* Tooltip */}
                      <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none font-bold flex items-center gap-2 shadow-lg">
                        操盘SOP{" "}
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                      </div>
                    </button>

                    <div className="w-6 h-[1px] bg-gray-200"></div>

                    {/* 4. 全局向导 (Global Guide) */}
                    <button
                      onClick={() => {
                        setAiConfigTab("wizard");
                        setActivePage("ai_config_center");
                      }}
                      className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all shadow-sm"
                    >
                      <Sparkles className="w-4 h-4 text-amber-600 relative z-10" />
                      <span className="text-[8px] text-amber-600 font-bold relative z-10 tracking-wider">
                        向导
                      </span>

                      {/* Tooltip */}
                      <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none shadow-lg font-bold flex items-center gap-2">
                        全局向导{" "}
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {authProgressProduct && (
                <AuthApplyModal
                  isOpen={showAuthProgressModal}
                  onClose={() => setShowAuthProgressModal(false)}
                  product={authProgressProduct}
                  projectContext={{
                    mode:
                      authProgressProduct.projectName ||
                      authProgressProduct.authProject
                        ? "single"
                        : "multi",
                    currentProjectId: authProgressProduct.projectId,
                    currentProjectName:
                      authProgressProduct.projectName ||
                      authProgressProduct.authProject,
                    availableProjectsCount: 1,
                    inviterLevel: "D2",
                    applicantBossLevel: 3,
                  }}
                  userRole="agent"
                  onConfirm={() => setShowAuthProgressModal(false)}
                />
              )}

              {/* Bottom Navigation */}
              {["home", "task", "market", "workspace", "profile"].includes(
                activePage,
              ) && (
                <div className="absolute bottom-0 left-0 w-full z-[100]">
                  <div className="w-full bg-black px-4 pb-[22px] pt-[14px] flex items-center justify-between rounded-t-[24px] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/5 relative mt-0">
                    {/* Cyber Line */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent blur-[1px]"></div>

                    {[
                      {
                        id: "home",
                        icon: MessageSquare,
                        label: "消息",
                      },
                      {
                        id: "task",
                        icon: CheckCircle,
                        label: "任务",
                      },
                      {
                        id: "workspace",
                        icon: Grid,
                        label: "工作台",
                      },
                      {
                        id: "market",
                        icon: ShoppingBag,
                        label: "市场",
                      },
                      { id: "profile", icon: User, label: "我的" },
                    ].map((tab, index) => {
                      const Icon = tab.icon;
                      const isActive = activePage === tab.id;
                      const isMiddle = index === 2;

                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActivePage(tab.id)}
                          className={`relative flex flex-col items-center justify-center transition-all duration-300 group flex-1 ${isMiddle ? "-mt-8" : ""}`}
                        >
                          {isMiddle ? (
                            // Middle Button (Workspace) - "Reactor Core"
                            // 激活时才用荧光绿实底，非激活黑底绿图标，避免与当前页高亮形成双绿混淆
                            <div className="relative flex flex-col items-center">
                              <div className="relative group-active:scale-95 transition-transform duration-200">
                                <div
                                  className={`absolute inset-0 bg-[#CCFF00] rounded-[18px] blur transition-opacity duration-300 ${isActive ? "opacity-40 animate-pulse" : "opacity-15"}`}
                                ></div>
                                <div
                                  className={`w-12 h-12 rounded-[18px] flex items-center justify-center border-[4px] border-black relative z-10 transition-all duration-300 ${
                                    isActive
                                      ? "shadow-[0_0_20px_rgba(204,255,0,0.3)] bg-[#CCFF00] text-black"
                                      : "bg-[#111] text-[#CCFF00]"
                                  }`}
                                >
                                  <Icon className="w-6 h-6" strokeWidth={2.5} />
                                </div>
                              </div>
                              <span
                                className={`text-[9px] font-black mt-1.5 transition-colors tracking-wide ${isActive ? "text-[#CCFF00]" : "text-gray-500 group-hover:text-[#CCFF00]"}`}
                              >
                                {tab.label}
                              </span>
                            </div>
                          ) : (
                            // Other Buttons
                            <div className="relative flex flex-col items-center gap-1">
                              {isActive && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#CCFF00]/10 rounded-full blur-md" />
                              )}
                              <Icon
                                className={`w-5 h-5 transition-all duration-300 relative z-10 ${
                                  isActive
                                    ? "text-[#CCFF00] drop-shadow-[0_0_5px_rgba(204,255,0,0.5)]"
                                    : "text-gray-600 group-hover:text-gray-400"
                                }`}
                                strokeWidth={isActive ? 2.5 : 2}
                              />
                              <span
                                className={`text-[9px] font-medium transition-colors relative z-10 ${isActive ? "text-[#CCFF00]" : "text-gray-600"}`}
                              >
                                {tab.label}
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </CartBadgeProvider>
    </LevelProvider>
  );
}
