import { useMemo, useState } from "react";
import { AlertCircle, ArrowUpDown, ChevronRight, Clock3, FileText, Filter, Package, Search, Truck, Warehouse } from "lucide-react";
import { toast } from "sonner";

type OrderView = "all" | "outbound" | "procurement" | "subordinate" | "pickup";
type OrderStatus = "待发货" | "待平台处理" | "已发货" | "已完成" | "已逾期";

interface PlatformOrder {
  id: string;
  type: Exclude<OrderView, "all">;
  channel: string;
  customer: string;
  project: string;
  product: string;
  quantity: string;
  amount: string;
  placedAt: string;
  fulfillment: "云仓发货" | "实体仓发货" | "补货后发货" | "渠道自发";
  status: OrderStatus;
  deadline: string;
  action: string;
}

const ORDERS: PlatformOrder[] = [
  { id: "SO202610030018", type: "outbound", channel: "张三渠道", customer: "林安", project: "财运便利店", product: "益生菌营养组合", quantity: "2件", amount: "¥1,280", placedAt: "今天 09:18", fulfillment: "云仓发货", status: "待发货", deadline: "今日 18:00", action: "立即发货" },
  { id: "SO202610030017", type: "outbound", channel: "张三渠道", customer: "周敏", project: "财运便利店", product: "深海鱼油礼盒", quantity: "3件", amount: "¥860", placedAt: "今天 08:42", fulfillment: "补货后发货", status: "待平台处理", deadline: "今日 20:00", action: "去补货" },
  { id: "PO202610020061", type: "procurement", channel: "平台采购", customer: "供应商补货", project: "健康项目组", product: "营养补充剂套装", quantity: "20件", amount: "¥6,800", placedAt: "昨天 16:30", fulfillment: "实体仓发货", status: "待发货", deadline: "明日 12:00", action: "查看采购" },
  { id: "CO202610020044", type: "subordinate", channel: "华东健康渠道", customer: "下级渠道进货", project: "健康项目组", product: "面膜组合", quantity: "10件", amount: "¥2,460", placedAt: "昨天 11:26", fulfillment: "云仓发货", status: "已发货", deadline: "已于昨天 15:20 发货", action: "查看物流" },
  { id: "WD202610010008", type: "pickup", channel: "华东健康渠道", customer: "渠道提货", project: "健康项目组", product: "蛋白粉礼盒", quantity: "8件", amount: "—", placedAt: "10月1日 14:20", fulfillment: "云仓发货", status: "已完成", deadline: "已出库", action: "查看出库" },
  { id: "SO202609300092", type: "outbound", channel: "华东健康渠道", customer: "陈女士", project: "健康项目组", product: "营养补充剂", quantity: "1件", amount: "¥399", placedAt: "9月30日 16:30", fulfillment: "渠道自发", status: "已逾期", deadline: "已超时 1 天", action: "联系渠道" },
];

const TAB_LABELS: Array<[OrderView, string]> = [["all", "全部订单"], ["outbound", "出货订单"], ["procurement", "我的进货"], ["subordinate", "下级订单"], ["pickup", "渠道提货"]];

