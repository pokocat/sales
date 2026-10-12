import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Package,
  Warehouse,
  TrendingUp,
  AlertCircle,
  Search,
  Box,
  Zap,
  Clock,
  Tag,
  Truck,
  ShoppingCart,
  Sparkles,
  ChevronDown,
  Filter,
  Calendar,
  DollarSign,
  Activity,
  MapPin,
  ArrowUpDown,
  Layers,
  Grid,
  Store,
  CreditCard,
  Info,
  X,
  HelpCircle,
  ShoppingBag,
  Building2,
  Gauge,
} from "lucide-react";
import { ReplenishDialog } from "./warehouse/ReplenishDialog";
import { PickupDialog } from "./warehouse/PickupDialog";
import { BusinessRuleNote } from "./BusinessRuleNote";
import { toast } from "sonner";

interface PlatformPickupOrder {
  id: string;
  productId: string;
  productName: string;
  productImage?: string;
  sku?: string;
  quantity: number;
  status: string;
}

interface MiniAgentWarehouseProps {
  onBack: () => void;
  /** 身份：platform=平台总视角（双层货权/仓储费/倒逼台账），agent=渠道商只看自己的 */
  role?: "agent" | "supplier" | "platform";
  platformPickupOrders?: PlatformPickupOrder[];
  initialPickupOrderId?: string | null;
  inventoryAdjustments?: Record<string, number>;
  onPlatformOrderPickupCompleted?: (result: { orderId: string; quantity: number; targetSubChannelId?: string; targetSubChannelName?: string; productName: string }) => void;
}

// 云仓商品数据结构（完全按照文档要求）
interface CloudProduct {
  id: string;
  name: string;
  image: string;
  sku: string;
  category: string;
  project: string;
  type: 'physical' | 'virtual' | 'knowledge';
  
  // 价格信息
  marketPrice: number;
  sourceOriginalPrice: number;
  distributionPrice: number;
  
  // 货源信息
  sourceMode: 'self' | 'dropship';
  sourceName: string;
  supplyMethod: string;
  productType: string;
  
  // 库存信息
  stock: number;
  warehouses: Array<{
    id: string;
    name: string;
    stock: number;
  }>;
  
  // 🆕 云仓专属字段
  pendingPickup: number;
  stockAge: number;
  lastReplenish: string;
  capitalOccupied: number;
  stockHealthStatus: 'sufficient' | 'warning' | 'out_of_stock' | 'overstocked';
  turnoverSpeed: 'fast' | 'normal' | 'slow' | 'stagnant';
  turnoverRate: number;
  expiryDays?: number;
  batchManaged: boolean;
  inventoryBatches?: Array<{
    id: string;
    name: string;
    stock: number;
    lockedStock: number;
    warehouseStocks: Array<{ id: string; name: string; stock: number }>;
    receivedDate: string;
    productionDate?: string;
    expiryDate?: string;
  }>;
  
  // 标签
  tags: string[];
  purchaseTime: string;
  expiryDate?: string;
}

// 流转记录数据结构
interface FlowRecord {
  id: string;
  timestamp: string;
  productName: string;
  productImage: string;
  type: '补货入库' | '提货出库' | '调拨' | '退货';
  quantity: number;
  target: string;
  status: '待发货' | '已发货' | '已签收' | '已退货' | '备货中' | '已兑换';
  trackingNumber?: string;
}

