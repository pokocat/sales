import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Zap,
  Star,
  Eye
} from 'lucide-react';

interface MiniDataAnalysisProps {
  onBack: () => void;
}

export function MiniDataAnalysis({ onBack }: MiniDataAnalysisProps) {
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month' | 'year'>('week');
  const [activeTab, setActiveTab] = useState<'overview' | 'sales' | 'products' | 'team'>('overview');

  // 核心指标
  const coreMetrics = [
    {
      label: '总销售额',
      value: '¥128,560',
      change: '+15.2%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'green'
    },
    {
      label: '订单数',
      value: '1,234',
      change: '+8.5%',
      trend: 'up' as const,
      icon: ShoppingCart,
      color: 'blue'
    },
    {
      label: '商品数',
      value: '256',
      change: '+12',
      trend: 'up' as const,
      icon: Package,
      color: 'purple'
    },
    {
      label: '客户数',
      value: '856',
      change: '+23.1%',
      trend: 'up' as const,
      icon: Users,
      color: 'orange'
    },
  ];

  // 销售趋势数据
  const salesTrendData = [
    { day: '周一', value: 12500 },
    { day: '周二', value: 15800 },
    { day: '周三', value: 18200 },
    { day: '周四', value: 16900 },
    { day: '周五', value: 21300 },
    { day: '周六', value: 24500 },
    { day: '周日', value: 19360 },
  ];

  const maxValue = Math.max(...salesTrendData.map(d => d.value));

  // 热销商品
  const topProducts = [
    {
      id: 1,
      name: '玻尿酸精华液',
      sales: 328,
      revenue: '¥52,480',
      trend: '+15%',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: '胶原蛋白肽粉',
      sales: 256,
      revenue: '¥38,400',
      trend: '+22%',
      image: 'https://images.unsplash.com/photo-1556228852-80980e0e6308?w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: '维生素C片剂',
      sales: 189,
      revenue: '¥28,350',
      trend: '+8%',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop'
    },
  ];

  // 团队业绩
  const teamPerformance = [
    { name: '李明', sales: '¥45,600', orders: 156, rank: 1 },
    { name: '王芳', sales: '¥38,200', orders: 132, rank: 2 },
    { name: '张伟', sales: '¥32,800', orders: 118, rank: 3 },
    { name: '刘洋', sales: '¥28,500', orders: 102, rank: 4 },
  ];

  // 分类占比
  const categoryData = [
    { name: '美妆个护', percentage: 35, color: 'bg-blue-500' },
    { name: '保健品', percentage: 28, color: 'bg-purple-500' },
    { name: '在线课程', percentage: 20, color: 'bg-green-500' },
    { name: '其他', percentage: 17, color: 'bg-orange-500' },
  ];

  const renderOverview = () => (
    <div className="space-y-3">
      {/* 销售趋势图 */}
      <div className="bg-white rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">销售趋势</h3>
          <span className="text-xs text-gray-500">近7天</span>
        </div>
        <div className="flex items-end gap-2 h-40 mb-2">
          {salesTrendData.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-1">
              <div className="text-[10px] text-gray-600 mb-1">
                ¥{(item.value / 1000).toFixed(1)}k
              </div>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.value / maxValue) * 100}%` }}
                transition={{ delay: index * 0.1 }}
                className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t"
              />
              <span className="text-[10px] text-gray-500 mt-1">{item.day.slice(1)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 分类占比 */}
      <div className="bg-white rounded-xl p-4">
        <h3 className="font-semibold text-gray-900 mb-3">商品分类占比</h3>
        <div className="space-y-3">
          {categoryData.map((cat, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">{cat.name}</span>
                <span className="text-sm font-medium text-gray-900">{cat.percentage}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.percentage}%` }}
                  transition={{ delay: index * 0.1 }}
                  className={`h-full ${cat.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 关键指标 */}
      <div className="bg-white rounded-xl p-4">
        <h3 className="font-semibold text-gray-900 mb-3">关键指标</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-gray-600">转化率</span>
            </div>
            <div className="text-xl font-semibold text-gray-900">18.5%</div>
            <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" />
              +2.3%
            </div>
          </div>
          <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <DollarSign className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-gray-600">客单价</span>
            </div>
            <div className="text-xl font-semibold text-gray-900">¥185</div>
            <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" />
              +12%
            </div>
          </div>
          <div className="p-3 bg-gradient-to-br from-green-50 to-teal-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-green-600" />
              <span className="text-xs text-gray-600">复购率</span>
            </div>
            <div className="text-xl font-semibold text-gray-900">35.2%</div>
            <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" />
              +5.1%
            </div>
          </div>
          <div className="p-3 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-4 h-4 text-orange-600" />
              <span className="text-xs text-gray-600">好评率</span>
            </div>
            <div className="text-xl font-semibold text-gray-900">98.5%</div>
            <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" />
              +1.2%
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSales = () => (
    <div className="space-y-3">
      <div className="bg-white rounded-xl p-4">
        <h3 className="font-semibold text-gray-900 mb-3">销售详情</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">今日销售额</span>
            <span className="text-lg font-semibold text-green-600">¥24,580</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">本周销售额</span>
            <span className="text-lg font-semibold text-blue-600">¥128,560</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">本月销售额</span>
            <span className="text-lg font-semibold text-purple-600">¥456,280</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600">年度销售额</span>
            <span className="text-lg font-semibold text-orange-600">¥3,256,800</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-3">
      <div className="bg-white rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">热销商品 TOP3</h3>
          <button className="text-xs text-blue-600">查看全部</button>
        </div>
        <div className="space-y-3">
          {topProducts.map((product, index) => (
            <div key={product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="absolute -top-1 -left-1 w-5 h-5 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-[10px] font-semibold">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate mb-1">
                  {product.name}
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gray-600">销量 {product.sales}</span>
                  <span className="text-green-600 font-medium">{product.revenue}</span>
                  <span className="text-blue-600 flex items-center gap-0.5">
                    <ArrowUpRight className="w-3 h-3" />
                    {product.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTeam = () => (
    <div className="space-y-3">
      <div className="bg-white rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">团队业绩排行</h3>
          <button className="text-xs text-blue-600">本周</button>
        </div>
        <div className="space-y-2">
          {teamPerformance.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' :
                index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                index === 2 ? 'bg-gradient-to-br from-orange-300 to-orange-400 text-white' :
                'bg-gray-200 text-gray-600'
              }`}>
                {member.rank}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 mb-0.5">{member.name}</div>
                <div className="text-xs text-gray-500">订单 {member.orders}</div>
              </div>
              <div className="text-right">
                <div className="text-base font-semibold text-green-600">{member.sales}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-white/20 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">数据分析</h1>
          <button className="p-2 hover:bg-white/20 rounded-lg">
            <Download className="w-5 h-5" />
          </button>
        </div>

        {/* 时间范围选择 */}
        <div className="flex gap-2">
          {[
            { id: 'today' as const, label: '今日' },
            { id: 'week' as const, label: '本周' },
            { id: 'month' as const, label: '本月' },
            { id: 'year' as const, label: '今年' },
          ].map(range => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`flex-1 py-1.5 rounded-lg text-sm transition-all ${
                timeRange === range.id
                  ? 'bg-white/20 backdrop-blur-sm font-medium'
                  : 'bg-white/10 hover:bg-white/15'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* 核心指标卡片 */}
      <div className="bg-white px-4 py-3">
        <div className="grid grid-cols-2 gap-3">
          {coreMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="p-3 bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg bg-${metric.color}-100 flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 text-${metric.color}-600`} />
                  </div>
                  <div className={`text-xs flex items-center gap-0.5 ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.trend === 'up' ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {metric.change}
                  </div>
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-0.5">{metric.value}</div>
                <div className="text-xs text-gray-500">{metric.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 标签页 */}
      <div className="bg-white px-4 py-2 border-t border-b border-gray-200">
        <div className="flex gap-2">
          {[
            { id: 'overview' as const, label: '概览' },
            { id: 'sales' as const, label: '销售' },
            { id: 'products' as const, label: '商品' },
            { id: 'team' as const, label: '团队' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 rounded-lg text-sm transition-colors ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'sales' && renderSales()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'team' && renderTeam()}
      </div>
    </div>
  );
}
