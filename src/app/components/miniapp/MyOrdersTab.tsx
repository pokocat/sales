// 我的订单Tab组件 - 完整版：进货订单、销售订单、下级订单
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  DollarSign,
  BarChart3,
  ShoppingCart,
  Users,
  AlertCircle,
  Box,
  XCircle,
  RefreshCw,
  Eye,
  ChevronRight,
  Filter,
  X,
  Search,
  Check,
  MoreVertical,
  Printer,
  Share2,
} from "lucide-react";
import { toast } from 'sonner';

// 进货订单接口
interface ProcurementOrder {
  id: string;
  orderDate: string;
  productId: string;
  productName: string;
  productImage: string;
  supplier: string;
  quantity: number;
  unitPrice: number;
  totalCost: number;
  status: "pending" | "confirmed" | "in_transit" | "arrived" | "cancelled";
  arrivalDate?: string;
  actualArrivalDate?: string;
  tags?: ("self_procurement" | "forward_to_superior" | "subordinate_procurement")[];
  // 新增关键字段
  projectName?: string; // 所属项目
  orderBy?: string; // 下单方
  receiver?: string; // 接收方
  currentHandler?: string; // 当前处理方
  channel?: string; // 收单渠道
  supplyMethod?: string; // 供货方式
  shippingFee?: number; // 运费
  destination?: string; // 发货去向
  relatedOrderId?: string; // 关联订单ID
  note?: string; // 订单备注
  priority?: "low" | "normal" | "high" | "urgent"; // 优先级
  operationHistory?: { time: string; action: string; operator: string }[]; // 操作历史
}

// 销售订单接口
interface SalesOrder {
  id: string;
  orderDate: string;
  customerName: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  customerPaid: number;
  fulfillmentType: "from-stock" | "dropship" | "forward-to-superior";
  cost: number;
  profit: number;
  profitRate: number;
  status: "pending" | "awaiting-decision" | "awaiting-stock" | "shipped" | "delivered" | "completed";
  shippingDate?: string;
  tags?: ("direct_sales" | "forward_fulfillment" | "dropship_sales")[];
  // 新增关键字段
  projectName?: string; // 所属项目
  channel?: string; // 收单渠道
  supplyMethod?: string; // 供货方式
  shippingFee?: number; // 运费
  destination?: string; // 发货去向
  relatedOrderId?: string; // 关联进货订单ID
  forwardedTo?: string; // 递交给谁履约
  note?: string; // 订单备注
  priority?: "low" | "normal" | "high" | "urgent"; // 优先级
  operationHistory?: { time: string; action: string; operator: string }[]; // 操作历史
}

// 下级订单接口
interface SubordinateOrder {
  id: string;
  orderDate: string;
  agentName: string;
  agentLevel: string;
  productName: string;
  productImage: string;
  quantity: number;
  orderAmount: number;
  myCommission: number;
  commissionRate: number;
  orderType: "sales" | "procurement" | "threshold";
  status: "pending" | "confirmed" | "forwarded-to-superior" | "completed" | "rejected";
  tags?: ("subordinate_sales" | "subordinate_procurement" | "subordinate_threshold")[];
  // 新增关键字段
  projectName?: string; // 所属项目
  fulfillmentMethod?: string; // 履约方式
  destination?: string; // 发货去向
  relatedOrderId?: string; // 关联订单ID
  isForwarded?: boolean; // 是否已递交上级
  note?: string; // 订单备注
  priority?: "low" | "normal" | "high" | "urgent"; // 优先级
  operationHistory?: { time: string; action: string; operator: string }[]; // 操作历史
}

interface MyOrdersTabProps {
  procurementOrders: ProcurementOrder[];
  salesOrders: SalesOrder[];
  subordinateOrders: SubordinateOrder[];
  controls?: {
    orderType: "todo" | "all" | "procurement" | "sales" | "subordinate";
    setOrderType: React.Dispatch<React.SetStateAction<"todo" | "all" | "procurement" | "sales" | "subordinate">>;
    filterStatus: string;
    setFilterStatus: React.Dispatch<React.SetStateAction<string>>;
    filterTags: string[];
    setFilterTags: React.Dispatch<React.SetStateAction<string[]>>;
    showFilters: boolean;
    setShowFilters: React.Dispatch<React.SetStateAction<boolean>>;
    searchQuery: string;
    setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
    dateRange: "all" | "today" | "week" | "month";
    setDateRange: React.Dispatch<React.SetStateAction<"all" | "today" | "week" | "month">>;
    sortBy: "date_desc" | "date_asc" | "amount_desc" | "amount_asc";
    setSortBy: React.Dispatch<React.SetStateAction<"date_desc" | "date_asc" | "amount_desc" | "amount_asc">>;
    batchMode: boolean;
    setBatchMode: React.Dispatch<React.SetStateAction<boolean>>;
    selectedOrders: string[];
    setSelectedOrders: React.Dispatch<React.SetStateAction<string[]>>;
  };
}

