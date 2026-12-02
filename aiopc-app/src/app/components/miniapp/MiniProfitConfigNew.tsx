import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProfitProductModals } from "./ProfitProductModals";
import { UpgradeRuleConfigModal } from "./UpgradeRuleConfig";
import { CommissionCalculatorModal } from "./profit-config/CommissionCalculatorModal";
import { LevelConfigHelpModal } from "./profit-config/LevelConfigHelpModal";
import {
  Plus,
  Building,
  DollarSign,
  Settings,
  AlertCircle,
  ChevronRight,
  User,
  X,
  PieChart,
  TrendingUp,
  Calendar,
  BarChart3,
  Wallet,
  Target,
  CheckCircle,
  Clock,
  Sparkles,
  Layers,
  Users,
  Percent,
  Trash2,
  Package,
  Gift,
  HelpCircle,
  RotateCcw,
  Save,
  GitBranch,
  Star,
  Search,
  Grid,
  List,
} from "lucide-react";
import { toast } from "sonner";
import {
  PRESET_OPTIONS,
  DEFAULT_SAVED_TEMPLATES,
  DEFAULT_PROFIT_TEMPLATES,
  DEFAULT_UPGRADE_CONDITIONS,
  DEFAULT_RECRUITMENT_PERMISSIONS,
  createDefaultProductExceptions,
} from "./profit-config-data";

// 等级与存储索引的统一映射（与 levels[] 顺序一致，自下而上）：
//   storage index 0 → G5/G5 招商专员/分公司合伙人
//   storage index 1 → G4/G4 招商经理/分公司负责人
//   storage index 2 → G3/G3 招商主席/事业合伙人
//   storage index 3 → G2/G2 选品总监/核心合伙人
//   storage index 4 → G1/G1 平台总裁/创始人
// upgradeConditions / recruitmentPermissions 的 key 与该 index 一致。
// const LEVEL_NAMES_BY_INDEX 已移至组件内部动态生成

