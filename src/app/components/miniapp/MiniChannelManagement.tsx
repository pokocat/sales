import { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowUpDown,
  BadgeCheck,
  ChevronRight,
  Clock3,
  ExternalLink,
  FileCheck2,
  Filter,
  GitBranch,
  History,
  Link2,
  PackageCheck,
  RefreshCw,
  Search,
  ShieldCheck,
  TimerReset,
  Truck,
  UserRound,
  Wallet,
  X,
} from "lucide-react";
import { setOrderMgmtIntent } from "./projectData";
import { BusinessRuleNote } from "./BusinessRuleNote";

type ChannelStatus = "待审核" | "已通过" | "已拒绝" | "已暂停";
type ChannelLevel = "D4" | "D5";
type ChannelManagementView = "audit" | "directory" | "relations";
type ProjectPermissionStatus = "待完成" | "已生效" | "已暂停";

interface ChannelRecord {
  id: string;
  applicationNo: string;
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
  applicationType: "平台身份" | "项目授权";
  mode: "CPS推广" | "一件代发" | "囤货经营" | "混合模式";
  sales: string;
  orders: number;
  team: number;
  settlement: string;
  appliedAt: string;
  projectName?: string;
  gateRequirement: string;
  gateCurrent: string;
  gateOrderNo?: string;
  pendingItems: string[];
  materials: string;
  authorization: string;
  statusNote: string;
  financeStatus: "待核实" | "已到账" | "已退款" | "无需缴费";
  referrerName?: string;
  referrerLevel?: string;
  relationId?: string;
  effectiveAt?: string;
  suspensionReason?: string;
}

interface ProjectPermission {
  id: string;
  channelId: string;
  projectName: string;
  applicationNo: string;
  status: ProjectPermissionStatus;
  condition: string;
  progress: string;
  account: string;
  updatedAt: string;
  pauseReason?: string;
}

interface ChannelOrderSupervision {
  id: string;
  channelId: string;
  channelName: string;
  projectName: string;
  customerName: string;
  amount: string;
  placedAt: string;
  fulfillmentSource: "云仓发货" | "实体仓发货" | "补货后发货" | "渠道实体仓发货";
  status: "待发货" | "已发货" | "已逾期" | "待平台处理";
  dueAt: string;
  dispatchHours: number;
}

const INITIAL_CHANNELS: ChannelRecord[] = [
  {
    id: "CH001234",
    applicationNo: "PA20261006-0018",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80",
    wechatName: "美妆小王",
    subjectName: "广州美妆供应链有限公司",
    subjectType: "企业渠道",
    wechatId: "wx_meizhuang_wang",
    phone: "138****8821",
    level: "D4",
    levelName: "分公司负责人",
    identity: "公司直属",
    status: "待审核",
    applicationType: "平台身份",
    mode: "囤货经营",
    sales: "¥0",
    orders: 0,
    team: 12,
    settlement: "¥0",
    appliedAt: "今天 10:20",
    gateRequirement: "首批进货实付满 ¥10,000",
    gateCurrent: "¥0 / ¥10,000",
    gateOrderNo: "待创建",
    pendingItems: ["待分配推荐人", "待创建门槛订单", "待财务核验到账"],
    materials: "资料完整 5/5",
    authorization: "微信账号已绑定",
    statusNote: "申请平台身份，不绑定具体项目",
    financeStatus: "待核实",
  },
  {
    id: "CH001235",
    applicationNo: "PJ20261005-0024",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
    wechatName: "健康琳姐",
    subjectName: "陈晓琳",
    subjectType: "个人渠道",
    wechatId: "wx_health_lin",
    phone: "139****6619",
    level: "D5",
    levelName: "分公司合伙人",
    identity: "渠道发展",
    status: "待审核",
    applicationType: "项目授权",
    mode: "CPS推广",
    sales: "¥0",
    orders: 0,
    team: 23,
    settlement: "¥0",
    appliedAt: "昨天 16:20",
    projectName: "营养补充剂平台",
    gateRequirement: "指定商品采购满 20 件",
    gateCurrent: "0 / 20 件",
    gateOrderNo: "CO待创建",
    pendingItems: ["待补企业认证", "待绑定微信小店 CPS", "待创建项目门槛订单"],
    materials: "缺少企业认证",
    authorization: "缺少微信小店 CPS 绑定",
    statusNote: "平台身份已存在，正在申请项目授权",
    financeStatus: "待核实",
    referrerName: "张总渠道",
    referrerLevel: "D4 分公司负责人",
  },
  {
    id: "CH001236",
    applicationNo: "PJ20250818-0007",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
    wechatName: "张总渠道",
    subjectName: "张伟",
    subjectType: "个人渠道",
    wechatId: "wx_zhangwei_88",
    phone: "136****8821",
    level: "D4",
    levelName: "分公司负责人",
    identity: "公司直属",
    status: "已通过",
    applicationType: "项目授权",
    mode: "一件代发",
    sales: "¥23.8万",
    orders: 128,
    team: 45,
    settlement: "¥6,800",
    appliedAt: "2025-01",
    projectName: "财运便利店等 3 个项目",
    gateRequirement: "平台身份已生效",
    gateCurrent: "已达标",
    gateOrderNo: "CO202508180007",
    pendingItems: [],
    materials: "资料已归档",
    authorization: "项目授权正常",
    statusNote: "当前渠道经营正常",
    financeStatus: "已到账",
    referrerName: "平台直属",
    referrerLevel: "D1 平台公司角色",
    relationId: "REL-D-202501-018",
    effectiveAt: "2025-01-18",
  },
  {
    id: "CH001237",
    applicationNo: "PJ20260208-0046",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&q=80",
    wechatName: "李四运营",
    subjectName: "李明",
    subjectType: "个人渠道",
    wechatId: "wx_lisi_ops",
    phone: "137****9180",
    level: "D4",
    levelName: "分公司负责人",
    identity: "渠道发展",
    status: "已拒绝",
    applicationType: "项目授权",
    mode: "CPS推广",
    sales: "¥0",
    orders: 0,
    team: 8,
    settlement: "¥0",
    appliedAt: "2026-02",
    projectName: "知识付费平台",
    gateRequirement: "绑定项目 CPS 账号",
    gateCurrent: "未达标",
    gateOrderNo: "无",
    pendingItems: [],
    materials: "资料已提交",
    authorization: "账号授权不符合要求",
    statusNote: "拒绝后可补齐授权重新申请",
    financeStatus: "无需缴费",
    referrerName: "张总渠道",
    referrerLevel: "D4 分公司负责人",
  },
  {
    id: "CH001238",
    applicationNo: "PJ20241106-0012",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&q=80",
    wechatName: "华东健康管家",
    subjectName: "上海健康管理有限公司",
    subjectType: "企业渠道",
    wechatId: "wx_hd_health",
    phone: "158****0912",
    level: "D5",
    levelName: "分公司合伙人",
    identity: "公司直属",
    status: "已暂停",
    applicationType: "项目授权",
    mode: "混合模式",
    sales: "¥68.5万",
    orders: 386,
    team: 126,
    settlement: "¥18,200",
    appliedAt: "2024-11",
    projectName: "健康项目组",
    gateRequirement: "项目经营条件持续满足",
    gateCurrent: "已达标",
    gateOrderNo: "CO202411060012",
    pendingItems: [],
    materials: "资料已归档",
    authorization: "项目经营权限暂停",
    statusNote: "连续 30 天未经营，暂停项目合作权限",
    financeStatus: "已到账",
    referrerName: "平台直属",
    referrerLevel: "D1 平台公司角色",
    relationId: "REL-D-202411-012",
    effectiveAt: "2024-11-06",
    suspensionReason: "连续 30 天无有效经营记录，等待资格复核",
  },
];

