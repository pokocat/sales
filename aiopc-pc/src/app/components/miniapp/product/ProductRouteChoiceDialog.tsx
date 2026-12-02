import { AnimatePresence, motion } from 'motion/react';
import { Check, Megaphone, Package, Truck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface ProductRouteChoiceDialogProps {
  open: boolean;
  onClose: () => void;
  onDropship: () => void;
  onStock: () => void;
  onPromote: () => void;
  supportsDropship?: boolean;
  supportsStock?: boolean;
  supportsCps?: boolean;
  product: {
    name: string;
    image: string;
  };
}

export function ProductRouteChoiceDialog({
  open,
  onClose,
  onDropship,
  onStock,
  onPromote,
  supportsDropship = true,
  supportsStock = true,
  supportsCps = true,
  product,
}: ProductRouteChoiceDialogProps) {
  const availableRoutes = [
    supportsCps ? 'cps' : null,
    supportsDropship ? 'dropship' : null,
    supportsStock ? 'stock' : null,
  ].filter(Boolean) as Array<'cps' | 'dropship' | 'stock'>;
  const [route, setRoute] = useState<'cps' | 'dropship' | 'stock'>(availableRoutes[0] || 'stock');

  useEffect(() => {
    if (open) setRoute(availableRoutes[0] || 'stock');
  }, [open, supportsCps, supportsDropship, supportsStock]);

  const continueToRoute = () => {
    onClose();
    if (route === 'cps') onPromote();
    else if (route === 'dropship') onDropship();
    else onStock();
  };

  const routeCopy = {
    cps: {
      title: 'CPS 推广',
      subtitle: '零库存赚佣金',
      detail: '选择推广渠道和素材，发布后按有效订单结佣',
      icon: Megaphone,
    },
    dropship: {
      title: '一件代发',
      subtitle: '先卖后采，不占库存',
      detail: '设置售价和销售渠道，由供货方直接发给客户',
      icon: Truck,
    },
    stock: {
      title: '囤货采购',
      subtitle: '入库后自主履约',
      detail: '选择 SKU、数量和收货去向；系统后台自动识别首次采购或补货',
      icon: Package,
    },
  } as const;
  const selectedCopy = routeCopy[route];
  const SelectedIcon = selectedCopy.icon;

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
                <h2 className="text-lg font-black text-gray-950">立即经营</h2>
                <p className="mt-1 text-xs text-gray-500">先选经营方式；选择不等于上架</p>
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

              <div className="grid gap-2 rounded-2xl bg-white p-1.5 shadow-sm">
                {availableRoutes.map((option) => {
                  const copy = routeCopy[option];
                  const Icon = copy.icon;
                  const selected = route === option;
                  return (
                    <button
                      key={option}
                      onClick={() => setRoute(option)}
                      className={`flex min-h-[72px] items-center gap-3 rounded-xl px-3 text-left transition-colors ${selected ? 'bg-black text-[#CCFF00]' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-black">{copy.title}</span>
                        <span className={`mt-0.5 block text-[11px] ${selected ? 'text-white/70' : 'text-gray-400'}`}>{copy.subtitle}</span>
                      </span>
                      {selected && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 text-xs text-gray-500">
                {selectedCopy.detail}
              </div>
            </div>

            <div className="border-t border-gray-100 bg-white p-4">
              <button onClick={continueToRoute} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm font-black text-[#CCFF00]">
                <SelectedIcon className="h-4 w-4" />
                继续{selectedCopy.title}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
