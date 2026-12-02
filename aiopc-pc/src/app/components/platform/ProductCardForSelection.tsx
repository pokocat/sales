import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Package,
  Clock,
  Building2,
  Eye,
  FileText,
  Sparkles,
  Target,
  Globe,
  Wallet,
  BookOpen,
  Pill,
  Store,
  Truck,
  Warehouse,
  X,
  CheckCircle,
  TrendingUp,
  ShoppingCart,
  Star,
  Award,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { getInventoryStatus, getInventoryStatusLabel } from '@aiopc/business-rules';

// 供应商信息接口
export interface SupplierInfo {
  supplierId: string;
  supplierName: string;
  supplierCode: string; // 供应商品编号
  source: 'platform' | 'supplier' | 'self';
  supplyMethods: string[]; // 该供应商支持的进货形式
  costPrice: number; // 供货价
  stockAvailable: number;
  preorderStock: number;
  shippingSpeed: string;
  preorderDelivery: string;
  supplyPrice?: number; // 供货价
}

interface ProductCardForSelectionProps {
  product: {
    id: string; // 货号（统一编号）
    barcode: string; // 条形码（与货号相同）
    name: string;
    category: string;
    productType?: string; // 产品类型
    price: number; // 建议成交价
    cost?: number; // 成本价/供货价 (兼容字段)
    supplier?: string; // 供应商名称 (兼容字段)
    images: number;
    addedDate: string;
    aiScore: number;
    completeness: number;
    productMode: 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life';
    supplyMethods?: string[]; // 进货形式 (兼容字段)
    tags: string[];
    image?: string;
    totalSales: number;
    monthlySales: number;
    shareCount: number;
    conversionRate: number;
    suppliers?: SupplierInfo[]; // 多供应商列表 (可选)
    stockAvailable?: number; // 总现货库存（所有供应商汇总）
    preorderStock?: number; // 总预售库存（所有供应商汇总）
    shippingSpeed?: string; // 最快发货时效
    preorderDelivery?: string; // 预售发货时效
    source?: string; // 货源来源标识
  };
  index: number;
  isSelected: boolean;
  isExpanded: boolean;
  onToggleSelect: () => void;
  onToggleExpand: () => void;
  onSelectProduct?: () => void;
  onViewDetails?: () => void;
}

type ModalType = 'basic' | 'marketing' | 'material' | 'quality' | 'supply' | 'market' | 'select' | 'details' | null;

