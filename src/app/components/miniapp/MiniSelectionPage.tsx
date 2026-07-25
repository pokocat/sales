import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Filter,
  Star,
  TrendingUp,
  Package,
  DollarSign,
  Zap,
  Target,
  ShoppingCart,
  Eye,
  Heart,
  Share2,
  Sparkles,
  ChevronDown,
  Tag,
  Crown,
  CheckCircle,
  Building2,
  Server,
  Layers,
  X,
  XCircle,
  Plus,
  ArrowUpDown,
  RotateCcw,
  Grid,
  ShoppingBag,
  Box
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { MiniProductAudit, MiniSupplyCenter } from './MiniAppPages';
import { MiniManagedSelection } from './MiniManagedSelection';
import { MiniTemplateSelection } from './MiniTemplateSelection';
import { RoleTabSearchHeader } from './RoleTabSearchHeader';
import { ProductCard } from './ProductCard';
import { mockProducts, productTypes as importedProductTypes } from '../../data/products';

interface MiniSelectionPageProps {
  currentIdentity: 'super-eco' | 'eco' | 'saas' | 'platform';
  onNavigate?: (page: string, data?: any) => void;
  config?: any;
  initialTab?: 'selection' | 'audit' | 'supply';
  transferredProductIds?: string[];
  onTransferredProductIdsChange?: (productIds: string[]) => void;
  approvedAuditProducts?: any[];
  blacklistedAuditProductIds?: string[];
}

