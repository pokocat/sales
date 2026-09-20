import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Package,
  Clock,
  Building2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  FileText,
  Sparkles,
  Search,
  Tag,
  TrendingUp,
  ShoppingBag,
  Layers,
  LayoutGrid,
  List,
  ShoppingCart,
  BarChart3,
  Share2,
  Download,
  Target,
  DollarSign,
  Users,
  PlayCircle,
  Zap,
  Database,
  Filter,
  Globe,
  Wallet,
  BookOpen,
  Pill,
  Store,
  Truck,
  Warehouse,
  Award,
  Settings,
  ChevronDown,
  ChevronUp,
  History,
  Flame,
  ArrowUpRight,
  Minus,
  ImageIcon,
  Upload,
  X as XIcon,
  Plus,
  Check,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ProductCardForSelection } from "./ProductCardForSelection";
import { BatchAIOptimization } from "./BatchAIOptimization";
import { ProductDetailDialog } from "./ProductDetailDialog";
import { toast } from 'sonner';
import { additionalProducts } from "./additionalProducts";
import {
  canTransitionSupplyLifecycle,
  getSupplyLifecycleLabel,
  type SupplyLifecycleStatus,
} from "@aiopc/supply-domain";
import {
  configureSupplyProduct,
  getSupplyCatalog,
  getSupplyLifecycleSnapshot,
  transitionSupplyLifecycle,
} from "@aiopc/supply-workflow";

interface TierPrice {
  minQty: number;
  maxQty: number | null;
  price: number;
}

interface ComboProduct {
  id: string;
  name: string;
  quantity: number;
}

interface SupplierInfo {
  id: string;
  name: string;
  supplierProductCode: string; // 供应商品编号
  supplyMethods: string[]; // 支持的进货形式
  stockAvailable: number; // 现货库存
  preorderStock: number; // 预售库存
  shippingSpeed: string; // 现货发货时效
  preorderDelivery: string; // 预售发货时效
  costPrice: number; // 结算价
  supplyPrice: number; // 供货价
  source: "platform" | "supplier" | "self"; // 货源类型：供应链平台 | 供应商供货 | 自营上架
}

interface ProductScoreDetails {
  basicInfo: number;
  mainImages: number;
  detailImages: number;
  momentsMaterial: number;
  communityMaterial: number;
  pricingStrategy: number;
  productVideo: number;
  skuInfo: number;
}

interface SelectedProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  marketPrice: number;
  costPrice: number;
  images: number;
  addedDate: string;
  aiScore: number;
  completeness: number;
  productType: string;
  productMode:
    | "cross-border"
    | "cps"
    | "knowledge"
    | "medicine"
    | "normal"
    | "local-life"
    | "business-service";
  tags: string[];
  image?: string;
  isCombo?: boolean;
  comboProducts?: ComboProduct[];
  tierPrices?: TierPrice[];
  scoreDetails: ProductScoreDetails;
  expectedSales: number;
  profitMargin: number;
  difficulty: "easy" | "medium" | "hard";
  marketTrend: "up" | "stable" | "down";
  competition: "low" | "medium" | "high";
  source: "platform" | "supplier" | "self"; // 货源来源：供应链平台 | 供应商供货 | 自营上架
  totalSales: number; // 全网累计销量
  monthlySales: number; // 最近月销量
  shareCount: number; // 分享人数
  conversionRate: number; // 平均成交率（百分比）
  suppliers?: SupplierInfo[]; // 供应商列表（同一货号可能有多个供应商）
  stockAvailable?: number; // 总现货库存（所有供应商汇总）
  preorderStock?: number; // 总预售库存（所有供应商汇总）
  shippingSpeed?: string; // 最快发货时效
  preorderDelivery?: string; // 预售发货时效
  lifecycleStatus?: SupplyLifecycleStatus;
  selectedOfferId?: string;
}

interface CampaignProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  image: string;
}

interface DualSourceSelectionCenterProps {
  onNavigateToCampaign?: (product: CampaignProduct) => void;
}

