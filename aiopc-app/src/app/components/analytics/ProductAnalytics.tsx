import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import {
  Search,
  TrendingUp,
  TrendingDown,
  Package,
  Eye,
  ShoppingCart,
  Heart,
  Star,
  DollarSign,
  BarChart3,
  Filter,
  Download,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell
} from 'recharts';

// 产品数据
const mockProducts = [
  {
    id: 1,
    name: '高端蓝牙耳机Pro',
    category: '数码配件',
    image: '🎧',
    score: 92,
    views: 12580,
    clicks: 3856,
    favorites: 892,
    sales: 856,
    revenue: 128400,
    conversion: 6.8,
    aiOptimized: true,
    trend: 'up',
    growth: 45.2,
    stock: 230,
    rating: 4.8,
    reviews: 428
  },
  {
    id: 2,
    name: '智能手环X5',
    category: '智能穿戴',
    image: '⌚',
    score: 88,
    views: 10240,
    clicks: 3120,
    favorites: 756,
    sales: 742,
    revenue: 96460,
    conversion: 7.2,
    aiOptimized: true,
    trend: 'up',
    growth: 38.6,
    stock: 180,
    rating: 4.7,
    reviews: 386
  },
  {
    id: 3,
    name: '无线充电宝',
    category: '充电设备',
    image: '🔋',
    score: 85,
    views: 9856,
    clicks: 2845,
    favorites: 634,
    sales: 689,
    revenue: 75790,
    conversion: 7.0,
    aiOptimized: true,
    trend: 'down',
    growth: -12.3,
    stock: 420,
    rating: 4.6,
    reviews: 352
  },
  {
    id: 4,
    name: 'Type-C数据线',
    category: '数码配件',
    image: '🔌',
    score: 82,
    views: 8420,
    clicks: 2456,
    favorites: 512,
    sales: 612,
    revenue: 30600,
    conversion: 7.3,
    aiOptimized: false,
    trend: 'up',
    growth: 22.1,
    stock: 850,
    rating: 4.5,
    reviews: 298
  },
  {
    id: 5,
    name: '手机支架',
    category: '手机配件',
    image: '📱',
    score: 78,
    views: 7280,
    clicks: 2102,
    favorites: 428,
    sales: 534,
    revenue: 26700,
    conversion: 7.3,
    aiOptimized: false,
    trend: 'up',
    growth: 15.8,
    stock: 620,
    rating: 4.4,
    reviews: 245
  },
  {
    id: 6,
    name: '蓝牙音箱',
    category: '音频设备',
    image: '🔊',
    score: 75,
    views: 6850,
    clicks: 1920,
    favorites: 385,
    sales: 478,
    revenue: 47800,
    conversion: 7.0,
    aiOptimized: false,
    trend: 'stable',
    growth: 2.3,
    stock: 340,
    rating: 4.3,
    reviews: 212
  },
  {
    id: 7,
    name: '车载充电器',
    category: '车载设备',
    image: '🚗',
    score: 72,
    views: 5920,
    clicks: 1645,
    favorites: 312,
    sales: 425,
    revenue: 29750,
    conversion: 7.2,
    aiOptimized: false,
    trend: 'down',
    growth: -8.5,
    stock: 480,
    rating: 4.2,
    reviews: 186
  },
  {
    id: 8,
    name: 'USB转接头',
    category: '数码配件',
    image: '🔧',
    score: 68,
    views: 5120,
    clicks: 1402,
    favorites: 256,
    sales: 368,
    revenue: 14720,
    conversion: 7.2,
    aiOptimized: false,
    trend: 'stable',
    growth: 3.2,
    stock: 720,
    rating: 4.1,
    reviews: 152
  }
];

// 散点图数据 - 销量 vs 转化率
const scatterData = mockProducts.map(p => ({
  name: p.name,
  sales: p.sales,
  conversion: p.conversion,
  revenue: p.revenue,
  aiOptimized: p.aiOptimized
}));

