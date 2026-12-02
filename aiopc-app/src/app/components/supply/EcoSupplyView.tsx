import { motion } from "motion/react";
import { useState } from "react";
import {
  Building2,
  Server,
  TrendingUp,
  ShoppingCart,
  DollarSign,
  Package,
  Users,
  BarChart3,
  Zap,
  ArrowLeft,
  ChevronRight,
  Star,
  Activity,
  Target,
  Settings,
  Eye,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface EcoSupplyViewProps {
  onBack?: () => void;
}

export function EcoSupplyView({ onBack }: EcoSupplyViewProps) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'saas' | 'suppliers'>('overview');

  // 下级SAAS系统
  const saasSystemsData = [
    { id: '001', name: 'SAAS-001号店', platforms: 67, gmv: 8600000, orders: 12300, growth: 25.3, status: 'excellent' },
    { id: '008', name: 'SAAS-008号店', platforms: 58, gmv: 7200000, orders: 10800, growth: 21.8, status: 'excellent' },
    { id: '015', name: 'SAAS-015号店', platforms: 52, gmv: 6800000, orders: 9500, growth: 19.5, status: 'good' },
    { id: '023', name: 'SAAS-023号店', platforms: 45, gmv: 5400000, orders: 7800, growth: 28.7, status: 'good' },
    { id: '032', name: 'SAAS-032号店', platforms: 38, gmv: 4800000, orders: 6900, growth: 15.2, status: 'normal' },
  ];

  // 生态供应商
  const ecoSuppliers = [
    { name: '深圳优品供应链', products: 156, rating: 4.9, gmv: 8500000, category: '美妆个护' },
    { name: '广州美妆集团', products: 128, rating: 4.8, gmv: 7200000, category: '美妆个护' },
    { name: '北京数码科技', products: 98, rating: 4.7, gmv: 6800000, category: '数码3C' },
    { name: '杭州服饰有限公司', products: 245, rating: 4.8, gmv: 5900000, category: '服装鞋包' },
  ];

  // GMV趋势
  const gmvTrend = [
    { month: '7月', gmv: 25000000 },
    { month: '8月', gmv: 27500000 },
    { month: '9月', gmv: 29200000 },
    { month: '10月', gmv: 30800000 },
    { month: '11月', gmv: 31500000 },
    { month: '12月', gmv: 32800000 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回多身份视图
        </button>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-purple-200 shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  生态管理员控制台
                </h1>
                <p className="text-gray-600 mt-1">管理您的生态供应链 · 对接多个SAAS系统</p>
              </div>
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
            <TrendingUp className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">生态GMV</p>
              <p className="text-3xl font-bold">¥32.8M</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm bg-white/20 px-2 py-1 rounded w-fit">
            <TrendingUp className="w-3 h-3" />
            <span>+18.5%</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Server className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">SAAS系统</p>
              <p className="text-3xl font-bold">23</p>
            </div>
          </div>
          <p className="text-sm opacity-80">下级系统数</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <ShoppingCart className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">生态订单</p>
              <p className="text-3xl font-bold">45.2K</p>
            </div>
          </div>
          <p className="text-sm opacity-80">本生态订单</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Building2 className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-sm opacity-90">合作供应商</p>
              <p className="text-3xl font-bold">156</p>
            </div>
          </div>
          <p className="text-sm opacity-80">本生态供应商</p>
        </motion.div>
      </div>

      {/* 标签页 */}
      <div className="flex gap-2 mb-6">
        {[
          { value: 'overview', label: '数据概览', icon: BarChart3 },
          { value: 'saas', label: 'SAAS系统', icon: Server },
          { value: 'suppliers', label: '供应商管理', icon: Building2 },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.value}
              onClick={() => setSelectedTab(tab.value as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedTab === tab.value
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-white border border-gray-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 内容区域 */}
      {selectedTab === 'overview' && (
        <div className="space-y-6">
          {/* GMV趋势图 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">生态GMV趋势</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gmvTrend}>
                  <defs>
                    <linearGradient id="ecoGmv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip />
                  <Area type="monotone" dataKey="gmv" stroke="#A855F7" strokeWidth={3} fill="url(#ecoGmv)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'saas' && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">下级SAAS系统</h2>
            <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all">
              添加SAAS系统
            </button>
          </div>
          <div className="space-y-4">
            {saasSystemsData.map((saas, index) => (
              <motion.div
                key={saas.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl border-2 hover:border-purple-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                    <Server className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{saas.name}</h3>
                    <p className="text-sm text-gray-600">{saas.platforms} 个平台</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">GMV</p>
                    <p className="font-semibold">¥{(saas.gmv / 1000000).toFixed(1)}M</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">订单数</p>
                    <p className="font-semibold">{(saas.orders / 1000).toFixed(1)}K</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">增长率</p>
                    <p className="font-semibold text-green-600">+{saas.growth}%</p>
                  </div>
                  <button className="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors">
                    查看详情
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {selectedTab === 'suppliers' && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">生态供应商</h2>
            <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all">
              添加供应商
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ecoSuppliers.map((supplier, index) => (
              <motion.div
                key={supplier.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-5 rounded-xl border-2 hover:border-purple-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
                    <p className="text-sm text-gray-600">{supplier.category}</p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-yellow-500" />
                    <span className="font-semibold">{supplier.rating}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <p className="text-xs text-gray-500">产品数</p>
                    <p className="font-semibold">{supplier.products}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <p className="text-xs text-gray-500">GMV</p>
                    <p className="font-semibold">¥{(supplier.gmv / 1000000).toFixed(1)}M</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
