import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Share2, Heart, Star, TrendingUp, 
  ShieldCheck, Package, Clock, Copy, ChevronRight, 
  Zap, ShoppingBag, Store, AlertCircle, CheckCircle,
  Download, BarChart3, MessageSquare, DollarSign, 
  Layers, Tag, Target, Plus, Minus, ShoppingCart,
  Sparkles, Globe, Truck, Calculator, ChevronLeft,
  ThumbsUp, Users, Award, Shield
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { getPlatformLogoStyle, SPRITE_CONFIG } from '../../config/platformLogos';

interface CrossBorderProductDetailProps {
  productId: string | null;
  productData?: any;
  onBack: () => void;
}

export function MiniCrossBorderProductDetail({ productId, productData, onBack }: CrossBorderProductDetailProps) {
  const [activeTab, setActiveTab] = useState('detail');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSpec, setSelectedSpec] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [purchaseMode, setPurchaseMode] = useState<'stock' | 'cps'>('stock'); // 囤货 or CPS
  const [isFavorited, setIsFavorited] = useState(false);
  
  // Mock 跨境电商产品数据
  const product = productData || {
    id: productId || 'CB001',
    name: '澳洲进口保健品 Swisse 葡萄籽精华胶囊',
    subtitle: '抗氧化 | 美白淡斑 | 180粒/瓶',
    productType: 'cross-border',
    images: [
      'https://images.unsplash.com/photo-1596177583101-26b7dada4f5c?w=800&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80',
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80'
    ],
    // 跨境电商专属价格体系
    pricing: {
      cost: 100,           // 进货价 (囤货批发模式)
      dropshipPrice: 130,  // 一件代发价格（成本+30%）
      cpsCommission: 45,   // CPS佣金（比一件代发利润低35%）
      cpsRate: 22,         // CPS佣金率 22%
      retail: 200,         // 成交价
      extraProfit: 25      // 囤货多赚（100-45=55 vs 70）
    },
    specs: [
      { id: 'spec1', name: '180粒/瓶 标准装', stock: 500 },
      { id: 'spec2', name: '360粒/瓶 超值装', stock: 300 }
    ],
    stats: {
      sales: '5.6w+',
      rating: 4.9,
      reviewCount: 1256,
      aiScore: 94
    },
    supplier: {
      name: '澳洲直采供应链',
      avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80',
      level: '跨境KA商家',
      score: 4.9
    },
    channels: ['天猫国际', '抖音跨境', '京东国际', '平台会员'],
    tags: ['正品保障', '海关监管', '原产地直采', '保税仓发货'],
    supplyMethods: ['海外直邮', '预采购', '独家授权'], // 支持的进货形式
    cpsChannels: ['wechat_shop', 'taobao_union', 'jd_union', 'douyin_union'], // 支持的CPS平台
    aiAnalysis: {
      reason: '跨境保健品类目近期搜索量环比上涨450%，该产品为澳洲原装进口，具备海关监管码，建议作为女性健康类目引流爆品。囤货模式相比CPS每件多赚¥20，月销500件预计多赚¥10,000。'
    }
  };

  // 计算器状态
  const [calcQuantity, setCalcQuantity] = useState(100);
  const calcStockProfit = ((product.pricing?.retail || 0) - (product.pricing?.cost || 0)) * calcQuantity;
  const calcCPSProfit = (product.pricing?.cpsCommission || 0) * calcQuantity;
  const calcExtraProfit = calcStockProfit - calcCPSProfit;

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-20 -right-20 w-80 h-80 bg-[#CCFF00] rounded-full blur-[120px] opacity-5"></div>
        <div className="absolute bottom-20 -left-20 w-80 h-80 bg-purple-500 rounded-full blur-[120px] opacity-5"></div>
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 w-full z-20 px-4 pt-14 pb-2 flex justify-between items-center pointer-events-none">
        <button 
          onClick={onBack} 
          className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-[#CCFF00] pointer-events-auto active:scale-95 transition-all border border-[#CCFF00]/30 shadow-[0_0_12px_rgba(204,255,0,0.3)]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2 pointer-events-auto">
          <button className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-[#CCFF00] active:scale-95 transition-all border border-[#CCFF00]/30">
            <Share2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setIsFavorited(!isFavorited)}
            className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center active:scale-95 transition-all border ${
              isFavorited 
                ? 'bg-[#CCFF00] border-[#CCFF00] text-black' 
                : 'bg-black/60 border-[#CCFF00]/30 text-[#CCFF00]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-32 no-scrollbar relative z-10">
        {/* Product Image Carousel */}
        <div className="relative h-[380px] bg-black/40 backdrop-blur-sm border-b border-[#CCFF00]/20">
          <ImageWithFallback 
            src={product.images[currentImageIndex]} 
            className="w-full h-full object-cover opacity-95" 
            alt={product.name}
          />
          
          {/* AI评分角标 */}
          <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-[#CCFF00] px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-[0_0_16px_rgba(204,255,0,0.4)] border border-[#CCFF00]/30">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-black">AI严选 {product.stats?.aiScore || 90}</span>
          </div>

          {/* 跨境标识 */}
          <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-lg border border-white/20">
            <Globe className="w-3.5 h-3.5" />
            <span className="text-xs font-black">跨境电商</span>
          </div>

          {/* 图片指示器 */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`h-1 rounded-full transition-all ${
                  index === currentImageIndex 
                    ? 'w-6 bg-[#CCFF00] shadow-[0_0_8px_rgba(204,255,0,0.6)]' 
                    : 'w-1 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 主内容区 */}
        <div className="bg-gradient-to-b from-black/60 to-black/80 backdrop-blur-sm -mt-4 rounded-t-[24px] relative z-10 p-5 shadow-xl border-t border-[#CCFF00]/20">
          
          {/* 产品标题区 */}
          <div className="mb-5">
            <h1 className="text-xl font-black text-white leading-tight mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              {product.name}
            </h1>
            <p className="text-sm text-gray-400 mb-3">{product.subtitle}</p>
            
            {/* 标签行 */}
            <div className="flex flex-col gap-2">
              {/* 商品标签 */}
              <div className="flex flex-wrap gap-1.5 items-center">
                {(product.tags || ['正品保障', '海关监管', '原产地直采']).map((tag: string) => (
                  <span key={tag} className="text-[10px] px-2 py-1 rounded-full font-bold bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 leading-none">
                    {tag}
                  </span>
                ))}
              </div>

              {/* 供货方式和CPS平台标签 */}
              <div className="flex flex-wrap gap-1.5 items-center">
                {/* 主要供货方式 */}
                <span className="text-[10px] px-2 py-1 rounded-md font-bold bg-black text-[#CCFF00] flex items-center gap-1 leading-none border border-[#CCFF00]/30 shadow-sm">
                  <Package className="w-2.5 h-2.5" />
                  {product.supplyMethods?.[0] || '海外直邮'}
                </span>

                {/* 其他供货方式 */}
                {product.supplyMethods && product.supplyMethods.slice(1, 3).map((method: string, index: number) => {
                  const colorConfig = [
                    { border: '#A78BFA', bg: '#2D1B4E' }, // 紫色
                    { border: '#FBBF24', bg: '#3D2F1F' }, // 黄色
                  ];
                  const colors = colorConfig[index % colorConfig.length];
                  
                  return (
                    <span 
                      key={method} 
                      className="px-2 py-1 rounded-md font-bold leading-none text-[9px]"
                      style={{ 
                        backgroundColor: colors.bg,
                        borderWidth: '1.5px',
                        borderStyle: 'solid',
                        borderColor: colors.border,
                        color: '#9CA3AF'
                      }}
                    >
                      {method}
                    </span>
                  );
                })}

                {/* CPS平台渠道标签 - 使用粉色系 */}
                {product.cpsChannels && product.cpsChannels.length > 0 && (
                  <>
                    {product.cpsChannels.slice(0, 3).map((cpsId: string) => {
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
                          className="text-[9px] px-2 py-1 rounded-md font-bold leading-none"
                          style={{ 
                            backgroundColor: '#3D1F3D',
                            borderWidth: '1.5px',
                            borderStyle: 'solid',
                            borderColor: '#F472B6',
                            color: '#F9A8D4'
                          }}
                          title={cps.fullName}
                        >
                          {cps.displayName}
                        </span>
                      );
                    })}
                    {product.cpsChannels.length > 3 && (
                      <span 
                        className="text-[9px] px-2 py-1 rounded-md font-bold leading-none"
                        style={{ 
                          backgroundColor: '#1F2937',
                          borderWidth: '1.5px',
                          borderStyle: 'solid',
                          borderColor: '#4B5563',
                          color: '#9CA3AF'
                        }}
                      >
                        +{product.cpsChannels.length - 3}
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* 分隔线 */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#CCFF00]/30 to-transparent mb-5" />

          {/* 价格对比区 - 核心亮点 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Calculator className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-sm font-bold text-white">双模式价格对比</span>
              <span className="text-xs text-gray-500">（让你看清囤货优势）</span>
            </div>

            {/* 价格对比卡片 */}
            <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-[#CCFF00]/20 shadow-xl">
              <div className="flex items-end justify-between gap-2">
                {/* 左：囤货批发进货价 - 条件渲染 */}
                {product.pricing?.cost != null && (
                  <div className="flex flex-col items-start gap-1 flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold bg-[#CCFF00] px-2 py-1 rounded-md text-black leading-none border border-black shadow-[2px_2px_0_black]">
                        进货价
                      </span>
                      {product.pricing?.extraProfit != null && product.pricing.extraProfit > 0 && (
                        <span className="text-[8px] font-black bg-gradient-to-r from-red-500 to-rose-600 text-white px-1.5 py-1 rounded leading-none">
                          多赚¥{product.pricing.extraProfit}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline leading-none">
                      <span className="text-sm font-bold text-[#CCFF00]">¥</span>
                      <span className="text-3xl font-black font-mono tracking-tighter text-[#CCFF00] drop-shadow-[0_0_12px_rgba(204,255,0,0.6)]">
                        {product.pricing.cost}
                      </span>
                    </div>
                  </div>
                )}
                
                {/* 中左：一件代发价格 - 条件渲染 */}
                {product.pricing?.dropshipPrice != null && (
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold bg-[#CCFF00] px-2 py-1 rounded-md text-black leading-none border border-black shadow-[2px_2px_0_black]">
                        一件代发
                      </span>
                    </div>
                    <div className="flex items-baseline leading-none">
                      <span className="text-sm font-bold text-gray-400">¥</span>
                      <span className="text-2xl font-black font-mono tracking-tight text-white">
                        {product.pricing.dropshipPrice}
                      </span>
                    </div>
                  </div>
                )}

                {/* 中右：CPS模式 - 条件渲染 */}
                {product.pricing?.cpsCommission != null && product.pricing.cpsCommission > 0 && (
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold bg-[#CCFF00] px-2 py-1 rounded-md text-black leading-none border border-black shadow-[2px_2px_0_black]">
                        CPS佣金
                      </span>
                      {product.pricing?.cpsRate != null && (
                        <span className="text-[8px] font-black bg-black text-[#CCFF00] px-1.5 py-1 rounded leading-none border border-[#CCFF00]/30">
                          {product.pricing.cpsRate}%
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline leading-none">
                      <span className="text-sm font-bold text-gray-400">¥</span>
                      <span className="text-2xl font-black font-mono tracking-tight text-white">
                        {product.pricing.cpsCommission}
                      </span>
                    </div>
                  </div>
                )}

                {/* 右：成交价 */}
                {product.pricing?.retail != null && (
                  <div className="flex flex-col items-end gap-1 flex-1">
                    <span className="text-[11px] text-gray-400 leading-none mb-1 mt-2 font-bold">成交价</span>
                    <div className="flex items-baseline leading-none">
                      <span className="text-sm font-bold text-gray-400">¥</span>
                      <span className="text-2xl font-black font-mono tracking-tight text-gray-300">
                        {product.pricing.retail}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 利润计算器 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-sm font-bold text-white">利润计算器</span>
              <span className="text-xs text-gray-500">（算一算囤货收益）</span>
            </div>

            <div className="bg-gradient-to-br from-black/60 to-black/80 backdrop-blur-sm rounded-xl p-4 border border-[#CCFF00]/30 shadow-xl">
              {/* 数量调节 */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-300 font-medium">预计销量</span>
                <div className="flex items-center gap-3 bg-black/40 rounded-lg p-1.5 border border-[#CCFF00]/20">
                  <button
                    onClick={() => setCalcQuantity(Math.max(1, calcQuantity - 10))}
                    className="w-7 h-7 bg-white/10 rounded flex items-center justify-center text-[#CCFF00] hover:bg-white/20 active:scale-95 transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-16 text-center text-lg font-black text-[#CCFF00] font-mono">
                    {calcQuantity}
                  </span>
                  <button
                    onClick={() => setCalcQuantity(calcQuantity + 10)}
                    className="w-7 h-7 bg-white/10 rounded flex items-center justify-center text-[#CCFF00] hover:bg-white/20 active:scale-95 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 对比结果 */}
              <div className="space-y-2">
                {/* 囤货收益 */}
                <div className="flex items-center justify-between bg-[#CCFF00]/10 rounded-lg p-3 border border-[#CCFF00]/30">
                  <span className="text-xs text-gray-300 font-medium">囤货总收益</span>
                  <span className="text-xl font-black text-[#CCFF00] font-mono">
                    ¥{calcStockProfit.toLocaleString()}
                  </span>
                </div>

                {/* CPS收益 */}
                <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
                  <span className="text-xs text-gray-400 font-medium">CPS总收益</span>
                  <span className="text-lg font-bold text-gray-300 font-mono">
                    ¥{calcCPSProfit.toLocaleString()}
                  </span>
                </div>

                {/* 差额 */}
                <div className="flex items-center justify-between bg-gradient-to-r from-red-500/20 to-rose-600/20 rounded-lg p-3 border border-red-500/30">
                  <span className="text-xs text-white font-bold">囤货多赚</span>
                  <span className="text-2xl font-black text-white font-mono drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                    +¥{calcExtraProfit.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* 提示文案 */}
              <div className="mt-3 p-2 bg-black/40 rounded-lg border border-[#CCFF00]/10">
                <p className="text-[10px] text-gray-400 leading-relaxed">
                  💡 <span className="text-[#CCFF00] font-bold">温馨提示：</span>
                  按月销{calcQuantity}件计算，囤货模式比纯CPS多赚¥{calcExtraProfit.toLocaleString()}，年收益差¥{(calcExtraProfit * 12).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* 规格选择 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Package className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-sm font-bold text-white">选择规格</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(product.specs || []).map((spec: any) => (
                <button
                  key={spec.id}
                  onClick={() => setSelectedSpec(spec.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedSpec === spec.id
                      ? 'border-[#CCFF00] bg-[#CCFF00]/10 shadow-[0_0_16px_rgba(204,255,0,0.3)]'
                      : 'border-white/10 bg-white/5 hover:border-white/30'
                  }`}
                >
                  <div className="text-xs font-bold text-white mb-1">{spec.name}</div>
                  <div className="text-[10px] text-gray-400">库存 {spec.stock}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 收单渠道 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Truck className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-sm font-bold text-white">官方收单渠道</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(product.channels || ['天猫国际', '抖音跨境', '京东国际']).map((channel: string) => (
                <div 
                  key={channel}
                  className="px-3 py-2 bg-black/40 backdrop-blur-sm rounded-lg border border-[#CCFF00]/20 text-xs font-bold text-[#CCFF00]"
                >
                  {channel}
                </div>
              ))}
            </div>
          </div>

          {/* AI选品分析 */}
          <div className="mb-6">
            <div className="bg-gradient-to-br from-black/80 to-black/60 backdrop-blur-sm rounded-2xl p-4 relative overflow-hidden shadow-xl border border-[#CCFF00]/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[80px] opacity-10"></div>
              
              <div className="flex items-center gap-2 mb-3 relative z-10">
                <div className="w-7 h-7 rounded-full bg-[#CCFF00] flex items-center justify-center shadow-[0_0_16px_rgba(204,255,0,0.4)]">
                  <Sparkles className="w-4 h-4 text-black fill-current" />
                </div>
                <span className="text-sm font-bold text-[#CCFF00]">AI选品官建议</span>
              </div>
              
              <p className="text-xs text-gray-300 leading-relaxed relative z-10">
                {product.aiAnalysis?.reason || '该产品为优质跨境商品，具备海关监管码，建议作为引流爆品。囤货模式相比CPS更有利润优势。'}
              </p>

              {/* 数据指标 */}
              <div className="grid grid-cols-3 gap-2 mt-4 relative z-10">
                <div className="bg-white/5 rounded-lg p-2 text-center backdrop-blur-sm border border-white/10">
                  <div className="text-[9px] text-gray-400 mb-1">市场潜力</div>
                  <div className="text-[#CCFF00] font-bold text-xs">High</div>
                </div>
                <div className="bg-white/5 rounded-lg p-2 text-center backdrop-blur-sm border border-white/10">
                  <div className="text-[9px] text-gray-400 mb-1">竞争程度</div>
                  <div className="text-blue-400 font-bold text-xs">Low</div>
                </div>
                <div className="bg-white/5 rounded-lg p-2 text-center backdrop-blur-sm border border-white/10">
                  <div className="text-[9px] text-gray-400 mb-1">风险指数</div>
                  <div className="text-green-400 font-bold text-xs">Low</div>
                </div>
              </div>
            </div>
          </div>

          {/* 供应商信息 */}
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/10 flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#CCFF00]/30">
                <ImageWithFallback 
                  src={product.supplier?.avatar || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80'} 
                  className="w-full h-full object-cover" 
                  alt={product.supplier?.name || '供应商'}
                />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  {product.supplier?.name || '跨境直采供应链'}
                  <span className="px-1.5 py-0.5 bg-[#CCFF00]/20 text-[#CCFF00] text-[9px] rounded border border-[#CCFF00]/30">
                    {product.supplier?.level || '跨境KA商家'}
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 flex items-center gap-2 mt-0.5">
                  <span>商品 328</span>
                  <span>评分 {product.supplier?.score || 4.9}</span>
                </div>
              </div>
            </div>
            <button className="px-3 py-1.5 border border-[#CCFF00]/30 rounded-lg text-[10px] font-bold text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black transition-all active:scale-95">
              进店逛逛
            </button>
          </div>

          {/* Tab切换区域 */}
          <div className="mb-6">
            {/* Tab Headers */}
            <div className="flex border-b border-white/10 mb-4">
              {['detail', 'specs', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-sm font-bold relative transition-all ${
                    activeTab === tab ? 'text-[#CCFF00]' : 'text-gray-500'
                  }`}
                >
                  {tab === 'detail' && '商品详情'}
                  {tab === 'specs' && '规格参数'}
                  {tab === 'reviews' && '用户评价'}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-[#CCFF00] rounded-full shadow-[0_0_8px_rgba(204,255,0,0.6)]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'detail' && (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* 产品详情图 */}
                  <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#CCFF00]" />
                      产品介绍
                    </h3>
                    <div className="space-y-2 text-xs text-gray-300 leading-relaxed">
                      <p>🌟 原产地直采，100%澳洲进口，海关监管品质保障</p>
                      <p>💊 每粒含葡萄籽精华14250mg，高浓度抗氧化配方</p>
                      <p>✨ 美白淡斑、延缓衰老、增强免疫力多重功效</p>
                      <p>📦 保税仓24小时极速发货，专业冷链运输确保新鲜</p>
                    </div>
                  </div>

                  {/* 使用说明 */}
                  <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <h3 className="text-sm font-bold text-white mb-3">服用说明</h3>
                    <div className="space-y-2 text-xs text-gray-300">
                      <div className="flex items-start gap-2">
                        <span className="text-[#CCFF00] font-bold">用量：</span>
                        <span>成人每日1-2粒，随餐服用</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-[#CCFF00] font-bold">储存：</span>
                        <span>置于30°C以下阴凉干燥处，避免阳光直射</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-[#CCFF00] font-bold">提示：</span>
                        <span>孕妇、哺乳期女性及儿童请咨询医生</span>
                      </div>
                    </div>
                  </div>

                  {/* 品质保障 */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-black/40 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                      <div className="text-[#CCFF00] text-lg font-black mb-1">✓</div>
                      <div className="text-xs font-bold text-white">正品保障</div>
                      <div className="text-[10px] text-gray-400 mt-1">海关监管码可查</div>
                    </div>
                    <div className="bg-black/40 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                      <div className="text-[#CCFF00] text-lg font-black mb-1">✓</div>
                      <div className="text-xs font-bold text-white">极速发货</div>
                      <div className="text-[10px] text-gray-400 mt-1">保税仓24H发货</div>
                    </div>
                    <div className="bg-black/40 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                      <div className="text-[#CCFF00] text-lg font-black mb-1">✓</div>
                      <div className="text-xs font-bold text-white">无忧退换</div>
                      <div className="text-[10px] text-gray-400 mt-1">7天无理由退货</div>
                    </div>
                    <div className="bg-black/40 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                      <div className="text-[#CCFF00] text-lg font-black mb-1">✓</div>
                      <div className="text-xs font-bold text-white">破损包赔</div>
                      <div className="text-[10px] text-gray-400 mt-1">运输损坏全额赔付</div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'specs' && (
                <motion.div
                  key="specs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-white/10"
                >
                  <div className="space-y-3">
                    {[
                      { label: '商品名称', value: 'Swisse 葡萄籽精华胶囊' },
                      { label: '规格', value: '180粒/瓶' },
                      { label: '产地', value: '澳大利亚' },
                      { label: '保质期', value: '24个月' },
                      { label: '主要成分', value: '葡萄籽提取物、维生素C' },
                      { label: '适用人群', value: '成年女性' },
                      { label: '不适宜人群', value: '孕妇、哺乳期女性、儿童' },
                      { label: '储存条件', value: '置于30°C以下阴凉干燥处' },
                      { label: '进口商', value: '澳洲直采供应链有限公司' },
                      { label: '海关监管码', value: 'HG20231215****' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <span className="text-xs text-gray-400">{item.label}</span>
                        <span className="text-xs text-white font-medium text-right max-w-[60%]">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* 评价统计 */}
                  <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black text-[#CCFF00]">{product.stats?.rating || 4.9}</span>
                          <span className="text-sm text-gray-400">/ 5.0</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-3 h-3 fill-[#CCFF00] text-[#CCFF00]" />
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-white">{product.stats?.reviewCount || 1000}</div>
                        <div className="text-xs text-gray-400">条评价</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                      <div className="text-center">
                        <div className="text-sm font-bold text-white">98%</div>
                        <div className="text-[10px] text-gray-400">好评率</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-bold text-white">156</div>
                        <div className="text-[10px] text-gray-400">晒图</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-bold text-white">89</div>
                        <div className="text-[10px] text-gray-400">追评</div>
                      </div>
                    </div>
                  </div>

                  {/* 用户评价列表 */}
                  {[
                    { user: '李**', rating: 5, date: '2024-01-10', content: '效果很好，坚持吃了一个月皮肤明显变白了，会继续回购！', hasImage: true },
                    { user: '张**', rating: 5, date: '2024-01-08', content: '正品保障很重要，这个有海关监管码可以查，放心！发货速度也很快。', hasImage: false },
                    { user: '王**', rating: 4, date: '2024-01-05', content: '第二次购买了，价格比代购便宜很多，囤货划算。', hasImage: true }
                  ].map((review, index) => (
                    <div key={index} className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#CCFF00] to-yellow-600 flex items-center justify-center text-black text-xs font-bold">
                            {review.user[0]}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">{review.user}</div>
                            <div className="flex items-center gap-1 mt-0.5">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-2.5 h-2.5 fill-[#CCFF00] text-[#CCFF00]" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed mb-2">{review.content}</p>
                      {review.hasImage && (
                        <div className="flex gap-2">
                          <div className="w-16 h-16 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                            <span className="text-[10px] text-gray-500">晒图</span>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/5">
                        <button className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-[#CCFF00] transition-colors">
                          <ThumbsUp className="w-3 h-3" />
                          <span>有用 (23)</span>
                        </button>
                        <button className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-[#CCFF00] transition-colors">
                          <MessageSquare className="w-3 h-3" />
                          <span>回复</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="absolute bottom-0 left-0 w-full z-30 bg-black/80 backdrop-blur-xl border-t border-[#CCFF00]/30 p-4">
        <div className="flex items-center gap-3">
          {/* 左侧：购物车+收藏 */}
          <div className="flex gap-2">
            <button className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center text-[#CCFF00] border border-[#CCFF00]/30 active:scale-95 transition-all hover:bg-white/20">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>

          {/* 右侧：主操作按钮 */}
          <div className="flex-1 flex gap-2">
            {/* 立即进货 */}
            <button className="flex-1 h-11 bg-[#CCFF00] rounded-xl flex items-center justify-center gap-2 text-black font-black text-sm hover:bg-[#b8e600] active:scale-95 transition-all shadow-[0_4px_16px_rgba(204,255,0,0.4)]">
              <Zap className="w-4 h-4 fill-current" />
              立即进货
            </button>

            {/* 推广赚佣 */}
            <button className="flex-1 h-11 bg-black border-2 border-[#CCFF00] rounded-xl flex items-center justify-center gap-2 text-[#CCFF00] font-black text-sm hover:bg-[#CCFF00] hover:text-black active:scale-95 transition-all">
              <Sparkles className="w-4 h-4" />
              推广赚佣
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}