import React, { useState } from 'react';
import {
  FileText, Package, Truck, Users, ShoppingBag, Store, Video,
  Building, User, ChevronRight, Crown, Box, Zap, Filter, X
} from 'lucide-react';

interface AgentDataPagesProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

// 订单类型
type OrderTab = 'my_sales' | 'team_orders' | 'agent_shipping';
type OrderStatus = 'all' | 'pending_payment' | 'pending_ship' | 'shipped' | 'completed' | 'after_sales';

// 渠道类型
type ChannelType = 'video' | 'knowledge' | 'shop' | 'offline' | 'direct';

// 团队订单类型
type TeamOrderType = 'wholesale' | 'channel_sale' | 'direct_submit';

// 订单数据接口
interface Order {
  id: string;
  product: string;
  amount: number;
  status: OrderStatus;
  time: string;
  icon: string;
  // 我的收单专属字段
  channel?: ChannelType;
  channelName?: string;
  customer?: string;
  customerPhone?: string;
  myProfit?: number;
  // 团队订单专属字段
  agentName?: string;
  agentLevel?: string;
  teamCommission?: number;
  relation?: string;
  orderType?: TeamOrderType;
  orderChannel?: ChannelType;
  orderChannelName?: string;
  isWholesale?: boolean;
  // 旗下渠道商出货专属字段
  agentId?: string;
  shippingStatus?: string;
  logistics?: string;
  receiver?: string;
}

