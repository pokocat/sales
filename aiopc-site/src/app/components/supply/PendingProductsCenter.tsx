import { useState } from 'react';
import {
  Package,
  Clock,
  Building2,
  Star,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  FileText,
  Image as ImageIcon,
  Sparkles,
  Filter,
  Search,
} from 'lucide-react';
import { ProductScoreTable, ProductScoreDetails } from './ProductScoreTable';

interface PendingProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  costPrice: number;
  images: number;
  uploadDate: string;
  aiScore: number;
  completeness: number;
  status: 'pending' | 'reviewing' | 'need-info';
  productType: string;
  scoreDetails: ProductScoreDetails;
}

export function PendingProductsCenter() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'reviewing' | 'need-info'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const pendingProducts: PendingProduct[] = [
    {
      id: '1',
      name: '日本进口美白精华液 30ml 补水保湿淡斑',
      supplier: '深圳优品供应链',
      category: '美妆个护',
      price: 299,
      costPrice: 120,
      images: 8,
      uploadDate: '2025-11-25',
      aiScore: 92,
      completeness: 95,
      status: 'pending',
      productType: '一件代发',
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
    },
    {
      id: '2',
      name: '无线蓝牙耳机 降噪版 长续航运动耳机',
      supplier: '广州电子科技',
      category: '数码3C',
      price: 199,
      costPrice: 85,
      images: 6,
      uploadDate: '2025-11-25',
      aiScore: 78,
      completeness: 82,
      status: 'need-info',
      productType: '云仓囤货',
      scoreDetails: {
        basicInfo: 85,
        mainImages: 80,
        detailImages: 70,
        momentsMaterial: 75,
        communityMaterial: 80,
        pricingStrategy: 90,
        productVideo: 60,
        skuInfo: 85,
      },
    },
    {
      id: '3',
      name: '儿童益智玩具 早教积木 3-6岁',
      supplier: '东莞玩具工厂',
      category: '母婴玩具',
      price: 89,
      costPrice: 35,
      images: 10,
      uploadDate: '2025-11-24',
      aiScore: 88,
      completeness: 90,
      status: 'reviewing',
      productType: '一件代发',
      scoreDetails: {
        basicInfo: 90,
        mainImages: 95,
        detailImages: 85,
        momentsMaterial: 90,
        communityMaterial: 85,
        pricingStrategy: 95,
        productVideo: 80,
        skuInfo: 90,
      },
    },
    {
      id: '4',
      name: '有机黑芝麻核桃黑豆粉 营养早餐代餐粉',
      supplier: '北京健康食品',
      category: '食品饮料',
      price: 68,
      costPrice: 28,
      images: 5,
      uploadDate: '2025-11-24',
      aiScore: 85,
      completeness: 88,
      status: 'pending',
      productType: 'CPS分销',
      scoreDetails: {
        basicInfo: 88,
        mainImages: 90,
        detailImages: 85,
        momentsMaterial: 85,
        communityMaterial: 90,
        pricingStrategy: 90,
        productVideo: 75,
        skuInfo: 85,
      },
    },
  ];

  const filteredProducts = pendingProducts.filter((product) => {
    if (filterStatus !== 'all' && product.status !== filterStatus) return false;
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()))
      return false;
    return true;
  });

  const stats = {
    total: pendingProducts.length,
    pending: pendingProducts.filter((p) => p.status === 'pending').length,
    reviewing: pendingProducts.filter((p) => p.status === 'reviewing').length,
    needInfo: pendingProducts.filter((p) => p.status === 'need-info').length,
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: '待审核', color: 'orange', bgColor: 'bg-orange-50', textColor: 'text-orange-600' };
      case 'reviewing':
        return { label: '审核中', color: 'blue', bgColor: 'bg-blue-50', textColor: 'text-blue-600' };
      case 'need-info':
        return { label: '需补充', color: 'red', bgColor: 'bg-red-50', textColor: 'text-red-600' };
      default:
        return { label: '未知', color: 'gray', bgColor: 'bg-gray-50', textColor: 'text-gray-600' };
    }
  };

  return (
    <div className="p-6">
      {/* 标题 */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-md">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">待审核产品中心</h1>
          </div>
        </div>
        <p className="text-gray-600 ml-12">供应商上传的产品，等待平台审核</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg shadow-md p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-blue-100 text-xs mb-1">待审核总数</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Package className="w-8 h-8 opacity-20" />
          </div>
          <p className="text-blue-100 text-xs">供应商上传产品</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg shadow-md p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-orange-100 text-xs mb-1">待审核</p>
              <p className="text-2xl font-bold">{stats.pending}</p>
            </div>
            <Clock className="w-8 h-8 opacity-20" />
          </div>
          <p className="text-orange-100 text-xs">等待处理</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg shadow-md p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-blue-100 text-xs mb-1">审核中</p>
              <p className="text-2xl font-bold">{stats.reviewing}</p>
            </div>
            <Eye className="w-8 h-8 opacity-20" />
          </div>
          <p className="text-blue-100 text-xs">正在审核</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-lg shadow-md p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-red-100 text-xs mb-1">需补充</p>
              <p className="text-2xl font-bold">{stats.needInfo}</p>
            </div>
            <AlertCircle className="w-8 h-8 opacity-20" />
          </div>
          <p className="text-red-100 text-xs">信息不完整</p>
        </div>
      </div>

      {/* 筛选和搜索 */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                filterStatus === 'all'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部 ({stats.total})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                filterStatus === 'pending'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              待审核 ({stats.pending})
            </button>
            <button
              onClick={() => setFilterStatus('reviewing')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                filterStatus === 'reviewing'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              审核中 ({stats.reviewing})
            </button>
            <button
              onClick={() => setFilterStatus('need-info')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                filterStatus === 'need-info'
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              需补充 ({stats.needInfo})
            </button>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="✨ AI智能搜索产品名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 产品列表 */}
      <div className="space-y-4">
        {filteredProducts.map((product) => {
          const statusConfig = getStatusConfig(product.status);
          const profitMargin = ((product.price - product.costPrice) / product.price * 100).toFixed(1);

          return (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-6">
                {/* 产品图片区域 */}
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ImageIcon className="w-12 h-12 text-gray-400" />
                  <span className="absolute mt-20 px-2 py-0.5 bg-blue-500 text-white text-xs rounded">
                    {product.images}张图
                  </span>
                </div>

                {/* 产品信息 */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          <span>{product.supplier}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Package className="w-4 h-4" />
                          <span>{product.category}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>上传: {product.uploadDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`px-3 py-1 ${statusConfig.bgColor} ${statusConfig.textColor} text-sm rounded-full font-medium`}>
                        {statusConfig.label}
                      </span>
                    </div>
                  </div>

                  {/* 产品标签 */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2 py-1 bg-purple-50 text-purple-600 text-xs rounded">
                      {product.productType}
                    </span>
                  </div>

                  {/* 关键指标 */}
                  <div className="grid grid-cols-5 gap-4 mb-4">
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Sparkles className="w-4 h-4 text-blue-600" />
                        <span className="text-xs text-gray-600">AI评分</span>
                      </div>
                      <p className="text-2xl font-semibold text-blue-600">{product.aiScore}</p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-600 mb-1">完整度</p>
                      <p className="text-2xl font-semibold text-green-600">{product.completeness}%</p>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-600 mb-1">售价</p>
                      <p className="text-2xl font-semibold text-purple-600">¥{product.price}</p>
                    </div>

                    <div className="bg-orange-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-600 mb-1">成本</p>
                      <p className="text-2xl font-semibold text-orange-600">¥{product.costPrice}</p>
                    </div>

                    <div className="bg-pink-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-600 mb-1">毛利率</p>
                      <p className="text-2xl font-semibold text-pink-600">{profitMargin}%</p>
                    </div>
                  </div>

                  {/* AI分析提示 */}
                  {product.aiScore < 80 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-yellow-900 mb-1">AI审核建议</p>
                          <p className="text-sm text-yellow-700">
                            产品信息完整度较低，建议补充：产品详情、使用方法、规格参数
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 素材完整度表格 */}
                  <div className="mb-4">
                    <ProductScoreTable scoreDetails={product.scoreDetails} compact={true} showDetails={false} />
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex gap-3">
                    <button className="flex-1 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      通过审核
                    </button>
                    <button className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                      <Eye className="w-5 h-5" />
                      查看详情
                    </button>
                    <button className="flex-1 py-2 bg-orange-50 text-orange-600 rounded-lg font-medium hover:bg-orange-100 transition-colors flex items-center justify-center gap-2">
                      <FileText className="w-5 h-5" />
                      需补充信息
                    </button>
                    <button className="flex-1 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
                      <XCircle className="w-5 h-5" />
                      拒绝
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-xl text-gray-500 mb-2">暂无待审核产品</p>
          <p className="text-gray-400">当前筛选条件下没有产品</p>
        </div>
      )}

      {/* 流程说明 */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center">审核流程说明</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mx-auto mb-3">
              1
            </div>
            <h3 className="font-semibold mb-2">供应商上传</h3>
            <p className="text-sm text-gray-600">
              供应商通过AI智能上货工具上传产品信息和图片
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold mx-auto mb-3">
              2
            </div>
            <h3 className="font-semibold mb-2">AI初审</h3>
            <p className="text-sm text-gray-600">
              AI自动评分，检测信息完整度和产品质量
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-semibold mx-auto mb-3">
              3
            </div>
            <h3 className="font-semibold mb-2">人工审核</h3>
            <p className="text-sm text-gray-600">
              平台人工审核产品信息，可通过/补充/拒绝
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-semibold mx-auto mb-3">
              4
            </div>
            <h3 className="font-semibold mb-2">进入供品中心</h3>
            <p className="text-sm text-gray-600">
              审核通过后进入供品中心，可供平台选品
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}