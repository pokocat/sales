import { Fragment, useState } from 'react';
import type { ReactNode } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export interface OrderParty { name: string; detail?: string; badge?: string; badgeClass?: string; roleLabel?: string; linkLabel?: string; avatar?: string; onOpen?: () => void }
export interface OrderMoneyItem { label: string; value?: string; tone?: "default" | "warning"; title?: string }

export interface OrderProductLineData {
  name: string;
  image?: string;
  meta?: string;
  amount: string;
  amountNote?: string;
}

export function OrderProductLine({ product, settlementStyle = false }: { product: OrderProductLineData; settlementStyle?: boolean }) {
  return <div className={`grid items-center gap-2.5 ${settlementStyle ? "grid-cols-[48px_minmax(0,1fr)_88px]" : "grid-cols-[40px_minmax(0,1fr)_84px]"}`}>
    <ImageWithFallback src={product.image || ''} alt={product.name} className={`${settlementStyle ? "h-12 w-12 rounded-xl" : "h-10 w-10 rounded-lg"} shrink-0 border border-gray-100 bg-gray-50 object-cover`} />
    <div className="min-w-0">
      <div className="truncate text-[12px] font-black leading-tight text-gray-950">{product.name}</div>
      {product.meta && <div className="mt-0.5 line-clamp-2 break-all text-[9px] font-bold leading-3 text-gray-500">{product.meta}</div>}
    </div>
    <div className="shrink-0 text-right">
      <div className={`${settlementStyle ? "text-[14px]" : "text-[13px]"} font-black tabular-nums text-gray-950`}>{product.amount}</div>
      {product.amountNote && <div className="mt-0.5 whitespace-nowrap text-[9px] font-bold text-gray-500">{product.amountNote}</div>}
    </div>
  </div>;
}

export function OrderMoneySummary({ items, totalLabel, total, recipient, recipientBeforeTotal = false, action }: {
  items: OrderMoneyItem[];
  totalLabel: string;
  total: string;
  recipient?: { name: string; phone: string; address: string };
  recipientBeforeTotal?: boolean;
  action?: ReactNode;
}) {
  const totalContent = <span className="ml-auto inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap text-gray-600">
    <span className="text-[10px] font-medium">{totalLabel}</span>
    <span className="text-[16px] font-black tabular-nums text-gray-950">{total}</span>
    {action}
  </span>;
  return <div className="mt-1 rounded-[12px] bg-[#F7F9FB] px-2.5 py-1">
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[10px] font-normal text-gray-500">
      {items.filter(item => item.value != null && item.value !== "").map((item, index) => <span key={`${item.label}-${index}`} title={item.title} className="whitespace-nowrap">
        {item.label} <b className={`text-[11px] font-normal ${item.tone === "warning" ? "text-amber-700" : "text-gray-900"}`}>{item.value}</b>
      </span>)}
      {!recipientBeforeTotal && totalContent}
    </div>
    {recipient && (recipientBeforeTotal
      ? <div className="mt-1 flex min-w-0 items-baseline gap-1 overflow-hidden border-t border-gray-200 pt-1 text-[9px] font-normal leading-3.5 whitespace-nowrap">
          <span className="shrink-0 text-gray-400">收件人</span><span className="shrink-0 text-gray-900">{recipient.name}</span>
          <span className="ml-1 shrink-0 text-gray-400">手机</span><span className="shrink-0 text-gray-900">{recipient.phone}</span>
          <span className="ml-1 shrink-0 text-gray-400">地址</span><span className="min-w-0 flex-1 truncate text-gray-900" title={recipient.address}>{recipient.address}</span>
        </div>
      : <div className="mt-px min-w-0 truncate text-[9px] font-normal leading-3"><span className="text-gray-400">收件人 </span><span className="text-gray-900">{recipient.name}</span><span className="ml-2 text-gray-400">手机 </span><span className="text-gray-900">{recipient.phone}</span><span className="ml-2 text-gray-400">地址 </span><span className="text-gray-900" title={recipient.address}>{recipient.address}</span></div>)}
    {recipientBeforeTotal && <div className="mt-1 flex justify-end border-t border-gray-200 pt-1">{totalContent}</div>}
  </div>;
}

