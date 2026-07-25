import { useEffect, useMemo, useState, type ElementType } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowUpDown,
  Building2,
  ChevronRight,
  Check,
  CheckCircle,
  Copy,
  Download,
  FileText,
  Filter,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Plus,
  QrCode,
  Search,
  Settings,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";

interface MiniPlatformSupplierManagementProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
  onReviewModeChange?: (mode: false | "review" | "creditMembership" | "creditReport") => void;
}

type SupplierStatus = "all" | "pending" | "approved" | "rejected" | "blacklist";
type ReviewDecisionType = "reject" | "blacklist" | "approve";
type SupplierSortType = "latest" | "productCount" | "riskFirst";

const suppliers = [
  {
    id: "P001-SUP001",
    companyName: "深圳市优品供应链有限公司",
    shortName: "张伟-优品",
    contact: "张伟",
    phone: "138-0000-1234",
    email: "zhangwei@youpin.com",
    address: "广东省深圳市南山区科技园",
    category: "电子产品",
    productType: "跨境电商",
    purchaseType: "一件代发",
    status: "pending",
    submittedDate: "2024-12-10",
    wechatName: "张伟-优品",
    wechatId: "zhangwei_s...",
    wechatAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
    referrerName: "李明",
    referrerId: "138****0001",
    referrerAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&h=120&fit=crop",
    auditStage: "申请",
    auditStatus: "待审核",
    uploadCount: 0,
    supplyCount: 0,
    listedCount: 0,
    onSaleCount: 0,
  },
  {
    id: "P001-SUP002",
    companyName: "广州创新科技供应商",
    shortName: "王芳-创新",
    contact: "王芳",
    phone: "139-0000-5678",
    email: "wangfang@cxtech.com",
    address: "广东省广州市天河区软件园",
    category: "家居用品",
    productType: "普通商品",
    purchaseType: "一件代发",
    status: "pending",
    submittedDate: "2024-12-09",
    wechatName: "王芳-创新",
    wechatId: "wangfang_i...",
    wechatAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop",
    referrerName: "陈立",
    referrerId: "139****8899",
    referrerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
    auditStage: "推荐人",
    auditStatus: "待审核",
    uploadCount: 6,
    supplyCount: 0,
    listedCount: 0,
    onSaleCount: 0,
  },
  {
    id: "P001-SUP128",
    companyName: "杭州极速供应链有限公司",
    shortName: "刘总-极速",
    contact: "刘总",
    phone: "137-0000-8800",
    email: "liuzong@jisu.com",
    address: "浙江省杭州市余杭区未来科技城",
    category: "日用品",
    productType: "品牌供货",
    purchaseType: "批采+代收",
    status: "approved",
    submittedDate: "2024-11-18",
    wechatName: "刘总-极速",
    wechatId: "liuzong_j...",
    wechatAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&h=120&fit=crop",
    referrerName: "赵敏",
    referrerId: "136****1024",
    referrerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
    auditStage: "公司",
    auditStatus: "已通过",
    uploadCount: 146,
    supplyCount: 98,
    listedCount: 64,
    onSaleCount: 42,
  },
  {
    id: "P001-SUP203",
    companyName: "义乌小商品集合仓",
    shortName: "赵总-义乌",
    contact: "赵总",
    phone: "135-0000-6718",
    email: "zhaozong@yiwu.com",
    address: "浙江省义乌市国际商贸城",
    category: "百货",
    productType: "供应链平台",
    purchaseType: "现货批发",
    status: "rejected",
    submittedDate: "2024-12-05",
    wechatName: "赵总-义乌",
    wechatId: "zhaozong_y...",
    wechatAvatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=120&h=120&fit=crop",
    referrerName: "周杰",
    referrerId: "135****2288",
    referrerAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop",
    auditStage: "公司",
    auditStatus: "已拒绝",
    rejectReason: "营业执照主体与联系人提交资料不一致",
    uploadCount: 52,
    supplyCount: 0,
    listedCount: 0,
    onSaleCount: 0,
  },
  {
    id: "P001-SUP301",
    companyName: "东莞速采贸易有限公司",
    shortName: "陈某-速采",
    contact: "陈某",
    phone: "134-0000-9088",
    email: "chen@su-cai.com",
    address: "广东省东莞市南城街道",
    category: "综合货盘",
    productType: "供应链平台",
    purchaseType: "一件代发",
    status: "blacklist",
    submittedDate: "2024-11-29",
    wechatName: "陈某-速采",
    wechatId: "chen_sucai...",
    wechatAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop",
    referrerName: "平台风控",
    referrerId: "risk_control",
    referrerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop",
    auditStage: "风控",
    auditStatus: "黑名单",
    rejectReason: "多次提交虚假资质，已加入供应商黑名单",
    uploadCount: 18,
    supplyCount: 0,
    listedCount: 0,
    onSaleCount: 0,
  },
];

type SupplierRecord = (typeof suppliers)[number];
type SupplierSheetType = "detail" | "wechat" | "corpWechat" | "group" | "audit" | "relation" | "progress";

const statusTabs = [
  { id: "all", label: "全部供应商", count: 156 },
  { id: "pending", label: "待审核", count: 12 },
  { id: "approved", label: "已通过", count: 128 },
  { id: "rejected", label: "已拒绝", count: 7 },
  { id: "blacklist", label: "黑名单", count: 1 },
] as const;

const statusLabel: Record<SupplierStatus, string> = {
  all: "全部供应商",
  pending: "待审核",
  approved: "已通过",
  rejected: "已拒绝",
  blacklist: "黑名单",
};

const statusText: Record<string, string> = {
  approved: "审核通过",
  pending: "待审核",
  rejected: "已拒绝",
  blacklist: "黑名单",
};

const dataByStatus: Record<SupplierStatus, Array<{ label: string; value: string | number; icon: ElementType }>> = {
  all: [
    { label: "全部", value: 156, icon: Building2 },
    { label: "已通过", value: 128, icon: CheckCircle },
    { label: "待审核", value: 12, icon: AlertCircle },
    { label: "黑名单", value: 1, icon: X },
  ],
  pending: [
    { label: "待审核", value: 12, icon: AlertCircle },
    { label: "资料齐全", value: 8, icon: FileText },
    { label: "待分配", value: 3, icon: Users },
    { label: "超时", value: 3, icon: AlertCircle },
  ],
  approved: [
    { label: "已通过", value: 128, icon: CheckCircle },
    { label: "供品", value: 1243, icon: Package },
    { label: "上架", value: 1086, icon: Building2 },
    { label: "在售", value: 987, icon: TrendingUp },
  ],
  rejected: [
    { label: "已拒绝", value: 7, icon: X },
    { label: "可重提", value: 5, icon: FileText },
    { label: "资料缺失", value: 4, icon: AlertCircle },
    { label: "风控", value: 2, icon: AlertCircle },
  ],
  blacklist: [
    { label: "黑名单", value: 1, icon: AlertCircle },
    { label: "虚假资质", value: 1, icon: FileText },
    { label: "禁止邀请", value: 1, icon: X },
    { label: "冻结合作", value: 1, icon: Wallet },
  ],
};

const invitePosterOptions = [
  {
    id: "growth",
    title: "平台招商版",
    headline: "优质供应商入驻通道",
    subtitle: "把好产品接入超级生态，平台帮你进入多渠道选品与运营流转。",
    tag: "推荐",
    tone: "from-black via-[#101700] to-[#273600]",
    bullets: ["供品审核", "选品推荐", "生态分销"],
  },
  {
    id: "supply",
    title: "供货入驻版",
    headline: "让你的货盘被更多平台看见",
    subtitle: "提交资质与产品资料，通过审核后进入供品中心和选品中心。",
    tag: "快速注册",
    tone: "from-[#071312] via-[#102a20] to-[#17432f]",
    bullets: ["资料登记", "产品上架", "平台审核"],
  },
  {
    id: "brand",
    title: "品牌合作版",
    headline: "源头品牌合作招募中",
    subtitle: "适合品牌授权、源头工厂、独家货盘与长期供货合作。",
    tag: "高质货源",
    tone: "from-[#151515] via-[#2c2115] to-[#4a351e]",
    bullets: ["品牌授权", "源头供货", "长期合作"],
  },
];

const inviteReferrer = {
  name: "Sarah 张经理",
  role: "平台招商顾问",
  phone: "138****0001",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop",
};

const inviteShareOptions = [
  { label: "分享微信", desc: "发送当前海报和注册链接给微信联系人", icon: MessageCircle },
  { label: "分享朋友圈", desc: "生成适合朋友圈展示的海报文案", icon: Star },
  { label: "复制注册链接", desc: "复制供应商注册登记入口链接", icon: Copy },
  { label: "发送海报", desc: "直接发送当前选中的招商海报", icon: FileText },
];

const inviteSaveSizes = [
  { label: "微信好友海报", size: "1080 × 1440", desc: "适合私聊转发，内容更集中" },
  { label: "朋友圈海报", size: "1080 × 1920", desc: "适合竖版全屏展示，营销话术更完整" },
  { label: "方图海报", size: "1080 × 1080", desc: "适合朋友圈九宫格、小红书封面" },
  { label: "高清长图", size: "1242 × 2208", desc: "适合保存到相册、群发或二次设计" },
];

