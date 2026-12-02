import { TrendingUp, TrendingDown, Users, Package, ShoppingCart, DollarSign, GitBranch, Sparkles, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function Dashboard() {
  const stats = [
    {
      title: '总经销商数',
      value: '248',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: '本月订单',
      value: '1,429',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: '产品种类',
      value: '89',
      change: '+3',
      trend: 'up',
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: '本月销售额',
      value: '¥2.4M',
      change: '-2.3%',
      trend: 'down',
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const recentOrders = [
    { id: 'ORD-001', dealer: '华东区渠道商A', amount: '¥45,600', status: '已发货', date: '2025-11-10' },
    { id: 'ORD-002', dealer: '华北区渠道商B', amount: '¥32,800', status: '处理中', date: '2025-11-11' },
    { id: 'ORD-003', dealer: '华南区渠道商C', amount: '¥58,200', status: '已完成', date: '2025-11-09' },
    { id: 'ORD-004', dealer: '西南区渠道商D', amount: '¥28,500', status: '待审核', date: '2025-11-12' },
  ];

  const topDealers = [
    { name: '华东区渠道商A', sales: '¥328,000', orders: 45, growth: '+15%' },
    { name: '华北区渠道商B', sales: '¥298,000', orders: 38, growth: '+12%' },
    { name: '华南区渠道商C', sales: '¥256,000', orders: 32, growth: '+8%' },
    { name: '西南区渠道商D', sales: '¥198,000', orders: 28, growth: '+5%' },
  ];

  return (
    <div className="space-y-6 p-8">
      <div>
        <h2>数据概览</h2>
        <p className="text-gray-600 mt-1">实时业务指标统计</p>
      </div>

      {/* 渠道商系统管理快捷入口 - 新增 */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 text-white rounded-[2px]">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <GitBranch className="w-6 h-6" />
                <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">NEW</span>
              </div>
              <h3 className="text-2xl mb-2">渠道商系统管理中心</h3>
              <p className="text-white/90 mb-4">
                AI驱动的多层级SAAS生态系统，智能审核、系统配置、关系管理一站式解决方案
              </p>
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm">AI智能评分</span>
                </div>
                <div className="flex items-center gap-2">
                  <GitBranch className="w-4 h-4" />
                  <span className="text-sm">可视化关系图</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">三级分润体系</span>
                </div>
              </div>
            </div>
            <div className="ml-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center min-w-[120px]">
                <p className="text-3xl mb-1">23</p>
                <p className="text-sm text-white/80">待审核申请</p>
                <div className="mt-2 text-xs text-white/70">AI已评分</div>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <a
              href="#agent-system"
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('navigate', { detail: 'agent-system' }));
              }}
              className="px-6 py-3 bg-white text-[rgb(0,0,0)] rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2 font-bold"
            >
              进入管理中心
              <ArrowRight className="w-4 h-4" />
            </a>
            <button className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors bg-[rgba(255,255,255,0.1)]">
              查看演示
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">{stat.title}</p>
                    <h3 className="mt-2">{stat.value}</h3>
                    <div className="flex items-center gap-1 mt-2">
                      {stat.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      )}
                      <span
                        className={`text-sm ${
                          stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>最近订单</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="text-gray-900">{order.id}</p>
                    <p className="text-sm text-gray-600">{order.dealer}</p>
                    <p className="text-xs text-gray-500 mt-1">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900">{order.amount}</p>
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded mt-1 ${
                        order.status === '已完成'
                          ? 'bg-green-100 text-green-700'
                          : order.status === '已发货'
                          ? 'bg-blue-100 text-blue-700'
                          : order.status === '处理中'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>优秀经销商</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDealers.map((dealer, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 truncate">{dealer.name}</p>
                    <p className="text-sm text-gray-600">{dealer.orders} 个订单</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900">{dealer.sales}</p>
                    <p className="text-sm text-green-600">{dealer.growth}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}