export const AgentDataPages: React.FC<AgentDataPagesProps> = ({ activePage }) => {
  const [activeTab, setActiveTab] = useState<OrderTab>('my_sales');
  const [activeStatus, setActiveStatus] = useState<OrderStatus>('all');
  const [selectedChannel, setSelectedChannel] = useState<string>('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  if (activePage === "order_management") {
    // 渠道配置
    const channelConfig = {
      video: { name: '视频号橱窗', color: 'purple', icon: Video },
      knowledge: { name: '知识付费', color: 'blue', icon: Crown },
      shop: { name: '小店管理', color: 'green', icon: Store },
      offline: { name: '线下门店', color: 'orange', icon: Building },
      direct: { name: '直接递交', color: 'gray', icon: FileText }
    };

    // 模拟订单数据 - 我的收单
    const mySalesOrders: Order[] = [
      {
        id: "S202404070001",
        product: "爆款T恤 · 白色 · XL",
        amount: 199,
        status: "pending_ship",
        time: "今天 14:32",
        icon: "👕",
        channel: "video",
        channelName: "视频号橱窗",
        customer: "张三",
        customerPhone: "138****8888",
        myProfit: 39.8
      },
      {
        id: "S202404070002",
        product: "智能手表 · 黑色 · 标准版",
        amount: 599,
        status: "shipped",
        time: "今天 10:15",
        icon: "⌚",
        channel: "knowledge",
        channelName: "知识付费平台",
        customer: "李四",
        customerPhone: "139****6666",
        myProfit: 119.8
      },
      {
        id: "S202404070003",
        product: "蓝牙耳机 · 白色 · 旗舰版",
        amount: 299,
        status: "completed",
        time: "昨天 16:20",
        icon: "🎧",
        channel: "shop",
        channelName: "小店管理",
        customer: "王五",
        customerPhone: "136****5555",
        myProfit: 59.8
      },
      {
        id: "S202404070004",
        product: "运动鞋 · 红色 · 42码",
        amount: 399,
        status: "pending_payment",
        time: "今天 09:10",
        icon: "👟",
        channel: "offline",
        channelName: "线下门店",
        customer: "赵六",
        customerPhone: "137****7777",
        myProfit: 79.8
      }
    ];

    // 模拟订单数据 - 团队订单
    const teamOrders: Order[] = [
      {
        id: "T202404070001",
        product: "营养套餐 · 30天装（批发10件）",
        amount: 8990,
        status: "completed",
        time: "今天 11:20",
        icon: "💊",
        agentName: "渠道商A",
        agentLevel: "Lv.3 金牌渠道",
        teamCommission: 899,
        relation: "直推",
        orderType: "wholesale",
        isWholesale: true
      },
      {
        id: "T202404070002",
        product: "AI课程会员 · 年卡",
        amount: 1999,
        status: "pending_ship",
        time: "今天 08:30",
        icon: "🎓",
        agentName: "渠道商B",
        agentLevel: "Lv.2 银牌渠道",
        teamCommission: 199.9,
        relation: "直推",
        orderType: "channel_sale",
        orderChannel: "knowledge",
        orderChannelName: "知识付费平台"
      },
      {
        id: "T202404070003",
        product: "智能音箱 · 白色",
        amount: 499,
        status: "shipped",
        time: "昨天 15:45",
        icon: "🔊",
        agentName: "渠道商C",
        agentLevel: "Lv.1 青铜渠道",
        teamCommission: 24.95,
        relation: "间推",
        orderType: "channel_sale",
        orderChannel: "video",
        orderChannelName: "视频号橱窗"
      },
      {
        id: "T202404070004",
        product: "健身套装 · 黑色 · L码",
        amount: 588,
        status: "pending_ship",
        time: "今天 13:10",
        icon: "🏃",
        agentName: "渠道商D",
        agentLevel: "Lv.2 银牌渠道",
        teamCommission: 58.8,
        relation: "直推",
        orderType: "direct_submit",
        isWholesale: false
      }
    ];

    // 模拟订单数据 - 旗下渠道商出货
    const agentShippingOrders: Order[] = [
      {
        id: "A202404070001",
        product: "爆款T恤 · 白色 · XL",
        amount: 199,
        status: "shipped",
        time: "今天 14:00",
        icon: "👕",
        agentName: "渠道商A",
        agentLevel: "Lv.3 金牌渠道",
        shippingStatus: "配送中",
        logistics: "顺丰速运 SF1234567890",
        receiver: "客户张三"
      },
      {
        id: "A202404070002",
        product: "智能音箱 · 白色",
        amount: 499,
        status: "pending_ship",
        time: "今天 10:30",
        icon: "🔊",
        agentName: "渠道商C",
        agentLevel: "Lv.1 青铜渠道",
        shippingStatus: "待发货",
        logistics: "待揽件",
        receiver: "客户李四"
      },
      {
        id: "A202404070003",
        product: "营养套餐 · 30天装",
        amount: 899,
        status: "completed",
        time: "昨天 16:20",
        icon: "💊",
        agentName: "渠道商A",
        agentLevel: "Lv.3 金牌渠道",
        shippingStatus: "已签收",
        logistics: "中通快递 ZTO9876543210",
        receiver: "客户王五"
      }
    ];

    // 获取当前Tab的订单
    const getCurrentOrders = () => {
      switch (activeTab) {
        case 'my_sales':
          return mySalesOrders;
        case 'team_orders':
          return teamOrders;
        case 'agent_shipping':
          return agentShippingOrders;
        default:
          return [];
      }
    };

    // 状态筛选
    let filteredOrders = activeStatus === 'all' 
      ? getCurrentOrders()
      : getCurrentOrders().filter(order => order.status === activeStatus);

    // 渠道筛选（仅我的收单）
    if (activeTab === 'my_sales' && selectedChannel !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.channel === selectedChannel);
    }

    // 状态配置
    const statusOptions = [
      { value: 'all', label: '全部' },
      { value: 'pending_payment', label: '待付款' },
      { value: 'pending_ship', label: '待发货' },
      { value: 'shipped', label: '已发货' },
      { value: 'completed', label: '已完成' },
      { value: 'after_sales', label: '售后' }
    ] as const;

    // 状态显示配置
    const statusDisplay = {
      pending_payment: { label: '待付款', bgColor: 'bg-orange-50', textColor: 'text-orange-600', borderColor: 'border-orange-200' },
      pending_ship: { label: '待发货', bgColor: 'bg-red-50', textColor: 'text-red-600', borderColor: 'border-red-200' },
      shipped: { label: '已发货', bgColor: 'bg-blue-50', textColor: 'text-blue-600', borderColor: 'border-blue-200' },
      completed: { label: '已完成', bgColor: 'bg-green-50', textColor: 'text-green-600', borderColor: 'border-green-200' },
      after_sales: { label: '售后中', bgColor: 'bg-gray-50', textColor: 'text-gray-600', borderColor: 'border-gray-200' },
      all: { label: '全部', bgColor: 'bg-gray-50', textColor: 'text-gray-600', borderColor: 'border-gray-200' }
    };

    // 订单类型显示
    const orderTypeDisplay = {
      wholesale: { label: '批发囤货', color: 'orange', icon: Box },
      channel_sale: { label: '渠道收单', color: 'blue', icon: Zap },
      direct_submit: { label: '直接递交', color: 'purple', icon: FileText }
    };

    const tabs = [
      { id: 'my_sales', label: '我的收单', icon: ShoppingBag },
      { id: 'team_orders', label: '团队订单', icon: Users },
      { id: 'agent_shipping', label: '旗下出货', icon: Truck }
    ] as const;

    const metrics = [
      { label: '今日收单', value: '¥1.9K' },
      { label: '团队佣金', value: '¥314' },
      { label: '待处理', value: '8' },
      { label: '本月收益', value: '¥12.8K' }
    ];

    return (
      <div className="relative flex h-full flex-col bg-[#F5F7F9]">
        <header className="relative z-20 shrink-0 overflow-hidden rounded-b-[24px] bg-[#CCFF00] p-3 shadow-sm">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-5 -left-5 h-24 w-24 rounded-full bg-white/20 blur-xl" />
          <div className="relative space-y-2">
            <div className="grid grid-cols-3 gap-1 rounded-[13px] bg-black/10 p-0.5" role="group" aria-label="订单视图">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activeTab === id}
                  onClick={() => {
                    setActiveTab(id);
                    setActiveStatus('all');
                    setSelectedChannel('all');
                    setSelectedOrderId(null);
                  }}
                  className={`flex h-8 items-center justify-center gap-1 rounded-[10px] text-[11px] font-black transition-colors ${
                    activeTab === id ? 'bg-black text-[#CCFF00] shadow-sm' : 'text-black/65 hover:text-black'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {metrics.map(({ label, value }, index) => (
                <div key={label} className={`min-w-0 rounded-[14px] border border-black/10 px-2 py-2.5 shadow-sm ${
                  index === 0 ? 'bg-black text-[#CCFF00]' : 'bg-white text-gray-950'
                }`}>
                  <div className={`text-[10px] font-bold ${index === 0 ? 'text-white/65' : 'text-gray-500'}`}>{label}</div>
                  <div className="mt-1 whitespace-nowrap font-mono text-[13px] font-black leading-none">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto">

          <div className="sticky top-0 z-10 space-y-2 bg-[#F5F7F9] px-3 pb-1 pt-2.5">
            {activeTab === 'my_sales' && (
              <section className="space-y-1.5 rounded-2xl border border-gray-200/70 bg-white px-2.5 pb-1.5 pt-2.5 shadow-sm">
                <h2 className="flex items-center gap-1.5 text-[11px] font-black text-gray-700">
                  <Filter className="h-3.5 w-3.5 text-gray-500" />
                  收单渠道
                </h2>
                <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="收单渠道">
                  <button
                    type="button"
                    aria-pressed={selectedChannel === 'all'}
                    onClick={() => setSelectedChannel('all')}
                    className={`shrink-0 rounded-full border px-2.5 py-1.5 text-[10px] font-black transition-colors ${
                      selectedChannel === 'all' ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-700'
                    }`}
                  >
                    全部渠道
                  </button>
                  {Object.entries(channelConfig).map(([key, config]) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selectedChannel === key}
                      onClick={() => setSelectedChannel(key)}
                      className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1.5 text-[10px] font-black transition-colors ${
                        selectedChannel === key ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-700'
                      }`}
                    >
                      <config.icon className="h-3 w-3" />
                      {config.name}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="订单状态">
              {statusOptions.map((status) => {
                const active = activeStatus === status.value;
                const count = getCurrentOrders().filter(order => status.value === 'all' || order.status === status.value).length;
                return (
                  <button
                    key={status.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveStatus(status.value)}
                    className={`flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-[10px] font-black shadow-sm transition-colors ${
                      active ? 'border-black bg-black text-[#CCFF00]' : 'border-gray-200 bg-white text-gray-700'
                    }`}
                  >
                    {status.label}
                    {count > 0 && (
                      <span className={`rounded-full px-1 ${active ? 'bg-white/15' : 'bg-gray-100 text-gray-600'}`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        <div className="space-y-3 px-3 pb-6 pt-2">
          {filteredOrders.length === 0 ? (
            <div className="rounded-2xl border border-gray-200/70 bg-white py-12 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F7F9] text-gray-500">
                <Package className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold text-gray-900 mb-1">暂无订单</p>
              <p className="text-xs text-gray-400">没有符合条件的订单</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-gray-200/70 bg-white p-3 shadow-sm"
              >
                {/* 我的收单 - 订单卡片 */}
                {activeTab === 'my_sales' && (
                  <>
                    <div className="flex items-center gap-3 mb-3">
                      {/* 商品图标 - 与选品中心风格一致 */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F7F9] text-2xl">
                        {order.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-gray-900 mb-1">{order.product}</h3>
                        {/* 渠道标签 */}
                        {order.channel && (
                          <div className="flex items-center gap-2 mb-1">
                            {React.createElement(channelConfig[order.channel].icon, { 
                              className: "w-3 h-3 text-gray-500" 
                            })}
                            <span className="text-xs text-gray-600">{order.channelName}</span>
                          </div>
                        )}
                        {/* 客户信息 */}
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <User className="w-3 h-3" />
                          <span>{order.customer} · {order.customerPhone}</span>
                        </div>
                      </div>
                      {/* 状态徽章 */}
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                        statusDisplay[order.status].bgColor
                      } ${statusDisplay[order.status].textColor}`}>
                        {statusDisplay[order.status].label}
                      </span>
                    </div>

                    {/* 金额和收益 */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex-1 bg-gray-50 rounded-xl p-3">
                        <div className="text-xs text-gray-500 mb-1">订单金额</div>
                        <div className="text-sm font-black text-gray-900">¥{order.amount}</div>
                      </div>
                      <div className="flex-1 bg-blue-50 rounded-xl p-3">
                        <div className="text-xs text-blue-600 mb-1">我的收益</div>
                        <div className="text-sm font-black text-blue-600">+¥{order.myProfit}</div>
                      </div>
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex items-center gap-2">
                      <button type="button" aria-expanded={selectedOrderId === order.id} onClick={() => setSelectedOrderId(selectedOrderId === order.id ? null : order.id)} className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-black py-2 text-xs font-bold text-[#CCFF00]">
                        查看详情
                        <ChevronRight className="h-3 w-3" />
                      </button>
                      {order.status === 'pending_ship' && (
                        <button type="button" disabled className="flex-1 cursor-not-allowed rounded-xl bg-[#F5F7F9] py-2 text-xs font-bold text-gray-500">
                          立即发货
                        </button>
                      )}
                      {order.status === 'pending_payment' && (
                        <button type="button" disabled className="flex-1 cursor-not-allowed rounded-xl bg-[#F5F7F9] py-2 text-xs font-bold text-gray-500">
                          催付款
                        </button>
                      )}
                    </div>

                    {/* 底部信息 */}
                    <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                      <span>订单号：{order.id}</span>
                      <span>{order.time}</span>
                    </div>
                  </>
                )}

                {/* 团队订单 - 订单卡片 */}
                {activeTab === 'team_orders' && (
                  <>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F7F9] text-2xl">
                        {order.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-gray-900 mb-1">{order.product}</h3>
                        {/* 渠道商信息 */}
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-gray-700">{order.agentName}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold">
                            {order.agentLevel}
                          </span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                            order.relation === '直推' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {order.relation}
                          </span>
                        </div>
                        {/* 订单类型和渠道 */}
                        <div className="flex items-center gap-2">
                          {order.orderType && (
                            <span className={`text-[10px] px-2 py-0.5 rounded-lg font-bold flex items-center gap-1 ${
                              order.orderType === 'wholesale' ? 'bg-orange-100 text-orange-700' :
                              order.orderType === 'channel_sale' ? 'bg-blue-100 text-blue-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                              {React.createElement(orderTypeDisplay[order.orderType].icon, { 
                                className: "w-2.5 h-2.5" 
                              })}
                              {orderTypeDisplay[order.orderType].label}
                            </span>
                          )}
                          {order.orderChannelName && (
                            <span className="text-[10px] text-gray-500">
                              {order.orderChannelName}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                        statusDisplay[order.status].bgColor
                      } ${statusDisplay[order.status].textColor}`}>
                        {statusDisplay[order.status].label}
                      </span>
                    </div>

                    {/* 金额和佣金 */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex-1 bg-gray-50 rounded-xl p-3">
                        <div className="text-xs text-gray-500 mb-1">订单金额</div>
                        <div className="text-sm font-black text-gray-900">¥{order.amount}</div>
                      </div>
                      <div className="flex-1 bg-green-50 rounded-xl p-3">
                        <div className="text-xs text-green-600 mb-1">团队佣金</div>
                        <div className="text-sm font-black text-green-600">+¥{order.teamCommission}</div>
                      </div>
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex items-center gap-2">
                      <button type="button" aria-expanded={selectedOrderId === order.id} onClick={() => setSelectedOrderId(selectedOrderId === order.id ? null : order.id)} className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-black py-2 text-xs font-bold text-[#CCFF00]">
                        查看详情
                        <ChevronRight className="h-3 w-3" />
                      </button>
                      <button type="button" disabled className="cursor-not-allowed rounded-xl bg-[#F5F7F9] px-4 py-2 text-xs font-bold text-gray-500">
                        渠道商资料
                      </button>
                    </div>

                    {/* 底部信息 */}
                    <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                      <span>订单号：{order.id}</span>
                      <span>{order.time}</span>
                    </div>
                  </>
                )}

                {/* 旗下渠道商出货 - 订单卡片 */}
                {activeTab === 'agent_shipping' && (
                  <>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F7F9] text-2xl">
                        {order.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-gray-900 mb-1">{order.product}</h3>
                        {/* 渠道商信息 */}
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-gray-700">{order.agentName}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold">
                            {order.agentLevel}
                          </span>
                        </div>
                        {/* 收货人 */}
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <User className="w-3 h-3" />
                          <span>{order.receiver}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                        order.shippingStatus === '配送中' ? 'bg-blue-50 text-blue-600' :
                        order.shippingStatus === '待发货' ? 'bg-orange-50 text-orange-600' :
                        'bg-green-50 text-green-600'
                      }`}>
                        {order.shippingStatus}
                      </span>
                    </div>

                    {/* 物流信息 */}
                    {order.logistics && order.logistics !== '待揽件' && (
                      <div className="bg-blue-50 rounded-xl p-3 mb-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Truck className="w-4 h-4 text-blue-600" />
                          <span className="text-xs font-bold text-blue-900">物流信息</span>
                        </div>
                        <p className="text-xs text-blue-700">{order.logistics}</p>
                      </div>
                    )}

                    {/* 订单金额 */}
                    <div className="bg-gray-50 rounded-xl p-3 mb-3">
                      <div className="text-xs text-gray-500 mb-1">订单金额</div>
                      <div className="text-sm font-black text-gray-900">¥{order.amount}</div>
                    </div>

                    {/* 操作按钮 */}
                    <button type="button" aria-expanded={selectedOrderId === order.id} onClick={() => setSelectedOrderId(selectedOrderId === order.id ? null : order.id)} className="flex w-full items-center justify-center gap-1 rounded-xl bg-black py-2 text-xs font-bold text-[#CCFF00]">
                      查看详情
                      <ChevronRight className="h-3 w-3" />
                    </button>

                    {/* 底部信息 */}
                    <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                      <span>订单号：{order.id}</span>
                      <span>{order.time}</span>
                    </div>
                  </>
                )}
                {selectedOrderId === order.id && (
                  <section className="mt-3 rounded-xl bg-[#F5F7F9] p-3" aria-label="订单详情">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h4 className="text-xs font-black text-gray-900">订单详情</h4>
                      <button type="button" aria-label="关闭订单详情" onClick={() => setSelectedOrderId(null)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-gray-700">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <dl className="space-y-1.5 text-xs">
                      {[
                        ['订单号', order.id],
                        ['商品', order.product],
                        ['订单状态', statusDisplay[order.status].label],
                        ['下单时间', order.time],
                        ['订单金额', `¥${order.amount}`],
                        ['收单渠道', order.channelName],
                        ['客户', order.customer],
                        ['联系电话', order.customerPhone],
                        ['我的收益', order.myProfit != null ? `+¥${order.myProfit}` : undefined],
                        ['渠道商', order.agentName],
                        ['渠道商编号', order.agentId],
                        ['渠道商级别', order.agentLevel],
                        ['推广关系', order.relation],
                        ['订单类型', order.orderType && orderTypeDisplay[order.orderType].label],
                        ['订单渠道', order.orderChannelName ?? (order.orderChannel && channelConfig[order.orderChannel].name)],
                        ['是否批发', order.isWholesale == null ? undefined : order.isWholesale ? '是' : '否'],
                        ['团队佣金', order.teamCommission != null ? `+¥${order.teamCommission}` : undefined],
                        ['收货人', order.receiver],
                        ['出货状态', order.shippingStatus],
                        ['物流信息', order.logistics]
                      ].map(([label, value]) => value != null && (
                        <div key={label} className="flex justify-between gap-3">
                          <dt className="shrink-0 text-gray-500">{label}</dt>
                          <dd className="break-words text-right font-bold text-gray-900">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}
              </div>
            ))
          )}
        </div>
        </div>
      </div>
    );
  }

  // 其他页面保持不变...
  return null;
};
