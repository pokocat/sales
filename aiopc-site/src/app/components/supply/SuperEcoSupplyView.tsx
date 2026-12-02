import { motion } from "motion/react";
import { useState } from "react";
import {
  Crown,
  Network,
  TrendingUp,
  Building2,
  ShoppingCart,
  DollarSign,
  Globe,
  Users,
  Package,
  BarChart3,
  Target,
  Zap,
  Award,
  Settings,
  ArrowLeft,
  Eye,
  ChevronRight,
  Activity,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface SuperEcoSupplyViewProps {
  onBack?: () => void;
}

export function SuperEcoSupplyView({ onBack }: SuperEcoSupplyViewProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  // 生态节点数据
  const ecoNodes = [
    { id: '1', name: '华东生态', type: '区域生态', gmv: 45800000, growth: 18.5, saasCount: 156, status: 'excellent' },
    { id: '2', name: '华南生态', type: '区域生态', gmv: 38200000, growth: 15.2, saasCount: 128, status: 'excellent' },
    { id: '3', name: '华北生态', type: '区域生态', gmv: 28900000, growth: 12.8, saasCount: 98, status: 'good' },
    { id: '4', name: '西南生态', type: '区域生态', gmv: 15600000, growth: 22.3, saasCount: 67, status: 'good' },
  ];

  // 全生态供应商分布
  const supplierDistribution = [
    { region: '国内', count: 847, percentage: 68 },
    { region: '日韩', count: 186, percentage: 15 },
    { region: '欧美', count: 124, percentage: 10 },
    { region: '东南亚', count: 90, percentage: 7 },
  ];

  // 全生态GMV趋势
  const gmvTrend = [
    { month: '7月', gmv: 92000000, orders: 145000 },
    { month: '8月', gmv: 98000000, orders: 156000 },
    { month: '9月', gmv: 105000000, orders: 168000 },
    { month: '10月', gmv: 112000000, orders: 178000 },
    { month: '11月', gmv: 120000000, orders: 192000 },
    { month: '12月', gmv: 128500000, orders: 234500 },
  ];

  // 顶级SAAS系统
  const topSaasSystems = [
    { name: '华东SAAS-001', gmv: 8600000, platforms: 67, growth: 25.3 },
    { name: '华南SAAS-008', gmv: 7200000, platforms: 58, growth: 21.8 },
    { name: '华北SAAS-015', gmv: 6800000, platforms: 52, growth: 19.5 },
    { name: '西南SAAS-023', gmv: 5400000, platforms: 45, growth: 28.7 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回多身份视图
        </button>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-yellow-200 shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  超级生态主控制台
                </h1>
                <p className="text-gray-600 mt-1">掌控整个生态系统 · 全局数据洞察 · 智能决策支持</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {['7d', '30d', '90d'].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPeriod === period
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {period === '7d' ? '7天' : period === '30d' ? '30天' : '90天'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 核心指标 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-12 h-12 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">生态总GMV</p>
              <p className="text-3xl font-bold">¥128.5M</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded">
              <TrendingUp className="w-3 h-3" />
              <span>+15.2%</span>
            </div>
            <span className="opacity-80">环比上月</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Network className="w-12 h-12 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">生态节点</p>
              <p className="text-3xl font-bold">847</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="opacity-80">下级生态+SAAS</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <ShoppingCart className="w-12 h-12 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">全生态订单</p>
              <p className="text-3xl font-bold">234.5K</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded">
              <TrendingUp className="w-3 h-3" />
              <span>+12.8%</span>
            </div>
            <span className="opacity-80">环比上月</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Building2 className="w-12 h-12 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">全球供应商</p>
              <p className="text-3xl font-bold">1,247</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="opacity-80">覆盖全球</span>
          </div>
        </motion.div>
      </div>

      {/* 主要图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* GMV趋势 */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-yellow-600" />
            全生态GMV趋势
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={gmvTrend}>
                <defs>
                  <linearGradient id="gmvGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="gmv"
                  stroke="#F59E0B"
                  strokeWidth={3}
                  fill="url(#gmvGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 供应商分布 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-6 h-6 text-blue-600" />
            供应商分布
          </h2>
          <div className="space-y-4">
            {supplierDistribution.map((item, index) => (
              <div key={item.region}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.region}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{item.count}</span>
                    <span className="text-sm font-semibold text-gray-900">{item.percentage}%</span>
                  </div>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full rounded-full ${
                      index === 0 ? 'bg-blue-500' :
                      index === 1 ? 'bg-purple-500' :
                      index === 2 ? 'bg-orange-500' :
                      'bg-green-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 生态节点列表 */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Network className="w-6 h-6 text-purple-600" />
          生态节点管理
        </h2>
        <div className="space-y-4">
          {ecoNodes.map((node, index) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-200 hover:border-yellow-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${
                  node.status === 'excellent' ? 'bg-green-100' : 'bg-blue-100'
                } flex items-center justify-center`}>
                  <Network className={`w-6 h-6 ${
                    node.status === 'excellent' ? 'text-green-600' : 'text-blue-600'
                  }`} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{node.name}</h3>
                  <p className="text-sm text-gray-600">{node.type}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm text-gray-600">GMV</p>
                  <p className="font-semibold text-gray-900">¥{(node.gmv / 1000000).toFixed(1)}M</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">SAAS数</p>
                  <p className="font-semibold text-gray-900">{node.saasCount}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">增长率</p>
                  <p className="font-semibold text-green-600">+{node.growth}%</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-all">
                  查看详情
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 顶级SAAS系统 */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-orange-600" />
          顶级SAAS系统排名
        </h2>
        <div className="space-y-3">
          {topSaasSystems.map((saas, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border hover:border-orange-300 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                  index === 0 ? 'bg-yellow-500' :
                  index === 1 ? 'bg-gray-400' :
                  index === 2 ? 'bg-orange-600' :
                  'bg-gray-300'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{saas.name}</h3>
                  <p className="text-sm text-gray-600">{saas.platforms} 个平台</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm text-gray-600">GMV</p>
                  <p className="font-semibold text-gray-900">¥{(saas.gmv / 1000000).toFixed(1)}M</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">增长率</p>
                  <p className="font-semibold text-green-600">+{saas.growth}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
