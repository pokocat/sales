import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Search, 
  Filter, 
  Download,
  ExternalLink,
  GitBranch
} from 'lucide-react';

export function CrossSystemOrders() {
  const [searchTerm, setSearchTerm] = useState('');

  const orders = [
    {
      id: 'ORD-20251112-001',
      sourceSystem: '母平台',
      sourceSystemId: 'root',
      targetSystem: '华东区经销平台',
      targetSystemId: 'SAAS-001',
      customer: '上海渠道商',
      amount: '¥45,600',
      products: 5,
      status: 'completed',
      date: '2025-11-12 10:30',
      path: '母平台 → SAAS-001',
    },
    {
      id: 'ORD-20251112-002',
      sourceSystem: '华东区经销平台',
      sourceSystemId: 'SAAS-001',
      targetSystem: '上海B2C商城',
      targetSystemId: 'PLATFORM-001',
      customer: '终端客户A',
      amount: '¥3,200',
      products: 2,
      status: 'shipped',
      date: '2025-11-12 14:20',
      path: '母平台 → SAAS-001 → PLATFORM-001',
    },
    {
      id: 'ORD-20251111-003',
      sourceSystem: '华北区分销系统',
      sourceSystemId: 'SAAS-002',
      targetSystem: '北京分站',
      targetSystemId: 'SAAS-003',
      customer: '北京二级渠道',
      amount: '¥28,900',
      products: 8,
      status: 'processing',
      date: '2025-11-11 16:45',
      path: '母平台 → SAAS-002 → SAAS-003',
    },
    {
      id: 'ORD-20251111-004',
      sourceSystem: '母平台',
      sourceSystemId: 'root',
      targetSystem: '华南区渠道商平台',
      targetSystemId: 'SAAS-004',
      customer: '华南区渠道商C',
      amount: '¥56,800',
      products: 12,
      status: 'completed',
      date: '2025-11-11 09:15',
      path: '母平台 → SAAS-004',
    },
  ];

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.sourceSystem.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.targetSystem.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-700">已完成</Badge>;
      case 'shipped':
        return <Badge className="bg-blue-100 text-blue-700">已发货</Badge>;
      case 'processing':
        return <Badge className="bg-yellow-100 text-yellow-700">处理中</Badge>;
      case 'pending':
        return <Badge className="bg-gray-100 text-gray-700">待处理</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>跨系统订单追踪</CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                追踪订单在各个系统间的流转情况，实时掌握订单动态
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline">
                <Filter className="w-3 h-3 mr-1" />
                筛选
              </Button>
              <Button size="sm" variant="outline">
                <Download className="w-3 h-3 mr-1" />
                导出
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="搜索订单号、客户或系统..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="p-4 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h4>{order.id}</h4>
                      {getStatusBadge(order.status)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <GitBranch className="w-4 h-4" />
                      <span className="font-mono text-xs bg-white px-2 py-1 rounded">
                        {order.path}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg">{order.amount}</p>
                    <p className="text-sm text-gray-600">{order.products} 个商品</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 bg-white rounded">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">来源系统</p>
                    <p className="text-sm">{order.sourceSystem}</p>
                    <p className="text-xs text-gray-500">{order.sourceSystemId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">目标系统</p>
                    <p className="text-sm">{order.targetSystem}</p>
                    <p className="text-xs text-gray-500">{order.targetSystemId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">客户</p>
                    <p className="text-sm">{order.customer}</p>
                    <p className="text-xs text-gray-500">{order.date}</p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 mt-3">
                  <Button size="sm" variant="outline">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    查看详情
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              未找到匹配的订单
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">跨系统订单总数</p>
            <h3 className="mt-2">4,567</h3>
            <p className="text-sm text-green-600 mt-1">+12.5% 本月</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">母平台→SAAS</p>
            <h3 className="mt-2">1,234</h3>
            <p className="text-sm text-gray-600 mt-1">27%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">SAAS→平台</p>
            <h3 className="mt-2">2,856</h3>
            <p className="text-sm text-gray-600 mt-1">62.5%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">SAAS→SAAS</p>
            <h3 className="mt-2">477</h3>
            <p className="text-sm text-gray-600 mt-1">10.5%</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