export function MiniPlatformOrderManagement({ onBack, onNavigateToPurchase }: { onBack: () => void; onNavigateToPurchase?: (params?: { mode?: string; batchIds?: string[] }) => void }) {
  const [view, setView] = useState<OrderView>("all");
  const [query, setQuery] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const visibleOrders = useMemo(() => ORDERS.filter((order) => {
    const matchesType = view === "all" || order.type === view;
    const value = [order.id, order.channel, order.customer, order.project, order.product, order.fulfillment].join(" ");
    return matchesType && (!query.trim() || value.includes(query.trim()));
  }), [query, view]);
  const pending = ORDERS.filter((order) => order.status === "待发货" || order.status === "待平台处理").length;
  const overdue = ORDERS.filter((order) => order.status === "已逾期").length;
  const needReplenish = ORDERS.filter((order) => order.fulfillment === "补货后发货").length;
  const statusStyle = (status: OrderStatus) => status === "已完成" || status === "已发货" ? "bg-[#E7FFC3] text-[#4C7200]" : status === "已逾期" ? "bg-red-50 text-red-600" : status === "待平台处理" ? "bg-[#FFF1D9] text-[#B85D00]" : "bg-slate-100 text-slate-600";

  return <div className="min-h-full bg-[#F5F7F9] pb-20">
    <section className="rounded-b-[28px] bg-[#CCFF00] px-4 pb-4 pt-3 shadow-[0_10px_24px_rgba(129,170,0,0.2)]">
      <div className="flex items-center gap-2"><button type="button" onClick={onBack} className="flex h-8 w-8 items-center justify-center rounded-xl bg-black text-[#CCFF00]">←</button><div><p className="text-[10px] font-black text-black/50">PLATFORM ORDER CONTROL</p><h1 className="text-[18px] font-black text-black">订单管理</h1></div></div>
      <div className="mt-4 grid grid-cols-3 divide-x divide-black/10"><Metric label="待处理" value={`${pending}`} /><Metric label="已逾期" value={`${overdue}`} /><Metric label="待平台补货" value={`${needReplenish}`} /></div>
      <div className="mt-3 flex items-center gap-1 rounded-lg bg-black/10 p-1"><label className="relative block min-w-0 flex-1"><Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索订单号、渠道、客户或商品..." className="h-8 w-full rounded-md bg-white pl-7 pr-2 text-[10px] font-bold text-slate-800 outline-none placeholder:text-slate-400" /></label><button type="button" onClick={() => setShowFilter(!showFilter)} className={["flex h-8 w-8 items-center justify-center rounded-md", showFilter ? "bg-white text-slate-700" : "bg-black text-[#CCFF00]"].join(" ")} aria-label="筛选"><Filter className="h-3 w-3" /></button><button type="button" className="flex h-8 items-center gap-1 rounded-md bg-white px-2 text-[9px] font-black text-slate-700"><ArrowUpDown className="h-3 w-3" />排序</button></div>
    </section>
    <main className="px-4 pt-2"><div className="flex gap-1 overflow-x-auto pb-1 no-scrollbar">{TAB_LABELS.map(([id, label]) => <button key={id} type="button" onClick={() => setView(id)} className={["h-8 shrink-0 rounded-xl px-3 text-[10px] font-black", view === id ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>{label} <span className="ml-1 opacity-60">{id === "all" ? ORDERS.length : ORDERS.filter((order) => order.type === id).length}</span></button>)}</div>{showFilter && <div className="mb-2 rounded-2xl border border-slate-200 bg-white p-3 text-[10px] font-bold text-slate-500">筛选项：渠道、项目、订单状态、发货方式、是否逾期、是否需要平台处理</div>}<div className="mb-2 flex items-center justify-between"><p className="text-[11px] font-black text-slate-700">{TAB_LABELS.find(([id]) => id === view)?.[1]} <span className="text-slate-400">({visibleOrders.length})</span></p><span className="text-[9px] font-bold text-slate-400">平台监管视图</span></div><div className="space-y-2">{visibleOrders.map((order) => <article key={order.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><div className="flex items-center gap-1.5"><span className="font-mono text-[10px] font-black text-slate-800">{order.id}</span><span className={["rounded-full px-1.5 py-0.5 text-[9px] font-black", statusStyle(order.status)].join(" ")}>{order.status}</span></div><p className="mt-1 truncate text-[10px] font-bold text-slate-500">{order.channel} · {order.customer} · {order.project}</p></div><div className="text-right"><p className="text-[16px] font-black text-slate-900">{order.amount}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{order.placedAt}</p></div></div><div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F8FAFC] p-2"><Package className="h-4 w-4 shrink-0 text-slate-400" /><div className="min-w-0 flex-1"><p className="truncate text-[11px] font-black text-slate-800">{order.product} · {order.quantity}</p><p className="mt-1 text-[9px] font-bold text-slate-400">发货方式：{order.fulfillment} · 时限：{order.deadline}</p></div></div><div className="mt-2 flex items-center justify-between"><span className="text-[9px] font-bold text-slate-400">{order.type === "pickup" ? "已有渠道货权 · 出库履约" : order.type === "procurement" ? "平台采购单" : order.type === "subordinate" ? "渠道进货单" : "渠道客户订单"}</span><button type="button" onClick={() => { if (order.status === "待平台处理" && onNavigateToPurchase) onNavigateToPurchase({ mode: "replenish", batchIds: [order.id] }); else toast.info(`${order.id}：${order.action}`); }} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">{order.action}</button></div></article>)}</div></main>
  </div>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="px-2 first:pl-0"><p className="text-[9px] font-bold text-black/50">{label}</p><p className="mt-1 text-[17px] font-black text-black">{value}</p></div>; }
