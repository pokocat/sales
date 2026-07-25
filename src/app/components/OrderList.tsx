import { useState } from 'react';
import { Search, Eye, Download } from 'lucide-react';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Order {
  id: string;
  dealer: string;
  date: string;
  products: number;
  amount: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'unpaid' | 'partial';
}

export function OrderList() {
  const [searchTerm, setSearchTerm] = useState('');

  const orders: Order[] = [
    {
      id: 'ORD-20251112-001',
      dealer: '华东区代理商A',
      date: '2025-11-12 10:30',
      products: 5,
      amount: '¥45,600',
      status: 'processing',
      paymentStatus: 'paid',
    },
    {
      id: 'ORD-20251112-002',
      dealer: '华北区代理商B',
      date: '2025-11-12 09:15',
      products: 3,
      amount: '¥32,800',
      status: 'shipped',
      paymentStatus: 'paid',
    },
    {
      id: 'ORD-20251111-003',
      dealer: '华南区代理商C',
      date: '2025-11-11 16:45',
      products: 8,
      amount: '¥58,200',
      status: 'delivered',
      paymentStatus: 'paid',
    },
    {
      id: 'ORD-20251111-004',
      dealer: '西南区代理商D',
      date: '2025-11-11 14:20',
      products: 4,
      amount: '¥28,500',
      status: 'pending',
      paymentStatus: 'unpaid',
    },
    {
      id: 'ORD-20251110-005',
      dealer: '东北区代理商E',
      date: '2025-11-10 11:30',
      products: 6,
      amount: '¥42,300',
      status: 'shipped',
      paymentStatus: 'paid',
    },
    {
      id: 'ORD-20251110-006',
      dealer: '华东区代理商A',
      date: '2025-11-10 08:50',
      products: 2,
      amount: '¥18,900',
      status: 'delivered',
      paymentStatus: 'paid',
    },
    {
      id: 'ORD-20251109-007',
      dealer: '华北区代理商B',
      date: '2025-11-09 15:10',
      products: 7,
      amount: '¥65,400',
      status: 'cancelled',
      paymentStatus: 'unpaid',
    },
  ];

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.dealer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-gray-100 text-gray-700">待审核</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-700">处理中</Badge>;
      case 'shipped':
        return <Badge className="bg-purple-100 text-purple-700">已发货</Badge>;
      case 'delivered':
        return <Badge className="bg-green-100 text-green-700">已完成</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-700">已取消</Badge>;
    }
  };

  const getPaymentBadge = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-700">已支付</Badge>;
      case 'unpaid':
        return <Badge className="bg-red-100 text-red-700">未支付</Badge>;
      case 'partial':
        return <Badge className="bg-yellow-100 text-yellow-700">部分支付</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>订单管理</h2>
          <p className="text-gray-600 mt-1">查看和管理所有订单</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          导出订单
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">总订单</p>
            <h3 className="mt-2">1,429</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">待审核</p>
            <h3 className="mt-2 text-gray-600">23</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">处理中</p>
            <h3 className="mt-2 text-blue-600">45</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">已发货</p>
            <h3 className="mt-2 text-purple-600">128</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">已完成</p>
            <h3 className="mt-2 text-green-600">1,233</h3>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="搜索订单号或经销商..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-gray-600">订单号</th>
                  <th className="text-left py-3 px-4 text-gray-600">经销商</th>
                  <th className="text-left py-3 px-4 text-gray-600">下单时间</th>
                  <th className="text-left py-3 px-4 text-gray-600">产品数量</th>
                  <th className="text-left py-3 px-4 text-gray-600">订单金额</th>
                  <th className="text-left py-3 px-4 text-gray-600">支付状态</th>
                  <th className="text-left py-3 px-4 text-gray-600">订单状态</th>
                  <th className="text-left py-3 px-4 text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{order.id}</td>
                    <td className="py-3 px-4">{order.dealer}</td>
                    <td className="py-3 px-4 text-gray-600">{order.date}</td>
                    <td className="py-3 px-4">{order.products}</td>
                    <td className="py-3 px-4">{order.amount}</td>
                    <td className="py-3 px-4">{getPaymentBadge(order.paymentStatus)}</td>
                    <td className="py-3 px-4">{getStatusBadge(order.status)}</td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-700">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              未找到匹配的订单
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
