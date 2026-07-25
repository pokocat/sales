import { useState } from 'react';
import {
  Package,
  Clock,
  Building2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  FileText,
  Sparkles,
  Search,
  Tag,
  TrendingUp,
  ShoppingBag,
  Layers,
  LayoutGrid,
  List,
  ShoppingCart,
  BarChart3,
  Share2,
  Download,
  Target,
  DollarSign,
  Users,
  PlayCircle,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface TierPrice {
  minQty: number;
  maxQty: number | null;
  price: number;
}

interface ComboProduct {
  id: string;
  name: string;
  quantity: number;
}

interface ProductScoreDetails {
  basicInfo: number;
  mainImages: number;
  detailImages: number;
  momentsMaterial: number;
  communityMaterial: number;
  pricingStrategy: number;
  productVideo: number;
  skuInfo: number;
}

interface SelectedProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  marketPrice: number;
  costPrice: number;
  images: number;
  addedDate: string;
  aiScore: number;
  completeness: number;
  productType: string;
  productMode: 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life';
  tags: string[];
  image?: string;
  isCombo?: boolean;
  comboProducts?: ComboProduct[];
  tierPrices?: TierPrice[];
  scoreDetails: ProductScoreDetails;
  expectedSales: number;
  profitMargin: number;
  difficulty: 'easy' | 'medium' | 'hard';
  marketTrend: 'up' | 'stable' | 'down';
  competition: 'low' | 'medium' | 'high';
}

interface ProductSelectionCenterCardProps {
  onNavigateToCampaign?: (product: {
    id: string;
    name: string;
    category: string;
    price: number;
    cost: number;
    profit: number;
    profitMargin: number;
    image: string;
  }) => void;
}

