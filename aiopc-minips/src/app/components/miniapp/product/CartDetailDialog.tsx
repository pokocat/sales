// 购物车明细对话框 - 赛博朋克风格（多SKU版本）
import { motion, AnimatePresence } from 'motion/react';
import { X, Package, TruckIcon, DollarSign } from 'lucide-react';

interface CartDetailDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
  };
  skuItems: Array<{
    color: string;
    size: string;
    colorCode: string;
    price: number;
    quantity: number;
  }>;
  shippingFee: number;
}

export function CartDetailDialog({
  open,
  onClose,
  product,
  skuItems,
  shippingFee,
}: CartDetailDialogProps) {
  if (!open) return null;

  // 计算总计
  const itemTotal = skuItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const grandTotal = itemTotal + shippingFee;
  const totalQuantity = skuItems.reduce((sum, item) => sum + item.quantity, 0);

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
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[10000]"
          />

          {/* 明细内容 */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md z-[10001]"
          >
            <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 border-2 border-[#CCFF00]/40 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(204,255,0,0.25)]">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-[#CCFF00]/20 via-[#CCFF00]/10 to-transparent border-b border-[#CCFF00]/30 px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-black text-lg mb-1 flex items-center gap-2">
                      <Package className="w-5 h-5 text-[#CCFF00]" />
                      购物车明细
                    </h3>
                    <p className="text-gray-400 text-xs">Cart Details · 共{totalQuantity}件商品</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all active:scale-95 border border-white/20"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
                
                {/* 霓虹发光线 */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent opacity-50"></div>
              </div>

              {/* 商品信息 */}
              <div className="px-6 py-4 border-b border-white/10">
                <div className="flex gap-3 items-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover border border-white/20"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-bold text-sm line-clamp-2">
                      {product.name}
                    </h4>
                  </div>
                </div>
              </div>

              {/* SKU列表 */}
              <div className="px-6 py-4 space-y-2 max-h-[40vh] overflow-y-auto">
                <div className="text-gray-400 text-xs font-bold mb-3">已选规格明细</div>
                {skuItems.map((item, idx) => {
                  const subtotal = item.price * item.quantity;
                  
                  return (
                    <div
                      key={idx}
                      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-3 hover:border-[#CCFF00]/30 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        {/* 颜色块 */}
                        <div
                          className="w-10 h-10 rounded border border-white/30 flex-shrink-0"
                          style={{ backgroundColor: item.colorCode }}
                        />
                        
                        {/* 规格信息 */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-white text-sm font-bold">
                              {item.color} / {item.size}
                            </span>
                            <span className="text-gray-400 text-xs">
                              x{item.quantity}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400 text-xs">
                              单价 <span className="text-[#CCFF00] font-mono">¥{item.price}</span>
                            </span>
                            <span className="text-white text-sm font-bold font-mono">
                              ¥{subtotal.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 费用明细 */}
              <div className="px-6 py-4 border-t border-white/10 bg-gradient-to-br from-white/5 to-transparent space-y-3">
                {/* 商品总计 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-400 text-sm">商品总计</span>
                  </div>
                  <span className="text-white text-sm font-bold font-mono">
                    ¥{itemTotal.toLocaleString()}
                  </span>
                </div>

                {/* 运费 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TruckIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-400 text-sm">运费</span>
                  </div>
                  <span className="text-white text-sm font-bold font-mono">
                    {shippingFee === 0 ? (
                      <span className="text-[#CCFF00]">免运费</span>
                    ) : (
                      `¥${shippingFee.toLocaleString()}`
                    )}
                  </span>
                </div>

                {/* 分割线 */}
                <div className="border-t border-dashed border-white/20 my-3"></div>

                {/* 总计 */}
                <div className="flex items-center justify-between bg-gradient-to-r from-[#CCFF00]/20 to-transparent rounded-xl p-3 border border-[#CCFF00]/30">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[#CCFF00]" />
                    <span className="text-white text-base font-black">总计</span>
                  </div>
                  <span className="text-[#CCFF00] text-xl font-black font-mono shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                    ¥{grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Footer 提示 */}
              <div className="px-6 py-4 bg-white/5 border-t border-white/10">
                <p className="text-gray-400 text-xs text-center leading-relaxed">
                  💡 确认后商品将加入购物车
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
