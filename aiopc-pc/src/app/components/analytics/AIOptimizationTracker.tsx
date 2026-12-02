import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  ShoppingCart,
  Eye,
  Heart,
  DollarSign,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  ChevronRight,
  Sparkles,
  BarChart3,
  LineChart,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import {
  LineChart as RechartsLineChart,
  Line,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

// 模拟优化历史数据
const mockOptimizationHistory = [
  {
    id: '1',
    batchId: 'BATCH-001',
    date: '2025-12-10',
    productCount: 15,
    dimensions: ['基础信息', '主图素材', '详情页', '定价策略'],
    status: 'completed',
    beforeScore: 62,
    afterScore: 89,
    improvement: 27,
    estimatedTime: 75,
    actualTime: 68,
    aiCost: 28.5,
    results: {
      viewIncrease: 156,
      clickIncrease: 89,
      conversionIncrease: 34,
      salesIncrease: 12800
    }
  },
  {
    id: '2',
    batchId: 'BATCH-002',
    date: '2025-12-09',
    productCount: 8,
    dimensions: ['朋友圈素材', '社群种草', '产品视频'],
    status: 'completed',
    beforeScore: 58,
    afterScore: 82,
    improvement: 24,
    estimatedTime: 45,
    actualTime: 42,
    aiCost: 15.2,
    results: {
      viewIncrease: 203,
      clickIncrease: 112,
      conversionIncrease: 28,
      salesIncrease: 8960
    }
  },
  {
    id: '3',
    batchId: 'BATCH-003',
    date: '2025-12-08',
    productCount: 20,
    dimensions: ['基础信息', '主图素材', '详情页', '朋友圈素材', 'SKU信息'],
    status: 'completed',
    beforeScore: 65,
    afterScore: 91,
    improvement: 26,
    estimatedTime: 95,
    actualTime: 88,
    aiCost: 42.8,
    results: {
      viewIncrease: 278,
      clickIncrease: 145,
      conversionIncrease: 41,
      salesIncrease: 18600
    }
  }
];

// 趋势数据 - 过去30天
const mockTrendData = [
  { date: '11-13', score: 62, views: 1200, sales: 8500, conversion: 2.1 },
  { date: '11-14', score: 63, views: 1280, sales: 9200, conversion: 2.2 },
  { date: '11-15', score: 64, views: 1350, sales: 9800, conversion: 2.3 },
  { date: '11-16', score: 65, views: 1420, sales: 10500, conversion: 2.4 },
  { date: '11-17', score: 66, views: 1500, sales: 11200, conversion: 2.5 },
  { date: '11-18', score: 68, views: 1650, sales: 12800, conversion: 2.7 },
  { date: '11-19', score: 70, views: 1820, sales: 14500, conversion: 2.9 },
  { date: '11-20', score: 72, views: 2100, sales: 16800, conversion: 3.1 },
  { date: '11-21', score: 74, views: 2350, sales: 18900, conversion: 3.3 },
  { date: '11-22', score: 76, views: 2580, sales: 21200, conversion: 3.5 },
  { date: '11-23', score: 78, views: 2850, sales: 24100, conversion: 3.7 },
  { date: '11-24', score: 80, views: 3120, sales: 27500, conversion: 3.9 },
  { date: '11-25', score: 82, views: 3450, sales: 31200, conversion: 4.1 },
  { date: '11-26', score: 84, views: 3820, sales: 35800, conversion: 4.3 },
  { date: '11-27', score: 86, views: 4200, sales: 40500, conversion: 4.5 },
];

// 维度优化效果数据
const dimensionEffectData = [
  { dimension: '基础信息', before: 65, after: 92, improvement: 27 },
  { dimension: '主图素材', before: 58, after: 88, improvement: 30 },
  { dimension: '详情页', before: 62, after: 85, improvement: 23 },
  { dimension: '朋友圈素材', before: 52, after: 86, improvement: 34 },
  { dimension: '社群种草', before: 48, after: 82, improvement: 34 },
  { dimension: '定价策略', before: 70, after: 90, improvement: 20 },
  { dimension: '产品视频', before: 45, after: 88, improvement: 43 },
  { dimension: 'SKU信息', before: 72, after: 94, improvement: 22 },
];

// ROI数据
const roiData = [
  { name: 'AI成本', value: 86.5 },
  { name: '人工节省', value: 520 },
  { name: '销售增长', value: 40360 },
];

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#6366f1'];

export function AIOptimizationTracker() {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('all');

  // 计算总体统计
  const totalStats = {
    totalOptimizations: mockOptimizationHistory.length,
    totalProducts: mockOptimizationHistory.reduce((sum, item) => sum + item.productCount, 0),
    avgImprovement: Math.round(
      mockOptimizationHistory.reduce((sum, item) => sum + item.improvement, 0) / mockOptimizationHistory.length
    ),
    totalAICost: mockOptimizationHistory.reduce((sum, item) => sum + item.aiCost, 0),
    totalSalesIncrease: mockOptimizationHistory.reduce((sum, item) => sum + item.results.salesIncrease, 0),
    totalViewIncrease: mockOptimizationHistory.reduce((sum, item) => sum + item.results.viewIncrease, 0),
    avgConversionIncrease: Math.round(
      mockOptimizationHistory.reduce((sum, item) => sum + item.results.conversionIncrease, 0) /
        mockOptimizationHistory.length
    ),
  };

  // 计算ROI
  const roi = Math.round(((totalStats.totalSalesIncrease - totalStats.totalAICost) / totalStats.totalAICost) * 100);

  return (
    <div className="space-y-6">
      {/* 头部统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 总优化次数 */}
        <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-purple-600 mb-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm">AI优化批次</span>
              </div>
              <div className="text-3xl mb-1">{totalStats.totalOptimizations}</div>
              <div className="text-sm text-gray-500">共优化 {totalStats.totalProducts} 个产品</div>
            </div>
            <div className="bg-purple-100 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </Card>

        {/* 平均提升 */}
        <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">平均评分提升</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">+{totalStats.avgImprovement}</span>
                <span className="text-lg text-gray-500">分</span>
              </div>
              <div className="text-sm text-green-600 flex items-center gap-1 mt-1">
                <ArrowUpRight className="w-3 h-3" />
                <span>提升 {Math.round((totalStats.avgImprovement / 65) * 100)}%</span>
              </div>
            </div>
            <div className="bg-blue-100 p-2 rounded-lg">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </Card>

        {/* 销售增长 */}
        <Card className="p-6 bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-green-600 mb-2">
                <ShoppingCart className="w-4 h-4" />
                <span className="text-sm">销售额增长</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">¥{(totalStats.totalSalesIncrease / 1000).toFixed(1)}K</span>
              </div>
              <div className="text-sm text-green-600 flex items-center gap-1 mt-1">
                <ArrowUpRight className="w-3 h-3" />
                <span>环比 +128%</span>
              </div>
            </div>
            <div className="bg-green-100 p-2 rounded-lg">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>

        {/* ROI */}
        <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-600/5 border-orange-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-orange-600 mb-2">
                <BarChart3 className="w-4 h-4" />
                <span className="text-sm">投资回报率</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl">{roi}x</span>
              </div>
              <div className="text-sm text-gray-500 mt-1">
                成本 ¥{totalStats.totalAICost.toFixed(1)}
              </div>
            </div>
            <div className="bg-orange-100 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* 主内容区域 */}
      <Tabs defaultValue="trends" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="trends" className="gap-2">
              <LineChart className="w-4 h-4" />
              趋势分析
            </TabsTrigger>
            <TabsTrigger value="dimensions" className="gap-2">
              <PieChart className="w-4 h-4" />
              维度效果
            </TabsTrigger>
            <TabsTrigger value="roi" className="gap-2">
              <DollarSign className="w-4 h-4" />
              ROI分析
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <Clock className="w-4 h-4" />
              优化历史
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              筛选
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              导出报告
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              刷新
            </Button>
          </div>
        </div>

        {/* 趋势分析 */}
        <TabsContent value="trends" className="space-y-6">
          {/* 期间选择器 */}
          <div className="flex items-center gap-2">
            {['7d', '30d', '90d', '180d'].map((period) => (
              <Button
                key={period}
                variant={selectedPeriod === period ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPeriod(period)}
              >
                {period === '7d' && '近7天'}
                {period === '30d' && '近30天'}
                {period === '90d' && '近90天'}
                {period === '180d' && '近半年'}
              </Button>
            ))}
          </div>

          {/* 多指标趋势图 */}
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="text-lg mb-1">多维度趋势对比</h3>
              <p className="text-sm text-gray-500">产品评分、浏览量、销售额、转化率变化趋势</p>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={mockTrendData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis yAxisId="left" stroke="#6b7280" />
                <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '12px',
                  }}
                />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="score"
                  stroke="#8b5cf6"
                  fillOpacity={1}
                  fill="url(#colorScore)"
                  name="产品评分"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="views"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorViews)"
                  name="浏览量"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="sales"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorSales)"
                  name="销售额"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* 转化漏斗 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-lg mb-1">转化漏斗</h3>
                <p className="text-sm text-gray-500">优化前后对比</p>
              </div>
              <div className="space-y-4">
                {[
                  { label: '浏览量', before: 10000, after: 13780, color: 'blue' },
                  { label: '点击量', before: 2500, after: 3846, color: 'purple' },
                  { label: '加购量', before: 800, after: 1346, color: 'green' },
                  { label: '成交量', before: 210, after: 385, color: 'orange' },
                ].map((item) => (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{item.label}</span>
                      <span className="text-green-600">+{Math.round(((item.after - item.before) / item.before) * 100)}%</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                          <div
                            className={`h-full bg-gray-300 rounded-full flex items-center justify-end px-2`}
                            style={{ width: `${(item.before / 10000) * 100}%` }}
                          >
                            <span className="text-xs text-gray-600">{item.before}</span>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500 w-12">优化前</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                          <div
                            className={`h-full bg-${item.color}-500 rounded-full flex items-center justify-end px-2`}
                            style={{ width: `${(item.after / 10000) * 100}%` }}
                          >
                            <span className="text-xs text-white">{item.after}</span>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500 w-12">优化后</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* 关键指标卡片 */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-2 text-purple-600 mb-3">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">浏览增长</span>
                </div>
                <div className="text-2xl mb-1">+{totalStats.totalViewIncrease}</div>
                <div className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>+38%</span>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-2 text-blue-600 mb-3">
                  <Target className="w-4 h-4" />
                  <span className="text-sm">转化提升</span>
                </div>
                <div className="text-2xl mb-1">+{totalStats.avgConversionIncrease}%</div>
                <div className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>优秀</span>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-2 text-green-600 mb-3">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">收藏增长</span>
                </div>
                <div className="text-2xl mb-1">+892</div>
                <div className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>+45%</span>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-2 text-orange-600 mb-3">
                  <ShoppingCart className="w-4 h-4" />
                  <span className="text-sm">成交增长</span>
                </div>
                <div className="text-2xl mb-1">+175</div>
                <div className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>+83%</span>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* 维度效果分析 */}
        <TabsContent value="dimensions" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 维度提升对比图 */}
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-lg mb-1">8大维度优化效果</h3>
                <p className="text-sm text-gray-500">优化前后评分对比</p>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsBarChart data={dimensionEffectData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="dimension" stroke="#6b7280" angle={-15} textAnchor="end" height={80} />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '12px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="before" fill="#94a3b8" name="优化前" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="after" fill="#8b5cf6" name="优化后" radius={[4, 4, 0, 0]} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </Card>

            {/* 雷达图 */}
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-lg mb-1">综合能力雷达图</h3>
                <p className="text-sm text-gray-500">8大维度全面对比</p>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={dimensionEffectData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="dimension" stroke="#6b7280" />
                  <PolarRadiusAxis stroke="#6b7280" />
                  <Radar name="优化前" dataKey="before" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.3} />
                  <Radar name="优化后" dataKey="after" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                  <Legend />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '12px',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* 维度详细列表 */}
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="text-lg mb-1">维度详细数据</h3>
              <p className="text-sm text-gray-500">各维度优化效果详情</p>
            </div>
            <div className="space-y-3">
              {dimensionEffectData.map((item, index) => (
                <div
                  key={item.dimension}
                  className="flex items-center gap-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  >
                    <span className="text-lg">{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <span>{item.dimension}</span>
                      <Badge
                        variant="secondary"
                        className={
                          item.improvement >= 30
                            ? 'bg-green-100 text-green-700'
                            : item.improvement >= 25
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-700'
                        }
                      >
                        +{item.improvement}分
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">优化前: {item.before}分</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                      <span className="text-purple-600">优化后: {item.after}分</span>
                      <div className="ml-auto text-green-600 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>+{Math.round((item.improvement / item.before) * 100)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* ROI分析 */}
        <TabsContent value="roi" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* ROI饼图 */}
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-lg mb-1">成本收益构成</h3>
                <p className="text-sm text-gray-500">AI投资回报分析</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={roiData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ¥${entry.value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {roiData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
              <div className="mt-4 text-center">
                <div className="text-3xl text-purple-600 mb-1">{roi}x</div>
                <div className="text-sm text-gray-500">投资回报倍数</div>
              </div>
            </Card>

            {/* ROI计算详情 */}
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-lg mb-1">ROI计算详情</h3>
                <p className="text-sm text-gray-500">投资回报率分析</p>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-red-700">AI优化成本</span>
                    <span className="text-xl text-red-700">-¥{totalStats.totalAICost.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-red-600">包含: API调用 + 计算资源 + 存储费用</div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-700">人工成本节省</span>
                    <span className="text-xl text-blue-700">+¥520</span>
                  </div>
                  <div className="text-xs text-blue-600">
                    节省约 65 人时 × ¥8/时 = ¥520
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-green-700">销售额增长</span>
                    <span className="text-xl text-green-700">+¥{totalStats.totalSalesIncrease}</span>
                  </div>
                  <div className="text-xs text-green-600">
                    优化后产品销售额提升
                  </div>
                </div>

                <div className="pt-4 border-t-2 border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">净收益</span>
                    <span className="text-2xl text-purple-600">
                      ¥{(totalStats.totalSalesIncrease + 520 - totalStats.totalAICost).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">投资回报率</span>
                    <span className="text-xl text-purple-600">{roi}x</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* 成本效益趋势 */}
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="text-lg mb-1">成本效益趋势</h3>
              <p className="text-sm text-gray-500">AI成本与收益变化</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart
                data={[
                  { month: '8月', cost: 28, revenue: 8500, profit: 8472 },
                  { month: '9月', cost: 42, revenue: 15200, profit: 15158 },
                  { month: '10月', cost: 65, revenue: 28600, profit: 28535 },
                  { month: '11月', cost: 87, revenue: 40360, profit: 40273 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '12px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="cost" stroke="#ef4444" name="AI成本" strokeWidth={2} />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" name="销售收益" strokeWidth={2} />
                <Line type="monotone" dataKey="profit" stroke="#8b5cf6" name="净利润" strokeWidth={2} />
              </RechartsLineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* 优化历史 */}
        <TabsContent value="history" className="space-y-4">
          {mockOptimizationHistory.map((record) => (
            <Card key={record.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg">{record.batchId}</h3>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      已完成
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {record.date}
                    </span>
                    <span>{record.productCount} 个产品</span>
                    <span>优化 {record.dimensions.length} 个维度</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  查看详情
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              {/* 维度标签 */}
              <div className="flex flex-wrap gap-2 mb-4">
                {record.dimensions.map((dim) => (
                  <Badge key={dim} variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    {dim}
                  </Badge>
                ))}
              </div>

              {/* 优化效果统计 */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-lg">
                  <div className="text-xs text-purple-600 mb-1">评分提升</div>
                  <div className="text-xl text-purple-700">+{record.improvement}</div>
                  <div className="text-xs text-purple-600">{record.beforeScore} → {record.afterScore}</div>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-lg">
                  <div className="text-xs text-blue-600 mb-1">浏览增长</div>
                  <div className="text-xl text-blue-700">+{record.results.viewIncrease}</div>
                  <div className="text-xs text-blue-600">
                    +{Math.round((record.results.viewIncrease / 1000) * 100)}%
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-br from-green-50 to-green-100/50 rounded-lg">
                  <div className="text-xs text-green-600 mb-1">销售增长</div>
                  <div className="text-xl text-green-700">¥{record.results.salesIncrease}</div>
                  <div className="text-xs text-green-600">ROI {Math.round(record.results.salesIncrease / record.aiCost)}x</div>
                </div>
                <div className="p-3 bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-lg">
                  <div className="text-xs text-orange-600 mb-1">耗时</div>
                  <div className="text-xl text-orange-700">{record.actualTime}分</div>
                  <div className="text-xs text-orange-600">预计 {record.estimatedTime}分</div>
                </div>
                <div className="p-3 bg-gradient-to-br from-pink-50 to-pink-100/50 rounded-lg">
                  <div className="text-xs text-pink-600 mb-1">AI成本</div>
                  <div className="text-xl text-pink-700">¥{record.aiCost}</div>
                  <div className="text-xs text-pink-600">约 ¥{(record.aiCost / record.productCount).toFixed(1)}/件</div>
                </div>
              </div>
            </Card>
          ))}

          {/* 加载更多 */}
          <div className="text-center pt-4">
            <Button variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              加载更多历史记录
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
