import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Users, Star, TrendingUp, Phone, MessageCircle, Gift } from 'lucide-react';

export function MiniCustomers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSegment, setActiveSegment] = useState('all');

  const segments = [
    { id: 'all', label: '全部', count: 1248, icon: '👥' },
    { id: 'vip', label: '高价值', count: 156, icon: '⭐' },
    { id: 'active', label: '活跃', count: 432, icon: '🔥' },
    { id: 'sleeping', label: '沉睡', count: 298, icon: '😴' },
  ];

  const customers = [
    {
      id: 1,
      name: '李女士',
      avatar: '👩',
      level: 'VIP',
      totalValue: '¥15,680',
      orders: 12,
      lastOrder: '2天前',
      tag: '高价值',
      aiSuggestion: '建议推荐新上线的高端课程',
      behavior: '最近浏览频繁',
    },
    {
      id: 2,
      name: '张先生',
      avatar: '👨',
      level: '黄金',
      totalValue: '¥8,560',
      orders: 8,
      lastOrder: '5天前',
      tag: '活跃',
      aiSuggestion: '可推送保健品组合优惠',
      behavior: '复购率高',
    },
    {
      id: 3,
      name: '王女士',
      avatar: '👩',
      level: '普通',
      totalValue: '¥2,380',
      orders: 3,
      lastOrder: '60天前',
      tag: '沉睡',
      aiSuggestion: '发送专属优惠唤醒',
      behavior: '长期未购买',
    },
    {
      id: 4,
      name: '赵先生',
      avatar: '👨',
      level: 'VIP',
      totalValue: '¥12,340',
      orders: 15,
      lastOrder: '1天前',
      tag: '高价值',
      aiSuggestion: '优先推送新品和限量版',
      behavior: '购买力强',
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'VIP':
        return 'bg-yellow-500 text-white';
      case '黄金':
        return 'bg-orange-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getTagColor = (tag: string) => {
    switch (tag) {
      case '高价值':
        return 'bg-green-100 text-green-700';
      case '活跃':
        return 'bg-blue-100 text-blue-700';
      case '沉睡':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredCustomers = customers.filter(
    (customer) =>
      (activeSegment === 'all' ||
        (activeSegment === 'vip' && customer.level === 'VIP') ||
        (activeSegment === 'active' && customer.tag === '活跃') ||
        (activeSegment === 'sleeping' && customer.tag === '沉睡')) &&
      customer.name.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部栏 */}
      <div className="bg-white px-4 py-3 pt-safe sticky top-0 z-10 border-b">
        <h2 className="text-lg mb-3">客户管理</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="搜索客户姓名..."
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
              <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600 mb-1">总客户数</p>
              <p className="text-lg">1,248</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <Star className="w-5 h-5 text-yellow-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600 mb-1">高价值客户</p>
              <p className="text-lg">156</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <TrendingUp className="w-5 h-5 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-gray-600 mb-1">本月新增</p>
              <p className="text-lg">45</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 客户分层 */}
      <div className="px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {segments.map((segment) => (
            <button
              key={segment.id}
              onClick={() => setActiveSegment(segment.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm ${
                activeSegment === segment.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border'
              }`}
            >
              <span className="mr-1">{segment.icon}</span>
              {segment.label}
              <span
                className={`ml-1 ${activeSegment === segment.id ? 'opacity-80' : 'text-gray-500'}`}
              >
                ({segment.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 客户列表 */}
      <div className="px-4 pb-4 space-y-3">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id}>
            <CardContent className="p-3">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                  {customer.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm">{customer.name}</h4>
                    <Badge className={`text-xs ${getLevelColor(customer.level)}`}>
                      {customer.level}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                    <span>累计消费: {customer.totalValue}</span>
                    <span>•</span>
                    <span>{customer.orders}笔订单</span>
                  </div>
                  <Badge className={`text-xs ${getTagColor(customer.tag)}`}>
                    {customer.tag}
                  </Badge>
                </div>
              </div>

              <div className="p-2 bg-purple-50 rounded-lg border border-purple-200 mb-3">
                <div className="flex items-start gap-2">
                  <span className="text-xs">💡</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-purple-900 mb-0.5">
                      <strong>AI建议：</strong>
                      {customer.aiSuggestion}
                    </p>
                    <p className="text-xs text-purple-700">
                      {customer.behavior} · 最后下单{customer.lastOrder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 h-8 text-xs">
                  <Phone className="w-3 h-3 mr-1" />
                  拨打电话
                </Button>
                <Button size="sm" variant="outline" className="flex-1 h-8 text-xs">
                  <MessageCircle className="w-3 h-3 mr-1" />
                  发消息
                </Button>
                <Button size="sm" className="flex-1 h-8 text-xs">
                  <Gift className="w-3 h-3 mr-1" />
                  推荐商品
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-sm">暂无客户数据</p>
        </div>
      )}
    </div>
  );
}
