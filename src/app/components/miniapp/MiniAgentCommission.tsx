import { useState } from "react";
import {
  Award,
} from "lucide-react";

export function MiniAgentCommission({
  onBack,
}: {
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "detail"
  >("overview");

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900">
      {/* Header */}
      <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative overflow-hidden shadow-lg z-10">
        {/* 佣金统计 */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              待发放
            </div>
            <div className="text-xl font-black text-[#CCFF00]">
              ¥12.8万
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              本月已发
            </div>
            <div className="text-xl font-black text-black">
              ¥45.6万
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              累计发放
            </div>
            <div className="text-xl font-black text-gray-600">
              ¥280万
            </div>
          </div>
        </div>
      </div>

      {/* Tab切换 */}
      <div className="px-6 py-4">
        <div className="flex bg-white rounded-xl p-1 shadow-sm">
          {[
            { id: "overview", label: "概览" },
            { id: "detail", label: "明细" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2.5 rounded-lg font-bold text-xs transition-all ${
                activeTab === tab.id
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-3 no-scrollbar">
        {activeTab === "overview" ? (
          <>
            {/* 佣金排行 */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#CCFF00]" />
                本月佣金TOP 10
              </h3>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-gray-50 rounded-xl p-2"
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${
                        i === 1
                          ? "bg-[#CCFF00] text-black"
                          : i === 2
                            ? "bg-gray-300 text-white"
                            : i === 3
                              ? "bg-gray-400 text-white"
                              : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {i}
                    </div>
                    <span className="font-black text-sm flex-1">
                      渠道商{i}号
                    </span>
                    <span className="text-xs font-bold text-[#CCFF00]">
                      ¥{(5000 - i * 500).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* 佣金明细 */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-sm font-bold text-gray-900">
                      订单 #{20240300 + i}
                    </div>
                    <div className="text-[10px] text-gray-400 font-bold">
                      2024-04-{10 + i}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-black text-[#CCFF00]">
                      +¥{(156 + i * 20).toFixed(2)}
                    </div>
                    <div className="text-[9px] px-2 py-0.5 rounded-full font-bold bg-green-50 text-green-600">
                      已发放
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-500">
                  <span>渠道商: 张三{i}</span>
                  <span>•</span>
                  <span>一级佣金 10%</span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// 提现�������核�������面
