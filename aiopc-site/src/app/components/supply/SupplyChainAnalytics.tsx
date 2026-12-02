import { motion } from "motion/react";
import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building2,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Target,
  Users,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  FileText,
  Download,
  RefreshCw,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export function SupplyChainAnalytics() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [selectedMetric, setSelectedMetric] = useState<'sales' | 'orders' | 'suppliers' | 'products'>('sales');

  // 核心指标数据
  const coreMetrics = [
    {
      title: '总交易额',
      value: '¥2,847,392',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      chartData: [
        { date: '12-01', value: 85000 },
        { date: '12-02', value: 92000 },
        { date: '12-03', value: 88000 },
        { date: '12-04', value: 95000 },
        { date: '12-05', value: 102000 },
        { date: '12-06', value: 98000 },
        { date: '12-07', value: 108000 },
      ],
    },
    {
      title: '订单总数',
      value: '3,847',
      change: '+8.3%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      chartData: [
        { date: '12-01', value: 520 },
        { date: '12-02', value: 580 },
        { date: '12-03', value: 550 },
        { date: '12-04', value: 600 },
        { date: '12-05', value: 620 },
        { date: '12-06', value: 590 },
        { date: '12-07', value: 650 },
      ],
    },
    {
      title: '活跃供应商',
      value: '156',
      change: '+5.2%',
      trend: 'up',
      icon: Building2,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      chartData: [
        { date: '12-01', value: 145 },
        { date: '12-02', value: 148 },
        { date: '12-03', value: 150 },
        { date: '12-04', value: 152 },
        { date: '12-05', value: 154 },
        { date: '12-06', value: 155 },
        { date: '12-07', value: 156 },
      ],
    },
    {
      title: '在售产品',
      value: '1,247',
      change: '+15.8%',
      trend: 'up',
      icon: Package,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      chartData: [
        { date: '12-01', value: 1100 },
        { date: '12-02', value: 1130 },
        { date: '12-03', value: 1160 },
        { date: '12-04', value: 1190 },
        { date: '12-05', value: 1210 },
        { date: '12-06', value: 1230 },
        { date: '12-07', value: 1247 },
      ],
    },
  ];

  // 月度趋势数据
  const monthlyTrend = [
    { month: '7月', sales: 1850000, orders: 2400, suppliers: 142, products: 980 },
    { month: '8月', sales: 2100000, orders: 2680, suppliers: 145, products: 1050 },
    { month: '9月', sales: 2350000, orders: 2950, suppliers: 148, products: 1120 },
    { month: '10月', sales: 2580000, orders: 3250, suppliers: 152, products: 1180 },
    { month: '11月', sales: 2720000, orders: 3580, suppliers: 154, products: 1210 },
    { month: '12月', sales: 2847392, orders: 3847, suppliers: 156, products: 1247 },
  ];

  // 分类销售占比
  const categorySales = [
    { name: '美妆个护', value: 850000, color: '#8B5CF6' },
    { name: '数码3C', value: 620000, color: '#3B82F6' },
    { name: '服装鞋包', value: 480000, color: '#10B981' },
    { name: '食品饮料', value: 380000, color: '#F59E0B' },
    { name: '母婴用品', value: 320000, color: '#EC4899' },
    { name: '其他', value: 197392, color: '#6B7280' },
  ];

  // 供应商绩效排名
  const topSuppliers = [
    { name: '深圳优品供应链', sales: 458000, orders: 892, rating: 4.9, growth: 15.2 },
    { name: '广州美妆集团', sales: 385000, orders: 756, rating: 4.8, growth: 12.5 },
    { name: '北京数码科技', sales: 342000, orders: 628, rating: 4.7, growth: 18.3 },
    { name: '杭州服饰有限公司', sales: 298000, orders: 584, rating: 4.8, growth: 9.7 },
    { name: '上海食品供应商', sales: 256000, orders: 512, rating: 4.6, growth: 11.2 },
  ];

  // 产品模式分布
  const productModeData = [
    { mode: '普通商品', count: 486, percentage: 39 },
    { mode: '跨境电商', count: 324, percentage: 26 },
    { mode: 'CPS分销', count: 237, percentage: 19 },
    { mode: '知识付费', count: 112, percentage: 9 },
    { mode: '本地生活', count: 62, percentage: 5 },
    { mode: '药品保健', count: 26, percentage: 2 },
  ];

  // 供应链健康度指标
  const healthMetrics = [
    { label: '库存周转率', value: 85, target: 80, status: 'good' },
    { label: '订单履约率', value: 96, target: 95, status: 'excellent' },
    { label: '供应商响应', value: 78, target: 85, status: 'warning' },
    { label: '产品合规率', value: 92, target: 90, status: 'good' },
    { label: '物流及时率', value: 88, target: 90, status: 'warning' },
    { label: '质量合格率', value: 98, target: 95, status: 'excellent' },
  ];

  const getHealthStatus = (status: string) => {
    switch (status) {
      case 'excellent':
        return { color: 'bg-green-500', textColor: 'text-green-600', bgColor: 'bg-green-50' };
      case 'good':
        return { color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' };
      case 'warning':
        return { color: 'bg-yellow-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50' };
      default:
        return { color: 'bg-red-500', textColor: 'text-red-600', bgColor: 'bg-red-50' };
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* 页面标题 */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl mb-2">供应链数据分析</h1>
            <p className="text-sm text-gray-600">全方位数据洞察，AI智能分析</p>
          </div>
          <div className="flex items-center gap-3">
            {/* 时间范围选择 */}
            <div className="flex gap-2 bg-white rounded-lg p-1 border shadow-sm">
              {[
                { value: '7d', label: '7天' },
                { value: '30d', label: '30天' },
                { value: '90d', label: '90天' },
                { value: '1y', label: '1年' },
              ].map((range) => (
                <button
                  key={range.value}
                  onClick={() => setTimeRange(range.value as any)}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    timeRange === range.value
                      ? 'bg-blue-500 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition-colors text-sm">
              <Download className="w-4 h-4" />
              导出报表
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all text-sm">
              <RefreshCw className="w-4 h-4" />
              刷新数据
            </button>
          </div>
        </div>
      </div>

      {/* 核心指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {coreMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? ArrowUpRight : ArrowDownRight;
          
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                    <Icon className={`w-6 h-6 ${metric.iconColor}`} />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    metric.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    <TrendIcon className="w-3 h-3" />
                    {metric.change}
                  </div>
                </div>
                <h3 className="text-sm text-gray-600 mb-1">{metric.title}</h3>
                <p className="text-2xl font-bold text-gray-900 mb-4">{metric.value}</p>
                
                {/* 迷你图表 */}
                <div className="h-12">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={metric.chartData}>
                      <defs>
                        <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={metric.iconColor.replace('text-', '#')} stopOpacity={0.3} />
                          <stop offset="100%" stopColor={metric.iconColor.replace('text-', '#')} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke={metric.iconColor.replace('text-', '#')}
                        fill={`url(#gradient-${index})`}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 主要图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* 月度趋势 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold mb-1">月度趋势分析</h2>
              <p className="text-sm text-gray-600">多维度数据对比</p>
            </div>
            <div className="flex gap-2">
              {[
                { value: 'sales', label: '销售额', color: 'blue' },
                { value: 'orders', label: '订单数', color: 'green' },
                { value: 'suppliers', label: '供应商', color: 'purple' },
                { value: 'products', label: '产品数', color: 'orange' },
              ].map((m) => (
                <button
                  key={m.value}
                  onClick={() => setSelectedMetric(m.value as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedMetric === m.value
                      ? `bg-${m.color}-100 text-${m.color}-700`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke="#3B82F6"
                  strokeWidth={3}
                  fill="url(#colorSales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 分类销售占比 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold mb-4">分类销售占比</h2>
          <div className="h-64 flex items-center justify-center mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={categorySales}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categorySales.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `¥${value.toLocaleString()}`}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                  }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {categorySales.map((category) => (
              <div key={category.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-gray-700">{category.name}</span>
                </div>
                <span className="font-medium text-gray-900">
                  ¥{(category.value / 1000).toFixed(0)}K
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 供应链健康度 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">供应链健康度</h2>
            <p className="text-sm text-gray-600">AI智能评估，实时监控</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {healthMetrics.map((metric, index) => {
            const status = getHealthStatus(metric.status);
            const percentage = (metric.value / 100) * 100;
            
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className={`p-4 rounded-xl border-2 ${status.bgColor} border-${status.color.replace('bg-', '')} hover:shadow-md transition-shadow`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${status.textColor}`}>{metric.value}%</span>
                    {metric.value >= metric.target ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-yellow-500" />
                    )}
                  </div>
                </div>
                <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className={`absolute left-0 top-0 h-full ${status.color} rounded-full`}
                  />
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  目标: {metric.target}%
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* 底部数据区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 顶级供应商排名 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">顶级供应商排名</h2>
              <p className="text-sm text-gray-600">按销售额排序</p>
            </div>
          </div>
          <div className="space-y-4">
            {topSuppliers.map((supplier, index) => (
              <div
                key={supplier.name}
                className="flex items-center gap-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-white ${
                  index === 0 ? 'bg-yellow-500' :
                  index === 1 ? 'bg-gray-400' :
                  index === 2 ? 'bg-orange-600' :
                  'bg-gray-300'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{supplier.name}</h3>
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-gray-500">⭐</span>
                      <span className="font-semibold text-gray-900">{supplier.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-600">
                        销售: <span className="font-semibold text-gray-900">¥{(supplier.sales / 1000).toFixed(0)}K</span>
                      </span>
                      <span className="text-gray-600">
                        订单: <span className="font-semibold text-gray-900">{supplier.orders}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <ArrowUpRight className="w-4 h-4" />
                      <span className="font-medium">{supplier.growth}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 产品模式分布 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">产品模式分布</h2>
              <p className="text-sm text-gray-600">各类型产品数量</p>
            </div>
          </div>
          <div className="space-y-3">
            {productModeData.map((mode, index) => (
              <div key={mode.mode} className="group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{mode.mode}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{mode.count}个</span>
                    <span className="text-sm font-semibold text-gray-900">{mode.percentage}%</span>
                  </div>
                </div>
                <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${mode.percentage}%` }}
                    transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                    className={`absolute left-0 top-0 h-full rounded-full ${
                      index === 0 ? 'bg-gray-500' :
                      index === 1 ? 'bg-blue-500' :
                      index === 2 ? 'bg-purple-500' :
                      index === 3 ? 'bg-indigo-500' :
                      index === 4 ? 'bg-orange-500' :
                      'bg-green-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
