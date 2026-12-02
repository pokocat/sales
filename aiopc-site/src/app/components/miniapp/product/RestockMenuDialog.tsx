// 补货选择菜单对话框 - 赛博朋克风格
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Zap, X } from 'lucide-react';

interface RestockMenuDialogProps {
  open: boolean;
  onClose: () => void;
  onAddToCart: () => void;
  onQuickOrder: () => void;
  productName: string;
}

export function RestockMenuDialog({
  open,
  onClose,
  onAddToCart,
  onQuickOrder,
  productName,
}: RestockMenuDialogProps) {
  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
          />

          {/* 菜单内容 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm z-[9999]"
          >
            <div className="bg-black border-2 border-[#CCFF00]/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(204,255,0,0.15)]">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#CCFF00]/20 to-transparent border-b border-[#CCFF00]/30 px-5 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0 mr-2">
                    <h3 className="text-white font-black text-base mb-1">选择补货方式</h3>
                    <p className="text-gray-400 text-xs truncate">{productName}</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-lg transition-all"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* 选项 */}
              <div className="p-4 space-y-3">
                {/* 加入购物车 */}
                <button
                  onClick={() => {
                    onAddToCart();
                    onClose();
                  }}
                  className="w-full bg-gradient-to-br from-[#CCFF00]/10 to-transparent border border-[#CCFF00]/30 rounded-xl p-4 hover:from-[#CCFF00]/20 hover:border-[#CCFF00]/50 transition-all active:scale-95 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#CCFF00] rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(204,255,0,0.3)] group-hover:shadow-[0_0_25px_rgba(204,255,0,0.5)] transition-all">
                      <ShoppingCart className="w-6 h-6 text-black" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-white font-bold text-sm mb-0.5">加入购物车</div>
                      <div className="text-gray-400 text-xs">继续选品，稍后统一下单</div>
                    </div>
                  </div>
                </button>

                {/* 立即下单 */}
                <button
                  onClick={() => {
                    onQuickOrder();
                    onClose();
                  }}
                  className="w-full bg-gradient-to-br from-[#CCFF00] to-[#b8e600] rounded-xl p-4 hover:from-[#b8e600] hover:to-[#CCFF00] transition-all active:scale-95 shadow-[0_0_20px_rgba(204,255,0,0.2)] hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center shadow-lg">
                      <Zap className="w-6 h-6 text-[#CCFF00] fill-current" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-black font-black text-sm mb-0.5">立即下单</div>
                      <div className="text-black/70 text-xs font-bold">快速补货，立即到账</div>
                    </div>
                  </div>
                </button>
              </div>

              {/* Footer 提示 */}
              <div className="bg-white/5 border-t border-white/10 px-5 py-3">
                <p className="text-gray-400 text-[10px] text-center">
                  💡 低库存时建议立即下单补货
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
