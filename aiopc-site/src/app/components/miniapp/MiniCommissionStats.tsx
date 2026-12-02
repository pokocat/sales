// 分润统计 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Award,
  Users,
  ShoppingBag,
  Calendar,
  Download,
  Eye,
  Filter,
  Search,
  X,
  ArrowUpRight,
  ArrowDownRight,
  Percent,
  Target,
  Zap,
  CreditCard,
  Clock,
  CheckCircle2,
} from "lucide-react";

interface CommissionRecord {
  id: string;
  date: string;
  type: "direct" | "team" | "bonus" | "activity";
  amount: number;
  source: string;
  member?: string;
  status: "pending" | "settled" | "withdrawn";
  orderId?: string;
}

interface MiniCommissionStatsProps {
  onBack: () => void;
}

export function MiniCommissionStats({ onBack }: MiniCommissionStatsProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "detail" | "withdraw">("overview");
  const [selectedPeriod, setSelectedPeriod] = useState<"today" | "week" | "month" | "all">("month");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 模拟分润数据
  const commissionRecords: CommissionRecord[] = [
    {
      id: "1",
      date: "2026-04-13",
      type: "direct",
      amount: 580,
      source: "张小美订单",
      member: "张小美",
      status: "settled",
      orderId: "ORD20260413001",
    },
    {
      id: "2",
      date: "2026-04-12",
      type: "team",
      amount: 320,
      source: "团队业绩分润",
      member: "李大壮",
      status: "settled",
    },
    {
      id: "3",
      date: "2026-04-12",
      type: "bonus",
      amount: 1000,
      source: "月度奖金",
      status: "pending",
    },
    {
      id: "4",
      date: "2026-04-11",
      type: "direct",
      amount: 450,
      source: "王小花订单",
      member: "王小花",
      status: "withdrawn",
      orderId: "ORD20260411002",
    },
    {
      id: "5",
      date: "2026-04-10",
      type: "activity",
      amount: 200,
      source: "推广活动奖励",
      status: "settled",
    },
  ];

  const filteredRecords = commissionRecords.filter(record => {
    const matchSearch = record.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       (record.member && record.member.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchSearch;
  });

  // 统计数据
  const totalCommission = 15680;
  const monthCommission = 3650;
  const pendingCommission = 1000;
  const withdrawnCommission = 8500;
  const growthRate = 23.5;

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
              <DollarSign className="w-5 h-5" />
              分润统计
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
              { id: "overview", label: "数据概览" },
              { id: "detail", label: "明细记录" },
              { id: "withdraw", label: "提现记录" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">累计分润</div>
              <div className="text-[16px] font-black font-mono text-black">{(totalCommission / 1000).toFixed(1)}K</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">本月分润</div>
              <div className="text-[16px] font-black font-mono text-black">{(monthCommission / 1000).toFixed(1)}K</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">待结算</div>
              <div className="text-[16px] font-black font-mono text-black">{pendingCommission}</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">环比增长</div>
              <div className="text-[16px] font-black font-mono text-green-600 flex items-center gap-0.5">
                +{growthRate}%
              </div>
            </div>
          </div>

          {/* Period Selector */}
          {activeTab === "overview" && (
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {[
                { id: "today", label: "今日" },
                { id: "week", label: "本周" },
                { id: "month", label: "本月" },
                { id: "all", label: "全部" },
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
          )}

          {/* Search */}
          {activeTab === "detail" && (
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center bg-white/80 rounded-[12px] px-3 py-2 shadow-sm border border-white">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索记录..."
                  className="flex-1 text-[11px] font-bold bg-transparent outline-none text-black placeholder:text-gray-400"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")}>
                    <X className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* Big Numbers */}
            <div className={`${cardBg} rounded-2xl p-6 shadow-sm text-center`}>
              <div className={`text-sm ${textMuted} mb-2`}>本月累计分润</div>
              <div className={`text-4xl font-black ${textColor} mb-1`}>
                ¥{monthCommission.toLocaleString()}
              </div>
              <div className="flex items-center justify-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500 font-bold">环比上月 +{growthRate}%</span>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
              <h3 className={`text-sm font-black ${textColor} mb-3`}>分润来源</h3>
              <div className="space-y-3">
                {[
                  { label: "直接销售", amount: 2150, percent: 59, color: "bg-blue-500" },
                  { label: "团队业绩", amount: 980, percent: 27, color: "bg-green-500" },
                  { label: "活动奖励", amount: 320, percent: 9, color: "bg-purple-500" },
                  { label: "其他", amount: 200, percent: 5, color: "bg-gray-400" },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm ${textMuted}`}>{item.label}</span>
                      <span className={`text-sm font-black ${textColor}`}>¥{item.amount}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color}`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setActiveTab("detail")}
                className="bg-black text-[#CCFF00] rounded-xl p-4 font-bold flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                查看明细
              </button>
              <button
                onClick={() => toast.success("申请提现")}
                className="bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl p-4 font-bold flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                申请提现
              </button>
            </div>
          </div>
        )}

        {activeTab === "detail" && (
          <div className="space-y-3">
            {filteredRecords.map((record) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${cardBg} rounded-2xl p-4 shadow-sm`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`text-sm font-bold ${textColor}`}>{record.source}</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        record.type === "direct" ? "bg-blue-500/20 text-blue-600 border border-blue-500/30" :
                        record.type === "team" ? "bg-green-500/20 text-green-600 border border-green-500/30" :
                        record.type === "bonus" ? "bg-purple-500/20 text-purple-600 border border-purple-500/30" :
                        "bg-orange-500/20 text-orange-600 border border-orange-500/30"
                      }`}>
                        {record.type === "direct" && "直接"}
                        {record.type === "team" && "团队"}
                        {record.type === "bonus" && "奖金"}
                        {record.type === "activity" && "活动"}
                      </span>
                    </div>
                    <div className={`text-xs ${textMuted} flex items-center gap-2`}>
                      <Calendar className="w-3 h-3" />
                      {record.date}
                      {record.member && (
                        <>
                          <span>·</span>
                          <Users className="w-3 h-3" />
                          {record.member}
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-black text-[#CCFF00]">+¥{record.amount}</div>
                    <div className={`text-xs ${
                      record.status === "settled" ? "text-green-600" :
                      record.status === "pending" ? "text-orange-600" :
                      "text-gray-600"
                    }`}>
                      {record.status === "settled" && "已结算"}
                      {record.status === "pending" && "待结算"}
                      {record.status === "withdrawn" && "已提现"}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredRecords.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20">
                <DollarSign className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-gray-500 font-bold">暂无记录</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "withdraw" && (
          <div className="space-y-4">
            <div className={`${cardBg} rounded-2xl p-6 shadow-sm text-center`}>
              <div className={`text-sm ${textMuted} mb-2`}>可提现金额</div>
              <div className={`text-4xl font-black ${textColor} mb-4`}>
                ¥{(monthCommission - pendingCommission).toLocaleString()}
              </div>
              <button
                onClick={() => toast.success("提现申请已提交")}
                className="w-full py-3 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl font-black"
              >
                立即提现
              </button>
            </div>

            <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
              <h3 className={`text-sm font-black ${textColor} mb-3`}>提现记录</h3>
              <div className="space-y-3">
                {[
                  { date: "2026-04-01", amount: 5000, status: "success" },
                  { date: "2026-03-01", amount: 3500, status: "success" },
                  { date: "2026-02-01", amount: 2800, status: "success" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div>
                      <div className={`text-sm font-bold ${textColor}`}>¥{item.amount}</div>
                      <div className={`text-xs ${textMuted}`}>{item.date}</div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
