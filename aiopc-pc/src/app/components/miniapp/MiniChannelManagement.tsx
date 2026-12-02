import { useMemo, useState } from "react";
import { Activity, ArrowUpRight, BarChart3, ChevronRight, Clock3, Filter, Search, ShieldCheck, Store, Users, Wallet, X } from "lucide-react";

type ChannelStatus = "经营中" | "待审核" | "未激活" | "经营预警";
type ChannelLevel = "D4" | "D5";

interface ChannelRecord {
  id: string;
  name: string;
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
}

const CHANNELS: ChannelRecord[] = [
  { id: "CH001234", name: "张三渠道", level: "D4", levelName: "分公司负责人", identity: "公司直属", status: "经营中", mode: "一件代发", projects: 3, sales: "¥23.8万", orders: 128, team: 45, settlement: "¥6,800", joinDate: "2025-01" },
  { id: "CH001235", name: "李四渠道", level: "D4", levelName: "分公司负责人", identity: "渠道发展", status: "经营中", mode: "CPS推广", projects: 2, sales: "¥12.5万", orders: 86, team: 23, settlement: "¥3,200", joinDate: "2025-02" },
  { id: "CH001236", name: "王五渠道", level: "D5", levelName: "分公司合伙人", identity: "渠道发展", status: "待审核", mode: "囤货经营", projects: 0, sales: "¥0", orders: 0, team: 8, settlement: "¥0", joinDate: "2025-03" },
  { id: "CH001237", name: "华南健康渠道", level: "D5", levelName: "分公司合伙人", identity: "公司直属", status: "经营预警", mode: "混合模式", projects: 5, sales: "¥68.5万", orders: 386, team: 126, settlement: "¥18,200", joinDate: "2024-11" },
];

