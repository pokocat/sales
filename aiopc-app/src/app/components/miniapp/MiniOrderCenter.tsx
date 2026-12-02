// 订单中心 - 全部订单/待发货/售后
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Package,
  Truck,
  RotateCcw,
  Clock,
  CheckCircle2,
  XCircle,
  MessageCircle,
  MapPin,
  GitBranch,
  Sparkles,
  ArrowUpDown,
  Filter,
  AlertCircle,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

interface MiniOrderCenterProps {
  onBack: () => void;
}

export function MiniOrderCenter({ onBack }: MiniOrderCenterProps) {
  const [activeTab, setActiveTab] = React.useState<
    "all" | "pending" | "aftersales"
  >("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"time" | "amount" | "status">(
    "time",
  );
  const [showFilters, setShowFilters] = React.useState(false);

  // 模拟订单数据
  const allOrders = [
    {
      id: "ord1",
      orderNo: "OD20240412001",
      buyer: {
        name: "张三",
        wechatName: "张三的店",
        memberLevel: "V3",
        relationLabel: "直属订单",
        phone: "138****5678",
        address: "北京市朝阳区xxx街道xxx号",
      },
      products: [
        {
          name: "智能手表 - 运动健康监测",
          quantity: 2,
          price: 299,
          image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        },
      ],
      totalAmount: 598,
      status: "pending",
      createTime: "2024-04-12 14:30",
      payTime: "2024-04-12 14:32",
    },
    {
      id: "ord2",
      orderNo: "OD20240412002",
      buyer: {
        name: "李四",
        wechatName: "李四优选",
        memberLevel: "V2",
        relationLabel: "一级订单",
        phone: "139****1234",
        address: "上海市浦东新区xxx路xxx号",
      },
      products: [
        {
          name: "无线蓝牙耳机 - 降噪音质王者",
          quantity: 1,
          price: 199,
          image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        },
      ],
      totalAmount: 199,
      status: "shipped",
      createTime: "2024-04-12 10:15",
      payTime: "2024-04-12 10:18",
      shipTime: "2024-04-12 15:30",
      trackingNo: "SF1234567890",
      courier: "顺丰速运",
    },
    {
      id: "ord3",
      orderNo: "OD20240411003",
      buyer: {
        name: "王五",
        wechatName: "王五生活馆",
        memberLevel: "V1",
        relationLabel: "二级订单",
        phone: "186****9999",
        address: "广州市天河区xxx街道xxx号",
      },
      products: [
        {
          name: "便携充电宝 - 20000mAh超大容量",
          quantity: 3,
          price: 89,
          image:
            "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400",
        },
      ],
      totalAmount: 267,
      status: "completed",
      createTime: "2024-04-11 16:45",
      payTime: "2024-04-11 16:48",
      shipTime: "2024-04-11 18:20",
      completeTime: "2024-04-12 09:15",
      trackingNo: "YT9876543210",
      courier: "圆通速递",
    },
    {
      id: "ord4",
      orderNo: "OD20240410004",
      buyer: {
        name: "赵六",
        wechatName: "赵六好物铺",
        memberLevel: "V4",
        relationLabel: "直属订单",
        phone: "159****7777",
        address: "深圳市南山区xxx路xxx号",
      },
      products: [
        {
          name: "智能手表 - 运动健康监测",
          quantity: 1,
          price: 299,
          image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        },
      ],
      totalAmount: 299,
      status: "refunding",
      createTime: "2024-04-10 12:20",
      payTime: "2024-04-10 12:25",
      shipTime: "2024-04-10 16:40",
      refundReason: "商品与描述不符",
      refundAmount: 299,
      refundStatus: "processing",
    },
  ];

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: "待发货",
      shipped: "已发货",
      completed: "已完成",
      cancelled: "已取消",
      refunding: "退款中",
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      pending: "bg-orange-50 text-orange-600 border-orange-200",
      shipped: "bg-blue-50 text-blue-600 border-blue-200",
      completed: "bg-green-50 text-green-600 border-green-200",
      cancelled: "bg-gray-50 text-gray-600 border-gray-200",
      refunding: "bg-red-50 text-red-600 border-red-200",
    };
    return colorMap[status] || "bg-gray-50 text-gray-600 border-gray-200";
  };

  const getRelationSummary = (relationLabel: string) => {
    const relationMap: Record<string, string> = {
      直属订单: "直接下单",
      一级订单: "一级汇总上来",
      二级订单: "二级汇总上来",
    };
    return relationMap[relationLabel] || "关系链路订单";
  };

  const filteredOrders = allOrders.filter((order) => {
    if (activeTab === "pending") return order.status === "pending";
    if (activeTab === "aftersales") return order.status === "refunding";
    return true;
  });

  const pendingCount = allOrders.filter((o) => o.status === "pending").length;
  const aftersalesCount = allOrders.filter(
    (o) => o.status === "refunding",
  ).length;

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">
      {/* Fixed Header with Tab Navigation */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 px-[16px] pt-[16px] pb-8">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Tab Navigation */}
          <div className="flex-1 flex bg-black/10 p-1 rounded-[14px] relative">
            <button
              onClick={() => setActiveTab("all")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "all"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <Package className="w-3 h-3" />
              全部订单
            </button>
            <button
              onClick={() => setActiveTab("pending")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "pending"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <Truck className="w-3 h-3" />
              待发货
              {pendingCount > 0 && (
                <span className="ml-1 text-[9px] bg-black/20 px-1.5 rounded-full">
                  {pendingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("aftersales")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "aftersales"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              售后
              {aftersalesCount > 0 && (
                <span className="ml-1 text-[9px] bg-black/20 px-1.5 rounded-full">
                  {aftersalesCount}
                </span>
              )}
            </button>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-xl p-2.5 shadow-sm">
              <div className="text-[9px] text-gray-500 font-bold mb-0.5">
                总订单
              </div>
              <div className="text-base font-black text-black">
                {allOrders.length}
              </div>
            </div>
            <div className="bg-white rounded-xl p-2.5 shadow-sm">
              <div className="text-[9px] text-gray-500 font-bold mb-0.5">
                总金额
              </div>
              <div className="text-base font-black text-black">
                ¥
                {allOrders
                  .reduce((s, o) => s + o.totalAmount, 0)
                  .toLocaleString()}
              </div>
            </div>
            <div className="bg-white rounded-xl p-2.5 shadow-sm">
              <div className="text-[9px] text-gray-500 font-bold mb-0.5">
                {activeTab === "pending"
                  ? "待发货"
                  : activeTab === "aftersales"
                    ? "退款中"
                    : "已完成"}
              </div>
              <div className="text-base font-black text-green-600">
                {activeTab === "pending"
                  ? pendingCount
                  : activeTab === "aftersales"
                    ? aftersalesCount
                    : allOrders.filter((o) => o.status === "completed").length}
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-black/10 p-2 rounded-[14px] flex items-center gap-2">
            <div className="flex-1 bg-white rounded-[8px] h-7 flex items-center shadow-sm px-[12px]">
              <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索订单号/商品名..."
                className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
            </div>

            <div className="relative bg-white rounded-[8px] h-7 w-7 flex items-center justify-center shadow-sm">
              <ArrowUpDown className="w-2.5 h-2.5 text-gray-600 pointer-events-none absolute" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-transparent w-full h-full opacity-0 cursor-pointer focus:outline-none text-[10px]"
              >
                <option value="time">时间优先</option>
                <option value="amount">金额优先</option>
                <option value="status">状态优先</option>
              </select>
            </div>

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
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        <AnimatePresence mode="wait">
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
            >
              {/* 订单头部 */}
              <div className="bg-gray-50 px-3 py-2 border-b border-gray-100 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 text-[9px]">
                  <span className="font-mono font-black text-gray-900 truncate">
                    {order.orderNo}
                  </span>
                  <span className="text-gray-400">·</span>
                  <Clock className="w-3 h-3 shrink-0 text-gray-500" />
                  <span className="shrink-0 text-gray-600">
                    {order.createTime}
                  </span>
                </div>
                <div
                  className={`shrink-0 px-2 py-1 rounded-lg text-[9px] font-bold border ${getStatusColor(order.status)}`}
                >
                  {getStatusText(order.status)}
                </div>
              </div>

              {/* 商品信息 */}
              <div className="p-3">
                {order.products.map((product, i) => (
                  <div key={i} className="flex gap-3 mb-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-gray-900 line-clamp-2 mb-1">
                        {product.name}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">
                          x{product.quantity}
                        </span>
                        <span className="text-sm font-black text-black">
                          ¥{product.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="bg-gray-50 rounded-lg p-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="relative h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-[#d8dde3] to-[#66717d] flex items-center justify-center text-[10px] font-black text-white">
                      {order.buyer.name.slice(0, 1)}
                      <span className="absolute -bottom-1 -right-1 rounded-full border border-white bg-[#CCFF00] px-1 py-0.5 text-[7px] font-black leading-none text-black">
                        {order.buyer.memberLevel}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[10px] font-black text-gray-900">
                          {order.buyer.wechatName}
                        </span>
                        <span className="shrink-0 rounded bg-black px-1 py-0.5 text-[7px] font-black text-[#CCFF00]">
                          {order.buyer.relationLabel}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[8px] text-gray-500">
                        微信下单人 · {order.buyer.phone}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 border-t border-gray-200 pt-2 text-[9px] text-gray-600">
                    <GitBranch className="h-3 w-3 shrink-0 text-gray-500" />
                    <span>我</span>
                    <span className="text-gray-400">›</span>
                    <span>{order.buyer.name}</span>
                    <span className="text-gray-400">›</span>
                    <span className="font-bold text-gray-900">
                      {getRelationSummary(order.buyer.relationLabel)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-gray-500" />
                    <span className="line-clamp-2 text-[10px] text-gray-600">
                      {order.buyer.address}
                    </span>
                  </div>
                </div>

                {/* 物流信息 */}
                {order.trackingNo && (
                  <div className="flex items-center gap-2 mb-3 bg-blue-50 border border-blue-200 rounded-lg p-2">
                    <Truck className="w-3 h-3 text-blue-600 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] text-blue-600 font-bold">
                        {order.courier}
                      </div>
                      <div className="text-[9px] text-blue-500">
                        {order.trackingNo}
                      </div>
                    </div>
                    <button
                      onClick={() => toast.success("查看物流轨迹")}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[9px] font-bold"
                    >
                      查看
                    </button>
                  </div>
                )}

                {/* 退款信息 */}
                {order.status === "refunding" && order.refundReason && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertCircle className="w-3 h-3 text-red-600" />
                      <span className="text-[10px] text-red-600 font-bold">
                        退款申请
                      </span>
                    </div>
                    <div className="text-[10px] text-red-600">
                      原因: {order.refundReason}
                    </div>
                    <div className="text-[10px] text-red-600">
                      金额: ¥{order.refundAmount}
                    </div>
                  </div>
                )}

                {/* 订单金额 */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-[11px] text-gray-600">订单总额</span>
                  <span className="text-base font-black text-black">
                    ¥{order.totalAmount}
                  </span>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="bg-gray-50 px-3 py-2 border-t border-gray-100 flex items-center justify-end gap-2">
                {order.status === "pending" && (
                  <>
                    <button
                      onClick={() => toast.success("联系买家")}
                      className="px-3 py-1.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-[9px] font-bold hover:bg-gray-50 transition-all flex items-center gap-1"
                    >
                      <MessageCircle className="w-3 h-3" />
                      联系买家
                    </button>
                    <button
                      onClick={() => toast.success("发货成功")}
                      className="px-3 py-1.5 bg-black text-[#CCFF00] rounded-lg text-[9px] font-black hover:bg-gray-800 transition-all"
                    >
                      立即发货
                    </button>
                  </>
                )}
                {order.status === "shipped" && (
                  <button
                    onClick={() => toast.success("催促发货")}
                    className="px-3 py-1.5 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg text-[9px] font-bold"
                  >
                    查看物流
                  </button>
                )}
                {order.status === "completed" && (
                  <button
                    onClick={() => toast.success("查看详情")}
                    className="px-3 py-1.5 bg-green-50 text-green-600 border border-green-200 rounded-lg text-[9px] font-bold flex items-center gap-1"
                  >
                    <Eye className="w-3 h-3" />
                    查看详情
                  </button>
                )}
                {order.status === "refunding" && (
                  <>
                    <button
                      onClick={() => toast.success("拒绝退款")}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-[9px] font-bold"
                    >
                      拒绝
                    </button>
                    <button
                      onClick={() => toast.success("同意退款")}
                      className="px-3 py-1.5 bg-black text-[#CCFF00] rounded-lg text-[9px] font-black hover:bg-gray-800 transition-all"
                    >
                      同意退款
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Package className="w-12 h-12 text-gray-300" />
            </div>
            <p className="text-gray-500 font-bold mb-2 text-lg">暂无订单</p>
            <p className="text-gray-400 text-sm">当前筛选条件下没有订单</p>
          </div>
        )}
      </div>
    </div>
  );
}
