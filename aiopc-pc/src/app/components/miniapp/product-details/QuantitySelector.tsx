// 数量选择器 - 支持动态起订量
import { useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, ShoppingCart, Zap } from 'lucide-react';
import { toast } from 'sonner';
import type { SupplyMethod, SupplyMethodPricing } from './SupplyMethodSelector';

interface QuantitySelectorProps {
  pricing: SupplyMethodPricing;
  selectedMethod: SupplyMethod;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
}

export function QuantitySelector({
  pricing,
  selectedMethod,
  quantity,
  onQuantityChange,
  onAddToCart,
  onBuyNow,
}: QuantitySelectorProps) {
  const [inputValue, setInputValue] = useState(quantity.toString());

  // 获取最低起订量
  const minQuantity = selectedMethod === 'bulk' 
    ? pricing.bulkPurchase.minQuantity 
    : pricing.dropshipping.minQuantity;

  // 获取当前单价
  const getCurrentPrice = () => {
    if (selectedMethod === 'bulk') {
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
    return pricing.cps.price;
  };

  const currentPrice = getCurrentPrice();

  // 计算总成本
  const totalCost = selectedMethod === 'cps' ? 0 : currentPrice * quantity;

  // 计算预估利润
  const estimatedProfit = selectedMethod === 'cps' 
    ? pricing.cps.commission * quantity 
    : (pricing.retailPrice - currentPrice) * quantity;

  // 快速选择数量
  const quickSelectOptions = selectedMethod === 'bulk'
    ? [
        pricing.bulkPurchase.minQuantity,
        pricing.bulkPurchase.minQuantity * 2,
        pricing.bulkPurchase.minQuantity * 4,
        pricing.bulkPurchase.minQuantity * 10,
      ]
    : [1, 5, 10, 20];

  // 处理数量增减
  const handleIncrement = () => {
    onQuantityChange(quantity + 1);
    setInputValue((quantity + 1).toString());
  };

  const handleDecrement = () => {
    if (quantity <= minQuantity) {
      toast.error(`最低起订量为 ${minQuantity} 件`);
      return;
    }
    onQuantityChange(quantity - 1);
    setInputValue((quantity - 1).toString());
  };

  // 处理输入框变化
  const handleInputChange = (value: string) => {
    setInputValue(value);
    const num = parseInt(value);
    if (!isNaN(num) && num >= minQuantity) {
      onQuantityChange(num);
    }
  };

  // 处理输入框失焦
  const handleInputBlur = () => {
    const num = parseInt(inputValue);
    if (isNaN(num) || num < minQuantity) {
      toast.error(`最低起订量为 ${minQuantity} 件`);
      setInputValue(minQuantity.toString());
      onQuantityChange(minQuantity);
    } else {
      setInputValue(num.toString());
      onQuantityChange(num);
    }
  };

  // 快速选择
  const handleQuickSelect = (qty: number) => {
    onQuantityChange(qty);
    setInputValue(qty.toString());
  };

  return (
    <div className="bg-white border-t border-[#F0F0F0]">
      <div className="p-4 space-y-4">
        {/* 购买数量标题 */}
        <div className="flex items-center justify-between">
          <h4 className="text-base font-semibold text-[#1A1A1A]">购买数量</h4>
          {selectedMethod !== 'cps' && (
            <span className="text-xs text-[#999999]">
              最低{minQuantity}件起订
            </span>
          )}
        </div>

        {/* CPS模式特殊提示 */}
        {selectedMethod === 'cps' && (
          <div className="p-3 bg-[#FFF7E6] border border-[#FAAD14] rounded-lg">
            <div className="flex items-start gap-2">
              <Zap className="w-4 h-4 text-[#FAAD14] mt-0.5 flex-shrink-0" />
              <div className="flex-1 text-xs text-[#FAAD14]">
                <p className="font-medium mb-1">CPS推广模式无需囤货</p>
                <p className="text-[#999999]">下方数量仅用于预估佣金收益，实际推广不限数量</p>
              </div>
            </div>
          </div>
        )}

        {/* 数量调节器 */}
        <div className="flex items-center gap-4">
          <div className="flex items-center border-2 border-[#D9D9D9] rounded-lg overflow-hidden">
            <button
              onClick={handleDecrement}
              disabled={quantity <= minQuantity}
              className="w-12 h-12 flex items-center justify-center bg-white hover:bg-[#F5F5F5] disabled:bg-[#F5F5F5] disabled:text-[#BFBFBF] transition-colors"
            >
              <Minus className="w-5 h-5" />
            </button>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onBlur={handleInputBlur}
              className="w-20 h-12 text-center text-lg font-semibold border-x-2 border-[#D9D9D9] focus:outline-none"
              min={minQuantity}
            />
            <button
              onClick={handleIncrement}
              className="w-12 h-12 flex items-center justify-center bg-white hover:bg-[#F5F5F5] transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1">
            <div className="text-xs text-[#999999] mb-1">当前单价</div>
            <div className="text-lg font-bold text-[#FF4D4F]">¥{currentPrice}</div>
          </div>

          {selectedMethod !== 'cps' && (
            <div className="flex-1">
              <div className="text-xs text-[#999999] mb-1">总成本</div>
              <div className="text-lg font-bold text-[#1A1A1A]">
                ¥{totalCost.toLocaleString()}
              </div>
            </div>
          )}
        </div>

        {/* 快速选择按钮 */}
        <div>
          <div className="text-xs text-[#666666] mb-2">快速选择:</div>
          <div className="flex items-center gap-2">
            {quickSelectOptions.map((option) => (
              <motion.button
                key={option}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleQuickSelect(option)}
                className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  quantity === option
                    ? 'bg-[#1890FF] text-white'
                    : 'bg-[#F5F5F5] text-[#666666] hover:bg-[#E8E8E8]'
                }`}
              >
                {option}件
              </motion.button>
            ))}
          </div>
        </div>

        {/* 预估利润 */}
        <div className="p-3 bg-[#F0F8FF] border border-[#1890FF] border-opacity-30 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#666666]">
              {selectedMethod === 'cps' ? '预估佣金收益:' : '预估利润:'}
            </span>
            <span className="text-xl font-bold text-[#52C41A]">
              ¥{estimatedProfit.toLocaleString()}
            </span>
          </div>
          <div className="mt-1 text-xs text-[#999999]">
            {selectedMethod === 'cps' 
              ? `按零售价 ¥${pricing.cps.price} 计算，佣金率 ${pricing.cps.commissionRate}%`
              : `按零售价 ¥${pricing.retailPrice} 计算`
            }
          </div>
        </div>
      </div>

      {/* 底部操作按钮 */}
      <div className="sticky bottom-0 bg-white border-t border-[#F0F0F0] p-4 flex items-center gap-3 shadow-lg">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onAddToCart}
          className="flex-1 py-3 bg-white border-2 border-[#1890FF] text-[#1890FF] rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#F0F8FF] transition-colors"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>加入进货单</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onBuyNow}
          className="flex-1 py-3 bg-[#1890FF] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#40A9FF] transition-colors"
        >
          <Zap className="w-5 h-5" />
          <span>
            {selectedMethod === 'cps' ? '生成推广链接' : '立即采购'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
