import { AnimatePresence, motion } from 'motion/react';
import { Check, Megaphone, ShoppingCart, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ProductRouteChoiceDialogProps {
  open: boolean;
  onClose: () => void;
  onPurchase: () => void;
  onPromote: () => void;
  product: {
    name: string;
    image: string;
  };
}

export function ProductRouteChoiceDialog({
  open,
  onClose,
  onPurchase,
  onPromote,
  product,
}: ProductRouteChoiceDialogProps) {
  const [route, setRoute] = useState<'purchase' | 'promote'>('purchase');

  useEffect(() => {
    if (open) setRoute('purchase');
  }, [open]);

  const continueToRoute = () => {
    onClose();
    (route === 'purchase' ? onPurchase : onPromote)();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/35 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[121] mx-auto max-w-[520px] overflow-hidden rounded-t-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 className="text-lg font-black text-gray-950">开始经营</h2>
                <p className="mt-1 text-xs text-gray-500">选择进货经营或推广赚佣</p>
              </div>
              <button aria-label="关闭经营方式选择" onClick={onClose} className="rounded-full bg-gray-100 p-2.5 text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 bg-gray-50 p-4">
              <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3">
                <ImageWithFallback src={product.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                <p className="min-w-0 truncate text-sm font-black text-gray-950">{product.name}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-white p-1.5 shadow-sm">
                <button
                  onClick={() => setRoute('purchase')}
                  className={`flex min-h-20 flex-col items-start justify-center rounded-xl px-3 text-left transition-colors ${route === 'purchase' ? 'bg-black text-[#CCFF00]' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <span className="flex items-center gap-2 text-sm font-black">
                    <ShoppingCart className="h-4 w-4" />立即进货
                    {route === 'purchase' && <Check className="ml-auto h-4 w-4" />}
                  </span>
                  <span className={`mt-1 text-[11px] ${route === 'purchase' ? 'text-white/70' : 'text-gray-400'}`}>有库存再下单</span>
                </button>
                <button
                  onClick={() => setRoute('promote')}
                  className={`flex min-h-20 flex-col items-start justify-center rounded-xl px-3 text-left transition-colors ${route === 'promote' ? 'bg-black text-[#CCFF00]' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <span className="flex items-center gap-2 text-sm font-black">
                    <Megaphone className="h-4 w-4" />推广赚佣
                    {route === 'promote' && <Check className="ml-auto h-4 w-4" />}
                  </span>
                  <span className={`mt-1 text-[11px] ${route === 'promote' ? 'text-white/70' : 'text-gray-400'}`}>无需进货即可上架</span>
                </button>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 text-xs text-gray-500">
                {route === 'purchase' ? '下一步填写规格、数量、库存和收货方式' : '下一步选择推广渠道和素材，发布后按有效订单结佣'}
              </div>
            </div>

            <div className="border-t border-gray-100 bg-white p-4">
              <button onClick={continueToRoute} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm font-black text-[#CCFF00]">
                {route === 'purchase' ? <ShoppingCart className="h-4 w-4" /> : <Megaphone className="h-4 w-4" />}
                {route === 'purchase' ? '继续进货' : '继续推广赚佣'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
