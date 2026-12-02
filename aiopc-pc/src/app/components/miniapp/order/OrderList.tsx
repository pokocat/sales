import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  TruckIcon,
  Search,
  Filter,
  ChevronRight,
  MapPin,
  User,
  Calendar,
  DollarSign,
} from "lucide-react";
import { OrderDetail } from "./OrderDetail";

interface OrderListProps {
  agentName?: string;
}

// 订单状态类型
type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

// 模拟订单数据
const mockOrders = [
  {
    id: "ORD202604100001",
    productName: "雅诗兰黛小棕瓶精华 50ml",
    productImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
    quantity: 10,
    totalAmount: 5800,
    status: "shipped" as OrderStatus,
    deliveryType: "agent-customer",
    customerName: "张三",
    customerPhone: "138****8888",
    customerAddress: "广东省广州市天河区XXX",
    shippingFee: 0,
    trackingNumber: "SF1234567890",
    createdAt: "2024-04-10 14:30",
    updatedAt: "2024-04-10 16:45",
    estimatedDelivery: "2024-04-12",
  },
  {
    id: "ORD202604100002",
    productName: "SK-II神仙水 230ml",
    productImage: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
    quantity: 5,
    totalAmount: 4250,
    status: "processing" as OrderStatus,
    deliveryType: "agent-self",
    agentAddress: "广东省深圳市南山区XXX",
    shippingFee: 0,
    createdAt: "2024-04-10 10:20",
    updatedAt: "2024-04-10 10:20",
  },
  {
    id: "ORD202604090003",
    productName: "兰蔻小黑瓶精华 100ml",
    productImage: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400",
    quantity: 8,
    totalAmount: 6240,
    status: "delivered" as OrderStatus,
    deliveryType: "platform",
    platformWarehouse: "广州仓",
    shippingFee: 0,
    createdAt: "2024-04-09 16:00",
    updatedAt: "2024-04-09 18:30",
    deliveredAt: "2024-04-09 18:30",
  },
  {
    id: "ORD202604090004",
    productName: "海蓝之谜精华面霜 60ml",
    productImage: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400",
    quantity: 3,
    totalAmount: 8970,
    status: "pending" as OrderStatus,
    deliveryType: "agent-customer",
    customerName: "李四",
    customerPhone: "139****9999",
    customerAddress: "北京市朝阳区XXX",
    shippingFee: 18,
    createdAt: "2024-04-09 09:15",
    updatedAt: "2024-04-09 09:15",
  },
  {
    id: "ORD202604080005",
    productName: "资生堂红腰子精华 150ml",
    productImage: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400",
    quantity: 12,
    totalAmount: 7680,
    status: "cancelled" as OrderStatus,
    deliveryType: "agent-self",
    agentAddress: "上海市浦东新区XXX",
    shippingFee: 0,
    createdAt: "2024-04-08 11:30",
    updatedAt: "2024-04-08 14:20",
    cancelReason: "渠道商取消订单",
  },
];

const statusConfig = {
  pending: {
    label: "待处理",
    icon: Clock,
    color: "text-orange-400",
    bgColor: "bg-orange-500/20",
    borderColor: "border-orange-500/30",
  },
  processing: {
    label: "处理中",
    icon: Package,
    color: "text-blue-400",
    bgColor: "bg-blue-500/20",
    borderColor: "border-blue-500/30",
  },
  shipped: {
    label: "已发货",
    icon: TruckIcon,
    color: "text-purple-400",
    bgColor: "bg-purple-500/20",
    borderColor: "border-purple-500/30",
  },
  delivered: {
    label: "已完成",
    icon: CheckCircle2,
    color: "text-green-400",
    bgColor: "bg-green-500/20",
    borderColor: "border-green-500/30",
  },
  cancelled: {
    label: "已取消",
    icon: XCircle,
    color: "text-gray-400",
    bgColor: "bg-gray-500/20",
    borderColor: "border-gray-500/30",
  },
};

