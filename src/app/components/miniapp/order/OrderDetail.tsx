import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  TruckIcon,
  MapPin,
  User,
  Calendar,
  DollarSign,
  Copy,
  Phone,
  AlertCircle,
  FileText,
  Hash,
  Shield,
} from "lucide-react";
import { LogisticsTracking } from "./LogisticsTracking";

interface OrderDetailProps {
  open: boolean;
  onClose: () => void;
  order: any;
}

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

export function OrderDetail({ open, onClose, order }: OrderDetailProps) {
  const [showLogistics, setShowLogistics] = useState(false);

  if (!order) return null;

  const statusInfo = statusConfig[order.status as keyof typeof statusConfig];
  const StatusIcon = statusInfo.icon;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // toast提示
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />

          {/* 弹窗主体 */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[101] max-h-[90vh] overflow-hidden"
          >
            <div className="bg-gradient-to-b from-black via-gray-900 to-black border-t-2 border-[#CCFF00]/30 rounded-t-3xl shadow-2xl shadow-[#CCFF00]/20">
              {/* 顶部拖动条 */}
              <div className="flex items-center justify-center pt-3 pb-2">
                <div className="w-12 h-1 bg-white/20 rounded-full" />
              </div>

              {/* 标题栏 */}
              <div className="flex items-center justify-between px-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/5 rounded-xl flex items-center justify-center border border-[#CCFF00]/30">
                    <FileText className="w-5 h-5 text-[#CCFF00]" />
                  </div>
                  <div>
                    <h2 className="text-white font-black text-[16px]">订单详情</h2>
                    <p className="text-[10px] text-gray-400 font-mono">{order.id}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* 内容区域 */}
              <div className="overflow-y-auto max-h-[calc(90vh-120px)] custom-scrollbar">
                <div className="p-4 space-y-4">
                  {/* 订单状态 */}
                  <div
                    className={`p-4 rounded-xl border ${statusInfo.borderColor} ${statusInfo.bgColor}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full ${statusInfo.bgColor} flex items-center justify-center`}>
                        <StatusIcon className={`w-6 h-6 ${statusInfo.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className={`text-[16px] font-black ${statusInfo.color} mb-1`}>
                          {statusInfo.label}
                        </div>
                        <div className="text-[11px] text-gray-400">
                          更新时间: {order.updatedAt}
                        </div>
                      </div>
                    </div>

                    {order.status === "cancelled" && order.cancelReason && (
                      <div className="mt-3 pt-3 border-t border-white/10 flex items-start gap-2 text-[11px]">
                        <AlertCircle className="w-4 h-4 text-gray-400 mt-0.5" />
                        <div>
                          <span className="text-gray-400">取消原因: </span>
                          <span className="text-white">{order.cancelReason}</span>
                        </div>
                      </div>
                    )}

                    {order.status === "shipped" && order.estimatedDelivery && (
                      <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px]">
                        <Clock className="w-4 h-4 text-purple-400" />
                        <span className="text-gray-400">预计送达: </span>
                        <span className="text-white font-bold">{order.estimatedDelivery}</span>
                      </div>
                    )}
                  </div>

                  {/* 物流信息 */}
                  {order.trackingNumber && (
                    <div className="p-4 bg-gradient-to-br from-purple-500/20 to-purple-500/5 border border-purple-500/30 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <TruckIcon className="w-5 h-5 text-purple-400" />
                          <span className="text-white font-bold text-[13px]">物流信息</span>
                        </div>
                        <button
                          onClick={() => setShowLogistics(true)}
                          className="text-[#CCFF00] text-[12px] font-bold hover:text-[#B8E600] transition-colors"
                        >
                          查看物流
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-black/30 rounded-lg">
                        <div>
                          <div className="text-[10px] text-gray-400 mb-1">物流单号</div>
                          <div className="text-white font-mono font-bold text-[12px]">
                            {order.trackingNumber}
                          </div>
                        </div>
                        <button
                          onClick={() => handleCopy(order.trackingNumber)}
                          className="p-2 hover:bg-white/10 rounded transition-colors"
                        >
                          <Copy className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 商品信息 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Package className="w-5 h-5 text-[#CCFF00]" />
                      <span className="text-white font-bold text-[13px]">商品信息</span>
                    </div>
                    <div className="flex gap-3">
                      <img
                        src={order.productImage}
                        alt={order.productName}
                        className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-white font-bold text-[14px] line-clamp-2 mb-2">
                          {order.productName}
                        </div>
                        <div className="space-y-1 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400">数量</span>
                            <span className="text-white font-bold">x {order.quantity}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400">单价</span>
                            <span className="text-white font-bold">
                              ¥{(order.totalAmount / order.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 收货信息 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-5 h-5 text-orange-400" />
                      <span className="text-white font-bold text-[13px]">收货信息</span>
                    </div>

                    {order.deliveryType === "agent-customer" && order.customerName && (
                      <div className="space-y-2.5">
                        <div className="p-2.5 bg-black/30 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <User className="w-3.5 h-3.5 text-orange-400" />
                              <span className="text-[11px] text-gray-400">客户姓名</span>
                            </div>
                          </div>
                          <div className="text-white font-bold text-[13px]">
                            {order.customerName}
                          </div>
                        </div>

                        <div className="p-2.5 bg-black/30 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <Phone className="w-3.5 h-3.5 text-orange-400" />
                              <span className="text-[11px] text-gray-400">联系电话</span>
                            </div>
                            <button
                              onClick={() => handleCall(order.customerPhone)}
                              className="text-[#CCFF00] text-[11px] font-bold hover:text-[#B8E600]"
                            >
                              拨打
                            </button>
                          </div>
                          <div className="text-white font-bold text-[13px]">
                            {order.customerPhone}
                          </div>
                        </div>

                        <div className="p-2.5 bg-black/30 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <MapPin className="w-3.5 h-3.5 text-orange-400" />
                            <span className="text-[11px] text-gray-400">收货地址</span>
                          </div>
                          <div className="text-white text-[13px] leading-relaxed">
                            {order.customerAddress}
                          </div>
                        </div>
                      </div>
                    )}

                    {order.deliveryType === "agent-self" && (
                      <div className="p-2.5 bg-black/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-3.5 h-3.5 text-blue-400" />
                          <span className="text-[11px] text-gray-400">渠道商地址</span>
                        </div>
                        <div className="text-white text-[13px] leading-relaxed">
                          {order.agentAddress}
                        </div>
                      </div>
                    )}

                    {order.deliveryType === "platform" && (
                      <div className="p-2.5 bg-black/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Package className="w-3.5 h-3.5 text-green-400" />
                          <span className="text-[11px] text-gray-400">平台仓库</span>
                        </div>
                        <div className="text-white font-bold text-[13px]">
                          {order.platformWarehouse}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 费用明细 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign className="w-5 h-5 text-[#CCFF00]" />
                      <span className="text-white font-bold text-[13px]">费用明细</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-gray-400">商品金额</span>
                        <span className="text-white font-bold">
                          ¥{order.totalAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-gray-400">运费</span>
                        <span
                          className={`font-bold ${
                            order.shippingFee === 0 ? "text-green-400" : "text-orange-400"
                          }`}
                        >
                          {order.shippingFee === 0 ? "免运费" : `¥${order.shippingFee}`}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                        <span className="text-white font-bold text-[14px]">实付金额</span>
                        <span className="text-[#CCFF00] font-black text-[18px]">
                          ¥{(order.totalAmount + order.shippingFee).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 订单信息 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="w-5 h-5 text-blue-400" />
                      <span className="text-white font-bold text-[13px]">订单信息</span>
                    </div>
                    <div className="space-y-2 text-[11px]">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">订单号</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-mono font-bold">{order.id}</span>
                          <button
                            onClick={() => handleCopy(order.id)}
                            className="text-gray-400 hover:text-[#CCFF00]"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">下单时间</span>
                        <span className="text-white font-bold">{order.createdAt}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">更新时间</span>
                        <span className="text-white font-bold">{order.updatedAt}</span>
                      </div>
                      {order.deliveredAt && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">完成时间</span>
                          <span className="text-green-400 font-bold">{order.deliveredAt}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 底部操作按钮 */}
              <div className="p-4 border-t border-white/10 bg-black/50">
                <div className="grid grid-cols-2 gap-3">
                  {order.status === "pending" && (
                    <>
                      <button className="py-3 bg-white/10 text-white rounded-xl font-bold text-[14px] hover:bg-white/20 active:scale-[0.98] transition-all">
                        取消订单
                      </button>
                      <button className="py-3 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl font-black text-[14px] hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-[0.98] transition-all">
                        联系客服
                      </button>
                    </>
                  )}
                  {order.status === "shipped" && (
                    <>
                      <button
                        onClick={() => setShowLogistics(true)}
                        className="py-3 bg-white/10 text-white rounded-xl font-bold text-[14px] hover:bg-white/20 active:scale-[0.98] transition-all"
                      >
                        查看物流
                      </button>
                      <button className="py-3 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl font-black text-[14px] hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-[0.98] transition-all">
                        确认收货
                      </button>
                    </>
                  )}
                  {order.status === "delivered" && (
                    <button className="col-span-2 py-3 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl font-black text-[14px] hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-[0.98] transition-all">
                      再次购买
                    </button>
                  )}
                  {order.status === "processing" && (
                    <button className="col-span-2 py-3 bg-white/10 text-white rounded-xl font-bold text-[14px] hover:bg-white/20 active:scale-[0.98] transition-all">
                      联系客服
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 物流追踪弹窗 */}
          <LogisticsTracking
            open={showLogistics}
            onClose={() => setShowLogistics(false)}
            trackingNumber={order.trackingNumber}
          />
        </>
      )}
    </AnimatePresence>
  );
}
