// 团队数据 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  BarChart3,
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
  LineChart,
  Search,
  Filter,
  X,
  Download,
  Eye,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

interface TeamStats {
  period: string;
  members: number;
  sales: number;
  orders: number;
  avgOrder: number;
  growth: number;
}

interface MemberPerformance {
  id: string;
  name: string;
  avatar: string;
  sales: number;
  orders: number;
  members: number;
  growth: number;
  rank: number;
}

interface MiniTeamDataProps {
  onBack: () => void;
}

export function MiniTeamData({ onBack }: MiniTeamDataProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "performance" | "trend">("overview");
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month" | "quarter" | "year">("month");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 模拟团队数据
  const teamStats: TeamStats = {
    period: "2026-04",
    members: 23,
    sales: 325600,
    orders: 856,
    avgOrder: 380,
    growth: 28.5,
  };

  // 成员业绩排行
  const topPerformers: MemberPerformance[] = [
    {
      id: "1",
      name: "张小美",
      avatar: "👩",
      sales: 125000,
      orders: 312,
      members: 8,
      growth: 45.2,
      rank: 1,
    },
    {
      id: "2",
      name: "李大壮",
      avatar: "👨",
      sales: 89000,
      orders: 245,
      members: 5,
      growth: 32.1,
      rank: 2,
    },
    {
      id: "3",
      name: "王小花",
      avatar: "👧",
      sales: 56000,
      orders: 178,
      members: 3,
      growth: 18.5,
      rank: 3,
    },
    {
      id: "4",
      name: "赵小明",
      avatar: "👦",
      sales: 32000,
      orders: 89,
      members: 2,
      growth: 12.3,
      rank: 4,
    },
    {
      id: "5",
      name: "孙小红",
      avatar: "👩‍🦰",
      sales: 23600,
      orders: 67,
      members: 1,
      growth: -5.2,
      rank: 5,
    },
  ];

  const filteredPerformers = topPerformers.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <BarChart3 className="w-5 h-5" />
              团队数据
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
              { id: "overview", label: "数据总览", icon: PieChart },
              { id: "performance", label: "业绩排行", icon: Award },
              { id: "trend", label: "趋势分析", icon: LineChart },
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
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">团队人数</div>
              <div className="text-[16px] font-black font-mono text-black">{teamStats.members}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总销售额</div>
              <div className="text-[16px] font-black font-mono text-black">{(teamStats.sales / 10000).toFixed(0)}W</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">订单数</div>
              <div className="text-[16px] font-black font-mono text-black">{teamStats.orders}</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">增长率</div>
              <div className="text-[16px] font-black font-mono text-green-600">+{teamStats.growth}%</div>
            </div>
          </div>

          {/* Period Selector */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {[
              { id: "week", label: "本周" },
              { id: "month", label: "本月" },
              { id: "quarter", label: "本季度" },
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
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-blue-600" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <div className={`text-2xl font-black ${textColor} mb-1`}>
                  {teamStats.orders}
                </div>
                <div className={`text-xs ${textMuted}`}>总订单数</div>
              </div>

              <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <div className={`text-2xl font-black ${textColor} mb-1`}>
                  ¥{teamStats.avgOrder}
                </div>
                <div className={`text-xs ${textMuted}`}>客单价</div>
              </div>
            </div>

            {/* Sales Distribution */}
            <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
              <h3 className={`text-sm font-black ${textColor} mb-3`}>销售分布</h3>
              <div className="space-y-3">
                {[
                  { label: "Top 20%成员", amount: 234000, percent: 72 },
                  { label: "中等业绩", amount: 68000, percent: 21 },
                  { label: "新人/低活跃", amount: 23600, percent: 7 },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm ${textMuted}`}>{item.label}</span>
                      <span className={`text-sm font-black ${textColor}`}>
                        ¥{(item.amount / 1000).toFixed(0)}K ({item.percent}%)
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#CCFF00] to-green-400"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Stats */}
            <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
              <h3 className={`text-sm font-black ${textColor} mb-3`}>团队活跃度</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Activity className="w-6 h-6 text-green-600" />
                  </div>
                  <div className={`text-lg font-black ${textColor}`}>18</div>
                  <div className={`text-xs ${textMuted}`}>活跃</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className={`text-lg font-black ${textColor}`}>3</div>
                  <div className={`text-xs ${textMuted}`}>待激活</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Users className="w-6 h-6 text-red-600" />
                  </div>
                  <div className={`text-lg font-black ${textColor}`}>2</div>
                  <div className={`text-xs ${textMuted}`}>不活跃</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "performance" && (
          <div className="space-y-3">
            {/* Search */}
            <div className="flex items-center bg-white rounded-[12px] px-3 py-2 shadow-sm border border-gray-100">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索成员..."
                className="flex-1 text-[11px] font-bold bg-transparent outline-none text-black placeholder:text-gray-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              )}
            </div>

            {/* Performance List */}
            {filteredPerformers.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${cardBg} rounded-2xl p-4 shadow-sm`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-[#CCFF00]/20 rounded-xl flex items-center justify-center text-2xl">
                      {member.avatar}
                    </div>
                    {member.rank <= 3 && (
                      <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-black ${
                        member.rank === 1 ? "bg-yellow-500 text-black" :
                        member.rank === 2 ? "bg-gray-400 text-black" :
                        "bg-orange-600 text-white"
                      }`}>
                        {member.rank}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-sm font-bold ${textColor} mb-1`}>{member.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs ${textMuted}`}>
                        下级 {member.members} 人
                      </span>
                      <span className={`text-xs font-bold ${
                        member.growth > 0 ? "text-green-600" : "text-red-600"
                      }`}>
                        {member.growth > 0 ? "+" : ""}{member.growth}%
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-black text-[#CCFF00]">
                      ¥{(member.sales / 1000).toFixed(0)}K
                    </div>
                    <div className={`text-xs ${textMuted}`}>{member.orders}单</div>
                  </div>
                </div>

                {/* Mini Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className={isDarkMode ? "bg-white/5 rounded-lg p-2" : "bg-gray-50 rounded-lg p-2"}>
                    <div className="text-[10px] text-gray-500 mb-0.5">销售额</div>
                    <div className={`text-sm font-black ${textColor}`}>¥{(member.sales / 1000).toFixed(0)}K</div>
                  </div>
                  <div className={isDarkMode ? "bg-white/5 rounded-lg p-2" : "bg-gray-50 rounded-lg p-2"}>
                    <div className="text-[10px] text-gray-500 mb-0.5">订单数</div>
                    <div className={`text-sm font-black ${textColor}`}>{member.orders}</div>
                  </div>
                  <div className={isDarkMode ? "bg-white/5 rounded-lg p-2" : "bg-gray-50 rounded-lg p-2"}>
                    <div className="text-[10px] text-gray-500 mb-0.5">团队</div>
                    <div className={`text-sm font-black ${textColor}`}>{member.members}人</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === "trend" && (
          <div className="space-y-4">
            {/* Trend Chart Placeholder */}
            <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
              <h3 className={`text-sm font-black ${textColor} mb-3`}>销售趋势</h3>
              <div className="h-48 bg-gradient-to-br from-[#CCFF00]/10 to-transparent rounded-xl flex items-end justify-around px-4 pb-4 gap-2">
                {[65, 82, 78, 92, 88, 95, 100].map((height, idx) => (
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

            {/* Growth Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
                <div className="flex items-center gap-2 mb-2">
                  <ArrowUpRight className="w-4 h-4 text-green-500" />
                  <span className={`text-xs ${textMuted}`}>销售增长</span>
                </div>
                <div className="text-2xl font-black text-green-600">+28.5%</div>
              </div>
              <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
                <div className="flex items-center gap-2 mb-2">
                  <ArrowUpRight className="w-4 h-4 text-blue-500" />
                  <span className={`text-xs ${textMuted}`}>成员增长</span>
                </div>
                <div className="text-2xl font-black text-blue-600">+15.2%</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