const INITIAL_PROJECTS: ProjectPermission[] = [
  { id: "PRJ-A001", channelId: "CH001236", projectName: "财运便利店", applicationNo: "PJ20250818-0007", status: "已生效", condition: "平台身份已生效 + 首批渠道进货 CO", progress: "已达标", account: "小程序账号已授权", updatedAt: "2026-10-06 09:18" },
  { id: "PRJ-A002", channelId: "CH001236", projectName: "知识付费平台", applicationNo: "PJ20250912-0003", status: "已生效", condition: "项目 CPS 账号绑定", progress: "已达标", account: "CPS 渠道已绑定", updatedAt: "2026-10-05 18:40" },
  { id: "PRJ-A003", channelId: "CH001235", projectName: "营养补充剂平台", applicationNo: "PJ20261005-0024", status: "待完成", condition: "指定 SKU 采购满 20 件", progress: "0 / 20 件", account: "待绑定微信小店 CPS", updatedAt: "今天 10:12" },
  { id: "PRJ-A004", channelId: "CH001238", projectName: "健康项目组", applicationNo: "PJ20241106-0012", status: "已暂停", condition: "持续经营条件", progress: "需复核", account: "授权已保留，经营已暂停", updatedAt: "2026-10-01 09:00", pauseReason: "连续 30 天无有效经营记录" },
];

const CHANNEL_ORDER_SUPERVISION: ChannelOrderSupervision[] = [
  { id: "SO202610030018", channelId: "CH001236", channelName: "张总渠道", projectName: "财运便利店", customerName: "林安", amount: "¥1,280", placedAt: "今天 09:18", fulfillmentSource: "云仓发货", status: "待发货", dueAt: "今日 18:00", dispatchHours: 4 },
  { id: "SO202610030017", channelId: "CH001236", channelName: "张总渠道", projectName: "财运便利店", customerName: "周敏", amount: "¥860", placedAt: "今天 08:42", fulfillmentSource: "补货后发货", status: "待平台处理", dueAt: "今日 20:00", dispatchHours: 7 },
  { id: "SO202610020061", channelId: "CH001238", channelName: "华东健康管家", projectName: "健康项目组", customerName: "陈女士", amount: "¥2,460", placedAt: "昨天 16:30", fulfillmentSource: "渠道实体仓发货", status: "已逾期", dueAt: "昨天 20:00", dispatchHours: 29 },
  { id: "SO202610020044", channelId: "CH001236", channelName: "张总渠道", projectName: "知识付费平台", customerName: "许凯", amount: "¥399", placedAt: "昨天 11:26", fulfillmentSource: "实体仓发货", status: "已发货", dueAt: "已于昨天 15:20 发货", dispatchHours: 4 },
];

