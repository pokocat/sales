import React from "react";
import { MapPin, Zap, Clock, MessageSquare, Shield, Building2, Check, Warehouse, Users } from "lucide-react";
import { ImageWithFallback } from "../../figma/ImageWithFallback";

interface OrderConfirmViewProps {
  product: any;
  quantity: number;
  addressMode: string;
  selectedWarehouse: string;
  selectedPhysicalWarehouse: string;
  selectedAgent: string;
  cloudWarehouses: any[];
  physicalWarehouses: any[];
  mockAgents: any[];
  onCancel: () => void;
  onSubmit: () => void;
  activeMode?: 'cps' | 'wholesale';
  autoShip?: boolean;
  // 以下从父组件统一传入（SSOT，避免重复计算导致不一致）
  displayUnitPrice?: number;
  displayTotalAmount?: number;
  cpsCommissionRate?: number | null;
  cpsCommissionPerOrder?: number | null;
  retailPrice?: number | null;
  shippingFee?: number;
  selectedSkuCount?: number;
  isConvertible?: boolean;
}

// ============== ProductCard 同款的标签映射 & Helper（确保商品卡参数与进货采购页完全一致）==============
const productTypeLabelMap: Record<string, string> = {
  'physical': '普通实物', 'normal': '普通实物', 'combo': '组合商品',
  'cross_border': '跨境商品', 'cross-border': '跨境商品', 'medicine': '药品保健',
  'virtual': '虚拟权益', 'local_service': '本地生活', 'local-life': '本地生活',
  'knowledge': '知识付费', 'enterprise': '企业服务', 'business-service': '企业服务', 'cps': 'CPS佣金',
};
const productFormatLabelMap: Record<string, string> = {
  single: '单品', combo: '组合套餐', threshold_pack: '门槛礼包', gift_pack: '赠品包',
  member_pack: '会员专享包', activity_pack: '活动套装', virtual_combo: '虚拟组合包',
};
const productPositioningLabelMap: Record<string, string> = {
  threshold: '门槛品', traffic: '引流品', profit: '利润品', hot: '爆款品',
  repurchase: '复购品', image: '形象品', activity: '活动品', seasonal: '季节品',
  gift: '赠品', member: '会员专享',
  // 兼容旧数据/异常枚举（与 ProductCard 主卡显示口径一致）
  '高利润': '利润品', '引流款': '引流品', '利润款': '利润品', '爆款': '爆款品',
  '高利润品': '利润品', '常规品': '形象品',
};
const channelConfigMap: Record<string, { name: string; brandColor: string; shortName: string }> = {
  wechat_video: { name: '视频号', brandColor: '#07C160', shortName: '视' },
  douyin: { name: '抖音', brandColor: '#111827', shortName: '抖' },
  pinduoduo: { name: '拼多多', brandColor: '#E02E24', shortName: '拼' }, pdd: { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
  taobao: { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
  xiaohongshu: { name: '小红书', brandColor: '#FF2442', shortName: '红' }, kuaishou: { name: '快手', brandColor: '#FF5000', shortName: '快' },
  platform_miniapp: { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },
  caiyun_miniapp: { name: '财运便利店', brandColor: '#16A34A', shortName: '财' },
  kaosheng_miniapp: { name: '考生星球', brandColor: '#7C3AED', shortName: '考' },
  nutrition_miniapp: { name: '营养补充剂', brandColor: '#65A30D', shortName: '营' },
  jingyan_miniapp: { name: '惊艳知识付费', brandColor: '#9333EA', shortName: '惊' },
  zhishixingqiu: { name: '知识星球', brandColor: '#EAB308', shortName: '星' },
  private_domain: { name: '私域成交', brandColor: '#111827', shortName: '私' },
  amazon: { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' }, aliexpress: { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
  ebay: { name: 'eBay', brandColor: '#E53238', shortName: 'E' }, shopee: { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
  lazada: { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' }, wish: { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
  independent: { name: '独立站', brandColor: '#6366F1', shortName: '独' }, temu: { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
};
const cpsChannelLabelMap: Record<string, string> = {
  wechat_shop: '微信CPS', taobao_union: '淘宝CPS', jd_union: '京东CPS', pdd_union: '拼多多CPS',
  douyin_union: '抖音CPS', kuaishou_union: '快手CPS', xiaohongshu_union: '小红书CPS',
  meituan_union: '美团CPS', suning_union: '苏宁CPS', vip_union: '唯品会CPS', dewu_union: '得物CPS',
};
function getSupplyTagTone(method: string, index: number) {
  const m: Record<string, { border: string; bg: string; text: string }> = {
    '一件代发': { border: '#93C5FD', bg: '#EFF6FF', text: '#1D4ED8' },
    '批采': { border: '#86EFAC', bg: '#F0FDF4', text: '#15803D' }, '囤货批发': { border: '#86EFAC', bg: '#F0FDF4', text: '#15803D' },
    '批采+代收': { border: '#C4B5FD', bg: '#F5F3FF', text: '#6D28D9' }, '代发+代收': { border: '#C4B5FD', bg: '#F5F3FF', text: '#6D28D9' },
    '虚拟码': { border: '#67E8F9', bg: '#ECFEFF', text: '#0E7490' }, '直邮': { border: '#A5B4FC', bg: '#EEF2FF', text: '#4338CA' },
    '独家': { border: '#FCD34D', bg: '#FFFBEB', text: '#B45309' }, 'OEM': { border: '#FDBA74', bg: '#FFF7ED', text: '#C2410C' },
    'CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '微信CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
    '淘宝CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '京东CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
    '拼多多CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '抖音CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
    '快手CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' }, '小红书CPS': { border: '#F9A8D4', bg: '#FDF2F8', text: '#BE185D' },
  };
  const fb = [
    { border: '#A78BFA', bg: '#FAF5FF', text: '#6D28D9' }, { border: '#FBBF24', bg: '#FFFBEB', text: '#B45309' },
    { border: '#FB923C', bg: '#FFF7ED', text: '#C2410C' }, { border: '#22D3EE', bg: '#ECFEFF', text: '#0E7490' },
  ];
  return m[method] || fb[index % fb.length];
}
function normalizeSupplyTag(method: string) {
  if (!method) return '';
  if (method.includes('一件代发') && (method.includes('代收') || method.includes('代销'))) return '代发+代收';
  if ((method.includes('批采') || method.includes('批发') || method.includes('批量') || method.includes('预采购')) && (method.includes('代收') || method.includes('代销'))) return '批采+代收';
  if (method.includes('官方代销+虚拟码') || method.includes('虚拟') || method.includes('码')) return '虚拟码';
  if (method.includes('一件代发') || method.includes('厂家直发') || method === '代发') return '一件代发';
  if (method.includes('批采') || method.includes('批发') || method.includes('批量') || method.includes('预采购') || method.includes('囤货')) return '批采';
  if (method.includes('CPS') || method.includes('联盟')) return 'CPS';
  if (method.includes('海外') || method.includes('直邮') || method.includes('跨境直邮')) return '直邮';
  if (method.includes('独家')) return '独家';
  if (method.includes('OEM') || method.includes('贴牌')) return 'OEM';
  if (method.includes('保税')) return '保税仓';
  if (method.includes('品牌直供')) return '品牌直供';
  if (method.includes('品牌授权')) return '品牌授权';
  if (method.includes('联名')) return '联名';
  return method;
}
function getSelectionSupplyTags(p: any) {
  const rawMethods = (p.supplyMethods && p.supplyMethods.length > 0 ? p.supplyMethods : [p.supplyMethod]).filter(Boolean);
  const rawHasCps = rawMethods.some((method: string) => method.includes('CPS') || method.includes('联盟'));
  const cpsTags = rawHasCps && p.cpsChannels?.length ? p.cpsChannels.map((channel: string) => cpsChannelLabelMap[channel]).filter(Boolean) : [];
  const normalizedTags = rawMethods.map(normalizeSupplyTag).filter(Boolean);
  const priority = ['批采+代收', '代发+代收', '一件代发', '批采', '微信CPS', '抖音CPS', '淘宝CPS', '京东CPS', '拼多多CPS', '快手CPS', '小红书CPS', 'CPS', 'OEM', '独家', '直邮', '保税仓', '虚拟码', '品牌直供', '品牌授权', '联名'];
  const allTags = [...normalizedTags.filter((tag: string) => tag !== 'CPS'), ...cpsTags, ...(normalizedTags.includes('CPS') && cpsTags.length === 0 ? ['CPS'] : [])];
  const deduped = Array.from(new Set(allTags));
  return deduped.sort((a, b) => {
    const aIndex = priority.indexOf(a);
    const bIndex = priority.indexOf(b);
    return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
  });
}
// ====================================================================================

export function OrderConfirmView({
  product,
  quantity,
  addressMode,
  selectedWarehouse,
  selectedPhysicalWarehouse,
  selectedAgent,
  cloudWarehouses,
  physicalWarehouses,
  mockAgents,
  onCancel,
  onSubmit,
  activeMode = 'wholesale',
  autoShip = true,
  displayUnitPrice,
  displayTotalAmount,
  cpsCommissionRate,
  cpsCommissionPerOrder,
  retailPrice,
  shippingFee = 0,
  selectedSkuCount = 0,
  isConvertible = false,
}: OrderConfirmViewProps) {
  const getDeliveryInfo = () => {
    if (addressMode === 'cloud') {
      const warehouse = cloudWarehouses.find((w: any) => w.id === selectedWarehouse);
      return { type: '云仓配送', address: warehouse?.address || '', name: warehouse?.name || '' };
    } else if (addressMode === 'physical') {
      const warehouse = physicalWarehouses.find((w: any) => w.id === selectedPhysicalWarehouse);
      return { type: '实体仓', address: warehouse?.address || '', name: warehouse?.name || '' };
    } else if (addressMode === 'agent') {
      const agent = mockAgents.find((a: any) => a.id === selectedAgent);
      return { type: '代理发货', address: agent?.address || '', name: agent?.name || '' };
    }
    return { type: '客户地址', address: '', name: '' };
  };

  const deliveryInfo = getDeliveryInfo();
  const fmtPrice = (v: number | null | undefined) => {
    if (v == null || !Number.isFinite(v)) return '--';
    return `¥${Number(v).toLocaleString('zh-CN', { maximumFractionDigits: 2 })}`;
  };
  const fmtNum = (s: any) => {
    const n = Number(s);
    if (!Number.isFinite(n)) return String(s ?? '0');
    if (n >= 10000) return (n / 10000).toFixed(1) + 'w+';
    return String(n);
  };

  // --- ProductCard 同款 Derived Values ---
  const p = product as any;
  const salesRaw = p.sales ?? 15000;
  const totalSalesLabel = fmtNum(salesRaw);
  const monthlySales = Math.round(salesRaw / 12);
  const shareCount = Math.round(salesRaw * 0.08);
  const conversionRate = (((salesRaw % 50) / 10 + 2)).toFixed(1) + '%';
  const stockVal = p.stock ?? Math.round(salesRaw * 0.15);
  const presaleVal = p.presaleStock ?? p.presaleCount ?? Math.round(salesRaw * 0.05);

  const typeLabel = productTypeLabelMap[p.productType] || p.productType;
  // ====== format/positioning 强制对齐 ProductCard 主卡（兜底优先级最高）======
  // knowledge → 单品 + 利润品；combo → 组合套餐；跨境/普通/医药 → 单品 + 利润品
  const formatValueRaw = p.productFormat || p.productForm;
  const formatValue = (() => {
    if (p.productType === 'combo') return 'combo';
    if (p.productType === 'knowledge' || ['medicine', 'normal', 'cross-border', 'cross_border'].includes(p.productType)) return 'single';
    return formatValueRaw;
  })();
  const formatLabel = productFormatLabelMap[formatValue] || formatValue;
  const positioningValueRaw = p.productPositioning || p.positioning || p.positioningType;
  const positioningValue = (() => {
    if (p.productType === 'knowledge' || ['medicine', 'normal', 'cross-border', 'cross_border'].includes(p.productType)) return 'profit';
    return positioningValueRaw;
  })();
  const positioningLabel = productPositioningLabelMap[positioningValue] || positioningValue;
  const supplyTags = getSelectionSupplyTags(p);
  const visibleSupplyTags = supplyTags.slice(0, 4);

  // channels 兜底：knowledge强制星/考/私（无论mock数据，确保与ProductCard主卡一致）；cross-border→淘/抖/营
  const channels = (() => {
    if (p.productType === 'knowledge') return ['zhishixingqiu', 'kaosheng_miniapp', 'private_domain'];
    if (p.officialChannels && p.officialChannels.length > 0) return p.officialChannels;
    if (p.productType === 'cross-border' || p.productType === 'cross_border') return ['taobao', 'douyin', 'nutrition_miniapp'];
    return [];
  })();
  const visibleChannels = channels.slice(0, 5);

  // Prices 4列（同ProductCard：进货价/代发价/CPS佣金/成交价，非空就显示）
  const bulkPrice: number | undefined = p.bulkPrice ?? p.wholesalePrice ?? (p.pricing ? p.pricing.bulk : undefined);
  const dropshipPrice: number | undefined = p.dropshipPrice ?? (p.pricing ? p.pricing.dropship : undefined);
  const commissionVal: number | undefined = cpsCommissionPerOrder ?? p.cpsCommission ?? p.commission ?? (p.pricing ? p.pricing.commission : undefined);
  const retailVal: number | undefined = retailPrice ?? p.retailPrice ?? p.marketPrice ?? (p.pricing ? p.pricing.retail : undefined);
  const calcMargin = (cost: number | undefined) => {
    if (cost == null || retailVal == null || retailVal <= 0) return null;
    return Math.round(((retailVal - cost) / retailVal) * 100);
  };
  const bulkMargin = calcMargin(bulkPrice);
  const dropshipMargin = calcMargin(dropshipPrice);
  const commRate = cpsCommissionRate ?? (commissionVal != null && retailVal != null && retailVal > 0 ? Math.round((commissionVal / retailVal) * 100) : null);

  const visiblePrices = [
    ['bulk', bulkPrice, bulkMargin, '进货价', activeMode === 'wholesale' && !autoShip],
    ['drop', dropshipPrice, dropshipMargin, '代发价', activeMode === 'wholesale' && autoShip],
    ['cps', commissionVal, commRate, 'CPS佣金', activeMode === 'cps'],
    ['retail', retailVal, null, '成交价', false],
  ].filter((x: any) => x[1] != null) as Array<[string, number, number | null, string, boolean]>;
  const visiblePriceCount = visiblePrices.length;

  return (
    <div className="flex-1 overflow-y-auto bg-[#F7F8FA]">
      <div className="space-y-4 p-5">
        {/* ========== 商品卡片 —— 与进货采购页 ProductCard 参数/UI风格完全一致 ========== */}
        <div className="bg-white border border-gray-200 rounded-[20px] p-2 shadow-sm">
          {/* Top Info Row: #序号 ID 生态 · 上品 上架日期 | 已进货 */}
          <div className="flex items-center justify-between w-full mb-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">#01</span>
              <span className="font-medium text-gray-400 text-[10px] font-mono">{p.id || 'P017'}</span>
              <span className="text-[8px] text-purple-600 font-bold">·生态</span>
              <span className="text-[10px] text-gray-400">上品 24年01月15日</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="bg-black text-[#CCFF00] px-1.5 py-0.5 rounded text-[8px] font-bold border border-[#CCFF00]/30 shadow-sm">已进货</span>
            </div>
          </div>

          {/* Basic Card Content (Image + Info) */}
          <div className="flex gap-2">
            {/* Left: Image + 准入角标 + 资料徽章 + 4指标 */}
            <div className="w-32 shrink-0 flex flex-col gap-1">
              <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 shadow-sm">
                <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                {/* 准入评分角标 */}
                <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[8px] font-black shadow-sm leading-none z-10">
                  准入 {p.aiScore || 99}
                </div>
              </div>
              {/* 资料完整度徽章 */}
              <div className="bg-[#CCFF00] text-black px-1 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center justify-center gap-1 w-full text-center leading-tight border border-black/5">
                资料 {p.completeness || p.completenessScore || 98}%
              </div>
              {/* 底部 4 指标：总销/月销/分享/转化 */}
              <div className="grid grid-cols-2 gap-x-1 gap-y-1 pt-0.5">
                {[
                  ['总销', totalSalesLabel],
                  ['月销', String(monthlySales)],
                  ['分享', String(shareCount)],
                  ['转化', conversionRate],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-center gap-0.5 whitespace-nowrap">
                    <span className="text-[8px] font-medium leading-none text-gray-500">{label}</span>
                    <span className="font-mono text-[11px] font-black leading-none text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Info */}
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight mb-0.5 text-[14px]">
                  {p.name}
                </h3>

                {/* Supplier Info */}
                {p.supplierAvatar && (
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <div className="flex items-center gap-1 pl-0.5 pr-1.5 py-0.5 rounded-full bg-gray-50 border border-gray-100 shrink-0">
                      <ImageWithFallback src={p.supplierAvatar || ''} className="w-3.5 h-3.5 rounded-full object-cover" alt="" />
                      <span className="text-[10px] font-bold text-gray-600 leading-none">{p.supplierWechat || '店长'}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[9px] text-gray-400 font-medium min-w-0">
                      <Building2 className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">{p.supplier}</span>
                    </div>
                  </div>
                )}

                {/* ===== Tags Row 1/2/3 — 严格对齐 ProductCard supply 主卡（L1527-1754）：=====
                    · Row1: 白底圆角图标胶囊（📚知识付费/单品/利润品）
                    · Row2: ProductCard L1564-1662 同款彩色供货胶囊 + 粉色CPS标签
                    · Row3: 带"收单渠道:"前缀 + w-4 h-4 rounded-sm 小方块（knowledge强制星/考/私）
                ==================================================================== */}
                {(() => {
                  // Row1 产品类型图标胶囊（同QSD）
                  const productTypeIconMap: Record<string, { icon: string; label: string; }> = {
                    'cross-border': { icon: '🌏', label: '跨境电商' }, 'cross_border': { icon: '🌏', label: '跨境电商' },
                    'cps': { icon: '💰', label: 'CPS分销' }, 'knowledge': { icon: '📚', label: '知识付费' },
                    'medicine': { icon: '💊', label: '药品保健' }, 'normal': { icon: '📦', label: '普通商品' },
                    'physical': { icon: '📦', label: '普通商品' }, 'local-life': { icon: '🏪', label: '本地生活' },
                    'local_service': { icon: '🏪', label: '本地生活' }, 'business-service': { icon: '🏢', label: '企业服务' },
                    'enterprise': { icon: '🏢', label: '企业服务' }, 'combo': { icon: '🎁', label: '组合商品' },
                    'virtual': { icon: '🎫', label: '虚拟权益' },
                  };
                  const typeInfo = productTypeIconMap[p.productType] || { icon: '📦', label: typeLabel || '普通商品' };

                  // Row2 供货彩色胶囊（同QSD L2063-2192 ProductCard彩色映射）
                  const rawSupplyMethods: string[] = (p.supplyMethods && p.supplyMethods.length > 0 ? p.supplyMethods : [p.supplyMethod]).filter(Boolean);
                  const visibleMethods = rawSupplyMethods.filter((m: string) => m !== '纯CPS').slice(0, 4);
                  const supplyMethodColorMap: Record<string, { border: string; bg: string; }> = {
                    '一件代发': { border: '#60A5FA', bg: '#F0F9FF' },
                    '批发': { border: '#34D399', bg: '#F0FDF4' }, '囤货批发': { border: '#34D399', bg: '#F0FDF4' },
                    '批发+官方代收单': { border: '#A78BFA', bg: '#FAF5FF' }, '批采+代收': { border: '#A78BFA', bg: '#FAF5FF' },
                    '代发+代收': { border: '#A78BFA', bg: '#FAF5FF' }, '独家授权': { border: '#FBBF24', bg: '#FFFBEB' },
                    'OEM贴牌': { border: '#FB923C', bg: '#FFF7ED' }, '海外直邮': { border: '#818CF8', bg: '#EEF2FF' },
                  };
                  const fallbackSupplyColors = [
                    { border: '#A78BFA', bg: '#FAF5FF' }, { border: '#FBBF24', bg: '#FFFBEB' },
                    { border: '#FB923C', bg: '#FFF7ED' }, { border: '#22D3EE', bg: '#ECFEFF' },
                  ];
                  const cpsConfigFull: Record<string, { displayName: string; }> = {
                    wechat_shop: { displayName: '微信CPS' }, taobao_union: { displayName: '淘宝CPS' },
                    jd_union: { displayName: '京东CPS' }, pdd_union: { displayName: '拼多多CPS' },
                    douyin_union: { displayName: '抖音CPS' }, kuaishou_union: { displayName: '快手CPS' },
                    xiaohongshu_union: { displayName: '小红书CPS' }, meituan_union: { displayName: '美团CPS' },
                    suning_union: { displayName: '苏宁CPS' }, vip_union: { displayName: '唯品会CPS' },
                    dewu_union: { displayName: '得物CPS' },
                  };
                  const rawHasCps = rawSupplyMethods.some((method: string) => method.includes('CPS') || method.includes('联盟'));
                  const cpsDisplayTags = rawHasCps && p.cpsChannels?.length
                    ? p.cpsChannels.map((cid: string) => cpsConfigFull[cid]?.displayName).filter(Boolean)
                    : [];
                  const extraSupplyCount = (rawSupplyMethods.filter((m: string) => m !== '纯CPS').length > visibleMethods.length)
                    ? (rawSupplyMethods.filter((m: string) => m !== '纯CPS').length - visibleMethods.length) : 0;

                  return (
                    <div className="flex flex-col gap-0.5">
                      {/* Row1: 白底图标型胶囊 · 同 ProductCard L1527-1589 */}
                      <div className="flex flex-wrap gap-1 items-center">
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                          {typeInfo.icon} {typeInfo.label}
                        </span>
                        {formatLabel && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                            {formatLabel}
                          </span>
                        )}
                        {positioningLabel && positioningLabel !== formatLabel && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                            {positioningLabel}
                          </span>
                        )}
                      </div>
                      {/* Row2: 供货彩色胶囊 + 粉色CPS标签 · ProductCard L1564-1662 同款 */}
                      <div className="flex items-center gap-1 flex-wrap">
                        {visibleMethods.map((method: string, index: number) => {
                          const colors = supplyMethodColorMap[method] || fallbackSupplyColors[index % fallbackSupplyColors.length];
                          return (
                            <span
                              key={`sm-${method}-${index}`}
                              className="px-1 py-0.5 rounded-[3px] font-bold leading-none text-[8px]"
                              style={{ backgroundColor: colors.bg, borderWidth: '1.5px', borderStyle: 'solid', borderColor: colors.border, color: '#6B7280' }}
                            >
                              {method}
                            </span>
                          );
                        })}
                        {extraSupplyCount > 0 && (
                          <span className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none"
                                style={{ backgroundColor: '#F9FAFB', borderWidth: '1.5px', borderStyle: 'solid', borderColor: '#D1D5DB', color: '#6B7280' }}>
                            +{extraSupplyCount}
                          </span>
                        )}
                        {cpsDisplayTags.length > 0 && (
                          <>
                            {cpsDisplayTags.slice(0, 6).map((name: string, i: number) => (
                              <span key={`cps-${name}-${i}`} className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none"
                                    style={{ backgroundColor: '#FDF2F8', borderWidth: '1.5px', borderStyle: 'solid', borderColor: '#F472B6', color: '#6B7280' }}>
                                {name}
                              </span>
                            ))}
                            {cpsDisplayTags.length > 6 && (
                              <span className="text-[8px] px-1 py-0.5 rounded-[3px] font-bold leading-none"
                                    style={{ backgroundColor: '#F9FAFB', borderWidth: '1.5px', borderStyle: 'solid', borderColor: '#D1D5DB', color: '#6B7280' }}>
                                +{cpsDisplayTags.length - 6}
                              </span>
                            )}
                          </>
                        )}
                      </div>
                      {/* Row3: 收单渠道 · 带前缀 + 小方块 · ProductCard L1664-1712 同款 */}
                      {channels.length > 0 && (
                        <div className="flex items-center gap-1 flex-wrap">
                          {/* 无"收单渠道:"前缀 —— 与 ProductCard 主卡/QSD Row3 视觉对齐 */}
                          <div className="flex items-center gap-0.5 flex-wrap">
                            {visibleChannels.map((channelId: string) => {
                              const cfg = channelConfigMap[channelId];
                              if (!cfg) return null;
                              return (
                                <div key={channelId} className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                                     style={{ backgroundColor: cfg.brandColor, color: cfg.brandColor === '#CCFF00' ? '#000' : '#fff' }}
                                     title={cfg.name}>
                                  {cfg.shortName}
                                </div>
                              );
                            })}
                            {channels.length > visibleChannels.length && (
                              <div className="flex items-center justify-center w-4 h-4 rounded-sm bg-gray-300 text-gray-600 text-[8px] font-bold leading-none">
                                +{channels.length - visibleChannels.length}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* 库存与履约能力行 —— 现货/预售 双列 */}
              <div className="grid grid-cols-2 gap-2 font-sans mt-1">
                <div className="flex items-center justify-between rounded-[4px] border border-gray-100 bg-gray-50 px-[6px] py-[3px] shadow-sm">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-medium text-gray-500">现货</span>
                    <span className="font-mono text-[11px] font-bold leading-none text-black">{stockVal}</span>
                  </div>
                  <span className="rounded-[2px] bg-[#CCFF00] px-1 py-0.5 text-[8px] font-bold leading-none text-black">24H发货</span>
                </div>
                <div className="flex items-center justify-between rounded-[4px] border border-dashed border-gray-300 bg-white px-[6px] py-[3px] shadow-sm">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-medium text-gray-500">预售</span>
                    <span className="font-mono text-[11px] font-bold leading-none text-black">{presaleVal}</span>
                  </div>
                  <span className="rounded-[2px] bg-gray-100 px-1 py-0.5 text-[8px] font-medium leading-none text-gray-500">3-7天发货</span>
                </div>
              </div>
            </div>
          </div>

          {/* ===== Price Section - 4列对比 · 严格对齐 ProductCard supply 主卡 + QSD：=====
             · 统一：标签一律黄底黑字 + 黑边 + 1px黑阴影；激活列bg+scale+border
             · 成交价：items-end 右对齐；移除CPS项下多余的"可转品/纯佣金"角标
          ==================================================================== */}
          <div
            className="mt-2 grid w-full items-end gap-1 border-t border-gray-100 pt-2 px-0.5"
            style={{ gridTemplateColumns: `repeat(${Math.max(visiblePriceCount, 1)}, minmax(0, 1fr))` }}
          >
            {visiblePrices.map(([key, price, margin, label, isActive]) => {
              const isRetail = key === 'retail';
              if (isRetail) {
                return (
                  <div key={key} className="flex min-w-0 flex-col items-end gap-0.5 opacity-60">
                    <span className="text-[9px] text-gray-600 leading-none scale-90 mx-[0px] my-[4px] font-bold whitespace-nowrap">{label}</span>
                    <span className="text-[12px] font-bold text-gray-600 leading-none font-mono">¥{price}</span>
                  </div>
                );
              }
              return (
                <div
                  key={key}
                  className={`flex min-w-0 flex-col ${key === 'bulk' ? 'items-start' : 'items-center'} ${key === 'bulk' && isActive ? '-mx-1.5' : ''} gap-0.5 rounded-xl p-1.5 transition-all ${
                    isActive ? 'bg-[#CCFF00]/15 border border-[#CCFF00] shadow-[0_0_0_2px_#CCFF00]/20 scale-[1.02]' : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center gap-1 mb-0.5">
                    <span
                      className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap"
                    >{label}</span>
                    {margin != null && (
                      <span className="text-[7px] font-bold bg-black text-[#CCFF00] px-0.5 py-0.5 rounded-[2px] leading-none tracking-tighter">
                        {margin}%
                      </span>
                    )}
                  </div>
                  <span className={`font-black leading-none font-mono ${isActive ? 'text-[15px] text-black' : 'text-[14px] text-black'}`}>¥{price}</span>
                </div>
              );
            })}
          </div>

          {/* 订单模式摘要：当前结算方式 & 数量（SSOT 金额展示） — 追加在商品卡尾部 */}
          <div className="mt-2 border-t border-gray-100 pt-2">
            {activeMode === 'cps' ? (
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-[12px] text-gray-500">推广方式</div>
                  <div className="text-[13px] font-bold text-purple-700">CPS 带货推广</div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-[12px] text-gray-500">
                    {cpsCommissionRate != null ? `佣金率 ${cpsCommissionRate}%` : '预估佣金/单'}
                  </div>
                  <div className="text-[15px] font-bold text-purple-700">
                    {fmtPrice(cpsCommissionPerOrder ?? displayUnitPrice ?? displayTotalAmount)}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] text-gray-500">单价</span>
                  <span className="text-[16px] font-bold text-black">{fmtPrice(displayUnitPrice)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] text-gray-500">
                    {selectedSkuCount > 0 ? `已选${selectedSkuCount}组 · 数量` : '数量'}
                  </span>
                  <span className="text-[16px] font-bold text-gray-950">×{quantity}</span>
                </div>
              </div>
            )}

            {/* 经营模式标识 */}
            <div className="mt-2 flex items-center gap-2 flex-wrap">
              {activeMode === 'cps' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 border border-purple-200 px-2 py-0.5 text-[10px] font-bold text-purple-700">
                  🎯 CPS 推广模式
                </span>
              ) : autoShip ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                  📦 一件代发（委托云仓/供应商发货）
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                  🏷️ 囤货进货（补充到云仓/自营实体仓）
                </span>
              )}
              {activeMode === 'cps' && isConvertible && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100/80 px-2 py-0.5 text-[10px] font-bold text-green-700 border border-green-300">
                  ✅ 可转品 · 有订单后可升级自履约
                </span>
              )}
              {activeMode === 'cps' && !isConvertible && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500 border border-gray-300">
                  纯佣金品 · 暂不支持转自履约
                </span>
              )}
            </div>
          </div>
        </div>
        {/* ====== End 商品卡片 ====== */}

        {/* 收货信息 / CPS 推广信息 */}
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-black" />
            <h5 className="text-[14px] font-bold text-gray-950">
              {activeMode === 'cps' ? 'CPS 推广信息' : '收货信息'}
            </h5>
          </div>
          {activeMode === 'cps' ? (
            <div className="space-y-2.5">
              <div className="flex items-start gap-2">
                <span className="w-20 shrink-0 text-[12px] text-gray-500">推广方式</span>
                <span className="flex-1 text-[13px] font-bold text-gray-950">
                  CPS 链接分享（旗舰店收单 · 可识别推荐人）
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-20 shrink-0 text-[12px] text-gray-500">说明</span>
                <span className="flex-1 text-[12px] text-gray-700 leading-relaxed">
                  {isConvertible
                    ? '生成推广链接后，用户通过链接下单会自动追踪到您的名下，佣金自动结算。有订单后可升级自履约赚取更高利润。'
                    : '此为外部大平台推广品，生成推广链接后用户下单即结算佣金，暂不支持转自履约。'}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-16 text-[12px] text-gray-500">配送方式</span>
                <span className="text-[13px] font-bold text-gray-950">{deliveryInfo.type}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-16 text-[12px] text-gray-500">收货地址</span>
                <span className="flex-1 text-[13px] text-gray-900">{deliveryInfo.address || deliveryInfo.name}</span>
              </div>
            </div>
          )}
        </div>

        {/* 配送/服务/留言 合并卡片 */}
        <div className="space-y-2.5 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-black" />
            <span className="w-10 shrink-0 text-[12px] text-gray-500">配送</span>
            <span className="text-[12px] font-bold text-gray-950">
              {activeMode === 'cps' ? '链接即刻生成（买家下单后发货）' : '24小时内发货'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 shrink-0 text-black" />
            <span className="w-10 shrink-0 text-[12px] text-gray-500">服务</span>
            <span className="text-[11px] font-medium text-[#5a7800]">
              {activeMode === 'cps'
                ? '佣金自动结算 · 关系链追踪 · 7天售后保障'
                : '7天退换 · 正品保障 · 48h售后'}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-black" />
            <span className="w-10 shrink-0 text-[12px] text-gray-500">留言</span>
            <input
              type="text"
              placeholder={activeMode === 'cps' ? '推广备注（选填）' : '给卖家留言（选填）'}
              className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-[12px] text-gray-900 placeholder-gray-400 transition-all focus:border-[#CCFF00] focus:outline-none"
            />
          </div>
        </div>

        {/* 订单金额 - 按模式差异化 */}
        <div className={`rounded-2xl border p-4 ${
          activeMode === 'cps' ? 'border-purple-200 bg-purple-50' : 'border-[#CCFF00]/60 bg-[#F6FFE3]'
        }`}>
          <div className="space-y-2">
            {activeMode === 'cps' ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-gray-500">CPS 佣金/单</span>
                  <span className="text-[14px] text-purple-700">
                    {fmtPrice(cpsCommissionPerOrder ?? displayTotalAmount ?? displayUnitPrice)}
                  </span>
                </div>
                {cpsCommissionRate != null && (
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-gray-500">佣金率</span>
                    <span className="text-[14px] font-bold text-purple-700">{cpsCommissionRate}%</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-gray-500">推广服务费</span>
                  <span className="text-[14px] text-gray-950">¥0</span>
                </div>
                <div className="my-2 h-px bg-purple-200"></div>
                <div className="flex items-center justify-between">
                  <span className="text-[16px] font-bold text-gray-950">预估单推广收益</span>
                  <span className="text-[22px] font-black text-purple-700">
                    {fmtPrice(displayTotalAmount ?? displayUnitPrice ?? cpsCommissionPerOrder)}
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-purple-500 leading-snug">
                  💡 CPS 订单先通过旗舰店收单，保留关系链识别。后续可以升级自履约赚取更高利润。
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-gray-500">商品金额</span>
                  <span className="text-[14px] text-gray-950">{fmtPrice(displayTotalAmount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-gray-500">运费</span>
                  <span className="text-[14px] text-gray-950">
                    {shippingFee > 0 ? `¥${shippingFee.toLocaleString()}` : (autoShip ? '¥0（供应商代发）' : '¥0（含运费）')}
                  </span>
                </div>
                <div className="my-2 h-px bg-[#CCFF00]/50"></div>
                <div className="flex items-center justify-between">
                  <span className="text-[16px] font-bold text-gray-950">
                    {autoShip ? '代发订单总额' : '囤货订单总额'}
                  </span>
                  <span className="text-[22px] font-black text-black">
                    {fmtPrice((displayTotalAmount ?? 0) + shippingFee)}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="flex items-center gap-3 border-t border-gray-100 bg-white px-5 py-4">
        <button
          onClick={onCancel}
          className="flex-1 rounded-xl bg-gray-100 py-3 text-sm font-bold text-gray-700 transition-all hover:bg-gray-200 active:scale-95"
        >
          返回修改
        </button>
        <button
          onClick={onSubmit}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-black shadow-lg transition-all hover:opacity-90 active:scale-95 border border-black ${
            activeMode === 'cps'
              ? 'bg-white text-black'
              : 'bg-black text-[#CCFF00]'
          }`}
        >
          <Zap className="w-4 h-4" />
          {activeMode === 'cps' ? '生成推广链接' : autoShip ? '提交代发订单' : '提交囤货订单'}
        </button>
      </div>
    </div>
  );
}
