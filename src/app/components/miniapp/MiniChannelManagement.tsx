import { useMemo, useState } from "react";
import { Activity, ArrowUpDown, ChevronRight, Clock3, Filter, Search, ShieldCheck, X } from "lucide-react";

type ChannelStatus = "待审核" | "待补资料" | "已通过" | "已拒绝" | "已暂停";
type ChannelLevel = "D4" | "D5";

interface ChannelRecord {
  id: string;
  applicationNo: string;
  name: string;
  avatar: string;
  wechatName: string;
  subjectName: string;
  subjectType: "个人渠道" | "企业渠道";
  wechatId: string;
  phone: string;
  level: ChannelLevel;
  levelName: string;
  identity: "公司直属" | "渠道发展";
  status: ChannelStatus;
  mode: "CPS推广" | "一件代发" | "囤货经营" | "混合模式";
  projects: number;
  sales: string;
  orders: number;
  team: number;
  settlement: string;
  joinDate: string;
  projectName: string;
  materials: string;
  authorization: string;
  statusNote: string;
  financeStatus?: "待核实" | "已到账" | "已退款" | "无需缴费";
  referrerName?: string;
  referrerLevel?: string;
}

const INITIAL_CHANNELS: ChannelRecord[] = [
  { id: "CH001234", applicationNo: "CA20260920-0018", name: "广州美妆渠道", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80", wechatName: "美妆小王", subjectName: "广州美妆供应链有限公司", subjectType: "企业渠道", wechatId: "wx_meizhuang_wang", phone: "138****8821", level: "D4", levelName: "分公司负责人", identity: "公司直属", status: "待审核", mode: "囤货经营", projects: 1, sales: "¥0", orders: 0, team: 12, settlement: "¥0", joinDate: "今天 10:20", projectName: "财运便利店", materials: "资料完整 5/5", authorization: "账号授权已绑定", statusNote: "等待平台审核渠道身份与项目合作申请" },
  { id: "CH001235", applicationNo: "CA20260919-0024", name: "华南健康渠道", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80", wechatName: "健康琳姐", subjectName: "陈晓琳", subjectType: "个人渠道", wechatId: "wx_health_lin", phone: "139****6619", level: "D5", levelName: "分公司合伙人", identity: "渠道发展", status: "待补资料", mode: "CPS推广", projects: 1, sales: "¥0", orders: 0, team: 23, settlement: "¥0", joinDate: "昨天 16:20", projectName: "营养补充剂平台", materials: "缺少企业认证", authorization: "缺少微信小店 CPS 绑定", statusNote: "补齐资料后自动回到待审核" },
  { id: "CH001236", applicationNo: "CA20250818-0007", name: "张三渠道", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80", wechatName: "张总渠道", subjectName: "张伟", subjectType: "个人渠道", wechatId: "wx_zhangwei_88", phone: "136****2315", level: "D4", levelName: "分公司负责人", identity: "公司直属", status: "已通过", mode: "一件代发", projects: 3, sales: "¥23.8万", orders: 128, team: 45, settlement: "¥6,800", joinDate: "2025-01", projectName: "财运便利店等 3 个项目", materials: "资料已归档", authorization: "项目授权正常", statusNote: "当前渠道经营正常", referrerName: "平台直属", referrerLevel: "平台" },
  { id: "CH001237", applicationNo: "CA20260208-0046", name: "李四渠道", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&q=80", wechatName: "李四运营", subjectName: "李明", subjectType: "个人渠道", wechatId: "wx_lisi_ops", phone: "137****9180", level: "D4", levelName: "分公司负责人", identity: "渠道发展", status: "已拒绝", mode: "CPS推广", projects: 0, sales: "¥0", orders: 0, team: 8, settlement: "¥0", joinDate: "2025-02", projectName: "知识付费平台", materials: "资料已提交", authorization: "账号授权不符合要求", statusNote: "拒绝后可补齐授权重新申请" },
  { id: "CH001238", applicationNo: "CA20241106-0012", name: "华东健康渠道", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&q=80", wechatName: "华东健康管家", subjectName: "上海健康管理有限公司", subjectType: "企业渠道", wechatId: "wx_hd_health", phone: "158****0912", level: "D5", levelName: "分公司合伙人", identity: "公司直属", status: "已暂停", mode: "混合模式", projects: 5, sales: "¥68.5万", orders: 386, team: 126, settlement: "¥18,200", joinDate: "2024-11", projectName: "健康项目组", materials: "资料已归档", authorization: "项目经营权限暂停", statusNote: "连续 30 天未经营，暂停项目合作权限" },
];

export function MiniChannelManagement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<ChannelStatus>("待审核");
  const [levelFilter, setLevelFilter] = useState<"all" | ChannelLevel>("all");
  const [modeFilter, setModeFilter] = useState<"all" | ChannelRecord["mode"]>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ChannelRecord | null>(null);
  const [assignmentFor, setAssignmentFor] = useState<ChannelRecord | null>(null);
  const [financeFor, setFinanceFor] = useState<ChannelRecord | null>(null);
  const [rejectFor, setRejectFor] = useState<ChannelRecord | null>(null);
  const [channels, setChannels] = useState(INITIAL_CHANNELS);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const filteredChannels = useMemo(() => channels.filter((channel) => {
    const matchesSearch = !search.trim() || [channel.name, channel.id, channel.identity].join(" ").toLowerCase().includes(search.toLowerCase());
    return matchesSearch && channel.status === activeTab && (levelFilter === "all" || channel.level === levelFilter) && (modeFilter === "all" || channel.mode === modeFilter);
  }), [activeTab, channels, levelFilter, modeFilter, search]);

  const changeStatus = (id: string, status: ChannelStatus) => {
    setChannels((items) => items.map((item) => item.id === id ? { ...item, status, statusNote: status === "已通过" ? "项目合作已通过，可进入经营管理" : status === "已拒绝" ? "本次申请已拒绝，可补齐条件重新申请" : item.statusNote } : item));
  };

  const assignReferrer = (id: string, name: string, level: string) => {
    setChannels((items) => items.map((item) => item.id === id ? { ...item, referrerName: name, referrerLevel: level, statusNote: "已分配推荐渠道，等待后续审核" } : item));
    setAssignmentFor(null);
  };

  const confirmFinance = (id: string) => {
    setChannels((items) => items.map((item) => item.id === id ? { ...item, financeStatus: "已到账", statusNote: "资金已确认到账，可继续平台审核" } : item));
    setFinanceFor(null);
  };

  const rejectApplication = (id: string, refund: boolean) => {
    setChannels((items) => items.map((item) => item.id === id ? { ...item, status: "已拒绝", financeStatus: refund ? "已退款" : item.financeStatus, statusNote: refund ? "申请已拒绝，资金已退款" : "申请已拒绝，无需退款" } : item));
    setRejectFor(null);
  };

  const tabs = [
    { id: "待审核" as const, label: "待审核", count: channels.filter((item) => item.status === "待审核").length },
    { id: "待补资料" as const, label: "待补资料", count: channels.filter((item) => item.status === "待补资料").length },
    { id: "已通过" as const, label: "已通过", count: channels.filter((item) => item.status === "已通过").length },
    { id: "已拒绝" as const, label: "已拒绝", count: channels.filter((item) => item.status === "已拒绝").length },
    { id: "已暂停" as const, label: "已暂停", count: channels.filter((item) => item.status === "已暂停").length },
  ];
  const totalPages = Math.max(1, Math.ceil(filteredChannels.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedChannels = filteredChannels.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="min-h-full bg-[#F5F7F9] pb-20">
      <section className="rounded-b-[28px] bg-[#CCFF00] px-4 pb-4 pt-3 shadow-[0_10px_24px_rgba(129,170,0,0.2)]">
        <div className="mt-3 grid grid-cols-3 divide-x divide-black/10">
          <Summary label="已招募渠道" value="856" />
          <Summary label="正在经营" value="567" />
          <Summary label="本月新增" value="89" />
        </div>
        <div className="mt-2 flex items-center gap-1 rounded-lg bg-black/10 p-1">
          <label className="relative block min-w-0 flex-1"><Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜索渠道名称 / 编号..." className="h-8 w-full rounded-md bg-white pl-7 pr-2 text-[10px] font-bold text-slate-800 outline-none placeholder:text-slate-400" /></label>
          <button type="button" onClick={() => setShowFilters(!showFilters)} aria-label="筛选渠道" className={["flex h-8 w-8 shrink-0 items-center justify-center rounded-md", showFilters ? "bg-white text-slate-600" : "bg-black text-[#CCFF00]"].join(" ")}><Filter className="h-3 w-3" /></button>
          <button type="button" className="flex h-8 shrink-0 items-center gap-1 rounded-md bg-white px-2 text-[9px] font-black text-slate-700"><ArrowUpDown className="h-3 w-3" />排序</button>
          <button type="button" onClick={() => setSelected({ id: "new", applicationNo: "CA待生成", name: "新渠道", avatar: "", wechatName: "待填写", subjectName: "待填写", subjectType: "个人渠道", wechatId: "待绑定", phone: "待填写", level: "D4", levelName: "分公司负责人", identity: "公司直属", status: "待审核", mode: "CPS推广", projects: 0, sales: "¥0", orders: 0, team: 0, settlement: "¥0", joinDate: "待创建", projectName: "待选择项目", materials: "待提交", authorization: "待绑定", statusNote: "新建渠道招募申请" })} className="flex h-8 shrink-0 items-center rounded-md bg-black px-2 text-[9px] font-black text-[#CCFF00]">招募</button>
        </div>
      </section>

      <main className="pt-1">
        <div className="flex gap-1 overflow-x-auto px-4 pb-0.5 no-scrollbar">
          {tabs.map((tab) => <button key={tab.id} type="button" onClick={() => { setActiveTab(tab.id); setCurrentPage(1); }} className={["flex h-7 shrink-0 items-center rounded-md px-2 text-[9px] font-black shadow-sm", activeTab === tab.id ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500"].join(" ")}>{tab.label}</button>)}
        </div>
        <div className="px-4 pt-1">
        {showFilters && <section className="mb-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><p className="text-[10px] font-black text-slate-500">渠道等级</p><div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">{(["all", "D4", "D5"] as const).map((level) => <button key={level} type="button" onClick={() => setLevelFilter(level)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", levelFilter === level ? "bg-black text-[#CCFF00]" : "bg-slate-100 text-slate-500"].join(" ")}>{level === "all" ? "全部等级" : level + " " + (level === "D4" ? "分公司负责人" : "分公司合伙人")}</button>)}</div><p className="mt-3 text-[10px] font-black text-slate-500">经营模式</p><div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">{(["all", "CPS推广", "一件代发", "囤货经营", "混合模式"] as const).map((mode) => <button key={mode} type="button" onClick={() => setModeFilter(mode)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", modeFilter === mode ? "bg-black text-[#CCFF00]" : "bg-slate-100 text-slate-500"].join(" ")}>{mode === "all" ? "全部模式" : mode}</button>)}</div></section>}
        <div className="mb-2 flex items-center justify-between"><div className="text-[10px] font-black text-slate-700">{activeTab} <span className="ml-1 text-slate-400">({filteredChannels.length})</span> <span className="ml-1 text-slate-400">第{safePage}/{totalPages}页</span></div><div className="flex items-center gap-1"><button type="button" aria-label="上一页" disabled={safePage === 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-slate-400 disabled:text-slate-200">←</button><input aria-label="当前页" value={safePage} onChange={(event) => setCurrentPage(Math.max(1, Math.min(totalPages, Number(event.target.value) || 1)))} className="h-7 w-8 rounded-md border border-slate-300 bg-white text-center text-[10px] font-black text-slate-700 outline-none" /><span className="text-[9px] font-bold text-slate-400">/ {totalPages}</span><button type="button" aria-label="下一页" disabled={safePage === totalPages} onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-slate-400 disabled:text-slate-200">→</button></div></div>
        <div className="space-y-2">{pagedChannels.map((channel) => <ChannelCard key={channel.id} channel={channel} onOpen={() => setSelected(channel)} onAssign={() => setAssignmentFor(channel)} onFinance={() => setFinanceFor(channel)} onReject={() => setRejectFor(channel)} onStatusChange={changeStatus} />)}</div>
        {filteredChannels.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center text-[11px] font-bold text-slate-400">没有符合条件的渠道</div>}
        </div>
      </main>
      {selected && <ChannelDetail channel={selected} onClose={() => setSelected(null)} />}
      {assignmentFor && <AssignmentSheet channel={assignmentFor} onClose={() => setAssignmentFor(null)} onAssign={assignReferrer} />}
      {financeFor && <FinanceSheet channel={financeFor} onClose={() => setFinanceFor(null)} onConfirm={() => confirmFinance(financeFor.id)} />}
      {rejectFor && <RejectSheet channel={rejectFor} onClose={() => setRejectFor(null)} onReject={rejectApplication} />}
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) { return <div className="px-2 first:pl-0"><p className="text-[9px] font-bold text-black/50">{label}</p><p className="mt-1 text-[17px] font-black text-black">{value}</p></div>; }

function ChannelCard({ channel, onOpen, onAssign, onFinance, onReject, onStatusChange }: { channel: ChannelRecord; onOpen: () => void; onAssign: () => void; onFinance: () => void; onReject: () => void; onStatusChange: (id: string, status: ChannelStatus) => void }) {
  const statusClass = channel.status === "已通过" ? "bg-[#E7FFC3] text-[#4C7200]" : channel.status === "待审核" || channel.status === "待补资料" ? "bg-[#FFF1D9] text-[#B85D00]" : "bg-slate-100 text-slate-500";
  return <article className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
    <button type="button" onClick={onOpen} className="flex w-full items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-3.5 py-2 text-left"><span className="font-mono text-[10px] font-black text-slate-700">{channel.applicationNo}</span><span className="text-[9px] font-bold text-slate-400">申请 {channel.joinDate}</span></button>
    <button type="button" onClick={onOpen} className="flex w-full items-start gap-3 px-3.5 pt-3.5 text-left">
      {channel.avatar ? <img src={channel.avatar} alt={channel.wechatName + "微信头像"} className="h-11 w-11 shrink-0 rounded-2xl object-cover" /> : <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">{channel.level}</div>}
      <div className="min-w-0 flex-1"><h2 className="truncate text-[15px] font-black text-slate-900">{channel.wechatName}</h2><p className="mt-1 truncate text-[10px] font-bold text-slate-500">{channel.subjectName} · {channel.level} {channel.levelName}</p><p className="mt-1 text-[10px] font-black text-[#4C7200]">申请项目：{channel.projectName}</p></div><span className={["shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black", statusClass].join(" ")}>{channel.status}</span><ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" /></button>
    {channel.status === "待审核" ? <div className="bg-[#F8FAFC] px-3.5 py-3"><div className="flex items-center justify-between gap-2"><p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-400">{channel.referrerName ? "推荐人：" + channel.referrerName + " · " + channel.referrerLevel : "推荐人：未填写 · 需要先分配"}</p><button type="button" onClick={onAssign} className={["shrink-0 rounded-xl px-2.5 py-2 text-[10px] font-black", channel.referrerName ? "border border-slate-300 bg-white text-slate-600" : "bg-black text-[#CCFF00]"].join(" ")}>{channel.referrerName ? "调整归属" : "分配推荐人"}</button></div><div className="mt-2 flex items-center justify-between rounded-xl bg-white px-2.5 py-2"><span className="text-[10px] font-bold text-slate-400">资金状态：{channel.financeStatus ?? "待核实"}</span><button type="button" onClick={onFinance} className={["text-[10px] font-black", channel.financeStatus === "已到账" ? "text-[#4C7200]" : "text-[#B85D00]"].join(" ")}>{channel.financeStatus === "已到账" ? "查看对账" : "去核实到账"}</button></div><p className="mt-2 text-[10px] font-bold text-slate-400">{channel.statusNote}</p><div className="mt-3 grid grid-cols-3 gap-2"><button type="button" onClick={onAssign} className="rounded-xl border border-slate-300 bg-white py-2 text-[10px] font-black text-slate-600">分配推荐人</button><button type="button" onClick={onReject} className="rounded-xl border border-orange-200 bg-[#FFF5E7] py-2 text-[10px] font-black text-[#B85D00]">拒绝申请</button><button type="button" disabled={!channel.referrerName || channel.financeStatus !== "已到账"} onClick={() => onStatusChange(channel.id, "已通过")} className="rounded-xl bg-black py-2 text-[10px] font-black text-[#CCFF00] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400">通过</button></div></div> : channel.status === "待补资料" ? <div className="flex items-center gap-2 bg-[#FFF5E7] px-3.5 py-3"><p className="min-w-0 flex-1 text-[10px] font-bold text-[#B85D00]">申请资料待补充</p><button type="button" onClick={onOpen} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">查看申请</button></div> : channel.status === "已通过" ? <><div className="mx-3.5 mt-3 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-3"><Metric label="本月销售" value={channel.sales} /><Metric label="本月订单" value={channel.orders + "单"} /><Metric label="渠道网络" value={channel.team + "人"} /></div><div className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-3"><p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-500">待结算 {channel.settlement}</p><button type="button" onClick={onOpen} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">查看渠道详情</button></div></> : <div className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-3"><p className="min-w-0 flex-1 text-[10px] font-bold text-slate-500">{channel.statusNote}</p><button type="button" onClick={onOpen} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">{channel.status === "已拒绝" ? "查看原因" : "查看影响"}</button></div>}
  </article>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="min-w-0 px-2 first:pl-0"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-1 truncate text-[13px] font-black text-slate-800">{value}</p></div>; }

function AssignmentSheet({ channel, onClose, onAssign }: { channel: ChannelRecord; onClose: () => void; onAssign: (id: string, name: string, level: string) => void }) {
  const candidates = [
    { name: "张三渠道", level: "D5 分公司合伙人", team: "45人", projects: "3个" },
    { name: "华南健康渠道", level: "D5 分公司合伙人", team: "126人", projects: "5个" },
    { name: "李四渠道", level: "D4 分公司负责人", team: "23人", projects: "2个" },
  ];
  return <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={onClose}><div className="max-h-[78vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-4" onClick={(event) => event.stopPropagation()}>
    <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold text-slate-400">{channel.referrerName ? "调整渠道归属" : "分配推荐人"}</p><h2 className="mt-1 text-[17px] font-black text-slate-900">{channel.wechatName}</h2><p className="mt-1 text-[10px] font-bold text-slate-500">{channel.applicationNo} · {channel.level} {channel.levelName}</p></div><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button></div>
    {channel.referrerName && <div className="mt-3 rounded-xl bg-[#FFF5E7] px-3 py-2.5 text-[10px] font-bold text-[#B85D00]">当前推荐人：{channel.referrerName} · 调整后会影响关系链和后续分润归属</div>}
    <p className="mt-4 text-[11px] font-black text-slate-700">选择符合 D4/D5 招募权限的渠道</p>
    <div className="mt-2 space-y-2">{candidates.map((candidate) => <button key={candidate.name} type="button" onClick={() => onAssign(channel.id, candidate.name, candidate.level)} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left active:bg-slate-50"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">D</div><div className="min-w-0 flex-1"><p className="text-[12px] font-black text-slate-800">{candidate.name}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{candidate.level} · 团队 {candidate.team} · 项目 {candidate.projects}</p></div><ChevronRight className="h-4 w-4 text-slate-400" /></button>)}</div>
  </div></div>;
}

function FinanceSheet({ channel, onClose, onConfirm }: { channel: ChannelRecord; onClose: () => void; onConfirm: () => void }) {
  return <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={onClose}><div className="w-full rounded-t-[28px] bg-white p-4" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold text-slate-400">财务对账</p><h2 className="mt-1 text-[17px] font-black text-slate-900">{channel.applicationNo}</h2><p className="mt-1 text-[10px] font-bold text-slate-500">{channel.wechatName} · {channel.projectName}</p></div><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button></div><div className="mt-4 space-y-2 rounded-2xl bg-[#F8FAFC] p-3"><LedgerLine label="应收金额" value="¥1,000.00" /><LedgerLine label="实收金额" value={channel.financeStatus === "已到账" ? "¥1,000.00" : "待核实"} /><LedgerLine label="付款时间" value={channel.joinDate} /><LedgerLine label="付款状态" value={channel.financeStatus ?? "待核实"} /></div>{channel.financeStatus === "已到账" ? <button type="button" onClick={onClose} className="mt-4 h-11 w-full rounded-xl bg-[#E7FFC3] text-[12px] font-black text-[#4C7200]">已确认到账</button> : <button type="button" onClick={onConfirm} className="mt-4 h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">确认已收款</button>}</div></div>;
}

function RejectSheet({ channel, onClose, onReject }: { channel: ChannelRecord; onClose: () => void; onReject: (id: string, refund: boolean) => void }) {
  const hasPayment = channel.financeStatus === "已到账";
  return <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={onClose}><div className="w-full rounded-t-[28px] bg-white p-4" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold text-slate-400">拒绝申请</p><h2 className="mt-1 text-[17px] font-black text-slate-900">{channel.wechatName}</h2><p className="mt-1 text-[10px] font-bold text-slate-500">{channel.applicationNo} · {channel.projectName}</p></div><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button></div><div className="mt-4 rounded-2xl bg-[#FFF5E7] px-3 py-3 text-[11px] font-bold text-[#B85D00]">{hasPayment ? "该申请已确认收款，拒绝时必须选择退款处理。" : "尚未确认收款，拒绝后无需退款。"}</div><div className="mt-4 grid grid-cols-2 gap-2"><button type="button" onClick={() => onReject(channel.id, false)} className="h-11 rounded-xl border border-slate-300 text-[11px] font-black text-slate-600">拒绝，不退款</button><button type="button" onClick={() => onReject(channel.id, true)} className="h-11 rounded-xl bg-black text-[11px] font-black text-[#CCFF00]">{hasPayment ? "拒绝并发起退款" : "确认拒绝"}</button></div></div></div>;
}

function LedgerLine({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0"><span className="text-[10px] font-bold text-slate-400">{label}</span><span className="text-[11px] font-black text-slate-800">{value}</span></div>;
}

function ChannelDetail({ channel, onClose }: { channel: ChannelRecord; onClose: () => void }) {
  return <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={onClose}><div className="max-h-[80vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-4" onClick={(event) => event.stopPropagation()}>
    <div className="flex items-start justify-between"><div className="flex items-center gap-3">{channel.avatar ? <img src={channel.avatar} alt={channel.wechatName + "微信头像"} className="h-12 w-12 rounded-2xl object-cover" /> : <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">{channel.level}</div>}<div><p className="text-[10px] font-bold text-slate-400">渠道合作申请</p><h2 className="mt-1 text-[18px] font-black text-slate-900">{channel.wechatName}</h2><p className="mt-1 text-[10px] font-bold text-slate-500">{channel.subjectName}</p></div></div><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button></div>
    <div className="mt-3 rounded-2xl bg-[#F8FAFC] p-3"><p className="text-[9px] font-bold text-slate-400">微信授权信息</p><div className="mt-2 grid grid-cols-2 gap-2 text-[10px]"><span>微信号：{channel.wechatId}</span><span>手机号：{channel.phone}</span></div></div>
    <div className="mt-4 grid grid-cols-2 gap-2">{[
      ["申请单号", channel.applicationNo], ["申请时间", channel.joinDate], ["申请项目", channel.projectName], ["申请等级", channel.level + " " + channel.levelName],
    ].map(([label, value]) => <div key={label} className="rounded-xl bg-[#F8FAFC] p-3"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-1 text-[13px] font-black text-slate-800">{value}</p></div>)}</div>
    <div className="mt-3 rounded-2xl border border-slate-200 p-3"><p className="text-[12px] font-black text-slate-800">D4-D5 模式权限</p><p className="mt-1 text-[10px] leading-5 text-slate-500">等级名称、经营模式和晋升条件统一读取模式配置；该渠道可参与多个项目，每个项目保留独立授权状态。</p></div>
    <button type="button" onClick={() => { onClose(); }} className="mt-4 h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">查看项目合作</button>
  </div></div>;
}