export function MiniChannelManagement({ onBack, onNavigate }: { onBack: () => void; onNavigate: (page: string) => void }) {
  const [managementView, setManagementView] = useState<ChannelManagementView>("audit");
  const [activeTab, setActiveTab] = useState<ChannelStatus>("待审核");
  const [levelFilter, setLevelFilter] = useState<"all" | ChannelLevel>("all");
  const [modeFilter, setModeFilter] = useState<"all" | ChannelRecord["mode"]>("all");
  const [orderFilter, setOrderFilter] = useState<"全部" | ChannelOrderSupervision["status"]>("全部");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ChannelRecord | null>(null);
  const [assignmentFor, setAssignmentFor] = useState<ChannelRecord | null>(null);
  const [financeFor, setFinanceFor] = useState<ChannelRecord | null>(null);
  const [rejectFor, setRejectFor] = useState<ChannelRecord | null>(null);
  const [taskFor, setTaskFor] = useState<ChannelRecord | null>(null);
  const [channels, setChannels] = useState(INITIAL_CHANNELS);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [showFilters, setShowFilters] = useState(false);
  const [applicationMode, setApplicationMode] = useState<"formal" | "intent">("formal");

  const filteredChannels = useMemo(() => channels.filter((channel) => {
    const query = [channel.wechatName, channel.id, channel.identity, channel.subjectName, channel.projectName ?? ""].join(" ").toLowerCase();
    return (!search.trim() || query.includes(search.toLowerCase())) && channel.status === activeTab && (levelFilter === "all" || channel.level === levelFilter) && (modeFilter === "all" || channel.mode === modeFilter);
  }), [activeTab, channels, levelFilter, modeFilter, search]);

  const activeChannels = channels.filter((channel) => channel.status === "已通过");
  const newThisPeriod = channels.filter((channel) => channel.appliedAt.includes("今天") || channel.appliedAt.includes("昨天")).length;
  const pendingOrders = CHANNEL_ORDER_SUPERVISION.filter((order) => order.status === "待发货" || order.status === "待平台处理").length;
  const overdueOrders = CHANNEL_ORDER_SUPERVISION.filter((order) => order.status === "已逾期").length;
  const avgDispatchHours = Math.round(CHANNEL_ORDER_SUPERVISION.reduce((total, order) => total + order.dispatchHours, 0) / CHANNEL_ORDER_SUPERVISION.length);
  const visibleOrders = CHANNEL_ORDER_SUPERVISION.filter((order) => orderFilter === "全部" || order.status === orderFilter);

  const changeStatus = (id: string, status: ChannelStatus) => {
    setChannels((items) => items.map((item) => item.id === id ? {
      ...item,
      status,
      statusNote: status === "已通过" ? (item.applicationType === "平台身份" ? "平台身份已生效，可继续申请项目授权" : "项目合作已通过，可进入经营管理") : status === "已拒绝" ? "本次申请已拒绝，可补齐条件重新申请" : item.statusNote,
    } : item));
  };

  const assignReferrer = (id: string, name: string, level: string) => {
    setChannels((items) => items.map((item) => item.id === id ? {
      ...item,
      referrerName: name,
      referrerLevel: level,
      relationId: item.relationId ?? `REL-D-202610-${id.slice(-3)}`,
      effectiveAt: item.effectiveAt ?? "待授权生效",
      pendingItems: item.pendingItems.filter((task) => task !== "待分配推荐人"),
      statusNote: "已分配推荐渠道，等待门槛任务完成",
    } : item));
    setAssignmentFor(null);
  };

  const confirmFinance = (id: string) => {
    setChannels((items) => items.map((item) => {
      if (item.id !== id) return item;
      const amount = item.gateRequirement.match(/¥[\d,]+/)?.[0];
      return {
        ...item,
        financeStatus: "已到账",
        gateCurrent: amount ? `${amount} / ${amount}` : item.gateCurrent,
        pendingItems: item.pendingItems.filter((task) => !task.includes("财务核验")),
        statusNote: amount ? "资金已确认到账，等待授权审核" : "资金已确认到账，等待条件任务完成",
      };
    }));
    setFinanceFor(null);
  };

  const createGateOrder = (id: string) => {
    setChannels((items) => items.map((item) => item.id === id ? {
      ...item,
      gateOrderNo: `CO${new Date().toISOString().slice(0, 10).replace(/-/g, "")}${id.slice(-3)}`,
      pendingItems: item.pendingItems.filter((task) => !task.includes("创建")),
      statusNote: "门槛渠道进货单已创建，待支付与任务进度回写",
    } : item));
  };

  const completeTask = (id: string, task: string) => {
    setChannels((items) => items.map((item) => item.id === id ? {
      ...item,
      pendingItems: item.pendingItems.filter((itemTask) => itemTask !== task),
      statusNote: `已回写“${task}”，可继续完成后续审核`,
    } : item));
    setTaskFor(null);
  };

  const rejectApplication = (id: string, refund: boolean) => {
    setChannels((items) => items.map((item) => item.id === id ? {
      ...item,
      status: "已拒绝",
      financeStatus: refund ? "已退款" : item.financeStatus,
      statusNote: refund ? "申请已拒绝，资金已退款" : "申请已拒绝，无需退款",
    } : item));
    setRejectFor(null);
  };

  const resumeProject = (permissionId: string) => {
    setProjects((items) => items.map((item) => item.id === permissionId ? {
      ...item,
      status: "待完成",
      progress: "等待资格复核",
      updatedAt: "刚刚",
      pauseReason: undefined,
    } : item));
  };

  const openOrderManagement = () => {
    setOrderMgmtIntent(null);
    onNavigate("platform_order_management");
  };

  const tabs = [
    { id: "待审核" as const, label: "待审核", count: channels.filter((item) => item.status === "待审核").length },
    { id: "已通过" as const, label: "已通过", count: channels.filter((item) => item.status === "已通过").length },
    { id: "已拒绝" as const, label: "已拒绝", count: channels.filter((item) => item.status === "已拒绝").length },
    { id: "已暂停" as const, label: "已暂停", count: channels.filter((item) => item.status === "已暂停").length },
  ];

  return (
    <div className="min-h-full bg-[#F5F7F9] pb-20">
      <section className="rounded-b-[28px] bg-[#CCFF00] px-4 pb-4 pt-3 shadow-[0_10px_24px_rgba(129,170,0,0.2)]">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-black text-black/55">授权与关系链</div>
          <BusinessRuleNote title="渠道授权与关系链" children={[
            "意向登记可跳过；正式申请从模式配置允许的等级中选择，购买任务从申请内直接下单。",
            "无关系链时自动归属平台指定推荐账号；推荐关系和审核、财务权限分开记录。",
            "授权生效后再补充授权书资料；提货可发往本人、其他渠道或零售客户指定地址。",
          ]} />
        </div>
        <div className="mt-3 grid grid-cols-3 divide-x divide-black/10">
          <Summary label="渠道档案" value={`${channels.length}`} hint="演示数据" />
          <Summary label="正在经营" value={`${activeChannels.length}`} hint="已生效" />
          <Summary label="本期申请" value={`${newThisPeriod}`} hint="待办审核" />
        </div>
        <div className="mt-2 flex items-center gap-1 rounded-lg bg-black/10 p-1">
          <label className="relative block min-w-0 flex-1"><Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜索渠道、申请单、项目..." className="h-8 w-full rounded-md bg-white pl-7 pr-2 text-[10px] font-bold text-slate-800 outline-none placeholder:text-slate-400" /></label>
          <button type="button" onClick={() => setShowFilters(!showFilters)} aria-label="筛选渠道" className={["flex h-8 w-8 shrink-0 items-center justify-center rounded-md", showFilters ? "bg-white text-slate-600" : "bg-black text-[#CCFF00]"].join(" ")}><Filter className="h-3 w-3" /></button>
          <button type="button" className="flex h-8 shrink-0 items-center gap-1 rounded-md bg-white px-2 text-[9px] font-black text-slate-700"><ArrowUpDown className="h-3 w-3" />排序</button>
          <button type="button" onClick={() => setSelected(createDraftChannel())} className="flex h-8 shrink-0 items-center rounded-md bg-black px-2 text-[9px] font-black text-[#CCFF00]">招募</button>
        </div>
      </section>

      <div className="flex gap-1 overflow-x-auto px-4 pb-1 pt-2 no-scrollbar">
        {[
          ["audit", "授权申请"],
          ["directory", "我的渠道"],
          ["relations", "关系链"],
        ].map(([id, label]) => <button key={id} type="button" onClick={() => setManagementView(id as ChannelManagementView)} className={["h-8 shrink-0 rounded-xl px-3 text-[10px] font-black", managementView === id ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>{label}</button>)}
      </div>

      {managementView === "audit" && <main className="pt-1">
        <div className="flex gap-1 overflow-x-auto px-4 pb-1 no-scrollbar"><button type="button" onClick={() => setApplicationMode("formal")} className={["h-7 shrink-0 rounded-md px-3 text-[9px] font-black", applicationMode === "formal" ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>正式申请</button><button type="button" onClick={() => setApplicationMode("intent")} className={["h-7 shrink-0 rounded-md px-3 text-[9px] font-black", applicationMode === "intent" ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>意向登记</button></div>
        {applicationMode === "intent" ? <IntentRegistrationView onCreate={() => setSelected(createDraftChannel())} /> : <>
        <div className="flex gap-1 overflow-x-auto px-4 pb-0.5 no-scrollbar">{tabs.map((tab) => <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={["flex h-7 shrink-0 items-center rounded-md px-3 text-[9px] font-black shadow-sm", activeTab === tab.id ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500"].join(" ")}>{tab.label}</button>)}</div>
        <div className="space-y-2 px-4 pt-2">
          {showFilters && <FilterPanel level={levelFilter} mode={modeFilter} onLevel={setLevelFilter} onMode={setModeFilter} />}
          <div className="flex items-center justify-between"><div><p className="text-[11px] font-black text-slate-700">授权队列 <span className="text-slate-400">· {filteredChannels.length} 条</span></p><p className="mt-0.5 text-[9px] font-bold text-slate-400">资格待办不会单独改变主状态</p></div><ShieldCheck className="h-4 w-4 text-[#557400]" /></div>
          {filteredChannels.map((channel) => <ChannelCard key={channel.id} channel={channel} onOpen={() => setSelected(channel)} onAssign={() => setAssignmentFor(channel)} onFinance={() => setFinanceFor(channel)} onReject={() => setRejectFor(channel)} onCreateOrder={() => createGateOrder(channel.id)} onTask={() => setTaskFor(channel)} onApprove={() => changeStatus(channel.id, "已通过")} onResume={() => changeStatus(channel.id, "待审核")} />)}
          {!filteredChannels.length && <EmptyState title="没有符合条件的渠道申请" />}
        </div>
        </>}
      </main>}

      {managementView === "directory" && <ChannelDirectoryView channels={channels} projects={projects} onOpen={setSelected} onOrders={openOrderManagement} />}
      {managementView === "relations" && <ChannelRelationsView channels={channels} onAssign={setAssignmentFor} />}

      {selected && <ChannelDetail channel={selected} projects={projects.filter((item) => item.channelId === selected.id)} onClose={() => setSelected(null)} onProjects={() => { setSelected(null); setManagementView("directory"); }} />}
      {assignmentFor && <AssignmentSheet channel={assignmentFor} onClose={() => setAssignmentFor(null)} onAssign={assignReferrer} />}
      {financeFor && <FinanceSheet channel={financeFor} onClose={() => setFinanceFor(null)} onConfirm={() => confirmFinance(financeFor.id)} />}
      {rejectFor && <RejectSheet channel={rejectFor} onClose={() => setRejectFor(null)} onReject={rejectApplication} />}
      {taskFor && <TaskSheet channel={taskFor} onClose={() => setTaskFor(null)} onComplete={completeTask} onNavigate={onNavigate} />}
    </div>
  );
}

function Summary({ label, value, hint }: { label: string; value: string; hint: string }) {
  return <div className="px-2 first:pl-0"><p className="text-[9px] font-bold text-black/50">{label}</p><p className="mt-1 text-[17px] font-black text-black">{value}</p><p className="text-[8px] font-bold text-black/45">{hint}</p></div>;
}

function FilterPanel({ level, mode, onLevel, onMode }: { level: "all" | ChannelLevel; mode: "all" | ChannelRecord["mode"]; onLevel: (value: "all" | ChannelLevel) => void; onMode: (value: "all" | ChannelRecord["mode"]) => void }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><p className="text-[10px] font-black text-slate-500">渠道等级</p><div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">{(["all", "D4", "D5"] as const).map((item) => <button key={item} type="button" onClick={() => onLevel(item)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", level === item ? "bg-black text-[#CCFF00]" : "bg-slate-100 text-slate-500"].join(" ")}>{item === "all" ? "全部等级" : item === "D4" ? "D4 分公司负责人" : "D5 分公司合伙人"}</button>)}</div><p className="mt-3 text-[10px] font-black text-slate-500">项目经营模式</p><div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">{(["all", "CPS推广", "一件代发", "囤货经营", "混合模式"] as const).map((item) => <button key={item} type="button" onClick={() => onMode(item)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", mode === item ? "bg-black text-[#CCFF00]" : "bg-slate-100 text-slate-500"].join(" ")}>{item === "all" ? "全部模式" : item}</button>)}</div></section>;
}

function ChannelCard({ channel, onOpen, onAssign, onFinance, onReject, onCreateOrder, onTask, onApprove, onResume }: { channel: ChannelRecord; onOpen: () => void; onAssign: () => void; onFinance: () => void; onReject: () => void; onCreateOrder: () => void; onTask: () => void; onApprove: () => void; onResume: () => void }) {
  const statusClass = channel.status === "已通过" ? "bg-[#E7FFC3] text-[#4C7200]" : channel.status === "待审核" ? "bg-[#FFF1D9] text-[#B85D00]" : channel.status === "已暂停" ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500";
  const isReady = Boolean(channel.referrerName) && channel.financeStatus === "已到账" && channel.pendingItems.length === 0;
  return <article className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)]">
    <button type="button" onClick={onOpen} className="flex w-full items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-3.5 py-2 text-left"><span className="font-mono text-[10px] font-black text-slate-700">{channel.applicationNo}</span><span className="text-[9px] font-bold text-slate-400">申请 {channel.appliedAt}</span></button>
    <button type="button" onClick={onOpen} className="flex w-full items-start gap-3 px-3.5 pt-3.5 text-left">{channel.avatar ? <img src={channel.avatar} alt={channel.wechatName + "头像"} className="h-11 w-11 shrink-0 rounded-2xl object-cover" /> : <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">{channel.level}</div>}<div className="min-w-0 flex-1"><h2 className="truncate text-[15px] font-black text-slate-900">{channel.wechatName}</h2><p className="mt-1 truncate text-[10px] font-bold text-slate-500">{channel.subjectName} · {channel.level} {channel.levelName}</p><p className="mt-1 text-[10px] font-black text-[#4C7200]">{channel.applicationType === "平台身份" ? "申请平台身份" : `申请项目：${channel.projectName}`}</p></div><span className={["shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black", statusClass].join(" ")}>{channel.status}</span><ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" /></button>
    {channel.status === "待审核" && <div className="bg-[#F8FAFC] px-3.5 py-3"><div className="flex items-center justify-between gap-2"><p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-400">推荐人：{channel.referrerName ? `${channel.referrerName} · ${channel.referrerLevel}` : "未填写 · 默认账号待确认"}</p><button type="button" onClick={onAssign} className={["shrink-0 rounded-xl px-2.5 py-2 text-[10px] font-black", channel.referrerName ? "border border-slate-300 bg-white text-slate-600" : "bg-black text-[#CCFF00]"].join(" ")}>{channel.referrerName ? "调整归属" : "分配推荐人"}</button></div><div className="mt-2 rounded-xl bg-white px-2.5 py-2"><div className="flex items-center justify-between"><span className="text-[10px] font-bold text-slate-400">条件：{channel.gateRequirement}</span><span className="text-[10px] font-black text-slate-700">{channel.gateCurrent}</span></div><div className="mt-1 text-[9px] font-bold text-slate-400">申请任务订单：{channel.gateOrderNo === "待创建" || channel.gateOrderNo === "CO待创建" ? "由申请人从任务进入下单" : channel.gateOrderNo} · 资金：{channel.financeStatus}</div></div><div className="mt-2 flex gap-1.5 overflow-x-auto no-scrollbar">{channel.pendingItems.map((task) => <button type="button" key={task} onClick={onTask} className="shrink-0 rounded-full bg-[#FFF1D9] px-2 py-1 text-[9px] font-black text-[#B85D00]">{task}</button>)}</div><div className="mt-3 grid grid-cols-2 gap-2"><button type="button" onClick={onAssign} className="rounded-xl border border-slate-300 bg-white py-2 text-[10px] font-black text-slate-600">推荐人</button><button type="button" onClick={onFinance} className="rounded-xl border border-orange-200 bg-[#FFF5E7] py-2 text-[10px] font-black text-[#B85D00]">核验到账</button></div><div className="mt-2 grid grid-cols-2 gap-2"><button type="button" onClick={onReject} className="rounded-xl border border-orange-200 bg-[#FFF5E7] py-2 text-[10px] font-black text-[#B85D00]">拒绝申请</button><button type="button" disabled={!isReady} onClick={onApprove} className="rounded-xl bg-black py-2 text-[10px] font-black text-[#CCFF00] disabled:bg-slate-200 disabled:text-slate-400">通过审核</button></div></div>}
    {channel.status === "已通过" && <div className="mx-3.5 mt-3 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-3"><Metric label="本期销售" value={channel.sales} /><Metric label="零售订单" value={`${channel.orders} 单`} /><Metric label="渠道收益" value={channel.settlement} /></div>}
    {channel.status === "已暂停" && <div className="m-3 rounded-xl border border-red-100 bg-red-50 p-2.5"><p className="text-[10px] font-black text-red-700">暂停原因：{channel.suspensionReason}</p><button type="button" onClick={onResume} className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-black py-2 text-[10px] font-black text-[#CCFF00]"><RefreshCw className="h-3 w-3" />发起资格复核</button></div>}
    {channel.status !== "待审核" && channel.status !== "已暂停" && <div className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-3"><p className="min-w-0 flex-1 truncate text-[10px] font-bold text-slate-500">{channel.statusNote}</p><button type="button" onClick={onOpen} className="rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]">查看详情</button></div>}
  </article>;
}

function ChannelDirectoryView({ channels, projects, onOpen, onOrders }: { channels: ChannelRecord[]; projects: ProjectPermission[]; onOpen: (channel: ChannelRecord) => void; onOrders: (channelName: string) => void }) {
  const active = channels.filter((channel) => channel.status === "已通过");
  return <section className="space-y-2 px-4 pt-2"><div className="grid grid-cols-3 gap-2"><InfoMetric label="已生效" value={`${active.length}`} /><InfoMetric label="项目权限" value={`${projects.filter((item) => item.status === "已生效").length}`} /><InfoMetric label="待复核" value={`${projects.filter((item) => item.status === "已暂停").length}`} /></div><div className="flex items-center justify-between py-1"><div><p className="text-[11px] font-black text-slate-700">渠道档案</p><p className="text-[9px] font-bold text-slate-400">主体、资格、项目和经营摘要</p></div><UserRound className="h-4 w-4 text-slate-400" /></div>{active.map((channel) => <article key={channel.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><button type="button" onClick={() => onOpen(channel)} className="flex w-full items-center gap-3 text-left"><img src={channel.avatar} alt={channel.wechatName} className="h-10 w-10 rounded-xl object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-[13px] font-black text-slate-900">{channel.wechatName}</p><p className="mt-1 truncate text-[9px] font-bold text-slate-400">{channel.level} · {channel.subjectType} · {channel.projectName}</p><p className="mt-1 text-[9px] font-bold text-[#557400]">关系：{channel.relationId} · 生效 {channel.effectiveAt}</p></div><ChevronRight className="h-4 w-4 text-slate-300" /></button><div className="mt-3 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-2.5"><Metric label="销售" value={channel.sales} /><Metric label="订单" value={`${channel.orders} 单`} /><Metric label="收益" value={channel.settlement} /></div><button type="button" onClick={() => onOrders(channel.wechatName)} className="mt-2 flex h-8 w-full items-center justify-center gap-1 rounded-xl bg-[#F1FFD0] text-[10px] font-black text-[#557400]">查看渠道订单监管 <ExternalLink className="h-3 w-3" /></button></article>)}{!active.length && <EmptyState title="没有已生效渠道" />}</section>;
}

function ProjectPermissionsView({ projects, channels, onOpen, onResume, onTask }: { projects: ProjectPermission[]; channels: ChannelRecord[]; onOpen: (channel: ChannelRecord) => void; onResume: (id: string) => void; onTask: (permission: ProjectPermission) => void }) {
  const statusStyle: Record<ProjectPermissionStatus, string> = { "已生效": "bg-[#E7FFC3] text-[#4C7200]", "待完成": "bg-[#FFF1D9] text-[#B85D00]", "已暂停": "bg-red-50 text-red-600" };
  return <section className="space-y-2 px-4 pt-2"><div className="rounded-2xl border border-[#D7EAA3] bg-[#F7FFE8] p-3"><p className="text-[11px] font-black text-[#4C7200]">项目权限独立生效</p><p className="mt-1 text-[9px] font-bold leading-5 text-slate-500">平台身份是前置资格；每个项目独立保存条件快照、账号授权、暂停原因和复核结果。</p></div>{projects.map((permission) => { const channel = channels.find((item) => item.id === permission.channelId); return <article key={permission.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start justify-between gap-2"><button type="button" onClick={() => channel && onOpen(channel)} className="min-w-0 text-left"><p className="truncate text-[12px] font-black text-slate-900">{permission.projectName}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{channel?.wechatName} · {channel?.level} · {permission.applicationNo}</p></button><span className={["shrink-0 rounded-full px-2 py-1 text-[9px] font-black", statusStyle[permission.status]].join(" ")}>{permission.status}</span></div><div className="mt-3 rounded-xl bg-[#F8FAFC] p-2.5 text-[9px]"><div className="flex justify-between gap-3"><span className="font-bold text-slate-400">条件快照</span><span className="text-right font-black text-slate-700">{permission.condition}</span></div><div className="mt-2 flex justify-between gap-3"><span className="font-bold text-slate-400">进度</span><span className="font-black text-slate-700">{permission.progress}</span></div><div className="mt-2 flex justify-between gap-3"><span className="font-bold text-slate-400">账号授权</span><span className="font-black text-slate-700">{permission.account}</span></div></div>{permission.pauseReason && <p className="mt-2 rounded-lg bg-red-50 px-2.5 py-2 text-[9px] font-bold text-red-600">暂停原因：{permission.pauseReason}</p>}<div className="mt-2 flex gap-2">{permission.status === "已暂停" ? <button type="button" onClick={() => onResume(permission.id)} className="flex h-8 flex-1 items-center justify-center gap-1 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]"><TimerReset className="h-3 w-3" />资格复核</button> : permission.status === "待完成" ? <button type="button" onClick={() => onTask(permission)} className="flex h-8 flex-1 items-center justify-center gap-1 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]"><PackageCheck className="h-3 w-3" />处理项目条件</button> : <span className="flex h-8 flex-1 items-center justify-center rounded-xl bg-[#F1FFD0] text-[10px] font-black text-[#557400]">项目经营权限正常</span>}</div></article>; })}</section>;
}

function ChannelOrdersView({ orders, filter, pending, overdue, avgDispatchHours, onFilter, onOpen }: { orders: ChannelOrderSupervision[]; filter: "全部" | ChannelOrderSupervision["status"]; pending: number; overdue: number; avgDispatchHours: number; onFilter: (value: "全部" | ChannelOrderSupervision["status"]) => void; onOpen: (channelName: string) => void }) {
  const filters: ("全部" | ChannelOrderSupervision["status"])[] = ["全部", "待发货", "待平台处理", "已逾期", "已发货"];
  return <section className="space-y-2 px-4 pt-2"><div className="grid grid-cols-3 gap-2"><InfoMetric label="待履约" value={`${pending}`} /><InfoMetric label="已逾期" value={`${overdue}`} tone="danger" /><InfoMetric label="平均发货" value={`${avgDispatchHours}h`} /></div><div className="flex gap-1 overflow-x-auto no-scrollbar">{filters.map((item) => <button key={item} type="button" onClick={() => onFilter(item)} className={["h-7 shrink-0 rounded-lg px-2.5 text-[9px] font-black", filter === item ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500 shadow-sm"].join(" ")}>{item}</button>)}</div><div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-[12px] font-black text-slate-800">渠道订单监管</p><p className="mt-1 text-[9px] font-bold text-slate-400">仅聚合 SO 零售订单；CO、WD、FO 在订单管理追溯。</p></div><Activity className="h-4 w-4 text-[#557400]" /></div><div className="mt-3 space-y-2">{orders.map((order) => <article key={order.id} className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-2.5"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-[11px] font-black text-slate-800">{order.id} · {order.channelName}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{order.customerName} · {order.projectName} · {order.placedAt}</p></div><OrderStatus status={order.status} /></div><div className="mt-2 grid grid-cols-3 gap-2 text-[9px]"><span><b className="block text-slate-400">金额</b><strong className="text-slate-800">{order.amount}</strong></span><span><b className="block text-slate-400">履约来源</b><strong className="text-slate-800">{order.fulfillmentSource}</strong></span><span><b className="block text-slate-400">时限</b><strong className="text-slate-800">{order.dueAt}</strong></span></div><button type="button" onClick={() => onOpen(order.channelName)} className="mt-2 flex h-8 w-full items-center justify-center gap-1 border-t border-slate-200 pt-2 text-[10px] font-black text-[#557400]">在订单管理查看履约 <ExternalLink className="h-3 w-3" /></button></article>)}</div></div></section>;
}

function ChannelRelationsView({ channels, onAssign }: { channels: ChannelRecord[]; onAssign: (channel: ChannelRecord) => void }) {
  const related = channels.filter((channel) => channel.referrerName || channel.status === "已通过");
  return <section className="space-y-2 px-4 pt-2"><div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start justify-between"><div><p className="text-[12px] font-black text-slate-800">D 系列渠道发展链</p><p className="mt-1 text-[9px] font-bold leading-5 text-slate-400">D1-D3 是平台公司权限；D4-D5 是渠道商。团长与推荐客户不再形成新的渠道等级。</p></div><GitBranch className="h-4 w-4 text-slate-400" /></div><div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-black p-3 text-white"><RolePill code="D1" label="平台操作" /><RolePill code="D2" label="默认查看" /><RolePill code="D3" label="默认查看" /></div></div>{related.map((channel) => <article key={channel.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-[11px] font-black text-[#CCFF00]">{channel.level}</span><div className="min-w-0 flex-1"><p className="truncate text-[12px] font-black text-slate-800">{channel.wechatName}</p><p className="mt-1 text-[9px] font-bold text-slate-400">推荐人：{channel.referrerName ?? "待分配"} · {channel.referrerLevel ?? "—"}</p></div><button type="button" onClick={() => onAssign(channel)} className="text-[10px] font-black text-[#557400]">调整关系</button></div><div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-[#F8FAFC] p-2.5 text-[9px]"><span><b className="block text-slate-400">关系编号</b><strong className="text-slate-700">{channel.relationId ?? "待授权生成"}</strong></span><span><b className="block text-slate-400">生效时间</b><strong className="text-slate-700">{channel.effectiveAt ?? "待授权生效"}</strong></span></div><div className="mt-2 flex items-center gap-1 text-[9px] font-bold text-slate-400"><History className="h-3 w-3" />归属调整会保留历史关系和收益归属快照</div></article>)}</section>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="min-w-0 px-2 first:pl-0"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-1 truncate text-[13px] font-black text-slate-800">{value}</p></div>; }
function IntentRegistrationView({ onCreate }: { onCreate: () => void }) {
  return <section className="space-y-2 px-4 pt-2"><div className="rounded-2xl border border-[#D7EAA3] bg-[#F7FFE8] p-3"><p className="text-[11px] font-black text-[#4C7200]">意向登记不等于授权审核</p><p className="mt-1 text-[9px] font-bold leading-5 text-slate-500">先记录沟通意向，推荐人确认后发送正式授权申请链接；申请人再自行选择配置允许的等级并完成条件任务。</p></div><article className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start justify-between"><div><p className="font-mono text-[10px] font-black text-slate-700">LEAD20261012-001</p><p className="mt-1 text-[9px] font-bold text-slate-400">登记 · 今天 11:20</p></div><span className="rounded-full bg-[#FFF1D9] px-2 py-1 text-[9px] font-black text-[#B85D00]">待联系</span></div><div className="mt-3 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">意</div><div className="min-w-0 flex-1"><p className="text-[14px] font-black text-slate-900">待填写申请人</p><p className="mt-1 text-[10px] font-bold text-slate-500">意向等级：从模式配置中选择</p><p className="mt-1 text-[9px] font-bold text-slate-400">关系链：未携带，进入后自动归属默认推荐账号</p></div></div><div className="mt-3 grid grid-cols-2 gap-2"><button type="button" onClick={onCreate} className="h-9 rounded-xl border border-slate-200 text-[10px] font-black text-slate-600">记录沟通</button><button type="button" onClick={onCreate} className="h-9 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">发送正式申请链接</button></div></article></section>;
}
function InfoMetric({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "danger" }) { return <div className="rounded-xl bg-white p-2.5 shadow-sm"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className={["mt-1 text-[15px] font-black", tone === "danger" ? "text-red-600" : "text-slate-900"].join(" ")}>{value}</p></div>; }
function RolePill({ code, label }: { code: string; label: string }) { return <div><p className="text-[10px] font-black text-[#CCFF00]">{code}</p><p className="mt-1 text-[8px] font-bold text-white/55">{label}</p></div>; }
function OrderStatus({ status }: { status: ChannelOrderSupervision["status"] }) { const style = status === "已逾期" ? "bg-red-50 text-red-600" : status === "待平台处理" ? "bg-[#FFF1D9] text-[#B85D00]" : status === "已发货" ? "bg-[#E7FFC3] text-[#4C7200]" : "bg-white text-slate-500"; return <span className={["shrink-0 rounded-full px-2 py-1 text-[9px] font-black", style].join(" ")}>{status}</span>; }
function EmptyState({ title }: { title: string }) { return <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center text-[11px] font-bold text-slate-400">{title}</div>; }

function AssignmentSheet({ channel, onClose, onAssign }: { channel: ChannelRecord; onClose: () => void; onAssign: (id: string, name: string, level: string) => void }) {
  const candidates = [{ name: "张总渠道", level: "D4 分公司负责人", team: "45 人", projects: "3 个" }, { name: "华南健康渠道", level: "D5 分公司合伙人", team: "126 人", projects: "5 个" }];
  return <BottomSheet onClose={onClose}><SheetHeader eyebrow={channel.referrerName ? "调整渠道归属" : "分配推荐人"} title={channel.wechatName} onClose={onClose} /><p className="mt-3 rounded-xl bg-[#FFF5E7] px-3 py-2.5 text-[10px] font-bold text-[#B85D00]">关系变更将冻结本次申请的推荐关系快照，并保留历史收益归属。</p><p className="mt-4 text-[11px] font-black text-slate-700">选择符合 D4/D5 招募权限的渠道</p><div className="mt-2 space-y-2">{candidates.map((candidate) => <button key={candidate.name} type="button" onClick={() => onAssign(channel.id, candidate.name, candidate.level)} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left active:bg-slate-50"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">D</div><div className="min-w-0 flex-1"><p className="text-[12px] font-black text-slate-800">{candidate.name}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{candidate.level} · 团队 {candidate.team} · 项目 {candidate.projects}</p></div><ChevronRight className="h-4 w-4 text-slate-400" /></button>)}</div></BottomSheet>;
}

function FinanceSheet({ channel, onClose, onConfirm }: { channel: ChannelRecord; onClose: () => void; onConfirm: () => void }) { const expected = channel.gateRequirement.match(/¥[\d,]+/)?.[0] ?? "按关联 CO 订单核对"; return <BottomSheet onClose={onClose}><SheetHeader eyebrow="财务核验" title={channel.applicationNo} onClose={onClose} /><div className="mt-4 space-y-2 rounded-2xl bg-[#F8FAFC] p-3"><LedgerLine label="授权范围" value={channel.applicationType === "平台身份" ? "平台身份授权" : channel.projectName ?? "项目授权"} /><LedgerLine label="关联渠道进货单" value={channel.gateOrderNo ?? "待创建"} /><LedgerLine label="应收金额" value={expected} /><LedgerLine label="资金状态" value={channel.financeStatus} /></div><button type="button" onClick={onConfirm} className="mt-4 h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">确认已收款</button></BottomSheet>; }

function RejectSheet({ channel, onClose, onReject }: { channel: ChannelRecord; onClose: () => void; onReject: (id: string, refund: boolean) => void }) { const paid = channel.financeStatus === "已到账"; return <BottomSheet onClose={onClose}><SheetHeader eyebrow="拒绝申请" title={channel.wechatName} onClose={onClose} /><p className="mt-4 rounded-2xl bg-[#FFF5E7] px-3 py-3 text-[11px] font-bold text-[#B85D00]">{paid ? "已确认收款，拒绝后需要保留退款处理记录。" : "尚未确认收款，拒绝不会生成退款。"}</p><div className="mt-4 grid grid-cols-2 gap-2"><button type="button" onClick={() => onReject(channel.id, false)} className="h-11 rounded-xl border border-slate-300 text-[11px] font-black text-slate-600">拒绝，不退款</button><button type="button" onClick={() => onReject(channel.id, true)} className="h-11 rounded-xl bg-black text-[11px] font-black text-[#CCFF00]">{paid ? "拒绝并记录退款" : "确认拒绝"}</button></div></BottomSheet>; }

function TaskSheet({ channel, onClose, onComplete, onNavigate }: { channel: ChannelRecord; onClose: () => void; onComplete: (id: string, task: string) => void; onNavigate: (page: string) => void }) { return <BottomSheet onClose={onClose}><SheetHeader eyebrow="资格任务" title={channel.applicationNo} onClose={onClose} /><p className="mt-2 text-[10px] font-bold leading-5 text-slate-500">任务从项目模式配置读取。商品与 SKU 任务应携带 applicationId / projectId / taskId 回写；当前为前端演示交互。</p><div className="mt-3 space-y-2">{channel.pendingItems.map((task) => <div key={task} className="rounded-2xl border border-slate-200 p-3"><p className="text-[11px] font-black text-slate-800">{task}</p><div className="mt-2 grid grid-cols-2 gap-2"><button type="button" onClick={() => onNavigate(task.includes("账号") ? "channel_stores" : "s2b2c_purchase")} className="h-9 rounded-xl border border-slate-200 text-[10px] font-black text-slate-600">前往处理</button><button type="button" onClick={() => onComplete(channel.id, task)} className="h-9 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">模拟回写完成</button></div></div>)}</div></BottomSheet>; }

function ChannelDetail({ channel, projects, onClose, onProjects }: { channel: ChannelRecord; projects: ProjectPermission[]; onClose: () => void; onProjects: () => void }) { const rows = [["申请类型", channel.applicationType], ["申请单号", channel.applicationNo], ["D 级别", `${channel.level} ${channel.levelName}`], ["授权状态", channel.status], ["推荐关系", channel.relationId ?? "待授权生成"], ["关联 CO", channel.gateOrderNo ?? "待创建"]]; return <BottomSheet onClose={onClose}><SheetHeader eyebrow="渠道档案" title={channel.wechatName} onClose={onClose} /><div className="mt-3 rounded-2xl bg-[#F8FAFC] p-3"><p className="text-[9px] font-bold text-slate-400">主体与账号</p><p className="mt-1 text-[12px] font-black text-slate-800">{channel.subjectName} · {channel.subjectType}</p><p className="mt-1 text-[9px] font-bold text-slate-500">{channel.wechatId} · {channel.phone}</p></div><div className="mt-3 grid grid-cols-2 gap-2">{rows.map(([label, value]) => <div key={label} className="rounded-xl bg-[#F8FAFC] p-2.5"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className="mt-1 text-[11px] font-black text-slate-800">{value}</p></div>)}</div><div className="mt-3 rounded-2xl border border-slate-200 p-3"><div className="flex items-center justify-between"><p className="text-[11px] font-black text-slate-800">项目权限</p><span className="text-[10px] font-black text-[#557400]">{projects.length} 项</span></div><p className="mt-1 text-[9px] font-bold text-slate-500">{projects.map((item) => `${item.projectName} · ${item.status}`).join(" / ") || "暂未申请项目"}</p></div><button type="button" onClick={onProjects} className="mt-4 flex h-11 w-full items-center justify-center gap-1 rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">查看项目权限 <ChevronRight className="h-4 w-4" /></button></BottomSheet>; }

function BottomSheet({ children, onClose }: { children: React.ReactNode; onClose: () => void }) { return <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={onClose}><div className="max-h-[82vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-4" onClick={(event) => event.stopPropagation()}>{children}</div></div>; }
function SheetHeader({ eyebrow, title, onClose }: { eyebrow: string; title: string; onClose: () => void }) { return <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold text-slate-400">{eyebrow}</p><h2 className="mt-1 text-[17px] font-black text-slate-900">{title}</h2></div><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button></div>; }
function LedgerLine({ label, value }: { label: string; value: string }) { return <div className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0"><span className="text-[10px] font-bold text-slate-400">{label}</span><span className="text-[11px] font-black text-slate-800">{value}</span></div>; }
function createDraftChannel(): ChannelRecord { return { id: "new", applicationNo: "PA待生成", avatar: "", wechatName: "待填写", subjectName: "待填写", subjectType: "个人渠道", wechatId: "待绑定", phone: "待填写", level: "D4", levelName: "分公司负责人", identity: "公司直属", status: "待审核", applicationType: "平台身份", mode: "CPS推广", sales: "¥0", orders: 0, team: 0, settlement: "¥0", appliedAt: "待创建", gateRequirement: "待从模式配置读取", gateCurrent: "0 / 待配置", gateOrderNo: "待创建", pendingItems: ["待填写申请资料"], materials: "待提交", authorization: "待绑定", statusNote: "新建渠道招募申请", financeStatus: "待核实" }; }
