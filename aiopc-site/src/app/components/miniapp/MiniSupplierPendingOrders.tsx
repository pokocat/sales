import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Package, Clock, AlertCircle, CheckCircle, Printer, Truck } from 'lucide-react';
import { StatusBadge, ConfirmDialog } from './MiniDetailDrawer';

interface PendingOrder {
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
  isSelected?: boolean;
}

type OrderTab = 'all' | 'urgent' | 'today' | 'normal' | 'overdue';

interface MiniSupplierPendingOrdersProps {
  initialTab?: OrderTab;
  title?: string;
}

export default function MiniSupplierPendingOrders({
  initialTab = 'urgent',
  title = '待发货订单',
}: MiniSupplierPendingOrdersProps = {}) {
  const [currentTab, setCurrentTab] = useState<OrderTab>(initialTab);
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [showShipDialog, setShowShipDialog] = useState(false);
  const [selectedCourier, setSelectedCourier] = useState('');

  // Mock data - 待发货订单
  const [orders] = useState<PendingOrder[]>([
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
        phone: '137****7777',
        address: '浙江省杭州市西湖区文三路xx号xx广场xx幢',
      },
      amount: 268,
      createdAt: '2026-04-26 11:45',
      deadline: '2026-04-27 23:59',
      priority: '超时',
    },
  ]);

  const filteredOrders = orders.filter((order) => {
    if (currentTab === 'all') return true;
    if (currentTab === 'urgent') return order.priority === '加急';
    if (currentTab === 'today') return order.priority === '今日';
    if (currentTab === 'normal') return order.priority === '常规';
    if (currentTab === 'overdue') return order.priority === '超时';
    return true;
  });

  const kpi = {
    all: orders.length,
    urgent: orders.filter((o) => o.priority === '加急').length,
    today: orders.filter((o) => o.priority === '今日').length,
    normal: orders.filter((o) => o.priority === '常规').length,
    overdue: orders.filter((o) => o.priority === '超时').length,
  };

  const toggleSelectOrder = (orderId: string) => {
    if (selectedOrders.includes(orderId)) {
      setSelectedOrders(selectedOrders.filter((id) => id !== orderId));
    } else {
      setSelectedOrders([...selectedOrders, orderId]);
    }
  };

  const selectAllOrders = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map((o) => o.id));
    }
  };

  const handleBatchShip = () => {
    if (selectedOrders.length === 0) {
      toast.error('请先选择订单');
      return;
    }
    setShowShipDialog(true);
  };

  const confirmShip = () => {
    if (!selectedCourier) {
      toast.error('请选择快递公司');
      return;
    }
    toast.success(`已批量发货 ${selectedOrders.length} 个订单`);
    setSelectedOrders([]);
    setSelectedCourier('');
    setShowShipDialog(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header - 黄绿色赛博朋克风格 */}
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">{title}</h1>

          {/* KPI卡片 */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">加急</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.urgent}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">今日</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.today}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">常规</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.normal}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">超时</span>
              <span className="text-[16px] font-black font-mono leading-none text-red-600">{kpi.overdue}</span>
            </div>
          </div>

          {/* 批量操作按钮 */}
          <div className="flex gap-2">
            <button
              onClick={selectAllOrders}
              className="flex-1 py-2.5 bg-white/40 backdrop-blur-md text-black border border-white/60 rounded-xl text-[11px] font-bold hover:bg-white/60 transition-all flex items-center justify-center gap-1.5"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              {selectedOrders.length === filteredOrders.length ? '取消全选' : '全选'}
            </button>
            <button
              onClick={handleBatchShip}
              className="flex-1 py-2.5 bg-black text-[#CCFF00] rounded-xl text-[11px] font-black hover:bg-gray-900 transition-all flex items-center justify-center gap-1.5"
            >
              <Truck className="w-3.5 h-3.5" />
              批量发货 {selectedOrders.length > 0 && `(${selectedOrders.length})`}
            </button>
            <button
              onClick={() => toast.info('打印面单')}
              className="px-4 py-2.5 bg-white/40 backdrop-blur-md text-black border border-white/60 rounded-xl text-[11px] font-bold hover:bg-white/60 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tab栏 */}
      <div className="px-4 pt-4 pb-3 flex-shrink-0">
        <div className="relative z-10 flex bg-black/10 p-1 rounded-[14px]">
          {[
            { id: 'all', label: '全部', count: kpi.all },
            { id: 'urgent', label: '加急', count: kpi.urgent },
            { id: 'today', label: '今日', count: kpi.today },
            { id: 'normal', label: '常规', count: kpi.normal },
            { id: 'overdue', label: '超时', count: kpi.overdue },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as OrderTab)}
              className={`flex-1 py-2 rounded-[10px] text-[10px] font-black transition-all ${
                currentTab === tab.id
                  ? 'bg-black text-[#CCFF00] shadow-sm'
                  : 'text-black/40 hover:text-black/60'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* 订单列表 - 赛博朋克风格 */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <Package className="w-12 h-12 text-[#CCFF00]/30 mb-3" />
            <p className="text-[#CCFF00]/60 text-[11px]">暂无{currentTab === 'all' ? '' : currentTab === 'urgent' ? '加急' : currentTab === 'today' ? '今日' : currentTab === 'normal' ? '常规' : '超时'}订单</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-black/40 backdrop-blur-md rounded-xl p-3 border transition-all ${
                  selectedOrders.includes(order.id) 
                    ? 'border-[#CCFF00] shadow-[0_0_20px_rgba(204,255,0,0.3)]' 
                    : 'border-[#CCFF00]/20'
                } ${order.priority === '超时' ? 'border-red-500/50' : ''}`}
              >
                {/* 订单头部 */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedOrders.includes(order.id)}
                      onChange={() => toggleSelectOrder(order.id)}
                      className="w-4 h-4 rounded accent-[#CCFF00]"
                    />
                    <span className="text-[10px] font-bold text-[#CCFF00]/70">订单号: {order.orderNo}</span>
                  </div>
                  <span className={`px-2 py-0.5 text-[8px] font-bold rounded border ${
                    order.priority === '加急' ? 'bg-red-500/20 text-red-400 border-red-500/40' :
                    order.priority === '今日' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40' :
                    order.priority === '超时' ? 'bg-red-500/20 text-red-400 border-red-500/40' :
                    'bg-[#CCFF00]/20 text-[#CCFF00] border-[#CCFF00]/40'
                  }`}>
                    {order.priority}
                  </span>
                </div>

                {/* 商品信息 */}
                <div className="flex items-start gap-3 mb-3">
                  <img src={order.product.image} alt={order.product.name} className="w-14 h-14 rounded-lg object-cover border border-[#CCFF00]/30" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12px] font-bold text-[#CCFF00] truncate mb-1">{order.product.name}</h4>
                    <p className="text-[9px] text-[#CCFF00]/50 mb-1">SKU: {order.product.sku}</p>
                    <p className="text-[10px] text-[#CCFF00]/70">
                      数量: <span className="font-bold text-[#CCFF00]">{order.product.quantity}</span> ·
                      金额: <span className="font-bold text-[#CCFF00]">¥{order.amount}</span>
                    </p>
                  </div>
                </div>

                {/* 收件信息 */}
                <div className="bg-black/60 border border-[#CCFF00]/20 rounded-lg p-2.5 mb-3">
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <div>
                      <p className="text-[9px] text-[#CCFF00]/60">收件人</p>
                      <p className="text-[11px] font-bold text-[#CCFF00]">{order.buyer.name}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-[#CCFF00]/60">联系电话</p>
                      <p className="text-[11px] font-bold text-[#CCFF00]">{order.buyer.phone}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] text-[#CCFF00]/60 mb-0.5">收货地址</p>
                    <p className="text-[10px] text-[#CCFF00]/80 leading-relaxed">{order.buyer.address}</p>
                  </div>
                </div>

                {/* 时间信息 */}
                <div className="flex items-center justify-between text-[9px] text-[#CCFF00]/60 mb-3">
                  <span>下单时间: {order.createdAt}</span>
                  <span className={order.priority === '超时' ? 'text-red-400 font-bold' : ''}>
                    {order.priority === '超时' ? '已超时' : `截止: ${order.deadline}`}
                  </span>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-2">
                  <button
                    onClick={() => toast.info('打印面单')}
                    className="flex-1 py-2 bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] rounded-lg text-[10px] font-bold hover:bg-[#CCFF00]/20 transition-all"
                  >
                    打印面单
                  </button>
                  <button
                    onClick={() => {
                      setSelectedOrders([order.id]);
                      setShowShipDialog(true);
                    }}
                    className="flex-1 py-2 bg-[#CCFF00] text-black rounded-lg text-[10px] font-bold hover:bg-[#CCFF00]/90 shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all"
                  >
                    立即发货
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* 发货确认对话框 - 赛博朋克风格 */}
      <AnimatePresence>
        {showShipDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowShipDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0a0f0d] border border-[#CCFF00]/30 rounded-2xl max-w-sm w-full p-5 shadow-[0_0_30px_rgba(204,255,0,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-[15px] font-bold text-[#CCFF00] mb-3">批量发货</h3>
              <p className="text-[11px] text-[#CCFF00]/70 mb-4">已选择 {selectedOrders.length} 个订单</p>

              {/* 快递公司选择 */}
              <div className="mb-4">
                <p className="text-[10px] font-bold text-[#CCFF00] mb-2">选择快递公司</p>
                <div className="grid grid-cols-2 gap-2">
                  {['顺丰速运', '圆通快递', '中通快递', '韵达快递', '申通快递', 'EMS'].map((courier) => (
                    <button
                      key={courier}
                      onClick={() => setSelectedCourier(courier)}
                      className={`py-2.5 rounded-lg text-[10px] font-bold transition-all ${
                        selectedCourier === courier
                          ? 'bg-[#CCFF00] text-black shadow-[0_0_10px_rgba(204,255,0,0.4)]'
                          : 'bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 hover:bg-[#CCFF00]/20'
                      }`}
                    >
                      {courier}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShowShipDialog(false);
                    setSelectedCourier('');
                  }}
                  className="flex-1 py-2.5 bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] rounded-lg text-[11px] font-bold hover:bg-[#CCFF00]/20 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={confirmShip}
                  className="flex-1 py-2.5 bg-[#CCFF00] text-black rounded-lg text-[11px] font-bold hover:bg-[#CCFF00]/90 shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all"
                >
                  确认发货
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
