import { motion } from "motion/react";
import { useState } from "react";
import {
  TrendingUp,
  ArrowLeft,
  BarChart3,
  PieChart,
  Activity,
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  Globe,
  Zap,
  Target,
  Crown,
  Building2,
  Server,
  Store,
  ArrowUpRight,
  ArrowDownRight,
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

interface FullChainDataBoardProps {
  onBack?: () => void;
}

export function FullChainDataBoard({ onBack }: FullChainDataBoardProps) {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  // 全链路数据流
  const chainFlowData = [
    { stage: '供应商', count: 1247, gmv: 128500000, growth: 15.2 },
    { stage: '超级生态', count: 847, gmv: 112300000, growth: 14.8 },
    { stage: '生态级', count: 456, gmv: 98200000, growth: 13.5 },
    { stage: 'SAAS级', count: 234, gmv: 56700000, growth: 12.3 },
    { stage: '平台级', count: 892, gmv: 32800000, growth: 11.8 },
    { stage: '终端用户', count: 234567, gmv: 32800000, growth: 18.5 },
  ];

  // 月度GMV趋势
  const monthlyGMV = [
    { month: '7月', 超级生态: 92000000, 生态级: 78000000, SAAS级: 45000000, 平台级: 25000000 },
    { month: '8月', 超级生态: 98000000, 生态级: 83000000, SAAS级: 48000000, 平台级: 27000000 },
    { month: '9月', 超级生态: 105000000, 生态级: 89000000, SAAS级: 51000000, 平台级: 29000000 },
    { month: '10月', 超级生态: 110000000, 生态级: 94000000, SAAS级: 54000000, 平台级: 31000000 },
    { month: '11月', 超级生态: 115000000, 生态级: 97000000, SAAS级: 55000000, 平台级: 32000000 },
    { month: '12月', 超级生态: 112300000, 生态级: 98200000, SAAS级: 56700000, 平台级: 32800000 },
  ];

  // 分润数据
  const profitSharingData = [
    { name: '供应商利润', value: 45600000, color: '#10B981' },
    { name: '超级生态分润', value: 12300000, color: '#F59E0B' },
    { name: '生态级分润', value: 8900000, color: '#8B5CF6' },
    { name: 'SAAS级分润', value: 5600000, color: '#3B82F6' },
    { name: '平台级利润', value: 9800000, color: '#06B6D4' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-green-50 to-emerald-50 p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回供应链中心
        </button>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-teal-200 shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-green-500 flex items-center justify-center shadow-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                  全链路数据看板
                </h1>
                <p className="text-gray-600 mt-1">从供应商到终端 · 完整数据流转 · 实时追踪</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {['7d', '30d', '90d'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    timeRange === range
                      ? 'bg-gradient-to-r from-teal-500 to-green-500 text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {range === '7d' ? '7天' : range === '30d' ? '30天' : '90天'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 核心指标 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[
          { label: '全链GMV', value: '¥128.5M', change: '+15.2%', trend: 'up', color: 'green', icon: DollarSign },
          { label: '总节点数', value: '3,676', change: '+8.5%', trend: 'up', color: 'blue', icon: Globe },
          { label: '总订单量', value: '234.5K', change: '+12.3%', trend: 'up', color: 'purple', icon: ShoppingCart },
          { label: '活跃用户', value: '567.8K', change: '+18.5%', trend: 'up', color: 'orange', icon: Users },
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br from-${metric.color}-500 to-${metric.color}-600 rounded-xl p-6 text-white shadow-lg`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className="w-10 h-10 opacity-80" />
                <div className="text-right">
                  <p className="text-sm opacity-90">{metric.label}</p>
                  <p className="text-3xl font-bold">{metric.value}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm bg-white/20 px-2 py-1 rounded w-fit">
                {metric.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                <span>{metric.change}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 数据流转可视化 */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-lg p-8 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Activity className="w-6 h-6 text-teal-600" />
          全链路数据流转
        </h2>
        <div className="space-y-4">
          {chainFlowData.map((stage, index) => {
            const icons = [Globe, Crown, Building2, Server, Store, Users];
            const Icon = icons[index];
            const colors = ['blue', 'yellow', 'purple', 'blue', 'teal', 'green'];
            const color = colors[index];

            return (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-${color}-500 to-${color}-600 flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-gray-900">{stage.stage}</h3>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">节点: <span className="font-bold text-gray-900">{stage.count.toLocaleString()}</span></span>
                        <span className="text-sm text-gray-600">GMV: <span className="font-bold text-gray-900">¥{(stage.gmv / 1000000).toFixed(1)}M</span></span>
                        <span className={`flex items-center gap-1 text-sm font-semibold text-green-600`}>
                          <ArrowUpRight className="w-4 h-4" />
                          +{stage.growth}%
                        </span>
                      </div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(stage.gmv / 128500000) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className={`h-full bg-gradient-to-r from-${color}-500 to-${color}-600 rounded-full`}
                      />
                    </div>
                  </div>
                </div>
                {index < chainFlowData.length - 1 && (
                  <div className="ml-8 my-2">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-gray-300 to-gray-400" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* 月度GMV趋势 */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">月度GMV趋势</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyGMV}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="超级生态" stackId="1" stroke="#F59E0B" fill="#FCD34D" />
                <Area type="monotone" dataKey="生态级" stackId="1" stroke="#8B5CF6" fill="#C4B5FD" />
                <Area type="monotone" dataKey="SAAS级" stackId="1" stroke="#3B82F6" fill="#93C5FD" />
                <Area type="monotone" dataKey="平台级" stackId="1" stroke="#06B6D4" fill="#67E8F9" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 分润分布 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">分润分布</h2>
          <div className="h-64 flex items-center justify-center mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={profitSharingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {profitSharingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `¥${(value / 1000000).toFixed(1)}M`} />
              </RePieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {profitSharingData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="font-bold text-gray-900">¥{(item.value / 1000000).toFixed(1)}M</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI洞察 */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-xl p-6 text-white shadow-xl">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
            <Zap className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-3">🤖 AI智能洞察</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm opacity-90 mb-1">增长趋势</p>
                <p className="text-2xl font-bold">📈 稳步上升</p>
                <p className="text-xs opacity-75 mt-1">各层级GMV持续增长</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm opacity-90 mb-1">健康度评分</p>
                <p className="text-2xl font-bold">💚 95分</p>
                <p className="text-xs opacity-75 mt-1">供应链运转良好</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm opacity-90 mb-1">优化建议</p>
                <p className="text-2xl font-bold">🎯 3条</p>
                <p className="text-xs opacity-75 mt-1">点击查看AI建议</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
