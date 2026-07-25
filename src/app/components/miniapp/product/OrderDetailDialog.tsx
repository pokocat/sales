// 订单明细对话框 - 赛博朋克风格
import { motion, AnimatePresence } from 'motion/react';
import { X, Package, TruckIcon, DollarSign } from 'lucide-react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface OrderDetailDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    sourceOriginalPrice: number;
    sku?: string;
  };
  quantity: number;
  shippingFee: number;
}

export function OrderDetailDialog({
  open,
  onClose,
  product,
  quantity,
  shippingFee,
}: OrderDetailDialogProps) {
  if (!open) return null;

  const itemTotal = product.sourceOriginalPrice * quantity;
  const grandTotal = itemTotal + shippingFee;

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
                      订单明细
                    </h3>
                    <p className="text-gray-400 text-xs">Order Details</p>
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

              {/* 商品列表 */}
              <div className="px-6 py-5 space-y-4 max-h-[50vh] overflow-y-auto">
                {/* 商品卡片 */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-[#CCFF00]/30 transition-all">
                  <div className="flex gap-4">
                    {/* 商品图片 */}
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-white/20 shadow-lg flex-shrink-0">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      {/* 数量角标 */}
                      <div className="absolute top-1 right-1 bg-[#CCFF00] text-black text-[10px] font-black px-1.5 py-0.5 rounded shadow-lg">
                        x{quantity}
                      </div>
                    </div>

                    {/* 商品信息 */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-bold text-sm line-clamp-2 leading-snug mb-2">
                        {product.name}
                      </h4>
                      {product.sku && (
                        <p className="text-gray-500 text-[10px] font-mono mb-2">
                          SKU: {product.sku}
                        </p>
                      )}
                      
                      {/* 价格信息 */}
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-gray-400 text-[10px] mb-0.5">单价</p>
                          <p className="text-[#CCFF00] text-base font-black font-mono">
                            ¥{product.sourceOriginalPrice.toFixed(2)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-400 text-[10px] mb-0.5">小计</p>
                          <p className="text-white text-base font-black font-mono">
                            ¥{itemTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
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
                    ¥{itemTotal.toFixed(2)}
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
                      `¥${shippingFee.toFixed(2)}`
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
                    ¥{grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Footer 提示 */}
              <div className="px-6 py-4 bg-white/5 border-t border-white/10">
                <p className="text-gray-400 text-xs text-center leading-relaxed">
                  💡 订单生成后，系统将自动扣除账户余额
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
