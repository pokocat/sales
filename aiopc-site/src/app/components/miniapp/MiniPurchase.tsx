import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
  Users,
  BarChart3,
  ChevronDown,
  Star,
  Box,
  Truck,
  Calendar,
} from "lucide-react";

interface MiniPurchaseProps {
  onBack: () => void;
}

interface PurchaseOrder {
  id: string;
  supplier: string;
  product: string;
  quantity: number;
  price: number;
  status: "pending" | "confirmed" | "shipped" | "completed";
  orderDate: string;
  estimatedDelivery: string;
  category: string;
  rating: number;
}

export function MiniPurchase({ onBack }: MiniPurchaseProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "suppliers">("overview");
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "confirmed" | "shipped" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNewOrder, setShowNewOrder] = useState(false);

  // Mock data - 采购订单
  const purchaseOrders: PurchaseOrder[] = [
    {
      id: "PO2024001",
      supplier: "深圳优选供应商",
      product: "智能手环 Pro",
      quantity: 500,
      price: 12500,
      status: "pending",
      orderDate: "2024-04-01",
      estimatedDelivery: "2024-04-08",
      category: "数码3C",
      rating: 4.8,
    },
    {
      id: "PO2024002",
      supplier: "广州品质工厂",
      product: "蓝牙耳机 Mini",
      quantity: 1000,
      price: 28000,
      status: "confirmed",
      orderDate: "2024-03-30",
      estimatedDelivery: "2024-04-05",
      category: "数码3C",
      rating: 4.9,
    },
    {
      id: "PO2024003",
      supplier: "杭州时尚供应链",
      product: "运动背包系列",
      quantity: 300,
      price: 15000,
      status: "shipped",
      orderDate: "2024-03-28",
      estimatedDelivery: "2024-04-03",
      category: "箱包配饰",
      rating: 4.7,
    },
    {
      id: "PO2024004",
      supplier: "义乌小商品基地",
      product: "创意文具套装",
      quantity: 800,
      price: 6400,
      status: "completed",
      orderDate: "2024-03-25",
      estimatedDelivery: "2024-03-30",
      category: "文具用品",
      rating: 4.6,
    },
  ];

  // Mock data - 统计数据
  const stats = {
    totalOrders: 156,
    pendingOrders: 23,
    totalSpent: 2580000,
    avgDeliveryTime: 5.2,
    activeSuppliers: 45,
    monthlyGrowth: 18.5,
  };

  const filteredOrders = purchaseOrders.filter((order) => {
    const matchesStatus = filterStatus === "all" || order.status === filterStatus;
    const matchesSearch =
      order.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-500";
      case "confirmed":
        return "bg-blue-500";
      case "shipped":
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
      case "shipped":
        return "运输中";
      case "completed":
        return "已完成";
      default:
        return status;
    }
  };

  return (
    <div className="h-full bg-white flex flex-col relative">
      {/* Cyberpunk Header */}
      <div className="bg-gradient-to-br from-black via-gray-900 to-black px-5 pt-14 pb-6 relative overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        </div>

        {/* Neon Glow Lines */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent"></div>

        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-12 left-4 w-9 h-9 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20 hover:bg-[#CCFF00] hover:border-[#CCFF00] transition-all group"
        >
          <ChevronLeft className="w-5 h-5 text-white group-hover:text-black transition-colors" />
        </button>

        {/* Title */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#CCFF00] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.4)]">
              <ShoppingCart className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white flex items-center gap-2">
                🛒 进货采购
              </h1>
              <p className="text-xs text-gray-400 font-medium mt-0.5">
                Purchase Management
              </p>
            </div>
          </div>

          {/* Quick Action */}
          <button
            onClick={() => setShowNewOrder(true)}
            className="w-10 h-10 bg-[#CCFF00] rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Stats Cards - Compact Row */}
        <div className="mt-6 grid grid-cols-3 gap-3 relative z-10">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Package className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span className="text-[10px] text-gray-400 font-bold">订单总数</span>
            </div>
            <p className="text-xl font-black text-white">{stats.totalOrders}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span className="text-[10px] text-gray-400 font-bold">待处理</span>
            </div>
            <p className="text-xl font-black text-amber-400">{stats.pendingOrders}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span className="text-[10px] text-gray-400 font-bold">增长率</span>
            </div>
            <p className="text-xl font-black text-[#CCFF00]">+{stats.monthlyGrowth}%</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 bg-white sticky top-0 z-20">
        {[
          { id: "overview", label: "📊 数据概览", icon: BarChart3 },
          { id: "orders", label: "📦 采购订单", icon: Package },
          { id: "suppliers", label: "👥 供应商", icon: Users },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 px-3 py-2.5 rounded-xl font-bold text-xs transition-all ${
              activeTab === tab.id
                ? "bg-black text-[#CCFF00] shadow-lg"
                : "bg-gray-50 text-gray-500 hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-5 space-y-4"
            >
              {/* Financial Overview */}
              <div className="bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.5)_1px,transparent_1px)] bg-[size:15px_15px]"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <DollarSign className="w-5 h-5 text-[#CCFF00]" />
                    <h3 className="text-sm font-black text-white">💰 采购总额</h3>
                  </div>
                  <p className="text-4xl font-black text-[#CCFF00] mb-2">
                    ¥{(stats.totalSpent / 10000).toFixed(1)}万
                  </p>
                  <p className="text-xs text-gray-400">本月累计采购金额</p>
                </div>

                <div className="absolute top-5 right-5 w-16 h-16 bg-[#CCFF00]/10 rounded-full blur-2xl"></div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border-2 border-gray-100 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Truck className="w-4 h-4 text-blue-500" />
                    <span className="text-[11px] text-gray-500 font-bold">平均交付</span>
                  </div>
                  <p className="text-2xl font-black text-black">{stats.avgDeliveryTime}天</p>
                  <div className="flex items-center gap-1 mt-2">
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                    <span className="text-[10px] text-gray-400 font-bold">优秀</span>
                  </div>
                </div>

                <div className="bg-white border-2 border-gray-100 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span className="text-[11px] text-gray-500 font-bold">合作供应商</span>
                  </div>
                  <p className="text-2xl font-black text-black">{stats.activeSuppliers}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: "88%" }}></div>
                    </div>
                    <span className="text-[10px] text-gray-400 font-bold">活跃</span>
                  </div>
                </div>
              </div>

              {/* Category Distribution */}
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-4">
                <h3 className="text-sm font-black text-black mb-4 flex items-center gap-2">
                  📂 品类分布
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "数码3C", value: 45, color: "#3B82F6" },
                    { name: "箱包配饰", value: 25, color: "#A855F7" },
                    { name: "文具用品", value: 18, color: "#F59E0B" },
                    { name: "其他", value: 12, color: "#6B7280" },
                  ].map((category, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-gray-700">{category.name}</span>
                        <span className="text-xs font-black text-black">{category.value}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${category.value}%` }}
                          transition={{ delay: i * 0.1, duration: 0.5 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: category.color }}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "orders" && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pb-6"
            >
              {/* Search & Filter Bar */}
              <div className="px-5 py-4 space-y-3 bg-gray-50 border-b border-gray-100">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索订单、供应商、商品..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium focus:border-[#CCFF00] focus:outline-none transition-colors"
                  />
                </div>

                {/* Status Filter */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {[
                    { id: "all", label: "全部", count: purchaseOrders.length },
                    { id: "pending", label: "待确认", count: purchaseOrders.filter((o) => o.status === "pending").length },
                    { id: "confirmed", label: "已确认", count: purchaseOrders.filter((o) => o.status === "confirmed").length },
                    { id: "shipped", label: "运输中", count: purchaseOrders.filter((o) => o.status === "shipped").length },
                    { id: "completed", label: "已完成", count: purchaseOrders.filter((o) => o.status === "completed").length },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setFilterStatus(filter.id as any)}
                      className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                        filterStatus === filter.id
                          ? "bg-black text-[#CCFF00]"
                          : "bg-white text-gray-600 border border-gray-200"
                      }`}
                    >
                      {filter.label} ({filter.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Orders List */}
              <div className="px-5 pt-4 space-y-3">
                {filteredOrders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-[#CCFF00] transition-all"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-black text-gray-900">{order.id}</span>
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(order.status)} animate-pulse`}></div>
                          <span className="text-xs font-bold text-gray-500">{getStatusText(order.status)}</span>
                        </div>
                        <h4 className="text-sm font-black text-black">{order.product}</h4>
                        <p className="text-xs text-gray-500 font-medium mt-0.5 flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {order.supplier}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-bold text-gray-700">{order.rating}</span>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2">
                        <Box className="w-4 h-4 text-blue-500" />
                        <div>
                          <p className="text-[10px] text-gray-500 font-bold">数量</p>
                          <p className="text-xs font-black text-black">{order.quantity} 件</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2">
                        <DollarSign className="w-4 h-4 text-green-500" />
                        <div>
                          <p className="text-[10px] text-gray-500 font-bold">金额</p>
                          <p className="text-xs font-black text-black">¥{order.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="flex items-center gap-2 mb-4 bg-gradient-to-r from-gray-50 to-transparent rounded-xl p-2">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-[10px] text-gray-500 font-bold">
                        下单: {order.orderDate}
                      </span>
                      <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                      <span className="text-[10px] text-gray-500 font-bold">
                        预计: {order.estimatedDelivery}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      {order.status === "pending" && (
                        <>
                          <button className="flex-1 py-2 bg-[#CCFF00] text-black rounded-xl text-xs font-black hover:bg-[#B8E600] transition-colors">
                            ✓ 确认订单
                          </button>
                          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors">
                            取消
                          </button>
                        </>
                      )}
                      {order.status === "confirmed" && (
                        <button className="w-full py-2 bg-blue-500 text-white rounded-xl text-xs font-black hover:bg-blue-600 transition-colors">
                          📍 追踪物流
                        </button>
                      )}
                      {order.status === "shipped" && (
                        <button className="w-full py-2 bg-purple-500 text-white rounded-xl text-xs font-black hover:bg-purple-600 transition-colors">
                          📦 查看详情
                        </button>
                      )}
                      {order.status === "completed" && (
                        <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors">
                          查看订单详情
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "suppliers" && (
            <motion.div
              key="suppliers"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-5 space-y-3"
            >
              {/* Top Suppliers */}
              {[
                { name: "深圳优选供应商", category: "数码3C", orders: 45, rating: 4.8, totalValue: 580000, status: "gold" },
                { name: "广州品质工厂", category: "数码3C", orders: 38, rating: 4.9, totalValue: 520000, status: "gold" },
                { name: "杭州时尚供应链", category: "箱包配饰", orders: 32, rating: 4.7, totalValue: 380000, status: "silver" },
                { name: "义乌小商品基地", category: "文具用品", orders: 28, rating: 4.6, totalValue: 220000, status: "silver" },
              ].map((supplier, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-[#CCFF00] transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-black text-black">{supplier.name}</h4>
                        {supplier.status === "gold" && (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-black rounded-full">
                            🏆 金牌
                          </span>
                        )}
                        {supplier.status === "silver" && (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-[10px] font-black rounded-full">
                            🥈 银牌
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 font-medium">{supplier.category}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-sm font-black text-gray-900">{supplier.rating}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-gradient-to-br from-blue-50 to-transparent rounded-xl p-2">
                      <p className="text-[10px] text-gray-500 font-bold mb-0.5">订单数</p>
                      <p className="text-sm font-black text-black">{supplier.orders}</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-transparent rounded-xl p-2 col-span-2">
                      <p className="text-[10px] text-gray-500 font-bold mb-0.5">采购总额</p>
                      <p className="text-sm font-black text-black">¥{(supplier.totalValue / 10000).toFixed(1)}万</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-black text-[#CCFF00] rounded-xl text-xs font-black hover:bg-gray-900 transition-colors">
                      🛒 立即采购
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors">
                      详情
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* New Order Modal */}
      {showNewOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="w-full bg-white rounded-t-3xl p-6 pb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-black">➕ 新建采购单</h3>
              <button
                onClick={() => setShowNewOrder(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-600 mb-2 block">选择供应商</label>
                <div className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-medium flex items-center justify-between">
                  <span className="text-gray-400">请选择供应商</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 mb-2 block">商品名称</label>
                <input
                  type="text"
                  placeholder="输入商品名称"
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-medium focus:border-[#CCFF00] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-2 block">采购数量</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-medium focus:border-[#CCFF00] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-2 block">单价(元)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-medium focus:border-[#CCFF00] focus:outline-none"
                  />
                </div>
              </div>
              <button className="w-full py-3.5 bg-[#CCFF00] text-black rounded-xl text-sm font-black hover:bg-[#B8E600] transition-colors">
                ✓ 提交采购单
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// Missing import
function Building({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
      <path d="M9 22v-4h6v4"></path>
      <path d="M8 6h.01"></path>
      <path d="M16 6h.01"></path>
      <path d="M12 6h.01"></path>
      <path d="M12 10h.01"></path>
      <path d="M12 14h.01"></path>
      <path d="M16 10h.01"></path>
      <path d="M16 14h.01"></path>
      <path d="M8 10h.01"></path>
      <path d="M8 14h.01"></path>
    </svg>
  );
}
