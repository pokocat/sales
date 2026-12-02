// 数据看板 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  LayoutDashboard,
  TrendingUp,
  Users,
  ShoppingBag,
  DollarSign,
  Target,
  Award,
  Zap,
  Clock,
  Star,
  Activity,
  PieChart,
  BarChart3,
  LineChart,
  Search,
  Filter,
  X,
  Download,
  Eye,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Percent,
  Package,
  CreditCard,
  TrendingDown,
} from "lucide-react";

interface DashboardMetric {
  id: string;
  label: string;
  value: number | string;
  change: number;
  icon: any;
  color: string;
  prefix?: string;
  suffix?: string;
}

interface MiniDataDashboardProps {
  onBack: () => void;
}

export function MiniDataDashboard({ onBack }: MiniDataDashboardProps) {
  const [activeTab, setActiveTab] = useState<"realtime" | "sales" | "team" | "product">("realtime");
  const [selectedPeriod, setSelectedPeriod] = useState<"today" | "week" | "month" | "year">("today");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 实时数据指标
  const realtimeMetrics: DashboardMetric[] = [
    {
      id: "1",
      label: "今日销售额",
      value: 12580,
      change: 18.5,
      icon: DollarSign,
      color: "bg-green-500",
      prefix: "¥",
    },
    {
      id: "2",
      label: "今日订单",
      value: 45,
      change: 12.3,
      icon: ShoppingBag,
      color: "bg-blue-500",
    },
    {
      id: "3",
      label: "在线成员",
      value: 18,
      change: 5.2,
      icon: Users,
      color: "bg-purple-500",
    },
    {
      id: "4",
      label: "转化率",
      value: "23.5",
      change: 3.8,
      icon: Target,
      color: "bg-orange-500",
      suffix: "%",
    },
  ];

  // 销售数据
  const salesMetrics: DashboardMetric[] = [
    {
      id: "1",
      label: "总销售额",
      value: 325600,
      change: 28.5,
      icon: DollarSign,
      color: "bg-green-500",
      prefix: "¥",
    },
    {
      id: "2",
      label: "总订单数",
      value: 856,
      change: 15.2,
      icon: ShoppingBag,
      color: "bg-blue-500",
    },
    {
      id: "3",
      label: "客单价",
      value: 380,
      change: 8.7,
      icon: CreditCard,
      color: "bg-purple-500",
      prefix: "¥",
    },
    {
      id: "4",
      label: "复购率",
      value: "45.2",
      change: -2.3,
      icon: Percent,
      color: "bg-orange-500",
      suffix: "%",
    },
  ];

  // 团队数据
  const teamMetrics: DashboardMetric[] = [
    {
      id: "1",
      label: "团队总数",
      value: 23,
      change: 15.0,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      id: "2",
      label: "活跃成员",
      value: 18,
      change: 12.5,
      icon: Activity,
      color: "bg-green-500",
    },
    {
      id: "3",
      label: "团队业绩",
      value: 325600,
      change: 28.5,
      icon: Award,
      color: "bg-purple-500",
      prefix: "¥",
    },
    {
      id: "4",
      label: "人均产出",
      value: 14156,
      change: 11.8,
      icon: TrendingUp,
      color: "bg-orange-500",
      prefix: "¥",
    },
  ];

  // 产品数据
  const productMetrics: DashboardMetric[] = [
    {
      id: "1",
      label: "在售商品",
      value: 156,
      change: 8.5,
      icon: Package,
      color: "bg-blue-500",
    },
    {
      id: "2",
      label: "热销商品",
      value: 23,
      change: 15.2,
      icon: Star,
      color: "bg-yellow-500",
    },
    {
      id: "3",
      label: "库存总值",
      value: 89500,
      change: 5.3,
      icon: DollarSign,
      color: "bg-green-500",
      prefix: "¥",
    },
    {
      id: "4",
      label: "缺货商品",
      value: 5,
      change: -12.5,
      icon: TrendingDown,
      color: "bg-red-500",
    },
  ];

  const getCurrentMetrics = () => {
    switch (activeTab) {
      case "sales":
        return salesMetrics;
      case "team":
        return teamMetrics;
      case "product":
        return productMetrics;
      default:
        return realtimeMetrics;
    }
  };

  const bgColor = isDarkMode ? "bg-gradient-to-br from-gray-900 via-black to-gray-900" : "bg-[#F5F7F9]";
  const cardBg = isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100";
  const textColor = isDarkMode ? "text-white" : "text-black";
  const textMuted = isDarkMode ? "text-white/60" : "text-gray-600";

  return (
    <div className={`h-full ${bgColor} flex flex-col relative`}>
      {/* Fixed Header */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 p-[16px]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-black/70 hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-bold">返回</span>
            </button>
            <h1 className="text-lg font-black text-black flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5" />
              数据看板
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-all"
            >
              {isDarkMode ? "🌙" : "☀️"}
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex bg-black/10 p-1 rounded-[14px] relative">
            {[
              { id: "realtime", label: "实时", icon: Activity },
              { id: "sales", label: "销售", icon: BarChart3 },
              { id: "team", label: "团队", icon: Users },
              { id: "product", label: "商品", icon: Package },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                <tab.icon className="w-3 h-3" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总销售</div>
              <div className="text-[16px] font-black font-mono text-black">326K</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">订单数</div>
              <div className="text-[16px] font-black font-mono text-black">856</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">团队</div>
              <div className="text-[16px] font-black font-mono text-black">23</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">增长</div>
              <div className="text-[16px] font-black font-mono text-green-600">+28%</div>
            </div>
          </div>

          {/* Period Selector */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {[
              { id: "today", label: "今日" },
              { id: "week", label: "本周" },
              { id: "month", label: "本月" },
              { id: "year", label: "本年" },
            ].map((period) => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id as any)}
                className={`px-4 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                  selectedPeriod === period.id
                    ? "bg-black text-[#CCFF00]"
                    : "bg-white/60 text-black hover:bg-white/80"
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {getCurrentMetrics().map((metric) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`${cardBg} rounded-2xl p-4 shadow-sm`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 ${metric.color}/20 rounded-xl flex items-center justify-center`}>
                  <metric.icon className={`w-5 h-5 ${metric.color.replace('bg-', 'text-')}`} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${
                  metric.change > 0 ? "text-green-600" : "text-red-600"
                }`}>
                  {metric.change > 0 ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {Math.abs(metric.change)}%
                </div>
              </div>
              <div className={`text-2xl font-black ${textColor} mb-1`}>
                {metric.prefix}{typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}{metric.suffix}
              </div>
              <div className={`text-xs ${textMuted}`}>{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Chart Placeholder */}
        <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
          <h3 className={`text-sm font-black ${textColor} mb-3`}>趋势图表</h3>
          <div className="h-48 bg-gradient-to-br from-[#CCFF00]/10 to-transparent rounded-xl flex items-end justify-around px-4 pb-4 gap-2">
            {activeTab === "realtime" && [78, 85, 82, 95, 88, 92, 100].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-green-400 to-green-600 rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
                <div className="text-xs text-gray-400">{idx + 1}h</div>
              </div>
            ))}
            {activeTab === "sales" && [65, 72, 68, 85, 78, 88, 95].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-blue-400 to-blue-600 rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
                <div className="text-xs text-gray-400">周{idx + 1}</div>
              </div>
            ))}
            {activeTab === "team" && [60, 75, 70, 82, 78, 85, 90].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-purple-400 to-purple-600 rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
                <div className="text-xs text-gray-400">周{idx + 1}</div>
              </div>
            ))}
            {activeTab === "product" && [70, 78, 75, 88, 82, 90, 85].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-[#CCFF00] to-green-400 rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
                <div className="text-xs text-gray-400">周{idx + 1}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className={`${cardBg} rounded-2xl p-3 shadow-sm text-center`}>
            <div className={`text-xl font-black ${textColor} mb-1`}>85%</div>
            <div className={`text-xs ${textMuted}`}>完成率</div>
          </div>
          <div className={`${cardBg} rounded-2xl p-3 shadow-sm text-center`}>
            <div className={`text-xl font-black ${textColor} mb-1`}>4.8</div>
            <div className={`text-xs ${textMuted}`}>平均评分</div>
          </div>
          <div className={`${cardBg} rounded-2xl p-3 shadow-sm text-center`}>
            <div className={`text-xl font-black ${textColor} mb-1`}>92%</div>
            <div className={`text-xs ${textMuted}`}>满意度</div>
          </div>
        </div>

        {/* Export Button */}
        <button
          onClick={() => toast.success("数据导出中...")}
          className="w-full py-3 bg-black text-[#CCFF00] rounded-xl font-black flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          导出数据报表
        </button>
      </div>
    </div>
  );
}