export function DualSourceSelectionCenter({
  onNavigateToCampaign,
}: DualSourceSelectionCenterProps) {
  const [viewMode, setViewMode] = useState<"list" | "grid">(
    "list",
  );
  const [filterMode, setFilterMode] = useState<
    | "all"
    | "cross-border"
    | "cps"
    | "knowledge"
    | "medicine"
    | "normal"
    | "local-life"
    | "business-service"
  >("all");
  const [filterCategory, setFilterCategory] =
    useState<string>("all");
  const [filterSupplyMethods, setFilterSupplyMethods] =
    useState<string[]>([]);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [filterSource, setFilterSource] = useState<
    "all" | "platform" | "supplier" | "self"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProducts, setSelectedProducts] = useState<
    string[]
  >([]);
  const [isFilterExpanded, setIsFilterExpanded] =
    useState(true);
  const [showSearchSuggestions, setShowSearchSuggestions] =
    useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([
    "智能手表",
    "蓝牙耳机",
    "护肤品",
  ]);
  const [searchFocused, setSearchFocused] = useState(false);
  const [expandedProducts, setExpandedProducts] = useState<
    string[]
  >([]);
  const [showBatchOptimization, setShowBatchOptimization] =
    useState(false);
  const [supplierComparisonExpanded, setSupplierComparisonExpanded] = 
    useState<{ [key: string]: boolean }>({});
  const [selectedProduct, setSelectedProduct] = useState<SelectedProduct | null>(null);
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [shelvedProducts, setShelvedProducts] = useState<string[]>([]);
  const [lifecycleByProduct, setLifecycleByProduct] = useState<Record<string, SupplyLifecycleStatus>>({});
  const [selectedOfferByProduct, setSelectedOfferByProduct] = useState<Record<string, string>>({});
  const [catalogProducts, setCatalogProducts] = useState<SelectedProduct[]>([]);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'sales-desc' | 'ai-score-desc' | 'profit-desc' | 'conversion-desc'>('default');
  const [quickFilter, setQuickFilter] = useState<'all' | 'high-profit-low-competition' | 'high-conversion' | 'trending' | 'beginner-friendly'>('all');
  const tenantId = "demo-platform";
  
  // 自建标签分类管理
  const [categories, setCategories] = useState<string[]>([
    "全部",
    "美妆个护",
    "保健品",
    "在线课程",
    "药品",
    "本地生活",
    "日用品",
    "服饰",
    "家居",
    "电子产品",
    "箱包",
    "企业服务",
  ]);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  // 添加新分类
  const handleAddCategory = () => {
    if (newCategoryName.trim() && !categories.includes(newCategoryName.trim())) {
      setCategories([...categories, newCategoryName.trim()]);
      setNewCategoryName("");
      setShowAddCategory(false);
      toast.success(`已添加分类：${newCategoryName.trim()}`);
    } else if (categories.includes(newCategoryName.trim())) {
      toast.error("该分类已存在");
    }
  };

  // 删除分类
  const handleDeleteCategory = (category: string) => {
    if (category === "全部") {
      toast.error('无法删除"全部"分类');
      return;
    }
    setCategories(categories.filter(c => c !== category));
    if (filterCategory === category) {
      setFilterCategory("all");
    }
    toast.success(`已删除分类：${category}`);
  };

  // 切换进货形式筛选
  const toggleSupplyMethod = (method: string) => {
    setFilterSupplyMethods(prev =>
      prev.includes(method)
        ? prev.filter(m => m !== method)
        : [...prev, method]
    );
  };

  // 切换标签筛选
  const toggleTag = (tag: string) => {
    setFilterTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  // 热门搜索关键词
  const hotSearchKeywords = [
    { keyword: "智能手表", count: 8520, trend: "up" },
    { keyword: "蓝牙耳机", count: 7340, trend: "up" },
    { keyword: "护肤品套装", count: 6890, trend: "stable" },
    { keyword: "运动鞋", count: 5420, trend: "up" },
    { keyword: "背包", count: 4560, trend: "stable" },
  ];


  const baseProducts: SelectedProduct[] = [
    // 供应链平台的产品
    {
      id: "LOCAL001",
      name: "智能温控保温杯 500ml 显示温度",
      supplier: "优质日用品供应商",
      category: "日用品",
      price: 199,
      marketPrice: 299,
      costPrice: 89,
      images: 8,
      addedDate: "2025-11-25",
      aiScore: 92,
      completeness: 95,
      productType: "一件代发",
      productMode: "normal",
      tags: ["利润品", "复购品"],
      image:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
      source: "platform",
      tierPrices: [
        { minQty: 1, maxQty: 9, price: 199 },
        { minQty: 10, maxQty: 49, price: 179 },
        { minQty: 50, maxQty: 99, price: 159 },
        { minQty: 100, maxQty: null, price: 139 },
      ],
      scoreDetails: {
        basicInfo: 95,
        mainImages: 90,
        detailImages: 92,
        momentsMaterial: 88,
        communityMaterial: 95,
        pricingStrategy: 90,
        productVideo: 95,
        skuInfo: 92,
      },
      expectedSales: 2500,
      profitMargin: 55.3,
      difficulty: "easy",
      marketTrend: "up",
      competition: "low",
      totalSales: 15680,
      monthlySales: 1250,
      shareCount: 3420,
      conversionRate: 28.5,
      suppliers: [
        {
          id: "SUP001",
          name: "优质日用品供应商",
          supplierProductCode: "RY-TBC-500-001",
          supplyMethods: ["一件代发", "云仓批发"],
          stockAvailable: 1200,
          preorderStock: 3000,
          shippingSpeed: "24h发",
          preorderDelivery: "7-10天",
          costPrice: 89,
          supplyPrice: 93,
          source: "platform", // 平台货源
        },
        {
          id: "SUP002",
          name: "华南家居用品厂",
          supplierProductCode: "HN-TB-500A",
          supplyMethods: ["云仓批发"],
          stockAvailable: 800,
          preorderStock: 2000,
          shippingSpeed: "48h发",
          preorderDelivery: "10-15天",
          costPrice: 92,
          supplyPrice: 96,
          source: "supplier", // 邀约供应商
        },
      ],
      stockAvailable: 2000,
      preorderStock: 5000,
      shippingSpeed: "24h发",
      preorderDelivery: "7-10天",
    },
    {
      id: "LOCAL002",
      name: "时尚运动套装 速干透气 多色可选",
      supplier: "时尚服饰工厂",
      category: "服饰",
      price: 168,
      marketPrice: 258,
      costPrice: 68,
      images: 10,
      addedDate: "2025-11-24",
      aiScore: 88,
      completeness: 92,
      productType: "云仓批发",
      productMode: "normal",
      tags: ["引流品", "每日团购"],
      image:
        "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400",
      source: "supplier",
      scoreDetails: {
        basicInfo: 92,
        mainImages: 95,
        detailImages: 88,
        momentsMaterial: 90,
        communityMaterial: 85,
        pricingStrategy: 92,
        productVideo: 82,
        skuInfo: 90,
      },
      expectedSales: 4500,
      profitMargin: 59.5,
      difficulty: "medium",
      marketTrend: "up",
      competition: "medium",
      totalSales: 28900,
      monthlySales: 2150,
      shareCount: 5680,
      conversionRate: 32.8,
      suppliers: [
        {
          id: "SUP003",
          name: "时尚服饰工厂",
          supplierProductCode: "FS-YD-TZ-2025",
          supplyMethods: ["云仓批发", "一件代发"],
          stockAvailable: 3500,
          preorderStock: 8000,
          shippingSpeed: "24h发",
          preorderDelivery: "5-7天",
          costPrice: 68,
          supplyPrice: 72,
          source: "supplier", // 邀约供应商
        },
        {
          id: "SUP004",
          name: "广州运动服饰批发",
          supplierProductCode: "GZ-YD-001",
          supplyMethods: ["一件代发"],
          stockAvailable: 1800,
          preorderStock: 4000,
          shippingSpeed: "48h发",
          preorderDelivery: "7-10天",
          costPrice: 71,
          supplyPrice: 75,
          source: "self", // 自营
        },
      ],
      stockAvailable: 5300,
      preorderStock: 12000,
      shippingSpeed: "24h发",
      preorderDelivery: "5-7天",
    },
    {
      id: "LOCAL003",
      name: "高端LED化妆镜 三色调光 触控",
      supplier: "优质日用品供应商",
      category: "家居",
      price: 228,
      marketPrice: 328,
      costPrice: 98,
      images: 9,
      addedDate: "2025-11-22",
      aiScore: 85,
      completeness: 90,
      productType: "一件代发",
      productMode: "normal",
      tags: ["门槛", "每日秒杀"],
      image:
        "https://images.unsplash.com/photo-1618220179428-22790b461013?w=400",
      source: "self",
      scoreDetails: {
        basicInfo: 88,
        mainImages: 92,
        detailImages: 85,
        momentsMaterial: 82,
        communityMaterial: 88,
        pricingStrategy: 90,
        productVideo: 80,
        skuInfo: 85,
      },
      expectedSales: 1800,
      profitMargin: 57.0,
      difficulty: "easy",
      marketTrend: "stable",
      competition: "low",
      totalSales: 9800,
      monthlySales: 850,
      shareCount: 1920,
      conversionRate: 25.3,
      suppliers: [
        {
          id: "SUP001",
          name: "优质日用品供应商",
          supplierProductCode: "RY-LED-MR-300",
          supplyMethods: ["一件代发", "云仓批发"],
          stockAvailable: 980,
          preorderStock: 2500,
          shippingSpeed: "24h发",
          preorderDelivery: "7-12天",
          costPrice: 98,
          supplyPrice: 103,
          source: "self", // 自营
        },
      ],
      stockAvailable: 980,
      preorderStock: 2500,
      shippingSpeed: "24h发",
      preorderDelivery: "7-12天",
    },
    // 供应链平台的产品
    {
      id: "SAAS001",
      name: "NMN抗衰老胶囊 9000mg高纯度",
      supplier: "供应链平台-优品国际贸易",
      category: "保健品",
      price: 299,
      marketPrice: 399,
      costPrice: 120,
      images: 8,
      addedDate: "2025-11-25",
      aiScore: 95,
      completeness: 98,
      productType: "一件代发",
      productMode: "cross-border",
      tags: ["利润品", "复购品"],
      image:
        "https://images.unsplash.com/photo-1762328500413-1a4cb2023059?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBzdXBwbGVtZW50JTIwcGlsbHN8ZW58MXx8fHwxNzY0MzA1MzI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      source: "platform",
      tierPrices: [
        { minQty: 1, maxQty: 9, price: 299 },
        { minQty: 10, maxQty: 49, price: 279 },
        { minQty: 50, maxQty: 99, price: 259 },
        { minQty: 100, maxQty: null, price: 239 },
      ],
      scoreDetails: {
        basicInfo: 98,
        mainImages: 95,
        detailImages: 95,
        momentsMaterial: 90,
        communityMaterial: 98,
        pricingStrategy: 95,
        productVideo: 100,
        skuInfo: 95,
      },
      expectedSales: 3000,
      profitMargin: 59.9,
      difficulty: "medium",
      marketTrend: "up",
      competition: "medium",
      totalSales: 42500,
      monthlySales: 3200,
      shareCount: 8900,
      conversionRate: 35.6,
    },
    {
      id: "SAAS002",
      name: "日本进口美白精华液 30ml 补水保湿淡斑",
      supplier: "供应商供货-深圳优品供应链",
      category: "美妆个护",
      price: 458,
      marketPrice: 599,
      costPrice: 180,
      images: 10,
      addedDate: "2025-11-24",
      aiScore: 92,
      completeness: 95,
      productType: "云仓批发",
      productMode: "cross-border",
      tags: ["利润品", "每日秒��"],
      image:
        "https://images.unsplash.com/photo-1643379850623-7eb6442cd262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc2NDI3OTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      source: "supplier",
      scoreDetails: {
        basicInfo: 95,
        mainImages: 100,
        detailImages: 90,
        momentsMaterial: 100,
        communityMaterial: 95,
        pricingStrategy: 100,
        productVideo: 85,
        skuInfo: 100,
      },
      expectedSales: 2500,
      profitMargin: 60.7,
      difficulty: "easy",
      marketTrend: "up",
      competition: "low",
      totalSales: 38200,
      monthlySales: 2850,
      shareCount: 7200,
      conversionRate: 41.2,
    },
    {
      id: "SAAS003",
      name: "智能手表Ultra 健康监测 运动追踪",
      supplier: "自营上架-科技电子批发",
      category: "电子产品",
      price: 1299,
      marketPrice: 1699,
      costPrice: 680,
      images: 12,
      addedDate: "2025-11-20",
      aiScore: 94,
      completeness: 96,
      productType: "一件代发",
      productMode: "cross-border",
      tags: ["门槛", "利润品"],
      image:
        "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400",
      source: "self",
      tierPrices: [
        { minQty: 1, maxQty: 4, price: 1299 },
        { minQty: 5, maxQty: 19, price: 1199 },
        { minQty: 20, maxQty: null, price: 1099 },
      ],
      scoreDetails: {
        basicInfo: 96,
        mainImages: 98,
        detailImages: 92,
        momentsMaterial: 95,
        communityMaterial: 90,
        pricingStrategy: 95,
        productVideo: 98,
        skuInfo: 92,
      },
      expectedSales: 1200,
      profitMargin: 47.7,
      difficulty: "medium",
      marketTrend: "up",
      competition: "high",
      totalSales: 18600,
      monthlySales: 1580,
      shareCount: 4320,
      conversionRate: 29.8,
    },
    {
      id: "SAAS004",
      name: "降噪耳机Pro 无线蓝牙 HiFi音质",
      supplier: "供应商供货-音频设备供应",
      category: "电子产品",
      price: 899,
      marketPrice: 1199,
      costPrice: 420,
      images: 11,
      addedDate: "2025-11-18",
      aiScore: 93,
      completeness: 94,
      productType: "云仓批发",
      productMode: "cross-border",
      tags: ["引流品", "赠品"],
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      source: "supplier",
      scoreDetails: {
        basicInfo: 94,
        mainImages: 96,
        detailImages: 90,
        momentsMaterial: 92,
        communityMaterial: 93,
        pricingStrategy: 95,
        productVideo: 90,
        skuInfo: 94,
      },
      expectedSales: 1800,
      profitMargin: 53.3,
      difficulty: "easy",
      marketTrend: "up",
      competition: "medium",
      totalSales: 22400,
      monthlySales: 1920,
      shareCount: 5100,
      conversionRate: 31.5,
    },
    // 企业服务类商品
    {
      id: "BIZ001",
      name: "发明专利申请渠道服务 全程托管",
      supplier: "知产服务平台-专利之家",
      category: "企业服务",
      price: 5800,
      marketPrice: 8800,
      costPrice: 3200,
      images: 6,
      addedDate: "2025-12-15",
      aiScore: 88,
      completeness: 92,
      productType: "在线服务",
      productMode: "business-service",
      tags: ["利润品", "复购品"],
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400",
      source: "platform",
      scoreDetails: {
        basicInfo: 95,
        mainImages: 88,
        detailImages: 90,
        momentsMaterial: 85,
        communityMaterial: 92,
        pricingStrategy: 90,
        productVideo: 88,
        skuInfo: 95,
      },
      expectedSales: 80,
      profitMargin: 44.8,
      difficulty: "medium",
      marketTrend: "up",
      competition: "medium",
      totalSales: 1250,
      monthlySales: 95,
      shareCount: 420,
      conversionRate: 18.5,
      suppliers: [
        {
          id: "BIZ_SUP001",
          name: "知产服务平台-专利之家",
          supplierProductCode: "PT-FMZ-001",
          supplyMethods: ["在线服务"],
          stockAvailable: 999,
          preorderStock: 0,
          shippingSpeed: "3个工作日启动",
          preorderDelivery: "6-12个月",
          costPrice: 3200,
          supplyPrice: 3500,
          source: "platform",
        },
      ],
      stockAvailable: 999,
      preorderStock: 0,
      shippingSpeed: "3个工作日启动",
      preorderDelivery: "6-12个月",
    },
    {
      id: "BIZ002",
      name: "公司注册一站式服务 含银行开户",
      supplier: "企业服务-工商注册专家",
      category: "企业服务",
      price: 1680,
      marketPrice: 2980,
      costPrice: 800,
      images: 7,
      addedDate: "2025-12-14",
      aiScore: 92,
      completeness: 95,
      productType: "在线服务",
      productMode: "business-service",
      tags: ["引流品", "复购品"],
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400",
      source: "platform",
      scoreDetails: {
        basicInfo: 98,
        mainImages: 92,
        detailImages: 95,
        momentsMaterial: 88,
        communityMaterial: 95,
        pricingStrategy: 92,
        productVideo: 90,
        skuInfo: 95,
      },
      expectedSales: 150,
      profitMargin: 52.4,
      difficulty: "easy",
      marketTrend: "up",
      competition: "low",
      totalSales: 3680,
      monthlySales: 280,
      shareCount: 1250,
      conversionRate: 25.8,
      suppliers: [
        {
          id: "BIZ_SUP002",
          name: "企业服务-工商注册专家",
          supplierProductCode: "GS-ZC-PKG-01",
          supplyMethods: ["在线服务"],
          stockAvailable: 999,
          preorderStock: 0,
          shippingSpeed: "当天启动",
          preorderDelivery: "5-7个工作日",
          costPrice: 800,
          supplyPrice: 900,
          source: "platform",
        },
      ],
      stockAvailable: 999,
      preorderStock: 0,
      shippingSpeed: "当天启动",
      preorderDelivery: "5-7个工作日",
    },
    {
      id: "BIZ003",
      name: "商标注册全类保护 含设计优化",
      supplier: "知产服务平台-商标卫士",
      category: "企业服务",
      price: 2880,
      marketPrice: 4500,
      costPrice: 1500,
      images: 8,
      addedDate: "2025-12-13",
      aiScore: 90,
      completeness: 93,
      productType: "在线服务",
      productMode: "business-service",
      tags: ["利润品"],
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400",
      source: "supplier",
      scoreDetails: {
        basicInfo: 95,
        mainImages: 90,
        detailImages: 92,
        momentsMaterial: 88,
        communityMaterial: 90,
        pricingStrategy: 88,
        productVideo: 92,
        skuInfo: 90,
      },
      expectedSales: 120,
      profitMargin: 47.9,
      difficulty: "medium",
      marketTrend: "stable",
      competition: "medium",
      totalSales: 2150,
      monthlySales: 165,
      shareCount: 680,
      conversionRate: 22.3,
      suppliers: [
        {
          id: "BIZ_SUP003",
          name: "知产服务平台-商标卫士",
          supplierProductCode: "TM-REG-FULL",
          supplyMethods: ["在线服务"],
          stockAvailable: 999,
          preorderStock: 0,
          shippingSpeed: "2个工作日启动",
          preorderDelivery: "9-12个月",
          costPrice: 1500,
          supplyPrice: 1650,
          source: "supplier",
        },
      ],
      stockAvailable: 999,
      preorderStock: 0,
      shippingSpeed: "2个工作日启动",
      preorderDelivery: "9-12个月",
    },
    {
      id: "BIZ004",
      name: "渠道商记账年度套餐 小规模纳税人",
      supplier: "财税服务-账无忧",
      category: "企业服务",
      price: 2400,
      marketPrice: 3600,
      costPrice: 1200,
      images: 5,
      addedDate: "2025-12-12",
      aiScore: 86,
      completeness: 90,
      productType: "在线服务",
      productMode: "business-service",
      tags: ["复购品"],
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
      source: "platform",
      scoreDetails: {
        basicInfo: 92,
        mainImages: 85,
        detailImages: 88,
        momentsMaterial: 82,
        communityMaterial: 88,
        pricingStrategy: 90,
        productVideo: 85,
        skuInfo: 92,
      },
      expectedSales: 200,
      profitMargin: 50.0,
      difficulty: "easy",
      marketTrend: "up",
      competition: "low",
      totalSales: 5420,
      monthlySales: 450,
      shareCount: 1850,
      conversionRate: 31.2,
      suppliers: [
        {
          id: "BIZ_SUP004",
          name: "财税服务-账无忧",
          supplierProductCode: "ACC-YEAR-SMALL",
          supplyMethods: ["在线服务"],
          stockAvailable: 999,
          preorderStock: 0,
          shippingSpeed: "当天启动",
          preorderDelivery: "持续12个月",
          costPrice: 1200,
          supplyPrice: 1350,
          source: "platform",
        },
      ],
      stockAvailable: 999,
      preorderStock: 0,
      shippingSpeed: "当天启动",
      preorderDelivery: "持续12个月",
    },
    {
      id: "BIZ005",
      name: "企业法律顾问年度服务 合同审核",
      supplier: "法律服务-法盾咨询",
      category: "企业服务",
      price: 8800,
      marketPrice: 12800,
      costPrice: 4500,
      images: 6,
      addedDate: "2025-12-10",
      aiScore: 89,
      completeness: 91,
      productType: "在线服务",
      productMode: "business-service",
      tags: ["利润品"],
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400",
      source: "supplier",
      scoreDetails: {
        basicInfo: 94,
        mainImages: 88,
        detailImages: 90,
        momentsMaterial: 86,
        communityMaterial: 92,
        pricingStrategy: 88,
        productVideo: 90,
        skuInfo: 92,
      },
      expectedSales: 60,
      profitMargin: 48.9,
      difficulty: "hard",
      marketTrend: "stable",
      competition: "medium",
      totalSales: 820,
      monthlySales: 68,
      shareCount: 320,
      conversionRate: 15.6,
      suppliers: [
        {
          id: "BIZ_SUP005",
          name: "法律服务-法盾咨询",
          supplierProductCode: "LAW-ADV-YEAR",
          supplyMethods: ["在线服务"],
          stockAvailable: 999,
          preorderStock: 0,
          shippingSpeed: "3个工作日启动",
          preorderDelivery: "持续12个月",
          costPrice: 4500,
          supplyPrice: 4800,
          source: "supplier",
        },
      ],
      stockAvailable: 999,
      preorderStock: 0,
      shippingSpeed: "3个工作日启动",
      preorderDelivery: "持续12个月",
    },
  ];

  // 合并基础商品和额外商品
  const selectionProducts = catalogProducts;

  const getSelectedOfferId = (product: SelectedProduct) =>
    selectedOfferByProduct[product.id] ?? product.selectedOfferId;

  const getLifecycleStatus = (product: SelectedProduct): SupplyLifecycleStatus =>
    lifecycleByProduct[product.id] ??
    product.lifecycleStatus ??
    (product.source === "self" ? "pending_configuration" : "candidate");

  useEffect(() => {
    let isCurrent = true;
    void getSupplyLifecycleSnapshot(tenantId)
      .then((snapshot) => {
        if (!isCurrent) return;
        setLifecycleByProduct(
          Object.fromEntries(
            Object.entries(snapshot.products).map(([productId, product]) => [
              productId,
              product.lifecycleStatus,
            ]),
          ),
        );
        setSelectedOfferByProduct(
          Object.fromEntries(
            Object.entries(snapshot.products)
              .filter(([, product]) => Boolean(product.selectedOfferId))
              .map(([productId, product]) => [productId, product.selectedOfferId as string]),
          ),
        );
        setShelvedProducts(
          Object.entries(snapshot.products)
            .filter(([, product]) => product.lifecycleStatus === "published")
            .map(([productId]) => productId),
        );
      })
      .catch((error) => console.warn("Unable to load supply workflow", error));

    return () => {
      isCurrent = false;
    };
  }, [tenantId]);

  useEffect(() => {
    let isCurrent = true;
    void getSupplyCatalog()
      .then(({ products }) => {
        if (isCurrent) setCatalogProducts(products as unknown as SelectedProduct[]);
      })
      .catch((error) => {
        console.warn("Unable to load supply catalog", error);
        toast.error("供应链商品池加载失败");
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const moveProductToLifecycle = async (
    product: SelectedProduct,
    nextStatus: SupplyLifecycleStatus,
  ) => {
    const currentStatus = getLifecycleStatus(product);
    if (!canTransitionSupplyLifecycle(currentStatus, nextStatus)) {
      toast.error(`商品当前为“${getSupplyLifecycleLabel(currentStatus)}”，不能执行该操作`);
      return false;
    }

    try {
      const { product: persistedProduct } = await transitionSupplyLifecycle({
        tenantId,
        productId: product.id,
        from: currentStatus,
        to: nextStatus,
        selectedOfferId: getSelectedOfferId(product),
      });
      setLifecycleByProduct((current) => ({
        ...current,
        [product.id]: persistedProduct.lifecycleStatus,
      }));
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "供应链状态更新失败");
      return false;
    }
  };

  // 搜索建议处理函数
  const getSearchSuggestions = () => {
    if (!searchQuery.trim()) {
      return [];
    }

    const query = searchQuery.toLowerCase();
    const suggestions: {
      type: "product" | "supplier" | "category";
      text: string;
      subText?: string;
      icon: string;
    }[] = [];

    // 搜索匹配的产品
    selectionProducts.forEach((product) => {
      if (product.name.toLowerCase().includes(query)) {
        suggestions.push({
          type: "product",
          text: product.name,
          subText: `${product.supplier} · ¥${product.price}`,
          icon: "📦",
        });
      }
    });

    // 搜索匹配的供应商
    const suppliers = Array.from(
      new Set(selectionProducts.map((p) => p.supplier)),
    );
    suppliers.forEach((supplier) => {
      if (supplier.toLowerCase().includes(query)) {
        const count = selectionProducts.filter(
          (p) => p.supplier === supplier,
        ).length;
        suggestions.push({
          type: "supplier",
          text: supplier,
          subText: `${count} 个产品`,
          icon: "🏢",
        });
      }
    });

    // 搜索匹配的分类
    const cats = Array.from(
      new Set(selectionProducts.map((p) => p.category)),
    );
    cats.forEach((cat) => {
      if (cat.toLowerCase().includes(query)) {
        const count = selectionProducts.filter(
          (p) => p.category === cat,
        ).length;
        suggestions.push({
          type: "category",
          text: cat,
          subText: `${count} 个产品`,
          icon: "📂",
        });
      }
    });

    return suggestions.slice(0, 8); // 最多显示8条建议
  };

  // 处理搜索历史
  const handleSearchSubmit = (query: string) => {
    if (query.trim() && !searchHistory.includes(query.trim())) {
      setSearchHistory([
        query.trim(),
        ...searchHistory.slice(0, 4),
      ]);
    }
    setShowSearchSuggestions(false);
  };

  // 删除搜索历史
  const removeSearchHistory = (keyword: string) => {
    setSearchHistory(
      searchHistory.filter((k) => k !== keyword),
    );
  };

  const supplyMethods = [
    "一件代发",
    "云仓批发",
    "实体批发",
    "独家授权",
    "OEM",
    "在线服务",
    "自营平台CPS",
    "微信小店CPS",
    "抖店CPS",
    "淘宝CPS",
    "京东CPS",
    "拼多多CPS",
    "快手CPS",
    "小红书CPS",
  ];
  const allTags = [
    "门槛",
    "利润品",
    "引流品",
    "复购品",
    "每日团购",
    "每日秒杀",
    "赠品",
  ];

  // 应用快捷筛选
  const applyQuickFilter = (product: SelectedProduct) => {
    if (quickFilter === 'all') return true;
    
    switch (quickFilter) {
      case 'high-profit-low-competition':
        return product.profitMargin > 50 && product.competition === 'low';
      case 'high-conversion':
        return product.conversionRate > 35;
      case 'trending':
        return product.marketTrend === 'up';
      case 'beginner-friendly':
        return product.difficulty === 'easy' && product.aiScore >= 90;
      default:
        return true;
    }
  };

  // 筛选逻辑
  const filteredProducts = selectionProducts.filter((product) => {
    // 产品模式筛选
    if (filterMode !== "all" && product.productMode !== filterMode) {
      return false;
    }

    // 分类筛选
    if (
      filterCategory !== "all" &&
      product.category !== filterCategory
    ) {
      return false;
    }

    // 货源来源筛选
    if (filterSource !== "all" && product.source !== filterSource) {
      return false;
    }

    // 进货形式筛选
    if (filterSupplyMethods.length > 0) {
      const hasMatchingSupplyMethod = filterSupplyMethods.some(
        (method) => {
          if (product.suppliers && product.suppliers.length > 0) {
            return product.suppliers.some(
              (supplier) =>
                supplier.supplyMethods.includes(method),
            );
          }
          return product.productType.includes(method);
        },
      );
      if (!hasMatchingSupplyMethod) return false;
    }

    // 标签筛选 (AND逻辑：选中的所有标签都需要匹配)
    if (filterTags.length > 0) {
      const hasAllTags = filterTags.every((tag) =>
        product.tags.includes(tag),
      );
      if (!hasAllTags) return false;
    }

    // 搜索筛选
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesSupplier = product.supplier
        .toLowerCase()
        .includes(query);
      const matchesCategory = product.category
        .toLowerCase()
        .includes(query);
      return matchesName || matchesSupplier || matchesCategory;
    }

    // 应用快捷筛选
    if (!applyQuickFilter(product)) {
      return false;
    }

    return true;
  });

  // 排序逻辑
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'sales-desc':
        return b.totalSales - a.totalSales;
      case 'ai-score-desc':
        return b.aiScore - a.aiScore;
      case 'profit-desc':
        return b.profitMargin - a.profitMargin;
      case 'conversion-desc':
        return b.conversionRate - a.conversionRate;
      default:
        return 0;
    }
  });

  // 切换商品选中状态
  const toggleProductSelection = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  // 全选/取消全选
  const toggleSelectAll = () => {
    if (selectedProducts.length === sortedProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(sortedProducts.map((p) => p.id));
    }
  };

  // 切换供货商信息展开/收起
  const toggleSupplierComparison = (productId: string) => {
    setSupplierComparisonExpanded(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  // 处理查看详情
  const handleViewDetails = (product: SelectedProduct) => {
    setSelectedProduct(product);
    setShowProductDetail(true);
  };

  // 上架前必须完成审核和配置，避免把候选商品直接放入供品库。
  const handleShelveProduct = async (productId: string) => {
    const product = selectionProducts.find((item) => item.id === productId);
    if (!product) return;

    if (shelvedProducts.includes(productId)) {
      toast.error("该商品已上架");
      return;
    }

    if (!(await moveProductToLifecycle(product, "published"))) {
      toast.error("请先完成商品审核与供货配置后再上架");
      return;
    }

    setShelvedProducts([...shelvedProducts, productId]);
    toast.success("商品已成功上架到平台产品库");
  };

  // 批量动作只推进一个生命周期阶段，审核、配置、上架不能被跳过。
  const handleBatchLifecycleAdvance = async () => {
    const products = selectionProducts.filter((product) => selectedProducts.includes(product.id));
    if (products.length === 0) {
      toast.error("请先选择商品");
      return;
    }

    const results = await Promise.all(products.map(async (product) => {
      const currentStatus = getLifecycleStatus(product);
      const nextStatus: SupplyLifecycleStatus | undefined = {
        candidate: "pending_audit",
        approved: "pending_configuration",
        pending_configuration: "published",
      }[currentStatus];

      if (currentStatus === "approved") {
        const selectedOfferId = getSelectedOfferId(product) ?? product.suppliers?.[0]?.id;
        if (!selectedOfferId) {
          toast.error(`商品“${product.name}”缺少可用供应商报价`);
          return { product, nextStatus, changed: false };
        }

        try {
          const { product: configuredProduct } = await configureSupplyProduct({
            tenantId,
            productId: product.id,
            selectedOfferId,
            suggestedRetailPrice: product.price,
          });
          setLifecycleByProduct((current) => ({ ...current, [product.id]: configuredProduct.lifecycleStatus }));
          setSelectedOfferByProduct((current) => ({ ...current, [product.id]: selectedOfferId }));
          return { product, nextStatus, changed: true };
        } catch (error) {
          toast.error(error instanceof Error ? error.message : "供应商报价配置失败");
          return { product, nextStatus, changed: false };
        }
      }

      return {
        product,
        nextStatus,
        changed: nextStatus ? await moveProductToLifecycle(product, nextStatus) : false,
      };
    }));
    const changedCount = results.filter((result) => result.changed).length;

    if (changedCount === 0) {
      toast.error("所选商品当前没有可推进的流程步骤");
      return;
    }

    setShelvedProducts((current) => [
      ...current,
      ...results
        .filter((result) => result.changed && result.nextStatus === "published")
        .map((result) => result.product.id)
        .filter((id) => !current.includes(id)),
    ]);
    setSelectedProducts([]);
    toast.success(`已推进 ${changedCount} 件商品的供应链流程`);
  };

  // 处理一键选品营销
  const handleCampaignSetup = (product: SelectedProduct) => {
    if (onNavigateToCampaign) {
      const campaignProduct: CampaignProduct = {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        cost: product.costPrice,
        profit: product.price - product.costPrice,
        profitMargin: product.profitMargin,
        image: product.image || "",
      };
      onNavigateToCampaign(campaignProduct);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* 头部标题 */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 text-white px-[24px] py-[10px] shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">双源选品中心</h1>
              <p className="text-sm text-purple-100 mt-0.5">
                从供应链平台与供应商中心智能选品，统一管理
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={selectedProducts.length > 0 ? { scale: 1.05, y: -1 } : {}}
              whileTap={selectedProducts.length > 0 ? { scale: 0.95 } : {}}
              onClick={() => setShowBatchOptimization(true)}
              disabled={selectedProducts.length === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 border ${
                selectedProducts.length > 0
                  ? "bg-white text-purple-700 border-white shadow-lg hover:shadow-purple-900/20"
                  : "bg-white/10 text-white/40 border-white/10 cursor-not-allowed backdrop-blur-sm"
              }`}
              title={selectedProducts.length === 0 ? "请先勾选需要优化的商品" : "使用AI批量优化选中的商品信息"}
            >
              <Sparkles className={`w-4 h-4 ${selectedProducts.length > 0 ? "text-purple-600" : ""}`} />
              <span className="text-sm font-bold">批量AI优化</span>
              {selectedProducts.length > 0 && (
                <span className="ml-1 bg-purple-100 text-purple-700 text-[10px] px-1.5 py-0.5 rounded-full font-extrabold shadow-inner min-w-[20px] text-center">
                  {selectedProducts.length}
                </span>
              )}
            </motion.button>

            <motion.button
              whileHover={selectedProducts.length > 0 ? { scale: 1.05, y: -1 } : {}}
              whileTap={selectedProducts.length > 0 ? { scale: 0.95 } : {}}
              onClick={handleBatchLifecycleAdvance}
              disabled={selectedProducts.length === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 border ${
                selectedProducts.length > 0
                  ? "bg-gradient-to-r from-emerald-400 to-green-500 text-white border-transparent shadow-lg hover:shadow-green-900/20"
                  : "bg-white/10 text-white/40 border-white/10 cursor-not-allowed backdrop-blur-sm"
              }`}
              title={selectedProducts.length === 0 ? "请先勾选需要处理的商品" : "按商品当前状态推进审核、配置或上架"}
            >
              <Upload className="w-4 h-4" />
              <span className="text-sm font-bold">
                批量推进
              </span>
              {selectedProducts.length > 0 && (
                <span className="ml-1 bg-white/20 text-white text-[10px] px-1.5 py-0.5 rounded-full font-extrabold shadow-sm backdrop-blur-sm min-w-[20px] text-center">
                  {selectedProducts.length}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* 主内容区域 */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto">
          {/* 快捷筛选区 - 置顶显示 */}
          <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 py-3 shadow-sm transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-gray-100 rounded-lg">
                  <Filter className="w-3.5 h-3.5 text-gray-600" />
                </div>
                <span className="text-xs font-bold text-gray-700 tracking-tight">货源渠道</span>
              </div>

              <div className="h-4 w-px bg-gray-200"></div>

              <div className="flex gap-2 flex-1">
                {[
                  { id: 'all', label: '全部货源', icon: Layers },
                  { id: 'platform', label: '供应链平台', icon: Globe },
                  { id: 'supplier', label: '供应商供货', icon: Building2 },
                  { id: 'self', label: '自营上架', icon: Store },
                ].map((source) => {
                  const Icon = source.icon;
                  const isActive = filterSource === source.id;
                  
                  return (
                    <motion.button
                      key={source.id}
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setFilterSource(source.id as any)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                        isActive
                          ? 'bg-gray-900 text-white border-gray-900 shadow-md shadow-gray-200'
                          : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`} />
                      {source.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 搜索和筛选栏 */}
          <div className="bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 rounded-none border-b border-purple-100/50 overflow-hidden">
            {/* 筛选面板标题栏 - 可点击展开/收起 */}
            <motion.div
              onClick={() => setIsFilterExpanded(!isFilterExpanded)}
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-purple-50/50 transition-colors border-b border-purple-100/50"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg shadow-md">
                  <Filter className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">高级筛选</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {isFilterExpanded ? '点击收起筛选面板' : '点击展开更多筛选选项'}
                  </p>
                </div>
                {(filterSource !== 'all' || filterMode !== 'all' || filterCategory !== 'all' || filterSupplyMethods.length > 0 || filterTags.length > 0) && (
                  <span className="ml-2 px-2.5 py-1 bg-purple-500 text-white text-xs rounded-full font-medium">
                    {[
                      filterSource !== 'all' ? 1 : 0,
                      filterMode !== 'all' ? 1 : 0,
                      filterCategory !== 'all' ? 1 : 0,
                      filterSupplyMethods.length > 0 ? 1 : 0,
                      filterTags.length > 0 ? 1 : 0,
                    ].reduce((a, b) => a + b, 0)} 个筛选条件
                  </span>
                )}
              </div>
              <motion.div
                animate={{ rotate: isFilterExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-6 h-6 text-gray-600" />
              </motion.div>
            </motion.div>

            {/* 筛选内容区 - 可展开/收起 */}
            <AnimatePresence>
              {isFilterExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 space-y-3 px-[16px] py-[10px]">


                    {/* 产品类型筛选 */}
                    <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-medium text-gray-600 min-w-[56px]">产品类型</span>
                        <div className="flex flex-wrap gap-1.5">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('all')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'all'
                                ? 'bg-gray-600 text-white shadow-sm'
                                : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                            }`}
                          >
                            全部
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('cross-border')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'cross-border'
                                ? 'bg-blue-500 text-white shadow-sm shadow-blue-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-blue-50 border border-gray-200'
                            }`}
                          >
                            🌏 跨境电商
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('cps')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'cps'
                                ? 'bg-purple-500 text-white shadow-sm shadow-purple-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-purple-50 border border-gray-200'
                            }`}
                          >
                            💰 CPS分销
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('knowledge')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'knowledge'
                                ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-indigo-50 border border-gray-200'
                            }`}
                          >
                            📚 知识付费
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('medicine')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'medicine'
                                ? 'bg-green-500 text-white shadow-sm shadow-green-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-green-50 border border-gray-200'
                            }`}
                          >
                            💊 药品保健
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('normal')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'normal'
                                ? 'bg-gray-600 text-white shadow-sm'
                                : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                            }`}
                          >
                            📦 普通商品
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('local-life')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'local-life'
                                ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-orange-50 border border-gray-200'
                            }`}
                          >
                            🏪 本地生活
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterMode('business-service')}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                              filterMode === 'business-service'
                                ? 'bg-teal-500 text-white shadow-sm shadow-teal-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-teal-50 border border-gray-200'
                            }`}
                          >
                            🏢 企业服务
                          </motion.button>
                        </div>
                      </div>
                    </div>

                    {/* 进货形式筛选 */}
                    <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-2 min-w-[56px]">
                          <span className="text-xs font-medium text-gray-600">进货形式</span>
                          {filterSupplyMethods.length > 0 && (
                            <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[10px] rounded-full font-medium">
                              {filterSupplyMethods.length}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5 flex-1">
                          {supplyMethods.map((method) => (
                            <motion.button
                              key={method}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => toggleSupplyMethod(method)}
                              className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
                                filterSupplyMethods.includes(method)
                                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-200'
                                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                              }`}
                            >
                              {method}
                            </motion.button>
                          ))}
                        </div>
                        {filterSupplyMethods.length > 0 && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterSupplyMethods([])}
                            className="px-2.5 py-1 text-[11px] bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-all font-medium border border-red-200"
                          >
                            <XCircle className="w-3 h-3 inline-block mr-0.5" />
                            清空
                          </motion.button>
                        )}
                      </div>
                    </div>

                    {/* 标签筛选 */}
                    <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-2 min-w-[56px]">
                          <span className="text-xs font-medium text-gray-600">标签筛选</span>
                          {filterTags.length > 0 && (
                            <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[10px] rounded-full font-medium">
                              {filterTags.length}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5 flex-1">
                          {allTags.map((tag) => (
                            <motion.button
                              key={tag}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => toggleTag(tag)}
                              className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
                                filterTags.includes(tag)
                                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm shadow-purple-200'
                                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                              }`}
                            >
                              {tag}
                            </motion.button>
                          ))}
                        </div>
                        {filterTags.length > 0 && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterTags([])}
                            className="px-2.5 py-1 text-[11px] bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-all font-medium border border-red-200"
                          >
                            <XCircle className="w-3 h-3 inline-block mr-0.5" />
                            清空
                          </motion.button>
                        )}
                      </div>
                    </div>

                    {/* 分类筛选 */}
                    <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-medium text-gray-600 min-w-[56px]">分类</span>
                        <div className="flex flex-wrap gap-1.5">
                          {categories.map((category) => (
                            <div key={category} className="relative group">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setFilterCategory(category === '全部' ? 'all' : category)}
                                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                                  filterCategory === (category === '全部' ? 'all' : category)
                                    ? 'bg-purple-500 text-white shadow-sm shadow-purple-200'
                                    : 'bg-gray-50 text-gray-700 hover:bg-purple-50 border border-gray-200'
                                }`}
                              >
                                {category}
                              </motion.button>
                              {category !== '全部' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteCategory(category);
                                  }}
                                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white border border-gray-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:border-red-200 hover:text-red-500 shadow-sm"
                                >
                                  <XIcon className="w-2.5 h-2.5" />
                                </button>
                              )}
                            </div>
                          ))}
                          
                          {/* 添加分类按钮/输入框 */}
                          {showAddCategory ? (
                            <div className="flex items-center gap-1 animate-in fade-in zoom-in duration-200">
                              <input
                                type="text"
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleAddCategory();
                                  if (e.key === 'Escape') setShowAddCategory(false);
                                }}
                                placeholder="输入分类名..."
                                className="w-24 px-2 py-1 text-xs border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                                autoFocus
                              />
                              <button
                                onClick={handleAddCategory}
                                className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  setShowAddCategory(false);
                                  setNewCategoryName("");
                                }}
                                className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                              >
                                <XIcon className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setShowAddCategory(true)}
                              className="px-2 py-1 rounded-md text-xs font-medium bg-white text-gray-500 hover:bg-purple-50 hover:text-purple-600 border border-dashed border-gray-300 hover:border-purple-300 transition-all flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3" />
                              添加
                            </motion.button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 搜索框与视图切换 - 移到最下方 */}
          <div className="p-4 bg-gradient-to-r from-purple-50/50 to-blue-50/50 border-t border-purple-100/50 px-[16px] py-[8px]">
            {/* 搜索框 + 智能推荐 + 排序 + 统计 - 单行布局 */}
            <div className="flex items-center gap-3">
              {/* 搜索框 */}
              <div className="relative group flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors z-10" />
                <input
                  type="text"
                  placeholder="✨ AI智能搜索产品、供应商、品类..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    setSearchFocused(true);
                    setShowSearchSuggestions(true);
                  }}
                  onBlur={() => {
                    setSearchFocused(false);
                    setTimeout(
                      () => setShowSearchSuggestions(false),
                      200,
                    );
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearchSubmit(searchQuery);
                    }
                  }}
                  className="w-full pl-11 pr-4 py-2.5 bg-white border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all text-sm placeholder-gray-400 shadow-sm"
                />

                {/* 搜索建议下拉框 */}
                <AnimatePresence>
                  {showSearchSuggestions && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-purple-100 overflow-hidden z-50 max-h-96 overflow-y-auto"
                    >
                      {/* 搜索建议 */}
                      {searchQuery.trim() && (
                        <div className="p-3">
                          <div className="text-xs font-semibold text-gray-500 mb-2 px-2">
                            搜索建议
                          </div>
                          {getSearchSuggestions().length > 0 ? (
                            <div className="space-y-1">
                              {getSearchSuggestions().map(
                                (suggestion, idx) => (
                                  <motion.div
                                    key={idx}
                                    whileHover={{
                                      scale: 1.02,
                                      backgroundColor:
                                        "#f3e8ff",
                                    }}
                                    className="p-2 rounded-lg cursor-pointer flex items-center gap-2 transition-all"
                                    onClick={() => {
                                      setSearchQuery(
                                        suggestion.text,
                                      );
                                      handleSearchSubmit(
                                        suggestion.text,
                                      );
                                    }}
                                  >
                                    <span className="text-base">
                                      {suggestion.icon}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                      <div className="text-sm font-medium text-gray-800 truncate">
                                        {suggestion.text}
                                      </div>
                                      {suggestion.subText && (
                                        <div className="text-xs text-gray-500">
                                          {
                                            suggestion.subText
                                          }
                                        </div>
                                      )}
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-gray-400" />
                                  </motion.div>
                                ),
                              )}
                            </div>
                          ) : (
                            <div className="text-sm text-gray-400 text-center py-4">
                              暂无匹配结果
                            </div>
                          )}
                        </div>
                      )}

                      {/* 搜索历史 */}
                      {!searchQuery.trim() &&
                        searchHistory.length > 0 && (
                          <div className="p-3 border-t border-gray-100">
                            <div className="flex items-center justify-between mb-2 px-2">
                              <div className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">
                                <History className="w-3.5 h-3.5" />
                                搜索历史
                              </div>
                              <button
                                onClick={() =>
                                  setSearchHistory([])
                                }
                                className="text-xs text-purple-600 hover:text-purple-700"
                              >
                                清空
                              </button>
                            </div>
                            <div className="space-y-1">
                              {searchHistory.map(
                                (keyword, idx) => (
                                  <motion.div
                                    key={idx}
                                    whileHover={{
                                      scale: 1.02,
                                      backgroundColor:
                                        "#f3e8ff",
                                    }}
                                    className="p-2 rounded-lg cursor-pointer flex items-center justify-between group"
                                  >
                                    <div
                                      className="flex-1 text-sm text-gray-700"
                                      onClick={() => {
                                        setSearchQuery(
                                          keyword,
                                        );
                                        handleSearchSubmit(
                                          keyword,
                                        );
                                      }}
                                    >
                                      {keyword}
                                    </div>
                                    <XIcon
                                      className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                      onClick={() =>
                                        removeSearchHistory(
                                          keyword,
                                        )
                                      }
                                    />
                                  </motion.div>
                                ),
                              )}
                            </div>
                          </div>
                        )}

                      {/* 热门搜索 */}
                      {!searchQuery.trim() && (
                        <div className="p-3 border-t border-gray-100">
                          <div className="text-xs font-semibold text-gray-500 mb-2 px-2 flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 text-orange-500" />
                            热门搜索
                          </div>
                          <div className="space-y-1">
                            {hotSearchKeywords.map(
                              (item, idx) => (
                                <motion.div
                                  key={idx}
                                  whileHover={{
                                    scale: 1.02,
                                    backgroundColor:
                                      "#fef3c7",
                                  }}
                                  className="p-2 rounded-lg cursor-pointer flex items-center justify-between group"
                                  onClick={() => {
                                    setSearchQuery(
                                      item.keyword,
                                    );
                                    handleSearchSubmit(
                                      item.keyword,
                                    );
                                  }}
                                >
                                  <div className="flex items-center gap-2 flex-1">
                                    <span
                                      className={`text-xs font-bold w-5 h-5 flex items-center justify-center rounded ${
                                        idx < 3
                                          ? "bg-gradient-to-br from-orange-400 to-red-500 text-white"
                                          : "bg-gray-200 text-gray-600"
                                      }`}
                                    >
                                      {idx + 1}
                                    </span>
                                    <span className="text-sm text-gray-800">
                                      {item.keyword}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-500">
                                      {item.count.toLocaleString()}
                                    </span>
                                    {item.trend ===
                                      "up" && (
                                      <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                                    )}
                                  </div>
                                </motion.div>
                              ),
                            )}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 排序选择器 */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2.5 bg-white border-2 border-purple-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer shadow-sm"
              >
                <option value="default">默认排序</option>
                <option value="price-asc">价格从低到高</option>
                <option value="price-desc">价格从高到低</option>
                <option value="sales-desc">销量最高</option>
                <option value="ai-score-desc">AI评分最高</option>
                <option value="profit-desc">利润率最高</option>
                <option value="conversion-desc">转化率最高</option>
              </select>

              {/* 统计信息 */}
              <div className="flex items-center gap-4 px-4 py-2.5 bg-white border-2 border-purple-200 rounded-xl shadow-sm">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">
                    共 {sortedProducts.length} 件商品
                  </span>
                </div>
                {selectedProducts.length > 0 && (
                  <>
                    <div className="w-px h-4 bg-gray-300" />
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">
                        已选 {selectedProducts.length} 件
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* 视图切换 */}
              <div className="flex gap-1 p-1 bg-white border-2 border-purple-200 rounded-xl shadow-sm">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "list"
                      ? "bg-purple-500 text-white shadow-sm"
                      : "text-gray-500 hover:bg-purple-50"
                  }`}
                >
                  <List className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "grid"
                      ? "bg-purple-500 text-white shadow-sm"
                      : "text-gray-500 hover:bg-purple-50"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </motion.button>
              </div>

              {/* 筛选展开/收起按钮 */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setIsFilterExpanded(!isFilterExpanded)
                }
                className="flex items-center gap-2 px-3 py-2.5 bg-white border-2 border-purple-200 rounded-xl text-sm text-gray-700 hover:bg-purple-50 transition-all shadow-sm"
              >
                <Filter className="w-4 h-4 text-purple-600" />
                <span className="font-medium">筛选</span>
                {isFilterExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </motion.button>
            </div>
          </div>

          {/* 产品列表 */}
          <div className="p-4">
            {viewMode === "list" ? (
              <div className="space-y-3">
                {sortedProducts.map((product, index) => (
                  <ProductCardForSelection
                    key={product.id}
                    index={index}
                    product={product}
                    isSelected={selectedProducts.includes(product.id)}
                    isExpanded={expandedProducts.includes(product.id)}
                    onToggleSelect={() => toggleProductSelection(product.id)}
                    onToggleExpand={() => {
                      setExpandedProducts(prev => 
                        prev.includes(product.id) 
                          ? prev.filter(id => id !== product.id) 
                          : [...prev, product.id]
                      );
                    }}
                    onSelectProduct={() => toggleProductSelection(product.id)}
                    onViewDetails={() => handleViewDetails(product)}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {sortedProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-xl p-4 shadow-md border border-gray-200 cursor-pointer"
                    onClick={() => handleViewDetails(product)}
                  >
                    <div className="relative mb-3">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                          <ImageIcon className="w-12 h-12 text-gray-300" />
                        </div>
                      )}
                      <div className="absolute top-2 right-2">
                        <input
                          type="checkbox"
                          checked={selectedProducts.includes(
                            product.id,
                          )}
                          onChange={(e) => {
                            e.stopPropagation();
                            toggleProductSelection(
                              product.id,
                            );
                          }}
                          className="w-5 h-5 text-purple-600 border-2 border-white rounded focus:ring-2 focus:ring-purple-500 cursor-pointer"
                        />
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="mb-2 flex items-center gap-2 text-xs">
                      <span className="rounded-full bg-gray-100 px-2 py-1 font-medium text-gray-600">
                        {getSupplyLifecycleLabel(getLifecycleStatus(product))}
                      </span>
                      {getSelectedOfferId(product) && (
                        <span className="text-gray-400">已锁定供货报价</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-lg font-bold text-purple-600">
                          ¥{product.price}
                        </span>
                        <span className="text-xs text-gray-400 line-through ml-2">
                          ¥{product.marketPrice}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-md">
                        <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                        <span className="text-xs font-medium text-green-600">
                          {product.profitMargin.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                      <Users className="w-3.5 h-3.5" />
                      <span>
                        {product.monthlySales.toLocaleString()}{" "}
                        月销
                      </span>
                      <span className="text-gray-300">|</span>
                      <span>
                        {product.shareCount.toLocaleString()}{" "}
                        分享
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShelveProduct(product.id);
                        }}
                        disabled={shelvedProducts.includes(
                          product.id,
                        )}
                        className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          shelvedProducts.includes(
                            product.id,
                          )
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-md"
                        }`}
                      >
                        {shelvedProducts.includes(
                          product.id,
                        )
                          ? "已上架"
                          : "上架"}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCampaignSetup(product);
                        }}
                        className="px-3 py-2 rounded-lg text-xs font-medium bg-purple-500 text-white hover:shadow-md transition-all"
                      >
                        <Zap className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {sortedProducts.length === 0 && (
              <div className="text-center py-16">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">暂无符合条件的商品</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 批量AI优化弹窗 */}
      {showBatchOptimization && (
        <BatchAIOptimization
          selectedProductIds={selectedProducts}
          products={selectionProducts}
          onClose={() => setShowBatchOptimization(false)}
        />
      )}

      {/* 产品详情弹窗 */}
      {showProductDetail && selectedProduct && (
        <ProductDetailDialog
          product={selectedProduct}
          onClose={() => {
            setShowProductDetail(false);
            setSelectedProduct(null);
          }}
          onShelve={handleShelveProduct}
          onCampaignSetup={handleCampaignSetup}
          isShelved={shelvedProducts.includes(selectedProduct.id)}
        />
      )}
    </div>
  );
}
