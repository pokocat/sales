import { motion, AnimatePresence } from 'motion/react';
import { Check, Copy, Link2, Megaphone, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

interface CpsPromotionDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    sku?: string;
    sourceOriginalPrice?: number;
    promotionPrice?: number;
    cpsCommission?: number;
    cpsRate?: number;
    cpsChannels?: string[];
    projectId?: string;
    projectName?: string;
    cpsClassify?: 'convertible' | 'pure_external';
  };
  /** 渠道商ID —— 嵌入推广链接做归因追踪（mock：自动从 localStorage 读 agentId） */
  promoterId?: string;
}

const channelNames: Record<string, string> = {
  wechat_shop: '微信CPS',
  wechat: '微信CPS',
  taobao_union: '淘宝CPS',
  taobao: '淘宝CPS',
  jd_union: '京东CPS',
  jd: '京东CPS',
  pdd_union: '拼多多CPS',
  dewu_union: '得物CPS',
  vip_union: '唯品会CPS',
  douyin_union: '抖音CPS',
  douyin: '抖音CPS',
  kuaishou_union: '快手CPS',
  xiaohongshu_union: '小红书CPS',
};

// 渠道展示名反查 key（用于链接里用 key，不暴露中文）
function findChannelKey(label: string): string {
  for (const [k, v] of Object.entries(channelNames)) {
    if (v === label) return k;
  }
  return label;
}

// 模拟获取当前登录渠道商/用户ID（真实环境换 context / api / token decode）
function resolvePromoterId(explicit?: string): string {
  if (explicit) return explicit;
  try {
    const fromStorage =
      typeof localStorage !== 'undefined'
        ? localStorage.getItem('agentId') || localStorage.getItem('promoterId')
        : null;
    if (fromStorage) return fromStorage;
  } catch {}
  return 'agent_default';
}

