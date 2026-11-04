import { useMemo, useState } from "react";
import { ArrowUpDown, ChevronRight, Filter, GitBranch, MessageCircle, Search, ShieldCheck, UserPlus, UserRound, X } from "lucide-react";
import { BusinessRuleNote } from "./BusinessRuleNote";
import { setOrderMgmtIntent } from "./projectData";

type Kind = "渠道" | "团长" | "客户";
type View = "audit" | "directory" | "relations";
type ReviewStatus = "待审核" | "已通过" | "已拒绝" | "已暂停";
type Contact = {
  id: string; parentId: string; name: string; realName: string; avatar: string;
  kind: Kind; grade?: "D4" | "D5"; gradeName?: string; phone: string;
  project: string; orders: number; sales: number; settledCommission: number;
  active: boolean; joined: string;
};
type Application = {
  id: string; contactId: string; type: "平台身份" | "项目授权";
  project?: string; target: string; date: string; status: ReviewStatus;
  condition: string; progress: string; finance: string; note: string;
};

// These records demonstrate the account-scoped UI, not live channel or financial data.
const PEOPLE: Contact[] = [
  { id: "me-d4", parentId: "platform", name: "张总渠道", realName: "张伟", avatar: "", kind: "渠道", grade: "D4", gradeName: "分公司负责人", phone: "136****8821", project: "营养补充剂", orders: 0, sales: 0, settledCommission: 0, active: true, joined: "2026-09-01" },
  { id: "me-d5", parentId: "me-d4", name: "健康琳姐", realName: "陈晓琳", avatar: "", kind: "渠道", grade: "D5", gradeName: "分公司合伙人", phone: "139****6619", project: "营养补充剂", orders: 18, sales: 12600, settledCommission: 560, active: true, joined: "2026-10-05" },
  { id: "leader-1", parentId: "me-d4", name: "小美优选", realName: "张小美", avatar: "", kind: "团长", phone: "138****8888", project: "营养补充剂", orders: 12, sales: 4800, settledCommission: 240, active: true, joined: "2026-10-12" },
  { id: "customer-1", parentId: "me-d4", name: "王小花", realName: "王晓华", avatar: "", kind: "客户", phone: "136****5555", project: "营养补充剂", orders: 3, sales: 960, settledCommission: 0, active: true, joined: "2026-10-15" },
  { id: "leader-2", parentId: "me-d5", name: "大壮好物", realName: "李大壮", avatar: "", kind: "团长", phone: "139****6666", project: "营养补充剂", orders: 8, sales: 3200, settledCommission: 160, active: true, joined: "2026-10-16" },
  { id: "customer-2", parentId: "leader-2", name: "小明", realName: "赵小明", avatar: "", kind: "客户", phone: "137****7777", project: "营养补充剂", orders: 2, sales: 640, settledCommission: 0, active: false, joined: "2026-10-17" },
  { id: "applicant-1", parentId: "me-d4", name: "美妆小王", realName: "广州美妆供应链有限公司", avatar: "", kind: "渠道", phone: "138****8822", project: "待开通", orders: 0, sales: 0, settledCommission: 0, active: false, joined: "" },
];
const APPLICATIONS: Application[] = [
  { id: "PA20261026-0018", contactId: "applicant-1", type: "平台身份", target: "D5 分公司合伙人", date: "2026-10-26 10:20", status: "待审核", condition: "指定商品采购满 20 件", progress: "12 / 20 件", finance: "待核验到账", note: "申请人从申请内继续完成购买任务；完成后由有权限的账号核验资金并审核。" },
  { id: "PJ20261025-0024", contactId: "me-d5", type: "项目授权", project: "健康生活", target: "D5 分公司合伙人", date: "2026-10-25 16:20", status: "待审核", condition: "项目商品实付满 ¥2,000", progress: "¥2,000 / ¥2,000", finance: "已到账", note: "条件已完成，等待授权审核；通过后补充授权书资料及账号信息。" },
  { id: "PA20261005-0007", contactId: "me-d5", type: "平台身份", target: "D5 分公司合伙人", date: "2026-10-05 09:18", status: "已通过", condition: "指定商品采购满 20 件", progress: "20 / 20 件", finance: "已到账", note: "平台身份已生效。授权书资料后续补充，不改变本次授权结果。" },
];

