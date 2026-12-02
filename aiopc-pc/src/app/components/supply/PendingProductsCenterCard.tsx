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
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ProductScoreDetails } from './ProductScoreTable';
import { ScoreDetailModal } from './ScoreDetailModal';
import { ProductScoreDetailPage } from './ProductScoreDetailPage';
import { ProductDetailPage } from './ProductDetailPage';
import { ProductEditForm } from './ProductEditForm';
import { ProductFormModal } from './ProductFormModal';
import { ProductDetailModal } from './ProductDetailModal';
import { AIOptimizationEngine } from './AIOptimizationEngine';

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

interface PendingProduct {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  marketPrice: number;
  costPrice: number;
  images: number;
  uploadDate: string;
  aiScore: number;
  completeness: number;
  status: 'pending' | 'reviewing' | 'need-info';
  productType: string;
  productMode: 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life';
  tags: string[];
  image?: string;
  isCombo?: boolean;
  comboProducts?: ComboProduct[];
  tierPrices?: TierPrice[];
  scoreDetails: ProductScoreDetails;
}

export function PendingProductsCenterCard() {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'reviewing' | 'need-info'>(
    'all'
  );
  const [filterMode, setFilterMode] = useState<'all' | 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSupplyMethods, setFilterSupplyMethods] = useState<string[]>([]);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [expandedProducts, setExpandedProducts] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailPageOpen, setDetailPageOpen] = useState(false);
  const [productDetailOpen, setProductDetailOpen] = useState(false);
  const [productEditOpen, setProductEditOpen] = useState(false);
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [productFormMode, setProductFormMode] = useState<'create' | 'edit'>('create');
  const [productFormInitialTab, setProductFormInitialTab] = useState<'basic' | 'images' | 'detail' | 'moments' | 'community' | 'pricing' | 'video' | 'sku'>('basic');
  const [newProductDetailOpen, setNewProductDetailOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<PendingProduct | null>(null);
  const [selectedDimension, setSelectedDimension] = useState<{
    productName: string;
    dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo';
    score: number;
  } | null>(null);
  const [aiOptimizationOpen, setAiOptimizationOpen] = useState(false);
  const [approvalModalOpen, setApprovalModalOpen] = useState(false);
  const [approvalType, setApprovalType] = useState<'approve' | 'reject'>('approve');
  const [expandedStatus, setExpandedStatus] = useState<string[]>([]);

  const pendingProducts: PendingProduct[] = [
    {
      id: '1',
      name: '日本进口美白精华液 30ml 补水保湿淡斑',
      supplier: '深圳优品供应链',
      category: '美妆个护',
      price: 299,
      marketPrice: 399,
      costPrice: 120,
      images: 8,
      uploadDate: '2025-11-25',
      aiScore: 92,
      completeness: 95,
      status: 'pending',
      productType: '一件代发',
      productMode: 'cross-border',
      tags: ['热销', '进口', 'AI优化', '高利润'],
      image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc2NDI3OTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      tierPrices: [
        { minQty: 1, maxQty: 9, price: 299 },
        { minQty: 10, maxQty: 49, price: 279 },
        { minQty: 50, maxQty: 99, price: 259 },
        { minQty: 100, maxQty: null, price: 239 },
      ],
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
      name: '护肤三件套礼盒装（精华+面霜+眼霜）',
      supplier: '深圳优品供应链',
      category: '美妆个护',
      price: 598,
      marketPrice: 899,
      costPrice: 280,
      images: 12,
      uploadDate: '2025-11-25',
      aiScore: 95,
      completeness: 98,
      status: 'reviewing',
      productType: '一件代发',
      productMode: 'normal',
      tags: ['组合装', '礼盒', '高利润', 'AI优化'],
      image: 'https://images.unsplash.com/photo-1664849173063-8d8244ac3933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMGdpZnQlMjBzZXR8ZW58MXx8fHwxNzY0MzA1NzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      isCombo: true,
      comboProducts: [
        { id: 'c1', name: '美白精华液 30ml', quantity: 1 },
        { id: 'c2', name: '保湿面霜 50g', quantity: 1 },
        { id: 'c3', name: '紧致眼霜 20g', quantity: 1 },
      ],
      tierPrices: [
        { minQty: 1, maxQty: 4, price: 598 },
        { minQty: 5, maxQty: 19, price: 568 },
        { minQty: 20, maxQty: null, price: 538 },
      ],
      scoreDetails: {
        basicInfo: 98,
        mainImages: 100,
        detailImages: 95,
        momentsMaterial: 100,
        communityMaterial: 98,
        pricingStrategy: 100,
        productVideo: 90,
        skuInfo: 95,
      },
    },
    {
      id: '3',
      name: 'Python全栈开发工程师训练营',
      supplier: '北京教育科技',
      category: '知识付费',
      price: 1999,
      marketPrice: 2999,
      costPrice: 500,
      images: 6,
      uploadDate: '2025-11-25',
      aiScore: 88,
      completeness: 92,
      status: 'reviewing',
      productType: '虚拟商品',
      productMode: 'knowledge',
      tags: ['编程', '在线课程', '就业指导', '高佣金'],
      image: 'https://images.unsplash.com/photo-1656680715953-75d4bbcbb839?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxweXRob24lMjBjb2RpbmclMjBsYXB0b3B8ZW58MXx8fHwxNzY0MzA1NzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      scoreDetails: {
        basicInfo: 90,
        mainImages: 88,
        detailImages: 92,
        momentsMaterial: 90,
        communityMaterial: 95,
        pricingStrategy: 88,
        productVideo: 85,
        skuInfo: 90,
      },
    },
    {
      id: '4',
      name: '澳洲直邮 Swisse钙片+维生素D 150粒',
      supplier: '澳洲代购供应链',
      category: '保健品',
      price: 168,
      marketPrice: 258,
      costPrice: 88,
      images: 7,
      uploadDate: '2025-11-24',
      aiScore: 90,
      completeness: 93,
      status: 'pending',
      productType: '跨境直邮',
      productMode: 'medicine',
      tags: ['澳洲直邮', '保健', 'OTC', '品质保证'],
      image: 'https://images.unsplash.com/photo-1606015989047-2ecc98a23ae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwc3VwcGxlbWVudHMlMjBwaWxsc3xlbnwxfHx8fDE3NjQyNjY2OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tierPrices: [
        { minQty: 1, maxQty: 4, price: 168 },
        { minQty: 5, maxQty: 9, price: 158 },
        { minQty: 10, maxQty: null, price: 148 },
      ],
      scoreDetails: {
        basicInfo: 95,
        mainImages: 92,
        detailImages: 90,
        momentsMaterial: 88,
        communityMaterial: 92,
        pricingStrategy: 95,
        productVideo: 88,
        skuInfo: 93,
      },
    },
    {
      id: '5',
      name: '京东自营手机 推广佣��15%',
      supplier: '京东联盟',
      category: '数码3C',
      price: 0,
      marketPrice: 0,
      costPrice: 0,
      images: 8,
      uploadDate: '2025-11-24',
      aiScore: 92,
      completeness: 95,
      status: 'pending',
      productType: 'CPS联盟',
      productMode: 'cps',
      tags: ['高佣金', '京东自营', '品质保障', '15%佣金'],
      image: 'https://images.unsplash.com/photo-1646718683720-076fd1c0b3ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwZGV2aWNlfGVufDF8fHx8MTc2NDIxNDU1NXww&ixlib=rb-4.1.0&q=80&w=1080',
      scoreDetails: {
        basicInfo: 95,
        mainImages: 95,
        detailImages: 92,
        momentsMaterial: 90,
        communityMaterial: 95,
        pricingStrategy: 92,
        productVideo: 90,
        skuInfo: 95,
      },
    },
    {
      id: '6',
      name: '海底捞火锅3-4人套餐券',
      supplier: '本地生活服务商',
      category: '本地生活',
      price: 188,
      marketPrice: 268,
      costPrice: 150,
      images: 10,
      uploadDate: '2025-11-23',
      aiScore: 87,
      completeness: 90,
      status: 'reviewing',
      productType: '到店核销',
      productMode: 'local-life',
      tags: ['火锅', '到店消费', '无需预约', '热门商圈'],
      image: 'https://images.unsplash.com/photo-1658853576987-23d2ca596e47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Rwb3QlMjByZXN0YXVyYW50JTIwZm9vZHxlbnwxfHx8fDE3NjQzMDU3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tierPrices: [
        { minQty: 1, maxQty: 9, price: 188 },
        { minQty: 10, maxQty: 29, price: 178 },
        { minQty: 30, maxQty: null, price: 168 },
      ],
      scoreDetails: {
        basicInfo: 90,
        mainImages: 88,
        detailImages: 85,
        momentsMaterial: 90,
        communityMaterial: 88,
        pricingStrategy: 92,
        productVideo: 82,
        skuInfo: 87,
      },
    },
  ];

  // 获取所有分类
  const allCategories = Array.from(new Set(pendingProducts.map(p => p.category)));
  
  // 获取所有标签
  const allTags = Array.from(new Set(pendingProducts.flatMap(p => p.tags)));

  const filteredProducts = pendingProducts.filter((product) => {
    if (filterStatus !== 'all' && product.status !== filterStatus) return false;
    if (filterMode !== 'all' && product.productMode !== filterMode) return false;
    if (filterCategory !== 'all' && product.category !== filterCategory) return false;
    if (filterTags.length > 0 && !filterTags.some(tag => product.tags.includes(tag))) return false;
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
        return { label: '待审核', color: 'orange', bgColor: 'bg-orange-100', textColor: 'text-orange-700', icon: Clock };
      case 'reviewing':
        return { label: '审核中', color: 'blue', bgColor: 'bg-blue-100', textColor: 'text-blue-700', icon: Eye };
      case 'need-info':
        return { label: '需补充', color: 'red', bgColor: 'bg-red-100', textColor: 'text-red-700', icon: AlertCircle };
      default:
        return { label: '未知', color: 'gray', bgColor: 'bg-gray-100', textColor: 'text-gray-700', icon: Package };
    }
  };

  const getProductModeConfig = (mode: string) => {
    const configs: { [key: string]: { label: string; color: string; bgColor: string; icon: any } } = {
      'cross-border': { label: '跨境电商', color: 'text-blue-700', bgColor: 'bg-blue-100', icon: '🌏' },
      'cps': { label: 'CPS分销', color: 'text-purple-700', bgColor: 'bg-purple-100', icon: '💰' },
      'knowledge': { label: '知识付费', color: 'text-indigo-700', bgColor: 'bg-indigo-100', icon: '📚' },
      'medicine': { label: '药品保健', color: 'text-green-700', bgColor: 'bg-green-100', icon: '💊' },
      'normal': { label: '普通商品', color: 'text-gray-700', bgColor: 'bg-gray-100', icon: '📦' },
      'local-life': { label: '本地生活', color: 'text-orange-700', bgColor: 'bg-orange-100', icon: '🏪' },
    };
    return configs[mode] || { label: '未知', color: 'text-gray-700', bgColor: 'bg-gray-100', icon: '📦' };
  };

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      '热销': 'bg-red-100 text-red-700',
      '进口': 'bg-blue-100 text-blue-700',
      'AI优化': 'bg-purple-100 text-purple-700',
      '高利润': 'bg-green-100 text-green-700',
      '组合装': 'bg-orange-100 text-orange-700',
      '礼盒': 'bg-pink-100 text-pink-700',
      '降噪': 'bg-indigo-100 text-indigo-700',
      '运动': 'bg-cyan-100 text-cyan-700',
      '长续航': 'bg-emerald-100 text-emerald-700',
      '益智': 'bg-violet-100 text-violet-700',
      '3-6岁': 'bg-amber-100 text-amber-700',
      '畅销': 'bg-rose-100 text-rose-700',
      '有机': 'bg-lime-100 text-lime-700',
      '营养': 'bg-teal-100 text-teal-700',
      '代餐': 'bg-sky-100 text-sky-700',
      '编程': 'bg-indigo-100 text-indigo-700',
      '在线课程': 'bg-purple-100 text-purple-700',
      '就业指导': 'bg-cyan-100 text-cyan-700',
      '高佣金': 'bg-green-100 text-green-700',
      '澳洲直邮': 'bg-blue-100 text-blue-700',
      '保健': 'bg-green-100 text-green-700',
      'OTC': 'bg-teal-100 text-teal-700',
      '品质保证': 'bg-emerald-100 text-emerald-700',
      '京东自营': 'bg-red-100 text-red-700',
      '品质保障': 'bg-blue-100 text-blue-700',
      '15%佣金': 'bg-purple-100 text-purple-700',
      '火锅': 'bg-red-100 text-red-700',
      '到店消费': 'bg-orange-100 text-orange-700',
      '无需预约': 'bg-green-100 text-green-700',
      '热门商圈': 'bg-pink-100 text-pink-700',
    };
    return colors[tag] || 'bg-gray-100 text-gray-700';
  };

  const toggleProductSelection = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleExpand = (id: string) => {
    setExpandedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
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
    product: PendingProduct,
    dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo',
    label: string
  ) => {
    return (
      <button
        onClick={() => handleOpenDetailPage(product)}
        className="flex flex-col items-center gap-0.5 hover:bg-gray-100 rounded p-1 transition-colors cursor-pointer group"
      >
        <span className="text-[9px] text-black">{label}</span>
        <span className="text-xs font-semibold text-black group-hover:scale-110 transition-transform">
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

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedDimension(null);
  };

  const handleOpenDetailPage = (product: PendingProduct) => {
    setSelectedProduct(product);
    setDetailPageOpen(true);
  };

  const handleCloseDetailPage = () => {
    setDetailPageOpen(false);
    setSelectedProduct(null);
  };

  const toggleTag = (tag: string) => {
    setFilterTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const toggleSupplyMethod = (method: string) => {
    setFilterSupplyMethods(prev => 
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const supplyMethods = [
    '一件代发',
    '云仓批采',
    '实体批采',
    'OEM',
    '独家授权',
    '淘宝CPS',
    '京东CPS',
    '抖音CPS',
    '拼多多CPS',
    '快手CPS',
    '微信小店CPS',
    '小红书CPS',
    '自营平台CPS'
  ];

  return (
    <div className="p-4">
      {/* 标题与操作按钮 */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl mb-1">待审核产品中心</h1>
          <p className="text-sm text-gray-600">供应商上传的产品，等待平台审核 - {viewMode === 'list' ? '列表视图' : '宫格视图'}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
          onClick={() => {
            setProductFormMode('create');
            setProductFormOpen(true);
          }}
          className="relative px-5 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all flex items-center gap-2.5 shadow-lg hover:shadow-xl animate-pulse hover:animate-none"
        >
            <Sparkles className="w-5 h-5" />
            AI智能上货
            <span className="absolute -top-2 -right-2 px-2 py-1 bg-red-500 text-white text-xs rounded-full">NEW</span>
          </button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg shadow-md p-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-blue-100 text-sm mb-2">待审核总数</p>
              <p className="text-4xl font-bold">{stats.total}</p>
            </div>
            <Package className="w-12 h-12 opacity-20" />
          </div>
          <p className="text-blue-100 text-sm">供应商上传产品</p>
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
      <div className="bg-white rounded-lg shadow-sm p-3 mb-3">
        <div className="flex flex-col gap-3">
          {/* 审核状态筛选 */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全�� ({stats.total})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                filterStatus === 'pending'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              待审核 ({stats.pending})
            </button>
            <button
              onClick={() => setFilterStatus('reviewing')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                filterStatus === 'reviewing'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              审核中 ({stats.reviewing})
            </button>
            <button
              onClick={() => setFilterStatus('need-info')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                filterStatus === 'need-info'
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              需补充 ({stats.needInfo})
            </button>
          </div>

          {/* 商品模式筛选 */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500">商品模式:</span>
            <button
              onClick={() => setFilterMode('all')}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterMode === 'all'
                  ? 'bg-gray-700 text-white'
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
                className="px-2 py-1 text-[10px] bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
              >
                清空标签
              </button>
            )}
          </div>

          {/* 搜索框和视图切换 */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
              <input
                type="text"
                placeholder="✨ AI智能搜索产品名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 border-2 border-purple-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
              />
            </div>
            {/* 视图切换按钮 */}
            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg flex-shrink-0">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                title="列表视图"
              >
                <List className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                title="宫格视图"
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 批量操作 */}
      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-800 font-medium">已选择 {selectedProducts.length} 个产品</span>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium">
                批量通过
              </button>
              <button className="px-4 py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">
                批量需补充
              </button>
              <button className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium">
                批量拒绝
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 产品展示 - 列表/宫格视图 */}
      {viewMode === 'list' ? (
        /* 列表视图 - 原有的卡片列表 */
        <div className="space-y-3">
        {filteredProducts.map((product, index) => {
          const statusConfig = getStatusConfig(product.status);
          const modeConfig = getProductModeConfig(product.productMode);
          const profitMargin = product.productMode === 'cps' ? 0 : ((product.price - product.costPrice) / product.price * 100).toFixed(1);
          const isSelected = selectedProducts.includes(product.id);
          const isExpanded = expandedProducts.includes(product.id);
          const StatusIcon = statusConfig.icon;
          const discount = product.productMode === 'cps' ? 0 : ((product.marketPrice - product.price) / product.marketPrice * 100).toFixed(0);

          return (
            <div
              key={product.id}
              className={`bg-white rounded-lg shadow-sm border transition-all ${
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
                    {/* 第二行：订单编号 */}
                    <div className="text-left w-full">
                      <div className="text-[9px] text-gray-500 leading-tight">订单编号</div>
                      <div className="text-[11px] text-gray-900 leading-tight">SP{product.id.padStart(8, '0')}</div>
                    </div>
                    {/* 商品图片 */}
                    <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden group">
                      <Package className="w-12 h-12 text-gray-400" />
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
                          <span className="px-2.5 py-0.5 bg-blue-500 text-white text-xs rounded-full flex items-center gap-1">
                            🌐 跨境电商
                          </span>
                          <span className="px-2.5 py-1 bg-white text-[rgb(4,103,113)] text-xs rounded border border-gray-300 text-[13px]">
                            {product.category}
                          </span>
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

                      {/* AI评分、完整度、价格和审核按钮 */}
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
                            <div className="text-[9px] text-gray-500 mb-0.5">结算价</div>
                            <div className="font-bold text-[rgb(0,131,150)] text-sm text-[16px]">¥{(product.costPrice * 0.95).toFixed(2)}</div>
                          </div>
                          <div className="px-2.5 py-1.5 bg-purple-50 rounded-lg border border-purple-100">
                            <div className="text-[9px] text-gray-500 mb-0.5">成交价</div>
                            <div className="font-bold text-[rgb(0,0,0)] text-sm">¥{product.price}</div>
                          </div>
                          <div className="px-2.5 py-1.5 bg-orange-50 rounded-lg border border-orange-100">
                            <div className="text-[9px] text-gray-500 mb-0.5">市场价</div>
                            <div className="font-bold text-[rgb(112,110,110)] text-sm">¥{product.marketPrice}</div>
                          </div>
                        </div>

                        {/* 销售数据统计 */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 w-full text-xs">
                          <div>
                            <span className="text-gray-500 text-[10px]">全网累计销量: </span>
                            <span className="font-bold text-[rgb(0,0,0)]">12,458</span>
                          </div>
                          <div>
                            <span className="text-gray-500 text-[10px]">最近月销量: </span>
                            <span className="font-bold text-[rgb(0,0,0)]">1,234</span>
                          </div>
                          <div>
                            <span className="text-gray-500 text-[10px]">分享人数: </span>
                            <span className="font-bold text-[rgb(0,0,0)]">856人</span>
                          </div>
                          <div>
                            <span className="text-gray-500 text-[10px]">平均成交率: </span>
                            <span className="font-bold text-[rgb(0,0,0)]">68.5%</span>
                          </div>
                        </div>

                        {/* 审核按钮 */}
                        <div className="flex gap-2 w-full">
                          <button 
                            onClick={() => {
                              setSelectedProduct(product);
                              setApprovalModalOpen(true);
                              setApprovalType('approve');
                            }}
                            className="flex-1 px-[10px] py-[4px] bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-1.5 text-sm mx-[10px] my-[4px]">
                            <CheckCircle className="w-4 h-4" />
                            通过
                          </button>
                          <button 
                            onClick={() => {
                              setSelectedProduct(product);
                              setApprovalModalOpen(true);
                              setApprovalType('reject');
                            }}
                            className="flex-1 px-[10px] py-[4px] bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-1.5 text-sm mx-[10px] my-[4px]">
                            <XCircle className="w-4 h-4" />
                            拒绝
                          </button>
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
                                <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none w-10"></th>
                                <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[11px]">结算价</th>
                                <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[10px]">供货价</th>
                                <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[10px]">建议成交价</th>
                                <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[12px]">市场价</th>
                                <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none w-32 text-[11px]">建议营销价</th>
                                <th className="px-1 py-px text-left font-semibold text-black border-r border-blue-100 leading-none text-[11px]">促销政策</th>
                                <th className="px-1 py-px text-left font-semibold text-black leading-none text-[11px]">建议渠道分销模式参考</th>
                              </tr>
                            </thead>
                            <tbody>
                              {/* 价格行 */}
                              <tr className="bg-white border-b border-gray-100">
                                <td className="px-1 py-px border-r border-gray-100 w-10 text-[14px]">
                                  <span className="font-semibold text-gray-700 leading-none block">价格</span>
                                </td>
                                <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                  <span className="font-bold text-black leading-none block">¥{(product.costPrice * 0.95).toFixed(2)}</span>
                                </td>
                                <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                  <span className="font-bold text-black leading-none block">¥{product.costPrice}</span>
                                </td>
                                <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                  <span className="font-bold text-black leading-none block">¥{product.price}</span>
                                </td>
                                <td className="px-1 py-px border-r border-gray-100 text-[12px]">
                                  <span className="font-bold text-black leading-none">¥{product.marketPrice}</span>
                                  <span className="ml-0.5 text-black leading-none">省¥{(product.marketPrice - product.price).toFixed(2)}</span>
                                </td>
                                <td className="px-1 py-px border-r border-gray-100 w-32 text-[14px]">
                                  <div className="flex flex-wrap gap-px text-[10px]">
                                    {product.tierPrices && product.tierPrices.length > 0 ? (
                                      product.tierPrices.map((tier, index) => (
                                        <span key={index} className="inline-block bg-pink-50 text-black px-0.5 rounded leading-none">
                                          {tier.minQty}-{tier.maxQty || '∞'}件: ¥{tier.price}
                                        </span>
                                      ))
                                    ) : (
                                      <span className="text-black font-bold leading-none block">¥{(product.price * 0.95).toFixed(2)}</span>
                                    )}
                                  </div>
                                </td>
                                <td className="px-1 py-px border-r border-gray-100 text-[14px]">
                                  <div>
                                    <div className="text-black font-semibold leading-none text-[11px]">🎁 促销政策</div>
                                    <div className="text-black leading-none text-[8px] px-[0px] py-[2px]">• 首单立减10元</div>
                                    <div className="text-black leading-none text-[9px] px-[0px] py-[2px]">• 满500送50</div>
                                    <div className="text-gray-600 leading-none text-[9px] px-[0px] py-[2px] mx-[0px] my-[2px]">• 会员专享9折</div>
                                  </div>
                                </td>
                                <td className="px-1 py-px text-[14px]">
                                  <div className="grid grid-cols-2 gap-px">
                                    {/* 线上渠道 */}
                                    <div>
                                      <div className="text-black font-semibold leading-none text-[9px]">📱 线上渠道</div>
                                      <div>
                                        <div className="text-black leading-none text-[8px] px-[0px] py-[2px] mx-[0px] my-[2px]">淘宝/京东: 15% 佣金</div>
                                        <div className="text-black leading-none px-[0px] py-[2px] text-[8px]">抖音/快手: 20% 佣金</div>
                                        <div className="text-black leading-none px-[0px] py-[2px] text-[9px]">小红书: 18% 佣金</div>
                                      </div>
                                    </div>
                                    {/* 线下渠道 */}
                                    <div>
                                      <div className="text-black font-semibold leading-none text-[9px]">🏪 线下渠道</div>
                                      <div>
                                        <div className="text-black leading-none text-[8px] mx-[0px] my-[2px] px-[0px] py-[2px]">一级渠道: 30% 利润</div>
                                        <div className="text-black leading-none text-[8px] px-[0px] py-[2px]">二级渠道: 20% 利润</div>
                                        <div className="text-black leading-none text-[8px] px-[0px] py-[2px]">终端零售: 40% 利润</div>
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                              {/* 利润行 */}
                              <tr className="bg-gradient-to-r from-green-50 to-emerald-50">
                                <td className="px-1 py-px border-r border-green-100 w-10 text-[14px]">
                                  <span className="text-black font-semibold leading-none block">利润</span>
                                </td>
                                <td className="px-1 py-px border-r border-green-100">
                                  <span className="text-black font-semibold leading-none block text-[10px]">¥{(product.costPrice * 0.95 - product.costPrice).toFixed(2)}</span>
                                  <div className="text-black leading-none text-[10px]">(-5%)</div>
                                </td>
                                <td className="px-1 py-px border-r border-green-100">
                                  <span className="text-black font-semibold leading-none block text-[10px]">¥0</span>
                                  <div className="text-black leading-none text-[10px]">(0%)</div>
                                </td>
                                <td className="px-1 py-px border-r border-green-100">
                                  <span className="text-black font-semibold leading-none block text-[10px]">¥{(product.price - product.costPrice).toFixed(2)}</span>
                                  <div className="text-black leading-none text-[10px]">({profitMargin}%)</div>
                                </td>
                                <td className="px-1 py-px border-r border-green-100">
                                  <span className="text-black font-semibold leading-none block text-[10px]">¥{(product.marketPrice - product.costPrice).toFixed(2)}</span>
                                  <div className="text-black leading-none text-[10px]">({(((product.marketPrice - product.costPrice) / product.costPrice) * 100).toFixed(1)}%)</div>
                                </td>
                                <td className="px-1 py-px border-r border-green-100 w-32">
                                  <span className="text-black font-semibold leading-none block text-[10px]">¥{(product.price * 0.95 - product.costPrice).toFixed(2)}</span>
                                  <div className="text-black leading-none text-[10px]">({(((product.price * 0.95 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%)</div>
                                </td>
                                <td className="px-1 py-px border-r border-green-100">
                                  <div className="text-black font-semibold leading-none text-[10px]">¥{(product.price * 0.9 - product.costPrice).toFixed(2)}</div>
                                </td>
                                <td className="px-1 py-px text-[14px]">
                                  <div className="grid grid-cols-2 gap-px">
                                    <div className="text-black font-semibold leading-none text-[10px]">{(((product.price * 0.17 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%</div>
                                    <div className="text-black font-semibold leading-none text-[10px]">{(((product.price * 0.30 - product.costPrice) / product.costPrice) * 100).toFixed(1)}%</div>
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
                          <div 
                            className="bg-blue-50 rounded p-1 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors"
                            onClick={() => {
                              setSelectedProduct(product);
                              setProductFormMode('edit');
                              setProductFormInitialTab('basic');
                              setProductFormOpen(true);
                            }}
                          >
                            <p className="text-[10px] font-semibold text-black mb-0.5">📦 基础商品信息</p>
                            <div className="flex gap-0.5 text-[10px]">
                              {renderScoreCell(product.scoreDetails.basicInfo, product, 'basicInfo', '基础')}
                              {renderScoreCell(product.scoreDetails.mainImages, product, 'mainImages', '主图')}
                              {renderScoreCell(product.scoreDetails.detailImages, product, 'detailImages', '详情')}
                              {renderScoreCell(product.scoreDetails.skuInfo, product, 'skuInfo', 'SKU')}
                            </div>
                          </div>

                          {/* 商品营销策略及定价 */}
                          <div 
                            className="bg-green-50 rounded p-1 border border-green-200 cursor-pointer hover:bg-green-100 transition-colors"
                            onClick={() => {
                              setSelectedProduct(product);
                              setProductFormMode('edit');
                              setProductFormInitialTab('pricing');
                              setProductFormOpen(true);
                            }}
                          >
                            <p className="text-[10px] font-semibold text-black mb-0.5">💰 商品营销策略及定价</p>
                            <div className="flex gap-0.5 text-[10px]">
                              {renderScoreCell(product.scoreDetails.pricingStrategy, product, 'pricingStrategy', '定价策略')}
                            </div>
                          </div>

                          {/* 营销推广素材模块 */}
                          <div 
                            className="bg-purple-50 rounded p-1 border border-purple-200 cursor-pointer hover:bg-purple-100 transition-colors"
                            onClick={() => {
                              setSelectedProduct(product);
                              setProductFormMode('edit');
                              setProductFormInitialTab('moments');
                              setProductFormOpen(true);
                            }}
                          >
                            <p className="text-[10px] font-semibold text-black mb-0.5">🎨 营销推广素材</p>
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

                  {/* 审核流程时间轴 */}
                  <div className="flex flex-col gap-0 flex-shrink-0 w-56 border-l-2 border-gray-200 pl-4 self-stretch">
                    {/* 时间轴容器 - 上部显示内容区 */}
                    <div className={`flex-1 overflow-hidden ${expandedStatus.includes(product.id) ? 'overflow-y-auto' : ''}`}>
                      {/* 时间轴节点2: 审核中 - 当前状态 */}
                      <div className="flex gap-2 pb-2 relative">
                        <div className="flex flex-col items-center">
                          <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 ring-2 ring-orange-50 animate-pulse">
                            <Clock className="w-3 h-3 text-white" />
                          </div>
                          <div className="w-0.5 h-full bg-gradient-to-b from-orange-200 to-blue-200 flex-1 mt-1"></div>
                        </div>
                        <div className="flex-1">
                          <div className="text-[11px] font-semibold text-orange-900 mb-0.5">🔍 审核中 · 待王主管审批</div>
                          <div className="text-[9px] text-gray-600">2024-01-15 14:30</div>
                        </div>
                      </div>

                      {/* 时间轴节点1: 递交 - 默认显示 */}
                      <div className="flex gap-2 pb-2 relative">
                        <div className="flex flex-col items-center">
                          <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 ring-2 ring-blue-50">
                            <FileText className="w-3 h-3 text-white" />
                          </div>
                          <div className="w-0.5 h-full bg-gradient-to-b from-blue-200 to-transparent flex-1 mt-1"></div>
                        </div>
                        <div className="flex-1">
                          <div className="text-[11px] font-semibold text-blue-900">📤 产品递交 · <span className="text-[9px] text-gray-600 font-normal">{product.uploadDate}</span></div>
                        </div>
                      </div>

                      {/* 递交人详细信息 - 默认显示 */}
                      <div className="flex gap-2 pb-2 ml-7">
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-blue-200">
                            <ImageWithFallback
                              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${product.supplier}`}
                              alt="递交人"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-[10px] font-medium text-gray-900">张三</div>
                            <div className="text-[8px] text-gray-500">{product.supplier}</div>
                          </div>
                        </div>
                      </div>

                      {/* 时间轴节点3: 已拒绝 (示例) - 仅当有拒绝历史时显示且已展开 */}
                      {expandedStatus.includes(product.id) && product.id === '2' && (
                        <>
                          <div className="flex gap-3 pb-4 relative">
                            <div className="flex flex-col items-center">
                              <div className="w-7 h-7 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0 ring-4 ring-red-50">
                                <XCircle className="w-4 h-4 text-white" />
                              </div>
                              <div className="w-0.5 h-full bg-gradient-to-b from-red-200 to-purple-200 flex-1 mt-1"></div>
                            </div>
                            <div className="flex-1 pt-0.5">
                              <div className="text-xs font-semibold text-red-900 mb-0.5">❌ 已拒绝</div>
                              <div className="text-[10px] text-gray-600 mb-1">2024-01-14 10:20</div>
                              <div className="flex items-center gap-1.5 mb-1">
                                <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-red-200">
                                  <ImageWithFallback
                                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=reviewer2"
                                    alt="审核人"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div>
                                  <div className="text-[11px] font-medium text-gray-900">王主管</div>
                                  <div className="text-[9px] text-gray-500">质检部</div>
                                </div>
                              </div>
                              <div className="bg-red-50 border border-red-200 rounded px-1.5 py-1 text-[9px] text-red-700">
                                原因：主图质量不足
                              </div>
                            </div>
                          </div>

                          {/* 时间轴节点4: 重新递交 */}
                          <div className="flex gap-3 pb-2 relative">
                            <div className="flex flex-col items-center">
                              <div className="w-7 h-7 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 ring-4 ring-purple-50">
                                <Sparkles className="w-4 h-4 text-white" />
                              </div>
                            </div>
                            <div className="flex-1 pt-0.5">
                              <div className="text-xs font-semibold text-purple-900 mb-0.5">🔄 重新递交</div>
                              <div className="text-[10px] text-gray-600 mb-1">2024-01-15 09:00</div>
                              <div className="flex items-center gap-1.5">
                                <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-purple-200">
                                  <ImageWithFallback
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${product.supplier}`}
                                    alt="递交人"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div>
                                  <div className="text-[11px] font-medium text-gray-900">张三</div>
                                  <div className="text-[9px] text-gray-500">已优化</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {/* 时间轴节点: 已通过 (示例) - 仅当已通过时显示且已展开 */}
                      {expandedStatus.includes(product.id) && product.id === '3' && (
                        <div className="flex gap-3 pb-2 relative">
                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 ring-4 ring-green-50">
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                          </div>
                          <div className="flex-1 pt-0.5">
                            <div className="text-xs font-semibold text-green-900 mb-0.5">✅ 审核通过</div>
                            <div className="text-[10px] text-gray-600 mb-1">2024-01-16 11:45</div>
                            <div className="flex items-center gap-1.5 mb-1">
                              <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-green-200">
                                <ImageWithFallback
                                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=reviewer3"
                                  alt="审核人"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="text-[11px] font-medium text-gray-900">赵总监</div>
                                <div className="text-[9px] text-gray-500">运营部</div>
                              </div>
                            </div>
                            <div className="bg-green-50 border border-green-200 rounded px-1.5 py-1 text-[9px] text-green-700">
                              备注：商品质量优质
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* 展开/收起按钮 - 底部 */}
                    <div className="border-t border-gray-200 bg-white">
                      <button
                        onClick={() => {
                          if (expandedStatus.includes(product.id)) {
                            setExpandedStatus(expandedStatus.filter(id => id !== product.id));
                          } else {
                            setExpandedStatus([...expandedStatus, product.id]);
                          }
                        }}
                        className="w-full py-1.5 text-[10px] text-[rgb(0,0,0)] hover:text-blue-700 hover:bg-blue-50 transition-colors rounded text-center"
                      >
                        {expandedStatus.includes(product.id) ? '收起详情 ▲' : '展开详情 ▼'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 展开区域：组合商品 */}
              {isExpanded && product.isCombo && product.comboProducts && (
                <div className="border-t border-gray-200 bg-gray-50 p-3">
                  <div className="flex items-center gap-1 mb-2">
                    <ShoppingBag className="w-3 h-3 text-orange-600" />
                    <h4 className="text-xs font-semibold text-gray-900">组合商品明细</h4>
                  </div>
                  <div className="space-y-1">
                    {product.comboProducts.map((combo) => (
                      <div
                        key={combo.id}
                        className="flex items-center justify-between bg-white p-2 rounded"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                            <Package className="w-3 h-3 text-gray-400" />
                          </div>
                          <span className="text-xs text-gray-700">{combo.name}</span>
                        </div>
                        <span className="text-xs font-medium text-gray-600">x{combo.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {filteredProducts.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-sm text-gray-500 mb-1">暂无待审核产品</p>
            <p className="text-xs text-gray-400">当前筛选条件下没有产品</p>
          </div>
        )}
      </div>
      ) : (
        /* 宫格视图 - 4列布局，内容与列表视图一致 */
        <div>
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-500 mb-1">暂无待审核产品</p>
              <p className="text-xs text-gray-400">当前筛选条件下没有产品</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-4">
              {filteredProducts.map((product, index) => {
                const statusConfig = getStatusConfig(product.status);
                const modeConfig = getProductModeConfig(product.productMode);
                const profitMargin = product.productMode === 'cps' ? 0 : ((product.price - product.costPrice) / product.price * 100).toFixed(1);
                const isSelected = selectedProducts.includes(product.id);
                const isExpanded = expandedProducts.includes(product.id);
                const StatusIcon = statusConfig.icon;
                const discount = product.productMode === 'cps' ? 0 : ((product.marketPrice - product.price) / product.marketPrice * 100).toFixed(0);

                return (
                  <div
                    key={product.id}
                    className={`bg-white rounded-lg shadow-sm border transition-all ${
                      isSelected ? 'border-purple-500 shadow-md' : 'border-gray-200 hover:shadow-md'
                    }`}
                  >
                    <div className="p-3">
                      {/* 选择框和订单编号 */}
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleProductSelection(product.id)}
                          className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="text-[9px] text-gray-500">订单编号</div>
                          <div className="text-[10px] text-gray-900 font-medium">SP{product.id.padStart(8, '0')}</div>
                        </div>
                      </div>

                      {/* 商品图片 */}
                      <div className="w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden group mb-2">
                        <Package className="w-16 h-16 text-gray-400" />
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

                      {/* 产品标题 */}
                      <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                      
                      {/* 供应商和分类标签 */}
                      <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                        <div className="flex items-center gap-1 text-gray-500">
                          <Building2 className="w-3 h-3" />
                          <span className="text-[10px]">{product.supplier}</span>
                        </div>
                        <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[9px] rounded-full">
                          🌐 跨境电商
                        </span>
                        <span className="px-1.5 py-0.5 bg-white text-[rgb(4,103,113)] text-[10px] rounded border border-gray-300">
                          {product.category}
                        </span>
                      </div>

                      {/* 营销模式标签 */}
                      <div className="flex flex-wrap gap-1 mb-2">
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">
                          一件代发
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">
                          云仓批发
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[9px] rounded border border-gray-300">
                          OEM
                        </span>
                      </div>

                      {/* AI评分和完整度 */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="flex items-center gap-1 px-2 py-1 bg-purple-50 rounded-lg flex-1">
                          <Sparkles className="w-3 h-3 text-purple-500" />
                          <span className="text-[9px] text-gray-600">AI评分</span>
                          <span className="text-xs font-bold text-purple-600">{product.aiScore}</span>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 rounded-lg flex-1">
                          <FileText className="w-3 h-3 text-blue-500" />
                          <span className="text-[9px] text-gray-600">完整度</span>
                          <span className="text-xs font-bold text-blue-600">{product.completeness}%</span>
                        </div>
                      </div>
                      
                      {/* 关键价格信息 */}
                      <div className="grid grid-cols-3 gap-1 text-[10px] mb-2">
                        <div className="px-1.5 py-1 bg-blue-50 rounded border border-blue-100">
                          <div className="text-[8px] text-gray-500">结算价</div>
                          <div className="font-bold text-blue-600">¥{(product.costPrice * 0.95).toFixed(2)}</div>
                        </div>
                        <div className="px-1.5 py-1 bg-purple-50 rounded border border-purple-100">
                          <div className="text-[8px] text-gray-500">成交价</div>
                          <div className="font-bold text-purple-600">¥{product.price}</div>
                        </div>
                        <div className="px-1.5 py-1 bg-orange-50 rounded border border-orange-100">
                          <div className="text-[8px] text-gray-500">市场价</div>
                          <div className="font-bold text-orange-600">¥{product.marketPrice}</div>
                        </div>
                      </div>

                      {/* 审核按钮 */}
                      <div className="flex gap-1.5 mb-2">
                        <button 
                          onClick={() => {
                            setSelectedProduct(product);
                            setApprovalModalOpen(true);
                            setApprovalType('approve');
                          }}
                          className="flex-1 px-3 py-1.5 bg-black hover:bg-gray-800 text-white rounded-lg transition-colors flex items-center justify-center gap-1 text-[11px]">
                          <CheckCircle className="w-3.5 h-3.5" />
                          通过
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedProduct(product);
                            setApprovalModalOpen(true);
                            setApprovalType('reject');
                          }}
                          className="flex-1 px-3 py-1.5 bg-black hover:bg-gray-800 text-white rounded-lg transition-colors flex items-center justify-center gap-1 text-[11px]">
                          <XCircle className="w-3.5 h-3.5" />
                          拒绝
                        </button>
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
                        className="flex items-center justify-center gap-1 text-[10px] text-blue-600 hover:text-blue-700 w-full py-1 hover:bg-blue-50 rounded transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <span>收起详情</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          </>
                        ) : (
                          <>
                            <span>展开详情</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </>
                        )}
                      </button>

                      {/* 展开详情内容 */}
                      {isExpanded && (
                        <div className="mt-2 pt-2 border-t border-gray-200">
                          {/* 价格详情表格 - 简化版 */}
                          {product.productMode === 'cps' ? (
                            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2 mb-2">
                              <div className="text-[10px] text-gray-600 mb-1">CPS佣金</div>
                              <div className="text-lg font-bold text-purple-600">15%</div>
                            </div>
                          ) : (
                            <div className="bg-blue-50 rounded p-2 mb-2">
                              <div className="text-[9px] space-y-1">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">结算价:</span>
                                  <span className="font-bold text-blue-600">¥{(product.costPrice * 0.95).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">供货价:</span>
                                  <span className="font-bold text-indigo-600">¥{product.costPrice}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">建议成交价:</span>
                                  <span className="font-bold text-purple-600">¥{product.price}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">市场价:</span>
                                  <span className="font-bold text-orange-600">¥{product.marketPrice}</span>
                                </div>
                                <div className="flex justify-between pt-1 border-t border-blue-100">
                                  <span className="text-gray-600">利润:</span>
                                  <span className="font-bold text-green-600">¥{(product.price - product.costPrice).toFixed(2)} ({profitMargin}%)</span>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* 8个评分维度 - 简化版 */}
                          <div className="space-y-1.5">
                            {/* 基础商品信息模块 */}
                            <div 
                              className="bg-blue-50 rounded p-1.5 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors"
                              onClick={() => {
                                setSelectedProduct(product);
                                setProductFormMode('edit');
                                setProductFormInitialTab('basic');
                                setProductFormOpen(true);
                              }}
                            >
                              <p className="text-[9px] font-semibold text-blue-800 mb-1">📦 基础商品信息</p>
                              <div className="grid grid-cols-4 gap-0.5 text-[8px]">
                                {renderScoreCell(product.scoreDetails.basicInfo, product, 'basicInfo', '基础')}
                                {renderScoreCell(product.scoreDetails.mainImages, product, 'mainImages', '主图')}
                                {renderScoreCell(product.scoreDetails.detailImages, product, 'detailImages', '详情')}
                                {renderScoreCell(product.scoreDetails.skuInfo, product, 'skuInfo', 'SKU')}
                              </div>
                            </div>

                            {/* 商品营销策略及定价 */}
                            <div 
                              className="bg-green-50 rounded p-1.5 border border-green-200 cursor-pointer hover:bg-green-100 transition-colors"
                              onClick={() => {
                                setSelectedProduct(product);
                                setProductFormMode('edit');
                                setProductFormInitialTab('pricing');
                                setProductFormOpen(true);
                              }}
                            >
                              <p className="text-[9px] font-semibold text-green-800 mb-1">💰 商品营销策略及定价</p>
                              <div className="text-[8px]">
                                {renderScoreCell(product.scoreDetails.pricingStrategy, product, 'pricingStrategy', '定价策略')}
                              </div>
                            </div>

                            {/* 营销推广素材模块 */}
                            <div 
                              className="bg-purple-50 rounded p-1.5 border border-purple-200 cursor-pointer hover:bg-purple-100 transition-colors"
                              onClick={() => {
                                setSelectedProduct(product);
                                setProductFormMode('edit');
                                setProductFormInitialTab('moments');
                                setProductFormOpen(true);
                              }}
                            >
                              <p className="text-[9px] font-semibold text-purple-800 mb-1">🎨 营销推广素材</p>
                              <div className="grid grid-cols-3 gap-0.5 text-[8px]">
                                {renderScoreCell(product.scoreDetails.momentsMaterial, product, 'momentsMaterial', '朋友圈')}
                                {renderScoreCell(product.scoreDetails.communityMaterial, product, 'communityMaterial', '社群')}
                                {renderScoreCell(product.scoreDetails.productVideo, product, 'productVideo', '视频')}
                              </div>
                            </div>
                          </div>

                          {/* 审核时间轴 - 简化版 */}
                          <div className="mt-2 pt-2 border-t border-gray-200">
                            <div className="space-y-1.5">
                              {/* 审核中 */}
                              <div className="flex gap-1.5">
                                <div className="w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                                  <Clock className="w-2.5 h-2.5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <div className="text-[9px] font-semibold text-orange-900">🔍 审核中</div>
                                  <div className="text-[8px] text-gray-600">2024-01-15 14:30</div>
                                </div>
                              </div>
                              {/* 产品递交 */}
                              <div className="flex gap-1.5">
                                <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                                  <FileText className="w-2.5 h-2.5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <div className="text-[9px] font-semibold text-blue-900">📤 产品递交</div>
                                  <div className="text-[8px] text-gray-600">{product.uploadDate}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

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

      {/* 产品评分完整详情页 */}
      {selectedProduct && (
        <ProductScoreDetailPage
          isOpen={detailPageOpen}
          onClose={handleCloseDetailPage}
          productName={selectedProduct.name}
          productId={selectedProduct.id}
          scoreDetails={selectedProduct.scoreDetails}
        />
      )}

      {/* 产品详情页 */}
      {selectedProduct && (
        <ProductDetailPage
          isOpen={productDetailOpen}
          onClose={() => {
            setProductDetailOpen(false);
            setSelectedProduct(null);
          }}
          onEdit={() => {
            setProductDetailOpen(false);
            setProductEditOpen(true);
          }}
          productId={selectedProduct.id}
        />
      )}

      {/* 产品编辑表单 */}
      {selectedProduct && (
        <ProductEditForm
          isOpen={productEditOpen}
          onClose={() => {
            setProductEditOpen(false);
            setSelectedProduct(null);
          }}
          onSave={(data) => {
            console.log('保存产品数据:', data);
            // 这里可以调用API保存��据
          }}
          productId={selectedProduct.id}
        />
      )}

      {/* 新版产品表单（新增/编辑） */}
      <ProductFormModal
        isOpen={productFormOpen}
        onClose={() => {
          setProductFormOpen(false);
          setSelectedProduct(null);
          setProductFormInitialTab('basic');
        }}
        onSave={(data) => {
          console.log('保存产品数据:', data);
          setProductFormOpen(false);
          setSelectedProduct(null);
          setProductFormInitialTab('basic');
        }}
        mode={productFormMode}
        productId={selectedProduct?.id}
        initialData={selectedProduct && productFormMode === 'edit' ? selectedProduct : undefined}
        initialTab={productFormInitialTab}
      />

      {/* 新版产品详情 */}
      {selectedProduct && (
        <ProductDetailModal
          isOpen={newProductDetailOpen}
          onClose={() => {
            setNewProductDetailOpen(false);
            setSelectedProduct(null);
          }}
          onEdit={() => {
            setNewProductDetailOpen(false);
            setProductFormMode('edit');
            setProductFormOpen(true);
          }}
          productData={selectedProduct}
        />
      )}

      {/* AI优化引擎 */}
      {selectedProduct && (
        <AIOptimizationEngine
          isOpen={aiOptimizationOpen}
          onClose={() => {
            setAiOptimizationOpen(false);
            setSelectedProduct(null);
          }}
          productId={selectedProduct.id}
          productName={selectedProduct.name}
          currentScores={selectedProduct.scoreDetails}
        />
      )}

      {/* 审核备注弹窗 */}
      {selectedProduct && (
        <ApprovalModal
          isOpen={approvalModalOpen}
          onClose={() => {
            setApprovalModalOpen(false);
            setSelectedProduct(null);
          }}
          onSubmit={(note) => {
            console.log('审核备注:', approvalType, note);
            // 这里可以调用API保存审核结果
            setApprovalModalOpen(false);
            setSelectedProduct(null);
          }}
          type={approvalType}
          product={selectedProduct}
        />
      )}
    </div>
  );
}

// 审核备注弹窗组件
interface ApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (note: string) => void;
  type: 'approve' | 'reject';
  product: PendingProduct;
}

function ApprovalModal({ isOpen, onClose, onSubmit, type, product }: ApprovalModalProps) {
  const [selectedNote, setSelectedNote] = useState('');
  const [customNote, setCustomNote] = useState('');

  if (!isOpen) return null;

  // AI智能建议 - 通过备注
  const approveNotes = [
    '✅ 商品信息完整，符合上架标准',
    '✅ 定价策略合理，建议营销价有竞争力',
    '✅ 素材齐全且优质，可直接投放',
    '✅ SKU信息规范，便于库存管理',
    '✅ 基础信息和营销素材均达标',
  ];

  // AI智能分析 - 拒绝原因（基于评分自动生成）
  const getRejectReasons = () => {
    const reasons: string[] = [];
    const scores = product.scoreDetails;

    if (scores.basicInfo < 70) reasons.push('❌ 基础信息不完整，需补充商品详细描述');
    if (scores.mainImages < 70) reasons.push('❌ 主图数量或质量不足，至少需要5张高清主图');
    if (scores.detailImages < 70) reasons.push('❌ 详情页素材缺失，需完善产品介绍图');
    if (scores.skuInfo < 70) reasons.push('❌ SKU信息不完整，请补充规格和库存信息');
    if (scores.pricingStrategy < 70) reasons.push('❌ 定价策略需优化，建议调整利润率或阶梯价格');
    if (scores.momentsMaterial < 70) reasons.push('❌ 朋友圈素材缺失，需提供营销文案和配图');
    if (scores.communityMaterial < 70) reasons.push('❌ 社群种草素材不足，需补充推广内容');
    if (scores.productVideo < 70) reasons.push('❌ 产品视频缺失，建议上传演示或介绍视频');

    if (reasons.length === 0) {
      reasons.push('❌ 整体质量未达标，请参考优化建议完善');
    }

    return reasons;
  };

  const rejectReasons = getRejectReasons();
  const displayNotes = type === 'approve' ? approveNotes : rejectReasons;
  const title = type === 'approve' ? '通过审核' : '拒绝审核';
  const subtitle = type === 'approve' 
    ? '请选择或填写通过理由（可选）' 
    : 'AI 智能分析检测到以下问题';

  const handleSubmit = () => {
    const finalNote = customNote.trim() || selectedNote;
    onSubmit(finalNote);
    setSelectedNote('');
    setCustomNote('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* 头部 */}
        <div className={`p-6 ${type === 'approve' ? 'bg-gradient-to-r from-green-50 to-emerald-50' : 'bg-gradient-to-r from-red-50 to-orange-50'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{title}</h2>
              <p className="text-sm text-gray-600">{product.name}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className={`w-5 h-5 ${type === 'approve' ? 'text-green-600' : 'text-red-600'}`} />
              <h3 className="font-semibold text-gray-900">{subtitle}</h3>
            </div>
            
            {/* 智能建议列表 */}
            <div className="space-y-2">
              {displayNotes.map((note, index) => (
                <label
                  key={index}
                  className={`flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedNote === note
                      ? type === 'approve'
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="note"
                    value={note}
                    checked={selectedNote === note}
                    onChange={(e) => {
                      setSelectedNote(e.target.value);
                      setCustomNote('');
                    }}
                    className={`mt-0.5 ${type === 'approve' ? 'text-green-600' : 'text-red-600'}`}
                  />
                  <span className="text-sm text-gray-700 flex-1">{note}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 自定义备注 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              自定义备注（可选）
            </label>
            <textarea
              value={customNote}
              onChange={(e) => {
                setCustomNote(e.target.value);
                setSelectedNote('');
              }}
              placeholder={type === 'approve' ? '输入其他通过理由...' : '输入其他拒绝原因...'}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none resize-none text-sm"
              rows={4}
            />
          </div>

          {/* AI评分概览 */}
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-gray-900">产品质量评估</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">AI评分</div>
                <div className={`font-bold ${product.aiScore >= 80 ? 'text-green-600' : product.aiScore >= 60 ? 'text-orange-600' : 'text-red-600'}`}>
                  {product.aiScore}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">完整度</div>
                <div className={`font-bold ${product.completeness >= 80 ? 'text-green-600' : product.completeness >= 60 ? 'text-orange-600' : 'text-red-600'}`}>
                  {product.completeness}%
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">基础信息</div>
                <div className={`font-bold ${product.scoreDetails.basicInfo >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                  {product.scoreDetails.basicInfo}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">素材质量</div>
                <div className={`font-bold ${product.scoreDetails.mainImages >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                  {product.scoreDetails.mainImages}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 底��操作 */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-all"
            >
              取消
            </button>
            <button
              onClick={handleSubmit}
              className={`flex-1 px-6 py-3 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl ${
                type === 'approve'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
                  : 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600'
              }`}
            >
              确认{type === 'approve' ? '通过' : '拒绝'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
