import { useState } from "react";
import {
  PieChart,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  BarChart3,
} from "lucide-react";

export function MiniFinancialReport({
  onBack,
}: {
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState<
    "income" | "expense" | "profit"
  >("income");

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900">
      {/* Header */}
      <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative overflow-hidden shadow-lg z-10">
        {/* 财务概览 */}
        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-600">
              本月净利润
            </span>
            <Calendar className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-3xl font-black text-[#CCFF00] mb-2">
            ¥125.8万
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-green-600">
            <TrendingUp className="w-3 h-3" />
            <span>环比增长 23.5%</span>
          </div>
        </div>
      </div>

      {/* Tab切换 */}
      <div className="px-6 py-4">
        <div className="flex bg-white rounded-xl p-1 shadow-sm">
          {[
            { id: "income", label: "收入", icon: TrendingUp },
            {
              id: "expense",
              label: "支出",
              icon: TrendingDown,
            },
            { id: "profit", label: "利润", icon: PieChart },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2.5 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-1 ${
                activeTab === tab.id
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <tab.icon className="w-3 h-3" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4 no-scrollbar">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 gap-3">
          {activeTab === "income" && (
            <>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-xs font-bold text-gray-600 mb-1">
                  销售收入
                </div>
                <div className="text-xl font-black text-black">
                  ¥245.6万
                </div>
                <div className="text-[10px] text-green-600 font-bold mt-1">
                  +18.5%
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-xs font-bold text-gray-600 mb-1">
                  其他收入
                </div>
                <div className="text-xl font-black text-black">
                  ¥12.3万
                </div>
                <div className="text-[10px] text-green-600 font-bold mt-1">
                  +5.2%
                </div>
              </div>
            </>
          )}
          {activeTab === "expense" && (
            <>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-xs font-bold text-gray-600 mb-1">
                  采购成本
                </div>
                <div className="text-xl font-black text-black">
                  ¥98.5万
                </div>
                <div className="text-[10px] text-red-600 font-bold mt-1">
                  +12.1%
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-xs font-bold text-gray-600 mb-1">
                  ���������用
                </div>
                <div className="text-xl font-black text-black">
                  ¥33.6万
                </div>
                <div className="text-[10px] text-red-600 font-bold mt-1">
                  +3.8%
                </div>
              </div>
            </>
          )}
          {activeTab === "profit" && (
            <>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-xs font-bold text-gray-600 mb-1">
                  毛利润
                </div>
                <div className="text-xl font-black text-[#CCFF00]">
                  ¥147.1万
                </div>
                <div className="text-[10px] text-green-600 font-bold mt-1">
                  +23.5%
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-xs font-bold text-gray-600 mb-1">
                  净利润
                </div>
                <div className="text-xl font-black text-[#CCFF00]">
                  ¥125.8万
                </div>
                <div className="text-[10px] text-green-600 font-bold mt-1">
                  +25.3%
                </div>
              </div>
            </>
          )}
        </div>

        {/* 趋势图表 */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#CCFF00]" />
            30天趋势
          </h3>
          <div className="flex items-end justify-between h-32 gap-1">
            {Array.from({ length: 30 }).map((_, i) => {
              const height = Math.random() * 100;
              return (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-black via-[#CCFF00] to-[#CCFF00]/50 rounded-t min-w-[4px]"
                  style={{ height: `${height}%` }}
                ></div>
              );
            })}
          </div>
        </div>

        {/* 导出按钮 */}
        <button className="w-full bg-[#CCFF00] text-black py-3 rounded-xl font-black text-sm hover:bg-[#b3e600] shadow-sm transition-all flex items-center justify-center gap-2">
          <Download className="w-4 h-4" />
          导出报表
        </button>
      </div>
    </div>
  );
}

// 分润配置页面 - 完全按照进货采购风格
