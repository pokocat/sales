import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  TrendingUp, Users, Package, ShoppingCart, DollarSign,
  TrendingDown, AlertCircle, Award, Target, Activity
} from 'lucide-react';
import { DataCard } from './MiniDetailDrawer';

export default function MiniPlatformDashboard() {
  const [dateRange, setDateRange] = useState<'today' | '7d' | '30d'>('today');

  // 核心指标数据
  const dashboardData = {
    today: {
      gmv: 452800,
      orders: 1580,
      users: 3420,
      products: 8650,
      suppliers: 156,
      agents: 2340,
      avgOrderValue: 286,
      conversionRate: 12.5,
    },
    '7d': {
      gmv: 2856000,
      orders: 9850,
      users: 18200,
      products: 8650,
      suppliers: 156,
      agents: 2340,
      avgOrderValue: 290,
      conversionRate: 11.8,
    },
    '30d': {
      gmv: 11240000,
      orders: 38600,
      users: 52800,
      products: 8650,
      suppliers: 156,
      agents: 2340,
      avgOrderValue: 291,
      conversionRate: 10.9,
    },
  };

  const currentData = dashboardData[dateRange];

  // 实时数据
  const realtimeData = [
    { time: '刚刚', event: '新增订单', detail: '订单号 202604280156', amount: 299 },
    { time: '1分钟前', event: '新用户注册', detail: '来自深圳的供应商', amount: null },
    { time: '2分钟前', event: '商品上架', detail: '智能手环运动版', amount: null },
    { time: '3分钟前', event: '提现审核', detail: '供应商提现 ¥50,000', amount: 50000 },
    { time: '5分钟前', event: '新增订单', detail: '订单号 202604280155', amount: 458 },
  ];

  // Top商品
  const topProducts = [
    { id: 1, name: '智能温控保温杯', sales: 1280, revenue: 254720, rank: 1 },
    { id: 2, name: '无线蓝牙耳机', sales: 986, revenue: 294914, rank: 2 },
    { id: 3, name: '有机花茶礼盒', sales: 845, revenue: 133510, rank: 3 },
  ];

  // Top供应商
  const topSuppliers = [
    { id: 1, name: '深圳XX贸易', gmv: 1285600, orders: 4320, rank: 1 },
    { id: 2, name: '广州YY供应链', gmv: 892300, orders: 3180, rank: 2 },
    { id: 3, name: '北京ZZ电商', gmv: 458000, orders: 1580, rank: 3 },
  ];

  // 待处理任务
  const pendingTasks = [
    { id: 1, type: '商品审核', count: 23, priority: 'high', icon: <Package className="w-4 h-4" /> },
    { id: 2, type: '提现审核', count: 8, priority: 'high', icon: <DollarSign className="w-4 h-4" /> },
    { id: 3, type: '售后工单', count: 15, priority: 'medium', icon: <AlertCircle className="w-4 h-4" /> },
    { id: 4, type: '违规处理', count: 3, priority: 'high', icon: <AlertCircle className="w-4 h-4" /> },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-gray-800 rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-black text-white mb-1">运营看板</h1>
            <p className="text-[10px] text-white/70">实时监控平台核心指标</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#CCFF00]/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-[#CCFF00]" />
          </div>
        </div>

        {/* 日期切换 */}
        <div className="flex gap-2">
          {([
            { id: 'today', label: '今日' },
            { id: '7d', label: '近7天' },
            { id: '30d', label: '近30天' },
          ] as const).map((range) => (
            <button
              key={range.id}
              onClick={() => setDateRange(range.id)}
              className={`px-4 py-2 rounded-lg text-[11px] font-bold transition-colors ${
                dateRange === range.id
                  ? 'bg-[#CCFF00] text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {/* 核心指标 */}
          <div>
            <h3 className="text-[12px] font-bold text-black mb-3">核心指标</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-[10px] text-gray-500">GMV</span>
                </div>
                <p className="text-[18px] font-black text-black font-mono mb-1">
                  ¥{(currentData.gmv / 10000).toFixed(1)}万
                </p>
                <div className="flex items-center gap-1 text-[9px] text-green-600 font-bold">
                  <TrendingUp className="w-3 h-3" />
                  <span>+18.5%</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-[10px] text-gray-500">订单数</span>
                </div>
                <p className="text-[18px] font-black text-black font-mono mb-1">
                  {currentData.orders.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 text-[9px] text-green-600 font-bold">
                  <TrendingUp className="w-3 h-3" />
                  <span>+12.3%</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                    <Users className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-[10px] text-gray-500">活跃用户</span>
                </div>
                <p className="text-[18px] font-black text-black font-mono mb-1">
                  {currentData.users.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 text-[9px] text-green-600 font-bold">
                  <TrendingUp className="w-3 h-3" />
                  <span>+8.7%</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center">
                    <Target className="w-4 h-4 text-yellow-600" />
                  </div>
                  <span className="text-[10px] text-gray-500">转化率</span>
                </div>
                <p className="text-[18px] font-black text-black font-mono mb-1">
                  {currentData.conversionRate}%
                </p>
                <div className="flex items-center gap-1 text-[9px] text-red-600 font-bold">
                  <TrendingDown className="w-3 h-3" />
                  <span>-2.1%</span>
                </div>
              </div>
            </div>
          </div>

          {/* 待处理任务 */}
          <div>
            <h3 className="text-[12px] font-bold text-black mb-3">待处理任务</h3>
            <div className="grid grid-cols-2 gap-2">
              {pendingTasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => toast.info(`跳转到${task.type}`)}
                  className={`bg-white rounded-xl p-3 shadow-sm text-left hover:shadow-md transition-all ${
                    task.priority === 'high' ? 'border-2 border-red-200' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      task.priority === 'high' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {task.icon}
                    </div>
                    {task.priority === 'high' && (
                      <span className="px-1.5 py-0.5 bg-red-50 text-red-600 text-[8px] font-bold rounded">
                        紧急
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-600 mb-1">{task.type}</p>
                  <p className="text-[16px] font-black text-black font-mono">{task.count}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Top商品 */}
          <div>
            <h3 className="text-[12px] font-bold text-black mb-3">热销商品 TOP3</h3>
            <div className="space-y-2">
              {topProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-[14px] flex-shrink-0 ${
                      product.rank === 1 ? 'bg-yellow-400 text-white' :
                      product.rank === 2 ? 'bg-gray-300 text-white' :
                      'bg-orange-400 text-white'
                    }`}>
                      {product.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-black truncate mb-1">{product.name}</h4>
                      <div className="flex items-center gap-3 text-[9px] text-gray-500">
                        <span>销量: <span className="text-black font-bold">{product.sales}</span></span>
                        <span>营收: <span className="text-green-600 font-bold">¥{(product.revenue / 1000).toFixed(1)}k</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top供应商 */}
          <div>
            <h3 className="text-[12px] font-bold text-black mb-3">优秀供应商 TOP3</h3>
            <div className="space-y-2">
              {topSuppliers.map((supplier) => (
                <div key={supplier.id} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-[14px] flex-shrink-0 ${
                      supplier.rank === 1 ? 'bg-yellow-400 text-white' :
                      supplier.rank === 2 ? 'bg-gray-300 text-white' :
                      'bg-orange-400 text-white'
                    }`}>
                      {supplier.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-black truncate mb-1">{supplier.name}</h4>
                      <div className="flex items-center gap-3 text-[9px] text-gray-500">
                        <span>GMV: <span className="text-black font-bold">¥{(supplier.gmv / 1000).toFixed(1)}k</span></span>
                        <span>订单: <span className="text-black font-bold">{supplier.orders}</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 实时动态 */}
          <div>
            <h3 className="text-[12px] font-bold text-black mb-3">实时动态</h3>
            <div className="bg-white rounded-xl p-3 shadow-sm space-y-2">
              {realtimeData.map((item, index) => (
                <div key={index} className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] mt-1.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-bold text-black">{item.event}</span>
                      <span className="text-[8px] text-gray-400">{item.time}</span>
                    </div>
                    <p className="text-[9px] text-gray-600">{item.detail}</p>
                  </div>
                  {item.amount && (
                    <span className="text-[10px] font-bold text-green-600 whitespace-nowrap">
                      ¥{item.amount}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
