import { useState } from 'react';
import {
  Package,
  Search,
  Filter,
  Star,
  CheckCircle,
  Clock,
  TrendingUp,
  Eye,
  ShoppingCart,
  BarChart3,
  Sparkles,
  Download,
  Share2,
} from 'lucide-react';

interface SuppliedProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  score: number;
  completeness: number;
  status: 'approved' | 'pending' | 'rejected';
  sales: number;
  stock: number;
  images: string[];
  approvedDate: string;
  hasKnowledgeBase: boolean;
  aiOptimized: boolean;
}

export function SupplyCenter() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'approved' | 'pending'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const products: SuppliedProduct[] = [
    {
      id: '1',
      name: 'NMN抗衰老胶囊 9000mg高纯度',
      supplier: '优品国际贸易',
      category: '保健品',
      price: 299,
      score: 95,
      completeness: 98,
      status: 'approved',
      sales: 3456,
      stock: 1200,
      images: ['from-blue-500 to-indigo-500'],
      approvedDate: '2025-11-20',
      hasKnowledgeBase: true,
      aiOptimized: true,
    },
    {
      id: '2',
      name: '日本进口胶原蛋白粉',
      supplier: '跨境优选供应商',
      category: '美容护肤',
      price: 458,
      score: 92,
      completeness: 95,
      status: 'approved',
      sales: 2341,
      stock: 560,
      images: ['from-pink-500 to-rose-500'],
      approvedDate: '2025-11-21',
      hasKnowledgeBase: true,
      aiOptimized: true,
    },
    {
      id: '3',
      name: '维生素C咀嚼片 500mg',
      supplier: '良品药业供应链',
      category: '保健品',
      price: 89,
      score: 88,
      completeness: 85,
      status: 'pending',
      sales: 0,
      stock: 0,
      images: ['from-orange-500 to-red-500'],
      approvedDate: '',
      hasKnowledgeBase: false,
      aiOptimized: false,
    },
    {
      id: '4',
      name: 'AI创业实战课程（完整版）',
      supplier: '知识学院',
      category: '在线课程',
      price: 1999,
      score: 96,
      completeness: 100,
      status: 'approved',
      sales: 567,
      stock: 999,
      images: ['from-purple-500 to-indigo-500'],
      approvedDate: '2025-11-22',
      hasKnowledgeBase: true,
      aiOptimized: true,
    },
  ];

  const filteredProducts = products.filter((product) => {
    if (selectedFilter !== 'all' && product.status !== selectedFilter) return false;
    if (searchTerm && !product.name.toLowerCase().includes(searchTerm.toLowerCase()))
      return false;
    return true;
  });

  const stats = {
    total: products.length,
    approved: products.filter((p) => p.status === 'approved').length,
    pending: products.filter((p) => p.status === 'pending').length,
    avgScore: Math.round(products.reduce((acc, p) => acc + p.score, 0) / products.length),
  };

  const handleSelectProduct = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  const handleBatchSelect = () => {
    alert(`已选择 ${selectedProducts.length} 个产品加入选品中心`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full flex items-center gap-1">
            <CheckCircle className="w-3 h-3" />
            已审核
          </span>
        );
      case 'pending':
        return (
          <span className="px-2 py-1 bg-orange-50 text-orange-600 text-xs rounded-full flex items-center gap-1">
            <Clock className="w-3 h-3" />
            待审核
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">供品中心</h1>
        <p className="text-gray-600">供应商已上传并审核通过的产品列表</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">供品总数</p>
              <p className="text-3xl font-semibold text-blue-600">{stats.total}</p>
            </div>
            <Package className="w-12 h-12 text-blue-500 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">已审核</p>
              <p className="text-3xl font-semibold text-green-600">{stats.approved}</p>
            </div>
            <CheckCircle className="w-12 h-12 text-green-500 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">待审核</p>
              <p className="text-3xl font-semibold text-orange-600">{stats.pending}</p>
            </div>
            <Clock className="w-12 h-12 text-orange-500 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">平均评分</p>
              <p className="text-3xl font-semibold text-purple-600">{stats.avgScore}</p>
            </div>
            <Star className="w-12 h-12 text-purple-500 opacity-20" />
          </div>
        </div>
      </div>

      {/* 搜索和筛选 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="✨ AI智能搜索产品名称、供应商..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>
          <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Filter className="w-5 h-5" />
            筛选
          </button>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedFilter === 'all'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            全部 ({stats.total})
          </button>
          <button
            onClick={() => setSelectedFilter('approved')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedFilter === 'approved'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            已审核 ({stats.approved})
          </button>
          <button
            onClick={() => setSelectedFilter('pending')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedFilter === 'pending'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            待审核 ({stats.pending})
          </button>
        </div>
      </div>

      {/* 批量操作栏 */}
      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                已选择 {selectedProducts.length} 个产品
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleBatchSelect}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                加入选品中心
              </button>
              <button
                onClick={() => setSelectedProducts([])}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消选择
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 产品列表 */}
      <div className="space-y-4">
        {filteredProducts.map((product) => {
          const isSelected = selectedProducts.includes(product.id);

          return (
            <div
              key={product.id}
              className={`bg-white rounded-xl shadow-sm p-6 transition-all ${
                isSelected ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="flex items-start gap-6">
                {/* 选择框 */}
                <div className="flex items-center pt-2">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleSelectProduct(product.id)}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                </div>

                {/* 产品图片 */}
                <div
                  className={`w-24 h-24 bg-gradient-to-br ${product.images[0]} rounded-xl flex items-center justify-center flex-shrink-0`}
                >
                  <Package className="w-12 h-12 text-white opacity-50" />
                </div>

                {/* 产品信息 */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{product.name}</h3>
                        {getStatusBadge(product.status)}
                        {product.aiOptimized && (
                          <span className="px-2 py-1 bg-purple-50 text-purple-600 text-xs rounded-full flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            AI优化
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>供应商: {product.supplier}</span>
                        <span>分类: {product.category}</span>
                        {product.status === 'approved' && (
                          <span>审核日期: {product.approvedDate}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-semibold text-red-600">¥{product.price}</p>
                    </div>
                  </div>

                  {/* 数据指标 */}
                  <div className="grid grid-cols-5 gap-4 mb-4">
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Star className="w-4 h-4 text-blue-600" />
                        <p className="text-lg font-semibold text-blue-600">{product.score}</p>
                      </div>
                      <p className="text-xs text-gray-600">综合评分</p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <p className="text-lg font-semibold text-green-600">
                          {product.completeness}%
                        </p>
                      </div>
                      <p className="text-xs text-gray-600">完整度</p>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-3 text-center">
                      <p className="text-lg font-semibold text-purple-600">{product.sales}</p>
                      <p className="text-xs text-gray-600">销量</p>
                    </div>

                    <div className="bg-orange-50 rounded-lg p-3 text-center">
                      <p className="text-lg font-semibold text-orange-600">{product.stock}</p>
                      <p className="text-xs text-gray-600">库存</p>
                    </div>

                    <div className="bg-indigo-50 rounded-lg p-3 text-center">
                      <p className="text-lg font-semibold text-indigo-600">
                        {product.hasKnowledgeBase ? '✓' : '×'}
                      </p>
                      <p className="text-xs text-gray-600">知识库</p>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium flex items-center justify-center gap-1">
                      <Eye className="w-4 h-4" />
                      查看详情
                    </button>
                    <button className="flex-1 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium flex items-center justify-center gap-1">
                      <ShoppingCart className="w-4 h-4" />
                      加入选品
                    </button>
                    <button className="flex-1 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium flex items-center justify-center gap-1">
                      <BarChart3 className="w-4 h-4" />
                      数据分析
                    </button>
                    <button className="py-2 px-4 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无符合条件的产品</p>
        </div>
      )}
    </div>
  );
}
