import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Package, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

export function MiniOrders() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeStatus, setActiveStatus] = useState('all');

  const statusTabs = [
    { id: 'all', label: '全部', count: 156 },
    { id: 'pending', label: '待处理', count: 23 },
    { id: 'processing', label: '处理中', count: 45 },
    { id: 'completed', label: '已完成', count: 88 },
  ];

  const orders = [
    {
      id: 'ORD-2024-001',
      customer: '李女士',
      product: '30天短视频运营课程',
      price: '¥399',
      commission: '¥199.50',
      status: 'pending',
      statusText: '待处理',
      time: '2分钟前',
      urgent: true,
    },
    {
      id: 'ORD-2024-002',
      customer: '张先生',
      product: '深海鱼油软胶囊',
      price: '¥299',
      commission: '¥104.65',
      status: 'processing',
      statusText: '处理中',
      time: '1小时前',
      urgent: false,
    },
    {
      id: 'ORD-2024-003',
      customer: '王女士',
      product: '居家收纳神器',
      price: '¥39.9',
      commission: '¥15.96',
      status: 'completed',
      statusText: '已完成',
      time: '昨天',
      urgent: false,
    },
    {
      id: 'ORD-2024-004',
      customer: '赵先生',
      product: 'Python编程入门课',
      price: '¥299',
      commission: '¥149.50',
      status: 'pending',
      statusText: '待处理',
      time: '5分钟前',
      urgent: true,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-orange-600" />;
      case 'processing':
        return <Package className="w-4 h-4 text-blue-600" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      default:
        return <XCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-orange-100 text-orange-700';
      case 'processing':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      (activeStatus === 'all' || order.status === activeStatus) &&
      (order.customer.includes(searchTerm) ||
        order.product.includes(searchTerm) ||
        order.id.includes(searchTerm))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部栏 */}
      <div className="bg-white px-4 py-3 pt-safe sticky top-0 z-10 border-b">
        <h2 className="text-lg mb-3">订单管理</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="搜索订单号、客户、商品..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>
      </div>

      {/* 数据统计 */}
      <div className="px-4 py-3">
        <div className="grid grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-3 text-center">
              <p className="text-xs text-gray-600 mb-1">今日订单</p>
              <p className="text-xl text-blue-600">23</p>
              <p className="text-xs text-green-600 mt-1">+12.5%</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <p className="text-xs text-gray-600 mb-1">今日佣金</p>
              <p className="text-xl text-green-600">¥856</p>
              <p className="text-xs text-green-600 mt-1">+18.2%</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <p className="text-xs text-gray-600 mb-1">转化率</p>
              <p className="text-xl text-purple-600">68%</p>
              <p className="text-xs text-green-600 mt-1">+3.2%</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 状态标签 */}
      <div className="px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {statusTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveStatus(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm ${
                activeStatus === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border'
              }`}
            >
              {tab.label}
              <span className={`ml-1 ${activeStatus === tab.id ? 'opacity-80' : 'text-gray-500'}`}>
                ({tab.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 订单列表 */}
      <div className="px-4 pb-4 space-y-3">
        {filteredOrders.map((order) => (
          <Card key={order.id} className={order.urgent ? 'border-orange-200 bg-orange-50' : ''}>
            <CardContent className="p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-gray-600">{order.id}</span>
                    {order.urgent && (
                      <Badge className="bg-red-500 text-white text-xs px-1.5 py-0">
                        紧急
                      </Badge>
                    )}
                  </div>
                  <h4 className="text-sm mb-1">{order.customer}</h4>
                </div>
                <Badge className={`text-xs ${getStatusColor(order.status)}`}>
                  <span className="flex items-center gap-1">
                    {getStatusIcon(order.status)}
                    {order.statusText}
                  </span>
                </Badge>
              </div>

              <div className="p-2 bg-gray-50 rounded mb-2">
                <p className="text-xs text-gray-700 mb-1">{order.product}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">订单金额: {order.price}</span>
                  <span className="text-green-600">佣金: {order.commission}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{order.time}</span>
                <div className="flex gap-2">
                  {order.status === 'pending' && (
                    <>
                      <Button size="sm" variant="outline" className="h-7 text-xs">
                        联系客户
                      </Button>
                      <Button size="sm" className="h-7 text-xs">
                        立即处理
                      </Button>
                    </>
                  )}
                  {order.status === 'processing' && (
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      查看详情
                    </Button>
                  )}
                  {order.status === 'completed' && (
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      再次推荐
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <Package className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-sm">暂无订单</p>
        </div>
      )}
    </div>
  );
}
