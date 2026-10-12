import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Minus, Plus, ShoppingCart, X } from 'lucide-react';
import type { PlatformOrderPurchaseIntent } from './projectData';
import type { PurchaseProduct } from './productDataGenerator';
import { OrderProductLine } from './OrderCardContent';
import { BusinessRuleNote } from './BusinessRuleNote';
import { getExtraQuantityForTier, getOrderPurchaseQuantity, getRequiredPurchaseQuantity } from './orderPurchaseMath.mjs';

type SourceLine = NonNullable<PlatformOrderPurchaseIntent['candidateOrderLines']>[number];
type DemandGroup = {
  key: string;
  productId: string;
  name: string;
  sku: string;
  supplierId: string;
  supplier: string;
  quoteConfigId: string;
  orders: SourceLine[];
  stock: { cloud: number; physical: number };
};

export function OrderPurchasePlan({
  intent,
  products,
  onConfirm,
  onCancel,
}: {
  intent: PlatformOrderPurchaseIntent;
  products: PurchaseProduct[];
  onConfirm: (plan: PlatformOrderPurchaseIntent) => void;
  onCancel: () => void;
}) {
  const groups = useMemo<DemandGroup[]>(() => {
    const lines = intent.candidateOrderLines ?? [];
    const grouped = new Map<string, SourceLine[]>();
    for (const line of lines) {
      const key = [line.sourceProductId, line.supplierId, line.quoteConfigId].join('::');
      grouped.set(key, [...(grouped.get(key) ?? []), line]);
    }
    return [...grouped.entries()].map(([key, orders]) => ({
      key,
      productId: orders[0].sourceProductId,
      name: orders[0].sourceProductName,
      sku: orders[0].sourceProductSku || orders[0].sourceProductId,
      supplierId: orders[0].supplierId,
      supplier: orders[0].supplier,
      quoteConfigId: orders[0].quoteConfigId,
      orders,
      stock: orders[0].availableStockByWarehouse,
    }));
  }, [intent]);
  const allSelectedOrders = groups.flatMap((group) => group.orders);
  const uniqueOrders = [...new Map(allSelectedOrders.map((order) => [order.sourceOrderId, order])).values()];
  const isBatchFlow = intent.procurementFlow === 'batch' || (!intent.procurementFlow && uniqueOrders.length > 1);
  const requiresCloudWarehouse = groups.some((group) => group.orders.some((order) => order.requiredWarehouse === 'cloud'));
  const [warehouse, setWarehouse] = useState<'cloud' | 'physical'>('cloud');
  const [detailKey, setDetailKey] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [quantities, setQuantities] = useState<Record<string, number>>(() => Object.fromEntries(groups.map((group) => [group.key, 0])));
  const [recipients, setRecipients] = useState(() => Object.fromEntries(uniqueOrders.map((order) => [order.sourceOrderId, {
    name: order.recipientName,
    phone: order.recipientPhone,
    city: order.recipientCity,
    address: order.recipientAddress,
  }])));
  const changeWarehouse = (nextWarehouse: 'cloud' | 'physical') => {
    if (requiresCloudWarehouse && nextWarehouse === 'physical') return;
    setWarehouse(nextWarehouse);
  };
  const lineStates = (() => {
    const remainingStock = new Map<string, number>();
    return groups.map((group) => {
    if (!remainingStock.has(group.productId)) remainingStock.set(group.productId, group.stock[warehouse]);
    const stockAvailable = remainingStock.get(group.productId) ?? 0;
    const product = products.find((item) => item.id === group.productId && item.supplierId === group.supplierId && item.quoteConfigId === group.quoteConfigId);
    const demand = group.orders.reduce((sum, order) => sum + order.quantity, 0);
    const stockAllocated = Math.min(demand, stockAvailable);
    remainingStock.set(group.productId, stockAvailable - stockAllocated);
    const shortage = demand - stockAllocated;
    const selectedQuantity = quantities[group.key] ?? 0;
    const extraQuantity = selectedQuantity;
    const minPurchase = product?.minBulkQty ?? 1;
    const quantity = getOrderPurchaseQuantity(shortage, extraQuantity, minPurchase);
    const surplus = Math.max(0, quantity - shortage);
    const unitPrice = [...(product?.priceSteps ?? [])].sort((a, b) => b.qty - a.qty).find((tier) => quantity >= tier.qty)?.price ?? product?.bulkPrice ?? 0;
    const freightAmount = product?.freightFee ?? 0;
    const authBlocked = Boolean(product?.needsAuth && product.authStatus !== 'authorized');
    const minimumSurplus = Math.max(0, getRequiredPurchaseQuantity(shortage, minPurchase) - shortage);
    return { group, product, demand, stockAvailable, stockAllocated, shortage, quantity, extraQuantity, minimumSurplus, surplus, unitPrice, freightAmount, minPurchase, authBlocked };
  });
  })();
  const selectedDemand = lineStates.reduce((sum, line) => sum + line.demand, 0);
  const totalShortage = lineStates.reduce((sum, line) => sum + line.shortage, 0);
  const purchaseLines = lineStates.filter((line) => line.quantity > 0);
  const totalPurchaseQuantity = purchaseLines.reduce((sum, line) => sum + line.quantity, 0);
  const goodsTotal = purchaseLines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  const freightTotal = purchaseLines.reduce((sum, line) => sum + line.freightAmount, 0);
  const valid = selectedDemand > 0 && purchaseLines.length > 0 && lineStates.every((line) => {
    if (line.quantity === 0) return line.shortage === 0 && line.extraQuantity === 0;
    return Boolean(line.product && !line.authBlocked && Number.isInteger(line.quantity) && line.quantity >= Math.max(line.shortage, line.minPurchase));
  });
  const recipientDetailsValid = uniqueOrders.every((order) => {
    const recipient = recipients[order.sourceOrderId];
    return Boolean(recipient?.name.trim() && recipient?.phone.trim() && recipient?.city.trim() && recipient?.address.trim() && !recipient.address.includes('待补全'));
  });
  const pageTitle = isBatchFlow ? '合并采购' : '订单进货';

  const updatePurchaseTier = (key: string, shortage: number, minPurchase: number, tierQty: number) => {
    setQuantities((current) => ({
      ...current,
      [key]: getExtraQuantityForTier(shortage, minPurchase, tierQty),
    }));
  };

  const updateExtraQuantity = (key: string, next: number) => {
    const normalized = Math.max(0, Math.floor(next));
    setQuantities((value) => ({ ...value, [key]: normalized }));
  };

  const confirm = () => {
    if (!valid) return;
    const requestId = intent.procurementRequestId ?? `PR-${Date.now()}`;
    const inventoryAllocations = lineStates.flatMap(({ group, stockAllocated }) => {
      let remaining = stockAllocated;
      return group.orders.map((order) => {
        const existingQuantity = Math.min(order.quantity, remaining);
        remaining -= existingQuantity;
        return {
          sourceOrderId: order.sourceOrderId,
          productId: group.productId,
          supplierId: group.supplierId,
          quoteConfigId: group.quoteConfigId,
          productName: group.name,
          warehouse,
          quantity: order.quantity,
          existingQuantity,
          purchaseQuantity: order.quantity - existingQuantity,
        };
      });
    });
    const lines = purchaseLines.map(({ group, product, demand, stockAllocated, shortage, quantity, surplus, unitPrice, freightAmount }) => {
      if (!product) return null;
      const sourceOrderAllocations = inventoryAllocations
        .filter((allocation) => allocation.productId === group.productId && allocation.supplierId === group.supplierId && allocation.quoteConfigId === group.quoteConfigId && group.orders.some((order) => order.sourceOrderId === allocation.sourceOrderId))
        .map((allocation) => {
          const order = group.orders.find((item) => item.sourceOrderId === allocation.sourceOrderId)!;
          const recipient = recipients[order.sourceOrderId] ?? order;
          return { ...allocation, recipientName: recipient.name ?? order.recipientName, recipientPhone: recipient.phone ?? order.recipientPhone, recipientCity: recipient.city ?? order.recipientCity, recipientAddress: recipient.address ?? order.recipientAddress };
        });
      return {
        productId: product.id,
        supplierId: product.supplierId,
        quoteConfigId: product.quoteConfigId,
        projectNames: [...new Set(group.orders.map((order) => order.projectName).filter((name): name is string => Boolean(name)))],
        productName: product.name,
        supplier: product.supplier,
        specification: product.sku,
        productImage: product.image,
        orderQuantity: demand,
        existingQuantity: stockAllocated,
        allocatedQuantity: shortage,
        surplusQuantity: surplus,
        quantity,
        unitPrice,
        freightAmount,
        totalCost: quantity * unitPrice,
        destinationType: warehouse,
        sourceOrderAllocations,
      };
    }).filter((line): line is NonNullable<typeof line> => Boolean(line));
    const allocations = lines.flatMap((line) => line.sourceOrderAllocations);
    const first = lines[0];
    onConfirm({
      ...intent,
      procurementRequestId: requestId,
      inventoryAllocations,
      sourceOrderId: allocations[0].sourceOrderId,
      sourceOrderAllocations: allocations,
      purchaseLines: lines,
      productId: first.productId,
      supplierId: first.supplierId,
      quoteConfigId: first.quoteConfigId,
      productName: first.productName,
      supplier: first.supplier,
      specification: first.specification,
      productImage: first.productImage,
      quantity: lines.reduce((sum, line) => sum + line.quantity, 0),
      orderQuantity: selectedDemand,
      existingQuantity: lineStates.reduce((sum, line) => sum + line.stockAllocated, 0),
      allocatedQuantity: lineStates.reduce((sum, line) => sum + line.shortage, 0),
      surplusQuantity: lineStates.reduce((sum, line) => sum + line.surplus, 0),
      unitPrice: goodsTotal / Math.max(1, lines.reduce((sum, line) => sum + line.quantity, 0)),
      totalCost: goodsTotal,
      totalFreight: freightTotal,
      procurementMode: 'stock',
      destinationType: warehouse,
      destinationName: warehouse === 'cloud' ? '平台云仓' : '平台实体仓',
    });
  };

  const dialog = (
    <div className="absolute inset-0 z-[999] pointer-events-auto flex items-end justify-center bg-black/45 px-0 pt-4 backdrop-blur-[2px] sm:px-4 sm:pb-4">
      <section role="dialog" aria-modal="true" aria-label={isBatchFlow ? '合并采购' : '订单进货'} className="relative flex h-[94%] max-h-[960px] min-h-0 w-full max-w-[720px] flex-col overflow-hidden rounded-t-[28px] bg-[#F5F7F9] shadow-2xl sm:h-[92%] sm:rounded-[28px]">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 pb-3 pt-[max(env(safe-area-inset-top),18px)]">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-[#CCFF00] text-gray-950">
              <ShoppingCart className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="truncate text-[17px] font-black leading-5 text-gray-950">{pageTitle}</h2>
                <BusinessRuleNote title={isBatchFlow ? '合并采购方案' : '订单进货方案'} children={[
                  isBatchFlow ? '这是平台一次集中处理多笔订单的采购汇总，不是新的客户订单。' : '这是为当前订单安排进货与备货，不会生成新的客户订单。',
                  '系统先扣减可用库存，再按商品、供应商和报价配置拆成采购单。',
                  '供应商按平台指定地址供货；到货后回到来源订单逐单履约，收件地址和物流信息不合并。',
                ]} />
              </div>
              <p className="mt-1 line-clamp-2 text-[9px] font-semibold leading-4 text-gray-500">
                {step === 1 ? `${uniqueOrders.length} 笔来源订单 · 每个 SKU 独立核算采购量与阶梯价` : '逐笔核对收件信息，订单地址与履约关系保持不变'}
              </p>
            </div>
          </div>
          <button type="button" onClick={onCancel} aria-label="关闭进货弹层" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-[#F3F4F6] text-gray-600 transition-colors hover:bg-gray-200">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3 py-3">
          {step === 2 ? <>
            <button type="button" onClick={() => setStep(1)} className="flex h-9 items-center gap-1 rounded-lg px-2 text-[11px] font-bold text-gray-700"><ChevronLeft className="h-4 w-4" />返回采购数量</button>
            <div className="rounded-xl bg-white px-3 py-2.5">
              <h3 className="text-[12px] font-black text-gray-950">核对各订单收件信息</h3>
              <p className="mt-1 text-[9px] leading-4 text-gray-500">每笔来源订单独立保留收件人和地址；合并的是采购需求，不合并订单履约地址。</p>
            </div>
            <div className="space-y-2.5">
              {uniqueOrders.map((order) => {
                const recipient = recipients[order.sourceOrderId] ?? { name: order.recipientName, phone: order.recipientPhone, city: order.recipientCity, address: order.recipientAddress };
                const orderLines = allSelectedOrders.filter((line) => line.sourceOrderId === order.sourceOrderId);
                return <article key={order.sourceOrderId} className="space-y-2.5 rounded-xl border border-gray-100 bg-white p-3">
                  <div className="flex items-center justify-between gap-2"><span className="font-mono text-[10px] font-black text-gray-950">{order.sourceOrderId}</span><span className="text-[9px] font-semibold text-gray-500">{orderLines.length} 个商品 · {orderLines.reduce((sum, line) => sum + line.quantity, 0)} 件</span></div>
                  <div className="space-y-1 border-y border-gray-100 py-2">{orderLines.map((line, index) => <OrderProductLine key={`${line.sourceProductId}-${index}`} product={{ name: line.sourceProductName, image: line.productImage, meta: line.sourceProductSku, amount: `${line.quantity} 件` }} />)}</div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[9px] font-bold text-gray-600">收件人<input value={recipient.name} onChange={(event) => setRecipients((current) => ({ ...current, [order.sourceOrderId]: { ...recipient, name: event.target.value } }))} className="mt-1 h-9 w-full rounded-lg border border-gray-200 bg-white px-2 text-[11px] font-medium text-gray-950 outline-none focus:border-[#9BC900]" /></label>
                    <label className="text-[9px] font-bold text-gray-600">手机号<input value={recipient.phone} onChange={(event) => setRecipients((current) => ({ ...current, [order.sourceOrderId]: { ...recipient, phone: event.target.value } }))} className="mt-1 h-9 w-full rounded-lg border border-gray-200 bg-white px-2 text-[11px] font-medium text-gray-950 outline-none focus:border-[#9BC900]" /></label>
                    <label className="text-[9px] font-bold text-gray-600">城市<input value={recipient.city} onChange={(event) => setRecipients((current) => ({ ...current, [order.sourceOrderId]: { ...recipient, city: event.target.value } }))} className="mt-1 h-9 w-full rounded-lg border border-gray-200 bg-white px-2 text-[11px] font-medium text-gray-950 outline-none focus:border-[#9BC900]" /></label>
                    <label className="text-[9px] font-bold text-gray-600">详细地址<input value={recipient.address} onChange={(event) => setRecipients((current) => ({ ...current, [order.sourceOrderId]: { ...recipient, address: event.target.value } }))} className="mt-1 h-9 w-full rounded-lg border border-gray-200 bg-white px-2 text-[11px] font-medium text-gray-950 outline-none focus:border-[#9BC900]" /></label>
                  </div>
                </article>;
              })}
            </div>
            {!recipientDetailsValid && <p className="rounded-lg bg-[#FFF5E8] px-3 py-2 text-[9px] font-bold text-[#B45309]">请补全每笔来源订单的收件人、手机号、城市和详细地址。</p>}
          </> : <>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="rounded-xl bg-black p-2.5"><div className="text-[9px] font-black text-white/55">来源订单</div><div className="mt-0.5 font-mono text-base font-black text-[#CCFF00]">{uniqueOrders.length} 笔</div></div>
              <div className="rounded-xl border border-black/10 bg-white p-2.5 shadow-sm"><div className="text-[9px] font-black text-gray-500">商品 SKU</div><div className="mt-0.5 font-mono text-base font-black text-gray-950">{groups.length} 款</div></div>
              <div className="rounded-xl border border-black/10 bg-white p-2.5 shadow-sm"><div className="text-[9px] font-black text-gray-500">库存缺口</div><div className="mt-0.5 font-mono text-base font-black text-[#B45309]">{totalShortage} 件</div></div>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F1FFD0] px-2.5 py-2 text-[9px] font-bold leading-4 text-[#557400]">
              <span>每个 SKU 独立计算阶梯价，不跨 SKU 合并；相同 SKU 仅在报价配置一致时汇总。</span>
              <span className="inline-flex shrink-0 items-center gap-0.5 text-[#557400]">查看项目升级规则<BusinessRuleNote title="项目升级规则" children={[
                '采购数量和阶梯价格按每个 SKU 分别计算，不会自动改变代理等级。',
                '可备货权限以项目市场已配置的授权与升级规则为准；当前页面不展示未配置的等级或额度。',
              ]} className="h-5 w-5" /></span>
            </div>
          <section className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
            <span className="pl-1 text-[10px] font-black text-gray-700">采购入库仓库</span>
            <div className="grid grid-cols-2 rounded-[12px] bg-black/10 p-0.5">
              {(['cloud', 'physical'] as const).map((value) => (
                <button key={value} type="button" disabled={requiresCloudWarehouse && value === 'physical'} onClick={() => changeWarehouse(value)} className={`rounded-[10px] px-3 py-1.5 text-[9px] font-black transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${warehouse === value ? 'bg-black text-[#CCFF00] shadow-sm' : 'text-gray-600'}`}>
                  {value === 'cloud' ? '云仓' : '实体仓'}
                </button>
              ))}
            </div>
          </section>

          <div className="space-y-2.5">
            {lineStates.map(({ group, product, demand, stockAvailable, stockAllocated, shortage, quantity, extraQuantity, minimumSurplus, surplus, unitPrice, freightAmount, minPurchase, authBlocked }) => {
              const activeTier = [...(product?.priceSteps ?? [])].filter((tier) => quantity >= tier.qty).sort((a, b) => b.qty - a.qty)[0]?.qty;
              return (
                <article key={group.key} className="space-y-2 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[8px] font-bold text-gray-500">SKU {group.orders.length > 1 ? `汇总 ${group.orders.length} 笔订单` : '采购方案'}</span>
                    <span className={`max-w-[88px] shrink-0 rounded-lg px-2 py-1 text-center text-[8px] font-black leading-3 ${shortage > 0 ? 'bg-[#FFF5E8] text-[#B45309]' : 'bg-[#F1FFD0] text-[#557400]'}`}>
                      {shortage > 0 ? `库存缺口 ${shortage} 件` : '库存可满足'}
                    </span>
                  </div>
                  <button type="button" onClick={() => setDetailKey(group.key)} className="flex w-full items-center gap-1 rounded-lg text-left transition-colors hover:bg-gray-50">
                  <span className="min-w-0 flex-1"><OrderProductLine product={{
                      name: group.name,
                      image: product?.image,
                      meta: `${group.sku} · ${group.orders.length} 笔来源订单`,
                      amount: `¥${unitPrice.toLocaleString()}`,
                      amountNote: '采购价 / 件',
                    }} /></span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-gray-400" />
                  </button>

                  <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F7F9FB] px-2.5 py-2 text-[9px] text-gray-600">
                    <div><span className="block text-[8px] text-gray-400">订单需求</span><b className="text-gray-900">{demand} 件</b></div>
                    <div><span className="block text-[8px] text-gray-400">可用库存</span><b className="text-gray-900">{stockAvailable} 件</b></div>
                    <div><span className="block text-[8px] text-gray-400">仍需采购</span><b className={shortage > 0 ? 'text-[#B45309]' : 'text-[#557400]'}>{shortage} 件</b></div>
                    <p className="col-span-3 border-t border-gray-200 pt-1 text-[8px] text-gray-500">采购起订 {minPurchase} 件 · 配置运费 ¥{freightAmount}/单</p>
                  </div>

            <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-gray-100 bg-[#F7F9FB] px-2.5 py-2">
                      <div className="text-[8px] font-bold text-gray-500">订单补货</div>
                      <div className="mt-1 flex items-baseline justify-between gap-1">
                        <strong className="font-mono text-[14px] font-black text-gray-950">{shortage} 件</strong>
                        <span className="text-[8px] text-gray-400">按订单缺口</span>
                      </div>
                      {minimumSurplus > 0 && <p className="mt-1 text-[8px] leading-3 text-[#B45309]">起订量带来余量 {minimumSurplus} 件</p>}
                    </div>
                    <div className="rounded-xl border border-[#D7E8A0] bg-[#F8FCEB] px-2.5 py-2">
                      <div className="text-[8px] font-bold text-gray-600">额外备货（可选）</div>
                      <div className="mt-1 flex h-7 items-center justify-between rounded-lg border border-gray-200 bg-white px-1">
                        <button type="button" aria-label={`减少${group.name}额外备货`} disabled={extraQuantity <= 0} onClick={() => updateExtraQuantity(group.key, extraQuantity - 1)} className="flex h-6 w-6 items-center justify-center rounded text-gray-600 disabled:text-gray-300"><Minus className="h-3 w-3" /></button>
                        <input aria-label={`${group.name}额外备货数量`} type="number" min={0} step={1} value={extraQuantity} onChange={(event) => updateExtraQuantity(group.key, Number(event.target.value) || 0)} className="h-6 w-10 border-x border-gray-100 bg-transparent text-center text-[11px] font-black tabular-nums text-gray-950 outline-none" />
                        <button type="button" aria-label={`增加${group.name}额外备货`} onClick={() => updateExtraQuantity(group.key, extraQuantity === 0 && shortage === 0 ? minPurchase : extraQuantity + 1)} className="flex h-6 w-6 items-center justify-center rounded text-gray-900"><Plus className="h-3 w-3" /></button>
                      </div>
                    <p className={`mt-1 text-[8px] ${shortage === 0 && extraQuantity > 0 && quantity < minPurchase ? 'font-bold text-[#B45309]' : 'text-gray-400'}`}>{shortage === 0 && extraQuantity === 0 ? `起订 ${minPurchase} 件` : shortage === 0 && extraQuantity > 0 && quantity < minPurchase ? `额外备货至少 ${minPurchase} 件起订` : `合计进货 ${quantity} 件`}</p>
                    </div>
                  </div>

                  {(product?.priceSteps?.length ?? 0) > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {product?.priceSteps?.map((tier) => (
                        <button key={tier.qty} type="button" aria-pressed={activeTier === tier.qty} onClick={() => updatePurchaseTier(group.key, shortage, minPurchase, tier.qty)} className={`rounded-[9px] px-2 py-1.5 text-[8px] font-black transition-colors ${activeTier === tier.qty ? 'bg-black text-[#CCFF00]' : 'bg-[#F1FFD0] text-[#557400]'}`}>
                          满{tier.qty}件 · ¥{tier.price}/件
                        </button>
                      ))}
                    </div>
                  )}

                  {(() => {
                    const nextTier = [...(product?.priceSteps ?? [])].sort((a, b) => a.qty - b.qty).find((tier) => tier.qty > quantity && tier.price < unitPrice);
                    if (!nextTier) return null;
                    const additional = Math.max(0, nextTier.qty - quantity);
                    const extraSpend = Math.max(0, nextTier.qty * nextTier.price - quantity * unitPrice);
                    return <button type="button" onClick={() => updatePurchaseTier(group.key, shortage, minPurchase, nextTier.qty)} className="flex w-full items-center justify-between gap-2 rounded-xl bg-[#F1FFD0] px-2.5 py-2 text-left">
                      <span className="min-w-0 text-[8px] leading-3 text-[#557400]">再采购 {additional} 件可达 {nextTier.qty} 件档，单价 ¥{nextTier.price}/件，需增加 ¥{extraSpend.toLocaleString()}</span>
                      <span className="shrink-0 text-[8px] font-black text-[#557400]">加到此档 <ChevronRight className="inline h-3 w-3" /></span>
                    </button>;
                  })()}

                  <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] font-bold text-gray-500">
                    <span>本组货款 <b className="font-black tabular-nums text-gray-900">¥{(quantity * unitPrice).toLocaleString()}</b></span>
                    <span>采购入库可用余量 <b className="font-black text-gray-900">{surplus} 件</b></span>
                  </div>
                  {authBlocked && <p className="rounded-lg bg-[#FFF5E8] px-2 py-1.5 text-[9px] font-bold text-[#B45309]">该采购配置有授权门槛，未满足前不能提交。</p>}
                </article>
              );
            })}
          </div>
          {!valid && <p className="rounded-xl bg-[#FFF5E8] px-3 py-2 text-[9px] font-bold text-[#B45309]">请检查规范商品映射、报价配置、库存缺口、数量和授权条件。</p>}
          </>}
        </div>

        <footer className="shrink-0 border-t border-gray-100 bg-white px-3 pb-[max(env(safe-area-inset-bottom),12px)] pt-2.5">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(112px,0.42fr)] items-stretch gap-2">
            <div className="flex min-w-0 flex-col justify-center rounded-[16px] bg-[#F7F9FB] px-3 py-2">
              <div className="truncate text-[8px] font-bold text-gray-500">已选 {purchaseLines.length} 款 · 共 {totalPurchaseQuantity} 件</div>
              <div className="mt-0.5 flex items-baseline gap-1">
                <span className="text-[9px] font-semibold text-gray-500">预计支付</span>
                <strong className="truncate font-mono text-[17px] font-black leading-5 text-gray-950">¥{(goodsTotal + freightTotal).toLocaleString()}</strong>
              </div>
              <div className="mt-0.5 truncate text-[8px] font-medium text-gray-400">商品 ¥{goodsTotal.toLocaleString()} · 运费 ¥{freightTotal.toLocaleString()}</div>
            </div>
            <button type="button" disabled={step === 1 ? !valid : !valid || !recipientDetailsValid} onClick={() => step === 1 ? setStep(2) : confirm()} className="min-h-[64px] rounded-[16px] bg-black px-2 text-[10px] font-black text-[#CCFF00] shadow-sm disabled:cursor-not-allowed disabled:opacity-40">{step === 1 ? '下一步：收货信息' : '确认拆分采购单'}</button>
          </div>
          <p className="mt-1.5 px-0.5 text-[8px] font-medium leading-3 text-gray-400">{step === 1 ? '每个 SKU 独立计算阶梯价；相同 SKU 仅在报价配置一致时汇总。' : '按商品、供应商和报价配置拆采购单；各来源订单分别保留收件地址。'}</p>
        </footer>
        {detailKey && (() => {
          const line = lineStates.find((item) => item.group.key === detailKey);
          if (!line) return null;
          const { group, product, demand, stockAvailable, stockAllocated, shortage, quantity, extraQuantity, minPurchase, unitPrice } = line;
          const tiers = [...(product?.priceSteps ?? [])].sort((a, b) => a.qty - b.qty);
          return <div className="absolute inset-0 z-50 flex items-end bg-black/35" onClick={() => setDetailKey(null)}>
            <section role="dialog" aria-modal="true" aria-label={`${group.name}采购报价详情`} onClick={(event) => event.stopPropagation()} className="max-h-[82%] w-full overflow-y-auto rounded-t-[22px] bg-white px-4 pb-[max(env(safe-area-inset-bottom),16px)] pt-3 shadow-2xl">
              <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-gray-200" />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1"><h3 className="text-[14px] font-black text-gray-950">商品报价详情</h3><p className="mt-1 text-[9px] text-gray-500">{group.sku} · {group.supplier}</p></div>
                <button type="button" aria-label="关闭商品报价详情" onClick={() => setDetailKey(null)} className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600"><X className="h-4 w-4" /></button>
              </div>
              <div className="mt-3 rounded-xl bg-[#F7F9FB] p-3"><OrderProductLine product={{ name: group.name, image: product?.image, meta: group.sku, amount: `¥${unitPrice.toLocaleString()}`, amountNote: '当前采购单价' }} /><div className="mt-2 grid grid-cols-3 gap-2 border-t border-gray-200 pt-2 text-[8px]"><div><span className="text-gray-400">订单需求</span><b className="mt-0.5 block text-[10px] text-gray-900">{demand} 件</b></div><div><span className="text-gray-400">可用库存</span><b className="mt-0.5 block text-[10px] text-gray-900">{stockAvailable} 件</b></div><div><span className="text-gray-400">仍需采购</span><b className="mt-0.5 block text-[10px] text-[#B45309]">{shortage} 件</b></div></div><p className="mt-2 text-[8px] text-gray-500">系统已配置运费 ¥{line.freightAmount}/单 · 起订 {minPurchase} 件</p></div>
              <div className="mt-3"><h4 className="text-[10px] font-black text-gray-800">进货量与单价</h4><div className="mt-2 space-y-1.5">{tiers.map((tier) => <button key={tier.qty} type="button" onClick={() => updatePurchaseTier(group.key, shortage, minPurchase, tier.qty)} className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left ${quantity >= tier.qty && quantity < (tiers.find((item) => item.qty > tier.qty)?.qty ?? Infinity) ? 'border-black bg-[#F1FFD0]' : 'border-gray-100 bg-white'}`}><span className="text-[9px] font-bold text-gray-600">{tier.qty} 件起</span><span className="font-mono text-[12px] font-black text-gray-950">¥{tier.price}<small className="ml-1 text-[8px] font-medium text-gray-400">/件</small></span><span className="text-[8px] text-gray-500">{tier.qty <= shortage ? '订单量已达' : `还差 ${Math.max(0, tier.qty - quantity)} 件`}</span></button>)}</div></div>
              <div className="mt-3 rounded-xl border border-[#D7E8A0] bg-[#F8FCEB] p-3"><div className="flex items-center justify-between gap-3"><div><h4 className="text-[9px] font-black text-gray-800">额外备货（可选）</h4><p className="mt-1 text-[8px] text-gray-500">订单缺口 {shortage} 件 · 起订 {minPurchase} 件 · 合计进货 {quantity} 件</p></div><div className="flex h-8 items-center rounded-lg border border-gray-200 bg-white p-0.5"><button type="button" aria-label="减少额外备货" disabled={extraQuantity <= 0} onClick={() => updateExtraQuantity(group.key, extraQuantity - 1)} className="flex h-7 w-7 items-center justify-center text-gray-600 disabled:text-gray-300"><Minus className="h-3.5 w-3.5" /></button><span className="w-9 text-center text-[11px] font-black tabular-nums">{extraQuantity}</span><button type="button" aria-label="增加额外备货" onClick={() => updateExtraQuantity(group.key, extraQuantity === 0 && shortage === 0 ? minPurchase : extraQuantity + 1)} className="flex h-7 w-7 items-center justify-center text-gray-900"><Plus className="h-3.5 w-3.5" /></button></div></div><p className="mt-2 text-[8px] text-gray-500">本次采购 ¥{(quantity * unitPrice + line.freightAmount).toLocaleString()}（含预配置运费） · 履约后余量 {line.surplus} 件</p></div>
              <button type="button" onClick={() => setDetailKey(null)} className="mt-3 h-10 w-full rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">完成选择</button>
            </section>
          </div>;
        })()}
      </section>
    </div>
  );
  const modalRoot = typeof document === 'undefined' ? null : document.getElementById('miniapp-modal-root');
  return modalRoot ? createPortal(dialog, modalRoot) : dialog;
}