export function MiniPlatformSupplierManagement({ onNavigate, onReviewModeChange }: MiniPlatformSupplierManagementProps) {
  const [supplierRecords, setSupplierRecords] = useState<SupplierRecord[]>(suppliers);
  const [status, setStatus] = useState<SupplierStatus>("all");
  const [query, setQuery] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [sortType, setSortType] = useState<SupplierSortType>("latest");
  const [showInvitePanel, setShowInvitePanel] = useState(false);
  const [showInviteShareOptions, setShowInviteShareOptions] = useState(false);
  const [showInviteSaveOptions, setShowInviteSaveOptions] = useState(false);
  const [selectedPosterId, setSelectedPosterId] = useState("growth");
  const [posterPrompt, setPosterPrompt] = useState("");
  const [inviteActionTip, setInviteActionTip] = useState("");
  const [supplierSheet, setSupplierSheet] = useState<null | { type: SupplierSheetType; supplier: SupplierRecord }>(null);
  const [contactFlow, setContactFlow] = useState<null | { type: "wechat" | "corpWechat"; supplier: SupplierRecord; done: boolean }>(null);
  const [groupFlow, setGroupFlow] = useState<null | { supplier: SupplierRecord; done: boolean }>(null);
  const [reviewSupplier, setReviewSupplier] = useState<SupplierRecord | null>(null);
  const [reviewTab, setReviewTab] = useState<"identity" | "contract" | "honor" | "credit">("identity");
  const [showCreditMembership, setShowCreditMembership] = useState(false);
  const [creditMembershipSuccess, setCreditMembershipSuccess] = useState(false);
  const [creditMembershipPlan, setCreditMembershipPlan] = useState<"single" | "monthly">("single");
  const [showCreditReport, setShowCreditReport] = useState(false);
  const [creditUnlocked, setCreditUnlocked] = useState(false);
  const [decisionSheet, setDecisionSheet] = useState<ReviewDecisionType | null>(null);
  const [decisionReason, setDecisionReason] = useState("");
  const [decisionNote, setDecisionNote] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const defaultDecisionReason: Record<ReviewDecisionType, string> = {
    approve: "资料完整",
    reject: "资质资料不完整",
    blacklist: "虚假资质",
  };
  const selectedInvitePoster = invitePosterOptions.find((poster) => poster.id === selectedPosterId) ?? invitePosterOptions[0];

  const closeInvitePanel = () => {
    setShowInvitePanel(false);
    setShowInviteShareOptions(false);
    setShowInviteSaveOptions(false);
    setInviteActionTip("");
  };

  const showInviteFeedback = (message: string) => {
    setInviteActionTip(message);
    window.setTimeout(() => setInviteActionTip(""), 1800);
  };

  useEffect(() => {
    const headerMode = showCreditMembership
      ? showCreditReport
        ? "creditReport"
        : "creditMembership"
      : "review";
    onReviewModeChange?.(reviewSupplier ? headerMode : false);
    return () => onReviewModeChange?.(false);
  }, [onReviewModeChange, reviewSupplier, showCreditMembership, showCreditReport]);

  useEffect(() => {
    if (!reviewSupplier) {
      setShowCreditMembership(false);
      setCreditMembershipSuccess(false);
      setCreditMembershipPlan("single");
      setShowCreditReport(false);
      setCreditUnlocked(false);
      setDecisionSheet(null);
      setDecisionReason("");
      setDecisionNote("");
    }
  }, [reviewSupplier]);

  useEffect(() => {
    setCurrentPage(1);
  }, [status, query, sortType, itemsPerPage]);

  const statusSuppliers = useMemo(
    () => supplierRecords.filter((supplier) => status === "all" || supplier.status === status),
    [status, supplierRecords],
  );

  const filteredSuppliers = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const filtered = keyword
      ? statusSuppliers.filter((supplier) =>
      [supplier.companyName, supplier.shortName, supplier.id, supplier.contact, supplier.category, supplier.wechatName]
        .some((value) => value.toLowerCase().includes(keyword)),
      )
      : statusSuppliers;
    return [...filtered].sort((a, b) => {
      if (sortType === "productCount") {
        return (b.uploadCount + b.supplyCount + b.listedCount + b.onSaleCount) - (a.uploadCount + a.supplyCount + a.listedCount + a.onSaleCount);
      }
      if (sortType === "riskFirst") {
        const riskScore = (supplier: SupplierRecord) => supplier.status === "blacklist" ? 3 : supplier.status === "rejected" ? 2 : supplier.status === "pending" ? 1 : 0;
        return riskScore(b) - riskScore(a);
      }
      return new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime();
    });
  }, [query, sortType, statusSuppliers]);

  const totalPages = Math.max(1, Math.ceil(filteredSuppliers.length / itemsPerPage));
  const paginatedSuppliers = filteredSuppliers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const activeFilterCount = query.trim() ? 1 : 0;
  const openDecisionFromSheet = (type: ReviewDecisionType, supplier: SupplierRecord) => {
    setSupplierSheet(null);
    setReviewSupplier(supplier);
    setReviewTab("identity");
    setDecisionSheet(type);
    setDecisionReason(defaultDecisionReason[type]);
    setDecisionNote("");
  };

  const renderToolButton = (label: string, icon: ElementType, active = false, onClick?: () => void, badgeCount = 0) => {
    const Icon = icon;
    return (
      <button
        onClick={onClick}
        className={`h-7 px-2 rounded-[8px] transition-all flex items-center justify-center shadow-sm relative text-[8px] font-black shrink-0 ${
          active ? "bg-black text-[#CCFF00]" : "bg-white text-gray-700 hover:text-black"
        }`}
      >
        <Icon className="w-2.5 h-2.5" />
        {label && <span className="ml-0.5">{label}</span>}
        {badgeCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-1 bg-red-500 rounded-full text-[8px] font-black text-white leading-[14px] text-center">
            {badgeCount}
          </span>
        )}
      </button>
    );
  };

  const renderStatusBadge = (supplierStatus: string) => (
    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${
      supplierStatus === "approved"
        ? "bg-[#CCFF00] text-black"
        : supplierStatus === "pending"
          ? "bg-amber-100 text-amber-700"
          : supplierStatus === "blacklist"
            ? "bg-black text-[#CCFF00]"
            : "bg-red-100 text-red-700"
    }`}>
      {statusText[supplierStatus]}
    </span>
  );

  const renderProductMetric = (label: string, value: number) => (
    <div className="flex items-baseline justify-center gap-1 min-w-0 h-4">
      <span className="text-[9px] font-black text-gray-500">{label}</span>
      <span className="text-[13px] font-black text-gray-950 leading-none">{value}</span>
    </div>
  );

  const getSupplierAuditTone = (supplier: SupplierRecord) =>
    supplier.status === "approved"
      ? "bg-green-100 text-green-700"
      : supplier.status === "blacklist"
        ? "bg-black text-[#CCFF00]"
        : supplier.status === "rejected"
          ? "bg-red-100 text-red-700"
          : "bg-amber-100 text-amber-700";

  const getRelationNodes = (supplier: SupplierRecord) => [
    {
      label: "推荐人",
      name: supplier.referrerName,
      id: supplier.referrerId,
      avatar: supplier.referrerAvatar,
      tone: "text-purple-700",
      desc: "绑定邀请关系，负责首轮沟通与资料提醒",
    },
    {
      label: "申请人",
      name: supplier.shortName,
      id: supplier.id,
      avatar: supplier.wechatAvatar,
      tone: "text-blue-600",
      desc: "供应商主体，提交资质与供品资料",
    },
    {
      label: "合作客服",
      name: supplier.contact,
      id: supplier.phone,
      avatar: supplier.wechatAvatar,
      tone: "text-emerald-700",
      desc: "入驻后对接上货、审核、结算与服务群",
    },
  ];

  const getAuditNodes = (supplier: SupplierRecord) => [
    {
      label: "申请",
      status: "已提交",
      name: supplier.shortName,
      date: supplier.submittedDate.slice(5),
      avatar: supplier.wechatAvatar,
      desc: "供应商提交入驻资料",
    },
    {
      label: "推荐人",
      status: supplier.referrerName === "平台风控" ? "风控提交" : "已确认",
      name: supplier.referrerName,
      date: supplier.submittedDate.slice(5),
      avatar: supplier.referrerAvatar,
      desc: "确认推荐关系和联系人真实性",
    },
    {
      label: "资质",
      status: supplier.auditStatus,
      name: supplier.auditStage,
      date: supplier.submittedDate.slice(5),
      avatar: supplier.wechatAvatar,
      desc: "营业执照、品牌授权、供货能力审核",
    },
    {
      label: supplier.status === "blacklist" ? "风控" : "公司",
      status: supplier.status === "pending" ? "待处理" : supplier.auditStatus,
      name: supplier.status === "blacklist" ? "平台风控" : "平台审核",
      date: supplier.submittedDate.slice(5),
      avatar: supplier.referrerAvatar,
      desc: "平台终审，决定准入、驳回或黑名单",
    },
  ];

  const renderSupplierCard = (supplier: SupplierRecord, index: number) => {
    const auditTone = getSupplierAuditTone(supplier);
    const relationNodes = getRelationNodes(supplier);
    const auditNodes = getAuditNodes(supplier);
    const displayIndex = String(index + 1).padStart(2, "0");

    return (
    <motion.div
      key={supplier.id}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      role="button"
      tabIndex={0}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button")) return;
        setReviewTab("identity");
        setReviewSupplier(supplier);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          setReviewTab("identity");
          setReviewSupplier(supplier);
        }
      }}
      className="relative bg-white rounded-[18px] border border-gray-100 shadow-[0_5px_16px_rgba(0,0,0,0.06)] overflow-hidden p-2 cursor-pointer active:scale-[0.995] transition-transform"
    >
      <div className="relative z-10 grid grid-cols-[138px_1fr] gap-2 min-w-0">
        <div className="space-y-1">
          <div className="bg-[#F5F7F9] rounded-[12px] p-1.5 border border-gray-100">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-[11px] font-black shrink-0">
                {index + 1}
              </span>
              <span className="text-[9px] text-gray-400 font-black shrink-0">时间</span>
              <span className="text-[9px] text-gray-900 font-black truncate">{supplier.submittedDate}</span>
            </div>
            <div className="text-[9px] text-gray-500 font-black mt-0.5 truncate">
              编号 <span className="text-gray-900">{supplier.id}</span>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-[12px] p-1 border border-emerald-100">
            <div className="flex items-center gap-1.5 min-w-0">
              <img src={supplier.wechatAvatar} alt={supplier.wechatName} className="w-9 h-9 rounded-full object-cover border-2 border-white shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-black text-gray-900 truncate">{supplier.wechatName}</div>
                <div className="text-[9px] font-bold text-emerald-600 truncate">{supplier.wechatId}</div>
                <div className="text-[9px] text-gray-500 truncate">备注：{supplier.contact}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1 mt-1">
              <button
                onClick={() => setSupplierSheet({ type: "wechat", supplier })}
                className="h-5 rounded-[6px] bg-emerald-500 text-white text-[8px] font-black flex items-center justify-center gap-0.5 active:scale-95 transition-transform"
              >
                <MessageCircle className="w-2.5 h-2.5" />
                微信
              </button>
              <button
                onClick={() => setSupplierSheet({ type: "corpWechat", supplier })}
                className="h-5 rounded-[6px] bg-blue-500 text-white text-[8px] font-black flex items-center justify-center gap-0.5 active:scale-95 transition-transform"
              >
                <Building2 className="w-2.5 h-2.5" />
                企微
              </button>
            </div>
          </div>

          <div className="grid grid-cols-[30px_1fr] gap-1">
            <button
              onClick={() => setSupplierSheet({ type: "group", supplier })}
              className="h-7 bg-white rounded-[8px] border border-gray-200 flex items-center justify-center active:scale-95 transition-transform"
            >
              <QrCode className="w-4.5 h-4.5 text-gray-900" />
            </button>
            <button
              onClick={() => setSupplierSheet({ type: "group", supplier })}
              className="h-7 rounded-[8px] bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[8px] font-black flex items-center justify-center px-1.5 truncate active:scale-[0.98] transition-transform"
            >
              {supplier.shortName}交流群
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-1 px-2 py-1">
            {renderProductMetric("上传", supplier.uploadCount)}
            {renderProductMetric("供品", supplier.supplyCount)}
            {renderProductMetric("上架", supplier.listedCount)}
            {renderProductMetric("在售", supplier.onSaleCount)}
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex items-start justify-between gap-1.5">
            <div className="min-w-0">
              <h3 className="text-[16px] font-black text-gray-900 leading-tight truncate">{supplier.companyName}</h3>
              <div className="flex flex-wrap items-start gap-1 mt-0.5">
                <span className="px-1.5 py-0.5 rounded-[5px] bg-yellow-50 border border-yellow-200 text-[9px] font-black text-yellow-700">{supplier.productType}</span>
                <span className="px-1.5 py-0.5 rounded-[5px] bg-blue-50 border border-blue-200 text-[9px] font-black text-blue-700">{supplier.category}</span>
              </div>
              <div className="mt-0.5">
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[5px] bg-black text-[#CCFF00] text-[9px] font-black leading-none">
                  <Package className="w-2.5 h-2.5" />
                  {supplier.purchaseType}
                </span>
              </div>
            </div>
            {supplier.status === "pending" && (
              <button
                onClick={() => setSupplierSheet({ type: "audit", supplier })}
                className="h-7 px-2.5 rounded-full bg-[#CCFF00] text-black text-[10px] font-black shadow-sm flex items-center gap-1 shrink-0 active:scale-95 transition-transform"
              >
                <CheckCircle className="w-3 h-3" />
                审核
              </button>
            )}
            {supplier.status !== "pending" && renderStatusBadge(supplier.status)}
          </div>

          <div className="mt-1.5 space-y-0.5 text-[10px] text-gray-600 font-bold">
            <div className="flex items-center gap-1.5">
              <Phone className="w-2.5 h-2.5 text-gray-400" />
              <span>{supplier.phone}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Mail className="w-2.5 h-2.5 text-gray-400" />
              <span className="truncate">{supplier.email}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-2.5 h-2.5 text-gray-400" />
              <span className="truncate">{supplier.address}</span>
            </div>
          </div>

          <button
            onClick={() => setSupplierSheet({ type: "relation", supplier })}
            className="mt-1.5 w-full bg-purple-50 border border-purple-100 rounded-[12px] p-1.5 flex items-stretch gap-1.5 min-w-0 text-left active:scale-[0.99] transition-transform"
          >
            <div className="text-[9px] font-black text-gray-500 leading-tight w-7 shrink-0 text-center flex flex-col items-center justify-center">
              <span>推荐</span>
              <span>关系链</span>
            </div>
            <div className="flex-1 min-w-0 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 min-w-max pr-1">
                {relationNodes.map((node, nodeIndex) => (
                  <div key={`${supplier.id}-${node.label}`} className="flex items-center gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-[118px]">
                      <img src={node.avatar} alt={node.name} className="w-7 h-7 rounded-full object-cover border-2 border-white shrink-0" />
                      <div className="min-w-0">
                        <div className={`text-[11px] font-black truncate ${node.tone}`}>{node.label} {node.name}</div>
                        <div className="text-[8px] text-gray-500 font-bold truncate">{node.id}</div>
                      </div>
                    </div>
                    {nodeIndex < relationNodes.length - 1 && <ChevronRight className="w-3 h-3 text-gray-300 shrink-0" />}
                  </div>
                ))}
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
          </button>

          <button
            onClick={() => setSupplierSheet({ type: "progress", supplier })}
            className="mt-1.5 w-full bg-lime-50 border border-lime-200 rounded-[12px] p-1.5 flex items-stretch gap-1.5 min-w-0 text-left active:scale-[0.99] transition-transform"
          >
            <div className="text-[9px] font-black text-lime-800 leading-tight w-7 shrink-0 text-center flex flex-col items-center justify-center">
              <span>审核</span>
              <span>进度</span>
            </div>
            <div className="flex-1 min-w-0 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 min-w-max pr-1">
                {auditNodes.map((node, nodeIndex) => (
                  <div key={`${supplier.id}-${node.label}`} className="flex items-center gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-[110px]">
                      <span className={`px-1.5 py-0.5 rounded-[7px] text-[8px] font-black shrink-0 ${node.status === supplier.auditStatus ? auditTone : "bg-white/80 text-lime-800"}`}>
                        {node.status}
                      </span>
                      <img src={node.avatar} alt={node.name} className="w-7 h-7 rounded-full object-cover border-2 border-white shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] font-black text-blue-600 truncate">{node.label} {node.name}</div>
                        <div className="text-[8px] text-gray-500 font-bold">{node.date}</div>
                      </div>
                    </div>
                    {nodeIndex < auditNodes.length - 1 && <ChevronRight className="w-3 h-3 text-lime-300 shrink-0" />}
                  </div>
                ))}
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-lime-400 shrink-0 self-center" />
          </button>

          {(supplier.status === "rejected" || supplier.status === "blacklist") && (
            <div className="mt-1.5 bg-red-50 border border-red-100 rounded-[10px] p-1.5 text-[9px] font-bold text-red-700">
              {supplier.status === "blacklist" ? "黑名单原因" : "驳回原因"}：{supplier.rejectReason}
            </div>
          )}
        </div>
      </div>
    </motion.div>
    );
  };

  const renderSupplierCardUnified = (supplier: SupplierRecord, index: number) => {
    const auditTone = getSupplierAuditTone(supplier);
    const relationNodes = getRelationNodes(supplier);
    const auditNodes = getAuditNodes(supplier);
    const displayIndex = String(index + 1).padStart(2, "0");

    return (
      <motion.div
        key={supplier.id}
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        role="button"
        tabIndex={0}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("button")) return;
          setReviewTab("identity");
          setReviewSupplier(supplier);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            setReviewTab("identity");
            setReviewSupplier(supplier);
          }
        }}
        className="relative bg-white rounded-[22px] border border-gray-200 shadow-[0_6px_18px_rgba(15,23,42,0.07)] overflow-hidden p-3 cursor-pointer active:scale-[0.995] transition-transform"
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="min-w-0 flex items-center gap-2">
            <span className="h-5 px-1.5 rounded-[5px] bg-[#CCFF00] text-black text-[10px] font-black leading-5 shrink-0">#{displayIndex}</span>
            <span className="text-[11px] font-black text-gray-400 truncate">{supplier.id}</span>
            <span className="text-[10px] font-black text-gray-300">·</span>
            <span className="text-[11px] font-black text-gray-400 truncate">{supplier.submittedDate}</span>
          </div>
          {supplier.status === "pending" ? (
            <button
              onClick={() => setSupplierSheet({ type: "audit", supplier })}
              className="h-7 px-3 rounded-[12px] bg-[#CCFF00] text-black text-[10px] font-black shadow-sm flex items-center gap-1 shrink-0 active:scale-95 transition-transform"
            >
              <CheckCircle className="w-3 h-3" />
              去审核
            </button>
          ) : (
            renderStatusBadge(supplier.status)
          )}
        </div>

        <div className="grid grid-cols-[116px_1fr] gap-3 min-w-0">
          <div className="min-w-0">
            <div className="relative h-[116px] rounded-[16px] bg-[#F4F6F8] border border-gray-200 overflow-hidden flex flex-col items-center justify-center">
              <img src={supplier.wechatAvatar} alt={supplier.wechatName} className="w-[66px] h-[66px] rounded-full object-cover border-4 border-white shadow-sm" />
              <div className="mt-1 max-w-[92px] text-[11px] font-black text-gray-900 truncate">{supplier.contact}</div>
              <button
                onClick={() => setSupplierSheet({ type: "group", supplier })}
                className="absolute left-1.5 bottom-1.5 w-7 h-7 bg-white rounded-[8px] border border-gray-200 flex items-center justify-center shadow-sm active:scale-95 transition-transform"
              >
                <QrCode className="w-4 h-4 text-gray-900" />
              </button>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 rounded-[12px] bg-[#F7F8FA] px-1 py-1.5">
              {renderProductMetric("上传", supplier.uploadCount)}
              {renderProductMetric("供品", supplier.supplyCount)}
              {renderProductMetric("上架", supplier.listedCount)}
              {renderProductMetric("在售", supplier.onSaleCount)}
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="text-[17px] font-black text-gray-950 leading-tight line-clamp-2">{supplier.companyName}</h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              <span className="px-1.5 py-0.5 rounded-[6px] bg-yellow-50 border border-yellow-200 text-[9px] font-black text-yellow-700">{supplier.productType}</span>
              <span className="px-1.5 py-0.5 rounded-[6px] bg-blue-50 border border-blue-200 text-[9px] font-black text-blue-700">{supplier.category}</span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[6px] bg-black text-[#CCFF00] text-[9px] font-black leading-none">
                <Package className="w-2.5 h-2.5" />
                {supplier.purchaseType}
              </span>
            </div>

            <div className="mt-2 space-y-1 text-[10px] text-gray-600 font-bold">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-gray-400 shrink-0" />
                <span>{supplier.phone}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-gray-400 shrink-0" />
                <span className="truncate">{supplier.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
                <span className="truncate">{supplier.address}</span>
              </div>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setSupplierSheet({ type: "wechat", supplier })}
                className="h-7 rounded-[9px] bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black flex items-center justify-center gap-1 active:scale-95 transition-transform"
              >
                <MessageCircle className="w-3 h-3" />
                微信
              </button>
              <button
                onClick={() => setSupplierSheet({ type: "corpWechat", supplier })}
                className="h-7 rounded-[9px] bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-black flex items-center justify-center gap-1 active:scale-95 transition-transform"
              >
                <Building2 className="w-3 h-3" />
                企微
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => setSupplierSheet({ type: "relation", supplier })}
          className="mt-3 w-full bg-[#F7F8FA] border border-gray-100 rounded-[14px] px-2.5 py-2 flex items-center gap-2 min-w-0 text-left active:scale-[0.99] transition-transform"
        >
          <span className="text-[10px] font-black text-gray-500 shrink-0">推荐链</span>
          <div className="flex-1 min-w-0 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1.5 min-w-max pr-1">
              {relationNodes.map((node, nodeIndex) => (
                <div key={`${supplier.id}-${node.label}`} className="flex items-center gap-1.5">
                  <img src={node.avatar} alt={node.name} className="w-6 h-6 rounded-full object-cover border-2 border-white shrink-0" />
                  <div className={`text-[10px] font-black truncate max-w-[96px] ${node.tone}`}>{node.label} {node.name}</div>
                  {nodeIndex < relationNodes.length - 1 && <ChevronRight className="w-3 h-3 text-gray-300 shrink-0" />}
                </div>
              ))}
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" />
        </button>

        <button
          onClick={() => setSupplierSheet({ type: "progress", supplier })}
          className="mt-2 w-full border-t border-gray-100 pt-2 flex items-center gap-2 min-w-0 text-left active:opacity-80 transition-opacity"
        >
          <span className="text-[10px] font-black text-gray-500 shrink-0">审核进度</span>
          <div className="flex-1 grid grid-cols-4 gap-1">
            {auditNodes.map((node) => (
              <div key={`${supplier.id}-${node.label}`} className="min-w-0">
                <div className={`h-1.5 rounded-full ${node.status === supplier.auditStatus ? "bg-[#CCFF00]" : "bg-gray-200"}`} />
                <div className="mt-1 text-[8px] font-black text-gray-500 truncate">{node.label}</div>
              </div>
            ))}
          </div>
          <span className={`px-1.5 py-0.5 rounded-[7px] text-[8px] font-black shrink-0 ${auditTone}`}>{supplier.auditStatus}</span>
        </button>

        {(supplier.status === "rejected" || supplier.status === "blacklist") && (
          <div className="mt-2 bg-red-50 border border-red-100 rounded-[10px] p-2 text-[9px] font-bold text-red-700">
            {supplier.status === "blacklist" ? "黑名单原因" : "驳回原因"}：{supplier.rejectReason}
          </div>
        )}
      </motion.div>
    );
  };

  const renderReviewPage = (supplier: SupplierRecord) => {
    const tabs = [
      { id: "identity" as const, label: "资质信息" },
      { id: "contract" as const, label: "电子合同" },
      { id: "honor" as const, label: "荣誉资质" },
      { id: "credit" as const, label: "企业信誉" },
    ];
    const fieldRows = [
      ["业务负责人", supplier.contact],
      ["手机号码", supplier.phone],
      ["微信号", supplier.wechatId.replace("...", "_sup")],
      ["身份证号", "44030************66"],
      ["邮箱", supplier.email],
    ];
    const relationNodes = getRelationNodes(supplier);
    const auditNodes = getAuditNodes(supplier);
    const auditTone = getSupplierAuditTone(supplier);
    const reviewCompleted = supplier.status !== "pending";
    const reviewResultMeta = {
      approved: {
        label: "已通过审核",
        desc: "供应商已进入准入列表，可继续签约、建群并提交商品审核。",
        tone: "bg-[#CCFF00] text-black",
      },
      rejected: {
        label: "已拒绝",
        desc: "供应商需按原因补充资料后再重新提交。",
        tone: "bg-red-50 text-red-600",
      },
      blacklist: {
        label: "黑名单",
        desc: "该供应商已限制邀请、上货和后续合作权限。",
        tone: "bg-black text-[#CCFF00]",
      },
    } as const;
    const reviewResult = reviewCompleted ? reviewResultMeta[supplier.status as keyof typeof reviewResultMeta] : null;
    const documentCards = [
      { title: "营业执照", status: "已上传", image: supplier.referrerAvatar, tone: "bg-emerald-500 text-white" },
    ];
    const companyRows = [
      ["公司名称", supplier.companyName],
      ["信用代码", `91440300${supplier.id.replace(/\D/g, "").padEnd(6, "0")}MA5K8X9Q`],
      ["注册资本", supplier.status === "approved" ? "500万人民币" : "300万人民币"],
      ["成立日期", "2018-06-18"],
      ["营业期限", "长期"],
      ["注册地址", supplier.address],
      ["经营范围", `${supplier.category}、电子商务、供应链服务、品牌授权及相关售后服务`],
    ];
    const legalRows = [
      ["法人代表", supplier.referrerName],
      ["法人电话", "139-****-5678"],
      ["法人邮箱", `legal@${supplier.shortName.toLowerCase().replace(/\s/g, "")}.com`],
      ["出生年月", "1980-01"],
      ["性别", "男"],
      ["身份证地址", "广东省深圳市南山区科技园"],
    ];
    const contactRows = [
      ["业务负责人", supplier.contact],
      ["手机号码", supplier.phone],
      ["电子邮箱", supplier.email],
      ["微信号", supplier.wechatId.replace("...", "_sup")],
      ["身份证号", "44030************66"],
      ["联系地址", supplier.address],
    ];
    const contractRows = [
      ["合同状态", supplier.status === "approved" ? "已签署生效" : "待供应商签署"],
      ["合同编号", `CON-${supplier.id}`],
      ["授权范围", `${supplier.category} / ${supplier.productType}`],
      ["供货模式", supplier.purchaseType],
      ["结算方式", "平台代收 · 月结"],
      ["签署主体", supplier.companyName],
    ];
    const honorDocs = [
      ["营业执照", "已上传 · 已识别"],
      ["品牌授权书", supplier.status === "approved" ? "已核验" : "待核验"],
      ["供货资质", "已上传 · 待复核"],
      ["质检报告", "可后补"],
      ["开户许可证", "已上传"],
      ["税务登记", "已同步"],
    ];
    const creditRows = [
      ["经营状态", supplier.status === "blacklist" ? "异常关注" : "存续 / 正常经营"],
      ["注册资本", supplier.status === "approved" ? "500万人民币" : "300万人民币"],
      ["成立时间", "2018-06-18"],
      ["经营年限", "7年"],
      ["法人代表", supplier.referrerName],
      ["员工规模", "50-99人"],
    ];
    const enterpriseProfileRows = [
      ["企业名称", supplier.companyName],
      ["统一社会信用代码", `91440300${supplier.id.replace(/\D/g, "").padEnd(10, "8")}`],
      ["法定代表人", supplier.referrerName],
      ["注册资本", supplier.status === "approved" ? "500万人民币" : "300万人民币"],
      ["成立日期", "2018-06-18"],
      ["营业期限", "2018-06-18 至 长期"],
      ["登记机关", "深圳市市场监督管理局"],
      ["企业类型", "有限责任公司"],
      ["经营状态", supplier.status === "blacklist" ? "异常关注" : "存续 / 正常经营"],
      ["注册地址", supplier.address],
      ["经营范围", `${supplier.category}产品供应链管理、国内贸易、电子商务、仓储配送、品牌授权与售后服务。`],
    ];
    const enterpriseRiskRows = [
      ["司法风险", supplier.status === "blacklist" ? "发现历史异常，需人工复核" : "未发现重大被执行记录"],
      ["经营异常", supplier.status === "blacklist" ? "存在关注记录" : "未列入经营异常名录"],
      ["行政处罚", "近三年无重大处罚"],
      ["履约建议", `${supplier.purchaseType}可先小批量合作，观察首批供货与售后时效`],
    ];
    const equityRows = [
      ["控股股东", `${supplier.referrerName} · 68%`],
      ["关联企业", "2家"],
      ["受益所有人", supplier.referrerName],
      ["股权结构", "自然人控股，结构清晰"],
    ];
    const renderInfoSection = (title: string, tone: string, rows: string[][]) => (
      <div className={`rounded-[16px] border p-3 ${tone}`}>
        <h3 className="text-[12px] font-black mb-2">{title}</h3>
        <div className="grid grid-cols-2 gap-2">
          {rows.map(([label, value]) => (
            <div key={label} className={value.length > 18 ? "col-span-2" : ""}>
              <p className="text-[9px] text-gray-500 font-black mb-0.5">{label}</p>
              <p className="min-h-6 rounded-[8px] bg-white border border-black/5 px-2 py-1 text-[11px] text-gray-900 font-bold break-words">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
    const decisionConfig: Record<ReviewDecisionType, {
      title: string;
      subtitle: string;
      icon: ElementType;
      accent: string;
      pill: string;
      confirm: string;
      doneTitle: string;
      doneDesc: string;
      reasons: string[];
      checks: string[];
      effects: string[];
    }> = {
      reject: {
        title: "拒绝供应商",
        subtitle: "驳回当前入驻申请，可允许供应商补充资料后重新提交。",
        icon: X,
        accent: "bg-red-50 text-red-600 border-red-100",
        pill: "bg-red-100 text-red-700",
        confirm: "确认拒绝",
        doneTitle: "已驳回供应商申请",
        doneDesc: "系统将通知供应商补充资料，审核状态同步为已驳回。",
        reasons: ["资质资料不完整", "品牌授权不清晰", "联系方式无法核验", "供货能力不足"],
        checks: ["保留供应商资料", "发送驳回通知", "允许重新提交", "同步PC审核记录"],
        effects: ["状态变更为已驳回", "商品不可进入供品中心", "供应商可按原因补充资料"],
      },
      blacklist: {
        title: "加入黑名单",
        subtitle: "高风险主体进入黑名单后，将限制邀请、上货、供品合作和后续审核。",
        icon: AlertCircle,
        accent: "bg-black text-[#CCFF00] border-black",
        pill: "bg-black text-[#CCFF00]",
        confirm: "确认拉黑",
        doneTitle: "已加入黑名单",
        doneDesc: "该供应商已限制合作权限，并同步到供应商风险库。",
        reasons: ["虚假资质", "严重履约风险", "恶意重复申请", "风控命中"],
        checks: ["冻结供应商邀请", "关闭上货权限", "记录风控原因", "同步黑名单库"],
        effects: ["状态变更为黑名单", "禁止重新提交当前申请", "关联联系人进入风险关注"],
      },
      approve: {
        title: "通过审核",
        subtitle: "准入后供应商可进入合作状态，后续商品仍需经过商品审核后进入供品中心。",
        icon: CheckCircle,
        accent: "bg-[#CCFF00] text-black border-[#B6EB00]",
        pill: "bg-[#CCFF00] text-black",
        confirm: "确认通过",
        doneTitle: "供应商已准入",
        doneDesc: "供应商进入已准入列表，可继续签署合同、创建服务群和提交供品。",
        reasons: ["资料完整", "资质合规", "供货稳定", "适合平台选品"],
        checks: ["开启供货权限", "进入已准入列表", "创建服务群任务", "同步PC端审核"],
        effects: ["状态变更为已准入", "允许提交商品审核", "运营可继续配置合作利润"],
      },
    };
    const openDecisionSheet = (type: ReviewDecisionType) => {
      setDecisionSheet(type);
      setDecisionReason(decisionConfig[type].reasons[0]);
      setDecisionNote("");
    };
    const decision = decisionSheet ? decisionConfig[decisionSheet] : null;
    const applyDecision = (type: ReviewDecisionType) => {
      if ((type === "reject" || type === "blacklist") && !decisionReason.trim()) {
        toast.error(type === "blacklist" ? "请填写黑名单原因" : "请填写拒绝原因");
        return;
      }
      if (reviewSupplier) {
        const nextStatus = type === "approve" ? "approved" : type === "blacklist" ? "blacklist" : "rejected";
        const nextAuditStatus = type === "approve" ? "已通过" : type === "blacklist" ? "黑名单" : "已拒绝";
        const updatedSupplier = {
          ...reviewSupplier,
          status: nextStatus,
          auditStage: type === "blacklist" ? "风控" : "公司",
          auditStatus: nextAuditStatus,
          rejectReason: type === "approve" ? undefined : [decisionReason, decisionNote].filter(Boolean).join(" / "),
        };
        setSupplierRecords((records) =>
          records.map((record) => record.id === reviewSupplier.id ? updatedSupplier : record),
        );
        setReviewSupplier(updatedSupplier);
      }
      toast.success(type === "approve" ? "供应商已通过审核" : type === "blacklist" ? "已加入黑名单" : "已拒绝供应商");
      setDecisionSheet(null);
      setDecisionReason("");
      setDecisionNote("");
    };

    return (
      <div className="absolute inset-0 z-[999] bg-[#F7F8FA] flex flex-col overflow-hidden">
        <div className="px-4 pt-3 relative z-10 shrink-0">
          <div className="bg-white rounded-[18px] shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-gray-100 p-1 flex overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setReviewTab(tab.id)}
                className={`min-w-[92px] h-10 rounded-[14px] text-[13px] font-black transition-all ${
                  reviewTab === tab.id ? "bg-black text-[#CCFF00] shadow-sm" : "text-gray-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-28 relative">
          <div className="absolute inset-0 opacity-[0.18] pointer-events-none bg-[radial-gradient(circle_at_1px_1px,#9ca3af_1.2px,transparent_0)] bg-[size:18px_18px]" />
          <div className="relative z-10 space-y-3">
            <div className="bg-gradient-to-r from-gray-950 to-black rounded-[18px] border border-[#CCFF00]/20 p-3 shadow-lg overflow-hidden relative">
              <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-[#CCFF00]/10 blur-3xl" />
              <div className="relative z-10 grid grid-cols-[1fr_112px] gap-3">
                <div className="min-w-0 border-r border-white/10 pr-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[11px] font-black text-[#CCFF00] flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5" />
                      推荐关系链
                    </h3>
                    <span className="text-[8px] font-black text-gray-500">可溯源</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                    {relationNodes.map((node, index) => (
                      <div key={node.label} className="flex items-center gap-2 shrink-0">
                        <div className="w-[106px] rounded-[12px] bg-white/5 border border-white/10 p-2">
                          <div className="flex items-center gap-1.5">
                            <img src={node.avatar} alt={node.name} className="w-7 h-7 rounded-full object-cover border border-[#CCFF00]/40" />
                            <div className="min-w-0">
                              <p className="text-[10px] font-black text-white truncate">{node.name}</p>
                              <p className="text-[8px] font-bold text-gray-500 truncate">{node.label}</p>
                            </div>
                          </div>
                          <div className="mt-1 rounded-[7px] bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[#CCFF00] text-[8px] font-black text-center py-0.5">
                            {index === 0 ? "已提交" : index === 1 ? "已核实" : "待复核"}
                          </div>
                        </div>
                        {index < relationNodes.length - 1 && <ChevronRight className="w-3 h-3 text-gray-600" />}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative pt-7">
                  <h3 className="absolute top-0 left-0 text-[11px] font-black text-gray-300 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-[#CCFF00]" />
                    审核进度
                  </h3>
                  <div className="relative pl-1">
                    <div className="absolute left-[7px] top-1 bottom-2 w-0.5 rounded-full bg-gray-800" />
                    <div className="absolute left-[7px] top-1 h-[58%] w-0.5 rounded-full bg-[#CCFF00]" />
                    {auditNodes.slice(0, 4).map((node, index) => (
                      <div key={node.label} className="relative z-10 flex items-center gap-2 mb-2 last:mb-0">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                          index < 2 ? "bg-black border-[#CCFF00] text-[#CCFF00]" : index === 2 ? "bg-[#CCFF00] border-black text-black" : "bg-gray-900 border-gray-700 text-gray-600"
                        }`}>
                          {index < 2 ? <CheckCircle className="w-2 h-2" /> : <span className="text-[7px] font-black">{index + 1}</span>}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[9px] leading-none font-black text-gray-200 truncate">{node.label}</p>
                          <p className="text-[7px] leading-none text-gray-500 font-bold mt-0.5 truncate">{node.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {reviewTab === "identity" && (
              <div className="space-y-3">
                <div className="bg-white rounded-[18px] border border-gray-100 shadow-sm p-3 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                    <Building2 className="w-4 h-4 text-blue-600" />
                      <h2 className="text-[15px] leading-tight font-black text-gray-900 truncate">供应商基本信息 & 营业执照</h2>
                  </div>
                    <span className="px-2 py-1 rounded-full bg-[#CCFF00] text-black text-[10px] font-black shrink-0">AI识别完成</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {documentCards.map((doc) => (
                      <div key={doc.title} className="relative aspect-[2.1] rounded-[14px] bg-gray-100 border border-gray-200 overflow-hidden">
                        <img src={doc.image} alt={doc.title} className="w-full h-full object-cover" />
                        <span className={`absolute top-1 right-1 px-1.5 py-0.5 rounded-[6px] text-[8px] font-black ${doc.tone}`}>{doc.status}</span>
                        <span className="absolute left-1 bottom-1 px-1.5 py-0.5 rounded-[6px] bg-black/65 text-white text-[8px] font-black">{doc.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {renderInfoSection("公司基本信息（营业执照识别）", "bg-amber-50/70 border-amber-100 text-amber-900", companyRows)}
                <div className="rounded-[16px] border p-3 bg-emerald-50/70 border-emerald-100 text-emerald-900">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[12px] font-black">法人信息（身份证识别）</h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-black">已验证</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {[
                      ["身份证正面", supplier.wechatAvatar],
                      ["身份证反面", supplier.referrerAvatar],
                    ].map(([label, image]) => (
                      <div key={label} className="relative aspect-[1.58] rounded-[12px] bg-white border border-emerald-100 overflow-hidden">
                        <img src={image} alt={label} className="w-full h-full object-cover" />
                        <span className="absolute left-1 bottom-1 px-1.5 py-0.5 rounded-[6px] bg-black/65 text-white text-[8px] font-black">{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {legalRows.map(([label, value]) => (
                      <div key={label} className={value.length > 18 ? "col-span-2" : ""}>
                        <p className="text-[9px] text-gray-500 font-black mb-0.5">{label}</p>
                        <p className="min-h-6 rounded-[8px] bg-white border border-black/5 px-2 py-1 text-[11px] text-gray-900 font-bold break-words">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[16px] border p-3 bg-blue-50/70 border-blue-100 text-blue-900">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[12px] font-black">供应商联系人信息（负责人身份证识别）</h3>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-black">待核验</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {[
                      ["身份证正面", supplier.wechatAvatar],
                      ["身份证反面", supplier.referrerAvatar],
                    ].map(([label, image]) => (
                      <div key={label} className="relative aspect-[1.58] rounded-[12px] bg-white border border-blue-100 overflow-hidden">
                        <img src={image} alt={label} className="w-full h-full object-cover" />
                        <span className="absolute left-1 bottom-1 px-1.5 py-0.5 rounded-[6px] bg-black/65 text-white text-[8px] font-black">{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {contactRows.map(([label, value]) => (
                      <div key={label} className={value.length > 18 ? "col-span-2" : ""}>
                        <p className="text-[9px] text-gray-500 font-black mb-0.5">{label}</p>
                        <p className="min-h-6 rounded-[8px] bg-white border border-black/5 px-2 py-1 text-[11px] text-gray-900 font-bold break-words">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {reviewTab === "contract" && (
              <div className="space-y-3">
                <div className="bg-white rounded-[18px] border border-gray-100 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[10px] font-black text-gray-400 tracking-wider">CONTRACT & AUTH</p>
                      <h2 className="text-[17px] font-black text-gray-900">电子合同与授权协议</h2>
                    </div>
                    <span className="px-2 py-1 rounded-full bg-black text-[#CCFF00] text-[10px] font-black">
                      {supplier.status === "approved" ? "已生效" : "待签署"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {contractRows.map(([label, value]) => (
                      <div key={label} className={value.length > 12 ? "col-span-2 bg-gray-50 rounded-[12px] p-2.5" : "bg-gray-50 rounded-[12px] p-2.5"}>
                        <p className="text-[9px] text-gray-400 font-black mb-0.5">{label}</p>
                        <p className="text-[12px] text-gray-900 font-black break-words">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-[18px] border border-gray-100 shadow-sm p-4">
                  <h3 className="text-sm font-black text-gray-900 mb-3">签署流程</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {["创建合同", "供应商签署", "平台复核", "生效归档"].map((step, index) => (
                      <div key={step} className="text-center">
                        <div className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center border text-[11px] font-black ${
                          index < 2 || supplier.status === "approved" ? "bg-[#CCFF00] border-[#CCFF00] text-black" : "bg-gray-100 border-gray-200 text-gray-400"
                        }`}>
                          {index + 1}
                        </div>
                        <p className="mt-1 text-[9px] font-black text-gray-600">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {["平台供应商入驻协议.pdf", "利润分配与结算条款.pdf", "品牌供货授权确认书.pdf"].map((file) => (
                    <button key={file} onClick={() => toast.info(`正在预览：${file}`)} className="bg-white rounded-[14px] border border-gray-100 p-3 flex items-center gap-3 text-left">
                      <FileText className="w-5 h-5 text-[#7FA300]" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] text-gray-900 font-black truncate">{file}</p>
                        <p className="text-[10px] text-gray-400 font-bold">PC端合同附件同步</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {reviewTab === "honor" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["已上传", "5"],
                    ["待核验", supplier.status === "approved" ? "1" : "3"],
                    ["可后补", "1"],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-white rounded-[15px] border border-gray-100 p-3 text-center">
                      <p className="text-[20px] font-black text-black leading-none">{value}</p>
                      <p className="text-[9px] font-black text-gray-400 mt-1">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {honorDocs.map(([item, state]) => (
                    <div key={item} className="bg-white rounded-[16px] border border-gray-100 p-4">
                      <FileText className="w-5 h-5 text-[#7FA300] mb-3" />
                      <p className="text-sm font-black text-gray-900">{item}</p>
                      <p className="text-[10px] font-bold text-gray-400 mt-1">{state}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-[18px] border border-gray-100 p-4">
                  <h3 className="text-sm font-black text-gray-900 mb-3">供货能力</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      ["SKU上限", "800"],
                      ["日发货", "1200单"],
                      ["售后时效", "24h"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-[12px] bg-gray-50 p-2">
                        <p className="text-[9px] font-black text-gray-400">{label}</p>
                        <p className="text-[13px] font-black text-gray-900 mt-1">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {reviewTab === "credit" && (
              <div className="space-y-3">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-[18px] p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-amber-700">AI企业信誉查询服务</p>
                      <h2 className="text-[17px] font-black text-gray-900 mt-0.5">
                        {creditUnlocked ? "企业完整档案" : "基础查询"}
                      </h2>
                    </div>
                    <div className="text-right">
                      <p className="text-[22px] leading-none font-black text-blue-600">{creditUnlocked ? "92" : "¥199"}</p>
                      <p className="text-[9px] font-bold text-gray-400 mt-1">{creditUnlocked ? "信用分" : "PC端同步"}</p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {creditRows.map(([label, value]) => (
                      <div key={label} className="rounded-[10px] bg-white/75 border border-amber-100 px-2.5 py-2">
                        <p className="text-[9px] font-black text-blue-700">{label}</p>
                        <p className="mt-1 text-[11px] font-black text-gray-900 truncate">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-[14px] bg-white/75 border border-amber-100 p-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-black text-gray-900">
                        {creditUnlocked ? "会员已开通，深度信息已展示" : "开通会员解锁深度尽调"}
                      </p>
                      <p className="text-[9px] font-bold text-gray-500 mt-0.5 truncate">
                        {creditUnlocked ? "工商、风险、股权、履约与AI建议已在本页展开" : "风险诉讼、股权穿透、历史处罚、经营异常快速获取"}
                      </p>
                    </div>
                    {creditUnlocked ? (
                      <span className="h-8 px-3 rounded-[10px] bg-black text-[#CCFF00] text-[10px] font-black shrink-0 flex items-center justify-center">
                        已解锁
                      </span>
                    ) : (
                      <button
                        onClick={() => setShowCreditMembership(true)}
                        className="h-8 px-3 rounded-[10px] bg-black text-[#CCFF00] text-[10px] font-black shrink-0"
                      >
                        开通会员
                      </button>
                    )}
                  </div>
                </div>

                {!creditUnlocked && (
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ["风险诉讼", "会员解锁"],
                      ["经营异常", "会员解锁"],
                      ["股权穿透", "会员解锁"],
                      ["AI尽调报告", "会员解锁"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-[16px] bg-white border border-gray-100 p-3 relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]" />
                        <div className="relative z-10">
                          <p className="text-[12px] font-black text-gray-900">{label}</p>
                          <p className="text-[9px] font-bold text-gray-400 mt-1">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {creditUnlocked && (
                  <>
                    <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-[9px] font-black text-gray-400">COMPANY PROFILE</p>
                          <h3 className="text-[15px] font-black text-gray-900">企业工商完整信息</h3>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-black text-[#CCFF00] text-[10px] font-black">会员可见</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {enterpriseProfileRows.map(([label, value]) => (
                          <div key={label} className={value.length > 18 ? "col-span-2" : ""}>
                            <p className="text-[9px] font-black text-gray-400 mb-1">{label}</p>
                            <p className="min-h-8 rounded-[10px] bg-gray-50 border border-gray-100 px-2.5 py-2 text-[11px] font-black text-gray-900 leading-snug break-words">
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        ["联系人", supplier.contact],
                        ["联系电话", supplier.phone],
                        ["企业邮箱", supplier.email],
                        ["主营类目", supplier.category],
                        ["商品类型", supplier.productType],
                        ["供货形式", supplier.purchaseType],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[15px] bg-white border border-gray-100 p-3">
                          <p className="text-[9px] font-black text-gray-400">{label}</p>
                          <p className="text-[12px] font-black text-gray-900 mt-1 break-words">{value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                      <h3 className="text-[15px] font-black text-gray-900 mb-3">风险与履约信息</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {enterpriseRiskRows.map(([label, value]) => (
                          <div key={label} className={value.length > 16 ? "col-span-2 rounded-[13px] bg-gray-50 border border-gray-100 p-3" : "rounded-[13px] bg-gray-50 border border-gray-100 p-3"}>
                            <p className="text-[10px] font-black text-gray-900">{label}</p>
                            <p className="text-[10px] font-bold text-gray-500 mt-1 leading-relaxed">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                      <h3 className="text-[15px] font-black text-gray-900 mb-3">股权穿透与关联关系</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {equityRows.map(([label, value]) => (
                          <div key={label} className="rounded-[13px] bg-gray-50 border border-gray-100 p-3">
                            <p className="text-[10px] font-black text-gray-900">{label}</p>
                            <p className="text-[10px] font-bold text-gray-500 mt-1 leading-relaxed">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <div className="bg-white rounded-[18px] border border-gray-100 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[10px] font-black text-gray-400">企业信誉档案</p>
                      <h3 className="text-[17px] font-black text-gray-900">信用评分 92</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-[#CCFF00] flex items-center justify-center text-black font-black">92</div>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden mb-3">
                    <div className="h-full w-[92%] rounded-full bg-[#CCFF00]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {creditRows.map(([label, value]) => (
                      <div key={label} className="rounded-[12px] bg-gray-50 p-2.5">
                        <p className="text-[9px] text-gray-400 font-black mb-0.5">{label}</p>
                        <p className="text-[12px] text-gray-900 font-black break-words">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-black rounded-[18px] p-4 text-white overflow-hidden relative">
                  <div className="absolute right-0 bottom-0 w-24 h-24 rounded-full bg-[#CCFF00]/15 blur-3xl" />
                  <h3 className="relative z-10 text-sm font-black text-[#CCFF00] flex items-center gap-1.5 mb-3">
                    <Sparkles className="w-4 h-4" />
                    AI推荐决策
                  </h3>
                  <div className="relative z-10 space-y-2">
                    {[
                      ["建议准入", "资料完整度高，经营状态正常，可进入平台准入审核。"],
                      ["优势评估", `${supplier.category}货源稳定，适合先进入供品中心后再做运营选品。`],
                      ["风险评估", supplier.status === "blacklist" ? "存在黑名单记录，建议暂停准入并复核来源。" : "暂未发现明显工商风险，需继续核验品牌授权与售后能力。"],
                      ...(creditUnlocked ? [["会员尽调", "深度企业信息已解锁，可结合工商、风险、股权与履约信息作准入判断。"]] : []),
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-[12px] bg-white/6 border border-white/10 p-2.5">
                        <p className="text-[11px] font-black text-white">{label}</p>
                        <p className="text-[10px] font-bold text-gray-400 mt-1 leading-relaxed">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>

        <div className="absolute left-0 right-0 bottom-0 px-4 pt-3 pb-4 bg-white/85 backdrop-blur-xl border-t border-gray-100">
          {reviewCompleted && reviewResult ? (
            <div className="grid grid-cols-[1fr_104px] gap-2">
              <div className="min-w-0 rounded-[14px] bg-gray-50 border border-gray-100 px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className={`h-6 px-2.5 rounded-[8px] text-[11px] font-black flex items-center ${reviewResult.tone}`}>
                    {reviewResult.label}
                  </span>
                  <span className="text-[10px] font-bold text-gray-400 truncate">
                    {supplier.auditStage}终审
                  </span>
                </div>
                <p className="mt-1 text-[10px] font-bold text-gray-500 truncate">
                  {supplier.rejectReason || reviewResult.desc}
                </p>
              </div>
              <button
                onClick={() => setReviewSupplier(null)}
                className="h-full rounded-[14px] bg-black text-[#CCFF00] text-[12px] font-black"
              >
                返回列表
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => openDecisionSheet("reject")}
                className="h-10 rounded-[13px] bg-red-50 text-red-600 text-[12px] font-black flex items-center justify-center"
              >
                拒绝
              </button>
              <button
                onClick={() => openDecisionSheet("blacklist")}
                className="h-10 rounded-[13px] bg-black text-white text-[12px] font-black flex items-center justify-center"
              >
                黑名单
              </button>
              <button
                onClick={() => applyDecision("approve")}
                className="h-10 rounded-[13px] bg-[#CCFF00] text-black text-[12px] font-black flex items-center justify-center"
              >
                通过审核
              </button>
            </div>
          )}
        </div>

        <AnimatePresence>
          {decision && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[40] bg-black/35 flex items-end"
              onClick={() => setDecisionSheet(null)}
            >
              {(() => {
                const DecisionIcon = decision.icon;
                return (
                  <motion.div
                    initial={{ y: 180 }}
                    animate={{ y: 0 }}
                    exit={{ y: 180 }}
                    transition={{ type: "spring", stiffness: 280, damping: 32 }}
                    className="relative w-full rounded-t-[22px] bg-white p-4 pb-5 shadow-[0_-12px_36px_rgba(0,0,0,0.18)]"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gray-200" />
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border ${decision.accent}`}>
                        <DecisionIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[17px] font-black text-gray-950">{decision.title}</h3>
                        <p className="mt-1 truncate text-[10px] font-bold text-gray-500">{supplier.companyName}</p>
                      </div>
                      <button
                        onClick={() => setDecisionSheet(null)}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 space-y-3">
                      <label className="block">
                        <span className="text-[11px] font-black text-gray-700">
                          {decisionSheet === "blacklist" ? "黑名单原因" : "拒绝原因"}
                        </span>
                        <input
                          value={decisionReason}
                          onChange={(event) => setDecisionReason(event.target.value)}
                          className="mt-1 h-11 w-full rounded-[13px] border border-gray-200 bg-gray-50 px-3 text-[12px] font-bold text-gray-900 outline-none focus:border-[#CCFF00]"
                          placeholder={decisionSheet === "blacklist" ? "例如：虚假资质 / 履约风险" : "例如：资质不完整 / 授权不清晰"}
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-black text-gray-700">备注</span>
                        <textarea
                          value={decisionNote}
                          onChange={(event) => setDecisionNote(event.target.value)}
                          className="mt-1 h-20 w-full resize-none rounded-[13px] border border-gray-200 bg-gray-50 p-3 text-[12px] font-bold text-gray-900 outline-none focus:border-[#CCFF00]"
                          placeholder="可补充说明，方便后续复核和PC端同步查看"
                        />
                      </label>
                    </div>

                    <div className="mt-4 grid grid-cols-[1fr_1.2fr] gap-2">
                      <button
                        onClick={() => setDecisionSheet(null)}
                        className="h-10 rounded-[13px] bg-gray-100 text-[12px] font-black text-gray-600"
                      >
                        取消
                      </button>
                      <button
                        onClick={() => decisionSheet && applyDecision(decisionSheet)}
                        className={`h-10 rounded-[13px] text-[12px] font-black ${
                          decisionSheet === "blacklist" ? "bg-black text-[#CCFF00]" : "bg-red-50 text-red-600"
                        }`}
                      >
                        {decision.confirm}
                      </button>
                    </div>
                  </motion.div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCreditMembership && (
            <motion.div
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="absolute inset-0 z-[30] bg-[#F7F8FA] flex flex-col overflow-hidden"
            >
              {showCreditReport ? (
                <div className="flex-1 overflow-hidden px-4 pt-3 pb-20 space-y-3">
                  <div className="bg-black rounded-[20px] p-4 text-white relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 w-28 h-28 rounded-full bg-[#CCFF00]/15 blur-3xl" />
                    <p className="relative z-10 text-[9px] font-black text-[#CCFF00]">AI DUE DILIGENCE REPORT</p>
                    <h3 className="relative z-10 text-[18px] font-black mt-1">企业尽调报告已生成</h3>
                    <p className="relative z-10 text-[10px] font-bold text-gray-400 mt-1 truncate">{supplier.companyName}</p>
                    <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
                      {[
                        ["信用分", "92"],
                        ["风险项", supplier.status === "blacklist" ? "3" : "1"],
                        ["建议", supplier.status === "blacklist" ? "复核" : "准入"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[12px] bg-white/6 border border-white/10 p-2 text-center">
                          <p className="text-[9px] font-bold text-gray-500">{label}</p>
                          <p className="text-[16px] font-black text-white mt-1">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                    <h3 className="text-sm font-black text-gray-900 mb-2">风险摘要</h3>
                    <div className="space-y-2">
                      {[
                        ["司法风险", supplier.status === "blacklist" ? "存在历史异常，建议人工复核" : "未发现重大被执行记录"],
                        ["经营状态", "工商状态正常，经营年限满足平台准入门槛"],
                        ["履约能力", `${supplier.category}供货能力稳定，可先开放小批量合作`],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[13px] bg-gray-50 border border-gray-100 p-3">
                          <p className="text-[11px] font-black text-gray-900">{label}</p>
                          <p className="text-[10px] font-bold text-gray-500 mt-1 leading-relaxed">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#CCFF00] rounded-[18px] p-3">
                    <p className="text-[10px] font-black text-black/50">AI审核建议</p>
                    <p className="text-[15px] font-black text-black mt-1">建议准入，先进入供品中心观察首批供货与售后表现。</p>
                  </div>
                </div>
              ) : creditMembershipSuccess ? (
                <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-24 space-y-3">
                  <div className="bg-black rounded-[20px] p-4 text-white relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-[#CCFF00]/20 blur-3xl" />
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] font-black text-[#CCFF00]">MEMBERSHIP ACTIVE</p>
                        <h3 className="text-[20px] font-black mt-1">企业完整档案已解锁</h3>
                        <p className="text-[10px] font-bold text-gray-400 mt-1 truncate">{supplier.companyName}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-[#CCFF00] text-black flex items-center justify-center shrink-0">
                        <CheckCircle className="w-7 h-7" />
                      </div>
                    </div>
                    <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
                      {[
                        ["会员方案", creditMembershipPlan === "single" ? "单次深查" : "月度会员"],
                        ["基础档案", "已展示"],
                        ["深度报告", "可生成"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[12px] bg-white/6 border border-white/10 p-2">
                          <p className="text-[8px] font-bold text-gray-500">{label}</p>
                          <p className="text-[11px] font-black text-white mt-1 truncate">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-[9px] font-black text-gray-400">COMPANY PROFILE</p>
                        <h3 className="text-[15px] font-black text-gray-900">企业工商完整信息</h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-black text-[#CCFF00] text-[10px] font-black">已解锁</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {enterpriseProfileRows.map(([label, value]) => (
                        <div key={label} className={value.length > 18 ? "col-span-2" : ""}>
                          <p className="text-[9px] font-black text-gray-400 mb-1">{label}</p>
                          <p className="min-h-8 rounded-[10px] bg-gray-50 border border-gray-100 px-2.5 py-2 text-[11px] font-black text-gray-900 leading-snug break-words">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ["联系人", supplier.contact],
                      ["联系电话", supplier.phone],
                      ["企业邮箱", supplier.email],
                      ["主营类目", supplier.category],
                      ["商品类型", supplier.productType],
                      ["供货形式", supplier.purchaseType],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-[15px] bg-white border border-gray-100 p-3">
                        <p className="text-[9px] font-black text-gray-400">{label}</p>
                        <p className="text-[12px] font-black text-gray-900 mt-1 break-words">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                    <h3 className="text-[15px] font-black text-gray-900 mb-3">风险与履约信息</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {enterpriseRiskRows.map(([label, value]) => (
                        <div key={label} className={value.length > 16 ? "col-span-2 rounded-[13px] bg-gray-50 border border-gray-100 p-3" : "rounded-[13px] bg-gray-50 border border-gray-100 p-3"}>
                          <p className="text-[10px] font-black text-gray-900">{label}</p>
                          <p className="text-[10px] font-bold text-gray-500 mt-1 leading-relaxed">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                    <h3 className="text-[15px] font-black text-gray-900 mb-3">股权穿透与关联关系</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {equityRows.map(([label, value]) => (
                        <div key={label} className="rounded-[13px] bg-gray-50 border border-gray-100 p-3">
                          <p className="text-[10px] font-black text-gray-900">{label}</p>
                          <p className="text-[10px] font-bold text-gray-500 mt-1 leading-relaxed">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-[9px] font-black text-gray-400">REPORT PIPELINE</p>
                        <h3 className="text-[15px] font-black text-gray-900">深度尽调生成进度</h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#CCFF00] text-black text-[10px] font-black">3/4</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        ["基础工商信息", "已完成", "bg-[#CCFF00] text-black"],
                        ["司法与经营风险", "已完成", "bg-[#CCFF00] text-black"],
                        ["股权穿透关系", "分析中", "bg-black text-[#CCFF00]"],
                        ["AI准入建议", "待生成", "bg-gray-100 text-gray-500"],
                      ].map(([label, state, tone], index) => (
                        <div key={label} className="flex items-center gap-2.5 rounded-[13px] bg-gray-50 border border-gray-100 px-3 py-2">
                          <span className={`w-6 h-6 rounded-full ${tone} text-[10px] font-black flex items-center justify-center`}>{index + 1}</span>
                          <span className="text-[12px] font-black text-gray-900 min-w-0 flex-1 truncate">{label}</span>
                          <span className="text-[9px] font-black text-gray-400 shrink-0">{state}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[18px] bg-[#CCFF00] p-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-black text-black/55">下一步</p>
                      <p className="text-[14px] font-black text-black truncate">查看AI报告或返回企业信誉详情</p>
                    </div>
                    <Sparkles className="w-6 h-6 text-black shrink-0" />
                  </div>
                </div>
              ) : (
                <div className="flex-1 overflow-hidden px-4 pt-3 pb-20 space-y-3">
                  <div className="rounded-[18px] bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] font-black text-amber-700">CURRENT SUPPLIER</p>
                        <h3 className="text-[16px] font-black text-gray-900 mt-1 leading-tight truncate">{supplier.companyName}</h3>
                        <p className="text-[10px] font-bold text-gray-500 mt-1 truncate">{supplier.id} · {supplier.category}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[24px] leading-none font-black text-blue-600">{creditMembershipPlan === "single" ? "¥199" : "¥599"}</p>
                        <p className="text-[9px] font-bold text-gray-400 mt-1">{creditMembershipPlan === "single" ? "单次深查" : "月度会员"}</p>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[
                        ["基础信息", "已展示"],
                        ["深度风险", "会员解锁"],
                        ["AI报告", "即时生成"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[11px] bg-white/75 border border-amber-100 p-2">
                          <p className="text-[9px] font-black text-gray-400">{label}</p>
                          <p className="text-[11px] font-black text-gray-900 mt-1 truncate">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-[18px] border border-gray-100 p-3">
                    <h3 className="text-sm font-black text-gray-900 mb-2">会员可解锁能力</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        ["风险诉讼", "被执行、开庭、裁判文书"],
                        ["经营异常", "行政处罚、异常名录"],
                        ["股权穿透", "股东结构、关联企业"],
                        ["履约风控", "资质风险、合作建议"],
                        ["历史处罚", "工商处罚与监管记录"],
                        ["AI尽调报告", "准入建议与风险摘要"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-[13px] bg-gray-50 border border-gray-100 p-2.5">
                          <CheckCircle className="w-3.5 h-3.5 text-[#7FA300] mb-1.5" />
                          <p className="text-[11px] font-black text-gray-900">{label}</p>
                          <p className="text-[8px] font-bold text-gray-400 mt-1 leading-tight">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-black rounded-[18px] p-3 text-white relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 w-24 h-24 rounded-full bg-[#CCFF00]/15 blur-3xl" />
                    <div className="relative z-10 flex items-center justify-between mb-2">
                      <div>
                        <p className="text-[9px] font-black text-[#CCFF00]">RECOMMENDED</p>
                        <h3 className="text-[15px] font-black mt-1">供应商审核会员包</h3>
                      </div>
                      <span className="px-2 py-1 rounded-full bg-[#CCFF00] text-black text-[10px] font-black">推荐</span>
                    </div>
                    <div className="relative z-10 grid grid-cols-2 gap-2">
                      {[
                        ["单次深查", "¥199/次", "适合当前审核"],
                        ["月度会员", "¥599/月", "适合批量审核"],
                      ].map(([label, value, desc], index) => (
                        <button
                          key={label}
                          onClick={() => setCreditMembershipPlan(index === 0 ? "single" : "monthly")}
                          className={`rounded-[14px] border p-3 text-left ${
                            (index === 0 && creditMembershipPlan === "single") || (index === 1 && creditMembershipPlan === "monthly")
                              ? "bg-[#CCFF00] border-[#CCFF00] text-black"
                              : "bg-white/6 border-white/10 text-white"
                          }`}
                        >
                          <p className="text-[11px] font-black">{label}</p>
                          <p className="text-[16px] font-black mt-1">{value}</p>
                          <p className={`text-[9px] font-bold mt-1 ${
                            (index === 0 && creditMembershipPlan === "single") || (index === 1 && creditMembershipPlan === "monthly")
                              ? "text-black/55"
                              : "text-gray-500"
                          }`}>{desc}</p>
                        </button>
                      ))}
                    </div>
                    <div className="relative z-10 mt-2 grid grid-cols-3 gap-1.5">
                      {["支付开通", "拉取数据", "生成报告"].map((item, index) => (
                        <div key={item} className="rounded-[9px] bg-white/6 border border-white/10 px-2 py-1.5 text-center">
                          <p className="text-[8px] font-black text-[#CCFF00]">0{index + 1}</p>
                          <p className="text-[9px] font-bold text-gray-300 mt-0.5">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="absolute left-0 right-0 bottom-0 px-4 pt-3 pb-4 bg-white/90 backdrop-blur-xl border-t border-gray-100">
                <div className="grid grid-cols-[1fr_1.2fr] gap-2">
                  <button
                    onClick={() => {
                      if (showCreditReport) {
                        setShowCreditReport(false);
                      }
                      if (creditMembershipSuccess) {
                        setCreditMembershipSuccess(false);
                      }
                      setShowCreditMembership(false);
                    }}
                    className="h-10 rounded-[13px] bg-gray-100 text-gray-600 text-[12px] font-black"
                  >
                    {showCreditReport ? "返回企业信誉" : creditMembershipSuccess ? "返回企业信誉" : "暂不开通"}
                  </button>
                  <button
                    onClick={() => {
                      if (showCreditReport) {
                        setShowCreditMembership(false);
                        setShowCreditReport(false);
                        setCreditMembershipSuccess(false);
                        setCreditUnlocked(true);
                        setReviewTab("credit");
                        return;
                      }
                      if (creditMembershipSuccess) {
                        setShowCreditMembership(false);
                        setCreditMembershipSuccess(false);
                        setCreditUnlocked(true);
                        setReviewTab("credit");
                        return;
                      }
                      setCreditUnlocked(true);
                      setShowCreditMembership(false);
                      setReviewTab("credit");
                    }}
                    className="h-10 rounded-[13px] bg-[#CCFF00] text-black text-[12px] font-black"
                  >
                    {showCreditReport ? "返回企业信誉" : creditMembershipSuccess ? "查看企业详情" : `立即开通 ${creditMembershipPlan === "single" ? "¥199" : "¥599"}`}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const renderSupplierSheetContent = () => {
    if (!supplierSheet) return null;

    const { supplier, type } = supplierSheet;
    const relationNodes = getRelationNodes(supplier);
    const auditNodes = getAuditNodes(supplier);
    const auditTone = getSupplierAuditTone(supplier);
    const titleMap: Record<SupplierSheetType, { title: string; subtitle: string }> = {
      detail: { title: "供应商详情", subtitle: "PC端供应商资料、供品、关系链与审核同步" },
      wechat: { title: "微信添加", subtitle: "AI监测微信状态与添加记录" },
      corpWechat: { title: "企业微信添加", subtitle: "企微账号分配与跟进记录" },
      group: { title: "供应商服务群", subtitle: "入群二维码、群成员与群链接" },
      audit: { title: "供应商审核", subtitle: "资料、关系链、风控与终审处理" },
      relation: { title: "推荐关系链", subtitle: "推荐人、申请人、合作客服链路" },
      progress: { title: "审核进度", subtitle: "申请、推荐人、资质、公司节点" },
    };
    const meta = titleMap[type];
    const isWechat = type === "wechat" || type === "corpWechat";

    return (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/45 z-[80]"
          onClick={() => setSupplierSheet(null)}
        />
        <motion.div
          initial={{ y: 420 }}
          animate={{ y: 0 }}
          exit={{ y: 420 }}
          className="fixed left-3 right-3 bottom-3 bg-white rounded-[22px] z-[90] shadow-2xl overflow-hidden max-h-[78vh] flex flex-col"
        >
          <div className="bg-black p-4 text-white relative overflow-hidden shrink-0">
            <div className="absolute right-0 bottom-0 w-28 h-28 bg-[#CCFF00] rounded-full blur-3xl opacity-20" />
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[9px] text-[#CCFF00] font-black tracking-wider">SUPPLIER OPS</p>
                <h3 className="text-lg font-black mt-1">{meta.title}</h3>
                <p className="text-xs text-gray-400 mt-1 truncate">{meta.subtitle}</p>
              </div>
              <button onClick={() => setSupplierSheet(null)} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
            <div className="relative z-10 mt-3 flex items-center gap-2">
              <img src={supplier.wechatAvatar} alt={supplier.wechatName} className="w-9 h-9 rounded-full object-cover border-2 border-white/20" />
              <div className="min-w-0">
                <div className="text-sm font-black truncate">{supplier.companyName}</div>
                <div className="text-[10px] text-gray-400 truncate">{supplier.id} · {supplier.contact}</div>
              </div>
            </div>
          </div>

          <div className="p-3 overflow-y-auto no-scrollbar space-y-3">
            {type === "detail" && (
              <>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { label: "上传", value: supplier.uploadCount },
                    { label: "供品", value: supplier.supplyCount },
                    { label: "上架", value: supplier.listedCount },
                    { label: "在售", value: supplier.onSaleCount },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 border border-gray-100 rounded-[13px] p-2 text-center">
                      <p className="text-[9px] text-gray-400 font-black">{item.label}</p>
                      <p className="text-sm text-black font-black mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-gray-100 rounded-[18px] p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-black text-black">基础资料</h4>
                    {renderStatusBadge(supplier.status)}
                  </div>
                  {[
                    ["供应商编号", supplier.id],
                    ["公司名称", supplier.companyName],
                    ["联系人", supplier.contact],
                    ["手机号", supplier.phone],
                    ["邮箱", supplier.email],
                    ["地址", supplier.address],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-start gap-2 text-xs">
                      <span className="w-16 text-gray-400 font-black shrink-0">{label}</span>
                      <span className="text-gray-900 font-bold flex-1 min-w-0 break-words">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "产品类型", value: supplier.productType },
                    { label: "主营类目", value: supplier.category },
                    { label: "供货形式", value: supplier.purchaseType },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 border border-gray-100 rounded-[14px] p-3">
                      <p className="text-[9px] text-gray-400 font-black">{item.label}</p>
                      <p className="text-xs text-black font-black mt-1 truncate">{item.value}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setSupplierSheet({ type: "wechat", supplier })}
                  className="w-full bg-emerald-50 border border-emerald-100 rounded-[16px] p-3 flex items-center gap-3 text-left"
                >
                  <img src={supplier.wechatAvatar} alt={supplier.wechatName} className="w-11 h-11 rounded-full object-cover border-2 border-white" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-black text-gray-900 truncate">微信信息 · {supplier.wechatName}</div>
                    <div className="text-xs font-bold text-emerald-700 truncate">{supplier.wechatId}</div>
                    <div className="text-[10px] text-gray-500 mt-0.5">点击查看微信/企微添加状态</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </button>

                <button
                  onClick={() => setSupplierSheet({ type: "relation", supplier })}
                  className="w-full bg-purple-50 border border-purple-100 rounded-[16px] p-3 text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-black text-black">推荐关系链</h4>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {relationNodes.map((node) => (
                      <div key={node.label} className="flex items-center gap-1.5 min-w-[120px]">
                        <img src={node.avatar} alt={node.name} className="w-8 h-8 rounded-full object-cover border-2 border-white" />
                        <div className="min-w-0">
                          <div className={`text-[11px] font-black truncate ${node.tone}`}>{node.label} {node.name}</div>
                          <div className="text-[9px] text-gray-500 font-bold truncate">{node.id}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </button>

                <button
                  onClick={() => setSupplierSheet({ type: "progress", supplier })}
                  className="w-full bg-lime-50 border border-lime-200 rounded-[16px] p-3 text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-black text-black">审核进度</h4>
                    <ChevronRight className="w-4 h-4 text-lime-500" />
                  </div>
                  <div className="space-y-1.5">
                    {auditNodes.slice(0, 3).map((node) => (
                      <div key={node.label} className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black ${node.status === supplier.auditStatus ? auditTone : "bg-white text-lime-800"}`}>{node.status}</span>
                        <span className="text-[11px] font-black text-blue-600 truncate flex-1">{node.label} {node.name}</span>
                        <span className="text-[9px] font-bold text-gray-400">{node.date}</span>
                      </div>
                    ))}
                  </div>
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setSupplierSheet({ type: "group", supplier })}
                    className="h-10 rounded-[12px] bg-purple-100 text-purple-700 text-xs font-black"
                  >
                    服务群
                  </button>
                  <button
                    onClick={() => setSupplierSheet({ type: "audit", supplier })}
                    className="h-10 rounded-[12px] bg-[#CCFF00] text-black text-xs font-black"
                  >
                    审核资料
                  </button>
                  <button
                    onClick={() => onNavigate?.("supply_center")}
                    className="h-10 rounded-[12px] bg-black text-[#CCFF00] text-xs font-black"
                  >
                    查看供品
                  </button>
                </div>
              </>
            )}

            {isWechat && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-gray-50 rounded-[14px] p-3 border border-gray-100">
                    <p className="text-[9px] font-black text-gray-400">添加方式</p>
                    <p className="text-sm font-black text-black mt-1">{type === "wechat" ? "个人微信" : "企业微信"}</p>
                  </div>
                  <div className="bg-gray-50 rounded-[14px] p-3 border border-gray-100">
                    <p className="text-[9px] font-black text-gray-400">AI监测状态</p>
                    <p className="text-sm font-black text-emerald-600 mt-1">{supplier.status === "pending" ? "待添加" : "已通过"}</p>
                  </div>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded-[16px] p-3 flex items-center gap-3">
                  <img src={supplier.wechatAvatar} alt={supplier.wechatName} className="w-12 h-12 rounded-full object-cover border-2 border-white" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-black text-gray-900 truncate">{supplier.wechatName}</div>
                    <div className="text-xs font-bold text-emerald-700 truncate">{supplier.wechatId}</div>
                    <div className="text-[10px] text-gray-500 mt-0.5">备注：{supplier.contact} / {supplier.phone}</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["未添加", "已邀请", supplier.status === "rejected" ? "已拒绝" : "待通过"].map((item, idx) => (
                    <div key={item} className={`h-9 rounded-[12px] flex items-center justify-center text-[10px] font-black border ${
                      idx === 1 ? "bg-[#CCFF00] border-[#CCFF00] text-black" : "bg-white border-gray-100 text-gray-500"
                    }`}>
                      {item}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setSupplierSheet(null);
                    setContactFlow({ type, supplier, done: false });
                  }}
                  className="w-full h-11 rounded-[14px] bg-black text-[#CCFF00] text-sm font-black"
                >
                  {type === "wechat" ? "发起微信添加" : "发起企微添加"}
                </button>
              </>
            )}

            {type === "group" && (
              <>
                <div className="bg-gray-50 border border-gray-100 rounded-[18px] p-4 flex items-center gap-3">
                  <div className="w-20 h-20 rounded-[14px] bg-white border border-gray-200 flex items-center justify-center shrink-0">
                    <QrCode className="w-14 h-14 text-black" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-base font-black text-gray-900 truncate">{supplier.shortName}交流群</div>
                    <div className="text-xs text-gray-500 font-bold mt-1">群主：平台供应商运营</div>
                    <div className="text-xs text-gray-500 font-bold">成员：推荐人、申请人、审核客服</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "群成员", value: "4人" },
                    { label: "待办", value: supplier.status === "pending" ? "审核" : "跟进" },
                    { label: "同步", value: "PC端" },
                  ].map((item) => (
                    <div key={item.label} className="bg-white border border-gray-100 rounded-[14px] p-3">
                      <p className="text-[9px] text-gray-400 font-black">{item.label}</p>
                      <p className="text-sm text-black font-black mt-1">{item.value}</p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setSupplierSheet(null);
                    setGroupFlow({ supplier, done: false });
                  }}
                  className="w-full h-11 rounded-[14px] bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-black"
                >
                  进入供应商服务群
                </button>
              </>
            )}

            {type === "audit" && (
              <>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "资料", value: "完整" },
                    { label: "供品", value: supplier.uploadCount },
                    { label: "风控", value: supplier.status === "blacklist" ? "异常" : "正常" },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 border border-gray-100 rounded-[14px] p-3">
                      <p className="text-[9px] text-gray-400 font-black">{item.label}</p>
                      <p className="text-sm font-black text-black mt-1">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-lime-50 border border-lime-200 rounded-[16px] p-3 space-y-2">
                  {auditNodes.map((node) => (
                    <div key={node.label} className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-[9px] font-black ${node.status === supplier.auditStatus ? auditTone : "bg-white text-lime-800"}`}>{node.status}</span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black text-gray-900 truncate">{node.label} · {node.name}</div>
                        <div className="text-[9px] text-gray-500 font-bold truncate">{node.desc}</div>
                      </div>
                      <span className="text-[9px] font-bold text-gray-400">{node.date}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => openDecisionFromSheet("approve", supplier)}
                    className="h-10 rounded-[12px] bg-[#CCFF00] text-black text-xs font-black"
                  >
                    审核通过
                  </button>
                  <button
                    onClick={() => openDecisionFromSheet("reject", supplier)}
                    className="h-10 rounded-[12px] bg-amber-100 text-amber-700 text-xs font-black"
                  >
                    退回补充
                  </button>
                  <button
                    onClick={() => openDecisionFromSheet("blacklist", supplier)}
                    className="h-10 rounded-[12px] bg-black text-[#CCFF00] text-xs font-black"
                  >
                    加入黑名单
                  </button>
                </div>
              </>
            )}

            {type === "relation" && (
              <div className="space-y-2">
                {relationNodes.map((node, index) => (
                  <div key={node.label} className="bg-purple-50 border border-purple-100 rounded-[16px] p-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white text-purple-700 text-[10px] font-black flex items-center justify-center shrink-0">{index + 1}</span>
                    <img src={node.avatar} alt={node.name} className="w-10 h-10 rounded-full object-cover border-2 border-white" />
                    <div className="min-w-0 flex-1">
                      <div className={`text-sm font-black truncate ${node.tone}`}>{node.label} {node.name}</div>
                      <div className="text-[10px] text-gray-500 font-bold truncate">{node.id}</div>
                      <div className="text-[9px] text-gray-400 font-bold truncate">{node.desc}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                  </div>
                ))}
              </div>
            )}

            {type === "progress" && (
              <div className="space-y-2">
                {auditNodes.map((node, index) => (
                  <div key={node.label} className="bg-lime-50 border border-lime-200 rounded-[16px] p-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white text-lime-800 text-[10px] font-black flex items-center justify-center shrink-0">{index + 1}</span>
                    <span className={`px-2 py-1 rounded-full text-[9px] font-black shrink-0 ${node.status === supplier.auditStatus ? auditTone : "bg-white text-lime-800"}`}>{node.status}</span>
                    <img src={node.avatar} alt={node.name} className="w-9 h-9 rounded-full object-cover border-2 border-white" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-black text-blue-600 truncate">{node.label} {node.name}</div>
                      <div className="text-[9px] text-gray-500 font-bold truncate">{node.desc}</div>
                    </div>
                    <span className="text-[9px] font-bold text-gray-400">{node.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </>
    );
  };

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col relative">
      <div className="bg-[#CCFF00] rounded-b-[24px] shadow-sm relative overflow-visible shrink-0 z-30 p-3">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />

        <div className="relative z-10">
          <div className="bg-black/10 p-1.5 rounded-[13px] flex items-center gap-1">
            <div className="flex-1 min-w-[106px] bg-white rounded-[8px] h-7 flex items-center shadow-sm px-2.5 py-0">
              <Sparkles className="w-2.5 h-2.5 text-gray-400 mr-1 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索供应商/联系人..."
                className="flex-1 text-[9px] bg-transparent border-none outline-none placeholder:text-gray-400 text-black"
              />
            </div>
            {renderToolButton("筛选", Filter, activeFilterCount > 0, () => {
              setShowFilter((prev) => !prev);
              setShowSort(false);
            }, activeFilterCount)}
            {renderToolButton("排序", ArrowUpDown, sortType !== "latest", () => {
              setShowSort((prev) => !prev);
              setShowFilter(false);
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-3 pt-2 pb-20">
        <motion.div
          key={status}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="space-y-1.5"
        >
          <div className="overflow-x-auto scrollbar-hide -mx-1 px-1">
            <div className="flex gap-1.5 min-w-max">
              {statusTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatus(tab.id)}
                  className={`h-7 shrink-0 rounded-[11px] border px-3 text-[10px] font-semibold whitespace-nowrap transition-all flex items-center justify-center ${
                    status === tab.id
                      ? "bg-black text-[#CCFF00] border-black shadow-[0_4px_10px_rgba(0,0,0,0.14)]"
                      : "bg-white text-gray-700 border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:text-black"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="sticky top-0 z-10 bg-[#F5F7F9] flex items-center justify-between px-1 py-0">
            <div className="text-[10px] font-medium text-gray-600">
              {statusLabel[status]} ({filteredSuppliers.length})
              {totalPages > 1 && (
                <span className="ml-2 text-gray-400">第{currentPage}/{totalPages}页</span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <select
                value={itemsPerPage}
                onChange={(event) => {
                  setItemsPerPage(Number(event.target.value));
                  setCurrentPage(1);
                }}
                className="h-5 px-1.5 pr-5 rounded text-[9px] font-bold bg-white text-black border border-gray-200 hover:border-black shadow-sm appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath fill='%23666' d='M5 6L3 4h4z'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 2px center",
                  backgroundSize: "10px",
                }}
              >
                <option value={5}>5条</option>
                <option value={10}>10条</option>
                <option value={20}>20条</option>
                <option value={50}>50条</option>
              </select>
              <div className="w-px h-4 bg-gray-300 mx-0.5" />
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className={`w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center ${
                  currentPage === 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white text-black border border-gray-200 hover:border-black shadow-sm"
                }`}
              >
                ←
              </button>
              <div className="flex items-center gap-0.5">
                <input
                  type="number"
                  min={1}
                  max={totalPages}
                  value={currentPage}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    if (value >= 1 && value <= totalPages) {
                      setCurrentPage(value);
                    }
                  }}
                  className="w-6 h-4 px-0.5 rounded text-[9px] font-bold text-center bg-white text-black border-[0.5px] border-black shadow-md"
                />
                <span className="text-[8px] text-gray-500">/ {totalPages}</span>
              </div>
              <button
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className={`w-5 h-5 rounded text-[10px] font-bold transition-all flex items-center justify-center ${
                  currentPage === totalPages
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white text-black border border-gray-200 hover:border-black shadow-sm"
                }`}
              >
                →
              </button>
              <div className="w-px h-4 bg-gray-300 mx-0.5" />
              <button className="h-6 px-1.5 rounded-[8px] text-[8px] font-black transition-all flex items-center gap-0.5 bg-white text-black shadow-sm border border-black">
                ▦ 卡片
              </button>
            </div>
          </div>
          <AnimatePresence mode="popLayout">
            {paginatedSuppliers.map((supplier, index) => renderSupplierCard(supplier, (currentPage - 1) * itemsPerPage + index))}
          </AnimatePresence>
        </motion.div>
      </div>

      <button
        onClick={() => setShowInvitePanel(true)}
        className="fixed right-5 bottom-6 z-40 h-12 px-4 rounded-full bg-black text-[#CCFF00] shadow-2xl flex items-center gap-2 text-sm font-black border border-[#CCFF00]/30"
      >
        <Plus className="w-4 h-4" />
        邀请供应商
      </button>

      <AnimatePresence>
        {showFilter && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[70]"
              onClick={() => setShowFilter(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="absolute right-3 top-[58px] z-[90] w-[178px] rounded-[14px] bg-white border border-gray-100 shadow-[0_12px_32px_rgba(0,0,0,0.16)] overflow-hidden"
            >
              <div className="px-3 py-2 text-[10px] font-black text-gray-500 border-b border-gray-100">供应商状态</div>
              <div className="p-1.5 space-y-1">
                {statusTabs.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setStatus(item.id);
                      setShowFilter(false);
                    }}
                    className={`w-full h-8 rounded-[9px] px-2.5 text-[10px] font-semibold flex items-center justify-between transition-all ${
                      status === item.id
                        ? "bg-black text-[#CCFF00]"
                        : "bg-gray-50 text-gray-800 hover:bg-gray-100"
                    }`}
                  >
                    <span>{item.label}</span>
                    {status === item.id && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}

        {showSort && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[70]"
              onClick={() => setShowSort(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="absolute right-3 top-[58px] z-[90] w-[190px] rounded-[14px] bg-white border border-gray-100 shadow-[0_12px_32px_rgba(0,0,0,0.16)] overflow-hidden"
            >
              <div className="px-3 py-2 text-[10px] font-black text-gray-500 border-b border-gray-100">排序方式</div>
              <div className="p-1.5 space-y-1">
                {[
                  { id: "latest" as const, title: "提交时间", desc: "最新优先" },
                  { id: "productCount" as const, title: "商品规模", desc: "供品量高优先" },
                  { id: "riskFirst" as const, title: "风险优先", desc: "待处理优先" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSortType(item.id);
                      setShowSort(false);
                    }}
                    className={`w-full h-9 rounded-[9px] px-2.5 text-left flex items-center justify-between transition-all ${
                      sortType === item.id
                        ? "bg-black text-[#CCFF00]"
                        : "bg-gray-50 text-gray-800 hover:bg-gray-100"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold">{item.title}</span>
                      <span className={`block text-[8px] font-medium ${sortType === item.id ? "text-[#CCFF00]/75" : "text-gray-400"}`}>{item.desc}</span>
                    </span>
                    {sortType === item.id && <Check className="w-3 h-3 shrink-0" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}

        {showInvitePanel && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/45 z-[80]"
              onClick={closeInvitePanel}
            />
            <motion.div
              initial={{ y: 360 }}
              animate={{ y: 0 }}
              exit={{ y: 360 }}
              className="fixed left-3 right-3 bottom-3 bg-white rounded-[22px] z-[90] shadow-2xl overflow-hidden max-h-[88vh] overflow-y-auto no-scrollbar"
            >
              <div className="bg-black p-4 text-white relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-[#CCFF00] rounded-full blur-3xl opacity-20" />
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[9px] text-[#CCFF00] font-black tracking-wider">INVITE LINK</p>
                    <h3 className="text-lg font-black mt-1">邀请供应商入驻</h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">生成专属链接，供应商注册后自动绑定推荐关系，并进入审核流程。</p>
                  </div>
                  <button onClick={closeInvitePanel} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div className="relative z-10 mt-4 bg-white/10 border border-white/10 rounded-xl p-3 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-gray-200 truncate">https://opc.ai/supplier/invite/SP-2026</span>
                  <Copy className="w-4 h-4 text-[#CCFF00] shrink-0" />
                </div>
              </div>

              <div className="p-3 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <div>
                      <div className="text-[12px] font-black text-black">邀请海报预览</div>
                      <div className="text-[9px] font-bold text-gray-400">横向滑动选择一张海报</div>
                    </div>
                    <span className="text-[8px] font-black text-[#7FB000]">3张可选</span>
                  </div>
                  <div className="rounded-[14px] border border-gray-100 bg-[#F7F8FA] p-2 flex items-center gap-2">
                    <input
                      value={posterPrompt}
                      onChange={(event) => setPosterPrompt(event.target.value)}
                      placeholder="输入AI生成指令，如：突出源头工厂、长期供货、品牌授权..."
                      className="min-w-0 flex-1 bg-transparent px-1 text-[11px] font-bold text-gray-900 placeholder:text-gray-400 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => showInviteFeedback(posterPrompt.trim() ? "AI海报指令已生成预览" : "请先输入海报生成指令")}
                      className="h-8 rounded-[11px] bg-black px-3 text-[11px] font-black text-[#CCFF00] shrink-0"
                    >
                      AI生成
                    </button>
                  </div>
                  <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory scroll-px-1">
                    {invitePosterOptions.map((poster) => (
                      <button
                        key={poster.id}
                        type="button"
                        onClick={() => setSelectedPosterId(poster.id)}
                        className={`w-[258px] h-[360px] shrink-0 snap-center rounded-[22px] p-4 text-left relative overflow-hidden bg-gradient-to-br ${poster.tone} border ${
                          selectedPosterId === poster.id ? "border-[#CCFF00] shadow-[0_0_0_3px_rgba(204,255,0,0.25)]" : "border-black/10"
                        }`}
                      >
                        <div className="absolute right-[-34px] top-16 w-36 h-36 rounded-full bg-[#CCFF00]/25 blur-2xl" />
                        <div className="absolute left-[-24px] bottom-[-24px] w-28 h-28 rounded-full bg-white/10 blur-xl" />
                        <div className="relative z-10 h-full flex flex-col">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="block text-[9px] font-black text-[#CCFF00] tracking-wider">超级生态小程序</span>
                              <span className="block text-[8px] font-bold text-white/45 tracking-widest">OPC MINI PROGRAM</span>
                            </div>
                            <span className="px-2 py-1 rounded-full bg-[#CCFF00] text-black text-[8px] font-black">{poster.tag}</span>
                          </div>
                          <div className="mt-6">
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-2 py-1">
                              <Sparkles className="w-3 h-3 text-[#CCFF00]" />
                              <span className="text-[8px] font-black text-white/75">{poster.title}</span>
                            </div>
                            <div className="mt-3 text-white text-[27px] font-black leading-[1.08]">{poster.headline}</div>
                            <div className="mt-3 text-[11px] text-white/68 leading-relaxed">{poster.subtitle}</div>
                          </div>
                          <div className="mt-4 grid grid-cols-3 gap-1.5">
                            {poster.bullets.map((step) => (
                              <div key={step} className="rounded-lg bg-white/10 border border-white/10 py-1.5 text-center text-[8px] font-black text-white/80">
                                {step}
                              </div>
                            ))}
                          </div>
                          <div className="mt-auto rounded-[16px] bg-white text-black p-2.5 shadow-xl">
                            <div className="flex items-center gap-2">
                              <img src={inviteReferrer.avatar} alt={inviteReferrer.name} className="w-9 h-9 rounded-full object-cover border-2 border-[#CCFF00]" />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1">
                                  <span className="rounded bg-[#CCFF00]/30 px-1.5 py-0.5 text-[8px] font-black text-[#5F8500]">推荐人</span>
                                  <span className="text-[8px] font-bold text-gray-400 truncate">{inviteReferrer.role}</span>
                                </div>
                                <div className="mt-0.5 text-[12px] font-black truncate">{inviteReferrer.name}</div>
                                <div className="text-[9px] font-bold text-gray-400">{inviteReferrer.phone}</div>
                              </div>
                              <div className="w-14 h-14 rounded-[14px] bg-black flex items-center justify-center shrink-0">
                                <QrCode className="w-10 h-10 text-[#CCFF00]" />
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between rounded-[10px] bg-black px-2.5 py-1.5">
                              <span className="text-[8px] font-bold text-white/55">扫码注册登记</span>
                              <span className="text-[9px] font-black text-[#CCFF00]">供应商入驻入口</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    {invitePosterOptions.map(({ id }) => (
                      <span
                        key={id}
                        className={`h-1.5 rounded-full transition-all ${
                          selectedPosterId === id ? "w-5 bg-[#CCFF00]" : "w-1.5 bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {inviteActionTip && (
                  <div className="rounded-[12px] bg-black text-[#CCFF00] px-3 py-2 text-center text-[10px] font-black">
                    {inviteActionTip}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowInviteSaveOptions(false);
                      setShowInviteShareOptions(true);
                    }}
                    className="h-12 rounded-[14px] bg-black text-[#CCFF00] text-sm font-black shadow-sm flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    分享
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowInviteShareOptions(false);
                      setShowInviteSaveOptions(true);
                    }}
                    className="h-12 rounded-[14px] bg-[#CCFF00] text-black text-sm font-black shadow-sm flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    保存图片
                  </button>
                </div>
              </div>
            </motion.div>
            {showInviteShareOptions && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/20 z-[95]"
                  onClick={() => setShowInviteShareOptions(false)}
                />
                <motion.div
                  initial={{ y: 180 }}
                  animate={{ y: 0 }}
                  exit={{ y: 180 }}
                  className="fixed left-6 right-6 bottom-6 z-[100] bg-white rounded-[20px] shadow-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-black text-black">选择分享方式</div>
                      <div className="text-[9px] font-bold text-gray-400">当前海报：{selectedInvitePoster.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowInviteShareOptions(false)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3 space-y-2">
                    {inviteShareOptions.map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => {
                            setShowInviteShareOptions(false);
                            showInviteFeedback(`${action.label}已准备好`);
                          }}
                          className="w-full rounded-[14px] bg-gray-50 border border-gray-100 px-3 py-3 text-left flex items-center gap-3 active:scale-[0.98] transition-transform"
                        >
                          <span className="w-9 h-9 rounded-full bg-[#CCFF00]/20 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-[#7FB000]" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-black text-black">{action.label}</span>
                            <span className="block text-[9px] font-bold text-gray-400 mt-0.5 leading-relaxed">{action.desc}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </>
            )}
            {showInviteSaveOptions && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/20 z-[95]"
                  onClick={() => setShowInviteSaveOptions(false)}
                />
                <motion.div
                  initial={{ y: 220 }}
                  animate={{ y: 0 }}
                  exit={{ y: 220 }}
                  className="fixed left-6 right-6 bottom-6 z-[100] bg-white rounded-[20px] shadow-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-black text-black">选择保存尺寸</div>
                      <div className="text-[9px] font-bold text-gray-400">当前海报：{selectedInvitePoster.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowInviteSaveOptions(false)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3 space-y-2">
                    {inviteSaveSizes.map((option) => (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => {
                          setShowInviteSaveOptions(false);
                          showInviteFeedback(`已生成${option.label} ${option.size}`);
                        }}
                        className="w-full rounded-[14px] bg-gray-50 border border-gray-100 px-3 py-3 text-left flex items-center gap-3 active:scale-[0.98] transition-transform"
                      >
                        <span className="w-9 h-9 rounded-full bg-black flex items-center justify-center shrink-0">
                          <Download className="w-4 h-4 text-[#CCFF00]" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-black text-black">{option.label}</span>
                          <span className="block text-[9px] font-bold text-gray-400 mt-0.5 leading-relaxed">{option.desc}</span>
                        </span>
                        <span className="rounded-full bg-white border border-gray-100 px-2 py-1 text-[9px] font-black text-gray-500 shrink-0">
                          {option.size}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </>
        )}

        {contactFlow && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[80]"
              onClick={() => setContactFlow(null)}
            />
            <motion.div
              initial={{ y: 300 }}
              animate={{ y: 0 }}
              exit={{ y: 300 }}
              className="fixed left-3 right-3 bottom-3 bg-white rounded-[22px] z-[90] shadow-2xl overflow-hidden"
            >
              <div className="bg-black p-4 text-white relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-[#CCFF00] rounded-full blur-3xl opacity-20" />
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[9px] text-[#CCFF00] font-black tracking-wider">CONTACT FLOW</p>
                    <h3 className="text-lg font-black mt-1">{contactFlow.type === "wechat" ? "微信添加" : "企微添加"}</h3>
                    <p className="text-xs text-gray-400 mt-1">{contactFlow.supplier.companyName}</p>
                  </div>
                  <button onClick={() => setContactFlow(null)} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
              <div className="p-3 space-y-3">
                <div className="rounded-[16px] bg-emerald-50 border border-emerald-100 p-3 flex items-center gap-3">
                  <img src={contactFlow.supplier.wechatAvatar} alt={contactFlow.supplier.wechatName} className="w-12 h-12 rounded-full object-cover border-2 border-white" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-black text-gray-900 truncate">{contactFlow.supplier.wechatName}</p>
                    <p className="text-xs font-bold text-emerald-700 truncate">{contactFlow.supplier.wechatId}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">{contactFlow.supplier.contact} · {contactFlow.supplier.phone}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["1", "生成备注", "已完成"],
                    ["2", "发送邀请", contactFlow.done ? "已发送" : "待发送"],
                    ["3", "等待通过", contactFlow.done ? "跟进中" : "待处理"],
                  ].map(([step, title, state], index) => (
                    <div key={title} className={`rounded-[14px] border p-2 text-center ${index === 0 || contactFlow.done ? "bg-[#CCFF00]/20 border-[#CCFF00]" : "bg-gray-50 border-gray-100"}`}>
                      <p className="text-[13px] font-black text-black">{step}</p>
                      <p className="text-[9px] font-black text-gray-900 mt-1">{title}</p>
                      <p className="text-[8px] font-bold text-gray-400 mt-0.5">{state}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-[14px] bg-gray-50 border border-gray-100 p-3">
                  <p className="text-[10px] font-black text-gray-400">添加备注</p>
                  <p className="text-[13px] font-black text-gray-900 mt-1">{contactFlow.supplier.shortName} · OPC供应商审核 · {contactFlow.supplier.id}</p>
                </div>
                <div className="grid grid-cols-[1fr_1.2fr] gap-2">
                  <button onClick={() => setContactFlow(null)} className="h-10 rounded-[13px] bg-gray-100 text-gray-600 text-[12px] font-black">关闭</button>
                  <button
                    onClick={() => setContactFlow((flow) => flow ? { ...flow, done: true } : flow)}
                    className="h-10 rounded-[13px] bg-black text-[#CCFF00] text-[12px] font-black"
                  >
                    {contactFlow.done ? "已发送，继续跟进" : "确认发起添加"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {groupFlow && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[80]"
              onClick={() => setGroupFlow(null)}
            />
            <motion.div
              initial={{ y: 300 }}
              animate={{ y: 0 }}
              exit={{ y: 300 }}
              className="fixed left-3 right-3 bottom-3 bg-white rounded-[22px] z-[90] shadow-2xl overflow-hidden"
            >
              <div className="bg-black p-4 text-white relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-[#CCFF00] rounded-full blur-3xl opacity-20" />
                <p className="relative z-10 text-[9px] text-[#CCFF00] font-black tracking-wider">SERVICE GROUP</p>
                <h3 className="relative z-10 text-lg font-black mt-1">供应商服务群</h3>
                <p className="relative z-10 text-xs text-gray-400 mt-1 truncate">{groupFlow.supplier.shortName}交流群</p>
              </div>
              <div className="p-3 space-y-3">
                <div className="rounded-[18px] bg-gray-50 border border-gray-100 p-4 flex items-center gap-3">
                  <div className="w-20 h-20 rounded-[16px] bg-white border border-gray-200 flex items-center justify-center shrink-0">
                    <QrCode className="w-14 h-14 text-black" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-black text-gray-900 truncate">{groupFlow.supplier.shortName}交流群</p>
                    <p className="text-xs font-bold text-gray-500 mt-1">推荐人、供应商、平台招商客服、审核员</p>
                    <p className="text-[10px] font-bold text-[#7FA300] mt-1">{groupFlow.done ? "群链接已生成并同步PC端" : "待生成群链接"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["群成员", "4人"],
                    ["待办", groupFlow.supplier.status === "pending" ? "审核" : "跟进"],
                    ["同步", groupFlow.done ? "已同步" : "待同步"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-[14px] bg-gray-50 border border-gray-100 p-3">
                      <p className="text-[9px] font-black text-gray-400">{label}</p>
                      <p className="text-sm font-black text-black mt-1">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-[1fr_1.2fr] gap-2">
                  <button onClick={() => setGroupFlow(null)} className="h-10 rounded-[13px] bg-gray-100 text-gray-600 text-[12px] font-black">关闭</button>
                  <button
                    onClick={() => setGroupFlow((flow) => flow ? { ...flow, done: true } : flow)}
                    className="h-10 rounded-[13px] bg-[#CCFF00] text-black text-[12px] font-black"
                  >
                    {groupFlow.done ? "已建群" : "生成服务群"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {supplierSheet && renderSupplierSheetContent()}

        {reviewSupplier && renderReviewPage(reviewSupplier)}
      </AnimatePresence>
    </div>
  );
}
