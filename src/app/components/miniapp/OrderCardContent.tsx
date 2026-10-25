import { Fragment, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ChevronLeft, ChevronRight, Package } from 'lucide-react';

export interface OrderParty { name: string; detail?: string; badge?: string; badgeClass?: string; roleLabel?: string; linkLabel?: string; avatar?: string; isCurrent?: boolean; onOpen?: () => void }
export interface OrderMoneyItem { label: string; value?: string; tone?: "default" | "warning"; title?: string }

export interface OrderProductLineData {
  name: string;
  image?: string;
  meta?: string;
  amount: string;
  amountNote?: string;
}

export function OrderProductLine({ product }: { product: OrderProductLineData; settlementStyle?: boolean }) {
  return <div className="grid grid-cols-[40px_minmax(0,1fr)_84px] items-center gap-2">
    {product.image
      ? <ImageWithFallback key={product.image} src={product.image} alt={product.name} className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover" />
      : <span aria-label="商品图片待同步" className="flex h-10 w-10 flex-col items-center justify-center gap-0.5 rounded-lg border border-gray-100 bg-gray-50 text-gray-400"><Package className="h-4 w-4" /><span className="text-[7px]">待同步</span></span>}
    <div className="min-w-0">
      <div className="mini-order-type-product truncate">{product.name}</div>
      {product.meta && <div className="mini-order-type-product-meta mt-0.5 line-clamp-2 break-all">{product.meta}</div>}
    </div>
    <div className="shrink-0 text-right">
      <div className="mini-order-type-item-amount">{product.amount}</div>
      {product.amountNote && <div className="mini-order-type-product-meta mt-0.5 whitespace-nowrap">{product.amountNote}</div>}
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
  const totalContent = <span className="ml-auto inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap">
    <span className="mini-order-type-total-label">{totalLabel}</span>
    <span className="mini-order-type-total-value">{total}</span>
    {action}
  </span>;
  return <div className="mini-order-type-money-summary mt-1.5 rounded-[10px] bg-[#F7F9FB] px-2.5 py-1.5">
    <div className="mini-order-type-money-row flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {items.filter(item => item.value != null && item.value !== "").map((item, index) => <span key={`${item.label}-${index}`} title={item.title} className="mini-order-type-money-label whitespace-nowrap">
        {item.label} <b className={`mini-order-type-money-value ${item.tone === "warning" ? "text-amber-700" : ""}`}>{item.value}</b>
      </span>)}
      {!recipientBeforeTotal && totalContent}
    </div>
    {recipient && (recipientBeforeTotal
      ? <div className="mini-order-type-recipient mt-1 flex min-w-0 items-baseline gap-1 overflow-hidden border-t border-gray-200 pt-1 whitespace-nowrap">
          <span className="mini-order-type-recipient-label shrink-0">收件人</span><span className="mini-order-type-recipient-value shrink-0">{recipient.name}</span>
          <span className="mini-order-type-recipient-label ml-1 shrink-0">手机</span><span className="mini-order-type-recipient-value shrink-0">{recipient.phone}</span>
          <span className="mini-order-type-recipient-label ml-1 shrink-0">地址</span><span className="mini-order-type-recipient-value min-w-0 flex-1 truncate" title={recipient.address}>{recipient.address}</span>
        </div>
      : <div className="mini-order-type-recipient mt-1 min-w-0 truncate"><span className="mini-order-type-recipient-label">收件人 </span><span className="mini-order-type-recipient-value">{recipient.name}</span><span className="mini-order-type-recipient-label ml-2">手机 </span><span className="mini-order-type-recipient-value">{recipient.phone}</span><span className="mini-order-type-recipient-label ml-2">地址 </span><span className="mini-order-type-recipient-value" title={recipient.address}>{recipient.address}</span></div>)}
    {recipientBeforeTotal && <div className="mt-1 flex justify-end border-t border-gray-200 pt-1">{totalContent}</div>}
  </div>;
}

