import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ShoppingCart,
  Plus,
  Minus,
  Check,
  Zap,
  AlertCircle,
  ClipboardList,
  ChevronRight,
  Building2,
  List,
  Image as ImageIcon,
} from "lucide-react";
import { CartDetailDialog } from "./CartDetailDialog";
import { ImageWithFallback } from "../../figma/ImageWithFallback";

interface AddToCartDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    stock: number;
    presaleStock?: number;
    sourceOriginalPrice: number;
    type: 'physical' | 'virtual' | 'knowledge';
    sku?: string;
    supplierAvatar?: string;
    supplierWechat?: string;
    supplier?: string;
    sourceMode?: 'self' | 'dropship';
    productCategory?: string;
    productType?: string;
    productFormat?: string;
    productPositioning?: string;
    category?: string;
    orderChannel?: string;
    tags?: string[];
    inStock?: number;
    outStock?: number;
    supplyMethods?: string[];
    supplyMethod?: string;
    cpsChannels?: string[];
    officialChannels?: string[];
    marketStock?: number;
    presaleCount?: number;
    // === 对齐 ProductCard 主卡参数（Top行/准入/资料/4指标/4价格列） ===
    aiScore?: number;
    completeness?: number;
    sales?: number;
    salesLabel?: string;
    monthlySales?: number;
    shareCount?: number;
    conversionRate?: string | number;
    bulkPrice?: number;
    dropshipPrice?: number;
    commission?: number;
    commissionRate?: number;
    retailPrice?: number;
    bulkMargin?: number;
    dropshipMargin?: number;
    listNo?: number;
    ecoTag?: string;
    shelfDate?: string;
    statusBadge?: string;
  };
}

