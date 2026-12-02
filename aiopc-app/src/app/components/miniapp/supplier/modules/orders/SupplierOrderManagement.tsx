// 供应商订单管理 - 赛博朋克黄绿黑风格改造版
import { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Package, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Truck,
  MapPin,
  User,
  Phone,
  Calendar,
  DollarSign
} from 'lucide-react';
import { useSupplier } from '../../SupplierContext';

interface Order {
  id: string;
  orderNo: string;
  product: {
    name: string;
    image: string;
    sku: string;
    quantity: number;
  };
  buyer: {
    name: string;
    phone: string;
    address: string;
  };
  amount: number;
  createdAt: string;
  deadline: string;
  priority: '加急' | '今日' | '常规' | '超时';
  status: 'pending' | 'shipped' | 'completed' | 'cancelled';
}

export function SupplierOrderManagement() {
  const { dashboardData } = useSupplier();
  const [currentTab, setCurrentTab] = useState<'all' | 'pending' | 'shipped' | 'completed' | 'cancelled'>('all');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [showShipModal, setShowShipModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Mock data - 订单列表
  const [orders] = useState<Order[]>([
    {
      id: 'O001',
      orderNo: '202604280001',
      product: {
        name: '智能温控保温杯 500ml',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200',
        sku: 'SKU-CUP-001',
        quantity: 2,
      },
      buyer: {
        name: '张三',
        phone: '138****8888',
        address: '广东省深圳市南山区科技园南路xx号xx栋xx室',
      },
      amount: 398,
      createdAt: '2026-04-28 09:15',
      deadline: '2026-04-28 18:00',
      priority: '加急',
      status: 'pending',
    },
    {
      id: 'O002',
      orderNo: '202604280002',
      product: {
        name: '无线蓝牙耳机 降噪版',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200',
        sku: 'SKU-BT-002',
        quantity: 1,
      },
      buyer: {
        name: '李四',
        phone: '139****6666',
        address: '北京市朝阳区建国路xx号xx大厦xx层',
      },
      amount: 299,
      createdAt: '2026-04-28 10:30',
      deadline: '2026-04-28 23:59',
      priority: '今日',
      status: 'pending',
    },
    {
      id: 'O003',
      orderNo: '202604270015',
      product: {
        name: '有机花茶礼盒装',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200',
        sku: 'SKU-TEA-003',
        quantity: 3,
      },
      buyer: {
        name: '王五',
        phone: '136****9999',
        address: '上海市浦东新区陆家嘴环路xx号xx中心xx楼',
      },
      amount: 474,
      createdAt: '2026-04-27 15:20',
      deadline: '2026-04-29 23:59',
      priority: '常规',
      status: 'shipped',
    },
    {
      id: 'O004',
      orderNo: '202604260008',
      product: {
        name: '便携式蓝牙音箱',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200',
        sku: 'SKU-SPEAK-005',
        quantity: 1,
      },
      buyer: {
        name: '赵六',
        phone: '135****7777',
        address: '浙江省杭州市西湖区文三路xx号',
      },
      amount: 268,
      createdAt: '2026-04-26 14:00',
      deadline: '2026-04-27 23:59',
      priority: '超时',
      status: 'pending',
    },
    {
      id: 'O005',
      orderNo: '202604250012',
      product: {
        name: '智能温控保温杯 500ml',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200',
        sku: 'SKU-CUP-001',
        quantity: 1,
      },
      buyer: {
        name: '孙七',
        phone: '137****5555',
        address: '江苏省苏州市工业园区xx路xx号',
      },
      amount: 199,
      createdAt: '2026-04-25 11:30',
      deadline: '2026-04-28 23:59',
      priority: '常规',
      status: 'completed',
    },
  ]);

  const filteredOrders = orders.filter((order) => {
    if (currentTab === 'all') return true;
    return order.status === currentTab;
  });

  // 计算统计数据
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
    urgent: orders.filter(o => o.status === 'pending' && o.priority === '加急').length,
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case '加急':
        return 'bg-red-100 text-red-700';
      case '今日':
        return 'bg-orange-100 text-orange-700';
      case '超时':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: '待发货', color: 'text-orange-600', bg: 'bg-orange-100' };
      case 'shipped':
        return { label: '已发货', color: 'text-blue-600', bg: 'bg-blue-100' };
      case 'completed':
        return { label: '已完成', color: 'text-green-600', bg: 'bg-green-100' };
      case 'cancelled':
        return { label: '已取消', color: 'text-gray-600', bg: 'bg-gray-100' };
      default:
        return { label: '未知', color: 'text-gray-600', bg: 'bg-gray-100' };
    }
  };

  const handleShip = (order: Order) => {
    setSelectedOrder(order);
    setShowShipModal(true);
  };

  const confirmShip = () => {
    toast.success('发货成功！');
    setShowShipModal(false);
    setSelectedOrder(null);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white rounded-xl p-2.5 shadow-sm">
            <span className="text-[9px] font-medium text-gray-500 block mb-1">待发货</span>
            <span className="text-[16px] font-black text-orange-600">{stats.pending}</span>
          </div>
          <div className="bg-white rounded-xl p-2.5 shadow-sm">
            <span className="text-[9px] font-medium text-gray-500 block mb-1">已发货</span>
            <span className="text-[16px] font-black text-blue-600">{stats.shipped}</span>
          </div>
          <div className="bg-white rounded-xl p-2.5 shadow-sm">
            <span className="text-[9px] font-medium text-gray-500 block mb-1">加急订单</span>
            <span className="text-[16px] font-black text-red-600">{stats.urgent}</span>
          </div>
        </div>

        {/* Tab切换 */}
        <div className="bg-white rounded-xl p-1 shadow-sm flex overflow-x-auto [&::-webkit-scrollbar]:hidden">
          {[
            { id: 'all', label: '全部', count: stats.total },
            { id: 'pending', label: '待发货', count: stats.pending },
            { id: 'shipped', label: '已发货', count: stats.shipped },
            { id: 'completed', label: '已完成', count: stats.completed },
            { id: 'cancelled', label: '已取消', count: stats.cancelled },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`shrink-0 px-4 py-2 rounded-lg text-[10px] font-black transition-all whitespace-nowrap ${
                currentTab === tab.id
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
              <br />
              <span className="text-[8px]">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* 订单列表 */}
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Package className="w-12 h-12 text-gray-300 mb-3" />
            <p className="text-gray-400 text-[12px] font-bold">暂无订单</p>
            <p className="text-gray-300 text-[10px] mt-1">当前状态下没有订单</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredOrders.map((order, index) => {
              const statusInfo = getStatusInfo(order.status);
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-3 shadow-sm"
                >
                  {/* 订单头部 */}
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-black">订单号: {order.orderNo}</span>
                      <span className={`px-1.5 py-0.5 ${statusInfo.bg} ${statusInfo.color} text-[8px] font-bold rounded`}>
                        {statusInfo.label}
                      </span>
                    </div>
                    {order.status === 'pending' && (
                      <span className={`px-1.5 py-0.5 text-[8px] font-bold rounded ${getPriorityColor(order.priority)}`}>
                        {order.priority}
                      </span>
                    )}
                  </div>

                  {/* 商品信息 */}
                  <div className="flex items-start gap-3 mb-3">
                    <img
                      src={order.product.image}
                      alt={order.product.name}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-black truncate mb-1">{order.product.name}</h4>
                      <div className="text-[9px] text-gray-500 space-y-0.5">
                        <p>SKU: <span className="font-bold text-black">{order.product.sku}</span></p>
                        <p>数量: <span className="font-bold text-black">×{order.product.quantity}</span></p>
                        <p className="text-[10px] font-black text-orange-600">¥{order.amount}</p>
                      </div>
                    </div>
                  </div>

                  {/* 买家信息 */}
                  <div className="bg-gray-50 rounded-lg p-2 mb-2 space-y-1 text-[9px]">
                    <div className="flex items-center gap-1 text-gray-600">
                      <User className="w-3 h-3" />
                      <span>{order.buyer.name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Phone className="w-3 h-3" />
                      <span>{order.buyer.phone}</span>
                    </div>
                    <div className="flex items-start gap-1 text-gray-600">
                      <MapPin className="w-3 h-3 mt-0.5 shrink-0" />
                      <span className="flex-1">{order.buyer.address}</span>
                    </div>
                  </div>

                  {/* 时间信息 */}
                  <div className="flex items-center justify-between text-[9px] text-gray-500 mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>下单: {order.createdAt}</span>
                    </div>
                    {order.status === 'pending' && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>发货截止: {order.deadline}</span>
                      </div>
                    )}
                  </div>

                  {/* 操作按钮 */}
                  {order.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleShip(order)}
                        className="flex-1 py-2 bg-black text-[#CCFF00] rounded-lg text-[10px] font-black hover:shadow-md transition-all flex items-center justify-center gap-1"
                      >
                        <Truck className="w-3 h-3" />
                        发货
                      </button>
                      <button className="flex-1 py-2 bg-white text-black border border-gray-200 rounded-lg text-[10px] font-bold hover:bg-gray-50 transition-all">
                        查看详情
                      </button>
                    </div>
                  )}

                  {order.status === 'shipped' && (
                    <button className="w-full py-2 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold hover:bg-blue-100 transition-all flex items-center justify-center gap-1">
                      <Truck className="w-3 h-3" />
                      查看物流
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}

        {/* 底部占位 */}
        <div className="h-4"></div>
      </div>

      {/* 发货弹窗 */}
      {showShipModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={() => setShowShipModal(false)}>
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white rounded-t-[30px] p-4"
          >
            <div className="space-y-4">
              {/* 标题 */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <h3 className="text-[14px] font-black text-black">确认发货</h3>
                <button
                  onClick={() => setShowShipModal(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
                >
                  ✕
                </button>
              </div>

              {/* 订单信息 */}
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-black mb-2">订单号: {selectedOrder.orderNo}</p>
                <div className="flex items-center gap-2">
                  <img
                    src={selectedOrder.product.image}
                    alt={selectedOrder.product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] font-bold text-black truncate">{selectedOrder.product.name}</h4>
                    <p className="text-[9px] text-gray-500">数量: ×{selectedOrder.product.quantity}</p>
                  </div>
                </div>
              </div>

              {/* 物流信息表单 */}
              <div className="space-y-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">快递公司</label>
                  <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all">
                    <option>顺丰速运</option>
                    <option>中通快递</option>
                    <option>圆通速递</option>
                    <option>申通快递</option>
                    <option>韵达快递</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-700 mb-1 block">快递单号</label>
                  <input
                    type="text"
                    placeholder="请输入快递单号"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-black transition-all"
                  />
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowShipModal(false)}
                  className="flex-1 py-2.5 bg-white text-black border border-gray-200 rounded-lg text-[11px] font-bold hover:bg-gray-50 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={confirmShip}
                  className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-lg text-[11px] font-black hover:shadow-md transition-all"
                >
                  确认发货
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