export function MiniAgentWarehouse({
  onBack,
  role = "agent",
  platformPickupOrders = [],
  initialPickupOrderId,
  inventoryAdjustments = {},
  onPlatformOrderPickupCompleted,
}: MiniAgentWarehouseProps) {
  // UI模式切换：true = AI模式（暗色）false = 普通模式（亮色）
  const [isAI, setIsAI] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("ai");
  const [isBatchMode, setIsBatchMode] = useState(false);
  
  // 筛选状态
  const [warehouseType, setWarehouseType] = useState<"all" | "cloud" | "physical" | "physical_all">("all");
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [selectedProject, setSelectedProject] = useState("全部项目");
  const [selectedHealthStatus, setSelectedHealthStatus] = useState<"all" | "sufficient" | "warning" | "out_of_stock" | "overstocked">("all");
  const [selectedTurnoverSpeed, setSelectedTurnoverSpeed] = useState<"all" | "fast" | "normal" | "slow" | "stagnant">("all");
  const [selectedExpiryStatus, setSelectedExpiryStatus] = useState<"all" | "safe" | "expiring" | "expired">("all");
  const [selectedCapitalRange, setSelectedCapitalRange] = useState("全部金额");
  
  // 新增：进货采购筛选项状态
  const [selectedSources, setSelectedSources] = useState<string[]>(["all"]);
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(["all"]);
  const [selectedSupplyMethods, setSelectedSupplyMethods] = useState<string[]>(["all"]);
  const [selectedOfficialChannels, setSelectedOfficialChannels] = useState<string[]>([]);
  const [selectedSettlementMethod, setSelectedSettlementMethod] = useState<string>("全部");
  const [selectedTags, setSelectedTags] = useState<string[]>(["全部"]);
  const [showHelp, setShowHelp] = useState(false);
  
  // 新增：展开商品详情状态
  const [expandedProducts, setExpandedProducts] = useState<Set<string>>(new Set());
  
  // 弹窗状态
  const [replenishDialogOpen, setReplenishDialogOpen] = useState(false);
  const [pickupDialogOpen, setPickupDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CloudProduct | null>(null);

  // Mock 数据 - 云仓商品列表
  const [cloudProducts, setCloudProducts] = useState<CloudProduct[]>([
    {
      id: "CP001",
      name: "补水保湿紧致面膜",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
      sku: "SKU20240001",
      category: "美妆护肤",
      project: "美妆项目",
      type: "physical",
      marketPrice: 128,
      sourceOriginalPrice: 65,
      distributionPrice: 80,
      sourceMode: "self",
      sourceName: "平台自营",
      supplyMethod: "云仓批发",
      productType: "普通商品",
      stock: 50,
      warehouses: [
        { id: "w1", name: "华东1号仓", stock: 10 },
        { id: "w2", name: "华南2号仓", stock: 10 },
        { id: "cloud", name: "云仓", stock: 30 }
      ],
      pendingPickup: 8,
      stockAge: 15,
      lastReplenish: "2024-03-20",
      capitalOccupied: 3250,
      stockHealthStatus: "warning",
      turnoverSpeed: "normal",
      turnoverRate: 85,
      expiryDays: 730,
      batchManaged: true,
      tags: ["复购品", "热卖"],
      purchaseTime: "2024-01-15",
      expiryDate: "2026-10-11"
      ,
      inventoryBatches: [
        {
          id: "CP001-B01",
          name: "批次 20240115-A",
          stock: 30,
          lockedStock: 5,
          warehouseStocks: [{ id: "cloud", name: "云仓", stock: 20 }, { id: "w1", name: "华东1号仓", stock: 10 }],
          receivedDate: "2026-07-15",
          productionDate: "2026-06-12",
          expiryDate: "2028-06-11",
        },
        {
          id: "CP001-B02",
          name: "批次 20240820-B",
          stock: 20,
          lockedStock: 3,
          warehouseStocks: [{ id: "cloud", name: "云仓", stock: 10 }, { id: "w2", name: "华南2号仓", stock: 10 }],
          receivedDate: "2026-08-20",
          productionDate: "2026-07-20",
          expiryDate: "2028-07-19",
        },
      ],
    },
    {
      id: "CP002",
      name: "高级渠道激活码",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
      sku: "SKU20240002",
      category: "数字资产",
      project: "知识付费",
      type: "virtual",
      marketPrice: 9999,
      sourceOriginalPrice: 5000,
      distributionPrice: 6500,
      sourceMode: "self",
      sourceName: "平台自营",
      supplyMethod: "虚拟商品",
      productType: "虚拟商品",
      stock: 120,
      warehouses: [
        { id: "cloud", name: "云仓", stock: 120 }
      ],
      pendingPickup: 5,
      stockAge: 3,
      lastReplenish: "2024-04-01",
      capitalOccupied: 600000,
      stockHealthStatus: "sufficient",
      turnoverSpeed: "fast",
      turnoverRate: 95,
      batchManaged: false,
      tags: ["门槛", "利润品"],
      purchaseTime: "2024-04-01",
      inventoryBatches: [
        {
          id: "CP002-B01",
          name: "批次 20240401",
          stock: 120,
          lockedStock: 5,
          warehouseStocks: [{ id: "cloud", name: "云仓", stock: 120 }],
          receivedDate: "2026-04-01",
        },
      ],
    },
    {
      id: "CP003",
      name: "智能手环 Pro 黑色",
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400",
      sku: "SKU20240003",
      category: "数码3C",
      project: "零食项目",
      type: "physical",
      marketPrice: 299,
      sourceOriginalPrice: 180,
      distributionPrice: 220,
      sourceMode: "dropship",
      sourceName: "深圳供应商",
      supplyMethod: "一件代发",
      productType: "跨境电商",
      stock: 15,
      warehouses: [
        { id: "cloud", name: "云仓", stock: 15 }
      ],
      pendingPickup: 2,
      stockAge: 45,
      lastReplenish: "2024-02-15",
      capitalOccupied: 2700,
      stockHealthStatus: "out_of_stock",
      turnoverSpeed: "slow",
      turnoverRate: 55,
      expiryDays: 365,
      batchManaged: true,
      tags: ["引流品"],
      purchaseTime: "2024-02-15",
      expiryDate: "2025-04-06"
      ,
      inventoryBatches: [
        {
          id: "CP003-B01",
          name: "批次 20240215",
          stock: 15,
          lockedStock: 2,
          warehouseStocks: [{ id: "cloud", name: "云仓", stock: 15 }],
          receivedDate: "2026-02-15",
          productionDate: "2025-04-08",
          expiryDate: "2026-04-06",
        },
      ],
    },
    {
      id: "CP004",
      name: "时尚运动背包",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      sku: "SKU20240004",
      category: "箱包配饰",
      project: "零食项目",
      type: "physical",
      marketPrice: 159,
      sourceOriginalPrice: 80,
      distributionPrice: 99,
      sourceMode: "self",
      sourceName: "平台自营",
      supplyMethod: "云仓批发",
      productType: "普通商品",
      stock: 350,
      warehouses: [
        { id: "w1", name: "华东1号仓", stock: 150 },
        { id: "cloud", name: "云仓", stock: 200 }
      ],
      pendingPickup: 10,
      stockAge: 85,
      lastReplenish: "2024-01-10",
      capitalOccupied: 28000,
      stockHealthStatus: "overstocked",
      turnoverSpeed: "stagnant",
      turnoverRate: 25,
      expiryDays: 540,
      batchManaged: false,
      tags: ["库存积压"],
      purchaseTime: "2024-01-10",
      expiryDate: "2025-09-28"
      ,
      inventoryBatches: [
        {
          id: "CP004-B01",
          name: "批次 20240110-A",
          stock: 200,
          lockedStock: 6,
          warehouseStocks: [{ id: "cloud", name: "云仓", stock: 200 }],
          receivedDate: "2026-01-10",
        },
        {
          id: "CP004-B02",
          name: "批次 20240318-B",
          stock: 150,
          lockedStock: 4,
          warehouseStocks: [{ id: "w1", name: "华东1号仓", stock: 150 }],
          receivedDate: "2026-03-18",
        },
      ],
    }
  ]);

  useEffect(() => {
    if (!initialPickupOrderId) return;
    const order = platformPickupOrders.find((item) => item.id === initialPickupOrderId);
    if (!order) return;
    let matchingProduct = cloudProducts.find((item) => item.name === order.productName);
    if (!matchingProduct) {
      const openQuantity = platformPickupOrders
        .filter((item) => item.productName === order.productName && item.status === "待渠道提货")
        .reduce((total, item) => total + item.quantity, 0);
      matchingProduct = {
        id: order.productId,
        name: order.productName,
        image: order.productImage || "",
        sku: order.sku || order.productId,
        category: "平台订单商品",
        project: "平台订单",
        type: "physical",
        marketPrice: 0,
        sourceOriginalPrice: 0,
        distributionPrice: 0,
        sourceMode: "self",
        sourceName: "平台库存",
        supplyMethod: "平台采购入库",
        productType: "普通商品",
        stock: openQuantity,
        warehouses: [{ id: "cloud", name: "平台云仓", stock: openQuantity }],
        pendingPickup: openQuantity,
        stockAge: 0,
        lastReplenish: "平台订单入库",
        capitalOccupied: 0,
        stockHealthStatus: "sufficient",
        turnoverSpeed: "normal",
        turnoverRate: 0,
        batchManaged: false,
        tags: ["平台订单"],
        purchaseTime: "-",
      };
      setCloudProducts((current) => current.some((item) => item.name === order.productName) ? current : [matchingProduct!, ...current]);
    }
    setSelectedProduct(matchingProduct);
    setPickupDialogOpen(true);
  }, [initialPickupOrderId]);

  useEffect(() => {
    const adjustments = Object.entries(inventoryAdjustments);
    if (!adjustments.length) return;
    setCloudProducts((products) => products.map((product) => {
      const delta = inventoryAdjustments[product.name] || inventoryAdjustments[product.id] || 0;
      return delta ? { ...product, stock: product.stock + delta } : product;
    }));
  }, [inventoryAdjustments]);

  // Mock 数据 - AI补货建议列表
  const suggestionProducts = cloudProducts.filter(p => 
    p.stockHealthStatus === 'warning' || p.stockHealthStatus === 'out_of_stock'
  );

  // Mock 数据 - 流转记录
  const flowRecords: FlowRecord[] = [
    {
      id: "F001",
      timestamp: "2024-11-20 14:30",
      productName: "补水保湿紧致面膜",
      productImage: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
      type: "提货出库",
      quantity: 50,
      target: "下级渠道商: 张小丽",
      status: "已发货",
    },
    {
      id: "F002",
      timestamp: "2024-11-19 09:15",
      productName: "高级渠道激活码",
      productImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
      type: "提货出库",
      quantity: 10,
      target: "自用提卡",
      status: "已兑换",
    },
    {
      id: "F003",
      timestamp: "2024-11-18 16:45",
      productName: "时尚运动背包",
      productImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      type: "提货出库",
      quantity: 120,
      target: "线下门店提货",
      status: "备货中",
    },
    {
      id: "F004",
      timestamp: "2024-11-15 10:20",
      productName: "智能手环 Pro 黑色",
      productImage: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400",
      type: "补货入库",
      quantity: 100,
      target: "平台自营",
      status: "已签收",
    }
  ];

  // 统计数据
  const stats = {
    totalStock: cloudProducts.reduce((sum, p) => sum + p.stock, 0),
    pendingPickup: cloudProducts.reduce((sum, p) => sum + p.pendingPickup, 0),
    warningCount: cloudProducts.filter(p => p.stockHealthStatus === 'warning' || p.stockHealthStatus === 'out_of_stock').length,
    // 规则⑧：倒逼台账 —— stockAge>=30天 或 临期(<=90天) 视为即将触发倒逼
  };

  const warehouseOverview = (() => {
    const cloudStock = cloudProducts.reduce((sum, product) => sum + (product.warehouses.find((warehouse) => warehouse.id === "cloud")?.stock ?? 0), 0);
    const physicalStock = cloudProducts.reduce((sum, product) => sum + product.warehouses.filter((warehouse) => warehouse.id !== "cloud").reduce((warehouseSum, warehouse) => warehouseSum + warehouse.stock, 0), 0);
    const cloudPending = cloudProducts.reduce((sum, product) => {
      const cloudQuantity = product.warehouses.find((warehouse) => warehouse.id === "cloud")?.stock ?? 0;
      return sum + Math.min(product.pendingPickup, cloudQuantity);
    }, 0);

    if (warehouseType === "cloud") {
      return { stockLabel: "云仓库存", stock: cloudStock, pendingLabel: "待提货", pending: cloudPending };
    }
    if (warehouseType === "physical") {
      return { stockLabel: "实体仓库存", stock: physicalStock, pendingLabel: "待调拨", pending: Math.max(0, stats.pendingPickup - cloudPending) };
    }
    return { stockLabel: "总库存", stock: stats.totalStock, pendingLabel: "待提货", pending: stats.pendingPickup };
  })();

  // 新增：从进货采购同步的筛选选项数据定义
  const sources = [
    { id: "all", name: "全部货源" },
    { id: "platform", name: "平台供应商" },
    { id: "self-operated", name: "自营上架" },
    { id: "third-party", name: "第三方商城" },
  ];

  const supplyMethods = [
    { id: "all", name: "全部", tag: null },
    { id: "dropship", name: "一件代发", tag: "推荐" },
    { id: "presale", name: "预采购", tag: null },
    { id: "presale_official", name: "预采购+官方代销", tag: "推荐" },
    { id: "exclusive", name: "独家授权", tag: "独家" },
    { id: "oem", name: "OEM贴牌", tag: "OEM" },
    { id: "cps", name: "纯CPS", tag: "热门" },
    { id: "virtual", name: "虚拟商品", tag: null },
    { id: "overseas", name: "海外直邮", tag: null },
    { id: "service", name: "服务交付", tag: null },
  ];

  const officialChannels = [
    { 
      id: "wechat_video", 
      name: "视频号", 
      count: 125, 
      brandColor: "#07C160", 
      shortName: "视"
    },
    { 
      id: "douyin", 
      name: "抖音小店", 
      count: 98, 
      brandColor: "#000000", 
      shortName: "抖"
    },
    { 
      id: "pinduoduo", 
      name: "拼多多", 
      count: 156, 
      brandColor: "#E02E24", 
      shortName: "拼"
    },
    { 
      id: "taobao", 
      name: "淘宝", 
      count: 234, 
      brandColor: "#FF6A00", 
      shortName: "淘"
    },
    { 
      id: "xiaohongshu", 
      name: "小红书", 
      count: 89, 
      brandColor: "#FF2442", 
      shortName: "红"
    },
    { 
      id: "platform_miniapp", 
      name: "平台小程序", 
      count: 312, 
      brandColor: "#CCFF00", 
      shortName: "平"
    },
  ];

  const settlementMethods = ["全部", "直接收款", "官方代收", "平台代收"];

  const allTags = ["全部", "爆款", "利润品", "引流品", "复购品", "门槛", "赠品", "季节性"];

  const productTypes = [
    { id: "all", name: "全部" },
    { id: "cross-border", name: "跨境电商" },
    { id: "cps", name: "CPS分销" },
    { id: "knowledge", name: "知识付费" },
    { id: "medicine", name: "药品保健" },
    { id: "normal", name: "普通商品" },
    { id: "local-life", name: "本地生活" },
    { id: "business-service", name: "企业服务" },
  ];

  const categories = [
    { id: "all", name: "全部" },
    { id: "美妆护肤", name: "美妆护肤" },
    { id: "健康营养", name: "健康营养" },
    { id: "数字资产", name: "数字资产" },
    { id: "数码3C", name: "数码3C" },
    { id: "箱包配饰", name: "箱包配饰" },
  ];

  // 多选辅助函数
  const toggleSelection = (current: string[], value: string, allValue: string) => {
    if (value === allValue) return [allValue];
    const filtered = current.filter((v) => v !== allValue);
    if (filtered.includes(value)) {
      const newSelection = filtered.filter((v) => v !== value);
      return newSelection.length === 0 ? [allValue] : newSelection;
    }
    return [...filtered, value];
  };

  // 确定当前有效的仓库ID（用于卡片样式判断）
  const effectiveWhId = warehouseType === "all" ? "all" : 
                        warehouseType === "physical_all" ? "physical_all" :
                        warehouseType === "cloud" ? "cloud" : 
                        "physical_warehouse_1"; // 单个实体仓默认ID

  // 筛选逻辑
  const filteredProducts = cloudProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "全部" || product.category === selectedCategory;
    const matchesProject = selectedProject === "全部项目" || product.project === selectedProject;
    const matchesHealth = selectedHealthStatus === "all" || product.stockHealthStatus === selectedHealthStatus;
    const matchesTurnover = selectedTurnoverSpeed === "all" || product.turnoverSpeed === selectedTurnoverSpeed;
    
    let matchesExpiry = true;
    if (selectedExpiryStatus !== "all" && product.expiryDays) {
      if (selectedExpiryStatus === "safe") matchesExpiry = product.expiryDays > 180;
      else if (selectedExpiryStatus === "expiring") matchesExpiry = product.expiryDays >= 90 && product.expiryDays <= 180;
      else if (selectedExpiryStatus === "expired") matchesExpiry = product.expiryDays < 90;
    }
    
    return matchesSearch && matchesCategory && matchesProject && matchesHealth && matchesTurnover && matchesExpiry;
  });

  // 获取库存健康度颜色
  const getHealthStatusColor = (status: string) => {
    switch (status) {
      case "sufficient": return "bg-green-500";
      case "warning": return "bg-amber-500";
      case "out_of_stock": return "bg-red-500";
      case "overstocked": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  const getHealthStatusText = (status: string) => {
    switch (status) {
      case "sufficient": return "库存充足";
      case "warning": return "预警";
      case "out_of_stock": return "缺货";
      case "overstocked": return "库存积压";
      default: return status;
    }
  };

  const getTurnoverSpeedColor = (speed: string) => {
    switch (speed) {
      case "fast": return "text-green-600";
      case "normal": return "text-blue-600";
      case "slow": return "text-orange-600";
      case "stagnant": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getTurnoverSpeedText = (speed: string) => {
    switch (speed) {
      case "fast": return "周转快";
      case "normal": return "正常";
      case "slow": return "缓慢";
      case "stagnant": return "滞销";
      default: return speed;
    }
  };

  const getExpiryColor = (days?: number) => {
    if (!days) return "text-gray-500";
    if (days > 180) return "text-green-600";
    if (days >= 90) return "text-orange-600";
    return "text-red-600";
  };

  const handleReplenish = (product: CloudProduct) => {
    setSelectedProduct(product);
    setReplenishDialogOpen(true);
  };

  const handlePickup = (product: CloudProduct) => {
    setSelectedProduct(product);
    setPickupDialogOpen(true);
  };

  const handlePickupCompleted = ({ productId, quantity, selectedAgent, selectedAgentName, sourceOrderId }: { productId: string; quantity: number; selectedAgent?: string; selectedAgentName?: string; sourceOrderId?: string }) => {
    const linkedOrder = platformPickupOrders.find((order) => order.id === sourceOrderId && order.status === "待渠道提货");
    if (linkedOrder) {
      onPlatformOrderPickupCompleted?.({ orderId: linkedOrder.id, quantity, targetSubChannelId: selectedAgent, targetSubChannelName: selectedAgentName, productName: linkedOrder.productName });
    }
    setCloudProducts((products) =>
      products.map((product) => {
        if (product.id !== productId && product.name !== selectedProduct?.name) {
          return product;
        }
        const cloudWarehouse = product.warehouses.find((warehouse) => warehouse.id === "cloud");
        return {
          ...product,
          pendingPickup: Math.max(0, product.pendingPickup - quantity),
          warehouses: product.warehouses.map((warehouse) =>
            warehouse.id === "cloud"
              ? { ...warehouse, stock: Math.max(0, warehouse.stock - quantity) }
              : warehouse,
          ),
          stock: Math.max(0, product.stock - quantity),
          inventoryBatches: product.inventoryBatches?.map((batch) => ({
            ...batch,
            lockedStock: Math.max(0, batch.lockedStock - quantity),
            warehouseStocks: batch.warehouseStocks.map((warehouse) =>
              warehouse.id === "cloud"
                ? { ...warehouse, stock: Math.max(0, warehouse.stock - quantity) }
                : warehouse,
            ),
          })),
          lastReplenish: cloudWarehouse?.name || product.lastReplenish,
        };
      }),
    );
    toast.success(`已完成提货 ${quantity} 件`);
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* 📐 顶部导航区 - 与进货采购页面UI设计风格一致 */}
      <div className="bg-[#CCFF00] px-4 pt-4 pb-8 rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="text-[13px] font-black text-gray-950">库存管理</h2>
              <p className="text-[9px] font-medium text-gray-700">云仓 · 实体仓</p>
            </div>
            <BusinessRuleNote title="库存管理" children={[
              "库存管理统一查看平台云仓和实体仓，分别记录实物所在仓库、货权归属、可用量、锁定量和出入库流水。",
              "只有已入云仓且归渠道所有的货，才可以由该货权渠道为旗下渠道发起“提货”。实体仓货物按普通出库/发货处理。",
              "只有商品配置了批次管理，才在入库验收或出库执行时选择批次、效期和溯源码。",
            ]} />
          </div>
          {/* Row 1: 返回按钮 + 标题 + 浮动按钮 */}
          <div className="relative mb-2">
            {/* 仓库类型切换器 */}
            <div className="flex bg-black/10 p-1 rounded-[14px] relative">
              {[
                { id: "all", label: "总仓" },
                { id: "cloud", label: "云仓" },
                { id: "physical", label: "实体仓" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setWarehouseType(tab.id as any)}
                  className={`flex-1 py-2 rounded-[10px] text-[12px] font-black transition-all relative z-10 flex items-center justify-center gap-1.5 ${
                    warehouseType === tab.id
                      ? "bg-black text-[#CCFF00] shadow-sm"
                      : "text-black/40 hover:text-black/60"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            
          </div>

          {/* Row 2: 数据卡片 */}
          <div className="flex items-center gap-3">
            {/* 左卡片：总库存 */}
            <div className="flex-1 flex flex-col px-4 py-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">
                {warehouseOverview.stockLabel}
              </span>
              <span className="text-[20px] font-black font-mono leading-none text-black">
                {warehouseOverview.stock.toLocaleString()}
              </span>
            </div>

            {/* 右卡片：待提货 */}
            <div className="flex-1 flex flex-col px-4 py-3 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[11px] font-bold mb-1 text-gray-600">
                {warehouseOverview.pendingLabel}
              </span>
              <span className="text-[20px] font-black font-mono leading-none text-black">
                {warehouseOverview.pending.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Row 3: Search & Filter Bar - 与进货采购统一 */}
          <div className="bg-black/10 p-2 rounded-[14px] flex items-center gap-2">
            {/* Search Input Area */}
            <div className="flex-1 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-[12px]">
              <Search className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索商品名称/编号..."
                className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
            </div>

            {/* Sort Dropdown - Icon Only */}
            <div className="relative bg-white rounded-[8px] h-7 w-7 flex items-center justify-center shadow-sm">
              <ArrowUpDown className="w-2.5 h-2.5 text-gray-600 pointer-events-none absolute" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-transparent w-full h-full opacity-0 cursor-pointer focus:outline-none text-[10px]"
                title="排序方式"
              >
                <option value="ai">智能排序</option>
                <option value="stock">库存优先</option>
                <option value="sales">流转优先</option>
                <option value="time">临期优先</option>
              </select>
            </div>

            {/* Batch Mode Button */}
            <button
              onClick={() => setIsBatchMode(!isBatchMode)}
              className={`h-7 px-2.5 rounded-[8px] text-[9px] font-bold transition-all whitespace-nowrap shadow-sm ${
                isBatchMode
                  ? "bg-black text-[#CCFF00]"
                  : "bg-white text-gray-700 hover:text-black"
              }`}
            >
              {isBatchMode ? "完成" : "批量"}
            </button>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`h-7 w-7 rounded-[8px] transition-all flex items-center justify-center shadow-sm ${
                showFilters
                  ? "bg-white text-gray-700"
                  : "bg-black text-[#CCFF00] hover:bg-gray-800"
              }`}
            >
              <Filter className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {/* Tab 1: 库存总览 */}
          {
            <motion.div
              key="inventory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pb-6"
            >
              {/* Advanced Filters */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="px-4 pt-2 pb-4"
                  >
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 space-y-4">
                    {/* 商品分类 */}
                    <div>
                      <label className="text-[10px] font-bold text-gray-500 mb-2 block">商品分类</label>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {["全部", "美妆护肤", "健康营养", "数字资产", "数码3C", "箱包配饰"].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              selectedCategory === cat
                                ? "bg-black text-[#CCFF00]"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 库存健康度 */}
                    <div>
                      <label className="text-[10px] font-bold text-gray-500 mb-2 block">库存健康度</label>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {[
                          { id: "all", label: "全部" },
                          { id: "sufficient", label: "库存充足" },
                          { id: "warning", label: "预警" },
                          { id: "out_of_stock", label: "缺货" },
                          { id: "overstocked", label: "库存积压" },
                        ].map((status) => (
                          <button
                            key={status.id}
                            onClick={() => setSelectedHealthStatus(status.id as any)}
                            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              selectedHealthStatus === status.id
                                ? "bg-black text-[#CCFF00]"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {status.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 周转速度 */}
                    <div>
                      <label className="text-[10px] font-bold text-gray-500 mb-2 block">周转速度</label>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {[
                          { id: "all", label: "全部" },
                          { id: "fast", label: "周转快" },
                          { id: "normal", label: "正常" },
                          { id: "slow", label: "缓慢" },
                          { id: "stagnant", label: "滞销" },
                        ].map((speed) => (
                          <button
                            key={speed.id}
                            onClick={() => setSelectedTurnoverSpeed(speed.id as any)}
                            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              selectedTurnoverSpeed === speed.id
                                ? "bg-black text-[#CCFF00]"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {speed.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 临期状态 */}
                    <div>
                      <label className="text-[10px] font-bold text-gray-500 mb-2 block">临期状态（实物商品）</label>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {[
                          { id: "all", label: "全部" },
                          { id: "safe", label: "安全期" },
                          { id: "expiring", label: "临期" },
                          { id: "expired", label: "已过期" },
                        ].map((expiry) => (
                          <button
                            key={expiry.id}
                            onClick={() => setSelectedExpiryStatus(expiry.id as any)}
                            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              selectedExpiryStatus === expiry.id
                                ? "bg-black text-[#CCFF00]"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {expiry.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 分隔线 */}
                    <div className="border-t border-gray-200 pt-3">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xs font-black text-black flex items-center gap-1.5">
                          <Filter className="w-4 h-4" />
                          更多筛选条件
                        </h3>
                        <button
                          onClick={() => setShowHelp(true)}
                          className="w-7 h-7 rounded-full bg-gray-100 hover:bg-black hover:text-[#CCFF00] flex items-center justify-center transition-all group border border-gray-200 hover:border-black"
                        >
                          <HelpCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* 货源来源 */}
                    <div>
                      <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                        <Layers className="w-3 h-3" />
                        货源来源
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {sources.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => setSelectedSources(toggleSelection(selectedSources, s.id, "all"))}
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
                            onClick={() => setSelectedProductTypes(toggleSelection(selectedProductTypes, type.id, "all"))}
                            className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                              selectedProductTypes.includes(type.id)
                                ? "bg-black text-white border-black"
                                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            {type.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 进货形式 */}
                    <div>
                      <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                        <Grid className="w-3 h-3" />
                        进货形式
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {supplyMethods.map((method) => (
                          <button
                            key={method.id}
                            onClick={() => setSelectedSupplyMethods(toggleSelection(selectedSupplyMethods, method.id, "all"))}
                            className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all relative ${
                              selectedSupplyMethods.includes(method.id)
                                ? "bg-black text-white border-black"
                                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            {method.name}
                            {method.tag && (
                              <span className="ml-1 text-[8px] px-1 py-0.5 rounded bg-[#CCFF00] text-black">
                                {method.tag}
                              </span>
                            )}
                          </button>
                        ))}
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
                          const isSelected = selectedOfficialChannels.includes(channel.id);
                          return (
                            <button
                              key={channel.id}
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedOfficialChannels(prev => prev.filter(id => id !== channel.id));
                                } else {
                                  setSelectedOfficialChannels(prev => [...prev, channel.id]);
                                }
                              }}
                              className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all flex items-center gap-1.5 ${
                                isSelected
                                  ? "bg-black text-white border-black"
                                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                              }`}
                            >
                              <div 
                                className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black text-white"
                                style={{ 
                                  backgroundColor: channel.brandColor,
                                  opacity: isSelected ? 1 : 0.8
                                }}
                              >
                                {channel.shortName}
                              </div>
                              {channel.name}
                              <span className="text-[8px] opacity-60">({channel.count})</span>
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

                    {/* 商品标签 */}
                    <div>
                      <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        商品标签
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {allTags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setSelectedTags(toggleSelection(selectedTags, tag, "全部"))}
                            className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border transition-all ${
                              selectedTags.includes(tag)
                                ? "bg-black text-white border-black"
                                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 分类标签 */}
                    <div>
                      <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                        <ShoppingBag className="w-3 h-3" />
                        分类标签
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {categories.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setSelectedCategory(c.name)}
                            className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                              selectedCategory === c.name
                                ? "bg-black text-white border-black"
                                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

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
                            <h3 className="font-black text-base">筛选项使用指南</h3>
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
                              <h4 className="font-black text-xs text-black uppercase">货源来源</h4>
                            </div>
                            <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                              <li><span className="font-bold text-black">• 平台供应商：</span>平台官方筛选的优质供应商产品</li>
                              <li><span className="font-bold text-black">• 自营上架：</span>平台自营或独家经销的商品</li>
                              <li><span className="font-bold text-black">• 第三方商城：</span>对接第三方平台的商品</li>
                            </ul>
                          </div>
                          
                          {/* 进货形式 */}
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center gap-2 mb-2">
                              <Grid className="w-4 h-4 text-black" />
                              <h4 className="font-black text-xs text-black uppercase">进货形式</h4>
                            </div>
                            <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                              <li><span className="font-bold text-black">• 一件代发：</span>渠道无需预先囤货；平台创建采购/履约任务、指定收货地址并跟踪原订单完成，供应商不直接承接渠道订单。</li>
                              <li><span className="font-bold text-black">• 预采购：</span>提前采购，达到起订量后发货</li>
                              <li><span className="font-bold text-black">• 虚拟商品：</span>数字商品，无需物流发货</li>
                            </ul>
                          </div>
                          
                          {/* 官方收单渠道 */}
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                            <div className="flex items-center gap-2 mb-2">
                              <Store className="w-4 h-4 text-black" />
                              <h4 className="font-black text-xs text-black uppercase">官方收单渠道</h4>
                            </div>
                            <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                              <li><span className="font-bold text-black">• 视频号：</span>微信视频号小店官方收单</li>
                              <li><span className="font-bold text-black">• 抖音：</span>抖音小店官方收单</li>
                              <li><span className="font-bold text-black">• 拼多多：</span>拼多多平台官方收单</li>
                              <li><span className="font-bold text-black">• 小红书：</span>小红书商城官方收单</li>
                              <li><span className="font-bold text-black">• 平台：</span>本平台自有商城收单</li>
                            </ul>
                          </div>
                          
                          {/* 结算方式 */}
                          <div className="bg-gradient-to-br from-[#CCFF00]/10 to-transparent rounded-lg p-3 border-2 border-[#CCFF00]">
                            <div className="flex items-center gap-2 mb-2">
                              <CreditCard className="w-4 h-4 text-black" />
                              <h4 className="font-black text-xs text-black uppercase">结算方式 <span className="text-[#CCFF00] bg-black px-1.5 py-0.5 rounded text-[8px] ml-1">重要</span></h4>
                            </div>
                            <ul className="space-y-1.5 text-[10px] text-gray-700 leading-relaxed">
                              <li><span className="font-bold text-black">• 官方代销（官方代收）：</span>客户付款先到各平台官方账户，订单完成后平台结算给你。资金更安全，但到账周期较长（一般7-15天）</li>
                              <li><span className="font-bold text-black">• 直收（直接收款）：</span>客户付款直接到你的账户，你再支付成本给供应商。资金周转快，但需要自行管理退款等售后</li>
                            </ul>
                          </div>
                          
                          {/* 其他说明 */}
                          <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertCircle className="w-4 h-4 text-blue-600" />
                              <h4 className="font-black text-xs text-blue-900 uppercase">温馨提示</h4>
                            </div>
                            <p className="text-[10px] text-blue-700 leading-relaxed">
                              选择筛选条件时可以多选，系统会自动匹配符合所有条件的商品��建议结合库存健康度和周转速度进行选品，优先关注缺货风险商品！
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {/* Product List */}
              <div className="px-4 pt-4 space-y-3">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-[20px] shadow-sm border border-gray-100 hover:border-black transition-all mb-3"
                  >
                    {/* 顶部信息行 */}
                    <div className="px-3 pt-2.5 pb-2 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-gray-900 font-mono">
                          #{(index + 1).toString().padStart(3, '0')}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-gray-400">
                          {product.sku}
                        </span>
                      </div>
                      <span className="text-[9px] text-gray-500 font-medium">
                        上架 {product.purchaseTime}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      {/* Left: Image (w-32) + Metrics - 与 ProductCard 完全一致 */}
                      <div className="w-32 shrink-0 flex flex-col gap-1">
                        <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 group-hover:border-[#CCFF00] transition-colors shadow-sm">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                          
                          {/* AI 评分标签 - 左上角 */}
                          <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[8px] font-black flex items-center gap-0.5 shadow-sm leading-none z-10">
                            <Sparkles className="w-2.5 h-2.5 shrink-0" />
                            AI {product.aiScore || 90}
                          </div>
                        </div>

                        {/* 完整度标签 - 与 ProductCard 一致 */}
                        <div className="bg-[#CCFF00] text-black px-1 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center justify-center gap-1 w-full text-center leading-tight border border-black/5">
                          完整度 98%
                        </div>

                        {/* Metrics Grid - 改为"我的数据" */}
                        <div className="grid grid-cols-2 gap-y-1.5 mt-1">
                          <div className="flex items-baseline justify-center gap-1">
                            <span className="text-[8px] text-gray-500 scale-90">我总销</span>
                            <span className="font-bold text-gray-900 text-[12px] leading-none font-mono">{product.sales > 1000 ? (product.sales / 1000).toFixed(1) + 'k' : product.sales || 850}</span>
                          </div>
                          <div className="flex items-baseline justify-center gap-1">
                            <span className="text-[8px] text-gray-500 scale-90">我月销</span>
                            <span className="font-bold text-gray-900 text-[12px] leading-none font-mono">{Math.floor((product.sales || 850) / 12)}</span>
                          </div>
                          <div className="flex items-baseline justify-center gap-1">
                            <span className="text-[8px] text-gray-500 scale-90">我分享</span>
                            <span className="font-bold text-gray-900 text-[12px] leading-none font-mono">{Math.floor((product.sales || 850) * 0.08)}</span>
                          </div>
                          <div className="flex items-baseline justify-center gap-1">
                            <span className="text-[8px] text-gray-500 scale-90">转化率</span>
                            <span className="font-bold text-gray-900 text-[12px] leading-none font-mono">{product.turnoverRate || (((product.sales || 850) % 50) / 10 + 2).toFixed(1)}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Info - 与 ProductCard 完全一致 */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                        <div className="flex flex-col gap-0.5">
                          {/* 商品名称 */}
                          <h3 className="font-bold text-gray-900 line-clamp-1 leading-tight mb-0.5 text-[14px]">
                            {product.name}
                          </h3>

                          {/* 标签行 - 与 ProductCard 完全一致 */}
                          <div className="flex flex-col gap-0.5">
                            <div className="flex flex-wrap gap-1 items-center text-[24px]">
                              {/* Product Category Label */}
                              <span className="text-[10px] px-1.5 py-0.5 rounded-[4px] font-bold bg-blue-600 text-white leading-none shadow-sm">
                                {product.productType}
                              </span>
                              {product.tags && product.tags.slice(0, 3).map((tag: string) => (
                                <span key={tag} className="text-[11px] px-1 py-0.5 rounded-[2px] font-medium border border-gray-100 bg-white text-gray-500 leading-none">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center">
                              <span className="text-[8px] px-1 py-0.5 rounded-[2px] font-bold bg-black text-[#CCFF00] flex items-center gap-0.5 leading-none border border-black w-fit">
                                <Package className="w-2 h-2" />
                                {product.supplyMethod}
                              </span>
                            </div>
                            
                            {/* 官方收单渠道Logo - 独立一行 */}
                            <div className="flex items-center gap-1 flex-wrap">
                              <span className="text-[8px] text-gray-400 font-medium shrink-0">官方渠道:</span>
                              <div className="flex items-center gap-0.5 flex-wrap">
                                {['wechat_video', 'douyin', 'platform_miniapp'].map((channelId: string) => {
                                  const channelConfig: Record<string, { name: string; brandColor: string; shortName: string }> = {
                                    'wechat_video': { name: '视频号', brandColor: '#07C160', shortName: '视' },
                                    'douyin': { name: '抖音小店', brandColor: '#000000', shortName: '抖' },
                                    'pinduoduo': { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
                                    'taobao': { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
                                    'xiaohongshu': { name: '小红书', brandColor: '#FF2442', shortName: '红' },
                                    'platform_miniapp': { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },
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
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          {/* Stock Info - 保持原有UI样式 */}
                          <div className="grid grid-cols-2 gap-2 font-sans">
                            <div className="bg-gray-50 flex items-center justify-between rounded-[4px] border border-gray-100 p-1.5 shadow-sm px-[6px] py-[2px]">
                              <div className="flex items-center gap-1">
                                <span className="text-[10px] text-gray-500 font-medium">库存</span>
                                <span className="font-bold text-black text-[11px] leading-none font-mono">{product.stock}</span>
                              </div>
                              <span className="text-[8px] text-black bg-[#CCFF00] px-0.5 rounded-[2px] leading-none py-0.5 font-bold">24H</span>
                            </div>
                            <div className="bg-white flex items-center justify-between rounded-[4px] border border-dashed border-gray-300 p-1.5 shadow-sm">
                              <div className="flex items-center gap-1">
                                <span className="text-[10px] text-gray-500 font-medium">出/入库</span>
                                <div className="flex items-center gap-0.5">
                                  <span className="font-bold text-black text-[11px] leading-none font-mono">↓{Math.floor(product.stock * 0.25)}</span>
                                  <span className="text-gray-300 text-[10px]">/</span>
                                  <span className="font-bold text-black text-[11px] leading-none font-mono">↑{Math.floor(product.stock * 0.4)}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Price Section - 与 ProductCard 完全一致 */}
                          <div className="flex items-end justify-between px-0.5 gap-1">
                            <div className="flex flex-col items-start gap-0.5">
                              <div className="flex items-center gap-1 mb-0.5">
                                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black]">进货价</span>
                              </div>
                              <span className="font-black text-black leading-none font-mono text-[16px] tracking-tight">¥{product.sourceOriginalPrice}</span>
                            </div>
                            <div className="flex flex-col items-center gap-0.5">
                              <span className="text-[10px] text-black leading-none scale-90 font-bold mx-[0px] my-[4px]">分销价</span>
                              <span className="text-[14px] font-bold text-black leading-none font-mono">¥{product.distributionPrice}</span>
                            </div>
                            <div className="flex flex-col items-center gap-0.5">
                              <span className="text-[10px] text-black leading-none scale-90 mx-[0px] my-[4px] font-bold">建议售价</span>
                              <span className="text-[14px] font-bold text-gray-800 leading-none font-mono">¥{product.marketPrice}</span>
                            </div>
                          </div>

                          {/* 有效期警告（如有） */}
                          {product.expiryDays && product.expiryDays <= 30 && (
                            <div className={`text-[10px] font-bold px-2 py-1 rounded ${
                              product.expiryDays <= 7 
                                ? 'bg-red-50 text-red-600 border border-red-200'
                                : 'bg-orange-50 text-orange-600 border border-orange-200'
                            }`}>
                              ⚠️ 有效期至 {product.expiryDate} ({product.expiryDays}天)
                            </div>
                          )}

                          {/* Action Buttons - 位置与 ProductCard 一致 */}
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleReplenish(product);
                              }}
                              className="h-7 flex items-center justify-center bg-white border border-gray-200 rounded-[4px] text-[9px] font-bold text-gray-600 hover:text-black hover:border-black hover:bg-gray-50 active:scale-95 transition-all gap-1 group/btn"
                            >
                              <ShoppingCart className="w-3 h-3 group-hover/btn:scale-110 transition-transform" />
                              <span className="text-[12px] font-normal">一键补货</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePickup(product);
                              }}
                              className="h-7 bg-black text-[#CCFF00] text-[9px] font-bold rounded-[4px] flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all hover:bg-gray-800 leading-none relative overflow-hidden group/main"
                            >
                              <Truck className="w-3 h-3 fill-current" />
                              <span className="text-[11px] font-normal">
                                {product.type === 'virtual' 
                                  ? '提取卡密' 
                                  : product.type === 'knowledge'
                                  ? '授权开通'
                                  : '提货'}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 展开详情区域 - 使用 details 标签与 ProductCard 一致 */}
                    <details className="group border-t border-gray-100 bg-gray-50/50">
                      <summary className="flex items-center justify-center py-2.5 text-[10px] text-gray-400 font-bold cursor-pointer list-none hover:text-black hover:bg-gray-50 transition-colors select-none gap-1">
                        <span>查看 SKU 台账</span>
                        <ChevronDown className="w-3 h-3 group-open:rotate-180 transition-transform" />
                      </summary>

                      <div className="px-3 pb-3 pt-0">
                        <SkuLedgerTabs product={product} role={role} />
                        <div className="hidden">
                        <div className="space-y-3">
                            {/* 根据仓库类型显示不同内容 */}
                            {(effectiveWhId === 'all' || effectiveWhId === 'physical_all') ? (
                              // 总仓视图或实体仓总览：显示汇总 + 分仓明细
                              <>
                                {/* 全渠道总库存汇总卡 */}
                                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-3 border-2 border-[#CCFF00]">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-black text-white">
                                      {effectiveWhId === 'all' ? '全渠道总库存' : '实体仓总库存'}
                                    </span>
                                    <Layers className="w-4 h-4 text-[#CCFF00]" />
                                  </div>
                                  <div className="text-2xl font-black text-[#CCFF00]">
                                    {effectiveWhId === 'all' 
                                      ? product.stock 
                                      : product.warehouses.filter(wh => wh.id !== 'cloud').reduce((sum, wh) => sum + wh.stock, 0)
                                    }
                                  </div>
                                </div>

                                {/* 分仓库存明细 */}
                                <div className="space-y-2">
                                  <h4 className="text-[10px] font-black text-gray-900 uppercase">分仓库存明细</h4>
                                  
                                  {/* 过滤和排序仓库列表 */}
                                  {product.warehouses
                                    .filter(wh => effectiveWhId === 'all' || wh.id !== 'cloud') // physical_all时排除云仓
                                    .sort((a, b) => {
                                      if (a.id === 'cloud') return -1; // 云仓排第一
                                      if (b.id === 'cloud') return 1;
                                      return b.stock - a.stock; // ���他按库存倒序
                                    })
                                    .map((wh) => (
                                    <div 
                                      key={wh.id}
                                      className={`rounded-lg p-2.5 border ${
                                        wh.id === 'cloud'
                                          ? 'bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200'
                                          : 'bg-white border-gray-200'
                                      }`}
                                    >
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                            wh.id === 'cloud' ? 'bg-purple-500' : 'bg-gray-700'
                                          }`}>
                                            {wh.id === 'cloud' ? (
                                              <Package className="w-3.5 h-3.5 text-white" />
                                            ) : (
                                              <Box className="w-3.5 h-3.5 text-white" />
                                            )}
                                          </div>
                                          <span className={`text-xs font-bold ${
                                            wh.id === 'cloud' ? 'text-purple-900' : 'text-gray-900'
                                          }`}>
                                            {wh.name}
                                          </span>
                                        </div>
                                        <span className={`text-sm font-black ${
                                          wh.id === 'cloud' ? 'text-purple-600' : 'text-gray-900'
                                        }`}>
                                          {wh.stock}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </>
                            ) : (
                              // 单仓视图：只显示当前仓库详情
                              <div className="space-y-2">
                                <div className={`rounded-lg p-3 border ${
                                  effectiveWhId === 'cloud'
                                    ? 'bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200'
                                    : 'bg-white border-gray-200'
                                }`}>
                                  <div className="flex items-center gap-2 mb-2">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                      effectiveWhId === 'cloud' ? 'bg-purple-500' : 'bg-gray-700'
                                    }`}>
                                      {effectiveWhId === 'cloud' ? (
                                        <Package className="w-3.5 h-3.5 text-white" />
                                      ) : (
                                        <Box className="w-3.5 h-3.5 text-white" />
                                      )}
                                    </div>
                                    <span className={`text-xs font-black ${
                                      effectiveWhId === 'cloud' ? 'text-purple-900' : 'text-gray-900'
                                    }`}>
                                      当前库存明细
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2 text-center">
                                    <div>
                                      <div className="text-[10px] text-gray-600 mb-1">现货</div>
                                      <div className="text-sm font-black text-green-600">{product.stock - product.pendingPickup}</div>
                                    </div>
                                    <div>
                                      <div className="text-[10px] text-gray-600 mb-1">待提货</div>
                                      <div className="text-sm font-black text-orange-600">{product.pendingPickup}</div>
                                    </div>
                                    <div>
                                      <div className="text-[10px] text-gray-600 mb-1">在途</div>
                                      <div className="text-sm font-black text-blue-600">0</div>
                                    </div>
                                  </div>
                                </div>

                                {/* 进出货记录摘要 */}
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="bg-green-50 rounded-lg p-2 border border-green-200">
                                    <div className="text-[10px] text-green-600 font-bold mb-1">↑ 累计进货</div>
                                    <div className="text-lg font-black text-green-900">{Math.floor(product.stock * 1.5)}</div>
                                  </div>
                                  <div className="bg-orange-50 rounded-lg p-2 border border-orange-200">
                                    <div className="text-[10px] text-orange-600 font-bold mb-1">↓ 累计出货</div>
                                    <div className="text-lg font-black text-orange-900">{Math.floor(product.stock * 0.5)}</div>
                                  </div>
                                </div>
                              </div>
                            )}
                        </div>
                        </div>
                      </div>
                    </details>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          }

        </AnimatePresence>
      </div>

      {/* Dialogs */}
      {selectedProduct && (
        <>
          <ReplenishDialog
            open={replenishDialogOpen}
            onClose={() => {
              setReplenishDialogOpen(false);
              setSelectedProduct(null);
            }}
            product={selectedProduct}
          />
          <PickupDialog
            open={pickupDialogOpen}
            flow="pickup"
            onClose={() => {
              setPickupDialogOpen(false);
              setSelectedProduct(null);
            }}
            onConfirm={handlePickupCompleted}
            sourceOrders={platformPickupOrders
              .filter((order) => order.productName === selectedProduct.name && order.status === "待渠道提货")
              .map((order) => ({ id: order.id, orderNo: order.id, quantity: order.quantity, status: order.status }))}
            product={selectedProduct}
          />
        </>
      )}
    </div>
  );
}

function SkuLedgerTabs({ product, role }: { product: CloudProduct; role: "agent" | "supplier" | "platform" }) {
  const [tab, setTab] = useState<"inventory" | "fulfillment" | "fees">("inventory");
  const [expandedBatch, setExpandedBatch] = useState<string | null>(null);
  const availableStock = Math.max(0, product.stock - product.pendingPickup);
  const storageFee = getStorageFeeDue(product);
  const rentFreeDays = Math.max(0, 30 - product.stockAge);
  const batches = product.batchManaged
    ? [...(product.inventoryBatches ?? [])].sort((left, right) => (left.expiryDate ?? "9999-12-31").localeCompare(right.expiryDate ?? "9999-12-31"))
    : [{ id: product.id + "-sku", name: "SKU库存汇总", stock: product.stock, lockedStock: product.pendingPickup, warehouseStocks: product.warehouses, receivedDate: "-" }];
  const tabs = [
    { id: "inventory" as const, label: "库存批次" },
    { id: "fulfillment" as const, label: "履约记录" },
    { id: "fees" as const, label: "费用记录" },
  ];

  return (
    <section className="space-y-3">
      <div className="rounded-xl bg-black px-3 py-2.5">
        <div className="grid grid-cols-3 divide-x divide-white/10">
          <LedgerMetric label="可售库存" value={availableStock + "件"} dark />
          <LedgerMetric label="已锁定订单" value={product.pendingPickup + "件"} dark />
          <LedgerMetric label="在途入库" value="0件" dark />
        </div>
      </div>

      <div className="grid grid-cols-3 rounded-xl bg-white p-1 shadow-sm">
        {tabs.map((item) => <button key={item.id} type="button" onClick={() => setTab(item.id)} className={["h-8 rounded-lg text-[9px] font-black", tab === item.id ? "bg-black text-[#CCFF00]" : "text-slate-400"].join(" ")}>{item.label}</button>)}
      </div>

      {tab === "inventory" && (
        <div className="space-y-2">
          <p className="px-1 text-[9px] font-bold text-slate-400">{product.batchManaged ? "按最早效期优先出库" : "普通商品按 SKU 库存扣减"}</p>
          {batches.map((batch) => {
            const open = expandedBatch === batch.id;
            const batchAvailable = Math.max(0, batch.stock - batch.lockedStock);
            const hasExpiry = Boolean(batch.expiryDate);
            return <div key={batch.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <button type="button" onClick={() => setExpandedBatch(open ? null : batch.id)} className="flex w-full items-center gap-3 px-3 py-3 text-left">
                <div className="min-w-0 flex-1"><p className="text-[11px] font-black text-slate-700">{batch.name}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{hasExpiry ? "效期至 " + batch.expiryDate : "非时效商品 · 入仓 " + batch.receivedDate}</p></div>
                <div className="text-right"><p className="text-[12px] font-black text-slate-800">{batchAvailable}件</p><p className="mt-1 text-[9px] font-bold text-slate-400">可调度</p></div>
                <ChevronDown className={["h-4 w-4 text-slate-400 transition-transform", open ? "rotate-180" : ""].join(" ")} />
              </button>
              {open && <div className="border-t border-slate-100 bg-[#F8FAFC] px-3 py-3">
                <div className="grid grid-cols-2 gap-2 text-[9px]"><LedgerBox label="入仓日期" value={batch.receivedDate} /><LedgerBox label={hasExpiry ? "生产日期" : "库龄"} value={hasExpiry ? (batch.productionDate ?? "未登记") : product.stockAge + "天"} /><LedgerBox label={hasExpiry ? "有效期" : "批次库存"} value={hasExpiry ? (batch.expiryDate ?? "未登记") : batch.stock + "件"} /><LedgerBox label="锁定待发" value={batch.lockedStock + "件"} /></div>
                <div className="mt-2 space-y-1.5">{batch.warehouseStocks.map((warehouse) => <div key={warehouse.id} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 text-[10px]"><span className="font-bold text-slate-600">{warehouse.name}</span><span className="font-black text-slate-800">{warehouse.stock}件</span></div>)}</div>
              </div>}
            </div>;
          })}
        </div>
      )}

      {tab === "fulfillment" && (
        <div className="space-y-2">
          <p className="px-1 text-[9px] font-bold text-slate-400">订单履约明细 · {product.batchManaged ? "出库时选择对应批次" : "按 SKU 库存直接扣减"}</p>
          <OrderFulfillmentRow orderNo="OD20260918001" channel="平台小程序" batch={product.batchManaged ? "批次 20240115-A" : "SKU库存"} quantity={Math.max(1, Math.ceil(product.pendingPickup / 2))} warehouse={product.warehouses[0]?.name ?? "云仓"} status="待拣货" deadline="今日 18:00 前发货" />
          <OrderFulfillmentRow orderNo="OD20260917086" channel="旗舰店" batch={product.batchManaged ? "批次 20240820-B" : "SKU库存"} quantity={Math.max(1, Math.floor(product.pendingPickup / 2))} warehouse={product.warehouses.find((warehouse) => warehouse.id === "cloud")?.name ?? "云仓"} status="待出库" deadline="明日 12:00 前发货" />
          <OrderFulfillmentRow orderNo="OD20260916042" channel="视频号小店" batch={product.batchManaged ? "批次 20240115-A" : "SKU库存"} quantity={2} warehouse={product.warehouses[0]?.name ?? "云仓"} status="已发货" deadline="运单已生成" complete />
        </div>
      )}

      {tab === "fees" && (
        <div className="space-y-2">
          <LedgerRow label="货品成本" detail="本 SKU 当前占用货值" value={"¥" + formatWarehouseMoney(product.capitalOccupied)} />
          <LedgerRow label="仓储费用" detail={rentFreeDays > 0 ? "免租剩余 " + rentFreeDays + " 天" : "第 2 月起按货量计费"} value={"¥" + formatWarehouseMoney(storageFee)} warning={storageFee > 0} />
          <LedgerRow label="出单抵扣" detail="出单量按规则自动抵扣仓储费用" value="按规则" />
        </div>
      )}
    </section>
  );
}

function LedgerRow({ label, detail, value, warning }: { label: string; detail: string; value: string; warning?: boolean }) {
  return <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5"><div className="min-w-0 flex-1"><p className="text-[11px] font-black text-slate-700">{label}</p><p className="mt-0.5 truncate text-[9px] font-bold text-slate-400">{detail}</p></div><p className={["shrink-0 text-[11px] font-black", warning ? "text-[#B85D00]" : "text-slate-800"].join(" ")}>{value}</p></div>;
}

function OrderFulfillmentRow({ orderNo, channel, batch, quantity, warehouse, status, deadline, complete }: { orderNo: string; channel: string; batch: string; quantity: number; warehouse: string; status: string; deadline: string; complete?: boolean }) {
  return (
    <button type="button" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-left transition-colors active:bg-slate-50">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0"><p className="text-[11px] font-black text-slate-700">{orderNo}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{channel} · {batch}</p></div>
        <span className={["shrink-0 rounded-lg px-2 py-1 text-[9px] font-black", complete ? "bg-[#E7FFC3] text-[#4C7200]" : "bg-[#FFF1D9] text-[#B85D00]"].join(" ")}>{status}</span>
      </div>
      <div className="mt-2 grid grid-cols-3 border-t border-slate-100 pt-2 text-[9px]">
        <div><p className="text-slate-400">出库数量</p><p className="mt-1 font-black text-slate-700">{quantity}件</p></div>
        <div><p className="text-slate-400">发货仓</p><p className="mt-1 truncate font-black text-slate-700">{warehouse}</p></div>
        <div><p className="text-slate-400">发货时效</p><p className="mt-1 truncate font-black text-slate-700">{deadline}</p></div>
      </div>
    </button>
  );
}

function LedgerMetric({ label, value, danger, dark }: { label: string; value: string; danger?: boolean; dark?: boolean }) {
  return <div className="min-w-0 px-2 first:pl-0 last:pr-0"><p className={["text-[9px] font-bold", dark ? "text-white/45" : "text-slate-400"].join(" ")}>{label}</p><p className={['mt-1 truncate text-[12px] font-black', danger ? 'text-[#B85D00]' : dark ? 'text-white' : 'text-slate-800'].join(" ")}>{value}</p></div>;
}

function LedgerBox({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-white px-2.5 py-2"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-1 truncate text-[10px] font-black text-slate-700">{value}</p></div>;
}

function getStorageFeeDue(product: CloudProduct) {
  return product.stockAge <= 30 ? 0 : Math.round(product.capitalOccupied * 0.012);
}

function formatWarehouseMoney(value: number) {
  return new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(value);
}
