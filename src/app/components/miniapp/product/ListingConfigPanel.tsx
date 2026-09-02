import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronRight, DollarSign, Megaphone, Package, Settings, Truck, Warehouse, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

// 渠道字典 —— 与 CpsPromotionDialog/channelNames 保持一致
export const CHANNELS: Array<{ key: string; label: string; group: 'cps' | 'receive' }> = [
  { key: 'wechat_shop', label: '微信CPS', group: 'cps' },
  { key: 'douyin_union', label: '抖音CPS', group: 'cps' },
  { key: 'taobao_union', label: '淘宝CPS', group: 'cps' },
  { key: 'jd_union', label: '京东CPS', group: 'cps' },
  { key: 'xiaohongshu_union', label: '小红书CPS', group: 'cps' },
  { key: 'pdd_union', label: '拼多多CPS', group: 'cps' },
  { key: 'kuaishou_union', label: '快手CPS', group: 'cps' },
  { key: 'siyu', label: '私域', group: 'receive' },
  { key: 'weidian', label: '微店', group: 'receive' },
  { key: 'douyin_shop', label: '抖音小店', group: 'receive' },
  { key: 'wechat_moments', label: '视频号', group: 'receive' },
];

export interface ListingProduct {
  id: string;
  name: string;
  image: string;
  sku?: string;
  sourceOriginalPrice?: number; // 进货价
  dropshipPrice?: number;       // 代发价
  stockWholesalePrice?: number; // 囤货批发单件价
  promotionPrice?: number;      // 推广/成交价
  cpsRate?: number;             // 佣金比例%
  cpsCommission?: number;       // 佣金绝对金额 ¥
  supplyMethods?: Array<'cps' | 'dropship' | 'stock'>;
  cpsChannels?: string[];
  officialChannels?: string[];
  onShelf?: boolean;
  /** 规则⑪：CPS 分类
   *  - convertible（可转品）：推广有单后，支持从 CPS 转自履约（批发代发/囤货），归因ID保留用于分账溯源
   *  - pure_external（纯佣金品）：来自外部大平台的 CPS 商品，只能推广赚佣金，不能转自履约
   */
  cpsClassify?: 'convertible' | 'pure_external';
}

export interface ListingConfigPanelProps {
  open: boolean;
  onClose: () => void;
  product: ListingProduct;
  focusTab?: 'basic' | 'supply' | 'cps' | 'channels';
  onSave?: (next: ListingProduct) => void;
}

