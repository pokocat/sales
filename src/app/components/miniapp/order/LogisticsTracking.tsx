import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  TruckIcon,
  Package,
  MapPin,
  Clock,
  CheckCircle2,
  Circle,
  Copy,
} from "lucide-react";

interface LogisticsTrackingProps {
  open: boolean;
  onClose: () => void;
  trackingNumber?: string;
}

// 模拟物流追踪数据
const mockLogisticsData = {
  trackingNumber: "SF1234567890",
  courier: "顺丰速运",
  courierPhone: "95338",
  status: "in_transit", // pending, picked_up, in_transit, out_for_delivery, delivered
  estimatedDelivery: "2024-04-12",
  currentLocation: "广州市天河区分拨中心",
  records: [
    {
      time: "2024-04-10 16:45:23",
      location: "广州市天河区",
      status: "已发货",
      description: "您的快件已从【广州天河营业点】发出，准备发往【深圳南山营业点】",
      isLatest: true,
    },
    {
      time: "2024-04-10 16:20:15",
      location: "广州市天河区",
      status: "已揽收",
      description: "您的快件已被【广州天河营业点】揽收",
      isLatest: false,
    },
    {
      time: "2024-04-10 15:50:08",
      location: "广州市天河区",
      status: "已下单",
      description: "商家已通知快递公司揽件",
      isLatest: false,
    },
    {
      time: "2024-04-10 14:30:00",
      location: "系统",
      status: "订单创建",
      description: "订单已生成，等待商家发货",
      isLatest: false,
    },
  ],
};

const statusConfig = {
  pending: { label: "待揽收", color: "text-orange-400", bgColor: "bg-orange-500/20" },
  picked_up: { label: "已揽收", color: "text-blue-400", bgColor: "bg-blue-500/20" },
  in_transit: { label: "运输中", color: "text-purple-400", bgColor: "bg-purple-500/20" },
  out_for_delivery: { label: "派送中", color: "text-yellow-400", bgColor: "bg-yellow-500/20" },
  delivered: { label: "已签收", color: "text-green-400", bgColor: "bg-green-500/20" },
};

