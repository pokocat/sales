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
    sourceOriginalPrice: number;
    type: 'physical' | 'virtual' | 'knowledge';
    sku?: string;
    supplierAvatar?: string;
    supplierWechat?: string;
    supplier?: string;
    sourceMode?: 'self' | 'dropship';
    productCategory?: string;
    productType?: string;
    category?: string;
    orderChannel?: string;
    tags?: string[];
    inStock?: number;
    outStock?: number;
    supplyMethods?: string[];
    cpsChannels?: string[];
    officialChannels?: string[];
    marketStock?: number;
    presaleCount?: number;
  };
}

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
                {/* 商品信息卡片 */}
                <div className="cart-product-summary rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  {/* Product Image + Title */}
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
                      <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[15px] font-bold text-gray-950 mb-1 line-clamp-2">{product.name}</h4>
                      
                      {/* SKU - 货号 */}
                      {product.sku && (
                        <p className="text-[9px] text-gray-400 mb-1 font-mono">货号: {product.sku}</p>
                      )}
                      
                      <div className="flex flex-col gap-1">
                        {/* Supplier Info */}
                        {product.supplierAvatar && (
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <div className="flex items-center gap-1 pl-0.5 pr-1.5 py-0.5 rounded-full bg-white/10 border border-white/20 shrink-0">
                              <ImageWithFallback src={product.supplierAvatar || ''} className="w-3.5 h-3.5 rounded-full object-cover" alt="" />
                              <span className="text-[10px] font-bold text-white leading-none">{product.supplierWechat || '店长'}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[9px] text-gray-400 font-medium min-w-0">
                              <Building2 className="w-2.5 h-2.5 shrink-0" />
                              <span className="truncate">{product.supplier}</span>
                            </div>
                          </div>
                        )}

                        {/* Tags Row 1: Source Mode, Product Category, Product Type */}
                        <div className="flex flex-wrap gap-1 items-center">
                          {/* Source Mode - 白底灰字筛选器风格 */}
                          {product.sourceMode && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                              {product.sourceMode === 'self' ? '自营囤货' : '一件代发'}
                            </span>
                          )}
                          
                          {/* Product Type Label - 7种动态配色 */}
                          {product.productCategory && (
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                              product.productCategory === '新品' 
                                ? 'bg-[#CCFF00] text-black'
                                : product.productCategory === '爆款'
                                ? 'bg-red-500 text-white'
                                : product.productCategory === '畅销'
                                ? 'bg-orange-500 text-white'
                                : product.productCategory === '促销'
                                ? 'bg-purple-500 text-white'
                                : product.productCategory === '清仓'
                                ? 'bg-blue-500 text-white'
                                : product.productCategory === '预售'
                                ? 'bg-pink-500 text-white'
                                : 'bg-gray-500 text-white'
                            }`}>
                              {product.productCategory}
                            </span>
                          )}
                          
                          {/* Product Type (legacy) - 产品类型配色 */}
                          {!product.productCategory && (() => {
                            // 产品类型 - 统一白底灰字风格
                            const productTypes = [
                              { id: 'all', name: '全部' },
                              { id: 'cross-border', name: '🌏 跨境电商' },
                              { id: 'cps', name: '💰 CPS分销' },
                              { id: 'knowledge', name: '📚 知识付费' },
                              { id: 'medicine', name: '💊 药品保健' },
                              { id: 'normal', name: '📦 普通商品' },
                              { id: 'local-life', name: '🏪 本地生活' },
                              { id: 'business-service', name: '🏢 企业服务' },
                            ];

                            return (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                                {productTypes.find(t => t.id === product.productType)?.name || product.category}
                              </span>
                            );
                          })()}
                          
                          {/* Order Channel - 白底灰字筛选器风格 */}
                          {product.orderChannel && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-white text-gray-600 leading-none border border-gray-200">
                              {product.orderChannel}
                            </span>
                          )}
                          
                          {/* Legacy tags */}
                          {product.tags && product.tags.slice(0, 2).map((tag: string) => (
                            <span key={tag} className="text-[10px] px-1 py-0.5 rounded-[2px] font-medium border border-gray-100 bg-white text-gray-500 leading-none">
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        {/* Tags Row 2: Stock Status */}
                        <div className="flex items-center gap-1 flex-wrap">
                          {/* In Stock */}
                          {product.inStock !== undefined && product.inStock > 0 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-green-500/20 text-green-600 leading-none">
                              ↑入 {product.inStock}
                            </span>
                          )}
                          {/* Out Stock */}
                          {product.outStock !== undefined && product.outStock > 0 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-blue-500/20 text-blue-600 leading-none">
                              ↓出 {product.outStock}
                            </span>
                          )}
                          
                          {/* Legacy supply methods - 显示所有进货形式（过滤掉"纯CPS"） */}
                          {product.supplyMethods && product.supplyMethods
                            .filter((method: string) => method !== '纯CPS')
                            .slice(0, 4)
                            .map((method: string) => (
                              <span key={method} className="text-[8px] px-1 py-0.5 rounded-[2px] font-medium bg-black text-[#CCFF00] leading-none border border-[#CCFF00]/30">
                                {method}
                              </span>
                            ))}
                          
                          {/* CPS 平台渠道 - 显示CPS标签（微信CPS、淘宝CPS等）- 使用和进货形式一致的颜色 */}
                          {product.cpsChannels && product.cpsChannels.length > 0 && (
                            <>
                              {product.cpsChannels.slice(0, 6).map((cpsId: string) => {
                                // CPS平台配置 - 显示完整CPS名称
                                const cpsConfig: Record<string, { displayName: string; fullName: string }> = {
                                  'wechat_shop': { displayName: '微信CPS', fullName: '微信小店CPS' },
                                  'taobao_union': { displayName: '淘宝CPS', fullName: '淘宝联盟CPS' },
                                  'jd_union': { displayName: '京东CPS', fullName: '京东联盟CPS' },
                                  'pdd_union': { displayName: '拼多多CPS', fullName: '拼多多联盟CPS' },
                                  'douyin_union': { displayName: '抖音CPS', fullName: '抖音精选联盟CPS' },
                                  'kuaishou_union': { displayName: '快手CPS', fullName: '快手联盟CPS' },
                                  'xiaohongshu_union': { displayName: '小红书CPS', fullName: '小红书联盟CPS' },
                                  'meituan_union': { displayName: '美团CPS', fullName: '美团联盟CPS' },
                                  'suning_union': { displayName: '苏宁CPS', fullName: '苏宁联盟CPS' },
                                  'vip_union': { displayName: '唯品会CPS', fullName: '唯品会联盟CPS' },
                                  'dewu_union': { displayName: '得物CPS', fullName: '得物联盟CPS' },
                                };
                                const cps = cpsConfig[cpsId];
                                if (!cps) return null;
                                
                                return (
                                  <span 
                                    key={cpsId} 
                                    className="text-[8px] px-1 py-0.5 rounded-[2px] font-medium bg-black text-[#CCFF00] leading-none border border-[#CCFF00]/30"
                                    title={cps.fullName}
                                  >
                                    {cps.displayName}
                                  </span>
                                );
                              })}
                              {product.cpsChannels.length > 6 && (
                                <span className="text-[8px] px-1 py-0.5 rounded-[2px] font-medium bg-gray-400 text-white leading-none">
                                  +{product.cpsChannels.length - 6}
                                </span>
                              )}
                            </>
                          )}
                          
                        </div>
                        
                        {/* 官方收单渠道Logo - 独立一行 */}
                        {product.officialChannels && product.officialChannels.length > 0 && (
                          <div className="flex items-center gap-1 flex-wrap">
                            <span className="text-[8px] text-gray-400 font-medium shrink-0">收单渠道:</span>
                            <div className="flex items-center gap-0.5 flex-wrap">
                              {product.officialChannels.slice(0, 5).map((channelId: string) => {
                                const channelConfig: Record<string, { name: string; brandColor: string; shortName: string }> = {
                                  'wechat_video': { name: '视频号', brandColor: '#07C160', shortName: '视' },
                                  'douyin': { name: '抖音小店', brandColor: '#000000', shortName: '抖' },
                                  'pinduoduo': { name: '拼多多', brandColor: '#E02E24', shortName: '拼' },
                                  'taobao': { name: '淘宝', brandColor: '#FF6A00', shortName: '淘' },
                                  'xiaohongshu': { name: '小红书', brandColor: '#FF2442', shortName: '红' },
                                  'platform_miniapp': { name: '平台小程序', brandColor: '#CCFF00', shortName: '平' },
                                  'amazon': { name: '亚马逊', brandColor: '#FF9900', shortName: 'A' },
                                  'aliexpress': { name: '速卖通', brandColor: '#E62E04', shortName: '速' },
                                  'ebay': { name: 'eBay', brandColor: '#E53238', shortName: 'E' },
                                  'shopee': { name: '虾皮', brandColor: '#EE4D2D', shortName: '虾' },
                                  'lazada': { name: 'Lazada', brandColor: '#0F156D', shortName: 'L' },
                                  'wish': { name: 'Wish', brandColor: '#2FB7EC', shortName: 'W' },
                                  'independent': { name: '独立站', brandColor: '#6366F1', shortName: '独' },
                                  'temu': { name: 'Temu', brandColor: '#FF6E14', shortName: 'T' },
                                };
                                const channel = channelConfig[channelId];
                                if (!channel) return null;
                                
                                return (
                                  <div
                                    key={channelId}
                                    className="flex items-center justify-center w-4 h-4 rounded-sm text-white text-[9px] font-bold leading-none"
                                    style={{ backgroundColor: channel.brandColor }}
                                    title={channel.name}
                                  >
                                    {channel.shortName}
                                  </div>
                                );
                              })}
                              {product.officialChannels.length > 5 && (
                                <div className="flex items-center justify-center w-4 h-4 rounded-sm bg-gray-300 text-gray-600 text-[8px] font-bold leading-none">
                                  +{product.officialChannels.length - 5}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                        
                        {/* Market Stock Alert - 选品中心数据 */}
                        {(product.marketStock !== undefined || product.presaleCount !== undefined) && (
                          <>
                            <div className="flex items-center justify-between text-[9px] bg-red-50 border border-red-200 rounded px-1.5 py-1 mt-0.5">
                              <span className="text-gray-600 font-medium">选品中心</span>
                              <div className="flex items-center gap-1.5">
                                {product.marketStock !== undefined && (
                                  <span className="text-gray-700">
                                    现货 <span className="font-bold text-black">{product.marketStock}</span>
                                  </span>
                                )}
                                {product.presaleCount !== undefined && product.presaleCount > 0 && (
                                  <span className="text-red-600">
                                    预售 <span className="font-bold">{product.presaleCount}</span>
                                  </span>
                                )}
                              </div>
                            </div>
                            {product.presaleCount !== undefined && product.presaleCount > 0 && (
                              <p className="text-[8px] text-red-600 font-bold flex items-center gap-0.5">
                                ⚠️ 已有 {product.presaleCount} 人预售，建议尽快备货
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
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