export function MyOrdersTab({ procurementOrders, salesOrders, subordinateOrders, controls }: MyOrdersTabProps) {
  const [localOrderType, setLocalOrderType] = useState<"todo" | "all" | "procurement" | "sales" | "subordinate">("all");
  const [localFilterStatus, setLocalFilterStatus] = useState<string>("all");
  const [localFilterTags, setLocalFilterTags] = useState<string[]>([]);
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [localShowFilters, setLocalShowFilters] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{title: string; message: string; onConfirm: () => void} | null>(null);
  const [showLogistics, setShowLogistics] = useState(false);
  const [logisticsOrderId, setLogisticsOrderId] = useState<string>("");
  const [localSearchQuery, setLocalSearchQuery] = useState<string>("");
  const [localDateRange, setLocalDateRange] = useState<"all" | "today" | "week" | "month">("all");
  const [localSortBy, setLocalSortBy] = useState<"date_desc" | "date_asc" | "amount_desc" | "amount_asc">("date_desc");
  const [localBatchMode, setLocalBatchMode] = useState(false);
  const [localSelectedOrders, setLocalSelectedOrders] = useState<string[]>([]);
  const [showStats, setShowStats] = useState(false);
  const [showExportOptions, setShowExportOptions] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const orderType = controls?.orderType ?? localOrderType;
  const setOrderType = controls?.setOrderType ?? setLocalOrderType;
  const filterStatus = controls?.filterStatus ?? localFilterStatus;
  const setFilterStatus = controls?.setFilterStatus ?? setLocalFilterStatus;
  const filterTags = controls?.filterTags ?? localFilterTags;
  const setFilterTags = controls?.setFilterTags ?? setLocalFilterTags;
  const showFilters = controls?.showFilters ?? localShowFilters;
  const setShowFilters = controls?.setShowFilters ?? setLocalShowFilters;
  const searchQuery = controls?.searchQuery ?? localSearchQuery;
  const setSearchQuery = controls?.setSearchQuery ?? setLocalSearchQuery;
  const dateRange = controls?.dateRange ?? localDateRange;
  const setDateRange = controls?.setDateRange ?? setLocalDateRange;
  const sortBy = controls?.sortBy ?? localSortBy;
  const setSortBy = controls?.setSortBy ?? setLocalSortBy;
  const batchMode = controls?.batchMode ?? localBatchMode;
  const setBatchMode = controls?.setBatchMode ?? setLocalBatchMode;
  const selectedOrders = controls?.selectedOrders ?? localSelectedOrders;
  const setSelectedOrders = controls?.setSelectedOrders ?? setLocalSelectedOrders;

  const handleOrderTypeChange = (nextType: "todo" | "all" | "procurement" | "sales" | "subordinate") => {
    setOrderType(nextType);
    // 每个订单域的状态集合不同，切换域时清掉上一个域的筛选，避免出现“有订单但列表为空”。
    setFilterStatus("all");
    setFilterTags([]);
    setShowFilters(false);
  };

  // 时间格式化函数 - 显示相对时间
  const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "刚刚";
    if (diffMins < 60) return `${diffMins}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays < 7) return `${diffDays}天前`;

    // 超过7天显示具体日期
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}月${day}日`;
  };

  // 统计数据 - 关注待处理任务数
  const stats = {
    // 待处理销售订单（待发货 + 待发货决策 + 待补货）
    pendingSales: salesOrders.filter(o =>
      o.status === "pending" || o.status === "awaiting-decision" || o.status === "awaiting-stock"
    ).length,

    // 待处理进货订单（待确认 + 已确认待发货 + 运输中 + 待入库）
    pendingProcurement: procurementOrders.filter(o =>
      o.status === "pending" || o.status === "confirmed" || o.status === "in_transit" || o.status === "arrived"
    ).length,

    // 待处理下级订单（待确认 + 待选择履约方式）
    pendingSubordinate: subordinateOrders.filter(o => o.status === "pending" || o.status === "confirmed").length,

    // 总计待处理
    totalPending:
      salesOrders.filter(o => o.status === "pending" || o.status === "awaiting-decision" || o.status === "awaiting-stock").length +
      procurementOrders.filter(o => o.status === "pending" || o.status === "confirmed" || o.status === "in_transit" || o.status === "arrived").length +
      subordinateOrders.filter(o => o.status === "pending" || o.status === "confirmed").length,

    // 详细统计
    totalSalesAmount: salesOrders.reduce((sum, o) => sum + (o.customerPaid || 0), 0),
    totalProfit: salesOrders.reduce((sum, o) => sum + (o.profit || 0), 0),
    totalProcurementCost: procurementOrders.reduce((sum, o) => sum + (o.totalCost || 0), 0),
    totalCommission: subordinateOrders.reduce((sum, o) => sum + (o.myCommission || 0), 0),

    // 按状态统计
    salesByStatus: {
      pending: salesOrders.filter(o => o.status === "pending").length,
      awaiting: salesOrders.filter(o => o.status === "awaiting-decision" || o.status === "awaiting-stock").length,
      shipped: salesOrders.filter(o => o.status === "shipped").length,
      completed: salesOrders.filter(o => o.status === "completed" || o.status === "delivered").length,
    },
    procurementByStatus: {
      pending: procurementOrders.filter(o => o.status === "pending").length,
      confirmed: procurementOrders.filter(o => o.status === "confirmed").length,
      in_transit: procurementOrders.filter(o => o.status === "in_transit").length,
      arrived: procurementOrders.filter(o => o.status === "arrived").length,
    },
  };

  const isActionableOrder = (order: any) => {
    if (order.type === "sales") {
      return order.status === "pending" || order.status === "awaiting-decision" || order.status === "awaiting-stock";
    }
    if (order.type === "procurement") {
      return order.status === "pending" || order.status === "confirmed" || order.status === "in_transit" || order.status === "arrived";
    }
    if (order.type === "subordinate") {
      return order.status === "pending" || order.status === "confirmed";
    }
    return false;
  };

  const getNextStepText = (order: any) => {
    if (order.type === "sales") {
      if (order.status === "awaiting-decision") return "立即发货或汇总上级";
      if (order.status === "awaiting-stock") return "补货后发货";
      if (order.status === "pending") return "确认发货";
      if (order.status === "shipped" || order.status === "delivered") return "跟踪物流";
      return "查看售后与结算";
    }
    if (order.type === "procurement") {
      if (order.status === "pending") return "等待供应商确认";
      if (order.status === "confirmed") return "催发货/看物流";
      if (order.status === "in_transit") return "跟踪物流";
      if (order.status === "arrived") return "确认入库";
      return "查看采购记录";
    }
    if (order.type === "subordinate") {
      if (order.status === "pending") return "确认是否接单";
      if (order.status === "confirmed") return "选择履约方式";
      if (order.status === "forwarded-to-superior") return "等待上级履约";
      return "查看佣金明细";
    }
    return "查看详情";
  };

  const matchesStatusFilter = (order: any, status: string) => {
    if (status === "all") return true;
    if (status === "unpaid" || status === "pending") {
      return order.status === "pending";
    }
    if (status === "unshipped" || status === "in_progress") {
      return order.status === "confirmed" ||
        order.status === "awaiting-decision" ||
        order.status === "awaiting-stock" ||
        order.status === "pending";
    }
    if (status === "unreceived") {
      return order.status === "in_transit" ||
        order.status === "shipped" ||
        order.status === "delivered" ||
        order.status === "forwarded-to-superior";
    }
    if (status === "completed") {
      return order.status === "completed" ||
        order.status === "delivered" ||
        order.status === "arrived";
    }
    if (status === "aftersale") {
      return order.status === "cancelled" || order.status === "rejected";
    }
    return true;
  };

  // 筛选逻辑
  const filterOrder = (order: any) => {
    // 搜索筛选
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchId = order.id.toLowerCase().includes(query);
      const matchProduct = order.productName?.toLowerCase().includes(query);
      const matchCustomer = order.customerName?.toLowerCase().includes(query);
      const matchAgent = order.agentName?.toLowerCase().includes(query);
      const matchSupplier = order.supplier?.toLowerCase().includes(query);

      if (!matchId && !matchProduct && !matchCustomer && !matchAgent && !matchSupplier) {
        return false;
      }
    }

    // 时间范围筛选
    if (dateRange !== "all") {
      const orderDate = new Date(order.orderDate);
      const now = new Date();

      if (dateRange === "today") {
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        if (orderDate < today) return false;
      } else if (dateRange === "week") {
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        if (orderDate < weekAgo) return false;
      } else if (dateRange === "month") {
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        if (orderDate < monthAgo) return false;
      }
    }

    // 状态筛选
    if (!matchesStatusFilter(order, filterStatus)) return false;

    // 标签筛选
    if (filterTags.length > 0) {
      if (!order.tags || !order.tags.some((tag: string) => filterTags.includes(tag))) {
        return false;
      }
    }

    // 优先级筛选
    if (filterPriority !== "all") {
      const orderPriority = order.priority || "normal";
      if (orderPriority !== filterPriority) {
        return false;
      }
    }

    return true;
  };

  // 排序逻辑
  const sortOrders = (orders: any[]) => {
    return [...orders].sort((a, b) => {
      if (sortBy === "date_desc") {
        return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
      } else if (sortBy === "date_asc") {
        return new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime();
      } else if (sortBy === "amount_desc") {
        const amountA = a.totalCost || a.customerPaid || a.orderAmount || 0;
        const amountB = b.totalCost || b.customerPaid || b.orderAmount || 0;
        return amountB - amountA;
      } else if (sortBy === "amount_asc") {
        const amountA = a.totalCost || a.customerPaid || a.orderAmount || 0;
        const amountB = b.totalCost || b.customerPaid || b.orderAmount || 0;
        return amountA - amountB;
      }
      return 0;
    });
  };

  const allOrderPool = [
    ...procurementOrders.map(o => ({ ...o, type: 'procurement' as const })),
    ...salesOrders.map(o => ({ ...o, type: 'sales' as const })),
    ...subordinateOrders.map(o => ({ ...o, type: 'subordinate' as const })),
  ];

  // 全部订单合并显示
  const allOrders = sortOrders(allOrderPool.filter(filterOrder));

  const statusOrderPool =
    orderType === "procurement"
      ? procurementOrders.map((order) => ({ ...order, type: "procurement" as const }))
      : orderType === "sales"
        ? salesOrders.map((order) => ({ ...order, type: "sales" as const }))
        : orderType === "subordinate"
          ? subordinateOrders.map((order) => ({ ...order, type: "subordinate" as const }))
          : allOrderPool;

  const orderStatusTabs = [
    { id: "all", label: "全部", icon: ShoppingCart, count: statusOrderPool.length },
    { id: "unpaid", label: "待付款", icon: DollarSign, count: statusOrderPool.filter((order) => matchesStatusFilter(order, "unpaid")).length },
    { id: "unshipped", label: "待发货", icon: Package, count: statusOrderPool.filter((order) => matchesStatusFilter(order, "unshipped")).length },
    { id: "unreceived", label: "已发货", icon: Truck, count: statusOrderPool.filter((order) => matchesStatusFilter(order, "unreceived")).length },
    { id: "completed", label: "已完成", icon: CheckCircle2, count: statusOrderPool.filter((order) => matchesStatusFilter(order, "completed")).length },
    { id: "aftersale", label: "售后", icon: RefreshCw, count: statusOrderPool.filter((order) => matchesStatusFilter(order, "aftersale")).length },
  ];
  const currentOrderStatus = orderStatusTabs.find((item) => item.id === filterStatus) ?? orderStatusTabs[0];

  const todoOrders = sortOrders(allOrders.filter(isActionableOrder));

  // 筛选后的分类订单
  const filteredProcurementOrders = sortOrders(procurementOrders.map(o => ({ ...o, type: 'procurement' as const })).filter(filterOrder));
  const filteredSalesOrders = sortOrders(salesOrders.map(o => ({ ...o, type: 'sales' as const })).filter(filterOrder));
  const filteredSubordinateOrders = sortOrders(subordinateOrders.map(o => ({ ...o, type: 'subordinate' as const })).filter(filterOrder));
  const displayedOrderCount =
    orderType === "todo"
      ? todoOrders.length
      : orderType === "procurement"
        ? filteredProcurementOrders.length
        : orderType === "sales"
          ? filteredSalesOrders.length
          : orderType === "subordinate"
            ? filteredSubordinateOrders.length
            : allOrders.length;
  const orderSectionLabel =
    orderType === "procurement"
      ? "我的进货"
      : orderType === "sales"
        ? "出货订单"
        : orderType === "subordinate"
          ? "下级订单"
          : orderType === "todo"
            ? "待处理"
            : "全部订单";

  // 进货订单状态配置
  const procurementStatusConfig: Record<string, { text: string; color: string; icon: any }> = {
    pending: { text: "待确认", color: "text-orange-600 bg-orange-50", icon: Clock },
    confirmed: { text: "已确认", color: "text-blue-600 bg-blue-50", icon: CheckCircle2 },
    in_transit: { text: "运输中", color: "text-purple-600 bg-purple-50", icon: Truck },
    arrived: { text: "已到货", color: "text-green-600 bg-green-50", icon: Package },
    cancelled: { text: "已取消", color: "text-gray-600 bg-gray-50", icon: XCircle },
  };

  // 销售订单状态配置
  const salesStatusConfig: Record<string, { text: string; color: string; icon: any }> = {
    pending: { text: "待发货", color: "text-orange-600 bg-orange-50", icon: Clock },
    "awaiting-decision": { text: "待发货决策", color: "text-yellow-600 bg-yellow-50", icon: AlertCircle },
    "awaiting-stock": { text: "待补货", color: "text-red-600 bg-red-50", icon: Box },
    shipped: { text: "已发货", color: "text-blue-600 bg-blue-50", icon: Truck },
    delivered: { text: "已送达", color: "text-purple-600 bg-purple-50", icon: Package },
    completed: { text: "已完成", color: "text-green-600 bg-green-50", icon: CheckCircle2 },
  };

  // 下级订单状态配置
  const subordinateStatusConfig: Record<string, { text: string; color: string; icon: any }> = {
    pending: { text: "待确认", color: "text-orange-600 bg-orange-50", icon: Clock },
    confirmed: { text: "已确认", color: "text-blue-600 bg-blue-50", icon: CheckCircle2 },
    "forwarded-to-superior": { text: "已递交上级", color: "text-purple-600 bg-purple-50", icon: TrendingUp },
    completed: { text: "已完成", color: "text-green-600 bg-green-50", icon: CheckCircle2 },
    rejected: { text: "已拒绝", color: "text-red-600 bg-red-50", icon: XCircle },
  };

  // 订单标签配置
  const orderTagsConfig: Record<string, { text: string; color: string }> = {
    // 进货订单标签
    self_procurement: { text: "自主进货", color: "bg-blue-50 text-blue-700" },
    forward_to_superior: { text: "递交上级履约", color: "bg-purple-50 text-purple-700" },
    subordinate_procurement: { text: "下级采购", color: "bg-orange-50 text-orange-700" },

    // 销售订单标签
    direct_sales: { text: "直接销售", color: "bg-green-50 text-green-700" },
    forward_fulfillment: { text: "递交履约", color: "bg-purple-50 text-purple-700" },
    dropship_sales: { text: "代发销售", color: "bg-cyan-50 text-cyan-700" },

    // 下级订单标签
    subordinate_sales: { text: "下级销售", color: "bg-pink-50 text-pink-700" },
    subordinate_threshold: { text: "下级门槛", color: "bg-yellow-50 text-yellow-700" },
  };

  // 优先级配置
  const getPriorityConfig = (priority?: string) => {
    const configs = {
      urgent: { text: "紧急", color: "bg-red-100 text-red-700 border-red-300", icon: "🔥" },
      high: { text: "高", color: "bg-orange-100 text-orange-700 border-orange-300", icon: "⚡" },
      normal: { text: "普通", color: "bg-gray-100 text-gray-600 border-gray-300", icon: "" },
      low: { text: "低", color: "bg-blue-100 text-blue-600 border-blue-300", icon: "" },
    };
    return configs[priority as keyof typeof configs] || configs.normal;
  };

  const getOrderCardClass = (priority?: string) => `mini-order-card group ${
    priority === "urgent"
      ? "mini-order-card--urgent"
      : priority === "high"
      ? "mini-order-card--high"
      : ""
  }`;

  const stopCardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const secondaryButtonClass = "mini-button mini-button--secondary";
  const primaryButtonClass = "mini-button mini-button--primary";
  const statusChipClass = "mini-order-status";
  const sourceChipClass = "mini-order-source";

  // 渲染进货订单卡片
  const renderProcurementOrder = (order: ProcurementOrder, index: number) => {
    const statusInfo = procurementStatusConfig[order.status];
    const StatusIcon = statusInfo.icon;
    const priorityInfo = getPriorityConfig(order.priority);
    const sourceInfo = { text: "直接进货", color: "bg-blue-50 text-blue-700" };

    return (
      <motion.div
        key={order.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        onClick={() => {
          setSelectedOrder({...order, type: 'procurement'});
          setShowOrderDetail(true);
        }}
        className={`${getOrderCardClass(order.priority)} cursor-pointer active:scale-[0.995]`}
      >
        {/* 左侧优先级指示条 */}
        {order.priority === "urgent" && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 via-red-600 to-red-500">
            <motion.div
              className="absolute inset-0 bg-red-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            ></motion.div>
          </div>
        )}
        {order.priority === "high" && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-orange-600 to-orange-500"></div>
        )}
        <div className="mini-order-card__body">
          {/* Info Row - 与选品中心商品卡一致 */}
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              {batchMode && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (selectedOrders.includes(order.id)) {
                      setSelectedOrders(selectedOrders.filter(id => id !== order.id));
                    } else {
                      setSelectedOrders([...selectedOrders, order.id]);
                    }
                  }}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    selectedOrders.includes(order.id)
                      ? "bg-black border-black"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {selectedOrders.includes(order.id) && <Check className="w-3 h-3 text-[#CCFF00]" />}
                </button>
              )}
              <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{String(index + 1).padStart(2, "0")}</span>
              <span className="text-[10px] text-gray-400 font-mono truncate max-w-[88px]">{order.id}</span>
              <span className="text-[10px] text-gray-400 whitespace-nowrap">{order.orderDate}</span>
              <span className={`${statusChipClass} ${statusInfo.color}`}>
                <StatusIcon className="w-2.5 h-2.5" />
                {statusInfo.text}
              </span>
            </div>
            <div className={`${sourceChipClass} ${sourceInfo.color}`}>
              {sourceInfo.text}
            </div>
          </div>

          {/* 商品信息 */}
          <div className="flex gap-2">
            <div className="w-16 shrink-0">
              <div className="mini-order-image">
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 px-2 text-center text-gray-400">
                  <Package className="w-4 h-4 mb-0.5" />
                  <span className="text-[9px] font-bold leading-tight">暂无商品图</span>
                </div>
                <img
                  src={order.productImage}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="relative z-10 w-full h-full object-cover"
                />
                <div className="hidden">
                  <ShoppingCart className="w-2.5 h-2.5 shrink-0" />
                  进货
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[14px] font-black text-gray-900 line-clamp-2 leading-snug">{order.productName}</h4>
              <div className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">供应商：{order.supplier}</div>
              <div className="flex flex-wrap gap-1 mb-1 max-h-[18px] overflow-hidden">
                {order.priority && order.priority !== "normal" && (
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border ${priorityInfo.color}`}>
                    {priorityInfo.icon}{priorityInfo.text}优先级
                  </span>
                )}
              </div>
              <div className="flex items-end justify-between gap-2 text-[10px] mt-1">
                <span className="text-gray-500 truncate">共{order.quantity}件 · 单价 ¥{order.unitPrice}</span>
                <span className="text-[16px] font-black text-gray-900 whitespace-nowrap">¥{order.totalCost}</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-gray-500 mt-1">
                <span className="truncate">{order.destination || order.channel || order.projectName || "待分配去向"}</span>
                <span className="text-blue-600 font-bold whitespace-nowrap">{order.status === "arrived" ? "已到货" : `预计 ${order.arrivalDate || "-"}`}</span>
              </div>
              <div className="hidden">
                {order.projectName && <div className="text-[9px] text-gray-600 line-clamp-1">项目：<span className="font-bold text-gray-800">{order.projectName}</span></div>}
                {order.channel && <div className="text-[9px] text-gray-600 line-clamp-1">渠道：<span className="font-bold text-gray-800">{order.channel}</span></div>}
                {order.destination && <div className="text-[9px] text-gray-600 line-clamp-1">去向：<span className="font-bold text-gray-800">{order.destination}</span></div>}
                {order.relatedOrderId && (
                  <button
                    onClick={() => {
                      const relatedOrder = salesOrders.find(o => o.id === order.relatedOrderId);
                      if (relatedOrder) {
                        setSelectedOrder({...relatedOrder, type: 'sales'});
                        setShowOrderDetail(true);
                      }
                    }}
                    className="text-[9px] text-blue-600 font-bold hover:underline flex items-center gap-0.5"
                  >
                    关联销售单 {order.relatedOrderId}
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="mini-order-actions" onClick={stopCardClick}>
            {order.status === "pending" && (
              <div className="contents">
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "取消订单",
                      message: "确定要取消此进货订单吗？取消后将无法恢复。",
                      onConfirm: () => toast.success("订单已取消")
                    });
                  }}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  取消订单
                </button>
                <button
                  onClick={() => toast.success("已催促供应商确认")}
                  className={`flex-1 ${primaryButtonClass}`}
                >
                  催促确认
                </button>
              </div>
            )}
            {order.status === "confirmed" && (
              <div className="contents">
                <button
                  onClick={() => toast.success("已提醒供应商尽快发货")}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  <Truck className="w-3 h-3" />
                  催发货
                </button>
                <button
                  onClick={() => {
                    setLogisticsOrderId(order.id);
                    setShowLogistics(true);
                  }}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  看物流
                </button>
              </div>
            )}
            {order.status === "arrived" && (
              <div className="contents">
                <button
                  onClick={() => toast.info("再次进货：快速下单相同商品")}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  <RefreshCw className="w-3 h-3" />
                  再次进货
                </button>
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "确认入库",
                      message: `确认将 ${order.quantity} 件商品入库？`,
                      onConfirm: () => toast.success("已确认入库，库存已更新")
                    });
                  }}
                  className={`flex-1 ${primaryButtonClass}`}
                >
                  确认入库
                </button>
              </div>
            )}
            {order.status === "in_transit" && (
              <button
                onClick={() => {
                  setLogisticsOrderId(order.id);
                  setShowLogistics(true);
                }}
                className={`flex-1 ${secondaryButtonClass}`}
              >
                <Truck className="w-3 h-3" />
                查看物流
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // 渲染销售订单卡片
  const renderSalesOrder = (order: SalesOrder, index: number) => {
    const statusInfo = salesStatusConfig[order.status];
    const StatusIcon = statusInfo.icon;
    const priorityInfo = getPriorityConfig(order.priority);
    const sourceInfo = { text: "自销订单", color: "bg-green-50 text-green-700" };

    return (
      <motion.div
        key={order.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        onClick={() => {
          setSelectedOrder({...order, type: 'sales'});
          setShowOrderDetail(true);
        }}
        className={`${getOrderCardClass(order.priority)} cursor-pointer active:scale-[0.995]`}
      >
        {/* 左侧优先级指示条 */}
        {order.priority === "urgent" && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 via-red-600 to-red-500">
            <motion.div
              className="absolute inset-0 bg-red-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            ></motion.div>
          </div>
        )}
        {order.priority === "high" && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-orange-600 to-orange-500"></div>
        )}
        <div className="mini-order-card__body">
          {/* Info Row - 与选品中心商品卡一致 */}
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              {batchMode && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (selectedOrders.includes(order.id)) {
                      setSelectedOrders(selectedOrders.filter(id => id !== order.id));
                    } else {
                      setSelectedOrders([...selectedOrders, order.id]);
                    }
                  }}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    selectedOrders.includes(order.id)
                      ? "bg-black border-black"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {selectedOrders.includes(order.id) && <Check className="w-3 h-3 text-[#CCFF00]" />}
                </button>
              )}
              <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{String(index + 1).padStart(2, "0")}</span>
              <span className="text-[10px] text-gray-400 font-mono truncate max-w-[88px]">{order.id}</span>
              <span className="text-[10px] text-gray-400 whitespace-nowrap">{order.orderDate}</span>
              <span className={`${statusChipClass} ${statusInfo.color}`}>
                <StatusIcon className="w-2.5 h-2.5" />
                {statusInfo.text}
              </span>
            </div>
            <div className={`${sourceChipClass} ${sourceInfo.color}`}>
              {sourceInfo.text}
            </div>
          </div>

          {/* 商品信息 */}
          <div className="flex gap-2">
            <div className="w-16 shrink-0">
              <div className="mini-order-image">
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 px-2 text-center text-gray-400">
                  <Package className="w-4 h-4 mb-0.5" />
                  <span className="text-[9px] font-bold leading-tight">暂无商品图</span>
                </div>
                <img
                  src={order.productImage}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="relative z-10 w-full h-full object-cover"
                />
                <div className="hidden">
                  <DollarSign className="w-2.5 h-2.5 shrink-0" />
                  销售
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[14px] font-black text-gray-900 line-clamp-2 leading-snug">{order.productName}</h4>
              <div className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">客户：{order.customerName}</div>
              <div className="flex flex-wrap gap-1 mb-1 max-h-[18px] overflow-hidden">
                <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                  order.fulfillmentType === "from-stock" ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                }`}>
                  {order.fulfillmentType === "from-stock" ? "库存发货" : "上家代发"}
                </span>
                {order.priority && order.priority !== "normal" && (
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border ${priorityInfo.color}`}>
                    {priorityInfo.icon}{priorityInfo.text}优先级
                  </span>
                )}
              </div>
              <div className="flex items-end justify-between gap-2 text-[10px] mt-1">
                <span className="text-gray-500 truncate">共{order.quantity}件 · {order.fulfillmentType === "from-stock" ? "现货" : "代发"}</span>
                <span className="text-[16px] font-black text-gray-900 whitespace-nowrap">¥{order.customerPaid}</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-gray-500 mt-1">
                <span className="truncate">{order.destination || order.channel || order.projectName || "客户订单"}</span>
                <span className="text-green-600 font-bold whitespace-nowrap">利润 ¥{order.profit}</span>
              </div>
            </div>
          </div>

          {/* 附加信息 */}
          {(order.projectName || order.channel || order.destination) && (
            <div className="hidden">
              {order.projectName && (
                <div className="flex items-center gap-1 text-[9px]">
                  <span className="text-gray-500">项目:</span>
                  <span className="text-gray-700 font-medium">{order.projectName}</span>
                </div>
              )}
              {order.channel && (
                <div className="flex items-center gap-1 text-[9px]">
                  <span className="text-gray-500">渠道:</span>
                  <span className="text-gray-700 font-medium">{order.channel}</span>
                </div>
              )}
              {order.destination && (
                <div className="flex items-center gap-1 text-[9px]">
                  <span className="text-gray-500">去向:</span>
                  <span className="text-gray-700 font-medium">{order.destination}</span>
                </div>
              )}
            </div>
          )}

          {order.relatedOrderId && (
            <div className="hidden">
              <span className="text-[8px] text-green-700 font-bold">关联进货单</span>
              <button
                onClick={() => {
                  const relatedOrder = procurementOrders.find(o => o.id === order.relatedOrderId);
                  if (relatedOrder) {
                    setSelectedOrder({...relatedOrder, type: 'procurement'});
                    setShowOrderDetail(true);
                  }
                }}
                className="text-[8px] text-blue-600 font-bold hover:underline flex items-center gap-0.5"
              >
                {order.relatedOrderId}
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="mini-order-actions" onClick={stopCardClick}>
            {order.status === "awaiting-decision" && (
              <div className="contents">
                <button
                  onClick={() => {
                    setSelectedOrder({...order, type: "sales"});
                    setShowOrderDetail(true);
                  }}
                  className={`flex-1 ${primaryButtonClass}`}
                >
                  <Truck className="w-3 h-3" />
                  立即发货
                </button>
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "汇总上级订单",
                      message: "确认将此订单汇总给上级处理？提交后由上级统一安排履约。",
                      onConfirm: () => toast.success("已汇总上级，等待上级处理")
                    });
                  }}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  <TrendingUp className="w-3 h-3" />
                  汇总上级
                </button>
              </div>
            )}
            {order.status === "pending" && (
              <button
                onClick={() => {
                  setConfirmAction({
                    title: "确认发货",
                    message: `确认发货 ${order.quantity} 件商品给客户？`,
                    onConfirm: () => toast.success("已确认发货，请及时填写物流信息")
                  });
                }}
                className={`flex-1 ${primaryButtonClass}`}
              >
                <Truck className="w-3 h-3" />
                确认发货
              </button>
            )}
            {order.status === "awaiting-stock" && (
              <button
                onClick={() => toast.info("跳转到进货页面补货")}
                className={`flex-1 ${primaryButtonClass}`}
              >
                <Package className="w-3 h-3" />
                去补货
              </button>
            )}
            {(order.status === "shipped" || order.status === "delivered") && (
              <button
                onClick={() => {
                  setLogisticsOrderId(order.id);
                  setShowLogistics(true);
                }}
                className={`flex-1 ${secondaryButtonClass}`}
              >
                <Truck className="w-3 h-3" />
                查看物流
              </button>
            )}
            {order.relatedOrderId && (
              <button
                onClick={() => {
                  const relatedOrder = procurementOrders.find(o => o.id === order.relatedOrderId);
                  if (relatedOrder) {
                    setSelectedOrder({...relatedOrder, type: 'procurement'});
                    setShowOrderDetail(true);
                  } else {
                    toast.info("关联进货单：" + order.relatedOrderId);
                  }
                }}
                  className={`flex-1 ${secondaryButtonClass}`}
              >
                关联单
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // 渲染下级订单卡片
  const renderSubordinateOrder = (order: SubordinateOrder, index: number) => {
    const statusInfo = subordinateStatusConfig[order.status];
    const StatusIcon = statusInfo.icon;
    const priorityInfo = getPriorityConfig(order.priority);

    const orderTypeMap = {
      sales: { text: "销售订单", shortText: "销售", color: "text-green-600", tag: "bg-green-50 text-green-600" },
      procurement: { text: "进货订单", shortText: "进货", color: "text-blue-600", tag: "bg-blue-50 text-blue-600" },
      threshold: { text: "门槛订单", shortText: "门槛", color: "text-purple-600", tag: "bg-purple-50 text-purple-600" },
    };

    const typeInfo = orderTypeMap[order.orderType];
    const sourceInfo = { text: "下级订单", color: "bg-purple-50 text-purple-700" };

    return (
      <motion.div
        key={order.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        onClick={() => {
          setSelectedOrder({...order, type: 'subordinate'});
          setShowOrderDetail(true);
        }}
        className={`${getOrderCardClass(order.priority)} cursor-pointer active:scale-[0.995]`}
      >
        {/* 左侧优先级指示条 */}
        {order.priority === "urgent" && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 via-red-600 to-red-500">
            <motion.div
              className="absolute inset-0 bg-red-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            ></motion.div>
          </div>
        )}
        {order.priority === "high" && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-orange-600 to-orange-500"></div>
        )}
        <div className="mini-order-card__body">
          {/* Info Row - 与选品中心商品卡一致 */}
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              {batchMode && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (selectedOrders.includes(order.id)) {
                      setSelectedOrders(selectedOrders.filter(id => id !== order.id));
                    } else {
                      setSelectedOrders([...selectedOrders, order.id]);
                    }
                  }}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    selectedOrders.includes(order.id)
                      ? "bg-black border-black"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {selectedOrders.includes(order.id) && <Check className="w-3 h-3 text-[#CCFF00]" />}
                </button>
              )}
              <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#{String(index + 1).padStart(2, "0")}</span>
              <span className="text-[10px] text-gray-400 font-mono truncate max-w-[88px]">{order.id}</span>
              <span className="text-[10px] text-gray-400 whitespace-nowrap">{order.orderDate}</span>
              <span className={`${statusChipClass} ${statusInfo.color}`}>
                <StatusIcon className="w-2.5 h-2.5" />
                {statusInfo.text}
              </span>
            </div>
            <div className={`${sourceChipClass} ${sourceInfo.color}`}>
              {sourceInfo.text}
            </div>
          </div>

          {/* 商品信息 */}
          <div className="flex gap-2">
            <div className="w-16 shrink-0">
              <div className="mini-order-image">
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 px-2 text-center text-gray-400">
                  <Package className="w-4 h-4 mb-0.5" />
                  <span className="text-[9px] font-bold leading-tight">暂无商品图</span>
                </div>
                <img
                  src={order.productImage}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="relative z-10 w-full h-full object-cover"
                />
                <div className="hidden">
                  <Users className="w-2.5 h-2.5 shrink-0" />
                  下级
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[14px] font-black text-gray-900 line-clamp-2 leading-snug">{order.productName}</h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="text-[10px] text-gray-500 line-clamp-1">下单人：{order.agentName}</div>
                <div className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-600 text-[8px] font-bold shrink-0">
                  {order.agentLevel}
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mb-1 max-h-[18px] overflow-hidden">
                {order.priority && order.priority !== "normal" && (
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border ${priorityInfo.color}`}>
                    {priorityInfo.icon}{priorityInfo.text}优先级
                  </span>
                )}
              </div>
              <div className="flex items-end justify-between gap-2 text-[10px] mt-1">
                <span className="text-gray-500 truncate">共{order.quantity}件 · {typeInfo.shortText}</span>
                <span className="text-[16px] font-black text-gray-900 whitespace-nowrap">¥{order.orderAmount}</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-gray-500 mt-1">
                <span className="truncate">{order.destination || order.projectName || "下级客户订单"}</span>
                <span className="text-purple-600 font-bold whitespace-nowrap">佣金 ¥{order.myCommission}</span>
              </div>
            </div>
          </div>

          {/* 附加信息 */}
          {(order.projectName || order.destination) && (
            <div className="hidden">
              {order.projectName && (
                <div className="flex items-center gap-1 text-[9px]">
                  <span className="text-gray-500">项目:</span>
                  <span className="text-gray-700 font-medium">{order.projectName}</span>
                </div>
              )}
              {order.destination && (
                <div className="flex items-center gap-1 text-[9px]">
                  <span className="text-gray-500">去向:</span>
                  <span className="text-gray-700 font-medium">{order.destination}</span>
                </div>
              )}
            </div>
          )}

          {/* 操作按钮 */}
          <div className="mini-order-actions" onClick={stopCardClick}>
            {order.status === "pending" && (
              <div className="contents">
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "拒绝订单",
                      message: `确定要拒绝来自 ${order.agentName} 的订单吗？`,
                      onConfirm: () => toast.error("订单已拒绝")
                    });
                  }}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  拒绝
                </button>
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "确认接单",
                      message: `确认接受 ${order.agentName} 的订单？接单后需要履约发货。`,
                      onConfirm: () => toast.success("订单已确认，请选择履约方式")
                    });
                  }}
                  className={`flex-1 ${primaryButtonClass}`}
                >
                  确认
                </button>
              </div>
            )}
            {order.status === "confirmed" && (
              <div className="contents">
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "从云仓发货",
                      message: "确认从云仓发货给下级代理/客户？",
                      onConfirm: () => toast.success("已确认从云仓发货")
                    });
                  }}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  云仓
                </button>
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "从实体仓发货",
                      message: "确认从实体仓发货给下级代理/客户？",
                      onConfirm: () => toast.success("已确认从实体仓发货")
                    });
                  }}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  实体仓
                </button>
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "一件代发",
                      message: "确认向供应商申请一件代发？",
                      onConfirm: () => toast.success("已申请一件代发")
                    });
                  }}
                  className={`flex-1 ${secondaryButtonClass}`}
                >
                  一件代发
                </button>
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "递交上级履约",
                      message: "确认将此订单递交给您的上级代理履约？",
                      onConfirm: () => toast.success("已递交上级，等待上级处理")
                    });
                  }}
                  className={`flex-1 ${primaryButtonClass}`}
                >
                  上级
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7F9] overflow-hidden">
      {/* 顶部说明区 - 与进货清单保持一致 */}
      {!controls && <div className="px-4 pt-3 pb-2">
        <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <div className="flex items-start gap-2">
            <ShoppingCart className="w-4 h-4 text-[#6A8B00] mt-0.5 shrink-0" />
            <div>
              <div className="flex items-baseline gap-1.5 mb-1">
                <div className="text-xs font-black text-gray-950">我的订单</div>
                <div className="text-[9px] font-semibold text-gray-400">进货、出货与下级订单</div>
              </div>
              <div className="text-[10px] text-gray-500 leading-relaxed">
                统一查看状态、处理履约动作与订单明细。
              </div>
              <div className="mt-2 flex gap-1.5 overflow-x-auto scrollbar-hide">
                {false && (
                  <button
                    onClick={() => setOrderType("todo")}
                    className={`min-w-[70px] px-2.5 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap transition-all ${
                      orderType === "todo"
                        ? "bg-black text-[#CCFF00]"
                        : "bg-white text-gray-600 border border-blue-100"
                    }`}
                  >
                    待处理 <span className={orderType === "todo" ? "text-[#CCFF00]" : "text-gray-400"}>({todoOrders.length})</span>
                  </button>
                )}
                <button
                    onClick={() => handleOrderTypeChange("all")}
                  className={`min-w-[62px] px-2.5 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap transition-all ${
                    orderType === "all"
                      ? "bg-black text-[#CCFF00]"
                      : "bg-white text-gray-600 border border-blue-100"
                  }`}
                >
                  全部订单 <span className={orderType === "all" ? "text-[#CCFF00]" : "text-gray-400"}>({allOrders.length})</span>
                </button>
                <button
                    onClick={() => handleOrderTypeChange("sales")}
                  className={`min-w-[88px] px-2.5 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap transition-all ${
                    orderType === "sales"
                      ? "bg-black text-[#CCFF00]"
                      : "bg-white text-gray-600 border border-blue-100"
                  }`}
                >
                  出货订单 <span className={orderType === "sales" ? "text-[#CCFF00]" : "text-gray-400"}>({filteredSalesOrders.length}/{salesOrders.length})</span>
                </button>
                <button
                    onClick={() => handleOrderTypeChange("procurement")}
                  className={`min-w-[88px] px-2.5 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap transition-all ${
                    orderType === "procurement"
                      ? "bg-black text-[#CCFF00]"
                      : "bg-white text-gray-600 border border-blue-100"
                  }`}
                >
                  我的进货 <span className={orderType === "procurement" ? "text-[#CCFF00]" : "text-gray-400"}>({filteredProcurementOrders.length}/{procurementOrders.length})</span>
                </button>
                <button
                    onClick={() => handleOrderTypeChange("subordinate")}
                  className={`min-w-[96px] px-2.5 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap transition-all ${
                    orderType === "subordinate"
                      ? "bg-black text-[#CCFF00]"
                      : "bg-white text-gray-600 border border-blue-100"
                  }`}
                >
                  下级订单 <span className={orderType === "subordinate" ? "text-[#CCFF00]" : "text-gray-400"}>({filteredSubordinateOrders.length}/{subordinateOrders.length})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>}

      {/* 详细统计面板 */}
      <AnimatePresence>
        {showStats && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-3 overflow-hidden"
          >
            <div className="bg-white rounded-xl p-4 border border-gray-200 space-y-4">
              {/* 金额统计 */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  金额统计
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3">
                    <p className="text-[9px] text-gray-600 mb-1">销售总额</p>
                    <p className="text-lg font-black text-green-600">¥{stats.totalSalesAmount.toLocaleString()}</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3">
                    <p className="text-[9px] text-gray-600 mb-1">进货成本</p>
                    <p className="text-lg font-black text-blue-600">¥{stats.totalProcurementCost.toLocaleString()}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-3">
                    <p className="text-[9px] text-gray-600 mb-1">销售利润</p>
                    <p className="text-lg font-black text-purple-600">¥{stats.totalProfit.toLocaleString()}</p>
                  </div>
                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-3">
                    <p className="text-[9px] text-gray-600 mb-1">下级佣金</p>
                    <p className="text-lg font-black text-orange-600">¥{stats.totalCommission.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* 销售订单状态分布 */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  销售订单状态
                </h4>
                <div className="space-y-2">
                  {[
                    { label: "待发货", value: stats.salesByStatus.pending, color: "bg-orange-500" },
                    { label: "待决策/补货", value: stats.salesByStatus.awaiting, color: "bg-yellow-500" },
                    { label: "已发货", value: stats.salesByStatus.shipped, color: "bg-blue-500" },
                    { label: "已完成", value: stats.salesByStatus.completed, color: "bg-green-500" },
                  ].map(item => {
                    const total = salesOrders.length || 1;
                    const percentage = (item.value / total * 100).toFixed(0);
                    return (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">{item.label}</span>
                          <span className="text-xs font-bold text-gray-900">{item.value} ({percentage}%)</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} transition-all`} style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 进货订单状态分布 */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4 text-blue-600" />
                  进货订单状态
                </h4>
                <div className="space-y-2">
                  {[
                    { label: "待确认", value: stats.procurementByStatus.pending, color: "bg-orange-500" },
                    { label: "已确认", value: stats.procurementByStatus.confirmed, color: "bg-blue-500" },
                    { label: "运输中", value: stats.procurementByStatus.in_transit, color: "bg-purple-500" },
                    { label: "已到货", value: stats.procurementByStatus.arrived, color: "bg-green-500" },
                  ].map(item => {
                    const total = procurementOrders.length || 1;
                    const percentage = (item.value / total * 100).toFixed(0);
                    return (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">{item.label}</span>
                          <span className="text-xs font-bold text-gray-900">{item.value} ({percentage}%)</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} transition-all`} style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 订单状态筛选 - 与参考图保持图标、状态、数量的同层级展示 */}
      <div className="mini-order-status-nav">
        <div className="mini-order-status-nav__track">
          {orderStatusTabs.map((status) => {
            const StatusIcon = status.icon;
            return (
              <button
                key={status.id}
                onClick={() => setFilterStatus(status.id)}
                className={`mini-order-status-nav__item ${
                  filterStatus === status.id
                    ? "is-active"
                    : ""
                }`}
              >
                <StatusIcon className="mini-order-status-nav__icon" />
                <span className="mini-order-status-nav__label">{status.label}</span>
                <span className="mini-order-status-count">{status.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="sticky top-0 z-10 bg-[#F5F7F9] flex items-center justify-between px-4 pt-0.5 pb-1.5 border-b border-gray-200/80 shadow-[0_3px_10px_rgba(15,23,42,0.04)]">
        <div className="text-[10px] font-medium text-gray-600">
          {orderSectionLabel} · {currentOrderStatus.label} ({displayedOrderCount})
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
          <button
            onClick={() => toast.info("当前为卡片视图")}
            className="h-6 px-1.5 rounded-[8px] text-[8px] font-black transition-all flex items-center gap-0.5 bg-white text-black shadow-sm border border-black"
          >
            <BarChart3 className="w-2.5 h-2.5" />
            卡片
          </button>
        </div>
      </div>

      {/* 搜索工具栏 */}
      {!controls && <div className="px-4 pb-3 bg-white border-b border-gray-100">
        <div className="flex items-center gap-2 rounded-2xl bg-gray-50 border border-gray-200 p-1.5 shadow-sm">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索订单号、商品名、客户、供应商..."
              className="w-full h-9 pl-8 pr-8 rounded-xl bg-white border border-gray-200 text-[11px] font-bold placeholder:text-gray-400 focus:border-black focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                aria-label="清空搜索"
              >
                <X className="w-3 h-3 text-gray-500" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`h-9 px-2.5 rounded-xl text-[10px] font-black whitespace-nowrap transition-all flex items-center gap-1 ${
              showFilters || filterStatus !== "all" || filterTags.length > 0
                ? "bg-black text-[#CCFF00]"
                : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            筛选
          </button>
          <button
            onClick={() => {
              setBatchMode(!batchMode);
              setSelectedOrders([]);
            }}
            className={`h-9 px-2.5 rounded-xl text-[10px] font-black whitespace-nowrap transition-all flex items-center gap-1 ${
              batchMode
                ? "bg-black text-[#CCFF00]"
                : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {batchMode ? `${selectedOrders.length}单` : "批量"}
          </button>
        </div>
      </div>}

      {/* 筛选面板 */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-3 overflow-hidden bg-white border-b border-gray-100"
          >
            <div className="bg-gray-50 rounded-xl p-3.5 space-y-3 border border-gray-200">
              {/* 状态筛选：与顶部状态导航共用同一套定义 */}
              <div>
                <div className="text-[10px] font-bold text-gray-700 mb-2">订单状态</div>
                <div className="flex flex-wrap gap-2">
                  {orderStatusTabs.map((status) => {
                    const StatusIcon = status.icon;
                    return (
                      <button
                        key={`filter-${status.id}`}
                        onClick={() => setFilterStatus(status.id)}
                        className={`px-2 py-1 rounded text-[10px] font-bold inline-flex items-center gap-1 ${
                          filterStatus === status.id
                            ? "bg-black text-[#CCFF00]"
                            : "bg-gray-50 text-gray-600"
                        }`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {status.label} <span className="opacity-60">{status.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 时间范围 */}
              <div>
                <div className="text-[10px] font-bold text-gray-700 mb-2">时间范围</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: "all", label: "全部" },
                    { value: "today", label: "今天" },
                    { value: "week", label: "近7天" },
                    { value: "month", label: "近30天" },
                  ].map(item => (
                    <button
                      key={item.value}
                      onClick={() => setDateRange(item.value as any)}
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        dateRange === item.value
                          ? "bg-black text-[#CCFF00]"
                          : "bg-gray-50 text-gray-600"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 排序方式 */}
              <div>
                <div className="text-[10px] font-bold text-gray-700 mb-2">排序方式</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: "date_desc", label: "最新订单" },
                    { value: "date_asc", label: "最早订单" },
                    { value: "amount_desc", label: "金额从高到低" },
                    { value: "amount_asc", label: "金额从低到高" },
                  ].map(item => (
                    <button
                      key={item.value}
                      onClick={() => setSortBy(item.value as any)}
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        sortBy === item.value
                          ? "bg-black text-[#CCFF00]"
                          : "bg-gray-50 text-gray-600"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 标签筛选 */}
              <div>
                <div className="text-[10px] font-bold text-gray-700 mb-2">订单标签</div>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(orderTagsConfig).map(tag => {
                    const tagInfo = orderTagsConfig[tag];
                    const isSelected = filterTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        onClick={() => {
                          if (isSelected) {
                            setFilterTags(filterTags.filter(t => t !== tag));
                          } else {
                            setFilterTags([...filterTags, tag]);
                          }
                        }}
                        className={`px-2 py-1 rounded text-[8px] font-bold transition-all ${
                          isSelected
                            ? "bg-black text-[#CCFF00]"
                            : tagInfo.color
                        }`}
                      >
                        {tagInfo.text}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 清除筛选 */}
              {(filterStatus !== "all" || filterTags.length > 0) && (
                <button
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterTags([]);
                  }}
                  className="w-full py-2 rounded-lg bg-gray-100 text-gray-600 text-[10px] font-bold hover:bg-gray-200 transition-all"
                >
                  清除筛选
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 订单列表 */}
      <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-3 bg-gray-50">
        {/* 加载骨架屏 */}
        {isRefreshing && (
          <div className="space-y-3 py-3">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-4 border border-gray-200"
              >
                <div className="flex gap-3">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* 筛选结果提示条 */}
        {!isRefreshing && (filterStatus !== "all" || filterTags.length > 0 || filterPriority !== "all" || dateRange !== "all" || searchQuery) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-0 z-10 bg-gradient-to-r from-[#CCFF00]/20 to-yellow-100/20 backdrop-blur-sm border border-[#CCFF00]/30 rounded-lg p-2 mb-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-gray-700" />
                <span className="text-[10px] font-bold text-gray-700">
                  {orderType === "todo" && `找到 ${todoOrders.length} 个待处理订单`}
                  {orderType === "all" && `找到 ${allOrders.length} 个订单`}
                  {orderType === "procurement" && `找到 ${filteredProcurementOrders.length} 个进货订单`}
                  {orderType === "sales" && `找到 ${filteredSalesOrders.length} 个销售订单`}
                  {orderType === "subordinate" && `找到 ${filteredSubordinateOrders.length} 个下级订单`}
                </span>
              </div>
              <button
                onClick={() => {
                  setFilterStatus("all");
                  setFilterTags([]);
                  setFilterPriority("all");
                  setDateRange("all");
                  setSearchQuery("");
                  setSortBy("date_desc");
                  toast.success("已清除所有筛选");
                }}
                className="text-[9px] text-gray-600 hover:text-black font-bold flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                清除
              </button>
            </div>
          </motion.div>
        )}

        {!isRefreshing && orderType === "todo" && todoOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="w-24 h-24 bg-[#CCFF00] rounded-2xl flex items-center justify-center mb-4 shadow-sm">
              <CheckCircle2 className="w-12 h-12 text-black" />
            </div>
            <p className="text-gray-700 font-bold mb-2 text-base">暂无待处理订单</p>
            <p className="text-gray-400 text-sm mb-4 text-center px-8">
              当前没有需要发货、入库或接单的任务
            </p>
            {(filterStatus !== "all" || filterTags.length > 0 || filterPriority !== "all" || dateRange !== "all" || searchQuery) && (
              <button
                onClick={() => {
                  setFilterStatus("all");
                  setFilterTags([]);
                  setFilterPriority("all");
                  setDateRange("all");
                  setSearchQuery("");
                  toast.success("已清除筛选条件");
                }}
                className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-xs font-bold hover:bg-gray-800 transition-all"
              >
                清除筛选条件
              </button>
            )}
          </motion.div>
        )}

        {!isRefreshing && orderType === "todo" && todoOrders.map((order, index) => {
          if (order.type === 'procurement') {
            return renderProcurementOrder(order as any, index);
          } else if (order.type === 'sales') {
            return renderSalesOrder(order as any, index);
          } else {
            return renderSubordinateOrder(order as any, index);
          }
        })}

        {!isRefreshing && orderType === "all" && allOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-32 h-32 bg-gradient-to-br from-black via-gray-800 to-black rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-[#CCFF00]/30 relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:10px_10px]"></div>
              </div>
              <Package className="w-16 h-16 text-[#CCFF00] relative z-10" />
            </motion.div>
            <p className="text-gray-700 font-bold mb-2 text-lg">订单中心</p>
            <p className="text-gray-400 text-sm mb-6 text-center px-8">
              您的订单将在这里管理<br/>进货、销售、下级订单一目了然
            </p>
            <div className="grid grid-cols-3 gap-3 w-full px-8">
              <button
                onClick={() => toast.info("请前往商品页面下单")}
                className="bg-blue-50 border border-blue-200 rounded-lg p-3 hover:bg-blue-100 transition-all"
              >
                <ShoppingCart className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                <p className="text-[9px] font-bold text-blue-600">进货下单</p>
              </button>
              <button
                onClick={() => toast.info("期待您的第一笔销售")}
                className="bg-green-50 border border-green-200 rounded-lg p-3 hover:bg-green-100 transition-all"
              >
                <DollarSign className="w-6 h-6 text-green-500 mx-auto mb-1" />
                <p className="text-[9px] font-bold text-green-600">销售收单</p>
              </button>
              <button
                onClick={() => toast.info("招募代理，拓展业务")}
                className="bg-purple-50 border border-purple-200 rounded-lg p-3 hover:bg-purple-100 transition-all"
              >
                <Users className="w-6 h-6 text-purple-500 mx-auto mb-1" />
                <p className="text-[9px] font-bold text-purple-600">发展下级</p>
              </button>
            </div>
          </motion.div>
        )}

        {!isRefreshing && orderType === "all" && allOrders.map((order, index) => {
          if (order.type === 'procurement') {
            return renderProcurementOrder(order as any, index);
          } else if (order.type === 'sales') {
            return renderSalesOrder(order as any, index);
          } else {
            return renderSubordinateOrder(order as any, index);
          }
        })}

        {!isRefreshing && orderType === "procurement" && filteredProcurementOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-blue-200"
            >
              <ShoppingCart className="w-12 h-12 text-blue-500" />
            </motion.div>
            <p className="text-gray-700 font-bold mb-2 text-base">
              {procurementOrders.length === 0 ? "还没有进货订单" : "暂无符合条件的订单"}
            </p>
            <p className="text-gray-400 text-sm mb-4">
              {procurementOrders.length === 0 ? "快去下单进货吧" : "调整筛选条件试试"}
            </p>
            {(filterStatus !== "all" || filterTags.length > 0 || filterPriority !== "all" || dateRange !== "all") && (
              <button
                onClick={() => {
                  setFilterStatus("all");
                  setFilterTags([]);
                  setFilterPriority("all");
                  setDateRange("all");
                  toast.success("已清除筛选条件");
                }}
                className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-xs font-bold hover:bg-gray-800 transition-all"
              >
                清除筛选条件
              </button>
            )}
          </motion.div>
        )}
        {!isRefreshing && orderType === "procurement" && filteredProcurementOrders.map((order: any, index) => renderProcurementOrder(order, index))}

        {!isRefreshing && orderType === "sales" && filteredSalesOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-green-200"
            >
              <DollarSign className="w-12 h-12 text-green-500" />
            </motion.div>
            <p className="text-gray-700 font-bold mb-2 text-base">
              {salesOrders.length === 0 ? "还没有销售订单" : "暂无符合条件的订单"}
            </p>
            <p className="text-gray-400 text-sm mb-4">
              {salesOrders.length === 0 ? "期待第一笔销售" : "调整筛选条件试试"}
            </p>
            {(filterStatus !== "all" || filterTags.length > 0 || filterPriority !== "all" || dateRange !== "all") && (
              <button
                onClick={() => {
                  setFilterStatus("all");
                  setFilterTags([]);
                  setFilterPriority("all");
                  setDateRange("all");
                  toast.success("已清除筛选条件");
                }}
                className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-xs font-bold hover:bg-gray-800 transition-all"
              >
                清除筛选条件
              </button>
            )}
          </motion.div>
        )}
        {!isRefreshing && orderType === "sales" && filteredSalesOrders.map((order: any, index) => renderSalesOrder(order, index))}

        {!isRefreshing && orderType === "subordinate" && filteredSubordinateOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-purple-200"
            >
              <Users className="w-12 h-12 text-purple-500" />
            </motion.div>
            <p className="text-gray-700 font-bold mb-2 text-base">
              {subordinateOrders.length === 0 ? "还没有下级订单" : "暂无符合条件的订单"}
            </p>
            <p className="text-gray-400 text-sm mb-4">
              {subordinateOrders.length === 0 ? "发展下级代理后订单将显示在这里" : "调整筛选条件试试"}
            </p>
            {(filterStatus !== "all" || filterTags.length > 0 || filterPriority !== "all" || dateRange !== "all") && (
              <button
                onClick={() => {
                  setFilterStatus("all");
                  setFilterTags([]);
                  setFilterPriority("all");
                  setDateRange("all");
                  toast.success("已清除筛选条件");
                }}
                className="px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-xs font-bold hover:bg-gray-800 transition-all"
              >
                清除筛选条件
              </button>
            )}
          </motion.div>
        )}
        {!isRefreshing && orderType === "subordinate" && filteredSubordinateOrders.map((order: any, index) => renderSubordinateOrder(order, index))}

        {/* 列表底部提示 */}
        {((orderType === "todo" && todoOrders.length > 0) ||
          (orderType === "all" && allOrders.length > 0) ||
          (orderType === "procurement" && filteredProcurementOrders.length > 0) ||
          (orderType === "sales" && filteredSalesOrders.length > 0) ||
          (orderType === "subordinate" && filteredSubordinateOrders.length > 0)) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center py-6 text-gray-400"
          >
            <div className="w-12 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded-full mb-2"></div>
            <p className="text-xs font-medium">
              {orderType === "todo" && `已加载 ${todoOrders.length} 个待处理订单`}
              {orderType === "all" && `已加载全部 ${allOrders.length} 个订单`}
              {orderType === "procurement" && `已加载 ${filteredProcurementOrders.length} 个进货订单`}
              {orderType === "sales" && `已加载 ${filteredSalesOrders.length} 个销售订单`}
              {orderType === "subordinate" && `已加载 ${filteredSubordinateOrders.length} 个下级订单`}
            </p>
          </motion.div>
        )}
      </div>

      {/* 批量操作底部栏 */}
      <AnimatePresence>
        {batchMode && selectedOrders.length > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 bg-gradient-to-br from-black via-gray-900 to-black border-t border-white/20 p-4 z-40"
          >
            {/* 网格背景 */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.5)_1px,transparent_1px)] bg-[size:12px_12px]"></div>
            </div>

            <div className="relative z-10 flex items-center gap-3">
              <div className="flex-1">
                <p className="text-white font-bold text-sm mb-0.5">已选择 {selectedOrders.length} 个订单</p>
                <button
                  onClick={() => setSelectedOrders([])}
                  className="text-[10px] text-gray-400 hover:text-[#CCFF00]"
                >
                  取消选择
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowExportOptions(true)}
                  className="px-4 py-2 rounded-lg border-2 border-white/20 text-white text-[11px] font-bold hover:bg-white/10"
                >
                  导出
                </button>
                <button
                  onClick={() => {
                    setConfirmAction({
                      title: "批量操作",
                      message: `确认对 ${selectedOrders.length} 个订单执行操作？`,
                      onConfirm: () => {
                        toast.success(`已处理 ${selectedOrders.length} 个订单`);
                        setSelectedOrders([]);
                      }
                    });
                  }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black text-[11px] font-bold shadow-[0_0_15px_rgba(204,255,0,0.4)]"
                >
                  批量处理
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 确认对话框 */}
      <AnimatePresence>
        {confirmAction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setConfirmAction(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 max-w-sm w-full"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                </div>
                <h3 className="text-base font-black text-gray-900">{confirmAction.title}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-6">{confirmAction.message}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirmAction(null)}
                  className="flex-1 h-11 rounded-xl border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    confirmAction.onConfirm();
                    setConfirmAction(null);
                  }}
                  className="flex-1 h-11 rounded-xl bg-black text-[#CCFF00] font-bold"
                >
                  确认
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 订单详情弹窗 */}
      <AnimatePresence>
        {showOrderDetail && selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end"
            onClick={() => setShowOrderDetail(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-black text-gray-900">订单详情</h3>
                  <button
                    onClick={() => setShowOrderDetail(false)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

                {/* 快捷操作按钮 */}
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      toast.success("正在生成打印页面...");
                      setTimeout(() => {
                        toast.success("打印预览已打开");
                      }, 800);
                    }}
                    className="flex-1 h-9 rounded-lg border-2 border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 flex items-center justify-center gap-1"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    打印
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`订单号：${selectedOrder.id}`);
                      toast.success("订单信息已复制");
                    }}
                    className="flex-1 h-9 rounded-lg border-2 border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 flex items-center justify-center gap-1"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    分享
                  </button>
                </div>
              </div>

              {/* FUL 吸底占位：决策按钮 sticky bottom-0，底部需要留出 96px 空间避免遮挡最后一条操作历史 */}
              <div className="p-4 pb-24 space-y-3 bg-gray-50">
                {/* 订单基本信息 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-gray-900">订单号</span>
                    <span className="text-sm font-mono text-gray-700">{selectedOrder.id}</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-gray-900">下单时间</span>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{formatRelativeTime(selectedOrder.orderDate)}</div>
                      <div className="text-[10px] text-gray-400">{selectedOrder.orderDate}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-900">订单状态</span>
                    <div className="flex items-center gap-2">
                      {selectedOrder.tags && selectedOrder.tags.map((tag: string) => {
                        const tagInfo = orderTagsConfig[tag];
                        return (
                          <span key={tag} className={`px-2 py-1 rounded text-[9px] font-bold ${tagInfo.color}`}>
                            {tagInfo.text}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 商品信息 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="text-sm font-bold text-gray-900 mb-3">商品信息</h4>
                  <div className="flex gap-3">
                    <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                      <img src={selectedOrder.productImage} alt={selectedOrder.productName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-sm font-bold text-gray-900 mb-2">{selectedOrder.productName}</h5>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">数量</span>
                          <span className="text-gray-900 font-medium">×{selectedOrder.quantity}</span>
                        </div>
                        {selectedOrder.unitPrice && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-500">单价</span>
                            <span className="text-gray-900 font-medium">¥{selectedOrder.unitPrice}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 项目和渠道信息 */}
                {(selectedOrder.projectName || selectedOrder.channel || selectedOrder.destination) && (
                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <h4 className="text-sm font-bold text-gray-900 mb-3">订单信息</h4>
                    <div className="space-y-2">
                      {selectedOrder.projectName && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">所属项目</span>
                          <span className="text-gray-900 font-medium">{selectedOrder.projectName}</span>
                        </div>
                      )}
                      {selectedOrder.channel && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">收单渠道</span>
                          <span className="text-gray-900 font-medium">{selectedOrder.channel}</span>
                        </div>
                      )}
                      {selectedOrder.destination && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">发货去向</span>
                          <span className="text-gray-900 font-medium">{selectedOrder.destination}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 履约处理 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-gray-700" />
                      履约处理
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-[9px] font-black ${
                      isActionableOrder(selectedOrder) ? "bg-[#CCFF00] text-black" : "bg-gray-100 text-gray-500"
                    }`}>
                      {isActionableOrder(selectedOrder) ? "待处理" : "已流转"}
                    </span>
                  </div>

                  <div className="rounded-lg bg-gray-50 border border-gray-100 p-3 mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 font-bold">下一步</span>
                      <span className="text-sm text-gray-900 font-black">{getNextStepText(selectedOrder)}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {selectedOrder.fulfillmentType && (
                        <div className="bg-white rounded-lg p-2 border border-gray-100">
                          <div className="text-[10px] text-gray-400 mb-1">履约方式</div>
                          <div className="font-bold text-gray-800">
                            {selectedOrder.fulfillmentType === "from-stock" ? "库存发货" : selectedOrder.fulfillmentType === "dropship" ? "一件代发" : "递交上级"}
                          </div>
                        </div>
                      )}
                      {selectedOrder.destination && (
                        <div className="bg-white rounded-lg p-2 border border-gray-100">
                          <div className="text-[10px] text-gray-400 mb-1">发货去向</div>
                          <div className="font-bold text-gray-800 line-clamp-1">{selectedOrder.destination}</div>
                        </div>
                      )}
                      {selectedOrder.channel && (
                        <div className="bg-white rounded-lg p-2 border border-gray-100">
                          <div className="text-[10px] text-gray-400 mb-1">收单渠道</div>
                          <div className="font-bold text-gray-800">{selectedOrder.channel}</div>
                        </div>
                      )}
                      {selectedOrder.relatedOrderId && (
                        <div className="bg-white rounded-lg p-2 border border-gray-100">
                          <div className="text-[10px] text-gray-400 mb-1">关联订单</div>
                          <div className="font-bold text-blue-700">{selectedOrder.relatedOrderId}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {selectedOrder.type === "sales" && selectedOrder.status === "awaiting-decision" && (
                    <div className="mb-1 rounded-lg bg-[#FFF8D6] border border-[#CCFF00]/30 px-3 py-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-700">
                        <Truck className="w-3.5 h-3.5 text-[#78A900]" />
                        请在页面底部选择履约方式（从库存发货 / 一件代发 / 汇总上级）
                      </div>
                    </div>
                  )}

                  {selectedOrder.type === "procurement" && (selectedOrder.status === "confirmed" || selectedOrder.status === "in_transit" || selectedOrder.status === "arrived") && (
                    <div className="mb-1 rounded-lg bg-[#FFF8D6] border border-[#CCFF00]/30 px-3 py-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-700">
                        <Truck className="w-3.5 h-3.5 text-[#78A900]" />
                        请在页面底部选择：{selectedOrder.status === "arrived" ? "查看物流 / 确认入库" : "查看物流 / 催发货"}
                      </div>
                    </div>
                  )}

                  {selectedOrder.type === "subordinate" && selectedOrder.status === "confirmed" && (
                    <div className="mb-1 rounded-lg bg-[#FFF8D6] border border-[#CCFF00]/30 px-3 py-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-700">
                        <Truck className="w-3.5 h-3.5 text-[#78A900]" />
                        请在页面底部选择履约方式（云仓 / 实体仓 / 代发 / 递交上级）
                      </div>
                    </div>
                  )}
                </div>

                {/* 金额信息 - 赛博朋克风格 */}
                <div className="bg-gradient-to-br from-black via-gray-900 to-black rounded-xl p-4 text-white relative overflow-hidden">
                  {/* 网格背景 */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.5)_1px,transparent_1px)] bg-[size:12px_12px]"></div>
                  </div>
                  {/* 光晕装饰 */}
                  <div className="absolute top-3 right-3 w-16 h-16 bg-[#CCFF00]/10 rounded-full blur-2xl"></div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign className="w-4 h-4 text-[#CCFF00]" />
                      <h4 className="text-sm font-bold">💰 金额明细</h4>
                    </div>
                  <div className="space-y-2">
                    {selectedOrder.totalCost && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">订单总额</span>
                        <span className="text-lg font-black">¥{selectedOrder.totalCost}</span>
                      </div>
                    )}
                    {selectedOrder.customerPaid && (
                      <>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-300">客户支付</span>
                          <span className="text-lg font-black">¥{selectedOrder.customerPaid}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-700">
                          <span className="text-gray-300">我的成本</span>
                          <span className="text-sm">¥{selectedOrder.cost}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#CCFF00]">我的利润</span>
                          <span className="text-lg font-black text-[#CCFF00]">¥{selectedOrder.profit}</span>
                        </div>
                      </>
                    )}
                    {selectedOrder.orderAmount && (
                      <>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-300">订单金额</span>
                          <span className="text-lg font-black">¥{selectedOrder.orderAmount}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-700">
                          <span className="text-[#CCFF00]">我的佣金</span>
                          <span className="text-lg font-black text-[#CCFF00]">¥{selectedOrder.myCommission}</span>
                        </div>
                      </>
                    )}
                  </div>
                  </div>
                </div>

                {/* 订单备注 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-bold text-gray-900">📝 订单备注</h4>
                    <button
                      onClick={() => {
                        const note = prompt("添加备注：", selectedOrder.note || "");
                        if (note !== null) {
                          toast.success("备注已保存");
                        }
                      }}
                      className="text-xs text-blue-600 font-bold hover:underline"
                    >
                      {selectedOrder.note ? "编辑" : "添加"}
                    </button>
                  </div>
                  {selectedOrder.note ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                      <p className="text-sm text-gray-700">{selectedOrder.note}</p>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-sm text-gray-400">暂无备注</p>
                    </div>
                  )}
                </div>

                {/* 操作历史 - 赛博朋克时间轴 */}
                {selectedOrder.operationHistory && selectedOrder.operationHistory.length > 0 && (
                  <div className="bg-gradient-to-br from-black via-gray-900 to-black rounded-xl p-4 text-white relative overflow-hidden">
                    {/* 网格背景 */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.5)_1px,transparent_1px)] bg-[size:12px_12px]"></div>
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-4">
                        <Clock className="w-4 h-4 text-[#CCFF00]" />
                        <h4 className="text-sm font-bold">⏱️ 操作历史</h4>
                      </div>

                      <div className="space-y-3">
                        {selectedOrder.operationHistory.map((record, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex gap-3 relative"
                          >
                            {/* 时间轴线 */}
                            {index < selectedOrder.operationHistory!.length - 1 && (
                              <div className="absolute left-[9px] top-6 w-[2px] h-full bg-gradient-to-b from-[#CCFF00]/50 to-transparent"></div>
                            )}

                            {/* 时间点 */}
                            <div className="relative flex-shrink-0">
                              <div className="w-5 h-5 rounded-full bg-[#CCFF00] border-2 border-black flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-black"></div>
                              </div>
                              {index === 0 && (
                                <motion.div
                                  className="absolute inset-0 rounded-full bg-[#CCFF00]"
                                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                  transition={{ duration: 2, repeat: Infinity }}
                                ></motion.div>
                              )}
                            </div>

                            {/* 内容 */}
                            <div className="flex-1 pb-3">
                              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                                <div className="flex items-start justify-between mb-1">
                                  <span className="text-sm font-bold text-white">{record.action}</span>
                                  <span className="text-[10px] text-gray-400 font-mono">{record.time}</span>
                                </div>
                                <div className="text-xs text-gray-300">
                                  操作人：<span className="text-[#CCFF00]">{record.operator}</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ========== FUL 履约吸底操作栏（sticky bottom-0 滚动常驻） ==========
                   3 类订单决策按钮：sales awaiting-decision / procurement confirmed/in_transit/arrived / subordinate confirmed
                   原按钮组已从「履约处理」卡片移除，并在原位加了"请在页面底部操作"引导提示
                   - safe area: pb-[env(safe-area-inset-bottom)] 适配刘海屏
                   - z-20: 比内容区高，不被赛博朋克卡的绝对定位背景遮住
                   - top border + shadow: 视觉分割明确
              */}
              {(
                (selectedOrder.type === "sales" && selectedOrder.status === "awaiting-decision") ||
                (selectedOrder.type === "procurement" && (selectedOrder.status === "confirmed" || selectedOrder.status === "in_transit" || selectedOrder.status === "arrived")) ||
                (selectedOrder.type === "subordinate" && selectedOrder.status === "confirmed")
              ) && (
                <div className="sticky bottom-0 z-20 border-t border-gray-100 bg-white/95 backdrop-blur-sm px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-[0_-4px_14px_rgba(0,0,0,0.06)]">
                  {/* 小把手：提示这是吸底操作条 */}
                  <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-gray-200"></div>

                  {/* sales 待决策：3 列主按钮 */}
                  {selectedOrder.type === "sales" && selectedOrder.status === "awaiting-decision" && (
                    <div className="grid grid-cols-3 gap-2">
                      {["从库存发货", "一件代发", "汇总上级"].map(label => (
                        <button
                          key={label}
                          onClick={() => {
                            setConfirmAction({
                              title: label,
                              message: `确认执行${label}？`,
                              onConfirm: () => toast.success(`已选择${label}`)
                            });
                          }}
                          className="h-11 rounded-xl border border-gray-200 text-[11px] font-bold text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-transform"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* procurement 状态：2 列（左看物流 = 边框；右主操作 = 黑色霓虹） */}
                  {selectedOrder.type === "procurement" && (selectedOrder.status === "confirmed" || selectedOrder.status === "in_transit" || selectedOrder.status === "arrived") && (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setLogisticsOrderId(selectedOrder.id);
                          setShowLogistics(true);
                        }}
                        className="h-11 rounded-xl border border-gray-200 text-[11px] font-bold text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-transform"
                      >
                        查看物流
                      </button>
                      <button
                        onClick={() => toast.success(selectedOrder.status === "arrived" ? "已确认入库" : "已提醒供应商发货")}
                        className="h-11 rounded-xl bg-black text-[#CCFF00] text-[11px] font-bold active:scale-[0.98] transition-transform"
                      >
                        {selectedOrder.status === "arrived" ? "确认入库" : "催发货"}
                      </button>
                    </div>
                  )}

                  {/* subordinate 已确认：4 列 2×2 */}
                  {selectedOrder.type === "subordinate" && selectedOrder.status === "confirmed" && (
                    <div className="grid grid-cols-2 gap-2">
                      {["云仓发货", "实体仓发货", "一件代发", "递交上级"].map(label => (
                        <button
                          key={label}
                          onClick={() => toast.success(`已选择${label}`)}
                          className="h-11 rounded-xl border border-gray-200 text-[11px] font-bold text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-transform"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 物流详情弹窗 */}
      <AnimatePresence>
        {showLogistics && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end"
            onClick={() => setShowLogistics(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
                <div>
                  <h3 className="text-base font-black text-gray-900">物流详情</h3>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">订单号：{logisticsOrderId}</p>
                </div>
                <button
                  onClick={() => setShowLogistics(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="p-4 space-y-4 bg-gray-50">
                {/* 物流公司信息 */}
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl p-4 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <Truck className="w-5 h-5" />
                      <span className="text-sm font-bold">顺丰速运</span>
                    </div>
                    <p className="text-2xl font-black mb-1">SF1234567890</p>
                    <p className="text-xs text-white/80 font-medium">运单号（点击复制）</p>
                  </div>
                </div>

                {/* 物流轨迹 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="text-sm font-bold text-gray-900 mb-4">物流轨迹</h4>

                  <div className="space-y-4">
                    {[
                      { time: "2026-04-03 15:30", status: "已送达", desc: "您的快件已签收，感谢使用顺丰速运", active: true },
                      { time: "2026-04-03 09:15", status: "派送中", desc: "快件正在派送中，快递员：张师傅 13800138000", active: false },
                      { time: "2026-04-03 06:20", status: "运输中", desc: "快件到达【广州天河中转场】", active: false },
                      { time: "2026-04-02 22:45", status: "运输中", desc: "快件离开【深圳龙岗集散中心】", active: false },
                      { time: "2026-04-02 18:30", status: "已揽收", desc: "快件已由【深圳龙岗营业点】揽收", active: false },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${
                            item.active
                              ? "bg-gradient-to-br from-[#CCFF00] to-[#B8E600] shadow-[0_0_10px_rgba(204,255,0,0.5)]"
                              : "bg-gray-300"
                          }`}></div>
                          {idx < 4 && (
                            <div className={`w-0.5 h-full mt-1 ${item.active ? "bg-[#CCFF00]" : "bg-gray-200"}`}></div>
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-sm font-bold ${item.active ? "text-black" : "text-gray-700"}`}>
                              {item.status}
                            </span>
                            {item.active && (
                              <span className="px-2 py-0.5 rounded-full bg-[#CCFF00] text-black text-[9px] font-black">
                                最新
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mb-1">{item.desc}</p>
                          <p className="text-[10px] text-gray-400 font-medium">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("SF1234567890");
                      toast.success("运单号已复制");
                    }}
                    className="h-11 rounded-xl border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 flex items-center justify-center gap-2"
                  >
                    <div className="w-4 h-4 border-2 border-current rounded"></div>
                    复制运单号
                  </button>
                  <button
                    onClick={() => toast.info("拨打物流电话")}
                    className="h-11 rounded-xl bg-black text-[#CCFF00] font-bold"
                  >
                    联系快递员
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 导出选项弹窗 */}
      <AnimatePresence>
        {showExportOptions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end"
            onClick={() => setShowExportOptions(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
                <h3 className="text-base font-black text-gray-900">导出订单数据</h3>
                <button
                  onClick={() => setShowExportOptions(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="p-4 space-y-4 bg-gray-50">
                {/* 导出范围 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="text-sm font-bold text-gray-900 mb-3">导出范围</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        toast.success(`已导出当前筛选的 ${allOrders.length} 个订单`);
                        setShowExportOptions(false);
                      }}
                      className="w-full p-3 rounded-lg border-2 border-gray-200 hover:border-black hover:bg-gray-50 text-left"
                    >
                      <p className="text-sm font-bold text-gray-900">当前筛选结果</p>
                      <p className="text-xs text-gray-500 mt-1">导出 {allOrders.length} 个订单</p>
                    </button>
                    {batchMode && selectedOrders.length > 0 && (
                      <button
                        onClick={() => {
                          toast.success(`已导出选中的 ${selectedOrders.length} 个订单`);
                          setShowExportOptions(false);
                          setSelectedOrders([]);
                        }}
                        className="w-full p-3 rounded-lg border-2 border-black bg-black text-white"
                      >
                        <p className="text-sm font-bold">已选订单</p>
                        <p className="text-xs text-gray-400 mt-1">导出 {selectedOrders.length} 个订单</p>
                      </button>
                    )}
                    <button
                      onClick={() => {
                        const total = procurementOrders.length + salesOrders.length + subordinateOrders.length;
                        toast.success(`已导出全部 ${total} 个订单`);
                        setShowExportOptions(false);
                      }}
                      className="w-full p-3 rounded-lg border-2 border-gray-200 hover:border-black hover:bg-gray-50 text-left"
                    >
                      <p className="text-sm font-bold text-gray-900">全部订单</p>
                      <p className="text-xs text-gray-500 mt-1">导出 {procurementOrders.length + salesOrders.length + subordinateOrders.length} 个订单</p>
                    </button>
                  </div>
                </div>

                {/* 导出格式 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="text-sm font-bold text-gray-900 mb-3">导出格式</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { format: "Excel", desc: ".xlsx 表格", icon: "📊" },
                      { format: "CSV", desc: ".csv 文件", icon: "📄" },
                      { format: "PDF", desc: ".pdf 文档", icon: "📋" },
                      { format: "JSON", desc: ".json 数据", icon: "💾" },
                    ].map(item => (
                      <button
                        key={item.format}
                        onClick={() => {
                          toast.success(`正在生成 ${item.format} 文件...`);
                          setTimeout(() => {
                            toast.success(`${item.format} 文件已生成`);
                            setShowExportOptions(false);
                          }, 1000);
                        }}
                        className="p-3 rounded-lg border-2 border-gray-200 hover:border-black hover:bg-gray-50 text-left"
                      >
                        <p className="text-xl mb-1">{item.icon}</p>
                        <p className="text-sm font-bold text-gray-900">{item.format}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 导出内容选项 */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <h4 className="text-sm font-bold text-gray-900 mb-3">包含内容</h4>
                  <div className="space-y-2">
                    {[
                      { label: "订单基本信息", checked: true },
                      { label: "商品详情", checked: true },
                      { label: "金额明细", checked: true },
                      { label: "物流信息", checked: false },
                      { label: "订单备注", checked: false },
                      { label: "关联订单", checked: false },
                    ].map((item, idx) => (
                      <label key={idx} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={item.checked}
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span className="text-sm text-gray-700">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 快捷导出按钮 */}
                <button
                  onClick={() => {
                    toast.success("正在生成导出文件...");
                    setTimeout(() => {
                      toast.success("导出成功！");
                      setShowExportOptions(false);
                    }, 1500);
                  }}
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-black to-gray-800 text-[#CCFF00] font-bold shadow-lg"
                >
                  立即导出
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 快捷操作菜单 */}
      <AnimatePresence>
        {showQuickActions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowQuickActions(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-20 right-4 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden w-64"
            >
              <div className="bg-gradient-to-br from-black to-gray-800 p-4 text-white">
                <h4 className="font-bold text-sm mb-1">快捷操作</h4>
                <p className="text-xs text-gray-400">Quick Actions</p>
              </div>

              <div className="p-2">
                {[
                  {
                    icon: <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />,
                    label: "刷新数据",
                    desc: "重新加载订单",
                    action: () => {
                      setIsRefreshing(true);
                      toast.loading("正在刷新订单数据...");
                      setShowQuickActions(false);
                      setTimeout(() => {
                        setIsRefreshing(false);
                        toast.success("刷新成功！");
                      }, 1500);
                    }
                  },
                  {
                    icon: <BarChart3 className="w-4 h-4" />,
                    label: "查看统计",
                    desc: "订单数据分析",
                    action: () => {
                      setShowStats(true);
                      setShowQuickActions(false);
                    }
                  },
                  {
                    icon: <DollarSign className="w-4 h-4" />,
                    label: "导出数据",
                    desc: "导出订单明细",
                    action: () => {
                      setShowExportOptions(true);
                      setShowQuickActions(false);
                    }
                  },
                  {
                    icon: <AlertCircle className="w-4 h-4" />,
                    label: "异常订单",
                    desc: "查看问题订单",
                    action: () => {
                      setFilterStatus("pending");
                      toast.info("已切换到待处理订单");
                      setShowQuickActions(false);
                    }
                  },
                  {
                    icon: <Clock className="w-4 h-4" />,
                    label: "今日订单",
                    desc: "查看今天的订单",
                    action: () => {
                      setDateRange("today");
                      toast.info("已切换到今日订单");
                      setShowQuickActions(false);
                    }
                  },
                  {
                    icon: <CheckCircle2 className="w-4 h-4" />,
                    label: "批量模式",
                    desc: "批量处理订单",
                    action: () => {
                      setBatchMode(true);
                      toast.info("已开启批量模式");
                      setShowQuickActions(false);
                    }
                  },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={item.action}
                    className="w-full p-3 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-3 text-left"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center text-gray-700">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
