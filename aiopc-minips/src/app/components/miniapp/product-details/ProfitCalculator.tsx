// 利润计算器 - 按需展开版
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Calculator, TrendingUp, DollarSign } from 'lucide-react';
import type { SupplyMethod, SupplyMethodPricing } from './SupplyMethodSelector';

interface ProfitCalculatorProps {
  pricing: SupplyMethodPricing;
  selectedMethod: SupplyMethod;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  retailPrice?: number;
  onRetailPriceChange?: (price: number) => void;
}

export function ProfitCalculator({
  pricing,
  selectedMethod,
  quantity,
  onQuantityChange,
  retailPrice: customRetailPrice,
  onRetailPriceChange,
}: ProfitCalculatorProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [retailPrice, setRetailPrice] = useState(customRetailPrice || pricing.retailPrice);

  // 计算当前成本价
  const currentCost = useMemo(() => {
    if (selectedMethod === 'bulk') {
      // 批发模式：根据数量查找阶梯价
      if (pricing.bulkPurchase.priceSteps) {
        const step = pricing.bulkPurchase.priceSteps
          .slice()
          .reverse()
          .find(s => quantity >= s.quantity);
        return step?.price || pricing.bulkPurchase.price;
      }
      return pricing.bulkPurchase.price;
    }
    if (selectedMethod === 'dropship') {
      return pricing.dropshipping.price;
    }
    return 0; // CPS无成本
  }, [selectedMethod, quantity, pricing]);

  // 计算利润数据
  const profitData = useMemo(() => {
    if (selectedMethod === 'cps') {
      // CPS模式：佣金就是利润
      const commission = pricing.cps.commission;
      const totalCommission = commission * quantity;
      return {
        totalCost: 0,
        totalRevenue: pricing.cps.price * quantity,
        totalProfit: totalCommission,
        unitProfit: commission,
        profitMargin: (commission / pricing.cps.price * 100).toFixed(1),
      };
    }

    // 批发/一件代发模式
    const totalCost = currentCost * quantity;
    const totalRevenue = retailPrice * quantity;
    const totalProfit = totalRevenue - totalCost;
    const unitProfit = retailPrice - currentCost;
    const profitMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : '0';

    return {
      totalCost,
      totalRevenue,
      totalProfit,
      unitProfit,
      profitMargin,
    };
  }, [selectedMethod, currentCost, quantity, retailPrice, pricing]);

  // 处理零售价修改
  const handleRetailPriceChange = (value: string) => {
    const price = parseFloat(value) || 0;
    setRetailPrice(price);
    onRetailPriceChange?.(price);
  };

  // 获利润率颜色
  const getProfitColor = (margin: string) => {
    const m = parseFloat(margin);
    if (m >= 60) return 'text-[#52C41A]'; // 绿色：高利润
    if (m >= 30) return 'text-[#FAAD14]'; // 橙色：中等利润
    return 'text-[#FF4D4F]'; // 红色：低利润
  };

  return (
    <div className="bg-white border border-[#F0F0F0] rounded-lg overflow-hidden">
      {/* 折叠头部 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#F8F9FA] transition-colors"
      >
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-[#1890FF]" />
          <span className="font-medium text-[#1A1A1A]">利润计算器</span>
        </div>
        <div className="flex items-center gap-3">
          {/* 简要利润信息 */}
          {!isExpanded && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-[#666666]">预估利润:</span>
              <span className={`font-semibold ${getProfitColor(profitData.profitMargin)}`}>
                ¥{profitData.totalProfit.toLocaleString()}
              </span>
              <span className={`text-xs ${getProfitColor(profitData.profitMargin)}`}>
                ({profitData.profitMargin}%)
              </span>
            </div>
          )}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-5 h-5 text-[#666666]" />
          </motion.div>
        </div>
      </button>

      {/* 展开内容 */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-[#F0F0F0]">
              <div className="mt-4 space-y-4">
                {/* 采购数量滑块 */}
                {selectedMethod !== 'cps' && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-[#1A1A1A]">采购数量</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={quantity}
                          onChange={(e) => onQuantityChange(parseInt(e.target.value) || 1)}
                          className="w-20 px-2 py-1 text-right border border-[#D9D9D9] rounded text-sm focus:outline-none focus:border-[#1890FF]"
                          min={selectedMethod === 'bulk' ? pricing.bulkPurchase.minQuantity : 1}
                        />
                        <span className="text-sm text-[#666666]">件</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={selectedMethod === 'bulk' ? pricing.bulkPurchase.minQuantity : 1}
                      max="500"
                      value={quantity}
                      onChange={(e) => onQuantityChange(parseInt(e.target.value))}
                      className="w-full h-2 bg-[#F0F0F0] rounded-lg appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #1890FF 0%, #1890FF ${((quantity - (selectedMethod === 'bulk' ? pricing.bulkPurchase.minQuantity : 1)) / (500 - (selectedMethod === 'bulk' ? pricing.bulkPurchase.minQuantity : 1))) * 100}%, #F0F0F0 ${((quantity - (selectedMethod === 'bulk' ? pricing.bulkPurchase.minQuantity : 1)) / (500 - (selectedMethod === 'bulk' ? pricing.bulkPurchase.minQuantity : 1))) * 100}%, #F0F0F0 100%)`
                      }}
                    />
                    {selectedMethod === 'bulk' && (
                      <div className="mt-1 text-xs text-[#999999]">
                        最低起订量: {pricing.bulkPurchase.minQuantity}件
                      </div>
                    )}
                  </div>
                )}

                {/* 零售价设置 */}
                {selectedMethod !== 'cps' && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-[#1A1A1A]">我的零售价</label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[#666666]">¥</span>
                        <input
                          type="number"
                          value={retailPrice}
                          onChange={(e) => handleRetailPriceChange(e.target.value)}
                          className="w-24 px-2 py-1 text-right border border-[#D9D9D9] rounded text-sm focus:outline-none focus:border-[#1890FF]"
                          step="0.01"
                          min="0"
                        />
                      </div>
                    </div>
                    <div className="text-xs text-[#999999]">
                      建议零售价: ¥{pricing.retailPrice}
                    </div>
                  </div>
                )}

                {/* CPS数量设置 */}
                {selectedMethod === 'cps' && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-[#1A1A1A]">预估推广数量</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={quantity}
                          onChange={(e) => onQuantityChange(parseInt(e.target.value) || 1)}
                          className="w-20 px-2 py-1 text-right border border-[#D9D9D9] rounded text-sm focus:outline-none focus:border-[#1890FF]"
                          min="1"
                        />
                        <span className="text-sm text-[#666666]">单</span>
                      </div>
                    </div>
                    <div className="text-xs text-[#999999]">
                      零售价: ¥{pricing.cps.price} | 佣金率: {pricing.cps.commissionRate}%
                    </div>
                  </div>
                )}

                {/* 分隔线 */}
                <div className="border-t border-[#F0F0F0]" />

                {/* 利润分析 */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-[#1890FF]" />
                    <span className="text-sm font-medium text-[#1A1A1A]">利润分析</span>
                  </div>

                  {selectedMethod !== 'cps' && (
                    <>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#666666]">成本:</span>
                        <span className="font-medium text-[#1A1A1A]">
                          ¥{profitData.totalCost.toLocaleString()}
                          <span className="text-xs text-[#999999] ml-1">
                            (¥{currentCost} × {quantity})
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#666666]">零售额:</span>
                        <span className="font-medium text-[#1A1A1A]">
                          ¥{profitData.totalRevenue.toLocaleString()}
                          <span className="text-xs text-[#999999] ml-1">
                            (¥{retailPrice} × {quantity})
                          </span>
                        </span>
                      </div>
                    </>
                  )}

                  <div className="flex items-center justify-between text-sm pt-2 border-t border-[#F0F0F0]">
                    <span className="text-[#666666]">
                      {selectedMethod === 'cps' ? '预估佣金:' : '毛利润:'}
                    </span>
                    <span className={`text-lg font-bold ${getProfitColor(profitData.profitMargin)}`}>
                      ¥{profitData.totalProfit.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#666666]">
                      {selectedMethod === 'cps' ? '佣金率:' : '利润率:'}
                    </span>
                    <span className={`text-lg font-semibold ${getProfitColor(profitData.profitMargin)}`}>
                      {profitData.profitMargin}%
                    </span>
                  </div>

                  {selectedMethod !== 'cps' && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#666666]">单件利润:</span>
                      <span className="font-medium text-[#52C41A]">
                        ¥{profitData.unitProfit.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                {/* 利润提示 */}
                <div className="mt-4 p-3 bg-[#F5F5F5] rounded-lg">
                  <div className="flex items-start gap-2">
                    <DollarSign className="w-4 h-4 text-[#1890FF] mt-0.5 flex-shrink-0" />
                    <div className="flex-1 text-xs text-[#666666] leading-relaxed">
                      {parseFloat(profitData.profitMargin) >= 60 && (
                        <span className="text-[#52C41A]">✨ 利润率很高，建议采购！</span>
                      )}
                      {parseFloat(profitData.profitMargin) >= 30 && parseFloat(profitData.profitMargin) < 60 && (
                        <span className="text-[#FAAD14]">💡 利润率适中，可以考虑采购</span>
                      )}
                      {parseFloat(profitData.profitMargin) < 30 && (
                        <span className="text-[#FF4D4F]">⚠️ 利润率较低，建议调整零售价或采购数量</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #1890FF;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #1890FF;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
