// 批发阶梯价格展示组件
import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingDown, Award } from 'lucide-react';

interface PriceStep {
  quantity: number;
  price: number;
}

interface BulkPriceStepsProps {
  priceSteps: PriceStep[];
  currentQuantity?: number;
  onClose: () => void;
}

export function BulkPriceSteps({ priceSteps, currentQuantity = 100, onClose }: BulkPriceStepsProps) {
  // 按数量排序
  const sortedSteps = [...priceSteps].sort((a, b) => a.quantity - b.quantity);
  
  // 找出当前数量对应的阶梯
  const currentStepIndex = sortedSteps.findIndex((step, index) => {
    const nextStep = sortedSteps[index + 1];
    if (!nextStep) return currentQuantity >= step.quantity;
    return currentQuantity >= step.quantity && currentQuantity < nextStep.quantity;
  });

  // 计算节省金额
  const maxPrice = sortedSteps[0]?.price || 0;
  const getSavings = (price: number) => {
    return ((maxPrice - price) / maxPrice * 100).toFixed(1);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[80vh] overflow-hidden"
        >
          {/* 头部 */}
          <div className="sticky top-0 bg-white border-b border-[#F0F0F0] px-4 py-3 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[#1A1A1A]">批发阶梯价格</h3>
            <button
              onClick={onClose}
              className="p-1 hover:bg-[#F5F5F5] rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-[#666666]" />
            </button>
          </div>

          {/* 内容 */}
          <div className="p-4 overflow-y-auto max-h-[calc(80vh-60px)]">
            <div className="space-y-3">
              {sortedSteps.map((step, index) => {
                const isCurrent = index === currentStepIndex;
                const isRecommended = index === Math.floor(sortedSteps.length / 2); // 中间档位推荐
                const isBest = index === sortedSteps.length - 1; // 最高档位最优
                const nextStep = sortedSteps[index + 1];
                const savings = getSavings(step.price);

                return (
                  <motion.div
                    key={step.quantity}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isCurrent
                        ? 'border-[#1890FF] bg-[#F0F8FF]'
                        : 'border-[#F0F0F0] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-base font-medium text-[#1A1A1A]">
                            {step.quantity} {nextStep ? `- ${nextStep.quantity - 1}` : '+'} 件
                          </span>
                          {isRecommended && (
                            <span className="text-xs bg-[#52C41A] text-white px-2 py-0.5 rounded flex items-center gap-1">
                              <Award className="w-3 h-3" />
                              推荐
                            </span>
                          )}
                          {isBest && (
                            <span className="text-xs bg-[#FF4D4F] text-white px-2 py-0.5 rounded flex items-center gap-1">
                              <TrendingDown className="w-3 h-3" />
                              最优
                            </span>
                          )}
                          {isCurrent && (
                            <span className="text-xs bg-[#1890FF] text-white px-2 py-0.5 rounded">
                              当前档位
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-[#FF4D4F]">¥{step.price}</span>
                          <span className="text-sm text-[#666666]">/件</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-[#666666] mb-1">总成本</div>
                        <div className="text-lg font-semibold text-[#1A1A1A]">
                          ¥{(step.price * step.quantity).toLocaleString()}+
                        </div>
                      </div>
                    </div>

                    {parseFloat(savings) > 0 && (
                      <div className="mt-2 pt-2 border-t border-[#F0F0F0]">
                        <div className="flex items-center gap-2 text-sm">
                          <TrendingDown className="w-4 h-4 text-[#52C41A]" />
                          <span className="text-[#52C41A]">
                            比首档价节省 {savings}%
                          </span>
                          <span className="text-[#999999]">
                            单件省¥{(maxPrice - step.price).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* 提示说明 */}
            <div className="mt-4 p-3 bg-[#F5F5F5] rounded-lg">
              <div className="flex items-start gap-2">
                <div className="text-[#1890FF] mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1 text-xs text-[#666666] leading-relaxed">
                  <p className="mb-1">💡 <strong>采购建议：</strong></p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>购买数量越多，单价越低，利润率越高</li>
                    <li>推荐采购{sortedSteps[Math.floor(sortedSteps.length / 2)]?.quantity}件以上，性价比最高</li>
                    <li>首次采购建议选择中间档位，降低风险</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="sticky bottom-0 bg-white border-t border-[#F0F0F0] p-4">
            <button
              onClick={onClose}
              className="w-full bg-[#1890FF] text-white py-3 rounded-lg font-medium hover:bg-[#40A9FF] transition-colors"
            >
              我知道了
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