export function OrderCardContent({ parties, products, settlement, recipient, hint, typographyProfile = "standard" }: {
  hint?: string | null;
  parties: OrderParty[];
  products: { name: string; image?: string; specification?: string; quantity: string; amount: string; unitPrice?: number }[];
  settlement: { goodsLabel: string; goods: string; refund?: string; freight?: string; promotions?: OrderMoneyItem[]; totalLabel: string; total: string };
  recipient?: { name: string; phone: string; address: string };
  typographyProfile?: "standard" | "supplier-settlement";
}) {
  const [expanded, setExpanded] = useState(false);
  const isSupplierSettlementStyle = typographyProfile === "supplier-settlement";
  return <>
    <div className={`mt-2 flex min-w-0 items-center gap-1.5 ${isSupplierSettlementStyle ? "border-b border-gray-100 pb-2" : ""}`}>
      <span className="shrink-0 text-[9px] font-black leading-tight text-gray-500">订单<br />链路</span>
      <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar">{parties.map((party, index) => <Fragment key={`${party.name}-${index}`}>
        {index > 0 && <span aria-label={party.linkLabel || "递交"} className="flex shrink-0 flex-col items-center leading-none"><span className="text-[8px] font-black text-gray-600">{party.linkLabel || "递交"}</span><span className="mt-0.5 text-[12px] font-black text-purple-500">‹</span></span>}
        <button type="button" aria-label={`查看${party.name}的订单来源`} disabled={!party.onOpen} onClick={event => { event.stopPropagation(); party.onOpen?.(); }} className="flex min-h-10 shrink-0 items-center gap-1.5 px-1 text-left focus-visible:outline focus-visible:outline-2 disabled:pointer-events-none">
          <div className="relative mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[10px] font-black text-gray-600">{party.avatar ? <ImageWithFallback src={party.avatar} alt={`${party.name}头像`} className="h-8 w-8 rounded-full object-cover" /> : party.name.slice(0,1)}{party.badge && <span className={['absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-white px-1 text-[7px] font-black leading-[10px]', party.badgeClass || 'bg-gray-600 text-white'].join(' ')}>{party.badge}</span>}</div>
          <span className="min-w-0"><span className="flex min-w-0 items-center gap-1"><span className="block max-w-24 truncate text-[10px] font-black text-purple-800">{party.name}</span>{party.roleLabel && <span className="shrink-0 rounded bg-black px-1 py-0.5 text-[7px] font-black leading-none text-[#CCFF00]">{party.roleLabel}</span>}</span>{party.detail && <span className="mt-0.5 block text-[8px] font-bold text-gray-600">{party.detail}</span>}</span>
        </button>
      </Fragment>)}</div>
    </div>
    {hint && <span className="mt-2 inline-block rounded-md bg-amber-50 px-2 py-1 text-[9px] font-bold text-amber-700">{hint}</span>}
    <div className={`mt-2 ${isSupplierSettlementStyle ? "space-y-2" : "space-y-1"}`}>{(expanded ? products : products.slice(0,2)).map((product,index) => {
      const unitPrice = product.unitPrice != null && Number.isFinite(product.unitPrice)
        ? product.unitPrice
        : /\d/.test(product.amount) && Number.isFinite(Number(product.amount.replace(/[^0-9.-]/g,''))) && parseFloat(product.quantity) > 0
          ? Number(product.amount.replace(/[^0-9.-]/g,'')) / parseFloat(product.quantity)
          : null;
      return <OrderProductLine key={`${product.name}-${index}`} product={{
        name: product.name,
        image: product.image,
        meta: [product.specification, product.quantity].filter(Boolean).join(' · '),
        amount: product.amount,
        amountNote: unitPrice != null
          ? `单价 ¥${unitPrice.toLocaleString('zh-CN',{maximumFractionDigits:2})} × ${product.quantity}`
          : undefined,
      }} settlementStyle={isSupplierSettlementStyle} />;
    })}</div>
    {products.length > 2 && <button type="button" aria-expanded={expanded} onClick={event=>{event.stopPropagation();setExpanded(!expanded);}} className="mt-2 w-full rounded-lg bg-gray-50 py-2 text-[10px] font-bold text-gray-600">{expanded ? '收起商品' : `展开其余 ${products.length-2} 款商品`}</button>}
    {isSupplierSettlementStyle ? <OrderMoneySummary
      items={[{ label: settlement.goodsLabel, value: settlement.goods }, ...(settlement.promotions ?? []), { label: "退款", value: settlement.refund }, { label: "运费", value: settlement.freight }]}
      totalLabel={settlement.totalLabel}
      total={settlement.total}
      recipient={recipient}
    /> : <div className="mt-1 rounded-xl bg-[#F6F7F9] px-2.5 py-0.5 text-[9px] font-bold text-gray-500">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="whitespace-nowrap">{settlement.goodsLabel} <b className="text-gray-900">{settlement.goods}</b></span>
        {(settlement.promotions ?? []).map((item, index) => <span key={`${item.label}-${index}`} title={item.title} className="whitespace-nowrap">{item.label} <b className="text-gray-900">{item.value}</b></span>)}
        {[["退款",settlement.refund],["运费",settlement.freight]].filter(([,value]) => value != null && value !== "").map(([label,value]) => <span key={label} className="whitespace-nowrap">{label} <b className="text-gray-900">{value}</b></span>)}
        <span className="ml-auto inline-flex items-baseline gap-1 whitespace-nowrap font-black text-gray-600"><span>{settlement.totalLabel}</span><span className="text-[11px] tabular-nums text-gray-950">{settlement.total}</span></span>
      </div>
    </div>}
  </>;
}
