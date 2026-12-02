import { useState } from "react";
import {
  Building,
  ChevronRight,
  Star,
  Search,
} from "lucide-react";

export function MiniSupplierList({
  onBack,
}: {
  onBack: () => void;
}) {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900">
      {/* Header */}
      <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative overflow-hidden shadow-lg z-10">
        {/* 搜索框 */}
        <div className="bg-white/90 backdrop-blur-md rounded-full h-11 flex items-center px-4 shadow-sm">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="搜索供应商名称..."
            className="flex-1 text-xs bg-transparent border-none outline-none placeholder:text-gray-400 font-bold text-black"
          />
        </div>
      </div>

      {/* 筛选标签 */}
      <div className="px-6 py-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {[
            "全部",
            "日用品",
            "电子产品",
            "服���",
            "美妆",
            "食品",
          ].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                activeFilter === filter
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* 供应商列表 */}
      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-3 no-scrollbar">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Building className="w-6 h-6 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-gray-900 mb-1">
                  优质供应商{i}号
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[9px] bg-[#CCFF00]/20 text-black px-2 py-0.5 rounded-full border border-[#CCFF00]/30 font-bold">
                    日用品
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-[10px] font-bold text-gray-600">
                      4.{9 - i}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-gray-500">
                  <span>商品数: {120 + i * 10}</span>
                  <span>合作: {360 + i * 30}天</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 商品分类管理
