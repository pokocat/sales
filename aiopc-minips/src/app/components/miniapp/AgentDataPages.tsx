import React, { useState } from 'react';
import { 
  ArrowLeft, FileText, Package, Truck, CheckCircle, Clock, XCircle,
  TrendingUp, DollarSign, Users, ShoppingBag, Store, Video,
  Building, ShoppingCart, User, ChevronRight, Phone, MapPin,
  Play, Crown, Tag, Box, Zap, Filter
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

export const AgentDataPages: React.FC<AgentDataPagesProps> = ({ activePage, setActivePage }) => {
  const [activeTab, setActiveTab] = useState<OrderTab>('my_sales');
  const [activeStatus, setActiveStatus] = useState<OrderStatus>('all');
  const [selectedChannel, setSelectedChannel] = useState<string>('all');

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
      { value: 'all', label: '全部', icon: '📋' },
      { value: 'pending_payment', label: '待付款', icon: '💰' },
      { value: 'pending_ship', label: '待发货', icon: '📦' },
      { value: 'shipped', label: '已发货', icon: '🚚' },
      { value: 'completed', label: '已完成', icon: '✅' },
      { value: 'after_sales', label: '售后', icon: '🔄' }
    ];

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

    return (
      <div className="h-full bg-gray-50">
        {/* 顶部导航 */}
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100">
          <div className="px-4 py-3">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActivePage("workspace")} 
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <h1 className="text-lg font-black">订单中心</h1>
            </div>
          </div>

          {/* 统计卡片 - 与选品中心风格一致 */}
          <div className="px-4 pb-3">
            <div className="bg-white rounded-2xl p-4 border border-gray-100">
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-blue-50 rounded-xl p-3 text-center">
                  <div className="text-lg font-black text-blue-600">¥1.9K</div>
                  <div className="text-[10px] text-gray-600">今日收单</div>
                </div>
                <div className="bg-green-50 rounded-xl p-3 text-center">
                  <div className="text-lg font-black text-green-600">¥314</div>
                  <div className="text-[10px] text-gray-600">团队佣金</div>
                </div>
                <div className="bg-orange-50 rounded-xl p-3 text-center">
                  <div className="text-lg font-black text-orange-600">8</div>
                  <div className="text-[10px] text-gray-600">待处理</div>
                </div>
                <div className="bg-purple-50 rounded-xl p-3 text-center">
                  <div className="text-lg font-black text-purple-600">¥12.8K</div>
                  <div className="text-[10px] text-gray-600">本月收益</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab切换 */}
          <div className="px-4 pb-3">
            <div className="grid grid-cols-3 gap-2 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => {
                  setActiveTab('my_sales');
                  setActiveStatus('all');
                  setSelectedChannel('all');
                }}
                className={`py-2.5 rounded-lg text-[11px] font-black transition-all ${
                  activeTab === 'my_sales'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <ShoppingBag className="w-4 h-4" />
                  <span>我的收单</span>
                </div>
              </button>
              <button
                onClick={() => {
                  setActiveTab('team_orders');
                  setActiveStatus('all');
                  setSelectedChannel('all');
                }}
                className={`py-2.5 rounded-lg text-[11px] font-black transition-all ${
                  activeTab === 'team_orders'
                    ? 'bg-white text-green-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>团队订单</span>
                </div>
              </button>
              <button
                onClick={() => {
                  setActiveTab('agent_shipping');
                  setActiveStatus('all');
                  setSelectedChannel('all');
                }}
                className={`py-2.5 rounded-lg text-[11px] font-black transition-all ${
                  activeTab === 'agent_shipping'
                    ? 'bg-white text-orange-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4" />
                  <span>旗下出货</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* 渠道筛选（仅我的收单显示） */}
        {activeTab === 'my_sales' && (
          <div className="bg-white border-b border-gray-100 px-4 py-3">
            <div className="flex items-center gap-2 mb-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-bold text-gray-700">收单渠道</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <button
                onClick={() => setSelectedChannel('all')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  selectedChannel === 'all'
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                全部渠道
              </button>
              {Object.entries(channelConfig).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => setSelectedChannel(key)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
                    selectedChannel === key
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <config.icon className="w-3 h-3" />
                  {config.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 状态筛选 */}
        <div className="bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {statusOptions.map((status) => {
              const count = getCurrentOrders().filter(o => 
                status.value === 'all' ? true : o.status === status.value
              ).length;
              return (
                <button
                  key={status.value}
                  onClick={() => setActiveStatus(status.value as OrderStatus)}
                  className={`flex-shrink-0 flex flex-col items-center gap-1 px-4 py-2 rounded-xl border-2 transition-all ${
                    activeStatus === status.value
                      ? 'border-black bg-black text-white'
                      : 'border-gray-100 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="text-base">{status.icon}</div>
                  <div className="text-[10px] font-bold whitespace-nowrap">{status.label}</div>
                  {count > 0 && (
                    <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black ${
                      activeStatus === status.value ? 'bg-white text-black' : 'bg-red-500 text-white'
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 订单列表 - 与选品中心商品卡风格一致 */}
        <div className="p-4 space-y-3">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-4xl mx-auto mb-3">
                📭
              </div>
              <p className="text-sm font-bold text-gray-900 mb-1">暂无订单</p>
              <p className="text-xs text-gray-400">没有符合条件的订单</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl p-3 border border-gray-100"
              >
                {/* 我的收单 - 订单卡片 */}
                {activeTab === 'my_sales' && (
                  <>
                    <div className="flex items-center gap-3 mb-3">
                      {/* 商品图标 - 与选品中心风格一致 */}
                      <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-3xl flex-shrink-0">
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
                      <button className="flex-1 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-200 transition-all">
                        查看详情
                      </button>
                      {order.status === 'pending_ship' && (
                        <button className="flex-1 py-2 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-all">
                          立即发货
                        </button>
                      )}
                      {order.status === 'pending_payment' && (
                        <button className="flex-1 py-2 bg-orange-500 text-white text-xs font-bold rounded-lg hover:bg-orange-600 transition-all">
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
                      <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-3xl flex-shrink-0">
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
                      <button className="flex-1 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-1">
                        查看详情
                        <ChevronRight className="w-3 h-3" />
                      </button>
                      <button className="px-4 py-2 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-all">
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
                      <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-3xl flex-shrink-0">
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
                    <button className="w-full py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-1">
                      查看详情
                      <ChevronRight className="w-3 h-3" />
                    </button>

                    {/* 底部信息 */}
                    <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                      <span>订单号：{order.id}</span>
                      <span>{order.time}</span>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // 其他页面保持不变...
  return null;
};