export function ProductCardForSelection({
  product,
  index,
  isSelected,
  isExpanded,
  onToggleSelect,
  onToggleExpand,
  onSelectProduct,
  onViewDetails,
}: ProductCardForSelectionProps) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [currentSupplierIndex, setCurrentSupplierIndex] = useState(0);
  const [isSupplierComparisonExpanded, setIsSupplierComparisonExpanded] = useState(false);
  
  // 构造默认供应商信息（用于兼容单供应商数据或数据缺失情况）
  const fallbackSupplier: SupplierInfo = {
    supplierId: product.id,
    supplierName: product.supplier || '默认供应商',
    supplierCode: product.id,
    source: product.source === '自营' ? 'self' : (product.source === '供应商' ? 'supplier' : 'platform'),
    supplyMethods: product.supplyMethods || [],
    costPrice: product.cost || 0,
    stockAvailable: product.stockAvailable || 0,
    preorderStock: product.preorderStock || 0,
    shippingSpeed: product.shippingSpeed || '24h',
    preorderDelivery: product.preorderDelivery || '3-7天',
    supplyPrice: product.cost || 0,
  };

  // 获取当前选中的供应商信息，如果suppliers不存在则使用fallback
  const currentSupplier = (product.suppliers && product.suppliers.length > 0) 
    ? product.suppliers[currentSupplierIndex] 
    : fallbackSupplier;

  const totalStock = product.stockAvailable ?? product.suppliers?.reduce((sum, supplier) => sum + supplier.stockAvailable, 0) ?? 0;
  const totalPreorderStock = product.preorderStock ?? product.suppliers?.reduce((sum, supplier) => sum + supplier.preorderStock, 0) ?? 0;
  const stockStatus = getInventoryStatus(totalStock);
  const preorderStatus = getInventoryStatus(totalPreorderStock);

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      '门槛': 'bg-red-500 text-white',
      '利润品': 'bg-blue-500 text-white',
      '引流品': 'bg-purple-500 text-white',
      '复购品': 'bg-green-500 text-white',
      '每日团购': 'bg-orange-500 text-white',
      '每日秒杀': 'bg-pink-500 text-white',
      '赠品': 'bg-indigo-500 text-white',
    };
    return colors[tag] || 'bg-gray-500 text-white';
  };

  const handleCardClick = (type: ModalType) => {
    setActiveModal(type);
  };

  const handleSelectProduct = () => {
    setActiveModal('select');
  };

  const handleViewDetails = () => {
    setActiveModal('details');
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  // 构造兼容的商品对象
  const compatibleProduct = {
    ...product,
    suppliers: product.suppliers || (currentSupplier ? [currentSupplier] : [])
  };

  return (
    <>
      <div className="p-4">
        <div className="flex gap-4">
          {/* 左侧：选择框和图片 */}
          <div className="flex flex-col items-center gap-0 w-44">
            {/* 第一行：选择框 + 序号 + 上品时间 + 货号 */}
            <div className="flex flex-col w-full mb-0.5 px-0.5 gap-0.5">
              <div className="flex items-center gap-1 text-[7px] text-gray-500 mt-[-10px] mr-[0px] mb-[0px] ml-[0px]">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={onToggleSelect}
                  className="w-3.5 h-3.5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 flex-shrink-0 cursor-pointer"
                />
                <span className="text-[10px] text-gray-700 font-bold">{index + 1}</span>
                <span className="text-[8px] font-bold">上品时间</span>
                <span className="text-[8px] font-bold">{product.addedDate}</span>
              </div>
              <div className="text-[8px] text-gray-500 font-mono font-bold pl-5 mt-[-5px] mr-[0px] mb-[0px] ml-[8px]">
                货号 {product.id.padStart(8, '0')} | 条码 {product.barcode}
              </div>
            </div>

            {/* 商品图片 */}
            <div className="w-44 h-44 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all duration-200">
              {product.image ? (
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="w-14 h-14 text-gray-400" />
              )}
              {/* 图片遮罩层 */}
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
              
              {/* 左上角：货源标识 */}
              <div className="absolute top-1.5 left-1.5">
                {currentSupplier?.source === 'platform' ? (
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-2 py-0.5 rounded text-[10px] font-semibold shadow-md">
                    供应链平台
                  </div>
                ) : currentSupplier?.source === 'supplier' ? (
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 py-0.5 rounded text-[10px] font-semibold shadow-md">
                    供应商供货
                  </div>
                ) : currentSupplier?.source === 'self' ? (
                  <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-2 py-0.5 rounded text-[10px] font-semibold shadow-md">
                    自营上架
                  </div>
                ) : null}
              </div>

              {/* 右上角：产品模式图标 */}
              <div className="absolute top-1.5 right-1.5 flex flex-col gap-0.5">
                {product.productMode === 'cross-border' && (
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-1 rounded-md shadow-md" title="跨境电商">
                    <Globe className="w-3.5 h-3.5" />
                  </div>
                )}
                {product.productMode === 'cps' && (
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-1 rounded-md shadow-md" title="CPS分销">
                    <Wallet className="w-3.5 h-3.5" />
                  </div>
                )}
                {product.productMode === 'knowledge' && (
                  <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-1 rounded-md shadow-md" title="知识付费">
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                )}
                {product.productMode === 'medicine' && (
                  <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-1 rounded-md shadow-md" title="药品保健">
                    <Pill className="w-3.5 h-3.5" />
                  </div>
                )}
                {product.productMode === 'local-life' && (
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-1 rounded-md shadow-md" title="本地生活">
                    <Store className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>

              {/* 左下角：图片数量 */}
              <div className="absolute bottom-1.5 left-1.5 bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[10px] font-medium">
                {product.images}张
              </div>

              {/* 右下角：进货形式图标 */}
              <div className="absolute bottom-1.5 right-1.5 flex gap-1">
                {currentSupplier?.supplyMethods?.includes('云仓批发') && (
                  <div className="bg-black/80 backdrop-blur-sm text-white p-1 rounded-md shadow-md" title="云仓批发">
                    <Warehouse className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 中间左：产品基本信息 */}
          <div className="flex-1 min-w-0 pt-0 pr-0 pb-0 pl-0 mt-[0px] mr-[-20px] mb-[0px] ml-[0px]">
            {/* 产品标题 */}
            <h3 className="text-sm font-medium text-gray-900 mb-1 text-[16px] font-bold">{product.name}</h3>
            
            {/* 产品类型标签 - 独立一行 */}
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {product.productMode === 'cross-border' && (
                <span className="px-2 py-0.5 bg-blue-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                  🌐 跨境电商
                </span>
              )}
              {product.productMode === 'cps' && (
                <span className="px-2 py-0.5 bg-purple-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                  💰 CPS分销
                </span>
              )}
              {product.productMode === 'knowledge' && (
                <span className="px-2 py-0.5 bg-indigo-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                  📚 知识付费
                </span>
              )}
              {product.productMode === 'medicine' && (
                <span className="px-2 py-0.5 bg-green-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                  💊 药品保健
                </span>
              )}
              {product.productMode === 'normal' && (
                <span className="px-2 py-0.5 bg-gray-600 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                  📦 普通商品
                </span>
              )}
              {product.productMode === 'local-life' && (
                <span className="px-2 py-0.5 bg-orange-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                  🏪 本地生活
                </span>
              )}
              {product.productMode === 'business-service' && (
                <span className="px-2 py-0.5 bg-teal-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                  🏢 企业服务
                </span>
              )}
            </div>

            {/* 分类标签行 */}
            <div className="flex items-center gap-1.5 mb-1 flex-wrap mt-0 mr-0 ml-0">
              {/* 货源来源标识 */}
              {product.source === '自营' && (
                <span className="px-1.5 py-0.5 bg-blue-600 text-white text-[10px] rounded flex items-center gap-0.5">
                  自营
                </span>
              )}
              {product.source === '平台货源' && (
                <span className="px-1.5 py-0.5 bg-purple-600 text-white text-[10px] rounded flex items-center gap-0.5">
                  平台货源
                </span>
              )}
              {product.source === '供应商' && (
                <span className="px-1.5 py-0.5 bg-gray-600 text-white text-[10px] rounded flex items-center gap-0.5">
                  供应商
                </span>
              )}
            </div>

            {/* 营销模式标签 - 显示当前供应商支持的进货形式 */}
            <div className="flex flex-wrap gap-1 text-[10px] mt-0 mr-0 mb-1 ml-0">
              {currentSupplier?.supplyMethods?.map((method, idx) => (
                <span key={idx} className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                  {method}
                </span>
              ))}
            </div>

            {/* 产品标签 */}
            <div className="flex flex-wrap gap-1 mb-1 mt-1">
              {product.tags.map((tag, i) => (
                <span key={i} className={`px-1.5 py-0.5 text-[9px] rounded font-medium ${getTagColor(tag)}`}>
                  {tag}
                </span>
              ))}
            </div>

            {/* 现货库存和预售库存 - 显示总库存（所有供应商汇总） */}
            <div className="grid grid-cols-2 gap-1.5 mb-1 p-0 mt-1 mr-0 ml-0">
              {/* 现货库存区 */}
              <div className={`bg-[rgb(255,255,255)] rounded px-1.5 py-1 border ${stockStatus === 'danger' ? 'border-red-300' : stockStatus === 'warning' ? 'border-amber-300' : 'border-green-200'}`}>
                <div className="flex items-center gap-1">
                  <Truck className={`w-2.5 h-2.5 flex-shrink-0 ${stockStatus === 'danger' ? 'text-red-500' : stockStatus === 'warning' ? 'text-amber-500' : 'text-green-600'}`} />
                  <div className="flex items-baseline gap-0.5 flex-1 min-w-0">
                    <span className="text-[10px] text-gray-600">总现货</span>
                    <span className={`ml-auto text-[8px] font-medium ${stockStatus === 'danger' ? 'text-red-500' : stockStatus === 'warning' ? 'text-amber-600' : 'text-green-600'}`}>
                      {getInventoryStatusLabel(stockStatus)}
                    </span>
                    <span className="font-bold text-black text-[14px]">
                      {totalStock}
                    </span>
                    <span className="text-[8px] text-gray-500">
                      {product.shippingSpeed || product.suppliers?.[0]?.shippingSpeed || '-'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 预售库存区 */}
              <div className={`bg-[rgb(252,252,252)] rounded px-1.5 py-1 border ${preorderStatus === 'danger' ? 'border-red-300' : preorderStatus === 'warning' ? 'border-amber-300' : 'border-orange-200'}`}>
                <div className="flex items-center gap-1">
                  <Clock className={`w-2.5 h-2.5 flex-shrink-0 ${preorderStatus === 'danger' ? 'text-red-500' : preorderStatus === 'warning' ? 'text-amber-500' : 'text-orange-600'}`} />
                  <div className="flex items-baseline gap-0.5 flex-1 min-w-0">
                    <span className="text-[10px] text-gray-600">总预售</span>
                    <span className={`ml-auto text-[8px] font-medium ${preorderStatus === 'danger' ? 'text-red-500' : preorderStatus === 'warning' ? 'text-amber-600' : 'text-orange-600'}`}>
                      {getInventoryStatusLabel(preorderStatus)}
                    </span>
                    <span className="font-bold text-black text-[14px]">
                      {totalPreorderStock}
                    </span>
                    <span className="text-[8px] text-gray-500">
                      {product.preorderDelivery || product.suppliers?.[0]?.preorderDelivery || '-'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 展开/收起按钮 */}
            <motion.button
              onClick={onToggleExpand}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-1 text-[10px] text-purple-600 hover:text-purple-700 font-medium group"
            >
              {isExpanded ? '收起详情' : '展开详情'}
              <motion.svg 
                className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </motion.svg>
            </motion.button>
          </div>

          {/* 中间右：价格和数据 */}
          <div className="w-[200px] flex-shrink-0 flex flex-col mt-[0px] mr-[0px] mb-[0px] ml-[20px] p-[0px] m-[0px]">
            {/* AI评分和完整度 */}
            <div className="flex items-center gap-1 mb-1">
              <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-purple-50 rounded-lg">
                <Sparkles className="w-3 h-3 text-purple-500" />
                <span className="text-[10px] text-gray-600">AI评分</span>
                <span className="text-[16px] font-bold text-[rgb(0,121,126)]">{product.aiScore}</span>
              </div>
              <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-blue-50 rounded-lg">
                <FileText className="w-3 h-3 text-blue-500" />
                <span className="text-[10px] text-gray-600">完整度</span>
                <span className="text-[16px] font-bold text-[rgb(0,103,107)]">{product.completeness}%</span>
              </div>
            </div>
            
            {/* 关键价格信息 */}
            <div className="flex flex-col gap-1.5 mb-1">
              <div className="grid grid-cols-4 gap-1">
                {/* 1. 进货价 */}
                <div className="px-1 py-1 bg-blue-50 rounded-lg border border-blue-100 flex flex-col justify-center min-w-0">
                  <div className="text-[9px] text-gray-500 mb-0.5 truncate">进货价</div>
                  <div className="font-bold text-blue-700 text-[13px] leading-tight truncate">¥{currentSupplier?.costPrice || product.costPrice}</div>
                </div>
                {/* 2. 供货价 */}
                <div className="px-1 py-1 bg-emerald-50 rounded-lg border border-emerald-100 flex flex-col justify-center min-w-0">
                  <div className="text-[9px] text-gray-500 mb-0.5 truncate">分销价</div>
                  <div className="font-bold text-emerald-700 text-[13px] leading-tight truncate">¥{currentSupplier?.supplyPrice || (currentSupplier?.costPrice || product.costPrice)}</div>
                </div>
                {/* 3. 成交价 */}
                <div className="px-1 py-1 bg-purple-50 rounded-lg border border-purple-100 flex flex-col justify-center min-w-0">
                  <div className="text-[9px] text-gray-500 mb-0.5 truncate">成交价</div>
                  <div className="font-bold text-purple-700 text-[13px] leading-tight truncate">¥{product.price}</div>
                </div>
                {/* 4. 利润率 */}
                <div className="px-1 py-1 bg-orange-50 rounded-lg border border-orange-100 flex flex-col justify-center min-w-0">
                  <div className="text-[9px] text-gray-500 mb-0.5 truncate">利润率</div>
                  <div className="font-bold text-orange-700 text-[13px] leading-tight truncate">
                    {(() => {
                        const c = currentSupplier?.costPrice || product.costPrice || 0;
                        const p = product.price || 0;
                        return p ? Math.round(((p - c) / p) * 100) + '%' : '0%';
                    })()}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-[10px] text-gray-400 pl-1">
                <div className="flex items-center gap-1">
                    <span>零售价</span>
                    <span className="font-medium text-gray-600">¥{Math.round(product.price * 1.2)}</span>
                </div>
                <div className="flex items-center gap-1">
                    <span>市场价</span>
                    <span className="line-through decoration-gray-300">¥{Math.round(product.price * 1.5)}</span>
                </div>
              </div>
            </div>

            {/* 销售数据 */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-gray-500 text-[9px]">全网销量 <span className="font-bold text-black text-[14px]">{product.totalSales.toLocaleString()}</span></span>
                <span className="text-gray-500 text-left text-[9px] px-[15px] py-[0px] mt-[0px] mr-[0px] mb-[0px] ml-[-15px]">月销量 <span className="font-bold text-black text-[14px]">{product.monthlySales.toLocaleString()}</span></span>
              </div>
              <div className="flex items-center justify-between text-[9px] mb-1">
                <span className="text-gray-500">分享人数 <span className="font-bold text-black text-[14px]">{product.shareCount.toLocaleString()}</span></span>
                <span className="text-gray-500 ml-[-15px] text-[9px] px-[5px] py-[0px]">成交率 <span className="font-bold text-black text-[14px]">{product.conversionRate}%</span></span>
              </div>
              
              {/* 操作按钮 */}
              <div className="flex gap-1.5">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSelect();
                  }}
                  className={`flex-1 px-2 py-1 rounded-[30px] transition-colors flex items-center justify-center gap-0.5 text-[12px] ${
                    isSelected 
                      ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                      : 'bg-black hover:bg-gray-800 text-white'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <CheckCircle className="w-3 h-3" />
                      已选
                    </>
                  ) : (
                    <>
                      <Target className="w-3 h-3" />
                      选品
                    </>
                  )}
                </button>
                <button 
                  onClick={handleViewDetails}
                  className="flex-1 px-2 py-1 bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-0.5 text-[12px]"
                >
                  <Eye className="w-3 h-3" />
                  详情
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 展开的详情内容 - 独立一行，横跨整个宽度 */}
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden mt-2"
          >
            {/* 货源对比 - 紧凑横向表格设计 */}
            {((product.suppliers && product.suppliers.length > 1) || (!product.suppliers && currentSupplier)) && (
              <div className="mb-2">
                {/* 货源对比按钮 */}
                <motion.button
                  onClick={() => setIsSupplierComparisonExpanded(!isSupplierComparisonExpanded)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full flex items-center justify-between px-3 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 hover:border-blue-300 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-[11px] font-semibold text-gray-700">
                      货源数据分析 (供参考)
                    </span>
                  </div>
                  <motion.svg
                    className="w-4 h-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ rotate: isSupplierComparisonExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </motion.button>

                {/* 展开的对比表格 */}
                <AnimatePresence>
                  {isSupplierComparisonExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 bg-white rounded-lg border border-gray-200 overflow-x-auto">
                        <table className="w-full text-[10px]">
                          <thead className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                            <tr>
                              <th className="px-2 py-1.5 text-left font-medium">货源类型</th>
                              <th className="px-2 py-1.5 text-left font-medium">货源信息</th>
                              <th className="px-2 py-1.5 text-left font-medium">进货形式</th>
                              <th className="px-2 py-1.5 text-center font-medium">现货库存</th>
                              <th className="px-2 py-1.5 text-center font-medium">预售库存</th>
                              <th className="px-2 py-1.5 text-right font-medium">结算价</th>
                              <th className="px-2 py-1.5 text-right font-medium">供货价</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(product.suppliers && product.suppliers.length > 0 ? product.suppliers : [currentSupplier]).map((supplier, idx) => {
                              // 根据货源类型决定显示内容
                              const getSourceDisplay = () => {
                                if (supplier.source === 'self') {
                                  return {
                                    label: '自营',
                                    icon: <Store className="w-3 h-3 text-orange-600 flex-shrink-0" />,
                                    color: 'text-orange-600',
                                    bgColor: 'bg-orange-100',
                                    showSupplierInfo: false
                                  };
                                } else if (supplier.source === 'platform') {
                                  return {
                                    label: '平台货源',
                                    icon: <Globe className="w-3 h-3 text-blue-600 flex-shrink-0" />,
                                    color: 'text-blue-600',
                                    bgColor: 'bg-blue-100',
                                    showSupplierInfo: false
                                  };
                                } else {
                                  return {
                                    label: '供应商',
                                    icon: <Building2 className="w-3 h-3 text-green-600 flex-shrink-0" />,
                                    color: 'text-green-600',
                                    bgColor: 'bg-green-100',
                                    showSupplierInfo: true
                                  };
                                }
                              };
                              const sourceDisplay = getSourceDisplay();
                              
                              return (
                              <tr key={`${supplier.supplierId}-${idx}`} className={`border-t ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition-colors`}>
                                {/* 货源类型 */}
                                <td className="px-2 py-2">
                                  <div className="flex items-center gap-1">
                                    {sourceDisplay.icon}
                                    <span className={`text-[10px] font-semibold ${sourceDisplay.color}`}>
                                      {sourceDisplay.label}
                                    </span>
                                  </div>
                                </td>
                                {/* 货源信息 */}
                                <td className="px-2 py-2">
                                  {sourceDisplay.showSupplierInfo ? (
                                    <div className="space-y-0.5">
                                      <div className="font-medium text-gray-900 text-[10px]">{supplier.supplierName}</div>
                                      <div className="font-mono text-gray-500 text-[8px]">{supplier.supplierCode}</div>
                                    </div>
                                  ) : (
                                    <span className="text-gray-500 text-[9px]">━</span>
                                  )}
                                </td>
                                {/* 进货形式 */}
                                <td className="px-2 py-2">
                                  <div className="flex flex-wrap gap-0.5">
                                    {supplier.supplyMethods.slice(0, 2).map((method, i) => (
                                      <span key={i} className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[8px] rounded font-medium">
                                        {method}
                                      </span>
                                    ))}
                                    {supplier.supplyMethods.length > 2 && (
                                      <span className="px-1 py-0.5 bg-gray-100 text-gray-600 text-[8px] rounded">
                                        +{supplier.supplyMethods.length - 2}
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="px-2 py-2 text-center">
                                  <div className="flex flex-col items-center">
                                    <span className="font-bold text-green-600">{supplier.stockAvailable}</span>
                                    <span className="text-[8px] text-gray-500">{supplier.shippingSpeed}</span>
                                  </div>
                                </td>
                                <td className="px-2 py-2 text-center">
                                  <div className="flex flex-col items-center">
                                    <span className="font-bold text-orange-600">{supplier.preorderStock}</span>
                                    <span className="text-[8px] text-gray-500">{supplier.preorderDelivery}</span>
                                  </div>
                                </td>
                                <td className="px-2 py-2 text-right">
                                  <span className="font-bold text-blue-600">¥{(supplier.costPrice * 0.95).toFixed(2)}</span>
                                </td>
                                <td className="px-2 py-2 text-right">
                                  <span className="font-bold text-purple-600">¥{supplier.costPrice}</span>
                                </td>
                              </tr>
                            );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* 价格表格 */}
            {currentSupplier && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-2">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[10px]">
                  <thead>
                    {/* 价格行表头 - 第一行主标题 */}
                    <tr className="bg-blue-600">
                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[9px] w-16"></th>
                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">进货价</th>
                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">供货价</th>
                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">建议成交价</th>
                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">市场价</th>
                      <th colSpan={4} className="px-2 py-1 text-center text-white border-l border-gray-300 text-[10px]">建议营销价与促销政策</th>
                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 min-w-[140px] text-[10px]">建议渠道分销模式</th>
                    </tr>
                    {/* 价格行表头 - 第二行子标题 */}
                    <tr className="bg-blue-600">
                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">1-10件</th>
                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">11-50件</th>
                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">51+件</th>
                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">促销政策</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* 价格行数据 */}
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      {/* 行标签 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200 bg-blue-600">
                        <span className="text-white text-[12px]">价��</span>
                      </td>
                      {/* 结算价 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <span className="text-black text-[12px]">¥{(currentSupplier.costPrice * 0.95).toFixed(2)}</span>
                      </td>
                      {/* 供货价 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <span className="text-black text-[12px]">¥{currentSupplier.costPrice}</span>
                      </td>
                      {/* 建议成交价 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <span className="text-black text-[12px]">¥{product.price}</span>
                      </td>
                      {/* 市场价 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex items-center gap-1 text-[11px]">
                          <span className="text-black text-[12px]">¥{Math.round(product.price * 1.3)}</span>
                          <span className="text-teal-600 text-[9px]">省¥{(Math.round(product.price * 1.3) - product.price).toFixed(2)}</span>
                        </div>
                      </td>
                      {/* 1-10件 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200 text-[11px]">
                        <span className="text-black text-[12px]">¥{product.price}</span>
                      </td>
                      {/* 11-50件 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200 text-[11px]">
                        <span className="text-black text-[12px]">¥{(product.price * 0.95).toFixed(2)}</span>
                      </td>
                      {/* 51+件 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <span className="text-black text-[12px]">¥{(product.price * 0.9).toFixed(2)}</span>
                      </td>
                      {/* 促销政策 */}
                      <td rowSpan={2} className="px-2 py-2 border-b border-l border-gray-200 min-w-[100px] text-[12px]">
                        <div className="space-y-0.5">
                          <div className="text-gray-600 text-[10px]">• 首单立减10元</div>
                          <div className="text-gray-600 text-[10px]">• 满500送50</div>
                          <div className="text-gray-600 text-[10px]">• 会员专享9折</div>
                        </div>
                      </td>
                      {/* 建议渠道分销模式 */}
                      <td rowSpan={2} className="px-2 py-2 border-b border-l border-gray-200 min-w-[140px]">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-0.5">
                            <div className="text-gray-700 text-[10px] mb-0.5">线上渠道</div>
                            <div className="text-gray-600 text-[10px]">淘宝/京东: 15%</div>
                            <div className="text-gray-600 text-[10px]">抖音/快手: 20%</div>
                            <div className="text-gray-600 text-[10px]">小红书: 18%</div>
                          </div>
                          <div className="space-y-0.5">
                            <div className="text-gray-700 text-[10px] mb-0.5">线下渠道</div>
                            <div className="text-gray-600 text-[10px]">一级渠道: 30%</div>
                            <div className="text-gray-600 text-[10px]">二级渠道: 20%</div>
                            <div className="text-gray-600 text-[10px]">终端零售: 40%</div>
                          </div>
                        </div>
                      </td>
                    </tr>
                    {/* 利润行数据 */}
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      {/* 行标签 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200 bg-green-600 text-[10px]">
                        <span className="text-white text-[12px]">利润</span>
                      </td>
                      {/* 结算利润 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-black text-[11px]">¥{(currentSupplier.costPrice * 0.95 - currentSupplier.costPrice).toFixed(2)}</span>
                          <span className="text-gray-500 text-[9px]">(-5%)</span>
                        </div>
                      </td>
                      {/* 供货利润 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-black text-[11px]">¥0</span>
                          <span className="text-gray-500 text-[9px]">(0%)</span>
                        </div>
                      </td>
                      {/* 成交利润 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-black text-[11px]">¥{(product.price - currentSupplier.costPrice).toFixed(2)}</span>
                          <span className="text-gray-500 text-[9px]">{((product.price - currentSupplier.costPrice) / product.price * 100).toFixed(1)}%</span>
                        </div>
                      </td>
                      {/* 市场利润 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-black text-[11px]">¥{(Math.round(product.price * 1.3) - currentSupplier.costPrice).toFixed(2)}</span>
                          <span className="text-gray-500 text-[9px]">{(((Math.round(product.price * 1.3) - currentSupplier.costPrice) / currentSupplier.costPrice) * 100).toFixed(1)}%</span>
                        </div>
                      </td>
                      {/* 1-10件利润 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-black text-[11px]">¥{(product.price - currentSupplier.costPrice).toFixed(2)}</span>
                          <span className="text-gray-500 text-[9px]">{((product.price - currentSupplier.costPrice) / product.price * 100).toFixed(1)}%</span>
                        </div>
                      </td>
                      {/* 11-50件利润 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-black text-[11px]">¥{(product.price * 0.95 - currentSupplier.costPrice).toFixed(2)}</span>
                          <span className="text-gray-500 text-[9px]">{((product.price * 0.95 - currentSupplier.costPrice) / (product.price * 0.95) * 100).toFixed(1)}%</span>
                        </div>
                      </td>
                      {/* 51+件利润 */}
                      <td className="px-2 py-2 border-b border-l border-gray-200">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-black text-[11px]">¥{(product.price * 0.9 - currentSupplier.costPrice).toFixed(2)}</span>
                          <span className="text-gray-500 text-[9px]">{((product.price * 0.9 - currentSupplier.costPrice) / (product.price * 0.9) * 100).toFixed(1)}%</span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            )}

            {/* 8维评分模块 */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-4 gap-1.5"
            >
              {/* 基础商品信息模块 */}
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                onClick={() => handleCardClick('basic')}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-1 border border-blue-300 cursor-pointer hover:shadow-md transition-all"
              >
                <p className="text-[10px] font-semibold text-blue-800 mb-0.5 flex items-center gap-0.5">
                  📦 基础商品信息
                </p>
                <div className="flex gap-0.5 text-[9px]">
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[9px] text-gray-600 font-bold">基础</div>
                    <div className="font-bold text-blue-600 text-[9px]">{product.aiScore}</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">主图</div>
                    <div className="font-bold text-blue-600 text-[9px]">{product.completeness}</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">详情</div>
                    <div className="font-bold text-blue-600 text-[9px]">90</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">SKU</div>
                    <div className="font-bold text-blue-600 text-[9px]">88</div>
                  </div>
                </div>
              </motion.div>

              {/* 商品营销策略及定价 */}
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                onClick={() => handleCardClick('marketing')}
                className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-1 border border-green-300 cursor-pointer hover:shadow-md transition-all"
              >
                <p className="text-[10px] font-semibold text-green-800 mb-0.5 flex items-center gap-0.5">
                  💰 商品营销策略及定价
                </p>
                <div className="flex gap-0.5 text-[9px]">
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">定价策略</div>
                    <div className="font-bold text-green-600 text-[9px]">85</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">促销活动</div>
                    <div className="font-bold text-green-600 text-[9px]">90</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">分销体系</div>
                    <div className="font-bold text-green-600 text-[9px]">88</div>
                  </div>
                </div>
              </motion.div>

              {/* 营销推广素材模块 */}
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                onClick={() => handleCardClick('material')}
                className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-1 border border-purple-300 cursor-pointer hover:shadow-md transition-all"
              >
                <p className="text-[10px] font-semibold text-purple-800 mb-0.5 flex items-center gap-0.5">
                  🎨 营销推广素材
                </p>
                <div className="flex gap-0.5 text-[9px]">
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">种草文案</div>
                    <div className="font-bold text-purple-600 text-[9px]">92</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">视频素材</div>
                    <div className="font-bold text-purple-600 text-[9px]">88</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">海报设计</div>
                    <div className="font-bold text-purple-600 text-[9px]">85</div>
                  </div>
                </div>
              </motion.div>

              {/* 商品质量及合规 */}
              <motion.div 
                whileHover={{ scale: 1.02, y: -2 }}
                onClick={() => handleCardClick('quality')}
                className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-1 border border-orange-300 cursor-pointer hover:shadow-md transition-all"
              >
                <p className="text-[10px] font-semibold text-orange-800 mb-0.5 flex items-center gap-0.5">
                  ✅ 商品质量及合规
                </p>
                <div className="flex gap-0.5 text-[9px]">
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">质量检测</div>
                    <div className="font-bold text-orange-600 text-[9px]">95</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">资质合规</div>
                    <div className="font-bold text-orange-600 text-[9px]">98</div>
                  </div>
                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                    <div className="text-[8px] text-gray-600 font-bold">安全标准</div>
                    <div className="font-bold text-orange-600 text-[9px]">96</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* 弹窗组件 */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* 基础商品信息弹窗 */}
              {activeModal === 'basic' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-blue-800 flex items-center gap-2">
                      <Package className="w-6 h-6" />
                      📦 基础商品信息详情
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Package className="w-5 h-5 text-blue-600" />
                          <h3 className="font-semibold text-gray-800">商品基础信息</h3>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-gray-600">货号：</span><span className="font-semibold">{product.id.padStart(8, '0')}</span></p>
                          <p><span className="text-gray-600">商品名称：</span><span className="font-semibold">{product.name}</span></p>
                          <p><span className="text-gray-600">供应商：</span><span className="font-semibold">{product.supplier}</span></p>
                          <p><span className="text-gray-600">分类：</span><span className="font-semibold">{product.category}</span></p>
                          <p><span className="text-gray-600">评分：</span><span className="font-bold text-blue-600 text-lg">{product.aiScore}/100</span></p>
                        </div>
                      </div>
                      
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="w-5 h-5 text-purple-600" />
                          <h3 className="font-semibold text-gray-800">主图评分</h3>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-gray-600">主图数量：</span><span className="font-semibold">{product.images}张</span></p>
                          <p><span className="text-gray-600">主图质量：</span><span className="font-bold text-purple-600 text-lg">{product.completeness}/100</span></p>
                          <p><span className="text-gray-600">建议：</span><span className="text-gray-700">主图清晰，构图合理</span></p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-2">详情页评分：90/100</h3>
                      <p className="text-sm text-gray-700">详情页内容丰富，包含产品特点、使用说明、参数表格等完整信息。</p>
                    </div>
                    
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-2">SKU规格评分：88/100</h3>
                      <p className="text-sm text-gray-700">SKU设置合理，涵盖主流规格，建议增加更多颜色选项。</p>
                    </div>
                  </div>
                </div>
              )}

              {/* 营销策略及定价弹窗 */}
              {activeModal === 'marketing' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-green-800 flex items-center gap-2">
                      <TrendingUp className="w-6 h-6" />
                      💰 商品营销策略及定价详情
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Award className="w-5 h-5 text-green-600" />
                        定价策略（评分：85/100）
                      </h3>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600 mb-1">结算价</p>
                          <p className="text-xl font-bold text-blue-600">¥{product.costPrice}</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600 mb-1">建议成交价</p>
                          <p className="text-xl font-bold text-green-600">¥{product.price}</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600 mb-1">市场价</p>
                          <p className="text-xl font-bold text-orange-600">¥{Math.round(product.price * 1.3)}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mt-3">利润率：{((product.price - product.costPrice) / product.price * 100).toFixed(1)}% - 定价合理，具有竞争力</p>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">促销活动（评分：90/100）</h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>首单立减10元 - 适合新客户拉新</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>满500送50 - 提升客单价</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>会员专享9折 - 增强会员粘性</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">分销体系（评分：88/100）</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-semibold text-gray-700 mb-2">线上渠道</p>
                          <ul className="space-y-1">
                            <li>淘宝/京东：15%佣金</li>
                            <li>抖音/快手：20%佣金</li>
                            <li>小红书：18%佣金</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-700 mb-2">线下渠道</p>
                          <ul className="space-y-1">
                            <li>一级渠道：30%利润</li>
                            <li>二级渠道：20%利润</li>
                            <li>终端零售：40%利润</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 营销推广素材弹窗 */}
              {activeModal === 'material' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-purple-800 flex items-center gap-2">
                      <Sparkles className="w-6 h-6" />
                      🎨 营销推广素材详情
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">种草文案（评分：92/100）</h3>
                      <div className="bg-white p-4 rounded-lg text-sm space-y-2">
                        <p className="font-semibold text-purple-600">小红书风格文案：</p>
                        <p className="text-gray-700">✨姐妹们！终于找到宝藏好物了！{product.name}真的太好用了，性价比超高💕 强烈推荐给大家～</p>
                        <p className="font-semibold text-purple-600 mt-3">抖音短视频文案：</p>
                        <p className="text-gray-700">🔥爆款来袭！{product.name}限时特惠，手慢无！立即下单享受超值优惠👇</p>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">视频素材（评分：88/100）</h3>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-white p-3 rounded text-center">
                          <div className="w-full h-24 bg-gradient-to-br from-purple-200 to-pink-200 rounded mb-2 flex items-center justify-center">
                            <span className="text-xs text-gray-600">产品展示视频</span>
                          </div>
                          <p className="text-xs text-gray-600">时长: 15s</p>
                        </div>
                        <div className="bg-white p-3 rounded text-center">
                          <div className="w-full h-24 bg-gradient-to-br from-blue-200 to-cyan-200 rounded mb-2 flex items-center justify-center">
                            <span className="text-xs text-gray-600">使用教程</span>
                          </div>
                          <p className="text-xs text-gray-600">时长: 30s</p>
                        </div>
                        <div className="bg-white p-3 rounded text-center">
                          <div className="w-full h-24 bg-gradient-to-br from-green-200 to-emerald-200 rounded mb-2 flex items-center justify-center">
                            <span className="text-xs text-gray-600">用户评价</span>
                          </div>
                          <p className="text-xs text-gray-600">时长: 20s</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-pink-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">海报设计（评分：85/100）</h3>
                      <div className="grid grid-cols-4 gap-3">
                        <div className="bg-white p-2 rounded text-center">
                          <div className="w-full h-32 bg-gradient-to-br from-red-200 to-orange-200 rounded mb-1 flex items-center justify-center">
                            <span className="text-xs text-gray-600">促销海报</span>
                          </div>
                        </div>
                        <div className="bg-white p-2 rounded text-center">
                          <div className="w-full h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded mb-1 flex items-center justify-center">
                            <span className="text-xs text-gray-600">朋友圈海报</span>
                          </div>
                        </div>
                        <div className="bg-white p-2 rounded text-center">
                          <div className="w-full h-32 bg-gradient-to-br from-blue-200 to-indigo-200 rounded mb-1 flex items-center justify-center">
                            <span className="text-xs text-gray-600">详情页图</span>
                          </div>
                        </div>
                        <div className="bg-white p-2 rounded text-center">
                          <div className="w-full h-32 bg-gradient-to-br from-green-200 to-teal-200 rounded mb-1 flex items-center justify-center">
                            <span className="text-xs text-gray-600">banner图</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 质量及合规弹窗 */}
              {activeModal === 'quality' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-orange-800 flex items-center gap-2">
                      <CheckCircle className="w-6 h-6" />
                      ✅ 商品质量及合规详情
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Star className="w-5 h-5 text-orange-600" />
                        质量检测（评分：95/100）
                      </h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>产品材质符合国家标准，无有害物质</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>工艺精良，质量稳定，合格率99.5%</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>第三方质检报告齐全，SGS认证通过</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>用户好评率98.2%，退货率低于1%</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">资质合规（评分：98/100）</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-white p-3 rounded">
                          <p className="font-semibold text-green-700 mb-2">✓ 营业执照</p>
                          <p className="text-gray-600 text-xs">有效期至2025年</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="font-semibold text-green-700 mb-2">✓ 产品认证</p>
                          <p className="text-gray-600 text-xs">3C认证齐全</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="font-semibold text-green-700 mb-2">✓ 商标授权</p>
                          <p className="text-gray-600 text-xs">品牌授权书</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="font-semibold text-green-700 mb-2">✓ 检测报告</p>
                          <p className="text-gray-600 text-xs">SGS质检报告</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">安全标准（评分：96/100）</h3>
                      <p className="text-sm text-gray-700 mb-2">符合以下安全标准：</p>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>• GB 4806.7-2016 食品接触用塑料材料</li>
                        <li>• GB/T 191-2008 包装储运图示标志</li>
                        <li>• GB 5296.3-2008 消费品使用说明</li>
                        <li>• ISO 9001:2015 质量管理体系</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* 供应链及物流弹窗 */}
              {activeModal === 'supply' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-teal-800 flex items-center gap-2">
                      <Truck className="w-6 h-6" />
                      🚚 供应链及物流详情
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-teal-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">供应稳定性（评分：93/100）</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600 mb-1">现货库存</p>
                          <p className="text-2xl font-bold text-green-600">{product.stockAvailable || 1580}件</p>
                          <p className="text-xs text-gray-500 mt-1">发货时效：24小时</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600 mb-1">预售库存</p>
                          <p className="text-2xl font-bold text-orange-600">{product.preorderStock || 5000}件</p>
                          <p className="text-xs text-gray-500 mt-1">发货时效：7-15天</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mt-3">供应商产能稳定，月产能50000+件，可支持大批量订单</p>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">物流速度（评分：90/100）</h3>
                      <div className="space-y-3 text-sm">
                        <div className="bg-white p-3 rounded flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-gray-800">一件代发</p>
                            <p className="text-gray-600 text-xs">适合小批量测试</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-blue-600">24小时发货</p>
                            <p className="text-xs text-gray-500">顺丰/德邦</p>
                          </div>
                        </div>
                        <div className="bg-white p-3 rounded flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-gray-800">云仓批发</p>
                            <p className="text-gray-600 text-xs">50件起订</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-blue-600">48小时发货</p>
                            <p className="text-xs text-gray-500">物流专线</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mt-3">发货地：广东深圳 | 覆盖全国主要城市</p>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">包装质量（评分：92/100）</h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>采用环保材质，符合国家标准</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>防震泡沫保护，破损率低于0.5%</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>精美礼盒包装，提升产品档次</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>支持定制包装，满足品牌需求</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* 市场竞争力弹窗 */}
              {activeModal === 'market' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-red-800 flex items-center gap-2">
                      <TrendingUp className="w-6 h-6" />
                      📈 市场竞争力详情
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-red-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">市场需求（评分：89/100）</h3>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-white p-3 rounded text-center">
                          <p className="text-gray-600 mb-1">全网销量</p>
                          <p className="text-2xl font-bold text-red-600">{product.totalSales.toLocaleString()}</p>
                        </div>
                        <div className="bg-white p-3 rounded text-center">
                          <p className="text-gray-600 mb-1">月销量</p>
                          <p className="text-2xl font-bold text-orange-600">{product.monthlySales.toLocaleString()}</p>
                        </div>
                        <div className="bg-white p-3 rounded text-center">
                          <p className="text-gray-600 mb-1">转化率</p>
                          <p className="text-2xl font-bold text-green-600">{product.conversionRate}%</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mt-3">市场需求旺盛，属于热销品类，适合长期运营</p>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">竞品分析（评分：86/100）</h3>
                      <div className="space-y-2 text-sm">
                        <div className="bg-white p-3 rounded">
                          <p className="font-semibold text-gray-800 mb-2">竞品对比优势：</p>
                          <ul className="space-y-1 text-gray-700">
                            <li>• 价格比同类产品低15%-20%</li>
                            <li>• 质量更优，用户好评率高出5%</li>
                            <li>• 发货速度快，现货充足</li>
                            <li>• 售后服务完善，7天无理由退换</li>
                          </ul>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="font-semibold text-gray-800 mb-2">改进建议：</p>
                          <ul className="space-y-1 text-gray-700">
                            <li>• 增加更多颜色和规格选择</li>
                            <li>• 优化产品包装，提升品牌形象</li>
                            <li>• 加强社交媒体营销推广</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-3">价格优势（评分：91/100）</h3>
                      <div className="space-y-3 text-sm">
                        <div className="bg-white p-3 rounded flex justify-between items-center">
                          <span className="text-gray-600">我们的价格</span>
                          <span className="text-2xl font-bold text-green-600">¥{product.price}</span>
                        </div>
                        <div className="bg-white p-3 rounded flex justify-between items-center">
                          <span className="text-gray-600">市场平均价</span>
                          <span className="text-xl font-semibold text-gray-700">¥{Math.round(product.price * 1.3)}</span>
                        </div>
                        <div className="bg-white p-3 rounded flex justify-between items-center">
                          <span className="text-gray-600">价格优势</span>
                          <span className="text-xl font-bold text-orange-600">省¥{(Math.round(product.price * 1.3) - product.price).toFixed(2)} (23%)</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mt-3">性价比极高，在同等质量产品中价格最优</p>
                    </div>
                  </div>
                </div>
              )}

              {/* 选品确认弹窗 */}
              {activeModal === 'select' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-purple-800 flex items-center gap-2">
                      <ShoppingCart className="w-6 h-6" />
                      确认选品
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">商品信息</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">商品名称</p>
                          <p className="font-semibold text-gray-900">{product.name}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">货号</p>
                          <p className="font-semibold text-gray-900">{product.id.padStart(8, '0')}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">供应商</p>
                          <p className="font-semibold text-gray-900">{product.supplier}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">成交价</p>
                          <p className="font-semibold text-purple-600 text-lg">¥{product.price}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-2">选品优势</h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>AI评分 {product.aiScore}/100 - 高质量商品</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>信息完整度 {product.completeness}% - 资料齐全</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>现货充足 {product.stockAvailable || 1580}件 - 快速发货</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          <span>月销 {product.monthlySales.toLocaleString()} - 市场验证</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          closeModal();
                          onSelectProduct?.();
                        }}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        确认选品
                      </button>
                      <button
                        onClick={closeModal}
                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                      >
                        ��消
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 商品详情弹窗 */}
              {activeModal === 'details' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                      <Eye className="w-6 h-6" />
                      商品完整详情
                    </h2>
                    <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4 max-h-[70vh] overflow-y-auto">
                    {/* 商品主图 */}
                    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-8 flex items-center justify-center">
                      {product.image ? (
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="max-w-md w-full h-auto rounded-lg shadow-lg"
                        />
                      ) : (
                        <Package className="w-32 h-32 text-gray-400" />
                      )}
                    </div>
                    
                    {/* 基础信息 */}
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-3 text-lg">{product.name}</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">货号</p>
                          <p className="font-semibold">{product.id.padStart(8, '0')}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">供应商</p>
                          <p className="font-semibold">{product.supplier}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">分类</p>
                          <p className="font-semibold">{product.category}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">货源</p>
                          <p className="font-semibold">{product.source === 'platform' ? '供应链平台' : product.source === 'supplier' ? '供应商供货' : '自营上架'}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* 价格信息 */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-3">价格体系</h3>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-white p-3 rounded text-center">
                          <p className="text-gray-600 text-xs">结算价</p>
                          <p className="text-xl font-bold text-blue-600">¥{product.costPrice}</p>
                        </div>
                        <div className="bg-white p-3 rounded text-center">
                          <p className="text-gray-600 text-xs">成交价</p>
                          <p className="text-xl font-bold text-purple-600">¥{product.price}</p>
                        </div>
                        <div className="bg-white p-3 rounded text-center">
                          <p className="text-gray-600 text-xs">市场价</p>
                          <p className="text-xl font-bold text-orange-600">¥{Math.round(product.price * 1.3)}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* 库存信息 */}
                    <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-3">库存情况</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600 text-xs mb-1">现货库存</p>
                          <p className="text-2xl font-bold text-green-600">{product.stockAvailable || 1580}件</p>
                          <p className="text-xs text-gray-500 mt-1">24小时发货</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600 text-xs mb-1">预售库存</p>
                          <p className="text-2xl font-bold text-orange-600">{product.preorderStock || 5000}件</p>
                          <p className="text-xs text-gray-500 mt-1">7-15天发货</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* 销售数据 */}
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-3">销售数据</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600">全网销量</p>
                          <p className="text-2xl font-bold text-red-600">{product.totalSales.toLocaleString()}</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600">月销量</p>
                          <p className="text-2xl font-bold text-orange-600">{product.monthlySales.toLocaleString()}</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600">分享人数</p>
                          <p className="text-2xl font-bold text-purple-600">{product.shareCount.toLocaleString()}</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                          <p className="text-gray-600">转化率</p>
                          <p className="text-2xl font-bold text-green-600">{product.conversionRate}%</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 sticky bottom-0 bg-white pt-4">
                      <button
                        onClick={() => {
                          closeModal();
                          onViewDetails?.();
                        }}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
                      >
                        进入完整详情页
                      </button>
                      <button
                        onClick={closeModal}
                        className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                      >
                        关闭
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
