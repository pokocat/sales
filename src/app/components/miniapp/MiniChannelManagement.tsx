import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowUpDown,
  BadgeCheck,
  Building2,
  ChevronRight,
  Clock3,
  ExternalLink,
  FileCheck2,
  Filter,
  GitBranch,
  History,
  Link2,
  MessageCircle,
  Phone,
  PackageCheck,
  RefreshCw,
  QrCode,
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

type PlatformModeRule = {
  supplierCount?: number;
  personalRevenue?: number;
  enablePersonalRevenue?: boolean;
  directAgents?: number;
  enableDirectAgents?: boolean;
  teamTotalAgents?: number;
  enableTeamTotalAgents?: boolean;
  activeCycleDays?: number;
  enableActiveCycle?: boolean;
  mode?: "auto" | "manual";
};

function readPlatformModeRules(): Record<string, PlatformModeRule> {
  if (typeof window === "undefined" || !window.localStorage) return {};
  try {
    const saved = JSON.parse(window.localStorage.getItem("platform-mode-upgrade-conditions") || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function formatPlatformModeRule(rule: PlatformModeRule | undefined, fallback: string) {
  if (!rule) return fallback;
  const conditions: string[] = [];
  if (Number(rule.supplierCount) > 0) conditions.push(`发展≥${rule.supplierCount}家`);
  if (rule.enablePersonalRevenue && Number(rule.personalRevenue) > 0) conditions.push(`业绩≥${rule.personalRevenue}万`);
  if (rule.enableDirectAgents && Number(rule.directAgents) > 0) conditions.push(`直推≥${rule.directAgents}人`);
  if (rule.enableTeamTotalAgents && Number(rule.teamTotalAgents) > 0) conditions.push(`团队≥${rule.teamTotalAgents}人`);
  if (rule.enableActiveCycle && Number(rule.activeCycleDays) > 0) conditions.push(`持续${rule.activeCycleDays}天`);
  return conditions.length ? conditions.join(" · ") : fallback;
}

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
  referrerAvatar?: string;
  referrerWechatId?: string;
  referrerPhone?: string;
  relationId?: string;
  effectiveAt?: string;
  suspensionReason?: string;
  wechatStatus?: "待添加" | "添加中" | "已添加";
  corpWechatStatus?: "待添加" | "添加中" | "已添加";
  wechatAddAttempts?: number;
  corpWechatAddAttempts?: number;
  workPhoneContactRef?: string;
  remarkName?: string;
  groupName?: string;
  groupQrCodeUrl?: string;
  groupStatus?: "待分配" | "待入群" | "已入群";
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
    pendingItems: ["待申请人完成条件任务", "待财务核验到账"],
    materials: "资料完整 5/5",
    authorization: "微信账号已绑定",
    statusNote: "申请平台身份，不绑定具体项目",
    financeStatus: "待核实",
    referrerName: "平台默认渠道",
    referrerLevel: "D1 平台公司角色",
    referrerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    referrerWechatId: "wx_platform_default",
    referrerPhone: "138****0001",
    relationId: "REL-D-202610-018",
    wechatStatus: "待添加",
    wechatAddAttempts: 0,
    corpWechatStatus: "待添加",
    corpWechatAddAttempts: 0,
    remarkName: "美妆小王 · D4 授权申请",
    workPhoneContactRef: "channel-contact:CH001234",
    groupName: "平台 D4 新渠道服务群",
    groupStatus: "待入群",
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
    pendingItems: ["待补企业认证", "待绑定微信小店 CPS"],
    materials: "缺少企业认证",
    authorization: "缺少微信小店 CPS 绑定",
    statusNote: "平台身份已存在，正在申请项目授权",
    financeStatus: "待核实",
    referrerName: "张总渠道",
    referrerLevel: "D4 分公司负责人",
    referrerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    referrerWechatId: "wx_zhang_channel",
    referrerPhone: "136****8821",
    wechatStatus: "已添加",
    wechatAddAttempts: 2,
    corpWechatStatus: "待添加",
    corpWechatAddAttempts: 1,
    remarkName: "健康琳姐 · 营养项目授权",
    workPhoneContactRef: "channel-contact:CH001235",
    groupName: "张总渠道营养项目群",
    groupStatus: "已入群",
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
    referrerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    referrerWechatId: "wx_platform_direct",
    referrerPhone: "139****0001",
    relationId: "REL-D-202501-018",
    effectiveAt: "2025-01-18",
    wechatStatus: "已添加",
    wechatAddAttempts: 1,
    corpWechatStatus: "已添加",
    corpWechatAddAttempts: 1,
    remarkName: "张总渠道 · D4 经营渠道",
    workPhoneContactRef: "channel-contact:CH001236",
    groupName: "张总渠道经营交流群",
    groupStatus: "已入群",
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
    referrerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    referrerWechatId: "wx_zhang_channel",
    referrerPhone: "136****8821",
    wechatStatus: "待添加",
    wechatAddAttempts: 3,
    corpWechatStatus: "待添加",
    corpWechatAddAttempts: 1,
    remarkName: "李四运营 · 项目申请",
    workPhoneContactRef: "channel-contact:CH001237",
    groupName: "张总渠道待激活渠道群",
    groupStatus: "待入群",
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
    referrerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    referrerWechatId: "wx_platform_direct",
    referrerPhone: "139****0001",
    relationId: "REL-D-202411-012",
    effectiveAt: "2024-11-06",
    suspensionReason: "连续 30 天无有效经营记录，等待资格复核",
    wechatStatus: "已添加",
    wechatAddAttempts: 1,
    corpWechatStatus: "已添加",
    corpWechatAddAttempts: 2,
    remarkName: "华东健康管家 · 健康项目组",
    workPhoneContactRef: "channel-contact:CH001238",
    groupName: "健康项目组经营群",
    groupStatus: "已入群",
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
  const [wechatFor, setWechatFor] = useState<ChannelRecord | null>(null);
  const [corpWechatFor, setCorpWechatFor] = useState<ChannelRecord | null>(null);
  const [groupFor, setGroupFor] = useState<ChannelRecord | null>(null);
  const [groupQrFor, setGroupQrFor] = useState<ChannelRecord | null>(null);
  const [channels, setChannels] = useState(INITIAL_CHANNELS);
  const [contactNotice, setContactNotice] = useState("");
  useEffect(() => {
    if (!contactNotice) return;
    const timeout = window.setTimeout(() => setContactNotice(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [contactNotice]);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [showFilters, setShowFilters] = useState(false);
  const [applicationMode, setApplicationMode] = useState<"formal" | "intent">("formal");
  const [platformModeRules, setPlatformModeRules] = useState<Record<string, PlatformModeRule>>(() => readPlatformModeRules());

  useEffect(() => {
    const handleAutomationResult = (event: Event) => {
      const detail = (event as CustomEvent<{
        channelId: string;
        type: "wechat" | "corp";
        status: "success" | "failed";
      }>).detail;
      if (!detail?.channelId || !detail.type) return;
      const statusKey = detail.type === "wechat" ? "wechatStatus" : "corpWechatStatus";
      setChannels((items) => items.map((item) => item.id === detail.channelId ? {
        ...item,
        [statusKey]: detail.status === "success" ? "已添加" : "待添加",
      } : item));
    };
    window.addEventListener("ai-work-phone-add-contact-result", handleAutomationResult);
    return () => window.removeEventListener("ai-work-phone-add-contact-result", handleAutomationResult);
  }, []);

  useEffect(() => {
    const syncPlatformModeRules = () => setPlatformModeRules(readPlatformModeRules());
    window.addEventListener("platform-mode-rules-updated", syncPlatformModeRules);
    window.addEventListener("storage", syncPlatformModeRules);
    return () => {
      window.removeEventListener("platform-mode-rules-updated", syncPlatformModeRules);
      window.removeEventListener("storage", syncPlatformModeRules);
    };
  }, []);

  const filteredChannels = useMemo(() => channels.filter((channel) => {
    const query = [channel.wechatName, channel.id, channel.identity, channel.subjectName, channel.projectName ?? ""].join(" ").toLowerCase();
    return (!search.trim() || query.includes(search.toLowerCase())) && channel.status === activeTab && (levelFilter === "all" || channel.level === levelFilter) && (modeFilter === "all" || channel.mode === modeFilter);
  }), [activeTab, channels, levelFilter, modeFilter, search]);

  const activeChannels = channels.filter((channel) => channel.status === "已通过");
  const newThisPeriod = channels.filter((channel) => channel.appliedAt.includes("今天") || channel.appliedAt.includes("昨天")).length;
  const pendingApplications = channels.filter((channel) => channel.status === "待审核").length;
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
      statusNote: "推荐人已重新分配，申请条件与历史收益按原记录保留",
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

  const confirmWechat = (id: string) => {
    setChannels((items) => items.map((item) => item.id === id ? { ...item, wechatStatus: "已添加" } : item));
    setWechatFor(null);
  };

  const startWechatAutomation = async (id: string, type: "wechat" | "corp") => {
    const contact = channels.find((item) => item.id === id);
    if (!contact) return;
    if (type === "wechat") {
      try {
        await navigator.clipboard.writeText(contact.wechatId);
        setContactNotice("微信号已复制");
      } catch {
        setContactNotice("微信号复制失败，请在申请详情中手动复制");
        return;
      }
    }
    setChannels((items) => items.map((item) => {
      if (item.id !== id) return item;
      const attemptsKey = type === "wechat" ? "wechatAddAttempts" : "corpWechatAddAttempts";
      const statusKey = type === "wechat" ? "wechatStatus" : "corpWechatStatus";
      const attempts = (item[attemptsKey] ?? 0) + 1;
      window.dispatchEvent(new CustomEvent("ai-work-phone-add-contact", {
        detail: {
          requestId: `work-phone:${item.id}:${type}:${Date.now()}`,
          channelId: item.id,
          contactRef: item.workPhoneContactRef,
          type,
          remarkName: item.remarkName,
          attempt: attempts,
        },
      }));
      return { ...item, [attemptsKey]: attempts, [statusKey]: "添加中" };
    }));
  };

  const confirmCorpWechat = (id: string) => {
    setChannels((items) => items.map((item) => item.id === id ? { ...item, corpWechatStatus: "已添加" } : item));
    setCorpWechatFor(null);
  };

  const confirmGroup = (id: string, groupName: string) => {
    setChannels((items) => items.map((item) => item.id === id ? { ...item, groupName, groupStatus: "已入群" } : item));
    setGroupFor(null);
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
      {contactNotice && <div role="status" className="pointer-events-none fixed bottom-6 left-1/2 z-[100] w-max max-w-[90%] -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-2 text-[12px] font-bold text-white shadow-lg">{contactNotice}</div>}
      <section className="rounded-b-[20px] bg-[#CCFF00] p-2.5 shadow-sm">
        <div className="flex items-center gap-1 rounded-[14px] bg-black/10 p-0.5">
          <div role="tablist" aria-label="渠道管理" className="grid min-w-0 flex-1 grid-cols-3 gap-1">
            {([{ id: "audit", label: "授权申请", icon: ShieldCheck }, { id: "directory", label: "我的渠道", icon: UserRound }, { id: "relations", label: "关系链", icon: GitBranch }] as const).map(({ id, label, icon: Icon }) => <button key={id} role="tab" aria-selected={managementView === id} onClick={() => setManagementView(id)} className={`flex h-9 items-center justify-center gap-1 rounded-[11px] text-[10px] font-black transition-all ${managementView === id ? "bg-black text-[#CCFF00] shadow-sm" : "text-black/45"}`}><Icon className="h-3 w-3" />{label}</button>)}
          </div>
          <BusinessRuleNote title="渠道授权与关系链" children={[
            "意向登记可跳过；正式申请从模式配置允许的等级中选择，购买任务从申请内直接下单。",
            "注册前必须确认推荐人；正式申请始终带有效关系链，可在权限范围内重新分配推荐人。",
            "授权生效后再补充授权书资料；提货可发往本人、其他渠道或零售客户指定地址。",
          ]} />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          <Summary label="待审核" value={`${pendingApplications}`} hint="申请" />
          <Summary label="已生效" value={`${activeChannels.length}`} hint="渠道" />
          <Summary label="申请总数" value={`${channels.length}`} hint="全部" />
        </div>
        {managementView === "audit" && <div className="mt-1.5 flex gap-1">{([['formal', '正式申请'], ['intent', '意向登记']] as const).map(([id, label]) => <button key={id} onClick={() => setApplicationMode(id)} className={`h-7 rounded-[8px] px-3 text-[11px] font-bold transition-all ${applicationMode === id ? 'bg-black text-[#CCFF00]' : 'text-black/60'}`}>{label}</button>)}</div>}
        <div className="mt-1.5 flex items-center gap-1.5">
          <label className="flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-[10px] bg-white px-2.5 shadow-sm"><Search className="h-3.5 w-3.5 shrink-0 text-gray-400" /><input aria-label="搜索渠道申请" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜索渠道、申请单、项目" className="min-w-0 flex-1 bg-transparent text-[11px] font-bold text-gray-900 outline-none placeholder:text-gray-400" /></label>
          <button type="button" onClick={() => setShowFilters(!showFilters)} aria-label="筛选渠道" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white text-gray-700 shadow-sm"><Filter className="h-3.5 w-3.5" /></button>
          <button type="button" aria-label="排序" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white text-gray-700 shadow-sm"><ArrowUpDown className="h-3.5 w-3.5" /></button>
        </div>
      </section>

      {managementView === "audit" && <main className="pt-3">
        {applicationMode === "intent" ? <IntentRegistrationView onCreate={() => setSelected(createDraftChannel())} /> : <>
        <div className="flex gap-1 overflow-x-auto px-4 pb-0.5 no-scrollbar">{tabs.map((tab) => <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={["flex h-7 shrink-0 items-center gap-1 rounded-md px-3 text-[9px] font-black shadow-sm", activeTab === tab.id ? "bg-black text-[#CCFF00]" : "bg-white text-slate-500"].join(" ")}>{tab.label}<span className="opacity-60">{channels.filter((channel) => channel.status === tab.id).length}</span></button>)}</div>
        <div className="space-y-2 px-4 pt-2">
          {showFilters && <FilterPanel level={levelFilter} mode={modeFilter} onLevel={setLevelFilter} onMode={setModeFilter} />}
          {filteredChannels.map((channel, index) => <ChannelCard key={channel.id} index={index} channel={channel} channels={channels} platformModeRule={platformModeRules[channel.level === "D4" ? "1" : "0"]} onOpen={() => setSelected(channel)} onAssign={() => setAssignmentFor(channel)} onWechat={() => startWechatAutomation(channel.id, "wechat")} onCorpWechat={() => startWechatAutomation(channel.id, "corp")} onGroupQr={() => setGroupQrFor(channel)} onFinance={() => setFinanceFor(channel)} onReject={() => setRejectFor(channel)} onApprove={() => changeStatus(channel.id, "已通过")} onResume={() => changeStatus(channel.id, "待审核")} />)}
          {!filteredChannels.length && <EmptyState title="没有符合条件的渠道申请" />}
        </div>
        </>}
      </main>}

      {managementView === "directory" && <ChannelDirectoryView channels={channels} projects={projects} onOpen={setSelected} onOrders={openOrderManagement} onAssign={setAssignmentFor} onWechat={setWechatFor} onGroup={setGroupFor} />}
      {managementView === "relations" && <ChannelRelationsView channels={channels} onAssign={setAssignmentFor} />}

      {selected && <ChannelDetail channel={selected} projects={projects.filter((item) => item.channelId === selected.id)} onClose={() => setSelected(null)} onProjects={() => { setSelected(null); setManagementView("directory"); }} />}
      {assignmentFor && <AssignmentSheet channel={assignmentFor} onClose={() => setAssignmentFor(null)} onAssign={assignReferrer} />}
      {financeFor && <FinanceSheet channel={financeFor} onClose={() => setFinanceFor(null)} onConfirm={() => confirmFinance(financeFor.id)} />}
      {rejectFor && <RejectSheet channel={rejectFor} onClose={() => setRejectFor(null)} onReject={rejectApplication} />}
      {wechatFor && <WechatSheet channel={wechatFor} onClose={() => setWechatFor(null)} onConfirm={() => confirmWechat(wechatFor.id)} />}
      {corpWechatFor && <WechatSheet channel={corpWechatFor} type="corp" onClose={() => setCorpWechatFor(null)} onConfirm={() => confirmCorpWechat(corpWechatFor.id)} />}
      {groupFor && <GroupSheet channel={groupFor} onClose={() => setGroupFor(null)} onConfirm={(groupName) => confirmGroup(groupFor.id, groupName)} />}
      {groupQrFor && <GroupQrSheet channel={groupQrFor} onClose={() => setGroupQrFor(null)} />}
    </div>
  );
}

function Summary({ label, value, hint }: { label: string; value: string; hint: string }) {
  return <div className="rounded-[14px] bg-white/80 p-2 text-left text-black shadow-sm"><p className="text-[9px] font-black text-black/45">{label}</p><div className="mt-1 flex items-baseline gap-1"><span className="text-[16px] font-black leading-none">{value}</span><span className="text-[8px] font-black text-black/45">{hint}</span></div></div>;
}

function channelLevelLabel(channel: Pick<ChannelRecord, "status" | "level" | "levelName">) {
  const label = channel.status === "已通过" ? "当前等级" : "申请等级";
  return `${label}：${channel.level} ${channel.levelName}`;
}

function FilterPanel({ level, mode, onLevel, onMode }: { level: "all" | ChannelLevel; mode: "all" | ChannelRecord["mode"]; onLevel: (value: "all" | ChannelLevel) => void; onMode: (value: "all" | ChannelRecord["mode"]) => void }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><p className="text-[10px] font-black text-slate-500">渠道等级</p><div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">{(["all", "D4", "D5"] as const).map((item) => <button key={item} type="button" onClick={() => onLevel(item)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", level === item ? "bg-black text-[#CCFF00]" : "bg-slate-100 text-slate-500"].join(" ")}>{item === "all" ? "全部等级" : item === "D4" ? "D4 分公司负责人" : "D5 分公司合伙人"}</button>)}</div><p className="mt-3 text-[10px] font-black text-slate-500">项目经营模式</p><div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">{(["all", "CPS推广", "一件代发", "囤货经营", "混合模式"] as const).map((item) => <button key={item} type="button" onClick={() => onMode(item)} className={["shrink-0 rounded-xl px-3 py-2 text-[10px] font-black", mode === item ? "bg-black text-[#CCFF00]" : "bg-slate-100 text-slate-500"].join(" ")}>{item === "all" ? "全部模式" : item}</button>)}</div></section>;
}

function ChannelCard({ index, channel, channels, platformModeRule, onOpen, onAssign, onWechat, onCorpWechat, onGroupQr, onFinance, onReject, onApprove, onResume }: { index: number; channel: ChannelRecord; channels: ChannelRecord[]; platformModeRule?: PlatformModeRule; onOpen: () => void; onAssign: () => void; onWechat: () => void; onCorpWechat: () => void; onGroupQr: () => void; onFinance: () => void; onReject: () => void; onApprove: () => void; onResume: () => void }) {
  const relationshipPath: { id: string; name: string; avatar?: string; level?: string; phone?: string; wechatId?: string }[] = [];
  const visited = new Set([channel.id]);
  let descendant = channel;
  while (descendant.referrerName) {
    const parent = channels.find((item) => item.wechatName === descendant.referrerName);
    if (parent && visited.has(parent.id)) break;
    relationshipPath.push({ id: parent?.id ?? `referrer:${descendant.referrerName}`, name: descendant.referrerName, avatar: parent?.avatar ?? descendant.referrerAvatar, level: parent?.level ?? descendant.referrerLevel?.split(" ")[0], phone: parent?.phone ?? descendant.referrerPhone, wechatId: parent?.wechatId ?? descendant.referrerWechatId });
    if (!parent) break;
    visited.add(parent.id);
    descendant = parent;
  }
  const relationshipNodes = [
    {
      id: channel.id,
      name: channel.wechatName,
      avatar: channel.avatar,
      level: channel.level,
      phone: channel.phone,
      wechatId: channel.wechatId,
    },
    ...relationshipPath,
  ];
  const statusClass = channel.status === "已通过" ? "bg-[#E7FFC3] text-[#4C7200]" : channel.status === "待审核" ? "bg-[#FFF1D9] text-[#B85D00]" : channel.status === "已暂停" ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500";
  const financeComplete = channel.financeStatus === "已到账" || channel.financeStatus === "无需缴费";
  const configuredRule = channel.applicationType === "平台身份"
    ? formatPlatformModeRule(platformModeRule, channel.gateRequirement)
    : channel.gateRequirement;
  const configuredReviewMode = platformModeRule?.mode === "auto" ? "达标自动授权" : "人工授权审核";
  const conditionTasks = channel.pendingItems.filter((task) => !task.includes("财务核验"));
  const hasLinkedOrder = Boolean(channel.gateOrderNo && !channel.gateOrderNo.includes("待创建"));
  const isReady = Boolean(channel.referrerName) && financeComplete && channel.pendingItems.length === 0;
  const canVerifyFinance = !financeComplete && conditionTasks.length === 0 && hasLinkedOrder;
  const currentTask = conditionTasks[0] ?? (financeComplete ? "等待授权" : "待核验到账");
  const reviewProgress = isReady ? "条件已完成，等待授权" : currentTask.replace("待申请人", "待").replace("条件任务", "采购条件");
  const auditLabel = channel.status === "已通过" ? "已生效" : isReady ? "待授权" : financeComplete ? "待审核" : "待处理";
  const auditStage = channel.applicationType === "平台身份" ? configuredReviewMode : "项目授权审核";
  const onGroup = onGroupQr;
  return <article className="overflow-hidden rounded-[18px] border border-slate-200 bg-white p-3 shadow-[0_5px_16px_rgba(0,0,0,0.06)]">
    <button type="button" onClick={onOpen} className="flex w-full items-center justify-between gap-2 border-b border-slate-100 pb-2 text-left">
      <div className="flex min-w-0 items-center gap-2"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-[10px] font-black text-white">{index + 1}</span><span className="truncate font-mono text-[11px] font-black text-slate-800">{channel.applicationNo}</span><span className={['shrink-0 rounded-full px-2 py-1 text-[9px] font-black', statusClass].join(' ')}>{channel.status}</span></div>
      <span className="flex shrink-0 items-center gap-1 text-[9px] font-bold text-slate-400">{channel.appliedAt}<ChevronRight className="h-3.5 w-3.5" /></span>
    </button>
    <div className="mt-2 flex items-start gap-2.5">
      <img src={channel.avatar} alt={channel.wechatName} className="h-11 w-11 shrink-0 rounded-full border-2 border-white object-cover shadow-sm" />
      <div className="min-w-0 flex-1"><button type="button" onClick={onOpen} className="flex max-w-full items-center gap-1.5 text-left"><h2 className="truncate text-[14px] font-black text-slate-900">{channel.wechatName}</h2><span className="shrink-0 rounded bg-[#CCFF00] px-1.5 py-0.5 text-[8px] font-black text-black">{channel.level}</span></button><p className="mt-0.5 truncate text-[10px] font-bold text-slate-500">{channel.subjectName} · {channel.levelName}</p><p className="mt-0.5 text-[9px] font-black text-[#557400]">{channel.applicationType === '平台身份' ? '平台身份申请' : `${channel.projectName} 项目授权`}</p></div>
    </div>
    <div className="mt-2 flex items-center gap-2 rounded-[13px] border border-purple-100 bg-[#F8F1FF] px-2.5 py-2">
      <span className="shrink-0 text-[9px] font-black text-purple-500">推荐关系</span>
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
        {relationshipNodes.slice().reverse().map((node, nodeIndex, nodes) => <div key={node.id} className="flex shrink-0 items-center gap-2">
          <div className="flex min-w-0 items-center gap-1.5"><img src={node.avatar} alt={node.name} className="h-8 w-8 rounded-full border-2 border-white object-cover" /><div className="max-w-[110px] min-w-0"><p className="truncate text-[10px] font-black text-purple-700">{node.name}</p><p className="truncate text-[8px] font-bold text-slate-500">{node.level ?? '渠道'} · {node.phone ?? '—'}</p></div></div>
          {nodeIndex < nodes.length - 1 && <ChevronRight className="h-3 w-3 shrink-0 text-purple-300" />}
        </div>)}
      </div>
    </div>
    <button type="button" onClick={onOpen} className="mt-2 flex w-full items-center gap-2 rounded-[13px] border border-[#D7EAA3] bg-[#F7FFE8] px-2.5 py-2 text-left">
      <div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><span className="text-[10px] font-black text-[#557400]">审核进度 · {auditStage}</span><span className="shrink-0 rounded-full bg-white px-2 py-1 text-[9px] font-black text-[#557400]">{auditLabel}</span></div><p className="mt-1 truncate text-[10px] font-bold text-slate-600">{configuredRule} · {channel.gateCurrent}</p><p className="mt-0.5 text-[9px] font-bold text-slate-500">资金：{channel.financeStatus}{channel.pendingItems.length ? ` · ${reviewProgress}` : ''}</p></div>
      <ChevronRight className="h-4 w-4 shrink-0 text-[#85B700]" />
    </button>
    <div className="mt-2 flex items-center justify-between gap-2"><div className="flex min-w-0 items-center gap-1.5"><button type="button" onClick={onWechat} className="flex h-7 items-center gap-1 rounded-[8px] bg-emerald-500 px-2 text-[9px] font-black text-white"><MessageCircle className="h-3 w-3" />{channel.wechatStatus === '已添加' ? '微信已加' : channel.wechatStatus === '添加中' ? '添加中' : '加微信'}</button><button type="button" onClick={onCorpWechat} className="flex h-7 items-center gap-1 rounded-[8px] bg-blue-500 px-2 text-[9px] font-black text-white"><Building2 className="h-3 w-3" />{channel.corpWechatStatus === '已添加' ? '企微已加' : '加企微'}</button><button type="button" onClick={onGroup} className="flex h-7 min-w-0 items-center gap-1 rounded-[8px] bg-purple-50 px-2 text-[9px] font-black text-purple-700"><QrCode className="h-3 w-3 shrink-0" /><span className="max-w-[90px] truncate">{channel.groupStatus === '已入群' ? '已入群' : '服务群'}</span></button></div><button type="button" onClick={onOpen} className="shrink-0 text-[9px] font-black text-slate-500">查看详情</button></div>
    {channel.status === '待审核' ? <div className="mt-2 grid grid-cols-4 gap-1.5 border-t border-slate-100 pt-2"><button type="button" onClick={onAssign} className="h-8 min-w-0 rounded-[9px] border border-slate-200 bg-white px-1 text-[9px] font-black text-slate-700">分配推荐人</button><button type="button" disabled={!canVerifyFinance} onClick={onFinance} className="h-8 min-w-0 rounded-[9px] bg-black px-1 text-[9px] font-black text-[#CCFF00] disabled:bg-slate-200 disabled:text-slate-400">核验到账</button><button type="button" onClick={onReject} className="h-8 min-w-0 rounded-[9px] border border-orange-200 bg-[#FFF5E7] px-1 text-[9px] font-black text-[#B85D00]">拒绝申请</button><button type="button" disabled={!isReady} onClick={onApprove} className="h-8 min-w-0 rounded-[9px] bg-[#CCFF00] px-1 text-[9px] font-black text-black disabled:bg-slate-200 disabled:text-slate-400">通过授权</button></div> : channel.status === '已暂停' ? <button type="button" onClick={onResume} className="mt-2 h-8 w-full rounded-[9px] bg-black text-[10px] font-black text-[#CCFF00]">发起资格复核</button> : <div className="mt-2 grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-2"><Metric label="销售" value={channel.sales} /><Metric label="订单" value={`${channel.orders} 单`} /><Metric label="收益" value={channel.settlement} /></div>}
  </article>;
  return <article className="overflow-hidden rounded-[18px] border border-slate-200 bg-white p-2 shadow-[0_5px_16px_rgba(0,0,0,0.06)]"><div className="grid grid-cols-[132px_1fr] gap-2"><div className="space-y-1"><button type="button" onClick={onOpen} className="w-full rounded-[12px] border border-gray-100 bg-[#F5F7F9] p-1.5 text-left"><div className="flex items-center gap-1.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[9px] font-black text-white">{index + 1}</span><span className="truncate font-mono text-[9px] font-black text-slate-700">{channel.applicationNo}</span></div><p className="mt-1 text-[8px] font-bold text-slate-400">申请 {channel.appliedAt}</p></button><div className="rounded-[12px] border border-emerald-100 bg-emerald-50 p-1"><div className="flex items-center gap-1.5"><img src={channel.avatar} alt={channel.wechatName} className="h-9 w-9 rounded-full border-2 border-white object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-[10px] font-black text-slate-900">{channel.wechatName}</p><p className="truncate text-[8px] font-bold text-emerald-700">{channel.wechatId}</p><p className="text-[8px] text-slate-500">微信：{channel.wechatStatus ?? "待添加"}</p></div></div><button type="button" onClick={onWechat} className="mt-1 flex h-5 w-full items-center justify-center gap-0.5 rounded-[6px] bg-emerald-500 text-[8px] font-black text-white"><MessageCircle className="h-2.5 w-2.5" />{channel.wechatStatus === "已添加" ? "查看微信" : "加微信"}</button></div><button type="button" onClick={onGroup} className="flex h-7 w-full items-center justify-center gap-1 rounded-[8px] bg-gradient-to-r from-purple-500 to-pink-500 px-1.5 text-[8px] font-black text-white"><Link2 className="h-3 w-3" />{channel.groupName ?? "分配微信群"}</button></div><div className="min-w-0"><button type="button" onClick={onOpen} className="flex w-full items-start justify-between gap-2 text-left"><div className="min-w-0"><div className="flex items-center gap-1"><h2 className="truncate text-[14px] font-black text-slate-900">{channel.wechatName}</h2><span className={["shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black", statusClass].join(" ")}>{channel.status}</span></div><p className="mt-1 truncate text-[9px] font-bold text-slate-500">{channel.subjectName} · {channel.level} {channel.levelName}</p><p className="mt-1 text-[9px] font-black text-[#557400]">{channel.applicationType === "平台身份" ? "申请平台身份" : `申请项目：${channel.projectName}`}</p><p className="mt-1 text-[8px] font-bold text-slate-400">关系链：{channel.referrerName} → {channel.wechatName}</p></div><ChevronRight className="h-4 w-4 shrink-0 text-slate-300" /></button>{channel.status === "待审核" ? <><button type="button" onClick={onOpen} className="mt-2 w-full rounded-[10px] bg-slate-50 p-2 text-left"><div className="flex justify-between gap-2"><span className="text-[9px] font-bold text-slate-500">{channel.pendingItems[0] ?? "等待授权审核"}</span><span className="text-[9px] font-black text-slate-800">{channel.gateCurrent}</span></div><p className="mt-1 text-[8px] font-bold text-slate-400">{channel.gateRequirement} · 资金：{channel.financeStatus}</p></button><div className="mt-2 grid grid-cols-2 gap-1"><button type="button" onClick={onAssign} className="h-7 rounded-[8px] border border-slate-200 text-[9px] font-black text-slate-600">分配推荐人</button><button type="button" onClick={onGroup} className="h-7 rounded-[8px] bg-purple-50 text-[9px] font-black text-purple-700">{channel.groupStatus === "已入群" ? "已入群" : "加群"}</button></div><div className="mt-1 grid grid-cols-2 gap-1"><button type="button" onClick={onReject} className="h-7 rounded-[8px] border border-orange-200 bg-[#FFF5E7] text-[9px] font-black text-[#B85D00]">拒绝申请</button>{channel.financeStatus !== "已到账" ? <button type="button" onClick={onFinance} className="h-7 rounded-[8px] bg-black text-[9px] font-black text-[#CCFF00]">核验到账</button> : <button type="button" disabled={!isReady} onClick={onApprove} className="h-7 rounded-[8px] bg-black text-[9px] font-black text-[#CCFF00] disabled:bg-slate-200 disabled:text-slate-400">通过授权</button>}</div></> : <div className="mt-2 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-2"><Metric label="销售" value={channel.sales} /><Metric label="订单" value={`${channel.orders} 单`} /><Metric label="收益" value={channel.settlement} /></div>}{channel.status === "已暂停" && <button type="button" onClick={onResume} className="mt-2 h-7 w-full rounded-[8px] bg-black text-[9px] font-black text-[#CCFF00]">发起资格复核</button>}</div></div></article>;
}

function ChannelDirectoryView({ channels, projects, onOpen, onOrders, onAssign, onWechat, onGroup }: { channels: ChannelRecord[]; projects: ProjectPermission[]; onOpen: (channel: ChannelRecord) => void; onOrders: (channelName: string) => void; onAssign: (channel: ChannelRecord) => void; onWechat: (channel: ChannelRecord) => void; onGroup: (channel: ChannelRecord) => void }) {
  const active = channels.filter((channel) => channel.status === "已通过");
  const directChannels = active.filter((channel) => channel.referrerName === "平台默认渠道");
  return <section className="space-y-2 px-4 pt-2"><div className="grid grid-cols-3 gap-2"><InfoMetric label="直属渠道" value={`${directChannels.length}`} /><InfoMetric label="旗下渠道" value={`${active.length}`} /><InfoMetric label="已生效项目" value={`${projects.filter((item) => item.status === "已生效").length}`} /></div><div className="rounded-2xl bg-black p-3 text-white"><p className="text-[9px] font-bold text-white/50">MY CHANNEL NETWORK</p><p className="mt-1 text-[14px] font-black">我的渠道关系链</p><p className="mt-1 text-[9px] font-bold text-white/55">关系链、联系方式与渠道经营信息统一展示。</p></div>{active.map((channel, index) => <article key={channel.id} className="rounded-[18px] border border-slate-200 bg-white p-2 shadow-sm"><div className="grid grid-cols-[132px_1fr] gap-2"><div className="space-y-1"><div className="rounded-[12px] border border-gray-100 bg-[#F5F7F9] p-1.5"><div className="flex items-center gap-1.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[9px] font-black text-[#CCFF00]">{index + 1}</span><span className="text-[9px] font-black text-slate-700">旗下渠道</span></div><p className="mt-1 truncate text-[8px] font-bold text-slate-400">推荐人：{channel.referrerName}</p></div><div className="rounded-[12px] border border-emerald-100 bg-emerald-50 p-1"><div className="flex items-center gap-1.5"><img src={channel.avatar} alt={channel.wechatName} className="h-9 w-9 rounded-full border-2 border-white object-cover" /><div className="min-w-0"><p className="truncate text-[10px] font-black">{channel.wechatName}</p><p className="text-[8px] text-emerald-700">{channel.phone}</p></div></div><div className="mt-1 grid grid-cols-2 gap-1"><button type="button" onClick={() => onWechat(channel)} className="h-5 rounded-[6px] bg-emerald-500 text-[8px] font-black text-white">微信</button><span className="flex h-5 items-center justify-center rounded-[6px] bg-blue-500 text-[8px] font-black text-white">企微 {channel.corpWechatStatus}</span></div></div></div><div className="min-w-0"><button type="button" onClick={() => onOpen(channel)} className="flex w-full items-start justify-between text-left"><div className="min-w-0"><p className="truncate text-[14px] font-black">{channel.wechatName}</p><p className="mt-1 truncate text-[9px] font-bold text-slate-500">{channel.subjectName} · {channel.level}</p></div><ChevronRight className="h-4 w-4 text-slate-300" /></button><div className="mt-2 rounded-[10px] bg-purple-50 p-2"><p className="text-[8px] font-bold text-purple-500">推荐关系</p><p className="text-[10px] font-black text-purple-800">{channel.referrerName} → {channel.wechatName}</p></div><div className="mt-1 grid grid-cols-2 gap-1"><button type="button" onClick={() => onAssign(channel)} className="h-7 rounded-[8px] border border-slate-200 text-[9px] font-black">分配推荐人</button><button type="button" onClick={() => onOrders(channel.wechatName)} className="h-7 rounded-[8px] bg-[#F1FFD0] text-[9px] font-black text-[#557400]">查看订单</button></div></div></div></article>)}</section>;
  return <section className="space-y-2 px-4 pt-2"><div className="grid grid-cols-3 gap-2"><InfoMetric label="直属渠道" value={`${directChannels.length}`} /><InfoMetric label="旗下渠道" value={`${active.length}`} /><InfoMetric label="已生效项目" value={`${projects.filter((item) => item.status === "已生效").length}`} /></div><div className="rounded-2xl bg-black p-3 text-white"><p className="text-[9px] font-bold text-white/50">MY CHANNEL NETWORK</p><p className="mt-1 text-[14px] font-black">我的渠道关系链</p><p className="mt-1 text-[9px] font-bold text-white/55">渠道关系、微信和服务群都在节点卡内管理。</p></div><div className="flex items-center gap-2 px-1 py-1"><div className="flex h-8 w-8 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">我</div><div><p className="text-[11px] font-black text-slate-800">平台默认渠道</p><p className="text-[9px] font-bold text-slate-400">当前操作者 · {active.length} 个旗下渠道</p></div></div>{active.map((channel, index) => { const isDirect = channel.referrerName === "平台默认渠道"; const childCount = active.filter((item) => item.referrerName === channel.wechatName).length; return <article key={channel.id} className="relative overflow-hidden rounded-[18px] border border-slate-200 bg-white p-2 shadow-[0_5px_16px_rgba(0,0,0,0.06)]"><div className="absolute -left-2 top-6 h-px w-2 bg-slate-300" /><div className="grid grid-cols-[132px_1fr] gap-2"><div className="space-y-1"><button type="button" onClick={() => onOpen(channel)} className="w-full rounded-[12px] border border-gray-100 bg-[#F5F7F9] p-1.5 text-left"><div className="flex items-center gap-1.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[9px] font-black text-[#CCFF00]">{index + 1}</span><span className="truncate text-[9px] font-black text-slate-700">{isDirect ? "直属渠道" : "旗下渠道"}</span></div><p className="mt-1 truncate text-[8px] font-bold text-slate-400">推荐人：{channel.referrerName}</p></button><div className="rounded-[12px] border border-emerald-100 bg-emerald-50 p-1"><div className="flex items-center gap-1.5"><img src={channel.avatar} alt={channel.wechatName} className="h-9 w-9 rounded-full border-2 border-white object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-[10px] font-black text-slate-900">{channel.wechatName}</p><p className="truncate text-[8px] font-bold text-emerald-700">{channel.wechatId}</p><p className="text-[8px] text-slate-500">微信：{channel.wechatStatus ?? "待添加"}</p></div></div><button type="button" onClick={() => onWechat(channel)} className="mt-1 flex h-5 w-full items-center justify-center gap-0.5 rounded-[6px] bg-emerald-500 text-[8px] font-black text-white"><MessageCircle className="h-2.5 w-2.5" />{channel.wechatStatus === "已添加" ? "查看微信" : "加微信"}</button></div><button type="button" onClick={() => onGroup(channel)} className="flex h-7 w-full items-center justify-center gap-1 rounded-[8px] bg-gradient-to-r from-purple-500 to-pink-500 px-1.5 text-[8px] font-black text-white"><Link2 className="h-3 w-3" />{channel.groupName ?? "分配微信群"}</button></div><div className="min-w-0"><button type="button" onClick={() => onOpen(channel)} className="flex w-full items-start justify-between gap-2 text-left"><div className="min-w-0"><div className="flex items-center gap-1.5"><h3 className="truncate text-[14px] font-black text-slate-900">{channel.wechatName}</h3><span className="rounded-[5px] bg-[#F1FFD0] px-1.5 py-0.5 text-[8px] font-black text-[#557400]">{channel.level}</span></div><p className="mt-1 truncate text-[9px] font-bold text-slate-400">{channel.subjectName}</p><p className="mt-1 text-[9px] font-black text-[#557400]">关系链：{channel.referrerName} → {channel.wechatName}</p></div><ChevronRight className="h-4 w-4 shrink-0 text-slate-300" /></button><div className="mt-2 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-2"><Metric label="旗下" value={`${childCount} 人`} /><Metric label="销售" value={channel.sales} /><Metric label="订单" value={`${channel.orders} 单`} /></div><div className="mt-2 grid grid-cols-2 gap-1"><button type="button" onClick={() => onAssign(channel)} className="h-7 rounded-[8px] border border-slate-200 text-[9px] font-black text-slate-600">分配推荐人</button><button type="button" onClick={() => onGroup(channel)} className="h-7 rounded-[8px] bg-purple-50 text-[9px] font-black text-purple-700">{channel.groupStatus === "已入群" ? "已入群" : "加群"}</button></div><button type="button" onClick={() => onOrders(channel.wechatName)} className="mt-1 flex h-7 w-full items-center justify-center gap-1 rounded-[8px] bg-[#F1FFD0] text-[9px] font-black text-[#557400]">查看订单 <ExternalLink className="h-3 w-3" /></button></div></div></article>; })}{!active.length && <EmptyState title="没有已生效渠道" />}</section>;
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
  return <section className="space-y-2 px-4 pt-2"><div className="rounded-2xl border border-[#D7EAA3] bg-[#F7FFE8] p-3"><p className="text-[11px] font-black text-[#4C7200]">意向登记不等于授权审核</p><p className="mt-1 text-[9px] font-bold leading-5 text-slate-500">先记录沟通意向；注册前确认推荐人后发送正式申请链接，申请人再选择可申请等级并完成条件任务。</p></div><article className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"><div className="flex items-start justify-between"><div><p className="font-mono text-[10px] font-black text-slate-700">LEAD20261012-001</p><p className="mt-1 text-[9px] font-bold text-slate-400">登记 · 今天 11:20</p></div><span className="rounded-full bg-[#FFF1D9] px-2 py-1 text-[9px] font-black text-[#B85D00]">待联系</span></div><div className="mt-3 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-[12px] font-black text-[#CCFF00]">意</div><div className="min-w-0 flex-1"><p className="text-[14px] font-black text-slate-900">待填写申请人</p><p className="mt-1 text-[10px] font-bold text-slate-500">意向等级：从模式配置中选择</p><p className="mt-1 text-[9px] font-bold text-slate-400">注册前需确认推荐人，正式申请不允许无关系链。</p></div></div><div className="mt-3 grid grid-cols-2 gap-2"><button type="button" onClick={onCreate} className="h-9 rounded-xl border border-slate-200 text-[10px] font-black text-slate-600">记录沟通</button><button type="button" onClick={onCreate} className="h-9 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">发送正式申请链接</button></div></article></section>;
}
function InfoMetric({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "danger" }) { return <div className="rounded-xl bg-white p-2.5 shadow-sm"><p className="text-[9px] font-bold text-slate-400">{label}</p><p className={["mt-1 text-[15px] font-black", tone === "danger" ? "text-red-600" : "text-slate-900"].join(" ")}>{value}</p></div>; }
function RolePill({ code, label }: { code: string; label: string }) { return <div><p className="text-[10px] font-black text-[#CCFF00]">{code}</p><p className="mt-1 text-[8px] font-bold text-white/55">{label}</p></div>; }
function OrderStatus({ status }: { status: ChannelOrderSupervision["status"] }) { const style = status === "已逾期" ? "bg-red-50 text-red-600" : status === "待平台处理" ? "bg-[#FFF1D9] text-[#B85D00]" : status === "已发货" ? "bg-[#E7FFC3] text-[#4C7200]" : "bg-white text-slate-500"; return <span className={["shrink-0 rounded-full px-2 py-1 text-[9px] font-black", style].join(" ")}>{status}</span>; }
function EmptyState({ title }: { title: string }) { return <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center text-[11px] font-bold text-slate-400">{title}</div>; }

function AssignmentSheet({ channel, onClose, onAssign }: { channel: ChannelRecord; onClose: () => void; onAssign: (id: string, name: string, level: string) => void }) {
  const candidates = [{ name: "张总渠道", level: "D4 分公司负责人", team: "45 人", projects: "3 个" }, { name: "华南健康渠道", level: "D5 分公司合伙人", team: "126 人", projects: "5 个" }];
  return <BottomSheet onClose={onClose}><SheetHeader eyebrow="分配推荐人" title={channel.wechatName} onClose={onClose} /><p className="mt-3 rounded-xl bg-[#FFF5E7] px-3 py-2.5 text-[10px] font-bold text-[#B85D00]">只显示当前操作者旗下可承接的渠道。变更后保留原推荐人、操作时间和历史收益归属。</p><p className="mt-4 text-[11px] font-black text-slate-700">选择推荐人</p><div className="mt-2 space-y-2">{candidates.map((candidate) => <button key={candidate.name} type="button" onClick={() => onAssign(channel.id, candidate.name, candidate.level)} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left active:bg-slate-50"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">D</div><div className="min-w-0 flex-1"><p className="text-[12px] font-black text-slate-800">{candidate.name}</p><p className="mt-1 text-[9px] font-bold text-slate-400">{candidate.level} · 团队 {candidate.team} · 项目 {candidate.projects}</p></div><ChevronRight className="h-4 w-4 text-slate-400" /></button>)}</div></BottomSheet>;
}

function WechatSheet({ channel, type = "wechat", onClose, onConfirm }: { channel: ChannelRecord; type?: "wechat" | "corp"; onClose: () => void; onConfirm: () => void }) {
  const added = type === "corp" ? channel.corpWechatStatus === "已添加" : channel.wechatStatus === "已添加";
  const label = type === "corp" ? "企业微信" : "个人微信";
  return <BottomSheet onClose={onClose}><SheetHeader eyebrow={`${label}添加`} title={channel.wechatName} onClose={onClose} /><div className="mt-3 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-3"><img src={channel.avatar} alt={channel.wechatName} className="h-12 w-12 rounded-full border-2 border-white object-cover" /><div className="min-w-0"><p className="truncate text-[13px] font-black text-slate-900">{channel.wechatName}</p><p className="mt-1 text-[10px] font-bold text-emerald-700">{type === "corp" ? `corp_${channel.wechatId}` : channel.wechatId}</p><p className="mt-1 text-[9px] font-bold text-slate-500">收集号码：{channel.phone} · 当前状态：{added ? "已添加" : "待添加"}</p></div></div><div className="mt-3 grid grid-cols-3 gap-2">{[["1", "生成备注", "已完成"], ["2", "发送添加", added ? "已发送" : "待发送"], ["3", "等待通过", added ? "已完成" : "待处理"]].map(([step, title, state]) => <div key={step} className="rounded-xl border border-slate-100 bg-slate-50 p-2 text-center"><p className="text-[12px] font-black text-slate-800">{step}</p><p className="mt-1 text-[8px] font-black text-slate-700">{title}</p><p className="mt-0.5 text-[8px] font-bold text-slate-400">{state}</p></div>)}</div><div className="mt-3 rounded-xl bg-slate-50 p-3"><p className="text-[9px] font-bold text-slate-400">添加备注名</p><p className="mt-1 text-[11px] font-black text-slate-800">{channel.remarkName ?? `${channel.wechatName} · 渠道授权`}</p></div><button type="button" onClick={onConfirm} className="mt-4 h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">{added ? `${label}已添加，继续跟进` : `确认发起${label}添加`}</button></BottomSheet>;
}

function GroupQrSheet({ channel, onClose }: { channel: ChannelRecord; onClose: () => void }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasQrCode = Boolean(channel.groupQrCodeUrl) && !imageFailed;
  return <BottomSheet onClose={onClose}>
    <SheetHeader eyebrow="微信群二维码" title={channel.groupName ?? "渠道服务群"} onClose={onClose} />
    <div className="mt-4 rounded-2xl bg-slate-50 p-5 text-center">
      {hasQrCode ? <><img src={channel.groupQrCodeUrl} alt={`${channel.groupName}的群二维码`} onError={() => setImageFailed(true)} className="mx-auto h-56 w-56 max-w-full rounded-xl bg-white object-contain p-2" /><p className="mt-3 text-[12px] font-bold text-slate-600">使用微信扫描群二维码</p></> : <div className="py-6"><QrCode className="mx-auto h-10 w-10 text-slate-300" /><p className="mt-3 text-[13px] font-black text-slate-700">{imageFailed ? "群二维码暂不可用" : "群二维码待配置"}</p><p className="mt-1 text-[11px] text-slate-500">请联系群管理员获取有效二维码</p></div>}
    </div>
    <p className="mt-3 text-center text-[11px] font-bold text-slate-500">{channel.groupName}</p>
    <button type="button" onClick={onClose} className="mt-4 h-10 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">关闭</button>
  </BottomSheet>;
}

function GroupSheet({ channel, onClose, onConfirm }: { channel: ChannelRecord; onClose: () => void; onConfirm: (groupName: string) => void }) {
  const groups = channel.level === "D4" ? ["D4 分公司负责人服务群", "D4 渠道经营成长群", "D4 新渠道授权群"] : ["D5 分公司合伙人服务群", "D5 项目经营交流群", "D5 新渠道授权群"];
  const [selectedGroup, setSelectedGroup] = useState(channel.groupName ?? groups[0]);
  return <BottomSheet onClose={onClose}><SheetHeader eyebrow="渠道微信群" title={channel.wechatName} onClose={onClose} /><p className="mt-3 rounded-xl bg-purple-50 px-3 py-2.5 text-[10px] font-bold text-purple-700">当前推荐人：{channel.referrerName}。按推荐关系分配服务群，并记录加群状态。</p><div className="mt-3 space-y-2">{groups.map((group) => <button key={group} type="button" onClick={() => setSelectedGroup(group)} className={["flex w-full items-center justify-between rounded-2xl border p-3 text-left", selectedGroup === group ? "border-purple-300 bg-purple-50" : "border-slate-200 bg-white"].join(" ")}><div><p className="text-[12px] font-black text-slate-800">{group}</p><p className="mt-1 text-[9px] font-bold text-slate-400">成员：推荐人、渠道商、运营协作人</p></div><span className={selectedGroup === group ? "text-[10px] font-black text-purple-700" : "text-[10px] font-black text-slate-400"}>{selectedGroup === group ? "已选择" : "选择"}</span></button>)}</div><button type="button" onClick={() => onConfirm(selectedGroup)} className="mt-4 h-11 w-full rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-[12px] font-black text-white">{channel.groupStatus === "已入群" ? "更新微信群" : "分配微信群并确认入群"}</button></BottomSheet>;
}

function FinanceSheet({ channel, onClose, onConfirm }: { channel: ChannelRecord; onClose: () => void; onConfirm: () => void }) { const expected = channel.gateRequirement.match(/¥[\d,]+/)?.[0] ?? "按关联 CO 订单核对"; return <BottomSheet onClose={onClose}><SheetHeader eyebrow="财务核验" title={channel.applicationNo} onClose={onClose} /><div className="mt-4 space-y-2 rounded-2xl bg-[#F8FAFC] p-3"><LedgerLine label="授权范围" value={channel.applicationType === "平台身份" ? "平台身份授权" : channel.projectName ?? "项目授权"} /><LedgerLine label="关联渠道进货单" value={channel.gateOrderNo ?? "待创建"} /><LedgerLine label="应收金额" value={expected} /><LedgerLine label="资金状态" value={channel.financeStatus} /></div><button type="button" onClick={onConfirm} className="mt-4 h-11 w-full rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">确认已收款</button></BottomSheet>; }

function RejectSheet({ channel, onClose, onReject }: { channel: ChannelRecord; onClose: () => void; onReject: (id: string, refund: boolean) => void }) { const paid = channel.financeStatus === "已到账"; return <BottomSheet onClose={onClose}><SheetHeader eyebrow="拒绝申请" title={channel.wechatName} onClose={onClose} /><p className="mt-4 rounded-2xl bg-[#FFF5E7] px-3 py-3 text-[11px] font-bold text-[#B85D00]">{paid ? "已确认收款，拒绝后需要保留退款处理记录。" : "尚未确认收款，拒绝不会生成退款。"}</p><div className="mt-4 grid grid-cols-2 gap-2"><button type="button" onClick={() => onReject(channel.id, false)} className="h-11 rounded-xl border border-slate-300 text-[11px] font-black text-slate-600">拒绝，不退款</button><button type="button" onClick={() => onReject(channel.id, true)} className="h-11 rounded-xl bg-black text-[11px] font-black text-[#CCFF00]">{paid ? "拒绝并记录退款" : "确认拒绝"}</button></div></BottomSheet>; }

function TaskSheet({ channel, onClose, onComplete, onNavigate }: { channel: ChannelRecord; onClose: () => void; onComplete: (id: string, task: string) => void; onNavigate: (page: string) => void }) { return <BottomSheet onClose={onClose}><SheetHeader eyebrow="资格任务" title={channel.applicationNo} onClose={onClose} /><p className="mt-2 text-[10px] font-bold leading-5 text-slate-500">任务从项目模式配置读取。商品与 SKU 任务应携带 applicationId / projectId / taskId 回写；当前为前端演示交互。</p><div className="mt-3 space-y-2">{channel.pendingItems.map((task) => <div key={task} className="rounded-2xl border border-slate-200 p-3"><p className="text-[11px] font-black text-slate-800">{task}</p><div className="mt-2 grid grid-cols-2 gap-2"><button type="button" onClick={() => onNavigate(task.includes("账号") ? "channel_stores" : "s2b2c_purchase")} className="h-9 rounded-xl border border-slate-200 text-[10px] font-black text-slate-600">前往处理</button><button type="button" onClick={() => onComplete(channel.id, task)} className="h-9 rounded-xl bg-black text-[10px] font-black text-[#CCFF00]">模拟回写完成</button></div></div>)}</div></BottomSheet>; }

function ChannelDetail({ channel, projects, onClose, onProjects }: { channel: ChannelRecord; projects: ProjectPermission[]; onClose: () => void; onProjects: () => void }) {
  const [activeTab, setActiveTab] = useState<"overview" | "relation" | "records">("overview");
  const levelLabel = channel.status === "已通过" ? "当前等级" : "申请等级";
  const tabs = [{ id: "overview" as const, label: "申请资料" }, { id: "relation" as const, label: "推荐关系" }, { id: "records" as const, label: "审核记录" }];
  const rows = [["申请类型", channel.applicationType], ["申请单号", channel.applicationNo], [levelLabel, `${channel.level} ${channel.levelName}`], ["主体类型", channel.subjectType], ["申请时间", channel.appliedAt], ["关联条件订单", channel.gateOrderNo === "待创建" || channel.gateOrderNo === "CO待创建" ? "申请人待完成下单" : channel.gateOrderNo ?? "无"]];
  return <BottomSheet onClose={onClose}>
    <div className="-mx-4 -mt-4 rounded-t-[28px] bg-[#CCFF00] px-4 pb-4 pt-5">
      <div className="flex items-center justify-between gap-3"><div className="min-w-0"><p className="font-mono text-[10px] font-black text-black/55">{channel.applicationNo}</p><h2 className="mt-1 truncate text-[19px] font-black text-black">{channel.wechatName}</h2><p className="mt-1 truncate text-[10px] font-bold text-black/65">{channel.subjectName} · {channel.level} {channel.levelName}</p></div><button type="button" onClick={onClose} aria-label="关闭详情" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/10 text-black"><X className="h-5 w-5" /></button></div>
      <div className="mt-3 grid grid-cols-3 gap-2"><div className="rounded-xl bg-black p-2.5 text-white"><p className="text-[9px] font-bold text-white/60">申请状态</p><p className="mt-1 text-[12px] font-black text-[#CCFF00]">{channel.status}</p></div><div className="rounded-xl bg-white/70 p-2.5"><p className="text-[9px] font-bold text-black/50">申请等级</p><p className="mt-1 text-[12px] font-black text-black">{channel.level}</p></div><div className="rounded-xl bg-white/70 p-2.5"><p className="text-[9px] font-bold text-black/50">审核进度</p><p className="mt-1 truncate text-[11px] font-black text-black">{channel.pendingItems.length ? "处理中" : "待审核"}</p></div></div>
    </div>
    <div className="-mx-4 flex bg-white px-4 py-3"><div role="tablist" aria-label="申请详情" className="grid w-full grid-cols-3 rounded-xl bg-[#F1F3F5] p-1">{tabs.map((tab) => <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} className={['h-9 rounded-[9px] text-[10px] font-black transition-colors', activeTab === tab.id ? 'bg-black text-[#CCFF00]' : 'text-slate-500'].join(' ')}>{tab.label}</button>)}</div></div>
    <div className="min-h-[250px] space-y-3 pt-1">
      {activeTab === "overview" && <><section className="rounded-2xl bg-[#F5F7F9] px-3"><div className="border-b border-slate-200 py-3"><p className="text-[9px] font-bold text-slate-400">主体与账号</p><p className="mt-1 text-[12px] font-black text-slate-800">{channel.subjectName} · {channel.subjectType}</p><p className="mt-1 text-[10px] font-bold text-slate-500">{channel.wechatId} · {channel.phone}</p></div>{rows.map(([label, value]) => <LedgerLine key={label} label={label} value={value} />)}</section><section className="rounded-2xl border border-[#D7EAA3] bg-[#F7FFE8] p-3"><div className="flex items-center justify-between gap-2"><h3 className="text-[11px] font-black text-[#4C7200]">申请条件</h3><span className="text-[11px] font-black text-slate-800">{channel.gateCurrent}</span></div><p className="mt-1 text-[10px] font-bold text-slate-600">{channel.gateRequirement}</p><p className="mt-1 text-[9px] font-bold text-slate-500">资金状态：{channel.financeStatus}</p></section><section className="rounded-2xl bg-[#F5F7F9] px-3 py-3"><div className="flex items-center justify-between"><h3 className="text-[11px] font-black text-slate-800">项目权限</h3><span className="text-[10px] font-black text-[#557400]">{projects.length} 项</span></div><p className="mt-1 text-[10px] font-bold text-slate-500">{projects.map((item) => `${item.projectName} · ${item.status}`).join(" / ") || "暂未申请项目"}</p></section></>}
      {activeTab === "relation" && <section className="rounded-2xl border border-purple-100 bg-[#F8F1FF] p-3"><h3 className="text-[11px] font-black text-purple-700">推荐关系链</h3><div className="mt-3 space-y-2">{relationshipDetails(channel).map((node, index) => <div key={`${node.name}-${index}`} className="flex items-center gap-2 rounded-xl bg-white p-2.5"><img src={node.avatar} alt={node.name} className="h-10 w-10 rounded-full object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-[11px] font-black text-slate-800">{node.name}</p><p className="mt-0.5 truncate text-[9px] font-bold text-slate-500">{node.level} · {node.phone}</p></div>{index < relationshipDetails(channel).length - 1 && <ChevronRight className="h-4 w-4 text-purple-400" />}</div>)}</div><LedgerLine label="关系编号" value={channel.relationId ?? "授权生效后生成"} /><LedgerLine label="关系生效时间" value={channel.effectiveAt ?? "授权生效后记录"} /></section>}
      {activeTab === "records" && <section className="rounded-2xl bg-[#F5F7F9] p-3"><h3 className="text-[11px] font-black text-slate-800">审核记录</h3><div className="mt-3 space-y-3"><RecordLine title="提交申请" detail={channel.applicationNo} time={channel.appliedAt} done /><RecordLine title="条件与资金核验" detail={`${channel.gateCurrent} · ${channel.financeStatus}`} time={channel.pendingItems[0] ?? "等待审核处理"} done={channel.pendingItems.length === 0} /><RecordLine title="授权审核" detail={channel.statusNote} time={channel.status === "已通过" ? channel.effectiveAt ?? "已生效" : "待处理"} done={channel.status === "已通过"} /></div></section>}
    </div>
    <button type="button" onClick={onProjects} className="mt-4 flex h-11 w-full items-center justify-center gap-1 rounded-xl bg-black text-[12px] font-black text-[#CCFF00]">查看我的渠道 <ChevronRight className="h-4 w-4" /></button>
  </BottomSheet>;
}

function relationshipDetails(channel: ChannelRecord) {
  return [
    { name: channel.referrerName ?? "待分配推荐人", level: channel.referrerLevel ?? "推荐人", phone: channel.referrerPhone ?? "—", avatar: channel.referrerAvatar ?? channel.avatar },
    { name: channel.wechatName, level: `${channel.level} ${channel.levelName}`, phone: channel.phone, avatar: channel.avatar },
  ];
}

function RecordLine({ title, detail, time, done }: { title: string; detail: string; time: string; done: boolean }) {
  return <div className="flex gap-2.5"><span className={['mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-black', done ? 'bg-[#CCFF00] text-black' : 'bg-white text-slate-400'].join(' ')}>{done ? '✓' : '·'}</span><div className="min-w-0 flex-1 border-b border-slate-200 pb-2.5"><div className="flex items-center justify-between gap-2"><p className="text-[10px] font-black text-slate-800">{title}</p><span className="shrink-0 text-[9px] font-bold text-slate-400">{time}</span></div><p className="mt-1 text-[9px] font-bold text-slate-500">{detail}</p></div></div>;
}

function BottomSheet({ children, onClose }: { children: React.ReactNode; onClose: () => void }) { return <div className="fixed inset-0 z-50 flex items-end bg-black/35" onClick={onClose}><div className="max-h-[82vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-4" onClick={(event) => event.stopPropagation()}>{children}</div></div>; }
function SheetHeader({ eyebrow, title, onClose }: { eyebrow: string; title: string; onClose: () => void }) { return <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold text-slate-400">{eyebrow}</p><h2 className="mt-1 text-[17px] font-black text-slate-900">{title}</h2></div><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 p-2 text-slate-500"><X className="h-4 w-4" /></button></div>; }
function LedgerLine({ label, value }: { label: string; value: string }) { return <div className="flex items-center justify-between border-b border-slate-100 py-2 last:border-0"><span className="text-[10px] font-bold text-slate-400">{label}</span><span className="text-[11px] font-black text-slate-800">{value}</span></div>; }
function createDraftChannel(): ChannelRecord { return { id: "new", applicationNo: "PA待生成", avatar: "", wechatName: "待填写", subjectName: "待填写", subjectType: "个人渠道", wechatId: "待绑定", phone: "待填写", level: "D4", levelName: "分公司负责人", identity: "公司直属", status: "待审核", applicationType: "平台身份", mode: "CPS推广", sales: "¥0", orders: 0, team: 0, settlement: "¥0", appliedAt: "待创建", gateRequirement: "待从模式配置读取", gateCurrent: "0 / 待配置", gateOrderNo: "待创建", pendingItems: ["待填写申请资料"], materials: "待提交", authorization: "待绑定", statusNote: "新建渠道招募申请", financeStatus: "待核实" }; }
