// 供应商首页看板 - 赛博朋克黄绿黑风格
import { useState } from "react";
import { motion } from "motion/react";
import {
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Calendar,
  ArrowRight,
  Sparkles,
  Image as ImageIcon,
} from "lucide-react";
import { useSupplier } from "./SupplierContext";
import { SupplierStatCard } from "./components/SupplierStatCard";

interface SupplierHomeProps {
  onNavigate: (tab: string, subPage?: string) => void;
}

export function SupplierHome({ onNavigate }: SupplierHomeProps) {
  const { dashboardData, unreadMessages } = useSupplier();

  // 快捷入口配置
  const quickActions = [
    {
      id: "dashboard",
      name: "数据看板",
      icon: "📊",
      color: "from-blue-500 to-cyan-500",
      action: () => onNavigate("home", "dashboard"),
    },
    {
      id: "products",
      name: "商品管理",
      icon: "📦",
      color: "from-purple-500 to-pink-500",
      badge: unreadMessages.products,
      action: () => onNavigate("products"),
    },
    {
      id: "orders",
      name: "订单处理",
      icon: "📋",
      color: "from-orange-500 to-red-500",
      badge: dashboardData.pendingOrders,
      action: () => onNavigate("orders"),
    },
    {
      id: "finance",
      name: "收益财务",
      icon: "💰",
      color: "from-green-500 to-emerald-500",
      badge: unreadMessages.finance,
      action: () => onNavigate("finance"),
    },
    {
      id: "activities",
      name: "活动申报",
      icon: "🎉",
      color: "from-yellow-500 to-amber-500",
      badge: dashboardData.activeActivities,
      action: () => onNavigate("home", "activities"),
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
      {/* 今日核心指标 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-black text-black">今日数据</h2>
          <button className="text-[10px] font-bold text-gray-500 hover:text-black transition-colors">
            查看详情 →
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <SupplierStatCard
            icon={TrendingUp}
            iconColor="text-green-600"
            label="今日销售额"
            value={`¥${(dashboardData.todaySales / 1000).toFixed(1)}k`}
            trend="up"
            trendValue="12%"
          />
          <SupplierStatCard
            icon={ShoppingCart}
            iconColor="text-blue-600"
            label="今日订单"
            value={dashboardData.todayOrders}
            subValue="笔"
          />
          <SupplierStatCard
            icon={DollarSign}
            iconColor="text-orange-600"
            label="今日利润"
            value={`¥${(dashboardData.todayProfit / 1000).toFixed(1)}k`}
            trend="up"
            trendValue="8%"
          />
        </div>
      </div>

      {/* 快捷入口 */}
      <div className="space-y-2">
        <h2 className="text-[13px] font-black text-black">快捷入口</h2>
        
        <div className="grid grid-cols-5 gap-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={action.action}
              className="relative flex flex-col items-center gap-2"
            >
              {/* 图标容器 */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow`}
              >
                <span className="text-2xl">{action.icon}</span>
                
                {/* 角标 */}
                {action.badge && action.badge > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full text-white text-[9px] font-black flex items-center justify-center px-1 shadow-md">
                    {action.badge > 99 ? "99+" : action.badge}
                  </span>
                )}
              </div>
              
              {/* 文字 */}
              <span className="text-[10px] font-bold text-gray-700 text-center leading-tight">
                {action.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 待处理事项 */}
      <div className="space-y-2">
        <h2 className="text-[13px] font-black text-black">待处理事项</h2>
        
        <div className="space-y-2">
          {/* 待发货订单 */}
          {dashboardData.pendingOrders > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => onNavigate("orders")}
              className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-orange-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-[12px] font-bold text-orange-900">
                    {dashboardData.pendingOrders} 个待发货订单
                  </h3>
                  <p className="text-[9px] text-orange-600">请及时处理，避免超时</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-orange-500" />
            </motion.div>
          )}

          {/* 待审核商品 */}
          {dashboardData.pendingProducts > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 }}
              onClick={() => onNavigate("products")}
              className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-blue-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-[12px] font-bold text-blue-900">
                    {dashboardData.pendingProducts} 个商品待审核
                  </h3>
                  <p className="text-[9px] text-blue-600">审核中，请耐心等待</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-blue-500" />
            </motion.div>
          )}

          {/* 可提现金额 */}
          {dashboardData.availableBalance > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              onClick={() => onNavigate("finance")}
              className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-green-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-[12px] font-bold text-green-900">
                    ¥{dashboardData.availableBalance.toLocaleString()} 可提现
                  </h3>
                  <p className="text-[9px] text-green-600">点击前往提现管理</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-green-500" />
            </motion.div>
          )}
        </div>
      </div>

      {/* 营销素材推荐 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-black text-black">营销素材</h2>
          <button className="text-[10px] font-bold text-gray-500 hover:text-black transition-colors">
            查看更多 →
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => onNavigate("products", "materials")}
          className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-[12px] font-black text-black">营销素材管理</h3>
              <p className="text-[9px] text-gray-600">海报、文案、视频等推广资料</p>
            </div>
            <ArrowRight className="w-4 h-4 text-purple-500" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/60 rounded-lg p-2 text-center">
              <div className="text-[14px] font-black text-purple-600">15</div>
              <div className="text-[8px] text-gray-600">渠道素材</div>
            </div>
            <div className="bg-white/60 rounded-lg p-2 text-center">
              <div className="text-[14px] font-black text-amber-600">3</div>
              <div className="text-[8px] text-gray-600">待审核</div>
            </div>
            <div className="bg-white/60 rounded-lg p-2 text-center">
              <div className="text-[14px] font-black text-green-600">567</div>
              <div className="text-[8px] text-gray-600">下载量</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 本月业绩 */}
      <div className="space-y-2">
        <h2 className="text-[13px] font-black text-black">本月业绩</h2>
        
        <div className="bg-gradient-to-br from-black/40 to-black/20 border border-[#CCFF00]/30 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-[11px] font-bold text-[#CCFF00]">2026年5月</span>
            </div>
            <Sparkles className="w-4 h-4 text-[#CCFF00]" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="text-[9px] text-[#CCFF00]/60 mb-1">销售额</p>
              <p className="text-[16px] font-black text-[#CCFF00]">
                ¥{(dashboardData.monthSales / 1000).toFixed(1)}k
              </p>
            </div>
            <div>
              <p className="text-[9px] text-[#CCFF00]/60 mb-1">订单量</p>
              <p className="text-[16px] font-black text-[#CCFF00]">
                {dashboardData.monthOrders}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-[#CCFF00]/60 mb-1">利润</p>
              <p className="text-[16px] font-black text-green-400">
                ¥{(dashboardData.monthProfit / 1000).toFixed(1)}k
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 底部占位 */}
      <div className="h-4"></div>
    </div>
  );
}