export function MiniChannelManagement({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<"all" | ChannelStatus>("all");
  const [levelFilter, setLevelFilter] = useState<"all" | ChannelLevel>("all");
  const [modeFilter, setModeFilter] = useState<"all" | ChannelRecord["mode"]>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ChannelRecord | null>(null);

  const filteredChannels = useMemo(() => CHANNELS.filter((channel) => {
    const matchesSearch = !search.trim() || [channel.name, channel.id, channel.identity].join(" ").toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (activeTab === "all" || channel.status === activeTab) && (levelFilter === "all" || channel.level === levelFilter) && (modeFilter === "all" || channel.mode === modeFilter);
  }), [activeTab, levelFilter, modeFilter, search]);

  const tabs = [
    { id: "all" as const, label: "全部渠道", count: CHANNELS.length },
    { id: "待审核" as const, label: "待审核", count: CHANNELS.filter((item) => item.status === "待审核").length },
    { id: "未激活" as const, label: "未激活", count: CHANNELS.filter((item) => item.status === "未激活").length },
    { id: "经营预警" as const, label: "经营预警", count: CHANNELS.filter((item) => item.status === "经营预警").length },
  ];

  return (
    <div className="min-h-full bg-[#F5F7F9] pb-20">
      <section className="rounded-b-[28px] bg-[#CCFF00] px-4 pb-4 pt-3 shadow-[0_10px_24px_rgba(129,170,0,0.2)]">
        <div className="flex items-center justify-between gap-3">
          <div><p className="text-[10px] font-black text-black/50">PLATFORM CHANNEL NETWORK</p><h1 className="mt-1 text-[19px] font-black text-black">渠道管理</h1></div>
          <button type="button" onClick={() => setSelected({ id: "new", name: "新渠道", level: "D4", levelName: "分公司负责人", identity: "公司直属", status: "未激活", mode: "CPS推广", projects: 0, sales: "¥0", orders: 0, team: 0, settlement: "¥0", joinDate: "待创建" })} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">招募渠道</button>
        </div>
        <div className="mt-4 grid grid-cols-3 divide-x divide-black/10">
          <Summary label="已招募渠道" value="856" />
          <Summary label="正在经营" value="567" />
          <Summary label="本月新增" value="89" />
        </div>
        <label className="relative mt-3 block"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜索渠道名称 / 编号..." className="h-11 w-full rounded-2xl border border-white/70 bg-white pl-10 pr-4 text-[12px] font-bold text-slate-800 outline-none placeholder:text-slate-400" /></label>
        <div className="mt-3 grid grid-cols-4 rounded-2xl bg-black/10 p-1.5">{tabs.map((tab) => <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={["h-9 rounded-xl text-[10px] font-black", activeTab === tab.id ? "bg-black text-[#CCFF00]" : "text-black/55"].join(" ")}>{tab.label} {tab.count}</button>)}</div>
      </section>

      <main className="px-4 pt-4">
        <div className="mb-3 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <Filter className="h-4 w-4 shrink-0 text-slate-400" />
          {(["all", "D4", "D5"] as const).map((level) => <button key={level} type="button" onClick={() => setLevelFilter(level)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", levelFilter === level ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>{level === "all" ? "全部等级" : level + " " + (level === "D4" ? "分公司负责人" : "分公司合伙人")}</button>)}
          {(["all", "CPS推广", "一件代发", "囤货经营", "混合模式"] as const).map((mode) => <button key={mode} type="button" onClick={() => setModeFilter(mode)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", modeFilter === mode ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>{mode === "all" ? "全部模式" : mode}</button>)}
        </div>
        <div className="mb-3 flex items-center justify-between"><p className="text-[14px] font-black text-slate-800">平台渠道</p><span className="text-[10px] font-bold text-slate-400">{filteredChannels.length} 个</span></div>
        <div className="space-y-3">{filteredChannels.map((channel) => <ChannelCard key={channel.id} channel={channel} onOpen={() => setSelected(channel)} />)}</div>
        {filteredChannels.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center text-[11px] font-bold text-slate-400">没有符合条件的渠道</div>}
      </main>
      {selected && <ChannelDetail channel={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) { return <div className="px-2 first:pl-0"><p className="text-[9px] font-bold text-black/50">{label}</p><p className="mt-1 text-[17px] font-black text-black">{value}</p></div>; }

function ChannelCard({ channel, onOpen }: { channel: ChannelRecord; onOpen: () => void }) {
  const statusClass = channel.status === "经营中" ? "bg-[#E7FFC3] text-[#4C7200]" : channel.status === "待审核" ? "bg-[#FFF1D9] text-[#B85D00]" : "bg-slate-100 text-slate-500";
  return <article className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
    <button type="button" onClick={onOpen} className="flex w-full items-start gap-3 px-3.5 pt-3.5 text-left">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">{channel.level}</div>
      <div className="min-w-0 flex-1"><div className="flex items-center gap-1.5"><h2 className="truncate text-[15px] font-black text-slate-900">{channel.name}</h2><span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-black text-slate-500">{channel.identity}</span></div><p className="mt-1 text-[10px] font-bold text-slate-500">{channel.id} · {channel.level} {channel.levelName}</p><p className="mt-1 text-[10px] font-black text-[#4C7200]">当前模式：{channel.mode} · 参与项目 {channel.projects} 个</p></div><span className={["shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black", statusClass].join(" ")}>{channel.status}</span><ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" /></button>
    <div className="mx-3.5 mt-3 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-3"><Metric label="本月销售" value={channel.sales} /><Metric label="本月订单" value={channel.orders + "单"} /><Metric label="渠道网络" value={channel.team + "人"} /></div>
    <div className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-3"><p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-500">待结算 {channel.settlement}</p><button type="button" onClick={onOpen} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">查看渠道详情</button></div>
  </article>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="min-w-0 px-2 first:pl-0"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-1 truncate text-[13px] font-black text-slate-800">{value}</p></div>; }

function ChannelDetail({ channel, onClose }: { channel: ChannelRecord; onClose: () => void }) {
  return <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={onClose}><div className="max-h-[80vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-4" onClick={(event) => event.stopPropagation()}>
    <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold text-slate-400">渠道详情</p><h2 className="mt-1 text-[18px] font-black text-slate-900">{channel.name}</h2><p className="mt-1 text-[10px] font-bold text-slate-500">{channel.level} {channel.levelName} · {channel.identity}</p></div><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button></div>
    <div className="mt-4 grid grid-cols-2 gap-2">{[
      ["经营模式", channel.mode], ["参与项目", channel.projects + "个"], ["本月销售", channel.sales], ["待结算", channel.settlement],
    ].map(([label, value]) => <div key={label} className="rounded-xl bg-[#F8FAFC] p-3"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-1 text-[13px] font-black text-slate-800">{value}</p></div>)}</div>
    <div className="mt-3 rounded-2xl border border-slate-200 p-3"><p className="text-[12px] font-black text-slate-800">D4-D5 模式权限</p><p className="mt-1 text-[10px] leading-5 text-slate-500">等级名称、经营模式和晋升条件统一读取模式配置；该渠道可参与多个项目，每个项目保留独立授权状态。</p></div>
    <button type="button" onClick={() => { onClose(); }} className="mt-4 h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">查看项目合作</button>
  </div></div>;
}
