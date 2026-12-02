import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { toast } from 'sonner';
import {
  ArrowUpRight,
  ArrowLeft,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Crown,
  CreditCard,
  Download,
  FileText,
  Filter,
  Gift,
  Headphones,
  House,
  MessageCircle,
  MoreHorizontal,
  Package,
  Phone,
  Plus,
  Printer,
  QrCode,
  Search,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  TriangleAlert,
  Truck,
  WalletCards,
  X,
  Zap,
} from 'lucide-react';

type StoreRole = 'agent' | 'platform';
type TabKey = 'overview' | 'stores' | 'orders' | 'services';
type PlatformCategory = '全部' | '社交电商' | '传统电商' | '短视频' | '本地生活';
type OverviewMetric = 'orders' | 'gmv';
type OverviewSheet = 'support' | 'value-services' | 'subscription' | null;

interface ChannelStoresManagementProps {
  onBack: () => void;
  role: StoreRole;
}

interface StoreRecord {
  id: string;
  name: string;
  platform: string;
  category: PlatformCategory;
  status: '正常' | '待授权' | '同步异常';
  todayOrders: number;
  weekOrders: number;
  gmv: string;
  products: number;
  scope: StoreRole;
  sync: string;
}

interface PlatformOption {
  id: string;
  name: string;
  category: Exclude<PlatformCategory, '全部'>;
}

const PLATFORM_OPTIONS: PlatformOption[] = [
  { id: 'wechat', name: '微信小店', category: '社交电商' },
  { id: 'douyin', name: '抖音小店', category: '短视频' },
  { id: 'kuaishou', name: '快手小店', category: '短视频' },
  { id: 'taobao', name: '淘宝', category: '传统电商' },
  { id: 'jd', name: '京东', category: '传统电商' },
  { id: 'pdd', name: '拼多多', category: '传统电商' },
  { id: 'xiaohongshu', name: '小红书', category: '社交电商' },
  { id: 'video', name: '视频号小店', category: '短视频' },
  { id: 'meituan', name: '美团闪购', category: '本地生活' },
];

const STORE_RECORDS: StoreRecord[] = [
  { id: 'store-1', name: '我的团购小店', platform: '微信小店', category: '社交电商', status: '正常', todayOrders: 328, weekOrders: 1456, gmv: '¥9.4K', products: 48, scope: 'agent', sync: '2 分钟前' },
  { id: 'store-2', name: '优品生活抖音店', platform: '抖音小店', category: '短视频', status: '正常', todayOrders: 42, weekOrders: 238, gmv: '¥8,920', products: 32, scope: 'platform', sync: '刚刚同步' },
  { id: 'store-3', name: '一个人公司旗舰店', platform: '微信小店', category: '社交电商', status: '正常', todayOrders: 268, weekOrders: 1688, gmv: '¥48,260', products: 128, scope: 'platform', sync: '刚刚同步' },
  { id: 'store-4', name: '增长引擎抖音旗舰店', platform: '抖音小店', category: '短视频', status: '待授权', todayOrders: 0, weekOrders: 0, gmv: '--', products: 86, scope: 'platform', sync: '等待授权' },
  { id: 'store-5', name: '增长引擎京东店', platform: '京东', category: '传统电商', status: '同步异常', todayOrders: 18, weekOrders: 96, gmv: '¥3,420', products: 64, scope: 'platform', sync: '10 分钟前' },
];

const STATUS_STYLE: Record<StoreRecord['status'], string> = {
  正常: 'bg-emerald-50 text-emerald-700',
  待授权: 'bg-amber-50 text-amber-700',
  同步异常: 'bg-rose-50 text-rose-600',
};

export function ChannelStoresIcon({ size = 56 }: { size?: number }) {
  return (
    <div className="flex items-center justify-center rounded-[18px] bg-black" style={{ width: size, height: size }}>
      <Store className="text-[#CCFF00]" style={{ width: size * 0.48, height: size * 0.48 }} />
    </div>
  );
}

function PlatformGlyph({ category, className = '' }: { category: Exclude<PlatformCategory, '全部'>; className?: string }) {
  const Icon = category === '短视频' ? FileText : category === '传统电商' ? ShoppingBag : category === '本地生活' ? House : Store;
  return <Icon className={className} />;
}

