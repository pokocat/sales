import { useState } from 'react';
import { motion } from 'motion/react';
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Download,
  Building2,
  Package,
  ShoppingCart,
  Award,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle,
  Wallet
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function CommissionDashboard() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');

  // 模拟佣金数据
  const monthlyTrend = [
    { month: '7月', commission: 12500, orders: 45, suppliers: 3 },
    { month: '8月', commission: 15800, orders: 52, suppliers: 3 },
    { month: '9月', commission: 18600, orders: 63, suppliers: 4 },
    { month: '10月', commission: 22400, orders: 71, suppliers: 4 },
    { month: '11月', commission: 28900, orders: 85, suppliers: 5 },
    { month: '12月', commission: 36500, orders: 98, suppliers: 5 }
  ];

  // 供应商佣金占比
  const supplierCommission = [
    { name: '深圳智温科技', value: 15860, percentage: 35, color: '#3b82f6' },
    { name: '广州时尚生活', value: 12300, percentage: 27, color: '#8b5cf6' },
    { name: '杭州品质电器', value: 10200, percentage: 23, color: '#ec4899' },
    { name: '东莞创新科技', value: 6800, percentage: 15, color: '#10b981' }
  ];

  // 近期佣金明细
  const recentCommissions = [
    {
      id: 'COM-001',
      date: '2024-12-10',
      supplier: '深圳智温科技',
      orderId: 'ORD-12345',
      orderAmount: 8500,
      commissionRate: 10,
      commission: 850,
      status: 'settled'
    },
    {
      id: 'COM-002',
      date: '2024-12-09',
      supplier: '广州时尚生活',
      orderId: 'ORD-12344',
      orderAmount: 12000,
      commissionRate: 10,
      commission: 1200,
      status: 'settled'
    },
    {
      id: 'COM-003',
      date: '2024-12-08',
      supplier: '杭州品质电器',
      orderId: 'ORD-12343',
      orderAmount: 6800,
      commissionRate: 10,
      commission: 680,
      status: 'pending'
    },
    {
      id: 'COM-004',
      date: '2024-12-07',
      supplier: '深圳智温科技',
      orderId: 'ORD-12342',
      orderAmount: 15600,
      commissionRate: 10,
      commission: 1560,
      status: 'settled'
    },
    {
      id: 'COM-005',
      date: '2024-12-06',
      supplier: '东莞创新科技',
      orderId: 'ORD-12341',
      orderAmount: 9200,
      commissionRate: 10,
      commission: 920,
      status: 'settled'
    }
  ];

  // 统计数据
  const stats = {
    totalCommission: 45360,
    monthCommission: 36500,
    pendingCommission: 2340,
    settledCommission: 43020,
    growthRate: 26.3,
    totalOrders: 98,
    avgCommission: 463
  };

  return (
    <div className="space-y-6">
      {/* 头部统计卡片 */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1 text-sm bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
              <ArrowUp className="w-3 h-3" />
              <span>+{stats.growthRate}%</span>
            </div>
          </div>
          <p className="text-sm text-white/80 mb-1">累计佣金</p>
          <p className="text-3xl font-bold">¥{(stats.totalCommission / 10000).toFixed(1)}万</p>
          <p className="text-xs text-white/70 mt-2">相比上月增长 {stats.growthRate}%</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <Clock className="w-5 h-5 text-white/70" />
          </div>
          <p className="text-sm text-white/80 mb-1">本月佣金</p>
          <p className="text-3xl font-bold">¥{(stats.monthCommission / 10000).toFixed(1)}万</p>
          <p className="text-xs text-white/70 mt-2">12月1日-12月15日</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 text-white/70" />
          </div>
          <p className="text-sm text-white/80 mb-1">订单数量</p>
          <p className="text-3xl font-bold">{stats.totalOrders}</p>
          <p className="text-xs text-white/70 mt-2">平均佣金 ¥{stats.avgCommission}</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
            <Award className="w-5 h-5 text-white/70" />
          </div>
          <p className="text-sm text-white/80 mb-1">待结算</p>
          <p className="text-3xl font-bold">¥{stats.pendingCommission.toLocaleString()}</p>
          <p className="text-xs text-white/70 mt-2">预计12月20日到账</p>
        </motion.div>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-2 gap-6">
        {/* 佣金趋势 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                佣金趋势
              </h3>
              <p className="text-sm text-gray-600 mt-1">近6个月佣金收入变化</p>
            </div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">近7天</option>
              <option value="month">近30天</option>
              <option value="quarter">近3个月</option>
              <option value="year">近一年</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  fontSize: '12px'
                }} 
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line 
                type="monotone" 
                dataKey="commission" 
                stroke="#3b82f6" 
                strokeWidth={3}
                name="佣金（元）" 
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 供应商佣金占比 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-purple-600" />
              供应商佣金占比
            </h3>
            <p className="text-sm text-gray-600 mt-1">不同供应商贡献的佣金比例</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={supplierCommission}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {supplierCommission.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {supplierCommission.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-700 truncate text-xs">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900 text-xs">¥{item.value.toLocaleString()}</span>
                    <span className="text-gray-500 text-xs">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 近期佣金明细 */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-green-600" />
                近期佣金明细
              </h3>
              <p className="text-sm text-gray-600 mt-1">查看详细的佣金来源和结算状态</p>
            </div>
            <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium flex items-center gap-2">
              <Download className="w-4 h-4" />
              导出明细
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  日期
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  供应商
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  订单号
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  订单金额
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  佣金比例
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  佣金金额
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  状态
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentCommissions.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.supplier}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {item.orderId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ¥{item.orderAmount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {item.commissionRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                    ¥{item.commission.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.status === 'settled' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-300">
                        <CheckCircle className="w-3 h-3" />
                        已结算
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-300">
                        <Clock className="w-3 h-3" />
                        待结算
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 结算说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">佣金结算规则</h4>
            <div className="grid grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <p className="font-medium mb-1">结算周期</p>
                <p className="text-blue-700">每月5号统一结算上月佣金</p>
              </div>
              <div>
                <p className="font-medium mb-1">结算方式</p>
                <p className="text-blue-700">自动打款至绑定银行卡</p>
              </div>
              <div>
                <p className="font-medium mb-1">佣金比例</p>
                <p className="text-blue-700">订单金额的 10%（二级业务员12%）</p>
              </div>
              <div>
                <p className="font-medium mb-1">有效期限</p>
                <p className="text-blue-700">供应商合作期间持续有效</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
