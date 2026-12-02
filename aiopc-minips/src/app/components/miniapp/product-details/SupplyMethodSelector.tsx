// 供货方式选择器 - 智能吸顶版
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Truck, TrendingUp, ChevronDown, Info } from 'lucide-react';

export interface SupplyMethodPricing {
  bulkPurchase: {
    price: number;
    minQuantity: number;
    priceSteps?: { quantity: number; price: number }[];
  };
  dropshipping: {
    price: number;
    minQuantity: number;
    shippingFee?: number;
  };
  cps: {
    price: number;
    commissionRate: number;
    commission: number;
  };
  retailPrice: number;
}

export type SupplyMethod = 'bulk' | 'dropship' | 'cps';

interface SupplyMethodSelectorProps {
  pricing: SupplyMethodPricing;
  selectedMethod: SupplyMethod;
  onMethodChange: (method: SupplyMethod) => void;
  quantity?: number;
  onShowPriceSteps?: () => void;
}

export function SupplyMethodSelector({
  pricing,
  selectedMethod,
  onMethodChange,
  quantity = 100,
  onShowPriceSteps,
}: SupplyMethodSelectorProps) {
  const [isSticky, setIsSticky] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState(0);

  // 监听滚动，实现智能吸顶
  useEffect(() => {
    const handleScroll = () => {
      if (!selectorRef.current) return;
      
      const rect = selectorRef.current.getBoundingClientRect();
      const offsetTop = selectorRef.current.offsetTop;
      
      // 当元素滚动到顶部时吸顶
      setIsSticky(window.scrollY > offsetTop - 60);
      setStickyTop(60); // 预留顶部导航栏高度
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 计算批发阶梯价格
  const getBulkPrice = (qty: number) => {
    if (!pricing.bulkPurchase.priceSteps) {
      return pricing.bulkPurchase.price;
    }
    const step = pricing.bulkPurchase.priceSteps
      .slice()
      .reverse()
      .find(s => qty >= s.quantity);
    return step?.price || pricing.bulkPurchase.price;
  };

  const bulkPrice = getBulkPrice(quantity);
  const bulkProfit = pricing.retailPrice - bulkPrice;
  const bulkMargin = ((bulkProfit / pricing.retailPrice) * 100).toFixed(1);

  const dropshipProfit = pricing.retailPrice - pricing.dropshipping.price;
  const dropshipMargin = ((dropshipProfit / pricing.retailPrice) * 100).toFixed(1);

  const cpsCommission = pricing.cps.commission;

  return (
    <>
      {/* 占位元素（吸顶时保持布局） */}
      {isSticky && <div style={{ height: '120px' }} />}
      
      {/* 主选择器 */}
      <div
        ref={selectorRef}
        className={`bg-white transition-all duration-300 ${
          isSticky
            ? 'fixed left-0 right-0 shadow-md z-40'
            : 'relative'
        }`}
        style={isSticky ? { top: `${stickyTop}px` } : {}}
      >
        <div className={`${isSticky ? 'px-4 py-2' : 'p-4'}`}>
          {/* 普通状态 */}
          {!isSticky && (
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-semibold text-[#1A1A1A]">选择供货方式</h3>
                <span className="text-xs text-[#999999]">不同方式价格不同</span>
              </div>

              {/* 囤货批发 */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => onMethodChange('bulk')}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedMethod === 'bulk'
                    ? 'border-[#1890FF] bg-[#F0F8FF]'
                    : 'border-[#F0F0F0] bg-white hover:border-[#D9D9D9]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-1 ${selectedMethod === 'bulk' ? 'text-[#1890FF]' : 'text-[#666666]'}`}>
                    <Package className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-[#1A1A1A]">囤货批发</span>
                      <span className="text-xs bg-[#52C41A] text-white px-2 py-0.5 rounded">推荐</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-xl font-bold text-[#FF4D4F]">¥{bulkPrice}</span>
                      <span className="text-sm text-[#666666]">/件</span>
                      <span className="text-xs text-[#999999]">
                        最低{pricing.bulkPurchase.minQuantity}件起订
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-[#52C41A]">
                        利润率: {bulkMargin}%
                      </span>
                      <span className="text-[#666666]">
                        {quantity}件利润: ¥{(bulkProfit * quantity).toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-xs text-[#1890FF]">
                      <Info className="w-3 h-3" />
                      <span>囤货价最低，利润最高！</span>
                    </div>
                  </div>
                  {selectedMethod === 'bulk' && (
                    <div className="text-[#1890FF]">
                      <div className="w-5 h-5 rounded-full border-2 border-[#1890FF] flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-[#1890FF]" />
                      </div>
                    </div>
                  )}
                </div>
                {selectedMethod === 'bulk' && pricing.bulkPurchase.priceSteps && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onShowPriceSteps?.();
                    }}
                    className="mt-3 text-sm text-[#1890FF] flex items-center gap-1 hover:underline"
                  >
                    查看批发阶梯价 <ChevronDown className="w-4 h-4" />
                  </button>
                )}
              </motion.button>

              {/* 一件代发 */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => onMethodChange('dropship')}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedMethod === 'dropship'
                    ? 'border-[#1890FF] bg-[#F0F8FF]'
                    : 'border-[#F0F0F0] bg-white hover:border-[#D9D9D9]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-1 ${selectedMethod === 'dropship' ? 'text-[#1890FF]' : 'text-[#666666]'}`}>
                    <Truck className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-[#1A1A1A]">一件代发</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-xl font-bold text-[#FF4D4F]">¥{pricing.dropshipping.price}</span>
                      <span className="text-sm text-[#666666]">/件</span>
                      <span className="text-xs text-[#999999]">
                        {pricing.dropshipping.minQuantity}件起订
                      </span>
                      {pricing.dropshipping.shippingFee === 0 && (
                        <span className="text-xs bg-[#F5F5F5] text-[#666666] px-2 py-0.5 rounded">包邮</span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-[#52C41A]">
                        利润率: {dropshipMargin}%
                      </span>
                      <span className="text-[#666666]">
                        单件利润: ¥{dropshipProfit}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-xs text-[#1890FF]">
                      <Info className="w-3 h-3" />
                      <span>无需囤货，降低风险</span>
                    </div>
                  </div>
                  {selectedMethod === 'dropship' && (
                    <div className="text-[#1890FF]">
                      <div className="w-5 h-5 rounded-full border-2 border-[#1890FF] flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-[#1890FF]" />
                      </div>
                    </div>
                  )}
                </div>
              </motion.button>

              {/* CPS推广 */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => onMethodChange('cps')}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedMethod === 'cps'
                    ? 'border-[#1890FF] bg-[#F0F8FF]'
                    : 'border-[#F0F0F0] bg-white hover:border-[#D9D9D9]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-1 ${selectedMethod === 'cps' ? 'text-[#1890FF]' : 'text-[#666666]'}`}>
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-[#1A1A1A]">CPS推广</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-xl font-bold text-[#FF4D4F]">¥{pricing.cps.price}</span>
                      <span className="text-sm text-[#666666]">/件</span>
                      <span className="text-xs bg-[#FAAD14] bg-opacity-10 text-[#FAAD14] px-2 py-0.5 rounded">
                        佣金率{pricing.cps.commissionRate}%
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-[#52C41A]">
                        预估佣金: ¥{cpsCommission}/件
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-xs text-[#1890FF]">
                      <Info className="w-3 h-3" />
                      <span>零成本，分享即赚</span>
                    </div>
                  </div>
                  {selectedMethod === 'cps' && (
                    <div className="text-[#1890FF]">
                      <div className="w-5 h-5 rounded-full border-2 border-[#1890FF] flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-[#1890FF]" />
                      </div>
                    </div>
                  )}
                </div>
              </motion.button>
            </div>
          )}

          {/* 吸顶状态（简化版） */}
          {isSticky && (
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onMethodChange('bulk')}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedMethod === 'bulk'
                    ? 'bg-[#1890FF] text-white'
                    : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E8E8E8]'
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  <Package className="w-4 h-4" />
                  <span>囤货 ¥{bulkPrice}</span>
                </div>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onMethodChange('dropship')}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedMethod === 'dropship'
                    ? 'bg-[#1890FF] text-white'
                    : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E8E8E8]'
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  <Truck className="w-4 h-4" />
                  <span>代发 ¥{pricing.dropshipping.price}</span>
                </div>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onMethodChange('cps')}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedMethod === 'cps'
                    ? 'bg-[#1890FF] text-white'
                    : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E8E8E8]'
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>CPS {pricing.cps.commissionRate}%</span>
                </div>
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