export function ChannelStoresManagement({ onBack, role }: ChannelStoresManagementProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [query, setQuery] = useState('');
  const [orderQuery, setOrderQuery] = useState('');
  const [showBindSheet, setShowBindSheet] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [selectedStore, setSelectedStore] = useState<StoreRecord | null>(null);
  const [boundPlatformIds, setBoundPlatformIds] = useState<string[]>([]);
  const [platformCategory, setPlatformCategory] = useState<PlatformCategory>('全部');
  const [bindQuery, setBindQuery] = useState('');
  const [orderStatus, setOrderStatus] = useState<'全部' | '待付款' | '待发货' | '已发货' | '售后'>('全部');
  const [orderPeriod, setOrderPeriod] = useState<'今日' | '本周' | '本月' | '全部'>('今日');
  const [overviewMetric, setOverviewMetric] = useState<OverviewMetric>('orders');
  const [overviewSheet, setOverviewSheet] = useState<OverviewSheet>(null);
  const [selectedPlanId, setSelectedPlanId] = useState('three-stores');
  const [paymentMethod, setPaymentMethod] = useState('微信支付');
  const [subscribedServiceIds, setSubscribedServiceIds] = useState<string[]>(['robot']);

  const baseStores = useMemo(
    () => STORE_RECORDS.filter(store => role === 'platform' || store.scope === 'agent'),
    [role],
  );
  const generatedStores = useMemo(() => boundPlatformIds.map((id, index) => {
    const platform = PLATFORM_OPTIONS.find(item => item.id === id);
    return platform ? {
      id: `bound-${platform.id}`,
      name: `我的${platform.name}`,
      platform: platform.name,
      category: platform.category,
      status: '待授权' as const,
      todayOrders: 0,
      weekOrders: 0,
      gmv: '--',
      products: 0,
      scope: role,
      sync: index === 0 ? '等待授权' : '等待同步',
    } : null;
  }).filter(Boolean) as StoreRecord[], [boundPlatformIds, role]);
  const visibleStores = [...baseStores, ...generatedStores];
  const filteredStores = visibleStores.filter(store => `${store.name}${store.platform}`.includes(query.trim()));
  const existingPlatformIds = new Set(visibleStores.map(store => PLATFORM_OPTIONS.find(platform => platform.name === store.platform)?.id).filter(Boolean));
  const availablePlatforms = PLATFORM_OPTIONS.filter(platform =>
    (platformCategory === '全部' || platform.category === platformCategory)
    && platform.name.includes(bindQuery.trim()),
  );
  const selectedPlatformData = PLATFORM_OPTIONS.find(platform => platform.id === selectedPlatform);
  const storeLimit = role === 'agent' ? 3 : null;
  const pendingOrders = role === 'platform' ? 23 : 5;
  const todayGmv = role === 'platform' ? '¥12.8K' : '¥9.4K';
  const orderCount = role === 'platform' ? 156 : 328;

  const tabs: Array<{ id: TabKey; label: string; icon: typeof BarChart3 }> = [
    { id: 'overview', label: '概览', icon: BarChart3 },
    { id: 'stores', label: '店铺', icon: Store },
    { id: 'orders', label: '订单', icon: FileText },
    { id: 'services', label: role === 'agent' ? '套餐' : '服务', icon: Crown },
  ];

  const orders = [
    { id: 'KTT20260408001', platform: '快团团', customer: '张女士', products: 3, amount: '¥298.00', status: '待发货', time: '2026-04-08 10:23' },
    { id: 'WX20260408016', platform: '微信小店', customer: '李先生', products: 2, amount: '¥158.00', status: '待付款', time: '2026-04-08 09:15' },
    { id: 'DY20260407092', platform: '抖音小店', customer: '王女士', products: 1, amount: '¥399.00', status: '已发货', time: '2026-04-07 18:30' },
    { id: 'JD20260407013', platform: '京东', customer: '赵先生', products: 2, amount: '¥268.00', status: '售后', time: '2026-04-07 15:08' },
  ].filter(order => (orderStatus === '全部' || order.status === orderStatus) && `${order.id}${order.platform}${order.customer}`.includes(orderQuery.trim()));

  const bindSelectedPlatform = () => {
    if (!selectedPlatform || !selectedPlatformData || existingPlatformIds.has(selectedPlatform)) return;
    setBoundPlatformIds(current => [...current, selectedPlatform]);
    setSelectedPlatform(null);
    setShowBindSheet(false);
    setActiveTab('stores');
    toast.success(`${selectedPlatformData.name}已进入授权流程`);
  };

  const topSubtitle = role === 'agent' ? '全渠道统一 · 智能收款 · 数据同步' : '渠道授权 · 店铺运营 · 订单与数据同步';
  const countLabel = storeLimit ? `${visibleStores.length}/${storeLimit}` : `${visibleStores.length}`;
  const overviewTrend = overviewMetric === 'orders'
    ? [
      { label: '周一', value: 148 }, { label: '周二', value: 162 }, { label: '周三', value: 145 },
      { label: '周四', value: 180 }, { label: '周五', value: 215 }, { label: '周六', value: 290 }, { label: '周日', value: 486 },
    ]
    : [
      { label: '周一', value: 3.2 }, { label: '周二', value: 3.8 }, { label: '周三', value: 3.4 },
      { label: '周四', value: 4.6 }, { label: '周五', value: 5.7 }, { label: '周六', value: 7.8 }, { label: '周日', value: 12.8 },
    ];
  const platformShare = role === 'agent'
    ? [{ name: '快团团', value: 68, color: '#FF6B3D' }, { name: '微信小店', value: 32, color: '#05B823' }]
    : [{ name: '微信小店', value: 62, color: '#07B82A' }, { name: '抖音小店', value: 38, color: '#151515' }];
  const trendLabel = overviewMetric === 'orders' ? '订单趋势' : 'GMV 趋势';
  const trendFormat = (value: number) => overviewMetric === 'orders' ? `${value}` : `¥${value}K`;
  const quickActions = role === 'agent'
    ? [
      { label: '店铺额度', value: countLabel, detail: '还可绑定店铺', icon: Store, action: () => setActiveTab('stores'), className: 'border-[#CCFF00]/35 bg-white/[0.05] text-[#CCFF00]' },
      { label: '专属客服', value: '在线中', detail: '7 x 24 小时响应', icon: Headphones, action: () => setOverviewSheet('support'), className: 'border-[#CCFF00]/35 bg-white/[0.05] text-[#CCFF00]' },
      { label: '增值服务', value: '全部服务', detail: '按需订阅开通', icon: Sparkles, action: () => setOverviewSheet('value-services'), className: 'border-violet-400/50 bg-violet-500/10 text-violet-300' },
    ]
    : [
      { label: '店铺额度', value: countLabel, detail: '已接入渠道', icon: Store, action: () => setActiveTab('stores'), className: 'border-[#CCFF00]/35 bg-white/[0.05] text-[#CCFF00]' },
      { label: '授权审批', value: '2 项待处理', detail: '需要确认', icon: ShieldCheck, action: () => setActiveTab('services'), className: 'border-[#CCFF00]/35 bg-white/[0.05] text-[#CCFF00]' },
      { label: '增值服务', value: '已开通', detail: '监控与告警', icon: Sparkles, action: () => setOverviewSheet('value-services'), className: 'border-violet-400/50 bg-violet-500/10 text-violet-300' },
    ];
  const plans = [
    { id: 'single-store', name: '单店版', price: 1980, description: '开通 1 个收单渠道', tags: ['1个店铺', '基础数据', '标准客服'], tone: 'bg-slate-700/70 border-slate-500/40' },
    { id: 'three-stores', name: '3 店套餐', price: 4980, description: '开通 3 个收单渠道', tags: ['3个店铺', '高级数据', '优先客服', '省16%'], tone: 'bg-blue-600 border-[#CCFF00]' },
    { id: 'all-stores', name: '全开套餐', price: 12800, description: '200+ 平台不限店铺数', tags: ['不限店铺', 'AI数据', '专属客服', '全平台支持'], tone: 'bg-slate-950 border-slate-700' },
  ];
  const selectedPlan = plans.find(plan => plan.id === selectedPlanId) ?? plans[1];
  const valueServices = [
    { id: 'robot', name: '收单机器人', description: 'AI 智能托管，24 小时自动处理订单', price: '¥399', icon: Bot, color: 'bg-fuchsia-500' },
    { id: 'shipping', name: '智能发货', description: 'AI 智能分单，自动选择最优物流', price: '¥99', icon: Zap, color: 'bg-amber-500' },
    { id: 'report', name: '高级报表', description: '可视化数据大屏，多维度分析', price: '¥199', icon: BarChart3, color: 'bg-sky-500' },
    { id: 'ai-support', name: 'AI 客服', description: '24 小时智能客服，自动回复', price: '¥299', icon: MessageCircle, color: 'bg-pink-500' },
    { id: 'finance', name: '财务管理', description: '自动对账、财务报表一键导出', price: '¥149', icon: WalletCards, color: 'bg-emerald-500' },
  ];
  const toggleService = (serviceId: string) => setSubscribedServiceIds(current => current.includes(serviceId) ? current.filter(item => item !== serviceId) : [...current, serviceId]);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#F4F6F8] text-[#0A0A0A]">
      <section className="shrink-0 rounded-b-[34px] bg-[#CCFF00] px-4 pb-5 pt-5 shadow-[0_5px_14px_rgba(0,0,0,0.11)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3"><button type="button" aria-label="返回工作台" onClick={onBack} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-sm"><ArrowLeft className="h-5 w-5" /></button><div className="min-w-0"><h2 className="text-[20px] font-black">多平台管理</h2><p className="mt-0.5 truncate text-[10px] font-bold text-black/65">{topSubtitle}</p></div></div>
          <div className="flex h-[70px] w-[70px] shrink-0 flex-col items-center justify-center rounded-full border border-black/10 bg-white/75"><span className="text-[10px] font-bold text-black/55">已绑定</span><span className="mt-0.5 text-xl font-black">{visibleStores.length}</span></div>
        </div>
        <nav className="mt-4 grid grid-cols-4 gap-1 rounded-[18px] bg-black/10 p-1.5" aria-label="店铺管理导航">
          {tabs.map(tab => { const Icon = tab.icon; return <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`flex h-11 items-center justify-center gap-1 rounded-[14px] text-[10px] font-black transition-colors ${activeTab === tab.id ? 'bg-black text-[#CCFF00] shadow-sm' : 'text-black/50'}`}><Icon className="h-4 w-4" />{tab.label}</button>; })}
        </nav>
        {(activeTab === 'stores' || activeTab === 'orders') && <div className="mt-3 flex gap-2 rounded-[17px] bg-black/10 p-2"><div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[12px] bg-white/90 px-3"><Search className="h-4 w-4 text-black/45" /><input value={activeTab === 'stores' ? query : orderQuery} onChange={event => activeTab === 'stores' ? setQuery(event.target.value) : setOrderQuery(event.target.value)} placeholder={activeTab === 'stores' ? '搜索店铺名称' : '搜索订单号/商品/买家'} className="min-w-0 flex-1 bg-transparent text-[11px] font-bold outline-none placeholder:text-black/35" /></div><button type="button" onClick={() => toast.info('可按平台、状态和时间筛选')} className="flex h-10 items-center gap-1 rounded-[12px] bg-black/10 px-3 text-[10px] font-black"><Filter className="h-4 w-4" />筛选</button></div>}
      </section>

      <main className="flex-1 overflow-y-auto px-4 py-5">
        {activeTab === 'overview' && <div className="space-y-5">
          <section className="rounded-[24px] bg-[#090909] p-5 text-white shadow-[0_12px_24px_rgba(0,0,0,0.14)]">
            <div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#CCFF00] text-black"><Crown className="h-7 w-7" /></div><div className="min-w-0"><p className="text-[16px] font-black">{role === 'agent' ? '某某收单通' : '平台渠道服务'} <span className="text-[#CCFF00]">{role === 'agent' ? '专业版' : '企业版'}</span></p><p className="mt-1 text-[10px] font-bold text-white/65">{role === 'agent' ? '到期时间：2026年12月31日' : '渠道 API 接入与统一订单服务'}</p><p className="mt-1 text-[10px] font-black text-[#CCFF00]">{role === 'agent' ? '剩余 265 天' : '服务运行正常'}</p></div></div><button type="button" onClick={() => role === 'agent' ? setOverviewSheet('subscription') : setActiveTab('services')} className="shrink-0 rounded-full bg-[#CCFF00] px-3 py-2 text-[10px] font-black text-black">{role === 'agent' ? '续费/升级' : '服务配置'}</button></div>
            <div className="mt-4 grid grid-cols-3 gap-2">{quickActions.map(item => { const Icon = item.icon; return <button key={item.label} type="button" onClick={item.action} className={`rounded-[15px] border p-2.5 text-left transition-transform active:scale-[0.98] ${item.className}`}><p className="flex items-center gap-1 text-[8px] font-bold text-white/60"><Icon className="h-3 w-3" />{item.label}</p><p className="mt-1 text-[13px] font-black">{item.value}</p><p className="mt-1 text-[8px] text-white/45">{item.detail}</p></button>; })}</div>
            <button type="button" onClick={() => setActiveTab('stores')} className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-[14px] border border-white/15 bg-white/[0.04] text-[11px] font-black">{role === 'agent' ? '查看绑定店铺' : '查看渠道店铺'}<ChevronRight className="h-4 w-4" /></button>
          </section>

          <section><div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2"><h3 className="text-[16px] font-black">待办事项</h3><span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-black text-white">{pendingOrders + 22}</span></div><button type="button" onClick={() => setActiveTab('orders')} className="text-[10px] font-black text-gray-500">查看全部 <ChevronRight className="inline h-3.5 w-3.5" /></button></div><div className="flex gap-3 overflow-x-auto pb-1">{[{ label: '新订单待处理', detail: '需分类处理', value: 23, icon: Package }, { label: '传输失败', detail: '待重新处理', value: 3, icon: TriangleAlert }, { label: '传输中队列', detail: '等待确认', value: 7, icon: Clock3 }].map(item => { const Icon = item.icon; return <button key={item.label} type="button" onClick={() => setActiveTab('orders')} className="min-w-[136px] flex-1 rounded-[18px] bg-white p-3 text-left shadow-[0_3px_10px_rgba(0,0,0,0.07)]"><div className="flex items-center justify-between"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2FFD2]"><Icon className="h-4 w-4" /></span><span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#CCFF00] px-1.5 text-[11px] font-black">{item.value}</span></div><p className="mt-3 text-[12px] font-black">{item.label}</p><p className="mt-1 text-[9px] font-bold text-gray-400">{item.detail}</p></button>; })}</div></section>

          <section className="grid grid-cols-3 gap-3">{[{ label: '订单量', value: orderCount, trend: '+23%' }, { label: 'GMV（成交额）', value: todayGmv, trend: '+8%' }, { label: '转化率', value: '68%', trend: '+5%' }].map(item => <div key={item.label} className="rounded-[20px] bg-white p-4 shadow-[0_3px_10px_rgba(0,0,0,0.04)]"><p className="text-[9px] font-bold text-gray-400">{item.label}</p><p className="mt-3 text-[20px] font-black">{item.value}</p><p className="mt-2 flex items-center gap-0.5 text-[9px] font-black text-emerald-600"><ArrowUpRight className="h-3 w-3" />{item.trend}</p></div>)}</section>

          <section className="rounded-[24px] bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,0.05)]" aria-label="渠道经营数据分析">
            <div className="flex gap-2 border-b border-black/8 pb-3">
              {([{ id: 'orders', label: '订单趋势', icon: Package }, { id: 'gmv', label: 'GMV 趋势', icon: CircleDollarSign }] as const).map(item => {
                const Icon = item.icon;
                const isActive = overviewMetric === item.id;
                return <button key={item.id} type="button" onClick={() => setOverviewMetric(item.id)} className={`flex h-11 items-center gap-2 rounded-[14px] px-4 text-[12px] font-black transition-colors ${isActive ? 'bg-black text-[#CCFF00]' : 'bg-[#F7F8F9] text-gray-500'}`}><Icon className="h-4 w-4" />{item.label}</button>;
              })}
            </div>
            <div className="pt-4" aria-label={trendLabel}>
              <div className="mb-2 flex items-center justify-between"><p className="text-[11px] font-black text-gray-500">近 7 天{trendLabel}</p><p className="text-[10px] font-black text-emerald-600">较上周 +{overviewMetric === 'orders' ? '23%' : '8%'}</p></div>
              <div className="h-[206px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={overviewTrend} margin={{ top: 16, right: 4, left: -16, bottom: 0 }}>
                    <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#9AA1AB', fontSize: 10, fontWeight: 700 }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9AA1AB', fontSize: 10, fontWeight: 700 }} tickFormatter={trendFormat} width={42} domain={[0, 'auto']} />
                    <Tooltip cursor={{ stroke: '#DDE1E7', strokeDasharray: '3 3' }} formatter={(value: number) => [trendFormat(value), trendLabel]} contentStyle={{ borderRadius: 12, border: '1px solid #E6E8EB', boxShadow: '0 6px 18px rgba(0,0,0,0.08)', fontSize: 11, fontWeight: 700 }} />
                    <Line type="monotone" dataKey="value" stroke="#B9FF00" strokeWidth={4} dot={false} activeDot={{ r: 5, fill: '#B9FF00', stroke: '#0A0A0A', strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-4 border-t border-black/8 pt-4">
              <div><p className="text-[12px] font-black text-gray-500">平台占比</p><div className="mt-2 h-[132px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={platformShare} dataKey="value" nameKey="name" innerRadius={38} outerRadius={62} paddingAngle={3} stroke="none">{platformShare.map(item => <Cell key={item.name} fill={item.color} />)}</Pie></PieChart></ResponsiveContainer></div><div className="space-y-1.5">{platformShare.map(item => <div key={item.name} className="flex items-center justify-between text-[10px] font-bold"><span className="flex items-center gap-1.5 text-gray-500"><i className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />{item.name}</span><span className="text-black">{item.value}%</span></div>)}</div></div>
              <div><p className="text-[12px] font-black text-gray-500">关键指标</p><div className="mt-2 space-y-2"><div className="rounded-[15px] bg-[#F7F8F9] p-3"><p className="text-[9px] font-bold text-gray-400">总订单</p><p className="mt-1 text-[22px] font-black">{role === 'agent' ? '1456' : '2,468'}</p><p className="mt-1 flex items-center gap-0.5 text-[9px] font-black text-emerald-600"><ArrowUpRight className="h-3 w-3" />+18.5%</p></div><div className="rounded-[15px] bg-[#F7F8F9] p-3"><p className="text-[9px] font-bold text-gray-400">客单价</p><p className="mt-1 text-[22px] font-black">{role === 'agent' ? '¥195' : '¥236'}</p><p className="mt-1 flex items-center gap-0.5 text-[9px] font-black text-rose-500"><ArrowUpRight className="h-3 w-3 rotate-90" />-3.2%</p></div></div></div>
            </div>
          </section>
        </div>}

        {activeTab === 'stores' && <div className="space-y-4"><div className="flex items-center justify-between"><h3 className="text-[17px] font-black">已绑定店铺 <span className="text-black/65">({countLabel})</span></h3><button type="button" onClick={() => setShowBindSheet(true)} className="text-[10px] font-black text-gray-500">管理全部</button></div>{filteredStores.map(store => <button key={store.id} type="button" onClick={() => setSelectedStore(store)} className="w-full rounded-[24px] bg-white p-4 text-left shadow-[0_3px_12px_rgba(0,0,0,0.06)]"><div className="flex items-start gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#F4F6F8] text-black"><PlatformGlyph category={store.category} className="h-6 w-6" /></span><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><p className="truncate text-[14px] font-black">{store.name}</p><MoreHorizontal className="h-5 w-5 shrink-0 text-gray-400" /></div><p className="mt-1 text-[10px] font-bold text-gray-400">{store.platform}</p></div></div><div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-[14px] bg-[#F8F9FA] p-3"><p className="text-[9px] font-bold text-gray-400">今日订单</p><p className="mt-1 text-[20px] font-black">{store.todayOrders}</p></div><div className="rounded-[14px] bg-[#F8F9FA] p-3"><p className="text-[9px] font-bold text-gray-400">本周订单</p><p className="mt-1 text-[20px] font-black">{store.weekOrders}</p></div></div><div className="mt-4 flex items-center justify-between text-[10px] font-bold text-gray-500"><span className="flex items-center gap-2"><i className={`h-2.5 w-2.5 rounded-full ${store.status === '正常' ? 'bg-emerald-400' : store.status === '待授权' ? 'bg-amber-400' : 'bg-rose-400'}`} />{store.status} · {store.sync}</span><ChevronRight className="h-5 w-5 text-gray-400" /></div></button>)}{(!storeLimit || visibleStores.length < storeLimit) && <button type="button" onClick={() => setShowBindSheet(true)} className="flex min-h-[176px] w-full flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-gray-200 bg-transparent text-gray-400"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-white"><Store className="h-6 w-6" /></span><p className="mt-3 text-[14px] font-black">+ 绑定新店铺</p><p className="mt-2 text-[10px] font-bold">{storeLimit ? `还可绑定 ${Math.max(storeLimit - visibleStores.length, 0)} 个店铺` : '接入新的销售渠道'}</p></button>}<div className="rounded-[20px] bg-white p-4 text-left"><div className="flex items-start gap-3"><TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" /><div><p className="text-[12px] font-black">温馨提示</p><p className="mt-2 text-[10px] font-medium leading-5 text-gray-500">支持绑定微信小店、淘宝、京东、抖音、拼多多等主流电商平台，实现多渠道订单统一管理和发货。</p></div></div></div></div>}

        {activeTab === 'orders' && <div className="space-y-4"><div className="flex gap-2 overflow-x-auto">{(['今日', '本周', '本月', '全部'] as const).map(period => <button key={period} type="button" onClick={() => setOrderPeriod(period)} className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-black ${orderPeriod === period ? 'bg-black text-[#CCFF00]' : 'bg-white text-gray-500 shadow-sm'}`}>{period}</button>)}<button type="button" onClick={() => toast.info('已切换为全部平台订单')} className="ml-auto flex shrink-0 items-center gap-1 rounded-lg bg-white px-3 py-2 text-[10px] font-black shadow-sm">全部平台<ChevronRight className="h-3.5 w-3.5 rotate-90" /></button></div><div className="grid grid-cols-4 gap-2">{[{ label: '待处理', value: pendingOrders, icon: Clock3 }, { label: '售后', value: 5, icon: TriangleAlert }, { label: '订单量', value: orderCount, icon: Package }, { label: 'GMV', value: '12.8K', icon: CircleDollarSign }].map(item => { const Icon = item.icon; return <div key={item.label} className="rounded-[18px] bg-white p-2.5 shadow-sm"><Icon className="h-4 w-4 text-gray-500" /><p className="mt-3 text-[9px] font-bold text-gray-400">{item.label}</p><p className="mt-1 text-[17px] font-black">{item.value}</p></div>; })}</div><div className="flex items-center justify-between"><p className="text-[13px] font-black">共 {orders.length} 条订单</p><div className="flex gap-2"><button type="button" onClick={() => toast.success('订单数据已导出')} className="flex h-9 items-center gap-1 rounded-xl border border-gray-200 bg-white px-2.5 text-[10px] font-black"><Download className="h-4 w-4" />导出</button><button type="button" onClick={() => toast.success('打印任务已创建')} className="flex h-9 items-center gap-1 rounded-xl border border-gray-200 bg-white px-2.5 text-[10px] font-black"><Printer className="h-4 w-4" />打印</button></div></div><div className="flex gap-2 overflow-x-auto pb-1">{(['全部', '待付款', '待发货', '已发货', '售后'] as const).map(status => <button key={status} type="button" onClick={() => setOrderStatus(status)} className={`shrink-0 rounded-full px-4 py-2 text-[10px] font-black ${orderStatus === status ? 'bg-black text-[#CCFF00]' : 'bg-white text-gray-500 shadow-sm'}`}>{status}{status === '全部' ? ` (${orderCount})` : ''}</button>)}</div>{orders.map(order => <article key={order.id} className="rounded-[22px] border border-[#CCFF00] bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,0.04)]"><div className="flex items-center justify-between gap-2"><div className="min-w-0"><p className="text-[10px] font-bold text-gray-400">{order.platform}</p><p className="mt-1 truncate text-[14px] font-black">{order.id}</p></div><span className={`rounded-full px-3 py-1.5 text-[10px] font-black ${order.status === '待发货' ? 'bg-blue-50 text-blue-600' : order.status === '售后' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-700'}`}>{order.status}</span></div><div className="my-3 h-px bg-gray-100" /><div className="flex items-center justify-between"><div><p className="text-[12px] font-black">{order.customer}</p><p className="mt-1 text-[10px] font-bold text-gray-400">{order.time}</p></div><p className="text-[11px] font-bold text-gray-500">{order.products} 件商品</p></div><div className="mt-4 flex items-end justify-between"><div><p className="text-[10px] text-gray-400">订单金额</p><p className="mt-1 text-[22px] font-black">{order.amount}</p></div><div className="flex gap-2"><button type="button" onClick={() => toast.info(`已打开订单 ${order.id} 详情`)} className="rounded-xl bg-[#CCFF00] px-3 py-2 text-[10px] font-black">详情</button><button type="button" onClick={() => toast.info('已打开订单联系入口')} className="rounded-xl border border-gray-200 px-3 py-2 text-[10px] font-black">联系</button></div></div></article>)}</div>}

        {activeTab === 'services' && <div className="space-y-4"><section className="rounded-[24px] bg-black p-5 text-white"><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#CCFF00] text-black"><Crown className="h-6 w-6" /></span><div><p className="text-[16px] font-black">{role === 'agent' ? '某某收单通 专业版' : '平台渠道服务 企业版'}</p><p className="mt-1 text-[10px] font-bold text-white/55">{role === 'agent' ? '订单、收款、库存和数据协同' : '渠道 API、授权、订单同步与异常监控'}</p></div></div><button type="button" onClick={() => toast.info(role === 'agent' ? '已打开套餐升级方案' : '已打开渠道服务配置')} className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-[14px] bg-[#CCFF00] text-[11px] font-black text-black">{role === 'agent' ? '查看套餐与升级' : '管理渠道服务'}<ChevronRight className="h-4 w-4" /></button></section><section className="rounded-[22px] bg-white p-4"><h3 className="text-[14px] font-black">{role === 'agent' ? '服务权益' : '渠道能力'}</h3><div className="mt-3 space-y-2">{(role === 'agent' ? ['店铺授权与订单同步', '统一收款与对账', '库存同步提醒', '专属客服支持'] : ['渠道 API 接入配置', '店铺授权审批', '全平台订单同步', '异常监控与告警']).map((item, index) => <button key={item} type="button" onClick={() => toast.info(`已打开${item}`)} className="flex w-full items-center justify-between rounded-[14px] bg-[#F7F8F9] px-3 py-3 text-left"><span className="flex items-center gap-2 text-[11px] font-black"><CheckCircle2 className="h-4 w-4 text-emerald-500" />{item}</span>{index === 0 ? <span className="rounded bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black">已开通</span> : <ChevronRight className="h-4 w-4 text-gray-300" />}</button>)}</div></section><button type="button" onClick={() => toast.info('客服入口已打开')} className="flex h-11 w-full items-center justify-center gap-2 rounded-[14px] border border-gray-200 bg-white text-[11px] font-black"><Headphones className="h-4 w-4" />联系客服</button></div>}
      </main>

      <AnimatePresence>
        {showBindSheet && <><motion.button type="button" aria-label="关闭绑定新店铺" onClick={() => setShowBindSheet(false)} className="fixed inset-0 z-40 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.section aria-label="绑定新店铺" className="fixed bottom-0 left-0 right-0 z-50 max-h-[82vh] overflow-y-auto rounded-t-[30px] bg-white" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 26, stiffness: 240 }}><div className="sticky top-0 z-10 border-b border-gray-100 bg-white px-5 py-4"><div className="flex items-center justify-between"><div><p className="text-[20px] font-black">绑定新店铺</p><p className="mt-1 text-[10px] font-bold text-gray-400">选择平台并完成授权后，即可统一管理订单</p></div><button type="button" aria-label="关闭" onClick={() => setShowBindSheet(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F6F7]"><X className="h-5 w-5" /></button></div></div><div className="space-y-4 p-5"><div className="flex h-12 items-center gap-2 rounded-[16px] border border-gray-200 px-3"><Search className="h-5 w-5 text-gray-400" /><input value={bindQuery} onChange={event => setBindQuery(event.target.value)} placeholder="搜索平台（淘宝、抖音、京东…）" className="min-w-0 flex-1 bg-transparent text-[12px] font-bold outline-none placeholder:text-gray-400" /></div><div className="flex gap-2 overflow-x-auto">{(['全部', '社交电商', '传统电商', '短视频', '本地生活'] as PlatformCategory[]).map(category => <button key={category} type="button" onClick={() => setPlatformCategory(category)} className={`shrink-0 rounded-full px-4 py-2 text-[10px] font-black ${platformCategory === category ? 'bg-black text-[#CCFF00]' : 'bg-[#F3F4F6] text-gray-500'}`}>{category}</button>)}</div><div className="space-y-2">{availablePlatforms.map(platform => { const isBound = existingPlatformIds.has(platform.id); const selected = selectedPlatform === platform.id; return <button key={platform.id} type="button" disabled={isBound} onClick={() => setSelectedPlatform(platform.id)} className={`flex w-full items-center gap-3 rounded-[18px] border p-3 text-left disabled:cursor-default ${isBound ? 'border-transparent bg-[#F7F8F9] opacity-65' : selected ? 'border-black bg-[#F7FFE7]' : 'border-gray-200 bg-white'}`}><span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white shadow-sm"><PlatformGlyph category={platform.category} className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="block text-[13px] font-black">{platform.name}</span><span className="mt-1 block text-[10px] font-bold text-gray-400">{platform.category}</span></span>{isBound ? <span className="rounded-full bg-emerald-100 px-2 py-1 text-[9px] font-black text-emerald-600">已绑定</span> : selected ? <Check className="h-5 w-5 text-black" /> : <ChevronRight className="h-5 w-5 text-gray-400" />}</button>; })}</div><button type="button" disabled={!selectedPlatform || (selectedPlatform ? existingPlatformIds.has(selectedPlatform) : false)} onClick={bindSelectedPlatform} className="sticky bottom-0 flex h-12 w-full items-center justify-center gap-2 rounded-[15px] bg-black text-[12px] font-black text-[#CCFF00] disabled:bg-gray-100 disabled:text-gray-400"><CheckCircle2 className="h-4 w-4" />提交授权绑定</button></div></motion.section></>}
        {overviewSheet === 'support' && <><motion.button type="button" aria-label="关闭专属客服" onClick={() => setOverviewSheet(null)} className="fixed inset-0 z-40 bg-black/55" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.section aria-label="专属客服" className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] overflow-y-auto rounded-t-[30px] bg-[#030303] px-4 pb-7 pt-5 text-white" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 26, stiffness: 240 }}><div className="flex items-center justify-between border-b border-[#CCFF00]/45 pb-5"><h3 className="text-[20px] font-black text-[#CCFF00]">专属客服</h3><button type="button" aria-label="关闭" onClick={() => setOverviewSheet(null)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10"><X className="h-5 w-5" /></button></div><div className="mt-4 rounded-[22px] border border-[#CCFF00]/45 bg-gradient-to-br from-[#28351e] to-[#070907] p-4"><div className="flex items-center gap-3"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#CCFF00] text-black"><Headphones className="h-8 w-8" /></span><div><p className="text-[17px] font-black">专属客服 · 小智</p><p className="mt-1 text-[11px] font-bold text-white/55">工号：CS-9527</p><p className="mt-2 flex items-center gap-1.5 text-[11px] font-black text-emerald-400"><i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />在线中</p></div></div><div className="mt-4 grid grid-cols-3 gap-2">{[{ value: '24小时', label: '在线时间' }, { value: '98%', label: '满意度' }, { value: '<3分钟', label: '响应时间' }].map(item => <div key={item.label} className="rounded-[16px] bg-black/40 px-2 py-3 text-center"><p className="text-[16px] font-black text-[#CCFF00]">{item.value}</p><p className="mt-1 text-[9px] font-bold text-white/55">{item.label}</p></div>)}</div></div><div className="mt-5 flex items-center gap-2"><Zap className="h-5 w-5 text-[#CCFF00]" /><p className="text-[15px] font-black">联系方式</p></div><div className="mt-3 space-y-3"><button type="button" onClick={() => toast.info('客服微信二维码已打开')} className="flex w-full items-center gap-3 rounded-[20px] bg-[#05B848] p-4 text-left"><span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-white/20"><QrCode className="h-6 w-6" /></span><span className="min-w-0 flex-1"><span className="block text-[14px] font-black">微信客服</span><span className="mt-1 block text-[10px] font-bold text-white/75">扫码添加客服微信</span></span><ChevronRight className="h-6 w-6" /></button><button type="button" onClick={() => toast.success('已发起在线客服会话')} className="flex w-full items-center gap-3 rounded-[20px] bg-[#2563EB] p-4 text-left"><span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-white/20"><MessageCircle className="h-6 w-6" /></span><span className="min-w-0 flex-1"><span className="block text-[14px] font-black">在线客服</span><span className="mt-1 block text-[10px] font-bold text-white/75">立即开始对话</span></span><ChevronRight className="h-6 w-6" /></button><button type="button" onClick={() => toast.info('客服电话：400-888-9527')} className="flex w-full items-center gap-3 rounded-[20px] bg-[#37445A] p-4 text-left"><span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-white/15"><Phone className="h-6 w-6" /></span><span className="min-w-0 flex-1"><span className="block text-[14px] font-black">电话客服</span><span className="mt-1 block text-[10px] font-bold text-white/75">400-888-9527</span></span><ChevronRight className="h-6 w-6" /></button></div><div className="mt-5 rounded-[20px] border border-white/15 bg-white/[0.05] p-4"><div className="flex items-center gap-2"><Clock3 className="h-5 w-5 text-[#CCFF00]" /><p className="text-[14px] font-black">服务时间</p></div><p className="mt-2 text-[11px] font-bold leading-5 text-white/60">专属客服：7 x 24 小时全天在线<br />电话客服：周一至周日 9:00-21:00</p></div></motion.section></>}
        {overviewSheet === 'value-services' && <><motion.button type="button" aria-label="关闭增值服务" onClick={() => setOverviewSheet(null)} className="fixed inset-0 z-40 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.section aria-label="增值服务" className="fixed bottom-0 left-0 right-0 z-50 max-h-[92vh] overflow-y-auto rounded-t-[30px] bg-white px-4 pb-7 pt-5" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 26, stiffness: 240 }}><div className="flex items-start justify-between border-b border-gray-100 pb-5"><div><p className="text-[20px] font-black">增值服务</p><p className="mt-1 text-[11px] font-bold text-gray-500">提升业务效率的专业服务</p></div><button type="button" aria-label="关闭" onClick={() => setOverviewSheet(null)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F6F7]"><X className="h-5 w-5" /></button></div><div className="mt-4 rounded-[20px] bg-gradient-to-br from-[#8B2DFF] via-[#BE33EA] to-[#E92372] p-4 text-white"><div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[15px] font-black"><Sparkles className="h-5 w-5" />限时优惠</span><span className="text-[10px] font-bold text-white/75">截止 2026-08-31</span></div><p className="mt-4 text-[13px] font-bold">新用户首月 <span className="text-[23px] font-black">5折</span> 体验所有增值服务</p></div><div className="mt-5 flex items-center justify-between"><h3 className="text-[16px] font-black">全部服务</h3><span className="text-[10px] font-bold text-gray-400">可单独订阅</span></div><div className="mt-3 space-y-3">{valueServices.map(service => { const Icon = service.icon; const subscribed = subscribedServiceIds.includes(service.id); return <div key={service.id} className={`flex items-center gap-3 rounded-[19px] border p-3 ${subscribed ? 'border-fuchsia-200 bg-fuchsia-50' : 'border-gray-100 bg-white'}`}><span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] ${service.color} text-white`}><Icon className="h-6 w-6" /></span><div className="min-w-0 flex-1"><p className="text-[14px] font-black">{service.name}{service.id === 'robot' && <span className="ml-1.5 rounded-full bg-fuchsia-500 px-1.5 py-0.5 text-[8px] text-white">热门</span>}</p><p className="mt-1 truncate text-[10px] font-bold text-gray-400">{service.description}</p></div><div className="text-right"><p className="text-[18px] font-black">{service.price}<span className="text-[10px] font-bold text-gray-400">/月</span></p><button type="button" onClick={() => toggleService(service.id)} className={`mt-2 rounded-[10px] px-3 py-1.5 text-[10px] font-black ${subscribed ? 'bg-[#CCFF00] text-black' : 'bg-black text-white'}`}>{subscribed ? '已开通' : '订阅'}</button></div></div>; })}</div><button type="button" onClick={() => setOverviewSheet('subscription')} className="mt-5 flex w-full items-center justify-between rounded-[18px] border border-amber-300 bg-amber-50 px-4 py-3 text-left"><span className="flex items-center gap-2 text-[12px] font-black"><Gift className="h-5 w-5 text-amber-500" />组合套餐更优惠</span><span className="rounded-[10px] bg-amber-500 px-3 py-2 text-[10px] font-black text-white">查看套餐</span></button><div className="mt-5 grid grid-cols-4 gap-2">{[{ label: '随时取消', icon: CheckCircle2 }, { label: '数据安全', icon: ShieldCheck }, { label: '专属客服', icon: Headphones }, { label: '免费试用', icon: Sparkles }].map(item => { const Icon = item.icon; return <div key={item.label} className="rounded-[16px] bg-[#F7F8F9] px-2 py-3 text-center"><Icon className="mx-auto h-5 w-5 text-[#00A83B]" /><p className="mt-2 text-[9px] font-black">{item.label}</p></div>; })}</div></motion.section></>}
        {overviewSheet === 'subscription' && <>
          <motion.button type="button" aria-label="关闭续费升级套餐" onClick={() => setOverviewSheet(null)} className="fixed inset-0 z-40 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.section aria-label="续费升级套餐" className="fixed bottom-0 left-0 right-0 z-50 max-h-[92vh] overflow-y-auto rounded-t-[30px] bg-[#05070B] px-4 pb-7 pt-5 text-white" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 26, stiffness: 240 }}>
            <div className="flex items-start justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#CCFF00] text-black"><Crown className="h-6 w-6" /></span><div><p className="text-[19px] font-black">续费/升级套餐</p><p className="mt-1 text-[10px] font-bold text-white/55">选择套餐并完成支付</p></div></div>
              <button type="button" aria-label="关闭" onClick={() => setOverviewSheet(null)} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-4 space-y-3">
              {plans.map(plan => {
                const selected = plan.id === selectedPlanId;
                return <button key={plan.id} type="button" onClick={() => setSelectedPlanId(plan.id)} className={`relative w-full rounded-[20px] border p-4 text-left transition-colors ${selected ? 'border-[#CCFF00] bg-[#1857D7]' : `${plan.tone} text-white`}`}>
                  {plan.id === 'three-stores' && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#CCFF00] px-3 py-1 text-[9px] font-black text-black">推荐</span>}
                  {plan.id === 'all-stores' && <span className="absolute -top-3 right-4 rounded-full bg-fuchsia-500 px-3 py-1 text-[9px] font-black text-white">旗舰</span>}
                  <div className="flex items-start justify-between gap-3"><div><p className="text-[18px] font-black">{plan.name}</p><p className="mt-1 text-[11px] font-bold text-white/75">{plan.description}</p></div><div className="flex items-center gap-2"><p className="text-[22px] font-black text-[#CCFF00]">¥{plan.price}<span className="text-[10px] text-white/65">/年</span></p><span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${selected ? 'border-[#CCFF00] bg-[#CCFF00] text-black' : 'border-white/35'}`}>{selected && <Check className="h-4 w-4" />}</span></div></div>
                  <div className="mt-3 flex flex-wrap gap-1.5">{plan.tags.map(tag => <span key={tag} className="rounded-md border border-white/25 bg-white/10 px-2 py-1 text-[9px] font-bold text-white/85">{tag}</span>)}</div>
                </button>;
              })}
            </div>
            <section className="mt-5 rounded-[19px] border border-white/15 bg-white/[0.05] p-4">
              <div className="flex items-center justify-between text-[11px] font-bold text-white/60"><span>套餐</span><span className="text-white">{selectedPlan.name} · 1年</span></div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-[#CCFF00]"><span>优惠</span><span>-¥{selectedPlan.id === 'three-stores' ? '960' : '0'}</span></div>
              <div className="mt-3 border-t border-white/10 pt-3"><div className="flex items-center justify-between"><span className="text-[13px] font-black">应付金额</span><span className="text-[27px] font-black text-[#CCFF00]">¥{selectedPlan.price}</span></div></div>
            </section>
            <section className="mt-4 rounded-[19px] border border-white/15 bg-white/[0.05] p-4">
              <div className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-[#CCFF00]" /><p className="text-[13px] font-black">选择支付方式</p></div>
              <div className="mt-3 grid grid-cols-3 gap-2">{['微信支付', '支付宝', '余额支付'].map(method => <button key={method} type="button" onClick={() => setPaymentMethod(method)} className={`flex h-11 items-center justify-center gap-1 rounded-[12px] border text-[10px] font-black ${paymentMethod === method ? 'border-[#CCFF00] bg-[#162400] text-[#CCFF00]' : 'border-white/15 bg-white/[0.04] text-white/75'}`}><WalletCards className="h-4 w-4" />{method}</button>)}</div>
              <div className="mt-3 flex items-center gap-3 rounded-[13px] bg-white/[0.06] px-3 py-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-[11px] font-black">张</span><span className="flex-1 text-[11px] font-black">张小明 <span className="font-bold text-white/50">wx****1234</span></span><CheckCircle2 className="h-5 w-5 text-[#CCFF00]" /></div>
            </section>
            <button type="button" onClick={() => toast.success(`已创建${selectedPlan.name}的${paymentMethod}支付订单`)} className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-[18px] bg-[#CCFF00] text-[16px] font-black text-black"><CreditCard className="h-5 w-5" />立即支付 ¥{selectedPlan.price}</button>
            <p className="mt-3 text-center text-[10px] font-bold text-white/40">支付安全由微信官方保障</p>
          </motion.section>
        </>}
        {selectedStore && <><motion.button type="button" aria-label="关闭店铺详情" onClick={() => setSelectedStore(null)} className="fixed inset-0 z-40 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.section aria-label="店铺详情" className="fixed bottom-0 left-0 right-0 z-50 rounded-t-[30px] bg-white p-5" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 26, stiffness: 240 }}><div className="mx-auto mb-4 h-1 w-10 rounded-full bg-gray-200" /><div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#F4F6F8]"><PlatformGlyph category={selectedStore.category} className="h-6 w-6" /></span><div className="min-w-0"><p className="truncate text-[15px] font-black">{selectedStore.name}</p><p className="mt-1 text-[10px] font-bold text-gray-400">{selectedStore.platform} · {selectedStore.sync}</p></div></div><button type="button" aria-label="关闭" onClick={() => setSelectedStore(null)} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F6F7]"><X className="h-4 w-4" /></button></div><div className="mt-5 grid grid-cols-3 gap-2">{[{ label: '在售商品', value: selectedStore.products }, { label: '今日订单', value: selectedStore.todayOrders }, { label: '今日 GMV', value: selectedStore.gmv }].map(item => <div key={item.label} className="rounded-[14px] bg-[#F7F8F9] p-2.5"><p className="text-[8px] font-bold text-gray-400">{item.label}</p><p className="mt-1 text-[14px] font-black">{item.value}</p></div>)}</div><div className="mt-5 grid grid-cols-2 gap-3"><button type="button" onClick={() => toast.success('已发起店铺数据同步')} className="flex h-11 items-center justify-center gap-1 rounded-[14px] border border-gray-200 text-[10px] font-black"><Clock3 className="h-4 w-4" />同步数据</button><button type="button" onClick={() => toast.info('店铺设置已打开')} className="flex h-11 items-center justify-center gap-1 rounded-[14px] bg-black text-[10px] font-black text-[#CCFF00]"><Settings2 className="h-4 w-4" />店铺设置</button></div></motion.section></>}
      </AnimatePresence>
    </div>
  );
}
