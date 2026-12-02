import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";

export type SortOption =
  | "ai_recommended"
  | "profit_rate"
  | "sales"
  | "price_low_high"
  | "price_high_low"
  | "stock_sufficient"
  | "cps_commission"
  | "wholesale_profit"
  | "dropship_profit"
  | "newly_added"
  | "authorized_sellable"
  | "channel_match";

interface SortMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentSort: SortOption;
  onSelectSort: (sort: SortOption) => void;
}

export function SortMenu({ isOpen, onClose, currentSort, onSelectSort }: SortMenuProps) {
  const sortOptions: Array<{ id: SortOption; name: string; desc: string }> = [
    { id: "ai_recommended", name: "AI推荐", desc: "智能推荐最适合你的商品" },
    { id: "profit_rate", name: "利润率优先", desc: "高毛利商品优先" },
    { id: "sales", name: "销量优先", desc: "热销商品优先" },
    { id: "price_low_high", name: "价格从低到高", desc: "低价商品优先" },
    { id: "price_high_low", name: "价格从高到低", desc: "高价商品优先" },
    { id: "stock_sufficient", name: "库存充足优先", desc: "现货充足优先" },
    { id: "cps_commission", name: "CPS佣金优先", desc: "高佣金商品优先" },
    { id: "wholesale_profit", name: "批发利润优先", desc: "批发利润高的商品" },
    { id: "dropship_profit", name: "代发利润优先", desc: "代发利润高的商品" },
    { id: "newly_added", name: "上新优先", desc: "最新上架商品" },
    { id: "authorized_sellable", name: "授权可卖优先", desc: "已授权商品优先" },
    { id: "channel_match", name: "适合当前渠道优先", desc: "匹配你的销售渠道" },
  ];

  const handleSelect = (sort: SortOption) => {
    onSelectSort(sort);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-[9998]"
            onClick={onClose}
          />

          {/* 菜单 */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[120px] right-4 w-64 bg-white rounded-xl shadow-2xl z-[9999] overflow-hidden border border-gray-200"
          >
            <div className="max-h-[70vh] overflow-y-auto">
              {sortOptions.map((option, index) => {
                const isSelected = currentSort === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelect(option.id)}
                    className={`w-full px-4 py-3 text-left transition-colors ${
                      index !== 0 ? "border-t border-gray-100" : ""
                    } ${
                      isSelected
                        ? "bg-[#CCFF00]/10"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className={`text-[13px] font-bold mb-0.5 ${
                          isSelected ? "text-black" : "text-gray-900"
                        }`}>
                          {option.name}
                        </div>
                        <div className="text-[10px] text-gray-500">
                          {option.desc}
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