export function LogisticsTracking({
  open,
  onClose,
  trackingNumber = "SF1234567890",
}: LogisticsTrackingProps) {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // toast 提示
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const statusInfo = statusConfig[mockLogisticsData.status as keyof typeof statusConfig];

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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[102]"
          />

          {/* 弹窗主体 */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[103] max-h-[85vh] overflow-hidden"
          >
            <div className="bg-gradient-to-b from-black via-gray-900 to-black border-t-2 border-[#CCFF00]/30 rounded-t-3xl shadow-2xl shadow-[#CCFF00]/20">
              {/* 顶部拖动条 */}
              <div className="flex items-center justify-center pt-3 pb-2">
                <div className="w-12 h-1 bg-white/20 rounded-full" />
              </div>

              {/* 标题栏 */}
              <div className="flex items-center justify-between px-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-500/5 rounded-xl flex items-center justify-center border border-purple-500/30">
                    <TruckIcon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-white font-black text-[16px]">物流追踪</h2>
                    <p className="text-[10px] text-gray-400">{mockLogisticsData.courier}</p>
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
              <div className="overflow-y-auto max-h-[calc(85vh-120px)] custom-scrollbar">
                <div className="p-4 space-y-4">
                  {/* 物流状态卡片 */}
                  <div className={`p-4 rounded-xl border border-purple-500/30 ${statusInfo.bgColor}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-full ${statusInfo.bgColor} flex items-center justify-center`}>
                        <TruckIcon className={`w-6 h-6 ${statusInfo.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className={`text-[16px] font-black ${statusInfo.color} mb-1`}>
                          {statusInfo.label}
                        </div>
                        <div className="text-[11px] text-gray-400">
                          当前位置: {mockLogisticsData.currentLocation}
                        </div>
                      </div>
                    </div>

                    {/* 运单号 */}
                    <div className="flex items-center justify-between p-2.5 bg-black/30 rounded-lg mb-2">
                      <div>
                        <div className="text-[10px] text-gray-400 mb-0.5">运单号</div>
                        <div className="text-white font-mono font-bold text-[12px]">
                          {mockLogisticsData.trackingNumber}
                        </div>
                      </div>
                      <button
                        onClick={() => handleCopy(mockLogisticsData.trackingNumber)}
                        className="p-2 hover:bg-white/10 rounded transition-colors"
                      >
                        <Copy className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>

                    {/* 快递信息 */}
                    <div className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Package className="w-3.5 h-3.5" />
                        <span>{mockLogisticsData.courier}</span>
                      </div>
                      <button
                        onClick={() => handleCall(mockLogisticsData.courierPhone)}
                        className="text-[#CCFF00] font-bold hover:text-[#B8E600] transition-colors"
                      >
                        联系快递: {mockLogisticsData.courierPhone}
                      </button>
                    </div>
                  </div>

                  {/* 预计送达时间 */}
                  {mockLogisticsData.estimatedDelivery && (
                    <div className="p-3 bg-gradient-to-r from-[#CCFF00]/20 to-[#CCFF00]/5 border border-[#CCFF00]/30 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#CCFF00]" />
                        <span className="text-[12px] text-gray-400">预计送达时间:</span>
                        <span className="text-[13px] text-[#CCFF00] font-black">
                          {mockLogisticsData.estimatedDelivery}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* 物流时间线 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-5 h-5 text-[#CCFF00]" />
                      <span className="text-white font-bold text-[13px]">物流详情</span>
                    </div>

                    <div className="space-y-4 relative">
                      {/* 时间线连接线 */}
                      <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#CCFF00] via-purple-500/30 to-transparent" />

                      {mockLogisticsData.records.map((record, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="relative pl-8"
                        >
                          {/* 时间线节点 */}
                          <div
                            className={`absolute left-0 top-1 ${
                              record.isLatest
                                ? "w-6 h-6 bg-[#CCFF00] rounded-full flex items-center justify-center shadow-lg shadow-[#CCFF00]/50"
                                : "w-6 h-6"
                            }`}
                          >
                            {record.isLatest ? (
                              <div className="w-3 h-3 bg-black rounded-full" />
                            ) : (
                              <div className="w-6 h-6 bg-purple-500/20 border-2 border-purple-500/50 rounded-full" />
                            )}
                          </div>

                          {/* 记录内容 */}
                          <div
                            className={`p-3 rounded-lg transition-all ${
                              record.isLatest
                                ? "bg-[#CCFF00]/10 border border-[#CCFF00]/30"
                                : "bg-black/30 border border-white/10"
                            }`}
                          >
                            <div className="flex items-start justify-between mb-1">
                              <span
                                className={`text-[12px] font-bold ${
                                  record.isLatest ? "text-[#CCFF00]" : "text-white"
                                }`}
                              >
                                {record.status}
                              </span>
                              {record.isLatest && (
                                <span className="px-2 py-0.5 bg-[#CCFF00] text-black rounded-full text-[9px] font-black">
                                  最新
                                </span>
                              )}
                            </div>
                            <p
                              className={`text-[11px] mb-2 leading-relaxed ${
                                record.isLatest ? "text-white" : "text-gray-400"
                              }`}
                            >
                              {record.description}
                            </p>
                            <div className="flex items-center gap-3 text-[10px] text-gray-500">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {record.time}
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {record.location}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}

                      {/* 起点标记 */}
                      <div className="relative pl-8">
                        <div className="absolute left-0 top-1 w-6 h-6 bg-gray-500/20 border-2 border-gray-500/50 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-gray-500 rounded-full" />
                        </div>
                        <div className="p-3 bg-black/20 border border-white/10 rounded-lg">
                          <div className="text-[11px] text-gray-500">物流起点</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 温馨提示 */}
                  <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                    <div className="flex items-start gap-2 text-blue-400 text-[11px]">
                      <Package className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-bold">温馨提示</p>
                        <p className="text-blue-300/80">
                          1. 物流信息可能存在延迟，请以实际收货为准
                        </p>
                        <p className="text-blue-300/80">
                          2. 如长时间未更新，请联系快递公司或商家
                        </p>
                        <p className="text-blue-300/80">
                          3. 签收时请验货，如有问题及时联系商家
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 底部操作按钮 */}
              <div className="p-4 border-t border-white/10 bg-black/50">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleCall(mockLogisticsData.courierPhone)}
                    className="py-3 bg-white/10 text-white rounded-xl font-bold text-[14px] hover:bg-white/20 active:scale-[0.98] transition-all"
                  >
                    联系快递
                  </button>
                  <button
                    onClick={() => handleCopy(mockLogisticsData.trackingNumber)}
                    className="py-3 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl font-black text-[14px] hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-[0.98] transition-all"
                  >
                    复制单号
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
