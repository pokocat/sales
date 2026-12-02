import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Truck, Package, CheckCircle, AlertTriangle, Copy, Phone } from 'lucide-react';
import { StatusBadge, DetailDrawer } from './MiniDetailDrawer';

interface TrackingEvent {
  time: string;
  status: string;
  location?: string;
}

interface ShipmentItem {
  id: string;
  trackingNo: string;
  courier: string;
  orderNo: string;
  product: {
    name: string;
    image: string;
    quantity: number;
  };
  recipient: {
    name: string;
    phone: string;
    address: string;
  };
  status: '运输中' | '已签收' | '异常' | '待揽收';
  shippedAt: string;
  estimatedArrival?: string;
  events: TrackingEvent[];
  hasIssue?: boolean;
  issueType?: string;
}

export default function MiniSupplierLogistics() {
  const [currentTab, setCurrentTab] = useState<'shipping' | 'delivered' | 'issue' | 'all'>('shipping');
  const [selectedShipment, setSelectedShipment] = useState<ShipmentItem | null>(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);

  const [shipments] = useState<ShipmentItem[]>([
    {
      id: 'SH001',
      trackingNo: 'SF1234567890',
      courier: '顺丰速运',
      orderNo: '202604280001',
      product: {
        name: '智能温控保温杯 500ml',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200',
        quantity: 2,
      },
      recipient: {
        name: '张三',
        phone: '138****8888',
        address: '广东省深圳市南山区科技园南路xx号',
      },
      status: '运输中',
      shippedAt: '2026-04-27 10:30',
      estimatedArrival: '2026-04-29 18:00',
      events: [
        { time: '2026-04-28 14:20', status: '快件已到达【深圳南山中转场】', location: '深圳' },
        { time: '2026-04-28 08:15', status: '快件已发出【广州白云中转场】', location: '广州' },
        { time: '2026-04-27 18:30', status: '快件已到达【广州白云中转场】', location: '广州' },
        { time: '2026-04-27 10:30', status: '快件已揽收', location: '广州天河区' },
      ],
    },
    {
      id: 'SH002',
      trackingNo: 'YTO9876543210',
      courier: '圆通快递',
      orderNo: '202604270015',
      product: {
        name: '无线蓝牙耳机 降噪版',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200',
        quantity: 1,
      },
      recipient: {
        name: '李四',
        phone: '139****6666',
        address: '北京市朝阳区建国路xx号',
      },
      status: '已签收',
      shippedAt: '2026-04-26 15:20',
      events: [
        { time: '2026-04-28 10:30', status: '快件已签收，签收人：本人', location: '北京朝阳区' },
        { time: '2026-04-28 08:45', status: '快件派送中', location: '北京朝阳区' },
        { time: '2026-04-27 22:15', status: '快件已到达【北京朝阳营业部】', location: '北京' },
        { time: '2026-04-26 15:20', status: '快件已揽收', location: '广州' },
      ],
    },
    {
      id: 'SH003',
      trackingNo: 'ZTO5555666677',
      courier: '中通快递',
      orderNo: '202604260008',
      product: {
        name: '有机花茶礼盒装',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200',
        quantity: 3,
      },
      recipient: {
        name: '王五',
        phone: '136****9999',
        address: '上海市浦东新区陆家嘴环路xx号',
      },
      status: '异常',
      shippedAt: '2026-04-25 09:00',
      hasIssue: true,
      issueType: '派送异常',
      events: [
        { time: '2026-04-28 09:00', status: '派送异常，收件人电话无法接通', location: '上海浦东' },
        { time: '2026-04-27 16:30', status: '快件派送中', location: '上海浦东' },
        { time: '2026-04-27 08:20', status: '快件已到达【上海浦东营业部】', location: '上海' },
        { time: '2026-04-25 09:00', status: '快件已揽收', location: '广州' },
      ],
    },
  ]);

  const filteredShipments = shipments.filter((s) => {
    if (currentTab === 'shipping') return s.status === '运输中';
    if (currentTab === 'delivered') return s.status === '已签收';
    if (currentTab === 'issue') return s.status === '异常';
    return true;
  });

  const kpi = {
    shipping: shipments.filter((s) => s.status === '运输中').length,
    delivered: shipments.filter((s) => s.status === '已签收').length,
    issue: shipments.filter((s) => s.status === '异常').length,
    all: shipments.length,
  };

  const copyTrackingNo = (trackingNo: string) => {
    navigator.clipboard.writeText(trackingNo);
    toast.success('运单号已复制');
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header - 黄绿色赛博朋克风格 */}
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h1 className="text-xl font-black text-black mb-4">物流追踪</h1>

          {/* KPI卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">运输中</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.shipping}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">已签收</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.delivered}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/40 border border-white/60 shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">异常</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.issue}</span>
            </div>
            <div className="flex flex-col px-2 py-2.5 rounded-2xl bg-white/80 border border-white shadow-sm">
              <span className="text-[9px] font-bold mb-1 text-gray-600">全部</span>
              <span className="text-[16px] font-black font-mono leading-none text-black">{kpi.all}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab栏 */}
      <div className="px-4 pt-4 pb-3 flex-shrink-0">
        <div className="relative z-10 flex bg-black/10 p-1 rounded-[14px]">
          {[
            { id: 'shipping', label: '运输中', count: kpi.shipping },
            { id: 'delivered', label: '已签收', count: kpi.delivered },
            { id: 'issue', label: '异常', count: kpi.issue },
            { id: 'all', label: '全部', count: kpi.all },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as any)}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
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

      {/* 运单列表 */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="space-y-3">
          {filteredShipments.map((shipment, index) => (
            <motion.div
              key={shipment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                setSelectedShipment(shipment);
                setShowDetailDrawer(true);
              }}
              className={`bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer ${
                shipment.hasIssue ? 'border-2 border-red-300' : ''
              }`}
            >
              {/* 运单头部 */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-gray-500">{shipment.courier}</span>
                  <StatusBadge
                    status={shipment.status}
                    variant={
                      shipment.status === '已签收' ? 'success' :
                      shipment.status === '异常' ? 'error' :
                      shipment.status === '运输中' ? 'info' : 'default'
                    }
                  />
                  {shipment.hasIssue && (
                    <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[8px] font-bold rounded">
                      {shipment.issueType}
                    </span>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyTrackingNo(shipment.trackingNo);
                  }}
                  className="flex items-center gap-1 px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Copy className="w-3 h-3 text-gray-600" />
                  <span className="text-[9px] font-bold text-gray-600">复制单号</span>
                </button>
              </div>

              {/* 商品信息 */}
              <div className="flex items-start gap-3 mb-3">
                <img src={shipment.product.image} alt={shipment.product.name} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-[11px] font-bold text-black truncate mb-1">{shipment.product.name}</h4>
                  <p className="text-[9px] text-gray-500 mb-0.5">订单号: {shipment.orderNo}</p>
                  <p className="text-[9px] text-gray-500">运单号: {shipment.trackingNo}</p>
                </div>
              </div>

              {/* 物流轨迹（最新一条） */}
              <div className="bg-[#F5F7F9] rounded-lg p-2.5 mb-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] mt-1.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-gray-700 leading-relaxed mb-0.5">{shipment.events[0].status}</p>
                    <p className="text-[8px] text-gray-400">{shipment.events[0].time}</p>
                  </div>
                </div>
              </div>

              {/* 收件人信息 */}
              <div className="flex items-center justify-between text-[9px] text-gray-500">
                <span>收件人: {shipment.recipient.name}</span>
                {shipment.estimatedArrival && shipment.status === '运输中' && (
                  <span className="text-blue-600 font-bold">预计 {shipment.estimatedArrival.split(' ')[0]} 送达</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 物流详情抽屉 */}
      <DetailDrawer
        isOpen={showDetailDrawer}
        onClose={() => setShowDetailDrawer(false)}
        title="物流轨迹"
        fullHeight
      >
        {selectedShipment && (
          <div className="space-y-4">
            {/* 运单信息卡 */}
            <div className="bg-[#F5F7F9] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-[13px] font-bold text-black mb-1">{selectedShipment.courier}</h4>
                  <p className="text-[10px] text-gray-500">运单号: {selectedShipment.trackingNo}</p>
                </div>
                <StatusBadge
                  status={selectedShipment.status}
                  variant={
                    selectedShipment.status === '已签收' ? 'success' :
                    selectedShipment.status === '异常' ? 'error' : 'info'
                  }
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => copyTrackingNo(selectedShipment.trackingNo)}
                  className="flex-1 py-2 bg-white text-gray-700 rounded-lg text-[10px] font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  复制单号
                </button>
                <button
                  onClick={() => toast.info('联系快递员')}
                  className="flex-1 py-2 bg-black text-[#CCFF00] rounded-lg text-[10px] font-bold hover:bg-gray-900 transition-colors flex items-center justify-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  联系快递员
                </button>
              </div>
            </div>

            {/* 商品信息 */}
            <div className="bg-white rounded-xl p-3 border border-gray-200">
              <div className="flex items-start gap-3">
                <img src={selectedShipment.product.image} alt={selectedShipment.product.name} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="text-[12px] font-bold text-black mb-1">{selectedShipment.product.name}</h4>
                  <p className="text-[9px] text-gray-500">数量: {selectedShipment.product.quantity} 件</p>
                </div>
              </div>
            </div>

            {/* 收件人信息 */}
            <div className="bg-white rounded-xl p-3 border border-gray-200">
              <h5 className="text-[11px] font-bold text-gray-700 mb-2">收件人信息</h5>
              <div className="space-y-1.5 text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">收件人</span>
                  <span className="text-black font-bold">{selectedShipment.recipient.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">联系电话</span>
                  <span className="text-black font-bold">{selectedShipment.recipient.phone}</span>
                </div>
                <div className="pt-1 border-t border-gray-100">
                  <p className="text-[9px] text-gray-500 mb-0.5">收货地址</p>
                  <p className="text-[10px] text-gray-700 leading-relaxed">{selectedShipment.recipient.address}</p>
                </div>
              </div>
            </div>

            {/* 物流轨迹时间线 */}
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <h5 className="text-[11px] font-bold text-gray-700 mb-3">物流轨迹</h5>
              <div className="space-y-3">
                {selectedShipment.events.map((event, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className={`w-2.5 h-2.5 rounded-full ${
                        index === 0 ? 'bg-[#CCFF00]' : 'bg-gray-300'
                      }`} />
                      {index < selectedShipment.events.length - 1 && (
                        <div className="w-px h-8 bg-gray-200" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 -mt-0.5">
                      <p className={`text-[10px] leading-relaxed mb-1 ${
                        index === 0 ? 'text-black font-bold' : 'text-gray-600'
                      }`}>
                        {event.status}
                      </p>
                      <div className="flex items-center gap-2 text-[8px] text-gray-400">
                        <span>{event.time}</span>
                        {event.location && (
                          <>
                            <span>•</span>
                            <span>{event.location}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 异常提示 */}
            {selectedShipment.hasIssue && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[11px] font-bold text-red-900 mb-1">派送异常</h5>
                    <p className="text-[10px] text-red-700 leading-relaxed">
                      快件派送时遇到问题，请及时联系快递员或收件人处理
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}