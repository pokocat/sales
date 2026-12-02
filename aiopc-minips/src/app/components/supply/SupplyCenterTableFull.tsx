import { useState } from 'react';
import {
  Package,
  Search,
  Star,
  CheckCircle,
  Clock,
  Eye,
  ShoppingCart,
  Sparkles,
  Building2,
} from 'lucide-react';
import { ProductScoreDetails } from './ProductScoreTable';
import { ScoreDetailModal } from './ScoreDetailModal';

interface SuppliedProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  cost: number;
  score: number;
  completeness: number;
  status: 'approved' | 'pending' | 'rejected';
  sales: number;
  stock: number;
  images: string[];
  approvedDate: string;
  hasKnowledgeBase: boolean;
  aiOptimized: boolean;
  scoreDetails: ProductScoreDetails;
}

export function SupplyCenterTableFull() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'approved' | 'pending'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDimension, setSelectedDimension] = useState<{
    productName: string;
    dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo';
    score: number;
  } | null>(null);

  const products: SuppliedProduct[] = [
    {
      id: '1',
      name: 'NMN抗衰老胶囊 9000mg高纯度',
      supplier: '优品国际贸易',
      category: '保健品',
      price: 299,
      cost: 120,
      score: 95,
      completeness: 98,
      status: 'approved',
      sales: 3456,
      stock: 1200,
      images: ['from-blue-500 to-indigo-500'],
      approvedDate: '2025-11-20',
      hasKnowledgeBase: true,
      aiOptimized: true,
      scoreDetails: {
        basicInfo: 98,
        mainImages: 100,
        detailImages: 95,
        momentsMaterial: 100,
        communityMaterial: 98,
        pricingStrategy: 100,
        productVideo: 90,
        skuInfo: 100,
      },
    },
    {
      id: '2',
      name: '日本进口胶原蛋白粉',
      supplier: '跨境优选供应商',
      category: '美容护肤',
      price: 458,
      cost: 180,
      score: 92,
      completeness: 95,
      status: 'approved',
      sales: 2341,
      stock: 560,
      images: ['from-pink-500 to-rose-500'],
      approvedDate: '2025-11-21',
      hasKnowledgeBase: true,
      aiOptimized: true,
      scoreDetails: {
        basicInfo: 95,
        mainImages: 100,
        detailImages: 90,
        momentsMaterial: 95,
        communityMaterial: 92,
        pricingStrategy: 98,
        productVideo: 88,
        skuInfo: 95,
      },
    },
    {
      id: '3',
      name: '维生素C咀嚼片 500mg',
      supplier: '良品药业供应链',
      category: '保健品',
      price: 89,
      cost: 35,
      score: 88,
      completeness: 85,
      status: 'pending',
      sales: 0,
      stock: 0,
      images: ['from-orange-500 to-red-500'],
      approvedDate: '',
      hasKnowledgeBase: false,
      aiOptimized: false,
      scoreDetails: {
        basicInfo: 85,
        mainImages: 90,
        detailImages: 80,
        momentsMaterial: 85,
        communityMaterial: 82,
        pricingStrategy: 90,
        productVideo: 70,
        skuInfo: 88,
      },
    },
    {
      id: '4',
      name: 'AI创业实战课程（完整版）',
      supplier: '知识学院',
      category: '在线课程',
      price: 1999,
      cost: 0,
      score: 96,
      completeness: 100,
      status: 'approved',
      sales: 567,
      stock: 999,
      images: ['from-purple-500 to-indigo-500'],
      approvedDate: '2025-11-22',
      hasKnowledgeBase: true,
      aiOptimized: true,
      scoreDetails: {
        basicInfo: 100,
        mainImages: 100,
        detailImages: 100,
        momentsMaterial: 100,
        communityMaterial: 95,
        pricingStrategy: 100,
        productVideo: 100,
        skuInfo: 100,
      },
    },
    {
      id: '5',
      name: '智能体脂秤家用精准电子秤',
      supplier: '上海智能科技',
      category: '智能硬件',
      price: 199,
      cost: 85,
      score: 90,
      completeness: 92,
      status: 'approved',
      sales: 4200,
      stock: 880,
      images: ['from-cyan-500 to-blue-500'],
      approvedDate: '2025-11-19',
      hasKnowledgeBase: true,
      aiOptimized: true,
      scoreDetails: {
        basicInfo: 92,
        mainImages: 95,
        detailImages: 88,
        momentsMaterial: 92,
        communityMaterial: 90,
        pricingStrategy: 95,
        productVideo: 85,
        skuInfo: 90,
      },
    },
    {
      id: '6',
      name: '有机燕麦片礼盒装 无糖即食',
      supplier: '北京健康食品',
      category: '食品饮料',
      price: 128,
      cost: 45,
      score: 89,
      completeness: 88,
      status: 'approved',
      sales: 5800,
      stock: 1500,
      images: ['from-amber-500 to-orange-500'],
      approvedDate: '2025-11-18',
      hasKnowledgeBase: true,
      aiOptimized: false,
      scoreDetails: {
        basicInfo: 88,
        mainImages: 90,
        detailImages: 85,
        momentsMaterial: 88,
        communityMaterial: 86,
        pricingStrategy: 90,
        productVideo: 80,
        skuInfo: 88,
      },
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

  const toggleAllProducts = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full flex items-center gap-1 font-medium">
            <CheckCircle className="w-3 h-3" />
            已审核
          </span>
        );
      case 'pending':
        return (
          <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full flex items-center gap-1 font-medium">
            <Clock className="w-3 h-3" />
            待审核
          </span>
        );
      default:
        return null;
    }
  };

  // 获取评分颜色
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-blue-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // 渲染评分单元格
  const renderScoreCell = (
    score: number,
    productName: string,
    dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo'
  ) => {
    return (
      <button
        onClick={() => {
          setSelectedDimension({ productName, dimensionType, score });
          setModalOpen(true);
        }}
        className="flex flex-col items-center gap-1 w-full hover:bg-white/50 rounded-lg py-2 transition-colors cursor-pointer group"
      >
        <span className={`text-sm font-semibold ${score >= 90 ? 'text-green-600' : score >= 75 ? 'text-blue-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'} group-hover:scale-110 transition-transform`}>
          {score}
        </span>
        <div className="w-12 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${getScoreColor(score)} transition-all`}
            style={{ width: `${score}%` }}
          />
        </div>
      </button>
    );
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedDimension(null);
  };

  return (
    <div className="p-8">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">供品中心</h1>
        <p className="text-gray-600">供应商已上传并审核通过的产品列表 - 完整素材评分展示</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-blue-100 text-sm mb-1">供品总数</p>
              <p className="text-4xl font-semibold">{stats.total}</p>
            </div>
            <Package className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-blue-100 text-sm">所有供应商产品</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-green-100 text-sm mb-1">已审核</p>
              <p className="text-4xl font-semibold">{stats.approved}</p>
            </div>
            <CheckCircle className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-green-100 text-sm">可供选品</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-orange-100 text-sm mb-1">待审核</p>
              <p className="text-4xl font-semibold">{stats.pending}</p>
            </div>
            <Clock className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-orange-100 text-sm">等待审核</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-purple-100 text-sm mb-1">平均评分</p>
              <p className="text-4xl font-semibold">{stats.avgScore}</p>
            </div>
            <Star className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-purple-100 text-sm">产品质量</p>
        </div>
      </div>

      {/* 筛选和搜索 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex gap-2">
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

          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索产品名称..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* 批量操作 */}
      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-800">已选择 {selectedProducts.length} 个产品</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                加入选品中心
              </button>
              <button className="px-4 py-2 bg-gray-500 text-white text-sm rounded-lg hover:bg-gray-600 transition-colors">
                取消选择
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 表格 */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-3 py-4 text-left sticky left-0 bg-gray-50 z-10">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={toggleAllProducts}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </th>
                <th className="px-3 py-4 text-left text-sm font-semibold text-gray-700 sticky left-10 bg-gray-50 z-10 min-w-[220px]">产品信息</th>
                <th className="px-3 py-4 text-left text-sm font-semibold text-gray-700 min-w-[120px]">供应商</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px]">分类</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[70px]">售价</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[70px]">成本</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[70px]">利润率</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[70px]">销量</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[70px]">库存</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[70px]">AI评分</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>基础信息</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>主图素材</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>详情页</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>朋友圈</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>社群种草</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>定价策略</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>产品视频</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px] bg-blue-50">
                  <div className="flex flex-col items-center">
                    <span>SKU信息</span>
                    <span className="text-xs text-gray-500 font-normal">完整度</span>
                  </div>
                </th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[80px]">状态</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[200px] sticky right-0 bg-gray-50 z-10">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => {
                const isSelected = selectedProducts.includes(product.id);
                const profitMargin = product.cost > 0 ? ((product.price - product.cost) / product.price * 100).toFixed(1) : '100.0';

                return (
                  <tr
                    key={product.id}
                    className={`hover:bg-gray-50 transition-colors ${isSelected ? 'bg-blue-50' : ''}`}
                  >
                    <td className="px-3 py-4 sticky left-0 bg-white z-10">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelectProduct(product.id)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-3 py-4 sticky left-10 bg-white z-10">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${product.images[0]} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Package className="w-6 h-6 text-white opacity-50" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate max-w-[160px]" title={product.name}>
                            {product.name}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            {product.aiOptimized && (
                              <span className="px-2 py-0.5 bg-purple-50 text-purple-600 text-xs rounded flex items-center gap-1">
                                <Sparkles className="w-3 h-3" />
                                AI优化
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{product.supplier}</span>
                      </div>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="font-semibold text-red-600">¥{product.price}</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="text-gray-600">¥{product.cost}</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="font-semibold text-green-600">{profitMargin}%</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="text-gray-700 font-medium">{product.sales.toLocaleString()}</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="text-gray-700 font-medium">{product.stock.toLocaleString()}</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Sparkles className="w-4 h-4 text-purple-500" />
                        <span className="font-semibold text-purple-600">{product.score}</span>
                      </div>
                    </td>
                    {/* 8个评分维度 */}
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.basicInfo, product.name, 'basicInfo')}
                    </td>
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.mainImages, product.name, 'mainImages')}
                    </td>
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.detailImages, product.name, 'detailImages')}
                    </td>
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.momentsMaterial, product.name, 'momentsMaterial')}
                    </td>
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.communityMaterial, product.name, 'communityMaterial')}
                    </td>
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.pricingStrategy, product.name, 'pricingStrategy')}
                    </td>
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.productVideo, product.name, 'productVideo')}
                    </td>
                    <td className="px-3 py-4 text-center bg-blue-50/30">
                      {renderScoreCell(product.scoreDetails.skuInfo, product.name, 'skuInfo')}
                    </td>
                    <td className="px-3 py-4 text-center">
                      {getStatusBadge(product.status)}
                    </td>
                    <td className="px-3 py-4 text-center sticky right-0 bg-white z-10">
                      <div className="flex gap-2 justify-center">
                        <button className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-1">
                          <ShoppingCart className="w-3 h-3" />
                          选品
                        </button>
                        <button className="px-3 py-1.5 bg-gray-50 text-gray-700 border border-gray-200 text-xs rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          详情
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="p-12 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-500 mb-2">暂无产品</p>
            <p className="text-gray-400">当前筛选条件下没有产品</p>
          </div>
        )}
      </div>

      {/* 评分详情模态框 */}
      {selectedDimension && (
        <ScoreDetailModal
          isOpen={modalOpen}
          onClose={handleCloseModal}
          productName={selectedDimension.productName}
          dimensionType={selectedDimension.dimensionType}
          score={selectedDimension.score}
        />
      )}
    </div>
  );
}
