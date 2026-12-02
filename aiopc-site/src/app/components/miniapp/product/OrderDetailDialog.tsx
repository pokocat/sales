import { motion, AnimatePresence } from "motion/react";
import {
  CreditCard,
  FileText,
  Package,
  X,
} from "lucide-react";
import { ImageWithFallback } from "../../figma/ImageWithFallback";

type DetailFlow = "purchase" | "replenish" | "pickup";

interface DetailItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  sku?: string;
}

interface OrderDetailDialogProps {
  open: boolean;
  onClose: () => void;
  onContinue?: () => void;
  flow?: DetailFlow;
  status?: string;
  orderId?: string;
  paymentMethod?: string;
  accountBalance?: number;
  product: {
    id: string;
    name: string;
    image: string;
    sourceOriginalPrice: number;
    sku?: string;
  };
  quantity: number;
  shippingFee: number;
  unitPrice?: number;
  items?: DetailItem[];
}

const money = (value: number) => `¥${Math.round(value).toLocaleString("zh-CN")}`;

export function OrderDetailDialog({
  open,
  onClose,
  onContinue,
  flow = "purchase",
  status = "待确认",
  orderId = "提交后生成订单号",
  paymentMethod = "账户余额",
  accountBalance = 12800,
  product,
  quantity,
  shippingFee,
  unitPrice,
  items,
}: OrderDetailDialogProps) {
  if (!open) return null;

  const rows = items?.length
    ? items
    : [{
        id: product.id,
        name: product.name,
        image: product.image,
        price: unitPrice ?? product.sourceOriginalPrice,
        quantity,
        sku: product.sku,
      }];
  const itemTotal = rows.reduce((total, item) => total + item.price * item.quantity, 0);
  const grandTotal = itemTotal + shippingFee;
  const remainingBalance = accountBalance - grandTotal;
  const isReplenish = flow === "replenish";
  const isPickup = flow === "pickup";
  const title = isReplenish ? "补货明细" : isPickup ? "提货明细" : "进货明细";
  const subtitle = isReplenish
    ? "核对补货规格、入库去向和费用"
    : isPickup
      ? "核对提货数量、收货去向和配送费用"
      : "核对商品和订单费用";
  const continueLabel = isReplenish ? "继续补货" : isPickup ? "继续提货" : "返回编辑";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[10000] bg-black/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed inset-x-0 bottom-0 z-[10001] mx-auto flex max-h-[88vh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:bottom-1/2 sm:translate-y-1/2 sm:rounded-[28px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-detail-title"
          >
            <header className="flex items-center justify-between gap-3 border-b border-gray-100 bg-white px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#CCFF00] text-black">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 id="order-detail-title" className="truncate text-[19px] font-black text-gray-950">{title}</h2>
                    <span className="shrink-0 rounded-full bg-[#F2F8DD] px-2 py-1 text-[10px] font-bold text-[#668000]">{status}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-gray-500">{subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`关闭${title}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-700 transition-colors hover:bg-gray-100 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F8FA] px-4 py-4">
              <section className="rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center justify-between gap-3 text-[11px]">
                  <span className="flex items-center gap-1.5 font-bold text-gray-700"><Package className="h-3.5 w-3.5 text-[#668000]" />订单信息</span>
                  <span className="truncate font-mono text-gray-400">{orderId}</span>
                </div>
              </section>

              <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[14px] font-black text-gray-950">商品信息</h3>
                  <span className="text-[11px] text-gray-400">共 {rows.reduce((total, item) => total + item.quantity, 0)} 件</span>
                </div>
                <div className="space-y-2">
                  {rows.map((item) => (
                    <div key={item.id} className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white">
                        <ImageWithFallback src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="line-clamp-2 text-[13px] font-black leading-5 text-gray-950">{item.name}</p>
                            {item.sku && <p className="mt-0.5 text-[10px] text-gray-400">货号：{item.sku}</p>}
                          </div>
                          <span className="shrink-0 rounded-md bg-white px-2 py-1 text-[11px] font-bold text-gray-600">×{item.quantity}</span>
                        </div>
                        <div className="mt-2 flex items-end justify-between gap-2">
                          <span className="text-[11px] text-gray-500">单价 <b className="ml-1 text-gray-900">{money(item.price)}</b></span>
                          <span className="text-[14px] font-black text-gray-950">{money(item.price * item.quantity)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <h3 className="mb-3 text-[14px] font-black text-gray-950">费用明细</h3>
                <div className="space-y-2.5 text-[12px]">
                  <div className="flex items-center justify-between"><span className="text-gray-500">商品金额</span><span className="font-bold text-gray-950">{money(itemTotal)}</span></div>
                  <div className="flex items-center justify-between"><span className="text-gray-500">运费</span><span className={`font-bold ${shippingFee > 0 ? "text-gray-950" : "text-green-600"}`}>{shippingFee > 0 ? money(shippingFee) : "免运费"}</span></div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3"><span className="text-[14px] font-black text-gray-950">应付合计</span><span className="text-[21px] font-black text-[#668000]">{money(grandTotal)}</span></div>
                </div>
              </section>

              {!isPickup && (
                <section className="rounded-2xl border border-[#D9EEA4] bg-[#FBFFEF] p-4">
                  <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-gray-950"><CreditCard className="h-4 w-4 text-[#668000]" />付款信息</div>
                  <div className="space-y-2 text-[12px]">
                    <div className="flex items-center justify-between"><span className="text-gray-500">付款方式</span><span className="font-bold text-gray-950">{paymentMethod}</span></div>
                    <div className="flex items-center justify-between"><span className="text-gray-500">当前余额</span><span className="font-bold text-gray-950">{money(accountBalance)}</span></div>
                    <div className="flex items-center justify-between border-t border-[#D9EEA4] pt-2"><span className="text-gray-500">扣款后余额</span><span className={`font-black ${remainingBalance < 0 ? "text-red-600" : "text-[#668000]"}`}>{money(remainingBalance)}</span></div>
                  </div>
                  {remainingBalance < 0 && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-[11px] font-bold text-red-600">账户余额不足，请先充值后再提交。</p>}
                </section>
              )}
            </div>

            <footer className="flex items-center gap-3 border-t border-gray-100 bg-white px-4 py-3">
              <button type="button" onClick={onClose} className="flex-1 rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-200">关闭</button>
              <button type="button" onClick={onContinue ?? onClose} className="flex-1 rounded-xl bg-black py-3 text-sm font-black text-[#CCFF00] transition-transform active:scale-95">{continueLabel}</button>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