export function CpsPromotionDialog({ open, onClose, product, promoterId }: CpsPromotionDialogProps) {
  const channels = useMemo(() => {
    const values = product.cpsChannels?.length ? product.cpsChannels : ['wechat_shop', 'taobao_union'];
    return values.map((channel) => channelNames[channel] || channel).filter(Boolean);
  }, [product.cpsChannels]);
  const [selectedChannel, setSelectedChannel] = useState(channels[0] || '微信CPS');
  const [published, setPublished] = useState(false);
  /** 佣金快照：发布当时锁定的佣金参数，不随平台改佣金率而变 */
  const [commissionSnapshot, setCommissionSnapshot] = useState<{
    rate: number | null;
    amount: number | null;
    retail: number | null;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedChannel(channels[0] || '微信CPS');
      setPublished(false);
      setCommissionSnapshot(null);
    }
  }, [open, channels]);

  const rawCommission = Number(product.cpsCommission);
  const rawRate = Number(product.cpsRate);
  const commission = Number.isFinite(rawCommission) && rawCommission > 0 ? Math.round(rawCommission) : null;
  const rate = Number.isFinite(rawRate) && rawRate > 0 && rawRate <= 100 ? rawRate : null;
  const hasPurchasePrice = Number(product.sourceOriginalPrice) > 0;
  const hasPromotionPrice = Number(product.promotionPrice) > 0;
  const hasCommission = commission !== null;
  const isProjectMiniApp = Boolean(product.projectId) && product.cpsClassify !== 'pure_external';
  const settlementName = isProjectMiniApp ? (product.projectName || '项目小程序') : (channelNames[findChannelKey(selectedChannel)] || selectedChannel);
  const formatPrice = (value: number | null | undefined) => {
    if (value === null || value === undefined || !Number.isFinite(Number(value)) || Number(value) <= 0) return '待配置';
    return `¥${Number(value).toLocaleString('zh-CN', { maximumFractionDigits: 2 })}`;
  };

  // 项目小程序链接只携带可核验的商品、项目和推广人标识；佣金快照留在推广记录中。
  // promoter=...   → 渠道商归因
  // cps_rate_snap=  → 当时佣金率快照（防止平台改比例导致佣金纠纷）
  // cps_amt_snap=   → 当时绝对佣金快照（若按绝对金额配置）
  // retail_snap=    → 当时成交价快照
  // click_ref=      → 点击来源（默认 dialog 生成的链接）
  const resolvedPromoter = resolvePromoterId(promoterId);
  const link = useMemo(() => {
    const retailSnap = Number(product.promotionPrice) || 0;
    const snap = commissionSnapshot ?? {
      rate: rate,
      amount: commission,
      retail: retailSnap > 0 ? retailSnap : null,
    };
    if (!isProjectMiniApp || !product.projectId) return '';
    const params = new URLSearchParams({ promoter: resolvedPromoter, source: 'cps_share' });
    return `https://miniapp.platform.com/product/${product.id}?project=${encodeURIComponent(product.projectId)}&${params.toString()}`;
  }, [isProjectMiniApp, product.projectId, product.id, resolvedPromoter]);

  const handlePublish = () => {
    const retailSnap = Number(product.promotionPrice) || 0;
    setCommissionSnapshot({
      rate: rate,
      amount: commission,
      retail: retailSnap > 0 ? retailSnap : null,
    });
    setPublished(true);
    toast.success(isProjectMiniApp ? '已生成项目小程序推广入口' : '已记录外部联盟推广配置');
  };

  const handleCopy = async () => {
    if (!link) {
      toast.info('外部联盟正式推广链接待平台回传');
      return;
    }
    await navigator.clipboard?.writeText(link);
    toast.success('推广链接已复制');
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
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[#CCFF00]">
                  <Megaphone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-gray-950">推广赚佣</h2>
                  <p className="text-xs text-gray-500">无需进货，成交后按有效订单结佣</p>
                </div>
              </div>
              <button aria-label="关闭 CPS 推广" onClick={onClose} className="rounded-full bg-gray-100 p-2.5 text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 收单方与结佣规则 */}
            {(() => {
              const retailSnapValue = Number(product.promotionPrice) || 0;
              const fixedRetail = retailSnapValue > 0 ? retailSnapValue : 100;
              return (
                <div className="relative bg-black px-5 py-3 text-[#CCFF00]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="shrink-0 text-base">💰</span>
                      <div className="min-w-0 text-xs leading-snug">
                        <span className="font-black">收单方：{settlementName}</span>
                        <span className="mx-1.5 text-[#CCFF00]/40">·</span>
                        <span className="text-[#CCFF00]/90">有效订单后结佣</span>
                        <span className="block mt-0.5 text-[11px] text-[#CCFF00]/70">
                          {isProjectMiniApp ? '客户在项目小程序支付后进入佣金核验' : '等待外部联盟回传支付与售后结果后结算'}
                        </span>
                      </div>
                    </div>
                    {published ? (
                      <span className="shrink-0 rounded-full bg-[#CCFF00] px-2.5 py-1 text-[10px] font-black text-black">
                        ✅ 已锁定
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full border border-[#CCFF00]/30 px-2.5 py-1 text-[10px] font-bold text-[#CCFF00]/80">
                        未发布
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}

            <div className="max-h-[72vh] space-y-4 overflow-y-auto bg-gray-50 p-4">
              <div className="rounded-2xl border border-gray-100 bg-white p-3">
                <div className="flex items-center gap-3">
                  <ImageWithFallback src={product.image} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-black text-gray-950">{product.name}</p>
                    {product.sku ? <p className="mt-1 text-[10px] font-mono text-gray-400">货号: {product.sku}</p> : null}
                    <p className="mt-1 text-xs text-gray-500">CPS推广商品 · 不占用进货库存 · 收单方：{settlementName}</p>
                  </div>
                </div>
                {(hasPurchasePrice || hasPromotionPrice || hasCommission) && (
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-gray-100 pt-3">
                    <div>
                      <p className="text-[10px] text-gray-500">进货价</p>
                      <p className="mt-1 text-sm font-black text-gray-900">{hasPurchasePrice ? formatPrice(product.sourceOriginalPrice) : '—'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">推广成交价</p>
                      <p className="mt-1 text-sm font-black text-gray-900">{formatPrice(product.promotionPrice)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500">预计佣金/单</p>
                      <p className="mt-1 text-sm font-black text-[#507300]">{formatPrice(commission)}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-[#D8F39A] bg-[#F7FFE8] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-700">收益预览</span>
                  <span className="rounded-full bg-white px-2 py-1 text-xs font-bold text-[#507300]">有效订单结算</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-xs text-gray-500">推广成交价</p>
                    <p className="mt-1 text-base font-black text-gray-950">{formatPrice(product.promotionPrice)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">预计佣金</p>
                    <p className="mt-1 text-base font-black text-[#507300]">{formatPrice(commission)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">佣金比例</p>
                    <p className="mt-1 text-base font-black text-gray-950">{rate ? `${rate}%` : '待配置'}</p>
                  </div>
                </div>
                <p className="mt-3 text-[11px] leading-5 text-gray-500">退款、取消或无效订单不计入结算；{isProjectMiniApp ? '客户支付后由项目小程序回传订单。' : '外部联盟订单需等待平台回传。'}</p>
              </div>

              {!isProjectMiniApp && <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-[11px] leading-5 text-amber-800">当前商品属于外部联盟收单，正式推广链接需要由联盟平台返回。这里先记录推广渠道与佣金规则。</div>}

              <div className="rounded-2xl border border-gray-100 bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-black text-gray-950">选择推广渠道</p>
                  <span className="text-xs text-gray-400">选择主推渠道</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {channels.map((channel) => (
                    <button
                      key={channel}
                      onClick={() => setSelectedChannel(channel)}
                      className={`rounded-full border px-3 py-2 text-xs font-bold transition-colors ${selectedChannel === channel ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-600'}`}
                    >
                      {selectedChannel === channel && <Check className="mr-1 inline h-3.5 w-3.5" />}
                      {channel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-4">
                <div className="flex items-center gap-2 text-sm font-black text-gray-950"><Sparkles className="h-4 w-4 text-[#78A900]" />推广素材</div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button className="rounded-xl border border-[#D8F39A] bg-[#F7FFE8] p-3 text-left text-xs font-bold text-[#507300]">使用系统素材<span className="mt-1 block font-normal text-gray-500">主图、文案自动匹配</span></button>
                  <button className="rounded-xl border border-gray-200 bg-white p-3 text-left text-xs font-bold text-gray-700">AI 生成素材<span className="mt-1 block font-normal text-gray-500">生成一套推广内容</span></button>
                </div>
              </div>

              {published && commissionSnapshot && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-2xl border border-green-200 bg-green-50 p-3 text-xs text-green-700">
                    <span><Check className="mr-1 inline h-4 w-4" />已上架到 {selectedChannel}</span>
                    <button onClick={handleCopy} className="font-bold"><Copy className="mr-1 inline h-3.5 w-3.5" />复制链接</button>
                  </div>
                  <div className="rounded-2xl border border-[#D8F39A] bg-[#F7FFE8] p-3 text-[11px] text-[#507300] leading-relaxed">
                    <div className="flex items-center gap-1.5 font-bold mb-1.5"><Sparkles className="h-3.5 w-3.5" />本次推广规则记录</div>
                    <div className="grid grid-cols-3 gap-2">
                      <div><span className="text-[#507300]/70">当时成交价：</span><b>{commissionSnapshot.retail != null ? `¥${commissionSnapshot.retail}` : '—'}</b></div>
                      <div><span className="text-[#507300]/70">佣金率：</span><b>{commissionSnapshot.rate != null ? `${commissionSnapshot.rate}%` : '—'}</b></div>
                      <div><span className="text-[#507300]/70">单佣金额：</span><b>{commissionSnapshot.amount != null ? `¥${commissionSnapshot.amount}` : '—'}</b></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 bg-white p-4">
              <button onClick={published ? handleCopy : handlePublish} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm font-black text-[#CCFF00]">
                {published ? <><Link2 className="h-4 w-4" />{link ? '复制项目小程序链接' : '查看推广记录'}</> : <><Megaphone className="h-4 w-4" />{isProjectMiniApp ? '生成项目小程序推广入口' : '记录外部联盟推广'}</>}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