export function ProductSelectionCenterCard({ onNavigateToCampaign }: ProductSelectionCenterCardProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [filterMode, setFilterMode] = useState<'all' | 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSupplyMethods, setFilterSupplyMethods] = useState<string[]>([]);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [expandedProducts, setExpandedProducts] = useState<string[]>([]);

  const selectionProducts: SelectedProduct[] = [
    {
      id: '1',
      name: 'NMN抗衰老胶囊 9000mg高纯度',
      supplier: '优品国际贸易',
      category: '保健品',
      price: 299,
      marketPrice: 399,
      costPrice: 120,
      images: 8,
      addedDate: '2025-11-25',
      aiScore: 95,
      completeness: 98,
      productType: '一件代发',
      productMode: 'cross-border',
      tags: ['高利润', '市场需求大', 'AI推荐'],
      image: 'https://images.unsplash.com/photo-1762328500413-1a4cb2023059?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBzdXBwbGVtZW50JTIwcGlsbHN8ZW58MXx8fHwxNzY0MzA1MzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tierPrices: [
        { minQty: 1, maxQty: 9, price: 299 },
        { minQty: 10, maxQty: 49, price: 279 },
        { minQty: 50, maxQty: 99, price: 259 },
        { minQty: 100, maxQty: null, price: 239 },
      ],
      scoreDetails: {
        basicInfo: 98,
        mainImages: 95,
        detailImages: 95,
        momentsMaterial: 90,
        communityMaterial: 98,
        pricingStrategy: 95,
        productVideo: 100,
        skuInfo: 95,
      },
      expectedSales: 3000,
      profitMargin: 59.9,
      difficulty: 'medium',
      marketTrend: 'up',
      competition: 'medium',
    },
    {
      id: '2',
      name: '日本进口美白精华液 30ml 补水保湿淡斑',
      supplier: '深圳优品供应链',
      category: '美妆个护',
      price: 458,
      marketPrice: 599,
      costPrice: 180,
      images: 10,
      addedDate: '2025-11-24',
      aiScore: 92,
      completeness: 95,
      productType: '云仓批发',
      productMode: 'cross-border',
      tags: ['热销', '进口', 'AI推荐'],
      image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc2NDI3OTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      scoreDetails: {
        basicInfo: 95,
        mainImages: 100,
        detailImages: 90,
        momentsMaterial: 100,
        communityMaterial: 95,
        pricingStrategy: 100,
        productVideo: 85,
        skuInfo: 100,
      },
      expectedSales: 2500,
      profitMargin: 60.7,
      difficulty: 'easy',
      marketTrend: 'up',
      competition: 'low',
    },
  ];

  const categories = ['全部', '美妆个护', '保健品', '在线课程', '药品', '本地生活'];
  const supplyMethods = ['一件代发', '云仓批发', '美体批发', '独家授权', 'OEM', '自营平台CPS', '微信小店CPS', '抖店CPS'];
  const allTags = ['热销', '进口', 'AI推荐', '高利润', '市场需求大', '组合装', '礼盒'];

  const filteredProducts = selectionProducts.filter(product => {
    if (filterMode !== 'all' && product.productMode !== filterMode) return false;
    if (filterCategory !== 'all' && product.category !== filterCategory) return false;
    if (filterSupplyMethods.length > 0 && !filterSupplyMethods.includes(product.productType)) return false;
    if (filterTags.length > 0 && !filterTags.some(tag => product.tags.includes(tag))) return false;
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const toggleProductSelection = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-blue-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const renderScoreCell = (
    score: number,
    product: SelectedProduct,
    dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo',
    label: string
  ) => {
    return (
      <button
        className="flex flex-col items-center gap-0.5 hover:bg-gray-100 rounded p-1 transition-colors cursor-pointer group"
      >
        <span className="text-[9px] text-gray-600">{label}</span>
        <span className={`text-xs font-semibold ${score >= 90 ? 'text-green-600' : score >= 75 ? 'text-blue-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'} group-hover:scale-110 transition-transform`}>
          {score}
        </span>
        <div className="w-10 h-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${getScoreColor(score)} transition-all`}
            style={{ width: `${score}%` }}
          />
        </div>
      </button>
    );
  };

  const toggleSupplyMethod = (method: string) => {
    setFilterSupplyMethods(prev =>
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const toggleTag = (tag: string) => {
    setFilterTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      '热销': 'bg-red-500 text-white',
      '进口': 'bg-blue-500 text-white',
      'AI推荐': 'bg-purple-500 text-white',
      '高利润': 'bg-green-500 text-white',
      '市场需求大': 'bg-orange-500 text-white',
      '组合装': 'bg-pink-500 text-white',
      '礼盒': 'bg-indigo-500 text-white',
    };
    return colors[tag] || 'bg-gray-500 text-white';
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">容易</span>;
      case 'medium':
        return <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">中等</span>;
      case 'hard':
        return <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">困难</span>;
      default:
        return null;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />;
      default:
        return <span className="text-gray-500">━</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面标题 */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white px-6 py-8 mb-6 relative overflow-hidden">
        {/* 装饰性背景 */}
        <div className="absolute inset-0 opacity-30">
          {/* 几何背景纹理 */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJWMThoMnYxMnptLTYgMGgtMlYxOGgydjEyem0tNiAwSDEyVjE4aDJ2MTJ6bTYtNmgtMlYxMmgydjEyem02IDBIMzZWMTJoMnYxMnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
          
          {/* AI数据流动效果 */}
          <div className="absolute top-4 right-20 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-6 left-32 w-40 h-40 bg-blue-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          
          {/* 装饰性AI元素 */}
          <div className="absolute top-6 right-40 flex items-center gap-2 text-white/40 text-xs">
            <BarChart3 className="w-4 h-4" />
            <span>实时分析中</span>
          </div>
          
          <div className="absolute bottom-5 right-60 flex items-center gap-2 text-white/40 text-xs">
            <TrendingUp className="w-4 h-4" />
            <span>市场趋势追踪</span>
          </div>
          
          <div className="absolute top-8 left-[40%] flex items-center gap-2 text-white/40 text-xs">
            <Target className="w-4 h-4" />
            <span>智能推荐引擎</span>
          </div>
        </div>
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl mb-1 flex items-center gap-2">
              <span className="font-bold">AI智能选品中心</span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">Beta</span>
            </h1>
            <p className="text-white/90 flex items-center gap-2">
              <span>✨</span>
              <span>AI推荐的精选优质产品，智能市场潜力分析</span>
            </p>
          </div>
        </div>
      </div>

      {/* 搜索和筛选区域 */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-5 space-y-4">
          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="✨ AI智能搜索产品、供应商、品类..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>

          {/* 产品模式筛选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">产品模式:</span>
            <button
              onClick={() => setFilterMode('all')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'all'
                  ? 'bg-gray-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部
            </button>
            <button
              onClick={() => setFilterMode('cross-border')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'cross-border'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🌏 跨境电商
            </button>
            <button
              onClick={() => setFilterMode('cps')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'cps'
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              💰 CPS分销
            </button>
            <button
              onClick={() => setFilterMode('knowledge')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'knowledge'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📚 知识付费
            </button>
            <button
              onClick={() => setFilterMode('medicine')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'medicine'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              💊 药品保健
            </button>
            <button
              onClick={() => setFilterMode('normal')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'normal'
                  ? 'bg-gray-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📦 普通商品
            </button>
            <button
              onClick={() => setFilterMode('local-life')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'local-life'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🏪 本地生活
            </button>
          </div>

          {/* 进货形式筛选 - 多选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">进货形式:</span>
            <div className="flex flex-wrap gap-1">
              {supplyMethods.map(method => (
                <button
                  key={method}
                  onClick={() => toggleSupplyMethod(method)}
                  className={`px-2 py-1 text-[10px] rounded font-medium transition-colors ${
                    filterSupplyMethods.includes(method)
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
            {filterSupplyMethods.length > 0 && (
              <button
                onClick={() => setFilterSupplyMethods([])}
                className="px-2 py-1 text-[10px] bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors font-medium"
              >
                清空
              </button>
            )}
          </div>

          {/* 标签筛选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">标签筛选:</span>
            <div className="flex flex-wrap gap-1">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2 py-1 text-[10px] rounded font-medium transition-colors ${
                    filterTags.includes(tag)
                      ? getTagColor(tag)
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {filterTags.length > 0 && (
              <button
                onClick={() => setFilterTags([])}
                className="px-2 py-1 text-[10px] bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors font-medium"
              >
                清空
              </button>
            )}
          </div>

          {/* 分类筛选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">分类:</span>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilterCategory(category === '全部' ? 'all' : category)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  filterCategory === (category === '全部' ? 'all' : category)
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* 视图切换 */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="text-sm text-gray-600">
              共 <span className="font-semibold text-purple-600">{filteredProducts.length}</span> 个产品
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list'
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 批量操作栏 */}
      {selectedProducts.length > 0 && (
        <div className="px-6 mb-6">
          <div className="bg-purple-50 border-2 border-purple-200 rounded-lg px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">
                已选择 {selectedProducts.length} 个产品
              </span>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm font-medium flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                加入营销计划
              </button>
              <button
                onClick={() => setSelectedProducts([])}
                className="px-4 py-2 bg-white border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium"
              >
                取消选择
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 产品列表 */}
      <div className="px-6 pb-6">
        <div className="space-y-4">
          {filteredProducts.map((product, index) => {
            const isSelected = selectedProducts.includes(product.id);
            const isExpanded = expandedProducts.includes(product.id);

            return (
              <div
                key={product.id}
                className={`bg-white rounded-lg shadow-sm border-2 transition-all ${
                  isSelected ? 'border-purple-500 shadow-md' : 'border-gray-200 hover:shadow-md'
                }`}
              >
                {/* 主要信息区域 */}
                <div className="p-4">
                  <div className="flex gap-4">
                    {/* 选择框和图片 */}
                    <div className="flex flex-col items-start gap-1.5 h-[140px]">
                      {/* 第一行：选择框和纯数字序列号 */}
                      <div className="flex items-center gap-2 w-full">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleProductSelection(product.id)}
                          className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 flex-shrink-0"
                        />
                        <span className="text-[12px] text-gray-700 font-medium">
                          {index + 1}
                        </span>
                      </div>
                      {/* 第二行：产品编号 */}
                      <div className="text-left w-full">
                        <div className="text-[9px] text-gray-500 leading-tight">产品编号</div>
                        <div className="text-[11px] text-gray-900 leading-tight">PS{product.id.padStart(8, '0')}</div>
                      </div>
                      {/* 商品图片 */}
                      <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden group">
                        {product.image ? (
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Package className="w-12 h-12 text-gray-400" />
                        )}
                        {product.isCombo && (
                          <div className="absolute top-1 right-1 bg-orange-500 text-white px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-0.5">
                            <Layers className="w-3 h-3" />
                            组合
                          </div>
                        )}
                        <div className="absolute bottom-1 left-1 bg-black/60 text-white px-1.5 py-0.5 rounded text-[10px]">
                          {product.images}张
                        </div>
                      </div>
                    </div>

                    {/* 产品信息 */}
                    <div className="flex-1 min-w-0">
                      {/* 标题行 */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          {/* 产品标题 */}
                          <h3 className="text-base font-medium text-gray-900 mb-2">{product.name}</h3>
                          
                          {/* 供应商和分类标签行 */}
                          <div className="flex items-center gap-2 mb-2.5 flex-wrap">
                            <div className="flex items-center gap-1 text-gray-500">
                              <Building2 className="w-3.5 h-3.5" />
                              <span className="text-xs">{product.supplier}</span>
                            </div>
                            {product.productMode === 'cross-border' && (
                              <span className="px-2.5 py-0.5 bg-blue-500 text-white text-xs rounded-full flex items-center gap-1">
                                🌐 跨境电商
                              </span>
                            )}
                            {product.productMode === 'cps' && (
                              <span className="px-2.5 py-0.5 bg-purple-500 text-white text-xs rounded-full flex items-center gap-1">
                                💰 CPS分销
                              </span>
                            )}
                            {product.productMode === 'knowledge' && (
                              <span className="px-2.5 py-0.5 bg-indigo-500 text-white text-xs rounded-full flex items-center gap-1">
                                📚 知识付费
                              </span>
                            )}
                            {product.productMode === 'medicine' && (
                              <span className="px-2.5 py-0.5 bg-green-500 text-white text-xs rounded-full flex items-center gap-1">
                                💊 药品保健
                              </span>
                            )}
                            {product.productMode === 'normal' && (
                              <span className="px-2.5 py-0.5 bg-gray-500 text-white text-xs rounded-full flex items-center gap-1">
                                📦 普通商品
                              </span>
                            )}
                            {product.productMode === 'local-life' && (
                              <span className="px-2.5 py-0.5 bg-orange-500 text-white text-xs rounded-full flex items-center gap-1">
                                🏪 本地生活
                              </span>
                            )}
                            <span className="px-2.5 py-1 bg-white text-[rgb(4,103,113)] text-xs rounded border border-gray-300 text-[13px]">
                              {product.category}
                            </span>
                            {getDifficultyBadge(product.difficulty)}
                          </div>

                          {/* 营销模式标签 */}
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              一件代发
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              云仓批发
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              美体批发
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              独家授权
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              OEM
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              自营平台CPS
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              微信小店CPS
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded border border-gray-300">
                              抖店CPS
                            </span>
                          </div>

                          {/* 展开/收起按钮 */}
                          <button
                            onClick={() => {
                              if (isExpanded) {
                                setExpandedProducts(expandedProducts.filter(id => id !== product.id));
                              } else {
                                setExpandedProducts([...expandedProducts, product.id]);
                              }
                            }}
                            className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 mt-1"
                          >
                            {isExpanded ? (
                              <>
                                <span>收起详情</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                </svg>
                              </>
                            ) : (
                              <>
                                <span>展开详情</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </>
                            )}
                          </button>
                        </div>

                        {/* AI评分、完整度、价格和操作按钮 */}
                        <div className="flex flex-col items-end gap-2.5">
                          {/* AI评分和完整度 */}
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-purple-50 rounded-lg">
                              <Sparkles className="w-4 h-4 text-purple-500" />
                              <span className="text-xs text-gray-600">AI评分</span>
                              <span className="text-sm font-bold text-[rgb(0,121,126)]">{product.aiScore}</span>
                            </div>
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 rounded-lg">
                              <FileText className="w-4 h-4 text-blue-500" />
                              <span className="text-xs text-gray-600">完整度</span>
                              <span className="text-sm font-bold text-[rgb(0,103,107)]">{product.completeness}%</span>
                            </div>
                          </div>
                          
                          {/* 关键价格信息 */}
                          <div className="flex gap-2 text-xs">
                            <div className="px-2.5 py-1.5 bg-blue-50 rounded-lg border border-blue-100">
                              <div className="text-[9px] text-gray-500 mb-0.5">成本价</div>
                              <div className="font-bold text-[rgb(0,131,150)] text-sm text-[16px]">¥{product.costPrice}</div>
                            </div>
                            <div className="px-2.5 py-1.5 bg-purple-50 rounded-lg border border-purple-100">
                              <div className="text-[9px] text-gray-500 mb-0.5">售价</div>
                              <div className="font-bold text-[rgb(0,0,0)] text-sm">¥{product.price}</div>
                            </div>
                            <div className="px-2.5 py-1.5 bg-green-50 rounded-lg border border-green-100">
                              <div className="text-[9px] text-gray-500 mb-0.5">利润率</div>
                              <div className="font-bold text-green-600 text-sm">{product.profitMargin}%</div>
                            </div>
                          </div>

                          {/* 市场数据统计 */}
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full text-xs">
                            <div className="flex items-center gap-1">
                              <span className="text-gray-500 text-[10px]">预期销量: </span>
                              <span className="font-bold text-[rgb(0,0,0)]">{product.expectedSales.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-gray-500 text-[10px]">市场趋势: </span>
                              {getTrendIcon(product.marketTrend)}
                            </div>
                            <div>
                              <span className="text-gray-500 text-[10px]">竞争程度: </span>
                              <span className={`font-bold ${
                                product.competition === 'low' ? 'text-green-600' :
                                product.competition === 'medium' ? 'text-yellow-600' : 'text-red-600'
                              }`}>
                                {product.competition === 'low' ? '低' : product.competition === 'medium' ? '中' : '高'}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-500 text-[10px]">加入时间: </span>
                              <span className="font-bold text-[rgb(0,0,0)]">{product.addedDate}</span>
                            </div>
                          </div>

                          {/* 操作按钮 */}
                          <div className="flex gap-2 w-full">
                            <button 
                              onClick={() => {
                                if (onNavigateToCampaign) {
                                  onNavigateToCampaign({
                                    id: product.id,
                                    name: product.name,
                                    category: product.category,
                                    price: product.price,
                                    cost: product.costPrice,
                                    profit: product.price - product.costPrice,
                                    profitMargin: product.profitMargin,
                                    image: product.image || '',
                                  });
                                }
                              }}
                              className="flex-1 px-[10px] py-[4px] bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-1.5 text-sm mx-[10px] my-[4px]"
                            >
                              <Target className="w-4 h-4" />
                              营销计划
                            </button>
                            <button className="flex-1 px-[10px] py-[4px] bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-1.5 text-sm mx-[10px] my-[4px]">
                              <Eye className="w-4 h-4" />
                              查看详情
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 价格信息 - 只在展开时显示 */}
                  {isExpanded && (
                    <>
                      {product.productMode === 'cps' ? (
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2.5 mb-2 mt-2">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm text-gray-600">CPS佣金:</span>
                              <span className="text-xl font-bold text-purple-600">15%</span>
                            </div>
                            <div className="text-sm text-gray-500">
                              按实际成交额结算
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded p-px mb-1 text-xs mt-2">
                          {/* 价格信息 */}
                          <div className="overflow-x-auto">
                            <table className="w-full leading-none border-collapse">
                              {/* 第一行：价格 */}
                              <thead>
                                <tr className="bg-gradient-to-r from-blue-50 to-indigo-50">
                                  <th className="px-1 py-px text-left font-semibold text-gray-900 border-r border-blue-100 leading-none w-10"></th>
                                  <th className="px-1 py-px text-left font-semibold text-blue-900 border-r border-blue-100 leading-none text-[11px]">结算价</th>
                                  <th className="px-1 py-px text-left font-semibold text-indigo-900 border-r border-blue-100 leading-none text-[10px]">供货价</th>
                                  <th className="px-1 py-px text-left font-semibold text-purple-900 border-r border-blue-100 leading-none text-[10px]">建议成交价</th>
                                  <th className="px-1 py-px text-left font-semibold text-orange-900 border-r border-blue-100 leading-none text-[12px]">市场价</th>
                                  <th className="px-1 py-px text-left font-semibold text-pink-900 border-r border-blue-100 leading-none w-32 text-[11px]">建议营销价</th>
                                  <th className="px-1 py-px text-left font-semibold text-amber-900 border-r border-blue-100 leading-none text-[11px]">促销政策</th>
                                  <th className="px-1 py-px text-left font-semibold text-green-900 leading-none text-[11px]">建议渠道分销模式参考</th>
                                </tr>
                              </thead>
                              <tbody>
                                {/* 价格行 */}
                                <tr className="bg-white border-b border-gray-100">
                                  <td className="px-1 py-px border-r border-gray-100 w-10 text-[14px]">
                                    <span className="font-semibold text-gray-700 leading-none block">价格</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-blue-600 leading-none block">¥{(product.costPrice * 0.95).toFixed(2)}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-indigo-600 leading-none block">¥{product.costPrice}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-purple-600 leading-none block">¥{product.price}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                    <span className="font-bold text-orange-600 leading-none">¥{product.marketPrice}</span>
                                    <span className="ml-0.5 text-red-500 leading-none">省¥{(product.marketPrice - product.price).toFixed(2)}</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 w-32 text-[14px]">
                                    <div className="flex flex-wrap gap-px text-[10px]">
                                      {product.tierPrices && product.tierPrices.length > 0 ? (
                                        product.tierPrices.map((tier, index) => (
                                          <span key={index} className="inline-block bg-pink-50 text-pink-700 px-0.5 rounded leading-none">
                                            {tier.minQty}-{tier.maxQty || '∞'}件: ¥{tier.price}
                                          </span>
                                        ))
                                      ) : (
                                        <span className="text-pink-600 font-bold leading-none block">¥{(product.price * 0.95).toFixed(2)}</span>
                                      )}
                                    </div>
                                  </td>
                                  <td className="px-1 py-px border-r border-gray-100 text-[14px]">
                                    <div>
                                      <div className="text-amber-700 font-semibold leading-none text-[11px]">🎁 促销政策</div>
                                      <div className="text-gray-600 leading-none text-[8px] px-[0px] py-[2px]">• 首单立减10元</div>
                                      <div className="text-gray-600 leading-none text-[9px] px-[0px] py-[2px]">• 满500送50</div>
                                      <div className="text-gray-600 leading-none text-[9px] px-[0px] py-[2px] mx-[0px] my-[2px]">• 会员专享9折</div>
                                    </div>
                                  </td>
                                  <td className="px-1 py-px text-[14px]">
                                    <div className="grid grid-cols-2 gap-px">
                                      {/* 线上渠道 */}
                                      <div>
                                        <div className="text-purple-700 font-semibold leading-none text-[11px]">📱 线上渠道</div>
                                        <div>
                                          <div className="text-gray-600 leading-none text-[8px] px-[0px] py-[2px] mx-[0px] my-[2px]">淘宝/京东: 15% 佣金</div>
                                          <div className="text-gray-600 leading-none px-[0px] py-[2px] text-[8px]">抖音/快手: 20% 佣金</div>
                                          <div className="text-gray-600 leading-none px-[0px] py-[2px] text-[9px]">小红书: 18% 佣金</div>
                                        </div>
                                      </div>
                                      {/* 线下渠道 */}
                                      <div>
                                        <div className="text-blue-700 font-semibold leading-none text-[12px]">🏪 线下渠道</div>
                                        <div>
                                          <div className="text-gray-600 leading-none text-[8px] mx-[0px] my-[2px] px-[0px] py-[2px]">一级代理: 30% 利润</div>
                                          <div className="text-gray-600 leading-none text-[8px] px-[0px] py-[2px]">二级代理: 20% 利润</div>
                                          <div className="text-gray-600 leading-none text-[8px] px-[0px] py-[2px]">终端零售: 40% 利润</div>
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                                {/* 利润行 */}
                                <tr className="bg-gradient-to-r from-green-50 to-emerald-50">
                                  <td className="px-1 py-px border-r border-green-100 w-10 text-[14px]">
                                    <span className="text-gray-700 font-semibold leading-none block">利润</span>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-green-700 font-semibold leading-none block text-[14px]">¥{(product.costPrice * 0.95 - product.costPrice).toFixed(2)}</span>
                                    <div className="text-green-600 leading-none text-[14px]">(-5%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-green-700 font-semibold leading-none block text-[14px]">¥0</span>
                                    <div className="text-green-600 leading-none text-[14px]">(0%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-green-700 font-semibold leading-none block text-[14px]">¥{(product.price - product.costPrice).toFixed(2)}</span>
                                    <div className="text-green-600 leading-none text-[14px]">({((product.price - product.costPrice) / product.price * 100).toFixed(1)}%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <span className="text-green-700 font-semibold leading-none block text-[14px]">¥{(product.marketPrice - product.costPrice).toFixed(2)}</span>
                                    <div className="text-green-600 leading-none text-[14px]">({(((product.marketPrice - product.costPrice) / product.costPrice) * 100).toFixed(1)}%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100 w-32">
                                    <span className="text-green-700 font-semibold leading-none block text-[14px]">¥{(product.price * 0.95 - product.costPrice).toFixed(2)}</span>
                                    <div className="text-green-600 leading-none text-[14px]">({(((product.price * 0.95 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%)</div>
                                  </td>
                                  <td className="px-1 py-px border-r border-green-100">
                                    <div className="text-green-700 font-semibold leading-none text-[14px]">¥{(product.price * 0.9 - product.costPrice).toFixed(2)}</div>
                                  </td>
                                  <td className="px-1 py-px text-[14px]">
                                    <div className="grid grid-cols-2 gap-px">
                                      <div className="text-green-700 font-semibold leading-none">{(((product.price * 0.17 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%</div>
                                      <div className="text-green-700 font-semibold leading-none">{(((product.price * 0.30 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%</div>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* 8个评分维度 */}
                      <div className="grid grid-cols-3 gap-1.5">
                        {/* 基础商品信息模块 */}
                        <div className="bg-blue-50 rounded p-1 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors">
                          <p className="text-[10px] font-semibold text-blue-800 mb-0.5">📦 基础商品信息</p>
                          <div className="flex gap-0.5 text-[10px]">
                            {renderScoreCell(product.scoreDetails.basicInfo, product, 'basicInfo', '基础')}
                            {renderScoreCell(product.scoreDetails.mainImages, product, 'mainImages', '主图')}
                            {renderScoreCell(product.scoreDetails.detailImages, product, 'detailImages', '详情')}
                            {renderScoreCell(product.scoreDetails.skuInfo, product, 'skuInfo', 'SKU')}
                          </div>
                        </div>

                        {/* 商品营销策略及定价 */}
                        <div className="bg-green-50 rounded p-1 border border-green-200 cursor-pointer hover:bg-green-100 transition-colors">
                          <p className="text-[10px] font-semibold text-green-800 mb-0.5">💰 商品营销策略及定价</p>
                          <div className="flex gap-0.5 text-[10px]">
                            {renderScoreCell(product.scoreDetails.pricingStrategy, product, 'pricingStrategy', '定价策略')}
                          </div>
                        </div>

                        {/* 营销推广素材模块 */}
                        <div className="bg-purple-50 rounded p-1 border border-purple-200 cursor-pointer hover:bg-purple-100 transition-colors">
                          <p className="text-[10px] font-semibold text-purple-800 mb-0.5">🎨 营销推广素材</p>
                          <div className="flex gap-0.5 text-[10px]">
                            {renderScoreCell(product.scoreDetails.momentsMaterial, product, 'momentsMaterial', '朋友圈')}
                            {renderScoreCell(product.scoreDetails.communityMaterial, product, 'communityMaterial', '社群')}
                            {renderScoreCell(product.scoreDetails.productVideo, product, 'productVideo', '视频')}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {filteredProducts.length === 0 && (
        <div className="px-6 pb-6">
          <div className="bg-white rounded-lg p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">暂无符合条件的产品</p>
          </div>
        </div>
      )}
    </div>
  );
}