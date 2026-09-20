import React, { useState } from "react";
import { Package, TruckIcon, List, QrCode } from "lucide-react";
import { PickupDialog } from "./delivery/PickupDialog";
import { OrderList } from "./order/OrderList";

/**
 * 提货流程和订单管理演示页面
 * 包含：
 * 1. 扫码提货界面
 * 2. 码包选择器
 * 3. 序列号/防伪码展示
 * 4. 订单列表
 * 5. 订单详情
 * 6. 物流追踪
 */
export function DeliveryOrderDemo() {
  const [showPickupDialog, setShowPickupDialog] = useState(false);
  const [showOrderList, setShowOrderList] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* 顶部标题 */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-14 h-14 bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/5 rounded-2xl flex items-center justify-center border border-[#CCFF00]/30">
            <Package className="w-7 h-7 text-[#CCFF00]" />
          </div>
          <div>
            <h1 className="text-white font-black text-[22px]">提货 & 订单管理</h1>
            <p className="text-[12px] text-gray-400">
              扫码提货 · 码包管理 · 订单追踪
            </p>
          </div>
        </div>
      </div>

      {/* 功能卡片 */}
      <div className="p-6 space-y-4">
        {/* 提货功能 */}
        <div className="p-5 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#CCFF00]/20 rounded-xl flex items-center justify-center">
              <QrCode className="w-5 h-5 text-[#CCFF00]" />
            </div>
            <div>
              <h3 className="text-white font-black text-[16px]">提货功能</h3>
              <p className="text-[11px] text-gray-400">
                扫码 / 码包 / 手动输入
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowPickupDialog(true)}
            className="w-full py-3.5 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl font-black text-[15px] hover:shadow-lg hover:shadow-[#CCFF00]/50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Package className="w-5 h-5" />
            打开提货弹窗
          </button>

          <div className="mt-3 p-3 bg-black/30 rounded-lg space-y-1.5 text-[11px]">
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>扫码提货：扫描序列号或防伪码二维码</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>码包提货：选择大/中/小码包批量提货</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>手动输入：输入序列号或防伪码提货</span>
            </div>
          </div>
        </div>

        {/* 订单管理 */}
        <div className="p-5 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <List className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-white font-black text-[16px]">订单管理</h3>
              <p className="text-[11px] text-gray-400">
                订单列表 / 详情 / 物流追踪
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowOrderList(true)}
            className="w-full py-3.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-black text-[15px] hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <TruckIcon className="w-5 h-5" />
            查看订单列表
          </button>

          <div className="mt-3 p-3 bg-black/30 rounded-lg space-y-1.5 text-[11px]">
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              <span>订单列表：查看所有订单及状态筛选</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              <span>订单详情：查看完整订单信息和收货地址</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              <span>物流追踪：实时查看物流动态和预计送达</span>
            </div>
          </div>
        </div>

        {/* 功能说明 */}
        <div className="p-5 bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/30 rounded-2xl">
          <div className="flex items-center gap-2 mb-3">
            <Package className="w-5 h-5 text-blue-400" />
            <h3 className="text-blue-400 font-black text-[14px]">码包管理体系</h3>
          </div>
          <div className="space-y-2 text-[11px]">
            <div className="p-2.5 bg-black/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-purple-400 font-bold">大码包</span>
              </div>
              <p className="text-gray-400 pl-4">
                包含多个中码包，通常用于批量管理（如1000个序列号）
              </p>
            </div>
            <div className="p-2.5 bg-black/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="text-blue-400 font-bold">中码包</span>
              </div>
              <p className="text-gray-400 pl-4">
                包含多个小码包，便于分批次管理（如200个序列号）
              </p>
            </div>
            <div className="p-2.5 bg-black/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-green-400 font-bold">小码包</span>
              </div>
              <p className="text-gray-400 pl-4">
                包含具体的序列号和防伪码，最小提货单位（如40个序列号）
              </p>
            </div>
          </div>
        </div>

        {/* 设计规范说明 */}
        <div className="p-5 bg-gradient-to-br from-[#CCFF00]/10 to-[#CCFF00]/5 border border-[#CCFF00]/30 rounded-2xl">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded-full bg-[#CCFF00]" />
            <h3 className="text-[#CCFF00] font-black text-[14px]">设计规范</h3>
          </div>
          <div className="space-y-2 text-[11px] text-gray-400">
            <div className="flex items-start gap-2">
              <span className="text-[#CCFF00]">✓</span>
              <span>暗黑霓虹赛博朋克风格，#CCFF00 主题色霓虹发光</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#CCFF00]">✓</span>
              <span>玻璃态毛玻璃效果，渐变背景和脉冲动画</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#CCFF00]">✓</span>
              <span>手机竖屏交互优化，流畅的弹窗动画</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#CCFF00]">✓</span>
              <span>层级清晰的码包选择器，支持展开/收起</span>
            </div>
          </div>
        </div>
      </div>

      {/* 提货弹窗 */}
      <PickupDialog
        open={showPickupDialog}
        onClose={() => setShowPickupDialog(false)}
        productName="雅诗兰黛小棕瓶精华 50ml"
      />

      {/* 订单列表（全屏模式） */}
      {showOrderList && (
        <div className="fixed inset-0 z-50 bg-black">
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={() => setShowOrderList(false)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/20 transition-colors"
            >
              <Package className="w-5 h-5 text-white rotate-45" />
            </button>
          </div>
          <OrderList agentName="渠道商001" />
        </div>
      )}
    </div>
  );
}
