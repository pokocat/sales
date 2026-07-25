/**
 * 代理工作台 - 方案C（营销驱动型）
 * 4个STEP流程 + 订单量级档位切换
 */

import { motion } from "motion/react";
import {
  Package,
  ShoppingCart,
  Wallet,
  Sparkles,
  Video,
  MessageSquare,
  Calendar,
  TrendingUp,
  Users,
  Share2,
  BarChart3,
  Truck,
  Settings,
  Crown,
  Zap,
  Target,
  Gift,
  Phone,
  Store,
  ChevronRight,
  Award,
  FileText,
  Play,
  Image as ImageIcon,
} from "lucide-react";
import { useState } from "react";

interface AgentWorkspaceProps {
  // 可以根据需要添加props
}

export function AgentWorkspace({}: AgentWorkspaceProps) {
  const [orderLevel, setOrderLevel] = useState<"light" | "standard" | "professional">("light");

  // 订单量级配置
  const orderLevelConfig = {
    light: {
      name: "轻量级",
      icon: "💼",
      desc: "<50单/天",
      color: "from-blue-500 to-cyan-500",
    },
    standard: {
      name: "标准级",
      icon: "⭐",
      desc: "50-200单/天",
      color: "from-purple-500 to-pink-500",
    },
    professional: {
      name: "专业级",
      icon: "🚀",
      desc: ">200单/天",
      color: "from-yellow-500 to-orange-500",
    },
  };

  // STEP 1: 商品货源
  const step1Items = [
    { icon: Store, label: "平台商城", page: "product_selection", badge: null },
    { icon: Sparkles, label: "智能选品", page: "smart_selection", badge: "AI" },
    { icon: ShoppingCart, label: "采购下单", page: "purchase_order", badge: null },
    { icon: Package, label: "云仓托管", page: "cloud_warehouse", badge: null },
    { icon: Wallet, label: "财务明细", page: "financial_details", badge: null },
  ];

  // STEP 2: 内容营销
  const step2Items = [
    { icon: Sparkles, label: "AI营销素材", page: "ai_marketing_materials", badge: "AI" },
    { icon: Video, label: "短视频库", page: "video_library", badge: null },
    { icon: MessageSquare, label: "直播话术", page: "live_script", badge: null },
    { icon: ImageIcon, label: "朋友圈素材", page: "moments_content", badge: null },
    { icon: Calendar, label: "每日打卡", page: "daily_checkin", badge: null },
    { icon: Play, label: "视频号推客", page: "video_account_promoter", badge: null },
  ];

  // STEP 3: 私域裂变
  const step3Items = [
    { icon: Target, label: "营销任务中心", page: "marketing_tasks", badge: null },
    { icon: Users, label: "邀请下级", page: "invite_subordinates", badge: null },
    { icon: Gift, label: "裂变活动", page: "fission_activities", badge: null },
    { icon: MessageSquare, label: "社群运营", page: "community_operation", badge: null },
    { icon: Users, label: "团队管理", page: "team_management", badge: null },
    { icon: BarChart3, label: "团队数据", page: "team_data_dashboard", badge: null },
  ];

  // STEP 4: 交易履约（基础配置）
  const step4BaseItems = [
    { icon: Crown, label: "知识付费平台", page: "knowledge_hub", badge: "NEW" },
    { icon: Play, label: "视频号橱窗", page: "video_showcase", badge: null },
    { icon: Store, label: "小店管理", page: "shop_management", badge: null },
    { icon: FileText, label: "订单中心", page: "order_management", badge: null },
    { icon: Truck, label: "统一发货", page: "unified_shipping", badge: null },
    { icon: BarChart3, label: "数据看板", page: "data_dashboard", badge: null },
  ];

  // STEP 4: 专业级额外功能
  const step4ProItems = [
    { icon: TrendingUp, label: "渠道分析", page: "channel_analytics", badge: null },
    { icon: Settings, label: "高级工具", page: "advanced_tools", badge: null },
  ];

  // 获取STEP 4的完整列表
  const getStep4Items = () => {
    if (orderLevel === "professional") {
      return [...step4BaseItems, ...step4ProItems];
    }
    return step4BaseItems;
  };

  // 处理功能点击
  const handleItemClick = (page: string) => {
    console.log("Navigate to:", page);
    alert(`跳转到: ${page}`);
  };

  return (
    <div className="flex-1 bg-gray-50 overflow-y-auto no-scrollbar pb-20">
      {/* 顶部订单量级选择器 */}
      <div className="bg-white px-5 py-4 shadow-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="mb-2">
          <h2 className="text-[13px] font-black text-gray-900 mb-1">订单量级</h2>
          <p className="text-[10px] text-gray-500">根据您的订单量选择合适的功能配置</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(["light", "standard", "professional"] as const).map((level) => (
            <button
              key={level}
              onClick={() => setOrderLevel(level)}
              className={`p-3 rounded-xl border-2 transition-all ${
                orderLevel === level
                  ? "border-black bg-black text-white scale-105 shadow-lg"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
              }`}
            >
              <div className="text-[18px] mb-1">{orderLevelConfig[level].icon}</div>
              <div className="text-[11px] font-black mb-0.5">{orderLevelConfig[level].name}</div>
              <div className="text-[8px] opacity-70">{orderLevelConfig[level].desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* STEP 1: 商品货源 */}
      <div className="px-5 mt-4">
        <div className="bg-gradient-to-br from-black to-gray-900 rounded-[20px] p-4 border border-[#CCFF00]/30 shadow-[0_0_20px_rgba(204,255,0,0.15)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00]/5 rounded-full blur-3xl"></div>
          
          {/* 标题 */}
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-[#CCFF00] flex items-center justify-center border-2 border-black/10 shadow-lg">
              <span className="text-[16px] font-black text-black">1</span>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-black text-white leading-none mb-1">商品货源</h3>
              <p className="text-[9px] text-gray-400 font-medium">Products</p>
            </div>
            <span className="text-[10px] text-[#CCFF00] font-bold bg-[#CCFF00]/10 px-2 py-1 rounded-full">
              {step1Items.length}项
            </span>
          </div>

          {/* 功能列表 */}
          <div className="grid grid-cols-2 gap-2 relative z-10">
            {step1Items.map((item, i) => (
              <button
                key={i}
                onClick={() => handleItemClick(item.page)}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 hover:bg-white/10 hover:border-[#CCFF00]/30 transition-all active:scale-95 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-[#CCFF00]/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-[#CCFF00]" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-[11px] font-bold text-white truncate">{item.label}</div>
                  {item.badge && (
                    <span className="text-[8px] text-[#00FF9D] font-bold">{item.badge}</span>
                  )}
                </div>
                <ChevronRight className="w-3 h-3 text-gray-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* STEP 2: 内容营销 */}
      <div className="px-5 mt-4">
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-[20px] p-4 border border-purple-400/30 shadow-[0_0_20px_rgba(147,51,234,0.15)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
          
          {/* 标题 */}
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
              <span className="text-[16px] font-black text-purple-600">2</span>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-black text-white leading-none mb-1">内容营销</h3>
              <p className="text-[9px] text-purple-200 font-medium">Content Marketing</p>
            </div>
            <span className="text-[10px] text-white font-bold bg-white/20 px-2 py-1 rounded-full">
              {step2Items.length}项
            </span>
          </div>

          {/* 功能列表 */}
          <div className="grid grid-cols-2 gap-2 relative z-10">
            {step2Items.map((item, i) => (
              <button
                key={i}
                onClick={() => handleItemClick(item.page)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 hover:bg-white/20 hover:border-white/30 transition-all active:scale-95 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-[11px] font-bold text-white truncate">{item.label}</div>
                  {item.badge && (
                    <span className="text-[8px] text-yellow-300 font-bold">{item.badge}</span>
                  )}
                </div>
                <ChevronRight className="w-3 h-3 text-purple-200 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* STEP 3: 私域裂变 */}
      <div className="px-5 mt-4">
        <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-[20px] p-4 border border-green-400/30 shadow-[0_0_20px_rgba(5,150,105,0.15)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
          
          {/* 标题 */}
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
              <span className="text-[16px] font-black text-green-600">3</span>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-black text-white leading-none mb-1">私域裂变</h3>
              <p className="text-[9px] text-green-200 font-medium">Private Domain Fission</p>
            </div>
            <span className="text-[10px] text-white font-bold bg-white/20 px-2 py-1 rounded-full">
              {step3Items.length}项
            </span>
          </div>

          {/* 功能列表 */}
          <div className="grid grid-cols-2 gap-2 relative z-10">
            {step3Items.map((item, i) => (
              <button
                key={i}
                onClick={() => handleItemClick(item.page)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 hover:bg-white/20 hover:border-white/30 transition-all active:scale-95 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-[11px] font-bold text-white truncate">{item.label}</div>
                  {item.badge && (
                    <span className="text-[8px] text-yellow-300 font-bold">{item.badge}</span>
                  )}
                </div>
                <ChevronRight className="w-3 h-3 text-green-200 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* STEP 4: 交易履约 */}
      <div className="px-5 mt-4">
        <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-[20px] p-4 border border-orange-400/30 shadow-[0_0_20px_rgba(234,88,12,0.15)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
          
          {/* 标题 */}
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
              <span className="text-[16px] font-black text-orange-600">4</span>
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-black text-white leading-none mb-1">交易履约</h3>
              <p className="text-[9px] text-orange-200 font-medium">Transaction</p>
            </div>
            <span className="text-[10px] text-white font-bold bg-white/20 px-2 py-1 rounded-full">
              {getStep4Items().length}项
            </span>
          </div>

          {/* 功能列表 */}
          <div className="grid grid-cols-2 gap-2 relative z-10">
            {getStep4Items().map((item, i) => (
              <button
                key={i}
                onClick={() => handleItemClick(item.page)}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 hover:bg-white/20 hover:border-white/30 transition-all active:scale-95 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-[11px] font-bold text-white truncate">{item.label}</div>
                  {item.badge && (
                    <span className="text-[8px] text-yellow-300 font-bold">{item.badge}</span>
                  )}
                </div>
                <ChevronRight className="w-3 h-3 text-orange-200 shrink-0" />
              </button>
            ))}
          </div>

          {/* 专业级提示 */}
          {orderLevel === "professional" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 bg-yellow-500/20 border border-yellow-400/30 rounded-lg p-2 relative z-10"
            >
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-yellow-300" />
                <span className="text-[10px] text-yellow-100 font-bold">
                  专业级已解锁「渠道分析」和「高级工具」
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* 底部快捷入口 */}
      <div className="px-5 mt-4 mb-6">
        <h3 className="text-[11px] font-black text-gray-400 mb-3 px-2 uppercase tracking-wider">快捷入口</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Award, label: "新手教程", page: "beginner_tutorial", color: "bg-blue-50 text-blue-600" },
            { icon: Users, label: "团队培训", page: "team_training", color: "bg-purple-50 text-purple-600" },
            { icon: Phone, label: "联系客服", page: "contact_service", color: "bg-green-50 text-green-600" },
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => handleItemClick(item.page)}
              className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm hover:shadow-md hover:border-black/20 active:scale-95 transition-all flex flex-col items-center gap-2"
            >
              <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-gray-900">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
