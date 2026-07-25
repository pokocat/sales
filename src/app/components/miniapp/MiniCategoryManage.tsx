import {
  Plus,
  ChevronRight,
} from "lucide-react";

export function MiniCategoryManage({
  onBack,
}: {
  onBack: () => void;
}) {
  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900">
      {/* Header */}
      <div className="bg-[#CCFF00] pt-14 pb-6 px-6 rounded-b-[32px] relative overflow-hidden shadow-lg z-10">
        {/* 统计 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              分类总数
            </div>
            <div className="text-2xl font-black text-black">
              12
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl text-center">
            <div className="text-xs font-bold text-gray-600 mb-1">
              商品总数
            </div>
            <div className="text-2xl font-black text-[#CCFF00]">
              3,456
            </div>
          </div>
        </div>
      </div>

      {/* 分类列表 */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 no-scrollbar">
        {[
          { name: "日用品", count: 856, icon: "🏠" },
          { name: "电子产品", count: 432, icon: "📱" },
          { name: "服饰", count: 678, icon: "👔" },
          { name: "美妆个护", count: 523, icon: "💄" },
          { name: "食品饮料", count: 345, icon: "🍔" },
          { name: "图书音像", count: 234, icon: "📚" },
          { name: "运动户外", count: 156, icon: "⚽" },
          { name: "母婴用品", count: 232, icon: "👶" },
        ].map((category, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-2xl">
                  {category.icon}
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">
                    {category.name}
                  </div>
                  <div className="text-[10px] text-gray-500 font-bold">
                    {category.count} 个商品
                  </div>
                </div>
              </div>
              <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#CCFF00] transition-colors">
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        ))}

        {/* 添加分类按钮 */}
        <button className="w-full p-4 rounded-2xl border-2 border-dashed border-gray-200 bg-white/50 flex items-center justify-center gap-2 text-gray-400 hover:border-[#CCFF00] hover:text-black transition-all">
          <Plus className="w-5 h-5" />
          <span className="text-sm font-bold">添加新分类</span>
        </button>
      </div>
    </div>
  );
}

// 代理佣金页面
