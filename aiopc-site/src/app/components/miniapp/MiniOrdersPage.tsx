import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  Filter,
  Clock,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical,
  Eye,
  Phone,
  MessageSquare,
  ChevronRight,
  DollarSign,
  User,
  MapPin,
  Calendar
} from 'lucide-react';

interface MiniOrdersPageProps {
  currentIdentity: 'super-eco' | 'eco' | 'saas' | 'platform';
}

export function MiniOrdersPage({ currentIdentity }: MiniOrdersPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'processing' | 'shipped' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // 订单统计
  const orderStats = [
    { label: '待处理', value: 12, color: 'orange' },
    { label: '处理中', value: 24, color: 'blue' },
    { label: '已发货', value: 35, color: 'purple' },
    { label: '已完成', value: 128, color: 'green' },
  ];

  // 订单数据
  const orders = [
    {
      id: '202412030001',
      customer: '张先生',
      phone: '138****5678',
      address: '广东省深圳市南山区科技园',
      products: [
        { name: '玻尿酸精华液套装', quantity: 2, price: 158 },
        { name: '胶原蛋白肽粉', quantity: 1, price: 299 },
      ],
      totalAmount: 615,
      status: 'pending',
      createTime: '2024-12-03 10:30',
      payTime: '2024-12-03 10:32',
      remark: '请尽快发货'
    },
    {
      id: '202412030002',
      customer: '李女士',
      phone: '139****1234',
      address: '北京市朝阳区望京SOHO',
      products: [
        { name: '维生素C片剂', quantity: 3, price: 89 },
      ],
      totalAmount: 267,
      status: 'processing',
      createTime: '2024-12-03 09:15',
      payTime: '2024-12-03 09:18',
      remark: ''
    },
    {
      id: '202412020156',
      customer: '王小姐',
      phone: '136****9876',
      address: '上海市浦东新区陆家嘴',
      products: [
        { name: '玫瑰精油面膜', quantity: 1, price: 228 },
        { name: '益生菌粉剂', quantity: 2, price: 188 },
      ],
      totalAmount: 604,
      status: 'shipped',
      createTime: '2024-12-02 15:20',
      payTime: '2024-12-02 15:23',
      shipTime: '2024-12-02 18:45',
      trackingNo: 'SF1234567890',
      remark: ''
    },
    {
      id: '202412010089',
      customer: '赵先生',
      phone: '137****5432',
      address: '浙江省杭州市西湖区',
      products: [
        { name: '胶原蛋白肽粉', quantity: 2, price: 299 },
      ],
      totalAmount: 598,
      status: 'completed',
      createTime: '2024-12-01 14:10',
      payTime: '2024-12-01 14:12',
      shipTime: '2024-12-01 16:30',
      completeTime: '2024-12-02 10:25',
      trackingNo: 'SF0987654321',
      remark: ''
    },
  ];

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { text: '待处理', color: 'orange', icon: Clock, bgColor: 'bg-orange-100', textColor: 'text-orange-600' },
      processing: { text: '处理中', color: 'blue', icon: Package, bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
      shipped: { text: '已发货', color: 'purple', icon: Truck, bgColor: 'bg-purple-100', textColor: 'text-purple-600' },
      completed: { text: '已完成', color: 'green', icon: CheckCircle, bgColor: 'bg-green-100', textColor: 'text-green-600' },
      cancelled: { text: '已取消', color: 'gray', icon: XCircle, bgColor: 'bg-gray-100', textColor: 'text-gray-600' },
    };
    return configs[status as keyof typeof configs] || configs.pending;
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab !== 'all' && order.status !== activeTab) return false;
    if (searchQuery && !order.id.includes(searchQuery) && !order.customer.includes(searchQuery)) return false;
    return true;
  });

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* 订单统计 */}
      <div className="bg-white px-4 py-3">
        <div className="grid grid-cols-4 gap-3">
          {orderStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setActiveTab(index === 0 ? 'pending' : index === 1 ? 'processing' : index === 2 ? 'shipped' : 'completed')}
              className="text-center cursor-pointer"
            >
              <div className={`text-xl font-semibold text-${stat.color}-600 mb-0.5`}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 标签页切换 */}
      <div className="bg-white px-4 py-2 border-t border-b border-gray-200 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {[
            { id: 'all' as const, label: '全部' },
            { id: 'pending' as const, label: '待处理' },
            { id: 'processing' as const, label: '处理中' },
            { id: 'shipped' as const, label: '已发货' },
            { id: 'completed' as const, label: '已完成' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 搜索栏 */}
      <div className="bg-white px-4 py-2 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索订单号或客户名..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* 订单列表 */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <div className="text-xs text-gray-500 mb-3">
          找到 {filteredOrders.length} 个订单
        </div>
        <div className="space-y-3 pb-4">
          {filteredOrders.map((order, index) => {
            const statusConfig = getStatusConfig(order.status);
            const StatusIcon = statusConfig.icon;
            
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                {/* 订单头部 */}
                <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-900">订单号: {order.id}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <StatusIcon className={`w-4 h-4 ${statusConfig.textColor}`} />
                    <span className={`text-xs font-medium ${statusConfig.textColor}`}>
                      {statusConfig.text}
                    </span>
                  </div>
                </div>

                {/* 客户信息 */}
                <div className="px-3 py-2 border-b border-gray-100">
                  <div className="flex items-start gap-2 mb-1">
                    <User className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-900">{order.customer}</span>
                        <span className="text-xs text-gray-500">{order.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-gray-600 flex-1">{order.address}</span>
                  </div>
                </div>

                {/* 商品列表 */}
                <div className="px-3 py-2 border-b border-gray-100">
                  {order.products.map((product, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1">
                      <span className="text-xs text-gray-900 flex-1 truncate">{product.name}</span>
                      <div className="flex items-center gap-2 ml-2">
                        <span className="text-xs text-gray-500">x{product.quantity}</span>
                        <span className="text-xs font-medium text-gray-900">¥{product.price}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 订单金额和时间 */}
                <div className="px-3 py-2 bg-gray-50">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">订单金额</span>
                    <span className="text-base font-semibold text-red-600">¥{order.totalAmount}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>下单: {order.createTime}</span>
                  </div>
                  {order.trackingNo && (
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                      <Truck className="w-3 h-3" />
                      <span>物流: {order.trackingNo}</span>
                    </div>
                  )}
                </div>

                {/* 操作按钮 */}
                <div className="flex border-t border-gray-100">
                  <button className="flex-1 py-2 text-center text-xs text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    详情
                  </button>
                  <div className="w-px bg-gray-100" />
                  <button className="flex-1 py-2 text-center text-xs text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    联系
                  </button>
                  <div className="w-px bg-gray-100" />
                  {order.status === 'pending' && (
                    <button className="flex-1 py-2 text-center text-xs bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-1 font-medium">
                      <Package className="w-3.5 h-3.5" />
                      处理订单
                    </button>
                  )}
                  {order.status === 'processing' && (
                    <button className="flex-1 py-2 text-center text-xs bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-1 font-medium">
                      <Truck className="w-3.5 h-3.5" />
                      发货
                    </button>
                  )}
                  {order.status === 'shipped' && (
                    <button className="flex-1 py-2 text-center text-xs text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      物流追踪
                    </button>
                  )}
                  {order.status === 'completed' && (
                    <button className="flex-1 py-2 text-center text-xs text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" />
                      评价
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
