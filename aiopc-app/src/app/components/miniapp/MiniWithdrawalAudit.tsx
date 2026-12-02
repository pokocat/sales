import { useState } from "react";
import {
  Wallet,
} from "lucide-react";
import { toast } from 'sonner';

export function MiniWithdrawalAudit({
  onBack,
}: {
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState<
    "pending" | "approved" | "rejected"
  >("pending");

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900">
      {/* Header */}
      <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative overflow-hidden shadow-lg z-10">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              待审核
            </div>
            <div className="text-2xl font-black text-[#CCFF00]">
              8
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              已通过
            </div>
            <div className="text-2xl font-black text-black">
              156
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              已拒绝
            </div>
            <div className="text-2xl font-black text-gray-400">
              3
            </div>
          </div>
        </div>
      </div>

      {/* Tab切换 */}
      <div className="px-6 py-4">
        <div className="flex bg-white rounded-xl p-1 shadow-sm">
          {[
            { id: "pending", label: "待审核", count: 8 },
            { id: "approved", label: "已通过", count: 156 },
            { id: "rejected", label: "已拒绝", count: 3 },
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
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* 提现申请列表 */}
      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-3 no-scrollbar">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">
                    渠道商{i}号
                  </div>
                  <div className="text-[10px] text-gray-400 font-bold">
                    申请时间: 2024-04-{10 + i}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-[#CCFF00]">
                  ¥{(5000 + i * 500).toLocaleString()}
                </div>
                <div
                  className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === "pending"
                      ? "bg-yellow-50 text-yellow-600"
                      : activeTab === "approved"
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-600"
                  }`}
                >
                  {activeTab === "pending"
                    ? "待审核"
                    : activeTab === "approved"
                      ? "已打款"
                      : "已拒绝"}
                </div>
              </div>
            </div>

            {activeTab === "pending" && (
              <div className="flex gap-2 border-t border-gray-100 pt-3">
                <button
                  onClick={() => toast.error("提现申请已拒绝")}
                  className="flex-1 bg-red-50 text-xs font-bold text-red-600 py-2.5 rounded-xl hover:bg-red-100 transition-colors border border-red-100"
                >
                  拒绝
                </button>
                <button
                  onClick={() =>
                    toast.success("提现申请已通过")
                  }
                  className="flex-1 bg-[#CCFF00] text-xs font-black text-black py-2.5 rounded-xl hover:bg-[#b3e600] shadow-sm"
                >
                  通过
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// 财务报表页面
