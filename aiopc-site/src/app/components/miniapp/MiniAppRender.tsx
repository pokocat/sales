import { useEffect, useState } from "react"; // force recompile v13 - 简化为2种风格：cyber+minimal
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
  Clock,
  AlertCircle,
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
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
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
import { MiniAgentPurchase } from "./MiniAgentPurchase";
import { MiniAgentWarehouse } from "./MiniAgentWarehouse";
import { CartBadgeProvider } from "./CartBadgeContext";
import { LevelProvider } from "./context/LevelContext";
import { MiniMarketingTasks } from "./MiniMarketingTasks";
import { MiniAIMarketing } from "./MiniAIMarketing";
import { MiniDailyCheckin } from "./MiniDailyCheckin";
import { MiniInviteFission } from "./MiniInviteFission";
import { MiniTeamManagement } from "./MiniTeamManagement";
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
import { MiniProjectMarket } from "./MiniProjectMarket";import { MiniProjectDetail, ProjectMiniProgram } from "./MiniProjectDetail";import { MiniAgentProjectMarket } from "./MiniAgentProjectMarket";
import { addBossGrowth, bossState, getBossInfo, getBossLevel, orderMgmtIntent, projectMarketData, setOrderMgmtIntent, subscribeBossState } from "./projectData";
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
import { MiniSupplierSalesData, MiniSupplierPendingSettlement, MiniSupplierRevenueDetail, MiniSupplierWithdrawalApply } from "./MiniSupplierFinancePages";
import { MiniSupplierInvite, MiniSubSuppliers, MiniTeamPerformance, MiniCommissionIncome } from "./MiniSupplierTeamPages";
import MiniKnowledgeHub from "./MiniKnowledgeHub";
import MiniPlatformDashboard from "./MiniPlatformDashboard";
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
  MiniProfitConfigNew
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
  roleCategory?: 'company' | 'agent'; // 添加角色分类
  upgradeCondition?: string; // 添加晋升条件
}

const supplierOrders = [
  {
    id: "PO20260831001", settlementId: "S202608-001", supplierId: "wang", source: "dropship",
    orderedAt: "8/31 09:18", shippedAt: "8/31 15:40", status: "已发货",
    products: [
      { name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "12件", image: "https://images.unsplash.com/photo-1729708273852-b63222c8b35d?w=400" },
      { name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "18件", image: mockProducts.find((p) => p.id === "SAAS001")?.image || "" },
      { name: "维生素B族复合片", sku: "120片/瓶 · 蓝标", quantity: "20件", image: mockProducts.find((p) => p.id === "MEDICINE001")?.image || "" },
    ],
    subOrders: [
      { orderId: "A202608310092", agentName: "李老板", recipientName: "张明", recipientPhone: "1380826", recipientCity: "杭州", status: "已发货", amount: "¥2,532",
        products: [
          { name: "万益蓝高纯 EPA 鱼油 60粒", quantity: "6件", amount: "¥1,200" },
          { name: "益生菌高端营养套装", quantity: "6件", amount: "¥1,332" },
        ] },
      { orderId: "A202608310093", agentName: "王经理", recipientName: "李娜", recipientPhone: "1393344", recipientCity: "上海", status: "部分退款", amount: "¥5,670",
        products: [
          { name: "益生菌高端营养套装", quantity: "6件", amount: "¥6,750", refund: "−¥1,080" },
        ] },
      { orderId: "A202608310094", agentName: "李老板", recipientName: "陈晨", recipientPhone: "1361234", recipientCity: "广州", status: "已发货", amount: "¥4,380",
        products: [
          { name: "维生素B族复合片", quantity: "14件", amount: "¥4,380" },
        ] },
      { orderId: "A202608310095", agentName: "赵总", recipientName: "刘洋", recipientPhone: "1359876", recipientCity: "成都", status: "已发货", amount: "¥1,860",
        products: [
          { name: "万益蓝高纯 EPA 鱼油 60粒", quantity: "6件", amount: "¥1,860" },
        ] },
      { orderId: "A202608310096", agentName: "王经理", recipientName: "周婷", recipientPhone: "1376543", recipientCity: "武汉", status: "已发货", amount: "¥2,100",
        products: [
          { name: "维生素B族复合片", quantity: "6件", amount: "¥900" },
          { name: "益生菌高端营养套装", quantity: "6件", amount: "¥1,200" },
        ] },
    ],
    subOrderCount: 5, totalQuantity: "50件",
    purchaseCost: "¥13,482", refund: "−¥0", freight: "+¥440", adjustment: "¥0", payable: "¥16,542",
  },
  {
    id: "PO20260830018", settlementId: "S202608-001", supplierId: "wang", source: "dropship",
    orderedAt: "8/30 16:23", shippedAt: "8/30 20:05", status: "部分退款",
    products: [
      { name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "18件", image: mockProducts.find((p) => p.id === "SAAS001")?.image || "" },
    ],
    subOrders: [
      { orderId: "A202608300156", agentName: "王经理", recipientName: "李娜", recipientPhone: "1393344", recipientCity: "上海", status: "部分退款", amount: "¥5,670",
        products: [
          { name: "益生菌高端营养套装", quantity: "18件", amount: "¥6,750", refund: "−¥1,080" },
        ] },
    ],
    subOrderCount: 1, totalQuantity: "18件",
    purchaseCost: "¥6,210", refund: "−¥1,080", freight: "+¥180", adjustment: "补发 ¥360", payable: "¥5,670",
  },
  {
    id: "PO20260829007", settlementId: "S202608-001", supplierId: "wang", source: "agent_stock",
    orderedAt: "8/29 11:45", shippedAt: "8/29 18:12", status: "售后调整",
    products: [
      { name: "维生素B族复合片", sku: "120片/瓶 · 蓝标", quantity: "20件", image: mockProducts.find((p) => p.id === "MEDICINE001")?.image || "" },
      { name: "全能30瓶礼盒", sku: "30瓶/盒 · 礼赠装", quantity: "22件", image: mockProducts.find((p) => p.id === "DEMO_006")?.image || "" },
    ],
    subOrders: [
      { orderId: "A202608290088", agentName: "李老板", recipientName: "李老板", recipientPhone: "1380001", recipientCity: "杭州", status: "售后调整", amount: "¥4,380",
        products: [
          { name: "维生素B族复合片", quantity: "20件", amount: "¥4,380", refund: "−¥380" },
        ] },
      { orderId: "A202608290089", agentName: "赵总", recipientName: "赵总", recipientPhone: "1380002", recipientCity: "南京", status: "已发货", amount: "¥6,002",
        products: [
          { name: "全能30瓶礼盒", quantity: "22件", amount: "¥6,002" },
        ] },
    ],
    subOrderCount: 2, totalQuantity: "42件",
    purchaseCost: "¥10,602", refund: "−¥1,020", freight: "+¥400", adjustment: "物流差价 ¥400", payable: "¥10,382",
  },
  {
    id: "PO20260831028", settlementId: "S202608-002", supplierId: "li", source: "stock",
    orderedAt: "8/31 13:26", shippedAt: "8/31 18:00", status: "已发货",
    products: [
      { name: "智能温控保温杯", sku: "科技蓝 · 500ml", quantity: "16件", image: mockProducts.find((p) => p.id === "P001")?.image || "" },
      { name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "11件", image: mockProducts.find((p) => p.id === "LOCAL003")?.image || "" },
    ],
    subOrders: [],
    subOrderCount: 0, totalQuantity: "27件",
    purchaseCost: "¥4,881", refund: "−¥0", freight: "+¥360", adjustment: "¥0", payable: "¥5,241",
  },
  {
    id: "PO20260829015", settlementId: "S202608-002", supplierId: "li", source: "dropship",
    orderedAt: "8/29 14:08", shippedAt: "8/29 19:20", status: "已发货",
    products: [
      { name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "33件", image: mockProducts.find((p) => p.id === "LOCAL003")?.image || "" },
    ],
    subOrders: [
      { orderId: "A202608290234", agentName: "钱姐", recipientName: "赵敏", recipientPhone: "1867788", recipientCity: "北京", status: "已发货", amount: "¥3,225",
        products: [
          { name: "无线降噪耳机", quantity: "11件", amount: "¥3,225" },
        ] },
      { orderId: "A202608290235", agentName: "钱姐", recipientName: "孙浩", recipientPhone: "1889900", recipientCity: "天津", status: "已发货", amount: "¥2,880",
        products: [
          { name: "无线降噪耳机", quantity: "11件", amount: "¥2,880" },
        ] },
      { orderId: "A202608290236", agentName: "周老板", recipientName: "吴芳", recipientPhone: "1890011", recipientCity: "青岛", status: "已发货", amount: "¥2,580",
        products: [
          { name: "无线降噪耳机", quantity: "11件", amount: "¥2,580" },
        ] },
    ],
    subOrderCount: 3, totalQuantity: "33件",
    purchaseCost: "¥9,075", refund: "−¥0", freight: "+¥360", adjustment: "¥0", payable: "¥9,435",
  },
  {
    id: "PO20260827009", settlementId: "S202608-002", supplierId: "li", source: "stock",
    orderedAt: "8/27 10:52", shippedAt: "8/27 16:10", status: "已发货",
    products: [
      { name: "办公效率设备套装", sku: "基础款 · 三件套", quantity: "22件", image: mockProducts.find((p) => p.id === "BIZ001")?.image || "" },
    ],
    subOrders: [],
    subOrderCount: 0, totalQuantity: "22件",
    purchaseCost: "¥6,912", refund: "−¥0", freight: "+¥340", adjustment: "¥0", payable: "¥7,252",
  },
];

const supplierOrderImages: Record<string, string> = {
  PO20260831001: supplierOrders[0].products[0].image,
  PO20260830018: supplierOrders[1].products[0].image,
  PO20260829007: supplierOrders[2].products[0].image,
  PO20260831028: supplierOrders[3].products[0].image,
  PO20260829015: supplierOrders[4].products[0].image,
  PO20260827009: supplierOrders[5].products[0].image,
};

const supplierNameById: Record<string, string> = {
  wang: "王大山优质供应商",
  li: "李科技电子批发中心",
};

type SupplierOrder = (typeof supplierOrders)[number];

// 订单管理 · 复用采购单商品图源
const orderProductImageByName: Record<string, string> = Object.fromEntries(
  supplierOrders.flatMap((order) => order.products.map((p) => [p.name, p.image] as const))
);

const orderQtySum = (products: { quantity: string }[]) =>
  `${products.reduce((sum, p) => sum + (parseInt(p.quantity, 10) || 0), 0)}件`;

const orderAmountSum = (items: { amount: string }[]) =>
  items.reduce((sum, item) => sum + (Number(item.amount.replace(/[^0-9.-]/g, "")) || 0), 0);

const formatOrderAmount = (value: number) => `¥${value.toLocaleString("zh-CN")}`;

type PlatformOrderRow = {
  id: string;
  status: string;
  source: string;
  agentName: string;
  recipientName: string;
  recipientPhone: string;
  recipientCity: string;
  placedAt: string;
  linkedOrderId?: string;
  products: { name: string; sku?: string; quantity: string; amount: string; refund?: string }[];
  totalQuantity: string;
  amount: string;
  action: string;
  fulfillment?: string; // 履约方式（派单后回填：云仓发货/自营仓发货/供应商直发/采购入仓/转门店发货/延期等货）
  rejectReason?: string; // 拒绝原因（拒绝订单后回填）
};

// 渠道商销售订单：旗下渠道商的 C 端销售（「渠道经营」Tab 数据源）
const platformSalesOrders: PlatformOrderRow[] = [
  {
    id: "C20260901002", status: "待发货", source: "dropship",
    agentName: "李老板", recipientName: "周润", recipientPhone: "1385566", recipientCity: "杭州", placedAt: "9/01 08:42",
    products: [{ name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "3件", amount: "¥930" }],
    totalQuantity: "3件", amount: "¥930", action: "立即发货",
  },
  {
    id: "C20260901005", status: "待发货", source: "dropship",
    agentName: "钱姐", recipientName: "孙浩", recipientPhone: "1881100", recipientCity: "天津", placedAt: "9/01 09:15",
    products: [{ name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "5件", amount: "¥1,450" }],
    totalQuantity: "5件", amount: "¥1,450", action: "立即发货",
  },
  {
    id: "C20260901010", status: "待发货", source: "dropship",
    agentName: "赵总", recipientName: "陈静", recipientPhone: "1370099", recipientCity: "南京", placedAt: "9/01 13:22",
    products: [{ name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "4件", amount: "¥1,480" }],
    totalQuantity: "4件", amount: "¥1,480", action: "立即发货",
  },
  {
    id: "C20260901012", status: "待发货", source: "dropship",
    agentName: "周老板", recipientName: "宋佳", recipientPhone: "1882244", recipientCity: "烟台", placedAt: "9/01 16:55",
    products: [{ name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "2件", amount: "¥620" }],
    totalQuantity: "2件", amount: "¥620", action: "立即发货",
  },
  {
    id: "C202608310092", status: "已发货", source: "dropship",
    agentName: "李老板", recipientName: "张明", recipientPhone: "1380826", recipientCity: "杭州", placedAt: "8/31 09:18",
    products: [
      { name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "6件", amount: "¥1,200" },
      { name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "6件", amount: "¥1,332" },
    ],
    totalQuantity: "12件", amount: "¥2,532", action: "查看物流",
  },
  {
    id: "C202608310093", status: "退款", source: "dropship",
    agentName: "王经理", recipientName: "李娜", recipientPhone: "1393344", recipientCity: "上海", placedAt: "8/31 10:05",
    products: [{ name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "6件", amount: "¥6,750", refund: "−¥1,080" }],
    totalQuantity: "6件", amount: "¥5,670", action: "查看详情",
  },
  {
    id: "C20260831088", status: "已发货", source: "dropship",
    agentName: "王经理", recipientName: "徐磊", recipientPhone: "1397788", recipientCity: "苏州", placedAt: "8/31 17:46",
    products: [{ name: "维生素B族复合片", sku: "120片/瓶 · 蓝标", quantity: "8件", amount: "¥1,240" }],
    totalQuantity: "8件", amount: "¥1,240", action: "查看物流",
  },
  {
    id: "C20260831099", status: "已签收", source: "dropship",
    agentName: "赵总", recipientName: "刘洋", recipientPhone: "1359876", recipientCity: "成都", placedAt: "8/31 11:26",
    products: [{ name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "6件", amount: "¥1,860" }],
    totalQuantity: "6件", amount: "¥1,860", action: "查看详情",
  },
  {
    id: "C20260901011", status: "已发货", source: "self_fulfill",
    agentName: "钱姐", recipientName: "刘芳", recipientPhone: "1864433", recipientCity: "天津", placedAt: "9/01 15:10",
    products: [{ name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "2件", amount: "¥580" }],
    totalQuantity: "2件", amount: "¥580", action: "查看详情",
  },
  {
    id: "C20260829067", status: "已签收", source: "self_fulfill",
    agentName: "李老板", recipientName: "高敏", recipientPhone: "1356611", recipientCity: "宁波", placedAt: "8/29 12:30",
    products: [{ name: "全能30瓶礼盒", sku: "30瓶/盒 · 礼赠装", quantity: "2件", amount: "¥796" }],
    totalQuantity: "2件", amount: "¥796", action: "查看详情",
  },
  {
    id: "C20260828044", status: "已签收", source: "dropship",
    agentName: "周老板", recipientName: "吴芳", recipientPhone: "1890011", recipientCity: "青岛", placedAt: "8/28 15:37",
    products: [{ name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "11件", amount: "¥2,580" }],
    totalQuantity: "11件", amount: "¥2,580", action: "查看详情",
  },
];

// 渠道订货单：渠道商直接进货 + 旗下订单汇总代发（「渠道订货」Tab 数据源，含已随采购单发货的子订单）
const platformAgentOrders: PlatformOrderRow[] = [
  {
    id: "A20260901012", status: "待处理", source: "agent_stock",
    agentName: "李老板", recipientName: "李老板", recipientPhone: "1380001", recipientCity: "杭州", placedAt: "9/01 10:12",
    products: [{ name: "维生素B族复合片", quantity: "10件", amount: "¥3,100" }],
    totalQuantity: "10件", amount: "¥3,100", action: "确认订单",
  },
  {
    id: "A20260901013", status: "待处理", source: "dropship", linkedOrderId: "C20260901008",
    agentName: "王经理", recipientName: "孙倩", recipientPhone: "1372211", recipientCity: "深圳", placedAt: "9/01 11:35",
    products: [{ name: "益生菌高端营养套装", quantity: "8件", amount: "¥3,560" }],
    totalQuantity: "8件", amount: "¥3,560", action: "确认订单",
  },
  {
    id: "A20260901014", status: "处理中", source: "dropship", linkedOrderId: "C20260901011",
    agentName: "赵总", recipientName: "郑爽", recipientPhone: "1356677", recipientCity: "厦门", placedAt: "9/01 09:20",
    products: [{ name: "万益蓝高纯 EPA 鱼油 60粒", quantity: "5件", amount: "¥1,550" }],
    totalQuantity: "5件", amount: "¥1,550", action: "查看进度",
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
      placedAt: po.orderedAt,
      linkedOrderId: po.source === "dropship" ? `C${sub.orderId.slice(1)}` : "",
      products: sub.products.map((sp) => ({ name: sp.name, quantity: sp.quantity, amount: sp.amount, refund: sp.refund })),
      totalQuantity: orderQtySum(sub.products),
      amount: sub.amount,
      action: "查看物流",
    }))
  ),
];

// 自营零售：平台旗舰店直售订单（无渠道归因，「自营零售」Tab 数据源）
const platformRetailOrders: PlatformOrderRow[] = [
  {
    id: "R20260901001", status: "待发货", source: "retail",
    agentName: "平台旗舰店", recipientName: "王敏", recipientPhone: "1362233", recipientCity: "杭州", placedAt: "9/01 10:05",
    products: [{ name: "万益蓝高纯 EPA 鱼油 60粒", sku: "60粒/盒 · 深海鱼油", quantity: "2件", amount: "¥620" }],
    totalQuantity: "2件", amount: "¥620", action: "立即发货",
  },
  {
    id: "R20260901002", status: "待发货", source: "retail",
    agentName: "平台旗舰店", recipientName: "刘强", recipientPhone: "1875566", recipientCity: "深圳", placedAt: "9/01 11:48",
    products: [{ name: "益生菌高端营养套装", sku: "30瓶/盒 · 组合装", quantity: "1件", amount: "¥1,125" }],
    totalQuantity: "1件", amount: "¥1,125", action: "立即发货",
  },
  {
    id: "R20260831086", status: "已发货", source: "retail",
    agentName: "平台旗舰店", recipientName: "张丽", recipientPhone: "1358899", recipientCity: "上海", placedAt: "8/31 14:20",
    products: [{ name: "无线降噪耳机", sku: "曜石黑 · 标准版", quantity: "1件", amount: "¥290" }],
    totalQuantity: "1件", amount: "¥290", action: "查看物流",
  },
  {
    id: "R20260831087", status: "已签收", source: "retail",
    agentName: "平台旗舰店", recipientName: "陈昊", recipientPhone: "1381122", recipientCity: "北京", placedAt: "8/31 16:02",
    products: [{ name: "维生素B族复合片", sku: "120片/瓶 · 蓝标", quantity: "3件", amount: "¥939" }],
    totalQuantity: "3件", amount: "¥939", action: "查看详情",
  },
  {
    id: "R20260830021", status: "退款", source: "retail",
    agentName: "平台旗舰店", recipientName: "赵倩", recipientPhone: "1896655", recipientCity: "广州", placedAt: "8/30 19:35",
    products: [{ name: "全能30瓶礼盒", sku: "30瓶/盒 · 礼赠装", quantity: "1件", amount: "¥398", refund: "−¥398" }],
    totalQuantity: "1件", amount: "¥398", action: "查看详情",
  },
];

// 渠道经营：渠道商提交监控指标（「渠道经营」Tab 聚合补充）
const channelBusinessStats: Record<string, { level: string; city: string; pendingSubmit: number; timelyRate: string; avgSubmit: string }> = {
  "李老板": { level: "G3 · 金牌渠道", city: "杭州", pendingSubmit: 2, timelyRate: "83%", avgSubmit: "1.2h" },
  "王经理": { level: "G2 · 银牌渠道", city: "上海", pendingSubmit: 1, timelyRate: "68%", avgSubmit: "2.6h" },
  "钱姐": { level: "G2 · 银牌渠道", city: "天津", pendingSubmit: 0, timelyRate: "96%", avgSubmit: "0.8h" },
  "赵总": { level: "G1 · 青铜渠道", city: "成都", pendingSubmit: 3, timelyRate: "62%", avgSubmit: "4.1h" },
  "周老板": { level: "G1 · 青铜渠道", city: "青岛", pendingSubmit: 0, timelyRate: "90%", avgSubmit: "1.5h" },
};

