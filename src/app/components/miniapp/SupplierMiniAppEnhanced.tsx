import { useState } from 'react';
import {
  Home,
  Package,
  TrendingUp,
  User,
  Share2,
  Upload,
  DollarSign,
  Award,
  Star,
  CheckCircle,
  Clock,
  ShoppingBag,
  FileText,
  Image as ImageIcon,
  Sparkles,
  Gift,
  Users,
  BarChart3,
  Settings,
  Bell,
  ChevronRight,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  AlertCircle,
  TrendingDown,
  Zap,
  Target,
  Calendar,
  MessageSquare,
  ThumbsUp,
  Video,
  Layers,
  Tag,
  Percent,
  LayoutGrid,
  List,
} from 'lucide-react';

type MiniAppPage = 
  | 'home' 
  | 'products' 
  | 'earnings' 
  | 'profile' 
  | 'invite' 
  | 'upload' 
  | 'ai-optimize'
  | 'product-detail'
  | 'ai-optimize-detail'
  | 'withdraw'
  | 'data-analysis'
  | 'supply-pending'
  | 'supply-center'
  | 'supply-selection'
  | 'suppliers'
  | 'supplier-review';

interface Product {
  id: string;
  name: string;
  price: number;
  sales: number;
  stock: number;
  status: 'active' | 'review' | 'draft' | 'rejected';
  image: string;
  aiScore: number;
  views: number;
  conversion: number;
  scoreDetails: {
    basicInfo: number;
    mainImage: number;
    detailPage: number;
    momentsMaterial: number;
    communityContent: number;
    pricing: number;
    video: number;
    sku: number;
  };
}

interface Earnings {
  today: number;
  week: number;
  month: number;
  total: number;
  inviteReward: number;
  salesCommission: number;
  pending: number;
}

