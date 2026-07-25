import { useState } from 'react';
import {
  ShoppingCart,
  Star,
  TrendingUp,
  Package,
  DollarSign,
  Users,
  Target,
  Sparkles,
  Filter,
  Search,
  BarChart3,
  Download,
  Share2,
  PlayCircle,
  Eye,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SelectedProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  expectedSales: number;
  difficulty: 'easy' | 'medium' | 'hard';
  aiScore: number;
  marketTrend: 'up' | 'stable' | 'down';
  competition: 'low' | 'medium' | 'high';
  tags: string[];
  image: string;
  addedDate: string;
  scoreDetails: {
    productInfo: number; // 产品信息完整度
    priceCompetitive: number; // 价格竞争力
    marketDemand: number; // 市场需求度
    profitSpace: number; // 利润空间
    operationDifficulty: number; // 运营难度
    supplyChain: number; // 供应链稳定性
  };
}

interface ProductSelectionCenterProps {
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

export function ProductSelectionCenter({ onNavigateToCampaign }: ProductSelectionCenterProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<SelectedProduct | null>(null);

  // 获取评分颜色
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-blue-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const products: SelectedProduct[] = [
    {
      id: '1',
      name: 'NMN抗衰老胶囊 9000mg',
      category: '保健品',
      price: 299,
      cost: 120,
      profit: 179,
      profitMargin: 59.9,
      expectedSales: 3000,
      difficulty: 'medium',
      aiScore: 95,
      marketTrend: 'up',
      competition: 'medium',
      tags: ['高利润', '市场需求大', 'AI推荐'],
      image: 'https://images.unsplash.com/photo-1762328500413-1a4cb2023059?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjBzdXBwbGVtZW50JTIwcGlsbHN8ZW58MXx8fHwxNzY0MzA1MzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-24',
      scoreDetails: {
        productInfo: 90,
        priceCompetitive: 85,
        marketDemand: 95,
        profitSpace: 80,
        operationDifficulty: 60,
        supplyChain: 85,
      },
    },
    {
      id: '2',
      name: '日本进口胶原蛋白粉',
      category: '美容护肤',
      price: 458,
      cost: 180,
      profit: 278,
      profitMargin: 60.7,
      expectedSales: 2500,
      difficulty: 'easy',
      aiScore: 98,
      marketTrend: 'up',
      competition: 'low',
      tags: ['爆品潜力', '利润高', '竞争小'],
      image: 'https://images.unsplash.com/photo-1689841175766-a5abc64b9903?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsYWdlbiUyMHBvd2RlciUyMGJlYXV0eXxlbnwxfHx8fDE3NjQzMDUzMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-25',
      scoreDetails: {
        productInfo: 95,
        priceCompetitive: 90,
        marketDemand: 98,
        profitSpace: 85,
        operationDifficulty: 50,
        supplyChain: 90,
      },
    },
    {
      id: '3',
      name: 'AI创业实战课程',
      category: '在线课程',
      price: 1999,
      cost: 0,
      profit: 1999,
      profitMargin: 100,
      expectedSales: 500,
      difficulty: 'hard',
      aiScore: 92,
      marketTrend: 'up',
      competition: 'high',
      tags: ['高客单价', '零成本', '需运营'],
      image: 'https://images.unsplash.com/photo-1762330918491-f4288a62adb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjb3Vyc2UlMjBsYXB0b3B8ZW58MXx8fHwxNzY0MzAyNTYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-26',
      scoreDetails: {
        productInfo: 85,
        priceCompetitive: 70,
        marketDemand: 80,
        profitSpace: 90,
        operationDifficulty: 90,
        supplyChain: 70,
      },
    },
    {
      id: '4',
      name: '智能体脂秤',
      category: '智能硬件',
      price: 199,
      cost: 85,
      profit: 114,
      profitMargin: 57.3,
      expectedSales: 4200,
      difficulty: 'easy',
      aiScore: 94,
      marketTrend: 'up',
      competition: 'medium',
      tags: ['热销', '复购率高', '刚需'],
      image: 'https://images.unsplash.com/photo-1522844990619-4951c40f7eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGJvZHklMjBzY2FsZXxlbnwxfHx8fDE3NjQzMDUzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-23',
      scoreDetails: {
        productInfo: 80,
        priceCompetitive: 80,
        marketDemand: 85,
        profitSpace: 75,
        operationDifficulty: 55,
        supplyChain: 80,
      },
    },
    {
      id: '5',
      name: '有机燕麦片礼盒装',
      category: '食品饮料',
      price: 128,
      cost: 45,
      profit: 83,
      profitMargin: 64.8,
      expectedSales: 5800,
      difficulty: 'easy',
      aiScore: 89,
      marketTrend: 'stable',
      competition: 'low',
      tags: ['高复购', '健康食品', '稳定'],
      image: 'https://images.unsplash.com/photo-1630361802236-e2b611c7065c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwb2F0bWVhbCUyMGJyZWFrZmFzdHxlbnwxfHx8fDE3NjQzMDUzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-22',
      scoreDetails: {
        productInfo: 85,
        priceCompetitive: 75,
        marketDemand: 80,
        profitSpace: 70,
        operationDifficulty: 45,
        supplyChain: 85,
      },
    },
    {
      id: '6',
      name: '瑜伽垫高端防滑款',
      category: '运动健身',
      price: 168,
      cost: 60,
      profit: 108,
      profitMargin: 64.3,
      expectedSales: 3500,
      difficulty: 'easy',
      aiScore: 91,
      marketTrend: 'up',
      competition: 'medium',
      tags: ['季节性', '利润稳定', '女性市场'],
      image: 'https://images.unsplash.com/photo-1746796751590-a8c0f15d4900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwbWF0JTIwZml0bmVzc3xlbnwxfHx8fDE3NjQyMDQyMTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-21',
      scoreDetails: {
        productInfo: 80,
        priceCompetitive: 80,
        marketDemand: 85,
        profitSpace: 75,
        operationDifficulty: 55,
        supplyChain: 80,
      },
    },
    {
      id: '7',
      name: '儿童编程启蒙课',
      category: '在线课程',
      price: 899,
      cost: 0,
      profit: 899,
      profitMargin: 100,
      expectedSales: 1200,
      difficulty: 'medium',
      aiScore: 93,
      marketTrend: 'up',
      competition: 'medium',
      tags: ['教育刚需', '零成本', '家长关注'],
      image: 'https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGVkdWNhdGlvbiUyMGtpZHN8ZW58MXx8fHwxNzY0MjExMDMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-20',
      scoreDetails: {
        productInfo: 85,
        priceCompetitive: 70,
        marketDemand: 80,
        profitSpace: 90,
        operationDifficulty: 90,
        supplyChain: 70,
      },
    },
    {
      id: '8',
      name: '便携式榨汁杯',
      category: '家居用品',
      price: 89,
      cost: 32,
      profit: 57,
      profitMargin: 64.0,
      expectedSales: 6500,
      difficulty: 'easy',
      aiScore: 87,
      marketTrend: 'stable',
      competition: 'high',
      tags: ['高销量', '低客单', '季节性'],
      image: 'https://images.unsplash.com/photo-1728776448558-fe55e6fb3f3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0YWJsZSUyMGJsZW5kZXIlMjBqdWljZXxlbnwxfHx8fDE3NjQzMDUzMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-19',
      scoreDetails: {
        productInfo: 80,
        priceCompetitive: 80,
        marketDemand: 85,
        profitSpace: 75,
        operationDifficulty: 55,
        supplyChain: 80,
      },
    },
    {
      id: '9',
      name: '深海鱼油软胶囊',
      category: '保健品',
      price: 268,
      cost: 95,
      profit: 173,
      profitMargin: 64.6,
      expectedSales: 4000,
      difficulty: 'medium',
      aiScore: 96,
      marketTrend: 'up',
      competition: 'low',
      tags: ['中老年市场', '高复购', '信任度高'],
      image: 'https://images.unsplash.com/photo-1670850757896-e1b6c3e311ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwb2lsJTIwc3VwcGxlbWVudHN8ZW58MXx8fHwxNzY0MzA1MzMwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-18',
      scoreDetails: {
        productInfo: 90,
        priceCompetitive: 85,
        marketDemand: 95,
        profitSpace: 80,
        operationDifficulty: 60,
        supplyChain: 85,
      },
    },
    {
      id: '10',
      name: '蓝牙降噪耳机',
      category: '智能硬件',
      price: 399,
      cost: 180,
      profit: 219,
      profitMargin: 54.9,
      expectedSales: 2800,
      difficulty: 'medium',
      aiScore: 90,
      marketTrend: 'stable',
      competition: 'high',
      tags: ['年轻人', '品质要求高', '竞争激烈'],
      image: 'https://images.unsplash.com/photo-1674989844487-722ec77b9b81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBoZWFkcGhvbmVzJTIwd2lyZWxlc3N8ZW58MXx8fHwxNzY0MzA1MzMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-17',
      scoreDetails: {
        productInfo: 80,
        priceCompetitive: 80,
        marketDemand: 85,
        profitSpace: 75,
        operationDifficulty: 55,
        supplyChain: 80,
      },
    },
    {
      id: '11',
      name: '玻尿酸原液精华',
      category: '美容护肤',
      price: 328,
      cost: 110,
      profit: 218,
      profitMargin: 66.5,
      expectedSales: 3200,
      difficulty: 'easy',
      aiScore: 97,
      marketTrend: 'up',
      competition: 'low',
      tags: ['爆品', '高利润', '复购强'],
      image: 'https://images.unsplash.com/photo-1642162225900-8d4e658252c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoeWFsdXJvbmljJTIwYWNpZCUyMHNlcnVtfGVufDF8fHx8MTc2NDIzMTE0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-16',
      scoreDetails: {
        productInfo: 95,
        priceCompetitive: 90,
        marketDemand: 98,
        profitSpace: 85,
        operationDifficulty: 50,
        supplyChain: 90,
      },
    },
    {
      id: '12',
      name: '宠物智能喂食器',
      category: '宠物用品',
      price: 299,
      cost: 135,
      profit: 164,
      profitMargin: 54.8,
      expectedSales: 2200,
      difficulty: 'medium',
      aiScore: 88,
      marketTrend: 'up',
      competition: 'medium',
      tags: ['新兴市场', '智能化', '年轻人'],
      image: 'https://images.unsplash.com/photo-1714068691210-073dc52c6c1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHBldCUyMGZlZWRlcnxlbnwxfHx8fDE3NjQzMDUzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      addedDate: '2025-11-15',
      scoreDetails: {
        productInfo: 80,
        priceCompetitive: 80,
        marketDemand: 85,
        profitSpace: 75,
        operationDifficulty: 55,
        supplyChain: 80,
      },
    },
  ];

  const categories = [
    { id: 'all', name: '全部', count: products.length },
    {
      id: '保健品',
      name: '保健品',
      count: products.filter((p) => p.category === '保健品').length,
    },
    {
      id: '美容护肤',
      name: '美容护肤',
      count: products.filter((p) => p.category === '美容护肤').length,
    },
    {
      id: '在线课程',
      name: '在线课程',
      count: products.filter((p) => p.category === '在线课程').length,
    },
    {
      id: '智能硬件',
      name: '智能硬件',
      count: products.filter((p) => p.category === '智能硬件').length,
    },
    {
      id: '食品饮料',
      name: '食品饮料',
      count: products.filter((p) => p.category === '食品饮料').length,
    },
    {
      id: '运动健身',
      name: '运动健身',
      count: products.filter((p) => p.category === '运动健身').length,
    },
    {
      id: '家居用品',
      name: '家居用品',
      count: products.filter((p) => p.category === '家居用品').length,
    },
    {
      id: '宠物用品',
      name: '宠物用品',
      count: products.filter((p) => p.category === '宠物用品').length,
    },
  ];

  const stats = {
    totalProducts: products.length,
    totalExpectedRevenue: products.reduce((acc, p) => acc + p.price * p.expectedSales, 0),
    totalExpectedProfit: products.reduce((acc, p) => acc + p.profit * p.expectedSales, 0),
    avgProfitMargin: products.reduce((acc, p) => acc + p.profitMargin, 0) / products.length,
  };

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return (
          <span className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full">
            容易打造
          </span>
        );
      case 'medium':
        return (
          <span className="px-2 py-1 bg-yellow-50 text-yellow-600 text-xs rounded-full">
            中等难度
          </span>
        );
      case 'hard':
        return (
          <span className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded-full">需要运营</span>
        );
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'stable':
        return <TrendingUp className="w-4 h-4 text-blue-500 rotate-90" />;
      case 'down':
        return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">选品中心</h1>
        <p className="text-gray-600">精选优质产品，AI分析市场潜力</p>
      </div>

      {/* 数据统计 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm mb-1">选品数量</p>
              <p className="text-4xl font-semibold">{stats.totalProducts}</p>
            </div>
            <ShoppingCart className="w-12 h-12 opacity-30" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">预计营收</p>
              <p className="text-4xl font-semibold">
                {(stats.totalExpectedRevenue / 10000).toFixed(0)}万
              </p>
            </div>
            <DollarSign className="w-12 h-12 opacity-30" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">预计利润</p>
              <p className="text-4xl font-semibold">
                {(stats.totalExpectedProfit / 10000).toFixed(0)}万
              </p>
            </div>
            <Target className="w-12 h-12 opacity-30" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm mb-1">平均利润率</p>
              <p className="text-4xl font-semibold">{stats.avgProfitMargin.toFixed(0)}%</p>
            </div>
            <TrendingUp className="w-12 h-12 opacity-30" />
          </div>
        </div>
      </div>

      {/* 分类筛选 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 border rounded-lg ${
                viewMode === 'grid' ? 'bg-blue-50 border-blue-500' : 'border-gray-300'
              }`}
            >
              <Package className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 border rounded-lg ${
                viewMode === 'list' ? 'bg-blue-50 border-blue-500' : 'border-gray-300'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* 产品展示 */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* 产品图片 - 1:1正方形 */}
              <div className="relative w-full pt-[100%] bg-gray-100 overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                {/* AI评分徽章 */}
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                  <span className="text-xs font-semibold text-gray-900">{product.aiScore}</span>
                </div>
              </div>

              {/* 产品信息 */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-1 truncate" title={product.name}>{product.name}</h3>
                    <div className="flex items-center gap-1 mb-2 flex-wrap">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded">
                        {product.category}
                      </span>
                      {getDifficultyBadge(product.difficulty)}
                    </div>
                  </div>
                  {getTrendIcon(product.marketTrend)}
                </div>

                {/* 标签 */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {product.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-purple-50 text-purple-600 text-xs rounded truncate"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* 价格和利润 */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-red-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-600 mb-0.5">售价</p>
                    <p className="font-semibold text-red-600">¥{product.price}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-600 mb-0.5">利润</p>
                    <p className="font-semibold text-green-600">¥{product.profit}</p>
                  </div>
                </div>

                {/* 数据指标 */}
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">利润率</span>
                    <span className="font-semibold text-green-600">
                      {product.profitMargin.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">预计月销量</span>
                    <span className="font-semibold">{product.expectedSales}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">竞争程度</span>
                    <span
                      className={`font-semibold ${
                        product.competition === 'low'
                          ? 'text-green-600'
                          : product.competition === 'medium'
                          ? 'text-yellow-600'
                          : 'text-red-600'
                      }`}
                    >
                      {product.competition === 'low'
                        ? '低'
                        : product.competition === 'medium'
                        ? '中'
                        : '高'}
                    </span>
                  </div>
                </div>

                {/* AI评分详情表格 */}
                <div className="mb-3 bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-700">AI评分详情</span>
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs text-blue-500 hover:text-blue-600"
                    >
                      详情
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 w-16 flex-shrink-0">信息完整</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreColor(product.scoreDetails.productInfo)} transition-all`}
                          style={{ width: `${product.scoreDetails.productInfo}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-700 w-8 text-right">{product.scoreDetails.productInfo}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 w-16 flex-shrink-0">价格竞争</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreColor(product.scoreDetails.priceCompetitive)} transition-all`}
                          style={{ width: `${product.scoreDetails.priceCompetitive}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-700 w-8 text-right">{product.scoreDetails.priceCompetitive}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 w-16 flex-shrink-0">市场需求</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreColor(product.scoreDetails.marketDemand)} transition-all`}
                          style={{ width: `${product.scoreDetails.marketDemand}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-700 w-8 text-right">{product.scoreDetails.marketDemand}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 w-16 flex-shrink-0">利润空间</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreColor(product.scoreDetails.profitSpace)} transition-all`}
                          style={{ width: `${product.scoreDetails.profitSpace}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-700 w-8 text-right">{product.scoreDetails.profitSpace}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 w-16 flex-shrink-0">运营难度</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreColor(product.scoreDetails.operationDifficulty)} transition-all`}
                          style={{ width: `${product.scoreDetails.operationDifficulty}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-700 w-8 text-right">{product.scoreDetails.operationDifficulty}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-600 w-16 flex-shrink-0">供应链</span>
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreColor(product.scoreDetails.supplyChain)} transition-all`}
                          style={{ width: `${product.scoreDetails.supplyChain}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-700 w-8 text-right">{product.scoreDetails.supplyChain}</span>
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      onNavigateToCampaign?.({
                        id: product.id,
                        name: product.name,
                        category: product.category,
                        price: product.price,
                        cost: product.cost,
                        profit: product.profit,
                        profitMargin: product.profitMargin,
                        image: product.image,
                      })
                    }
                    className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all text-xs font-medium flex items-center justify-center gap-1"
                  >
                    <PlayCircle className="w-3 h-3" />
                    开始打造
                  </button>
                  <button className="py-2 px-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                    <Eye className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">产品信息</th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">分类</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">售价</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">成本</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">利润</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">利润率</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">预计销量</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">难度</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">竞争</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">AI评分</th>
                  <th className="px-4 py-4 text-center text-sm font-semibold text-gray-700">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate max-w-xs mb-1" title={product.name}>
                            {product.name}
                          </p>
                          <div className="flex gap-1">
                            {product.tags.slice(0, 2).map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-purple-50 text-purple-600 text-xs rounded"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="font-semibold text-red-600">¥{product.price}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-gray-600">¥{product.cost}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="font-semibold text-green-600">¥{product.profit}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-semibold text-green-600">{product.profitMargin.toFixed(1)}%</span>
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500 transition-all"
                            style={{ width: `${product.profitMargin}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-gray-700 font-medium">{product.expectedSales}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      {getDifficultyBadge(product.difficulty)}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span
                        className={`px-2 py-1 text-xs rounded font-medium ${
                          product.competition === 'low'
                            ? 'bg-green-100 text-green-700'
                            : product.competition === 'medium'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {product.competition === 'low'
                          ? ''
                          : product.competition === 'medium'
                          ? '中'
                          : '高'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Sparkles className="w-4 h-4 text-purple-500" />
                        <span className="font-semibold text-purple-600">{product.aiScore}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() =>
                            onNavigateToCampaign?.({
                              id: product.id,
                              name: product.name,
                              category: product.category,
                              price: product.price,
                              cost: product.cost,
                              profit: product.profit,
                              profitMargin: product.profitMargin,
                              image: product.image,
                            })
                          }
                          className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all font-medium flex items-center gap-1"
                        >
                          <PlayCircle className="w-3 h-3" />
                          打造
                        </button>
                        <button className="p-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI推荐 */}
      <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">AI选品建议</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>日本进口胶原蛋白粉</strong>
                  是本月最佳爆品机会，竞争低、利润高、市场需求大
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                <span>
                  建议重点推广保健品类目，该类目平均利润率达60%，市场持续增长
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Target className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>AI创业课程虽然难度较高，但零成本、高客单价，建议配置专业运营团队</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}