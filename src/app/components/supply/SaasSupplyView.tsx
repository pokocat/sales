import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import {
  Server,
  Store,
  TrendingUp,
  ShoppingCart,
  Package,
  Building2,
  BarChart3,
  ArrowLeft,
  Plus,
  Eye,
  Settings,
  Zap,
  Star,
  DollarSign,
  Layers,
  ChevronDown,
  Sparkles,
  Target,
  Filter,
  Search,
  Clock,
  CheckCircle,
  FileText
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface SaasSupplyViewProps {
  onBack?: () => void;
}

interface Product {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sales: number;
  rating: number;
  reviews: number;
  image: string;
  status: 'active' | 'inactive';
  approvedDate: string;
  profit: number;
  profitMargin: number;
  aiScore: number;
  complianceScore: number;
  qualityScore: number;
  marketPotential: number;
  currentStock: number;
  presaleStock: number;
  monthSales: number;
  shareUsers: number;
  conversionRate: number;
  images: string[];
  supplyMethods: string[];
  tags: string[];
}

export function SaasSupplyView({ onBack }: SaasSupplyViewProps) {
  const [selectedTab, setSelectedTab] = useState<'platforms' | 'products' | 'orders'>('products');
  const [expandedProducts, setExpandedProducts] = useState<string[]>([]);
  const [collapsedSupplySections, setCollapsedSupplySections] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // 接入的平台
  const platforms = [
    { id: '1', name: '微信小店-001', type: '微信生态', orders: 2345, gmv: 458000, status: 'active' },
    { id: '2', name: '抖音小店-008', type: '抖音生态', orders: 1890, gmv: 385000, status: 'active' },
    { id: '3', name: '快手小店-015', type: '快手生态', orders: 1567, gmv: 342000, status: 'active' },
    { id: '4', name: '小红书-023', type: '小红书生态', orders: 1234, gmv: 298000, status: 'active' },
  ];

  // 系统产品库
  const products: Product[] = [
    {
      id: 'S001',
      name: '智能温控保温杯',
      supplier: '优质日用品供应商',
      category: '日用品',
      price: 199,
      cost: 89,
      stock: 1250,
      sales: 3420,
      rating: 4.8,
      reviews: 856,
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
      status: 'active',
      approvedDate: '2024-11-15',
      profit: 110,
      profitMargin: 55.3,
      aiScore: 92,
      complianceScore: 95,
      qualityScore: 94,
      marketPotential: 90,
      currentStock: 1580,
      presaleStock: 5000,
      monthSales: 1234,
      shareUsers: 856,
      conversionRate: 68.5,
      images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'],
      supplyMethods: ['一件代发', '云仓批发', '美体批发', '独家授权'],
      tags: ['引流品', '复购品', '每日团购']
    },
    {
      id: 'S002',
      name: '无线快充充电宝',
      supplier: '电子产品批发中心',
      category: '电子产品',
      price: 159,
      cost: 78,
      stock: 890,
      sales: 2156,
      rating: 4.6,
      reviews: 523,
      image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400',
      status: 'active',
      approvedDate: '2024-11-18',
      profit: 81,
      profitMargin: 50.9,
      aiScore: 88,
      complianceScore: 92,
      qualityScore: 90,
      marketPotential: 85,
      currentStock: 890,
      presaleStock: 3000,
      monthSales: 856,
      shareUsers: 523,
      conversionRate: 65.8,
      images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400'],
      supplyMethods: ['一件代发', '云仓批发'],
      tags: ['利润品', '每日秒杀']
    },
    {
      id: 'S003',
      name: '时尚运动套装',
      supplier: '时尚服饰工厂',
      category: '服饰',
      price: 168,
      cost: 68,
      stock: 2340,
      sales: 4520,
      rating: 4.9,
      reviews: 1234,
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400',
      status: 'active',
      approvedDate: '2024-11-12',
      profit: 100,
      profitMargin: 59.5,
      aiScore: 95,
      complianceScore: 98,
      qualityScore: 96,
      marketPotential: 92,
      currentStock: 2340,
      presaleStock: 8000,
      monthSales: 2100,
      shareUsers: 1234,
      conversionRate: 72.8,
      images: ['https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400'],
      supplyMethods: ['一件代发', 'OEM'],
      tags: ['引流品', '每日团购']
    },
  ];

  // 切换展开/收起
  const toggleExpand = (productId: string) => {
    setExpandedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // 切换货源对比区域
  const toggleSupplySection = (productId: string) => {
    setCollapsedSupplySections(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // 筛选产品
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.supplier.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', '日用品', '电子产品', '服饰'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回多身份视图
        </button>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-blue-200 shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Server className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  SAAS系统运营控制台
                </h1>
                <p className="text-gray-600 mt-1">管理您的SAAS系统 · 服务多个平台</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 核心指标 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">系统GMV</p>
              <p className="text-3xl font-bold">¥2.8M</p>
            </div>
          </div>
          <div className="text-sm opacity-80">本系统总交易额</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Package className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">系统产品</p>
              <p className="text-3xl font-bold">{products.length}</p>
            </div>
          </div>
          <div className="text-sm opacity-80">已上架产品</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <ShoppingCart className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">系统订单</p>
              <p className="text-3xl font-bold">12.3K</p>
            </div>
          </div>
          <div className="text-sm opacity-80">本系统订单</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Building2 className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">可选供应商</p>
              <p className="text-3xl font-bold">89</p>
            </div>
          </div>
          <div className="text-sm opacity-80">可用供应商</div>
        </motion.div>
      </div>

      {/* 标签页 */}
      <div className="flex gap-2 mb-6">
        {[
          { value: 'platforms', label: '平台管理', icon: Store },
          { value: 'products', label: '产品管理', icon: Package },
          { value: 'orders', label: '订单管理', icon: ShoppingCart },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.value}
              onClick={() => setSelectedTab(tab.value as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedTab === tab.value
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-white border border-gray-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 内容区域 */}
      {selectedTab === 'platforms' && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">接入平台列表</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all">
              <Plus className="w-4 h-4" />
              添加平台
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-5 rounded-xl border-2 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{platform.name}</h3>
                    <p className="text-sm text-gray-600">{platform.type}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    运行中
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">订单数</p>
                    <p className="text-lg font-bold">{platform.orders}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">GMV</p>
                    <p className="text-lg font-bold">¥{(platform.gmv / 1000).toFixed(0)}K</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <button className="flex-1 px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                    <Eye className="w-4 h-4 inline mr-1" />
                    查看数据
                  </button>
                  <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    <Settings className="w-4 h-4 inline mr-1" />
                    设置
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {selectedTab === 'products' && (
        <div className="space-y-4">
          {/* 搜索和筛选栏 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm p-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索商品名称或供应商..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? '全部分类' : cat}
                    </option>
                  ))}
                </select>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all">
                <Plus className="w-4 h-4" />
                从供应商选品
              </button>
            </div>
          </div>

          {/* 产品列表 */}
          <div className="space-y-2">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* 商品卡片主体 */}
                <div className="p-3">
                  <div className="flex items-start gap-3">
                    {/* 商品图片 */}
                    <div className="w-[90px] h-[90px] flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* 商品信息 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 flex-1">
                          {product.name}
                        </h3>
                        <button
                          onClick={() => toggleExpand(product.id)}
                          className="flex-shrink-0 px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors flex items-center gap-1"
                        >
                          {expandedProducts.includes(product.id) ? '收起' : '详情'}
                          <ChevronDown className={`w-3 h-3 transition-transform ${expandedProducts.includes(product.id) ? 'rotate-180' : ''}`} />
                        </button>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3 h-3" />
                          {product.supplier}
                        </span>
                        <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-[10px]">
                          {product.category}
                        </span>
                      </div>

                      {/* 核心数据 */}
                      <div className="grid grid-cols-4 gap-2 text-xs">
                        <div className="bg-blue-50 rounded p-1.5">
                          <div className="text-[10px] text-gray-600 mb-0.5">售价</div>
                          <div className="font-bold text-blue-600">¥{product.price}</div>
                        </div>
                        <div className="bg-green-50 rounded p-1.5">
                          <div className="text-[10px] text-gray-600 mb-0.5">成本</div>
                          <div className="font-bold text-green-600">¥{product.cost}</div>
                        </div>
                        <div className="bg-orange-50 rounded p-1.5">
                          <div className="text-[10px] text-gray-600 mb-0.5">库存</div>
                          <div className="font-bold text-orange-600">{product.stock}</div>
                        </div>
                        <div className="bg-purple-50 rounded p-1.5">
                          <div className="text-[10px] text-gray-600 mb-0.5">销量</div>
                          <div className="font-bold text-purple-600">{product.sales}</div>
                        </div>
                      </div>
                    </div>

                    {/* 右侧评分和操作 */}
                    <div className="flex flex-col items-end gap-2 w-[140px]">
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-bold text-sm">{product.rating}</span>
                        <span className="text-xs text-gray-500">({product.reviews})</span>
                      </div>

                      {/* 利润信息 */}
                      <div className="w-full bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-2 border border-green-200">
                        <div className="flex items-center justify-between text-[9px]">
                          <span className="text-gray-600">利润</span>
                          <span className="font-bold text-green-600">¥{product.profit}</span>
                        </div>
                        <div className="flex items-center justify-between text-[9px]">
                          <span className="text-gray-600">利润率</span>
                          <span className="font-bold text-green-600">{product.profitMargin}%</span>
                        </div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-gray-200 w-full">
                        <div className="text-[7px] text-gray-400">状态</div>
                        <div className="text-[8px] font-semibold text-gray-600">
                          {product.status === 'active' ? '✅ 已上架' : '⏸️ 已下架'}
                        </div>
                        <div className="text-[7px] text-gray-400 mt-1">通过于</div>
                        <div className="text-[8px] font-semibold text-gray-600">{product.approvedDate}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 展开详情 */}
                <AnimatePresence>
                  {expandedProducts.includes(product.id) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-200 bg-gradient-to-br from-gray-50 to-blue-50/30"
                    >
                      <div className="px-[8px] py-4">
                        {/* 货源对比数据分析 */}
                        <div className="mb-2">
                          <div
                            onClick={() => toggleSupplySection(product.id)}
                            className="w-full flex items-center justify-between px-3 py-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 mb-2 cursor-pointer hover:from-purple-100 hover:to-pink-100 transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
                              <span className="text-[11px] font-semibold text-gray-700">
                                货源对比数据分析 (供参考)
                              </span>
                              <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[8px] rounded-full font-medium">
                                仅供参考
                              </span>
                            </div>
                            <motion.div
                              animate={{ rotate: collapsedSupplySections.includes(product.id) ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-4 h-4 text-purple-600" />
                            </motion.div>
                          </div>

                          <AnimatePresence>
                            {!collapsedSupplySections.includes(product.id) && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden space-y-2"
                              >
                                {/* 供应链库中同货号对比 */}
                                <div className="bg-white rounded-lg border border-gray-200 p-3">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Layers className="w-3.5 h-3.5 text-blue-600" />
                                    <span className="text-[10px] font-semibold text-gray-800">
                                      供应链库中同货号商品对比
                                    </span>
                                    <span className="text-[8px] text-gray-500">(货号: {product.id})</span>
                                  </div>
                                  <div className="overflow-x-auto">
                                    <table className="w-full text-[9px]">
                                      <thead className="bg-gray-100">
                                        <tr>
                                          <th className="px-2 py-1 text-left font-medium text-gray-700">供应商</th>
                                          <th className="px-2 py-1 text-left font-medium text-gray-700">进货形式</th>
                                          <th className="px-2 py-1 text-center font-medium text-gray-700">现货库存</th>
                                          <th className="px-2 py-1 text-right font-medium text-gray-700">成本价</th>
                                          <th className="px-2 py-1 text-right font-medium text-gray-700">售价</th>
                                          <th className="px-2 py-1 text-center font-medium text-gray-700">评分</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {/* 当前供应商 */}
                                        <tr className="bg-blue-50 border-l-2 border-blue-500">
                                          <td className="px-2 py-1.5">
                                            <div className="flex items-center gap-1">
                                              <span className="font-semibold text-gray-900">{product.supplier}</span>
                                              <span className="px-1 py-0.5 bg-blue-500 text-white text-[7px] rounded">当前</span>
                                            </div>
                                          </td>
                                          <td className="px-2 py-1.5">
                                            <div className="flex flex-wrap gap-0.5">
                                              {product.supplyMethods.slice(0, 2).map((method, idx) => (
                                                <span key={idx} className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">{method}</span>
                                              ))}
                                              {product.supplyMethods.length > 2 && (
                                                <span className="px-1 py-0.5 bg-gray-100 text-gray-600 text-[7px] rounded">+{product.supplyMethods.length - 2}</span>
                                              )}
                                            </div>
                                          </td>
                                          <td className="px-2 py-1.5 text-center">
                                            <span className="font-bold text-green-600">{product.currentStock}</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-right">
                                            <span className="font-bold text-blue-600">¥{product.cost}</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-right">
                                            <span className="font-bold text-purple-600">¥{product.price}</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-center">
                                            <span className="text-yellow-600 font-bold">{product.rating}</span>
                                          </td>
                                        </tr>
                                        {/* 其他供应商对比 */}
                                        <tr className="hover:bg-gray-50">
                                          <td className="px-2 py-1.5 text-gray-700">华南优品供应商</td>
                                          <td className="px-2 py-1.5">
                                            <div className="flex flex-wrap gap-0.5">
                                              <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">一件代发</span>
                                              <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">美体批发</span>
                                            </div>
                                          </td>
                                          <td className="px-2 py-1.5 text-center">
                                            <span className="text-gray-700">1200</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-right">
                                            <span className="text-gray-700">¥{(product.cost * 1.05).toFixed(0)}</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-right">
                                            <span className="text-gray-700">¥{(product.price * 1.08).toFixed(0)}</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-center">
                                            <span className="text-gray-700">4.5</span>
                                          </td>
                                        </tr>
                                        <tr className="hover:bg-gray-50">
                                          <td className="px-2 py-1.5 text-gray-700">品质货源中心</td>
                                          <td className="px-2 py-1.5">
                                            <div className="flex flex-wrap gap-0.5">
                                              <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">云仓批发</span>
                                            </div>
                                          </td>
                                          <td className="px-2 py-1.5 text-center">
                                            <span className="text-gray-700">800</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-right">
                                            <span className="text-gray-700">¥{(product.cost * 0.95).toFixed(0)}</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-right">
                                            <span className="text-gray-700">¥{(product.price * 1.02).toFixed(0)}</span>
                                          </td>
                                          <td className="px-2 py-1.5 text-center">
                                            <span className="text-gray-700">4.7</span>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                </div>

                                {/* 综合数据统计 */}
                                <div className="grid grid-cols-3 gap-2">
                                  <div className="bg-white rounded-lg p-2 border border-gray-200">
                                    <div className="text-[9px] text-gray-500 mb-1">平均成本价</div>
                                    <div className="text-[14px] font-bold text-blue-600">¥{((product.cost * 0.95 + product.cost * 1.05 + product.cost) / 3).toFixed(0)}</div>
                                  </div>
                                  <div className="bg-white rounded-lg p-2 border border-gray-200">
                                    <div className="text-[9px] text-gray-500 mb-1">平均售价</div>
                                    <div className="text-[14px] font-bold text-purple-600">¥{((product.price + product.price * 1.08 + product.price * 1.02) / 3).toFixed(0)}</div>
                                  </div>
                                  <div className="bg-white rounded-lg p-2 border border-gray-200">
                                    <div className="text-[9px] text-gray-500 mb-1">平均评分</div>
                                    <div className="text-[14px] font-bold text-yellow-600">{((product.rating + 4.5 + 4.7) / 3).toFixed(1)}</div>
                                  </div>
                                </div>

                                {/* AI分析建议 */}
                                <div className="mt-2 p-2 bg-purple-50 rounded border border-purple-200">
                                  <div className="flex items-start gap-1.5">
                                    <Sparkles className="w-3 h-3 text-purple-600 flex-shrink-0 mt-0.5" />
                                    <div className="flex-1">
                                      <p className="text-[9px] text-purple-900 font-medium mb-0.5">AI智能分析</p>
                                      <p className="text-[8px] text-purple-700">
                                        该供应商价格适中，库存充足，综合评分{product.rating}星。建议通过审核。华南优品价格更低但评分略低，可作为备选货源。
                                      </p>
                                    </div>
                                  </div>
                                </div>

                                {/* 市场数据对比 */}
                                <div className="bg-white rounded-lg border border-gray-200 p-3">
                                  <div className="flex items-center gap-2 mb-2">
                                    <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                                    <span className="text-[10px] font-semibold text-gray-800">
                                      市场数据对比分析
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2">
                                    <div className="bg-orange-50 rounded p-2 border border-orange-200">
                                      <div className="text-[8px] text-gray-600 mb-1">淘宝平均价</div>
                                      <div className="font-bold text-orange-600 text-[12px]">¥{(product.price * 1.15).toFixed(2)}</div>
                                      <div className="text-[7px] text-gray-500 mt-0.5">月销 8.2万+</div>
                                    </div>
                                    <div className="bg-red-50 rounded p-2 border border-red-200">
                                      <div className="text-[8px] text-gray-600 mb-1">京东平均价</div>
                                      <div className="font-bold text-red-600 text-[12px]">¥{(product.price * 1.25).toFixed(2)}</div>
                                      <div className="text-[7px] text-gray-500 mt-0.5">月销 5.6万+</div>
                                    </div>
                                    <div className="bg-pink-50 rounded p-2 border border-pink-200">
                                      <div className="text-[8px] text-gray-600 mb-1">拼多多平均价</div>
                                      <div className="font-bold text-pink-600 text-[12px]">¥{(product.price * 0.85).toFixed(2)}</div>
                                      <div className="text-[7px] text-gray-500 mt-0.5">月销 15万+</div>
                                    </div>
                                  </div>
                                  <div className="mt-2 p-2 bg-green-50 rounded border border-green-200">
                                    <div className="flex items-start gap-1.5">
                                      <Target className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                                      <div className="flex-1">
                                        <p className="text-[9px] text-green-900 font-medium mb-0.5">市场竞争力分析</p>
                                        <p className="text-[8px] text-green-700">
                                          供货价 ¥{product.cost} 低于市场平均水平28%，具有很强的价格竞争优势。建议成交价定在 ¥{product.price} 可保证35%利润率，在淘宝、京东有较大价格优势。
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* 价格表格 */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-2">
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-[10px]">
                              <thead>
                                <tr className="bg-blue-600">
                                  <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[9px] w-16"></th>
                                  <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">结算价</th>
                                  <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">供货价</th>
                                  <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">建议成交价</th>
                                  <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">市场价</th>
                                  <th colSpan={4} className="px-2 py-1 text-center text-white border-l border-gray-300 text-[10px]">建议营销价与促销政策</th>
                                  <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 min-w-[140px] text-[10px]">建议渠道分销模式</th>
                                </tr>
                                <tr className="bg-blue-600">
                                  <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">1-10件</th>
                                  <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">11-50件</th>
                                  <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">51+件</th>
                                  <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">促销政策</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="bg-white hover:bg-gray-50 transition-colors">
                                  <td className="px-2 py-2 border-b border-l border-gray-200 bg-blue-600">
                                    <span className="text-white text-[12px]">价格</span>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <span className="text-black text-[12px]">¥{(product.cost * 0.95).toFixed(2)}</span>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <span className="text-black text-[12px]">¥{product.cost}</span>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <span className="text-black text-[12px]">¥{product.price}</span>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex items-center gap-1 text-[11px]">
                                      <span className="text-black text-[12px]">¥{Math.round(product.price * 1.3)}</span>
                                      <span className="text-teal-600 text-[9px]">省¥{(Math.round(product.price * 1.3) - product.price).toFixed(2)}</span>
                                    </div>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200 text-[11px]">
                                    <span className="text-black text-[12px]">¥{product.price}</span>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200 text-[11px]">
                                    <span className="text-black text-[12px]">¥{(product.price * 0.95).toFixed(2)}</span>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <span className="text-black text-[12px]">¥{(product.price * 0.9).toFixed(2)}</span>
                                  </td>
                                  <td rowSpan={2} className="px-2 py-2 border-b border-l border-gray-200 min-w-[100px] text-[12px]">
                                    <div className="space-y-0.5">
                                      <div className="text-gray-600 text-[10px]">• 首单立减10元</div>
                                      <div className="text-gray-600 text-[10px]">• 满500送50</div>
                                      <div className="text-gray-600 text-[10px]">• 会员专享9折</div>
                                    </div>
                                  </td>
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
                                        <div className="text-gray-600 text-[10px]">一级代理: 30%</div>
                                        <div className="text-gray-600 text-[10px]">二级代理: 20%</div>
                                        <div className="text-gray-600 text-[10px]">终端零售: 40%</div>
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                                <tr className="bg-white hover:bg-gray-50 transition-colors">
                                  <td className="px-2 py-2 border-b border-l border-gray-200 bg-green-600 text-[10px]">
                                    <span className="text-white text-[12px]">利润</span>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-black text-[11px]">¥{(product.cost * 0.95 - product.cost).toFixed(2)}</span>
                                      <span className="text-gray-500 text-[9px]">(-5%)</span>
                                    </div>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-black text-[11px]">¥0</span>
                                      <span className="text-gray-500 text-[9px]">(0%)</span>
                                    </div>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-black text-[11px]">¥{(product.price - product.cost).toFixed(2)}</span>
                                      <span className="text-gray-500 text-[9px]">{((product.price - product.cost) / product.price * 100).toFixed(1)}%</span>
                                    </div>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-black text-[11px]">¥{(Math.round(product.price * 1.3) - product.cost).toFixed(2)}</span>
                                      <span className="text-gray-500 text-[9px]">{(((Math.round(product.price * 1.3) - product.cost) / product.cost) * 100).toFixed(1)}%</span>
                                    </div>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-black text-[11px]">¥{(product.price - product.cost).toFixed(2)}</span>
                                      <span className="text-gray-500 text-[9px]">{((product.price - product.cost) / product.price * 100).toFixed(1)}%</span>
                                    </div>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-black text-[11px]">¥{(product.price * 0.95 - product.cost).toFixed(2)}</span>
                                      <span className="text-gray-500 text-[9px]">{((product.price * 0.95 - product.cost) / (product.price * 0.95) * 100).toFixed(1)}%</span>
                                    </div>
                                  </td>
                                  <td className="px-2 py-2 border-b border-l border-gray-200">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-black text-[11px]">¥{(product.price * 0.9 - product.cost).toFixed(2)}</span>
                                      <span className="text-gray-500 text-[9px]">{((product.price * 0.9 - product.cost) / (product.price * 0.9) * 100).toFixed(1)}%</span>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* 8维评分模块 */}
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                          className="grid grid-cols-4 gap-1.5"
                        >
                          <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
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
                                <div className="font-bold text-blue-600 text-[9px]">{product.complianceScore}</div>
                              </div>
                              <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                <div className="text-[8px] text-gray-600 font-bold">详情</div>
                                <div className="font-bold text-blue-600 text-[9px]">{product.qualityScore}</div>
                              </div>
                              <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                <div className="text-[8px] text-gray-600 font-bold">SKU</div>
                                <div className="font-bold text-blue-600 text-[9px]">{product.marketPotential}</div>
                              </div>
                            </div>
                          </motion.div>

                          <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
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

                          <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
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

                          <motion.div
                            whileHover={{ scale: 1.02, y: -2 }}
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
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">未找到符合条件的商品</p>
              <p className="text-sm text-gray-400 mt-2">请尝试调整筛选条件</p>
            </div>
          )}
        </div>
      )}

      {selectedTab === 'orders' && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">订单管理</h2>
          <div className="text-center py-12 text-gray-500">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>订单管理功能开发中...</p>
          </div>
        </div>
      )}
    </div>
  );
}