export function MiniSelectionPage({
  currentIdentity,
  onNavigate,
  config,
  initialTab = 'selection',
  transferredProductIds: initialTransferredProductIds = [],
  onTransferredProductIdsChange,
  approvedAuditProducts = [],
  blacklistedAuditProductIds = [],
}: MiniSelectionPageProps) {
  const [activeModule, setActiveModule] = useState<'selection' | 'audit' | 'supply' | 'managed' | 'template'>(initialTab as any);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [selectedSupplyProductIds, setSelectedSupplyProductIds] = useState<string[]>([]);
  const [selectedSupplyProducts, setSelectedSupplyProducts] = useState<any[]>([]);
  const [transferredProductIds, setTransferredProductIds] = useState<string[]>(initialTransferredProductIds);
  const [activeStatus, setActiveStatus] = useState('all');
  const [roleFilter, setRoleFilter] = useState<'company' | 'agent'>('company'); // 角色过滤
  
  // 多选状态定义
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(['all']);
  const [selectedSupplyMethods, setSelectedSupplyMethods] = useState<string[]>(['全部']);
  const [selectedSources, setSelectedSources] = useState<string[]>(['all']);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['all']);
  const [selectedTags, setSelectedTags] = useState<string[]>(['全部']);
  
  const [sortBy, setSortBy] = useState<'ai' | 'profit' | 'sales' | 'price'>('ai');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  useEffect(() => {
    setTransferredProductIds(initialTransferredProductIds);
  }, [initialTransferredProductIds]);

  // Popup Selection State
  const [activeSelectionProduct, setActiveSelectionProduct] = useState<any>(null);
  const [showSelectionSheet, setShowSelectionSheet] = useState(false);
  const [pendingTransfer, setPendingTransfer] = useState<{ ids: string[]; products: any[] } | null>(null);

  // 货源来源
  const sources = [
    { id: 'all', name: '全部来源' },
    { id: 'platform', name: '供应链平台' },
    { id: 'supplier', name: '供应商供货' },
    { id: 'self', name: '自营上架' },
  ];

  // 产品类型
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

  // 行业分类
  const categories = [
    { id: 'all', name: '全部' },
    { id: 'beauty', name: '美妆个护' },
    { id: 'health', name: '保健品' },
    { id: 'course', name: '在线课程' },
    { id: 'medicine', name: '药品' },
    { id: 'local', name: '本地生活' },
    { id: 'daily', name: '日用品' },
    { id: 'clothes', name: '服饰' },
    { id: 'home', name: '家居' },
    { id: 'electronic', name: '电子产品' },
    { id: 'bag', name: '箱包' },
    { id: 'business', name: '企业服务' },
  ];

  // 进货形式
  const supplyMethods = [
    "全部",
    "一件代发",
    "云仓批发",
    "实体批发",
    "独家授权",
    "OEM",
    "在线服务",
    "自营平台CPS",
    "微信小店CPS",
    "淘宝联盟CPS",
    "京东联盟CPS",
    "拼多多联盟CPS",
    "抖音精选CPS",
    "快手联盟CPS",
    "小红书CPS",
    "美团联盟CPS",
    "苏宁CPS",
    "唯品会CPS",
    "得物CPS",
  ];

  // 标签筛选
  const allTags = [
    "全部",
    "门槛",
    "利润品",
    "引流品",
    "复购品",
    "每日团购",
    "每日秒杀",
    "赠品",
  ];

  // 已完成供品准入的商品必须作为完整数据进入选品中心，不只保留一个 ID 标记。
  const products = [
    ...selectedSupplyProducts.map((product) => ({
      ...product,
      marketPrice: product.marketPrice ?? product.price ?? 0,
      supplyMethod: product.supplyMethod || (product.tags?.includes('一件代发') ? '一件代发' : '批采'),
      tags: product.tags || [],
    })),
    ...mockProducts.filter((product) => !selectedSupplyProducts.some((selected) => selected.id === product.id)),
  ];

  const getAuditStatus = (product: any) => {
    const sourceIndex = products.findIndex(p => p.id === product.id);
    if (sourceIndex % 9 === 0) return 'blacklist';
    if (sourceIndex % 5 === 0) return 'rejected';
    if (sourceIndex % 4 === 0) return 'passed';
    return 'pending';
  };

  const getSelectionStatus = (product: any) => {
    if (transferredProductIds.includes(product.id)) return 'transferred';
    if (selectedSupplyProductIds.includes(product.id)) return 'decision';
    const sourceIndex = products.findIndex(p => p.id === product.id);
    return sourceIndex % 2 === 0 ? 'decision' : 'transferred';
  };

  const transferToPurchase = (productIds: string[], productData?: any) => {
    if (productIds.length === 0) return;
    const nextTransferredIds = Array.from(new Set([...transferredProductIds, ...productIds]));
    setTransferredProductIds(nextTransferredIds);
    onTransferredProductIdsChange?.(nextTransferredIds);
    setSelectedProductIds([]);
    const transferProducts = productData ? [productData] : products.filter((product) => productIds.includes(product.id));
    onNavigate?.('purchase', { productIds, productData: transferProducts });
  };

  const requestTransferToPurchase = (productIds: string[], productData?: any) => {
    if (productIds.length === 0) return;
    const transferProducts = productData ? [productData] : products.filter((product) => productIds.includes(product.id));
    setPendingTransfer({ ids: productIds, products: transferProducts });
  };

  const getStatusTabs = (module: 'audit' | 'selection') => {
    if (module === 'audit') {
      return [
        { id: 'all', name: '全部商品', count: products.length },
        { id: 'pending', name: '待审核', count: products.filter(p => getAuditStatus(p) === 'pending').length },
        { id: 'passed', name: '已通过', count: products.filter(p => getAuditStatus(p) === 'passed').length },
        { id: 'rejected', name: '已驳回', count: products.filter(p => getAuditStatus(p) === 'rejected').length },
        { id: 'blacklist', name: '黑名单', count: products.filter(p => getAuditStatus(p) === 'blacklist').length },
      ];
    }
    return [
      { id: 'all', name: '全部已选', count: products.length },
      { id: 'decision', name: '待经营决策', count: products.filter(p => getSelectionStatus(p) === 'decision').length },
      { id: 'transferred', name: '已转进货采购', count: products.filter(p => getSelectionStatus(p) === 'transferred').length },
    ];
  };

  // 辅助函数：切换多选
  const toggleSelection = (current: string[], item: string, defaultVal: string = 'all') => {
    if (item === defaultVal || item === '全部' || item === 'all') {
      return [item];
    }
    let newSelection = current.filter(i => i !== 'all' && i !== '全部');
    if (newSelection.includes(item)) {
      newSelection = newSelection.filter(i => i !== item);
    } else {
      newSelection.push(item);
    }
    if (newSelection.length === 0) {
      return [defaultVal];
    }
    return newSelection;
  };

  // 排序和筛选函数
  const getSortedProducts = () => {
    let sorted = [...products];
    
    // Sort logic
    if (sortBy === 'ai') {
      sorted.sort((a, b) => b.aiScore - a.aiScore);
    } else if (sortBy === 'profit') {
      sorted.sort((a, b) => b.profitMargin - a.profitMargin);
    } else if (sortBy === 'sales') {
      sorted.sort((a, b) => b.sales - a.sales);
    } else if (sortBy === 'price') {
      sorted.sort((a, b) => a.price - b.price);
    }
    
    // 应用多选筛选
    if (!selectedProductTypes.includes('all')) {
      sorted = sorted.filter(p => selectedProductTypes.includes(p.productType));
    }
    if (!selectedSupplyMethods.includes('全部')) {
      sorted = sorted.filter(p => selectedSupplyMethods.includes(p.supplyMethod));
    }
    if (!selectedSources.includes('all')) {
      sorted = sorted.filter(p => selectedSources.includes(p.source));
    }
    if (!selectedCategories.includes('all')) {
       const selectedNames = categories.filter(c => selectedCategories.includes(c.id)).map(c => c.name);
       sorted = sorted.filter(p => selectedNames.includes(p.category));
    }
    if (!selectedTags.includes('全部')) {
      sorted = sorted.filter(p => p.tags.some(t => selectedTags.includes(t)));
    }
    if (activeStatus !== 'all') {
      sorted = sorted.filter(p => {
        if (activeModule === 'audit') return getAuditStatus(p) === activeStatus;
        if (activeModule === 'selection') return getSelectionStatus(p) === activeStatus;
        return true;
      });
    }
    if (searchQuery) {
      sorted = sorted.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return sorted;
  };

  const filteredProducts = getSortedProducts();
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    activeModule,
    activeStatus,
    searchQuery,
    sortBy,
    itemsPerPage,
    selectedProductTypes.join('|'),
    selectedSupplyMethods.join('|'),
    selectedSources.join('|'),
    selectedCategories.join('|'),
    selectedTags.join('|'),
  ]);

  const renderModuleTabs = () => (
    <div className="flex bg-black/10 p-0.5 rounded-[13px] relative">
      {[
        { id: 'audit', label: '商品审核' },
        { id: 'supply', label: '供品中心' },
        { id: 'selection', label: '选品中心' },
      ].map(tab => (
        <button
          key={tab.id}
          onClick={() => {
            setActiveModule(tab.id as any);
            setActiveStatus('all');
          }}
          className={`flex-1 h-8 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center ${
            activeModule === tab.id
              ? 'bg-black text-[#CCFF00] shadow-sm'
              : 'text-black/45 hover:text-black/65'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );

  const renderCatalogHeader = (module: 'audit' | 'selection') => {
    const isAudit = module === 'audit';
    return (
        <div className="bg-[#CCFF00] px-3 pt-3 pb-3 rounded-b-[24px] shadow-sm relative overflow-hidden shrink-0 z-20">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
          <div className="relative z-10 space-y-2">
            {renderModuleTabs()}
            <div className="bg-black/10 p-1.5 rounded-[13px] flex items-center gap-1">
              <div className="flex-1 min-w-[106px] bg-white rounded-[8px] h-7 flex items-center shadow-sm px-2.5 py-0">
                <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAudit ? '搜索待审核商品...' : '搜索候选运营商品...'}
                  className="flex-1 min-w-0 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
                />
              </div>
              <div className="h-7 min-w-[74px] px-2 rounded-[8px] transition-all flex items-center justify-center shadow-sm bg-white text-gray-700 hover:text-black relative text-[8px] font-black">
                <ArrowUpDown className="w-2.5 h-2.5 mr-1 text-black pointer-events-none opacity-70" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-transparent text-[8px] font-black text-black focus:outline-none cursor-pointer"
                >
                  <option value="ai" className="text-black font-normal">AI推荐</option>
                  <option value="profit" className="text-black font-normal">利润优先</option>
                  <option value="sales" className="text-black font-normal">销量优先</option>
                  <option value="price" className="text-black font-normal">价格最低</option>
                </select>
              </div>
              <button
                onClick={() => {
                  setIsBatchMode(!isBatchMode);
                  if (isBatchMode) setSelectedProductIds([]);
                }}
                className={`h-7 min-w-[68px] px-2 rounded-[8px] text-[8px] font-black tracking-wide transition-all flex items-center justify-center whitespace-nowrap shadow-sm ${isBatchMode ? 'bg-black text-[#CCFF00]' : 'bg-white text-gray-700 hover:bg-black hover:text-[#CCFF00]'}`}
              >
                {isBatchMode ? '完成' : isAudit ? '批量审核' : '批量转进货'}
              </button>
              <button onClick={() => setShowFilters(!showFilters)} className={`h-7 w-7 rounded-[8px] transition-all flex items-center justify-center shadow-sm active:scale-95 shrink-0 ${showFilters ? 'bg-white text-gray-700 rotate-90 scale-105' : 'bg-black text-[#CCFF00]'}`}>
                <Filter className="w-3 h-3" />
              </button>
            </div>

            <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
              {sources.map(source => {
                const isSelected = selectedSources.includes(source.id);
                return (
                  <button
                    key={source.id}
                    onClick={() => setSelectedSources(toggleSelection(selectedSources, source.id, 'all'))}
                    className={`h-7 shrink-0 px-3 rounded-[11px] text-[10px] font-semibold whitespace-nowrap border transition-all ${
                      isSelected
                      ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                      : 'bg-white/90 text-gray-800 border-white/60 shadow-sm hover:border-black/20'
                    }`}
                  >
                    {source.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
    );
  };

  const renderStatusTabs = (module: 'audit' | 'selection') => {
    const statusTabs = getStatusTabs(module);
    return (
      <div className="shrink-0 bg-[#F5F7F9] px-4 pb-1.5 pt-2">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {statusTabs.map(tab => {
            const isActive = activeStatus === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveStatus(tab.id)}
                className={`h-7 shrink-0 rounded-[11px] border px-3 text-[10px] font-semibold transition-all flex items-center justify-center whitespace-nowrap ${
                  isActive
                    ? 'bg-black text-[#CCFF00] border-black shadow-[0_4px_10px_rgba(0,0,0,0.14)]'
                    : 'bg-white text-gray-800 border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.05)] hover:text-black'
                }`}
              >
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderPaginationBar = (label: string, count: number) => (
    <div className="sticky top-0 z-10 bg-[#F5F7F9] flex items-center justify-between px-1 py-0.5">
      <div className="text-[10px] font-medium text-gray-600">
        {label} ({count})
        {totalPages > 1 && <span className="ml-2 text-gray-400">第{currentPage}/{totalPages}页</span>}
      </div>
      <div className="flex items-center gap-1">
        <select
          value={itemsPerPage}
          onChange={(event) => {
            setItemsPerPage(Number(event.target.value));
            setCurrentPage(1);
          }}
          className="h-5 px-1.5 pr-5 rounded text-[9px] font-bold bg-white text-black border border-gray-200 hover:border-black shadow-sm appearance-none cursor-pointer"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath fill='%23666' d='M5 6L3 4h4z'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 2px center",
            backgroundSize: "10px",
          }}
        >
          <option value={5}>5条</option>
          <option value={10}>10条</option>
          <option value={20}>20条</option>
          <option value={50}>50条</option>
        </select>
        <div className="w-px h-4 bg-gray-300 mx-0.5" />
        <button
          onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className={`w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center ${
            currentPage === 1
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-white text-black border border-gray-200 hover:border-black shadow-sm"
          }`}
        >
          ←
        </button>
        <div className="flex items-center gap-0.5">
          <input
            type="number"
            min={1}
            max={totalPages}
            value={currentPage}
            onChange={(event) => {
              const value = Number(event.target.value);
              if (value >= 1 && value <= totalPages) {
                setCurrentPage(value);
              }
            }}
            className="w-6 h-4 px-0.5 rounded text-[9px] font-bold text-center bg-white text-black border-[0.5px] border-black shadow-md"
          />
          <span className="text-[8px] text-gray-500">/ {totalPages}</span>
        </div>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages}
          className={`w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center ${
            currentPage === totalPages
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-white text-black border border-gray-200 hover:border-black shadow-sm"
          }`}
        >
          →
        </button>
        <div className="w-px h-4 bg-gray-300 mx-0.5" />
        <button className="h-6 px-1.5 rounded-[8px] text-[8px] font-black transition-all flex items-center gap-0.5 bg-white text-black shadow-sm border border-black">
          ▦ 卡片
        </button>
      </div>
    </div>
  );

  // --- Product Center Module Switcher Logic ---
  if (activeModule === 'managed') {
    return <MiniManagedSelection onBack={() => setActiveModule('selection')} />;
  }

  if (activeModule === 'template') {
    return <MiniTemplateSelection onBack={() => setActiveModule('selection')} />;
  }

  if (activeModule === 'audit') {
    return (
      <div className="h-full flex flex-col bg-[#F5F7F9]">
	         {renderCatalogHeader('audit')}

      {/* 筛选面板 (AnimatePresence) */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            className="px-4 bg-white border-b border-gray-100 overflow-hidden relative z-20 mx-4 rounded-2xl mb-4 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
          >
            <div className="py-3 space-y-4">
               {/* 产品类型 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <Package className="w-3 h-3" />
                     产品类型
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                      {productTypes.map(type => (
                          <button 
                             key={type.id}
                             onClick={() => setSelectedProductTypes(toggleSelection(selectedProductTypes, type.id, 'all'))}
                             className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                selectedProductTypes.includes(type.id)
                                ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                             }`}
                          >
                              {type.name}
                          </button>
                      ))}
                  </div>
               </div>
               
               {/* 进货形式 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <Grid className="w-3 h-3" />
                     进货形式
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                      {supplyMethods.map(method => (
                          <button 
                             key={method}
                             onClick={() => setSelectedSupplyMethods(toggleSelection(selectedSupplyMethods, method, '全部'))}
                             className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                selectedSupplyMethods.includes(method)
                                ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                             }`}
                          >
                              {method}
                          </button>
                      ))}
                  </div>
               </div>

               {/* 标签筛选 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <Tag className="w-3 h-3" />
                     标签筛选
                  </div>
                  <div className="flex flex-wrap gap-2">
                      {allTags.map(tag => (
                          <button 
                             key={tag}
                             onClick={() => setSelectedTags(toggleSelection(selectedTags, tag, '全部'))}
                             className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border transition-all ${
                                selectedTags.includes(tag)
                                ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                             }`}
                          >
                              {tag}
                          </button>
                      ))}
                  </div>
               </div>

               {/* 分类标签 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <ShoppingBag className="w-3 h-3" />
                     分类标签
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                      {categories.map(c => (
                          <div key={c.id} className="relative group">
                              <button 
                                 onClick={() => setSelectedCategories(toggleSelection(selectedCategories, c.id, 'all'))} 
                                 className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                    selectedCategories.includes(c.id)
                                    ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                 }`}
                              >
                                  {c.name}
                              </button>
                              {c.id !== 'all' && <button className="absolute -top-1 -right-1 hidden group-hover:flex w-3.5 h-3.5 bg-white text-black border border-gray-200 rounded-full items-center justify-center shadow-sm z-10 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"><XCircle className="w-2.5 h-2.5" /></button>}
                          </div>
                      ))}
                      <button className="flex items-center justify-center px-2 py-1.5 rounded-md border border-dashed border-gray-300 text-gray-400 hover:border-black hover:text-black transition-all bg-gray-50/50">
                          <Plus className="w-3.5 h-3.5" />
                      </button>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
	      </AnimatePresence>

          {renderStatusTabs('audit')}

	         <div className="flex-1 overflow-hidden relative">
	            <MiniProductAudit 
                onBack={() => {}} 
                hideHeader={true} 
                onNavigate={onNavigate}
                isBatchMode={isBatchMode}
                selectedIds={selectedProductIds}
                externalStatus={activeStatus}
                blacklistedProductIds={blacklistedAuditProductIds}
                onToggleSelect={(id) => {
                    if (selectedProductIds.includes(id)) {
                        setSelectedProductIds(prev => prev.filter(i => i !== id));
                    } else {
                        setSelectedProductIds(prev => [...prev, id]);
                    }
                }}
            />
         </div>
      </div>
    );
  }

  if (activeModule === 'supply') {
    return (
      <div className="h-full flex flex-col bg-[#F5F7F9]">
         <MiniSupplyCenter
           onBack={() => onNavigate && onNavigate('back')}
           onNavigate={onNavigate}
           movedToSelectionIds={selectedSupplyProductIds}
           incomingProducts={approvedAuditProducts}
           onAddToSelection={(productIds, incomingProducts = []) => {
             setSelectedSupplyProductIds((ids) => Array.from(new Set([...ids, ...productIds])));
             setSelectedSupplyProducts((products) => [
               ...incomingProducts,
               ...products.filter((product) => !incomingProducts.some((incoming) => incoming.id === product.id)),
             ]);
             setActiveModule('selection');
             setActiveStatus('all');
           }}
           moduleTabs={renderModuleTabs()}
         />
      </div>
    );
  }

  // DEFAULT VIEW: Selection Center
  return (
    <div className="h-full flex flex-col bg-[#F5F7F9]">
	         {renderCatalogHeader('selection')}

      {/* 筛选面板 (AnimatePresence) */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            className="px-4 bg-white border-b border-gray-100 overflow-hidden relative z-20 mx-4 rounded-2xl mb-4 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
          >
             {/* Same Filters Content */}
            <div className="py-3 space-y-4">
               {/* 产品类型 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <Package className="w-3 h-3" />
                     产品类型
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                      {productTypes.map(type => (
                          <button 
                             key={type.id}
                             onClick={() => setSelectedProductTypes(toggleSelection(selectedProductTypes, type.id, 'all'))}
                             className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                selectedProductTypes.includes(type.id)
                                ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                             }`}
                          >
                              {type.name}
                          </button>
                      ))}
                  </div>
               </div>
               
               {/* 进货形式 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <Grid className="w-3 h-3" />
                     进货形式
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                      {supplyMethods.map(method => (
                          <button 
                             key={method}
                             onClick={() => setSelectedSupplyMethods(toggleSelection(selectedSupplyMethods, method, '全部'))}
                             className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                selectedSupplyMethods.includes(method)
                                ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                             }`}
                          >
                              {method}
                          </button>
                      ))}
                  </div>
               </div>

               {/* 标签筛选 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <Tag className="w-3 h-3" />
                     标签筛选
                  </div>
                  <div className="flex flex-wrap gap-2">
                      {allTags.map(tag => (
                          <button 
                             key={tag}
                             onClick={() => setSelectedTags(toggleSelection(selectedTags, tag, '全部'))}
                             className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border transition-all ${
                                selectedTags.includes(tag)
                                ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                             }`}
                          >
                              {tag}
                          </button>
                      ))}
                  </div>
               </div>

               {/* 分类标签 */}
               <div>
                  <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                     <ShoppingBag className="w-3 h-3" />
                     分类标签
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                      {categories.map(c => (
                          <div key={c.id} className="relative group">
                              <button 
                                 onClick={() => setSelectedCategories(toggleSelection(selectedCategories, c.id, 'all'))} 
                                 className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all ${
                                    selectedCategories.includes(c.id)
                                    ? 'bg-black text-[#CCFF00] border-black shadow-sm'
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                 }`}
                              >
                                  {c.name}
                              </button>
                              {c.id !== 'all' && <button className="absolute -top-1 -right-1 hidden group-hover:flex w-3.5 h-3.5 bg-white text-black border border-gray-200 rounded-full items-center justify-center shadow-sm z-10 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"><XCircle className="w-2.5 h-2.5" /></button>}
                          </div>
                      ))}
                      <button className="flex items-center justify-center px-2 py-1.5 rounded-md border border-dashed border-gray-300 text-gray-400 hover:border-black hover:text-black transition-all bg-gray-50/50">
                          <Plus className="w-3.5 h-3.5" />
                      </button>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
	      </AnimatePresence>

          {renderStatusTabs('selection')}
	      
	      {/* Product List Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-24 space-y-4 no-scrollbar">
        {/* Functional Entrance Cards */}
        <div className="grid grid-cols-2 gap-3">
            <div 
                onClick={() => setActiveModule('managed')}
                className="bg-black text-[#CCFF00] p-4 rounded-2xl relative overflow-hidden group cursor-pointer shadow-lg active:scale-95 transition-all border border-[#CCFF00]/20"
            >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#CCFF00]/10 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none"></div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                        <div className="w-10 h-10 rounded-full bg-[#CCFF00]/20 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
                            <Crown className="w-5 h-5 text-[#CCFF00] fill-current" />
                        </div>
                        <div className="bg-[#CCFF00]/20 px-2 py-0.5 rounded text-[9px] font-bold text-[#CCFF00] flex items-center gap-1">
                            <Zap className="w-2.5 h-2.5 fill-current" /> 懒人必备
                        </div>
                    </div>
                    <h3 className="text-[15px] font-black italic tracking-wide mb-1">选品托管</h3>
                    <p className="text-[10px] text-gray-400 font-medium leading-snug opacity-80">
                        AI自动推品<br/>每日更新·躺赚模式
                    </p>
                </div>
            </div>

            <div 
                onClick={() => setActiveModule('template')}
                className="bg-white p-4 rounded-2xl relative overflow-hidden group cursor-pointer border border-gray-100 shadow-sm active:scale-95 transition-all hover:border-black/10"
            >
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gray-50 rounded-full blur-2xl -ml-5 -mb-5 pointer-events-none"></div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Layers className="w-5 h-5 text-black" />
                        </div>
                         <div className="bg-gray-100 px-2 py-0.5 rounded text-[9px] font-bold text-gray-500 group-hover:bg-black group-hover:text-[#CCFF00] transition-colors">
                            爆款复制
                        </div>
                    </div>
                    <h3 className="text-[15px] font-black italic tracking-wide mb-1 text-black">按模板选品</h3>
                    <p className="text-[10px] text-gray-500 font-medium leading-snug">
                        场景化方案<br/>一键部署·快速落地
                    </p>
                </div>
            </div>
        </div>

        {renderPaginationBar('候选商品', filteredProducts.length)}

        {paginatedProducts.map((originalProduct, index) => {
            const displayIndex = (currentPage - 1) * itemsPerPage + index;
            const product = {
                ...originalProduct,
                scoreDetails: {
                    basicInfo: 98,
                    mainImages: 95,
                    detailImages: 95,
                    skuInfo: 95,
                    pricingStrategy: 98,
                    momentsMaterial: 90,
                    communityMaterial: 95,
                    productVideo: 98
                },
                productMode: originalProduct.id.includes('CPS') ? 'cps' : 'normal',
                canAccess: true,
                time: '2024-03-' + (15 + displayIndex).toString(),
                id: originalProduct.id || `SP-2024-${1000 + displayIndex}`,
                source: originalProduct.source || (displayIndex % 3 === 0 ? 'supplier' : displayIndex % 3 === 1 ? 'platform' : 'self'),
                flowStatus: getSelectionStatus(originalProduct) === 'transferred' ? '已转进货采购' : '待经营决策',
                authorizationStatus: displayIndex % 3 === 1 ? 'pending' : 'authorized'
            };
            
            const isSelected = selectedProductIds.includes(product.id);
            
            return (
              <ProductCard
                key={product.id}
                product={product}
                index={displayIndex}
                mode="selection"
                workflowStage="platform-selection"
                productTypes={productTypes}
                isBatchMode={isBatchMode}
                isSelected={isSelected}
                onToggleSelect={() => {
                  if (isSelected) {
                    setSelectedProductIds(prev => prev.filter(id => id !== product.id));
                  } else {
                    setSelectedProductIds(prev => [...prev, product.id]);
                  }
                }}
                onCardClick={() => {
                  const dealPrice = (product.price + product.marketPrice) / 2;
                  const margin = dealPrice ? Math.round(((dealPrice - product.price) / dealPrice) * 100) : 0;
                  
                  onNavigate?.('product-detail', { 
                    productId: product.id,
                    productData: {
                      ...product,
                      title: product.name,
                      subtitle: "候选运营商品",
                      price: {
                        distribution: product.price,
                        retail: product.marketPrice,
                        margin: margin
                      },
                      stats: {
                        sales: product.sales,
                        stock: (product.sales * 0.15).toFixed(0),
                        presale: (product.sales * 0.05).toFixed(0)
                      },
                      aiAnalysis: {
                        tags: product.tags || [],
                        score: product.aiScore
                      }
                    }
                  });
                }}
                onNavigate={onNavigate}
                onQuickSelect={() => requestTransferToPurchase([product.id], product)}
              />
            );
        })}
      </div>
      
      {/* Batch Action Bar */}
      <AnimatePresence>
        {isBatchMode && (
            <motion.div 
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                exit={{ y: 100 }}
                className="absolute bottom-4 left-4 right-4 bg-black text-white p-4 rounded-2xl shadow-2xl z-50 flex items-center justify-between"
            >
                <div className="font-bold text-sm">
                    已选 <span className="text-[#CCFF00]">{selectedProductIds.length}</span> 件
                </div>
                <button 
                    onClick={() => {
                      if (selectedProductIds.length === 0) return;
                      setIsBatchMode(false);
                      requestTransferToPurchase(selectedProductIds);
                    }}
                    disabled={selectedProductIds.length === 0}
                    className="bg-[#CCFF00] text-black px-6 py-2 rounded-full font-bold text-xs hover:scale-105 transition-transform"
                >
                    进入进货采购
                </button>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Floating List Button */}
      {!isBatchMode && (
          <button
            onClick={() => onNavigate && onNavigate('selection-list')}
            className="absolute bottom-6 right-4 w-12 h-12 bg-black text-[#CCFF00] rounded-full shadow-xl flex items-center justify-center z-40 hover:scale-110 transition-transform border-2 border-[#CCFF00]"
          >
              <ShoppingBag className="w-5 h-5" />
          </button>
      )}

      <AnimatePresence>
        {pendingTransfer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPendingTransfer(null)}
              className="absolute inset-0 z-50 bg-black/45"
            />
            <motion.div
              initial={{ y: 56, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 56, opacity: 0 }}
              className="absolute bottom-0 left-0 right-0 z-[51] rounded-t-[24px] bg-white px-4 pb-6 pt-4 shadow-[0_-16px_40px_rgba(0,0,0,0.18)]"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-[17px] font-black text-gray-950">进入进货采购</h3>
                  <p className="mt-1 text-[10px] font-medium leading-4 text-gray-500">已确认纳入平台经营，下一步再选择采购方式、渠道与价格配置。</p>
                </div>
                <button onClick={() => setPendingTransfer(null)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[18px] font-light text-gray-500">×</button>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold text-gray-500">待转商品</span>
                  <span className="rounded-full bg-[#CCFF00] px-2 py-0.5 text-[10px] font-black text-black">{pendingTransfer.ids.length} 件</span>
                </div>
                <div className="mt-1.5 truncate text-[11px] font-black text-gray-900">
                  {pendingTransfer.products.slice(0, 2).map((product) => product.name).join('、')}{pendingTransfer.products.length > 2 ? ' 等' : ''}
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setPendingTransfer(null)} className="h-11 flex-1 rounded-xl bg-gray-100 text-[12px] font-black text-gray-700">保留候选</button>
                <button
                  onClick={() => {
                    transferToPurchase(pendingTransfer.ids, pendingTransfer.products.length === 1 ? pendingTransfer.products[0] : undefined);
                    setPendingTransfer(null);
                  }}
                  className="h-11 flex-[1.4] rounded-xl bg-black text-[12px] font-black text-[#CCFF00]"
                >确认进入采购</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Parameter Selection Sheet */}
      <AnimatePresence>
        {showSelectionSheet && activeSelectionProduct && (
          <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowSelectionSheet(false)}
                className="absolute inset-0 bg-black/50 z-50 backdrop-blur-sm"
            />
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[30px] z-50 max-h-[85%] flex flex-col overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                 <div className="p-4">
                     <h3 className="font-bold text-lg mb-4">加入选品清单</h3>
                     <button 
                        onClick={() => setShowSelectionSheet(false)}
                        className="w-full bg-black text-[#CCFF00] py-3 rounded-full font-bold"
                     >
                        确认
                     </button>
                 </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
