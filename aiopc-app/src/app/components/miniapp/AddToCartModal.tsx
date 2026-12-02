import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, ShoppingCart, Zap, DollarSign, Package, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from 'sonner';
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface AddToCartModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    wholesalePrice?: number;
    dropshipPrice: number;
    price: number;
    profit: number;
    minBulkQty: number;
    stock: number;
  };
  mode: "cart" | "immediate"; // cart=加入进货车, immediate=立即批发
  onConfirm: (productId: string, quantity: number, mode: "cart" | "immediate") => void;
}

export function AddToCartModal({ isOpen, onClose, product, mode, onConfirm }: AddToCartModalProps) {
  const [quantity, setQuantity] = useState(product.minBulkQty || 1);

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > product.minBulkQty) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleConfirm = () => {
    if (quantity < product.minBulkQty) {
      toast.error(`最低起订量为${product.minBulkQty}件`);
      return;
    }

    onConfirm(product.id, quantity, mode);
    onClose();

    if (mode === "cart") {
      toast.success(`已加入进货车: ${product.name} x${quantity}`);
    } else {
      toast.success(`立即批发: ${product.name} x${quantity}`);
    }
  };

  const handleClose = () => {
    setQuantity(product.minBulkQty || 1);
    onClose();
  };

  // 计算总成本和预计利润
  const unitCost = product.wholesalePrice || product.dropshipPrice;
  const totalCost = unitCost * quantity;
  const unitProfit = product.price - unitCost;
  const totalProfit = unitProfit * quantity;
  const profitRate = ((unitProfit / product.price) * 100).toFixed(1);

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
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-sm bg-white rounded-2xl z-[9999] overflow-hidden shadow-2xl"
          >
            {/* 头部 */}
            <div className="bg-gradient-to-r from-gray-50 to-white px-5 py-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-2">
                {mode === "cart" ? (
                  <>
                    <ShoppingCart className="w-5 h-5 text-blue-600" />
                    <h3 className="text-[15px] font-bold text-black">加入进货车</h3>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 text-[#CCFF00]" />
                    <h3 className="text-[15px] font-bold text-black">立即批发</h3>
                  </>
                )}
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 内容 */}
            <div className="p-5 space-y-4">
              {/* 商品信息 */}
              <div className="flex gap-3">
                <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                  <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-bold text-gray-900 line-clamp-2 leading-tight mb-1">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-gray-500">批发价</span>
                    <span className="text-[15px] font-black text-black">¥{unitCost}</span>
                    <span className="text-[10px] text-gray-400">/件</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Package className="w-3 h-3 text-gray-400" />
                    <span className="text-[9px] text-gray-500">库存 {product.stock} 件</span>
                    <span className="text-[9px] text-gray-400">•</span>
                    <span className="text-[9px] text-gray-500">起订 {product.minBulkQty} 件</span>
                  </div>
                </div>
              </div>

              {/* 数量选择器 */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-bold text-gray-700">采购数量</span>
                  {quantity < product.minBulkQty && (
                    <span className="text-[9px] text-orange-600 font-bold">
                      最低{product.minBulkQty}件
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= product.minBulkQty}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                      quantity <= product.minBulkQty
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-white border-2 border-gray-300 text-gray-700 hover:border-black active:scale-95"
                    }`}
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <div className="flex-1 text-center">
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || product.minBulkQty;
                        setQuantity(Math.max(product.minBulkQty, val));
                      }}
                      className="w-full text-center text-[20px] font-black text-black bg-transparent border-none outline-none"
                    />
                    <div className="text-[9px] text-gray-400 mt-0.5">件</div>
                  </div>

                  <button
                    onClick={handleIncrement}
                    className="w-10 h-10 rounded-lg bg-white border-2 border-gray-300 text-gray-700 hover:border-black active:scale-95 flex items-center justify-center transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* 阶梯价格提示（可选） */}
                {product.minBulkQty > 1 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-gray-500">满{product.minBulkQty * 2}件</span>
                      <span className="text-green-600 font-bold">可享更低价</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 成本和利润预估 */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <DollarSign className="w-3 h-3 text-gray-500" />
                      <span className="text-[10px] text-gray-500">采购成本</span>
                    </div>
                    <div className="text-[16px] font-black text-black">¥{totalCost.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <TrendingUp className="w-3 h-3 text-green-600" />
                      <span className="text-[10px] text-green-600">预计利润</span>
                    </div>
                    <div className="text-[16px] font-black text-green-600">¥{totalProfit.toFixed(2)}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-600">单件利润</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-gray-700">¥{unitProfit.toFixed(2)}</span>
                      <div className="px-1.5 py-0.5 rounded bg-green-600 text-white text-[9px] font-bold">
                        {profitRate}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="px-5 pb-5">
              <button
                onClick={handleConfirm}
                className={`w-full h-12 rounded-xl text-[14px] font-bold transition-all active:scale-95 ${
                  mode === "cart"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-black text-[#CCFF00] hover:bg-gray-800"
                }`}
              >
                {mode === "cart" ? (
                  <>确认加入进货车 ({quantity}件)</>
                ) : (
                  <>立即批发 (¥{totalCost.toFixed(2)})</>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