export function ListingConfigPanel({ open, onClose, product, focusTab, onSave }: ListingConfigPanelProps) {
  /* ---------- 状态：从 product 做快照，用户取消不污染外部 ---------- */
  const [enableCps, setEnableCps] = useState(false);
  const [enableDropship, setEnableDropship] = useState(false);
  const [enableStock, setEnableStock] = useState(false);

  const [commissionMode, setCommissionMode] = useState<'rate' | 'amount'>('rate');
  const [cpsRateInput, setCpsRateInput] = useState<string>('');
  const [cpsCommissionInput, setCpsCommissionInput] = useState<string>('');

  const [selectedCpsChannels, setSelectedCpsChannels] = useState<string[]>([]);
  const [selectedReceiveChannels, setSelectedReceiveChannels] = useState<string[]>([]);

  // 规则⑪：CPS 分类（默认可转品）
  const [cpsClassify, setCpsClassify] = useState<'convertible' | 'pure_external'>('convertible');

  // 价格快照
  const [sourcePrice, setSourcePrice] = useState<string>('');
  const [dropshipPrice, setDropshipPrice] = useState<string>('');
  const [wholesalePrice, setWholesalePrice] = useState<string>('');
  const [retailPrice, setRetailPrice] = useState<string>('');

  const [saving, setSaving] = useState(false);

  /* ---------- 打开时用 product 回填 ---------- */
  useEffect(() => {
    if (!open) return;
    const methods = new Set(product.supplyMethods || []);
    setEnableCps(methods.has('cps'));
    setEnableDropship(methods.has('dropship'));
    setEnableStock(methods.has('stock'));

    const rate = Number(product.cpsRate);
    const amount = Number(product.cpsCommission);
    if (Number.isFinite(amount) && amount > 0 && !(Number.isFinite(rate) && rate > 0)) {
      setCommissionMode('amount');
      setCpsCommissionInput(String(amount));
      setCpsRateInput('');
    } else {
      setCommissionMode('rate');
      setCpsRateInput(Number.isFinite(rate) && rate > 0 ? String(rate) : '');
      setCpsCommissionInput('');
    }
    setSelectedCpsChannels(product.cpsChannels?.filter(Boolean) || []);
    setSelectedReceiveChannels(product.officialChannels?.filter(Boolean) || []);
    // 规则⑪ 回填；默认可转品
    setCpsClassify(product.cpsClassify === 'pure_external' ? 'pure_external' : 'convertible');

    setSourcePrice(formatNum(product.sourceOriginalPrice));
    setDropshipPrice(formatNum(product.dropshipPrice));
    setWholesalePrice(formatNum(product.stockWholesalePrice));
    setRetailPrice(formatNum(product.promotionPrice));
  }, [open, product]);

  /* ---------- 派生：预览 ---------- */
  const computedCommission = useMemo(() => {
    const retail = Number(retailPrice);
    if (commissionMode === 'rate') {
      const r = Number(cpsRateInput);
      if (!(retail > 0) || !(r > 0)) return null;
      return Math.round((retail * r) / 100 * 100) / 100;
    }
    const a = Number(cpsCommissionInput);
    return a > 0 ? a : null;
  }, [commissionMode, cpsRateInput, cpsCommissionInput, retailPrice]);

  const visiblePriceCount = useMemo(() => {
    let n = 0;
    if (Number(sourcePrice) > 0) n++;
    if (enableDropship && Number(dropshipPrice) > 0) n++;
    if (enableStock && Number(wholesalePrice) > 0) n++;
    if (Number(retailPrice) > 0) n++;
    return Math.max(1, n);
  }, [sourcePrice, dropshipPrice, wholesalePrice, retailPrice, enableDropship, enableStock]);

  const canSave = useMemo(() => {
    const methodsOk = enableCps || enableDropship || enableStock;
    if (!methodsOk) return false;
    if (enableCps) {
      const channelOk = selectedCpsChannels.length > 0;
      const commissionOk = computedCommission != null;
      if (!channelOk || !commissionOk) return false;
    }
    return true;
  }, [enableCps, enableDropship, enableStock, selectedCpsChannels, computedCommission]);

  /* ---------- 操作 ---------- */
  const toggleIn = <T,>(arr: T[], v: T): T[] =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

  const handleSave = async () => {
    if (!canSave) {
      toast.error('请至少启用一种供货方式，并补齐必填配置');
      return;
    }
    setSaving(true);
    const methods: Array<'cps' | 'dropship' | 'stock'> = [];
    if (enableCps) methods.push('cps');
    if (enableDropship) methods.push('dropship');
    if (enableStock) methods.push('stock');

    const next: ListingProduct = {
      ...product,
      sourceOriginalPrice: Number(sourcePrice) || undefined,
      dropshipPrice: Number(dropshipPrice) || undefined,
      stockWholesalePrice: Number(wholesalePrice) || undefined,
      promotionPrice: Number(retailPrice) || undefined,
      cpsRate: enableCps && commissionMode === 'rate' ? Number(cpsRateInput) || undefined : undefined,
      cpsCommission: enableCps ? Number(computedCommission ?? 0) || undefined : undefined,
      supplyMethods: methods,
      cpsChannels: enableCps ? selectedCpsChannels : [],
      officialChannels: selectedReceiveChannels,
      onShelf: (product.onShelf ?? false) || true, // 首次保存即上架
      cpsClassify: enableCps ? cpsClassify : undefined, // 规则⑪
    };

    // 模拟保存
    await new Promise((r) => setTimeout(r, 350));
    onSave?.(next);
    toast.success('配置已保存，商品已上架 🎉');
    setSaving(false);
    onClose();
  };

  /* ---------- 渲染 ---------- */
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
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[121] mx-auto flex max-h-[86vh] max-w-[520px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[#CCFF00]">
                  <Settings className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-gray-950">上架配置</h2>
                  <p className="text-xs text-gray-500">定价 · 供货方式 · 渠道 · 一键上架</p>
                </div>
              </div>
              <button
                aria-label="关闭上架配置"
                onClick={onClose}
                className="rounded-full bg-gray-100 p-2.5 text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
              {/* 商品快照 */}
              <div className="flex gap-3 rounded-2xl border border-gray-100 bg-white p-3">
                <ImageWithFallback
                  src={product.image}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black text-gray-950">{product.name}</p>
                  {product.sku && (
                    <p className="mt-1 text-[10px] font-mono text-gray-400">货号 · {product.sku}</p>
                  )}
                  <p className="mt-1.5 text-[11px] text-gray-500">
                    状态：
                    <span className={`ml-1 rounded-md px-1.5 py-0.5 font-bold ${
                      product.onShelf ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-100 text-gray-600 border border-gray-200'
                    }`}>
                      {product.onShelf ? '已上架' : '未上架'}
                    </span>
                  </p>
                </div>
              </div>

              {/* 价格区 */}
              <Section title="价格快照" icon={<DollarSign className="h-4 w-4 text-[#78A900]" />}>
                <div className="grid grid-cols-2 gap-2">
                  <NumField label="进货价 ¥" value={sourcePrice} onChange={setSourcePrice} placeholder="供应商给平台的成本" />
                  <NumField label="代发价 ¥" value={dropshipPrice} onChange={setDropshipPrice} disabled={!enableDropship} placeholder="启用一件代发后填" />
                  <NumField label="囤货批发单件 ¥" value={wholesalePrice} onChange={setWholesalePrice} disabled={!enableStock} placeholder="启用批发囤货后填" />
                  <NumField label="推广/成交价 ¥" value={retailPrice} onChange={setRetailPrice} placeholder="对外展示/分销成交价" />
                </div>
              </Section>

              {/* 供货方式三开关 */}
              <Section title="供货方式（至少启用一种）" icon={<Package className="h-4 w-4 text-[#78A900]" />}>
                <div className="grid grid-cols-1 gap-2.5">
                  <SupplyToggle
                    checked={enableCps}
                    onChange={setEnableCps}
                    color="purple"
                    title="CPS 分销"
                    subtitle="开放给代理推广赚佣 · 平台收成交扣除佣金"
                    tag="轻资产"
                  />
                  <SupplyToggle
                    checked={enableDropship}
                    onChange={setEnableDropship}
                    color="blue"
                    title="一件代发"
                    subtitle="代理/客户下单 → 平台转供应商直发 · 零库存"
                    tag="零库存"
                  />
                  <SupplyToggle
                    checked={enableStock}
                    onChange={setEnableStock}
                    color="amber"
                    title="批发囤货"
                    subtitle="阶梯批量采购 · 真入库锁成本 · 利润率最高"
                    tag="高毛利"
                  />
                </div>
              </Section>

              {/* CPS 配置区 — 仅当启用 CPS 时展开 */}
              <AnimatePresence initial={false}>
                {enableCps && (
                  <motion.div
                    key="cps-section"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <Section
                      title="CPS 分销参数"
                      icon={<Megaphone className="h-4 w-4 text-[#78A900]" />}
                      hint="必填：佣金 + 至少一个CPS渠道"
                    >
                      {/* 规则⑪ CPS分类：可转品 vs 纯佣金品（必须单选） */}
                      <div className="mb-3">
                        <div className="mb-1.5 text-[11px] font-bold text-gray-600">
                          CPS 分类（规则⑪）<span className="ml-1 text-red-500">*</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setCpsClassify('convertible')}
                            className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                              cpsClassify === 'convertible'
                                ? 'border-black bg-[#F7FFE8] shadow-[0_1px_0_#000]'
                                : 'border-gray-200 bg-white text-gray-500'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[12px] font-black text-gray-900">🔄 可转品</span>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                                cpsClassify === 'convertible' ? 'bg-black text-[#CCFF00]' : 'bg-gray-100 text-gray-500'
                              }`}>推荐</span>
                            </div>
                            <div className="text-[10px] leading-tight text-gray-500">
                              试水→升级路线：CPS 推广赚佣 → 有单可"转自履约"→一件代发/囤货，保留归因ID溯源
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setCpsClassify('pure_external')}
                            className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                              cpsClassify === 'pure_external'
                                ? 'border-black bg-[#F3F0FF] shadow-[0_1px_0_#000]'
                                : 'border-gray-200 bg-white text-gray-500'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[12px] font-black text-gray-900">🌐 纯佣金品</span>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                                cpsClassify === 'pure_external' ? 'bg-[#4B3FE3] text-white' : 'bg-gray-100 text-gray-500'
                              }`}>外部大平台</span>
                            </div>
                            <div className="text-[10px] leading-tight text-gray-500">
                              旗舰店/京东/拼多多/小红书 等外部平台 CPS 商品，只能赚佣金，不能转自履约
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* 二选一 */}
                      <div className="mb-2 grid grid-cols-2 gap-2">
                        <SegBtn
                          selected={commissionMode === 'rate'}
                          onClick={() => setCommissionMode('rate')}
                        >按佣金比例 %</SegBtn>
                        <SegBtn
                          selected={commissionMode === 'amount'}
                          onClick={() => setCommissionMode('amount')}
                        >按绝对金额 ¥</SegBtn>
                      </div>

                      {commissionMode === 'rate' ? (
                        <div className="mb-3">
                          <div className="flex rounded-xl border border-gray-200 overflow-hidden focus-within:border-black transition-colors">
                            <input
                              type="number"
                              min="0.1"
                              max="50"
                              step="0.1"
                              value={cpsRateInput}
                              onChange={(e) => setCpsRateInput(e.target.value)}
                              placeholder="如 27（允许 0.1~50）"
                              className="flex-1 px-3 py-2.5 text-sm outline-none bg-white"
                            />
                            <div className="flex items-center justify-center bg-gray-50 px-3 text-sm font-bold text-gray-600 border-l border-gray-200">%</div>
                          </div>
                        </div>
                      ) : (
                        <div className="mb-3">
                          <div className="flex rounded-xl border border-gray-200 overflow-hidden focus-within:border-black transition-colors">
                            <div className="flex items-center justify-center bg-gray-50 px-3 text-sm font-bold text-gray-600 border-r border-gray-200">¥</div>
                            <input
                              type="number"
                              min="0"
                              step="1"
                              value={cpsCommissionInput}
                              onChange={(e) => setCpsCommissionInput(e.target.value)}
                              placeholder="如 96（≤ 成交价）"
                              className="flex-1 px-3 py-2.5 text-sm outline-none bg-white"
                            />
                          </div>
                        </div>
                      )}

                      {/* 收益预览 */}
                      <div className="rounded-xl border border-[#D8F39A] bg-[#F7FFE8] p-3 mb-3">
                        <div className="text-xs font-bold text-gray-700 mb-2 flex items-center justify-between">
                          <span>佣金预览（单订单）</span>
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#507300]">T+7 有效订单结算</span>
                        </div>
                        <div
                          className="grid gap-2"
                          style={{ gridTemplateColumns: `repeat(${Math.min(3, visiblePriceCount)}, minmax(0,1fr))` }}
                        >
                          {Number(retailPrice) > 0 && (
                            <Mini label="成交价" value={`¥${Number(retailPrice).toFixed(2)}`} />
                          )}
                          {commissionMode === 'rate' && Number(cpsRateInput) > 0 && (
                            <Mini label="佣金率" value={`${Number(cpsRateInput).toFixed(1)}%`} highlight />
                          )}
                          {computedCommission != null && (
                            <Mini label="预计佣金" value={`¥${computedCommission.toFixed(2)}`} highlight />
                          )}
                        </div>
                        {computedCommission == null && (
                          <p className="text-[11px] text-amber-700 mt-1">请先填写成交价和佣金参数</p>
                        )}
                      </div>

                      {/* CPS 渠道多选 */}
                      <div className="mb-1 text-[11px] font-bold text-gray-600">CPS 推广渠道 {selectedCpsChannels.length > 0 && <span className="text-[#78A900]">· 已选 {selectedCpsChannels.length}</span>}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {CHANNELS.filter((c) => c.group === 'cps').map((c) => {
                          const active = selectedCpsChannels.includes(c.key);
                          return (
                            <button
                              type="button"
                              key={c.key}
                              onClick={() => setSelectedCpsChannels((prev) => toggleIn(prev, c.key))}
                              className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition-all ${active ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
                            >
                              {active && <Check className="mr-1 inline h-3.5 w-3.5" />}
                              {c.label}
                            </button>
                          );
                        })}
                      </div>
                    </Section>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 收单渠道（总是显示） */}
              <Section
                title="收单渠道"
                icon={<Truck className="h-4 w-4 text-[#78A900]" />}
                hint="CPS分销/代发/囤货订单都通过这些渠道收单"
              >
                <div className="flex flex-wrap gap-1.5">
                  {CHANNELS.filter((c) => c.group === 'receive').map((c) => {
                    const active = selectedReceiveChannels.includes(c.key);
                    return (
                      <button
                        type="button"
                        key={c.key}
                        onClick={() => setSelectedReceiveChannels((prev) => toggleIn(prev, c.key))}
                        className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition-all ${active ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
                      >
                        {active && <Check className="mr-1 inline h-3.5 w-3.5" />}
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </Section>

              {/* 囤货专属（仅启用时） */}
              <AnimatePresence initial={false}>
                {enableStock && (
                  <motion.div
                    key="stock-section"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <Section title="批发囤货附加配置" icon={<Warehouse className="h-4 w-4 text-[#78A900]" />} hint="仅批发模式使用">
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-800 space-y-1">
                        <p>✦ 阶梯价配置：在「阶梯价」区块补充 100/500/1000 件三档价格与折扣率</p>
                        <p>✦ 起订量默认 10 件 / 囤货推荐 500 件（二档价格生效）</p>
                        <p>✦ 仓库类型：云仓（平台周转）· 自营实体仓（自营发货）</p>
                      </div>
                    </Section>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 bg-white px-5 py-3 flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="h-12 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-600 px-5"
              >取消</button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!canSave || saving}
                className="flex-1 h-12 rounded-xl bg-black text-[#CCFF00] text-sm font-black disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center gap-1 shadow-[0_2px_0_#000] border border-black"
              >
                <Check className="h-4 w-4" />
                {saving ? '保存中…' : product.onShelf ? '保存并更新上架' : '保存并立即上架'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ========== 子组件 ========== */

function Section({
  title, icon, hint, children,
}: { title: string; icon: React.ReactNode; hint?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 text-sm font-black text-gray-950">
          {icon}
          {title}
        </div>
        {hint && <div className="text-[10px] text-gray-400 leading-tight max-w-[55%] text-right">{hint}</div>}
      </div>
      {children}
    </div>
  );
}

function NumField({
  label, value, onChange, placeholder, disabled,
}: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; disabled?: boolean }) {
  return (
    <label className={`flex flex-col gap-1 rounded-xl border ${disabled ? 'bg-gray-50 border-gray-100 opacity-60' : 'border-gray-200 focus-within:border-black'} px-3 py-2 transition-colors`}>
      <span className={`text-[10px] font-bold ${disabled ? 'text-gray-400' : 'text-gray-500'}`}>{label}</span>
      <input
        type="number"
        min="0"
        step="0.01"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="text-sm font-mono font-bold text-gray-950 outline-none bg-transparent disabled:cursor-not-allowed placeholder:font-normal placeholder:text-gray-300"
      />
    </label>
  );
}

function SegBtn({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl px-3 py-2 text-xs font-black border transition-all ${
        selected
          ? 'border-black bg-black text-[#CCFF00] shadow-[0_2px_0_#000]'
          : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
      }`}
    >{children}</button>
  );
}

function SupplyToggle({
  checked, onChange, color, title, subtitle, tag,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  color: 'purple' | 'blue' | 'amber';
  title: string;
  subtitle: string;
  tag: string;
}) {
  const palette = {
    purple: {
      card: checked ? 'bg-[#FBF7FF] border-purple-300' : 'border-gray-200',
      pill: 'bg-purple-100 text-purple-700',
    },
    blue: {
      card: checked ? 'bg-[#F5FAFF] border-blue-300' : 'border-gray-200',
      pill: 'bg-blue-100 text-blue-700',
    },
    amber: {
      card: checked ? 'bg-[#FFFBF2] border-amber-300' : 'border-gray-200',
      pill: 'bg-amber-100 text-amber-700',
    },
  }[color];

  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-all active:scale-[0.99] ${palette.card} ${checked ? '' : 'hover:bg-gray-50'}`}
    >
      <div className={`relative w-11 h-7 rounded-full transition-colors flex-shrink-0 ${checked ? 'bg-black' : 'bg-gray-200'}`}>
        <div className={`absolute top-0.5 w-6 h-6 rounded-full shadow-sm transition-all bg-white ${checked ? 'left-[calc(100%-1.625rem-2px)]' : 'left-0.5'}`} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-black text-gray-950">{title}</span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${palette.pill}`}>{tag}</span>
        </div>
        <p className="mt-0.5 text-[11px] text-gray-500 leading-snug">{subtitle}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
    </button>
  );
}

function Mini({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <p className="text-[10px] text-gray-500">{label}</p>
      <p className={`mt-0.5 text-sm font-black ${highlight ? 'text-[#507300]' : 'text-gray-950'}`}>{value}</p>
    </div>
  );
}

function formatNum(v: number | null | undefined): string {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? String(n) : '';
}