export function OrderList({ agentName = "渠道商001" }: OrderListProps) {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showOrderDetail, setShowOrderDetail] = useState(false);

  // 筛选订单
  const filteredOrders = mockOrders.filter((order) => {
    const matchStatus = selectedStatus === "all" || order.status === selectedStatus;
    const matchSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.customerName &&
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchStatus && matchSearch;
  });

  // 统计数量
  const statusCounts = {
    all: mockOrders.length,
    pending: mockOrders.filter((o) => o.status === "pending").length,
    processing: mockOrders.filter((o) => o.status === "processing").length,
    shipped: mockOrders.filter((o) => o.status === "shipped").length,
    delivered: mockOrders.filter((o) => o.status === "delivered").length,
    cancelled: mockOrders.filter((o) => o.status === "cancelled").length,
  };

  const handleOrderClick = (order: any) => {
    setSelectedOrder(order);
    setShowOrderDetail(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* 顶部标题栏 */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/5 rounded-xl flex items-center justify-center border border-[#CCFF00]/30">
              <Package className="w-6 h-6 text-[#CCFF00]" />
            </div>
            <div>
              <h1 className="text-white font-black text-[18px]">我的订单</h1>
              <p className="text-[11px] text-gray-400">
                共 {mockOrders.length} 个订单
              </p>
            </div>
          </div>

          {/* 搜索框 */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索订单号、商品或客户..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/20 rounded-xl text-[13px] text-white placeholder-gray-500 focus:border-[#CCFF00] focus:outline-none transition-colors"
            />
          </div>

          {/* 状态筛选 */}
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
            <button
              onClick={() => setSelectedStatus("all")}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-[12px] font-bold transition-all ${
                selectedStatus === "all"
                  ? "bg-[#CCFF00] text-black"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              全部 ({statusCounts.all})
            </button>
            {(Object.keys(statusConfig) as OrderStatus[]).map((status) => {
              const config = statusConfig[status];
              const Icon = config.icon;
              return (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-[12px] font-bold transition-all flex items-center gap-1.5 ${
                    selectedStatus === status
                      ? `${config.bgColor} ${config.color} border ${config.borderColor}`
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {config.label} ({statusCounts[status]})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 订单列表 */}
      <div className="p-4 space-y-3">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => {
            const statusInfo = statusConfig[order.status];
            const StatusIcon = statusInfo.icon;

            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden hover:border-[#CCFF00]/50 transition-all"
                onClick={() => handleOrderClick(order)}
              >
                {/* 订单头部 */}
                <div className="p-3 bg-black/30 border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-gray-400">订单号:</span>
                      <span className="text-[12px] text-white font-mono font-bold">
                        {order.id}
                      </span>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${statusInfo.bgColor}`}
                    >
                      <StatusIcon className={`w-3 h-3 ${statusInfo.color}`} />
                      <span className={`text-[10px] font-bold ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 订单内容 */}
                <div className="p-3">
                  {/* 商品信息 */}
                  <div className="flex gap-3 mb-3">
                    <img
                      src={order.productImage}
                      alt={order.productName}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-bold text-[13px] line-clamp-2 mb-2">
                        {order.productName}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-[11px] text-gray-400">
                          x {order.quantity}
                        </div>
                        <div className="text-[#CCFF00] font-black text-[15px]">
                          ¥{order.totalAmount.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 配送信息 */}
                  <div className="space-y-1.5 mb-3 p-2.5 bg-black/20 rounded-lg">
                    {order.deliveryType === "agent-customer" && order.customerName && (
                      <>
                        <div className="flex items-center gap-2 text-[11px]">
                          <User className="w-3.5 h-3.5 text-orange-400" />
                          <span className="text-gray-400">客户:</span>
                          <span className="text-white font-bold">
                            {order.customerName} {order.customerPhone}
                          </span>
                        </div>
                        <div className="flex items-start gap-2 text-[11px]">
                          <MapPin className="w-3.5 h-3.5 text-orange-400 mt-0.5" />
                          <span className="text-gray-400">地址:</span>
                          <span className="text-white flex-1">{order.customerAddress}</span>
                        </div>
                      </>
                    )}
                    {order.deliveryType === "agent-self" && (
                      <div className="flex items-start gap-2 text-[11px]">
                        <MapPin className="w-3.5 h-3.5 text-blue-400 mt-0.5" />
                        <span className="text-gray-400">发至渠道商:</span>
                        <span className="text-white flex-1">{order.agentAddress}</span>
                      </div>
                    )}
                    {order.deliveryType === "platform" && (
                      <div className="flex items-center gap-2 text-[11px]">
                        <Package className="w-3.5 h-3.5 text-green-400" />
                        <span className="text-gray-400">发至平台:</span>
                        <span className="text-white font-bold">
                          {order.platformWarehouse}
                        </span>
                      </div>
                    )}
                    {order.trackingNumber && (
                      <div className="flex items-center gap-2 text-[11px]">
                        <TruckIcon className="w-3.5 h-3.5 text-purple-400" />
                        <span className="text-gray-400">物流单号:</span>
                        <span className="text-white font-mono font-bold">
                          {order.trackingNumber}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 底部信息 */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <div className="text-[10px] text-gray-500">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      {order.createdAt}
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 text-[14px]">暂无订单</p>
          </div>
        )}
      </div>

      {/* 订单详情弹窗 */}
      <OrderDetail
        open={showOrderDetail}
        onClose={() => setShowOrderDetail(false)}
        order={selectedOrder}
      />
    </div>
  );
}