function descendants(people: Contact[], root: string): Contact[] {
  const ids = new Set([root]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const person of people) if (!ids.has(person.id) && ids.has(person.parentId)) { ids.add(person.id); changed = true; }
  }
  return people.filter((person) => person.id !== root && ids.has(person.id));
}
const money = (amount: number) => `¥${amount.toLocaleString("zh-CN")}`;
const label = (person: Contact) => person.grade ? `${person.grade} ${person.gradeName}` : person.kind;
function Avatar({ person }: { person: Contact }) {
  return <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-slate-500" aria-label={`${person.name}微信头像待同步`}><UserRound className="h-5 w-5" /></span>;
}

export function AgentChannelManagement({ onBack, onNavigate }: { onBack: () => void; onNavigate: (page: string) => void }) {
  const [actorId, setActorId] = useState("me-d4");
  const [view, setView] = useState<View>("directory");
  const [kind, setKind] = useState<"全部" | Kind>("全部");
  const [review, setReview] = useState<ReviewStatus>("待审核");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(false);
  const [activity, setActivity] = useState("全部");
  const [project, setProject] = useState("全部项目");
  const [latestFirst, setLatestFirst] = useState(true);
  const [selected, setSelected] = useState<{ person: Contact; application?: Application } | null>(null);
  const actor = PEOPLE.find((person) => person.id === actorId)!;
  const owned = useMemo(() => descendants(PEOPLE, actorId), [actorId]);
  const ownedIds = new Set(owned.map((person) => person.id));
  const applications = APPLICATIONS.filter((application) => ownedIds.has(application.contactId));
  const members = owned.filter((person) => Boolean(person.joined));
  const match = (person: Contact) => (!query.trim() || `${person.name} ${person.realName} ${person.phone} ${label(person)}`.includes(query.trim())) && (project === "全部项目" || person.project === project) && (activity === "全部" || person.active === (activity === "活跃"));
  const visibleMembers = members.filter((person) => (kind === "全部" || person.kind === kind) && match(person)).sort((a, b) => latestFirst ? b.joined.localeCompare(a.joined) : a.joined.localeCompare(b.joined));
  const visibleApplications = applications.filter((application) => {
    const person = owned.find((item) => item.id === application.contactId)!;
    return application.status === review && (project === "全部项目" || application.project === project) && (!query.trim() || `${application.id} ${application.project ?? "平台身份"} ${person.name} ${person.realName}`.includes(query.trim()));
  }).sort((a, b) => latestFirst ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  const kinds: ("全部" | Kind)[] = actor.grade === "D4" ? ["全部", "渠道", "团长", "客户"] : ["全部", "团长", "客户"];
  const openOrders = (person: Contact) => { setOrderMgmtIntent({ tab: "channel_biz", channel: person.name }); onNavigate("platform_order_management"); };
  const resetActor = (id: string) => { setActorId(id); setKind("全部"); setSelected(null); setQuery(""); setActivity("全部"); setProject("全部项目"); };
  const viewTabs = [{ id: "audit", name: "授权申请", icon: ShieldCheck }, { id: "directory", name: "我的渠道", icon: UserRound }, { id: "relations", name: "关系链", icon: GitBranch }] as const;
  return <div className="min-h-full bg-[#F5F7F9] pb-20 text-slate-900">
    <section className="rounded-b-[20px] bg-[#CCFF00] p-2.5 shadow-sm">
      <div className="flex items-center gap-1 rounded-[14px] bg-black/10 p-0.5">
        <div role="tablist" aria-label="渠道管理" className="grid min-w-0 flex-1 grid-cols-3 gap-1">{viewTabs.map(({ id, name, icon: Icon }) => <button key={id} type="button" role="tab" aria-selected={view === id} onClick={() => setView(id)} className={`flex h-9 items-center justify-center gap-1 rounded-[11px] text-[10px] font-black ${view === id ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/65"}`}><Icon className="h-3 w-3" />{name}</button>)}</div>
        <BusinessRuleNote title="渠道管理范围" children={["D4 可以发展 D5、团长和客户；D5 可以发展团长和客户。这里只展示当前账号旗下的记录。", "授权申请用于联系和跟进。财务核验、授权审核与关系调整由单独配置的权限控制。", "平台身份申请不显示项目；项目申请显示对应项目。身份生效后再补充授权书资料。"]} />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 text-[9px] text-black/70"><span>演示数据 · 微信头像待同步</span><label className="flex items-center gap-1">演示身份<select aria-label="切换渠道演示身份" value={actorId} onChange={(event) => resetActor(event.target.value)} className="max-w-[165px] rounded-md bg-white px-1 py-1 font-bold text-slate-800"><option value="me-d4">D4 · 张总渠道</option><option value="me-d5">D5 · 健康琳姐</option></select></label></div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">{[{ name: "旗下渠道", value: members.filter((person) => person.kind === "渠道").length }, { name: "团长与客户", value: members.filter((person) => person.kind !== "渠道").length }, { name: "待审核申请", value: applications.filter((item) => item.status === "待审核").length }].map((stat) => <div key={stat.name} className="rounded-[14px] bg-white/80 p-2 shadow-sm"><p className="text-[9px] font-bold text-black/65">{stat.name}</p><p className="mt-1 text-[16px] font-black">{stat.value}</p></div>)}</div>
      <div className="mt-2 flex gap-1.5"><label className="flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-[10px] bg-white px-2.5 shadow-sm"><Search className="h-3.5 w-3.5 shrink-0 text-slate-500" /><input aria-label="搜索旗下渠道" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索昵称、姓名、申请单" className="min-w-0 flex-1 bg-transparent text-[11px] outline-none placeholder:text-slate-500" /></label><button type="button" aria-label="筛选旗下渠道" aria-expanded={filters} onClick={() => setFilters(!filters)} className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-white shadow-sm"><Filter className="h-3.5 w-3.5" /></button><button type="button" aria-label={latestFirst ? "当前最新在前，切换最早在前" : "当前最早在前，切换最新在前"} onClick={() => setLatestFirst(!latestFirst)} className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-white shadow-sm"><ArrowUpDown className="h-3.5 w-3.5" /></button><button type="button" onClick={() => onNavigate("invite_fission")} className="h-8 rounded-[10px] bg-black px-2 text-[10px] font-black text-[#CCFF00]">邀请</button></div>
    </section>
    <main className="space-y-2 px-3 pt-3">
      {filters && <section aria-label="渠道筛选项" className="space-y-2 rounded-xl bg-white p-3 text-[10px]"><label className="flex items-center justify-between">项目<select aria-label="筛选项目" value={project} onChange={(event) => setProject(event.target.value)} className="rounded-md border border-slate-200 p-1"><option>全部项目</option><option>营养补充剂</option><option>健康生活</option></select></label>{view !== "audit" && <label className="flex items-center justify-between">经营情况<select aria-label="经营情况" value={activity} onChange={(event) => setActivity(event.target.value)} className="rounded-md border border-slate-200 p-1"><option>全部</option><option>活跃</option><option>不活跃</option></select></label>}<button type="button" onClick={() => { setProject("全部项目"); setActivity("全部"); setQuery(""); }} className="font-bold text-[#557400]">重置筛选</button></section>}
      {view === "audit" ? <>
        <div className="flex gap-1 overflow-x-auto" aria-label="申请状态">{(["待审核", "已通过", "已拒绝", "已暂停"] as const).map((status) => <button key={status} onClick={() => setReview(status)} className={`h-7 shrink-0 rounded-lg px-3 text-[10px] font-bold ${review === status ? "bg-black text-[#CCFF00]" : "bg-white text-slate-600"}`}>{status}</button>)}</div>
        <p className="text-[9px] text-slate-500">旗下申请跟进 · 财务核验和授权审核由有权限的账号处理</p>
        {visibleApplications.map((application) => { const person = owned.find((item) => item.id === application.contactId)!; return <article key={application.id} className="rounded-[18px] border border-slate-200 bg-white p-3 shadow-sm">
          <button type="button" onClick={() => setSelected({ person, application })} className="flex w-full items-center gap-2 border-b border-slate-100 pb-2 text-left"><span className="font-mono text-[10px] font-bold">{application.id}</span><time className="text-[9px] text-slate-500">{application.date}</time><ChevronRight className="ml-auto h-3 w-3" /></button>
          <button type="button" onClick={() => setSelected({ person, application })} className="mt-2 flex w-full items-center gap-2 text-left"><Avatar person={person} /><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-bold">{person.name}</p><p className="truncate text-[9px] text-slate-500">{person.realName}</p></div><span className="rounded-full bg-[#F1FFD0] px-2 py-1 text-[9px] font-bold text-[#557400]">{application.status}</span></button>
          <p className="mt-2 text-[10px] font-bold">{application.type}{application.project ? ` · ${application.project}` : ""}</p><p className="mt-1 text-[10px] text-slate-600">申请等级：{application.target}</p>
          <div className="mt-2 rounded-xl bg-[#F5F7F9] p-2 text-[10px]"><div className="flex justify-between gap-2"><span>{application.condition}</span><strong>{application.progress}</strong></div><p className="mt-1 text-slate-500">资金：{application.finance}</p></div>
          <div className="mt-2 flex gap-2"><button onClick={() => setSelected({ person, application })} className="h-8 flex-1 rounded-lg border border-slate-200 text-[10px] font-bold">联系申请人</button><button onClick={() => setSelected({ person, application })} className="h-8 flex-1 rounded-lg bg-black text-[10px] font-bold text-[#CCFF00]">查看申请进度</button></div>
        </article>; })}{!visibleApplications.length && <Empty text="暂无符合条件的旗下申请" />}
      </> : <>
        <div className="flex gap-1" aria-label="成员分类">{kinds.map((item) => <button key={item} onClick={() => setKind(item)} className={`h-7 rounded-lg px-3 text-[10px] font-bold ${kind === item ? "bg-black text-[#CCFF00]" : "bg-white text-slate-600"}`}>{item}</button>)}</div>
        {view === "relations" && <div className="rounded-xl bg-black p-3 text-[10px] text-white"><p className="font-bold text-[#CCFF00]">{actor.name} · {label(actor)}</p><p className="mt-1 text-white/75">{actor.grade === "D4" ? "可发展 D5、团长、客户" : "可发展团长、客户"} · 查看自己旗下的推荐链</p></div>}
        {visibleMembers.map((person) => <article key={person.id} className="rounded-[18px] border border-slate-200 bg-white p-3 shadow-sm"><button type="button" onClick={() => setSelected({ person })} className="flex w-full items-center gap-2 text-left"><Avatar person={person} /><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-bold">{person.name}</p><p className="mt-0.5 truncate text-[9px] text-slate-500">{person.realName} · {label(person)}</p></div><ChevronRight className="h-3.5 w-3.5 text-slate-400" /></button>
          <p className="mt-2 text-[10px] text-slate-600">推荐人：{PEOPLE.find((parent) => parent.id === person.parentId)?.name ?? actor.name}{person.parentId === actorId ? " · 直属" : " · 旗下"}</p>
          {view === "relations" ? <div aria-label={`${person.name}推荐链`} className="mt-2 flex items-center gap-1 overflow-x-auto text-[10px] font-bold text-[#557400]">{pathTo(person, actorId).map((node, index) => <span key={node.id} className="flex shrink-0 items-center gap-1">{index > 0 && <ChevronRight className="h-3 w-3" />}{node.name}<span className="font-normal text-slate-500">{node.grade ?? node.kind}</span></span>)}</div> : <><p className="mt-1 text-[9px] text-slate-500">{person.kind === "客户" ? "购买项目" : "已开通项目"}：{person.project}</p><div className="mt-2 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-100 py-2">{[{ name: "订单", value: `${person.orders} 单` }, { name: "销售金额", value: money(person.sales) }, { name: "已结算佣金", value: money(person.settledCommission) }].map((stat) => <div key={stat.name} className="px-2 first:pl-0"><p className="text-[8px] text-slate-500">{stat.name}</p><p className="mt-1 text-[11px] font-bold">{stat.value}</p></div>)}</div><div className="mt-2 flex gap-2"><button onClick={() => setSelected({ person })} className="flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 text-[10px] font-bold"><MessageCircle className="h-3 w-3" />联系方式</button><button onClick={() => openOrders(person)} className="h-8 flex-1 rounded-lg bg-black text-[10px] font-bold text-[#CCFF00]">查看订单</button></div></>}
        </article>)}{!visibleMembers.length && <Empty text="暂无符合条件的渠道或客户" />}
      </>}
    </main>
    {selected && <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={() => setSelected(null)}><section role="dialog" aria-modal="true" aria-label="渠道详情" className="max-h-[80vh] w-full overflow-y-auto rounded-t-[24px] bg-white p-4" onClick={(event) => event.stopPropagation()}><div className="flex items-center gap-2"><Avatar person={selected.person} /><h2 className="flex-1 text-[14px] font-bold">{selected.person.name}</h2><button aria-label="关闭渠道详情" onClick={() => setSelected(null)} className="p-2"><X className="h-4 w-4" /></button></div><dl className="mt-3 space-y-2 text-[11px]">{[["姓名 / 公司", selected.person.realName], ["联系电话", selected.person.phone], ["当前身份", selected.person.grade ? label(selected.person) : selected.person.kind === "渠道" ? "申请人，尚未授权" : selected.person.kind], ["推荐人", PEOPLE.find((person) => person.id === selected.person.parentId)?.name ?? actor.name], ...(selected.application ? [["申请单号", selected.application.id], ["申请等级", selected.application.target], ["授权范围", selected.application.project ?? "平台身份"], ["条件进度", selected.application.progress], ["资金状态", selected.application.finance]] : [["加入时间", selected.person.joined]])].map(([name, value]) => <div key={name} className="flex justify-between gap-3 border-b border-slate-100 py-1.5"><dt className="shrink-0 text-slate-500">{name}</dt><dd className="text-right font-bold">{value}</dd></div>)}</dl>{selected.application && <p className="mt-3 rounded-xl bg-[#F5F7F9] p-3 text-[11px] leading-5 text-slate-600">{selected.application.note}</p>}<p className="mt-3 text-[9px] text-slate-500">当前为演示数据；微信头像、联系及授权操作需接入账号权限与业务服务。</p></section></div>}
  </div>;
}

function pathTo(person: Contact, actorId: string): Contact[] {
  const path = [person]; const seen = new Set([person.id]); let current = person;
  while (current.id !== actorId) { const parent = PEOPLE.find((item) => item.id === current.parentId); if (!parent || seen.has(parent.id)) break; path.unshift(parent); seen.add(parent.id); current = parent; }
  return path;
}
function Empty({ text }: { text: string }) { return <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-[11px] text-slate-500">{text}</div>; }