function MiniPlatformPurchaseOrders({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState("");
  const [supplierFilter, setSupplierFilter] = useState("全部供应商");
  const [statusFilter, setStatusFilter] = useState("全部状态");

  const filteredOrders = supplierOrders.filter((order) => {
    const productNames = order.products.map((p) => p.name).join(" ");
    const productSkus = order.products.map((p) => p.sku).join(" ");
    const matchesQuery = !query.trim() || [order.id, productNames, productSkus].some((value) => value.toLowerCase().includes(query.trim().toLowerCase()));
    const matchesSupplier = supplierFilter === "全部供应商" || order.supplierId === supplierFilter;
    const matchesStatus = statusFilter === "全部状态" || order.status === statusFilter;
    return matchesQuery && matchesSupplier && matchesStatus;
  });

  const sourceLabel = (source: string) => source === "dropship" ? "代发" : source === "agent_stock" ? "渠道进货" : "平台囤货";

  const totalPayable = filteredOrders.reduce((sum, order) => sum + Number(order.payable.replace(/[^0-9.-]/g, "")), 0);
  const formatAmount = (value: number) => `¥${value.toLocaleString("zh-CN")}`;

  return (
    <div className="h-full overflow-y-auto bg-[#F7F9FB] px-4 pb-8 pt-4">
      <div className="rounded-2xl bg-black p-4 text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#CCFF00]">Purchase Ledger</div>
            <h1 className="mt-1 text-[22px] font-black tracking-tight">采购订单台账</h1>
            <p className="mt-1 text-[10px] font-bold text-white/55">跨账期、跨供应商追溯采购订单与费用调整</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 px-2.5 py-2 text-right">
            <div className="text-[9px] font-bold text-white/45">当前结果</div>
            <div className="mt-0.5 text-[18px] font-black text-[#CCFF00]">{filteredOrders.length} 单</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
          <div><div className="text-[9px] font-bold text-white/45">全量订单</div><div className="mt-1 text-[16px] font-black">{supplierOrders.length} 单</div></div>
          <div><div className="text-[9px] font-bold text-white/45">当前应付</div><div className="mt-1 text-[16px] font-black text-[#CCFF00]">{formatAmount(totalPayable)}</div></div>
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
        <div className="flex h-10 items-center gap-2 rounded-xl bg-[#F7F9FB] px-3">
          <Search className="h-4 w-4 shrink-0 text-gray-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索订单号、商品名或 SKU" className="min-w-0 flex-1 bg-transparent text-[11px] font-bold text-gray-900 outline-none placeholder:text-gray-400" />
          {query && <button onClick={() => setQuery("")} aria-label="清除搜索" className="text-gray-400"><X className="h-4 w-4" /></button>}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <select value={supplierFilter} onChange={(event) => setSupplierFilter(event.target.value)} className="h-9 rounded-xl bg-[#F7F9FB] px-2 text-[10px] font-black text-gray-600 outline-none">
            <option value="全部供应商">全部供应商</option>
            <option value="wang">王大山优质供应商</option>
            <option value="li">李科技电子批发中心</option>
          </select>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="h-9 rounded-xl bg-[#F7F9FB] px-2 text-[10px] font-black text-gray-600 outline-none">
            <option value="全部状态">全部状态</option>
            <option value="已发货">已发货</option>
            <option value="部分退款">部分退款</option>
            <option value="售后调整">售后调整</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between px-1">
        <div><div className="text-[13px] font-black text-gray-950">采购订单明细</div><div className="mt-0.5 text-[9px] font-bold text-gray-400">按发货时间倒序 · 共 {filteredOrders.length} 单</div></div>
        <div className="flex items-center gap-1 text-[9px] font-black text-gray-400"><Filter className="h-3.5 w-3.5" />已筛选</div>
      </div>

      <div className="mt-2 space-y-2">
        {filteredOrders.map((order: SupplierOrder) => {
          const statusColor = order.status === "部分退款" ? "bg-[#FFF5E8] text-[#B45309]" : order.status === "售后调整" ? "bg-[#FEE2E2] text-[#DC2626]" : "bg-[#F1FFD0] text-[#557400]";
          const products = order.products;
          const showFold = products.length > 3;
          const visibleProducts = showFold ? products.slice(0, 2) : products;
          return (
          <div key={order.id} className="rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
              <span className="shrink-0 font-mono font-black text-gray-950">{order.id}</span>
              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${statusColor}`}>{order.status}</span>
              <span className="min-w-0 flex-1 truncate text-right font-black text-gray-800">{supplierNameById[order.supplierId]}</span>
            </div>
            <div className="mt-0.5 text-[8px] text-gray-400">{sourceLabel(order.source)}<span className="mx-1 text-gray-300">·</span>下单 {order.orderedAt}<span className="mx-1 text-gray-300">·</span>发货 {order.shippedAt}</div>
            <div className="mt-2 space-y-2">
              {visibleProducts.map((p) => (
                <div key={p.name} className="flex items-center gap-2.5">
                  <ImageWithFallback src={p.image} alt={p.name} className="h-12 w-12 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12px] font-black text-gray-900">{p.name}</div>
                    <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{p.sku}</div>
                  </div>
                  <div className="shrink-0 text-[11px] font-black text-gray-700">{p.quantity}</div>
                </div>
              ))}
              {showFold && (
                <div className="text-center text-[9px] font-bold text-[#557400]">还有 {products.length - 2} 件商品</div>
              )}
            </div>
            <div className="mt-2.5 rounded-[12px] bg-[#F7F9FB] px-3 py-2">
              <div className="text-[9px] font-bold text-gray-500">{order.subOrderCount > 0 ? `${order.subOrderCount}笔订单 · 总量 ${order.totalQuantity}` : `总量 ${order.totalQuantity}`}</div>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[9px] font-bold text-gray-500">
                <span>成本 <b className="text-gray-900">{order.purchaseCost}</b></span>
                <span>退款 <b className="text-gray-900">{order.refund}</b></span>
                <span>运费 <b className="text-gray-900">{order.freight}</b></span>
                <span>调整 <b className="text-[#B45309]">{order.adjustment}</b></span>
              </div>
              <div className="mt-1.5 flex items-center justify-between border-t border-gray-200/60 pt-1.5">
                <span className="text-[10px] font-black text-gray-600">应付合计</span>
                <span className="text-[16px] font-black text-gray-950">{order.payable}</span>
              </div>
            </div>
          </div>
          );
        })}
        {!filteredOrders.length && <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-4 py-12 text-center text-[12px] font-black text-gray-400">没有匹配的采购订单</div>}
      </div>

      <button onClick={onBack} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black text-[11px] font-black text-[#CCFF00]"><ArrowLeft className="h-4 w-4" />返回供应结算</button>
    </div>
  );
}

function MiniPlatformOrderManagement({ onBack, onNavigate }: { onBack: () => void; onNavigate: (page: string) => void }) {
  const [orderType, setOrderType] = useState<"channel_orders" | "retail" | "channel_biz">(() => (orderMgmtIntent ? "channel_biz" : "channel_orders"));
  const [statusFilter, setStatusFilter] = useState(() => (orderMgmtIntent ? "全部渠道商" : "全部"));
  const [query, setQuery] = useState("");
  const [selectedChannel, setSelectedChannel] = useState<string | null>(() => orderMgmtIntent?.channel ?? null);
  // 消费渠道管理「查看订单」带来的跳转意图（定位渠道经营 Tab + 指定渠道商）
  useEffect(() => { setOrderMgmtIntent(null); }, []);
  // 可流转的订单状态（三张订单表均入 state，按钮操作直接驱动状态机）
  const [channelOrders, setChannelOrders] = useState<PlatformOrderRow[]>(platformAgentOrders);
  const [retailOrders, setRetailOrders] = useState<PlatformOrderRow[]>(platformRetailOrders);
  const [salesOrders, setSalesOrders] = useState<PlatformOrderRow[]>(platformSalesOrders);
  // 二级页：订单详情 / 物流轨迹（存 id，实时取最新状态）
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [logisticsOrderId, setLogisticsOrderId] = useState<string | null>(null);
  const [dispatchOrderId, setDispatchOrderId] = useState<string | null>(null);
  // 拒绝订单：原因选择（二级 Sheet）
  const [rejectOrderId, setRejectOrderId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string | null>(null);

  const sourceLabel = (source: string) =>
    source === "dropship" ? "代发" : source === "agent_stock" ? "渠道进货" : source === "self_fulfill" ? "渠道自发" : source === "retail" ? "直营" : "平台囤货";

  // 状态脉冲点（进货采购风格）
  const statusDot = (status: string) =>
    status === "待发货" || status === "待处理"
      ? "bg-amber-400"
      : status === "处理中"
        ? "bg-orange-400"
        : status === "已发货"
          ? "bg-green-500"
          : status === "已签收"
            ? "bg-gray-700"
            : status === "已取消"
              ? "bg-gray-400"
              : "bg-red-500";

  // 跨三表更新订单（单号全局唯一）
  const updateOrder = (id: string, patch: Partial<PlatformOrderRow>) => {
    const upd = (list: PlatformOrderRow[]) => list.map((o) => (o.id === id ? { ...o, ...patch } : o));
    setChannelOrders(upd);
    setRetailOrders(upd);
    setSalesOrders(upd);
  };
  const findOrder = (id: string) =>
    channelOrders.find((o) => o.id === id) || retailOrders.find((o) => o.id === id) || salesOrders.find((o) => o.id === id) || null;
  const selectedOrder = selectedOrderId ? findOrder(selectedOrderId) : null;
  const logisticsOrder = logisticsOrderId ? findOrder(logisticsOrderId) : null;
  const dispatchOrder = dispatchOrderId ? findOrder(dispatchOrderId) : null;
  const rejectOrder = rejectOrderId ? findOrder(rejectOrderId) : null;

  // 收货地址（mock：由单号数字生成稳定门牌）
  const addressOf = (o: PlatformOrderRow) =>
    `${o.recipientCity}市 · 数字大道 ${(parseInt(o.id.replace(/\D/g, ""), 10) % 200) + 8} 号 · ${o.recipientName} 收`;

  // 物流时间推算（下单时间 + 小时偏移）
  const stepTime = (placedAt: string, addHours: number) => {
    const m = placedAt.match(/(\d+)\/(\d+) (\d+):(\d+)/);
    if (!m) return placedAt;
    const mo = Number(m[1]);
    const d = Number(m[2]);
    const total = Number(m[3]) * 60 + Number(m[4]) + addHours * 60;
    const day = d + Math.floor(total / 1440);
    const hh = String(Math.floor((total % 1440) / 60)).padStart(2, "0");
    const mm = String(total % 60).padStart(2, "0");
    return `${mo}/${day} ${hh}:${mm}`;
  };
  // 出库节点随履约方式变化（实体仓跟人走：云仓=平台直发；转门店=渠道商自发；自营仓=老板仓）
  const warehouseStep = (o: PlatformOrderRow) =>
    o.fulfillment === "云仓发货"
      ? { title: "云仓出库", desc: "云仓拣货打包 · 扣减云仓库存（含渠道商托管层）" }
      : o.fulfillment === "自营仓发货"
        ? { title: "自营仓出库", desc: "老板实体仓拣货打包 · 交接承运商" }
        : o.fulfillment === "供应商直发"
          ? { title: "供应商出库", desc: "采购单驱动 · 供应商直发收件人" }
          : o.fulfillment === "采购入仓"
            ? { title: "到仓转发", desc: "采购到仓 · 质检后转发收件人" }
            : o.fulfillment === "转门店发货"
              ? { title: "渠道商门店发货", desc: "渠道商自发/到店自提 · 平台账务留痕" }
              : o.fulfillment === "延期等货"
                ? { title: "等待补货", desc: "延期等货 · 到货后继续履约" }
                : { title: "仓库出库", desc: "拣货打包 · 交接承运商" };
  const logisticsSteps = (o: PlatformOrderRow) => [
    { title: "下单提交", desc: "订单进入平台处理队列", time: stepTime(o.placedAt, 0) },
    { title: "平台确认", desc: "库存核对 · 打印发货任务", time: stepTime(o.placedAt, 1) },
    { ...warehouseStep(o), time: stepTime(o.placedAt, 3) },
    { title: "运输派送", desc: `承运中 · 目的地 ${o.recipientCity}`, time: stepTime(o.placedAt, 20) },
    { title: "签收完成", desc: `${o.recipientName} 签收`, time: stepTime(o.placedAt, 28) },
  ];
  const logisticsProgress = (status: string) =>
    status === "待处理" || status === "待发货"
      ? 1
      : status === "处理中"
        ? 2
        : status === "已发货"
          ? 3
          : status === "已签收"
            ? 5
            : 3; // 退款/售后类：运输后转售后

  const channelOrderPending = channelOrders.filter((o) => o.status === "待处理").length;
  const retailPending = retailOrders.filter((o) => o.status === "待发货").length;

  const typeTabs = [
    { id: "channel_orders" as const, label: "渠道订货", desc: "渠道商递交 · 直接进货与代发" },
    { id: "retail" as const, label: "自营零售", desc: "平台直售 · 官方旗舰店订单" },
    { id: "channel_biz" as const, label: "渠道经营", desc: "渠道商销售全景 · 提交监控" },
  ];
  const activeTab = typeTabs.find((t) => t.id === orderType)!;

  const chipsByType: Record<"channel_orders" | "retail" | "channel_biz", string[]> = {
    channel_orders: ["全部", "待处理", "处理中", "已发货", "已取消", "部分退款", "售后调整"],
    retail: ["全部", "待发货", "已发货", "已签收", "已取消", "退款"],
    channel_biz: ["全部渠道商", "有待提交", "提交超时"],
  };
  const currentChips = chipsByType[orderType];

  const rowsByType: Record<"channel_orders" | "retail", PlatformOrderRow[]> = { channel_orders: channelOrders, retail: retailOrders };

  // 渠道经营：按渠道商聚合销售数据 + 提交监控指标
  const channelBizList = Object.entries(
    salesOrders.reduce<Record<string, { sales: number; orders: number }>>((acc, o) => {
      acc[o.agentName] = acc[o.agentName] || { sales: 0, orders: 0 };
      acc[o.agentName].sales += Number(o.amount.replace(/[^0-9.-]/g, "")) || 0;
      acc[o.agentName].orders += 1;
      return acc;
    }, {})
  )
    .map(([name, stat]) => ({ name, ...stat, ...(channelBusinessStats[name] || { level: "G1 · 青铜渠道", city: "—", pendingSubmit: 0, timelyRate: "—", avgSubmit: "—" }) }))
    .sort((a, b) => b.sales - a.sales);

  const isLateChannel = (rate: string) => (parseInt(rate, 10) || 100) < 70;
  const bizChipCount = (chip: string) =>
    chip === "全部渠道商"
      ? channelBizList.length
      : chip === "有待提交"
        ? channelBizList.filter((c) => c.pendingSubmit > 0).length
        : channelBizList.filter((c) => isLateChannel(c.timelyRate)).length;

  const currentRows: { status: string }[] = orderType === "channel_biz" ? [] : rowsByType[orderType];
  const chipCount = (chip: string) =>
    orderType === "channel_biz"
      ? bizChipCount(chip)
      : chip === "全部"
        ? currentRows.length
        : currentRows.filter((r) => r.status === chip).length;

  const channelOrderTotal = orderAmountSum(channelOrders);
  const retailTotal = orderAmountSum(retailOrders);
  const channelSalesTotal = orderAmountSum(salesOrders);
  const currentTotal = orderType === "channel_orders" ? channelOrderTotal : orderType === "retail" ? retailTotal : channelSalesTotal;
  const summaryPrimaryLabel = orderType === "channel_orders" ? "本期渠道订货" : orderType === "retail" ? "本期自营零售" : "本期渠道销售";
  const summarySecondary =
    orderType === "channel_orders"
      ? { label: "待处理订货", value: `${channelOrderPending} 单` }
      : orderType === "retail"
        ? { label: "待发货", value: `${retailPending} 单` }
        : { label: "合作渠道商", value: `${channelBizList.length} 家` };

  const matchesQuery = (fields: (string | undefined)[]) => !query.trim() || fields.some((field) => (field || "").toLowerCase().includes(query.trim().toLowerCase()));

  const filteredOrders =
    orderType !== "channel_biz"
      ? rowsByType[orderType].filter(
          (o) =>
            (statusFilter === "全部" || o.status === statusFilter) &&
            matchesQuery([o.id, ...(orderType === "retail" ? [] : [o.agentName]), o.recipientName, o.recipientCity, ...o.products.map((p) => p.name)])
        )
      : [];
  const filteredChannels =
    orderType === "channel_biz"
      ? channelBizList.filter((c) => {
          const chipOk = statusFilter === "全部渠道商" || (statusFilter === "有待提交" ? c.pendingSubmit > 0 : isLateChannel(c.timelyRate));
          return chipOk && matchesQuery([c.name, c.city, c.level]);
        })
      : [];
  const filteredCount = orderType === "channel_biz" ? filteredChannels.length : filteredOrders.length;

  // 渠道商销售明细（渠道经营 · 下钻）
  const selectedChannelOrders = selectedChannel ? salesOrders.filter((o) => o.agentName === selectedChannel) : [];
  const selectedStats = selectedChannel ? channelBusinessStats[selectedChannel] : undefined;

  // 卡片操作按钮：驱动状态机 / 打开二级页 / 跳转
  const handleAction = (e: React.MouseEvent, o: PlatformOrderRow) => {
    e.stopPropagation();
    if (o.action === "确认订单" || o.action === "立即发货") {
      setDispatchOrderId(o.id); // 先选履约方式（云仓/自营仓/供应商直发/转渠道自发），再驱动状态机
      return;
    }
    if (o.action === "确认发货") {
      updateOrder(o.id, { status: "已发货", action: "查看物流" });
      return;
    }
    if (o.action === "去采购") {
      onNavigate("s2b2c_purchase");
      return;
    }
    if (o.action === "查看物流") {
      setLogisticsOrderId(o.id);
      return;
    }
    setSelectedOrderId(o.id); // 查看详情 / 查看进度
  };

  // 详情页主操作（按状态流转）
  const detailPrimary = (o: PlatformOrderRow): { label: string; run: () => void } => {
    if (o.status === "待处理" && o.action === "去采购") return { label: "去采购", run: () => { setSelectedOrderId(null); onNavigate("s2b2c_purchase"); } };
    if (o.status === "待处理") return { label: "选择履约方式", run: () => { setSelectedOrderId(null); setDispatchOrderId(o.id); } };
    if (o.status === "待发货") return { label: "选择履约方式", run: () => { setSelectedOrderId(null); setDispatchOrderId(o.id); } };
    if (o.status === "处理中") return { label: "确认发货", run: () => updateOrder(o.id, { status: "已发货", action: "查看物流" }) };
    if (o.status === "已取消") return { label: "重新派单", run: () => { setSelectedOrderId(null); setDispatchOrderId(o.id); } };
    if (o.status === "已发货" || o.status === "已签收") return { label: "查看物流", run: () => { setSelectedOrderId(null); setLogisticsOrderId(o.id); } };
    return { label: "联系渠道商", run: () => {} };
  };

  // 费用构成（详情页）
  const feeRows = (o: PlatformOrderRow) => {
    const gross = o.products.reduce((sum, p) => sum + (Number(p.amount.replace(/[^0-9.-]/g, "")) || 0), 0);
    const refundTotal = o.products.reduce((sum, p) => sum + (Math.abs(Number((p.refund || "").replace(/[^0-9.-]/g, ""))) || 0), 0);
    const rows = [
      { label: "商品金额", value: formatOrderAmount(gross) },
      { label: "运费", value: "¥0 · 平台承担" },
    ];
    if (refundTotal > 0) rows.push({ label: "退款", value: `−${formatOrderAmount(refundTotal).slice(1)}`.replace("−¥", "−¥") });
    rows.push({ label: "实付合计", value: o.amount, strong: true });
    return rows;
  };

  const renderOrderCard = (o: PlatformOrderRow, index: number) => {
    const isSelf = o.agentName === o.recipientName;
    const isRetail = o.source === "retail";
    const showFold = o.products.length > 3;
    const visibleProducts = showFold ? o.products.slice(0, 2) : o.products;
    const isPending = o.status === "待发货" || o.status === "待处理";
    return (
      <motion.div
        key={o.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.04, duration: 0.25 }}
        onClick={() => setSelectedOrderId(o.id)}
        className={`cursor-pointer rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-all active:scale-[0.99] hover:border-gray-300 ${o.status === "已取消" ? "opacity-70" : ""}`}
      >
        {/* 头部：单号 + 状态脉冲点 + 金额 */}
        <div className="flex items-center gap-1.5">
          <span className="shrink-0 font-mono text-[11px] font-black text-gray-950">{o.id}</span>
          <span className={`h-2 w-2 shrink-0 animate-pulse rounded-full ${statusDot(o.status)}`} />
          <span className="shrink-0 text-[10px] font-bold text-gray-500">{o.status}</span>
          <span className="ml-auto shrink-0 text-[14px] font-black text-gray-950">{o.amount}</span>
        </div>
        {/* 链路 */}
        <div className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-gray-500">
          {isRetail ? (
            <span className="font-black text-gray-800">平台旗舰店 · 直营零售</span>
          ) : isSelf ? (
            <span className="font-black text-gray-800">{o.agentName} · 直接进货</span>
          ) : (
            <>
              <span className="font-black text-gray-800">{o.agentName}</span>
              <span className="text-gray-300">──→</span>
              <span className="font-black text-gray-800">{o.recipientName}</span>
              <span className="text-gray-400">· 收件消费者</span>
            </>
          )}
          <span className="ml-auto shrink-0 text-gray-400">{o.recipientPhone} · {o.recipientCity}</span>
        </div>
        <div className="mt-0.5 text-[8px] font-bold text-gray-400">
          {sourceLabel(o.source)}<span className="mx-1 text-gray-300">·</span>下单 {o.placedAt}
          {o.linkedOrderId ? <><span className="mx-1 text-gray-300">·</span>关联 <span className="font-mono">#{o.linkedOrderId}</span></> : null}
          {o.fulfillment && <><span className="mx-1 text-gray-300">·</span><span className="font-black text-[#507300]">履约 {o.fulfillment}</span></>}
          {o.rejectReason && <><span className="mx-1 text-gray-300">·</span><span className="font-black text-red-500">已取消 · {o.rejectReason}</span></>}
        </div>
        {/* 商品列表 */}
        <div className="mt-2 space-y-1.5 rounded-xl bg-gray-50 p-1.5">
          {visibleProducts.map((p) => (
            <div key={p.name} className="flex items-center gap-2 rounded-lg bg-white px-1.5 py-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              <ImageWithFallback src={orderProductImageByName[p.name] || ""} alt={p.name} className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[11px] font-black text-gray-900">{p.name}</div>
                <div className="mt-0.5 truncate text-[8px] font-bold text-gray-400">{p.sku ? `${p.sku} · ${p.quantity}` : p.quantity}</div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-[10px] font-black text-gray-900">{p.amount}</div>
                {p.refund && <div className="text-[8px] font-black text-[#B45309]">{p.refund}</div>}
              </div>
            </div>
          ))}
          {showFold && <div className="py-1 text-center text-[9px] font-bold text-[#507300]">还有 {o.products.length - 2} 件商品 · 点卡片看全部</div>}
        </div>
        {/* 底部：汇总 + 操作 */}
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[9px] font-bold text-gray-500">{o.products.length} 件商品 · 总量 {o.totalQuantity}</span>
          <button
            onClick={(e) => handleAction(e, o)}
            className={`rounded-xl px-3.5 py-1.5 text-[10px] font-black shadow-sm transition-all active:scale-[0.97] ${isPending ? "bg-[#CCFF00] text-black" : "bg-black text-[#CCFF00]"}`}
          >
            {o.action}
          </button>
        </div>
      </motion.div>
    );
  };

  const renderSheet = (open: boolean, onClose: () => void, children: React.ReactNode) => (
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
            transition={{ type: "tween", duration: 0.26, ease: [0.32, 0.72, 0, 1] }}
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
          {/* 三类视角 Tab：进货采购主Tab分段控件（无数字） */}
          <div className="flex bg-black/10 p-0.5 rounded-[13px]">
            {typeTabs.map((tab) => {
              const active = orderType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setOrderType(tab.id); setStatusFilter(chipsByType[tab.id][0]); setSelectedChannel(null); }}
                  className={`flex-1 h-8 rounded-[10px] text-[11px] font-black transition-all flex items-center justify-center gap-1 ${active ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/65 hover:text-black/80"}`}
                >
                  {tab.id === "channel_orders" && <Package className="w-3 h-3" />}
                  {tab.id === "retail" && <ShoppingBag className="w-3 h-3" />}
                  {tab.id === "channel_biz" && <BarChart3 className="w-3 h-3" />}
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 对应数据卡片：随 Tab 联动 */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-black p-2.5">
              <div className="text-[9px] font-black text-white/55">{summaryPrimaryLabel}</div>
              <div className="mt-0.5 font-mono text-lg font-black text-[#CCFF00]">{formatOrderAmount(currentTotal)}</div>
            </div>
            <div className="rounded-xl border border-black/10 bg-white p-2.5 shadow-sm">
              <div className="text-[9px] font-black text-gray-500">{summarySecondary.label}</div>
              <div className="mt-0.5 font-mono text-lg font-black text-gray-950">{summarySecondary.value}</div>
            </div>
          </div>

          {/* 搜索：与进货采购同款设计 */}
          <div className="bg-black/10 p-1.5 rounded-[13px] flex items-center gap-1">
            <div className="flex-1 min-w-0 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-2.5">
              <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  orderType === "retail"
                    ? "搜索订单号、商品、客户..."
                    : orderType === "channel_biz"
                      ? "搜索渠道商姓名、城市..."
                      : "搜索订货单号、商品、渠道商..."
                }
                className="flex-1 min-w-0 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="清除搜索" className="shrink-0 text-gray-400">
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 内容区：随 Tab 切换重挂载入场（不用 AnimatePresence 退出管理，避免退出动画挂起卡死） */}
      <div className="flex-1 overflow-y-auto">
        <motion.div key={orderType} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }} className="pb-8">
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
                      onClick={() => setStatusFilter(chip)}
                      className={`h-[26px] shrink-0 whitespace-nowrap rounded-full border px-2.5 text-[10px] font-black transition-all ${active ? "border-black bg-black text-[#CCFF00] shadow-[0_2px_6px_rgba(0,0,0,0.10)]" : "border-gray-200 bg-white text-gray-700 shadow-[0_1px_4px_rgba(0,0,0,0.035)]"}`}
                    >
                      {chip}{chip !== currentChips[0] && count > 0 ? ` ${count}` : ""}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-bold text-gray-600">{activeTab.desc}<span className="ml-1.5 font-black text-gray-900">共 {filteredCount} {orderType === "channel_biz" ? "家" : "单"}</span></div>
              {(statusFilter !== currentChips[0] || query) && <div className="text-[9px] font-black text-[#507300]">已筛选</div>}
            </div>
          </div>

          {/* 渠道订货 / 自营零售 订单卡 */}
          {orderType !== "channel_biz" && (
            <div className="space-y-2.5 px-4 pt-3">
              {filteredOrders.map(renderOrderCard)}
              {!filteredOrders.length && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-14">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-gray-200 bg-gray-100">
                    <Package className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="mt-4 text-[13px] font-black text-gray-900">没有匹配的订单</p>
                  <p className="mt-1 text-[11px] font-medium text-gray-400">调整筛选或搜索条件试试</p>
                </div>
              )}
            </div>
          )}

          {/* 渠道经营：渠道商聚合监控卡 */}
          {orderType === "channel_biz" && !selectedChannel && (
            <div className="space-y-2.5 px-4 pt-3">
              {filteredChannels.map((c, index) => {
                const late = isLateChannel(c.timelyRate);
                return (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.25 }}
                    className="rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-[14px] font-black text-[#CCFF00]">{c.name[0]}</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[12px] font-black text-gray-950">{c.name}</span>
                          <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-black ${c.level.includes("金牌") ? "bg-amber-100 text-amber-700" : c.level.includes("银牌") ? "bg-gray-200 text-gray-600" : "bg-orange-100 text-orange-700"}`}>{c.level}</span>
                        </div>
                        <div className="mt-0.5 text-[8px] font-bold text-gray-400">{c.city} · 本期 {c.orders} 单销售</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-mono text-[13px] font-black text-gray-950">{formatOrderAmount(c.sales)}</div>
                        <div className="text-[8px] font-bold text-gray-400">本期销售</div>
                      </div>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      <div className={`rounded-xl p-1.5 text-center ${c.pendingSubmit > 0 ? "bg-amber-50" : "bg-gray-50"}`}>
                        <div className="text-[8px] font-bold text-gray-500">待提交</div>
                        <div className={`mt-0.5 text-[11px] font-black ${c.pendingSubmit > 0 ? "text-amber-600" : "text-gray-900"}`}>{c.pendingSubmit} 单</div>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-1.5 text-center">
                        <div className="text-[8px] font-bold text-gray-500">提交及时率</div>
                        <div className={`mt-0.5 text-[11px] font-black ${late ? "text-red-500" : "text-gray-900"}`}>{c.timelyRate}</div>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-1.5 text-center">
                        <div className="text-[8px] font-bold text-gray-500">平均提交</div>
                        <div className="mt-0.5 text-[11px] font-black text-gray-900">{c.avgSubmit}</div>
                      </div>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      <button onClick={() => setSelectedChannel(c.name)} className="flex h-8 flex-1 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00] shadow-sm transition-all active:scale-[0.98]">
                        查看销售明细
                      </button>
                      <button onClick={() => onNavigate("agent_management")} className="flex h-8 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-3 text-[10px] font-black text-gray-600 transition-all active:scale-[0.98]">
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
                  <p className="mt-4 text-[13px] font-black text-gray-900">没有匹配的渠道商</p>
                  <p className="mt-1 text-[11px] font-medium text-gray-400">调整筛选或搜索条件试试</p>
                </div>
              )}
            </div>
          )}

          {/* 渠道经营：单个渠道商销售明细（下钻） */}
          {orderType === "channel_biz" && selectedChannel && (
            <div className="space-y-2.5 px-4 pt-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                <button onClick={() => setSelectedChannel(null)} className="flex items-center gap-1 text-[10px] font-black text-gray-500">
                  <ArrowLeft className="h-3 w-3" />返回渠道列表
                </button>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black text-[15px] font-black text-[#CCFF00]">{selectedChannel[0]}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-black text-gray-950">{selectedChannel}</span>
                      {selectedStats && <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-black ${selectedStats.level.includes("金牌") ? "bg-amber-100 text-amber-700" : selectedStats.level.includes("银牌") ? "bg-gray-200 text-gray-600" : "bg-orange-100 text-orange-700"}`}>{selectedStats.level}</span>}
                    </div>
                    <div className="mt-0.5 text-[9px] font-bold text-gray-400">{selectedStats?.city || "—"} · 提交及时率 {selectedStats?.timelyRate || "—"} · 平均提交 {selectedStats?.avgSubmit || "—"}</div>
                  </div>
                  <button onClick={() => onNavigate("agent_management")} className="shrink-0 rounded-xl border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-[9px] font-black text-gray-600 transition-all active:scale-[0.98]">
                    资料 →
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <div className="rounded-xl bg-gray-950 p-2 text-center">
                    <div className="text-[8px] font-bold text-white/55">本期销售</div>
                    <div className="mt-0.5 font-mono text-[13px] font-black text-[#CCFF00]">{formatOrderAmount(orderAmountSum(selectedChannelOrders))}</div>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-2 text-center">
                    <div className="text-[8px] font-bold text-gray-500">销售订单</div>
                    <div className="mt-0.5 font-mono text-[13px] font-black text-gray-950">{selectedChannelOrders.length} 单</div>
                  </div>
                </div>
              </div>
              {selectedChannelOrders.map(renderOrderCard)}
              {!selectedChannelOrders.length && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-10">
                  <p className="text-[12px] font-black text-gray-900">本期暂无销售订单</p>
                </div>
              )}
            </div>
          )}

        </motion.div>
      </div>

      {/* 二级页：订单详情（点击卡片 / 查看详情打开） */}
      {renderSheet(!!selectedOrder, () => setSelectedOrderId(null),
        selectedOrder && (() => {
          const o = selectedOrder;
          const primary = detailPrimary(o);
          const isRetail = o.source === "retail";
          const isSelf = o.agentName === o.recipientName;
          return (
            <>
              <div className="flex items-center justify-between px-4 pb-2 pt-2">
                <div className="text-[13px] font-black text-gray-950">订单详情</div>
                <button onClick={() => setSelectedOrderId(null)} aria-label="关闭详情" className="rounded-lg bg-gray-100 p-1.5 text-gray-500">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-4">
                {/* 订单头：黑卡 */}
                <div className="rounded-2xl bg-gray-950 p-3.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[13px] font-black text-white">{o.id}</span>
                    <span className={`h-2 w-2 animate-pulse rounded-full ${statusDot(o.status)}`} />
                    <span className="text-[10px] font-bold text-white/70">{o.status}</span>
                    <span className="ml-auto font-mono text-[18px] font-black text-[#CCFF00]">{o.amount}</span>
                  </div>
                  <div className="mt-1.5 text-[9px] font-bold text-white/45">
                    {sourceLabel(o.source)}<span className="mx-1.5 text-white/25">·</span>下单 {o.placedAt}
                    {o.linkedOrderId ? <><span className="mx-1.5 text-white/25">·</span>关联 <span className="font-mono">#{o.linkedOrderId}</span></> : null}
                    <span className="mx-1.5 text-white/25">·</span>{o.products.length} 件商品 · 总量 {o.totalQuantity}
                    <span className="mx-1.5 text-white/25">·</span>履约 <span className={o.fulfillment ? "font-black text-[#CCFF00]" : ""}>{o.fulfillment || "待派单"}</span>
                    {o.rejectReason && <><span className="mx-1.5 text-white/25">·</span>拒绝原因 <span className="font-black text-red-400">{o.rejectReason}</span></>}
                  </div>
                </div>
                {/* 收件链路 */}
                <div className="rounded-2xl border border-gray-200 bg-white p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] font-black text-gray-950">收件信息</div>
                    <span className="rounded-md bg-black px-1.5 py-0.5 text-[8px] font-black text-[#CCFF00]">
                      {isRetail ? "直营零售" : isSelf ? "渠道商自收" : "代发 · 消费者收件"}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {!isRetail && (
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-gray-500">归属渠道商</span>
                        <span className="font-black text-gray-900">{o.agentName}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-gray-500">收件人</span>
                      <span className="font-black text-gray-900">{o.recipientName} · {o.recipientPhone}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-gray-500">收货地址</span>
                      <span className="max-w-[65%] truncate text-right font-bold text-gray-700">{addressOf(o)}</span>
                    </div>
                  </div>
                </div>
                {/* 商品明细（全量） */}
                <div className="rounded-2xl border border-gray-200 bg-white p-3">
                  <div className="text-[11px] font-black text-gray-950">商品明细</div>
                  <div className="mt-2 space-y-1.5">
                    {o.products.map((p) => (
                      <div key={p.name} className="flex items-center gap-2 rounded-xl bg-gray-50 px-2 py-2">
                        <ImageWithFallback src={orderProductImageByName[p.name] || ""} alt={p.name} className="h-11 w-11 shrink-0 rounded-lg border border-gray-100 bg-white object-cover" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[11px] font-black text-gray-900">{p.name}</div>
                          <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{p.sku ? `${p.sku} · ${p.quantity}` : p.quantity}</div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="text-[11px] font-black text-gray-900">{p.amount}</div>
                          {p.refund && <div className="text-[9px] font-black text-[#B45309]">{p.refund}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* 费用构成 */}
                <div className="rounded-2xl border border-gray-200 bg-white p-3">
                  <div className="text-[11px] font-black text-gray-950">费用构成</div>
                  <div className="mt-2 space-y-1.5">
                    {feeRows(o).map((row) => (
                      <div key={row.label} className={`flex items-center justify-between rounded-xl px-2 py-1.5 text-[10px] ${row.strong ? "bg-gray-950" : "bg-gray-50"}`}>
                        <span className={`font-bold ${row.strong ? "text-white/60" : "text-gray-500"}`}>{row.label}</span>
                        <span className={`font-mono font-black ${row.strong ? "text-[#CCFF00]" : row.label === "退款" ? "text-[#B45309]" : "text-gray-900"}`}>{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* 底部操作区 */}
              <div className="flex gap-2 border-t border-gray-100 p-3 pb-5">
                <button onClick={() => setSelectedOrderId(null)} className="h-10 flex-1 rounded-xl border border-gray-200 bg-white text-[11px] font-black text-gray-600 transition-all active:scale-[0.98]">
                  关闭
                </button>
                <button
                  onClick={primary.run}
                  className={`h-10 flex-[2] rounded-xl text-[11px] font-black shadow-sm transition-all active:scale-[0.98] ${o.status === "待处理" || o.status === "待发货" || o.status === "处理中" ? "bg-[#CCFF00] text-black" : "bg-black text-[#CCFF00]"}`}
                >
                  {primary.label}
                </button>
              </div>
            </>
          );
        })()
      )}

      {/* 二级页：物流轨迹（查看物流打开） */}
      {renderSheet(!!logisticsOrder, () => setLogisticsOrderId(null),
        logisticsOrder && (() => {
          const o = logisticsOrder;
          const steps = logisticsSteps(o);
          const done = logisticsProgress(o.status);
          const afterSale = ["退款", "部分退款", "售后调整"].includes(o.status);
          return (
            <>
              <div className="flex items-center justify-between px-4 pb-2 pt-2">
                <div className="text-[13px] font-black text-gray-950">物流轨迹</div>
                <button onClick={() => setLogisticsOrderId(null)} aria-label="关闭物流" className="rounded-lg bg-gray-100 p-1.5 text-gray-500">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-4">
                {/* 快递头卡 */}
                <div className="rounded-2xl bg-gray-950 p-3.5">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-[#CCFF00]" />
                    <span className="text-[11px] font-black text-white">顺丰速运</span>
                    <span className={`h-2 w-2 animate-pulse rounded-full ${statusDot(o.status)}`} />
                    <span className="text-[10px] font-bold text-white/70">{o.status}</span>
                    <span className="ml-auto font-mono text-[10px] font-black text-[#CCFF00]">SF{o.id.replace(/\D/g, "").slice(-10)}</span>
                  </div>
                  <div className="mt-1.5 text-[9px] font-bold text-white/45">
                    {o.recipientName} · {o.recipientPhone}<span className="mx-1.5 text-white/25">·</span>{o.recipientCity}
                  </div>
                </div>
                {afterSale && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-2.5">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <div className="text-[10px] font-bold leading-relaxed text-amber-700">该订单已进入售后流程（{o.status}），物流暂停派送，由售后专员跟进处理。</div>
                  </div>
                )}
                {/* 时间线 */}
                <div className="rounded-2xl border border-gray-200 bg-white p-3.5">
                  <div className="text-[11px] font-black text-gray-950">运输节点</div>
                  <div className="mt-3 space-y-0">
                    {steps.map((s, i) => {
                      const stepDone = i < done;
                      const stepCurrent = i === done && !afterSale && done < 5;
                      return (
                        <div key={s.title} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${stepDone ? "bg-black" : stepCurrent ? "bg-[#CCFF00] shadow-[0_0_0_4px_rgba(204,255,0,0.25)]" : "border-2 border-gray-200 bg-white"}`}>
                              {stepDone && <Check className="h-3 w-3 text-[#CCFF00]" />}
                              {stepCurrent && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black" />}
                            </div>
                            {i < steps.length - 1 && <div className={`w-0.5 flex-1 ${stepDone ? "bg-black/70" : "bg-gray-200"}`} style={{ minHeight: 34 }} />}
                          </div>
                          <div className={`flex-1 pb-4 ${i === steps.length - 1 ? "pb-0" : ""}`}>
                            <div className="flex items-center justify-between">
                              <span className={`text-[11px] font-black ${stepDone || stepCurrent ? "text-gray-950" : "text-gray-400"}`}>{s.title}</span>
                              <span className={`font-mono text-[9px] font-bold ${stepDone || stepCurrent ? "text-gray-500" : "text-gray-300"}`}>{stepDone || stepCurrent ? s.time : "待更新"}</span>
                            </div>
                            <div className={`mt-0.5 text-[9px] font-bold ${stepDone || stepCurrent ? "text-gray-400" : "text-gray-300"}`}>{s.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-100 p-3 pb-5">
                <button onClick={() => setLogisticsOrderId(null)} className="h-10 w-full rounded-xl bg-black text-[11px] font-black text-[#CCFF00] shadow-sm transition-all active:scale-[0.98]">
                  知道了
                </button>
              </div>
            </>
          );
        })()
      )}

      {/* 二级页：履约方式派单（确认订单/立即发货先选履约路径再流转）
          渠道订货·代发单：汇总上级 / 云仓 / 转门店（渠道商实体仓） / 拒绝
          渠道订货·直接进货单：汇总上级 / 云仓 / 拒绝
          自营零售单：汇总上级 / 云仓 / 自营仓（老板实体仓） / 拒绝 */}
      {renderSheet(!!dispatchOrder, () => setDispatchOrderId(null),
        dispatchOrder && (() => {
          const o = dispatchOrder;
          // 汇总池：已派向上游的单 + 当前这张
          const poolCount = [...channelOrders, ...retailOrders].filter((x) => x.fulfillment === "供应商直发" || x.fulfillment === "采购入仓").length + 1;
          // 第三选项跟人走：代发单=转渠道商门店仓（即渠道自发）；零售单=老板自营仓；直接进货单无第三项
          const thirdOption =
            o.source === "dropship"
              ? { key: "转门店发货", icon: Users, desc: "渠道商实体仓自发 · 到店自提可用 · 保留归因ID", eta: "渠道商执行", next: { status: "已发货", action: "查看物流" } }
              : o.source === "retail"
                ? { key: "自营仓发货", icon: Store, desc: "老板自己的实体仓 · 拣货直发", eta: "次日出库", next: { status: "处理中", action: "确认发货" } }
                : null;
          const dispatch = (fulfillment: string, next: { status: string; action: string }) => {
            updateOrder(o.id, { status: next.status, action: next.action, fulfillment, rejectReason: undefined });
            setDispatchOrderId(null);
          };
          return (
            <>
              <div className="flex items-center justify-between px-4 pb-1.5 pt-2">
                <div>
                  <div className="text-[13px] font-black text-gray-950">选择履约方式</div>
                  <div className="mt-0.5 font-mono text-[9px] font-bold text-gray-400">{o.id} · {o.amount} · 收件 {o.recipientName}</div>
                </div>
                <button onClick={() => setDispatchOrderId(null)} aria-label="关闭派单" className="rounded-lg bg-gray-100 p-1.5 text-gray-500">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
                {/* ① 汇总上级发货（两个子行：直发 / 入仓转发） */}
                <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
                      <Truck className="h-5 w-5 text-[#CCFF00]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[12px] font-black text-gray-950">汇总上级发货</div>
                      <div className="mt-0.5 text-[9px] font-bold text-gray-400">向上游供应商采购后履约 · 不占平台库存</div>
                    </div>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <button onClick={() => dispatch("供应商直发", { status: "处理中", action: "去采购" })} className="flex w-full items-center gap-2 rounded-xl bg-gray-50 px-2.5 py-2 text-left transition-all hover:bg-gray-100 active:scale-[0.99]">
                      <Zap className="h-3.5 w-3.5 shrink-0 text-[#507300]" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-black text-gray-900">供应商直发</div>
                        <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">汇总生成采购单 · 上游直发收件人</div>
                      </div>
                      <span className="shrink-0 rounded-full bg-black px-2 py-0.5 text-[8px] font-black text-[#CCFF00]">待汇总 {poolCount} 单</span>
                    </button>
                    <button onClick={() => dispatch("采购入仓", { status: "处理中", action: "去采购" })} className="flex w-full items-center gap-2 rounded-xl bg-gray-50 px-2.5 py-2 text-left transition-all hover:bg-gray-100 active:scale-[0.99]">
                      <Package className="h-3.5 w-3.5 shrink-0 text-[#507300]" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-black text-gray-900">采购入仓再发</div>
                        <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">到仓质检后转发 · 可顺带补货囤库存</div>
                      </div>
                      <span className="shrink-0 rounded-full bg-gray-200 px-2 py-0.5 text-[8px] font-black text-gray-600">1-2天</span>
                    </button>
                  </div>
                </div>

                {/* ② 云仓发货（平台唯一直发渠道） */}
                <button onClick={() => dispatch("云仓发货", { status: "处理中", action: "确认发货" })} className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all hover:border-gray-900 active:scale-[0.98]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
                    <Database className="h-5 w-5 text-[#CCFF00]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-black text-gray-950">云仓发货</span>
                      <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[8px] font-black text-gray-600">当日出库</span>
                    </div>
                    <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{o.source === "retail" ? "平台云仓拣货直发 · 扣减云仓库存" : "平台云仓拣货直发 · 含渠道商托管库存扣减"}</div>
                  </div>
                </button>

                {/* ③ 实体仓发货（跟人走） */}
                {thirdOption && (
                  <button onClick={() => dispatch(thirdOption.key, thirdOption.next)} className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all hover:border-gray-900 active:scale-[0.98]">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
                      <thirdOption.icon className="h-5 w-5 text-[#CCFF00]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-black text-gray-950">{thirdOption.key}</span>
                        <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[8px] font-black text-gray-600">{thirdOption.eta}</span>
                      </div>
                      <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{thirdOption.desc}</div>
                    </div>
                  </button>
                )}

                <div className="rounded-xl bg-gray-50 p-2.5 text-[9px] font-bold leading-relaxed text-gray-500">
                  实体仓跟人走：代发单可转渠道商门店自发，零售单用老板自营仓，直接进货单由云仓/上游履约。派单后进入对应履约队列。
                </div>

                {/* ④ 拒绝订单 */}
                <button onClick={() => { setDispatchOrderId(null); setRejectOrderId(o.id); setRejectReason(null); }} className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 py-2.5 text-[11px] font-black text-red-600 transition-all active:scale-[0.98]">
                  <X className="h-3.5 w-3.5" />拒绝订单
                </button>
              </div>
            </>
          );
        })()
      )}

      {/* 二级页：拒绝原因选择（含延期发货档） */}
      {renderSheet(!!rejectOrder, () => { setRejectOrderId(null); setRejectReason(null); },
        rejectOrder && (() => {
          const o = rejectOrder;
          const reasons = ["云仓缺货", "收货地址异常", "渠道商申请取消", "其他原因"];
          return (
            <>
              <div className="flex items-center justify-between px-4 pb-1.5 pt-2">
                <div>
                  <div className="text-[13px] font-black text-gray-950">拒绝订单</div>
                  <div className="mt-0.5 font-mono text-[9px] font-bold text-gray-400">{o.id} · {o.amount} · 收件 {o.recipientName}</div>
                </div>
                <button onClick={() => { setRejectOrderId(null); setRejectReason(null); }} aria-label="关闭" className="rounded-lg bg-gray-100 p-1.5 text-gray-500">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
                <div className="text-[10px] font-black text-gray-500">选择拒绝原因（确认后将通知渠道商）</div>
                {reasons.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRejectReason(r)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all active:scale-[0.99] ${rejectReason === r ? "border-black bg-gray-50" : "border-gray-200 bg-white"}`}
                  >
                    <span className="text-[11px] font-black text-gray-900">{r}</span>
                    <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${rejectReason === r ? "border-black bg-black" : "border-gray-300"}`}>
                      {rejectReason === r && <Check className="h-2.5 w-2.5 text-[#CCFF00]" />}
                    </span>
                  </button>
                ))}
                <button
                  onClick={() => { updateOrder(o.id, { status: "处理中", action: "查看进度", fulfillment: "延期等货" }); setRejectOrderId(null); setRejectReason(null); }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-[11px] font-black text-amber-700 transition-all active:scale-[0.98]"
                >
                  <Clock className="h-3.5 w-3.5" />延期发货 · 留单等货
                </button>
              </div>
              <div className="border-t border-gray-100 p-3 pb-5">
                <button
                  disabled={!rejectReason}
                  onClick={() => { if (!rejectReason) return; updateOrder(o.id, { status: "已取消", action: "查看详情", rejectReason }); setRejectOrderId(null); setRejectReason(null); }}
                  className={`h-10 w-full rounded-xl text-[11px] font-black shadow-sm transition-all active:scale-[0.98] ${rejectReason ? "bg-red-500 text-white" : "bg-gray-100 text-gray-400"}`}
                >
                  确认拒绝
                </button>
              </div>
            </>
          );
        })()
      )}
    </div>
  );
}

function MiniSupplySettlement({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [activeQueue, setActiveQueue] = useState<"payment" | "commission" | "withdrawal">("payment");
  const [queueStatus, setQueueStatus] = useState("全部");
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("全部来源");
  const [statusFilter, setStatusFilter] = useState("全部状态");
  const [cycleFilter, setCycleFilter] = useState("全部账期");
  const [supplierFilter, setSupplierFilter] = useState("全部供应商");
  const [timeFilter, setTimeFilter] = useState("本账期");
  // 平台每天先处理采购单；按供应商/账期汇总只用于对账与打款。
  const [paymentView, setPaymentView] = useState<"orders" | "suppliers">("orders");
  // 佣金结算与供应商账款同构：先看每一笔佣金记录，归集到佣金池后确认结算与打款。
  const [commissionView, setCommissionView] = useState<"records" | "pools">("records");
  const [activeSheet, setActiveSheet] = useState<null | "overview" | "report" | "filter" | "reconcile" | "settle" | "withdrawal" | "detail" | "commission">(null);
  const [selectedSettlement, setSelectedSettlement] = useState<any>(null);
  // 结算弹层内部视图：账单汇总 / 订单（佣金）明细，顶部摘要与底部按钮固定
  const [sheetTab, setSheetTab] = useState<"summary" | "orders">("summary");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  // 订单明细分页：弹层高度有限，每页 3 单逐页核对
  const [orderPage, setOrderPage] = useState(1);
  const ORDERS_PER_PAGE = 3;
  const queues = [
    { id: "payment", label: "供应商账款", value: "¥18.6万", count: "12", unit: "笔", desc: "按账期核对与支付供应商货款", icon: FileText },
    { id: "commission", label: "佣金结算", value: "¥3.2万", count: "6", unit: "单", desc: "招商/服务佣金", icon: DollarSign },
    { id: "withdrawal", label: "提现审核", value: "9笔", count: "9", unit: "笔", desc: "供应商/渠道商提现", icon: CreditCard },
  ] as const;
  const settlements = [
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
      lossAmount: "¥1,260",
      lossDetails: "售后补发 ¥860 · 物流差价 ¥400",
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
      paymentDue: "9/03 应付款日 · 还有 2 天",
      orderAmount: "¥48,600",
      purchaseCost: "¥30,900",
      refundDeduction: "−¥0",
      freight: "+¥700",
      lossAmount: "¥0",
      lossDetails: "无退款、补发与价格调整",
    },
    // 佣金池结算单：与供应商账款同构（归集周期 → 确认 → 打款）
    {
      id: "CP202609-001",
      name: "招商服务佣金池",
      source: "平台招商",
      poolType: "招商佣",
      cycleKey: "本周期",
      timeKeys: ["本周期", "本周", "本月"],
      billName: "9月第1周招商佣金",
      amount: "¥12,400",
      cycle: "9/01–9/07",
      orders: "8笔佣金",
      status: "待确认",
      action: "确认结算",
      type: "commission",
      confirmDue: "9/09 确认截止",
      paymentDue: "9/10 自动打款",
      baseAmount: "¥155,000",
      commissionRate: "综合 8%",
      taxDeduction: "−¥594",
    },
    {
      id: "CP202609-002",
      name: "渠道服务佣金池",
      source: "平台招商",
      poolType: "服务佣",
      cycleKey: "本周期",
      timeKeys: ["本周期", "本周", "本月"],
      billName: "9月第1周服务佣金",
      amount: "¥11,800",
      cycle: "9/01–9/07",
      orders: "5笔佣金",
      status: "待打款",
      action: "确认打款",
      type: "commission",
      confirmDue: "已于 9/06 确认通过",
      paymentDue: "9/08 自动打款 · 还有 1 天",
      baseAmount: "¥118,000",
      commissionRate: "综合 10%",
      taxDeduction: "−¥566",
    },
    {
      id: "CP202608-031",
      name: "招商服务佣金池",
      source: "平台招商",
      poolType: "招商佣",
      cycleKey: "上周期",
      timeKeys: ["本月"],
      billName: "8月第4周招商佣金",
      amount: "¥9,600",
      cycle: "8/25–8/31",
      orders: "6笔佣金",
      status: "已结算",
      action: "看明细",
      type: "commission",
      confirmDue: "已于 9/02 确认通过",
      paymentDue: "已于 9/03 打款",
      baseAmount: "¥120,000",
      commissionRate: "综合 8%",
      taxDeduction: "−¥460",
    },
    // 提现申请：风控先行、财务终审，通过后限时放款
    {
      id: "WD202609-001",
      name: "陈运动",
      source: "渠道商提现",
      withdrawType: "渠道商",
      cycle: "今日 14:30",
      orders: "风控通过",
      amount: "¥8,600",
      status: "待审核",
      action: "去审核",
      type: "withdrawal",
      fee: "¥8.60",
      netAmount: "¥8,591",
      account: "招商银行 尾号 0826",
      riskResult: "实名一致 · 账户正常",
      slaHint: "今日 18:00 前完成审核",
    },
    {
      id: "WD202609-002",
      name: "王大山优质供应商",
      source: "供应商提现",
      withdrawType: "供应商",
      cycle: "今日 11:20",
      orders: "流水复核",
      amount: "¥26,400",
      status: "风控中",
      action: "去复核",
      type: "withdrawal",
      fee: "¥26.40",
      netAmount: "¥26,374",
      account: "农业银行 尾号 5512",
      riskResult: "大额提现 · 触发流水复核",
      slaHint: "今日 18:00 前完成风控",
    },
    {
      id: "WD202609-003",
      name: "李晓",
      source: "渠道商提现",
      withdrawType: "渠道商",
      cycle: "昨日 16:45",
      orders: "已放款",
      amount: "¥13,600",
      status: "已通过",
      action: "看回单",
      type: "withdrawal",
      fee: "¥13.60",
      netAmount: "¥13,586",
      account: "建设银行 尾号 9033",
      riskResult: "实名一致 · 账户正常",
      slaHint: "已于昨日 18:20 放款",
    },
  ];
  const productImageByOrderId: Record<string, string> = {
    ...supplierOrderImages,
    // 佣金明细项目封面：按 project 字段匹配项目调性，复用 mockProducts 稳定图源
    CM2026090101: mockProducts.find((product) => product.id === "BIZ002")?.image || "",
    CM2026090102: mockProducts.find((product) => product.id === "MEDICINE001")?.image || "",
    CM2026090203: mockProducts.find((product) => product.id === "KNOWLEDGE001")?.image || "",
    CM2026090304: mockProducts.find((product) => product.id === "KNOWLEDGE003")?.image || "",
    CM2026090205: mockProducts.find((product) => product.id === "BIZ004")?.image || "",
    CM2026090306: mockProducts.find((product) => product.id === "BIZ001")?.image || "",
    CM2026083110: mockProducts.find((product) => product.id === "MEDICINE001")?.image || "",
    CM2026082909: mockProducts.find((product) => product.id === "BIZ002")?.image || "",
    // 提现申请人头像：渠道商/供应商，复用 mockProducts 中性图源
    "WD202609-001": mockProducts.find((product) => product.id === "LOCAL002")?.image || "",
    "WD202609-002": mockProducts.find((product) => product.id === "LOCAL001")?.image || "",
    "WD202609-003": mockProducts.find((product) => product.id === "LOCAL005")?.image || "",
  };
  // 佣金明细记录：每笔佣金的来源事件与计算过程，归集到佣金池后统一结算（与采购订单明细同构）
  const commissionOrders = [
    { id: "CM2026090101", poolId: "CP202609-001", earnedAt: "9/01 10:22", project: "财运便利店小程序", event: "Ava Lin 加入渠道 · 首批进货", kind: "招商佣金", rate: "8%", base: "¥3,576", tax: "−¥17", amount: "¥286", status: "已归集" },
    { id: "CM2026090102", poolId: "CP202609-001", earnedAt: "9/01 15:44", project: "营养补充剂平台", event: "Mia Zhou 补货 ¥9,342", kind: "招商佣金", rate: "8%", base: "¥9,342", tax: "−¥45", amount: "¥747", status: "已归集" },
    { id: "CM2026090203", poolId: "CP202609-001", earnedAt: "9/02 09:18", project: "AI自媒体一人公司", event: "Sarah 团队新增渠道商", kind: "招商佣金", rate: "8%", base: "¥1,800", tax: "−¥9", amount: "¥144", status: "已归集" },
    { id: "CM2026090304", poolId: "CP202609-001", earnedAt: "9/03 20:05", project: "考生星球教育社群", event: "Kevin 首批进货 ¥6,210", kind: "招商佣金", rate: "8%", base: "¥6,210", tax: "−¥30", amount: "¥497", status: "已归集" },
    { id: "CM2026090205", poolId: "CP202609-002", earnedAt: "9/02 11:36", project: "全域运营服务", event: "王大山 年度服务费 ¥12,000", kind: "服务佣金", rate: "10%", base: "¥12,000", tax: "−¥58", amount: "¥960", status: "已归集" },
    { id: "CM2026090306", poolId: "CP202609-002", earnedAt: "9/03 14:52", project: "智能选品服务", event: "李科技 增值服务 ¥6,000", kind: "服务佣金", rate: "10%", base: "¥6,000", tax: "−¥29", amount: "¥480", status: "已归集" },
    { id: "CM2026083110", poolId: "CP202608-031", earnedAt: "8/30 17:40", project: "营养补充剂平台", event: "Ava Lin 补货 ¥5,742", kind: "招商佣金", rate: "8%", base: "¥5,742", tax: "−¥28", amount: "¥459", status: "已结算" },
    { id: "CM2026082909", poolId: "CP202608-031", earnedAt: "8/29 13:26", project: "财运便利店小程序", event: "Kevin 首批进货 ¥4,860", kind: "招商佣金", rate: "8%", base: "¥4,860", tax: "−¥23", amount: "¥389", status: "已结算" },
  ];
  const activeFilterCount = [
    sourceFilter !== "全部来源",
    statusFilter !== "全部状态",
    cycleFilter !== "全部账期",
    supplierFilter !== "全部供应商",
    timeFilter !== "本账期",
  ].filter(Boolean).length;
  const supplierFilterLabel = supplierFilter === "wang"
    ? "王大山优质供应商"
    : supplierFilter === "li"
      ? "李科技电子批发中心"
      : supplierFilter;
  const supplierNameById: Record<string, string> = {
    wang: "王大山优质供应商",
    li: "李科技电子批发中心",
  };
  const settlementById = Object.fromEntries(settlements.filter((item) => item.type === "payment").map((item) => [item.id, item]));
  const commissionPoolById = Object.fromEntries(settlements.filter((item) => item.type === "commission").map((item) => [item.id, item]));
  const getActionStatus = (item: typeof settlements[number]) => {
    if (item.type === "withdrawal") return item.status; // 待审核 / 风控中 / 已通过
    if (item.status.includes("打款")) return "待打款";
    if (item.status.includes("结算")) return "已结算";
    if (item.status.includes("确认")) return "待确认";
    return "待对账";
  };
  const sourceLabel = (source: string) => source === "dropship" ? "代发" : source === "agent_stock" ? "渠道进货" : "平台囤货";
  // 状态页签匹配：佣金池的「招商佣/服务佣」按池类型过滤，其余按处理状态过滤
  const matchesQueueStatus = (item: typeof settlements[number], status: string) => {
    if (status === "全部") return true;
    if (item.type === "commission" && (status === "招商佣" || status === "服务佣")) return "poolType" in item && item.poolType === status;
    return getActionStatus(item) === status;
  };
  const visibleSettlements = settlements.filter((item) => {
    const matchedQueue = item.type === activeQueue;
    const matchedQueueStatus = matchesQueueStatus(item, queueStatus);
    const matchedSource = sourceFilter === "全部来源" || item.source === sourceFilter;
    const matchedStatus = statusFilter === "全部状态" || item.status.includes(statusFilter);
    const matchedCycle = cycleFilter === "全部账期" || item.cycle.includes(cycleFilter) || ("cycleKey" in item && item.cycleKey === cycleFilter);
    const matchedSupplier = item.type !== "payment" || supplierFilter === "全部供应商" || ("supplierId" in item && item.supplierId === supplierFilter);
    const matchedTime = item.type !== "payment" || timeFilter === "全部时间" || ("timeKeys" in item && item.timeKeys.includes(timeFilter));
    const keyword = query.trim();
    const matchedKeyword = !keyword || [item.name, item.source, item.status, item.cycle, "billName" in item ? item.billName : "", "account" in item ? item.account : ""].some((value) => value.includes(keyword));
    return matchedQueue && matchedQueueStatus && matchedSource && matchedStatus && matchedCycle && matchedSupplier && matchedTime && matchedKeyword;
  });
  // 佣金明细视图：与佣金池状态联动（待确认/待打款/已结算按所属池过滤，招商佣/服务佣按记录类型过滤）
  const visibleCommissionOrders = commissionOrders.filter((order) => {
    const pool = commissionPoolById[order.poolId] as typeof settlements[number] | undefined;
    const poolStatus = pool ? getActionStatus(pool) : "";
    const matchedStatus = queueStatus === "全部"
      ? true
      : queueStatus === "招商佣"
        ? order.kind === "招商佣金"
        : queueStatus === "服务佣"
          ? order.kind === "服务佣金"
          : poolStatus === queueStatus;
    const keyword = query.trim();
    const matchedQuery = !keyword || [order.id, order.project, order.event, order.kind].some((value) => value.includes(keyword));
    return matchedStatus && matchedQuery;
  });
  const visibleSupplierOrders = supplierOrders.filter((order) => {
    const settlement = settlementById[order.settlementId] as typeof settlements[number] | undefined;
    const actionStatus = settlement ? getActionStatus(settlement) : "待对账";
    const matchedSupplier = supplierFilter === "全部供应商" || order.supplierId === supplierFilter;
    const matchedQueueStatus = queueStatus === "全部" || actionStatus === queueStatus;
    const normalizedQuery = query.trim();
    const matchedQuery = !normalizedQuery || [
      order.id,
      order.products.map((p) => p.name).join(" "),
      order.products.map((p) => p.sku).join(" "),
      supplierNameById[order.supplierId],
    ].some((value) => value.includes(normalizedQuery));
    return matchedSupplier && matchedQueueStatus && matchedQuery;
  });
  const activeMeta = queues.find((item) => item.id === activeQueue)!;
  const getProcessMeta = (item: typeof settlements[number]) => {
    if (item.type === "withdrawal") {
      if (item.status === "已通过") return { current: "已放款", next: "归档回单", urgency: ("slaHint" in item && item.slaHint) || "已完成" };
      if (item.status === "风控中") return { current: "风控复核", next: "财务终审", urgency: ("slaHint" in item && item.slaHint) || "今日处理" };
      return { current: "风控校验", next: "财务审核", urgency: ("slaHint" in item && item.slaHint) || "今日处理" };
    }
    if (item.type === "commission") {
      if (item.status.includes("打款")) return { current: "打款确认", next: "打款后归档", urgency: ("paymentDue" in item && item.paymentDue) || "待打款" };
      if (item.status.includes("结算")) return { current: "已打款", next: "归档完成", urgency: ("paymentDue" in item && item.paymentDue) || "已完成" };
      return { current: "结算确认", next: "确认后自动打款", urgency: ("confirmDue" in item && item.confirmDue) || "待确认" };
    }
    if (item.status.includes("打款")) return { current: "付款确认", next: "打款后归档", urgency: ("paymentDue" in item && item.paymentDue) || "待付款" };
    return { current: "平台对账", next: "对账通过后待打款", urgency: ("reconciliationDue" in item && item.reconciliationDue) || "待核对" };
  };
  const visibleTotalAmount = visibleSettlements.reduce((sum, item) => {
    const numeric = Number(item.amount.replace(/[^\d.]/g, ""));
    return sum + (Number.isFinite(numeric) ? numeric : 0);
  }, 0);
  const visibleTotalLabel = `¥${visibleTotalAmount.toLocaleString()}`;
  const getActionLabel = (item: typeof settlements[number]) => {
    if (item.type === "withdrawal") return item.status === "风控中" ? "去复核" : item.status === "已通过" ? "看回单" : "去审核";
    if (item.type === "commission") return item.status.includes("打款") ? "确认打款" : item.status.includes("结算") ? "看明细" : "确认结算";
    if (item.status.includes("打款")) return "去打款";
    if (item.status.includes("确认")) return "确认结算";
    return "去对账";
  };
  const queueMetrics = {
    payment: [
      { label: "本期订单", value: "¥40.8万", unit: "64单" },
      { label: "待付供应商", value: "¥18.6万", unit: "12笔" },
      { label: "本期损失", value: "¥1.26万", unit: "9笔" },
    ],
    commission: [
      { label: "待确认", value: "¥3.2万", unit: "6单" },
      { label: "招商佣", value: "¥2.1万", unit: "4笔" },
      { label: "服务佣", value: "¥1.1万", unit: "2笔" },
    ],
    withdrawal: [
      { label: "待审核", value: "9笔", unit: "¥4.86万" },
      { label: "风控中", value: "2笔", unit: "需复核" },
      { label: "已通过", value: "7笔", unit: "已放款" },
    ],
  } as const;
  const activeMetrics = queueMetrics[activeQueue];
  const queueStatusTabs = {
    payment: ["全部", "待对账", "待打款", "已结算"],
    commission: ["全部", "待确认", "待打款", "已结算", "招商佣", "服务佣"],
    withdrawal: ["全部", "待审核", "风控中", "已通过"],
  } as const;
  const activeStatusTabs = queueStatusTabs[activeQueue];
  const selectedSupplierOrders = selectedSettlement?.id
    ? supplierOrders.filter((order) => order.settlementId === selectedSettlement.id)
    : [];
  // 订单明细分页切片：弹层内每页固定条数，逐页核对
  const orderTotalPages = Math.max(1, Math.ceil(selectedSupplierOrders.length / ORDERS_PER_PAGE));
  const safeOrderPage = Math.min(orderPage, orderTotalPages);
  const pagedSupplierOrders = selectedSupplierOrders.slice((safeOrderPage - 1) * ORDERS_PER_PAGE, safeOrderPage * ORDERS_PER_PAGE);
  const selectedCommissionOrders = selectedSettlement?.id
    ? commissionOrders.filter((order) => order.poolId === selectedSettlement.id)
    : [];
  const openSettlementSheet = (item: typeof settlements[number], orderId?: string) => {
    setSelectedSettlement(item);
    setSelectedOrderId(orderId ?? null);
    setSheetTab(orderId ? "orders" : "summary");
    const orderIndex = orderId
      ? supplierOrders
          .filter((order) => order.settlementId === item.id)
          .findIndex((order) => order.id === orderId)
      : -1;
    setOrderPage(orderIndex >= 0 ? Math.floor(orderIndex / ORDERS_PER_PAGE) + 1 : 1);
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

  return (
    <div className="relative h-full overflow-y-auto bg-[#F5F7F9] pb-8 no-scrollbar">
      <div className="shrink-0 rounded-b-[28px] bg-[#CCFF00] p-3 shadow-sm">
        <div className="grid grid-cols-3 gap-1 rounded-[14px] bg-black/10 p-0.5">
          {queues.map((item) => {
            const Icon = item.icon;
            const isActive = activeQueue === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveQueue(item.id);
                  setQueueStatus("全部");
                }}
                className={`flex h-9 items-center justify-center gap-1 rounded-[11px] text-[11px] font-black transition-all ${
                  isActive ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/45"
                }`}
              >
                <Icon className="h-3 w-3" />
                {item.label}
                <span className={`rounded-full px-1.5 py-0.5 text-[8px] ${isActive ? "bg-[#CCFF00] text-black" : "bg-black/10 text-black/45"}`}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {activeMetrics.map((item, index) => (
            <button
              key={`${activeQueue}-${item.label}`}
              onClick={() => {
                if (index === 0) {
                  setActiveSheet(activeQueue === "withdrawal" ? "withdrawal" : "report");
                }
              }}
              className="rounded-[14px] bg-white/80 p-2 text-left text-black shadow-sm transition-all"
            >
              <div className="text-[9px] font-black text-black/45">{item.label}</div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-[16px] font-black leading-none">{item.value}</span>
                <span className="text-[8px] font-black text-black/45">{item.unit}</span>
              </div>
            </button>
          ))}
        </div>

        {activeQueue === "payment" && (
          <div className="mt-2 space-y-2">
            <div className="grid grid-cols-2 rounded-[14px] bg-black/10 p-1">
              {[
                ["orders", "采购订单明细", "先看每一笔平台下单"],
                ["suppliers", "按供应商对账", "归集账期后核对与打款"],
              ].map(([id, label, desc]) => {
                const active = paymentView === id;
                return <button key={id} onClick={() => setPaymentView(id as "orders" | "suppliers")} className={`rounded-[10px] px-2 py-1.5 text-left transition-all ${active ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/45"}`}>
                  <span className="block text-[10px] font-black">{label}</span>
                  <span className={`mt-0.5 block text-[8px] font-bold ${active ? "text-white/65" : "text-black/35"}`}>{desc}</span>
                </button>;
              })}
            </div>
            <div className="rounded-[14px] border border-black/10 bg-white/70 px-2.5 py-2 text-[10px] font-black text-gray-700">
              <div className="flex items-center gap-1.5 text-gray-950">
                <Calendar className="h-3.5 w-3.5 text-[#5B8700]" />
                当前账期 <span>8/26–8/31</span>
                <span className="ml-auto rounded-full bg-black px-2 py-0.5 text-[8px] text-[#CCFF00]">按发货时间归集</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[9px] text-gray-500">
                <span>对账截止 9/02</span>
                <span>未来 7 天待付款 ¥74,400</span>
              </div>
            </div>
          </div>
        )}

        {activeQueue === "commission" && (
          <div className="mt-2 space-y-2">
            <div className="grid grid-cols-2 rounded-[14px] bg-black/10 p-1">
              {[
                ["records", "佣金明细记录", "先看每一笔佣金来源"],
                ["pools", "按佣金池结算", "归集周期后确认与打款"],
              ].map(([id, label, desc]) => {
                const active = commissionView === id;
                return <button key={id} onClick={() => setCommissionView(id as "records" | "pools")} className={`rounded-[10px] px-2 py-1.5 text-left transition-all ${active ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/45"}`}>
                  <span className="block text-[10px] font-black">{label}</span>
                  <span className={`mt-0.5 block text-[8px] font-bold ${active ? "text-white/65" : "text-black/35"}`}>{desc}</span>
                </button>;
              })}
            </div>
            <div className="rounded-[14px] border border-black/10 bg-white/70 px-2.5 py-2 text-[10px] font-black text-gray-700">
              <div className="flex items-center gap-1.5 text-gray-950">
                <Calendar className="h-3.5 w-3.5 text-[#5B8700]" />
                当前佣金周期 <span>9/01–9/07</span>
                <span className="ml-auto rounded-full bg-black px-2 py-0.5 text-[8px] text-[#CCFF00]">按订单结算时间归集</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[9px] text-gray-500">
                <span>确认截止 9/09</span>
                <span>本周待付佣金 ¥24,200</span>
              </div>
            </div>
          </div>
        )}

        {activeQueue === "withdrawal" && (
          <div className="mt-2 rounded-[14px] border border-black/10 bg-white/70 px-2.5 py-2 text-[10px] font-black text-gray-700">
            <div className="flex items-center gap-1.5 text-gray-950">
              <ShieldCheck className="h-3.5 w-3.5 text-[#5B8700]" />
              当前批次 <span>9月18日</span>
              <span className="ml-auto rounded-full bg-black px-2 py-0.5 text-[8px] text-[#CCFF00]">风控先行 · 财务终审</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[9px] text-gray-500">
              <span>今日 18:00 审核截止</span>
              <span>通过后 2 小时内放款</span>
            </div>
          </div>
        )}

        <div className="mt-2 flex items-center gap-2 rounded-[18px] bg-white/50 p-1.5">
          <div className="flex h-9 flex-1 items-center gap-2 rounded-[12px] bg-white px-3 shadow-sm">
            <Search className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={activeQueue === "payment" && paymentView === "orders" ? "搜索采购单、商品、SKU或供应商..." : activeQueue === "payment" ? "搜索供应商或账单..." : activeQueue === "commission" && commissionView === "records" ? "搜索佣金单号、项目或来源事件..." : activeQueue === "commission" ? "搜索佣金池或账单..." : "搜索申请人、账户或状态..."}
              className="min-w-0 flex-1 bg-transparent text-[12px] font-bold text-gray-900 outline-none placeholder:text-gray-400"
            />
          </div>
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
          <button
            onClick={() => setActiveSheet("report")}
            className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-white text-gray-700 shadow-sm"
            aria-label="结算报表"
          >
            <BarChart3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setActiveSheet("overview")}
            className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-black text-[#CCFF00] shadow-sm"
            aria-label="财务总览"
          >
            <Wallet className="h-4 w-4" />
          </button>
        </div>

        {activeFilterCount > 0 && (
          <div className="mt-2 flex gap-1 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden">
            {[sourceFilter, statusFilter, cycleFilter, supplierFilterLabel, timeFilter].filter((item) => !item.startsWith("全部") && item !== "本账期").map((item) => (
              <span key={item} className="h-6 shrink-0 rounded-full bg-black/10 px-2.5 text-[9px] font-black leading-6 text-black/55">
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
              const count = activeQueue === "payment" && paymentView === "orders"
                ? (status === "全部"
                    ? visibleSupplierOrders.length
                    : supplierOrders.filter((order) => {
                        const settlement = settlementById[order.settlementId] as typeof settlements[number] | undefined;
                        return settlement && getActionStatus(settlement) === status;
                      }).length)
                : activeQueue === "commission" && commissionView === "records"
                  ? (status === "全部"
                      ? commissionOrders.length
                      : commissionOrders.filter((order) => {
                          const pool = commissionPoolById[order.poolId] as typeof settlements[number] | undefined;
                          if (status === "招商佣") return order.kind === "招商佣金";
                          if (status === "服务佣") return order.kind === "服务佣金";
                          return pool ? getActionStatus(pool) === status : false;
                        }).length)
                  : (status === "全部"
                      ? settlements.filter((item) => item.type === activeQueue).length
                      : settlements.filter((item) => item.type === activeQueue && matchesQueueStatus(item, status)).length);
              return (
                <button
                  key={status}
                  onClick={() => setQueueStatus(status)}
                  className={`h-7 shrink-0 rounded-full px-3 text-[10px] font-black transition-all ${
                    active ? "bg-black text-[#CCFF00]" : "bg-white text-gray-500 shadow-sm"
                  }`}
                >
                  {status} <span className={active ? "text-[#CCFF00]/70" : "text-gray-400"}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
        {activeQueue === "payment" && paymentView === "orders" ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1 text-[10px] font-black text-gray-500">
              <span>平台下单给供应商 · {visibleSupplierOrders.length} 笔</span>
              <span className="text-[#557400]">按发货时间倒序</span>
            </div>
            {visibleSupplierOrders.map((order) => {
              const settlement = settlementById[order.settlementId] as typeof settlements[number] | undefined;
              const statusColor = order.status === "部分退款" ? "bg-[#FFF5E8] text-[#B45309]" : order.status === "售后调整" ? "bg-[#FEE2E2] text-[#DC2626]" : "bg-[#F1FFD0] text-[#557400]";
              const products = order.products;
              const showFold = products.length > 3;
              const visibleProducts = showFold ? products.slice(0, 2) : products;
              return (
                <button key={order.id} onClick={() => settlement && openSettlementSheet(settlement, order.id)} className="w-full rounded-[16px] border border-gray-100 bg-white p-3 text-left shadow-[0_4px_14px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.99]">
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                    <span className="shrink-0 font-mono font-black text-gray-950">{order.id}</span>
                    <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${statusColor}`}>{order.status}</span>
                    <span className="min-w-0 flex-1 truncate text-right font-black text-gray-800">{supplierNameById[order.supplierId]}</span>
                  </div>
                  <div className="mt-0.5 text-[8px] text-gray-400">
                    {sourceLabel(order.source)}<span className="mx-1 text-gray-300">·</span>下单 {order.orderedAt}<span className="mx-1 text-gray-300">·</span>发货 {order.shippedAt}
                  </div>
                  <div className="mt-2 space-y-2">
                    {visibleProducts.map((p) => (
                      <div key={p.name} className="flex items-center gap-2.5">
                        <ImageWithFallback src={p.image} alt={p.name} className="h-12 w-12 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[12px] font-black text-gray-900">{p.name}</div>
                          <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{p.sku}</div>
                        </div>
                        <div className="shrink-0 text-[11px] font-black text-gray-700">{p.quantity}</div>
                      </div>
                    ))}
                    {showFold && (
                      <div className="text-center text-[9px] font-bold text-[#557400]">还有 {products.length - 2} 件商品 · 点击查看明细</div>
                    )}
                  </div>
                  <div className="mt-2.5 rounded-[12px] bg-[#F7F9FB] px-3 py-2">
                    <div className="flex items-center justify-between text-[9px] font-bold text-gray-500">
                      <span>{order.subOrderCount > 0 ? `${order.subOrderCount}笔订单 · 总量 ${order.totalQuantity}` : `总量 ${order.totalQuantity}`}</span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[9px] font-bold text-gray-500">
                      <span>成本 <b className="text-gray-900">{order.purchaseCost}</b></span>
                      <span>退款 <b className="text-gray-900">{order.refund}</b></span>
                      <span>运费 <b className="text-gray-900">{order.freight}</b></span>
                      <span>调整 <b className="text-[#B45309]">{order.adjustment}</b></span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between border-t border-gray-200/60 pt-1.5">
                      <span className="text-[10px] font-black text-gray-600">应付合计</span>
                      <span className="text-[16px] font-black text-gray-950">{order.payable}</span>
                    </div>
                  </div>
                </button>
              );
            })}
            {visibleSupplierOrders.length === 0 && <div className="rounded-[20px] bg-white p-6 text-center text-[12px] font-black text-gray-500">暂无匹配采购订单</div>}
          </div>
        ) : activeQueue === "commission" && commissionView === "records" ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1 text-[10px] font-black text-gray-500">
              <span>佣金来源记录 · {visibleCommissionOrders.length} 笔</span>
              <span className="text-[#557400]">按结算时间倒序</span>
            </div>
            {visibleCommissionOrders.map((order) => {
              const pool = commissionPoolById[order.poolId] as typeof settlements[number] | undefined;
              const poolStatus = pool ? getActionStatus(pool) : "待确认";
              return (
                <button key={order.id} onClick={() => pool && openSettlementSheet(pool)} className="w-full rounded-[16px] border border-gray-100 bg-white p-3 text-left shadow-[0_4px_14px_rgba(0,0,0,0.05)] transition-transform active:scale-[0.99]">
                  {/* 佣金单归属优先于来源事件：先确认单号、类型与池状态，再看佣金从哪来。 */}
                  <div className="border-b border-gray-100 pb-2 text-[9px] font-bold text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <span className="shrink-0 font-mono font-black text-gray-950">{order.id}</span>
                      <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${order.kind === "服务佣金" ? "bg-[#EDE9FE] text-[#5B21B6]" : "bg-[#F1FFD0] text-[#557400]"}`}>{order.kind === "服务佣金" ? "服务佣" : "招商佣"}</span>
                      <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${poolStatus === "已结算" ? "bg-gray-100 text-gray-500" : "bg-[#FFF5E8] text-[#B45309]"}`}>{poolStatus}</span>
                      <span className="min-w-0 flex-1 truncate text-right font-black text-gray-800">{order.project}</span>
                    </div>
                    <div className="mt-1 text-[8px] text-gray-400">结算时间 {order.earnedAt}</div>
                  </div>
                  <div className="mt-2 flex items-start gap-2.5">
                    <ImageWithFallback src={productImageByOrderId[order.id]} alt={order.project} className="h-14 w-14 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-black text-gray-950">{order.event}</div>
                      <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">归集至 {pool?.name ?? "佣金池"}</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-[9px] font-black text-gray-400">本笔佣金</div>
                      <div className="mt-0.5 text-[16px] font-black text-gray-950">{order.amount}</div>
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-1 text-[8px] font-bold text-gray-400">
                    <span>佣金基数 <b className="mt-0.5 block text-[10px] text-gray-900">{order.base}</b></span>
                    <span>比例 <b className="mt-0.5 block text-[10px] text-gray-900">{order.rate}</b></span>
                    <span>代扣税 <b className="mt-0.5 block text-[10px] text-gray-900">{order.tax}</b></span>
                    <span>记录状态 <b className="mt-0.5 block text-[10px] text-[#557400]">{order.status}</b></span>
                  </div>
                </button>
              );
            })}
            {visibleCommissionOrders.length === 0 && <div className="rounded-[20px] bg-white p-6 text-center text-[12px] font-black text-gray-500">暂无匹配佣金记录</div>}
          </div>
        ) : visibleSettlements.map((item) => {
          const actionStatus = getActionStatus(item);
          const actionLabel = getActionLabel(item);
          const processMeta = getProcessMeta(item);
          const isSupplierPayment = item.type === "payment";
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
                      <ImageWithFallback src={productImageByOrderId[item.id]} alt={item.name} className="h-10 w-10 shrink-0 rounded-full border border-gray-100 bg-gray-50 object-cover" />
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-[15px] font-black text-gray-950">{item.name}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-black text-gray-400">
                        <span>{item.source}</span>
                        <span className="text-gray-300">·</span>
                        <span>{isSupplierPayment && "billName" in item ? item.billName : item.cycle}</span>
                        <span className="text-gray-300">·</span>
                        <span>{item.orders}</span>
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="mb-1 text-[8px] font-black text-gray-400">{isSupplierPayment ? "应付供应商" : item.type === "commission" ? "应付佣金" : "提现金额"}</div>
                    <div className="text-[18px] font-black leading-none text-gray-950">{item.amount}</div>
                    <span className="mt-1 inline-flex rounded-full bg-[#FFF5E8] px-2 py-0.5 text-[9px] font-black text-[#D96B00]">
                      {actionStatus}
                    </span>
                  </div>
                </div>

                {isSupplierPayment && "orderAmount" in item && (
                  <>
                    <div className="mt-2 flex items-center justify-between rounded-[10px] border border-gray-100 bg-[#FBFCFD] px-2.5 py-1.5 text-[9px] font-black">
                      <span className="text-gray-500">账期 {item.cycle}</span>
                      <span className={item.status.includes("打款") ? "text-[#B45309]" : "text-[#557400]"}>{processMeta.urgency}</span>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1 rounded-[12px] bg-[#F7F9FB] p-2">
                      {[
                        ["订单金额", item.orderAmount],
                        ["采购成本", item.purchaseCost],
                        ["退款抵扣", item.refundDeduction],
                        ["运费", item.freight],
                      ].map(([label, value]) => (
                        <div key={label} className="min-w-0 border-r border-gray-200 last:border-r-0">
                          <div className="truncate text-[8px] font-bold text-gray-400">{label}</div>
                          <div className="mt-1 truncate text-[10px] font-black text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                      <AlertCircle className="h-3 w-3 shrink-0 text-[#D96B00]" />
                      <span className="shrink-0">损失与调整 {item.lossAmount}</span>
                      <span className="truncate text-gray-400">{item.lossDetails}</span>
                    </div>
                  </>
                )}

                {item.type === "commission" && "baseAmount" in item && (
                  <>
                    <div className="mt-2 flex items-center justify-between rounded-[10px] border border-gray-100 bg-[#FBFCFD] px-2.5 py-1.5 text-[9px] font-black">
                      <span className="text-gray-500">佣金周期 {item.cycle}</span>
                      <span className={item.status.includes("结算") ? "text-gray-400" : "text-[#B45309]"}>{processMeta.urgency}</span>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1 rounded-[12px] bg-[#F7F9FB] p-2">
                      {[
                        ["佣金基数", item.baseAmount],
                        ["综合比例", item.commissionRate],
                        ["代扣税费", item.taxDeduction],
                        ["佣金笔数", item.orders],
                      ].map(([label, value]) => (
                        <div key={label} className="min-w-0 border-r border-gray-200 last:border-r-0">
                          <div className="truncate text-[8px] font-bold text-gray-400">{label}</div>
                          <div className="mt-1 truncate text-[10px] font-black text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {item.type === "withdrawal" && (
                  <>
                    <div className="mt-2 flex items-center justify-between rounded-[10px] border border-gray-100 bg-[#FBFCFD] px-2.5 py-1.5 text-[9px] font-black">
                      <span className="text-gray-500">申请时间 {item.cycle}</span>
                      <span className={item.status === "已通过" ? "text-gray-400" : item.status === "风控中" ? "text-[#B45309]" : "text-[#557400]"}>{processMeta.urgency}</span>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1 rounded-[12px] bg-[#F7F9FB] p-2">
                      {[
                        ["手续费", "fee" in item ? item.fee : "—"],
                        ["实际到账", "netAmount" in item ? item.netAmount : "—"],
                        ["到账账户", "account" in item ? item.account : "—"],
                        ["申请身份", "withdrawType" in item ? item.withdrawType : "—"],
                      ].map(([label, value]) => (
                        <div key={label} className="min-w-0 border-r border-gray-200 last:border-r-0">
                          <div className="truncate text-[8px] font-bold text-gray-400">{label}</div>
                          <div className="mt-1 truncate text-[10px] font-black text-gray-900">{value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                      <ShieldCheck className={`h-3 w-3 shrink-0 ${item.status === "风控中" ? "text-[#D96B00]" : "text-[#557400]"}`} />
                      <span className="shrink-0">风控校验</span>
                      <span className="truncate text-gray-400">{"riskResult" in item ? item.riskResult : "—"}</span>
                    </div>
                  </>
                )}

                <div className="mt-2 flex items-center justify-between gap-2 rounded-[12px] bg-[#F7F9FB] px-2.5 py-2">
                  <div className="min-w-0 flex-1 truncate text-[10px] font-black text-gray-500">
                    当前：<span className="text-gray-950">{processMeta.current}</span>
                    <span className="mx-1 text-gray-300">·</span>
                    下一步：{processMeta.next}
                  </div>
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
        )})}
        {((activeQueue === "payment" && paymentView === "orders" && visibleSupplierOrders.length === 0) || (activeQueue === "commission" && commissionView === "records" && visibleCommissionOrders.length === 0) || ((activeQueue !== "payment" || paymentView !== "orders") && (activeQueue !== "commission" || commissionView !== "records") && visibleSettlements.length === 0)) && (
          <div className="rounded-[20px] bg-white p-6 text-center shadow-sm">
            <div className="text-[14px] font-black text-gray-900">{activeQueue === "payment" && paymentView === "orders" ? "暂无匹配采购订单" : activeQueue === "commission" && commissionView === "records" ? "暂无匹配佣金记录" : "暂无匹配结算单"}</div>
            <div className="mt-1 text-[11px] font-bold text-gray-400">换个关键词或切换队列看看</div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeSheet && (
          <motion.div
            className="absolute inset-0 z-50 flex items-end bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveSheet(null);
              setSelectedOrderId(null);
            }}
          >
            <motion.div
              className="max-h-[82%] w-full overflow-y-auto rounded-t-[28px] bg-white px-4 pb-5 pt-4 shadow-2xl"
              initial={{ y: 360 }}
              animate={{ y: 0 }}
              exit={{ y: 360 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="text-[18px] font-black text-gray-950">
                    {activeSheet === "overview" && "供应财务总览"}
                    {activeSheet === "report" && "结算报表"}
                    {activeSheet === "filter" && "筛选结算单"}
                    {activeSheet === "reconcile" && "供应商货款对账"}
                    {activeSheet === "settle" && "确认供应商打款"}
                    {activeSheet === "withdrawal" && "提现审核"}
                    {activeSheet === "detail" && "供应商账单明细"}
                    {activeSheet === "commission" && "佣金结算确认"}
                  </div>
                  <div className="mt-1 text-[11px] font-bold text-gray-400">
                    {activeSheet === "filter" ? "来源、状态和账期用于缩小待处理范围" : selectedSettlement?.name || "供应链财务队列"}
                  </div>
                </div>
                <button onClick={() => { setActiveSheet(null); setSelectedOrderId(null); }} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-gray-500">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {activeSheet === "overview" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ["待结供应商货款", "¥186,000"],
                      ["待结招商佣金", "¥32,000"],
                      ["提现待审核", "9 笔"],
                      ["风险冻结金额", "¥8,200"],
                    ].map(([label, value], index) => (
                      <button
                        key={label}
                        className={`rounded-2xl p-3 text-left ${index === 0 ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-950"}`}
                      >
                        <div className="text-[10px] font-black opacity-60">{label}</div>
                        <div className="mt-1 text-[18px] font-black">{value}</div>
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setActiveSheet("report")} className="h-12 w-full rounded-2xl bg-[#CCFF00] text-[13px] font-black text-black">
                    查看结算报表
                  </button>
                </div>
              )}

              {activeSheet === "report" && (
                <div className="space-y-3">
                  <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
                    {["本周", "本月", "待复核", "待打款"].map((tab, index) => (
                      <button key={tab} className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-black ${index === 0 ? "bg-black text-[#CCFF00]" : "bg-gray-100 text-gray-500"}`}>
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-2xl bg-[#F7F9FB] p-3">
                    {[
                      ["货款结算", "¥186,000", "12 单"],
                      ["佣金结算", "¥32,000", "6 单"],
                      ["提现审核", "¥48,600", "9 笔"],
                    ].map(([label, value, count]) => (
                      <div key={label} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0">
                        <div>
                          <div className="text-[12px] font-black text-gray-950">{label}</div>
                          <div className="text-[10px] font-bold text-gray-400">{count}</div>
                        </div>
                        <div className="text-[15px] font-black text-[#5B8700]">{value}</div>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => onNavigate("financial_report")} className="h-12 w-full rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
                    进入完整财务报表
                  </button>
                </div>
              )}

              {activeSheet === "filter" && (
                <div className="space-y-4">
                  {activeQueue === "payment" && (
                    <>
                      <div>
                        <div className="mb-2 text-[12px] font-black text-gray-900">供应商</div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            ["全部供应商", "全部供应商"],
                            ["王大山优质供应商", "wang"],
                            ["李科技电子批发中心", "li"],
                          ].map(([label, value]) => {
                            const active = supplierFilter === value;
                            return <button key={value} onClick={() => setSupplierFilter(value)} className={`h-9 rounded-full px-3 text-[11px] font-black ${active ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-500"}`}>{label}</button>;
                          })}
                        </div>
                      </div>
                      <div>
                        <div className="mb-2 text-[12px] font-black text-gray-900">发货时间</div>
                        <div className="flex flex-wrap gap-2">
                          {["本账期", "本周", "本月", "全部时间"].map((option) => {
                            const active = timeFilter === option;
                            return <button key={option} onClick={() => setTimeFilter(option)} className={`h-9 rounded-full px-3 text-[11px] font-black ${active ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-500"}`}>{option}</button>;
                          })}
                        </div>
                        <div className="mt-1.5 text-[10px] font-bold text-gray-400">结算以平台向供应商下单后的发货时间归集。</div>
                      </div>
                    </>
                  )}
                  {[
                    {
                      title: "来源类型",
                      value: sourceFilter,
                      setValue: setSourceFilter,
                      options: ["全部来源", "供应商供货", "供应链平台", "平台招商", "渠道商提现"],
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
                      options: ["全部账期", "本周期", "本账期", "本周", "今日"],
                    },
                  ].map((group) => (
                    <div key={group.title}>
                      <div className="mb-2 text-[12px] font-black text-gray-900">{group.title}</div>
                      <div className="flex flex-wrap gap-2">
                        {group.options.map((option) => {
                          const active = group.value === option;
                          return (
                            <button
                              key={option}
                              onClick={() => group.setValue(option)}
                              className={`h-9 rounded-full px-3 text-[11px] font-black ${
                                active ? "bg-black text-[#CCFF00]" : "bg-[#F7F9FB] text-gray-500"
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
                      }}
                      className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600"
                    >
                      重置
                    </button>
                    <button
                      onClick={() => setActiveSheet(null)}
                      className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]"
                    >
                      查看 {visibleSettlements.length} 条
                    </button>
                  </div>
                </div>
              )}

              {(activeSheet === "reconcile" || activeSheet === "settle" || activeSheet === "detail") && selectedSettlement && (
                <div className="space-y-3">
                  {/* 顶部决策摘要：打开即见应付金额与关键时间，不随页签切换 */}
                  <div className="rounded-2xl bg-black p-3.5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[10px] font-black text-white/50">应付供应商金额</div>
                        <div className="mt-1 text-[24px] font-black leading-none text-[#CCFF00]">{selectedSettlement.amount}</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-[9px] font-black text-white/45">对账时限</div>
                        <div className="mt-0.5 text-[11px] font-black text-white">{selectedSettlement.reconciliationDue || "待确认"}</div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2.5 border-t border-white/10 pt-2 text-[9px] font-bold text-white/55">
                      <span>{selectedSettlement.orders}</span>
                      <span>订单金额 {selectedSettlement.orderAmount || "—"}</span>
                      <span className="ml-auto truncate">{selectedSettlement.paymentDue || "对账后生成"}</span>
                    </div>
                  </div>

                  {/* 汇总与明细分页签：核对构成在「账单汇总」，逐单核对在「订单明细」 */}
                  <div className="grid grid-cols-2 rounded-[14px] bg-[#F7F9FB] p-1">
                    {[
                      ["summary", "账单汇总", "构成核对"],
                      ["orders", "订单明细", "逐单核对"],
                    ].map(([id, label, desc]) => {
                      const active = sheetTab === id;
                      return (
                        <button key={id} onClick={() => setSheetTab(id as "summary" | "orders")} className={`rounded-[10px] px-3 py-2 text-left transition-all ${active ? "bg-black shadow-sm" : ""}`}>
                          <span className={`block text-[11px] font-black ${active ? "text-[#CCFF00]" : "text-gray-600"}`}>{label}</span>
                          <span className={`mt-0.5 block text-[8px] font-bold ${active ? "text-white/65" : "text-gray-400"}`}>{desc}</span>
                        </button>
                      );
                    })}
                  </div>

                  {sheetTab === "summary" ? (
                    <>
                      <div className="rounded-2xl bg-[#F7F9FB] p-3">
                        {[
                          ["结算对象", selectedSettlement.name],
                          ["结算单号", selectedSettlement.id || "系统生成中"],
                          ["账单名称", selectedSettlement.billName || "供应商账期结算"],
                          ["订单范围", selectedSettlement.cycle],
                          ["对账截止", selectedSettlement.reconciliationDue || "待确认"],
                          ["付款时间", selectedSettlement.paymentDue || "对账后生成"],
                          ["订单数", selectedSettlement.orders],
                          ["订单金额", selectedSettlement.orderAmount || "—"],
                        ].map(([label, value]) => (
                          <div key={label} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0">
                            <span className="text-[11px] font-bold text-gray-400">{label}</span>
                            <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">{value}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl border border-gray-100 bg-white p-3">
                        <div className="mb-2 text-[12px] font-black text-gray-950">应付金额构成</div>
                        {[
                          ["采购成本", selectedSettlement.purchaseCost || "—"],
                          ["退款抵扣", selectedSettlement.refundDeduction || "—"],
                          ["运费", selectedSettlement.freight || "—"],
                          ["其他费用", selectedSettlement.otherFees || "¥0"],
                        ].map(([label, value]) => (
                          <div key={label} className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0">
                            <span className="text-[11px] font-bold text-gray-500">{label}</span>
                            <span className="text-[12px] font-black text-gray-950">{value}</span>
                          </div>
                        ))}
                        <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-2.5">
                          <span className="text-[11px] font-black text-gray-950">应付供应商金额</span>
                          <span className="text-[18px] font-black text-[#557400]">{selectedSettlement.amount}</span>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#F7DDB8] bg-[#FFF9F0] p-3 text-[11px] font-bold leading-5 text-[#9A5A00]">
                        <div className="mb-1 flex items-center gap-1.5 text-[12px] font-black"><AlertCircle className="h-3.5 w-3.5" />本期损失与调整 {selectedSettlement.lossAmount || "¥0"}</div>
                        {selectedSettlement.lossDetails || "暂无退款、售后、补发或价格调整。"}
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-gray-100 bg-white p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[12px] font-black text-gray-950">平台下单给供应商的订单明细</div>
                          <div className="mt-1 text-[10px] font-bold text-gray-400">按供应商与发货时间归集 · 每一单均可核对</div>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#F1FFD0] px-2 py-1 text-[9px] font-black text-[#557400]">{selectedSettlement.orders}</span>
                      </div>
                      <div className="mt-3 space-y-2">
                        {pagedSupplierOrders.map((order) => {
                          const isSelectedOrder = order.id === selectedOrderId;
                          const statusColor = order.status === "部分退款" ? "bg-[#FFF5E8] text-[#B45309]" : order.status === "售后调整" ? "bg-[#FEE2E2] text-[#DC2626]" : "bg-[#F1FFD0] text-[#557400]";
                          const products = order.products;
                          const showFold = products.length > 3;
                          const visibleProducts = showFold ? products.slice(0, 2) : products;
                          return (
                          <div key={order.id} className={`rounded-xl border p-2.5 transition-colors ${isSelectedOrder ? "border-[#B8E600] bg-[#FAFFF0] shadow-[0_0_0_2px_rgba(204,255,0,0.35)]" : "border-gray-100 bg-[#FBFCFD]"}`}>
                            {isSelectedOrder && <div className="mb-1.5 text-[9px] font-black text-[#557400]">当前查看订单</div>}
                            <div className="flex items-center gap-1.5">
                              <span className="shrink-0 font-mono text-[10px] font-black text-gray-950">{order.id}</span>
                              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${statusColor}`}>{order.status}</span>
                              <span className="ml-auto shrink-0 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-black text-gray-500">{sourceLabel(order.source)}</span>
                            </div>
                            <div className="mt-2 space-y-1.5">
                              {visibleProducts.map((p) => (
                                <div key={p.name} className="flex items-center gap-2">
                                  <ImageWithFallback src={p.image} alt={p.name} className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover" />
                                  <div className="min-w-0 flex-1">
                                    <div className="truncate text-[11px] font-black text-gray-800">{p.name}</div>
                                    <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{p.sku}</div>
                                  </div>
                                  <div className="shrink-0 text-[10px] font-black text-gray-700">{p.quantity}</div>
                                </div>
                              ))}
                              {showFold && (
                                <div className="text-center text-[8px] font-bold text-[#557400]">还有 {products.length - 2} 件商品</div>
                              )}
                            </div>
                            <div className="mt-2 rounded-[10px] bg-white px-2.5 py-1.5">
                              <div className="text-[8px] font-bold text-gray-500">{order.subOrderCount > 0 ? `${order.subOrderCount}笔 · 总量 ${order.totalQuantity}` : `总量 ${order.totalQuantity}`}</div>
                              <div className="mt-0.5 flex flex-wrap gap-x-2 text-[8px] font-bold text-gray-500">
                                <span>成本 <b className="text-gray-900">{order.purchaseCost}</b></span>
                                <span>退款 <b className="text-gray-900">{order.refund}</b></span>
                                <span>运费 <b className="text-gray-900">{order.freight}</b></span>
                              </div>
                              <div className="mt-1 flex items-center justify-between border-t border-gray-100 pt-1">
                                <span className="text-[9px] font-black text-gray-600">应付</span>
                                <span className="text-[14px] font-black text-gray-950">{order.payable}</span>
                              </div>
                            </div>
                            {order.subOrders.length > 0 && (
                              <div className="mt-2 space-y-2 border-t border-gray-100 pt-2">
                                <div className="text-[9px] font-black text-gray-500">对应渠道订单 · 链路溯源</div>
                                {order.subOrders.map((sub, sIdx) => {
                                  const isSelf = sub.agentName === sub.recipientName;
                                  return (
                                  <div key={sub.orderId} className="rounded-xl border border-gray-100 bg-white p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                                    {/* 头部：序号 + 单号 + 状态 + 金额 */}
                                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500">
                                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-black text-[8px] font-black text-[#CCFF00]">{sIdx + 1}</span>
                                      <span className="shrink-0 font-mono font-black text-gray-950">{sub.orderId}</span>
                                      <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${sub.status === "部分退款" ? "bg-[#FFF5E8] text-[#B45309]" : sub.status === "售后调整" ? "bg-[#FEE2E2] text-[#DC2626]" : "bg-[#F1FFD0] text-[#557400]"}`}>{sub.status}</span>
                                      <span className="ml-auto shrink-0 text-[14px] font-black text-gray-950">{sub.amount}</span>
                                    </div>
                                    {/* 链路行 */}
                                    <div className="mt-1.5 flex items-center gap-1 text-[8px] font-bold text-gray-400">
                                      {isSelf ? (
                                        <span className="text-gray-600">{sub.agentName} · 直接下单</span>
                                      ) : (
                                        <>
                                          <span className="font-black text-gray-700">{sub.agentName}</span>
                                          <span className="text-gray-300">──→</span>
                                          <span className="font-black text-gray-700">{sub.recipientName}</span>
                                          <span className="text-gray-400">· 收件消费者</span>
                                        </>
                                      )}
                                      <span className="ml-auto text-gray-400">{sub.recipientPhone} · {sub.recipientCity}</span>
                                    </div>
                                    {/* 商品列表：与采购订单卡一致 */}
                                    <div className="mt-2 space-y-2">
                                      {sub.products.map((sp) => {
                                        const pImg = order.products.find((pp) => pp.name === sp.name)?.image || "";
                                        return (
                                        <div key={sp.name} className="flex items-center gap-2.5">
                                          <ImageWithFallback src={pImg} alt={sp.name} className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover" />
                                          <div className="min-w-0 flex-1">
                                            <div className="truncate text-[10px] font-black text-gray-900">{sp.name}</div>
                                            <div className="mt-0.5 text-[8px] font-bold text-gray-400">{sp.quantity}</div>
                                          </div>
                                          <div className="shrink-0 text-right">
                                            <div className="text-[10px] font-black text-gray-900">{sp.amount}</div>
                                            {sp.refund && <div className="text-[8px] font-black text-[#B45309]">{sp.refund}</div>}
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
                          onClick={() => setOrderPage(Math.max(1, safeOrderPage - 1))}
                          disabled={safeOrderPage === 1}
                          className={`h-9 rounded-full px-4 text-[10px] font-black transition-all ${safeOrderPage === 1 ? "bg-[#F7F9FB] text-gray-400" : "bg-black text-[#CCFF00] active:scale-[0.97]"}`}
                        >
                          上一页
                        </button>
                        <span className="text-[10px] font-black text-gray-500">{safeOrderPage} / {orderTotalPages} 页 · 共 {selectedSupplierOrders.length} 单</span>
                        <button
                          onClick={() => setOrderPage(Math.min(orderTotalPages, safeOrderPage + 1))}
                          disabled={safeOrderPage === orderTotalPages}
                          className={`h-9 rounded-full px-4 text-[10px] font-black transition-all ${safeOrderPage === orderTotalPages ? "bg-[#F7F9FB] text-gray-400" : "bg-black text-[#CCFF00] active:scale-[0.97]"}`}
                        >
                          下一页
                        </button>
                      </div>
                      <div className="mt-3 rounded-xl border border-[#E7EDDA] bg-[#FAFFF0] px-3 py-2 text-[9px] font-bold leading-4 text-[#557400]">
                        当前账单已完成逐单核对；如需追溯其他账期或供应商的采购记录，可进入全量台账。
                      </div>
                      <button onClick={() => onNavigate("platform_purchase_orders")} className="mt-2.5 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#F7F9FB] text-[11px] font-black text-gray-700">
                        查看全部采购订单台账
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3 text-[11px] font-bold leading-5 text-[#557400]">
                    订单、退款与售后已按发货时间归入本账期；确认后同步供应商账单与平台财务流水。佣金不计入本账单，在“佣金结算”中独立处理。
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setActiveSheet(null)} className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600">
                      暂不处理
                    </button>
                    <button onClick={() => setActiveSheet(null)} className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
                      {activeSheet === "settle" ? "确认打款" : "确认对账"}
                    </button>
                  </div>
                </div>
              )}

              {activeSheet === "withdrawal" && (
                <div className="space-y-3">
                  {/* 顶部决策摘要：申请人头像 + 提现金额 + 申请身份，打开即见 */}
                  {selectedSettlement && (
                    <div className="flex items-center gap-3 rounded-2xl bg-black p-3.5">
                      <ImageWithFallback src={productImageByOrderId[selectedSettlement.id]} alt={selectedSettlement.name} className="h-12 w-12 shrink-0 rounded-full border border-white/15 bg-white/10 object-cover" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[14px] font-black text-white">{selectedSettlement.name}</div>
                        <div className="mt-0.5 truncate text-[10px] font-bold text-white/55">{selectedSettlement.source} · {"withdrawType" in selectedSettlement ? selectedSettlement.withdrawType : "渠道商"}</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-[9px] font-black text-white/45">提现金额</div>
                        <div className="mt-0.5 text-[18px] font-black text-[#CCFF00]">{selectedSettlement.amount}</div>
                      </div>
                    </div>
                  )}
                  <div className="rounded-2xl bg-[#F7F9FB] p-3">
                    {[
                      ["申请人", selectedSettlement?.name || "陈运动"],
                      ["提现单号", selectedSettlement?.id || "系统生成中"],
                      ["申请时间", selectedSettlement?.cycle || "今日"],
                      ["申请身份", "withdrawType" in (selectedSettlement || {}) ? selectedSettlement.withdrawType : "渠道商"],
                      ["到账账户", "account" in (selectedSettlement || {}) ? selectedSettlement.account : "招商银行 尾号 0826"],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0">
                        <span className="text-[11px] font-bold text-gray-400">{label}</span>
                        <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 text-[12px] font-black text-gray-950">到账金额构成</div>
                    {[
                      ["提现金额", selectedSettlement?.amount || "¥8,600"],
                      ["手续费（0.1%）", "fee" in (selectedSettlement || {}) ? selectedSettlement.fee : "¥8.60"],
                      ["其他费用", "¥0"],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0">
                        <span className="text-[11px] font-bold text-gray-500">{label}</span>
                        <span className="text-[12px] font-black text-gray-950">{value}</span>
                      </div>
                    ))}
                    <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-2.5">
                      <span className="text-[11px] font-black text-gray-950">实际到账金额</span>
                      <span className="text-[18px] font-black text-[#557400]">{"netAmount" in (selectedSettlement || {}) ? selectedSettlement.netAmount : "¥8,591"}</span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-white p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-[12px] font-black text-gray-950">风控校验</div>
                      <span className={`rounded-full px-2 py-0.5 text-[9px] font-black ${selectedSettlement?.status === "风控中" ? "bg-[#FFF5E8] text-[#B45309]" : "bg-[#F1FFD0] text-[#557400]"}`}>{"riskResult" in (selectedSettlement || {}) ? selectedSettlement.riskResult : "实名一致 · 账户正常"}</span>
                    </div>
                    {[
                      ["实名认证", "与收款账户实名一致", true],
                      ["账户状态", "银行卡正常 · 无冻结记录", true],
                      ["流水核查", selectedSettlement?.status === "风控中" ? "大额提现 · 待复核确认" : "近 30 天无异常流水", selectedSettlement?.status !== "风控中"],
                    ].map(([label, desc, passed]) => (
                      <div key={label as string} className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0">
                        <span className="text-[11px] font-bold text-gray-500">{label}</span>
                        <span className={`flex items-center gap-1 text-[11px] font-black ${passed ? "text-[#557400]" : "text-[#B45309]"}`}>
                          {passed ? <CheckCircle2 className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {desc}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3 text-[11px] font-bold leading-5 text-[#557400]">
                    审核通过后 2 小时内放款至绑定账户；驳回后金额自动退回收益余额，申请人可修改账户后重新发起。
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setActiveSheet(null)} className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600">
                      驳回
                    </button>
                    <button onClick={() => setActiveSheet(null)} className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
                      审核通过
                    </button>
                  </div>
                </div>
              )}

              {activeSheet === "commission" && selectedSettlement && (
                <div className="space-y-3">
                  {/* 顶部决策摘要：应付佣金与确认进度，不随页签切换 */}
                  <div className="rounded-2xl bg-black p-3.5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[10px] font-black text-white/50">应付佣金合计</div>
                        <div className="mt-1 text-[24px] font-black leading-none text-[#CCFF00]">{selectedSettlement.amount}</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-[9px] font-black text-white/45">结算时限</div>
                        <div className="mt-0.5 text-[11px] font-black text-white">{"confirmDue" in selectedSettlement ? selectedSettlement.confirmDue : "待确认"}</div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2.5 border-t border-white/10 pt-2 text-[9px] font-bold text-white/55">
                      <span>{selectedSettlement.orders}</span>
                      <span>佣金基数 {"baseAmount" in selectedSettlement ? selectedSettlement.baseAmount : "—"}</span>
                      <span className="ml-auto truncate">{"paymentDue" in selectedSettlement ? selectedSettlement.paymentDue : "确认后生成"}</span>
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
                        <button key={id} onClick={() => setSheetTab(id as "summary" | "orders")} className={`rounded-[10px] px-3 py-2 text-left transition-all ${active ? "bg-black shadow-sm" : ""}`}>
                          <span className={`block text-[11px] font-black ${active ? "text-[#CCFF00]" : "text-gray-600"}`}>{label}</span>
                          <span className={`mt-0.5 block text-[8px] font-bold ${active ? "text-white/65" : "text-gray-400"}`}>{desc}</span>
                        </button>
                      );
                    })}
                  </div>

                  {sheetTab === "summary" ? (
                    <>
                      <div className="rounded-2xl bg-[#F7F9FB] p-3">
                        {[
                          ["结算对象", selectedSettlement.name],
                          ["结算单号", selectedSettlement.id || "系统生成中"],
                          ["账单名称", selectedSettlement.billName || "佣金池周期结算"],
                          ["佣金周期", selectedSettlement.cycle],
                          ["佣金类型", "poolType" in selectedSettlement ? selectedSettlement.poolType : "—"],
                          ["确认进度", "confirmDue" in selectedSettlement ? selectedSettlement.confirmDue : "待确认"],
                          ["打款时间", "paymentDue" in selectedSettlement ? selectedSettlement.paymentDue : "确认后生成"],
                          ["佣金笔数", selectedSettlement.orders],
                        ].map(([label, value]) => (
                          <div key={label} className="flex items-center justify-between border-b border-gray-200 py-2 last:border-b-0">
                            <span className="text-[11px] font-bold text-gray-400">{label}</span>
                            <span className="max-w-[65%] truncate text-right text-[12px] font-black text-gray-950">{value}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl border border-gray-100 bg-white p-3">
                        <div className="mb-2 text-[12px] font-black text-gray-950">应付佣金构成</div>
                        {[
                          ["佣金基数", "baseAmount" in selectedSettlement ? selectedSettlement.baseAmount : "—"],
                          ["综合比例", "commissionRate" in selectedSettlement ? selectedSettlement.commissionRate : "—"],
                          ["代扣税费", "taxDeduction" in selectedSettlement ? selectedSettlement.taxDeduction : "—"],
                          ["其他费用", selectedSettlement.otherFees || "¥0"],
                        ].map(([label, value]) => (
                          <div key={label} className="flex items-center justify-between border-b border-gray-100 py-2 last:border-b-0">
                            <span className="text-[11px] font-bold text-gray-500">{label}</span>
                            <span className="text-[12px] font-black text-gray-950">{value}</span>
                          </div>
                        ))}
                        <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-2.5">
                          <span className="text-[11px] font-black text-gray-950">应付佣金合计</span>
                          <span className="text-[18px] font-black text-[#557400]">{selectedSettlement.amount}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-gray-100 bg-white p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[12px] font-black text-gray-950">归集到本池的佣金明细</div>
                          <div className="mt-1 text-[10px] font-bold text-gray-400">按订单结算时间归集 · 每一笔均可核对</div>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#F1FFD0] px-2 py-1 text-[9px] font-black text-[#557400]">{selectedSettlement.orders}</span>
                      </div>
                      <div className="mt-3 space-y-2">
                        {selectedCommissionOrders.map((order) => (
                          <div key={order.id} className="rounded-xl border border-gray-100 bg-[#FBFCFD] p-2.5">
                            <div className="flex items-center gap-1.5 border-b border-gray-100 pb-1.5">
                              <span className="shrink-0 font-mono text-[10px] font-black text-gray-950">{order.id}</span>
                              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black ${order.kind === "服务佣金" ? "bg-[#EDE9FE] text-[#5B21B6]" : "bg-[#F1FFD0] text-[#557400]"}`}>{order.kind === "服务佣金" ? "服务佣" : "招商佣"}</span>
                              <span className="ml-auto shrink-0 rounded-full bg-white px-1.5 py-0.5 text-[8px] font-black text-gray-500">{order.status}</span>
                            </div>
                            <div className="mt-2 flex items-start gap-2.5">
                              <ImageWithFallback src={productImageByOrderId[order.id]} alt={order.project} className="h-14 w-14 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover" />
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-[11px] font-black text-gray-800">{order.event}</div>
                                <div className="mt-0.5 truncate text-[9px] font-bold text-gray-400">{order.project}</div>
                                <div className="mt-1 truncate text-[9px] font-bold text-gray-500">归集 {order.earnedAt}</div>
                              </div>
                              <div className="shrink-0 text-right">
                                <div className="text-[9px] font-black text-gray-400">本笔佣金</div>
                                <div className="mt-0.5 text-[14px] font-black text-gray-950">{order.amount}</div>
                              </div>
                            </div>
                            <div className="mt-2 grid grid-cols-3 gap-1 border-t border-gray-100 pt-2 text-[8px] font-bold text-gray-400">
                              <span>佣金基数 <b className="mt-0.5 block text-[10px] text-gray-900">{order.base}</b></span>
                              <span>比例 <b className="mt-0.5 block text-[10px] text-gray-900">{order.rate}</b></span>
                              <span>代扣税 <b className="mt-0.5 block text-[10px] text-gray-900">{order.tax}</b></span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3 text-[11px] font-bold leading-5 text-[#557400]">
                    佣金按订单结算时间归集到池；确认后按周期自动打款至渠道商/招商人员收益余额，并同步平台财务流水。货款结算在「供应商账款」中独立处理。
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setActiveSheet(null)} className="h-12 rounded-2xl bg-gray-100 text-[13px] font-black text-gray-600">
                      暂不处理
                    </button>
                    <button onClick={() => setActiveSheet(null)} className="h-12 rounded-2xl bg-black text-[13px] font-black text-[#CCFF00]">
                      {selectedSettlement.status.includes("打款") ? "确认打款" : selectedSettlement.status.includes("结算") ? "知道了" : "确认结算"}
                    </button>
                  </div>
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
  const progress = Math.min(100, Math.round((bossState.growth / info.nextTarget) * 100));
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
          <div className="h-full bg-[#CCFF00] shadow-[0_0_10px_#CCFF00] transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
        {info.hasNext ? (
          <p className="mt-2 text-[10px] font-bold text-gray-400">升级 Lv{info.level + 1} · {info.perk}</p>
        ) : (
          <p className="mt-2 text-[10px] font-bold text-[#CCFF00]">已达最高等级 · 尊享全部权益</p>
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
    { id: "selection", title: "完成今日选品", note: "进入货盘加购 3 款商品", growth: 800 },
    { id: "share", title: "分享项目小程序", note: "分享给粉丝或朋友圈", growth: 600 },
    { id: "invite", title: "邀请 1 位渠道商", note: "发送团队邀请链接", growth: 1000 },
    { id: "purchase", title: "完成一笔进货", note: "任意项目进货下单", growth: 1200 },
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
        <div className="sticky top-0 z-20 mx-auto w-fit rounded-full bg-black px-4 py-2 text-[11px] font-black text-[#CCFF00] shadow-lg">{toast}</div>
      )}
      {tasks.map((task) => {
        const done = doneTasks.includes(task.id);
        return (
          <div key={task.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl bg-white">
            <div className="flex items-center gap-3">
              <div className={["w-10 h-10 rounded-full flex items-center justify-center font-bold", done ? "bg-[#E7FFC3] text-[#4C7200]" : "bg-yellow-50 text-yellow-600"].join(" ")}>
                {done ? "✓" : "+"}
              </div>
              <div>
                <div className="font-bold text-sm text-gray-800">{task.title}</div>
                <div className="text-xs text-gray-400">{task.note} · +{task.growth} 成长值</div>
              </div>
            </div>
            <button
              onClick={() => completeTask(task)}
              disabled={done}
              className={["text-xs px-3 py-1.5 rounded-full font-black transition-colors", done ? "bg-gray-100 text-gray-400" : "bg-black text-[#CCFF00]"].join(" ")}
            >
              {done ? "已完成" : "去完成"}
            </button>
          </div>
        );
      })}
      <p className="pt-1 text-center text-[10px] font-bold text-gray-400">完成搞钱任务获得成长值，升级解锁高端项目申请（如 AI创始人IP）</p>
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
  return savedRole === "agent" || savedRole === "supplier" || savedRole === "platform" ? savedRole : null;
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
    if (saved === "project_detail" || saved === "standalone_miniapp") return "market";
    return saved;
  });
  const [previousPage, setPreviousPage] = useState<string>("workspace"); // 追踪前一个页面
  const [activeProductId, setActiveProductId] = useState<
    string | null
  >(null);
  const [activeAuditProduct, setActiveAuditProduct] = useState<any>(null);
  const [approvedAuditProducts, setApprovedAuditProducts] = useState<any[]>([]);
  const [blacklistedAuditProductIds, setBlacklistedAuditProductIds] = useState<string[]>([]);
  const [activeListingProduct, setActiveListingProduct] = useState<any>(null);
  const [activeListingSection, setActiveListingSection] = useState<string | null>(null);
  const [authProgressProduct, setAuthProgressProduct] = useState<any>(null);
  const [showAuthProgressModal, setShowAuthProgressModal] = useState(false);
  const [activeSupplier, setActiveSupplier] = useState<{id: string, name: string} | null>(null);
  const [marketTab, setMarketTab] = useState<'market' | 'mine'>('market');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null); // 添加项目ID状态
  const [projectDetailBackTo, setProjectDetailBackTo] = useState<string>("project_market");
  const [agentMarketBackTo, setAgentMarketBackTo] = useState<string>("project_market");
  // 经营类页面的动态返回页：从渠道市场「立即推广」或项目详情的经营入口进入时返回来源页，其余入口默认工作台
  const [purchaseBackTo, setPurchaseBackTo] = useState<string>("workspace");
  // 独立项目小程序：从工具栏「项目小程序」选择打开后，记录来源页供关闭返回
  const [standaloneMiniAppBackTo, setStandaloneMiniAppBackTo] = useState<string>("market");
  // Boss 等级动态化：做搞钱任务成长值增长，达标升级解锁高端项目
  const [, setBossVersion] = useState(0);
  useEffect(() => subscribeBossState(() => setBossVersion((version) => version + 1)), []);
  const currentBossLevel = getBossLevel();
  // 从项目详情「去升级」跳到任务页后，顶部提供返回该详情的入口
  const [taskBackToProjectId, setTaskBackToProjectId] = useState<string | null>(null);
  // 记录项目市场的来源页与初始页签，保证返回路径不断链、直达目标页签
  const [projectMarketBackTo, setProjectMarketBackTo] = useState<string>("workspace");
  const [marketInitialView, setMarketInitialView] = useState<'mine' | 'discover' | 'applications'>('mine');
  const [pendingPurchaseProductIds, setPendingPurchaseProductIds] = useState<string[]>([]);
  const [pendingPurchaseProducts, setPendingPurchaseProducts] = useState<any[]>([]);
  const [publishedPurchaseProductIds, setPublishedPurchaseProductIds] = useState<string[]>([]);
  const [transferredSelectionProductIds, setTransferredSelectionProductIds] = useState<string[]>([]);

  // Shared State for Agent Levels
  const [agentLevels, setAgentLevels] = useState<AgentLevel[]>([
    { id: '1', name: '招商专员', minRevenue: 0, commissionRate: 5, color: 'bg-blue-50', iconName: 'Users', roleCategory: 'agent', upgradeCondition: '新人起步等级' },
    { id: '2', name: '招商经理', minRevenue: 50000, commissionRate: 8, color: 'bg-cyan-50', iconName: 'Zap', roleCategory: 'agent', upgradeCondition: '业绩达¥5万，邀请10人' },
    { id: '3', name: '招商主席', minRevenue: 200000, commissionRate: 10, color: 'bg-purple-50', iconName: 'Award', roleCategory: 'company', upgradeCondition: '业绩达¥20万，团队GMV ¥50万' },
    { id: '4', name: '选品总监', minRevenue: 500000, commissionRate: 12, color: 'bg-yellow-50', iconName: 'Star', roleCategory: 'company', upgradeCondition: '业绩达¥50万，负责选品决策' },
    { id: '5', name: '平台总裁', minRevenue: 1000000, commissionRate: 15, color: 'bg-red-50', iconName: 'Crown', roleCategory: 'company', upgradeCondition: '业绩达¥100万，持有平台股份' },
  ]);

  // Shared Products Data - 选品中心商品数据（使用统一的20个产品）
  const [purchaseProducts] = useState(mockProducts);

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
      const projectId = (event as CustomEvent<{ projectId: string }>).detail?.projectId;
      if (!projectId) return;
      setActiveProjectId(projectId);
      setStandaloneMiniAppBackTo(activePage === "standalone_miniapp" ? standaloneMiniAppBackTo : activePage);
      setActivePage("standalone_miniapp");
    };
    window.addEventListener("launch-project-miniapp", launchHandler);
    return () => window.removeEventListener("launch-project-miniapp", launchHandler);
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
  const [platformScheme, setPlatformScheme] = useState<"D" | "E" | "F" | "G">("E");
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set(['商品管理', '财务管理'])); // 默认只展开供应商管理
  const [showSchemeTooltip, setShowSchemeTooltip] = useState<string | null>(null);
  const [supplierReviewHeaderMode, setSupplierReviewHeaderMode] = useState<false | "review" | "creditMembership" | "creditReport">(false);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [aiConfigTab, setAiConfigTab] = useState<'miniapp' | 'agent' | 'sop' | 'wizard'>('miniapp');
  const [profitConfigScheme, setProfitConfigScheme] = useState<'wizard' | 'workspace' | 'ai-assistant'>('wizard'); // 分润配置方案选择
  const [profitConfigRoleFilter, setProfitConfigRoleFilter] = useState<'company' | 'agent'>('company'); // 分润配置角色过滤（默认公司角色）
  
  // 渠道商方案和订单量级状态
  const [agentScheme, setAgentScheme] = useState<'original' | 'A' | 'B' | 'C'>('C'); // 渠道商方案（默认C-营销驱动型）
  const [orderLevel, setOrderLevel] = useState<'light' | 'standard' | 'professional'>('light'); // 订单量级（默认轻量级）
  const [showAgentSchemeTooltip, setShowAgentSchemeTooltip] = useState<string | null>(null); // 方案提��

  // 方案说明数据
  const schemeInfo = {
    D: { name: '标准版', desc: '推荐新手｜功能全面但不复杂', color: 'bg-blue-500' },
    E: { name: '集合管理型', desc: '按供应商、商品、营销、交易等中心收纳操作', color: 'bg-purple-500' },
    F: { name: '多Icon操作型', desc: '高频动作拆成独立入口，适合熟练运营快速处理', color: 'bg-green-500' },
    G: { name: '流程融合推荐型', desc: '保留01-04流程，同时融合关键中心和快捷动作', color: 'bg-gray-500' }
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
    setCollapsedGroups(prev => {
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
      setTransferredSelectionProductIds((ids) => Array.from(new Set([...ids, ...productIds])));
      setPendingPurchaseProducts(Array.isArray(params?.productData) ? params.productData : params?.productData ? [params.productData] : []);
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
                  textShadow: "0 0 10px rgba(204, 255, 0, 0.8), 0 0 20px rgba(204, 255, 0, 0.6), 0 0 30px rgba(204, 255, 0, 0.4), -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                }}
              >
                BOSS
              </span>
              
              {/* 养成式文字 */}
              <span 
                className="font-black text-[22px] leading-none text-white ml-1 tracking-tighter relative z-10"
                style={{
                  textShadow: "0 0 8px rgba(255, 255, 255, 0.5), -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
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
                    {countdown > 0
                      ? `${countdown}s`
                      : "发送验证码"}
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
                    onClick={() =>
                      setActivePage("local_phone_select")
                    }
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
                          onClick={() =>
                            copyToClipboard("Sarah (张经理)")
                          }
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
                        onClick={() =>
                          copyToClipboard("882910")
                        }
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
                        onClick={() =>
                          copyToClipboard("BOSS_SARAH")
                        }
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
                  <p className="text-sm font-bold text-white">
                    微信用户
                  </p>
                  <p className="text-xs text-gray-400">
                    微信个人信息
                  </p>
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
                  onChange={(e) =>
                    setPhoneNumber(e.target.value)
                  }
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
                  {countdown > 0
                    ? `${countdown}s`
                    : "获取验证码"}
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
              <p className="text-sm text-gray-400">
                您的专属账号已开通
              </p>
            </div>

            {/* Wechat Group Card */}
            <div className="w-full bg-gradient-to-br from-[#29CFFF] to-[#4FD1C5] rounded-2xl p-4 text-white mb-6 relative overflow-hidden shadow-lg shadow-cyan-900/20">
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="p-1 bg-white/20 rounded-lg backdrop-blur-sm">
                      <MessageSquare className="w-3.5 h-3.5 text-white fill-current" />
                    </div>
                    <h3 className="text-base font-bold">
                      核心经销商群
                    </h3>
                  </div>
                  <p className="text-[10px] text-white/90 mb-3 max-w-[150px] leading-relaxed font-medium opacity-90">
                    获取最新货源资讯与扶持政策，与 500+ Boss
                    共同成长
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
                      <span className="text-gray-500">
                        ID: 882910
                      </span>
                      <button className="text-gray-500 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors">
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-gray-500">
                        WeChat
                      </span>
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
                      {activeChat?.preview || "我已经为你整理好这条消息的重点内容。"}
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
                      <div key={text} className="flex items-start gap-2 py-1.5">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#CCFF00] text-black text-[10px] font-black flex items-center justify-center shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-xs leading-relaxed text-gray-700">{text}</span>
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
                <span className="text-[12px] text-gray-400">输入消息...</span>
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
            const pageConfig: Record<string, { 
              title: string; 
              subtitle: string; 
              level: 'primary' | 'secondary'; 
              backTo?: string;
            }> = {
              // 一级主页面（黑色底）
              home: { title: 'Boss成长助手', subtitle: 'Growth Assistant', level: 'primary' },
              task: { title: '搞钱任务', subtitle: 'Daily Tasks', level: 'primary' },
              market: { title: '项目市场', subtitle: 'Project Market', level: 'primary' },
              standalone_miniapp: { title: '项目小程序', subtitle: 'Standalone Mini App', level: 'primary' },
              profile: { title: '个人中心', subtitle: 'Personal Center', level: 'primary' },
              workspace: { title: '工作台', subtitle: 'Workspace', level: 'primary' },
              
              // 二级页面（白色底）
              supply_chain: { title: '供应链看板', subtitle: 'Supply Chain Dashboard', level: 'secondary', backTo: 'workspace' },
              platform_supplier_management: { title: '供应商管理', subtitle: 'Supplier Management', level: 'secondary', backTo: 'workspace' },
              supplier_mgr: { title: '供应商档案', subtitle: 'Supplier Archive', level: 'secondary', backTo: 'supply_chain' },
              product_audit: { title: '货盘中心', subtitle: 'Supply Catalog Center', level: 'secondary', backTo: 'workspace' },
              'product-audit-detail': { title: '商品审核详情', subtitle: 'Product Audit', level: 'secondary', backTo: 'product_audit' },
              supply_center: { title: '供品中心', subtitle: 'Supply Center', level: 'secondary', backTo: 'workspace' },
              supply_settlement: { title: '供应结算', subtitle: 'Supply Settlement', level: 'secondary', backTo: purchaseBackTo },
              supplier_risk: { title: '风险审核', subtitle: 'Risk Audit', level: 'secondary', backTo: 'workspace' },
              profit_config: { title: '分润配置', subtitle: 'G1-G5分润等级体系设置', level: 'secondary', backTo: 'workspace' },
              recruit_config: { title: '招募配置', subtitle: 'Supplier Recruiting Commission', level: 'secondary', backTo: 'workspace' },
              sales_profit_config: { title: '销售分润', subtitle: 'Sales Commission Config', level: 'secondary', backTo: 'workspace' },
              product_profit_config: { title: '商品级分润', subtitle: 'Product Commission', level: 'secondary', backTo: 'profit_config' },
              self_upload: { title: '商品上货', subtitle: 'Product Upload', level: 'secondary', backTo: 'workspace' },
              invite_supplier: { title: '邀请供应商', subtitle: 'Invite Supplier', level: 'secondary', backTo: 'workspace' },
              supplier_invite: { title: '供应链邀请', subtitle: 'Supply Partner Invitation', level: 'secondary', backTo: 'workspace' },
              commission_detail: { title: '分润明细', subtitle: 'Commission Detail', level: 'secondary', backTo: 'workspace' },
              agent_commission_config: { title: '渠道商销售佣金配置', subtitle: 'Channel Sales Commission', level: 'secondary', backTo: 'workspace' },
              platform_commission_config: { title: 'D1-D5佣金配置', subtitle: 'D1-D5渠道体系设置', level: 'secondary', backTo: 'platform_mode' },
              invite_chain: { title: '邀请链路', subtitle: 'Invite Chain', level: 'secondary', backTo: 'workspace' },
              cloud_warehouse: { title: '云仓管理', subtitle: 'Cloud Warehouse', level: 'secondary', backTo: 'workspace' },
              purchase: { title: '进货采购', subtitle: 'Sourcing Purchase Restock', level: 'secondary', backTo: 'workspace' },
              weight_management: { title: '权重管理', subtitle: 'Weight Management', level: 'secondary', backTo: 'workspace' },
              selection_manifest: { title: '选品清单', subtitle: 'Selection Manifest', level: 'secondary', backTo: 'workspace' },
              product_library: { title: '商品库', subtitle: 'Product Library', level: 'secondary', backTo: 'workspace' },
              supply_selection: { title: '货源选品', subtitle: 'Supply Selection', level: 'secondary', backTo: 'workspace' },
              project_market: { title: '项目市场', subtitle: 'Project Market', level: 'secondary', backTo: projectMarketBackTo },
              agent_market: { title: '渠道项目市场', subtitle: 'Channel Project Market', level: 'secondary', backTo: agentMarketBackTo },
              project_detail: { title: '项目详情', subtitle: 'Project Detail', level: 'secondary', backTo: projectDetailBackTo },
              marketing_center: { title: '营销中心', subtitle: 'Marketing Center', level: 'secondary', backTo: 'workspace' },
              activity_management: { title: '活动管理', subtitle: 'Activity Management', level: 'secondary', backTo: 'workspace' },
              marketing_materials: { title: '营销素材', subtitle: 'Marketing Materials', level: 'secondary', backTo: 'workspace' },
              agent_management: { title: '渠道管理', subtitle: 'Channel Management', level: 'secondary', backTo: 'workspace' },
              order_processing: { title: '订单处理', subtitle: 'Order Processing', level: 'secondary', backTo: 'workspace' },
              platform_order_management: { title: '订单管理', subtitle: 'Order Management', level: 'secondary', backTo: 'workspace' },
              platform_purchase_orders: { title: '采购订单台账', subtitle: 'Purchase Order Ledger', level: 'secondary', backTo: 'supply_settlement' },
              data_analysis: { title: '数据分析', subtitle: 'Data Analysis', level: 'secondary', backTo: purchaseBackTo },
              financial_settlement: { title: '财务结算', subtitle: 'Financial Settlement', level: 'secondary', backTo: 'workspace' },
              distribution: { title: '分销管理', subtitle: 'Distribution', level: 'secondary', backTo: 'workspace' },
              ai_config_center: { title: 'AI配置中心', subtitle: 'AI Config Center', level: 'secondary', backTo: 'workspace' },
              platform_config: { title: '平台设置', subtitle: 'Platform Settings', level: 'secondary', backTo: 'workspace' },
              platform_supply: { title: '上架配置', subtitle: 'Listing Config', level: 'secondary', backTo: purchaseBackTo },
              product_line_center: { title: '产品线中心', subtitle: 'Product Line Center', level: 'secondary', backTo: 'workspace' },
              platform_mode: { title: '模式配置', subtitle: 'Platform Mode', level: 'secondary', backTo: 'workspace' },
              operation_settings: { title: '运营设置', subtitle: 'Operation Settings', level: 'secondary', backTo: 'workspace' },
              user_management: { title: '用户管理', subtitle: 'User Management', level: 'secondary', backTo: 'workspace' },
              team_structure: { title: '团队结构', subtitle: 'Team Structure', level: 'secondary', backTo: 'workspace' },
              user_profile: { title: '用户画像', subtitle: 'User Profile', level: 'secondary', backTo: 'workspace' },
              membership: { title: '会员体系', subtitle: 'Membership', level: 'secondary', backTo: 'workspace' },
              customer_service: { title: '客户服务', subtitle: 'Customer Service', level: 'secondary', backTo: 'workspace' },
              category_mgr: { title: '商品分类', subtitle: 'Category Management', level: 'secondary', backTo: 'workspace' },
              supplier_list: { title: '供应商列表', subtitle: 'Supplier List', level: 'secondary', backTo: 'workspace' },
              withdrawal_audit: { title: '提现审核', subtitle: 'Withdrawal Audit', level: 'secondary', backTo: 'workspace' },
              financial_report: { title: '财务报表', subtitle: 'Financial Report', level: 'secondary', backTo: 'workspace' },
              invite_poster: { title: '邀请海报', subtitle: 'Invite Poster', level: 'secondary', backTo: 'workspace' },
              agent_mode: { title: '渠道模式', subtitle: 'Channel Mode', level: 'secondary', backTo: 'workspace' },
              product_operation: { title: '商品运营', subtitle: 'Product Operation', level: 'secondary', backTo: 'workspace' },
              fortune_store: { title: '财富商店', subtitle: 'Fortune Store', level: 'secondary', backTo: 'market' },
              ai_video_factory: { title: 'AI视频工厂', subtitle: 'AI Video Factory', level: 'secondary', backTo: 'market' },
              selection_center: { title: '选品中心', subtitle: 'Selection Center', level: 'secondary', backTo: 'market' },
              mini_selection: { title: 'AI智能选品', subtitle: 'AI Smart Selection', level: 'secondary', backTo: 'selection_center' },
              mini_template: { title: '选品模版库', subtitle: 'Template Library', level: 'secondary', backTo: 'selection_center' },
              
              // 营销模块
              video_showcase: { title: '视频号橱窗', subtitle: 'Video Account Showcase', level: 'secondary', backTo: 'workspace' },
              knowledge_hub: { title: '知识付费平台', subtitle: 'Knowledge Hub', level: 'secondary', backTo: 'workspace' },
              shop_management: { title: '小店管理', subtitle: 'Shop Management', level: 'secondary', backTo: 'workspace' },
              channel_stores: { title: '多平台店铺', subtitle: 'Channel Stores', level: 'secondary', backTo: 'workspace' },
              order_management: { title: '订单中心', subtitle: 'Order Management', level: 'secondary', backTo: purchaseBackTo },
              unified_shipping: { title: '统一发货', subtitle: 'Unified Shipping', level: 'secondary', backTo: 'workspace' },
              data_dashboard: { title: '数据看板', subtitle: 'Data Dashboard', level: 'secondary', backTo: 'workspace' },
              channel_analytics: { title: '渠道分析', subtitle: 'Channel Analytics', level: 'secondary', backTo: 'workspace' },
              advanced_tools: { title: '高级工具', subtitle: 'Advanced Tools', level: 'secondary', backTo: 'workspace' },
              
              // 采购/供应链模块
              s2b2c_purchase: { title: '进货采购', subtitle: 'Purchase Order', level: 'secondary', backTo: purchaseBackTo },
              financial_details: { title: '财务明细', subtitle: 'Financial Details', level: 'secondary', backTo: 'workspace' },
              logistics_center: { title: '物流中心', subtitle: 'Logistics Center', level: 'secondary', backTo: 'workspace' },
              smart_replenishment: { title: '智能补货', subtitle: 'Smart Replenishment', level: 'secondary', backTo: 'workspace' },
              inventory_turnover: { title: '库存周转', subtitle: 'Inventory Turnover', level: 'secondary', backTo: 'workspace' },
              
              // 内容营销模块
              ai_marketing_materials: { title: 'AI营销素材', subtitle: 'AI Marketing Materials', level: 'secondary', backTo: 'workspace' },
              video_library: { title: '短视频库', subtitle: 'Video Library', level: 'secondary', backTo: 'workspace' },
              live_script: { title: '直播话术', subtitle: 'Live Script', level: 'secondary', backTo: 'workspace' },
              moments_content: { title: '朋友圈素材', subtitle: 'Moments Content', level: 'secondary', backTo: 'workspace' },
              daily_checkin: { title: '每日打卡', subtitle: 'Daily Check-in', level: 'secondary', backTo: 'workspace' },
              video_account_promoter: { title: '视频号推客', subtitle: 'Video Promoter', level: 'secondary', backTo: 'workspace' },
              community_script: { title: '社群话术', subtitle: 'Community Script', level: 'secondary', backTo: 'workspace' },
              
              // 私域裂变/团队模块
              marketing_tasks: { title: '营销任务中心', subtitle: 'Marketing Tasks', level: 'secondary', backTo: 'workspace' },
              invite_subordinates: { title: '邀请下级', subtitle: 'Invite Subordinates', level: 'secondary', backTo: 'workspace' },
              fission_activities: { title: '裂变活动', subtitle: 'Fission Activities', level: 'secondary', backTo: 'workspace' },
              community_operation: { title: '社群运营', subtitle: 'Community Operation', level: 'secondary', backTo: 'workspace' },
              team_management: { title: '团队管理', subtitle: 'Team Management', level: 'secondary', backTo: 'workspace' },
              team_data_dashboard: { title: '团队数据', subtitle: 'Team Data', level: 'secondary', backTo: 'workspace' },
              invite_fission: { title: '邀请裂变', subtitle: 'Invite Fission', level: 'secondary', backTo: 'workspace' },
              team_training: { title: '团队培训', subtitle: 'Team Training', level: 'secondary', backTo: 'workspace' },
              profit_statistics: { title: '分润统计', subtitle: 'Profit Statistics', level: 'secondary', backTo: 'workspace' },
              subordinate_purchase: { title: '下级进货', subtitle: 'Subordinate Purchase', level: 'secondary', backTo: 'workspace' },
              subordinate_pickup: { title: '下级提货', subtitle: 'Subordinate Pickup', level: 'secondary', backTo: 'workspace' },
              team_performance: { title: '团队业绩', subtitle: 'Team Performance', level: 'secondary', backTo: 'workspace' },
              
              // 渠道模块
              offline_stores: { title: '线下门店', subtitle: 'Offline Stores', level: 'secondary', backTo: 'workspace' },
              channel_data: { title: '渠道数据', subtitle: 'Channel Data', level: 'secondary', backTo: 'workspace' },
              offline_channels: { title: '线下渠道', subtitle: 'Offline Channels', level: 'secondary', backTo: 'workspace' },
              ecommerce_channels: { title: '传统电商', subtitle: 'E-commerce Channels', level: 'secondary', backTo: 'workspace' },
              smart_order_center: { title: '智能订单中心', subtitle: 'Smart Order Center', level: 'secondary', backTo: 'workspace' },
              data_cockpit: { title: '数据驾驶舱', subtitle: 'Data Cockpit', level: 'secondary', backTo: 'workspace' },
              
              // 售后/服务模块
              after_sales_service: { title: '售后服务', subtitle: 'After-sales Service', level: 'secondary', backTo: 'workspace' },
              after_sales: { title: '售后', subtitle: 'After-sales', level: 'secondary', backTo: 'workspace' },
              logistics_tracking: { title: '物流追踪', subtitle: 'Logistics Tracking', level: 'secondary', backTo: 'workspace' },
              
              // 新手/教程模块
              beginner_package: { title: '新手礼包', subtitle: 'Beginner Package', level: 'secondary', backTo: 'workspace' },
              beginner_tutorial: { title: '新手教程', subtitle: 'Beginner Tutorial', level: 'secondary', backTo: 'workspace' },
              
              // 供应商模块
              supplier_products: { title: '商品管理', subtitle: 'Product Management', level: 'secondary', backTo: 'workspace' },
              supplier_product_review: { title: '审核进度', subtitle: 'Product Review Status', level: 'secondary', backTo: 'workspace' },
              product_analysis: { title: '素材工场', subtitle: 'Material Workshop', level: 'secondary', backTo: 'workspace' },
              supplier_order_management: { title: '订单管理', subtitle: 'Supplier Orders', level: 'secondary', backTo: 'workspace' },
              sub_suppliers: { title: '下级供应商', subtitle: 'Sub Suppliers', level: 'secondary', backTo: 'workspace' },
              
              // 订单/结算模块
              pending_orders: { title: '待处理订单', subtitle: 'Pending Orders', level: 'secondary', backTo: 'workspace' },
              sales_data: { title: '销售数据', subtitle: 'Sales Data', level: 'secondary', backTo: 'workspace' },
              pending_settlement: { title: '待结算', subtitle: 'Pending Settlement', level: 'secondary', backTo: 'workspace' },
              revenue_detail: { title: '收入明细', subtitle: 'Revenue Detail', level: 'secondary', backTo: 'workspace' },
              withdrawal_apply: { title: '提现申请', subtitle: 'Withdrawal Apply', level: 'secondary', backTo: 'workspace' },
              commission_income: { title: '佣金收入', subtitle: 'Commission Income', level: 'secondary', backTo: 'workspace' },
              
              // 商品详情模块
              'product-detail': { title: '商品详情', subtitle: 'Product Details', level: 'secondary', backTo: 'workspace' },
            };

            const operationMeta = ROLE_OPERATION_PAGE_META[activePage];
            const basePageConfig = pageConfig[activePage] || (operationMeta ? {
              title: operationMeta.title,
              subtitle: 'Operations Center',
              level: 'secondary' as const,
              backTo: 'workspace',
            } : {
              title: '未知页面',
              subtitle: 'Unknown Page',
              level: 'secondary' as const,
              backTo: 'workspace'
            });
            const currentPageConfig = activePage === "platform_supplier_management" && supplierReviewHeaderMode
              ? {
                  ...basePageConfig,
                  title: supplierReviewHeaderMode === "creditReport"
                    ? "企业尽调报告"
                    : supplierReviewHeaderMode === "creditMembership"
                      ? "企业信誉会员"
                      : "供应商审核",
                  subtitle: supplierReviewHeaderMode === "creditReport"
                    ? "Due Diligence Report"
                    : supplierReviewHeaderMode === "creditMembership"
                      ? "Credit Membership"
                      : "Supplier Review",
                }
              : basePageConfig;
            
            const isPrimary = currentPageConfig.level === 'primary';
            const isImmersiveDetail = activePage === "product-detail";

            return (
              <div className={activePage === "channel_stores" ? "hidden" : `pt-14 pb-3 px-5 flex justify-between items-center z-10 overflow-hidden transition-all ${
                isImmersiveDetail
                  ? 'absolute left-0 right-0 top-0 bg-transparent border-b border-transparent pointer-events-auto'
                  : `relative shrink-0 ${
                      isPrimary
                        ? 'bg-black border-b border-[#CCFF00]/10'
                        : 'bg-white border-b border-gray-100'
                    }`
              }`}>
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
                      <span className="text-white">{currentPageConfig.title}</span>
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
                        if (["s2b2c_purchase", "platform_supply", "order_management", "supply_settlement", "data_analysis"].includes(activePage)) setPurchaseBackTo("workspace");
                      }}
                      className={`w-9 h-9 rounded-xl border border-black flex items-center justify-center hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all duration-300 group ${
                        isImmersiveDetail ? 'bg-black/85 backdrop-blur-md shadow-lg' : 'bg-black'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4 text-[#CCFF00] group-hover:drop-shadow-[0_0_4px_rgba(204,255,0,0.8)]" />
                    </button>
                    <button 
                      onClick={() => setActivePage('workspace')}
                      className={`w-9 h-9 rounded-xl border border-black flex items-center justify-center hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all duration-300 group ${
                        isImmersiveDetail ? 'bg-black/85 backdrop-blur-md shadow-lg' : 'bg-black'
                      }`}
                    >
                      <Home className="w-4 h-4 text-[#CCFF00] group-hover:drop-shadow-[0_0_4px_rgba(204,255,0,0.8)]" />
                    </button>
                  </div>
                )}

                {/* Center: Title (for Secondary pages) */}
                {!isPrimary && (
                  <div className="flex-1 mx-3 relative z-10">
                    <h1 className={`text-[16px] font-black leading-none tracking-tight flex items-center gap-2 ${
                      isImmersiveDetail ? 'text-black drop-shadow-[0_1px_8px_rgba(255,255,255,0.75)]' : 'text-black'
                    }`}>
                      {currentPageConfig.title}
                      <span className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse"></span>
                    </h1>
                    <p className={`text-[10px] mt-1 font-bold uppercase tracking-wider ${
                      isImmersiveDetail ? 'text-gray-700 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]' : 'text-gray-500'
                    }`}>
                      {currentPageConfig.subtitle}
                    </p>
                  </div>
                )}

                {/* Right: Cyberpunk Action Button */}
                <div className="relative z-10 group">
                  <div className={`flex items-center gap-2 rounded-xl px-3 py-2 shadow-lg transition-all duration-300 ${
                    isImmersiveDetail
                      ? 'bg-black/85 backdrop-blur-md border border-black shadow-black/15 group-hover:shadow-[0_0_15px_rgba(204,255,0,0.3)]'
                      : isPrimary
                      ? 'bg-[#1a1a1a] border border-[#CCFF00]/20 shadow-black/10 group-hover:shadow-[0_0_15px_rgba(204,255,0,0.3)]'
                      : 'bg-black border border-black shadow-black/10 group-hover:shadow-[0_0_15px_rgba(204,255,0,0.3)]'
                  }`}>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse"></div>
                      <div className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-1 h-1 rounded-full bg-[#CCFF00] animate-pulse" style={{ animationDelay: '0.4s' }}></div>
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
                      返回项目详情 · {projectMarketData.find((item) => item.id === taskBackToProjectId)?.name ?? ""}
                    </span>
                    <span className="ml-auto rounded-md bg-[#CCFF00] px-1.5 py-0.5 text-[9px] font-black text-black">升级后回来申请</span>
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
                    if (params?.fromView) setMarketInitialView(params.fromView);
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
                    <button onClick={() => setActivePage("market")} className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm mr-3 hover:bg-gray-50">
                       <ArrowLeft className="w-4 h-4" />
                    </button>
                    <h2 className="text-lg font-black text-gray-900">选品中心</h2>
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
                          <h3 className="text-xl font-bold mb-1">AI 智能选品</h3>
                          <p className="text-xs text-gray-400">基于全网大数据的爆款推荐引擎</p>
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
                          <h3 className="text-xl font-bold mb-1 text-gray-900">选品模版库</h3>
                          <p className="text-xs text-gray-500">一键套用高转化详情页模版</p>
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
                 onNavigate={(page) => page === 'back' && setActivePage("selection_center")} 
               />
            ) : activePage === "mini_template" ? (
               <MiniTemplateSelection onBack={() => setActivePage("selection_center")} />
            ) : activePage === "workspace" ? (
              // Workspace Content (Matches AI Operator Configuration Center)
              <div className="px-4 mt-2 mt-[0px] mr-[0px] mb-[20px] ml-[0px]">
                {/* Role Switcher - Capsule Style */}
                <div className="flex p-1.5 bg-white border border-gray-100 rounded-full mb-6 relative shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                  {["agent", "supplier", "platform"].map(
                    (role) => (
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
                    ),
                  )}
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
	                                ? "To Settle"
	                                : platformSchemeDisplay[platformScheme].label}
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
	                          {workspaceRole === "platform" ? platformSchemeDisplay[platformScheme].suffix : ".00"}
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
	                        {platformSchemeDisplay[platformScheme].stats.map((stat) => (
	                          <div key={stat.label}>
	                            <div className="text-[10px] text-gray-500 mb-0.5 font-medium">
	                              {stat.label}
	                            </div>
	                            <div className="font-bold text-sm text-gray-200">
	                              {stat.value}
	                            </div>
	                          </div>
	                        ))}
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
                        <label className="text-[10px] font-black text-gray-400 mb-1.5 px-1 uppercase tracking-wider block">运营方案</label>
                        <div className="relative">
                          <select
                            value={agentScheme}
                            onChange={(e) => {
                              setAgentScheme(e.target.value as any);
                              setActiveFlowStep(0);
                            }}
                            className="w-full appearance-none bg-white border-2 border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-[11px] font-bold text-gray-900 cursor-pointer hover:border-black focus:border-black focus:outline-none transition-all shadow-sm"
                          >
                            <option value="original">原版 - 标准综合型</option>
                            <option value="A">方案A - 货源驱动型</option>
                            <option value="B">方案B - 团队驱动型</option>
                            <option value="C">方案C - 营销驱动型 ⭐</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>

                      {/* Order Level Dropdown */}
                      <div className="relative">
                        <label className="text-[10px] font-black text-gray-400 mb-1.5 px-1 uppercase tracking-wider block">订单量级</label>
                        <div className="relative">
                          <select
                            value={orderLevel}
                            onChange={(e) => setOrderLevel(e.target.value as any)}
                            className="w-full appearance-none bg-white border-2 border-gray-200 rounded-xl px-3 py-2.5 pr-8 text-[11px] font-bold text-gray-900 cursor-pointer hover:border-black focus:border-black focus:outline-none transition-all shadow-sm"
                          >
                            <option value="light">轻量级 (&lt;50单/天)</option>
                            <option value="standard">标准级 (50-200单)</option>
                            <option value="professional">专业级 (&gt;200单/天)</option>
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
                              {agentScheme === 'C' ? '方案C - 营销驱动型' :
                               agentScheme === 'A' ? '方案A - 货源驱动型' :
                               agentScheme === 'B' ? '方案B - 团队驱动型' :
                               '原版 - 标准综合型'}
                            </h4>
                            {agentScheme === 'C' && (
                              <span className="text-[8px] px-1.5 py-0.5 bg-[#CCFF00] text-black font-black rounded-full">推荐</span>
                            )}
                          </div>
                          <p className="text-[9px] text-gray-600 leading-relaxed">
                            {agentScheme === 'C' ? '专注内容营销和私域裂变，适合新媒体运营能力强的渠道商。4个STEP流程，高效简洁。' :
                             agentScheme === 'A' ? '强调选品能力和库存周转，适合有供应链优势的渠道商。5个STEP流程，精细化管理。' :
                             agentScheme === 'B' ? '重视团队裂变和社群运营，适合社交能力强的渠道商。5个STEP流程，团队导向。' :
                             '平衡各个环节，适合普通渠道日常运营。4个STEP流程，全面覆盖。'}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-[8px] text-gray-500">
                              {agentScheme === 'C' || agentScheme === 'original' ? '4个STEP' : '5个STEP'}
                            </span>
                            <span className="text-[8px] text-gray-300">|</span>
                            <span className="text-[8px] text-gray-500">
                              {agentScheme === 'C' ? '23-25项功能' :
                               agentScheme === 'A' ? '22-30项功能' :
                               agentScheme === 'B' ? '25-27项功能' :
                               '17-25项功能'}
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
                          if (agentScheme === 'C') {
                            const step4BaseItems = [
                              { name: "知识付费平台", icon: Crown, action: () => setActivePage("knowledge_hub"), badge: "NEW" },
                              { name: "视频号橱窗", icon: Play, action: () => setActivePage("video_showcase"), badge: null },
                              { name: "多店铺管理", icon: Store, action: () => setActivePage("channel_stores"), badge: "1/3" },
                              { name: "订单中心", icon: FileText, action: () => setActivePage("order_management"), badge: null },
                              { name: "统一发货", icon: Truck, action: () => setActivePage("unified_shipping"), badge: null },
                              { name: "数据看板", icon: BarChart3, action: () => setActivePage("data_dashboard"), badge: null },
                            ];

                            const step4ProItems = [
                              { name: "渠道分析", icon: TrendingUp, action: () => setActivePage("channel_analytics"), badge: null },
                              { name: "高级工具", icon: Settings, action: () => setActivePage("advanced_tools"), badge: null },
                            ];

                            return [
                              {
                                title: "STEP 1. 商品货源",
                                subtitle: "Products",
                                items: [
                                  { name: "进货采购", icon: ShoppingBag, action: () => setActivePage("s2b2c_purchase"), badge: null },
                                  { name: "云仓托管", icon: Package, action: () => setActivePage("cloud_warehouse"), badge: null },
                                  { name: "财务明细", icon: Wallet, action: () => setActivePage("financial_details"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 2. 内容营销",
                                subtitle: "Content Marketing",
                                items: [
                                  { name: "AI营销素材", icon: Sparkles, action: () => setActivePage("ai_marketing_materials"), badge: "AI" },
                                  { name: "短视频库", icon: Video, action: () => setActivePage("video_library"), badge: null },
                                  { name: "直播话术", icon: MessageSquare, action: () => setActivePage("live_script"), badge: null },
                                  { name: "朋友圈素材", icon: ImageIcon, action: () => setActivePage("moments_content"), badge: null },
                                  { name: "每日打卡", icon: Calendar, action: () => setActivePage("daily_checkin"), badge: null },
                                  { name: "视频号推客", icon: Play, action: () => setActivePage("video_account_promoter"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 3. 私域裂变",
                                subtitle: "Private Domain Fission",
                                items: [
                                  { name: "营销任务中心", icon: Target, action: () => setActivePage("marketing_tasks"), badge: null },
                                  { name: "邀请下级", icon: Users, action: () => setActivePage("invite_subordinates"), badge: null },
                                  { name: "裂变活动", icon: Gift, action: () => setActivePage("fission_activities"), badge: null },
                                  { name: "社群运营", icon: MessageSquare, action: () => setActivePage("community_operation"), badge: null },
                                  { name: "团队管理", icon: Users, action: () => setActivePage("team_management"), badge: null },
                                  { name: "团队数据", icon: BarChart3, action: () => setActivePage("team_data_dashboard"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 4. 交易履约",
                                subtitle: "Transaction",
                                items: orderLevel === 'professional' ? [...step4BaseItems, ...step4ProItems] : step4BaseItems
                              },
                            ];
                          }
                          
                          // 原版方案（4步·标准）
                          if (agentScheme === 'original') {
                            let step2Items = [
                              { name: "知识付费平台", icon: Crown, action: () => setActivePage("knowledge_hub"), badge: "NEW" },
                              { name: "视频号橱窗", icon: Play, action: () => setActivePage("video_showcase"), badge: null },
                              { name: "多店铺管理", icon: Store, action: () => setActivePage("channel_stores"), badge: "1/3" },
                            ];

                            if (orderLevel === 'light') {
                              step2Items.push({ name: "订单中心", icon: FileText, action: () => setActivePage("order_management"), badge: null });
                            } else if (orderLevel === 'standard') {
                              step2Items.push(
                                { name: "线下门店", icon: Building, action: () => setActivePage("offline_stores"), badge: null },
                                { name: "订单中心", icon: FileText, action: () => setActivePage("order_management"), badge: null },
                                { name: "渠道数据", icon: BarChart3, action: () => setActivePage("channel_data"), badge: null }
                              );
                            } else { // professional
                              step2Items.push(
                                { name: "线下渠道", icon: Building, action: () => setActivePage("offline_channels"), badge: null },
                                { name: "传统电商", icon: ShoppingCart, action: () => setActivePage("ecommerce_channels"), badge: null },
                                { name: "智能订单中心", icon: FileText, action: () => setActivePage("smart_order_center"), badge: "AI" },
                                { name: "数���驾驶舱", icon: BarChart3, action: () => setActivePage("data_cockpit"), badge: null },
                                { name: "高级工具", icon: Settings, action: () => setActivePage("advanced_tools"), badge: null }
                              );
                            }

                            return [
                              {
                                title: "STEP 1. 采购提货",
                                subtitle: "Supply",
                                items: [
                                  { name: "进货采购", icon: ShoppingBag, action: () => setActivePage("s2b2c_purchase"), badge: null },
                                  { name: "云仓管理", icon: Package, action: () => setActivePage("cloud_warehouse"), badge: null },
                                  { name: "物流中心", icon: Truck, action: () => setActivePage("logistics_center"), badge: null },
                                  { name: "财务明细", icon: Wallet, action: () => setActivePage("financial_details"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 2. 店铺与渠道",
                                subtitle: "Channels",
                                items: step2Items
                              },
                              {
                                title: "STEP 3. 营销推广",
                                subtitle: "Marketing",
                                items: [
                                  { name: "营销任务中心", icon: Target, action: () => setActivePage("marketing_tasks"), badge: null },
                                  { name: "AI营销素材", icon: Sparkles, action: () => setActivePage("ai_marketing_materials"), badge: "AI" },
                                  { name: "每日打卡", icon: Calendar, action: () => setActivePage("daily_checkin"), badge: null },
                                  { name: "邀请裂变", icon: Share2, action: () => setActivePage("invite_fission"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 4. 团队数据",
                                subtitle: "Team & Data",
                                items: [
                                  { name: "团队管理", icon: Users, action: () => setActivePage("team_management"), badge: null },
                                  { name: "团队培训", icon: Award, action: () => setActivePage("team_training"), badge: null },
                                  { name: "分润统计", icon: Wallet, action: () => setActivePage("profit_statistics"), badge: null },
                                  { name: "团队数据", icon: BarChart3, action: () => setActivePage("team_data_dashboard"), badge: null },
                                  { name: "数据看板", icon: TrendingUp, action: () => setActivePage("data_dashboard"), badge: null },
                                ]
                              },
                            ];
                          }
                          
                          // 方案A（5步·货源驱动型）
                          if (agentScheme === 'A') {
                            // STEP 2动态配置
                            let step2Items = [
                              { name: "知识付费平台", icon: Crown, action: () => setActivePage("knowledge_hub"), badge: "NEW" },
                              { name: "视频号橱窗", icon: Play, action: () => setActivePage("video_showcase"), badge: null },
                              { name: "多店铺管理", icon: Store, action: () => setActivePage("channel_stores"), badge: "1/3" },
                            ];

                            if (orderLevel === 'light') {
                              step2Items.push({ name: "订单中心", icon: FileText, action: () => setActivePage("order_management"), badge: null });
                            } else if (orderLevel === 'standard') {
                              step2Items.push(
                                { name: "订单中心", icon: FileText, action: () => setActivePage("order_management"), badge: null },
                                { name: "线下门店", icon: Building, action: () => setActivePage("offline_stores"), badge: null },
                                { name: "渠道数据", icon: BarChart3, action: () => setActivePage("channel_data"), badge: null }
                              );
                            } else { // professional
                              step2Items.push(
                                { name: "订单中心", icon: FileText, action: () => setActivePage("order_management"), badge: null },
                                { name: "线下渠道", icon: Building, action: () => setActivePage("offline_channels"), badge: null },
                                { name: "传统电商", icon: ShoppingCart, action: () => setActivePage("ecommerce_channels"), badge: null },
                                { name: "智能订单中心", icon: FileText, action: () => setActivePage("smart_order_center"), badge: "AI" },
                                { name: "数据驾驶舱", icon: BarChart3, action: () => setActivePage("data_cockpit"), badge: null },
                                { name: "高级工具", icon: Settings, action: () => setActivePage("advanced_tools"), badge: null }
                              );
                            }

                            return [
                              {
                                title: "STEP 1. 选品进货",
                                subtitle: "Selection",
                                items: [
                                  { name: "进货采购", icon: ShoppingBag, action: () => setActivePage("s2b2c_purchase"), badge: null },
                                  { name: "智能补货", icon: Package, action: () => setActivePage("smart_replenishment"), badge: "AI" },
                                  { name: "财务明细", icon: Wallet, action: () => setActivePage("financial_details"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 2. 店铺与渠道",
                                subtitle: "Channels",
                                items: step2Items
                              },
                              {
                                title: "STEP 3. 库存物流",
                                subtitle: "Inventory & Logistics",
                                items: [
                                  { name: "云仓管理", icon: Package, action: () => setActivePage("cloud_warehouse"), badge: null },
                                  { name: "物流中心", icon: Truck, action: () => setActivePage("logistics_center"), badge: null },
                                  { name: "库存周转", icon: BarChart3, action: () => setActivePage("inventory_turnover"), badge: null },
                                  { name: "统一发货", icon: Truck, action: () => setActivePage("unified_shipping"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 4. 团队分销",
                                subtitle: "Team Distribution",
                                items: [
                                  { name: "团队管理", icon: Users, action: () => setActivePage("team_management"), badge: null },
                                  { name: "下级进货", icon: ShoppingCart, action: () => setActivePage("subordinate_purchase"), badge: null },
                                  { name: "下级提货", icon: Package, action: () => setActivePage("subordinate_pickup"), badge: null },
                                  { name: "团队数据", icon: BarChart3, action: () => setActivePage("team_data_dashboard"), badge: null },
                                  { name: "分润统计", icon: Wallet, action: () => setActivePage("profit_statistics"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 5. 营销推广",
                                subtitle: "Marketing",
                                items: [
                                  { name: "营销任务中心", icon: Target, action: () => setActivePage("marketing_tasks"), badge: null },
                                  { name: "AI营销素材", icon: Sparkles, action: () => setActivePage("ai_marketing_materials"), badge: "AI" },
                                  { name: "邀请裂变", icon: Share2, action: () => setActivePage("invite_fission"), badge: null },
                                  { name: "每日打卡", icon: Calendar, action: () => setActivePage("daily_checkin"), badge: null },
                                ]
                              },
                            ];
                          }
                          
                          // 方案B（5步·团���驱动型）
                          if (agentScheme === 'B') {
                            // STEP 4动态配置
                            let step4Items = [
                              { name: "知识付费平台", icon: Crown, action: () => setActivePage("knowledge_hub"), badge: "NEW" },
                              { name: "视频号橱窗", icon: Play, action: () => setActivePage("video_showcase"), badge: null },
                              { name: "多店铺管理", icon: Store, action: () => setActivePage("channel_stores"), badge: "1/3" },
                              { name: "订单中心", icon: FileText, action: () => setActivePage("order_management"), badge: null },
                              { name: "统一发货", icon: Truck, action: () => setActivePage("unified_shipping"), badge: null },
                              { name: "物流追踪", icon: Truck, action: () => setActivePage("logistics_tracking"), badge: null },
                            ];

                            if (orderLevel === 'professional') {
                              step4Items.push(
                                { name: "售后服务", icon: Settings, action: () => setActivePage("after_sales_service"), badge: null },
                                { name: "渠道数据", icon: BarChart3, action: () => setActivePage("channel_data"), badge: null }
                              );
                            }

                            return [
                              {
                                title: "STEP 1. 快速起步",
                                subtitle: "Quick Start",
                                items: [
                                  { name: "新手礼包", icon: Gift, action: () => setActivePage("beginner_package"), badge: "NEW" },
                                  { name: "进货采购", icon: ShoppingBag, action: () => setActivePage("s2b2c_purchase"), badge: null },
                                  { name: "���仓托管", icon: Package, action: () => setActivePage("cloud_warehouse"), badge: null },
                                  { name: "新手教程", icon: Award, action: () => setActivePage("beginner_tutorial"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 2. 团队裂变",
                                subtitle: "Team Growth",
                                items: [
                                  { name: "邀请下级", icon: Users, action: () => setActivePage("invite_subordinates"), badge: null },
                                  { name: "团队管理", icon: Users, action: () => setActivePage("team_management"), badge: null },
                                  { name: "团队培训", icon: Award, action: () => setActivePage("team_training"), badge: null },
                                  { name: "下级进货", icon: ShoppingCart, action: () => setActivePage("subordinate_purchase"), badge: null },
                                  { name: "团队数据", icon: BarChart3, action: () => setActivePage("team_data_dashboard"), badge: null },
                                  { name: "分润统计", icon: Wallet, action: () => setActivePage("profit_statistics"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 3. 社群运营",
                                subtitle: "Community",
                                items: [
                                  { name: "AI营销素材", icon: Sparkles, action: () => setActivePage("ai_marketing_materials"), badge: "AI" },
                                  { name: "社群话术", icon: MessageSquare, action: () => setActivePage("community_script"), badge: null },
                                  { name: "每日打卡", icon: Calendar, action: () => setActivePage("daily_checkin"), badge: null },
                                  { name: "营销任务中心", icon: Target, action: () => setActivePage("marketing_tasks"), badge: null },
                                  { name: "裂变活动", icon: Gift, action: () => setActivePage("fission_activities"), badge: null },
                                  { name: "社群运营", icon: MessageSquare, action: () => setActivePage("community_operation"), badge: null },
                                ]
                              },
                              {
                                title: "STEP 4. 订单履约",
                                subtitle: "Fulfillment",
                                items: step4Items
                              },
                              {
                                title: "STEP 5. 收益管理",
                                subtitle: "Revenue",
                                items: [
                                  { name: "财务明细", icon: Wallet, action: () => setActivePage("financial_details"), badge: null },
                                  { name: "分润统计", icon: BarChart3, action: () => setActivePage("profit_statistics"), badge: null },
                                  { name: "数据看板", icon: TrendingUp, action: () => setActivePage("data_dashboard"), badge: null },
                                ]
                              },
                            ];
                          }
                          
                          // 默认返回方案C
                          return buildAgentModules();
                        };
                        
                        return buildAgentModules();
                      } else if (workspaceRole === "supplier") {
                        return [
                          {
                            title: "STEP 1. 货品管理",
                            items: [
                              { 
                                name: "商品上货", 
                                icon: Plus,
                                action: () => setActivePage("self_upload"),
                                badge: 0
                              },
                              {
                                name: "商品管理",
                                icon: Package,
                                action: () => setActivePage("supplier_products"),
                                badge: 0
                              },
                              {
                                name: "审核进度",
                                icon: CheckCircle,
                                action: () => setActivePage("supplier_product_review"),
                                badge: 5
                              },
                              {
                                name: "素材工场",
                                icon: ImageIcon,
                                action: () => setActivePage("product_analysis"),
                                badge: 0
                              },
                            ],
                          },
                          {
                            title: "STEP 2. 履约服务",
                            items: [
                              {
                                name: "待发货订单",
                                icon: FileText,
                                action: () => setActivePage("pending_orders"),
                                badge: 12
                              },
                              {
                                name: "订单管理",
                                icon: ShoppingCart,
                                action: () => setActivePage("supplier_order_management"),
                                badge: 0
                              },
                              {
                                name: "售后处理",
                                icon: AlertCircle,
                                action: () => setActivePage("after_sales"),
                                badge: 3
                              },
                              {
                                name: "物流追踪",
                                icon: TrendingUp,
                                action: () => setActivePage("logistics_tracking"),
                                badge: 0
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
                                badge: 0
                              },
                              {
                                name: "待结算",
                                icon: Wallet,
                                action: () => setActivePage("pending_settlement"),
                                badge: "¥4.5w"
                              },
                              {
                                name: "收益明细",
                                icon: DollarSign,
                                action: () => setActivePage("revenue_detail"),
                                badge: 0
                              },
                              {
                                name: "提现申请",
                                icon: CreditCard,
                                action: () => setActivePage("withdrawal_apply"),
                                badge: 0
                              },
                            ],
                          },
                          {
                            title: "STEP 4. 渠道协同",
                            items: [
                              {
                                name: "我的渠道店铺",
                                icon: Store,
                                action: () => setActivePage("channel_stores"),
                                badge: "1/3"
                              },
                              {
                                name: "邀请供应商",
                                icon: Share2,
                                action: () => setActivePage("supplier_invite"),
                                badge: 0
                              },
                              {
                                name: "下级供应商",
                                icon: Users,
                                action: () => setActivePage("sub_suppliers"),
                                badge: 8
                              },
                              {
                                name: "团队业绩",
                                icon: TrendingUp,
                                action: () => setActivePage("team_performance"),
                                badge: 0
                              },
                              {
                                name: "分润收益",
                                icon: Gift,
                                action: () => setActivePage("commission_income"),
                                badge: "NEW"
                              },
                            ],
                          },
                        ];
                      } else {
                        // Platform role - Dynamic scheme support with STEP 1 sub-modules
                        const step1 = {
                          title: "STEP 1. 货源供给",
                          subGroups: [
                            {
                              id: '供应商管理',
                              title: '供应商管理',
                              description: '全平台供应商统筹与评级',
                              icon: 'S',
                              badge: 3,
                              items: [
                                {
                                  name: "邀请供应商",
                                  icon: Share2,
                                  action: () => setActivePage("invite_supplier"),
                                },
                                {
                                  name: "供应商审核",
                                  icon: FileText,
                                  action: () => setActivePage("supplier_risk"),
                                  badge: 3,
                                },
                                {
                                  name: "供应商列表",
                                  icon: Building,
                                  action: () => setActivePage("supplier_mgr"),
                                },
                                {
                                  name: "分润配置",
                                  icon: Settings,
                                  action: () => setActivePage("profit_config"),
                                  badge: "⭐",
                                },
                              ]
                            },
                            {
                              id: '渠道店铺',
                              title: '渠道店铺',
                              description: '多平台店铺、订单与授权统一管理',
                              icon: '店',
                              badge: null,
                              items: [
                                {
                                  name: "多平台店铺",
                                  icon: Store,
                                  action: () => setActivePage("channel_stores"),
                                },
                              ]
                            },
                            {
                              id: '采购仓储',
                              title: '采购仓储',
                              description: '平台采购与仓储物流管理',
                              icon: 'W',
                              badge: null,
                              items: [
                                {
                                  name: "进货采购",
                                  icon: ShoppingBag,
                                  action: () => setActivePage("s2b2c_purchase"),
                                },
                                {
                                  name: "云仓托管",
                                  icon: Package,
                                  action: () => setActivePage("cloud_warehouse"),
                                },
                                {
                                  name: "物流追踪",
                                  icon: Truck,
                                  action: () => setActivePage("logistics_tracking"),
                                },
                                {
                                  name: "库存管理",
                                  icon: Box,
                                  action: () => setActivePage("inventory_management"),
                                },
                              ]
                            },
                            {
                              id: '商品管理',
                              title: '商品管理',
                              description: '商品全生命周期管理',
                              icon: 'P',
                              badge: 12,
                              items: [
                                {
                                  name: "商品上货",
                                  icon: Plus,
                                  action: () => setActivePage("self_upload"),
                                },
                                {
                                  name: "商品审核",
                                  icon: CheckCircle,
                                  action: () => setActivePage("product_audit"),
                                  badge: 12,
                                },
                                {
                                  name: "已上架商品",
                                  icon: Box,
                                  action: () => setActivePage("supply_center"),
                                },
                                {
                                  name: "商品分类",
                                  icon: Tag,
                                  action: () => setActivePage("category_mgr"),
                                },
                              ]
                            },
                            {
                              id: '财务管理',
                              title: '财务管理',
                              description: '结算分润与资金流转',
                              icon: 'F',
                              badge: 3,
                              items: [
                                {
                                  name: "财务明细",
                                  icon: Wallet,
                                  action: () => setActivePage("financial_details"),
                                },
                                {
                                  name: "供应商结算",
                                  icon: CreditCard,
                                  action: () => setActivePage("supply_settlement"),
                                  badge: 2,
                                },
                                {
                                  name: "渠道佣金",
                                  icon: DollarSign,
                                  action: () => setActivePage("commission_detail"),
                                },
                                {
                                  name: "提现审核",
                                  icon: Clock,
                                  badge: 1,
                                  action: () => setActivePage("withdrawal_audit"),
                                },
                                {
                                  name: "财务报表",
                                  icon: Database,
                                  action: () => setActivePage("financial_report"),
                                },
                              ]
                            }
                          ]
                        };

                        const step1E = {
                          ...step1,
                          subGroups: [
	                            {
	                              id: "source_supply",
                              title: "货源供给",
                              description: "先定招募机制，再管供应商与三类货盘流转",
                              icon: "S",
                              badge: 12,
                              items: [
                                {
                                  name: "招募配置",
                                  icon: Settings,
                                  action: () => setActivePage("recruit_config"),
                                  badge: "佣",
                                },
                                {
                                  name: "供应商管理",
                                  icon: Building2,
                                  action: () => setActivePage("platform_supplier_management"),
                                  badge: 12,
                                },
                                {
                                  name: "货盘中心",
                                  icon: Package,
                                  action: () => setActivePage("product_audit"),
                                  badge: 12,
                                },
                                {
                                  name: "供应结算",
                                  icon: Wallet,
                                  action: () => setActivePage("supply_settlement"),
                                  badge: 9,
                                },
	                              ],
	                            },
	                            {
	                              id: "channel_stores",
	                              title: "渠道店铺",
	                              description: "统一管理销售店铺、订单同步与授权状态",
	                              icon: "店",
	                              items: [
	                                { name: "多平台店铺", icon: Store, action: () => setActivePage("channel_stores") },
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
                                  description: "选品采购 · 上架配置 · 店铺装修 · 模式配置",
                                  icon: "P",
                                  items: [
                                    { name: "进货采购", icon: ShoppingCart, action: () => setActivePage("purchase") },
                                    { name: "上架配置", icon: LayoutList, action: () => setActivePage("platform_supply") },
                                    {
                                      name: "平台设置",
                                      icon: Palette,
                                      action: () => setActivePage("platform_config"),
                                    },
                                    {
                                      name: "模式配置",
                                      icon: Layers,
                                      action: () => setActivePage("platform_mode"),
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
                                  action: () => setActivePage("marketing_center"),
                                  badge: 0,
                                },
                                {
                                  name: "推广素材",
                                  icon: ImageIcon,
                                  action: () => setActivePage("marketing_materials"),
                                  badge: 0,
                                },
                                {
                                  name: "活动管理",
                                  icon: Clock,
                                  action: () => setActivePage("activity_management"),
                                  badge: 2,
                                },
                                {
                                  name: "分销裂变",
                                  icon: Share2,
                                  action: () => setActivePage("distribution"),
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
                                  action: () => setActivePage("agent_management"),
                                  badge: 0,
                                },
                                {
                                  name: "订单管理",
                                  icon: FileText,
                                  action: () => setActivePage("platform_order_management"),
                                  badge: 4,
                                },
                                {
                                  name: "数据分析",
                                  icon: BarChart3,
                                  action: () => setActivePage("data_analysis"),
                                  badge: 0,
                                },
                                {
                                  name: "资金结算",
                                  icon: Wallet,
                                  action: () => setActivePage("financial_settlement"),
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
	                                  description: "选品采购 · 云仓管理 · 上架配置 · 模式配置",
	                                  icon: "P",
	                                  items: [
	                                    { name: "进货采购", icon: ShoppingCart, action: () => setActivePage("purchase") },
	                                    { name: "云仓管理", icon: Package, action: () => setActivePage("cloud_warehouse") },
	                                    { name: "上架配置", icon: LayoutList, action: () => setActivePage("platform_supply") },
	                                    {
	                                      name: "平台设置",
	                                      icon: Palette,
	                                      action: () => setActivePage("platform_config"),
	                                    },
	                                    {
	                                      name: "模式配置",
	                                      icon: Layers,
	                                      action: () => setActivePage("platform_mode"),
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
	                                  action: () => setActivePage("marketing_center"),
	                                  badge: 0,
	                                },
	                                {
	                                  name: "推广素材",
	                                  icon: ImageIcon,
	                                  action: () => setActivePage("marketing_materials"),
	                                  badge: 0,
	                                },
	                                {
	                                  name: "活动管理",
	                                  icon: Clock,
	                                  action: () => setActivePage("activity_management"),
	                                  badge: 2,
	                                },
	                                {
	                                  name: "分销裂变",
	                                  icon: Share2,
	                                  action: () => setActivePage("distribution"),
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
	                                  action: () => setActivePage("agent_management"),
	                                  badge: 0,
	                                },
	                                {
	                              name: "订单管理",
	                              icon: FileText,
	                              action: () => setActivePage("platform_order_management"),
	                              badge: 4,
	                            },
	                                {
	                                  name: "数据分析",
	                                  icon: BarChart3,
	                                  action: () => setActivePage("data_analysis"),
	                                  badge: 0,
	                                },
	                                {
	                                  name: "资金结算",
	                                  icon: Wallet,
	                                  action: () => setActivePage("financial_settlement"),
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
	                                { name: "邀请供应商", icon: UserCheck, action: () => setActivePage("invite_supplier") },
	                                { name: "供应商审核", icon: FileText, action: () => setActivePage("supplier_risk"), badge: 8 },
	                                { name: "商品审核", icon: CheckCircle, action: () => setActivePage("product_audit"), badge: 12 },
	                                { name: "商品发布", icon: LayoutList, action: () => setActivePage("platform_supply") },
	                              ],
	                            },
	                            {
	                              title: "STEP 2. 商品管理",
	                              items: [
	                                { name: "供应商列表", icon: Building2, action: () => setActivePage("supplier_list") },
	                                { name: "已上架商品", icon: Box, action: () => setActivePage("supply_center") },
	                                { name: "商品分类", icon: Tag, action: () => setActivePage("category_mgr") },
	                                { name: "分润配置", icon: Settings, action: () => setActivePage("profit_config") },
	                              ],
	                            },
	                            {
	                              title: "STEP 3. 渠道商营销",
	                              items: [
	                                { name: "渠道管理", icon: User, action: () => setActivePage("agent_management") },
	                                { name: "营销中心", icon: Zap, action: () => setActivePage("marketing_center") },
	                                { name: "活动管理", icon: Clock, action: () => setActivePage("activity_management"), badge: 2 },
	                                { name: "推广素材", icon: ImageIcon, action: () => setActivePage("marketing_materials") },
	                              ],
	                            },
	                            {
	                              title: "STEP 4. 交易结算",
	                              items: [
	                                { name: "订单管理", icon: FileText, action: () => setActivePage("platform_order_management"), badge: 4 },
	                                { name: "提现审核", icon: CreditCard, action: () => setActivePage("withdrawal_audit"), badge: 9 },
	                                { name: "供应结算", icon: Wallet, action: () => setActivePage("supply_settlement"), badge: 9 },
	                                { name: "财务报表", icon: Database, action: () => setActivePage("financial_report") },
	                              ],
	                            },
	                          ];
	                        }

	                        // Scheme G: 流程融合推荐型
	                        return [
	                          {
	                            title: "STEP 1. 商品货源",
	                            items: [
	                              { name: "供应商中心", icon: Building2, action: () => setActivePage("supplier_list") },
	                              { name: "商品审核", icon: CheckCircle, action: () => setActivePage("product_audit"), badge: 12 },
	                              { name: "商品发布", icon: LayoutList, action: () => setActivePage("platform_supply") },
	                              { name: "已上架商品", icon: Box, action: () => setActivePage("supply_center") },
	                            ],
	                          },
	                          {
	                            title: "STEP 2. 内容营销",
	                            items: [
	                              { name: "营销中心", icon: Zap, action: () => setActivePage("marketing_center") },
	                              { name: "推广素材", icon: ImageIcon, action: () => setActivePage("marketing_materials") },
	                              { name: "活动管理", icon: Clock, action: () => setActivePage("activity_management"), badge: 2 },
	                              { name: "分销裂变", icon: Share2, action: () => setActivePage("distribution") },
	                            ],
	                          },
	                          {
	                            title: "STEP 3. 私域裂变",
	                            items: [
	                              { name: "渠道管理", icon: User, action: () => setActivePage("agent_management") },
	                              { name: "用户管理", icon: Users, action: () => setActivePage("user_management") },
	                              { name: "团队结构", icon: Award, action: () => setActivePage("team_structure") },
	                              { name: "邀请海报", icon: ImageIcon, action: () => setActivePage("invite_poster") },
	                            ],
	                          },
	                          {
	                            title: "STEP 4. 交易履约",
	                            items: [
	                              { name: "订单管理", icon: FileText, action: () => setActivePage("platform_order_management"), badge: 4 },
	                              { name: "提现审核", icon: CreditCard, action: () => setActivePage("withdrawal_audit"), badge: 9 },
	                              { name: "供应结算", icon: Wallet, action: () => setActivePage("supply_settlement"), badge: 9 },
	                              { name: "数据分析", icon: BarChart3, action: () => setActivePage("data_analysis") },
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
                            {/* Platform Scheme Switcher - Small Version */}
                            {workspaceRole === "platform" && (
                              <div className="flex bg-gray-100 p-0.5 rounded-full border border-gray-200 relative">
                                {["D", "E", "F", "G"].map((scheme) => (
                                  <div key={scheme} className="relative">
                                    <button
                                      onClick={() => {
                                        setPlatformScheme(scheme as "D" | "E" | "F" | "G");
                                        setActiveFlowStep(0);
                                        setCollapsedGroups(new Set(['商品管理', '财务管理'])); // 重置展开状态
                                      }}
                                      onMouseEnter={() => setShowSchemeTooltip(scheme)}
                                      onMouseLeave={() => setShowSchemeTooltip(null)}
                                      className={`w-6 h-6 rounded-full text-[9px] font-black transition-all ${
                                        platformScheme === scheme
                                          ? "bg-[#CCFF00] text-black shadow-sm"
                                          : "text-gray-400 hover:text-gray-600"
                                      }`}
                                    >
                                      {scheme}
                                    </button>
                                    {/* Tooltip */}
                                    {showSchemeTooltip === scheme && (
                                      <motion.div
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 w-32 pointer-events-none"
                                      >
                                        <div className="bg-black text-white rounded-xl p-2 shadow-2xl border border-white/10">
                                          <div className="flex items-center gap-1 mb-0.5">
                                            <span className="text-[10px] font-black text-[#CCFF00]">{scheme}方案</span>
                                            <span className="text-[8px] font-bold text-gray-400">{schemeInfo[scheme as keyof typeof schemeInfo].name}</span>
                                          </div>
                                          <div className="text-[8px] text-gray-400 leading-tight">
                                            {schemeInfo[scheme as keyof typeof schemeInfo].desc}
                                          </div>
                                        </div>
                                      </motion.div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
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
                                (viewMode === "flow" || viewMode === "ai")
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
                                    {group.subGroups.map((subGroup: any) => (
                                      <div key={subGroup.id}>
                                        <div className="flex items-center gap-2 mb-3 px-1">
                                          <div className="w-7 h-7 rounded-full bg-black text-[#CCFF00] flex items-center justify-center text-xs font-black">
                                            {subGroup.icon}
                                          </div>
                                          <h5 className="text-xs font-bold text-gray-700">{subGroup.title}</h5>
                                          {subGroup.badge && (
                                            <span className="px-2 py-0.5 bg-red-500 text-white text-[9px] font-black rounded-full">
                                              {subGroup.badge}
                                            </span>
                                          )}
                                        </div>
                                        {renderItems(subGroup.items)}
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  // Other steps with flat items
                                  <>
                                    {renderItems(group.items)}
                                    
                                    {/* 专业级解锁提示 - 仅渠道商角色显示 */}
                                    {workspaceRole === "agent" && (
                                      <>
                                        {/* 方案C - STEP 4 专业级提示 */}
                                        {agentScheme === 'C' && group.title.includes('交易履约') && orderLevel === 'professional' && (
                                          <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-400/30 rounded-xl p-3"
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <Award className="w-4 h-4 text-yellow-600" />
                                              <span className="text-[11px] font-black text-yellow-900">专业级已解锁</span>
                                            </div>
                                            <p className="text-[10px] text-yellow-700 leading-relaxed">
                                              已为您开启「渠道分析」和「高级工具」，助力业务规模化运营！
                                            </p>
                                          </motion.div>
                                        )}
                                        
                                        {/* 方案A - STEP 2 专业级提示 */}
                                        {agentScheme === 'A' && group.title.includes('店铺与渠道') && orderLevel === 'professional' && (
                                          <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-400/30 rounded-xl p-3"
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <Award className="w-4 h-4 text-blue-600" />
                                              <span className="text-[11px] font-black text-blue-900">专业级已解锁</span>
                                            </div>
                                            <p className="text-[10px] text-blue-700 leading-relaxed">
                                              智能订单中心、数据驾驶舱等5项高级功能已开启！
                                            </p>
                                          </motion.div>
                                        )}
                                        
                                        {/* 方案B - STEP 4 专业级提示 */}
                                        {agentScheme === 'B' && group.title.includes('订单履约') && orderLevel === 'professional' && (
                                          <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-400/30 rounded-xl p-3"
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <Award className="w-4 h-4 text-purple-600" />
                                              <span className="text-[11px] font-black text-purple-900">专业级已解锁</span>
                                            </div>
                                            <p className="text-[10px] text-purple-700 leading-relaxed">
                                              售后服务和渠道数��分析功能已为您开启！
                                            </p>
                                          </motion.div>
                                        )}
                                        
                                        {/* 原版 - STEP 2 专业级提示 */}
                                        {agentScheme === 'original' && group.title.includes('店铺与渠道') && orderLevel === 'professional' && (
                                          <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-400/30 rounded-xl p-3"
                                          >
                                            <div className="flex items-center gap-2 mb-1">
                                              <Award className="w-4 h-4 text-green-600" />
                                              <span className="text-[11px] font-black text-green-900">专业级已解锁</span>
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
                        ) : (viewMode === "flow" || viewMode === "ai") ? (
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
	                                {activeFlowStep === 0 && modules[0].subGroups ? (
	                                  <div className="space-y-6">
	                                    {/* Sub Groups */}
                                    {modules[0].subGroups.map((group: any, groupIdx: number) => (
                                      <div key={group.id}>
                                        {/* Group Header */}
                                        <div className="flex justify-between items-center mb-5 group relative">
                                          <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                                              groupIdx === 0 
                                                ? 'bg-black border border-black'
                                                : groupIdx === 1
                                                  ? 'bg-gray-50 border border-gray-100'
                                                  : 'bg-gradient-to-br from-[#CCFF00] to-[#FFD700] border border-[#CCFF00]'
                                            }`}>
                                              <span className={`font-black text-sm transition-colors ${
                                                groupIdx === 0 
                                                  ? 'text-[#CCFF00]'
                                                  : groupIdx === 1
                                                    ? 'text-gray-900'
                                                    : 'text-black'
                                              }`}>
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
                                          {group.items.map((item: any, i: number) => (
                                            <IconStyleButton
                                              key={i}
	                                              icon={item.icon}
	                                              name={item.name}
	                                              badge={item.badge}
	                                              onClick={() => item.action && item.action()}
	                                            />
                                          ))}
                                        </div>

                                        {/* Divider */}
                                        {groupIdx < modules[0].subGroups.length - 1 && (
                                          <div className="w-full h-px bg-gray-100 mb-6"></div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                ) : modules[activeFlowStep]?.subGroups ? (
                                  /* 其他有 subGroups 的步骤（如 STEP 2 平台设置）*/
                                  <div className="space-y-6">
                                    {modules[activeFlowStep].subGroups.map((group: any, groupIdx: number) => (
                                      <div key={group.id}>
                                        <div className="flex justify-between items-center mb-5 group relative">
                                          <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                                              groupIdx === 0
                                                ? 'bg-black border border-black'
                                                : 'bg-gradient-to-br from-[#CCFF00] to-[#FFD700] border border-[#CCFF00]'
                                            }`}>
                                              <span className={`font-black text-sm transition-colors ${
                                                groupIdx === 0 ? 'text-[#CCFF00]' : 'text-black'
                                              }`}>
                                                {group.icon}
                                              </span>
                                            </div>
                                            <div>
                                              <h5 className="font-bold text-sm text-black">{group.title}</h5>
                                              <p className="text-[10px] text-gray-400 font-medium">{group.description}</p>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 px-1 mb-8">
                                          {group.items.map((item: any, i: number) => (
                                            <IconStyleButton
                                              key={i}
	                                              icon={item.icon}
	                                              name={item.name}
	                                              badge={item.badge}
	                                              onClick={() => item.action && item.action()}
	                                            />
                                          ))}
                                        </div>
                                        {groupIdx < modules[activeFlowStep].subGroups.length - 1 && (
                                          <div className="w-full h-px bg-gray-100 mb-6"></div>
                                        )}
                                      </div>
                                    ))}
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
                              <h3 className="text-lg font-black text-white mb-2 relative z-10 tracking-wide">AI 智能托管中</h3>
                              <p className="text-xs text-gray-400 font-medium mb-8 relative z-10 leading-relaxed">
                                ���为您自动分配今日最优运营策略<br/>
                                <span className="text-[#CCFF00]/80">系统正在全速运行中...</span>
                              </p>
                              <div className="grid grid-cols-2 gap-3 w-full relative z-10">
                                <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 flex flex-col items-center hover:border-[#CCFF00]/30 transition-colors group">
                                  <div className="text-xl font-black text-white mb-1 group-hover:text-[#CCFF00] transition-colors font-mono tracking-tighter">85<span className="text-sm">%</span></div>
                                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">转化率预测</div>
                                </div>
                                <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 flex flex-col items-center hover:border-purple-500/30 transition-colors group">
                                  <div className="text-xl font-black text-white mb-1 group-hover:text-purple-400 transition-colors font-mono tracking-tighter">+120</div>
                                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">建议上新数</div>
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
                    <h3 className="text-[11px] font-black text-gray-400 mb-3 px-1 uppercase tracking-wider">快捷入口</h3>
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        onClick={() => setActivePage("beginner_tutorial")}
                        className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-black/20 active:scale-95 transition-all flex flex-col items-center gap-2 group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Award className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold text-gray-900">新手教程</span>
                      </button>
                      
                      <button
                        onClick={() => setActivePage("team_training")}
                        className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-black/20 active:scale-95 transition-all flex flex-col items-center gap-2 group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Users className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold text-gray-900">团队培训</span>
                      </button>
                      
                      <button
                        onClick={() => alert('联系客服功能')}
                        className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-black/20 active:scale-95 transition-all flex flex-col items-center gap-2 group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Phone className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold text-gray-900">联系客服</span>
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
                        onClick={() =>
                          setActivePage("product_audit")
                        }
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
              <ProfilePage workspaceRole={workspaceRole as "agent" | "supplier" | "platform"} robotImage={robotImage} />
            ) : activePage === "supply_selection" ? (
              <div className="h-full relative z-0">
                <MiniSelectionPage
                  currentIdentity="platform"
                  transferredProductIds={transferredSelectionProductIds}
                  onTransferredProductIdsChange={setTransferredSelectionProductIds}
                  onNavigate={(page, params) => handleSelectionNavigate(page, params)}
                />
              </div>
            ) : activePage === "product-detail" ? (
              <div className="h-full relative z-0">
                <MiniProductDetail
                  productId={activeProductId}
                  productData={activeAuditProduct}
                  onBack={() => setActivePage(previousPage || "supply_selection")}
                  onAuthAction={handleProductAuthAction}
                  role={workspaceRole}
                />
              </div>
            ) : activePage === "selection-managed" ? (
              <div className="h-full relative z-0">
                <MiniManagedSelection
                  onBack={() =>
                    setActivePage("supply_selection")
                  }
                />
              </div>
            ) : activePage === "selection-templates" ? (
              <div className="h-full relative z-0">
                <MiniTemplateSelection
                  onBack={() =>
                    setActivePage("supply_selection")
                  }
                />
              </div>
            ) : activePage === "weight_management" ? (
              <div className="h-full relative z-0">
                <MiniWeightManagement onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "product_audit" ? (
              <div className="h-full relative z-0">
                <MiniSelectionPage
                  currentIdentity="platform"
                  initialTab="audit"
                  blacklistedAuditProductIds={blacklistedAuditProductIds}
                  onNavigate={(page, params) => handleSelectionNavigate(page, params)}
                />
              </div>
            ) : activePage === "product-audit-detail" ? (
              <div className="h-full relative z-0">
                <MiniProductAuditDetail
                  productData={activeAuditProduct}
                  onBack={() => setActivePage("product_audit")}
                  onApproved={(product) => {
                    setApprovedAuditProducts((products) => [product, ...products.filter((item) => item.id !== product.id)]);
                    setActivePage("supply_center");
                  }}
                  onBlacklisted={(product) => {
                    setBlacklistedAuditProductIds((ids) => Array.from(new Set([...ids, product.id])));
                  }}
                />
              </div>
            ) : activePage === "supply_center" ? (
              <div className="h-full relative z-0">
                <MiniSelectionPage
                  currentIdentity="platform"
                  initialTab="supply"
                  approvedAuditProducts={approvedAuditProducts}
                  onNavigate={(page, params) => handleSelectionNavigate(page, params)}
                />
              </div>
            ) : activePage === "supply_settlement" ? (
              <div className="h-full relative z-0">
                <MiniSupplySettlement onNavigate={(page) => setActivePage(page)} />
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
                      <button onClick={() => setActivePage("workspace")} className="w-8 h-8 bg-white/50 backdrop-blur rounded-full flex items-center justify-center shadow-sm border border-gray-200">
                          <ArrowLeft className="w-5 h-5 text-black" />
                      </button>
                  </div>
                <MiniSupplyChainPage 
                  currentIdentity="platform" 
                  onNavigate={(page, params) => {
                     if (page === 'supplier_archive') {
                        setActiveSupplier({ id: params.id, name: params.name });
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
            ) : activePage === "purchase" || activePage === "s2b2c_purchase" ? (
              <div className="h-full relative z-0">
                <MiniAgentPurchase
                  onBack={() => setActivePage("workspace")}
                  role={workspaceRole}
                  initialProductIds={pendingPurchaseProductIds}
                  initialProducts={pendingPurchaseProducts}
                  publishedProductIds={publishedPurchaseProductIds}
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
                      if (productData?.productType === 'cross-border') {
                        const cost = productData.cost || 100;
                        const retail = productData.price || (cost * 2);
                        const cpsRate = 40;
                        const cpsCommission = Math.round(retail * (cpsRate / 100));
                        const extraProfit = retail - cost - cpsCommission;
                        
                        productData = {
                          ...productData,
                          images: [productData.image, productData.image, productData.image],
                          pricing: {
                            cost: cost,
                            cpsCommission: cpsCommission,
                            cpsRate: cpsRate,
                            retail: retail,
                            extraProfit: extraProfit
                          },
                          specs: [
                            { id: 'spec1', name: '标准装', stock: 500 },
                            { id: 'spec2', name: '超值装', stock: 300 }
                          ],
                          stats: {
                            sales: '5.6w+',
                            rating: 4.9,
                            reviewCount: 1256,
                            aiScore: 94
                          },
                          supplier: {
                            name: productData.supplier || '跨境直采供应链',
                            avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80',
                            level: '跨境KA商家',
                            score: 4.9
                          },
                          channels: ['天猫国际', '抖音跨境', '京东国际', '平台会员'],
                          tags: ['正品保障', '海关监管', '原产地直采', '保税仓发货'],
                          aiAnalysis: {
                            reason: '跨境保健���类目近期搜索量环比上涨450%，该产品为海外原装进口，具备海关监管码，建议作为引流爆品。囤货模式相比CPS每件多赚¥' + extraProfit + '，月销500件预计多赚¥' + (extraProfit * 500).toLocaleString() + '。'
                          }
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
                      if (params?.fromView) setMarketInitialView(params.fromView);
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
                  project={projectMarketData.find((item) => item.id === activeProjectId) ?? projectMarketData[0]}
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
                    if (["s2b2c_purchase", "platform_supply", "order_management", "supply_settlement", "data_analysis"].includes(page)) {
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
                />
              </div>
            ) : activePage === "self_upload" ? (
              <div className="h-full relative z-0">
                <MiniSelfUpload
                  onBack={() => setActivePage("workspace")}
                />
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
            ) : activePage === "order_management" || activePage === "smart_order_center" ? (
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
            ) : activePage === "profit_config" || activePage === "recruit_config" || activePage === "sales_profit_config" ? (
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
                <MiniTeamManagement
                  onBack={() => setActivePage("workspace")}
                />
              </div>
            ) : activePage === "team_training" ? (
              <div className="h-full relative z-0">
                <MiniTeamTraining
                  onBack={() => setActivePage("workspace")}
                />
              </div>
            ) : activePage === "commission_stats" || activePage === "profit_statistics" ? (
              <div className="h-full relative z-0">
                <MiniCommissionStats
                  onBack={() => setActivePage("workspace")}
                />
              </div>
            ) : activePage === "team_data" || activePage === "team_data_dashboard" ? (
              <div className="h-full relative z-0">
                <MiniTeamData
                  onBack={() => setActivePage("workspace")}
                />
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
                 <MiniMarketingCenter onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "activity_management" ? (
              <div className="h-full relative z-0">
                 <MiniActivityManagement onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "marketing_materials" ? (
              <div className="h-full relative z-0">
                 <MiniMarketingMaterials onBack={() => setActivePage("workspace")} />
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
                     if (page === "platform_config") setPreviousPage(activePage);
                     setActivePage(page);
                   }}
                   initialProduct={activeListingProduct}
                   initialSection={activeListingSection}
                   onPublished={(product) => {
                     setPublishedPurchaseProductIds((ids) => Array.from(new Set([...ids, product.id])));
                   }}
                 />
              </div>
            ) : activePage === "supplier_products" ? (
              <div className="h-full relative z-0">
                 <MiniSupplierProducts onNavigate={setActivePage} />
              </div>
            ) : activePage === "supplier_product_review" ? (
              <div className="h-full relative z-0">
                 <MiniSupplierProducts initialTab="review" onNavigate={setActivePage} />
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
                 <MiniSupplierPendingOrders initialTab="all" title="订单管理" />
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
                 <MiniAgentManagement onBack={() => setActivePage("workspace")} onNavigate={(page) => setActivePage(page)} />
              </div>
            ) : activePage === "order_processing" ? (
              <div className="h-full relative z-0">
                <MiniOrderProcessing
                  onBack={() => setActivePage("workspace")}
                  onNavigateToPurchase={(params) => {
                    // 接收 CPS→囤货升级触发的跳转：把选中的 SKU 存起来
                    if (params?.batchIds && params.batchIds.length) {
                      setPendingPurchaseProductIds(params.batchIds);
                    }
                    setActivePage("s2b2c_purchase");
                  }}
                />
              </div>
            ) : activePage === "platform_purchase_orders" ? (
              <div className="h-full relative z-0">
                <MiniPlatformPurchaseOrders onBack={() => setActivePage("supply_settlement")} />
              </div>
            ) : activePage === "platform_order_management" ? (
              <div className="h-full relative z-0">
                <MiniPlatformOrderManagement
                  onBack={() => setActivePage("workspace")}
                  onNavigate={(page) => setActivePage(page)}
                />
              </div>
            ) : activePage === "data_analysis" ? (
              <div className="h-full relative z-0">
                 <MiniDataAnalysis onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "financial_settlement" ? (
              <div className="h-full relative z-0">
                 <MiniFinancialSettlement onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "distribution" ? (
              <div className="h-full relative z-0">
                 <MiniDistribution onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "ai_config_center" ? (
              <div className="h-full relative z-0">
                 <MiniAIConfigCenter onBack={() => setActivePage("workspace")} initialTab={aiConfigTab} />
              </div>
            ) : activePage === "platform_mode" ? (
              <div className="h-full relative z-0">
                <MiniPlatformBuild onBack={() => setActivePage("workspace")} onNavigate={(page, params) => setActivePage(page)} />
              </div>
            ) : activePage === "user_management" ? (
              <div className="h-full relative z-0">
                <MiniUserManagement onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "team_structure" ? (
              <div className="h-full relative z-0">
                <MiniTeamStructure onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "user_profile" ? (
              <div className="h-full relative z-0">
                <MiniUserProfile onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "membership" ? (
              <div className="h-full relative z-0">
                <MiniMembership onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "customer_service" ? (
              <div className="h-full relative z-0">
                <MiniCustomerService onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "invite_poster" ? (
              <div className="h-full relative z-0">
                <MiniInvitePoster onBack={() => setActivePage("workspace")} levels={agentLevels} />
              </div>
            ) : activePage === "platform_config" ? (
              <div className="h-full relative z-0">
                 <MiniPlatformConfig onBack={() => setActivePage(previousPage || "workspace")} />
              </div>
            ) : activePage === "operation_settings" ? (
              <div className="h-full relative z-0">
                 <MiniOperationSettings onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "agent_mode" ? (
              <div className="h-full relative z-0">
                 <MiniAgentMode onBack={() => setActivePage("workspace")} />
              </div>
            ) : activePage === "product_operation" ? (
              <div className="h-full relative z-0">
                 <MiniProductOperation onBack={() => setActivePage("workspace")} />
              </div>
            ) : (
              ROLE_OPERATION_PAGE_IDS.includes(activePage as (typeof ROLE_OPERATION_PAGE_IDS)[number]) ? (
                <MiniRoleOperationsPage pageId={activePage} role={workspaceRole} />
              ) : <>
                {/* 渠道商页面组件 */}
                <AgentPages activePage={activePage} setActivePage={setActivePage} />
                <AgentTeamPages activePage={activePage} setActivePage={setActivePage} />
                <AgentDataPages activePage={activePage} setActivePage={setActivePage} />
                
                {/* 如果以上组件都返回null，则显示默认消息页面 */}
                {![
                  "product_selection", "smart_selection", "purchase_order", "financial_details",
                  "ai_marketing_materials", "daily_checkin", "team_management", "team_training",
                  "beginner_tutorial", "marketing_tasks", "order_management", "data_dashboard",
                  "team_data_dashboard", "profit_statistics"
                ].includes(activePage) && (
              // Default Home (Message List)
              <>
                {/* Hot Q&A Section */}
                <div className="px-5 mt-4 mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="relative inline-block">
                      <h2 className="text-[17px] font-black text-black relative z-0 tracking-wide flex items-center gap-2">
                        <Zap className="w-4 h-4 text-[#CCFF00]" style={{ filter: 'drop-shadow(0 0 4px rgba(204, 255, 0, 0.6))' }} />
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
                        accentColor: "#3B82F6"
                      },
                      { 
                        title: "��驻审批", 
                        count: 5, 
                        desc: "新供应商审核", 
                        icon: Building, 
                        page: "supplier_audit",
                        accentColor: "#A855F7"
                      },
                      { 
                        title: "风险预警", 
                        count: 2, 
                        desc: "资质异常提醒", 
                        icon: AlertCircle, 
                        page: "risk_view",
                        accentColor: "#EF4444"
                      }
                    ].map((task, i) => (
                      <div 
                        key={i}
                        onClick={() => setActivePage(task.page)}
                        className="w-[150px] h-[86px] flex-shrink-0 bg-white rounded-2xl p-3.5 border-2 border-gray-200 flex flex-col justify-between relative overflow-hidden active:scale-95 transition-all group cursor-pointer hover:border-[#CCFF00] hover:shadow-lg"
                      >
                         {/* 底纹效果 */}
                         <div className="absolute inset-0 opacity-[0.03]">
                           <div className="absolute top-0 right-0 w-20 h-20 rounded-full blur-3xl" style={{ backgroundColor: task.accentColor }}></div>
                           <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#CCFF00] rounded-full blur-2xl"></div>
                         </div>
                         <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-transparent"></div>
                         
                         {/* 左上角装饰 */}
                         <div className="absolute top-0 left-0 w-12 h-12 opacity-10" style={{ background: `linear-gradient(135deg, ${task.accentColor} 0%, transparent 100%)` }}></div>
                         
                         <div className="flex justify-between items-start relative z-10">
                            <div className="flex flex-col">
                              <span className="font-black text-[13px] text-black group-hover:text-[#CCFF00] transition-colors">{task.title}</span>
                              <span className="text-[10px] text-gray-500 font-medium mt-0.5">{task.desc}</span>
                            </div>
                         </div>
                         
                         <div className="flex items-center gap-1.5 mt-2 relative z-10">
                            <div className={`h-1.5 w-1.5 rounded-full ${task.count > 0 ? 'animate-pulse shadow-[0_0_6px_rgba(204,255,0,0.8)]' : 'bg-gray-300'}`} style={{ backgroundColor: task.count > 0 ? task.accentColor : undefined }}></div>
                            <span className={`text-[10px] font-bold ${task.count > 0 ? 'text-black' : 'text-gray-400'}`}>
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
                                item.tag === 'VIP' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                                item.tag === 'NEW' ? 'bg-green-50 text-green-600 border-green-100' :
                                'bg-gray-50 text-gray-500 border-gray-100'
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
                              <div className={`
                                h-7 px-3 rounded-full flex items-center gap-1 text-[11px] font-bold shadow-sm transition-all
                                ${item.btnYellow 
                                  ? "bg-[#EBFF00] text-black hover:bg-[#D4E600]" 
                                  : "bg-gray-900 text-white hover:bg-gray-800"}
                              `}>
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
                    setAiConfigTab('miniapp');
                    setActivePage('ai_config_center');
                  }}
                  className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-gray-100 transition-all"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gray-50 opacity-0 group-hover:opacity-100 transition-colors"></div>
                  <Layout className="w-4 h-4 text-gray-600 group-hover:text-gray-900 transition-colors relative z-10" />
                  <span className="text-[8px] text-gray-500 group-hover:text-gray-900 font-bold relative z-10 tracking-wider">装修</span>
                  
                  {/* Tooltip */}
                  <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none font-bold flex items-center gap-2 shadow-lg">
                    页面装修 <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                  </div>
                </button>

                <div className="w-6 h-[1px] bg-gray-200"></div>

                {/* 2. 渠道模式 (Agent Mode) */}
                <button 
                  onClick={() => {
                    setAiConfigTab('agent');
                    setActivePage('ai_config_center');
                  }}
                  className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-blue-50 transition-all"
                >
                  <div className="absolute inset-0 rounded-2xl bg-blue-50 opacity-0 group-hover:opacity-100 transition-colors"></div>
                  <Users className="w-4 h-4 text-gray-600 group-hover:text-blue-600 transition-colors relative z-10" />
                  <span className="text-[8px] text-gray-500 group-hover:text-blue-600 font-bold relative z-10 tracking-wider">渠道商</span>
                  
                  {/* Tooltip */}
                  <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none font-bold flex items-center gap-2 shadow-lg">
                    渠道模式 <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  </div>
                </button>

                <div className="w-6 h-[1px] bg-gray-200"></div>

                {/* 3. 操盘SOP (Operation SOP) */}
                <button 
                  onClick={() => {
                    setAiConfigTab('sop');
                    setActivePage('ai_config_center');
                  }}
                  className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-purple-50 transition-all"
                >
                  <div className="absolute inset-0 rounded-2xl bg-purple-50 opacity-0 group-hover:opacity-100 transition-colors"></div>
                  <Check className="w-4 h-4 text-gray-600 group-hover:text-purple-600 transition-colors relative z-10" />
                  <span className="text-[8px] text-gray-500 group-hover:text-purple-600 font-bold relative z-10 tracking-wider">SOP</span>
                  
                  {/* Tooltip */}
                  <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none font-bold flex items-center gap-2 shadow-lg">
                    操盘SOP <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  </div>
                </button>

                <div className="w-6 h-[1px] bg-gray-200"></div>

                {/* 4. 全局向导 (Global Guide) */}
                <button 
                  onClick={() => {
                    setAiConfigTab('wizard');
                    setActivePage('ai_config_center');
                  }}
                  className="relative group w-11 h-11 rounded-2xl flex flex-col items-center justify-center gap-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-amber-600 relative z-10" />
                  <span className="text-[8px] text-amber-600 font-bold relative z-10 tracking-wider">向导</span>
                  
                  {/* Tooltip */}
                  <div className="absolute right-[130%] top-1/2 -translate-y-1/2 px-3 py-2 bg-white border border-gray-200 text-gray-900 text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none shadow-lg font-bold flex items-center gap-2">
                    全局向导 <span className="w-2 h-2 rounded-full bg-amber-400"></span>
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
                mode: authProgressProduct.projectName || authProgressProduct.authProject ? "single" : "multi",
                currentProjectId: authProgressProduct.projectId,
                currentProjectName: authProgressProduct.projectName || authProgressProduct.authProject,
                availableProjectsCount: 1,
                inviterLevel: "D2",
                applicantBossLevel: 3,
              }}
              userRole="agent"
              onConfirm={() => setShowAuthProgressModal(false)}
            />
          )}

          {/* Bottom Navigation */}
          {[
            "home",
            "task",
            "market",
            "workspace",
            "profile",
          ].includes(activePage) && (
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
                            <div className={`absolute inset-0 bg-[#CCFF00] rounded-[18px] blur transition-opacity duration-300 ${isActive ? 'opacity-40 animate-pulse' : 'opacity-15'}`}></div>
                            <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center border-[4px] border-black relative z-10 transition-all duration-300 ${
                              isActive
                                ? 'shadow-[0_0_20px_rgba(204,255,0,0.3)] bg-[#CCFF00] text-black'
                                : 'bg-[#111] text-[#CCFF00]'
                            }`}>
                              <Icon
                                className="w-6 h-6"
                                strokeWidth={2.5}
                              />
                            </div>
                          </div>
                          <span className={`text-[9px] font-black mt-1.5 transition-colors tracking-wide ${isActive ? 'text-[#CCFF00]' : 'text-gray-500 group-hover:text-[#CCFF00]'}`}>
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
