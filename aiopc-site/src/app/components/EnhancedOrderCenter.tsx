import { motion } from "motion/react";
import { useState } from "react";
import {
  ShoppingCart,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Download,
  Eye,
  MoreVertical,
  Bot,
  Sparkles,
  TrendingUp,
  DollarSign,
  Users,
  MapPin,
  Calendar
} from "lucide-react";

type OrderStatus = 'all' | 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';

export function EnhancedOrderCenter() {
  const [statusFilter, setStatusFilter] = useState<OrderStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const orderStats = [
    {
      title: '待处理订单',
      value: '23',
      subtitle: 'AI已分类',
      icon: Clock,
      gradient: 'from-orange-500 to-orange-600',
      action: 'AI自动处理'
    },
    {
      title: '今日订单',
      value: '156',
      subtitle: '+28.5%',
      icon: ShoppingCart,
      gradient: 'from-blue-500 to-blue-600',
      action: '实时统计'
    },
    {
      title: '本月销售额',
      value: '¥328K',
      subtitle: '+35.2%',
      icon: DollarSign,
      gradient: 'from-teal-500 to-teal-600',
      action: '自动结算'
    },
    {
      title: '发货中',
      value: '89',
      subtitle: 'AI跟踪物流',
      icon: Truck,
      gradient: 'from-purple-500 to-purple-600',
      action: '实时监控'
    },
  ];

  const orders = [
    {
      id: 'ORD-2024120201',
      customer: '张三',
      dealer: '华东区总渠道',
      products: [
        { name: '新款运动鞋', sku: 'SKU-001', quantity: 2, price: 299 },
        { name: '运动T恤', sku: 'SKU-002', quantity: 1, price: 89 }
      ],
      totalAmount: 687,
      profit: 206,
      commission: 68.7,
      status: 'pending',
      aiRisk: 'low',
      paymentMethod: '微信支付',
      createTime: '2024-12-02 14:30',
      address: '上海市浦东新区XX路XX号',
      phone: '138****8888',
      aiSuggestion: '正常订单，建议立即发货'
    },
    {
      id: 'ORD-2024120202',
      customer: '李四',
      dealer: '华北区渠道商',
      products: [
        { name: '智能手表', sku: 'SKU-003', quantity: 1, price: 1299 }
      ],
      totalAmount: 1299,
      profit: 390,
      commission: 129.9,
      status: 'confirmed',
      aiRisk: 'low',
      paymentMethod: '支付宝',
      createTime: '2024-12-02 13:15',
      address: '北京市朝阳区XX路XX号',
      phone: '139****9999',
      aiSuggestion: '优质客户，建议加入VIP'
    },
    {
      id: 'ORD-2024120203',
      customer: '王五',
      dealer: '华南区渠道商',
      products: [
        { name: '无线耳机', sku: 'SKU-004', quantity: 3, price: 199 }
      ],
      totalAmount: 597,
      profit: 179,
      commission: 59.7,
      status: 'shipping',
      aiRisk: 'low',
      paymentMethod: '微信支付',
      createTime: '2024-12-01 16:45',
      trackingNumber: 'SF1234567890',
      address: '广州市天河区XX路XX号',
      phone: '136****6666',
      aiSuggestion: '物流正常，预计明日送达'
    },
    {
      id: 'ORD-2024120204',
      customer: '赵六',
      dealer: '西南区渠道商',
      products: [
        { name: '智能音箱', sku: 'SKU-005', quantity: 5, price: 399 }
      ],
      totalAmount: 1995,
      profit: 598,
      commission: 199.5,
      status: 'pending',
      aiRisk: 'medium',
      paymentMethod: '支付宝',
      createTime: '2024-12-02 15:20',
      address: '成都市武侯区XX路XX号',
      phone: '137****7777',
      aiSuggestion: '大额订单，建议人工核实'
    },
    {
      id: 'ORD-2024120205',
      customer: '钱七',
      dealer: '华东区渠道商',
      products: [
        { name: '蓝牙键盘', sku: 'SKU-006', quantity: 2, price: 159 }
      ],
      totalAmount: 318,
      profit: 95,
      commission: 31.8,
      status: 'completed',
      aiRisk: 'low',
      paymentMethod: '微信支付',
      createTime: '2024-11-30 10:20',
      completedTime: '2024-12-01 14:30',
      address: '杭州市西湖区XX路XX号',
      phone: '135****5555',
      aiSuggestion: '交易完成，客户满意度高'
    },
  ];

  const statusConfig = {
    all: { label: '全部订单', color: 'gray', count: orders.length },
    pending: { label: '待处理', color: 'orange', count: orders.filter(o => o.status === 'pending').length },
    confirmed: { label: '已确认', color: 'blue', count: orders.filter(o => o.status === 'confirmed').length },
    shipping: { label: '配送中', color: 'purple', count: orders.filter(o => o.status === 'shipping').length },
    completed: { label: '已完成', color: 'green', count: orders.filter(o => o.status === 'completed').length },
    cancelled: { label: '已取消', color: 'red', count: 0 },
  };

  const getStatusBadge = (status: string) => {
    const config: Record<string, { label: string; color: string; icon: any }> = {
      pending: { label: '待处理', color: 'orange', icon: Clock },
      confirmed: { label: '已确认', color: 'blue', icon: CheckCircle2 },
      shipping: { label: '配送中', color: 'purple', icon: Truck },
      completed: { label: '已完成', color: 'green', icon: CheckCircle2 },
      cancelled: { label: '已取消', color: 'red', icon: XCircle },
    };

    const statusInfo = config[status] || config.pending;
    const Icon = statusInfo.icon;

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-${statusInfo.color}-100 text-${statusInfo.color}-600 text-xs font-semibold`}>
        <Icon className="w-3 h-3" />
        {statusInfo.label}
      </span>
    );
  };

  const getRiskBadge = (risk: string) => {
    const config: Record<string, { label: string; color: string }> = {
      low: { label: '低风险', color: 'green' },
      medium: { label: '中风险', color: 'orange' },
      high: { label: '高风险', color: 'red' },
    };

    const riskInfo = config[risk] || config.low;

    return (
      <span className={`px-2 py-0.5 rounded-full bg-${riskInfo.color}-100 text-${riskInfo.color}-600 text-xs font-semibold`}>
        {riskInfo.label}
      </span>
    );
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">AI订单中心</h2>
          <p className="text-gray-600 mt-1">AI智能处理 · 自动分润 · 实时跟踪</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-xl bg-white/80 border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-white transition-all flex items-center gap-2">
            <Download className="w-4 h-4" />
            导出数据
          </button>
          <button className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-teal-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
            <Bot className="w-5 h-5" />
            <span>AI批量处理</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {orderStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-2 py-1 rounded-lg bg-purple-100 text-purple-600 text-xs font-semibold">
                      {stat.action}
                    </span>
                  </div>

                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-1">{stat.title}</div>
                  <div className="text-xs text-gray-500">{stat.subtitle}</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Filters & Search */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-bold text-gray-900">订单筛选</h3>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="✨ AI智能搜索订单号或客户..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-xl border-2 border-purple-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(statusConfig) as OrderStatus[]).map((status) => {
            const config = statusConfig[status];
            const isActive = statusFilter === status;

            return (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? `bg-${config.color}-500 text-white shadow-lg`
                    : `bg-${config.color}-100 text-${config.color}-600 hover:bg-${config.color}-200`
                }`}
              >
                {config.label}
                <span className={`ml-2 ${isActive ? 'text-white/80' : ''}`}>
                  ({config.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">
            订单列表 ({filteredOrders.length})
          </h3>
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-green-100 text-green-600 text-sm">
            <Bot className="w-4 h-4" />
            <span>AI实时监控中</span>
          </div>
        </div>

        <div className="space-y-4">
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all overflow-hidden"
            >
              {/* Order Header */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{order.id}</span>
                        {getStatusBadge(order.status)}
                        {getRiskBadge(order.aiRisk)}
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {order.createTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {order.dealer}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Order Body */}
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Products */}
                  <div className="md:col-span-2">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">订单商品</h4>
                    <div className="space-y-2">
                      {order.products.map((product, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">{product.name}</p>
                            <p className="text-xs text-gray-600">SKU: {product.sku}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">¥{product.price}</p>
                            <p className="text-xs text-gray-600">x {product.quantity}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Customer Info */}
                    <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-600">客户：</span>
                          <span className="font-semibold text-gray-900">{order.customer}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">电话：</span>
                          <span className="font-semibold text-gray-900">{order.phone}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-gray-600">地址：</span>
                          <span className="font-semibold text-gray-900">{order.address}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary & AI */}
                  <div className="space-y-4">
                    {/* Amount Summary */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">金额明细</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">订单金额</span>
                          <span className="font-bold text-gray-900">¥{order.totalAmount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">利润</span>
                          <span className="font-bold text-green-600">¥{order.profit}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">分润</span>
                          <span className="font-bold text-purple-600">¥{order.commission}</span>
                        </div>
                        <div className="pt-2 border-t border-purple-200">
                          <div className="flex justify-between">
                            <span className="text-gray-600">支付方式</span>
                            <span className="font-semibold text-gray-900">{order.paymentMethod}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* AI Suggestion */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-teal-50 to-green-50 border border-teal-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-teal-600" />
                        <h4 className="text-sm font-semibold text-gray-700">AI建议</h4>
                      </div>
                      <p className="text-sm text-gray-700">{order.aiSuggestion}</p>
                    </div>

                    {/* Actions */}
                    {order.status === 'pending' && (
                      <div className="space-y-2">
                        <button className="w-full py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white text-sm font-semibold hover:shadow-lg transition-all">
                          确认订单
                        </button>
                        <button className="w-full py-2 rounded-xl bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200 transition-all">
                          取消订单
                        </button>
                      </div>
                    )}

                    {order.status === 'shipping' && order.trackingNumber && (
                      <div className="p-3 rounded-xl bg-purple-100 border border-purple-200">
                        <p className="text-xs text-gray-600 mb-1">物流单号</p>
                        <p className="font-semibold text-gray-900 text-sm">{order.trackingNumber}</p>
                        <button className="w-full mt-2 py-1 rounded-lg bg-purple-500 text-white text-xs font-semibold hover:bg-purple-600 transition-all">
                          查看物流
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