// ===== 与 QuickSelectDialog / ProductCard 完全对齐的映射与 Helper =====
const productFormatLabelMap: Record<string, string> = {
  single: '单品', combo: '组合品', suit: '套装', sample: '小样',
  gift: '赠品', bundle: '捆绑装', subscription: '订阅装',
};
const productPositioningLabelMap: Record<string, string> = {
  profit: '利润品', traffic: '引流品', bestseller: '爆款品', image: '形象品',
  trial: '试用装', new: '新品', exclusive: '独家', customized: '定制款',
  limited: '限量款', premium: '高端款', value: '性价比', classic: '经典款',
  seasonal: '季节款', clearance: '清仓款',
  // 兼容旧值：
  '高利润': '利润品', '引流款': '引流品', '利润款': '利润品', '爆款': '爆款品',
  '高利润品': '利润品', '常规品': '形象品',
};
const channelConfigMap: Record<string, { name: string; brandColor: string; shortName: string }> = {
  wechat_shop: { name: '微信小店', brandColor: '#07C160', shortName: '微' },
  wechat_video: { name: '视频号', brandColor: '#2BA243', shortName: '视' },
  douyin: { name: '抖音小店', brandColor: '#000000', shortName: '抖' },
  douyin_union: { name: '抖音精选联盟', brandColor: '#FE2C55', shortName: '抖' },
  xiaohongshu: { name: '小红书', brandColor: '#FF2442', shortName: '红' },
  taobao: { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
  taobao_union: { name: '淘宝联盟', brandColor: '#FF5500', shortName: '淘' },
  pinduoduo: { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
  pdd_union: { name: '拼多多联盟', brandColor: '#CC0000', shortName: '拼' },
  jd_union: { name: '京东联盟', brandColor: '#E1251B', shortName: '京' },
  kuaishou_union: { name: '快手联盟', brandColor: '#FF4906', shortName: '快' },
  xiaohongshu_union: { name: '小红书联盟', brandColor: '#FF2442', shortName: '红' },
  meituan_union: { name: '美团联盟', brandColor: '#FFD100', shortName: '美' },
  suning_union: { name: '苏宁联盟', brandColor: '#FA6400', shortName: '苏' },
  vip_union: { name: '唯品会联盟', brandColor: '#E60012', shortName: '唯' },
  dewu_union: { name: '得物联盟', brandColor: '#171717', shortName: '得' },
  zhishixingqiu: { name: '知识星球', brandColor: '#6366F1', shortName: '星' },
  kaosheng_miniapp: { name: '考神小程序', brandColor: '#CCFF00', shortName: '考' },
  private_domain: { name: '私域社群', brandColor: '#10B981', shortName: '私' },
  nutrition_miniapp: { name: '营养星球小程序', brandColor: '#F59E0B', shortName: '营' },
  platform_miniapp: { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },
  amazon: { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' },
  aliexpress: { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
  ebay: { name: 'eBay', brandColor: '#E53238', shortName: 'E' },
  shopee: { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
  lazada: { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' },
  wish: { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
  independent: { name: '独立站', brandColor: '#6366F1', shortName: '独' },
  temu: { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
};

type SkuViewMode = 'list' | 'card' | 'matrix' | 'quick' | 'analytics';

export function AddToCartDialog({ open, onClose, product }: AddToCartDialogProps) {
  const [quantity, setQuantity] = useState(1);
  const [skuViewMode, setSkuViewMode] = useState<SkuViewMode>('list');
  const [skuQuantities, setSkuQuantities] = useState<Record<string, number>>({});
  const [adding, setAdding] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  // Mock SKU数据
  const mockSkus = [
    { color: '科技蓝', size: '300ml', stock: 560, price: 75, colorCode: '#00D9FF' },
    { color: '科技蓝', size: '500ml', stock: 1280, price: 68, colorCode: '#00D9FF' },
    { color: '科技蓝', size: '1000ml', stock: 328, price: 65, colorCode: '#00D9FF' },
    { color: '霓虹紫', size: '300ml', stock: 422, price: 75, colorCode: '#B833FF' },
    { color: '霓虹紫', size: '500ml', stock: 856, price: 68, colorCode: '#B833FF' },
    { color: '霓虹紫', size: '1000ml', stock: 215, price: 65, colorCode: '#B833FF' },
    { color: '黑客黑', size: '500ml', stock: 2100, price: 68, colorCode: '#1a1a1a' },
    { color: '赛博红', size: '500ml', stock: 432, price: 68, colorCode: '#FF0055' },
  ];

  // 计算总数量和总价
  const totalSkuQuantity = Object.values(skuQuantities).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = Object.entries(skuQuantities).reduce((sum, [key, qty]) => {
    const sku = mockSkus.find(s => `${s.color}-${s.size}` === key);
    return sum + (sku ? sku.price * qty : 0);
  }, 0);

  const handleAddToCart = () => {
    if (totalSkuQuantity === 0) {
      alert('请选择至少一个规格');
      return;
    }

    setAdding(true);
    // 模拟添加购物车
    setTimeout(() => {
      setAdding(false);
      setAddSuccess(true);
      // 2秒后自动关闭
      setTimeout(() => {
        onClose();
        setAddSuccess(false);
        setSkuQuantities({});
      }, 2000);
    }, 1000);
  };

  const handleClose = () => {
    onClose();
    setSkuQuantities({});
    setAddSuccess(false);
  };

  // 成功提示页面
  if (addSuccess) {
    return (
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50 flex items-center justify-center p-5"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-20 h-20 mx-auto bg-[#CCFF00] rounded-full flex items-center justify-center animate-bounce">
                <Check className="w-10 h-10 text-black" />
              </div>
              <h3 className="text-[20px] font-black text-gray-950">已加入购物车</h3>
              <p className="mt-2 text-[14px] text-gray-500">
                已添加 {totalSkuQuantity} 件商品到购物车
              </p>
              <div className="pt-4">
                <button
                  onClick={handleClose}
                  className="mt-4 h-11 w-full rounded-md bg-black text-sm font-black text-[#CCFF00] active:scale-95 transition-all"
                >
                  完成
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="cart-light absolute inset-0 flex flex-col bg-[#F5F7F9]"
            onClick={(e) => e.stopPropagation()}
          >
            <style>{`
              .cart-light .cart-product-summary .text-white { color: #111827; }
              .cart-light .cart-product-summary [class*="bg-white/"] { background-color: #f8fafc; }
              .cart-light .cart-product-summary [class*="border-white"] { border-color: #e5e7eb; }
              .cart-light .cart-sku-panel .text-white { color: #111827; }
              .cart-light .cart-sku-panel .text-gray-400 { color: #6b7280; }
              .cart-light .cart-sku-panel [class*="bg-white/"] { background-color: #f8fafc; }
              .cart-light .cart-sku-panel [class*="border-white"] { border-color: #e5e7eb; }
              .cart-light .cart-sku-panel .text-\[\#CCFF00\] { color: #5f8500; }
            `}</style>
            {/* 头部 */}
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
              <h3 className="text-[18px] font-black text-gray-950 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#CCFF00]" />
                加入购物车
              </h3>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* 内容区域 */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 space-y-3">
                {/* ===== 商品信息卡片 —— 100% 对齐 QuickSelectDialog / ProductCard 主卡参数和 UI 风格 ===== */}
                <div className="bg-white border border-gray-200 rounded-[20px] p-2 shadow-sm">
                  {/* Top Info Row: #序号 · ID · 生态 · 上品 上架日期 | 状态徽章 */}
                  <div className="flex items-center justify-between w-full mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-black bg-[#CCFF00] px-1 rounded-[2px] text-[8px]">
                        #{String(product.listNo ?? 1).padStart(2, '0')}
                      </span>
                      <span className="font-medium text-gray-400 text-[10px] font-mono">{product.id || 'P017'}</span>
                      <span className="text-[8px] text-purple-600 font-bold">·{product.ecoTag || '生态'}</span>
                      <span className="text-[10px] text-gray-400">上品 {product.shelfDate || '24年01月15日'}</span>
                    </div>
                    {product.statusBadge && (
                      <div className="flex items-center gap-1">
                        <span className="bg-black text-[#CCFF00] px-1.5 py-0.5 rounded text-[8px] font-bold border border-[#CCFF00]/30 shadow-sm whitespace-nowrap">
                          {product.statusBadge}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Basic Card Content (Image + Info) */}
                  <div className="flex gap-2">
                    {/* Left: Image + 准入角标 + 资料徽章 + 4指标（总销/月销/分享/转化）*/}
                    <div className="w-32 shrink-0 flex flex-col gap-1">
                      <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 shadow-sm">
                        <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        {/* 准入评分角标 */}
                        <div className="absolute top-1 left-1 bg-black text-[#CCFF00] px-1 py-0.5 rounded-[3px] text-[8px] font-black shadow-sm leading-none z-10">
                          准入 {product.aiScore ?? 99}
                        </div>
                      </div>
                      {/* 资料完整度徽章 */}
                      <div className="bg-[#CCFF00] text-black px-1 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center justify-center gap-1 w-full text-center leading-tight border border-black/5">
                        资料 {product.completeness ?? 98}%
                      </div>
                      {/* 底部 4 指标：总销/月销/分享/转化 */}
                      <div className="grid grid-cols-2 gap-x-1 gap-y-1 pt-0.5">
                        {[
                          ['总销', (() => {
                            if (product.salesLabel) return product.salesLabel;
                            const s = product.sales ?? 15000;
                            return s > 10000 ? (s / 10000).toFixed(1) + 'w+' : String(s);
                          })()],
                          ['月销', String(product.monthlySales ?? Math.round(((product.sales ?? 15000) / 12)))],
                          ['分享', String(product.shareCount ?? Math.round(((product.sales ?? 15000) * 0.08)))],
                          ['转化', `${String(product.conversionRate ?? (((product.sales ?? 15000) % 50) / 10 + 2).toFixed(1)).replace(/%$/, '')}%`],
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
                          {product.name}
                        </h3>

                        {/* Supplier Info */}
                        {product.supplierAvatar && (
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <div className="flex items-center gap-1 pl-0.5 pr-1.5 py-0.5 rounded-full bg-gray-50 border border-gray-100 shrink-0">
                              <ImageWithFallback src={product.supplierAvatar || ''} className="w-3.5 h-3.5 rounded-full object-cover" alt="" />
                              <span className="text-[10px] font-bold text-gray-600 leading-none">{product.supplierWechat || '店长'}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[9px] text-gray-400 font-medium min-w-0">
                              <Building2 className="w-2.5 h-2.5 shrink-0" />
                              <span className="truncate">{product.supplier}</span>
                            </div>
                          </div>
                        )}

                        {(() => {
                          const p = product as any;
                          // Row1 产品类型图标（白底圆角+图标 + 单品/利润品）
                          const productTypeIconMap: Record<string, { icon: string; label: string; }> = {
                            'cross-border': { icon: '🌏', label: '跨境电商' },
                            'cross_border': { icon: '🌏', label: '跨境电商' },
                            'cps': { icon: '💰', label: 'CPS分销' },
                            'knowledge': { icon: '📚', label: '知识付费' },
                            'medicine': { icon: '💊', label: '药品保健' },
                            'normal': { icon: '📦', label: '普通商品' },
                            'physical': { icon: '📦', label: '普通商品' },
                            'local-life': { icon: '🏪', label: '本地生活' },
                            'local_service': { icon: '🏪', label: '本地生活' },
                            'business-service': { icon: '🏢', label: '企业服务' },
                            'enterprise': { icon: '🏢', label: '企业服务' },
                            'combo': { icon: '🎁', label: '组合商品' },
                            'virtual': { icon: '🎫', label: '虚拟权益' },
                          };
                          const typeInfo = productTypeIconMap[p.productType] || { icon: '📦', label: p.productType || '普通商品' };

                          // format/positioning 强制兜底（knowledge→单品+利润品）
                          const formatValueRaw = p.productFormat || p.productForm;
                          const formatValue = (() => {
                            if (p.productType === 'combo') return 'combo';
                            if (p.productType === 'knowledge' || ['medicine', 'normal', 'cross-border', 'cross_border', 'physical'].includes(p.productType)) return 'single';
                            return formatValueRaw;
                          })();
                          const formatLabel = productFormatLabelMap[formatValue] || formatValue;
                          const positioningValueRaw = p.productPositioning || p.positioning || p.positioningType;
                          const positioningValue = (() => {
                            if (p.productType === 'knowledge' || ['medicine', 'normal', 'cross-border', 'cross_border', 'physical'].includes(p.productType)) return 'profit';
                            return positioningValueRaw;
                          })();
                          const positioningLabel = productPositioningLabelMap[positioningValue] || positioningValue;

                          // Row2 供货方式彩色胶囊（批采+代收紫 / 一件代发蓝 / CPS粉 / +N）
                          const rawSupplyMethods: string[] = (Array.isArray(p.supplyMethods) && p.supplyMethods.length > 0
                            ? p.supplyMethods
                            : [p.supplyMethod].filter(Boolean)) as string[];
                          const visibleMethods = rawSupplyMethods.filter((m) => m !== '纯CPS').slice(0, 4);
                          const supplyMethodColorMap: Record<string, { border: string; bg: string; }> = {
                            '一件代发': { border: '#60A5FA', bg: '#F0F9FF' },
                            '批发': { border: '#34D399', bg: '#F0FDF4' },
                            '囤货批发': { border: '#34D399', bg: '#F0FDF4' },
                            '批发+官方代收单': { border: '#A78BFA', bg: '#FAF5FF' },
                            '批采+代收': { border: '#A78BFA', bg: '#FAF5FF' },
                            '代发+代收': { border: '#A78BFA', bg: '#FAF5FF' },
                            '独家授权': { border: '#FBBF24', bg: '#FFFBEB' },
                            'OEM贴牌': { border: '#FB923C', bg: '#FFF7ED' },
                            '海外直邮': { border: '#818CF8', bg: '#EEF2FF' },
                          };
                          const fallbackSupplyColors = [
                            { border: '#A78BFA', bg: '#FAF5FF' },
                            { border: '#FBBF24', bg: '#FFFBEB' },
                            { border: '#FB923C', bg: '#FFF7ED' },
                            { border: '#22D3EE', bg: '#ECFEFF' },
                          ];
                          const cpsDisplayFull: Record<string, string> = {
                            wechat_shop: '微信CPS', taobao_union: '淘宝CPS', jd_union: '京东CPS',
                            pdd_union: '拼多多CPS', douyin_union: '抖音CPS', kuaishou_union: '快手CPS',
                            xiaohongshu_union: '小红书CPS', meituan_union: '美团CPS',
                            suning_union: '苏宁CPS', vip_union: '唯品会CPS', dewu_union: '得物CPS',
                          };
                          const rawHasCps = rawSupplyMethods.some((m) => m.includes('CPS') || m.includes('联盟'));
                          const cpsDisplayTags: string[] = rawHasCps && Array.isArray(p.cpsChannels) && p.cpsChannels.length > 0
                            ? (p.cpsChannels as string[]).map((cid) => cpsDisplayFull[cid]).filter(Boolean)
                            : [];
                          const extraSupplyCount = Math.max(0, rawSupplyMethods.filter((m) => m !== '纯CPS').length - visibleMethods.length);

                          // Row3 收单渠道（knowledge 强制兜底星/考/私）
                          const channels: string[] = (() => {
                            if (p.productType === 'knowledge') return ['zhishixingqiu', 'kaosheng_miniapp', 'private_domain'];
                            if (Array.isArray(p.officialChannels) && p.officialChannels.length > 0) return p.officialChannels;
                            if (p.productType === 'cross-border' || p.productType === 'cross_border') return ['taobao', 'douyin', 'nutrition_miniapp'];
                            return [];
                          })();
                          const visibleChannels = channels.slice(0, 5);

                          return (
                            <div className="flex flex-col gap-0.5">
                              {/* Row 1: 产品类型(图标白底胶囊) + 单品/利润品 */}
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

                              {/* Row 2: 供货方式彩色胶囊 + CPS粉色标签 */}
                              <div className="flex items-center gap-1 flex-wrap">
                                {visibleMethods.map((method, i) => {
                                  const c = supplyMethodColorMap[method] || fallbackSupplyColors[i % fallbackSupplyColors.length];
                                  return (
                                    <span key={`sm-${method}-${i}`} className="px-1 py-0.5 rounded-[3px] font-bold leading-none text-[8px]"
                                      style={{ backgroundColor: c.bg, borderWidth: '1.5px', borderStyle: 'solid', borderColor: c.border, color: '#6B7280' }}>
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
                                    {cpsDisplayTags.slice(0, 6).map((name, i) => (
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

                              {/* Row 3: 收单渠道 w-4 h-4 小方块 */}
                              {channels.length > 0 && (
                                <div className="flex items-center gap-1 flex-wrap">
                                  {/* 无"收单渠道:"前缀 —— 与 ProductCard 主卡/QSD Row3 视觉对齐 */}
                                  <div className="flex items-center gap-0.5 flex-wrap">
                                    {visibleChannels.map((cid) => {
                                      const cfg = channelConfigMap[cid];
                                      if (!cfg) return null;
                                      return (
                                        <div key={cid}
                                          className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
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
                        {(() => {
                          const stockVal = product.stock ?? Math.round(((product.sales ?? 15000) * 0.15));
                          const presaleVal = product.presaleStock ?? product.presaleCount ?? Math.round(((product.sales ?? 15000) * 0.05));
                          return (
                            <>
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
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </div>

                  {/* ===== Price Section 4列对比 对齐ProductCard：进货价/代发价/CPS佣金/成交价 =====
                       · 标签一律：黄底(#CCFF00)黑字 + 黑边 + shadow-[1px_1px_0_black]
                       · 利润率徽章：黑底荧光绿%
                       · 成交价：items-end 右对齐；非激活列 opacity-55 · 激活列（默认激活：进货价·囤货）bg-[#CCFF00]/15 + border + scale */}
                  {(() => {
                    const bulkPrice = product.bulkPrice ?? product.sourceOriginalPrice;
                    const dropshipPrice = product.dropshipPrice;
                    const commissionVal = product.commission ?? 0;
                    const commRate = product.commissionRate;
                    const retailVal = product.retailPrice;
                    const bulkMargin = product.bulkMargin;
                    const dropshipMargin = product.dropshipMargin;
                    const priceCells: Array<{ key: string; active: boolean; label: string; price: number | undefined; margin?: number; align?: 'start' | 'center' | 'end' }> = [
                      { key: 'bulk', active: true, label: '进货价', price: bulkPrice, margin: bulkMargin, align: 'start' },
                      { key: 'drop', active: false, label: '代发价', price: dropshipPrice, margin: dropshipMargin, align: 'center' },
                      { key: 'cps', active: false, label: 'CPS佣金', price: commissionVal, margin: commRate, align: 'center' },
                      { key: 'retail', active: false, label: '成交价', price: retailVal, align: 'end' },
                    ].filter((c) => c.price != null && c.price !== 0 || c.key === 'retail' && c.price != null) as any;
                    const visibleCnt = priceCells.length || 1;
                    return (
                      <div className="mt-2 grid w-full items-end gap-1 border-t border-gray-100 pt-2 px-0.5"
                        style={{ gridTemplateColumns: `repeat(${visibleCnt}, minmax(0, 1fr))` }}>
                        {priceCells.map((cell) => {
                          const alignClass = cell.align === 'end' ? 'items-end' : cell.align === 'start' ? 'items-start' : 'items-center';
                          const active = cell.active;
                          return (
                            <div key={cell.key}
                              className={`flex min-w-0 flex-col ${alignClass} gap-0.5 rounded-xl p-1.5 transition-all ${
                                active ? 'bg-[#CCFF00]/15 border border-[#CCFF00] shadow-[0_0_0_2px_#CCFF00]/20 scale-[1.02]' : 'opacity-55 hover:opacity-90'
                              }`}>
                              <div className={`flex items-center gap-1 mb-0.5 ${cell.align === 'end' ? 'justify-end w-full' : ''}`}>
                                <span className="text-[9px] font-bold bg-[#CCFF00] px-1 py-0.5 rounded-[4px] text-black leading-none border border-black shadow-[1px_1px_0_black] whitespace-nowrap">
                                  {cell.label}
                                </span>
                                {cell.margin != null && (
                                  <span className="text-[7px] font-black bg-black text-[#CCFF00] px-1 py-0.5 rounded-[2px] leading-none">
                                    {cell.margin}%
                                  </span>
                                )}
                              </div>
                              <span className="font-black text-black leading-none font-mono text-[14px] tracking-tight">¥{cell.price}</span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>

                {/* SKU选择区域 */}
                <div className="cart-sku-panel rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm">
                  {/* 视图切换头部 */}
                  <div className="flex items-center justify-between p-3 border-b border-gray-100">
                    <span className="text-[13px] font-bold text-gray-950">选择规格</span>
                    <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
                      <button
                        onClick={() => setSkuViewMode('list')}
                        className={`flex h-8 w-9 items-center justify-center rounded-md transition-all ${
                          skuViewMode === 'list'
                            ? 'bg-black text-[#CCFF00] shadow-sm'
                            : 'text-gray-500 hover:bg-white'
                        }`}
                        title="列表"
                      >
                        <List className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setSkuViewMode('card')}
                        className={`flex h-8 w-9 items-center justify-center rounded-md transition-all ${
                          skuViewMode === 'card'
                            ? 'bg-black text-[#CCFF00] shadow-sm'
                            : 'text-gray-500 hover:bg-white'
                        }`}
                        title="卡片"
                      >
                        <ImageIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* 列表视图 */}
                  {skuViewMode === 'list' && (
                    <div className="p-3 space-y-2">
                      {/* 表头 */}
                      <div className="grid grid-cols-12 gap-2 px-2 pb-2 border-b border-gray-100 text-[10px] text-gray-400 font-bold">
                        <div className="col-span-4">规格</div>
                        <div className="col-span-2 text-center">库存</div>
                        <div className="col-span-2 text-right">单价</div>
                        <div className="col-span-2 text-center">数量</div>
                        <div className="col-span-2 text-right">小计</div>
                      </div>

                      {/* SKU列表行 */}
                      {mockSkus.map((sku, idx) => {
                        const skuKey = `${sku.color}-${sku.size}`;
                        const skuQty = skuQuantities[skuKey] || 0;
                        const subtotal = skuQty * sku.price;
                        const stockStatus = sku.stock > 1000 ? 'abundant' : sku.stock > 500 ? 'normal' : sku.stock > 100 ? 'low' : 'critical';
                        
                        return (
                          <div
                            key={idx}
                            className={`grid grid-cols-12 gap-2 p-2 rounded-lg border transition-all ${
                              skuQty > 0
                                ? 'border-[#CCFF00]/50 bg-[#CCFF00]/5'
                                : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                            }`}
                          >
                            {/* 规格 */}
                            <div className="col-span-4 flex items-center gap-2">
                              <div
                                className="w-8 h-8 rounded border border-white/30 flex-shrink-0"
                                style={{ backgroundColor: sku.colorCode }}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="text-[11px] text-white font-bold truncate">{sku.color}</div>
                                <div className="text-[10px] text-gray-400">{sku.size}</div>
                              </div>
                            </div>

                            {/* 库存 */}
                            <div className="col-span-2 flex items-center justify-center">
                              <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                                stockStatus === 'abundant'
                                  ? 'bg-green-500/20 text-green-400'
                                  : stockStatus === 'normal'
                                  ? 'bg-blue-500/20 text-blue-400'
                                  : stockStatus === 'low'
                                  ? 'bg-orange-500/20 text-orange-400'
                                  : 'bg-red-500/20 text-red-400'
                              }`}>
                                {sku.stock}
                              </span>
                            </div>

                            {/* 单价 */}
                            <div className="col-span-2 flex items-center justify-end">
                              <span className="text-[12px] text-[#CCFF00] font-black">¥{sku.price}</span>
                            </div>

                            {/* 数量选择器 */}
                            <div className="col-span-2 flex items-center justify-center gap-1">
                              <button
                                onClick={() => {
                                  setSkuQuantities({
                                    ...skuQuantities,
                                    [skuKey]: Math.max(0, skuQty - 1)
                                  });
                                }}
                                className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-gray-900 text-sm font-bold hover:bg-gray-200 active:scale-95 transition-all"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                value={skuQty}
                                onChange={(e) => {
                                  setSkuQuantities({
                                    ...skuQuantities,
                                    [skuKey]: Math.max(0, parseInt(e.target.value) || 0)
                                  });
                                }}
                                className="w-12 h-6 px-1 bg-white border border-gray-200 rounded text-center text-[11px] font-bold text-gray-950 focus:border-[#99c900] focus:outline-none"
                              />
                              <button
                                onClick={() => {
                                  setSkuQuantities({
                                    ...skuQuantities,
                                    [skuKey]: skuQty + 1
                                  });
                                }}
                                className="w-6 h-6 bg-black rounded flex items-center justify-center text-[#CCFF00] text-sm font-bold hover:bg-gray-800 active:scale-95 transition-all"
                              >
                                +
                              </button>
                            </div>

                            {/* 小计 */}
                            <div className="col-span-2 flex items-center justify-end">
                              <span className="text-[12px] font-bold text-white">
                                {subtotal > 0 ? `¥${subtotal.toLocaleString()}` : '-'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 卡片视图 */}
                  {skuViewMode === 'card' && (
                    <div className="p-3 grid grid-cols-2 gap-2">
                      {mockSkus.map((sku, idx) => {
                        const skuKey = `${sku.color}-${sku.size}`;
                        const skuQty = skuQuantities[skuKey] || 0;
                        
                        return (
                          <div
                            key={idx}
                            className={`border rounded-xl p-3 transition-all ${
                              skuQty > 0
                                ? 'border-[#CCFF00]/50 bg-[#CCFF00]/5'
                                : 'border-white/10 bg-white/5'
                            }`}
                          >
                            <div
                              className="w-full h-24 rounded-lg mb-2 border border-white/30"
                              style={{ backgroundColor: sku.colorCode }}
                            />
                            <div className="text-[12px] font-bold text-white mb-1">{sku.color}</div>
                            <div className="text-[10px] text-gray-400 mb-2">{sku.size}</div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[13px] font-black text-[#CCFF00]">¥{sku.price}</span>
                              <span className="text-[10px] text-gray-400">库存 {sku.stock}</span>
                            </div>
                            <div className="flex items-center justify-between gap-1">
                              <button
                                onClick={() => {
                                  setSkuQuantities({
                                    ...skuQuantities,
                                    [skuKey]: Math.max(0, skuQty - 1)
                                  });
                                }}
                                className="w-7 h-7 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20 active:scale-95 transition-all"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="flex-1 text-center text-[13px] font-bold text-white">{skuQty}</span>
                              <button
                                onClick={() => {
                                  setSkuQuantities({
                                    ...skuQuantities,
                                    [skuKey]: skuQty + 1
                                  });
                                }}
                                className="w-7 h-7 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20 active:scale-95 transition-all"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 矩阵视图 */}
                  {skuViewMode === 'matrix' && (
                    <div className="p-3 space-y-3">
                      {/* 颜色维度 */}
                      {['科技蓝', '霓虹紫', '黑客黑', '赛博红'].map(color => {
                        const colorSkus = mockSkus.filter(s => s.color === color);
                        if (colorSkus.length === 0) return null;
                        
                        return (
                          <div key={color} className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-4 h-4 rounded border border-white/30"
                                style={{ backgroundColor: colorSkus[0].colorCode }}
                              />
                              <span className="text-[12px] font-bold text-white">{color}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              {colorSkus.map((sku, idx) => {
                                const skuKey = `${sku.color}-${sku.size}`;
                                const skuQty = skuQuantities[skuKey] || 0;
                                
                                return (
                                  <button
                                    key={idx}
                                    onClick={() => {
                                      setSkuQuantities({
                                        ...skuQuantities,
                                        [skuKey]: skuQty + 1
                                      });
                                    }}
                                    className={`p-2 rounded-lg border transition-all text-left ${
                                      skuQty > 0
                                        ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                                    }`}
                                  >
                                    <div className="text-[11px] text-white font-bold">{sku.size}</div>
                                    <div className="text-[10px] text-gray-400">¥{sku.price}</div>
                                    {skuQty > 0 && (
                                      <div className="text-[10px] text-[#CCFF00] font-bold mt-1">
                                        ×{skuQty}
                                      </div>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 快捷视图 */}
                  {skuViewMode === 'quick' && (
                    <div className="p-3 space-y-2">
                      {mockSkus.map((sku, idx) => {
                        const skuKey = `${sku.color}-${sku.size}`;
                        const skuQty = skuQuantities[skuKey] || 0;
                        
                        return (
                          <div
                            key={idx}
                            className={`flex items-center justify-between p-2 rounded-lg border transition-all ${
                              skuQty > 0
                                ? 'border-[#CCFF00]/50 bg-[#CCFF00]/5'
                                : 'border-white/10 bg-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-2 flex-1">
                              <div
                                className="w-6 h-6 rounded border border-white/30"
                                style={{ backgroundColor: sku.colorCode }}
                              />
                              <span className="text-[12px] text-white font-bold">{sku.color} - {sku.size}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-[12px] text-[#CCFF00] font-black">¥{sku.price}</span>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => {
                                    setSkuQuantities({
                                      ...skuQuantities,
                                      [skuKey]: Math.max(0, skuQty - 1)
                                    });
                                  }}
                                  className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20 active:scale-95 transition-all"
                                >
                                  -
                                </button>
                                <span className="w-8 text-center text-[12px] font-bold text-white">{skuQty}</span>
                                <button
                                  onClick={() => {
                                    setSkuQuantities({
                                      ...skuQuantities,
                                      [skuKey]: skuQty + 1
                                    });
                                  }}
                                  className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20 active:scale-95 transition-all"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* 数据分析视图 */}
                  {skuViewMode === 'analytics' && (
                    <div className="p-3 space-y-2">
                      {mockSkus.map((sku, idx) => {
                        const skuKey = `${sku.color}-${sku.size}`;
                        const skuQty = skuQuantities[skuKey] || 0;
                        const stockPercentage = Math.min(100, (sku.stock / 2100) * 100);
                        
                        return (
                          <div
                            key={idx}
                            className={`p-3 rounded-lg border transition-all ${
                              skuQty > 0
                                ? 'border-[#CCFF00]/50 bg-[#CCFF00]/5'
                                : 'border-white/10 bg-white/5'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-6 h-6 rounded border border-white/30"
                                  style={{ backgroundColor: sku.colorCode }}
                                />
                                <span className="text-[12px] text-white font-bold">{sku.color} - {sku.size}</span>
                              </div>
                              <span className="text-[13px] text-[#CCFF00] font-black">¥{sku.price}</span>
                            </div>
                            <div className="space-y-1 mb-2">
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="text-gray-400">库存水平</span>
                                <span className="text-white font-bold">{sku.stock} 件</span>
                              </div>
                              <div className="h-1.5 bg-black rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-green-500 to-[#CCFF00] transition-all"
                                  style={{ width: `${stockPercentage}%` }}
                                />
                              </div>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => {
                                    setSkuQuantities({
                                      ...skuQuantities,
                                      [skuKey]: Math.max(0, skuQty - 1)
                                    });
                                  }}
                                  className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20 active:scale-95 transition-all"
                                >
                                  -
                                </button>
                                <span className="w-10 text-center text-[12px] font-bold text-white">{skuQty}</span>
                                <button
                                  onClick={() => {
                                    setSkuQuantities({
                                      ...skuQuantities,
                                      [skuKey]: skuQty + 1
                                    });
                                  }}
                                  className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-white hover:bg-white/20 active:scale-95 transition-all"
                                >
                                  +
                                </button>
                              </div>
                              {skuQty > 0 && (
                                <span className="text-[11px] text-white">
                                  小计 <span className="font-bold text-[#CCFF00]">¥{(skuQty * sku.price).toLocaleString()}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 已选统计 */}
                {totalSkuQuantity > 0 && (
                  <div className="bg-[#f7ffe1] border border-[#d8f38a] rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-[#5f8500]" />
                        <span className="text-[13px] text-gray-950">已选 <span className="font-bold text-[#5f8500]">{totalSkuQuantity}</span> 件</span>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-gray-400">总计</div>
                        <div className="text-[18px] font-black text-gray-950">¥{totalAmount.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 底部按钮 */}
            <div className="border-t border-gray-200 bg-white px-5 py-3 flex items-center gap-3">
              {/* 左侧：已选商品数量图标 */}
              <div className="relative flex-shrink-0">
                <div className="flex items-center justify-center">
                  <ClipboardList className="w-6 h-6 text-gray-950" />
                </div>
                {/* 数量角标 */}
                <div className="absolute -top-1.5 -right-1.5 bg-[#CCFF00] text-black text-[11px] font-black px-2 py-0.5 rounded-full shadow-sm min-w-[22px] text-center border-2 border-white">
                  {totalSkuQuantity}
                </div>
              </div>
              
              {/* 中间：价格信息 + 明细按钮 */}
              <div className="flex-1 min-w-0 flex items-center gap-2">
                {/* 价格摘要 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-[11px] text-gray-500">商品总计</span>
                    <span className="text-gray-950 text-base font-bold font-mono">¥{totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[11px] text-gray-500">运费</span>
                    <span className="text-emerald-600 text-sm font-bold">免运费</span>
                  </div>
                </div>
                
                {/* 明细按钮 */}
                <button
                  onClick={() => setShowDetailDialog(true)}
                  className="px-2 py-2.5 hover:opacity-80 transition-all active:scale-95 flex items-center gap-1"
                >
                  <span className="text-xs text-gray-950 font-bold">明细</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-950" />
                </button>
              </div>
              
              {/* 右侧：加入购物车按钮 */}
              <button
                onClick={handleAddToCart}
                disabled={adding || totalSkuQuantity === 0}
                className="px-6 py-3.5 bg-black text-[#CCFF00] rounded-lg text-sm font-black hover:bg-gray-900 active:scale-95 transition-all flex flex-col items-center justify-center gap-0.5 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {adding ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs">添加中...</span>
                  </>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <ShoppingCart className="w-4 h-4 fill-current" />
                    <span>加入购物车</span>
                  </div>
                )}
              </button>
            </div>
          </motion.div>
          
          {/* 购物车明细对话框 */}
          <CartDetailDialog
            open={showDetailDialog}
            onClose={() => setShowDetailDialog(false)}
            product={product}
            skuItems={Object.entries(skuQuantities)
              .filter(([_, qty]) => qty > 0)
              .map(([key, qty]) => {
                const [color, size] = key.split('-');
                const sku = mockSkus.find(s => s.color === color && s.size === size);
                return {
                  color,
                  size,
                  colorCode: sku?.colorCode || '#000',
                  price: sku?.price || 0,
                  quantity: qty
                };
              })
            }
            shippingFee={0}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
