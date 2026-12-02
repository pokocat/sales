import React, { useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { 
  ArrowLeft, Store, Package, TrendingUp, Sparkles, ShoppingCart, 
  Wallet, Calendar, Users, Award, CheckCircle, Target, FileText,
  BarChart3, ChevronRight, Phone, MessageSquare, Gift, Video,
  ImageIcon, Play, Crown, Truck, Settings, Building
} from 'lucide-react';
import { MiniAIMarketing } from './MiniAIMarketing';

interface AgentPageProps {
  activePage: string;
  setActivePage: (page: string) => void;
  channelSettlement?: boolean;
  onOpenChannelOrder?: (orderId: string, tab: ChannelOrderTab, billId: string) => void;
  initialChannelBillId?: string;
}

type ChannelOrderTab = 'my_sales' | 'team_orders';
const channelSources = { my_sales: '我的收单分润', team_orders: '团队佣金' };
type ChannelBillLine = { orderId: string; tab: ChannelOrderTab; cents: number; refund?: number; adjustment?: number; reason?: string };
type ChannelBill = { id: string; period: string; date: string; settlementDate: string; status: '待结算' | '已结算'; items: ChannelBillLine[] };

const channelBills: ChannelBill[] = [
  { id: 'CH-202612-01', period: '2026-12', date: '2026-12-01 至 2026-12-02', settlementDate: '2026-12-07', status: '待结算', items: [
    { orderId: 'S202404070002', tab: 'my_sales', cents: 11980, refund: 2000, reason: '示例：部分退款，按比例扣回分润' },
    { orderId: 'T202404070003', tab: 'team_orders', cents: 2495, adjustment: 1000, reason: '示例：补记团队佣金差额' },
  ] },
  { id: 'CH-202612-00', period: '2026-12', date: '2026-12-01', settlementDate: '2026-12-02', status: '已结算', items: [
    { orderId: 'S202404070003', tab: 'my_sales', cents: 5980 },
  ] },
  { id: 'CH-202611-02', period: '2026-11', date: '2026-11-16 至 2026-11-30', settlementDate: '2026-12-01', status: '已结算', items: [
    { orderId: 'T202404070001', tab: 'team_orders', cents: 89900 },
  ] },
];

const formatChannelAmount = (cents: number) => `${cents < 0 ? '-' : ''}¥${(Math.abs(cents) / 100).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const channelLineTotal = (item: ChannelBillLine) => item.cents - (item.refund ?? 0) + (item.adjustment ?? 0);
const channelBillTotal = (bill: ChannelBill) => bill.items.reduce((sum, item) => sum + channelLineTotal(item), 0);
const channelBalance = 1284500;

function ChannelSettlement({ onOpenChannelOrder, initialChannelBillId }: Pick<AgentPageProps, 'onOpenChannelOrder' | 'initialChannelBillId'>) {
  const [view, setView] = useState<'结算账单' | '资金流水' | '提现记录'>('结算账单');
  const [status, setStatus] = useState('全部');
  const [period, setPeriod] = useState('');
  const [source, setSource] = useState<ChannelOrderTab | ''>('');
  const [activeBill, setActiveBill] = useState(() => channelBills.find((bill) => bill.id === initialChannelBillId) ?? null);
  const [showFrozenReason, setShowFrozenReason] = useState(false);
  const billTrigger = useRef<HTMLButtonElement | null>(null);
  const [withdrawals, setWithdrawals] = useState<{ cents: number; time: string }[]>([]);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState('');
  const frozen = withdrawals.reduce((sum, withdrawal) => sum + withdrawal.cents, 0);
  const available = channelBalance - frozen;
  const pending = channelBills.filter((bill) => bill.status === '待结算').reduce((sum, bill) => sum + channelBillTotal(bill), 0);
  const bills = channelBills.filter((bill) => (status === '全部' || bill.status === status) && (!period || bill.period === period));
  const dialogClass = 'fixed left-1/2 top-1/2 z-[101] max-h-[85vh] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[24px] bg-white p-5 shadow-xl';
  const submitWithdrawal = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = amount.trim();
    const cents = Math.round(Number(input) * 100);
    if (!/^\d+(?:\.\d{1,2})?$/.test(input) || cents <= 0) {
      setAmountError('请输入大于 0 的金额，最多两位小数');
      return;
    }
    if (cents > available) {
      setAmountError('提现金额不能超过可用余额');
      return;
    }
    const time = new Date().toLocaleString('zh-CN', { hour12: false });
    setWithdrawals((current) => [{ cents, time }, ...current]);
    setWithdrawOpen(false);
    setView('流水');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F7F9] pb-8 no-scrollbar">
      <div className="rounded-b-[28px] bg-[#CCFF00] p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-black">渠道收益结算</h2>
          <span className="rounded-full bg-black/10 px-2 py-1 text-[10px] font-bold">示例数据</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[18px] bg-white/80 p-3">
          <div>
            <div className="flex items-center gap-1 text-xs font-bold text-black/60"><Wallet className="h-3.5 w-3.5" /> 可用余额</div>
            <div className="mt-1 text-2xl font-black tabular-nums">{formatChannelAmount(available)}</div>
          </div>
          <Dialog.Root open={withdrawOpen} onOpenChange={(open) => {
            if (open) { setAmount(''); setAmountError(''); }
            setWithdrawOpen(open);
          }}>
            <Dialog.Trigger className="shrink-0 rounded-full bg-black px-3 py-2 text-xs font-black text-[#CCFF00]">申请提现</Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/45" />
              <Dialog.Content className={dialogClass}>
                <Dialog.Title className="text-base font-black">申请提现 · 演示</Dialog.Title>
                <Dialog.Description className="mt-2 text-xs leading-relaxed text-gray-600">仅在当前页面演示冻结和审核状态，不读取或绑定收款账户，不会发起真实转账。</Dialog.Description>
                <form onSubmit={submitWithdrawal} className="mt-4 space-y-3">
                  <label className="block text-xs font-bold">
                    提现金额（元）
                    <input value={amount} onChange={(event) => { setAmount(event.target.value); setAmountError(''); }} inputMode="decimal" placeholder="0.00" aria-invalid={Boolean(amountError)} className="mt-1 block w-full rounded-xl border border-gray-200 p-3 text-sm" />
                  </label>
                  <div className="text-xs text-gray-600">可用余额 {formatChannelAmount(available)}</div>
                  {amountError && <p role="alert" className="text-xs font-bold text-red-700">{amountError}</p>}
                  <div className="grid grid-cols-2 gap-2">
                    <Dialog.Close type="button" className="rounded-xl bg-gray-100 py-2.5 text-xs font-bold">取消</Dialog.Close>
                    <button type="submit" className="rounded-xl bg-black py-2.5 text-xs font-black text-[#CCFF00]">提交演示申请</button>
                  </div>
                </form>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-2">
          {[
            { label: '待结算', value: formatChannelAmount(pending) },
            { label: '冻结金额', value: formatChannelAmount(frozen) },
            { label: '本月收入', value: '+¥8,520' },
            { label: '本月支出', value: '-¥3,240' },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-[14px] bg-white/80 px-3 py-2">
              <dt className="text-[10px] font-bold text-black/60">{label}</dt>
              <dd className="mt-0.5 text-sm font-black tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <div aria-label="财务视图" role="group" className="mt-3 grid grid-cols-2 gap-1 rounded-[14px] bg-black/10 p-1">
          {(['账单', '流水'] as const).map((item) => (
            <button key={item} type="button" aria-pressed={view === item} onClick={() => setView(item)} className={`rounded-[10px] py-2 text-xs font-black ${view === item ? 'bg-black text-[#CCFF00] shadow-sm' : 'text-black/65'}`}>{item}</button>
          ))}
        </div>
      </div>

      <section className="space-y-2.5 p-4">
        {view === '账单' ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black">渠道结算账单</h2>
              <span className="text-[10px] font-bold text-gray-500">示例数据</span>
            </div>
            <div className="grid grid-cols-2 gap-2 rounded-[16px] bg-white p-2 text-xs font-bold text-gray-700">
              <label className="flex min-w-0 items-center gap-1 rounded-xl bg-[#F5F7F9] px-2 py-2">状态
                <select value={status} onChange={(event) => setStatus(event.target.value)} className="min-w-0 flex-1 bg-transparent">
                  <option>全部</option><option>待结算</option><option>已结算</option>
                </select>
              </label>
              <label className="flex min-w-0 items-center gap-1 rounded-xl bg-[#F5F7F9] px-2 py-2">账期
                <select value={period} onChange={(event) => setPeriod(event.target.value)} className="min-w-0 flex-1 bg-transparent">
                  <option value="">全部账期</option>
                  {[...new Set(channelBills.map((bill) => bill.period))].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
            {bills.length === 0 && <p className="rounded-[18px] bg-white p-5 text-center text-xs text-gray-600">当前筛选条件下没有账单</p>}
            <Dialog.Root open={Boolean(activeBill)} onOpenChange={(open) => { if (!open) setActiveBill(null); }}>
              {bills.map((bill) => (
                <button key={bill.id} type="button" aria-haspopup="dialog" onClick={(event) => { billTrigger.current = event.currentTarget; setActiveBill(bill); }} className="block w-full rounded-[18px] border border-gray-100 bg-white p-3 text-left shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black">{bill.id}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${bill.status === '待结算' ? 'bg-[#CCFF00] text-black' : 'bg-gray-100 text-gray-700'}`}>{bill.status}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold text-gray-600">商品销售分润 + 团队佣金</div>
                      <div className="mt-1 text-[10px] text-gray-500">{bill.date} · {channelBillOrders(bill)} 笔订单</div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1 text-sm font-black tabular-nums">
                      {formatChannelAmount(channelBillTotal(bill))}<ChevronRight className="h-3.5 w-3.5 text-gray-400" />
                    </div>
                  </div>
                </button>
              ))}
              {activeBill && (
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/45" />
                  <Dialog.Content className={dialogClass} onCloseAutoFocus={(event) => { event.preventDefault(); billTrigger.current?.focus(); }}>
                    <Dialog.Title className="text-base font-black">对账详情</Dialog.Title>
                    <Dialog.Description className="mt-1 text-xs text-gray-600">{activeBill.id} · {activeBill.status} · 示例账单</Dialog.Description>
                    <div className="mt-3 rounded-[16px] bg-[#CCFF00] p-3">
                      <div className="text-xs font-bold">结算金额</div>
                      <div className="text-xl font-black tabular-nums">{formatChannelAmount(channelBillTotal(activeBill))}</div>
                      <div className="mt-1 text-[11px] text-black/70">{activeBill.date} · {channelBillOrders(activeBill)} 笔订单</div>
                    </div>
                    <dl className="mt-3 divide-y divide-gray-100">
                      {activeBill.items.map((item) => (
                        <div key={item.name} className="flex items-center justify-between gap-2 py-2 text-xs font-bold">
                          <dt>{item.name}<span className="ml-1 font-normal text-gray-500">{item.orders} 笔订单</span></dt>
                          <dd className="tabular-nums">{formatChannelAmount(item.cents)}</dd>
                        </div>
                      ))}
                    </dl>
                    <Dialog.Close className="mt-3 w-full rounded-xl bg-black py-2.5 text-xs font-black text-[#CCFF00]">关闭详情</Dialog.Close>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </Dialog.Root>
          </>
        ) : (
          <>
            <h2 className="text-sm font-black">近期流水</h2>
            <div className="divide-y divide-gray-100 rounded-[18px] bg-white px-3 shadow-sm">
              {[
                ...withdrawals.map(({ cents, time }) => ({ desc: '演示提现冻结', amount: `-${formatChannelAmount(cents)}`, time, type: '待审核' })),
                ...channelTransactions,
              ].map((item, index) => (
                <div key={`${item.desc}-${index}`} className="flex items-center justify-between gap-2 py-3">
                  <div>
                    <div className="text-xs font-bold">{item.desc}</div>
                    <div className="mt-0.5 text-[10px] text-gray-500">{item.time} · {item.type}</div>
                  </div>
                  <div className={`text-sm font-black tabular-nums ${item.type === '收入' ? 'text-green-700' : 'text-gray-900'}`}>{item.amount}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export const AgentPages: React.FC<AgentPageProps> = ({ activePage, setActivePage, channelSettlement }) => {
  // STEP 1: 商品货源相关
  if (activePage === "product_selection") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-black">平台商城</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Store className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-900">选品中心</h2>
                <p className="text-xs text-gray-500">从平台商城挑选爆款商品</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: "全部商品", count: "2,845", icon: Package },
                { name: "爆款推荐", count: "128", icon: TrendingUp },
                { name: "新品上架", count: "45", icon: Sparkles }
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
                  <item.icon className="w-5 h-5 mx-auto mb-1 text-gray-600" />
                  <div className="text-xs font-bold text-gray-900">{item.count}</div>
                  <div className="text-[10px] text-gray-500">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 商品列表示例 */}
          <div className="space-y-3">
            {[
              { name: "爆款T恤", price: "¥199", sales: "月销2,845件", img: "👕" },
              { name: "智能手表", price: "¥599", sales: "月销1,234件", img: "⌚" },
              { name: "蓝牙耳机", price: "¥299", sales: "月销3,567件", img: "🎧" }
            ].map((product, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-gray-100 flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-3xl">
                  {product.img}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-900">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.sales}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-black text-red-600">{product.price}</span>
                    <span className="text-xs text-gray-400 line-through">¥{parseInt(product.price.slice(1)) * 1.5}</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-black text-white text-xs font-bold rounded-full hover:bg-gray-800 active:scale-95 transition-all">
                  选品
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "smart_selection") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <h1 className="text-lg font-black text-white">AI智能选品</h1>
              <span className="px-2 py-0.5 bg-yellow-400 text-black text-[10px] font-black rounded-full">AI</span>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-4 border-2 border-purple-200 mb-4">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-sm font-bold text-gray-900 mb-1">AI推荐引擎</h2>
                <p className="text-xs text-gray-600 leading-relaxed">基于您的客群画像和历史销售数据，为您智能匹配最合适的商品</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "推荐商品", value: "156款", color: "purple" },
                { label: "预计利润", value: "¥12.8w", color: "blue" },
                { label: "转化率", value: "23.5%", color: "green" },
                { label: "库存周转", value: "15天", color: "orange" }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-3">
                  <div className="text-[10px] text-gray-500 mb-1">{item.label}</div>
                  <div className={`text-sm font-black text-${item.color}-600`}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* AI推荐商品 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              为您推荐
            </h3>
            <div className="space-y-3">
              {[
                { name: "爆款连衣裙", score: 98, reason: "高转化率", img: "👗" },
                { name: "运动鞋", score: 95, reason: "大量库存", img: "👟" }
              ].map((product, i) => (
                <div key={i} className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-3 border border-purple-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl">
                      {product.img}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-gray-900">{product.name}</h4>
                      <span className="text-[10px] text-purple-600 font-bold">匹配度: {product.score}%</span>
                    </div>
                    <button className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold rounded-full">
                      查看
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full font-bold">{product.reason}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "purchase_order") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-black">采购下单</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
              <div>
                <h2 className="text-sm font-bold">购物车</h2>
                <p className="text-xs text-gray-500">0件商品</p>
              </div>
            </div>
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto text-gray-300 mb-3" />
              <p className="text-sm text-gray-400 mb-1">购物车是空的</p>
              <p className="text-xs text-gray-400 mb-4">快去选择心仪的商品吧</p>
              <button 
                onClick={() => setActivePage("product_selection")}
                className="px-6 py-2.5 bg-black text-white text-xs font-bold rounded-full hover:bg-gray-800 active:scale-95 transition-all"
              >
                去选品
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === "financial_details") {
    if (channelSettlement) return <ChannelSettlement />;
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-black px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <h1 className="text-lg font-black text-white">财务明细</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-5 text-white mb-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-gray-400 mb-1">当前余额</div>
                <div className="text-3xl font-black">¥12,845.00</div>
              </div>
              <Wallet className="w-10 h-10 text-[#CCFF00]" />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div>
                <div className="text-[10px] text-gray-400 mb-1">本月收入</div>
                <div className="text-sm font-bold text-green-400">+¥8,520</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-400 mb-1">本月支出</div>
                <div className="text-sm font-bold text-red-400">-¥3,240</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-400 mb-1">待结算</div>
                <div className="text-sm font-bold text-yellow-400">¥1,580</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3">近期流水</h3>
            <div className="space-y-3">
              {[
                { type: "收入", amount: "+¥245.00", desc: "商品销售分润", time: "今天 14:32", icon: "💰" },
                { type: "支出", amount: "-¥180.00", desc: "采购商品支付", time: "今天 10:15", icon: "💸" },
                { type: "收入", amount: "+¥520.00", desc: "团队佣金收益", time: "昨天 18:20", icon: "🎁" },
                { type: "收入", amount: "+¥380.00", desc: "订单完成分润", time: "昨天 15:45", icon: "✅" },
                { type: "支出", amount: "-¥280.00", desc: "进货采购", time: "前天 09:30", icon: "📦" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-gray-900">{item.desc}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{item.time}</div>
                    </div>
                  </div>
                  <div className={`text-sm font-black ${item.type === "收入" ? "text-green-600" : "text-gray-900"}`}>
                    {item.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STEP 2: 内容营销相关
  if (activePage === "ai_marketing_materials") {
    return <MiniAIMarketing onBack={() => setActivePage("workspace")} />;
  }

  if (activePage === "daily_checkin") {
    return (
      <div className="h-full bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setActivePage("workspace")} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-lg font-black">每日打卡</h1>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center mb-4">
            <Calendar className="w-16 h-16 mx-auto text-blue-500 mb-3" />
            <h2 className="text-lg font-black mb-2">连续打卡 7 天 🔥</h2>
            <p className="text-xs text-gray-500 mb-4">再坚持3天可获得勋章奖励</p>
            <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-bold rounded-xl active:scale-95 transition-all mb-3">
              立即打卡 +10积分
            </button>
            <div className="grid grid-cols-7 gap-2 mt-4">
              {[true, true, true, true, true, true, true].map((checked, i) => (
                <div key={i} className={`aspect-square rounded-lg ${checked ? "bg-blue-500" : "bg-gray-100"} flex items-center justify-center`}>
                  {checked && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
              ))}
            </div>
          </div>
          
          {/* 打卡奖励 */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-bold mb-3">打卡奖励</h3>
            <div className="space-y-2">
              {[
                { days: "连续3天", reward: "积分+30", status: "已领取" },
                { days: "连续7天", reward: "积分+100", status: "已领取" },
                { days: "连续10天", reward: "勋章+积分200", status: "2天后解锁" },
                { days: "连续30天", reward: "专属称号", status: "22天后解锁" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <div className="text-xs font-bold text-gray-900">{item.days}</div>
                    <div className="text-[10px] text-gray-500">{item.reward}</div>
                  </div>
                  <span className={`text-xs font-bold ${item.status.includes("已") ? "text-green-600" : "text-gray-400"}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Return null if no matching page
  return null;
};