export function MiniProfitConfigNew({
  onBack,
  levels,
  onUpdateLevels,
  purchaseProducts = [],
  onNavigate,
  directToProductConfig = false,
  mode = "profit",
  configContext = "profit",
  pageTitle = "分润配置",
  pageSubtitle = "G1-G5分润等级体系设置",
  levelPrefix = "G",
  tabCompanyLabel = "公司角色 (G1-G3)",
  tabAgentLabel = "招商等级 (G4-G5)",
  levelNames,
}: {
  onBack: () => void;
  levels: any[];
  onUpdateLevels: (levels: any[]) => void;
  purchaseProducts?: any[];
  onNavigate?: (page: string) => void;
  directToProductConfig?: boolean;
  mode?: "profit" | "distribution";
  configContext?: "profit" | "recruit" | "sales";
  pageTitle?: string;
  pageSubtitle?: string;
  levelPrefix?: string;
  tabCompanyLabel?: string;
  tabAgentLabel?: string;
  levelNames?: { [key: string]: string };
}) {
  // 动态生成等级名称数组
  const LEVEL_NAMES_BY_INDEX = levelPrefix === "D"
    ? ["D5", "D4", "D3", "D2", "D1"] as const
    : ["G5", "G4", "G3", "G2", "G1"] as const;
  const companyLevelRange = levelPrefix + "1-" + levelPrefix + "3";
  const [activeTab, setActiveTab] = useState<
    "agent" | "company"
  >("company");
  const [calculatorAmount, setCalculatorAmount] =
    useState(100000); // 分润计算器金额
  const [calcSupplyPrice, setCalcSupplyPrice] = useState(199); // 计算器-供货价（供应商报价）
  const [calcCommissionPool, setCalcCommissionPool] = useState(50); // 计算器-可分佣金额
  const [editingLevel, setEditingLevel] = useState<
    number | null
  >(null); // 正在编辑的等级
  const [expandedLevel, setExpandedLevel] = useState<
    number | null
  >(null); // 展开的等级卡片
  const [indirectCommissionRates, setIndirectCommissionRates] =
    useState<{ [key: number]: number }>({ 0: 2.5, 1: 4 }); // 间推比例配置
  const [showHistory, setShowHistory] = useState(false); // 显示配置历史
  const [showComparison, setShowComparison] = useState(false); // 显示方案对比
  const [
    showCommissionCalculator,
    setShowCommissionCalculator,
  ] = useState(false); // 显示招商分润计算器弹窗
  const [showTemplateModal, setShowTemplateModal] =
    useState(false); // 显示模板保存弹窗
  const [selectedSupplierCount, setSelectedSupplierCount] =
    useState(50); // 模拟供应商数量
  const [showHelpTip, setShowHelpTip] = useState(true); // 显示帮助提示

  // 模板管理
  const [savedTemplates, setSavedTemplates] = useState<
    Array<{
      id: string;
      name: string;
      date: string;
      description: string;
      strategy: string;
      params: {
        platformRetain: number;
        companyPool: number;
        externalPool: number;
        companyRole: string;
        recruitLevel: string;
        reviewMode: string;
      };
      changes: Array<{
        label: string;
        current: string;
        template: string;
        tone?: "up" | "down" | "neutral";
      }>;
    }>
  >(DEFAULT_SAVED_TEMPLATES);
  const [showTemplateDropdown, setShowTemplateDropdown] =
    useState(false); // 模板下拉菜单
  const [previewTemplate, setPreviewTemplate] = useState<
    (typeof DEFAULT_SAVED_TEMPLATES)[number] | null
  >(null);
  const templateDropdownRef = useRef<HTMLDivElement>(null);

  // 新增：按利润占比分润模式
  const [commissionMode, setCommissionMode] = useState<
    "fixed" | "profit-share"
  >("fixed"); // 分润模式：固定比例 | 利润占比
  const [profitShareRate, setProfitShareRate] = useState(70); // 对外招商分润池比例（默认70%）
  const [companyPoolRate, setCompanyPoolRate] = useState(20); // G1-G3公司角色收益池比例
  const [platformRetainRate, setPlatformRetainRate] =
    useState(10); // 平台预留比例（默认10%）
  const [showProfitShareConfig, setShowProfitShareConfig] =
    useState(false); // 显示利润占比配置弹窗
  const [
    showProductExceptionConfig,
    setShowProductExceptionConfig,
  ] = useState(directToProductConfig); // 显示商品例外配置弹窗
  const [productConfigTab, setProductConfigTab] = useState<'all' | 'default' | 'custom'>('all'); // 商品配置页面tab: 全部 | 默认分润 | 特殊配置
  const [showTemplateManager, setShowTemplateManager] = useState(false); // 模板管理弹窗
  const [selectedProductForTemplate, setSelectedProductForTemplate] = useState<string | null>(null); // 选中要设置模板的商品ID
  const [showTemplateSelector, setShowTemplateSelector] = useState(false); // 模板选择器弹窗
  const [productViewMode, setProductViewMode] = useState<'card' | 'table'>('card'); // 商品视图模式
  const [productSearchQuery, setProductSearchQuery] = useState(''); // 商品搜索关键词
  const [editingProduct, setEditingProduct] = useState<string | null>(null); // 正在编辑的商品ID
  const [editingProductLevel, setEditingProductLevel] = useState<'G1' | 'G2' | 'G3' | 'G4' | 'G5' | null>(null); // 正在编辑的商品级别
  const [editingField, setEditingField] = useState<'percentage' | 'amount' | null>(null); // 正在编辑的字段
  const [showProfitEditor, setShowProfitEditor] = useState(false); // 显示分润编辑器
  const [editingTagsProductId, setEditingTagsProductId] = useState<string | null>(null); // 正在编辑标签的商品ID
  const [showTagEditor, setShowTagEditor] = useState(false); // 显示标签编辑器
  const [productExceptions, setProductExceptions] = useState<{
    [productId: string]: {
      name: string; // 产品名称
      serialNumber: string; // 序列号
      itemNumber: string; // 货号
      image: string; // 商品图片URL
      category: '门槛品' | '引流品' | '利润品' | '组合产品' | '其他'; // 产品分类
      productType: '单品' | '组合产品'; // 产品类型
      templateId: string | null; // 关联的模板ID，null表示自定义
      customTags?: string[]; // 平台主配置的自定义标签
      profitConfig: {
        [level: string]: {
          percentage: number; // 分润池占比 (%)
          amount: number; // 对应利润金额 (¥)
        };
      };
      bundleItems?: Array<{
        id: string;
        productId: string;
        name: string;
        quantity: number;
        inheritConfig: boolean; // 是否继承套餐配置
        profitConfig?: {
          [level: string]: {
            percentage: number;
            amount: number;
          };
        };
      }>; // 组合产品内的单品列表
    };
  }>(() => createDefaultProductExceptions(purchaseProducts)); // 商品例外配置
  const [productCategoryFilter, setProductCategoryFilter] = useState<'全部' | '门槛品' | '引流品' | '利润品' | '已自定义' | '组合产品' | '其他'>('全部'); // 产品分类筛选
  const [editingCell, setEditingCell] = useState<{productId: string; level: string; field: 'percentage' | 'amount'; bundleItemId?: string} | null>(null); // 正在编辑的单元格
  const [tempEditPercentage, setTempEditPercentage] = useState<number>(20); // 临时编辑比例
  const [tempEditAmount, setTempEditAmount] = useState<number>(20); // 临时编辑金额
  const [productPageIndex, setProductPageIndex] = useState(0); // 商品分页索引
  const [productPageSize] = useState(10); // 每页商品数量

  // 利润模板系统
  const [profitTemplates, setProfitTemplates] = useState<{
    [templateId: string]: {
      name: string;
      color: string;
      icon: string;
      description: string;
      config: {
        [level: string]: {
          percentage: number;
          amount: number;
        };
      };
    };
  }>(DEFAULT_PROFIT_TEMPLATES);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>('template_high'); // 当前选中的模板ID
  const [showProductPicker, setShowProductPicker] = useState(false); // 商品选择弹层
  const [productPickerTemplateId, setProductPickerTemplateId] = useState<string | null>(null); // 当前编辑关联的模板ID
  const [productPickerSearch, setProductPickerSearch] = useState(''); // 选品搜索关键词
  const [productPickerCategory, setProductPickerCategory] = useState<'全部' | '门槛品' | '引流品' | '利润品' | '组合产品' | '其他'>('全部'); // 选品分类筛选
  const [productPickerDraft, setProductPickerDraft] = useState<{ [pid: string]: string | null }>({}); // 草稿：pid → templateId
  const [expandedBundles, setExpandedBundles] = useState<Set<string>>(new Set()); // 展开的组合产品ID集合
  const [templateFilter, setTemplateFilter] = useState<'全部' | string>('全部'); // 模板筛选
  const [productTypeFilter, setProductTypeFilter] = useState<'全部' | '单品' | '组合产品'>('全部'); // 产品类型筛选
  const [customConfigFilter, setCustomConfigFilter] = useState<'全部' | '使用模板' | '已自定义'>('全部'); // 自定义配置筛选

  // 派生值：当前选择器对应的模板对象
  const pickerTemplate = productPickerTemplateId ? profitTemplates[productPickerTemplateId] : null;

  // 模板编辑模式
  const [templateEditMode, setTemplateEditMode] = useState(false);

  // 分页状态
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20); // 每页显示数量

  // 新增：利润分配模式（总和=100%）
  const [d1ProfitShare, setD1ProfitShare] = useState(15); // G1占总利润15%
  const [d2ProfitShare, setD2ProfitShare] = useState(25); // G2占总利润25%
  const [d3ToD5ProfitShare] = useState(30); // G3-G5占总利润30% (固定)
  const [referenceProfitMargin] = useState(40); // 参考利润率40%（用于换算供货提点）
  const [editingLevelProfit, setEditingLevelProfit] = useState<
    number | null
  >(null); // 正在编辑的等级索引

  // 层级分润系数（核心配置参数）- 该等级及以下所有等级累计分润系数
  const [d1LevelCoefficient, setD1LevelCoefficient] =
    useState(100); // G1层级分润系数 100%（G1及以下累计分润系数）
  const [d2LevelCoefficient, setD2LevelCoefficient] =
    useState(80); // G2层级分润系数 80%（G2及以下累计分润系数）
  const [d3LevelCoefficient, setD3LevelCoefficient] =
    useState(60); // G3层级分润系数 60%（G3及以下累计分润系数）
  const [d4LevelCoefficient, setD4LevelCoefficient] =
    useState(40); // G4层级分润系数 40%（G4及以下累计分润系数）
  const [d5LevelCoefficient, setD5LevelCoefficient] =
    useState(20); // G5层级分润系数 20%（G5累计分润系数）

  // 临时编辑状态 - 用于四参数联动编辑
  const [editingValues, setEditingValues] = useState<{
    levelCoefficient: number;
    totalProfitShare: number;
    distributedProfitShare: number;
    supplyPointRate: number;
  } | null>(null);

  // 编辑状态管理 - 用于点击编辑数字
  const [editingCommissionField, setEditingCommissionField] = useState<
    string | null
  >(null); // 格式: "G1-coefficient" / "G1-distributed" / "G1-total" / "G1-transaction"（供货提点）
  const [editingValue, setEditingValue] = useState<string>(""); // 临时输入值

  // 升级条件配置
  const [upgradeConditions, setUpgradeConditions] = useState<any>(
    DEFAULT_UPGRADE_CONDITIONS,
  );
  useEffect(() => {
    if (typeof window === "undefined" || mode !== "distribution") return;
    window.localStorage.setItem(
      "platform-mode-upgrade-conditions",
      JSON.stringify(upgradeConditions),
    );
    window.dispatchEvent(new CustomEvent("platform-mode-rules-updated"));
  }, [mode, upgradeConditions]);
  const [showUpgradeRuleModal, setShowUpgradeRuleModal] =
    useState(false); // 显示升级规则配置弹窗
  const [upgradeRuleInitialTab, setUpgradeRuleInitialTab] = useState<
    "company" | "agent"
  >("company");
  const [showRealTimeAnalysis, setShowRealTimeAnalysis] =
    useState(false); // 显示实时影响分析弹窗
  const [showConfigHistory, setShowConfigHistory] =
    useState(false); // 显示历史配置弹窗
  const [activeRecruitPanel, setActiveRecruitPanel] = useState<
    "rules" | "commission" | "permission" | "history" | null
  >(null);
  const [activeRecruitCommissionTemplate, setActiveRecruitCommissionTemplate] =
    useState("standard");
  const [activeRecruitPermissionPreset, setActiveRecruitPermissionPreset] =
    useState("balanced");
  const [activeRecruitHistoryVersion, setActiveRecruitHistoryVersion] =
    useState("V1.3");
  const [recruitPermissionChecks, setRecruitPermissionChecks] = useState({
    requireSupplierReview: true,
    requireProductReview: true,
    blockRiskSupplier: true,
  });

  // 权限预设下拉框
  const [showPresetDropdown, setShowPresetDropdown] =
    useState(false);
  const [recruitHelpOpen, setRecruitHelpOpen] =
    useState<number>(-1);
  const [levelHelpOpen, setLevelHelpOpen] =
    useState<number>(-1);
  const [levelConfigHelpOpen, setLevelConfigHelpOpen] =
    useState(false);
  const [helpTab, setHelpTab] = useState<
    "overview" | "profit" | "upgrade" | "permission"
  >("overview");
  const [selectedPreset, setSelectedPreset] = useState<
    string | null
  >(null);
  const presetDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showPresetDropdown) return;
    const handler = (e: MouseEvent) => {
      if (
        presetDropdownRef.current &&
        !presetDropdownRef.current.contains(e.target as Node)
      ) {
        setShowPresetDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () =>
      document.removeEventListener("mousedown", handler);
  }, [showPresetDropdown]);

  const presetOptions = PRESET_OPTIONS;

  // 招募权限配置
  const [recruitmentPermissions, setRecruitmentPermissions] =
    useState<
      Record<
        number,
        {
          enableAdvancedPermission: boolean;
          requireApproval: boolean;
          allowSameLevel: boolean;
          allowHigherLevel: boolean;
          requireReview: boolean;
          allowedHigherLevels: number[];
        }
      >
    >(DEFAULT_RECRUITMENT_PERMISSIONS);

  // 计算平台预留利润（自动计算剩余）
  const platformProfitRetain =
    100 - d1ProfitShare - d2ProfitShare - d3ToD5ProfitShare;

  // 换算为供货提点（用于展示）
  const getSupplyPointRate = (profitShare: number) => {
    // 供货提点 = 总利润占比 / (1 - 利润率)
    return (
      (profitShare / (100 - referenceProfitMargin)) *
      100
    ).toFixed(1);
  };

  // 公司角色：前3个等级 (G1-G3) - 最高级别
  const companyLevels = [...levels.slice(2, 5)].reverse();
  // 招商等级：后2个等级 (G4-G5) - 最低级别
  const agentLevels = [...levels.slice(0, 2)].reverse();
  const isRecruitConfig = configContext === "recruit";

  const applySavedTemplate = (
    template: (typeof DEFAULT_SAVED_TEMPLATES)[number],
  ) => {
    const nextRetain = Math.max(
      0,
      Math.min(100, template.params.platformRetain),
    );
    const nextCompanyPool = Math.max(
      0,
      Math.min(100, template.params.companyPool),
    );
    const nextExternalPool = Math.max(
      0,
      Math.min(100, template.params.externalPool),
    );
    setPlatformRetainRate(nextRetain);
    setCompanyPoolRate(nextCompanyPool);
    setProfitShareRate(nextExternalPool);
    setPreviewTemplate(template);
    setShowTemplateDropdown(false);
    toast.success(`已应用「${template.name}」模板`);
  };

  const saveCurrentTemplate = () => {
    const today = new Date().toISOString().slice(0, 10);
    const newTemplate: (typeof DEFAULT_SAVED_TEMPLATES)[number] = {
      id: `custom-${Date.now()}`,
      name: `当前配置 ${savedTemplates.length + 1}`,
      date: today,
      description: "按当前页面参数生成，可在配置模板中预览和应用",
      strategy: "保留当前平台预留、公司角色池、招商分润池与等级设置。",
      params: {
        platformRetain: platformRetainRate,
        companyPool: companyPoolRate,
        externalPool: profitShareRate,
        companyRole: "G1-G3 当前公司角色配置",
        recruitLevel: "G4-G5 当前招商等级配置",
        reviewMode: "按当前审核权限生效",
      },
      changes: [
        {
          label: "平台预留",
          current: `${platformRetainRate}%`,
          template: `${platformRetainRate}%`,
          tone: "neutral",
        },
        {
          label: "公司角色池",
          current: `${companyPoolRate}%`,
          template: `${companyPoolRate}%`,
          tone: "neutral",
        },
        {
          label: "对外分润池",
          current: `${profitShareRate}%`,
          template: `${profitShareRate}%`,
          tone: "neutral",
        },
        {
          label: "公司角色",
          current: "当前配置",
          template: "保存快照",
          tone: "neutral",
        },
        {
          label: "招商等级",
          current: "当前配置",
          template: "保存快照",
          tone: "neutral",
        },
      ],
    };

    setSavedTemplates((prev) => [newTemplate, ...prev]);
    setPreviewTemplate(newTemplate);
    toast.success("已保存为配置模板");
  };

  // 如果直接进入商品级分润页面，确保商品配置弹窗打开
  useEffect(() => {
    if (directToProductConfig) {
      setShowProductExceptionConfig(true);
    }
  }, [directToProductConfig]);

  // 筛选条件变化时重置页码
  useEffect(() => {
    setCurrentPage(1);
  }, [productSearchQuery, productConfigTab, productCategoryFilter]);

  const platformTakeRateCard = (
    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <Settings className="w-3.5 h-3.5 text-[#CCFF00]" />
          <span className="text-xs font-bold text-gray-700">平台预留比例</span>
        </div>
        <div className="grid grid-cols-[0.9fr_1fr_1.25fr] items-center gap-2">
          <input
            type="number"
            min="0"
            max="50"
            value={platformRetainRate}
            onChange={(e) => {
              const nextRetain = Math.max(
                0,
                Math.min(100, Number(e.target.value) || 0),
              );
              const maxExternal = Math.max(0, 100 - nextRetain);
              const nextExternal = Math.min(profitShareRate, maxExternal);
              setPlatformRetainRate(nextRetain);
              setProfitShareRate(nextExternal);
              setCompanyPoolRate(100 - nextRetain - nextExternal);
            }}
            className="w-14 px-2 py-1 text-center text-sm font-black text-[#CCFF00] border border-gray-200 rounded-lg focus:outline-none focus:border-[#CCFF00] bg-[#101111]"
          />
          <Percent className="w-3.5 h-3.5 text-[#CCFF00]" />
        </div>
      </div>
      <div className="mt-2 text-[9px] text-gray-400 leading-relaxed">
        平台先从真实利润中预留的基础利润，不参与 G1-G5 角色分配
      </div>
    </div>
  );

  const recruitmentStructureCard = isRecruitConfig ? (
    <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm text-gray-950">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5 text-[#7EA000]" />
            <span className="text-[11px] font-black text-gray-950">
              利润分配摘要
            </span>
          </div>
          <div className="mt-0.5 text-[9px] leading-relaxed text-gray-500 font-bold">
            平台预留后，剩余利润进入角色池与招商分润池
          </div>
        </div>
        <label className="shrink-0 flex items-center gap-1 rounded-xl bg-gray-50 border border-gray-200 px-2 py-1">
          <span className="text-[8px] font-black text-gray-400">预留</span>
          <input
            type="number"
            min="0"
            max="50"
            value={platformRetainRate}
            onChange={(e) => {
              const nextRetain = Math.max(
                0,
                Math.min(100, Number(e.target.value) || 0),
              );
              const maxExternal = Math.max(0, 100 - nextRetain);
              const nextExternal = Math.min(profitShareRate, maxExternal);
              setPlatformRetainRate(nextRetain);
              setProfitShareRate(nextExternal);
              setCompanyPoolRate(100 - nextRetain - nextExternal);
            }}
            className="w-9 bg-transparent text-center text-sm font-black text-gray-950 focus:outline-none"
          />
          <Percent className="w-3 h-3 text-[#7EA000]" />
        </label>
      </div>

      <div className="mt-3">
        <div className="flex h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className="bg-gray-300"
            style={{ width: `${platformRetainRate}%` }}
          />
          <div
            className="bg-[#B7E300]"
            style={{ width: `${companyPoolRate}%` }}
          />
          <div
            className="bg-[#111111]"
            style={{ width: `${profitShareRate}%` }}
          />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            ["平台预留", platformRetainRate, "bg-gray-300", "不分配"],
            ["公司角色池", companyPoolRate, "bg-[#B7E300]", "G1-G3"],
            ["招商分润池", profitShareRate, "bg-[#111111]", "G4-G5"],
          ].map(([label, value, dotClass, desc]) => (
            <div key={label} className="min-w-0 rounded-xl bg-gray-50 px-2 py-1.5">
              <div className="flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
                <span className="truncate text-[8px] font-black text-gray-500">
                  {label}
                </span>
              </div>
              <div className="mt-0.5 flex items-baseline gap-1">
                <span className="text-[13px] font-black text-gray-950">
                  {value}%
                </span>
                <span className="text-[8px] font-bold text-gray-400">
                  {desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[
          { label: "招募规则", panel: "rules" as const },
          { label: "商品分佣", panel: "commission" as const },
          { label: "招募权限", panel: "permission" as const },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActiveRecruitPanel(item.panel)}
            className={`rounded-lg border py-1.5 text-center text-[9px] font-black transition-colors ${
              activeRecruitPanel === item.panel
                ? "bg-[#CCFF00] border-[#CCFF00] text-black"
                : "bg-gray-50 border-gray-200 text-gray-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  ) : null;

  const recruitPanelMeta = activeRecruitPanel
    ? {
        rules: {
          title: "招募规则",
          subtitle: "供应商招募机制、生效口径与审核规则",
          icon: GitBranch,
          rows: [
            ["邀请对象", "供应商、品牌方、供应链服务商"],
            ["审核方式", "供应商提交资料后进入供应商管理待审核"],
            ["默认状态", "审核通过后可上品，商品仍需进入货盘中心筛选"],
            ["链接有效期", "30天，可重新生成邀请链接"],
          ],
          actions: [],
        },
        commission: {
          title: "商品分佣",
          subtitle: "不同供应商、不同商品按产品配置分润",
          icon: Package,
          rows: [
            ["默认模式", "先按供应商招募默认模板计算"],
            ["商品例外", "单品、组合、礼包可单独设置分润"],
            ["佣金归属", "佣金跟产品走，不跟供应商统一固定"],
            ["优先级", "商品级配置 > 供应商默认模板 > 平台默认模板"],
          ],
          actions: ["进入商品级分润", "保存分佣参数"],
        },
        permission: {
          title: "招募权限",
          subtitle: "G4-G5 对外招商权限与审核约束",
          icon: Users,
          rows: [
            ["G5 招商专员", "可按预设规则招募供应商"],
            ["G4 招商经理", "可管理下级招商与重点供应商"],
            ["越级招募", "按权限预设决定是否允许"],
            ["风控约束", "黑名单、异常资质、低评分供应商需复核"],
          ],
          actions: ["保存权限配置"],
        },
        history: {
          title: "生效记录",
          subtitle: "当前招募机制版本与变更记录",
          icon: Clock,
          rows: [
            ["当前版本", "V1.3 标准招募机制"],
            ["生效时间", "2026-06-23 00:00"],
            ["影响范围", "新邀请供应商、新上架商品分润"],
            ["最近修改", "平台管理员 · 调整平台留存比例为 30%"],
          ],
          actions: ["查看历史版本", "复制当前配置"],
        },
      }[activeRecruitPanel]
    : null;
  const ActiveRecruitPanelIcon = recruitPanelMeta?.icon;

  // Keep the established 招商配置 page intact; the alternative layout is retained but inactive.
  const showRevisedRecruitConfig = false;
  if (isRecruitConfig && showRevisedRecruitConfig) {
    const recruitActions = [
      { id: "rules" as const, label: "交易规则", icon: GitBranch },
      { id: "commission" as const, label: "佣金配置", icon: DollarSign },
      { id: "permission" as const, label: "推荐权限", icon: Users },
      { id: "history" as const, label: "生效记录", icon: Clock },
    ];

    return (
      <div className="flex h-full flex-col bg-[#F5F7F9] text-gray-950">
        <div className="shrink-0 rounded-b-[28px] bg-[#CCFF00] px-4 pb-5 pt-4 shadow-sm">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="返回"
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-[#CCFF00]"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
            </button>
            <div className="min-w-0 flex-1">
              <div className="text-[17px] font-black">供应商招募配置</div>
              <div className="mt-0.5 text-[10px] font-bold text-black/55">
                G1-G5 供应商推荐角色 · 真实交易后计佣
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.("agent_commission_config")}
              className="shrink-0 rounded-xl bg-black px-3 py-2 text-[10px] font-black text-[#CCFF00]"
            >
              配置佣金
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 no-scrollbar">
          <section className="rounded-2xl bg-black p-3.5 text-white">
            <div className="flex items-start gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#CCFF00] text-black">
                <CheckCircle className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-black text-[#CCFF00]">
                  招募供应商不直接产生佣金
                </div>
                <p className="mt-1 text-[10px] font-bold leading-5 text-white/70">
                  仅当被推荐供应商的订单采购、软件服务或算力消费完成支付，并满足售后或交付条件后，系统才生成待核验佣金。
                </p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-2">
            {recruitActions.map((action) => {
              const Icon = action.icon;
              const active = activeRecruitPanel === action.id;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() =>
                    setActiveRecruitPanel(active ? null : action.id)
                  }
                  className={`flex h-14 items-center gap-2 rounded-xl border px-3 text-left transition-colors ${active ? "border-black bg-black text-[#CCFF00]" : "border-gray-100 bg-white text-gray-900"}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 text-[11px] font-black">{action.label}</span>
                </button>
              );
            })}
          </section>

          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
            <div className="border-b border-gray-100 px-3.5 py-3">
              <div className="text-[13px] font-black">本期默认计佣规则</div>
              <div className="mt-1 text-[9px] font-bold text-gray-400">
                商品级规则优先，其次供应商规则，最后才使用平台默认规则
              </div>
            </div>
            {[
              ["平台汇总订单采购", "按订单成交金额计佣", "8%", "售后窗口结束"],
              ["软件/服务消费", "按供应商实际消费金额计佣", "8%", "服务交付确认"],
              ["算力消费", "按供应商实际消费金额计佣", "10%", "资源到账确认"],
            ].map(([type, base, rate, condition]) => (
              <div key={type} className="grid grid-cols-[1.1fr_1.25fr_0.55fr] gap-2 border-b border-gray-100 px-3.5 py-3 last:border-b-0">
                <div className="min-w-0">
                  <div className="text-[10px] font-black text-gray-950">{type}</div>
                  <div className="mt-0.5 truncate text-[8px] font-bold text-gray-400">{condition}</div>
                </div>
                <div className="min-w-0 text-[9px] font-bold leading-4 text-gray-500">{base}</div>
                <div className="text-right text-[14px] font-black text-[#557400]">{rate}</div>
              </div>
            ))}
            <div className="bg-[#FAFFF0] px-3.5 py-2.5 text-[9px] font-bold leading-4 text-[#557400]">
              利润保护：每笔佣金不得超过订单利润；超限、退款、关系冻结或售后未完成时不进入结算账单。
            </div>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[13px] font-black">推荐归属与收款主体</div>
                <div className="mt-1 text-[9px] font-bold text-gray-400">供应商关系、G角色和收益主体独立保存</div>
              </div>
              <Layers className="h-4 w-4 text-[#5B8700]" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
              {[
                ["推荐关系", "审核通过"],
                ["收益归属", "实名主体"],
                ["规则快照", "版本冻结"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-[#F7F9FB] px-2 py-2">
                  <div className="text-[8px] font-bold text-gray-400">{label}</div>
                  <div className="mt-1 text-[10px] font-black text-gray-950">{value}</div>
                </div>
              ))}
            </div>
          </section>

          {recruitPanelMeta && (
            <section className="rounded-2xl border border-[#D7FF4A] bg-[#FAFFF0] p-3.5">
              <div className="flex items-start gap-2.5">
                {ActiveRecruitPanelIcon && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-black text-[#CCFF00]">
                    <ActiveRecruitPanelIcon className="h-4 w-4" />
                  </span>
                )}
                <div className="min-w-0">
                  <div className="text-[12px] font-black text-gray-950">{recruitPanelMeta.title}</div>
                  <div className="mt-0.5 text-[9px] font-bold text-[#557400]">{recruitPanelMeta.subtitle}</div>
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {recruitPanelMeta.rows.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-3 border-b border-[#D7FF4A]/70 pb-2 last:border-b-0 last:pb-0">
                    <span className="shrink-0 text-[9px] font-bold text-[#557400]">{label}</span>
                    <span className="max-w-[70%] text-right text-[10px] font-black leading-4 text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-gray-100 bg-white px-4 py-3">
          <button
            type="button"
            onClick={() => onNavigate?.("platform_supplier_management")}
            className="h-10 rounded-xl bg-gray-100 text-[11px] font-black text-gray-700"
          >
            管理供应商关系
          </button>
          <button
            type="button"
            onClick={() => toast.success("供应商推荐交易规则已保存")}
            className="h-10 rounded-xl bg-black text-[11px] font-black text-[#CCFF00]"
          >
            保存配置
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9] text-gray-900 relative">
      {/* Fixed Header - 黄绿色顶部导航 */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-visible shrink-0 z-30 px-4 pt-4 pb-8">
        {/* 装饰光晕 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Tab Navigation - 主Tab按钮 */}
          <div className="flex-1 flex bg-black/10 p-1 rounded-[14px] relative">
            <button
              onClick={() => setActiveTab("company")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "company"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <Building className="w-3 h-3"  />
              {tabCompanyLabel}
            </button>
            <button
              onClick={() => setActiveTab("agent")}
              className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all relative z-10 flex items-center justify-center gap-1 ${
                activeTab === "agent"
                  ? "bg-black text-[#CCFF00] shadow-sm"
                  : "text-black/40 hover:text-black/60"
              }`}
            >
              <Users className="w-3 h-3"  />
              {tabAgentLabel}
            </button>
          </div>

          {/* 功能按钮组 */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRealTimeAnalysis(true)}
              className="flex items-center justify-center gap-1 px-2.5 py-2 bg-black/10 text-black rounded-lg text-[10px] font-bold hover:bg-black/20 transition-all"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              实时影响分析
            </button>
            <button
              type="button"
              onClick={() => setShowCommissionCalculator(true)}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 bg-black/10 text-black rounded-lg text-[10px] font-bold hover:bg-black/20 transition-all"
            >
              <DollarSign className="w-3.5 h-3.5"  />
              分润计算器
            </button>

            {/* 配置模板选择器 */}
            {savedTemplates.length > 0 && (
              <div
                className="relative"
                ref={templateDropdownRef}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (!previewTemplate) {
                      setPreviewTemplate(savedTemplates[0]);
                    }
                    setShowTemplateDropdown(
                      !showTemplateDropdown,
                    );
                  }}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 bg-black/10 text-black rounded-lg text-[10px] font-bold hover:bg-black/20 transition-all"
                >
                  <Layers className="w-3.5 h-3.5" />
                  配置模板 ({savedTemplates.length})
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${showTemplateDropdown ? "rotate-90" : ""}`}
                   />
                </button>

                {/* 下拉菜单 */}
                {showTemplateDropdown && (
                  <div className="absolute top-full right-0 mt-1 w-64 max-w-[calc(100vw-32px)] bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
                    <div className="max-h-[360px] overflow-y-auto">
                      {savedTemplates.map((template) => (
                        <div
                          key={template.id}
                          className="group hover:bg-gray-50 transition-colors"
                        >
                          <div className="p-3 border-b border-gray-100 last:border-0">
                            <div className="flex items-start justify-between mb-1.5">
                              <div className="flex-1">
                                <div className="text-xs font-bold text-gray-900 mb-0.5">
                                  {template.name}
                                </div>
                                <div className="text-[9px] text-gray-500">
                                  {template.date}
                                </div>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSavedTemplates(
                                    savedTemplates.filter(
                                      (t) =>
                                        t.id !== template.id,
                                    ),
                                  );
                                  toast.success("模板已删除");
                                }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 rounded-lg"
                              >
                                <Trash2 className="w-3 h-3 text-red-500"  />
                              </button>
                            </div>
                            <p className="text-[9px] text-gray-600 mb-2">
                              {template.description}
                            </p>
                            <div className="grid grid-cols-3 gap-1.5 mb-2">
                              {[
                                ["平台留存", `${template.params.platformRetain}%`],
                                ["分润池", `${template.params.externalPool}%`],
                                ["审核", template.params.reviewMode],
                              ].map(([label, value]) => (
                                <div key={label} className="rounded-lg bg-gray-50 px-2 py-1.5">
                                  <div className="text-[8px] font-bold text-gray-400">{label}</div>
                                  <div className="mt-0.5 text-[9px] font-black text-gray-900 truncate">{value}</div>
                                </div>
                              ))}
                            </div>
                            <div className="rounded-lg bg-[#F7FFE8] border border-[#CCFF00]/30 px-2 py-1.5 mb-2">
                              <div className="text-[8px] font-bold text-[#5F7F00]">
                                {template.params.companyRole}
                              </div>
                              <div className="mt-0.5 text-[8px] font-bold text-gray-500">
                                {template.params.recruitLevel}
                              </div>
                            </div>
                            <div className="grid grid-cols-[1fr_1.2fr] gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setPreviewTemplate(template);
                                  setShowTemplateModal(true);
                                  setShowTemplateDropdown(false);
                                }}
                                className="bg-gray-100 text-gray-900 py-1.5 rounded-lg text-[10px] font-black active:scale-[0.98] transition-all"
                              >
                                预览设置
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  applySavedTemplate(template);
                                }}
                                className="bg-black text-[#CCFF00] py-1.5 rounded-lg text-[10px] font-black active:scale-[0.98] transition-all"
                              >
                                应用模板
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => setShowConfigHistory(true)}
              className="w-9 h-9 flex items-center justify-center bg-black/10 text-black rounded-lg hover:bg-black/20 transition-all"
              title="历史配置"
            >
              <Clock className="w-4 h-4"  />
            </button>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 no-scrollbar">
        {/* 模板管理功能已移至顶部功能按钮区 */}

        {!isRecruitConfig && platformTakeRateCard}
        {recruitmentStructureCard}

        {/* 🔗 配置入口按钮 - 始终显示，不受tab切换影响 */}
        <div className="space-y-3">
          {/* 渠道商销售佣金配置 */}
          {!isRecruitConfig && (
          <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 p-3 rounded-xl border border-purple-300/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Gift className="w-4 h-4 text-purple-600"  />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-900">
                  渠道商销售佣金配置
                </div>
                <div className="text-[9px] text-gray-500">
                  配置{levelPrefix}1-{levelPrefix}5销售佣金体系
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate("agent_commission_config");
                } else {
                  toast.info("跳转到渠道商销售佣金配置");
                }
              }}
              className="px-3 py-1.5 bg-purple-500 text-white rounded-lg text-[10px] font-bold hover:bg-purple-600 transition-all flex items-center gap-1"
            >
              前往
              <ChevronRight className="w-3 h-3"  />
            </button>
          </div>
          )}

          {/* 商品级分润配置 */}
          <div className="bg-black p-3 rounded-xl border border-[#CCFF00]/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#CCFF00]/10 rounded-lg flex items-center justify-center border border-[#CCFF00]/30">
                <Package className="w-4 h-4 text-[#CCFF00]"  />
              </div>
              <div>
                <div className="text-xs font-bold text-[#CCFF00]">
                  {isRecruitConfig ? "供应商商品级分润配置" : "商品级分润配置"}
                </div>
                <div className="text-[9px] text-[#CCFF00]/60">
                  {isRecruitConfig
                    ? "按供应商/商品设置默认分润模式，佣金跟产品走"
                    : "为特定商品设置专属分润规则"}
                </div>
              </div>
            </div>
            <button
              onClick={() => onNavigate && onNavigate('product_profit_config')}
              className="px-3 py-1.5 bg-[#CCFF00] text-black rounded-lg text-[10px] font-bold hover:bg-[#b8e600] transition-all flex items-center gap-1 shadow-sm"
            >
              前往
              <ChevronRight className="w-3 h-3"  />
            </button>
          </div>
        </div>

        {activeTab === "agent" ? (
          <>
            {/* 渠道商角色配置 - 前2个等级，协助招募供应商 */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <div className="mb-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 whitespace-nowrap">
                    <Users className="w-4 h-4 text-[#5F7F00] bg-[#ffffff00]"  />
                    招商等级配置 (G4-G5)
                    <div className="relative">
                      <button
                        onClick={() =>
                          setLevelConfigHelpOpen(
                            (prev) => !prev,
                          )
                        }
                        className="w-4 h-4 rounded-full border border-gray-300 bg-white flex items-center justify-center text-[9px] text-gray-400 hover:border-[#CCFF00] hover:text-[#a8d600] transition-colors"
                      >
                        ?
                      </button>
                      <LevelConfigHelpModal
                        isOpen={levelConfigHelpOpen}
                        onClose={() => setLevelConfigHelpOpen(false)}
                        upgradeConditions={upgradeConditions}
                        recruitmentPermissions={recruitmentPermissions}
                        levelNamesByIndex={LEVEL_NAMES_BY_INDEX}
                        d1LevelCoefficient={d1LevelCoefficient}
                        d2LevelCoefficient={d2LevelCoefficient}
                        d3LevelCoefficient={d3LevelCoefficient}
                        d4LevelCoefficient={d4LevelCoefficient}
                        d5LevelCoefficient={d5LevelCoefficient}
                      />
                    </div>
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* 权限预设下拉框 - 赛博朋克风格 */}
                    <div
                      className="relative"
                      ref={presetDropdownRef}
                    >
                      <button
                        onClick={() =>
                          setShowPresetDropdown(
                            !showPresetDropdown,
                          )
                        }
                        className="flex items-center gap-1 px-2 py-1.5 bg-black rounded-lg text-[9px] font-bold text-[#CCFF00] border border-[#CCFF00]/60 hover:border-[#CCFF00] hover:shadow-[0_0_8px_rgba(204,255,0,0.3)] transition-all"
                      >
                        <Sparkles className="w-3 h-3"  />
                        权限预设
                        <ChevronRight
                          className={`w-3 h-3 transition-transform ${showPresetDropdown ? "rotate-90" : ""}`}
                         />
                      </button>
                      {showPresetDropdown && (
                        <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-lg shadow-black/10 border border-gray-200 z-50 overflow-hidden">
                          {[
                            {
                              id: "conservative",
                              title: "保守模式",
                              desc: "禁止招募任何渠道商",
                              coef: [20, 30] as const,
                              sup: [5, 15] as const,
                            },
                            {
                              id: "strict",
                              title: "严格模式",
                              desc: "只允许招募平级，需审核",
                              coef: [30, 40] as const,
                              sup: [8, 20] as const,
                            },
                            {
                              id: "balanced",
                              title: "平衡模式",
                              desc: "允许平级和高级，需审核",
                              coef: [40, 50] as const,
                              sup: [3, 10] as const,
                            },
                            {
                              id: "open",
                              title: "开放模式",
                              desc: "允许平级和高级，无需审核",
                              coef: [55, 65] as const,
                              sup: [1, 5] as const,
                            },
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => {
                                setSelectedPreset(opt.id);
                                setShowPresetDropdown(false);
                                // 招商预设：coef[0]→G5(招商专员)，coef[1]→G4(招商经理)
                                setD5LevelCoefficient(
                                  opt.coef[0],
                                );
                                setD4LevelCoefficient(
                                  opt.coef[1],
                                );
                                setUpgradeConditions(
                                  (prev) => ({
                                    ...prev,
                                    0: {
                                      ...prev[0],
                                      supplierCount: opt.sup[0],
                                    },
                                    1: {
                                      ...prev[1],
                                      supplierCount: opt.sup[1],
                                    },
                                  }),
                                );
                                // 联动更新招募权限配置
                                const recruitPresets: Record<
                                  string,
                                  {
                                    allowSameLevel: boolean;
                                    allowHigherLevel: boolean;
                                    requireReview: boolean;
                                  }
                                > = {
                                  conservative: {
                                    allowSameLevel: false,
                                    allowHigherLevel: false,
                                    requireReview: true,
                                  },
                                  strict: {
                                    allowSameLevel: true,
                                    allowHigherLevel: false,
                                    requireReview: true,
                                  },
                                  balanced: {
                                    allowSameLevel: true,
                                    allowHigherLevel: true,
                                    requireReview: true,
                                  },
                                  open: {
                                    allowSameLevel: true,
                                    allowHigherLevel: true,
                                    requireReview: false,
                                  },
                                };
                                const preset =
                                  recruitPresets[opt.id];
                                const newPerms: typeof recruitmentPermissions =
                                  {};
                                // 招商等级：G5(原G1, actualIndex=0), G4(原G2, actualIndex=1)
                                [0, 1].forEach((actualIdx) => {
                                  const higherLevels =
                                    preset.allowHigherLevel
                                      ? Array.from(
                                          { length: 5 },
                                          (__, l) => l,
                                        ).filter(
                                          (l) => l > actualIdx,
                                        )
                                      : [];
                                  newPerms[actualIdx] = {
                                    ...recruitmentPermissions[
                                      actualIdx
                                    ],
                                    allowSameLevel:
                                      preset.allowSameLevel,
                                    allowHigherLevel:
                                      preset.allowHigherLevel,
                                    requireReview:
                                      preset.requireReview,
                                    allowedHigherLevels:
                                      higherLevels,
                                  };
                                });
                                // 合并：仅覆盖招商等级槽位 [0,1]，
                                // 不影响公司角色 [2,3,4] 的权限。
                                setRecruitmentPermissions({
                                  ...recruitmentPermissions,
                                  ...newPerms,
                                });
                                toast.success(
                                  `已应用「${opt.title}」预设方案`,
                                );
                              }}
                              className={`w-full px-3 py-2.5 text-left transition-all border-b border-gray-100 last:border-b-0 ${
                                selectedPreset === opt.id
                                  ? "bg-[#CCFF00]/10"
                                  : "hover:bg-gray-50"
                              }`}
                            >
                              <div className="flex items-center gap-1.5">
                                <div
                                  className={`w-1.5 h-1.5 rounded-full ${selectedPreset === opt.id ? "bg-[#CCFF00]" : "bg-gray-300"}`}
                                ></div>
                                <span className="text-[11px] font-bold text-gray-900">
                                  {opt.title}
                                </span>
                              </div>
                              <div className="text-[9px] text-gray-400 mt-0.5 pl-3">
                                {opt.desc}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {/* 升级条件配置按钮 - 赛博朋克风格 */}
                    <button
                      onClick={() => {
                        setUpgradeRuleInitialTab("agent");
                        setShowUpgradeRuleModal(true);
                      }}
                      className="flex items-center gap-1 px-2 py-1.5 bg-[#CCFF00] rounded-lg text-[9px] font-bold text-black hover:shadow-[0_0_12px_rgba(204,255,0,0.4)] transition-all"
                    >
                      <Settings className="w-3 h-3"  />
                      升级条件
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-3">
                <div className="bg-gradient-to-r from-[#CCFF00]/5 to-transparent rounded-lg p-2.5 border border-[#CCFF00]/20">
                  <div className="text-[10px] text-gray-700 mb-2">
                    <span className="font-bold text-gray-900">
                      G4-G5 为招商等级
                    </span>
                    ，面向外部招商，负责为平台招募优质供应商入驻，并按供应商及商品分润规则获得佣金
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <CheckCircle className="w-3 h-3 text-[#5F7F00] flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          招商分润：
                        </span>
                        渠道商成功邀请供应商入驻后，该供应商
                        <span className="font-bold text-gray-900">
                          每笔交易
                        </span>
                        均按设定比例向渠道分润
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <TrendingUp className="w-3 h-3 text-[#5F7F00] flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          长期绑定：
                        </span>
                        分润关系
                        <span className="font-bold text-gray-900">
                          长期有效
                        </span>
                        ，供应商持续经营则渠道商持续获益
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <Users className="w-3 h-3 text-[#5F7F00] flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          等级差异：
                        </span>
                        G4 高于
                        G5，等级数字越小分润比例越大，激励渠道商
                        <span className="font-bold text-gray-900">
                          升级成长
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <AlertCircle className="w-3 h-3 text-orange-600 flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          设置建议：
                        </span>
                        分润比例需兼顾
                        <span className="font-bold text-orange-600">
                          激励效果
                        </span>
                        与
                        <span className="font-bold text-orange-600">
                          平台成本
                        </span>
                        ，建议 G5 低于 G4 形成梯度
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {agentLevels.map((level, index) => {
                  const isExpanded = expandedLevel === index;
                  // 🔑 招商等级显示映射（agentLevels 已 reverse，高级别在前）：
                  // - index=0 → 招商经理 (G4, 高等级, displayLevel=4)
                  // - index=1 → 招商专员 (G5, 低等级, displayLevel=5)
                  // actualIndex 用于绑定 upgradeConditions（其中 [1]=G4 数据, [0]=G5 数据）
                  const displayLevel = 4 + index;
                  const actualIndex = 1 - index;
                  // 层级分润系数：G4→40% / G5→20%
                  // actualIndex=1 对应 G4 (招商经理) → d4LevelCoefficient
                  // actualIndex=0 对应 G5 (招商专员) → d5LevelCoefficient
                  const levelCoefficient =
                    actualIndex === 1
                      ? d4LevelCoefficient
                      : d5LevelCoefficient;
                  // 分配利润占比 = 层级分润系数（同一个值）
                  const distributedProfitShare =
                    levelCoefficient;
                  // 总利润占比 = 分配利润占比 × (剩余利润/总利润)
                  const currentProfitShare =
                    (distributedProfitShare / 100) *
                    (100 - platformProfitRetain);
                  // 供货提点 = 总利润占比 ÷ (1 - 利润率)
                  const supplyPointRate = getSupplyPointRate(
                    currentProfitShare,
                  );

                  return (
                    <div
                      key={level.id}
                      className="bg-gray-50 rounded-xl border-2 border-gray-200 overflow-hidden"
                    >
                      {/* 等级头部 */}
                      <div className="bg-gradient-to-r from-[#CCFF00]/10 to-transparent p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {/* 等级徽章：高等级（G4 招商经理）黄绿，低等级（G5 招商专员）青色 */}
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden ${
                                index === 0
                                  ? "bg-gradient-to-br from-[#CCFF00] to-[#a8d600] shadow-lg shadow-[#CCFF00]/30"
                                  : "bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-400/30"
                              }`}
                            >
                              <span
                                className={`text-sm font-black relative z-10 ${
                                  index === 0
                                    ? "text-black"
                                    : "text-white"
                                }`}
                              >
                                G{displayLevel}
                              </span>
                              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-gray-900 text-[16px]">
                                  {level.name}
                                </span>
                              </div>
                              <div className="text-[9px] text-gray-500 flex items-center gap-1">
                                <span>门槛: 招募</span>
                                {editingCommissionField ===
                                `L${displayLevel}-supplierCount` ? (
                                  <input
                                    type="number"
                                    value={editingValue}
                                    onChange={(e) =>
                                      setEditingValue(
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => {
                                      const newCount = Math.max(
                                        1,
                                        parseInt(
                                          editingValue,
                                        ) || 1,
                                      );
                                      setUpgradeConditions({
                                        ...upgradeConditions,
                                        [actualIndex]: {
                                          ...upgradeConditions[
                                            actualIndex
                                          ],
                                          supplierCount:
                                            newCount,
                                        },
                                      });
                                      setEditingCommissionField(null);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.currentTarget.blur();
                                      }
                                    }}
                                    autoFocus
                                    className="w-10 text-[9px] font-bold text-gray-900 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                  />
                                ) : (
                                  <span
                                    className="font-bold text-gray-900 cursor-pointer hover:text-[#CCFF00] transition-colors"
                                    onClick={() => {
                                      setEditingCommissionField(
                                        `L${displayLevel}-supplierCount`,
                                      );
                                      setEditingValue(
                                        upgradeConditions[
                                          actualIndex
                                        ].supplierCount.toString(),
                                      );
                                    }}
                                  >
                                    {
                                      upgradeConditions[
                                        actualIndex
                                      ].supplierCount
                                    }
                                  </span>
                                )}
                                <span className="p-[0px] ml-[0px] mr-[-20px] my-[0px]">
                                  家供应商
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* 右侧：层级分润系数（核心参数）+ 辅助参数 */}
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-3 px-[20px] py-[0px] m-[0px]">
                              {/* 左侧：核心参数 - 层级分润系数 */}
                              <div className="text-center">
                                {editingCommissionField ===
                                `L${displayLevel}-coefficient` ? (
                                  <input
                                    type="number"
                                    value={editingValue}
                                    onChange={(e) =>
                                      setEditingValue(
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => {
                                      const newCoef = Math.max(
                                        0,
                                        Math.min(
                                          100,
                                          parseInt(
                                            editingValue,
                                          ) || 0,
                                        ),
                                      );
                                      // actualIndex=0→G5, actualIndex=1→G4
                                      if (actualIndex === 0) {
                                        setD5LevelCoefficient(
                                          newCoef,
                                        );
                                      } else {
                                        setD4LevelCoefficient(
                                          newCoef,
                                        );
                                      }
                                      setEditingCommissionField(null);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.currentTarget.blur();
                                      }
                                    }}
                                    autoFocus
                                    className="w-16 text-lg font-black text-black leading-none mb-0.5 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                  />
                                ) : (
                                  <div
                                    className="text-lg font-black text-black leading-none mb-0.5 cursor-pointer"
                                    onClick={() => {
                                      setEditingCommissionField(
                                        `L${displayLevel}-coefficient`,
                                      );
                                      setEditingValue(
                                        levelCoefficient.toString(),
                                      );
                                    }}
                                  >
                                    {levelCoefficient}%
                                  </div>
                                )}
                                <div className="text-gray-500 whitespace-nowrap text-[8px]">
                                  层级分润系数
                                </div>
                              </div>

                              {/* 分隔线 */}
                              <div className="w-px h-10 bg-gray-300"></div>

                              {/* 右侧：辅助参数 - 换算显示 */}
                              <div className="space-y-0.5">
                                <div className="flex items-baseline gap-1">
                                  <span className="text-gray-400 text-[8px]">
                                    分配利润占
                                  </span>
                                  {editingCommissionField ===
                                  `L${displayLevel}-distributed` ? (
                                    <input
                                      type="number"
                                      value={editingValue}
                                      onChange={(e) =>
                                        setEditingValue(
                                          e.target.value,
                                        )
                                      }
                                      onBlur={() => {
                                        const newDistributed =
                                          Math.max(
                                            0,
                                            Math.min(
                                              100,
                                              parseFloat(
                                                editingValue,
                                              ) || 0,
                                            ),
                                          );
                                        // actualIndex=0→G5, actualIndex=1→G4
                                        if (actualIndex === 0) {
                                          setD5LevelCoefficient(
                                            Math.round(
                                              newDistributed,
                                            ),
                                          );
                                        } else {
                                          setD4LevelCoefficient(
                                            Math.round(
                                              newDistributed,
                                            ),
                                          );
                                        }
                                        setEditingCommissionField(null);
                                      }}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.currentTarget.blur();
                                        }
                                      }}
                                      autoFocus
                                      className="w-12 text-[9px] font-bold text-gray-600 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                    />
                                  ) : (
                                    <span
                                      className="text-[9px] font-bold text-gray-600 cursor-pointer"
                                      onClick={() => {
                                        setEditingCommissionField(
                                          `L${displayLevel}-distributed`,
                                        );
                                        setEditingValue(
                                          distributedProfitShare.toString(),
                                        );
                                      }}
                                    >
                                      {distributedProfitShare}%
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-gray-400 text-[8px]">
                                    总利润占
                                  </span>
                                  {editingCommissionField ===
                                  `L${displayLevel}-total` ? (
                                    <input
                                      type="number"
                                      value={editingValue}
                                      onChange={(e) =>
                                        setEditingValue(
                                          e.target.value,
                                        )
                                      }
                                      onBlur={() => {
                                        const newTotal =
                                          Math.max(
                                            0,
                                            Math.min(
                                              100,
                                              parseFloat(
                                                editingValue,
                                              ) || 0,
                                            ),
                                          );
                                        const newDistributed =
                                          (newTotal /
                                            (100 -
                                              platformProfitRetain)) *
                                          100;
                                        // actualIndex=0→G5, actualIndex=1→G4
                                        if (actualIndex === 0) {
                                          setD5LevelCoefficient(
                                            Math.round(
                                              newDistributed,
                                            ),
                                          );
                                        } else {
                                          setD4LevelCoefficient(
                                            Math.round(
                                              newDistributed,
                                            ),
                                          );
                                        }
                                        setEditingCommissionField(null);
                                      }}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.currentTarget.blur();
                                        }
                                      }}
                                      autoFocus
                                      className="w-12 text-[9px] font-bold text-gray-600 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                    />
                                  ) : (
                                    <span
                                      className="text-[9px] font-bold text-gray-600 cursor-pointer"
                                      onClick={() => {
                                        setEditingCommissionField(
                                          `L${displayLevel}-total`,
                                        );
                                        setEditingValue(
                                          currentProfitShare.toFixed(
                                            1,
                                          ),
                                        );
                                      }}
                                    >
                                      {currentProfitShare.toFixed(
                                        1,
                                      )}
                                      %
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-gray-400 text-[8px]">
                                    供货提点
                                  </span>
                                  {editingCommissionField ===
                                  `L${displayLevel}-transaction` ? (
                                    <input
                                      type="number"
                                      value={editingValue}
                                      onChange={(e) =>
                                        setEditingValue(
                                          e.target.value,
                                        )
                                      }
                                      onBlur={() => {
                                        const newSupplyPoint =
                                          Math.max(
                                            0,
                                            Math.min(
                                              100,
                                              parseFloat(
                                                editingValue,
                                              ) || 0,
                                            ),
                                          );
                                        // 供货提点 = 总利润占比 / (1 - 利润率)
                                        // 反推：总利润占比 = 供货提点 × (1 - 利润率)
                                        const newTotal =
                                          newSupplyPoint *
                                          ((100 -
                                            referenceProfitMargin) /
                                            100);
                                        const newDistributed =
                                          (newTotal /
                                            (100 -
                                              platformProfitRetain)) *
                                          100;
                                        // actualIndex=0→G5, actualIndex=1→G4
                                        if (actualIndex === 0) {
                                          setD5LevelCoefficient(
                                            Math.round(
                                              newDistributed,
                                            ),
                                          );
                                        } else {
                                          setD4LevelCoefficient(
                                            Math.round(
                                              newDistributed,
                                            ),
                                          );
                                        }
                                        setEditingCommissionField(null);
                                      }}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.currentTarget.blur();
                                        }
                                      }}
                                      autoFocus
                                      className="w-12 text-[9px] font-bold text-gray-600 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                    />
                                  ) : (
                                    <span
                                      className="text-[9px] font-bold text-gray-600 cursor-pointer"
                                      onClick={() => {
                                        setEditingCommissionField(
                                          `L${displayLevel}-transaction`,
                                        );
                                        // 计算供货提点 = 总利润占比 / (1 - 利润率)
                                        const supplyPointRate = (
                                          (currentProfitShare /
                                            (100 -
                                              referenceProfitMargin)) *
                                          100
                                        ).toFixed(1);
                                        setEditingValue(
                                          supplyPointRate,
                                        );
                                      }}
                                    >
                                      {(() => {
                                        // 供货提点 = 总利润占比 / (1 - 利润率)
                                        const supplyPointRate = (
                                          (currentProfitShare /
                                            (100 -
                                              referenceProfitMargin)) *
                                          100
                                        ).toFixed(1);
                                        return supplyPointRate;
                                      })()}
                                      %
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 招募权限配置区域 */}
                      <div className="bg-white/50 border-t-2 border-gray-200 p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-purple-600"  />
                            <span className="font-black text-gray-900 text-[12px]">
                              招募权限配置
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            {/* 允许招募平级 */}
                            <div className="flex items-center gap-1">
                              <span className="text-[#000000] text-[10px]">
                                平级
                              </span>
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...recruitmentPermissions[
                                        actualIndex
                                      ],
                                      allowSameLevel:
                                        !recruitmentPermissions[
                                          actualIndex
                                        ]?.allowSameLevel,
                                    },
                                  });
                                }}
                                className={`w-7 h-3.5 rounded-full transition-all relative ${
                                  recruitmentPermissions[
                                    actualIndex
                                  ]?.allowSameLevel
                                    ? "bg-[#CCFF00]"
                                    : "bg-gray-300"
                                }`}
                              >
                                <div
                                  className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow transition-all ${
                                    recruitmentPermissions[
                                      actualIndex
                                    ]?.allowSameLevel
                                      ? "left-[14px]"
                                      : "left-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                            {/* 允许招募高级 */}
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] text-[#000000]">
                                高级
                              </span>
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...recruitmentPermissions[
                                        actualIndex
                                      ],
                                      allowHigherLevel:
                                        !recruitmentPermissions[
                                          actualIndex
                                        ]?.allowHigherLevel,
                                    },
                                  });
                                }}
                                className={`w-7 h-3.5 rounded-full transition-all relative ${
                                  recruitmentPermissions[
                                    actualIndex
                                  ]?.allowHigherLevel
                                    ? "bg-[#CCFF00]"
                                    : "bg-gray-300"
                                }`}
                              >
                                <div
                                  className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow transition-all ${
                                    recruitmentPermissions[
                                      actualIndex
                                    ]?.allowHigherLevel
                                      ? "left-[14px]"
                                      : "left-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                            {/* 需要审核 */}
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] text-[#000000]">
                                审核
                              </span>
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...recruitmentPermissions[
                                        actualIndex
                                      ],
                                      requireReview:
                                        !recruitmentPermissions[
                                          actualIndex
                                        ]?.requireReview,
                                    },
                                  });
                                }}
                                className={`w-7 h-3.5 rounded-full transition-all relative ${
                                  recruitmentPermissions[
                                    actualIndex
                                  ]?.requireReview
                                    ? "bg-orange-400"
                                    : "bg-gray-300"
                                }`}
                              >
                                <div
                                  className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow transition-all ${
                                    recruitmentPermissions[
                                      actualIndex
                                    ]?.requireReview
                                      ? "left-[14px]"
                                      : "left-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 标题下方：可招募等级标签 + 审核状态标签 */}
                        {(() => {
                          const p =
                            recruitmentPermissions[actualIndex];
                          const names = [...LEVEL_NAMES_BY_INDEX];
                          const recruitableLevels: string[] =
                            [];
                          if (p?.allowSameLevel)
                            recruitableLevels.push(
                              names[actualIndex],
                            );
                          if (p?.allowHigherLevel) {
                            (
                              p?.allowedHigherLevels || []
                            ).forEach((l) =>
                              recruitableLevels.push(names[l]),
                            );
                          }
                          return (
                            <div className="flex items-center gap-1.5 flex-wrap mb-2">
                              <span className="text-[10px] font-bold text-gray-700">
                                可招募
                              </span>
                              {recruitableLevels.length > 0 ? (
                                recruitableLevels.map((lv) => {
                                  const lvIdx =
                                    names.indexOf(lv);
                                  const isSame =
                                    lvIdx === actualIndex;
                                  return (
                                    <button
                                      key={lv}
                                      onClick={() => {
                                        if (isSame) {
                                          setRecruitmentPermissions(
                                            {
                                              ...recruitmentPermissions,
                                              [actualIndex]: {
                                                ...p,
                                                allowSameLevel: false,
                                              },
                                            },
                                          );
                                        } else {
                                          const updated = (
                                            p?.allowedHigherLevels ||
                                            []
                                          ).filter(
                                            (l) => l !== lvIdx,
                                          );
                                          setRecruitmentPermissions(
                                            {
                                              ...recruitmentPermissions,
                                              [actualIndex]: {
                                                ...p,
                                                allowedHigherLevels:
                                                  updated,
                                              },
                                            },
                                          );
                                        }
                                      }}
                                      className="flex items-center gap-0.5 px-1.5 py-0.5 bg-[#CCFF00] text-black text-[9px] font-bold rounded border border-[#b8e600] hover:bg-[#b8e600] transition-all"
                                    >
                                      {lv}
                                      <X className="w-2.5 h-2.5"  />
                                    </button>
                                  );
                                })
                              ) : (
                                <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-[9px] font-bold rounded border border-red-200">
                                  无招募权限
                                </span>
                              )}
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...p,
                                      requireReview:
                                        !p?.requireReview,
                                    },
                                  });
                                }}
                                className={`flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-bold rounded border transition-all cursor-pointer ${
                                  p?.requireReview
                                    ? "bg-orange-100 text-orange-700 border-orange-300 hover:bg-orange-200"
                                    : "bg-green-100 text-green-700 border-green-300 hover:bg-green-200"
                                }`}
                              >
                                {p?.requireReview
                                  ? "🔍 需审核"
                                  : "⚡ 免审核"}
                              </button>
                            </div>
                          );
                        })()}

                        {/* 动态招募权限内容 - 纯文字说明 */}
                        {(() => {
                          const perm =
                            recruitmentPermissions[actualIndex];
                          const allLevelNames = [...LEVEL_NAMES_BY_INDEX];
                          const currentLevel = actualIndex;
                          const noPerm =
                            !perm?.allowSameLevel &&
                            !perm?.allowHigherLevel;

                          // 构建当前范围说明
                          const rangeParts: string[] = [];
                          if (perm?.allowSameLevel)
                            rangeParts.push(
                              allLevelNames[currentLevel],
                            );
                          if (
                            perm?.allowHigherLevel &&
                            (perm?.allowedHigherLevels
                              ?.length || 0) > 0
                          ) {
                            perm!.allowedHigherLevels!.forEach(
                              (l) =>
                                rangeParts.push(
                                  allLevelNames[l],
                                ),
                            );
                          }
                          const rangeText =
                            rangeParts.length > 0
                              ? rangeParts.join("、")
                              : "无";
                          const reviewText = perm?.requireReview
                            ? "需审核"
                            : "免审核";

                          if (noPerm) {
                            return (
                              <div className="bg-red-50 rounded-lg p-2.5 border border-red-200">
                                <div className="flex items-center gap-1.5">
                                  <AlertCircle className="w-3.5 h-3.5 text-red-500"  />
                                  <span className="text-[10px] font-bold text-red-700">
                                    🚫 禁止招募任何渠道商
                                  </span>
                                </div>
                                <div className="text-[8px] text-red-500 mt-1 ml-5">
                                  该等级不具备招募权限，无法发展下级渠道商
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div className="space-y-2">
                              {/* 招募范围汇总 */}
                              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-2.5 border border-purple-200">
                                <div className="font-bold text-gray-900 mb-1.5 text-[10px]">
                                  📋 当前可招募范围
                                </div>
                                <div className="text-[10px] text-gray-600 leading-relaxed space-y-1">
                                  {/* 可招募下级 - 有下级时才显示 */}
                                  {currentLevel > 0 && (
                                    <div>
                                      <span className="text-green-600">
                                        •
                                      </span>{" "}
                                      可招募下级：
                                      <span className="font-bold text-green-700">
                                        {allLevelNames
                                          .slice(
                                            0,
                                            currentLevel,
                                          )
                                          .join("、")}
                                      </span>
                                      （默认开放）
                                    </div>
                                  )}
                                  {/* 可招募平级 - 开启时才显示 */}
                                  {perm?.allowSameLevel && (
                                    <div>
                                      <span className="text-blue-600">
                                        •
                                      </span>{" "}
                                      可招募平级：
                                      <span className="font-bold text-blue-700">
                                        {
                                          allLevelNames[
                                            currentLevel
                                          ]
                                        }
                                      </span>
                                    </div>
                                  )}
                                  {/* 可招募高级 - 开启且有选中等级时才显示 */}
                                  {perm?.allowHigherLevel &&
                                    (perm?.allowedHigherLevels
                                      ?.length || 0) > 0 && (
                                      <div>
                                        <span className="text-purple-600">
                                          •
                                        </span>{" "}
                                        可招募高级：
                                        {perm!.allowedHigherLevels!.map(
                                          (l, i) => (
                                            <span key={l}>
                                              {i > 0 && "、"}
                                              <span className="font-bold text-purple-700">
                                                {
                                                  allLevelNames[
                                                    l
                                                  ]
                                                }
                                              </span>
                                            </span>
                                          ),
                                        )}
                                      </div>
                                    )}
                                  {/* 审核模式 */}
                                  <div>
                                    <span
                                      className={
                                        perm?.requireReview
                                          ? "text-orange-600"
                                          : "text-green-600"
                                      }
                                    >
                                      •
                                    </span>{" "}
                                    审核模式：
                                    <span
                                      className={`font-bold ${perm?.requireReview ? "text-orange-600" : "text-green-600"}`}
                                    >
                                      {perm?.requireReview
                                        ? "需平台审核通过后生效"
                                        : "免审核，即时生效"}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* 高级招募风险提示 */}
                              {perm?.allowHigherLevel &&
                                (perm?.allowedHigherLevels
                                  ?.length || 0) > 0 && (
                                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2">
                                    <div className="flex items-start gap-1.5">
                                      <AlertCircle className="w-3 h-3 text-yellow-600 flex-shrink-0 mt-0.5"  />
                                      <div className="text-[8px] text-yellow-700 leading-relaxed">
                                        <span className="font-bold">
                                          ⚠️ 越级招募提示：
                                        </span>
                                        允许{" "}
                                        {
                                          allLevelNames[
                                            currentLevel
                                          ]
                                        }{" "}
                                        招募高于自身的等级（
                                        {perm
                                          .allowedHigherLevels!.map(
                                            (l) =>
                                              allLevelNames[l],
                                          )
                                          .join("、")}
                                        ），请确保审核流程严格
                                      </div>
                                    </div>
                                  </div>
                                )}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* G1-G5招商分润计算器弹窗 */}
              <CommissionCalculatorModal
                show={showCommissionCalculator}
                onClose={() => setShowCommissionCalculator(false)}
                calcSupplyPrice={calcSupplyPrice}
                setCalcSupplyPrice={setCalcSupplyPrice}
                calcCommissionPool={calcCommissionPool}
                setCalcCommissionPool={setCalcCommissionPool}
                levels={levels}
              />

              {/* 利润占比配置弹窗 */}
              <AnimatePresence>
                {showProfitShareConfig && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center p-3"
                    onClick={() =>
                      setShowProfitShareConfig(false)
                    }
                  >
                    <motion.div
                      initial={{ scale: 0.9, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.9, y: 20 }}
                      className="bg-white rounded-3xl shadow-2xl max-w-md w-full"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* 弹窗头部 */}
                      <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4 rounded-t-3xl">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                              <PieChart className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="text-base font-black text-white">
                                利润占比配置
                              </div>
                              <div className="text-[9px] text-white/70">
                                设置招商分润池比例
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              setShowProfitShareConfig(false)
                            }
                            className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                          >
                            <X className="w-5 h-5 text-white"  />
                          </button>
                        </div>
                      </div>

                      {/* 弹窗内容 */}
                      <div className="p-5 space-y-4">
                        {/* 说明 */}
                        <div className="bg-purple-50 rounded-xl p-3 border border-purple-200">
                          <div className="text-[10px] text-purple-700 leading-relaxed">
                            💡{" "}
                            <span className="font-bold">
                              利润占比模式：
                            </span>
                            将平台每笔交易的利润按设定比例分配，部分给招商团队，部分平台保留
                          </div>
                        </div>

                        {/* 滑块配置 */}
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <label className="text-xs font-bold text-gray-700">
                              招商分润池占比
                            </label>
                            <div className="text-2xl font-black text-purple-600">
                              {profitShareRate}%
                            </div>
                          </div>

                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="5"
                            value={profitShareRate}
                            onChange={(e) => {
                              const newRate = Number(
                                e.target.value,
                              );
                              setProfitShareRate(newRate);
                              setPlatformRetainRate(
                                100 - newRate,
                              );
                            }}
                            className="w-full h-3 bg-gray-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-600 [&::-webkit-slider-thumb]:shadow-lg"
                          />

                          <div className="flex justify-between text-[9px] text-gray-400 font-bold mt-2">
                            <span>0%</span>
                            <span>50%</span>
                            <span>100%</span>
                          </div>
                        </div>

                        {/* 分配预览 */}
                        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
                          <div className="text-[10px] font-bold text-gray-900 mb-3">
                            分配预览
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between bg-white rounded-lg p-2.5 border border-purple-200">
                              <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-purple-600"  />
                                <span className="text-[10px] font-bold text-gray-700">
                                  招商分润池
                                </span>
                              </div>
                              <div className="text-lg font-black text-purple-600">
                                {profitShareRate}%
                              </div>
                            </div>

                            <div className="flex items-center justify-between bg-white rounded-lg p-2.5 border border-gray-300">
                              <div className="flex items-center gap-2">
                                <Building className="w-4 h-4 text-gray-600"  />
                                <span className="text-[10px] font-bold text-gray-700">
                                  平台自留
                                </span>
                              </div>
                              <div className="text-lg font-black text-gray-900">
                                {platformRetainRate}%
                              </div>
                            </div>
                          </div>

                          {/* 示例计算 */}
                          <div className="mt-3 pt-3 border-t border-purple-200">
                            <div className="text-[9px] text-gray-600 mb-2">
                              📊 示例计算
                            </div>
                            <div className="bg-white rounded-lg p-2 text-[9px] space-y-1">
                              <div className="flex justify-between">
                                <span className="text-gray-600">
                                  供应商交易产生利润
                                </span>
                                <span className="font-bold text-black">
                                  ¥1,000
                                </span>
                              </div>
                              <div className="flex justify-between text-purple-600">
                                <span>
                                  → 招商分润池 (
                                  {profitShareRate}%)
                                </span>
                                <span className="font-bold">
                                  ¥
                                  {(
                                    (1000 * profitShareRate) /
                                    100
                                  ).toFixed(0)}
                                </span>
                              </div>
                              <div className="flex justify-between text-gray-600">
                                <span>
                                  → 平台自留 (
                                  {platformRetainRate}%)
                                </span>
                                <span className="font-bold">
                                  ¥
                                  {(
                                    (1000 *
                                      platformRetainRate) /
                                    100
                                  ).toFixed(0)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 操作按钮 */}
                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() =>
                              setShowProfitShareConfig(false)
                            }
                            className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all"
                          >
                            取消
                          </button>
                          <button
                            onClick={() => {
                              toast.success(
                                `已保存：招商池${profitShareRate}% · 平台${platformRetainRate}%`,
                              );
                              setShowProfitShareConfig(false);
                            }}
                            className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-bold text-sm hover:shadow-lg transition-all"
                          >
                            保存配置
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 实时影响分析弹窗 */}
              <AnimatePresence>
                {showRealTimeAnalysis && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center p-3"
                    onClick={() =>
                      setShowRealTimeAnalysis(false)
                    }
                  >
                    <motion.div
                      initial={{ scale: 0.9, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.9, y: 20 }}
                      className="bg-white rounded-t-3xl rounded-b-2xl shadow-2xl w-full max-w-[420px] max-h-[82vh] overflow-hidden flex flex-col"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* 弹窗头部 */}
                      <div className="bg-gradient-to-r from-[#CCFF00] to-[#a8d600] p-4 flex-shrink-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
                              <BarChart3 className="w-5 h-5 text-black" />
                            </div>
                            <div>
                              <div className="text-base font-black text-black">
                                实时影响分析
                              </div>
                              <div className="text-[9px] text-black/70">
                                当前配置对招商体系的影响
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              setShowRealTimeAnalysis(false)
                            }
                            className="w-8 h-8 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-colors"
                          >
                            <X className="w-5 h-5 text-black"  />
                          </button>
                        </div>
                      </div>

                      {/* 弹窗内容 */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            ["G5 招商专员", "156人", "招募供应商 523家"],
                            ["G4 招商经理", "43人", "招募供应商 187家"],
                            ["累计分润支出", "128.5万", "近30天 +18.6%"],
                            ["活跃招商占比", "78.5%", "标准招商权限"],
                          ].map(([label, value, desc]) => (
                            <div
                              key={label}
                              className="rounded-xl bg-[#F7F8FA] border border-gray-100 p-3"
                            >
                              <div className="text-[9px] font-black text-gray-400">
                                {label}
                              </div>
                              <div className="mt-1 text-lg font-black text-gray-950">
                                {value}
                              </div>
                              <div className="mt-0.5 text-[8px] font-bold text-gray-400">
                                {desc}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="bg-white rounded-2xl p-3 border border-gray-100">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <BarChart3 className="w-4 h-4 text-[#9ec900]" />
                              <div className="text-xs font-black text-gray-950">
                                分润趋势
                              </div>
                            </div>
                            <div className="text-[9px] font-bold text-gray-400">
                              近6个月
                            </div>
                          </div>
                          <div className="flex items-end justify-between h-28 gap-1.5">
                            {[
                              ["1月", 42, 28],
                              ["2月", 52, 34],
                              ["3月", 48, 39],
                              ["4月", 66, 46],
                              ["5月", 72, 54],
                              ["6月", 86, 63],
                            ].map(([month, payout, supplier]) => (
                              <div
                                key={month}
                                className="flex-1 flex flex-col items-center gap-1"
                              >
                                <div className="h-20 w-full flex items-end justify-center gap-0.5">
                                  <div
                                    className="w-2.5 rounded-t bg-[#CCFF00]"
                                    style={{ height: `${payout}%` }}
                                  />
                                  <div
                                    className="w-2.5 rounded-t bg-purple-500"
                                    style={{ height: `${supplier}%` }}
                                  />
                                </div>
                                <span className="text-[8px] text-gray-500 font-bold">
                                  {month}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2 text-[9px]">
                            <div className="flex items-center gap-1.5">
                              <div className="w-2 h-2 bg-[#CCFF00] rounded-full" />
                              <span className="text-gray-600">
                                累计分润支出
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="w-2 h-2 bg-purple-500 rounded-full" />
                              <span className="text-gray-600">
                                招募供应商数
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-black rounded-2xl p-3 border border-[#CCFF00]/30">
                          <div className="flex items-center gap-2 mb-2">
                            <Target className="w-4 h-4 text-[#CCFF00]" />
                            <div className="text-xs font-black text-white">
                              供应商数量模拟
                            </div>
                            <div className="ml-auto text-sm font-black text-[#CCFF00]">
                              {selectedSupplierCount}家
                            </div>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="200"
                            step="10"
                            value={selectedSupplierCount}
                            onChange={(e) =>
                              setSelectedSupplierCount(Number(e.target.value))
                            }
                            className="w-full h-2 bg-white/15 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#CCFF00]"
                          />
                          <div className="mt-3 grid grid-cols-3 gap-2">
                            {[
                              [
                                "月分润支出",
                                `¥${(
                                  (calculatorAmount *
                                    0.05 *
                                    selectedSupplierCount) /
                                  10000
                                ).toFixed(1)}万`,
                              ],
                              [
                                "预计新增招商",
                                `${Math.floor(selectedSupplierCount * 1.5)}人`,
                              ],
                              [
                                "净利润预估",
                                `¥${(
                                  (calculatorAmount *
                                    0.95 *
                                    selectedSupplierCount) /
                                  10000
                                ).toFixed(1)}万`,
                              ],
                            ].map(([label, value]) => (
                              <div key={label} className="rounded-xl bg-white/10 px-2 py-2">
                                <div className="text-[8px] font-bold text-white/40">
                                  {label}
                                </div>
                                <div className="mt-1 text-[12px] font-black text-white">
                                  {value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-2xl bg-[#ECFFD0] border border-[#CCFF00]/60 p-3">
                          <div className="flex items-start gap-2">
                            <Sparkles className="w-4 h-4 text-[#6C8F00] mt-0.5" />
                            <div>
                              <div className="text-[11px] font-black text-gray-950">
                                配置建议
                              </div>
                              <div className="mt-1 text-[9px] font-bold text-gray-600 leading-relaxed">
                                G5 建议 3-5% 分润用于初期招募；G4 建议 5-8% 分润激励深度招商。当前策略建议保留审核复核，避免供应商质量波动。
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 底部按钮 */}
                      <div className="p-4 border-t border-gray-200 flex-shrink-0">
                        <button
                          onClick={() =>
                            setShowRealTimeAnalysis(false)
                          }
                          className="w-full py-2.5 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-[#CCFF00]/30 transition-all"
                        >
                          知道了
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 历史配置弹窗 */}
              <AnimatePresence>
                {showConfigHistory && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center p-3"
                    onClick={() => setShowConfigHistory(false)}
                  >
                    <motion.div
                      initial={{ scale: 0.9, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.9, y: 20 }}
                      className="bg-white rounded-t-3xl rounded-b-2xl shadow-2xl w-full max-w-[420px] max-h-[82vh] overflow-hidden flex flex-col"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* 弹窗头部 */}
                      <div className="bg-gradient-to-r from-[#CCFF00] to-[#a8d600] p-4 flex-shrink-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
                              <Clock className="w-5 h-5 text-black"  />
                            </div>
                            <div>
                              <div className="text-base font-black text-black">
                                历史配置
                              </div>
                              <div className="text-[9px] text-black/70">
                                查看配置修改记录
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              setShowConfigHistory(false)
                            }
                            className="w-8 h-8 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-colors"
                          >
                            <X className="w-5 h-5 text-black"  />
                          </button>
                        </div>
                      </div>

                      {/* 弹窗内容 */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-2">
                        {/* 配置记录列表 */}
                        {[
                          {
                            date: "2024-04-18 14:30",
                            operator: "系统管理员",
                            type: "升级条件调整",
                            changes: [
                              "G1直属供应商：5家→10家",
                              "G2团队总渠道：20个→30个",
                            ],
                            status: "current",
                          },
                          {
                            date: "2024-04-15 10:15",
                            operator: "张三",
                            type: "分润比例调整",
                            changes: [
                              "G1分润占比：30%→35%",
                              "G2分润占比：40%→45%",
                            ],
                            status: "history",
                          },
                          {
                            date: "2024-04-10 16:45",
                            operator: "李四",
                            type: "升级模式变更",
                            changes: [
                              "G3升级模式：自动→手动审核",
                            ],
                            status: "history",
                          },
                          {
                            date: "2024-04-05 09:20",
                            operator: "王五",
                            type: "新增团队条件",
                            changes: [
                              "新增：团队累计交易额条件",
                              "新增：优质下级数量条件",
                            ],
                            status: "history",
                          },
                          {
                            date: "2024-04-01 11:00",
                            operator: "系统管理员",
                            type: "初始配置",
                            changes: [
                              "创建G1-G5等级体系",
                              "设置基础升级条件",
                            ],
                            status: "history",
                          },
                        ].map((record, index) => (
                          <div
                            key={index}
                            className={`rounded-xl p-3 border-2 transition-all ${
                              record.status === "current"
                                ? "bg-gradient-to-br from-[#CCFF00]/20 to-[#CCFF00]/10 border-[#CCFF00]"
                                : "bg-gray-50 border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            {/* 记录头部 */}
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <div className="text-xs font-black text-gray-900">
                                    {record.type}
                                  </div>
                                  {record.status ===
                                    "current" && (
                                    <span className="px-1.5 py-0.5 bg-[#CCFF00] text-black text-[8px] font-bold rounded">
                                      当前配置
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 text-[9px] text-gray-500">
                                  <span className="flex items-center gap-0.5">
                                    <Calendar className="w-2.5 h-2.5"  />
                                    {record.date}
                                  </span>
                                  <span className="flex items-center gap-0.5">
                                    <User className="w-2.5 h-2.5"  />
                                    {record.operator}
                                  </span>
                                </div>
                              </div>
                              {record.status === "history" && (
                                <button className="px-2 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md text-[8px] font-bold transition-colors">
                                  恢复
                                </button>
                              )}
                            </div>

                            {/* 变更详情 */}
                            <div className="space-y-1">
                              {record.changes.map(
                                (change, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-start gap-1.5 text-[9px]"
                                  >
                                    <ChevronRight className="w-2.5 h-2.5 text-gray-400 mt-0.5 flex-shrink-0"  />
                                    <span className="text-gray-700">
                                      {change}
                                    </span>
                                  </div>
                                ),
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* 底部按钮 */}
                      <div className="p-4 border-t border-gray-200 flex-shrink-0">
                        <button
                          onClick={() =>
                            setShowConfigHistory(false)
                          }
                          className="w-full py-2.5 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-[#CCFF00]/30 transition-all"
                        >
                          关闭
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 帮助提示 - 保留轻提示，数据看板收进实时影响分析 */}
            {showHelpTip && (
              <div className="bg-[#ECFFD0] p-3 rounded-2xl border border-[#CCFF00]/50 relative">
                <button
                  onClick={() => setShowHelpTip(false)}
                  className="absolute top-2 right-2 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-all"
                >
                  <X className="w-3 h-3 text-gray-600"  />
                </button>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white/80 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-[#6C8F00]"  />
                  </div>
                  <div className="pr-6">
                    <h4 className="text-xs font-black text-gray-950 mb-1">
                      配置建议
                    </h4>
                    <p className="text-[10px] font-bold text-gray-600 leading-relaxed">
                      G5 适合 3-5% 初期招募，G4 适合 5-8% 深度招商。人数、供应商数和分润趋势已移入「实时影响分析」。
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {/* 公司角色配置 - 后3个等级 */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 whitespace-nowrap">
                  <Building className="w-4 h-4 text-[#5F7F00]"  />
                  公司角色等级 ({companyLevelRange})
                  <div className="relative">
                    <button
                      onClick={() =>
                        setLevelConfigHelpOpen(
                          (prev) => !prev,
                        )
                      }
                      className="w-4 h-4 rounded-full border border-gray-300 bg-white flex items-center justify-center text-[9px] text-gray-400 hover:border-[#CCFF00] hover:text-[#a8d600] transition-colors"
                    >
                      ?
                    </button>
                    <LevelConfigHelpModal
                      isOpen={levelConfigHelpOpen}
                      onClose={() => setLevelConfigHelpOpen(false)}
                      upgradeConditions={upgradeConditions}
                      recruitmentPermissions={recruitmentPermissions}
                      levelNamesByIndex={LEVEL_NAMES_BY_INDEX}
                      d1LevelCoefficient={d1LevelCoefficient}
                      d2LevelCoefficient={d2LevelCoefficient}
                      d3LevelCoefficient={d3LevelCoefficient}
                      d4LevelCoefficient={d4LevelCoefficient}
                      d5LevelCoefficient={d5LevelCoefficient}
                    />
                  </div>
                </h3>
                <div className="flex items-center gap-1.5 shrink-0">
                  {/* 权限预设下拉框 - 赛博朋克风格 */}
                  <div
                    className="relative"
                    ref={presetDropdownRef}
                  >
                    <button
                      onClick={() =>
                        setShowPresetDropdown(
                          !showPresetDropdown,
                        )
                      }
                      className="flex items-center gap-1 px-2 py-1.5 bg-black rounded-lg text-[9px] font-bold text-[#CCFF00] border border-[#CCFF00]/60 hover:border-[#CCFF00] hover:shadow-[0_0_8px_rgba(204,255,0,0.3)] transition-all"
                    >
                      <Sparkles className="w-3 h-3"  />
                      权限预设
                      <ChevronRight
                        className={`w-3 h-3 transition-transform ${showPresetDropdown ? "rotate-90" : ""}`}
                       />
                    </button>
                    {showPresetDropdown && (
                      <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-lg shadow-black/10 border border-gray-200 z-50 overflow-hidden">
                        {[
                          {
                            id: "conservative",
                            title: "保守模式",
                            desc: "禁止招募任何渠道商",
                            coef: [20, 30] as const,
                            sup: [5, 15] as const,
                          },
                          {
                            id: "strict",
                            title: "严格模式",
                            desc: "只允许招募平级，需审核",
                            coef: [30, 40] as const,
                            sup: [8, 20] as const,
                          },
                          {
                            id: "balanced",
                            title: "平衡模式",
                            desc: "允许平级和高级，需审核",
                            coef: [40, 50] as const,
                            sup: [3, 10] as const,
                          },
                          {
                            id: "open",
                            title: "开放模式",
                            desc: "允许平级和高级，无需审核",
                            coef: [55, 65] as const,
                            sup: [1, 5] as const,
                          },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => {
                              setSelectedPreset(opt.id);
                              setShowPresetDropdown(false);
                              // 招商预设：coef[0]→G5(招商专员)，coef[1]→G4(招商经理)
                              setD5LevelCoefficient(
                                opt.coef[0],
                              );
                              setD4LevelCoefficient(
                                opt.coef[1],
                              );
                              setUpgradeConditions(
                                (prev) => ({
                                  ...prev,
                                  0: {
                                    ...prev[0],
                                    supplierCount: opt.sup[0],
                                  },
                                  1: {
                                    ...prev[1],
                                    supplierCount: opt.sup[1],
                                  },
                                }),
                              );
                              // 联动更新招募权限配置
                              const recruitPresets: Record<
                                string,
                                {
                                  allowSameLevel: boolean;
                                  allowHigherLevel: boolean;
                                  requireReview: boolean;
                                }
                              > = {
                                conservative: {
                                  allowSameLevel: false,
                                  allowHigherLevel: false,
                                  requireReview: true,
                                },
                                strict: {
                                  allowSameLevel: true,
                                  allowHigherLevel: false,
                                  requireReview: true,
                                },
                                balanced: {
                                  allowSameLevel: true,
                                  allowHigherLevel: true,
                                  requireReview: true,
                                },
                                open: {
                                  allowSameLevel: true,
                                  allowHigherLevel: true,
                                  requireReview: false,
                                },
                              };
                              const preset =
                                recruitPresets[opt.id];
                              const newPerms: typeof recruitmentPermissions =
                                {};
                              // 招商等级：G5(原G1, actualIndex=0), G4(原G2, actualIndex=1)
                              [0, 1].forEach((actualIdx) => {
                                const higherLevels =
                                  preset.allowHigherLevel
                                    ? Array.from(
                                        { length: 5 },
                                        (__, l) => l,
                                      ).filter(
                                        (l) => l > actualIdx,
                                      )
                                    : [];
                                newPerms[actualIdx] = {
                                  ...recruitmentPermissions[
                                    actualIdx
                                  ],
                                  allowSameLevel:
                                    preset.allowSameLevel,
                                  allowHigherLevel:
                                    preset.allowHigherLevel,
                                  requireReview:
                                    preset.requireReview,
                                  allowedHigherLevels:
                                    higherLevels,
                                };
                              });
                              // 合并：仅覆盖招商等级槽位 [0,1]，
                              // 不影响公司角色 [2,3,4] 的权限。
                              setRecruitmentPermissions({
                                ...recruitmentPermissions,
                                ...newPerms,
                              });
                              toast.success(
                                `已应用「${opt.title}」预设方案`,
                              );
                            }}
                            className={`w-full px-3 py-2.5 text-left transition-all border-b border-gray-100 last:border-b-0 ${
                              selectedPreset === opt.id
                                ? "bg-[#CCFF00]/10"
                                : "hover:bg-gray-50"
                            }`}
                          >
                            <div className="flex items-center gap-1.5">
                              <div
                                className={`w-1.5 h-1.5 rounded-full ${selectedPreset === opt.id ? "bg-[#CCFF00]" : "bg-gray-300"}`}
                              ></div>
                              <span className="text-[11px] font-bold text-gray-900">
                                {opt.title}
                              </span>
                            </div>
                            <div className="text-[9px] text-gray-400 mt-0.5 pl-3">
                              {opt.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* 升级条件配置按钮 - 赛博朋克风格 */}
                  <button
                    onClick={() => {
                      setUpgradeRuleInitialTab("company");
                      setShowUpgradeRuleModal(true);
                    }}
                    className="flex items-center gap-1 px-2 py-1.5 bg-[#CCFF00] rounded-lg text-[9px] font-bold text-black hover:shadow-[0_0_12px_rgba(204,255,0,0.4)] transition-all"
                  >
                    <Settings className="w-3 h-3"  />
                    升级条件
                  </button>
                </div>
              </div>
              <div className="space-y-2 mb-3">
                <div className="bg-gradient-to-r from-[#CCFF00]/5 to-transparent rounded-lg p-2.5 border border-[#CCFF00]/20">
                  <div className="text-[10px] text-gray-700 mb-2">
                    <span className="font-bold text-gray-900">
                      {companyLevelRange} 为公司角色
                    </span>
                    ，承接内部管理收益，负责平台级利益分配、机制稳定、供应商管理、商品审核等
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <CheckCircle className="w-3 h-3 text-[#5F7F00] flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          内部分配：
                        </span>
                        公司角色承接平台内部管理收益，按配置比例从
                        <span className="font-bold text-gray-900">
                          平台留存利润
                        </span>
                        中分配
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <TrendingUp className="w-3 h-3 text-[#5F7F00] flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          角色职责：
                        </span>
                        {companyLevelRange} 负责平台策略、招商机制、供应商准入和货盘审核等
                        <span className="font-bold text-gray-900">
                          管理动作
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <Users className="w-3 h-3 text-[#5F7F00] flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          权限联动：
                        </span>
                        可与供应商管理、招募配置、商品审核权限联动，形成平台内部
                        <span className="font-bold text-gray-900">
                          管理层级
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 text-[9px] text-gray-600">
                      <AlertCircle className="w-3 h-3 text-orange-600 flex-shrink-0 mt-0.5"  />
                      <div>
                        <span className="font-bold text-gray-800">
                          设置建议：
                        </span>
                        分配比例需兼顾
                        <span className="font-bold text-orange-600">
                          管理激励
                        </span>
                        与
                        <span className="font-bold text-orange-600">
                          平台利润留存
                        </span>
                        ，建议 {companyLevelRange} 形成清晰梯度
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {companyLevels.map((level, index) => {
                  // 公司角色等级编号：G1（index=0）、G2（index=1）、G3（index=2）
                  // companyLevels[0]=levels[4]=平台总裁(G1), companyLevels[1]=levels[3]=选品总监(G2), companyLevels[2]=levels[2]=招商主席(G3)
                  const displayLevel = 1 + index; // index=0→G1, index=1→G2, index=2→G3
                  // 存储索引与 levels[] 一致（自下而上）：G1=4, G2=3, G3=2
                  const actualIndex = 4 - index;
                  // 获取层级分润系数（核心参数）= 分配利润占比
                  // 按显示的 G 等级取对应系数：G1→g1, G2→g2, G3→g3
                  const levelCoefficient =
                    displayLevel === 1
                      ? d1LevelCoefficient
                      : displayLevel === 2
                        ? d2LevelCoefficient
                        : d3LevelCoefficient;
                  // 分配利润占比 = 层级分润系数（同一个值）
                  const distributedProfitShare =
                    levelCoefficient;
                  // 总利润占比 = 分配利润占比 × (剩余利润/总利润)
                  const currentProfitShare =
                    (distributedProfitShare / 100) *
                    (100 - platformProfitRetain);
                  // 供货提点 = 总利润占比 ÷ (1 - 利润率)
                  const supplyPointRate = getSupplyPointRate(
                    currentProfitShare,
                  );

                  return (
                    <div
                      key={level.id}
                      className="bg-gray-50 rounded-xl p-3"
                    >
                      <div className="flex items-center justify-between">
                        {/* 左侧：等级信息 */}
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden ${
                              index === 0
                                ? "bg-gradient-to-br from-pink-400 to-pink-600 shadow-lg shadow-pink-400/30"
                                : index === 1
                                  ? "bg-gradient-to-br from-purple-400 to-purple-600 shadow-lg shadow-purple-400/30"
                                  : "bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-400/30"
                            }`}
                          >
                            <span className="text-sm font-black relative z-10 text-white">
                              {levelPrefix}{displayLevel}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                          </div>
                          <div>
                            <div className="font-bold text-gray-900 text-[16px]">
                              {level.name}
                            </div>
                            <div className="text-[9px] text-gray-500">
                              业绩: ¥
                              {level.minRevenue?.toLocaleString() ||
                                0}
                            </div>
                          </div>
                        </div>

                        {/* 右侧：层级分润系数（核心参数）+ 辅助参数 */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-3">
                            {/* 左侧：核心参数 - 层级分润系数 */}
                            <div className="text-center">
                              {editingCommissionField ===
                              `G${displayLevel}-coefficient` ? (
                                <input
                                  type="number"
                                  value={editingValue}
                                  onChange={(e) =>
                                    setEditingValue(
                                      e.target.value,
                                    )
                                  }
                                  onBlur={() => {
                                    const newCoef = Math.max(
                                      0,
                                      Math.min(
                                        100,
                                        parseInt(
                                          editingValue,
                                        ) || 0,
                                      ),
                                    );
                                    if (displayLevel === 1) {
                                      setD1LevelCoefficient(
                                        newCoef,
                                      );
                                    } else if (
                                      displayLevel === 2
                                    ) {
                                      setD2LevelCoefficient(
                                        newCoef,
                                      );
                                    } else {
                                      setD3LevelCoefficient(
                                        newCoef,
                                      );
                                    }
                                    setEditingCommissionField(null);
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      e.currentTarget.blur();
                                    } else if (e.key === "Escape") {
                                      setEditingCommissionField(null);
                                    }
                                  }}
                                  autoFocus
                                  className="w-16 text-lg font-black text-black leading-none mb-0.5 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                />
                              ) : (
                                <div
                                  className="text-lg font-black text-black leading-none mb-0.5 cursor-pointer hover:text-[#6d8a00] transition-colors"
                                  onClick={() => {
                                    setEditingCommissionField(
                                      `G${displayLevel}-coefficient`,
                                    );
                                    setEditingValue(
                                      levelCoefficient.toString(),
                                    );
                                  }}
                                >
                                  {levelCoefficient}%
                                </div>
                              )}
                              <div className="text-[7px] text-gray-500 whitespace-nowrap">
                                层级分润系数
                              </div>
                            </div>

                            {/* 分隔线 */}
                            <div className="w-px h-10 bg-gray-300"></div>

                            {/* 右侧：辅助参数 - 换算显示 */}
                            <div className="space-y-0.5">
                              <div className="flex items-baseline gap-1">
                                <span className="text-[7px] text-gray-400">
                                  分配利润占
                                </span>
                                {editingCommissionField ===
                                `G${displayLevel}-distributed` ? (
                                  <input
                                    type="number"
                                    value={editingValue}
                                    onChange={(e) =>
                                      setEditingValue(
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => {
                                      const newCoef = Math.max(
                                        0,
                                        Math.min(
                                          100,
                                          parseFloat(
                                            editingValue,
                                          ) || 0,
                                        ),
                                      );
                                      // 按显示的 G 等级写入对应系数：G1→g1, G2→g2, G3→g3
                                      if (displayLevel === 1) {
                                        setD1LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      } else if (
                                        displayLevel === 2
                                      ) {
                                        setD2LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      } else {
                                        setD3LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      }
                                      setEditingCommissionField(null);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.currentTarget.blur();
                                      }
                                    }}
                                    autoFocus
                                    className="w-12 text-[9px] font-bold text-gray-600 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                  />
                                ) : (
                                  <span
                                    className="text-[9px] font-bold text-gray-600 cursor-pointer"
                                    onClick={() => {
                                      setEditingCommissionField(
                                        `G${displayLevel}-distributed`,
                                      );
                                      setEditingValue(
                                        distributedProfitShare.toString(),
                                      );
                                    }}
                                  >
                                    {distributedProfitShare}%
                                  </span>
                                )}
                              </div>
                              <div className="flex items-baseline gap-1">
                                <span className="text-[7px] text-gray-400">
                                  总利润占
                                </span>
                                {editingCommissionField ===
                                `G${displayLevel}-total` ? (
                                  <input
                                    type="number"
                                    value={editingValue}
                                    onChange={(e) =>
                                      setEditingValue(
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => {
                                      const newTotal = Math.max(
                                        0,
                                        Math.min(
                                          100,
                                          parseFloat(
                                            editingValue,
                                          ) || 0,
                                        ),
                                      );
                                      const newCoef =
                                        (newTotal /
                                          (100 -
                                            platformProfitRetain)) *
                                        100;
                                      // 按显示的 G 等级写入对应系数：G1→g1, G2→g2, G3→g3
                                      if (displayLevel === 1) {
                                        setD1LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      } else if (
                                        displayLevel === 2
                                      ) {
                                        setD2LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      } else {
                                        setD3LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      }
                                      setEditingCommissionField(null);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.currentTarget.blur();
                                      }
                                    }}
                                    autoFocus
                                    className="w-12 text-[9px] font-bold text-gray-600 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                  />
                                ) : (
                                  <span
                                    className="text-[9px] font-bold text-gray-600 cursor-pointer"
                                    onClick={() => {
                                      setEditingCommissionField(
                                        `G${displayLevel}-total`,
                                      );
                                      setEditingValue(
                                        currentProfitShare.toFixed(
                                          1,
                                        ),
                                      );
                                    }}
                                  >
                                    {currentProfitShare.toFixed(
                                      1,
                                    )}
                                    %
                                  </span>
                                )}
                              </div>
                              <div className="flex items-baseline gap-1">
                                <span className="text-[7px] text-gray-400">
                                  供货提点
                                </span>
                                {editingCommissionField ===
                                `G${displayLevel}-transaction` ? (
                                  <input
                                    type="number"
                                    value={editingValue}
                                    onChange={(e) =>
                                      setEditingValue(
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => {
                                      const newSupplyPoint =
                                        Math.max(
                                          0,
                                          Math.min(
                                            100,
                                            parseFloat(
                                              editingValue,
                                            ) || 0,
                                          ),
                                        );
                                      // 供货提点 = 总利润占比 / (1 - 利润率)
                                      // 反推：总利润占比 = 供货提点 × (1 - 利润率)
                                      const newTotal =
                                        newSupplyPoint *
                                        ((100 - referenceProfitMargin) /
                                          100);
                                      const newCoef =
                                        (newTotal /
                                          (100 -
                                            platformProfitRetain)) *
                                        100;
                                      // 按显示的 G 等级写入对应系数：G1→g1, G2→g2, G3→g3
                                      if (displayLevel === 1) {
                                        setD1LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      } else if (
                                        displayLevel === 2
                                      ) {
                                        setD2LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      } else {
                                        setD3LevelCoefficient(
                                          Math.round(newCoef),
                                        );
                                      }
                                      setEditingCommissionField(null);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.currentTarget.blur();
                                      }
                                    }}
                                    autoFocus
                                    className="w-12 text-[9px] font-bold text-gray-600 text-center bg-yellow-50 border border-[#CCFF00] rounded px-1"
                                  />
                                ) : (
                                  <span
                                    className="text-[9px] font-bold text-gray-600 cursor-pointer"
                                    onClick={() => {
                                      setEditingCommissionField(
                                        `G${displayLevel}-transaction`,
                                      );
                                      setEditingValue(
                                        supplyPointRate,
                                      );
                                    }}
                                  >
                                    {supplyPointRate}%
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 权限说明 */}
                      <div className="bg-white rounded-lg p-2 mt-2">
                        <div className="text-[10px] text-gray-600 font-bold mb-1">
                          核心权限
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {index === 0 && (
                            <>
                              <span className="text-[8px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                订单处理
                              </span>
                              <span className="text-[8px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                客服支持
                              </span>
                            </>
                          )}
                          {index === 1 && (
                            <>
                              <span className="text-[8px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                供应商管理
                              </span>
                              <span className="text-[8px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                商品审核
                              </span>
                            </>
                          )}
                          {index === 2 && (
                            <>
                              <span className="text-[8px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                全局管理
                              </span>
                              <span className="text-[8px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                财务审核
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* 招募权限配置区域 */}
                      <div className="bg-white/50 border-t-2 border-gray-200 p-3 mt-2">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-purple-600"  />
                            <span className="font-black text-gray-900 text-[12px]">
                              招募权限配置
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            {/* 允许招募平级 */}
                            <div className="flex items-center gap-1">
                              <span className="text-[#000000] text-[10px]">
                                平级
                              </span>
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...recruitmentPermissions[
                                        actualIndex
                                      ],
                                      allowSameLevel:
                                        !recruitmentPermissions[
                                          actualIndex
                                        ]?.allowSameLevel,
                                    },
                                  });
                                }}
                                className={`w-7 h-3.5 rounded-full transition-all relative ${
                                  recruitmentPermissions[
                                    actualIndex
                                  ]?.allowSameLevel
                                    ? "bg-[#CCFF00]"
                                    : "bg-gray-300"
                                }`}
                              >
                                <div
                                  className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow transition-all ${
                                    recruitmentPermissions[
                                      actualIndex
                                    ]?.allowSameLevel
                                      ? "left-[14px]"
                                      : "left-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                            {/* 允许招募高级 */}
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] text-[#000000]">
                                高级
                              </span>
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...recruitmentPermissions[
                                        actualIndex
                                      ],
                                      allowHigherLevel:
                                        !recruitmentPermissions[
                                          actualIndex
                                        ]?.allowHigherLevel,
                                    },
                                  });
                                }}
                                className={`w-7 h-3.5 rounded-full transition-all relative ${
                                  recruitmentPermissions[
                                    actualIndex
                                  ]?.allowHigherLevel
                                    ? "bg-[#CCFF00]"
                                    : "bg-gray-300"
                                }`}
                              >
                                <div
                                  className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow transition-all ${
                                    recruitmentPermissions[
                                      actualIndex
                                    ]?.allowHigherLevel
                                      ? "left-[14px]"
                                      : "left-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                            {/* 需要审核 */}
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] text-[#000000]">
                                审核
                              </span>
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...recruitmentPermissions[
                                        actualIndex
                                      ],
                                      requireReview:
                                        !recruitmentPermissions[
                                          actualIndex
                                        ]?.requireReview,
                                    },
                                  });
                                }}
                                className={`w-7 h-3.5 rounded-full transition-all relative ${
                                  recruitmentPermissions[
                                    actualIndex
                                  ]?.requireReview
                                    ? "bg-orange-400"
                                    : "bg-gray-300"
                                }`}
                              >
                                <div
                                  className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow transition-all ${
                                    recruitmentPermissions[
                                      actualIndex
                                    ]?.requireReview
                                      ? "left-[14px]"
                                      : "left-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 标题下方：可招募等级标签 + 审核状态标签 */}
                        {(() => {
                          const p =
                            recruitmentPermissions[actualIndex];
                          const names = [...LEVEL_NAMES_BY_INDEX];
                          const recruitableLevels: string[] =
                            [];
                          if (p?.allowSameLevel)
                            recruitableLevels.push(
                              names[actualIndex],
                            );
                          if (p?.allowHigherLevel) {
                            (
                              p?.allowedHigherLevels || []
                            ).forEach((l) =>
                              recruitableLevels.push(names[l]),
                            );
                          }
                          return (
                            <div className="flex items-center gap-1.5 flex-wrap mb-2">
                              <span className="text-[10px] font-bold text-gray-700">
                                可招募
                              </span>
                              {recruitableLevels.length > 0 ? (
                                recruitableLevels.map((lv) => {
                                  const lvIdx =
                                    names.indexOf(lv);
                                  const isSame =
                                    lvIdx === actualIndex;
                                  return (
                                    <button
                                      key={lv}
                                      onClick={() => {
                                        if (isSame) {
                                          setRecruitmentPermissions(
                                            {
                                              ...recruitmentPermissions,
                                              [actualIndex]: {
                                                ...p,
                                                allowSameLevel: false,
                                              },
                                            },
                                          );
                                        } else {
                                          const updated = (
                                            p?.allowedHigherLevels ||
                                            []
                                          ).filter(
                                            (l) => l !== lvIdx,
                                          );
                                          setRecruitmentPermissions(
                                            {
                                              ...recruitmentPermissions,
                                              [actualIndex]: {
                                                ...p,
                                                allowedHigherLevels:
                                                  updated,
                                              },
                                            },
                                          );
                                        }
                                      }}
                                      className="flex items-center gap-0.5 px-1.5 py-0.5 bg-[#CCFF00] text-black text-[9px] font-bold rounded border border-[#b8e600] hover:bg-[#b8e600] transition-all"
                                    >
                                      {lv}
                                      <X className="w-2.5 h-2.5"  />
                                    </button>
                                  );
                                })
                              ) : (
                                <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-[9px] font-bold rounded border border-red-200">
                                  无招募权限
                                </span>
                              )}
                              <button
                                onClick={() => {
                                  setRecruitmentPermissions({
                                    ...recruitmentPermissions,
                                    [actualIndex]: {
                                      ...p,
                                      requireReview:
                                        !p?.requireReview,
                                    },
                                  });
                                }}
                                className={`flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-bold rounded border transition-all cursor-pointer ${
                                  p?.requireReview
                                    ? "bg-orange-100 text-orange-700 border-orange-300 hover:bg-orange-200"
                                    : "bg-green-100 text-green-700 border-green-300 hover:bg-green-200"
                                }`}
                              >
                                {p?.requireReview
                                  ? "🔍 需审核"
                                  : "⚡ 免审核"}
                              </button>
                            </div>
                          );
                        })()}

                        {/* 动态招募权限内容 - 纯文字说明 */}
                        {(() => {
                          const perm =
                            recruitmentPermissions[actualIndex];
                          const allLevelNames = [...LEVEL_NAMES_BY_INDEX];
                          const currentLevel = actualIndex;
                          const noPerm =
                            !perm?.allowSameLevel &&
                            !perm?.allowHigherLevel;

                          if (noPerm) {
                            return (
                              <div className="bg-red-50 rounded-lg p-2.5 border border-red-200">
                                <div className="flex items-center gap-1.5">
                                  <AlertCircle className="w-3.5 h-3.5 text-red-500"  />
                                  <span className="text-[10px] font-bold text-red-700">
                                    🚫 禁止招募任何渠道商
                                  </span>
                                </div>
                                <div className="text-[8px] text-red-500 mt-1 ml-5">
                                  该等级不具备招募权限，无法发展下级渠道商
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div className="space-y-2">
                              {/* 招募范围汇总 */}
                              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-2.5 border border-purple-200">
                                <div className="font-bold text-gray-900 mb-1.5 text-[10px]">
                                  📋 当前可招募范围
                                </div>
                                <div className="text-[10px] text-gray-600 leading-relaxed space-y-1">
                                  {/* 可招募下级 - 有下级时才显示 */}
                                  {currentLevel > 0 && (
                                    <div>
                                      <span className="text-green-600">
                                        •
                                      </span>{" "}
                                      可招募下级：
                                      <span className="font-bold text-green-700">
                                        {allLevelNames
                                          .slice(
                                            0,
                                            currentLevel,
                                          )
                                          .join("、")}
                                      </span>
                                      （默认开放）
                                    </div>
                                  )}
                                  {/* 可招募平级 - 开启时才显示 */}
                                  {perm?.allowSameLevel && (
                                    <div>
                                      <span className="text-blue-600">
                                        •
                                      </span>{" "}
                                      可招募平级：
                                      <span className="font-bold text-blue-700">
                                        {
                                          allLevelNames[
                                            currentLevel
                                          ]
                                        }
                                      </span>
                                    </div>
                                  )}
                                  {/* 可招募高级 - 开启且有选中等级时才显示 */}
                                  {perm?.allowHigherLevel &&
                                    (perm?.allowedHigherLevels
                                      ?.length || 0) > 0 && (
                                      <div>
                                        <span className="text-purple-600">
                                          •
                                        </span>{" "}
                                        可招募高级：
                                        {perm!.allowedHigherLevels!.map(
                                          (l, i) => (
                                            <span key={l}>
                                              {i > 0 && "、"}
                                              <span className="font-bold text-purple-700">
                                                {
                                                  allLevelNames[
                                                    l
                                                  ]
                                                }
                                              </span>
                                            </span>
                                          ),
                                        )}
                                      </div>
                                    )}
                                  {/* 审核模式 */}
                                  <div>
                                    <span
                                      className={
                                        perm?.requireReview
                                          ? "text-orange-600"
                                          : "text-green-600"
                                      }
                                    >
                                      •
                                    </span>{" "}
                                    审核模式：
                                    <span
                                      className={`font-bold ${perm?.requireReview ? "text-orange-600" : "text-green-600"}`}
                                    >
                                      {perm?.requireReview
                                        ? "需平台审核通过后生效"
                                        : "免审核，即时生效"}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* 高级招募风险提示 */}
                              {perm?.allowHigherLevel &&
                                (perm?.allowedHigherLevels
                                  ?.length || 0) > 0 && (
                                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2">
                                    <div className="flex items-start gap-1.5">
                                      <AlertCircle className="w-3 h-3 text-yellow-600 flex-shrink-0 mt-0.5"  />
                                      <div className="text-[8px] text-yellow-700 leading-relaxed">
                                        <span className="font-bold">
                                          ⚠️ 越级招募提示：
                                        </span>
                                        允许{" "}
                                        {
                                          allLevelNames[
                                            currentLevel
                                          ]
                                        }{" "}
                                        招募高于自身的等级（
                                        {perm
                                          .allowedHigherLevels!.map(
                                            (l) =>
                                              allLevelNames[l],
                                          )
                                          .join("、")}
                                        ），请确保审核流程严格
                                      </div>
                                    </div>
                                  </div>
                                )}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </>
        )}

      </div>

      {/* 操作按钮区 */}
      <div className="shrink-0 px-4 pt-2 pb-3 bg-[#F5F7F9]/95 backdrop-blur-md border-t border-gray-100">
        {isRecruitConfig ? (
          <div className="mt-1 grid grid-cols-3 items-center gap-2">
            <button
              onClick={() => {
                if (confirm("确定要重置为默认配置吗？")) {
                  toast.success("已重置为默认配置");
                }
              }}
              className="h-10 rounded-xl bg-red-500 text-white font-black text-xs transition-all active:scale-[0.98]"
            >
              重置配置
            </button>
            <button
              onClick={() => {
                saveCurrentTemplate();
              }}
              className="h-10 rounded-xl bg-black text-[#CCFF00] font-black text-xs transition-all active:scale-[0.98]"
            >
              保存为模板
            </button>
            <button
              onClick={() => toast.success("招募配置已保存！")}
              className="h-10 rounded-xl bg-[#CCFF00] text-black font-black text-sm transition-all active:scale-[0.98]"
            >
              保存配置
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-[0.9fr_1fr_1.25fr] items-center gap-2">
            {/* 重置配置 - 左侧，低调 */}
            <button
              onClick={() => {
                if (confirm("确定要重置为默认配置吗？")) {
                  toast.success("已重置为默认配置");
                }
              }}
              className="h-11 rounded-xl bg-white border border-gray-200 text-gray-500 font-black text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5"  />
              重置配置
            </button>

            {/* 保存为模板 - 中间，次要 */}
            <button
              onClick={() => {
                saveCurrentTemplate();
              }}
              className="h-11 rounded-xl bg-white border border-gray-200 text-gray-950 font-black text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5 text-[#7EA000]"  />
              保存为模板
            </button>

            {/* 保存配置 - 右侧，主按钮，最突出 */}
            <button
              onClick={() => toast.success("分润配置已保存！")}
              className="h-11 rounded-xl bg-[#CCFF00] text-black font-black text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4"  />
              保存配置
            </button>
          </div>
        )}
      </div>
      <AnimatePresence>
        {recruitPanelMeta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm flex items-end justify-center p-3"
            onClick={() => setActiveRecruitPanel(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="w-full max-w-[420px] bg-[#F5F7F9] rounded-t-[24px] rounded-b-2xl p-4 max-h-[82vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-black text-[#CCFF00] flex items-center justify-center">
                    <recruitPanelMeta.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-gray-950">
                      {recruitPanelMeta.title}
                    </div>
                    <div className="text-[10px] font-bold text-gray-400">
                      {recruitPanelMeta.subtitle}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRecruitPanel(null)}
                  className="w-8 h-8 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                {recruitPanelMeta.rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="bg-white rounded-xl border border-gray-100 p-3 flex items-start justify-between gap-3"
                  >
                    <div className="text-[10px] font-black text-gray-400 shrink-0">
                      {label}
                    </div>
                    <div className="text-[11px] font-bold text-gray-900 text-right leading-relaxed">
                      {value}
                    </div>
                  </div>
                ))}
              </div>

              {activeRecruitPanel === "rules" && (
                <div className="mt-3 space-y-3">
                  <div className="bg-white rounded-xl border border-gray-100 p-3">
                    <div className="text-[11px] font-black text-gray-950 mb-2">
                      招募生效流程
                    </div>
                    <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1">
                      {["配置规则", "生成链接", "供应商注册", "进入审核"].map((step, index) => (
                        <>
                          <div
                            key={step}
                            className="rounded-lg bg-[#F7F8FA] px-1.5 py-2 text-center text-[8px] font-black text-gray-700"
                          >
                            {step}
                          </div>
                          {index < 3 && (
                            <ChevronRight
                              key={`${step}-arrow`}
                              className="w-3 h-3 text-[#9ec900]"
                            />
                          )}
                        </>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#ECFFD0] border border-[#CCFF00]/50 p-3">
                    <div className="text-[10px] font-black text-[#5F8500]">
                      规则页只展示机制口径
                    </div>
                    <div className="mt-1 text-[9px] font-bold text-[#5F8500]/70 leading-relaxed">
                      邀请链接生成、供应商审核和供应商列表仍回到供应商管理页面处理，避免规则说明和业务操作混在一起。
                    </div>
                  </div>
                </div>
              )}

              {activeRecruitPanel === "commission" && (
                <div className="mt-3 space-y-3">
                  <div className="rounded-xl bg-black p-3 border border-[#CCFF00]/30">
                    <div className="text-[10px] font-black text-[#CCFF00] mb-1">
                      分佣计算优先级
                    </div>
                    <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
                      <div className="rounded-lg bg-white/10 px-2 py-2 text-center text-[9px] font-bold text-white">
                        商品级
                      </div>
                      <ChevronRight className="w-3 h-3 text-[#CCFF00]" />
                      <div className="rounded-lg bg-white/10 px-2 py-2 text-center text-[9px] font-bold text-white">
                        供应商模板
                      </div>
                      <ChevronRight className="w-3 h-3 text-[#CCFF00]" />
                      <div className="rounded-lg bg-white/10 px-2 py-2 text-center text-[9px] font-bold text-white">
                        平台默认
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-gray-100 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[11px] font-black text-gray-950">
                        默认分佣模板
                      </div>
                      <div className="text-[9px] font-bold text-gray-400">
                        供应商招募默认值
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        ["standard", "标准品", "70%池"],
                        ["profit", "利润品", "高分佣"],
                        ["traffic", "引流品", "低佣金"],
                      ].map(([id, title, desc]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveRecruitCommissionTemplate(id)}
                          className={`rounded-xl border px-2 py-2 text-left ${
                            activeRecruitCommissionTemplate === id
                              ? "bg-black border-black text-[#CCFF00]"
                              : "bg-gray-50 border-gray-100 text-gray-900"
                          }`}
                        >
                          <div className="text-[10px] font-black">{title}</div>
                          <div className="mt-0.5 text-[8px] font-bold opacity-60">{desc}</div>
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 rounded-lg bg-[#F7F8FA] px-3 py-2 text-[9px] font-bold text-gray-500 leading-relaxed">
                      商品单独配置后会覆盖这里的默认模板；没有商品级配置时，才使用供应商招募默认分佣。
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      {
                        standard: [
                          ["平台留存", "30%"],
                          ["外部分润", "70%"],
                          ["适用商品", "常规"],
                        ],
                        profit: [
                          ["平台留存", "25%"],
                          ["外部分润", "75%"],
                          ["适用商品", "利润品"],
                        ],
                        traffic: [
                          ["平台留存", "40%"],
                          ["外部分润", "60%"],
                          ["适用商品", "引流品"],
                        ],
                      } as Record<string, string[][]>
                    )[activeRecruitCommissionTemplate].map(([label, value]) => (
                      <div key={label} className="rounded-xl bg-white border border-gray-100 p-3 text-center">
                        <div className="text-[8px] font-bold text-gray-400">{label}</div>
                        <div className="mt-1 text-[14px] font-black text-gray-950">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeRecruitPanel === "permission" && (
                <div className="mt-3 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ["G5", "招募供应商", "需满足权限预设"],
                      ["G4", "管理招商", "可复核重点供应商"],
                    ].map(([level, title, desc]) => (
                      <div key={level} className="bg-white rounded-xl border border-gray-100 p-3">
                        <div className="text-[15px] font-black text-[#9ec900]">{level}</div>
                        <div className="mt-1 text-[11px] font-black text-gray-900">{title}</div>
                        <div className="mt-1 text-[9px] text-gray-400 leading-relaxed">{desc}</div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[11px] font-black text-gray-950">权限预设</div>
                      <div className="text-[9px] font-bold text-gray-400">影响新招募入口</div>
                    </div>
                    <div className="space-y-1.5">
                      {[
                        ["strict", "严格审核", "仅 G4 可招募，供应商必须人工复核"],
                        ["balanced", "标准招商", "G4/G5 可招募，异常供应商进入复核"],
                        ["open", "开放招商", "G5 可快速招募，审核通过后再限制商品上品"],
                      ].map(([id, title, desc]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveRecruitPermissionPreset(id)}
                          className={`w-full rounded-xl border px-3 py-2 text-left flex items-center justify-between gap-3 ${
                            activeRecruitPermissionPreset === id
                              ? "bg-black border-black text-white"
                              : "bg-gray-50 border-gray-100 text-gray-900"
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="block text-[10px] font-black">{title}</span>
                            <span className="block mt-0.5 text-[8px] font-bold opacity-55 leading-relaxed">{desc}</span>
                          </span>
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            activeRecruitPermissionPreset === id ? "border-[#CCFF00] bg-[#CCFF00]" : "border-gray-300"
                          }`}>
                            {activeRecruitPermissionPreset === id && <CheckCircle className="w-3 h-3 text-black" />}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[11px] font-black text-gray-950">审核约束</div>
                      <div className="text-[9px] font-bold text-gray-400">保存后生效</div>
                    </div>
                    <div className="space-y-2">
                      {[
                        ["requireSupplierReview", "供应商必须审核", "关闭后仅登记资料，不建议用于正式环境"],
                        ["requireProductReview", "供应商商品必须进货盘审核", "通过后才能进入供品中心"],
                        ["blockRiskSupplier", "风控供应商自动拦截", "命中黑名单或异常资质时禁止招募"],
                      ].map(([key, title, desc]) => {
                        const enabled = recruitPermissionChecks[key as keyof typeof recruitPermissionChecks];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() =>
                              setRecruitPermissionChecks({
                                ...recruitPermissionChecks,
                                [key]: !enabled,
                              })
                            }
                            className="w-full rounded-xl bg-gray-50 border border-gray-100 px-3 py-2 flex items-center justify-between gap-3 text-left"
                          >
                            <span className="min-w-0">
                              <span className="block text-[10px] font-black text-gray-950">{title}</span>
                              <span className="block mt-0.5 text-[8px] font-bold text-gray-400 leading-relaxed">{desc}</span>
                            </span>
                            <span className={`w-9 h-5 rounded-full p-0.5 shrink-0 transition-colors ${enabled ? "bg-[#CCFF00]" : "bg-gray-300"}`}>
                              <span className={`block w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${enabled ? "translate-x-4" : "translate-x-0"}`} />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {activeRecruitPanel === "history" && (
                <div className="mt-3 space-y-3">
                  <div className="bg-white rounded-xl border border-gray-100 p-3">
                    <div className="text-[11px] font-black text-gray-950 mb-2">最近生效记录</div>
                    <div className="space-y-2">
                      {[
                        ["V1.3", "平台留存比例调整为 30%", "当前生效"],
                        ["V1.2", "新增商品级分佣优先级", "历史版本"],
                        ["V1.1", "开放 G5 标准招商权限", "历史版本"],
                      ].map(([version, desc, state]) => (
                        <button
                          key={version}
                          type="button"
                          onClick={() => setActiveRecruitHistoryVersion(version)}
                          className={`w-full flex items-center gap-2 rounded-xl px-3 py-2 text-left ${
                            activeRecruitHistoryVersion === version ? "bg-black text-white" : "bg-gray-50 text-gray-950"
                          }`}
                        >
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-black ${
                            activeRecruitHistoryVersion === version ? "bg-[#CCFF00] text-black" : "bg-black text-[#CCFF00]"
                          }`}>
                            {version}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-black">{desc}</div>
                            <div className="mt-0.5 text-[8px] font-bold opacity-55">{state}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black p-3 border border-[#CCFF00]/30">
                    <div className="flex items-center justify-between">
                      <div className="text-[10px] font-black text-[#CCFF00]">版本详情</div>
                      <div className="text-[10px] font-black text-white">{activeRecruitHistoryVersion}</div>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[
                        ["变更人", activeRecruitHistoryVersion === "V1.3" ? "平台管理员" : "运营负责人"],
                        ["生效对象", "新邀请供应商"],
                        ["是否影响存量", activeRecruitHistoryVersion === "V1.3" ? "不影响" : "部分影响"],
                        ["回滚状态", activeRecruitHistoryVersion === "V1.3" ? "当前版本" : "可申请回滚"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-lg bg-white/10 px-2 py-2">
                          <div className="text-[8px] font-bold text-white/40">{label}</div>
                          <div className="mt-0.5 text-[10px] font-black text-white">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {recruitPanelMeta.actions.length > 0 && (
                <div className={`mt-4 grid gap-2 ${recruitPanelMeta.actions.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                  {recruitPanelMeta.actions.map((action) => (
                    <button
                      key={action}
                      type="button"
                      onClick={() => {
                        if (action === "进入商品级分润") {
                          setShowProductExceptionConfig(true);
                          setActiveRecruitPanel(null);
                          return;
                        }
                        if (action === "查看历史版本") {
                          setShowConfigHistory(true);
                          setActiveRecruitPanel(null);
                          return;
                        }
                        toast.success(`${action}已处理`);
                      }}
                      className="py-3 rounded-xl bg-black text-[#CCFF00] text-[11px] font-black active:scale-[0.98] transition-transform"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {activeTab === "company" && (
        <CommissionCalculatorModal
          show={showCommissionCalculator}
          onClose={() => setShowCommissionCalculator(false)}
          calcSupplyPrice={calcSupplyPrice}
          setCalcSupplyPrice={setCalcSupplyPrice}
          calcCommissionPool={calcCommissionPool}
          setCalcCommissionPool={setCalcCommissionPool}
          levels={levels}
        />
      )}
      <AnimatePresence>
        {activeTab === "company" && showRealTimeAnalysis && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center p-3"
            onClick={() => setShowRealTimeAnalysis(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              className="bg-white rounded-t-3xl rounded-b-2xl shadow-2xl w-full max-w-[420px] max-h-[82vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-[#CCFF00] to-[#a8d600] p-4 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <div className="text-base font-black text-black">
                        实时影响分析
                      </div>
                      <div className="text-[9px] text-black/70">
                        当前公司角色配置的收益与升级影响
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRealTimeAnalysis(false)}
                    className="w-8 h-8 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-black" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {companyLevels.map((level, index) => {
                    const conditionIndex = 4 - index;
                    const condition = upgradeConditions[conditionIndex];
                    return (
                      <div
                        key={level.name}
                        className="rounded-xl bg-gray-50 border border-gray-100 p-3"
                      >
                        <div className="text-[10px] font-black text-gray-500">
                          G{index + 1}
                        </div>
                        <div className="mt-1 text-[11px] font-black text-gray-900 truncate">
                          {level.name}
                        </div>
                        <div className="mt-2 text-lg font-black text-black">
                          {condition.supplierCount}
                        </div>
                        <div className="text-[9px] font-bold text-gray-400">
                          直属供应商门槛
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-[#F7FFE8] border border-[#CCFF00]/40 p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-[#7AA000]" />
                    <div className="text-xs font-black text-gray-900">
                      公司角色收益影响
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-white/80 px-3 py-2">
                      <div className="text-[9px] font-bold text-gray-400">
                        平台留存
                      </div>
                      <div className="mt-1 text-base font-black text-gray-900">
                        {platformRetainRate}%
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/80 px-3 py-2">
                      <div className="text-[9px] font-bold text-gray-400">
                        对外分润池
                      </div>
                      <div className="mt-1 text-base font-black text-gray-900">
                        {profitShareRate}%
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-gray-50 border border-gray-100 p-3">
                  <div className="text-xs font-black text-gray-900 mb-2">
                    当前判断
                  </div>
                  <div className="space-y-2 text-[10px] leading-relaxed text-gray-600">
                    <div>
                      G1-G3 作为公司角色，建议重点观察直属有效供应商、个人招商成交额、团队供应商贡献和平台留存收益。
                    </div>
                    <div>
                      当平台留存比例较高时，公司角色收益更稳定；当对外分润池较高时，招商端激励更强。
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-200 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setShowRealTimeAnalysis(false)}
                  className="w-full py-2.5 bg-[#CCFF00] text-black rounded-xl font-black text-sm active:scale-[0.98] transition-transform"
                >
                  知道了
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showTemplateModal && previewTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-sm flex items-end justify-center p-3"
            onClick={() => setShowTemplateModal(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="w-full max-w-[420px] max-h-[84vh] overflow-hidden rounded-t-[24px] rounded-b-2xl bg-[#F5F7F9] shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="shrink-0 bg-[#CCFF00] px-4 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-black text-[#CCFF00] flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-black">
                        模板预览
                      </div>
                      <div className="text-[10px] font-bold text-black/55">
                        先看参数，再应用到当前招募配置
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowTemplateModal(false)}
                    className="w-8 h-8 rounded-xl bg-black/10 flex items-center justify-center text-black"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {savedTemplates.map((template) => {
                    const active = previewTemplate.id === template.id;
                    return (
                      <button
                        key={template.id}
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        className={`shrink-0 w-40 rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? "bg-black border-black text-white shadow-lg"
                            : "bg-white border-gray-100 text-gray-900"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-black truncate">
                              {template.name}
                            </div>
                            <div className={`mt-0.5 text-[9px] font-bold ${active ? "text-white/45" : "text-gray-400"}`}>
                              {template.date}
                            </div>
                          </div>
                          <div className={`rounded-full px-1.5 py-0.5 text-[8px] font-black ${active ? "bg-[#CCFF00] text-black" : "bg-[#F7FFE8] text-[#5F7F00]"}`}>
                            {template.params.platformRetain}%
                          </div>
                        </div>
                        <div className={`mt-2 text-[10px] leading-snug line-clamp-2 ${active ? "text-white/70" : "text-gray-500"}`}>
                          {template.description}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[10px] font-black text-[#5F7F00] uppercase">
                        Template Preview
                      </div>
                      <div className="mt-1 text-lg font-black text-gray-950">
                        {previewTemplate.name}
                      </div>
                      <div className="mt-1 text-[10px] leading-relaxed text-gray-500">
                        {previewTemplate.strategy}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`确定删除「${previewTemplate.name}」模板吗？`)) {
                          setSavedTemplates((prev) =>
                            prev.filter((item) => item.id !== previewTemplate.id),
                          );
                          const nextTemplate =
                            savedTemplates.find((item) => item.id !== previewTemplate.id) || null;
                          setPreviewTemplate(nextTemplate);
                          setShowTemplateModal(Boolean(nextTemplate));
                          toast.success("模板已删除");
                        }
                      }}
                      className="w-8 h-8 shrink-0 rounded-xl bg-gray-50 text-gray-400 flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["平台留存", `${previewTemplate.params.platformRetain}%`],
                    ["对外分润池", `${previewTemplate.params.externalPool}%`],
                    ["审核模式", previewTemplate.params.reviewMode],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm"
                    >
                      <div className="text-[9px] font-black text-gray-400">
                        {label}
                      </div>
                      <div className="mt-1 text-sm font-black text-gray-950 truncate">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-black p-3 text-white">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                      <div className="text-[9px] font-black text-[#CCFF00]">
                        公司角色
                      </div>
                      <div className="mt-1 text-[10px] font-bold leading-relaxed text-white/75">
                        {previewTemplate.params.companyRole}
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                      <div className="text-[9px] font-black text-[#CCFF00]">
                        招商等级
                      </div>
                      <div className="mt-1 text-[10px] font-bold leading-relaxed text-white/75">
                        {previewTemplate.params.recruitLevel}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-black text-gray-950">
                        G1-G5 角色权益与收益
                      </div>
                      <div className="mt-0.5 text-[9px] font-bold text-gray-400">
                        按当前模板预估各级收益池与核心权益
                      </div>
                    </div>
                    <div className="rounded-full bg-[#F7FFE8] px-2 py-1 text-[9px] font-black text-[#5F7F00]">
                      预览
                    </div>
                  </div>

                  <div className="space-y-2">
                    {[
                      {
                        level: "G1",
                        role: "平台总裁",
                        group: "公司角色",
                        pool: "平台留存池",
                        coefficient: d1LevelCoefficient,
                        baseRate: previewTemplate.params.platformRetain,
                        income: Math.round(
                          (previewTemplate.params.platformRetain * d1LevelCoefficient) / 100,
                        ),
                        rights: ["平台机制收益", "全局供应商管理", "最终配置审批"],
                        color: "bg-[#CCFF00] text-black",
                      },
                      {
                        level: "G2",
                        role: "选品总监",
                        group: "公司角色",
                        pool: "平台留存池",
                        coefficient: d2LevelCoefficient,
                        baseRate: previewTemplate.params.platformRetain,
                        income: Math.round(
                          (previewTemplate.params.platformRetain * d2LevelCoefficient) / 100,
                        ),
                        rights: ["选品收益参与", "货盘筛选管理", "商品上架建议"],
                        color: "bg-[#A7E600] text-black",
                      },
                      {
                        level: "G3",
                        role: "招商主席",
                        group: "公司角色",
                        pool: "平台留存池",
                        coefficient: d3LevelCoefficient,
                        baseRate: previewTemplate.params.platformRetain,
                        income: Math.round(
                          (previewTemplate.params.platformRetain * d3LevelCoefficient) / 100,
                        ),
                        rights: ["招商统筹收益", "供应商质量管理", "团队招商协同"],
                        color: "bg-[#111827] text-[#CCFF00]",
                      },
                      {
                        level: "G4",
                        role: "招商经理",
                        group: "招商等级",
                        pool: "对外分润池",
                        coefficient: d4LevelCoefficient,
                        baseRate: previewTemplate.params.externalPool,
                        income: Math.round(
                          (previewTemplate.params.externalPool * d4LevelCoefficient) / 100,
                        ),
                        rights: ["供应商招募", "下级招商管理", "商品成交分佣"],
                        color: "bg-[#2563EB] text-white",
                      },
                      {
                        level: "G5",
                        role: "招商专员",
                        group: "招商等级",
                        pool: "对外分润池",
                        coefficient: d5LevelCoefficient,
                        baseRate: previewTemplate.params.externalPool,
                        income: Math.round(
                          (previewTemplate.params.externalPool * d5LevelCoefficient) / 100,
                        ),
                        rights: ["邀请供应商", "供应商成交分佣", "升级招商经理"],
                        color: "bg-[#10B981] text-white",
                      },
                    ].map((item) => (
                      <div
                        key={item.level}
                        className="rounded-2xl bg-gray-50 border border-gray-100 p-2.5"
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-xs font-black ${item.color}`}
                          >
                            {item.level}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-sm font-black text-gray-950">
                                  {item.role}
                                </div>
                                <div className="mt-0.5 text-[9px] font-bold text-gray-400">
                                  {item.group} · {item.pool}
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-base font-black text-gray-950">
                                  {item.income}%
                                </div>
                                <div className="text-[8px] font-bold text-gray-400">
                                  模板收益占比
                                </div>
                              </div>
                            </div>

                            <div className="mt-2 grid grid-cols-2 gap-1.5">
                              <div className="rounded-xl bg-white px-2 py-1.5">
                                <div className="text-[8px] font-black text-gray-400">
                                  基础池
                                </div>
                                <div className="mt-0.5 text-[11px] font-black text-gray-900">
                                  {item.baseRate}%
                                </div>
                              </div>
                              <div className="rounded-xl bg-white px-2 py-1.5">
                                <div className="text-[8px] font-black text-gray-400">
                                  等级系数
                                </div>
                                <div className="mt-0.5 text-[11px] font-black text-gray-900">
                                  {item.coefficient}%
                                </div>
                              </div>
                            </div>

                            <div className="mt-2 flex flex-wrap gap-1">
                              {item.rights.map((right) => (
                                <span
                                  key={right}
                                  className="rounded-full bg-white border border-gray-100 px-2 py-1 text-[9px] font-bold text-gray-600"
                                >
                                  {right}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-gray-100 p-3 shadow-sm">
                  <div className="mb-2 text-xs font-black text-gray-950">
                    应用后变化
                  </div>
                  <div className="space-y-2">
                    {previewTemplate.changes.map((change) => (
                      <div
                        key={change.label}
                        className="grid grid-cols-[0.8fr_1fr_auto_1fr] items-center gap-2 rounded-xl bg-gray-50 px-2.5 py-2"
                      >
                        <div className="text-[9px] font-black text-gray-400">
                          {change.label}
                        </div>
                        <div className="text-[10px] font-bold text-gray-500 truncate">
                          {change.current}
                        </div>
                        <ChevronRight className="w-3 h-3 text-gray-300" />
                        <div
                          className={`text-[10px] font-black truncate ${
                            change.tone === "up"
                              ? "text-green-700"
                              : change.tone === "down"
                                ? "text-orange-600"
                                : "text-gray-950"
                          }`}
                        >
                          {change.template}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="shrink-0 grid grid-cols-[1fr_1.4fr] gap-2 border-t border-gray-100 bg-white/95 p-4">
                <button
                  type="button"
                  onClick={() => setShowTemplateModal(false)}
                  className="h-11 rounded-xl bg-gray-100 text-gray-500 text-xs font-black"
                >
                  继续调整
                </button>
                <button
                  type="button"
                  onClick={() => {
                    applySavedTemplate(previewTemplate);
                    setShowTemplateModal(false);
                  }}
                  className="h-11 rounded-xl bg-[#CCFF00] text-black text-sm font-black"
                >
                  应用此模板
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <UpgradeRuleConfigModal
        isOpen={showUpgradeRuleModal}
        onClose={() => setShowUpgradeRuleModal(false)}
        initialTab={upgradeRuleInitialTab}
        agentLevels={agentLevels}
        companyLevels={companyLevels}
        upgradeConditions={upgradeConditions}
        setUpgradeConditions={setUpgradeConditions}
      />
      <ProfitProductModals
        showProductExceptionConfig={showProductExceptionConfig}
        setShowProductExceptionConfig={setShowProductExceptionConfig}
        productExceptions={productExceptions}
        setProductExceptions={setProductExceptions}
        productConfigTab={productConfigTab}
        setProductConfigTab={setProductConfigTab}
        productSearchQuery={productSearchQuery}
        setProductSearchQuery={setProductSearchQuery}
        productCategoryFilter={productCategoryFilter}
        setProductCategoryFilter={setProductCategoryFilter}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
        setItemsPerPage={setItemsPerPage}
        productViewMode={productViewMode}
        setProductViewMode={setProductViewMode}
        profitTemplates={profitTemplates}
        setProfitTemplates={setProfitTemplates}
        selectedTemplateId={selectedTemplateId}
        setSelectedTemplateId={setSelectedTemplateId}
        showTemplateManager={showTemplateManager}
        setShowTemplateManager={setShowTemplateManager}
        showTemplateSelector={showTemplateSelector}
        setShowTemplateSelector={setShowTemplateSelector}
        selectedProductForTemplate={selectedProductForTemplate}
        setSelectedProductForTemplate={setSelectedProductForTemplate}
        showProductPicker={showProductPicker}
        setShowProductPicker={setShowProductPicker}
        productPickerTemplateId={productPickerTemplateId}
        setProductPickerTemplateId={setProductPickerTemplateId}
        productPickerSearch={productPickerSearch}
        setProductPickerSearch={setProductPickerSearch}
        productPickerCategory={productPickerCategory}
        setProductPickerCategory={setProductPickerCategory}
        productPickerDraft={productPickerDraft}
        setProductPickerDraft={setProductPickerDraft}
        expandedBundles={expandedBundles}
        setExpandedBundles={setExpandedBundles}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
        editingProductLevel={editingProductLevel}
        setEditingProductLevel={setEditingProductLevel}
        editingField={editingField}
        setEditingField={setEditingField}
        showProfitEditor={showProfitEditor}
        setShowProfitEditor={setShowProfitEditor}
        editingTagsProductId={editingTagsProductId}
        setEditingTagsProductId={setEditingTagsProductId}
        showTagEditor={showTagEditor}
        setShowTagEditor={setShowTagEditor}
        purchaseProducts={purchaseProducts}
      />

    </div>
  );
}
