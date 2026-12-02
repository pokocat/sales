import { motion, AnimatePresence } from "motion/react";
import { DollarSign, X, Sparkles } from "lucide-react";
import { createPortal } from "react-dom";

interface CommissionCalculatorModalProps {
  show: boolean;
  onClose: () => void;
  calcSupplyPrice: number;
  setCalcSupplyPrice: (value: number) => void;
  calcCommissionPool: number;
  setCalcCommissionPool: (value: number) => void;
  levels: any[];
}

export function CommissionCalculatorModal({
  show,
  onClose,
  calcSupplyPrice,
  setCalcSupplyPrice,
  calcCommissionPool,
  setCalcCommissionPool,
  levels,
}: CommissionCalculatorModalProps) {
  if (!show) return null;
  const portalTarget =
    typeof document !== "undefined"
      ? document.getElementById("miniapp-modal-root") || document.body
      : null;
  const isMiniAppPortal = portalTarget?.id === "miniapp-modal-root";

  const totalCommissionRatio = levels.slice(0, 5).reduce((sum, level) => sum + (level.directCommission || 0), 0);
  const supplyPointRate = calcSupplyPrice > 0 ? (calcCommissionPool / calcSupplyPrice * 100) : 0;
  const distributedTotal = totalCommissionRatio > 0 ? calcCommissionPool : 0;
  const unallocatedAmount = Math.max(0, calcCommissionPool - distributedTotal);
  const commissionLevels = [
    { level: 'G1', name: '平台总裁', gradient: 'from-[#CCFF00] to-[#FFD700]', index: 4 },
    { level: 'G2', name: '选品总监', gradient: 'from-purple-500 to-purple-600', index: 3 },
    { level: 'G3', name: '招商主席', gradient: 'from-blue-500 to-blue-600', index: 2 },
    { level: 'G4', name: '招商经理', gradient: 'from-amber-500 to-amber-600', index: 1 },
    { level: 'G5', name: '招商专员', gradient: 'from-emerald-500 to-emerald-600', index: 0 },
  ];

  if (!portalTarget) return null;

  const modal = (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`${isMiniAppPortal ? "absolute" : "fixed"} inset-0 bg-black/50 backdrop-blur-sm z-[10000] flex items-end justify-center p-3 pointer-events-auto`}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-gradient-to-br from-white to-gray-50 rounded-t-3xl rounded-b-2xl shadow-2xl w-full max-w-[420px] max-h-[88vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] p-4 rounded-t-3xl z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-black" />
                </div>
                <div>
                  <div className="text-base font-black text-black">
                    G1-G5分润计算器
                  </div>
                  <div className="text-[9px] text-black/70">
                    预估各级别招商分润收益
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-black" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            {/* Input Area */}
            <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-gray-100">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-4 h-4 bg-[#CCFF00]/20 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-[8px] font-black text-[#6d8a00]">供</span>
                  </div>
                  <span className="text-[11px] text-gray-900 font-black">供货价配置</span>
                </div>
                <span className="text-[9px] text-gray-400 font-bold whitespace-nowrap">不涉及零售价</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="min-w-0">
                  <div className="text-[10px] text-gray-500 font-bold mb-1">
                    供货价 <span className="text-[8px] text-gray-400">供应商报价</span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[11px] font-black text-gray-500">¥</span>
                    <input
                      type="number"
                      value={calcSupplyPrice}
                      onChange={(e) => setCalcSupplyPrice(Number(e.target.value))}
                      className="w-full text-sm font-black text-black bg-gray-50 border border-gray-200 rounded-lg pl-6 pr-2 py-1.5 text-center"
                      placeholder="199"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="text-[10px] text-gray-500 font-bold mb-1">
                    可分佣金额 <span className="text-[8px] text-gray-400">G1-G5总池</span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[11px] font-black text-gray-500">¥</span>
                    <input
                      type="number"
                      value={calcCommissionPool}
                      onChange={(e) => setCalcCommissionPool(Number(e.target.value))}
                      className="w-full text-sm font-black text-black bg-gray-50 border border-gray-200 rounded-lg pl-6 pr-2 py-1.5 text-center"
                      placeholder="50"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-gray-50 px-2.5 py-2">
                  <div className="text-[9px] text-gray-500 font-bold">佣金池总额</div>
                  <div className="text-sm font-black text-black mt-0.5">¥{calcCommissionPool.toFixed(2)}</div>
                </div>
                <div className="rounded-lg bg-[#F7FFE8] px-2.5 py-2 border border-[#CCFF00]/30">
                  <div className="text-[9px] text-gray-500 font-bold">供货提点率</div>
                  <div className="text-sm font-black text-[#6d8a00] mt-0.5">{supplyPointRate.toFixed(1)}%</div>
                </div>
              </div>
            </div>

            {/* G1-G5 Commission Display */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-[12px] font-black text-gray-900">G1-G5 分佣分配</span>
                </div>
                <span className="text-[10px] font-black text-gray-500 bg-gray-100 rounded-full px-2 py-0.5">
                  总池 ¥{calcCommissionPool.toFixed(2)}
                </span>
              </div>

              {commissionLevels.map((item) => {
                const levelData = levels[item.index];
                const commissionRatio = levelData?.directCommission || 0;
                const levelShare = totalCommissionRatio > 0 ? (commissionRatio / totalCommissionRatio) : 0;
                const commissionAmount = calcCommissionPool * levelShare;
                const levelSupplyPoint = calcSupplyPrice > 0 ? (commissionAmount / calcSupplyPrice * 100) : 0;
                const isConfigured = commissionRatio > 0 && totalCommissionRatio > 0;

                return (
                  <div key={item.level} className="bg-white rounded-xl p-2.5 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className={`w-8 h-8 bg-gradient-to-br ${item.gradient} rounded-lg flex items-center justify-center`}>
                          <span className="text-xs font-black text-white">{item.level}</span>
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold text-gray-900">{item.name}</div>
                          <div className="text-[8px] text-gray-500">
                            分润配比 {commissionRatio}%
                            {isConfigured && (
                              <span className="ml-1 text-gray-400">· 占池 {(levelShare * 100).toFixed(0)}%</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-base font-black ${isConfigured ? 'text-gray-950' : 'text-gray-400'}`}>
                          {isConfigured ? `¥${commissionAmount.toFixed(2)}` : '待分配'}
                        </div>
                        <div className="text-[8px] text-gray-500 font-bold">
                          {isConfigured ? `供货提点 ${levelSupplyPoint.toFixed(1)}%` : '请先配置分润比例'}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total Display */}
            <div className="bg-gradient-to-r from-[#CCFF00]/16 to-[#F7FFE8] rounded-xl p-3 border border-[#CCFF00]/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-black text-gray-900">分配校验</span>
                <span className="text-[10px] font-black text-gray-500">
                  供货提点 {supplyPointRate.toFixed(1)}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white/70 px-2 py-1.5">
                  <div className="text-[8px] font-bold text-gray-500">佣金池</div>
                  <div className="text-[12px] font-black text-gray-950">¥{calcCommissionPool.toFixed(2)}</div>
                </div>
                <div className="rounded-lg bg-white/70 px-2 py-1.5">
                  <div className="text-[8px] font-bold text-gray-500">已分配</div>
                  <div className="text-[12px] font-black text-gray-950">¥{distributedTotal.toFixed(2)}</div>
                </div>
                <div className="rounded-lg bg-white/70 px-2 py-1.5">
                  <div className="text-[8px] font-bold text-gray-500">未分配</div>
                  <div className={`text-[12px] font-black ${unallocatedAmount > 0 ? 'text-orange-600' : 'text-gray-950'}`}>
                    ¥{unallocatedAmount.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>

            {/* Tip */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5">
              <div className="text-[10px] text-amber-700 font-bold text-center leading-relaxed">
                佣金来自供应商设定的招商分佣额，与终端零售价无关。
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-full py-3 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-[#CCFF00]/30 transition-all"
            >
              确认
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );

  return createPortal(modal, portalTarget);
}
