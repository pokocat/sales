import { motion } from "motion/react";
import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  Bot,
  Target,
  Calendar,
  Download,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Brain,
  BarChart3,
  PieChart,
  Activity
} from "lucide-react";

export function EnhancedStatistics() {
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month' | 'year'>('month');

  const overviewStats = [
    {
      title: '总销售额',
      value: '¥2.48M',
      change: '+35.8%',
      trend: 'up',
      icon: DollarSign,
      gradient: 'from-teal-500 to-teal-600',
      chartData: [45, 52, 48, 65, 58, 72, 68, 85, 78, 92, 88, 95]
    },
    {
      title: '订单数量',
      value: '12,847',
      change: '+28.2%',
      trend: 'up',
      icon: ShoppingCart,
      gradient: 'from-blue-500 to-blue-600',
      chartData: [120, 145, 132, 178, 165, 198, 185, 225, 212, 248, 235, 267]
    },
    {
      title: '活跃渠道商',
      value: '247',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      gradient: 'from-purple-500 to-purple-600',
      chartData: [180, 185, 190, 195, 205, 215, 220, 228, 235, 240, 243, 247]
    },
    {
      title: '产品SKU',
      value: '892',
      change: '+45',
      trend: 'up',
      icon: Package,
      gradient: 'from-pink-500 to-pink-600',
      chartData: [720, 735, 750, 768, 785, 802, 820, 838, 855, 870, 880, 892]
    },
  ];

  const salesTrend = [
    { month: '1月', sales: 180000, orders: 850, profit: 54000 },
    { month: '2月', sales: 195000, orders: 920, profit: 58500 },
    { month: '3月', sales: 210000, orders: 1050, profit: 63000 },
    { month: '4月', sales: 225000, orders: 1180, profit: 67500 },
    { month: '5月', sales: 238000, orders: 1250, profit: 71400 },
    { month: '6月', sales: 252000, orders: 1320, profit: 75600 },
    { month: '7月', sales: 268000, orders: 1420, profit: 80400 },
    { month: '8月', sales: 285000, orders: 1580, profit: 85500 },
    { month: '9月', sales: 298000, orders: 1680, profit: 89400 },
    { month: '10月', sales: 312000, orders: 1780, profit: 93600 },
    { month: '11月', sales: 328000, orders: 1890, profit: 98400 },
    { month: '12月', sales: 345000, orders: 2050, profit: 103500 },
  ];

  const categoryData = [
    { name: '电子产品', value: 45, amount: 1116000, color: 'blue' },
    { name: '服装鞋包', value: 28, amount: 694400, color: 'purple' },
    { name: '美妆护肤', value: 15, amount: 372000, color: 'pink' },
    { name: '家居生活', value: 8, amount: 198400, color: 'teal' },
    { name: '其他', value: 4, amount: 99200, color: 'gray' },
  ];

  const topProducts = [
    {
      name: '新款智能手表',
      sku: 'SKU-001',
      sales: 1847,
      revenue: '¥548,320',
      growth: '+45%',
      stock: 245,
      image: '📱'
    },
    {
      name: '无线蓝牙耳机',
      sku: 'SKU-002',
      sales: 1623,
      revenue: '¥486,900',
      growth: '+38%',
      stock: 189,
      image: '🎧'
    },
    {
      name: '运动跑鞋',
      sku: 'SKU-003',
      sales: 1456,
      revenue: '¥436,800',
      growth: '+32%',
      stock: 312,
      image: '👟'
    },
    {
      name: '智能音箱',
      sku: 'SKU-004',
      sales: 1289,
      revenue: '¥386,700',
      growth: '+28%',
      stock: 156,
      image: '🔊'
    },
    {
      name: '护肤套装',
      sku: 'SKU-005',
      sales: 1145,
      revenue: '¥343,500',
      growth: '+25%',
      stock: 423,
      image: '💄'
    },
  ];

  const topDealers = [
    {
      name: '华东区总渠道',
      level: '一级渠道',
      sales: '¥328,000',
      orders: 1847,
      members: 45,
      commission: '¥32,800',
      growth: '+35%'
    },
    {
      name: '华北区总渠道',
      level: '一级渠道',
      sales: '¥298,000',
      orders: 1623,
      members: 38,
      commission: '¥29,800',
      growth: '+28%'
    },
    {
      name: '华南区总渠道',
      level: '一级渠道',
      sales: '¥256,000',
      orders: 1456,
      members: 32,
      commission: '¥25,600',
      growth: '+22%'
    },
    {
      name: '西南区总渠道',
      level: '二级渠道',
      sales: '¥198,000',
      orders: 1145,
      members: 28,
      commission: '¥19,800',
      growth: '+18%'
    },
  ];

  const aiInsights = [
    {
      type: 'trend',
      title: '销售趋势预测',
      content: '根据AI分析，下月销售额预计增长42%，建议提前备货热销产品',
      priority: 'high',
      icon: TrendingUp,
      color: 'green'
    },
    {
      type: 'inventory',
      title: '库存优化建议',
      content: '12个产品库存偏低，AI建议补货；8个产品滞销，建议促销',
      priority: 'medium',
      icon: Package,
      color: 'orange'
    },
    {
      type: 'pricing',
      title: '定价策略优化',
      content: '23个产品可提价5-10%，预计增加利润¥45,000/月',
      priority: 'high',
      icon: DollarSign,
      color: 'purple'
    },
    {
      type: 'dealer',
      title: '渠道发展建议',
      content: '华中地区潜力大，建议招募2-3个核心渠道',
      priority: 'medium',
      icon: Users,
      color: 'blue'
    },
  ];

  const maxSales = Math.max(...salesTrend.map(d => d.sales));

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">AI数据分析中心</h2>
          <p className="text-gray-600 mt-1">AI智能洞察 · 实时数据 · 精准预测</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Time Range Selector */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-white border border-gray-200">
            {[
              { key: 'today', label: '今日' },
              { key: 'week', label: '本周' },
              { key: 'month', label: '本月' },
              { key: 'year', label: '本年' },
            ].map((range) => (
              <button
                key={range.key}
                onClick={() => setTimeRange(range.key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  timeRange === range.key
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all">
            <Download className="w-4 h-4" />
            导出报表
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
                      stat.trend === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {stat.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                      <span className="text-xs font-semibold">{stat.change}</span>
                    </div>
                  </div>

                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-3">{stat.title}</div>

                  {/* Mini Chart */}
                  <div className="flex items-end gap-1 h-8">
                    {stat.chartData.map((value, i) => (
                      <div
                        key={i}
                        className={`flex-1 bg-gradient-to-t ${stat.gradient} rounded-sm opacity-60 hover:opacity-100 transition-opacity`}
                        style={{ height: `${(value / 100) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">销售趋势分析</h3>
              <p className="text-sm text-gray-600 mt-1">月度销售额、订单量、利润趋势</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-100 text-purple-600 text-sm">
              <Brain className="w-4 h-4" />
              <span>AI分析</span>
            </div>
          </div>

          {/* Chart */}
          <div className="space-y-3">
            {salesTrend.map((data, index) => (
              <div key={data.month} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700 w-12">{data.month}</span>
                  <span className="font-bold text-gray-900">¥{(data.sales / 1000).toFixed(0)}K</span>
                </div>
                <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.sales / maxSales) * 100}%` }}
                    transition={{ duration: 1, delay: index * 0.05 }}
                    className="h-full bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">年度销售</p>
              <p className="text-2xl font-bold text-gray-900">¥2.94M</p>
              <p className="text-xs text-green-600 mt-1">+32.5%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">总订单</p>
              <p className="text-2xl font-bold text-gray-900">17,825</p>
              <p className="text-xs text-green-600 mt-1">+28.8%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">总利润</p>
              <p className="text-2xl font-bold text-gray-900">¥920K</p>
              <p className="text-xs text-green-600 mt-1">+35.2%</p>
            </div>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-6">品类分布</h3>

          <div className="space-y-4">
            {categoryData.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{category.name}</span>
                  <span className="text-sm font-bold text-gray-900">{category.value}%</span>
                </div>
                <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${category.value}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full bg-${category.color}-500 rounded-full`}
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">¥{(category.amount / 1000).toFixed(0)}K</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-700">总计</span>
              <span className="text-xl font-bold text-gray-900">¥2.48M</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Products & Dealers */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">热销产品 TOP 5</h3>
            <BarChart3 className="w-5 h-5 text-purple-600" />
          </div>

          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <motion.div
                key={product.sku}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-2xl">
                  {product.image}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900 truncate">{product.name}</p>
                    <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-600 text-xs font-semibold">
                      {product.growth}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{product.sku} · 库存: {product.stock}</p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-gray-900">{product.revenue}</p>
                  <p className="text-xs text-gray-600">{product.sales} 件</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Top Dealers */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">优秀渠道商 TOP 4</h3>
            <Users className="w-5 h-5 text-blue-600" />
          </div>

          <div className="space-y-4">
            {topDealers.map((dealer, index) => (
              <motion.div
                key={dealer.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900 truncate">{dealer.name}</p>
                    <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-600 text-xs font-semibold">
                      {dealer.level}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{dealer.members} 成员 · {dealer.orders} 订单</p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-gray-900">{dealer.sales}</p>
                  <p className="text-xs text-green-600">{dealer.growth}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-2xl p-8 text-white shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">AI智能洞察</h3>
            <p className="text-white/80 text-sm">基于大数据分析的智能建议</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {aiInsights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-${insight.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold">{insight.title}</h4>
                      {insight.priority === 'high' && (
                        <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-xs font-semibold">
                          重要
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-white/90">{insight.content}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
