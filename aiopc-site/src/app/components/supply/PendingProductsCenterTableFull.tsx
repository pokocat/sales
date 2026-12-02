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
} from 'lucide-react';
import { ProductScoreDetails } from './ProductScoreTable';
import { ScoreDetailModal } from './ScoreDetailModal';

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

export function PendingProductsCenterTableFull() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'reviewing' | 'need-info'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDimension, setSelectedDimension] = useState<{
    productName: string;
    dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo';
    score: number;
  } | null>(null);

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
    {
      id: '5',
      name: '智能体脂秤 家用精准电子秤',
      supplier: '上海智能科技',
      category: '智能硬件',
      price: 199,
      costPrice: 85,
      images: 12,
      uploadDate: '2025-11-23',
      aiScore: 90,
      completeness: 92,
      status: 'reviewing',
      productType: '一件代发',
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
      name: '瑜伽垫高端防滑款 加厚TPE环保材质',
      supplier: '广州运动用品',
      category: '运动健身',
      price: 168,
      costPrice: 60,
      images: 9,
      uploadDate: '2025-11-23',
      aiScore: 86,
      completeness: 88,
      status: 'pending',
      productType: '云仓囤货',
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
        return { label: '待审核', color: 'orange', bgColor: 'bg-orange-100', textColor: 'text-orange-700' };
      case 'reviewing':
        return { label: '审核中', color: 'blue', bgColor: 'bg-blue-100', textColor: 'text-blue-700' };
      case 'need-info':
        return { label: '需补充', color: 'red', bgColor: 'bg-red-100', textColor: 'text-red-700' };
      default:
        return { label: '未知', color: 'gray', bgColor: 'bg-gray-100', textColor: 'text-gray-700' };
    }
  };

  const toggleProductSelection = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleAllProducts = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p) => p.id));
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
      {/* 标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">待审核产品中心</h1>
        <p className="text-gray-600">供应商上传的产品，等待平台审核 - 完整素材评分展示</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-blue-100 text-sm mb-1">待审核总数</p>
              <p className="text-4xl font-semibold">{stats.total}</p>
            </div>
            <Package className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-blue-100 text-sm">供应商上传产品</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-orange-100 text-sm mb-1">待审核</p>
              <p className="text-4xl font-semibold">{stats.pending}</p>
            </div>
            <Clock className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-orange-100 text-sm">等待处理</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-blue-100 text-sm mb-1">审核中</p>
              <p className="text-4xl font-semibold">{stats.reviewing}</p>
            </div>
            <Eye className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-blue-100 text-sm">正在审核</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-red-100 text-sm mb-1">需补充</p>
              <p className="text-4xl font-semibold">{stats.needInfo}</p>
            </div>
            <AlertCircle className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-red-100 text-sm">信息不完整</p>
        </div>
      </div>

      {/* 筛选和搜索 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部 ({stats.total})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'pending'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              待审核 ({stats.pending})
            </button>
            <button
              onClick={() => setFilterStatus('reviewing')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'reviewing'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              审核中 ({stats.reviewing})
            </button>
            <button
              onClick={() => setFilterStatus('need-info')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'need-info'
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              需补充 ({stats.needInfo})
            </button>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索产品名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 批量操作 */}
      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-800">已选择 {selectedProducts.length} 个产品</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors">
                批量通过
              </button>
              <button className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-600 transition-colors">
                批量需补充
              </button>
              <button className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-colors">
                批量拒绝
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
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[100px]">上传日期</th>
                <th className="px-3 py-4 text-center text-sm font-semibold text-gray-700 min-w-[320px] sticky right-0 bg-gray-50 z-10">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((product) => {
                const statusConfig = getStatusConfig(product.status);
                const profitMargin = ((product.price - product.costPrice) / product.price * 100).toFixed(1);
                const isSelected = selectedProducts.includes(product.id);

                return (
                  <tr
                    key={product.id}
                    className={`hover:bg-gray-50 transition-colors ${isSelected ? 'bg-blue-50' : ''}`}
                  >
                    <td className="px-3 py-4 sticky left-0 bg-white z-10">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleProductSelection(product.id)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-3 py-4 sticky left-10 bg-white z-10">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-6 h-6 text-gray-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate max-w-[160px]" title={product.name}>
                            {product.name}
                          </p>
                          <p className="text-sm text-gray-500">{product.images}张图片</p>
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
                      <span className="text-gray-600">¥{product.costPrice}</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="font-semibold text-green-600">{profitMargin}%</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Sparkles className="w-4 h-4 text-purple-500" />
                        <span className="font-semibold text-purple-600">{product.aiScore}</span>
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
                      <span className={`px-2 py-1 ${statusConfig.bgColor} ${statusConfig.textColor} text-xs rounded-full font-medium`}>
                        {statusConfig.label}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className="text-sm text-gray-600">{product.uploadDate}</span>
                    </td>
                    <td className="px-3 py-4 text-center sticky right-0 bg-white z-10">
                      <div className="flex gap-2 justify-center">
                        <button className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600 transition-colors flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          通过
                        </button>
                        <button className="px-3 py-1.5 bg-blue-50 text-blue-600 border border-blue-200 text-xs rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          详情
                        </button>
                        <button className="px-3 py-1.5 bg-orange-50 text-orange-600 border border-orange-200 text-xs rounded-lg hover:bg-orange-100 transition-colors flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          补充
                        </button>
                        <button className="px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 text-xs rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1">
                          <XCircle className="w-3 h-3" />
                          拒绝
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
            <p className="text-xl text-gray-500 mb-2">暂无待审核产品</p>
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