// 分类统计
const categoryStats = [
  { category: '数码配件', count: 3, revenue: 173720, growth: 28.5 },
  { category: '智能穿戴', count: 1, revenue: 96460, growth: 38.6 },
  { category: '充电设备', count: 1, revenue: 75790, growth: -12.3 },
  { category: '手机配件', count: 1, revenue: 26700, growth: 15.8 },
  { category: '音频设备', count: 1, revenue: 47800, growth: 2.3 },
  { category: '车载设备', count: 1, revenue: 29750, growth: -8.5 }
];

export function ProductAnalytics() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'sales' | 'revenue' | 'conversion' | 'growth'>('sales');
  const [filterOptimized, setFilterOptimized] = useState<'all' | 'optimized' | 'unoptimized'>('all');

  // 筛选和排序产品
  const filteredProducts = mockProducts
    .filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchOptimized = 
        filterOptimized === 'all' ||
        (filterOptimized === 'optimized' && p.aiOptimized) ||
        (filterOptimized === 'unoptimized' && !p.aiOptimized);
      return matchSearch && matchOptimized;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'sales':
          return b.sales - a.sales;
        case 'revenue':
          return b.revenue - a.revenue;
        case 'conversion':
          return b.conversion - a.conversion;
        case 'growth':
          return b.growth - a.growth;
        default:
          return 0;
      }
    });

  // 计算统计数据
  const totalProducts = mockProducts.length;
  const optimizedProducts = mockProducts.filter(p => p.aiOptimized).length;
  const avgConversion = (mockProducts.reduce((sum, p) => sum + p.conversion, 0) / totalProducts).toFixed(1);
  const totalRevenue = mockProducts.reduce((sum, p) => sum + p.revenue, 0);

  return (
    <div className="space-y-6">
      {/* 概览统计 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100/50">
          <div className="flex items-center gap-2 text-purple-600 mb-3">
            <Package className="w-5 h-5" />
            <span className="text-sm">产品总数</span>
          </div>
          <div className="text-3xl mb-2">{totalProducts}</div>
          <div className="text-sm text-purple-600">
            AI优化: {optimizedProducts} 个 ({Math.round((optimizedProducts / totalProducts) * 100)}%)
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100/50">
          <div className="flex items-center gap-2 text-green-600 mb-3">
            <DollarSign className="w-5 h-5" />
            <span className="text-sm">总销售额</span>
          </div>
          <div className="text-3xl mb-2">¥{(totalRevenue / 1000).toFixed(0)}K</div>
          <div className="text-sm text-green-600 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            环比 +24.8%
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100/50">
          <div className="flex items-center gap-2 text-blue-600 mb-3">
            <BarChart3 className="w-5 h-5" />
            <span className="text-sm">平均转化率</span>
          </div>
          <div className="text-3xl mb-2">{avgConversion}%</div>
          <div className="text-sm text-blue-600">
            AI优化产品高 1.2%
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100/50">
          <div className="flex items-center gap-2 text-orange-600 mb-3">
            <Star className="w-5 h-5" />
            <span className="text-sm">平均评分</span>
          </div>
          <div className="text-3xl mb-2">4.5</div>
          <div className="text-sm text-orange-600">
            共 2,259 条评价
          </div>
        </Card>
      </div>

      {/* 产品表现分析图表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 销量 vs 转化率散点图 */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg mb-1">产品表现分析</h3>
            <p className="text-sm text-gray-500">销量与转化率关系图</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" dataKey="sales" name="销量" stroke="#6b7280" />
              <YAxis type="number" dataKey="conversion" name="转化率" stroke="#6b7280" />
              <ZAxis type="number" dataKey="revenue" range={[50, 400]} />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px',
                }}
                content={({ payload }) => {
                  if (payload && payload.length > 0) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 rounded-lg border shadow-lg">
                        <div className="mb-2">{data.name}</div>
                        <div className="text-sm space-y-1">
                          <div>销量: {data.sales}</div>
                          <div>转化率: {data.conversion}%</div>
                          <div>销售额: ¥{data.revenue}</div>
                          <div>
                            {data.aiOptimized && (
                              <Badge variant="secondary" className="bg-purple-100 text-purple-700 mt-1">
                                <Sparkles className="w-3 h-3 mr-1" />
                                AI优化
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Scatter name="产品" data={scatterData}>
                {scatterData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.aiOptimized ? '#8b5cf6' : '#94a3b8'} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span>AI优化产品</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <span>未优化产品</span>
            </div>
          </div>
        </Card>

        {/* 分类销售额对比 */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg mb-1">分类销售额对比</h3>
            <p className="text-sm text-gray-500">各品类收入统计</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px',
                }}
              />
              <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]}>
                {categoryStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.growth >= 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* 产品列表 */}
      <Card className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">产品详细数据</h3>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                筛选
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                导出
              </Button>
            </div>
          </div>

          {/* 搜索和筛选 */}
          <div className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="搜索产品..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {(['all', 'optimized', 'unoptimized'] as const).map((filter) => (
                <Button
                  key={filter}
                  variant={filterOptimized === filter ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterOptimized(filter)}
                >
                  {filter === 'all' && '全部'}
                  {filter === 'optimized' && 'AI优化'}
                  {filter === 'unoptimized' && '未优化'}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              {(['sales', 'revenue', 'conversion', 'growth'] as const).map((sort) => (
                <Button
                  key={sort}
                  variant={sortBy === sort ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy(sort)}
                >
                  {sort === 'sales' && '销量'}
                  {sort === 'revenue' && '销售额'}
                  {sort === 'conversion' && '转化率'}
                  {sort === 'growth' && '增长率'}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* 产品表格 */}
        <div className="space-y-3">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="flex items-center gap-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors"
            >
              {/* 排名 */}
              <div
                className={`text-2xl w-8 text-center ${
                  index === 0
                    ? 'text-yellow-500'
                    : index === 1
                    ? 'text-gray-400'
                    : index === 2
                    ? 'text-orange-400'
                    : 'text-gray-300'
                }`}
              >
                #{index + 1}
              </div>

              {/* 产品图标 */}
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-purple-100 to-blue-100">
                <span className="text-2xl">{product.image}</span>
              </div>

              {/* 产品信息 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="truncate">{product.name}</span>
                  {product.aiOptimized && (
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI优化
                    </Badge>
                  )}
                  <Badge variant="outline">{product.category}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {product.views.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <ShoppingCart className="w-4 h-4" />
                    {product.sales}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {product.favorites}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {product.rating}
                  </span>
                </div>
              </div>

              {/* 转化率 */}
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">转化率</div>
                <div className="text-xl text-purple-600">{product.conversion}%</div>
              </div>

              {/* 销售额 */}
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">销售额</div>
                <div className="text-xl text-green-600">¥{(product.revenue / 1000).toFixed(1)}K</div>
              </div>

              {/* 增长趋势 */}
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">增长</div>
                <div className="flex items-center gap-1">
                  {product.trend === 'up' ? (
                    <>
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                      <span className="text-xl text-green-600">+{product.growth.toFixed(1)}%</span>
                    </>
                  ) : product.trend === 'down' ? (
                    <>
                      <ArrowDownRight className="w-4 h-4 text-red-600" />
                      <span className="text-xl text-red-600">{product.growth.toFixed(1)}%</span>
                    </>
                  ) : (
                    <>
                      <span className="text-xl text-gray-600">{product.growth.toFixed(1)}%</span>
                    </>
                  )}
                </div>
              </div>

              {/* 产品评分 */}
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">产品评分</div>
                <div
                  className={`text-xl ${
                    product.score >= 90
                      ? 'text-green-600'
                      : product.score >= 80
                      ? 'text-blue-600'
                      : product.score >= 70
                      ? 'text-orange-600'
                      : 'text-gray-600'
                  }`}
                >
                  {product.score}
                </div>
              </div>

              {/* 操作 */}
              <Button variant="outline" size="sm" className="gap-2">
                查看详情
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>没有找到匹配的产品</p>
          </div>
        )}
      </Card>
    </div>
  );
}
