import { motion } from "motion/react";
import { useState } from "react";
import {
  Package,
  Search,
  Filter,
  Star,
  TrendingUp,
  ShoppingCart,
  Eye,
  Heart,
  Share2,
  Download,
  Sparkles,
  Zap,
  Target,
  Award,
  CheckCircle,
  ArrowLeft,
  Grid3x3,
  List,
  SlidersHorizontal,
  Globe,
  DollarSign,
  Users,
  Crown,
  Building2,
  Server,
  Store,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface UnifiedProductSelectionProps {
  onBack?: () => void;
}

interface Product {
  id: string;
  name: string;
  image: string;
  supplier: string;
  supplierLevel: 'super-eco' | 'eco' | 'saas';
  category: string;
  price: number;
  marketPrice: number;
  profit: number;
  profitRate: number;
  rating: number;
  sales: number;
  stock: number;
  aiScore: number;
  trend: 'rising' | 'stable' | 'falling';
  tags: string[];
  isHot: boolean;
  isNew: boolean;
  canAccess: boolean;
}

export function UnifiedProductSelection({ onBack }: UnifiedProductSelectionProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSupplierLevel, setFilterSupplierLevel] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'ai' | 'profit' | 'sales' | 'price'>('ai');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  // 模拟产品数据
  const products: Product[] = [
    {
      id: '1',
      name: '日本进口美白精华液 30ml 玻尿酸补水',
      image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?w=400',
      supplier: '深圳优品供应链',
      supplierLevel: 'super-eco',
      category: '美妆个护',
      price: 299,
      marketPrice: 399,
      profit: 89,
      profitRate: 42,
      rating: 4.9,
      sales: 15234,
      stock: 2450,
      aiScore: 96,
      trend: 'rising',
      tags: ['热销', '进口', 'AI推荐', '高利润'],
      isHot: true,
      isNew: false,
      canAccess: true,
    },
    {
      id: '2',
      name: '蓝牙降噪耳机 专业版 长续航无线',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      supplier: '北京数码科技',
      supplierLevel: 'eco',
      category: '数码3C',
      price: 599,
      marketPrice: 899,
      profit: 180,
      profitRate: 43,
      rating: 4.8,
      sales: 8932,
      stock: 1256,
      aiScore: 94,
      trend: 'rising',
      tags: ['热销', '降噪', 'AI推荐'],
      isHot: true,
      isNew: false,
      canAccess: true,
    },
    {
      id: '3',
      name: '有机燕麦片 即食款 500g 营养早餐',
      image: 'https://images.unsplash.com/photo-1574856344991-aaa31b6f4ce3?w=400',
      supplier: '上海食品供应商',
      supplierLevel: 'saas',
      category: '食品饮料',
      price: 89,
      marketPrice: 129,
      profit: 28,
      profitRate: 46,
      rating: 4.7,
      sales: 23456,
      stock: 5678,
      aiScore: 91,
      trend: 'stable',
      tags: ['有机', '营养', '高复购'],
      isHot: false,
      isNew: true,
      canAccess: true,
    },
    {
      id: '4',
      name: '时尚运动背包 防水款 大容量旅行包',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      supplier: '杭州服饰有限公司',
      supplierLevel: 'eco',
      category: '服装鞋包',
      price: 159,
      marketPrice: 259,
      profit: 58,
      profitRate: 57,
      rating: 4.6,
      sales: 5678,
      stock: 890,
      aiScore: 88,
      trend: 'stable',
      tags: ['时尚', '实用'],
      isHot: false,
      isNew: true,
      canAccess: true,
    },
    {
      id: '5',
      name: '儿童益智积木套装 3-6岁早教玩具',
      image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
      supplier: '成都母婴用品',
      supplierLevel: 'saas',
      category: '母婴用品',
      price: 199,
      marketPrice: 299,
      profit: 68,
      profitRate: 52,
      rating: 4.9,
      sales: 12345,
      stock: 1890,
      aiScore: 93,
      trend: 'rising',
      tags: ['益智', '安全', 'AI推荐'],
      isHot: true,
      isNew: false,
      canAccess: true,
    },
    {
      id: '6',
      name: '护肤三件套礼盒装 精华+面霜+眼霜',
      image: 'https://images.unsplash.com/photo-1664849173063-8d8244ac3933?w=400',
      supplier: '广州美妆集团',
      supplierLevel: 'super-eco',
      category: '美妆个护',
      price: 598,
      marketPrice: 899,
      profit: 220,
      profitRate: 58,
      rating: 4.8,
      sales: 6789,
      stock: 456,
      aiScore: 95,
      trend: 'rising',
      tags: ['礼盒', '高利润', 'AI推荐', '组合装'],
      isHot: true,
      isNew: true,
      canAccess: true,
    },
  ];

  const categories = ['all', '美妆个护', '数码3C', '食品饮料', '服装鞋包', '母婴用品'];
  
  const supplierLevels = [
    { value: 'all', label: '全部层级', icon: Globe },
    { value: 'super-eco', label: '超级生态', icon: Crown },
    { value: 'eco', label: '生态级', icon: Building2 },
    { value: 'saas', label: 'SAAS级', icon: Server },
  ];

  const getSupplierLevelConfig = (level: string) => {
    switch (level) {
      case 'super-eco':
        return { label: '超级生态', color: 'bg-yellow-100 text-yellow-700', icon: Crown };
      case 'eco':
        return { label: '生态级', color: 'bg-purple-100 text-purple-700', icon: Building2 };
      case 'saas':
        return { label: 'SAAS级', color: 'bg-blue-100 text-blue-700', icon: Server };
      default:
        return { label: '未知', color: 'bg-gray-100 text-gray-700', icon: Store };
    }
  };

  const filteredProducts = products
    .filter((p) => filterCategory === 'all' || p.category === filterCategory)
    .filter((p) => filterSupplierLevel === 'all' || p.supplierLevel === filterSupplierLevel)
    .filter((p) => searchQuery === '' || p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      switch (sortBy) {
        case 'ai':
          return b.aiScore - a.aiScore;
        case 'profit':
          return b.profitRate - a.profitRate;
        case 'sales':
          return b.sales - a.sales;
        case 'price':
          return a.price - b.price;
        default:
          return 0;
      }
    });

  const toggleProductSelection = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回供应链中心
        </button>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-purple-200 shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  统一选品中心
                </h1>
                <p className="text-gray-600 mt-1">聚合所有身份可用的供应商产品 · AI智能推荐</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {selectedProducts.length > 0 && (
                <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all font-semibold">
                  <ShoppingCart className="w-5 h-5" />
                  批量加入商城 ({selectedProducts.length})
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI推荐横幅 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-2xl p-6 text-white shadow-xl mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">🎯 AI为您推荐 6 款高潜力产品</h3>
            <p className="text-white/90">
              基于市场趋势、利润率、销售数据和您的身份权限，AI智能筛选出最适合的产品
            </p>
          </div>
          <button className="px-6 py-3 bg-white text-purple-600 rounded-xl hover:shadow-lg transition-all font-semibold">
            查看AI分析报告
          </button>
        </div>
      </motion.div>

      {/* 筛选和搜索栏 */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
        <div className="space-y-4">
          {/* 搜索框 */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="✨ AI智能搜索产品名称、供应商..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-purple-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>

          {/* 筛选选项 */}
          <div className="flex flex-wrap items-center gap-4">
            {/* 分类筛选 */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">分类:</span>
              <div className="flex gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      filterCategory === cat
                        ? 'bg-purple-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat === 'all' ? '全部' : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-6 w-px bg-gray-300" />

            {/* 供应商层级筛选 */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">供应商层级:</span>
              <div className="flex gap-2">
                {supplierLevels.map((level) => {
                  const Icon = level.icon;
                  return (
                    <button
                      key={level.value}
                      onClick={() => setFilterSupplierLevel(level.value)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        filterSupplierLevel === level.value
                          ? 'bg-blue-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {level.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-6 w-px bg-gray-300" />

            {/* 排序 */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">排序:</span>
              <div className="flex gap-2">
                {[
                  { value: 'ai', label: 'AI推荐', icon: Sparkles },
                  { value: 'profit', label: '利润率', icon: DollarSign },
                  { value: 'sales', label: '销量', icon: TrendingUp },
                  { value: 'price', label: '价格', icon: Target },
                ].map((sort) => {
                  const Icon = sort.icon;
                  return (
                    <button
                      key={sort.value}
                      onClick={() => setSortBy(sort.value as any)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        sortBy === sort.value
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {sort.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 产品列表 */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => {
            const levelConfig = getSupplierLevelConfig(product.supplierLevel);
            const LevelIcon = levelConfig.icon;
            const isSelected = selectedProducts.includes(product.id);

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border-2 ${
                  isSelected ? 'border-purple-500' : 'border-transparent'
                }`}
              >
                {/* 产品图片 */}
                <div className="relative h-64 bg-gray-100">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* 标签 */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isHot && (
                      <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full font-semibold">
                        🔥 热销
                      </span>
                    )}
                    {product.isNew && (
                      <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full font-semibold">
                        ✨ 新品
                      </span>
                    )}
                  </div>

                  {/* AI评分 */}
                  <div className="absolute top-3 right-3 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    AI {product.aiScore}
                  </div>

                  {/* 选择框 */}
                  <div className="absolute bottom-3 right-3">
                    <button
                      onClick={() => toggleProductSelection(product.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-purple-500 text-white'
                          : 'bg-white/90 text-gray-600 hover:bg-white'
                      }`}
                    >
                      {isSelected ? <CheckCircle className="w-5 h-5" /> : <div className="w-5 h-5 border-2 border-current rounded-full" />}
                    </button>
                  </div>
                </div>

                {/* 产品信息 */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-900 line-clamp-2 flex-1">{product.name}</h3>
                  </div>

                  {/* 供应商 */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${levelConfig.color}`}>
                      <LevelIcon className="w-3 h-3" />
                      {levelConfig.label}
                    </span>
                    <span className="text-sm text-gray-600">{product.supplier}</span>
                  </div>

                  {/* 价格和利润 */}
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-purple-600">¥{product.price}</span>
                        <span className="text-sm text-gray-400 line-through">¥{product.marketPrice}</span>
                      </div>
                      <div className="text-xs text-green-600 font-semibold mt-1">
                        利润 ¥{product.profit} · {product.profitRate}%
                      </div>
                    </div>
                  </div>

                  {/* 评分和销量 */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">{product.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ShoppingCart className="w-4 h-4" />
                      <span>{(product.sales / 1000).toFixed(1)}K销量</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      <span>{product.stock}库存</span>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all font-semibold text-sm">
                      加入商城
                    </button>
                    <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                      <Eye className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProducts.map((product, index) => {
            const levelConfig = getSupplierLevelConfig(product.supplierLevel);
            const LevelIcon = levelConfig.icon;
            const isSelected = selectedProducts.includes(product.id);

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 ${
                  isSelected ? 'border-purple-500' : 'border-transparent'
                }`}
              >
                <div className="flex gap-6">
                  {/* 产品图片 */}
                  <div className="relative w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      AI {product.aiScore}
                    </div>
                  </div>

                  {/* 产品信息 */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                        <div className="flex items-center gap-3">
                          <span className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${levelConfig.color}`}>
                            <LevelIcon className="w-3 h-3" />
                            {levelConfig.label}
                          </span>
                          <span className="text-sm text-gray-600">{product.supplier}</span>
                          <span className="text-sm text-gray-400">·</span>
                          <span className="text-sm text-gray-600">{product.category}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleProductSelection(product.id)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-purple-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {isSelected ? <CheckCircle className="w-6 h-6" /> : <div className="w-6 h-6 border-2 border-current rounded-full" />}
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-6 mb-4">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">售价</p>
                        <p className="text-2xl font-bold text-purple-600">¥{product.price}</p>
                        <p className="text-xs text-gray-400 line-through">¥{product.marketPrice}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">利润</p>
                        <p className="text-2xl font-bold text-green-600">¥{product.profit}</p>
                        <p className="text-xs text-green-600">{product.profitRate}%利润率</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">销量</p>
                        <p className="text-2xl font-bold text-gray-900">{(product.sales / 1000).toFixed(1)}K</p>
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          {product.rating} 评分
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">库存</p>
                        <p className="text-2xl font-bold text-gray-900">{product.stock}</p>
                        <p className="text-xs text-gray-600">件可售</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all font-semibold">
                        加入商城
                      </button>
                      <button className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium flex items-center gap-2">
                        <Eye className="w-5 h-5" />
                        查看详情
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 空状态 */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">没有找到符合条件的产品</h3>
          <p className="text-gray-600">请尝试调整筛选条件</p>
        </div>
      )}
    </div>
  );
}