export function OrderCardContent({ parties, products, settlement, recipient, hint, reverseChainDirection, chainStatus, relationshipOnly }: {
  hint?: string | null;
  relationshipOnly?: boolean;
  reverseChainDirection?: boolean;
  chainStatus?: string;
  parties: OrderParty[];
  products: { name: string; image?: string; specification?: string; quantity: string; amount: string; unitPrice?: number }[];
  settlement: { goodsLabel: string; goods: string; refund?: string; freight?: string; promotions?: OrderMoneyItem[]; totalLabel: string; total: string };
  recipient?: { name: string; phone: string; address: string };
  typographyProfile?: "standard" | "supplier-settlement";
}) {
  const [expanded, setExpanded] = useState(false);
  const chainRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const chain = chainRef.current;
    const current = chain?.querySelector<HTMLElement>('[data-current-handler="true"]');
    if (relationshipOnly && chain && current) {
      const nodes = Array.from(chain.querySelectorAll<HTMLElement>('button'));
      const previous = nodes[nodes.indexOf(current) - 1];
      chain.scrollLeft = previous && current.offsetLeft + current.offsetWidth - previous.offsetLeft <= chain.clientWidth
        ? previous.offsetLeft
        : current.offsetLeft;
    }
  }, [relationshipOnly, parties.map(party => `${party.name}:${party.isCurrent}`).join('|')]);
  return <>
    <div className="mini-order-content-chain mt-2 flex min-w-0 items-center gap-1.5">
      <span className="mini-order-type-section shrink-0 leading-tight">订单<br />链路</span>
      <div ref={chainRef} className="relative flex min-w-0 items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar">{parties.map((party, index) => <Fragment key={`${party.name}-${index}`}>
        {index > 0 && (relationshipOnly ? <span aria-label="上下级关系" className="mx-1 h-px w-3 shrink-0 bg-gray-300" /> : <span aria-label={party.linkLabel || "递交"} className="flex shrink-0 flex-col items-center leading-none"><span className="mini-order-type-link">{party.linkLabel || "递交"}</span>{reverseChainDirection ? <ChevronLeft className="mt-0.5 h-3 w-3 text-purple-500" /> : <ChevronRight className="mt-0.5 h-3 w-3 text-purple-500" />}</span>)}
        <button type="button" data-current-handler={party.isCurrent || undefined} aria-label={`查看${party.name}的订单来源${party.isCurrent ? '，当前处理人' : ''}`} disabled={!party.onOpen} onClick={event => { event.stopPropagation(); party.onOpen?.(); }} className="flex min-h-10 shrink-0 items-center gap-1.5 px-1 text-left focus-visible:outline focus-visible:outline-2 disabled:pointer-events-none">
          <div className={`relative mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[10px] font-black text-gray-600 ${party.isCurrent ? 'ring-2 ring-[#8EAD00] ring-offset-1' : ''}`}>{party.avatar ? <ImageWithFallback src={party.avatar} alt={`${party.name}头像`} className="h-8 w-8 rounded-full object-cover" /> : party.name.slice(0,1)}{party.badge && <span className={['absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-white px-1 text-[8px] font-black leading-[10px]', party.badgeClass || 'bg-gray-600 text-white'].join(' ')}>{party.badge}</span>}</div>
          <span className="min-w-0"><span className="flex min-w-0 items-center gap-1"><span className={`mini-order-type-party block max-w-24 truncate ${relationshipOnly && !party.isCurrent && parties.some(item => item.isCurrent) ? 'opacity-75' : ''}`}>{party.name}</span>{party.roleLabel && <span className="shrink-0 rounded bg-black px-1 py-0.5 text-[8px] font-black leading-none text-[#CCFF00]">{party.roleLabel}</span>}{party.isCurrent && <span className="shrink-0 rounded bg-[#E9F8B8] px-1 py-0.5 text-[8px] font-black leading-none text-[#426000]">处理中</span>}</span>{party.detail && <span className="mini-order-type-party-detail mt-0.5 block">{party.detail}</span>}</span>
        </button>
      </Fragment>)}{chainStatus && <span className="shrink-0 rounded bg-[#E9F8B8] px-1.5 py-1 text-[9px] font-black text-[#426000]">{chainStatus}</span>}</div>
    </div>
    {hint && <span className="mini-order-type-hint mt-2 inline-block rounded-md px-2 py-1">{hint}</span>}
    <div className="mini-order-content-products mt-2 flex flex-col gap-1.5">{(expanded ? products : products.slice(0,2)).map((product,index) => {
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
      }} />;
    })}</div>
    {products.length > 2 && <button type="button" aria-expanded={expanded} onClick={event=>{event.stopPropagation();setExpanded(!expanded);}} className="mini-order-type-action mt-1 block w-full rounded-lg bg-gray-50 py-1">{expanded ? '收起商品' : `展开其余 ${products.length-2} 款商品`}</button>}
    <OrderMoneySummary
      items={[{ label: settlement.goodsLabel, value: settlement.goods }, ...(settlement.promotions ?? []), { label: "退款", value: settlement.refund }, { label: "运费", value: settlement.freight }]}
      totalLabel={settlement.totalLabel}
      total={settlement.total}
      recipient={recipient}
    />
  </>;
}
