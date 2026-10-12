import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpDown,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  Filter,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  UserRound,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { toast } from "sonner";

const LIME = "#CCFF00";

function PageFrame({
  title,
  eyebrow,
  onBack,
  children,
}: {
  title: string;
  eyebrow: string;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return <div className="min-h-full bg-[#F4F6F8] pb-20 text-slate-900">{children}</div>;
}

function MetricStrip({ items }: { items: Array<{ label: string; value: string; hint?: string }> }) {
  return <div className="mt-3 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">{items.map((item) => <div key={item.label} className="px-2 first:pl-1 last:pr-1"><p className="text-[9px] font-bold text-slate-400">{item.label}</p><p className="mt-1 text-[17px] font-black leading-none">{item.value}</p>{item.hint && <p className="mt-1 text-[8px] font-bold text-slate-400">{item.hint}</p>}</div>)}</div>;
}

function SearchBar({ value, onChange, placeholder, onFilter }: { value: string; onChange: (value: string) => void; placeholder: string; onFilter?: () => void }) {
  return <div className="mt-3 flex gap-1.5 rounded-2xl bg-[#E9EDF0] p-1.5"><label className="relative min-w-0 flex-1"><Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="h-9 w-full rounded-xl bg-white pl-8 pr-2 text-[10px] font-bold outline-none placeholder:text-slate-400" /></label>{onFilter && <button type="button" onClick={onFilter} aria-label="筛选" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-[#CCFF00]"><Filter className="h-4 w-4" /></button>}<button type="button" aria-label="排序" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-600"><ArrowUpDown className="h-4 w-4" /></button></div>;
}

function StatusRail<T extends string>({ tabs, value, onChange }: { tabs: Array<{ id: T; label: string; count?: number }>; value: T; onChange: (value: T) => void }) {
  return <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">{tabs.map((tab) => <button key={tab.id} type="button" onClick={() => onChange(tab.id)} className={["flex h-8 shrink-0 items-center gap-1 rounded-xl px-3 text-[10px] font-black transition", value === tab.id ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>{tab.label}{typeof tab.count === "number" && <span className={value === tab.id ? "text-[#CCFF00]/70" : "text-slate-400"}>{tab.count}</span>}</button>)}</div>;
}

const CHANNELS = [
  { id: "CA202610030018", avatar: "王", wechat: "王经理", subject: "王美玲", level: "D4 · 分公司负责人", project: "平台身份", gate: "首批进货实付满 ¥10,000", progress: "¥10,000 / ¥10,000", finance: "已到账", status: "待审核", referrer: "待分配", time: "今天 10:20", order: "PO202610030018", note: "门槛订单已满足，等待平台授权审核" },
  { id: "CA202610030017", avatar: "林", wechat: "健康琳姐", subject: "陈晓琳", level: "D5 · 分公司合伙人", project: "营养补充剂平台", gate: "指定商品采购满 20 件", progress: "12 / 20 件", finance: "已到账", status: "待审核", referrer: "张三渠道 · D4", time: "昨天 16:20", order: "PO202610020017", note: "项目授权申请，门槛任务尚未完成" },
  { id: "CA202610010006", avatar: "陈", wechat: "陈小满", subject: "陈小满", level: "D4 · 分公司负责人", project: "知识付费平台", gate: "绑定项目 CPS 账号", progress: "已绑定", finance: "无需缴费", status: "已通过", referrer: "平台直属", time: "10月1日 09:10", order: "—", note: "平台身份已生效，可继续申请其他项目授权" },
  { id: "CA202609280004", avatar: "刘", wechat: "刘先生", subject: "刘勇", level: "D5 · 分公司合伙人", project: "健康项目组", gate: "首批进货实付满 ¥20,000", progress: "未满足", finance: "已退款", status: "已拒绝", referrer: "李四渠道 · D5", time: "9月28日 14:50", order: "PO202609280004", note: "资料不完整，拒绝后已处理退款" },
];

type ChannelStatus = "待审核" | "已通过" | "已拒绝" | "已暂停";

export function MiniChannelManagementRedesign({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (page: string) => void }) {
  const [status, setStatus] = useState<ChannelStatus>("待审核");
  const [query, setQuery] = useState("");
  const [project, setProject] = useState("全部项目");
  const [channels, setChannels] = useState(CHANNELS);
  const visible = useMemo(() => channels.filter((item) => item.status === status && (project === "全部项目" || item.project === project) && (!query.trim() || `${item.id} ${item.wechat} ${item.subject} ${item.project}`.includes(query.trim()))), [channels, project, query, status]);
  const approve = (id: string) => { setChannels((items) => items.map((item) => item.id === id ? { ...item, status: "已通过", note: "审核已通过，授权权限已生效" } : item)); toast.success("已通过审核，授权已生效"); };
  const assign = (id: string) => { setChannels((items) => items.map((item) => item.id === id ? { ...item, referrer: "平台指定渠道 · D4", note: "已分配推荐渠道，可继续审核" } : item)); toast.success("已分配推荐渠道"); };
  return <PageFrame title="渠道管理" eyebrow="CHANNEL OPERATIONS" onBack={onBack}>
    <div className="mt-3 flex rounded-2xl bg-slate-100 p-1"><button type="button" className="flex-1 rounded-xl py-2 text-[10px] font-black bg-black text-[#CCFF00]">授权审核</button><button type="button" onClick={() => onNavigate?.("platform_order_management")} className="flex-1 rounded-xl py-2 text-[10px] font-black text-slate-500">渠道订单</button></div>
    <MetricStrip items={[{ label: "待处理申请", value: String(channels.filter((item) => item.status === "待审核").length), hint: "需先核对门槛订单" }, { label: "已授权渠道", value: "856", hint: "D4 / D5" }, { label: "待监管订单", value: "7", hint: "旗下渠道出单" }]} />
    <SearchBar value={query} onChange={setQuery} placeholder="搜索申请单号、微信昵称、姓名..." onFilter={() => toast.info("筛选：项目、等级、财务状态、申请时间")} />
    <div className="mt-2 flex gap-1.5 overflow-x-auto no-scrollbar"><button type="button" onClick={() => setProject("全部项目")} className={["h-8 shrink-0 rounded-xl px-3 text-[10px] font-black", project === "全部项目" ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>全部项目</button>{["平台身份", "营养补充剂平台", "知识付费平台", "健康项目组"].map((item) => <button type="button" key={item} onClick={() => setProject(item)} className={["h-8 shrink-0 rounded-xl px-3 text-[10px] font-black", project === item ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>{item}</button>)}</div>
    <StatusRail value={status} onChange={setStatus} tabs={["待审核", "已通过", "已拒绝", "已暂停"].map((id) => ({ id: id as ChannelStatus, label: id, count: channels.filter((item) => item.status === id).length }))} />
    <div className="mt-2 flex items-center justify-between"><p className="text-[11px] font-black">{status} <span className="text-slate-400">· {visible.length} 条</span></p><button type="button" onClick={() => onNavigate?.("platform_order_management")} className="text-[10px] font-black text-slate-500">看渠道订单 <ChevronRight className="inline h-3 w-3" /></button></div>
    <div className="mt-2 space-y-2.5">{visible.map((item) => { const canApprove = item.progress === "已绑定" || item.progress.includes("¥10,000 / ¥10,000"); return <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 px-3 py-2"><div className="flex items-center justify-between gap-2"><div className="flex min-w-0 items-center gap-1.5"><span className="rounded-md bg-[#CCFF00] px-1.5 py-0.5 font-mono text-[9px] font-black text-black">{item.id}</span><span className="text-[9px] font-bold text-slate-400">{item.time}</span></div><span className={["rounded-full px-2 py-1 text-[9px] font-black", item.status === "待审核" ? "bg-amber-50 text-amber-700" : item.status === "已通过" ? "bg-[#E8FFC5] text-[#4B7100]" : item.status === "已拒绝" ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500"].join(" ")}>{item.status}</span></div></div><div className="p-3"><div className="flex items-start gap-2"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black text-[16px] font-black text-[#CCFF00]">{item.avatar}</div><div className="min-w-0 flex-1"><div className="flex items-center gap-1.5"><p className="truncate text-[13px] font-black">{item.wechat}</p><span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[8px] font-black text-slate-600">{item.level}</span></div><p className="mt-1 text-[10px] font-bold text-slate-500">{item.subject} · {item.project}</p><p className="mt-1 text-[9px] font-bold text-slate-400">推荐渠道：{item.referrer}</p></div></div><div className="mt-3 grid grid-cols-3 divide-x divide-slate-200 rounded-xl bg-[#F7F9FB] p-2"><div className="px-2 first:pl-1"><p className="text-[8px] font-bold text-slate-400">门槛条件</p><p className="mt-1 truncate text-[10px] font-black">{item.gate}</p></div><div className="px-2"><p className="text-[8px] font-bold text-slate-400">任务进度</p><p className="mt-1 truncate text-[10px] font-black">{item.progress}</p></div><div className="px-2 last:pr-1"><p className="text-[8px] font-bold text-slate-400">资金状态</p><p className="mt-1 text-[10px] font-black text-[#4B7100]">{item.finance}</p></div></div><p className="mt-2 text-[9px] font-bold text-slate-500">{item.note} {item.order !== "—" && <span className="font-mono text-slate-400">· {item.order}</span>}</p><div className="mt-3 flex gap-1.5">{item.status === "待审核" && <><button type="button" onClick={() => assign(item.id)} className="h-8 flex-1 rounded-xl border border-slate-200 bg-white text-[10px] font-black text-slate-700">分配渠道</button><button type="button" onClick={() => toast.info(`${item.id}：打开财务核验记录`)} className="h-8 flex-1 rounded-xl border border-slate-200 bg-white text-[10px] font-black text-slate-700">财务核对</button><button type="button" disabled={!canApprove} onClick={() => approve(item.id)} className={["h-8 flex-1 rounded-xl text-[10px] font-black", canApprove ? "bg-black text-[#CCFF00]" : "bg-slate-100 text-slate-400"].join(" ")}>{canApprove ? "通过授权" : "等待门槛"}</button></>}{item.status === "已通过" && <><button type="button" onClick={() => onNavigate?.("platform_order_management")} className="h-8 flex-1 rounded-xl bg-[#CCFF00] text-[10px] font-black text-black">查看旗下订单</button><button type="button" onClick={() => toast.info("已打开渠道关系链")} className="h-8 flex-1 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">查看关系链</button></>}{item.status === "已拒绝" && <button type="button" onClick={() => toast.info("已打开拒绝与退款记录")} className="h-8 flex-1 rounded-xl border border-slate-200 bg-white text-[10px] font-black">查看退款记录</button>}</div></div></article>; })}</div>
    <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-[12px] font-black">关系链与渠道经营</p><p className="mt-1 text-[9px] font-bold text-slate-400">D1-D3 负责平台操作，D4-D5 承接渠道发展</p></div><UsersRound className="h-4 w-4 text-slate-400" /></div><div className="mt-3 grid grid-cols-2 gap-2"><div className="rounded-xl bg-[#F7F9FB] p-2.5"><p className="text-[9px] font-black text-slate-500">平台公司角色</p><p className="mt-1 text-[12px] font-black">D1 → D2 → D3</p><p className="mt-1 text-[9px] font-bold text-slate-400">审核、查看、数据监督</p></div><div className="rounded-xl bg-[#F7F9FB] p-2.5"><p className="text-[9px] font-black text-slate-500">渠道发展角色</p><p className="mt-1 text-[12px] font-black">D4 / D5</p><p className="mt-1 text-[9px] font-bold text-slate-400">授权渠道、旗下订单、佣金</p></div></div><button type="button" onClick={() => onNavigate?.("platform_order_management")} className="mt-3 flex h-9 w-full items-center justify-center gap-1 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">进入渠道订单监管 <ChevronRight className="h-3 w-3" /></button></section>
  </PageFrame>;
}

type OrderView = "全部订单" | "出货订单" | "我的进货" | "下级订单" | "渠道提货";
const ORDER_TABS: OrderView[] = ["全部订单", "出货订单", "我的进货", "下级订单", "渠道提货"];
const PLATFORM_ORDERS = [
  { id: "SO202610030018", tab: "出货订单", product: "益生菌营养组合", qty: "2 件", channel: "张三渠道 · D4", customer: "林安", project: "财运便利店", amount: "¥1,280", source: "云仓发货", status: "待发货", deadline: "今日 18:00", action: "立即发货" },
  { id: "SO202610030017", tab: "出货订单", product: "深海鱼油礼盒", qty: "3 件", channel: "张三渠道 · D4", customer: "周敏", project: "财运便利店", amount: "¥860", source: "补货后发货", status: "待平台处理", deadline: "今日 20:00", action: "去补货" },
  { id: "PO202610020061", tab: "我的进货", product: "营养补充剂套装", qty: "20 件", channel: "平台采购", customer: "供应商补货", project: "健康项目组", amount: "¥6,800", source: "入平台云仓", status: "待发货", deadline: "明日 12:00", action: "查看采购" },
  { id: "CO202610020044", tab: "下级订单", product: "面膜组合", qty: "10 件", channel: "华东健康渠道 · D5", customer: "渠道进货", project: "健康项目组", amount: "¥2,460", source: "实体仓发货", status: "已发货", deadline: "昨天 15:20 已发货", action: "查看物流" },
  { id: "PK202610010008", tab: "渠道提货", product: "蛋白粉礼盒", qty: "8 件", channel: "华东健康渠道 · D5", customer: "渠道提货", project: "健康项目组", amount: "—", source: "云仓出库", status: "已完成", deadline: "10月1日已出库", action: "查看出库" },
  { id: "SO202609300092", tab: "出货订单", product: "营养补充剂", qty: "1 件", channel: "华东健康渠道 · D5", customer: "陈女士", project: "健康项目组", amount: "¥399", source: "渠道自发", status: "已逾期", deadline: "已超时 1 天", action: "联系渠道" },
];

export function MiniOrderManagementRedesign({ onBack, onNavigateToPurchase }: { onBack: () => void; onNavigateToPurchase?: (params?: { mode?: string; batchIds?: string[] }) => void }) {
  const [tab, setTab] = useState<OrderView>("全部订单");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => PLATFORM_ORDERS.filter((item) => (tab === "全部订单" || item.tab === tab) && (!query.trim() || Object.values(item).join(" ").includes(query.trim()))), [query, tab]);
  return <PageFrame title="订单管理" eyebrow="PLATFORM ORDER CONTROL" onBack={onBack}><MetricStrip items={[{ label: "待处理", value: "3", hint: "平台需动作" }, { label: "待发货", value: "2", hint: "含渠道订单" }, { label: "已逾期", value: "1", hint: "需要跟进" }]} /><SearchBar value={query} onChange={setQuery} placeholder="搜索订单号、渠道、客户、商品..." onFilter={() => toast.info("筛选：项目、渠道、订单状态、发货方式")} /><StatusRail value={tab} onChange={setTab} tabs={ORDER_TABS.map((id) => ({ id, label: id, count: id === "全部订单" ? PLATFORM_ORDERS.length : PLATFORM_ORDERS.filter((item) => item.tab === id).length }))} /><div className="mt-3 flex items-center justify-between"><p className="text-[11px] font-black">{tab} <span className="text-slate-400">· {visible.length} 单</span></p><span className="text-[9px] font-bold text-slate-400">平台监管视图</span></div><div className="mt-2 space-y-2.5">{visible.map((item) => <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><div className="flex items-center gap-1.5"><span className="rounded-md bg-[#CCFF00] px-1.5 py-0.5 font-mono text-[9px] font-black">{item.id}</span><span className={["rounded-full px-2 py-1 text-[9px] font-black", item.status === "已逾期" ? "bg-red-50 text-red-600" : item.status === "待平台处理" ? "bg-amber-50 text-amber-700" : item.status === "已完成" || item.status === "已发货" ? "bg-[#E8FFC5] text-[#4B7100]" : "bg-slate-100 text-slate-600"].join(" ")}>{item.status}</span></div><p className="mt-1 text-[10px] font-bold text-slate-500">{item.channel} · {item.project}</p></div><div className="text-right"><p className="text-[17px] font-black">{item.amount}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{item.deadline}</p></div></div><div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F7F9FB] p-2.5"><Package className="h-4 w-4 shrink-0 text-slate-400" /><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-black">{item.product} · {item.qty}</p><p className="mt-1 text-[9px] font-bold text-slate-500">收货/下单人：{item.customer} · 履约：{item.source}</p></div></div><div className="mt-2 flex items-center justify-between"><span className="text-[9px] font-bold text-slate-400">{item.tab === "下级订单" ? "渠道进货订单" : item.tab === "渠道提货" ? "渠道已付款，平台待提货" : item.tab === "我的进货" ? "平台向供应商采购" : "渠道客户零售订单"}</span><button type="button" onClick={() => { if (item.status === "待平台处理") onNavigateToPurchase?.({ mode: "replenish", batchIds: [item.id] }); else toast.info(`${item.id}：${item.action}`); }} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">{item.action}</button></div></article>)}</div></PageFrame>;
}

const PURCHASES = [
  { id: "PO202610020061", date: "今天 09:30", product: "营养补充剂套装", qty: "20 件", supplier: "华南健康供应商", destination: "平台云仓 · 广州", related: "为 SO202610030017 补货", status: "待发货", amount: "¥6,800" },
  { id: "PO202609280044", date: "9月28日 14:20", product: "面膜组合", qty: "50 件", supplier: "美妆官方供应商", destination: "平台实体仓 · 深圳", related: "平台库存补充", status: "运输中", amount: "¥12,500" },
  { id: "PO202609240018", date: "9月24日 11:05", product: "蛋白粉礼盒", qty: "30 件", supplier: "营养品供应商", destination: "渠道客户地址 · 杭州", related: "为 CO202609240018 直发", status: "已完成", amount: "¥9,600" },
];

export function MiniPurchaseOrdersRedesign({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (page: string, params?: any) => void }) {
  const [tab, setTab] = useState<"orders" | "products">("orders");
  const [query, setQuery] = useState("");
  const visible = PURCHASES.filter((item) => !query.trim() || Object.values(item).join(" ").includes(query.trim()));
  return <PageFrame title="进货采购" eyebrow="PROCUREMENT WORKSPACE" onBack={onBack}><div className="mt-3 flex rounded-2xl bg-slate-100 p-1"><button type="button" onClick={() => setTab("orders")} className={["flex-1 rounded-xl py-2 text-[10px] font-black", tab === "orders" ? "bg-black text-[#CCFF00]" : "text-slate-500"].join(" ")}>我的订单</button><button type="button" onClick={() => setTab("products")} className={["flex-1 rounded-xl py-2 text-[10px] font-black", tab === "products" ? "bg-black text-[#CCFF00]" : "text-slate-500"].join(" ")}>选品采购</button></div><MetricStrip items={[{ label: "待发货采购", value: "1", hint: "需要跟供应商" }, { label: "运输中", value: "1", hint: "平台库存路由" }, { label: "本月采购额", value: "¥28,900", hint: "已确认订单" }]} /><SearchBar value={query} onChange={setQuery} placeholder="搜索采购单号、商品、供应商..." onFilter={() => toast.info("筛选：去向、状态、关联订单")}/>{tab === "orders" ? <><div className="mt-3 flex items-center justify-between"><p className="text-[11px] font-black">我的进货 <span className="text-slate-400">· {visible.length} 单</span></p><button type="button" onClick={() => onNavigate?.("platform_supply")} className="rounded-xl bg-[#CCFF00] px-3 py-2 text-[10px] font-black">新建采购</button></div><div className="mt-2 space-y-2.5">{visible.map((item) => <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start justify-between"><div><div className="flex items-center gap-1.5"><span className="font-mono text-[10px] font-black">{item.id}</span><span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-black text-slate-600">{item.status}</span></div><p className="mt-1 text-[9px] font-bold text-slate-400">{item.date}</p></div><p className="text-[16px] font-black">{item.amount}</p></div><div className="mt-3 rounded-xl bg-[#F7F9FB] p-2.5"><p className="text-[12px] font-black">{item.product} · {item.qty}</p><p className="mt-1 text-[9px] font-bold text-slate-500">供应商：{item.supplier}</p><p className="mt-1 text-[9px] font-bold text-slate-500">入货去向：{item.destination}</p></div><div className="mt-2 flex items-center justify-between"><span className="text-[9px] font-bold text-slate-400">关联：{item.related}</span><button type="button" onClick={() => toast.info(`${item.id}：查看采购单详情`)} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">查看详情</button></div></article>)}</div></> : <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-[13px] font-black">为渠道订单选货</p><p className="mt-1 text-[10px] font-bold leading-relaxed text-slate-500">选择商品后，系统会根据收货地址决定进入平台云仓、实体仓，或由供应商直接发往渠道客户。</p><button type="button" onClick={() => onNavigate?.("platform_supply")} className="mt-4 h-10 w-full rounded-xl bg-black text-[11px] font-black text-[#CCFF00]">进入商品库</button></div>}</PageFrame>;
}

const SETTLEMENTS = [
  { id: "SB202610-018", type: "供应商账款", name: "华南健康供应商", desc: "本周期采购 36 单 · 72 件", amount: "¥42,800", status: "待对账", action: "去核对", icon: Truck },
  { id: "CB202610-006", type: "渠道佣金账单", name: "张三渠道 · D4", desc: "来自 8 笔已完成订单", amount: "¥2,460", status: "待确认", action: "看明细", icon: CircleDollarSign },
  { id: "WD202610-004", type: "提现审核", name: "林悦 · D5", desc: "可提现佣金 ¥8,600", amount: "¥8,600", status: "待审核", action: "去审核", icon: WalletCards },
];

export function MiniSettlementRedesign({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState("全部");
  const tabs = ["全部", "供应商账款", "渠道佣金", "提现审核"];
  const visible = SETTLEMENTS.filter((item) => tab === "全部" || item.type === tab || (tab === "渠道佣金" && item.type === "渠道佣金账单"));
  return <PageFrame title="供应结算" eyebrow="SETTLEMENT CONTROL" onBack={onBack}><MetricStrip items={[{ label: "待核对", value: "1", hint: "供应商账款" }, { label: "待确认佣金", value: "¥2,460", hint: "D4 / D5 渠道" }, { label: "待审核提现", value: "1", hint: "完成风控后打款" }]} /><SearchBar value="" onChange={() => undefined} placeholder="搜索账单号、收款人、订单..." onFilter={() => toast.info("筛选：账期、收款人、项目、状态")} /><StatusRail value={tab} onChange={setTab} tabs={tabs.map((id) => ({ id, label: id }))} /><div className="mt-3 space-y-2.5">{visible.map((item) => { const Icon = item.icon; return <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-[#CCFF00]"><Icon className="h-4 w-4" /></div><div className="min-w-0 flex-1"><div className="flex items-center gap-1.5"><p className="truncate text-[12px] font-black">{item.name}</p><span className="rounded-full bg-amber-50 px-2 py-1 text-[9px] font-black text-amber-700">{item.status}</span></div><p className="mt-1 text-[9px] font-bold text-slate-400">{item.id} · {item.type}</p><p className="mt-2 text-[10px] font-bold text-slate-500">{item.desc}</p></div><p className="text-[16px] font-black">{item.amount}</p></div><div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2"><span className="text-[9px] font-bold text-slate-400">金额以订单与对账记录为准</span><button type="button" onClick={() => toast.info(`${item.id}：${item.action}`)} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">{item.action}</button></div></article>; })}</div></PageFrame>;
}
