import { motion, AnimatePresence } from "motion/react";
import { X, DollarSign, Check, TrendingUp, AlertCircle, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from 'sonner';
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface CPSConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    price: number;
    dropshipPrice: number;
  };
  onConfirm: (productId: string, config: {
    platforms: string[];
    commissionRate: number;
    promotionLink?: string;
  }) => void;
}

export function CPSConfigModal({ isOpen, onClose, product, onConfirm }: CPSConfigModalProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [commissionRate, setCommissionRate] = useState(15); // 默认15%佣金

  // CPS平台配置
  const cpsPlatforms = [
    { id: "wechat", name: "微信小店", icon: "💚", desc: "微信推客联盟", color: "bg-green-50 border-green-200 text-green-700" },
    { id: "taobao", name: "淘宝联盟", icon: "🟠", desc: "淘宝客推广", color: "bg-orange-50 border-orange-200 text-orange-700" },
    { id: "jd", name: "京东联盟", icon: "🔴", desc: "京东联盟推广", color: "bg-red-50 border-red-200 text-red-700" },
    { id: "pdd", name: "拼多多", icon: "🟡", desc: "多多进宝", color: "bg-yellow-50 border-yellow-200 text-yellow-700" },
    { id: "douyin", name: "抖音精选", icon: "⚫", desc: "抖音小店联盟", color: "bg-gray-50 border-gray-200 text-gray-700" },
    { id: "kuaishou", name: "快手联盟", icon: "🟠", desc: "快手小店推广", color: "bg-orange-50 border-orange-200 text-orange-700" },
    { id: "xiaohongshu", name: "小红书", icon: "🔴", desc: "小红书种草", color: "bg-red-50 border-red-200 text-red-700" },
    { id: "meituan", name: "美团联盟", icon: "🟡", desc: "美团推广", color: "bg-yellow-50 border-yellow-200 text-yellow-700" },
  ];

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev => {
      if (prev.includes(platformId)) {
        return prev.filter(id => id !== platformId);
      }
      return [...prev, platformId];
    });
  };

  const handleConfirm = () => {
    if (selectedPlatforms.length === 0) {
      toast.error("请至少选择一个CPS平台");
      return;
    }

    if (commissionRate < 5 || commissionRate > 50) {
      toast.error("佣金比例需在5%-50%之间");
      return;
    }

    onConfirm(product.id, {
      platforms: selectedPlatforms,
      commissionRate,
    });

    onClose();
    toast.success(`CPS配置成功：已选${selectedPlatforms.length}个平台，佣金${commissionRate}%`);
  };

  const handleClose = () => {
    setSelectedPlatforms([]);
    setCommissionRate(15);
    onClose();
  };

  // 计算佣金金额
  const commissionAmount = (product.price * commissionRate / 100).toFixed(2);
  const myProfit = product.price - product.dropshipPrice - parseFloat(commissionAmount);
  const myProfitRate = ((myProfit / product.price) * 100).toFixed(1);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[9998]"
            onClick={handleClose}
          />

          {/* 弹窗内容 */}
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[9999] mx-auto overflow-hidden"
            style={{ maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-t-3xl shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
              {/* 头部 */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-5 py-4 flex items-center justify-between border-b border-purple-100">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-600" />
                  <h3 className="text-[15px] font-bold text-black">配置CPS推广</h3>
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full bg-white text-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 滚动内容 */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {/* 商品信息 */}
                <div className="flex gap-3 bg-gray-50 rounded-xl p-3">
                  <div className="w-16 h-16 bg-white rounded-lg overflow-hidden shrink-0">
                    <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12px] font-bold text-gray-900 line-clamp-2 leading-tight mb-1">
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-500">售价</span>
                      <span className="text-[13px] font-black text-black">¥{product.price}</span>
                    </div>
                  </div>
                </div>

                {/* 选择CPS平台 */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[12px] font-bold text-gray-700">选择推广平台</h4>
                    <span className="text-[10px] text-gray-500">
                      已选 {selectedPlatforms.length} 个
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {cpsPlatforms.map(platform => {
                      const isSelected = selectedPlatforms.includes(platform.id);
                      return (
                        <button
                          key={platform.id}
                          onClick={() => togglePlatform(platform.id)}
                          className={`p-3 rounded-xl border-2 transition-all text-left ${
                            isSelected
                              ? `${platform.color} border-current shadow-sm`
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{platform.icon}</span>
                              <div>
                                <div className={`text-[11px] font-bold ${isSelected ? '' : 'text-gray-900'}`}>
                                  {platform.name}
                                </div>
                                <div className={`text-[9px] mt-0.5 ${isSelected ? 'opacity-80' : 'text-gray-500'}`}>
                                  {platform.desc}
                                </div>
                              </div>
                            </div>
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-current bg-opacity-20 flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3" />
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 佣金比例设置 */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[12px] font-bold text-gray-700">设置佣金比例</h4>
                    <span className="text-[11px] font-bold text-purple-600">{commissionRate}%</span>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    {/* 滑块 */}
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="1"
                      value={commissionRate}
                      onChange={(e) => setCommissionRate(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />

                    {/* 刻度提示 */}
                    <div className="flex justify-between text-[9px] text-gray-400 mt-2">
                      <span>5%</span>
                      <span>20%</span>
                      <span>35%</span>
                      <span>50%</span>
                    </div>

                    {/* 推荐提示 */}
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-600">
                        <AlertCircle className="w-3 h-3" />
                        <span>推荐佣金比例：10%-20%，吸引力更强</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 收益预估 */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <h4 className="text-[11px] font-bold text-green-700">收益预估（每单）</h4>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-600">商品售价</span>
                      <span className="text-[11px] font-bold text-gray-900">¥{product.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-600">代发成本</span>
                      <span className="text-[11px] font-bold text-gray-700">-¥{product.dropshipPrice}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-purple-600">推广佣金 ({commissionRate}%)</span>
                      <span className="text-[11px] font-bold text-purple-600">-¥{commissionAmount}</span>
                    </div>
                    <div className="pt-2 border-t border-green-300 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-green-700">我的净利润</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-black text-green-600">¥{myProfit.toFixed(2)}</span>
                        <div className="px-1.5 py-0.5 rounded bg-green-600 text-white text-[9px] font-bold">
                          {myProfitRate}%
                        </div>
                      </div>
                    </div>
                  </div>

                  {myProfit < 0 && (
                    <div className="mt-3 pt-3 border-t border-red-200 bg-red-50 rounded-lg p-2">
                      <div className="flex items-center gap-1.5 text-[10px] text-red-600">
                        <AlertCircle className="w-3 h-3" />
                        <span>警告：佣金比例过高，会导致亏损</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 底部按钮 */}
              <div className="p-5 border-t border-gray-100 bg-white">
                <button
                  onClick={handleConfirm}
                  disabled={selectedPlatforms.length === 0 || myProfit < 0}
                  className={`w-full h-12 rounded-xl text-[14px] font-bold transition-all active:scale-95 ${
                    selectedPlatforms.length === 0 || myProfit < 0
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg"
                  }`}
                >
                  确认配置CPS
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