export function SupplierMiniAppEnhanced() {
  const [currentPage, setCurrentPage] = useState<MiniAppPage>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeSection, setActiveSection] = useState<'supply-pending' | 'supply-center' | 'suppliers' | 'supplier-review' | null>(null);
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedScoreRange, setSelectedScoreRange] = useState('all');
  const [selectedSupplier, setSelectedSupplier] = useState('all');

  // 模拟数据
  const supplierInfo = {
    name: '优品国际贸易',
    level: 'A+',
    score: 92,
    avatar: 'from-blue-500 to-indigo-500',
    verifiedDate: '2024-10-15',
  };

  const stats = {
    products: 156,
    activeSales: 3456,
    monthRevenue: 285000,
    invites: 12,
    todayOrders: 45,
    views: 8923,
  };

  const earnings: Earnings = {
    today: 1250,
    week: 8500,
    month: 28500,
    total: 185000,
    inviteReward: 45000,
    salesCommission: 140000,
    pending: 3200,
  };

  const products: Product[] = [
    {
      id: '1',
      name: 'NMN抗衰老胶囊 60粒',
      price: 299,
      sales: 3456,
      stock: 1250,
      status: 'active',
      image: 'from-blue-500 to-indigo-500',
      aiScore: 92,
      views: 12450,
      conversion: 8.5,
      scoreDetails: {
        basicInfo: 95,
        mainImage: 90,
        detailPage: 88,
        momentsMaterial: 92,
        communityContent: 90,
        pricing: 95,
        video: 85,
        sku: 98,
      },
    },
    {
      id: '2',
      name: '日本进口胶原蛋白粉',
      price: 458,
      sales: 2341,
      stock: 560,
      status: 'active',
      image: 'from-pink-500 to-rose-500',
      aiScore: 88,
      views: 9823,
      conversion: 7.2,
      scoreDetails: {
        basicInfo: 90,
        mainImage: 85,
        detailPage: 90,
        momentsMaterial: 88,
        communityContent: 85,
        pricing: 90,
        video: 80,
        sku: 95,
      },
    },
    {
      id: '3',
      name: '维生素C咀嚼片',
      price: 89,
      sales: 0,
      stock: 0,
      status: 'review',
      image: 'from-orange-500 to-red-500',
      aiScore: 65,
      views: 0,
      conversion: 0,
      scoreDetails: {
        basicInfo: 70,
        mainImage: 60,
        detailPage: 55,
        momentsMaterial: 65,
        communityContent: 60,
        pricing: 75,
        video: 50,
        sku: 85,
      },
    },
    {
      id: '4',
      name: '深海鱼油软胶囊',
      price: 198,
      sales: 1234,
      stock: 890,
      status: 'active',
      image: 'from-green-500 to-emerald-500',
      aiScore: 95,
      views: 15678,
      conversion: 9.8,
      scoreDetails: {
        basicInfo: 98,
        mainImage: 95,
        detailPage: 92,
        momentsMaterial: 95,
        communityContent: 95,
        pricing: 95,
        video: 92,
        sku: 98,
      },
    },
  ];

  // 获取评分颜色
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-50';
    if (score >= 75) return 'bg-blue-50';
    if (score >= 60) return 'bg-yellow-50';
    return 'bg-red-50';
  };

  const renderHomePage = () => (
    <div className="pb-20">
      {/* 顶部横幅 */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-16 h-16 bg-gradient-to-br ${supplierInfo.avatar} rounded-full flex items-center justify-center text-2xl shadow-lg`}>
              🏢
            </div>
            <div>
              <h2 className="text-lg font-semibold">{supplierInfo.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2 py-0.5 bg-white/20 rounded text-xs">等级 {supplierInfo.level}</span>
                <span className="px-2 py-0.5 bg-white/20 rounded text-xs flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {supplierInfo.score}分
                </span>
              </div>
            </div>
          </div>
          <button className="p-2 bg-white/20 rounded-lg">
            <Bell className="w-5 h-5" />
          </button>
        </div>

        {/* 数据卡片 */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{stats.products}</p>
            <p className="text-xs text-blue-100 mt-1">产品数</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{stats.activeSales}</p>
            <p className="text-xs text-blue-100 mt-1">总销量</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{(stats.monthRevenue / 10000).toFixed(0)}万</p>
            <p className="text-xs text-blue-100 mt-1">月营收</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold">{stats.todayOrders}</p>
            <p className="text-xs text-blue-100 mt-1">今日订单</p>
          </div>
        </div>
      </div>

      {/* 快捷操作 */}
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* 收益横幅 */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 pb-6">
          <div className="flex items-center justify-between text-white mb-3">
            <span className="text-sm opacity-90">今日收益</span>
            <button
              onClick={() => setCurrentPage('earnings')}
              className="text-xs opacity-90 hover:opacity-100"
            >
              详情 →
            </button>
          </div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-white">¥{earnings.today.toLocaleString()}</span>
            <span className="text-sm text-green-300">+12.5%</span>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
              <div className="text-xs text-white/70">本周</div>
              <div className="text-sm font-bold text-white">¥{(earnings.week / 1000).toFixed(1)}k</div>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
              <div className="text-xs text-white/70">本月</div>
              <div className="text-sm font-bold text-white">¥{(earnings.month / 1000).toFixed(1)}k</div>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
              <div className="text-xs text-white/70">待结算</div>
              <div className="text-sm font-bold text-white">¥{(earnings.pending / 1000).toFixed(1)}k</div>
            </div>
          </div>
        </div>

        {/* AI供应链快捷入口 */}
        <div className="px-4 -mt-4">
          <div className="bg-white rounded-xl shadow-md p-4 mb-4">
            <div className="grid grid-cols-4 gap-3">
              <button
                onClick={() => setActiveSection('supply-pending')}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-lg transition-all ${
                  activeSection === 'supply-pending' 
                    ? 'bg-purple-50' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="relative">
                  <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-[10px] text-white font-bold">3</span>
                  </div>
                </div>
                <span className="text-[11px] text-gray-700">待审核</span>
              </button>

              <button
                onClick={() => setActiveSection('supply-center')}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-lg transition-all ${
                  activeSection === 'supply-center' 
                    ? 'bg-green-50' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="w-11 h-11 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <span className="text-[11px] text-gray-700">供品中心</span>
              </button>

              <button
                onClick={() => setCurrentPage('supply-selection')}
                className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-gray-50"
              >
                <div className="relative">
                  <div className="w-11 h-11 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -top-0.5 -right-0.5 px-1 bg-red-500 rounded-full">
                    <span className="text-[9px] text-white font-bold">HOT</span>
                  </div>
                </div>
                <span className="text-[11px] text-gray-700">选品中心</span>
              </button>

              <button
                onClick={() => setActiveSection('suppliers')}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-lg transition-all ${
                  activeSection === 'suppliers' 
                    ? 'bg-blue-50' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-[11px] text-gray-700">供应商</span>
              </button>
            </div>

            {/* 次要功能横排 */}
            <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100 overflow-x-auto">
              <button
                onClick={() => setCurrentPage('ai-optimize')}
                className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 bg-orange-50 hover:bg-orange-100 rounded-lg"
              >
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span className="text-xs text-orange-900">AI优化</span>
              </button>
              <button
                onClick={() => setCurrentPage('upload')}
                className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 bg-violet-50 hover:bg-violet-100 rounded-lg"
              >
                <Upload className="w-4 h-4 text-violet-600" />
                <span className="text-xs text-violet-900">上传产品</span>
              </button>
              <button
                onClick={() => setCurrentPage('invite')}
                className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 bg-pink-50 hover:bg-pink-100 rounded-lg"
              >
                <Share2 className="w-4 h-4 text-pink-600" />
                <span className="text-xs text-pink-900">邀请有礼</span>
              </button>
            </div>
          </div>

          {/* AI优化提示 */}
          {products.filter(p => p.aiScore < 85).length > 0 && !activeSection && (
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 mb-4 text-white shadow-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-8 h-8 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-bold mb-1">
                    {products.filter(p => p.aiScore < 85).length} 个产品待优化
                  </div>
                  <div className="text-sm opacity-90">建议使用AI优化提升评分</div>
                </div>
                <button
                  onClick={() => setCurrentPage('ai-optimize')}
                  className="px-3 py-1.5 bg-white text-orange-600 rounded-lg text-xs font-bold whitespace-nowrap"
                >
                  去优化
                </button>
              </div>
            </div>
          )}

          {/* 内容展示区域 */}
          {activeSection && (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* 工具栏 */}
              <div className="border-b border-gray-100 bg-gray-50">
                <div className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveSection(null)}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      ← 返回
                    </button>
                    <span className="text-sm font-medium text-gray-900">
                      {activeSection === 'supply-pending' && '待审核产品'}
                      {activeSection === 'supply-center' && '供品中心'}
                      {activeSection === 'suppliers' && '供应商管理'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {activeSection === 'supply-pending' && (
                      <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`p-1.5 rounded ${showFilters ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
                      >
                        <Filter className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => setViewMode('card')}
                      className={`p-1.5 rounded ${viewMode === 'card' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 搜索栏 - 仅待审核页面显示 */}
                {activeSection === 'supply-pending' && (
                  <div className="px-3 pb-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="✨ AI智能搜索产品、供应商..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 border-2 border-purple-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
                      />
                    </div>
                  </div>
                )}

                {/* 筛选器 - 仅待审核页面显示 */}
                {activeSection === 'supply-pending' && showFilters && (
                  <div className="px-3 pb-3 border-t border-gray-100 pt-3 space-y-2">
                    <div>
                      <label className="text-xs text-gray-600 mb-1 block">分类</label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-blue-400"
                      >
                        <option value="all">全部分类</option>
                        <option value="supplement">保健品</option>
                        <option value="cosmetic">美妆护肤</option>
                        <option value="food">食品饮料</option>
                        <option value="cross-border">跨境产品</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 mb-1 block">评分范围</label>
                      <select
                        value={selectedScoreRange}
                        onChange={(e) => setSelectedScoreRange(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-blue-400"
                      >
                        <option value="all">全部评分</option>
                        <option value="90-100">90-100分 优秀</option>
                        <option value="80-89">80-89分 良好</option>
                        <option value="70-79">70-79分 中等</option>
                        <option value="0-69">0-69分 待优化</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-gray-600 mb-1 block">供应商</label>
                      <select
                        value={selectedSupplier}
                        onChange={(e) => setSelectedSupplier(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-blue-400"
                      >
                        <option value="all">全部供应商</option>
                        <option value="supplier1">优品国际贸易</option>
                        <option value="supplier2">华美进出口</option>
                        <option value="supplier3">天成供应链</option>
                      </select>
                    </div>

                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                        setSelectedScoreRange('all');
                        setSelectedSupplier('all');
                      }}
                      className="w-full py-1.5 text-xs text-blue-600 hover:text-blue-700"
                    >
                      清除筛选
                    </button>
                  </div>
                )}
              </div>

              {/* 产品列表 */}
              <div className="p-3">
                {activeSection === 'supply-pending' && (
                  <div className={viewMode === 'card' ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
                    {products.filter(p => p.status === 'review').map((product) => (
                      viewMode === 'card' ? (
                        <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-2 hover:border-purple-300 transition-colors">
                          <div className={`w-full aspect-square bg-gradient-to-br ${product.image} rounded-lg mb-2 flex items-center justify-center relative`}>
                            <Package className="w-8 h-8 text-white opacity-50" />
                            <div className="absolute top-1 right-1 flex flex-col gap-1">
                              <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[9px] rounded">保健品</span>
                            </div>
                          </div>
                          <div className="text-xs font-medium text-gray-900 mb-1 line-clamp-2">{product.name}</div>
                          
                          {/* 价格和评分 */}
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-bold text-red-600">¥{product.price}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${getScoreBgColor(product.aiScore)} ${getScoreColor(product.aiScore)}`}>
                              {product.aiScore}分
                            </span>
                          </div>

                          {/* 详细信息 */}
                          <div className="space-y-1 mb-2 text-[10px] text-gray-600">
                            <div className="flex items-center justify-between">
                              <span>供应商</span>
                              <span className="font-medium">优品国际</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>库存</span>
                              <span className="font-medium">{product.stock}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>完整度</span>
                              <span className="font-medium text-green-600">85%</span>
                            </div>
                          </div>

                          {/* 标签 */}
                          <div className="flex gap-1 mb-2 flex-wrap">
                            <span className="px-1.5 py-0.5 bg-purple-50 text-purple-600 text-[9px] rounded">知识库</span>
                            <span className="px-1.5 py-0.5 bg-orange-50 text-orange-600 text-[9px] rounded">AI优化</span>
                          </div>

                          {/* 操作按钮 */}
                          <div className="flex gap-1">
                            <button className="flex-1 py-1 bg-green-500 text-white rounded text-[11px] hover:bg-green-600">通过</button>
                            <button className="flex-1 py-1 bg-gray-100 text-gray-700 rounded text-[11px] hover:bg-gray-200">拒绝</button>
                          </div>
                        </div>
                      ) : (
                        <div key={product.id} className="flex gap-3 p-0 bg-white rounded-lg overflow-hidden shadow-sm">
                          {/* 产品图片 */}
                          <div className="relative flex-shrink-0">
                            <div className={`w-[140px] h-[140px] bg-gradient-to-br ${product.image} rounded-lg flex items-center justify-center`}>
                              <Package className="w-12 h-12 text-white opacity-50" />
                            </div>
                            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-0.5 rounded text-[10px]">
                              审阅
                            </div>
                          </div>

                          {/* 产品信息区域 */}
                          <div className="flex-1 py-2 pr-2 flex flex-col">
                            {/* 标题 */}
                            <h3 className="text-sm font-medium text-gray-900 mb-1.5 line-clamp-1">{product.name}</h3>
                            
                            {/* 供应商 */}
                            <div className="flex items-center gap-1.5 mb-2">
                              <div className="w-3.5 h-3.5 bg-blue-100 rounded-sm flex items-center justify-center">
                                <Users className="w-2.5 h-2.5 text-blue-600" />
                              </div>
                              <span className="text-[11px] text-gray-600">深圳优品供应链</span>
                            </div>

                            {/* 分类标签行 */}
                            <div className="flex items-center gap-1.5 mb-2">
                              <span className="px-2 py-0.5 bg-blue-500 text-white text-[10px] rounded-full flex items-center gap-0.5">
                                🌐 跨境电商
                              </span>
                              <span className="px-2 py-0.5 bg-white text-gray-700 text-[10px] rounded border border-gray-300">
                                个人护肤
                              </span>
                            </div>

                            {/* 营销模式标签 */}
                            <div className="flex flex-wrap gap-1 mb-3">
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">一件代发</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">云仓批发</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">美妆批发</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">独家授权</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">OEM</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">白音半台CPS</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">微信小店CPS</span>
                              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">抖店CPS</span>
                            </div>

                            {/* 价格和按钮区域 */}
                            <div className="flex items-end justify-between mt-auto">
                              <div className="flex items-baseline gap-2">
                                <span className="text-[11px] text-gray-600">零售价</span>
                                <span className="text-lg font-bold text-red-600">¥{product.price}</span>
                                <span className="text-xs text-gray-400 line-through">¥420</span>
                              </div>
                              <div className="flex gap-2">
                                <button className="px-4 py-1.5 bg-gray-900 text-white rounded-full text-xs hover:bg-gray-800">通过</button>
                                <button className="px-4 py-1.5 bg-gray-900 text-white rounded-full text-xs hover:bg-gray-800">拒绝</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    ))}
                  </div>
                )}

                {activeSection === 'supply-center' && (
                  <div className={viewMode === 'card' ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
                    {products.filter(p => p.status === 'active').map((product) => (
                      viewMode === 'card' ? (
                        <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-2 hover:border-green-300 transition-colors">
                          <div className={`w-full aspect-square bg-gradient-to-br ${product.image} rounded-lg mb-2 flex items-center justify-center`}>
                            <Package className="w-8 h-8 text-white opacity-50" />
                          </div>
                          <div className="text-xs font-medium text-gray-900 mb-1 line-clamp-2">{product.name}</div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-bold text-red-600">¥{product.price}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${getScoreBgColor(product.aiScore)} ${getScoreColor(product.aiScore)}`}>
                              {product.aiScore}分
                            </span>
                          </div>
                          <div className="text-[10px] text-gray-500">销量 {product.sales}</div>
                        </div>
                      ) : (
                        <div key={product.id} className="flex items-center gap-3 p-2 bg-white border border-gray-200 rounded-lg hover:border-green-300 transition-colors">
                          <div className={`w-12 h-12 bg-gradient-to-br ${product.image} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <Package className="w-6 h-6 text-white opacity-50" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-gray-900 truncate">{product.name}</div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs font-bold text-red-600">¥{product.price}</span>
                              <span className={`text-[10px] px-1.5 py-0.5 rounded ${getScoreBgColor(product.aiScore)} ${getScoreColor(product.aiScore)}`}>
                                {product.aiScore}分
                              </span>
                              <span className="text-[10px] text-gray-500">销量 {product.sales}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                      )
                    ))}
                  </div>
                )}

                {activeSection === 'suppliers' && (
                  <div className="space-y-2">
                    {[
                      { name: '优品国际贸易', level: 'A+', products: 156, status: 'active' },
                      { name: '华美进出口', level: 'A', products: 98, status: 'active' },
                      { name: '天成供应链', level: 'B+', products: 45, status: 'review' },
                    ].map((supplier, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">{supplier.name}</span>
                            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-[10px] rounded">
                              {supplier.level}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">{supplier.products} 个产品</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderProductsPage = () => (
    <div className="pb-20">
      {/* 顶部搜索栏 */}
      <div className="bg-white p-4 sticky top-0 z-10 shadow-sm">
        <div className="flex gap-2 mb-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索产品..."
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto">
          <button className="px-3 py-1 bg-blue-500 text-white rounded-full text-xs whitespace-nowrap">
            全部 ({products.length})
          </button>
          <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs whitespace-nowrap">
            在售 ({products.filter(p => p.status === 'active').length})
          </button>
          <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs whitespace-nowrap">
            审核中 ({products.filter(p => p.status === 'review').length})
          </button>
          <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs whitespace-nowrap">
            草稿 ({products.filter(p => p.status === 'draft').length})
          </button>
        </div>
      </div>

      {/* 产品列表 */}
      <div className="p-4 space-y-3">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-20 h-20 bg-gradient-to-br ${product.image} rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}>
                <Package className="w-10 h-10 text-white opacity-50" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium pr-2">{product.name}</h3>
                  {product.status === 'active' && (
                    <span className="px-2 py-0.5 bg-green-50 text-green-600 text-xs rounded-full flex-shrink-0">
                      在售
                    </span>
                  )}
                  {product.status === 'review' && (
                    <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-xs rounded-full flex-shrink-0">
                      审核中
                    </span>
                  )}
                  {product.status === 'draft' && (
                    <span className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded-full flex-shrink-0">
                      草稿
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-red-600 font-semibold">¥{product.price}</span>
                  <span className="text-gray-500">库存 {product.stock}</span>
                  <span className="text-gray-500">销量 {product.sales}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded ${getScoreBgColor(product.aiScore)} ${getScoreColor(product.aiScore)}`}>
                    AI评分 {product.aiScore}
                  </span>
                  <span className="text-xs text-gray-500">浏览 {product.views}</span>
                  <span className="text-xs text-gray-500">转化 {product.conversion}%</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setSelectedProduct(product);
                  setCurrentPage('product-detail');
                }}
                className="py-2 bg-blue-50 text-blue-600 rounded-lg text-sm flex items-center justify-center gap-1"
              >
                <Eye className="w-4 h-4" />
                查看
              </button>
              <button className="py-2 bg-green-50 text-green-600 rounded-lg text-sm flex items-center justify-center gap-1">
                <Edit className="w-4 h-4" />
                编辑
              </button>
              <button
                onClick={() => {
                  setSelectedProduct(product);
                  setCurrentPage('ai-optimize-detail');
                }}
                className="py-2 bg-purple-50 text-purple-600 rounded-lg text-sm flex items-center justify-center gap-1"
              >
                <Sparkles className="w-4 h-4" />
                AI优化
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 添加产品按钮 */}
      <button
        onClick={() => setCurrentPage('upload')}
        className="fixed right-4 bottom-24 w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );

  const renderProductDetailPage = () => {
    if (!selectedProduct) return null;

    return (
      <div className="pb-20">
        {/* 顶部导航 */}
        <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
          <button
            onClick={() => setCurrentPage('products')}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h2 className="font-semibold">产品详情</h2>
        </div>

        <div className="p-4 space-y-4">
          {/* 产品基本信息 */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex gap-4 mb-4">
              <div className={`w-24 h-24 bg-gradient-to-br ${selectedProduct.image} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                <Package className="w-12 h-12 text-white opacity-50" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-2">{selectedProduct.name}</h3>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">售价</span>
                    <span className="text-red-600 font-semibold">¥{selectedProduct.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">销量</span>
                    <span className="font-medium">{selectedProduct.sales}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">库存</span>
                    <span className="font-medium">{selectedProduct.stock}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* AI综合评分 */}
            <div className={`p-3 rounded-lg ${getScoreBgColor(selectedProduct.aiScore)}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">AI综合评分</span>
                <span className={`text-2xl font-semibold ${getScoreColor(selectedProduct.aiScore)}`}>
                  {selectedProduct.aiScore}分
                </span>
              </div>
              <div className="w-full bg-white/50 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    selectedProduct.aiScore >= 90 ? 'bg-green-500' :
                    selectedProduct.aiScore >= 75 ? 'bg-blue-500' :
                    selectedProduct.aiScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${selectedProduct.aiScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* 8大维度评分 */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h3 className="font-semibold mb-3">8大维度评分</h3>
            <div className="space-y-3">
              {[
                { key: 'basicInfo', label: '基础信息完整度', icon: FileText },
                { key: 'mainImage', label: '主图素材完整度', icon: ImageIcon },
                { key: 'detailPage', label: '详情页完整度', icon: Layers },
                { key: 'momentsMaterial', label: '朋友圈素材完整度', icon: MessageSquare },
                { key: 'communityContent', label: '社群种草完整度', icon: Users },
                { key: 'pricing', label: '定价策略完整度', icon: DollarSign },
                { key: 'video', label: '产品视频完整度', icon: Video },
                { key: 'sku', label: 'SKU信息完整度', icon: Tag },
              ].map(({ key, label, icon: Icon }) => {
                const score = selectedProduct.scoreDetails[key as keyof typeof selectedProduct.scoreDetails];
                return (
                  <div key={key} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{label}</span>
                      </div>
                      <span className={`font-semibold ${getScoreColor(score)}`}>{score}分</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          score >= 90 ? 'bg-green-500' :
                          score >= 75 ? 'bg-blue-500' :
                          score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 数据统计 */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h3 className="font-semibold mb-3">数据统计</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Eye className="w-4 h-4 text-blue-600" />
                  <span className="text-xs text-gray-600">浏览量</span>
                </div>
                <p className="text-xl font-semibold text-blue-600">{selectedProduct.views.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-600">转化率</span>
                </div>
                <p className="text-xl font-semibold text-green-600">{selectedProduct.conversion}%</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <ThumbsUp className="w-4 h-4 text-purple-600" />
                  <span className="text-xs text-gray-600">收藏数</span>
                </div>
                <p className="text-xl font-semibold text-purple-600">
                  {Math.floor(selectedProduct.views * 0.15)}
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Share2 className="w-4 h-4 text-orange-600" />
                  <span className="text-xs text-gray-600">分享数</span>
                </div>
                <p className="text-xl font-semibold text-orange-600">
                  {Math.floor(selectedProduct.views * 0.08)}
                </p>
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 bg-blue-500 text-white rounded-xl font-medium flex items-center justify-center gap-2">
              <Edit className="w-5 h-5" />
              编辑产品
            </button>
            <button
              onClick={() => setCurrentPage('ai-optimize-detail')}
              className="py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              AI优化
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderAIOptimizePage = () => (
    <div className="pb-20">
      {/* 顶部标题 */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-xl font-semibold">AI产品优化</h2>
        </div>
        <p className="text-purple-100 text-sm">让AI帮你优化产品，提升转化率</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 待优化产品 */}
        {products.filter(p => p.aiScore < 85).length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              需要优化的产品 ({products.filter(p => p.aiScore < 85).length})
            </h3>
            <div className="space-y-3">
              {products.filter(p => p.aiScore < 85).map((product) => (
                <button
                  key={product.id}
                  onClick={() => {
                    setSelectedProduct(product);
                    setCurrentPage('ai-optimize-detail');
                  }}
                  className="w-full flex items-center gap-3 p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${product.image} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Package className="w-6 h-6 text-white opacity-50" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="font-medium text-sm truncate">{product.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-1.5 py-0.5 rounded ${getScoreBgColor(product.aiScore)} ${getScoreColor(product.aiScore)}`}>
                        评分 {product.aiScore}
                      </span>
                      <span className="text-xs text-orange-600">需要优化</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* AI功能卡片 */}
        <div className="space-y-3">
          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI基础信息生成</h3>
                <p className="text-xs text-gray-600 mt-1">智能生成产品标题、描述、卖点</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">标题</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">描述</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">卖点</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI智能定价</h3>
                <p className="text-xs text-gray-600 mt-1">根据市场数据推荐最优价格</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">竞品分析</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">价格策略</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI朋友圈素材</h3>
                <p className="text-xs text-gray-600 mt-1">生成高转化朋友圈文案</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">文案</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">配图</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">标签</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-pink-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI社群种草</h3>
                <p className="text-xs text-gray-600 mt-1">生成社群分享种草内容</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">测评</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">话题</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Layers className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI详情页优化</h3>
                <p className="text-xs text-gray-600 mt-1">生成高转化详情页结构</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">8屏结构</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">痛点分析</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Video className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI视频生成</h3>
                <p className="text-xs text-gray-600 mt-1">自动生成产品短视频</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">脚本</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">剪辑</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <ImageIcon className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI主图优化</h3>
                <p className="text-xs text-gray-600 mt-1">优化主图提升点击率</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">去背景</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">加卖点</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>

          <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Tag className="w-5 h-5 text-cyan-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AI SKU管理</h3>
                <p className="text-xs text-gray-600 mt-1">智能生成SKU组合策略</p>
                <div className="flex gap-1 mt-2">
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">规格</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-xs rounded">价格</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        {/* 一键优化全部 */}
        <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg">
          <Sparkles className="w-5 h-5" />
          一键优化全部产品
        </button>
      </div>
    </div>
  );

  const renderAIOptimizeDetailPage = () => {
    if (!selectedProduct) return null;

    return (
      <div className="pb-20">
        {/* 顶部导航 */}
        <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
          <button
            onClick={() => setCurrentPage('ai-optimize')}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h2 className="font-semibold">AI智能优化</h2>
        </div>

        <div className="p-4 space-y-4">
          {/* 产品信息 */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex gap-3 mb-3">
              <div className={`w-16 h-16 bg-gradient-to-br ${selectedProduct.image} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <Package className="w-8 h-8 text-white opacity-50" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{selectedProduct.name}</h3>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded ${getScoreBgColor(selectedProduct.aiScore)} ${getScoreColor(selectedProduct.aiScore)}`}>
                    当前评分 {selectedProduct.aiScore}
                  </span>
                  {selectedProduct.aiScore < 85 && (
                    <span className="text-xs text-orange-600">建议优化</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 优化建议 */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" />
              AI优化建议
            </h3>
            <div className="space-y-2">
              {Object.entries(selectedProduct.scoreDetails)
                .filter(([, score]) => score < 85)
                .map(([key, score]) => {
                  const labels: Record<string, string> = {
                    basicInfo: '基础信息',
                    mainImage: '主图素材',
                    detailPage: '详情页',
                    momentsMaterial: '朋友圈素材',
                    communityContent: '社群种草',
                    pricing: '定价策略',
                    video: '产品视频',
                    sku: 'SKU信息',
                  };
                  return (
                    <div key={key} className="flex items-center justify-between p-2 bg-white rounded-lg">
                      <span className="text-sm text-gray-700">{labels[key]}需要优化</span>
                      <span className={`text-sm font-semibold ${getScoreColor(score)}`}>
                        {score}分
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* 快速优化选项 */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h3 className="font-semibold mb-3">快速优化</h3>
            <div className="space-y-2">
              <button className="w-full p-3 bg-blue-50 rounded-lg text-left flex items-center justify-between hover:bg-blue-100 transition-colors">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium">优化基础信息</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="w-full p-3 bg-green-50 rounded-lg text-left flex items-center justify-between hover:bg-green-100 transition-colors">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium">生成主图素材</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="w-full p-3 bg-purple-50 rounded-lg text-left flex items-center justify-between hover:bg-purple-100 transition-colors">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium">生成朋友圈文案</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="w-full p-3 bg-orange-50 rounded-lg text-left flex items-center justify-between hover:bg-orange-100 transition-colors">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-600" />
                  <span className="text-sm font-medium">优化详情页结构</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="w-full p-3 bg-red-50 rounded-lg text-left flex items-center justify-between hover:bg-red-100 transition-colors">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-red-600" />
                  <span className="text-sm font-medium">生成产品视频</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          {/* 一键优化 */}
          <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg">
            <Sparkles className="w-6 h-6" />
            一键优化该产品
          </button>

          {/* 预期提升 */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
            <h3 className="font-semibold mb-3 text-green-900">预期优化效果</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center">
                <p className="text-xs text-gray-600 mb-1">评分提升</p>
                <p className="text-2xl font-semibold text-green-600">+{Math.max(0, 95 - selectedProduct.aiScore)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-600 mb-1">转化率提升</p>
                <p className="text-2xl font-semibold text-green-600">+{Math.floor((95 - selectedProduct.aiScore) * 0.5)}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderInvitePage = () => (
    <div className="pb-20">
      {/* 邀请横幅 */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 text-white">
        <h2 className="text-xl font-semibold mb-2">邀请供应商有礼</h2>
        <p className="text-purple-100 text-sm">邀请好友成为供应商，获得丰厚奖励</p>
      </div>

      {/* 我的邀请数据 */}
      <div className="p-4">
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <h3 className="font-semibold mb-4">我的邀请数据</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-blue-600">12</p>
              <p className="text-xs text-gray-500 mt-1">累计邀请</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-green-600">10</p>
              <p className="text-xs text-gray-500 mt-1">已通过</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-orange-600">2</p>
              <p className="text-xs text-gray-500 mt-1">审核中</p>
            </div>
          </div>
        </div>

        {/* 邀请奖励 */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-sm p-4 mb-4 text-white">
          <h3 className="font-semibold mb-3">邀请奖励</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-green-100 text-xs mb-1">累计奖励</p>
              <p className="text-2xl font-semibold">¥{(earnings.inviteReward / 1000).toFixed(0)}k</p>
            </div>
            <div>
              <p className="text-green-100 text-xs mb-1">本月奖励</p>
              <p className="text-2xl font-semibold">¥4.2k</p>
            </div>
          </div>
        </div>

        {/* 奖励规则 */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Gift className="w-5 h-5 text-purple-500" />
            奖励规则
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold">
                1
              </div>
              <div>
                <p className="font-medium text-sm">注册奖励</p>
                <p className="text-xs text-gray-600 mt-1">供应商注册成功即得 ¥300</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold">
                2
              </div>
              <div>
                <p className="font-medium text-sm">销售提成</p>
                <p className="text-xs text-gray-600 mt-1">永久获得2%销售提成</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold">
                3
              </div>
              <div>
                <p className="font-medium text-sm">里程碑奖励</p>
                <p className="text-xs text-gray-600 mt-1">达成目标额外获得奖励</p>
              </div>
            </div>
          </div>
        </div>

        {/* 邀请按钮 */}
        <div className="space-y-3">
          <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg">
            <Share2 className="w-5 h-5" />
            分享邀请链接
          </button>
          <button className="w-full py-4 bg-white border-2 border-purple-500 text-purple-600 rounded-xl font-semibold flex items-center justify-center gap-2">
            <ImageIcon className="w-5 h-5" />
            生成邀请海报
          </button>
        </div>

        {/* 我的邀请码 */}
        <div className="mt-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-2">我的专属邀请码</p>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-mono font-semibold">ABC123</p>
            <button className="px-4 py-2 bg-purple-500 text-white rounded-lg text-sm font-medium">
              复制
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUploadPage = () => (
    <div className="pb-20">
      {/* 顶部标题 */}
      <div className="bg-white p-4 border-b">
        <h2 className="text-lg font-semibold">上传产品</h2>
        <p className="text-sm text-gray-600 mt-1">选择上货方式，快速上架产品</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 上货方式 */}
        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">一键搬运</h3>
              <p className="text-xs text-gray-600 mt-1">粘贴淘宝/京东链接，AI自动抓取</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">图片识别</h3>
              <p className="text-xs text-gray-600 mt-1">上传产品图片，AI自动识别</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">批量导入</h3>
              <p className="text-xs text-gray-600 mt-1">Excel批量导入产品信息</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button className="w-full bg-white rounded-xl shadow-sm p-4 text-left hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <Edit className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">手动上传</h3>
              <p className="text-xs text-gray-600 mt-1">手动填写产品信息</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        {/* AI功能提示 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">AI智能辅助</h3>
              <ul className="space-y-1 text-xs text-gray-700">
                <li className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>自动生成产品标题和描述</span>
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>智能推荐价格和标签</span>
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  <span>一键生成营销素材</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEarningsPage = () => (
    <div className="pb-20">
      {/* 顶部总收益 */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-6 text-white">
        <p className="text-sm text-green-100 mb-2">累计总收益</p>
        <p className="text-4xl font-semibold mb-4">¥{earnings.total.toLocaleString()}</p>
        <div className="flex gap-4">
          <div>
            <p className="text-xs text-green-100">待结算</p>
            <p className="text-lg font-semibold mt-1">¥{earnings.pending.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-green-100">本月收益</p>
            <p className="text-lg font-semibold mt-1">¥{earnings.month.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* 收益明细 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold mb-4">收益明细</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-sm">销售佣金</p>
                  <p className="text-xs text-gray-600">产品销售分成</p>
                </div>
              </div>
              <p className="font-semibold text-green-600">¥{earnings.salesCommission.toLocaleString()}</p>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                  <Gift className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-sm">邀请奖励</p>
                  <p className="text-xs text-gray-600">邀请供应商奖励</p>
                </div>
              </div>
              <p className="font-semibold text-purple-600">¥{earnings.inviteReward.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* 本月收益趋势 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold mb-4">本月收益趋势</h3>
          <div className="h-32 flex items-end justify-between gap-2">
            {[12, 18, 15, 25, 22, 28, 24].map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-green-500 to-emerald-400 rounded-t"
                  style={{ height: `${value * 3}px` }}
                />
                <span className="text-xs text-gray-500">{index + 1}日</span>
              </div>
            ))}
          </div>
        </div>

        {/* 提现按钮 */}
        <button
          onClick={() => setCurrentPage('withdraw')}
          className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg"
        >
          <DollarSign className="w-5 h-5" />
          立即提现
        </button>
      </div>
    </div>
  );

  const renderProfilePage = () => (
    <div className="pb-20">
      {/* 个人信息卡片 */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-20 h-20 bg-gradient-to-br ${supplierInfo.avatar} rounded-full flex items-center justify-center text-3xl shadow-lg`}>
            🏢
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold">{supplierInfo.name}</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                等级 {supplierInfo.level}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm flex items-center gap-1">
                <Star className="w-4 h-4" />
                {supplierInfo.score}分
              </span>
            </div>
          </div>
          <button className="p-2 bg-white/20 rounded-lg">
            <Settings className="w-6 h-6" />
          </button>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
          <p className="text-xs text-blue-100 mb-1">认证时间</p>
          <p className="text-sm">{supplierInfo.verifiedDate}</p>
        </div>
      </div>

      {/* 功能菜单 */}
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-purple-500" />
              <span className="font-medium">我的评分</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{supplierInfo.score}分</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
          <div className="border-t border-gray-100" />
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              <span className="font-medium">数据分析</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <div className="border-t border-gray-100" />
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-green-500" />
              <span className="font-medium">我的订单</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <div className="border-t border-gray-100" />
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-orange-500" />
              <span className="font-medium">收益记录</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-indigo-500" />
              <span className="font-medium">我的邀请</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{stats.invites}人</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
          <div className="border-t border-gray-100" />
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-gray-500" />
              <span className="font-medium">账号设置</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <div className="border-t border-gray-100" />
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-yellow-500" />
              <span className="font-medium">通知设置</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* 退出登录 */}
        <button className="w-full py-3 bg-white text-red-600 rounded-xl font-medium border border-red-200">
          退出登录
        </button>
      </div>
    </div>
  );

  const renderDataAnalysisPage = () => (
    <div className="pb-20">
      {/* 顶部标题 */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 className="w-6 h-6" />
          <h2 className="text-xl font-semibold">数据分析</h2>
        </div>
        <p className="text-blue-100 text-sm">全面了解您的经营数据</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 关键指标 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold mb-4">关键指标</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Eye className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-gray-600">总浏览量</span>
              </div>
              <p className="text-xl font-semibold text-blue-600">{stats.views.toLocaleString()}</p>
              <p className="text-xs text-green-600 mt-1">+12.5% ↑</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-green-600" />
                <span className="text-xs text-gray-600">平均转化率</span>
              </div>
              <p className="text-xl font-semibold text-green-600">
                {(products.filter(p => p.status === 'active')
                  .reduce((sum, p) => sum + p.conversion, 0) / 
                  products.filter(p => p.status === 'active').length).toFixed(1)}%
              </p>
              <p className="text-xs text-green-600 mt-1">+0.8% ↑</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Package className="w-4 h-4 text-purple-600" />
                <span className="text-xs text-gray-600">在售产品</span>
              </div>
              <p className="text-xl font-semibold text-purple-600">
                {products.filter(p => p.status === 'active').length}
              </p>
              <p className="text-xs text-gray-500 mt-1">共{products.length}个产品</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span className="text-xs text-gray-600">平均AI评分</span>
              </div>
              <p className="text-xl font-semibold text-orange-600">
                {Math.floor(products.reduce((sum, p) => sum + p.aiScore, 0) / products.length)}
              </p>
              <p className="text-xs text-orange-600 mt-1">+3分 ↑</p>
            </div>
          </div>
        </div>

        {/* 销售趋势 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">销售趋势</h3>
            <select className="text-sm text-gray-600 border border-gray-300 rounded px-2 py-1">
              <option>近7天</option>
              <option>近30天</option>
              <option>近90天</option>
            </select>
          </div>
          <div className="h-40 flex items-end justify-between gap-1">
            {[45, 52, 48, 65, 58, 72, 68].map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-blue-500 to-indigo-400 rounded-t"
                  style={{ height: `${value}%` }}
                />
                <span className="text-xs text-gray-500">{index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 产品排行 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold mb-4">销量排行 TOP5</h3>
          <div className="space-y-3">
            {products
              .filter(p => p.status === 'active')
              .sort((a, b) => b.sales - a.sales)
              .slice(0, 5)
              .map((product, index) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    index === 0 ? 'bg-yellow-500 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-orange-500 text-white' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div className={`w-10 h-10 bg-gradient-to-br ${product.image} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Package className="w-5 h-5 text-white opacity-50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-xs text-gray-500">销量 {product.sales}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-600">
                      ¥{(product.price * product.sales / 10000).toFixed(1)}万
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* AI优化建议 */}
        {products.filter(p => p.aiScore < 85).length > 0 && (
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              AI优化建议
            </h3>
            <p className="text-sm text-gray-700 mb-3">
              您有 {products.filter(p => p.aiScore < 85).length} 个产品评分低于85分，优化后预计可提升转化率
            </p>
            <button
              onClick={() => setCurrentPage('ai-optimize')}
              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-sm font-medium"
            >
              查看优化建议
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderWithdrawPage = () => (
    <div className="pb-20">
      {/* 顶部导航 */}
      <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <button
          onClick={() => setCurrentPage('earnings')}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <h2 className="font-semibold">提现</h2>
      </div>

      {/* 可提现金额 */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-6 text-white">
        <p className="text-sm text-green-100 mb-2">可提现金额</p>
        <p className="text-4xl font-semibold mb-4">¥{earnings.pending.toLocaleString()}</p>
        <p className="text-xs text-green-100">预计1-3个工作日到账</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 提现金额输入 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold mb-3">提现金额</h3>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400">¥</span>
            <input
              type="number"
              placeholder="0.00"
              className="w-full pl-10 pr-4 py-3 text-2xl font-semibold border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-2 mt-3">
            <button className="px-3 py-1.5 bg-gray-100 rounded text-sm">全部</button>
            <button className="px-3 py-1.5 bg-gray-100 rounded text-sm">500</button>
            <button className="px-3 py-1.5 bg-gray-100 rounded text-sm">1000</button>
            <button className="px-3 py-1.5 bg-gray-100 rounded text-sm">2000</button>
          </div>
        </div>

        {/* 提现方式 */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold mb-3">提现方式</h3>
          <div className="space-y-2">
            <button className="w-full p-3 border-2 border-green-500 bg-green-50 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-semibold">
                  微
                </div>
                <div className="text-left">
                  <p className="font-medium">微信</p>
                  <p className="text-xs text-gray-600">wx_123****789</p>
                </div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </button>
            <button className="w-full p-3 border-2 border-gray-200 rounded-lg flex items-center justify-between hover:border-gray-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-semibold">
                  支
                </div>
                <div className="text-left">
                  <p className="font-medium">支付宝</p>
                  <p className="text-xs text-gray-600">未绑定</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* 提现说明 */}
        <div className="bg-blue-50 rounded-xl p-4">
          <h3 className="font-semibold mb-2 text-blue-900">提现说明</h3>
          <ul className="space-y-1 text-xs text-blue-800">
            <li>• 最低提现金额为100元</li>
            <li>• 每日最多可提现3次</li>
            <li>• 预计1-3个工作日到账</li>
            <li>• 提现无手续费</li>
          </ul>
        </div>

        {/* 提现按钮 */}
        <button className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg">
          确认提现
        </button>
      </div>
    </div>
  );

  // 待审核产品页面
  const renderSupplyPendingPage = () => (
    <div className="pb-20">
      {/* 顶部标题栏 */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4">
        <button 
          onClick={() => setCurrentPage('home')}
          className="mb-3 flex items-center gap-2 text-white/90"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-sm">返回</span>
        </button>
        <h2 className="text-xl font-semibold mb-2">待审核产品</h2>
        <p className="text-sm text-white/80">供应商上传的产品，等待审核</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-2xl font-bold text-orange-600">12</div>
            <div className="text-xs text-gray-600 mt-1">待审核</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-2xl font-bold text-blue-600">8</div>
            <div className="text-xs text-gray-600 mt-1">审核中</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-2xl font-bold text-red-600">3</div>
            <div className="text-xs text-gray-600 mt-1">需补充</div>
          </div>
        </div>

        {/* 筛选按钮 */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm whitespace-nowrap">
            全部 (23)
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            待审核 (12)
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            审核中 (8)
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            需补充 (3)
          </button>
        </div>

        {/* 产品列表 */}
        <div className="space-y-3">
          {[
            {
              name: '日本进口美白精华液 30ml',
              supplier: '深圳优品供应链',
              price: 299,
              score: 92,
              status: '待审核',
              statusColor: 'bg-orange-100 text-orange-700',
              mode: '🌏 跨境',
            },
            {
              name: '护肤三件套礼盒装',
              supplier: '深圳优品供应链',
              price: 598,
              score: 95,
              status: '审核中',
              statusColor: 'bg-blue-100 text-blue-700',
              mode: '📦 普通',
            },
            {
              name: 'Python全栈训练营',
              supplier: '北京教育科技',
              price: 1999,
              score: 88,
              status: '审核中',
              statusColor: 'bg-blue-100 text-blue-700',
              mode: '📚 知识',
            },
          ].map((product, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex gap-3">
                <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm mb-1 truncate">{product.name}</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500">{product.supplier}</span>
                    <span className="text-xs px-2 py-0.5 bg-gray-100 rounded">
                      {product.mode}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-red-600 font-semibold">¥{product.price}</span>
                    <div className="flex items-center gap-2">
                      <div className="text-xs">
                        <span className="text-gray-500">AI分数 </span>
                        <span className="font-semibold text-green-600">{product.score}</span>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded ${product.statusColor}`}>
                        {product.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 操作按钮 */}
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm font-medium">
                  通过审核
                </button>
                <button className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium">
                  需补充
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm">
                  详情
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 供品中心页面
  const renderSupplyCenterPage = () => (
    <div className="pb-20">
      {/* 顶部标题栏 */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4">
        <button 
          onClick={() => setCurrentPage('home')}
          className="mb-3 flex items-center gap-2 text-white/90"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-sm">返回</span>
        </button>
        <h2 className="text-xl font-semibold mb-2">供品中心</h2>
        <p className="text-sm text-white/80">已审核通过的优质产品</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-green-600">156</div>
            <div className="text-xs text-gray-600 mt-1">总数</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-blue-600">45</div>
            <div className="text-xs text-gray-600 mt-1">上架</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-purple-600">23</div>
            <div className="text-xs text-gray-600 mt-1">热销</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-orange-600">12</div>
            <div className="text-xs text-gray-600 mt-1">新品</div>
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm whitespace-nowrap">
            全部
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            🌏 跨境
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            📚 知识
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            💊 保健
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            🏪 本地
          </button>
        </div>

        {/* 产品网格 */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: '美白精华液', price: 299, sales: 1234, score: 95 },
            { name: '护肤礼盒', price: 598, sales: 856, score: 92 },
            { name: 'Python课程', price: 1999, sales: 432, score: 88 },
            { name: '钙片维D', price: 168, sales: 2341, score: 90 },
            { name: '手机推广', price: 0, sales: 567, score: 92 },
            { name: '火锅套餐', price: 188, sales: 789, score: 87 },
          ].map((product, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="aspect-square bg-gray-100"></div>
              <div className="p-3">
                <h4 className="font-medium text-sm mb-2 truncate">{product.name}</h4>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-600 font-semibold">
                    {product.price > 0 ? `¥${product.price}` : 'CPS'}
                  </span>
                  <span className="text-xs text-gray-500">销量{product.sales}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-semibold text-green-600">{product.score}</span>
                  </div>
                  <button className="px-3 py-1 bg-green-500 text-white rounded text-xs">
                    上架
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 选品中心页面
  const renderSupplySelectionPage = () => (
    <div className="pb-20">
      {/* 顶部标题栏 */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4">
        <button 
          onClick={() => setCurrentPage('home')}
          className="mb-3 flex items-center gap-2 text-white/90"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-sm">返回</span>
        </button>
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-xl font-semibold">选品中心</h2>
            <p className="text-sm text-white/80 mt-1">AI推荐的精选优质产品</p>
          </div>
          <div className="bg-white/20 rounded-full px-3 py-1 text-sm">
            <span className="text-yellow-300">⭐</span> HOT
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* AI推荐标签 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-purple-900">AI智能选品</span>
          </div>
          <p className="text-sm text-purple-700">
            基于8大维度评分，为您精选高利润、高转化的优质产品
          </p>
        </div>

        {/* 筛选条件 */}
        <div className="space-y-2">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button className="px-4 py-2 bg-purple-500 text-white rounded-lg text-sm whitespace-nowrap">
              推荐
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
              高利润
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
              热销
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
              新品
            </button>
          </div>
        </div>

        {/* 精选产品列表 */}
        <div className="space-y-3">
          {[
            {
              name: '日本进口美白精华液',
              price: 299,
              cost: 120,
              profit: 179,
              score: 95,
              tags: ['高利润', '热销', 'AI优选'],
              recommended: '月销2000+，利润率60%',
            },
            {
              name: '护肤三件套礼盒',
              price: 598,
              cost: 280,
              profit: 318,
              score: 92,
              tags: ['组合装', '高客单', 'AI优选'],
              recommended: '复购率高，适合做活动',
            },
            {
              name: 'Python全栈训练营',
              price: 1999,
              cost: 500,
              profit: 1499,
              score: 88,
              tags: ['知识付费', '高佣金'],
              recommended: '75%佣金，复购率30%',
            },
          ].map((product, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm p-4 border-2 border-purple-100">
              {/* AI推荐标签 */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full">
                    AI推荐
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-green-600">{product.score}</span>
                  </div>
                </div>
                <Target className="w-5 h-5 text-purple-500" />
              </div>

              <div className="flex gap-3 mb-3">
                <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm mb-2">{product.name}</h4>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {product.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 利润信息 */}
              <div className="bg-green-50 rounded-lg p-3 mb-3">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-xs text-gray-600 mb-1">售价</div>
                    <div className="font-semibold text-gray-900">¥{product.price}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">成本</div>
                    <div className="font-semibold text-gray-900">¥{product.cost}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-1">利润</div>
                    <div className="font-semibold text-green-600">¥{product.profit}</div>
                  </div>
                </div>
              </div>

              {/* AI推荐理由 */}
              <div className="flex items-start gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600">{product.recommended}</p>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium">
                  立即选品
                </button>
                <button className="px-4 py-2 border border-purple-500 text-purple-600 rounded-lg text-sm">
                  详情
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 供应商列表页面
  const renderSuppliersPage = () => (
    <div className="pb-20">
      {/* 顶部标题栏 */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-4">
        <button 
          onClick={() => setCurrentPage('home')}
          className="mb-3 flex items-center gap-2 text-white/90"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-sm">返回</span>
        </button>
        <h2 className="text-xl font-semibold mb-2">供应商管理</h2>
        <p className="text-sm text-white/80">查看和管理所有供应商</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-blue-600">28</div>
            <div className="text-xs text-gray-600 mt-1">总数</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-green-600">23</div>
            <div className="text-xs text-gray-600 mt-1">活跃</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-orange-600">5</div>
            <div className="text-xs text-gray-600 mt-1">待审</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-3 text-center">
            <div className="text-xl font-bold text-yellow-600">12</div>
            <div className="text-xs text-gray-600 mt-1">A+级</div>
          </div>
        </div>

        {/* 筛选按钮 */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm whitespace-nowrap">
            全部
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            A+级
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            A级
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm whitespace-nowrap">
            B级
          </button>
        </div>

        {/* 供应商列表 */}
        <div className="space-y-3">
          {[
            {
              name: '深圳优品供应链',
              level: 'A+',
              score: 95,
              products: 45,
              sales: 12340,
              status: 'active',
            },
            {
              name: '北京教育科技',
              level: 'A',
              score: 88,
              products: 12,
              sales: 8920,
              status: 'active',
            },
            {
              name: '澳洲代购供应链',
              level: 'A+',
              score: 92,
              products: 28,
              sales: 15680,
              status: 'active',
            },
            {
              name: '本地生活服务商',
              level: 'B',
              score: 78,
              products: 8,
              sales: 4530,
              status: 'pending',
            },
          ].map((supplier, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {supplier.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-sm">{supplier.name}</h4>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      supplier.level === 'A+' 
                        ? 'bg-yellow-100 text-yellow-700'
                        : supplier.level === 'A'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {supplier.level}级
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs text-gray-600">评分 {supplier.score}</span>
                  </div>
                </div>
                {supplier.status === 'active' ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <Clock className="w-5 h-5 text-orange-500" />
                )}
              </div>

              {/* 数据统计 */}
              <div className="grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-900">{supplier.products}</div>
                  <div className="text-xs text-gray-600">产品数</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-900">{supplier.sales}</div>
                  <div className="text-xs text-gray-600">总销量</div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium">
                  查看产品
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm">
                  详情
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 邀请供应商按钮 */}
        <button 
          onClick={() => setCurrentPage('supplier-review')}
          className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg"
        >
          <Users className="w-5 h-5" />
          查看待审核供应商 (5)
        </button>
      </div>
    </div>
  );

  // 待审核供应商页面
  const renderSupplierReviewPage = () => (
    <div className="pb-20">
      {/* 顶部标题栏 */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4">
        <button 
          onClick={() => setCurrentPage('suppliers')}
          className="mb-3 flex items-center gap-2 text-white/90"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-sm">返回供应商列表</span>
        </button>
        <h2 className="text-xl font-semibold mb-2">待审核供应商</h2>
        <p className="text-sm text-white/80">审核供应商资质信息</p>
      </div>

      <div className="p-4 space-y-4">
        {/* 审核提示 */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-orange-900 mb-1">审核要点</p>
              <ul className="text-sm text-orange-700 space-y-1">
                <li>• 核实营业执照和资质证书</li>
                <li>• 检查产品质量保证承诺</li>
                <li>• 确认供货能力和价格优势</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 待审核列表 */}
        <div className="space-y-3">
          {[
            {
              name: '广州美妆贸易公司',
              contact: '张经理',
              phone: '138****8888',
              category: '美妆个护',
              products: 15,
              date: '2025-11-27',
            },
            {
              name: '杭州健康科技',
              contact: '李总',
              phone: '139****9999',
              category: '保健品',
              products: 8,
              date: '2025-11-26',
            },
            {
              name: '上海本地生活',
              contact: '王经理',
              phone: '137****7777',
              category: '本地生活',
              products: 12,
              date: '2025-11-25',
            },
          ].map((supplier, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-orange-500">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {supplier.name[0]}
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-1">{supplier.name}</h4>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <User className="w-3 h-3" />
                        <span>{supplier.contact}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Tag className="w-3 h-3" />
                        <span>{supplier.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{supplier.date}</span>
              </div>

              {/* 基本信息 */}
              <div className="bg-gray-50 rounded-lg p-3 mb-3 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">联系电话</span>
                  <span className="font-medium">{supplier.phone}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">上传产品</span>
                  <span className="font-medium">{supplier.products} 个</span>
                </div>
              </div>

              {/* 资质文件 */}
              <div className="mb-3">
                <p className="text-xs text-gray-600 mb-2">资质文件</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm font-medium">
                  通过审核
                </button>
                <button className="flex-1 py-2 bg-red-500 text-white rounded-lg text-sm font-medium">
                  拒绝
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm">
                  详情
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 底部导航栏
  const renderBottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom max-w-md mx-auto">
      <div className="flex items-center justify-around">
        <button
          onClick={() => setCurrentPage('home')}
          className={`flex flex-col items-center gap-1 p-2 ${
            currentPage === 'home' ? 'text-blue-600' : 'text-gray-600'
          }`}
        >
          <Home className="w-6 h-6" />
          <span className="text-xs">首页</span>
        </button>
        <button
          onClick={() => setCurrentPage('products')}
          className={`flex flex-col items-center gap-1 p-2 ${
            currentPage === 'products' || currentPage === 'product-detail' ? 'text-blue-600' : 'text-gray-600'
          }`}
        >
          <Package className="w-6 h-6" />
          <span className="text-xs">产品</span>
        </button>
        <button
          onClick={() => setCurrentPage('earnings')}
          className={`flex flex-col items-center gap-1 p-2 ${
            currentPage === 'earnings' || currentPage === 'withdraw' ? 'text-blue-600' : 'text-gray-600'
          }`}
        >
          <TrendingUp className="w-6 h-6" />
          <span className="text-xs">收益</span>
        </button>
        <button
          onClick={() => setCurrentPage('profile')}
          className={`flex flex-col items-center gap-1 p-2 ${
            currentPage === 'profile' ? 'text-blue-600' : 'text-gray-600'
          }`}
        >
          <User className="w-6 h-6" />
          <span className="text-xs">我的</span>
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return renderHomePage();
      case 'products':
        return renderProductsPage();
      case 'product-detail':
        return renderProductDetailPage();
      case 'ai-optimize':
        return renderAIOptimizePage();
      case 'ai-optimize-detail':
        return renderAIOptimizeDetailPage();
      case 'invite':
        return renderInvitePage();
      case 'upload':
        return renderUploadPage();
      case 'earnings':
        return renderEarningsPage();
      case 'profile':
        return renderProfilePage();
      case 'data-analysis':
        return renderDataAnalysisPage();
      case 'withdraw':
        return renderWithdrawPage();
      case 'supply-pending':
        return renderSupplyPendingPage();
      case 'supply-center':
        return renderSupplyCenterPage();
      case 'supply-selection':
        return renderSupplySelectionPage();
      case 'suppliers':
        return renderSuppliersPage();
      case 'supplier-review':
        return renderSupplierReviewPage();
      default:
        return renderHomePage();
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen relative">
      {renderContent()}
      {renderBottomNav()}
    </div>
  );
}
