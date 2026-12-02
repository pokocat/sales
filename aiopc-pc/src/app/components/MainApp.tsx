import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Menu,
  Bell,
  LogOut,
  Bot,
  Zap,
  BarChart3,
  ChevronLeft,
  Sparkles,
  Target,
  Wallet,
  X,
  Crown,
  Building2,
  Server,
  Store,
  ChevronDown,
  Check,
  UserPlus,
  QrCode,
  Database,
  Smartphone,
  Globe,
  Loader2,
  Network,
  CalendarDays,
  Palette,
  Rocket,
} from "lucide-react";

// 懒加载所有大型组件
const EnhancedDashboard = lazy(() => import("./EnhancedDashboard").then(m => ({ default: m.EnhancedDashboard })));
const PlatformFinanceCenter = lazy(() => import("./platform/PlatformFinanceCenter").then(m => ({ default: m.PlatformFinanceCenter })));
const ProductManagementHub = lazy(() => import("./product/ProductManagementHub").then(m => ({ default: m.ProductManagementHub })));
const SupplyChainHub = lazy(() => import("./supply/SupplyChainHub").then(m => ({ default: m.SupplyChainHub })));
const MultiRoleSupplyChainHub = lazy(() => import("./supply/MultiRoleSupplyChainHub").then(m => ({ default: m.MultiRoleSupplyChainHub })));
const EnhancedDealerManagement = lazy(() => import("./EnhancedDealerManagement").then(m => ({ default: m.EnhancedDealerManagement })));
const EnhancedOrderCenter = lazy(() => import("./EnhancedOrderCenter").then(m => ({ default: m.EnhancedOrderCenter })));
const EnhancedStatistics = lazy(() => import("./EnhancedStatistics").then(m => ({ default: m.EnhancedStatistics })));
const EnhancedAIWorkspace = lazy(() => import("./EnhancedAIWorkspace").then(m => ({ default: m.EnhancedAIWorkspace })));
const SystemSettings = lazy(() => import("./settings/SystemSettings").then(m => ({ default: m.SystemSettings })));
const PlatformDashboard = lazy(() => import("./platform/PlatformDashboard").then(m => ({ default: m.PlatformDashboard })));
const PlatformOperationsFlow = lazy(() => import("./platform/PlatformOperationsFlow").then(m => ({ default: m.PlatformOperationsFlow })));
const PlatformSupplyChainHub = lazy(() => import("./platform/PlatformSupplyChainHub").then(m => ({ default: m.PlatformSupplyChainHub })));
const SelfOperatedProductUpload = lazy(() => import("./platform/SelfOperatedProductUpload").then(m => ({ default: m.SelfOperatedProductUpload })));
const DataAnalyticsHub = lazy(() => import("./analytics/DataAnalyticsHub").then(m => ({ default: m.DataAnalyticsHub })));
const AIOperatorHub = lazy(() => import("./operator/AIOperatorHub").then(m => ({ default: m.AIOperatorHub })));
const AgentModelConfigCenter = lazy(() => import("./platform/AgentModelConfigCenter").then(m => ({ default: m.AgentModelConfigCenter })));
const SOPRhythmEngine = lazy(() => import("./platform/SOPRhythmEngine").then(m => ({ default: m.SOPRhythmEngine })));
const SystemInitWizard = lazy(() => import("./platform/SystemInitWizard").then(m => ({ default: m.SystemInitWizard })));
const AIConfigCenterModal = lazy(() => import("./miniapp/AIConfigCenterModal").then(m => ({ default: m.AIConfigCenterModal })));
const CodeManagement = lazy(() => import("./admin/CodeManagement").then(m => ({ default: m.CodeManagement })));
const MiniAgentPurchase = lazy(() => import("./miniapp/MiniAgentPurchase").then(m => ({ default: m.MiniAgentPurchase })));
const MiniAgentWarehouse = lazy(() => import("./miniapp/MiniAgentWarehouse").then(m => ({ default: m.MiniAgentWarehouse })));
const PlatformMode = lazy(() => import("./miniapp/platform-build/PlatformMode").then(m => ({ default: m.PlatformMode })));
const MiniAIMarketing = lazy(() => import("./miniapp/MiniAIMarketing").then(m => ({ default: m.MiniAIMarketing })));
const MiniMarketingTasks = lazy(() => import("./miniapp/MiniMarketingTasks").then(m => ({ default: m.MiniMarketingTasks })));

// 小组件 - 立即加载
import { MultiIdentityBadge, UserIdentity } from "./MultiIdentityBadge";
import { TabContext } from "../contexts/TabContext";
import type { PlatformScheme } from "./platform/PlatformOperationsFlow";

// 加载占位组件
const PageLoadingFallback = () => (
  <div className="flex items-center justify-center h-full min-h-[400px]">
    <div className="text-center">
      <Loader2 className="w-10 h-10 text-purple-600 animate-spin mx-auto mb-3" />
      <p className="text-gray-600 text-sm">加载中...</p>
    </div>
  </div>
);

export function MainApp() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(12);
  const [showIdentities, setShowIdentities] = useState(false);
  const [currentIdentity, setCurrentIdentity] = useState<'super-eco' | 'eco' | 'saas' | 'platform'>('super-eco');
  const [platformScheme, setPlatformScheme] = useState<PlatformScheme>('center');
  const [showPlatformSchemes, setShowPlatformSchemes] = useState(false);
  const [expandedPlatformFlow, setExpandedPlatformFlow] = useState('STEP 1 货源供给');
  const [supplyChainTab, setSupplyChainTab] = useState<'selection' | 'management' | 'suppliers' | 'data'>('selection');

  // Tabs State
  interface Tab {
    id: string;
    label: string;
    icon: any;
    component?: React.ReactNode;
  }
  const [tabs, setTabs] = useState<Tab[]>([{ id: 'dashboard', label: '生态仪表盘', icon: LayoutDashboard }]);
  const [activeTabId, setActiveTabId] = useState('dashboard');
  const [showWizard, setShowWizard] = useState(false);

  // 模拟用户拥有的多个身份
  const userIdentities: UserIdentity[] = [
    { type: 'super-eco', name: '超级生态主', icon: 'Crown', color: 'yellow', gradient: 'from-yellow-500 to-orange-500', level: '顶级权限' },
    { type: 'eco', name: '生态管理员', icon: 'Building2', color: 'purple', gradient: 'from-purple-500 to-pink-500', level: 'VIP生态' },
    { type: 'saas', name: 'SAAS系统', icon: 'Server', color: 'blue', gradient: 'from-blue-500 to-cyan-500', level: '高级系统' },
    { type: 'platform', name: '平台终端', icon: 'Store', color: 'teal', gradient: 'from-teal-500 to-green-500', level: '旗舰平台' },
  ];

  // 获取当前身份信息
  const getCurrentIdentityInfo = () => {
    return userIdentities.find(id => id.type === currentIdentity) || userIdentities[0];
  };

  // 根据身份获取菜单项
  const getMenuItemsForIdentity = () => {
    const baseAIWorkspace = { 
      id: "ai-workspace", 
      label: "AI工作台", 
      icon: Bot,
      gradient: "from-purple-500 to-purple-600",
      description: "AI自动化中心",
      badge: "AI"
    };
    
    const baseSettings = { 
      id: "settings", 
      label: "系统设置", 
      icon: Settings,
      gradient: "from-gray-500 to-gray-600",
      description: "配置中心"
    };

    // 超级生态主 - 全功能
    if (currentIdentity === 'super-eco') {
      return [
        {
          id: "dashboard", 
          label: "生态仪表盘", 
          icon: LayoutDashboard,
          gradient: "from-yellow-500 to-orange-600",
          description: "全生态数据"
        },
        {
          id: "blueprint-engine",
          label: "蓝图引擎",
          icon: Network,
          gradient: "from-green-500 to-emerald-600",
          description: "渠道商制度与分润规则",
          badge: "CORE"
        },
        {
          id: "sop-rhythm",
          label: "操盘时间轴",
          icon: CalendarDays,
          gradient: "from-blue-500 to-indigo-600",
          description: "全局SOP自动化打法",
          badge: "NEW"
        },
        baseAIWorkspace,
        {
          id: "products", 
          label: "产品管理", 
          icon: Package,
          gradient: "from-teal-500 to-teal-600",
          description: "产品中心"
        },
        {
          id: "supply-chain", 
          label: "供应链中心", 
          icon: Zap,
          gradient: "from-orange-500 to-orange-600",
          description: "全生态供应链"
        },
        {
          id: "code-management", 
          label: "码包管理", 
          icon: QrCode,
          gradient: "from-gray-600 to-gray-900",
          description: "防伪溯源体系",
          badge: "NEW"
        },
        { 
          id: "suppliers", 
          label: "供应商管理", 
          icon: UserPlus,
          gradient: "from-violet-500 to-purple-600",
          description: "多级审核体系",
          badge: "NEW"
        },
        { 
          id: "dealers", 
          label: "生态管理", 
          icon: Users,
          gradient: "from-pink-500 to-pink-600",
          description: "下级生态+SAAS"
        },
        { 
          id: "orders", 
          label: "订单中心", 
          icon: ShoppingCart,
          gradient: "from-green-500 to-green-600",
          description: "全生态订单"
        },
        { 
          id: "statistics", 
          label: "数据分析", 
          icon: BarChart3,
          gradient: "from-indigo-500 to-indigo-600",
          description: "全局统计"
        },
        baseSettings,
      ];
    }
    
    // 生态管理员 - 管理下级SAAS
    if (currentIdentity === 'eco') {
      return [
        { 
          id: "dashboard", 
          label: "生态仪表盘", 
          icon: LayoutDashboard,
          gradient: "from-purple-500 to-pink-600",
          description: "生态数据概览"
        },
        baseAIWorkspace,
        { 
          id: "products", 
          label: "产品管理", 
          icon: Package,
          gradient: "from-teal-500 to-teal-600",
          description: "生态产品"
        },
        { 
          id: "supply-chain", 
          label: "供应链中心", 
          icon: Zap,
          gradient: "from-orange-500 to-orange-600",
          description: "生态供应链"
        },
        { 
          id: "code-management", 
          label: "码包管理", 
          icon: QrCode,
          gradient: "from-gray-600 to-gray-900",
          description: "防伪溯源体系",
          badge: "NEW"
        },
        { 
          id: "suppliers", 
          label: "供应商管理", 
          icon: UserPlus,
          gradient: "from-violet-500 to-purple-600",
          description: "多级审核体系",
          badge: "NEW"
        },
        { 
          id: "dealers", 
          label: "SAAS管理", 
          icon: Server,
          gradient: "from-blue-500 to-cyan-600",
          description: "下级SAAS系统"
        },
        { 
          id: "orders", 
          label: "订单中心", 
          icon: ShoppingCart,
          gradient: "from-green-500 to-green-600",
          description: "生态订单"
        },
        { 
          id: "statistics", 
          label: "数据分析", 
          icon: BarChart3,
          gradient: "from-indigo-500 to-indigo-600",
          description: "生态统计"
        },
        baseSettings,
      ];
    }
    
    // SAAS系统 - 管理平台
    if (currentIdentity === 'saas') {
      return [
        { 
          id: "dashboard", 
          label: "SAAS仪表盘", 
          icon: LayoutDashboard,
          gradient: "from-blue-500 to-cyan-600",
          description: "系统数据概览"
        },
        baseAIWorkspace,
        { 
          id: "products", 
          label: "产品管理", 
          icon: Package,
          gradient: "from-teal-500 to-teal-600",
          description: "系统产品"
        },
        { 
          id: "supply-chain", 
          label: "供应链中心", 
          icon: Zap,
          gradient: "from-orange-500 to-orange-600",
          description: "SAAS供应链"
        },
        { 
          id: "code-management", 
          label: "码包管理", 
          icon: QrCode,
          gradient: "from-gray-600 to-gray-900",
          description: "防伪溯源体系",
          badge: "NEW"
        },
        { 
          id: "suppliers", 
          label: "供应商管理", 
          icon: UserPlus,
          gradient: "from-violet-500 to-purple-600",
          description: "多级审核体系",
          badge: "NEW"
        },
        { 
          id: "dealers", 
          label: "平台管理", 
          icon: Store,
          gradient: "from-teal-500 to-green-600",
          description: "下级平台终端"
        },
        { 
          id: "orders", 
          label: "订单中心", 
          icon: ShoppingCart,
          gradient: "from-green-500 to-green-600",
          description: "系统订单"
        },
        { 
          id: "statistics", 
          label: "数据分析", 
          icon: BarChart3,
          gradient: "from-indigo-500 to-indigo-600",
          description: "系统统计"
        },
        baseSettings,
      ];
    }
    
    // 平台终端 - 专注终端销售
    if (currentIdentity === 'platform') {
      return [
        { 
          id: "dashboard", 
          label: "运营流程总览",
          icon: LayoutDashboard,
          gradient: "from-teal-500 to-green-600",
          description: "按经营链路推进",
          section: "运营流程"
        },
        {
          id: "platform-mode",
          label: "招募配置",
          icon: UserPlus,
          gradient: "from-lime-500 to-green-600",
          description: "平台招商与分润规则",
          section: "STEP 1 货源供给",
          badge: "佣"
        },
        {
          id: "suppliers",
          label: "供应商管理",
          icon: UserPlus,
          gradient: "from-violet-500 to-purple-600",
          description: "入驻审核与协同",
          badge: "12"
        },
        {
          id: "product-audit",
          label: "货盘中心",
          icon: Check,
          gradient: "from-blue-500 to-cyan-600",
          description: "货盘审核与准入",
          badge: "12"
        },
        {
          id: "finance",
          label: "供应结算",
          icon: Wallet,
          gradient: "from-emerald-500 to-emerald-600",
          description: "供应商账款与结算",
          badge: "9"
        },
        { 
          id: "purchase",
          label: "进货采购",
          icon: ShoppingCart,
          gradient: "from-purple-500 to-pink-600",
          description: "平台项目化采购",
          section: "STEP 2 销售准备",
          badge: "采购"
        },
        {
          id: "cloud-warehouse",
          label: "云仓管理",
          icon: Database,
          gradient: "from-blue-500 to-cyan-600",
          description: "库存与履约协同"
        },
        { 
          id: "product-upload",
          label: "上架配置",
          icon: Store,
          gradient: "from-emerald-500 to-teal-500",
          description: "商品配置与发布"
        },
        {
          id: "ai-config-center",
          label: "平台装修",
          icon: Palette,
          gradient: "from-violet-500 to-purple-600",
          description: "页面与 AI 流程配置"
        },
        {
          id: "platform-settings",
          label: "模式配置",
          icon: Settings,
          gradient: "from-slate-500 to-slate-700",
          description: "层级与权益规则"
        },
        { 
          id: "ai-operator", 
          label: "营销中心",
          icon: Target,
          gradient: "from-orange-500 to-red-600",
          description: "营销任务与策略中心",
          section: "STEP 3 营销推广",
          badge: "AI"
        },
        {
          id: "marketing-materials",
          label: "推广素材",
          icon: Sparkles,
          gradient: "from-pink-500 to-rose-600",
          description: "AI 生成营销素材"
        },
        {
          id: "activity-management",
          label: "活动管理",
          icon: CalendarDays,
          gradient: "from-amber-500 to-orange-600",
          description: "营销任务与活动编排",
          badge: "2"
        },
        { 
          id: "dealers", 
          label: "分销裂变",
          icon: Users,
          gradient: "from-blue-500 to-cyan-600",
          description: "渠道招募与分销运营"
        },
        { 
          id: "orders", 
          label: "订单处理",
          icon: ShoppingCart,
          gradient: "from-green-500 to-green-600",
          description: "订单履约与售后",
          section: "STEP 4 日常运营",
          badge: "15"
        },
        { 
          id: "finance", 
          label: "资金结算",
          icon: Wallet,
          gradient: "from-emerald-500 to-emerald-600",
          description: "供应与渠道结算",
          badge: "9"
        },
        { 
          id: "statistics", 
          label: "数据分析",
          icon: BarChart3,
          gradient: "from-orange-500 to-red-600",
          description: "经营复盘与洞察"
        },
      ];
    }

    return [];
  };

  const menuItems = getMenuItemsForIdentity();

  // Sync tabs when identity changes
  useEffect(() => {
    const dashboard = menuItems.find(i => i.id === 'dashboard') || menuItems[0];
    if (dashboard) {
      setTabs([{ id: dashboard.id, label: dashboard.label, icon: dashboard.icon }]);
      setActiveTabId(dashboard.id);
      setCurrentPage(dashboard.id);
    }
  }, [currentIdentity]);

  const handleTabClick = (tabId: string) => {
    setActiveTabId(tabId);
    setCurrentPage(tabId);
  };

  const handleTabClose = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    
    const newTabs = tabs.filter(t => t.id !== tabId);
    setTabs(newTabs);
    
    if (activeTabId === tabId) {
      const lastTab = newTabs[newTabs.length - 1];
      setActiveTabId(lastTab.id);
      setCurrentPage(lastTab.id);
    }
  };

  const openPage = (item: any) => {
    if (!tabs.find(t => t.id === item.id)) {
      setTabs([...tabs, { id: item.id, label: item.label, icon: item.icon }]);
    }
    setActiveTabId(item.id);
    setCurrentPage(item.id);
  }

  const addTab = (id: string, label: string, icon: any, component?: React.ReactNode) => {
    if (!tabs.find(t => t.id === id)) {
      setTabs([...tabs, { id, label, icon, component }]);
    }
    setActiveTabId(id);
    setCurrentPage(id);
  };

  const renderPage = () => {
    const activeTab = tabs.find(t => t.id === currentPage);
    if (activeTab?.component) {
      return activeTab.component;
    }

    switch (currentPage) {
      case "dashboard":
        // 根据身份显示不同的仪表盘
        if (currentIdentity === 'platform') {
          return <PlatformOperationsFlow scheme={platformScheme} onNavigate={(page) => {
            const item = getMenuItemsForIdentity().find((menuItem) => menuItem.id === page);
            if (item) openPage(item);
          }} />;
        }
        return <EnhancedDashboard />;
      case "blueprint-engine":
        return <AgentModelConfigCenter />;
      case "sop-rhythm":
        return <SOPRhythmEngine />;
      case "ai-workspace":
        return <EnhancedAIWorkspace />;
      case "ai-config-center":
        return <AIConfigCenterModal onClose={() => setCurrentPage('dashboard')} />;
      case "products":
        // 平台终端显示选品中心（使用老版AI供应链中心）
        if (currentIdentity === 'platform') {
          return <PlatformSupplyChainHub />;
        }
        return <ProductManagementHub />;
      case "product-audit":
        return <PlatformSupplyChainHub initialView="audit" />;
      case "product-library":
        return <PlatformSupplyChainHub initialView="library" />;
      case "product-upload":
        return <SelfOperatedProductUpload initialMode="wizard" />;
      case "purchase":
        return <MiniAgentPurchase onBack={() => setCurrentPage('dashboard')} role="platform" />;
      case "cloud-warehouse":
        return <MiniAgentWarehouse onBack={() => setCurrentPage('dashboard')} />;
      case "platform-mode":
      case "platform-settings":
        return <PlatformMode onBack={() => setCurrentPage('dashboard')} />;
      case "marketing-materials":
        return <MiniAIMarketing onBack={() => setCurrentPage('dashboard')} />;
      case "activity-management":
        return <MiniMarketingTasks onBack={() => setCurrentPage('dashboard')} />;
      case "ai-operator":
        return <AIOperatorHub />;
      case "code-management":
        return <CodeManagement />;
      case "supply-chain":
        return <MultiRoleSupplyChainHub currentIdentity={currentIdentity} currentTab={supplyChainTab} />;
      case "suppliers":
        return <PlatformSupplyChainHub initialView="suppliers" />;
      case "dealers":
        return <EnhancedDealerManagement />;
      case "orders":
        return <EnhancedOrderCenter />;
      case "finance":
        return <PlatformFinanceCenter />;
      case "statistics":
        return <DataAnalyticsHub onBack={() => setCurrentPage('dashboard')} />;
      case "settings":
        return <SystemSettings />;
      default:
        return <EnhancedDashboard />;
    }
  };

  // Listen for global event to open AI Upload tab
  useEffect(() => {
    const handleOpenAIUpload = () => {
      setTabs(prev => {
        // Prevent duplicate tabs
        if (prev.find(t => t.id === 'product_upload')) return prev;
        
        return [...prev, {
          id: 'product_upload',
          label: 'AI 智能上货',
          icon: Sparkles,
          component: <SelfOperatedProductUpload initialMode="wizard" />
        }];
      });
      setActiveTabId('product_upload');
      setCurrentPage('product_upload');
    };

    window.addEventListener('OPEN_TAB_AI_UPLOAD', handleOpenAIUpload);
    return () => window.removeEventListener('OPEN_TAB_AI_UPLOAD', handleOpenAIUpload);
  }, []);

  return (
    <TabContext.Provider value={{ addTab }}>
    <div className={`min-h-screen ${currentIdentity === 'platform' ? 'bg-[#F5F7F9] platform-terminal-theme' : 'bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50'}`}>
      {/* Animated background */}
      {currentIdentity !== 'platform' && <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-teal-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>}

      {showWizard && <SystemInitWizard onComplete={() => setShowWizard(false)} />}

      <div className="relative z-10 flex h-screen overflow-hidden">
        {/* Sidebar */}
        <AnimatePresence mode="wait">
          {sidebarOpen && (
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className={`w-72 flex-shrink-0 ${currentIdentity === 'platform' ? 'platform-shell-aside' : ''}`}
            >
              <div className="h-full p-4 flex flex-col overflow-visible">
                {/* Logo & Brand */}
                <div className={`backdrop-blur-xl rounded-2xl p-4 mb-3 shadow-lg overflow-visible transition-all ${currentIdentity === 'platform' ? 'platform-shell-brand-card bg-white border border-slate-200' : 'bg-white/70 border border-white/50'} ${showIdentities ? 'relative z-[9999]' : 'relative z-10'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className={`absolute inset-0 rounded-xl blur opacity-75 ${currentIdentity === 'platform' ? 'bg-[#CCFF00]' : 'bg-gradient-to-r from-purple-600 to-teal-600'}`} />
                        <div className={`relative p-2 rounded-xl ${currentIdentity === 'platform' ? 'bg-[#101010]' : 'bg-gradient-to-r from-purple-600 to-teal-600'}`}>
                          <Bot className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div>
                        <h1 className="text-sm font-bold text-gray-900">一人公司</h1>
                        <p className="text-xs text-gray-500">AI生态系统</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSidebarOpen(false)}
                      className="p-1.5 rounded-lg hover:bg-white/50 text-gray-400 hover:text-gray-600 transition-colors"
                      title="收起导航栏"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* User info with integrated multi-identity */}
                  <div className="relative mt-3">
                    <button
                      onClick={() => setShowIdentities(!showIdentities)}
                      className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl border-2 hover:shadow-md transition-all ${
                        currentIdentity === 'platform' ? 'bg-[#101010] text-white border-[#101010]' : getCurrentIdentityInfo().gradient ? `bg-gradient-to-r ${getCurrentIdentityInfo().gradient} text-white border-transparent` : 'bg-gradient-to-r from-purple-100 to-teal-100 border-purple-200'
                      } ${currentIdentity === 'platform' ? 'platform-shell-identity-button' : ''}`}
                    >
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold shadow-md ${
                        getCurrentIdentityInfo().gradient ? 'bg-white/20' : 'bg-gradient-to-r from-purple-600 to-teal-600 text-white'
                      }`}>
                        A
                      </div>
                      <div className="flex-1 text-left">
                        <p className={`text-sm font-semibold ${getCurrentIdentityInfo().gradient ? 'text-white' : 'text-gray-900'}`}>
                          {getCurrentIdentityInfo().name}
                        </p>
                        <p className={`text-xs ${getCurrentIdentityInfo().gradient ? 'text-white/80' : 'text-gray-600'}`}>
                          {getCurrentIdentityInfo().level}
                        </p>
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${showIdentities ? 'rotate-180' : ''} ${
                        getCurrentIdentityInfo().gradient ? 'text-white' : 'text-gray-600'
                      }`} />
                    </button>

                    {/* Identity Dropdown */}
                    <AnimatePresence>
                      {showIdentities && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 right-0 mt-2 z-[100]"
                        >
                          <div className="bg-white/95 backdrop-blur-lg rounded-xl border border-gray-200 shadow-2xl overflow-hidden">
                            <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
                              <p className="text-xs font-semibold text-gray-700">您的身份权限</p>
                            </div>

                            <div className="p-2 space-y-1">
                              {[
                                { icon: Crown, name: '超级生态主', level: '顶级权限', gradient: 'from-yellow-500 to-orange-500', color: 'yellow', type: 'super-eco' },
                                { icon: Building2, name: '生态管理员', level: 'VIP生态', gradient: 'from-purple-500 to-pink-500', color: 'purple', type: 'eco' },
                                { icon: Server, name: 'SAAS系统', level: '高级系统', gradient: 'from-blue-500 to-cyan-500', color: 'blue', type: 'saas' },
                                { icon: Store, name: '平台终端', level: '旗舰平台', gradient: 'from-teal-500 to-green-500', color: 'teal', type: 'platform' },
                              ].map((identity, index) => {
                                const Icon = identity.icon;
                                const isActive = currentIdentity === identity.type;
                                return (
                                  <button
                                    key={index}
                                    onClick={() => {
                                      setCurrentIdentity(identity.type as any);
                                      setShowIdentities(false);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                                      isActive ? 'bg-gradient-to-r ' + identity.gradient + ' shadow-md' : 'hover:bg-gray-50'
                                    }`}
                                  >
                                    <div className={`w-8 h-8 rounded-lg ${
                                      isActive ? 'bg-white/20' : 'bg-gradient-to-br ' + identity.gradient
                                    } flex items-center justify-center shadow-md`}>
                                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-white'}`} />
                                    </div>
                                    
                                    <div className="flex-1 text-left">
                                      <p className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-900'}`}>{identity.name}</p>
                                      <p className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-600'}`}>{identity.level}</p>
                                    </div>

                                    {isActive && (
                                      <Check className="w-4 h-4 text-white" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="p-3 bg-gray-50 border-t border-gray-200 flex flex-col gap-2">
                              <p className="text-xs text-gray-600 text-center">
                                🎯 点击切换身份，查看不同角色的系统
                              </p>
                              <button 
                                onClick={() => {
                                  setShowWizard(true);
                                  setShowIdentities(false);
                                }}
                                className="w-full py-2 rounded-lg bg-gray-900 text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors shadow-md"
                              >
                                <Rocket className="w-3.5 h-3.5" />
                                启动系统配置向导
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Navigation */}
                <div className={`flex-1 overflow-y-auto backdrop-blur-xl rounded-2xl p-3 shadow-lg ${currentIdentity === 'platform' ? 'platform-shell-nav bg-white border border-slate-200' : 'bg-white/70 border border-white/50'}`}>
                  {currentIdentity === 'platform' ? (
                    <div className="space-y-1">
                      <p className="px-3 pb-1 pt-1 text-[11px] font-semibold text-slate-400">运营流程</p>
                      {menuItems.filter((item) => item.section === '运营流程').map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;
                        return (
                          <motion.button
                            key={item.id}
                            onClick={() => openPage(item)}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors ${isActive ? 'bg-[#101010] text-[#CCFF00] shadow-lg' : 'text-slate-700 hover:bg-slate-50'}`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon className="h-5 w-5 shrink-0" />
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold">{item.label}</span>
                                <span className={`mt-0.5 block text-xs ${isActive ? 'text-white/65' : 'text-slate-500'}`}>{item.description}</span>
                              </span>
                            </span>
                          </motion.button>
                        );
                      })}

                      {['STEP 1 货源供给', 'STEP 2 销售准备', 'STEP 3 营销推广', 'STEP 4 日常运营'].map((section) => {
                        const sectionStart = menuItems.findIndex((item) => item.section === section);
                        const nextSectionStart = menuItems.findIndex((item, index) => index > sectionStart && item.section);
                        const children = menuItems.slice(sectionStart, nextSectionStart === -1 ? undefined : nextSectionStart);
                        const isExpanded = expandedPlatformFlow === section;

                        return (
                          <div key={section} className="border-t border-slate-100 pt-1">
                            <button
                              type="button"
                              onClick={() => setExpandedPlatformFlow(isExpanded ? '' : section)}
                              className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left hover:bg-slate-50"
                              aria-expanded={isExpanded}
                            >
                              <span>
                                <span className="block text-[10px] font-bold text-lime-700">{section.replace(/(STEP \d+) .*/, '$1')}</span>
                                <span className="mt-0.5 block text-sm font-semibold text-slate-800">{section.replace(/^STEP \d+ /, '')}</span>
                              </span>
                              <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="space-y-1 pb-1">
                                    {children.map((item) => {
                                      const Icon = item.icon;
                                      const isActive = currentPage === item.id;
                                      return (
                                        <motion.button
                                          key={item.id}
                                          onClick={() => {
                                            setExpandedPlatformFlow(section);
                                            openPage(item);
                                          }}
                                          whileTap={{ scale: 0.98 }}
                                          className={`ml-2 flex w-[calc(100%-8px)] items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${isActive ? 'bg-[#101010] text-[#CCFF00]' : 'text-slate-700 hover:bg-slate-50'}`}
                                        >
                                          <Icon className="h-4 w-4 shrink-0" />
                                          <span className="min-w-0 flex-1">
                                            <span className="flex items-center gap-1.5 text-xs font-semibold">
                                              {item.label}
                                              {item.badge && <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${isActive ? 'bg-white/15 text-[#CCFF00]' : 'bg-lime-50 text-lime-700'}`}>{item.badge}</span>}
                                            </span>
                                            <span className={`mt-0.5 block truncate text-[11px] ${isActive ? 'text-white/60' : 'text-slate-400'}`}>{item.description}</span>
                                          </span>
                                        </motion.button>
                                      );
                                    })}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-1">
                    {menuItems.map((item, index) => {
                      const Icon = item.icon;
                      const isActive = currentPage === item.id;
                      const showSection = item.section && item.section !== menuItems[index - 1]?.section;

                      return (
                        <div key={item.id}>
                          {showSection && (
                            <p className="px-3 pb-1 pt-3 text-[11px] font-semibold text-slate-400">
                              {item.section}
                            </p>
                          )}
                          <motion.button
                            onClick={() => openPage(item)}
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full relative group`}
                          >
                            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                              isActive
                              ? currentIdentity === 'platform' ? 'bg-[#101010] text-[#CCFF00] shadow-lg' : 'bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg'
                                : 'text-gray-700 hover:bg-white/50'
                            }`}>
                              <Icon className="w-5 h-5 flex-shrink-0" />
                              <div className="flex-1 text-left">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium">{item.label}</span>
                                  {item.badge && (
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                                      isActive ? 'bg-white/20' : 'bg-purple-100 text-purple-600'
                                    }`}>
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <span className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-500'}`}>
                                  {item.description}
                                </span>
                              </div>
                            </div>

                            {isActive && (
                              <motion.div
                                layoutId="activeMenuItem"
                                className={`absolute inset-0 rounded-xl -z-10 blur opacity-50 ${currentIdentity === 'platform' ? 'bg-[#CCFF00]' : 'bg-gradient-to-r from-purple-600 to-teal-600'}`}
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                              />
                            )}
                          </motion.button>
                        </div>
                      );
                    })}
                    </div>
                  )}
                </div>

                {/* AI Status Card */}
                <div className={`mt-4 backdrop-blur-xl rounded-2xl p-4 shadow-lg ${currentIdentity === 'platform' ? 'platform-shell-status bg-white border border-slate-200' : 'bg-gradient-to-br from-purple-500/10 to-teal-500/10 border border-white/50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-semibold text-gray-900">AI系统运行中</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    已自动处理 <span className={`font-bold ${currentIdentity === 'platform' ? 'text-lime-700' : 'text-purple-600'}`}>12,847</span> 项任务
                  </p>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className={`flex-1 flex flex-col overflow-hidden ${currentIdentity === 'platform' ? 'platform-shell-main bg-[#F5F7F9]' : 'bg-gray-50/30'}`}>
          {/* Browser Tabs Bar */}
          <div className={`flex items-center gap-1 px-4 pt-3 backdrop-blur-sm border-b border-gray-200 overflow-x-auto shrink-0 z-20 ${currentIdentity === 'platform' ? 'platform-shell-tabs bg-white' : 'bg-white/50'}`}>
             {tabs.map(tab => {
               // Dynamic Label & Icon Override to ensure "AI Upload" appears correctly
               let Icon = tab.icon;
               let label = tab.label;
               
               if (label === '商品上架' || label === '自营商品上架' || label === '发布商品') {
                 label = 'AI 智能上货';
                 Icon = Sparkles;
               }

               const isActive = activeTabId === tab.id;
               return (
                 <div 
                   key={tab.id}
                   onClick={() => handleTabClick(tab.id)}
                   className={`
                     relative flex items-center gap-2 px-4 py-2.5 rounded-t-xl cursor-pointer transition-all border-t border-x border-b-0 min-w-[140px] max-w-[200px] group select-none
                     ${isActive 
                       ? currentIdentity === 'platform' ? 'bg-[#101010] border-[#101010] text-[#D8FF38] shadow-none z-10' : 'bg-white border-gray-200 text-gray-900 shadow-[0_-2px_6px_rgba(0,0,0,0.02)] z-10'
                       : 'bg-gray-100/50 border-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-700 mt-1 mb-[1px]'
                     }
                   `}
                 >
                   <Icon className={`w-3.5 h-3.5 ${isActive ? currentIdentity === 'platform' ? 'text-lime-700' : 'text-purple-600' : 'text-gray-400'}`} />
                   <span className="text-xs font-medium truncate flex-1">{label}</span>
                   
                   {/* Close Button */}
                   {tabs.length > 1 && (
                     <button
                       onClick={(e) => handleTabClose(e, tab.id)}
                       className={`
                         p-0.5 rounded-full transition-opacity
                         ${isActive ? 'hover:bg-gray-100 text-gray-400 hover:text-red-500' : 'opacity-0 group-hover:opacity-100 hover:bg-gray-200 text-gray-400'}
                       `}
                     >
                       <X className="w-3 h-3" />
                     </button>
                   )}
                   
                   {/* Active Indicator Hiding Bottom Border */}
                   {isActive && (
                     <div className={`absolute -bottom-[1px] left-0 right-0 h-[1px] z-20 ${currentIdentity === 'platform' ? 'bg-[#101010]' : 'bg-white'}`} />
                   )}
                 </div>
               );
             })}
          </div>

          {/* Top Bar */}
          <header className="relative z-40 flex-shrink-0 p-4 pt-2">
            {(() => {
              // Hide the top header on the AI Upload Wizard page to provide a full-screen immersive experience
              // This matches the "Back" button logic added earlier
              const currentTab = tabs.find(t => t.id === activeTabId);
              const isAIUploadWizard = activeTabId === 'product_upload' || currentTab?.label === 'AI 智能上货';
              
              if (isAIUploadWizard) return null;

              return (
                <div className={`backdrop-blur-xl rounded-2xl shadow-lg py-[0px] mt-[10px] mr-[0px] mb-[0px] ml-[0px] m-[0px] px-[24px] py-[5px] ${currentIdentity === 'platform' ? 'platform-shell-header bg-white border border-slate-200' : 'bg-white/70 border border-white/50'}`}>
                  <div className="flex items-center justify-between gap-2 mx-[0px] my-[10px] mt-[5px] mr-[0px] mb-[8px] ml-[0px]">
                    <div className="flex min-w-0 items-center gap-3">
                      <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all ${currentIdentity === 'platform' ? 'bg-[#101010] hover:bg-black' : 'bg-gradient-to-br from-purple-500 to-teal-500'}`}
                      >
                        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                      </button>

                      <div className="flex items-center gap-2">
                        <Sparkles className={`w-5 h-5 ${currentIdentity === 'platform' ? 'text-lime-700' : 'text-purple-600'}`} />
                        <h2 className="truncate whitespace-nowrap text-xl font-bold text-gray-900">
                          {menuItems.find(item => item.id === currentPage)?.label || "AI供应链服务中心"}
                        </h2>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {currentIdentity === 'platform' && (
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setShowPlatformSchemes((visible) => !visible)}
                            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-[#A3D900] hover:bg-[#F8FFE8]"
                            aria-expanded={showPlatformSchemes}
                            aria-label="切换 E 模版运营视图"
                          >
                            <LayoutDashboard className="h-4 w-4 text-lime-700" />
                            <span>{({ center: '集合总控台', flow: '流程驾驶舱', dispatch: '智能调度台' })[platformScheme]}</span>
                            <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform ${showPlatformSchemes ? 'rotate-180' : ''}`} />
                          </button>

                          <AnimatePresence>
                            {showPlatformSchemes && (
                              <motion.div
                                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                                className="absolute right-0 top-12 z-50 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
                              >
                                <p className="px-2.5 pb-1.5 pt-1 text-[10px] font-semibold text-slate-400">E 模版运营视图</p>
                                {([
                                  { id: 'center' as const, label: '集合总控台', description: '中心归集' },
                                  { id: 'flow' as const, label: '流程驾驶舱', description: '步骤推进' },
                                  { id: 'dispatch' as const, label: '智能调度台', description: '待办优先' },
                                ]).map((option) => {
                                  const isActive = platformScheme === option.id;
                                  return (
                                    <button
                                      key={option.id}
                                      type="button"
                                      onClick={() => {
                                        setPlatformScheme(option.id);
                                        setShowPlatformSchemes(false);
                                        const dashboardItem = getMenuItemsForIdentity().find((item) => item.id === 'dashboard');
                                        if (dashboardItem) openPage(dashboardItem);
                                      }}
                                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors ${isActive ? 'bg-[#101010] text-[#CCFF00]' : 'text-slate-600 hover:bg-slate-50'}`}
                                    >
                                      <span className="text-xs font-semibold">{option.label}</span>
                                      <span className={`text-[10px] ${isActive ? 'text-white/55' : 'text-slate-400'}`}>{option.description}</span>
                                    </button>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}

                      {/* AI智能搜索 */}
                      <div className={`relative ${currentIdentity === 'platform' ? 'hidden xl:block' : ''}`}>
                        <Sparkles className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${currentIdentity === 'platform' ? 'text-lime-700' : 'text-purple-500'}`} />
                        <input
                          type="text"
                          placeholder="✨ AI智能搜索..."
                          className={`pl-10 pr-4 py-2 rounded-xl border-2 text-sm focus:outline-none w-64 ${currentIdentity === 'platform' ? 'bg-slate-50 border-slate-200 focus:ring-2 focus:ring-[#A3D900] placeholder:text-slate-400' : 'bg-gradient-to-r from-purple-100 to-blue-100 border-purple-300 focus:ring-2 focus:ring-purple-500 placeholder:text-purple-400'}`}
                        />
                      </div>

                      {/* Notifications */}
                      <button className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all ${currentIdentity === 'platform' ? 'border border-slate-200 bg-white hover:bg-slate-50' : 'bg-white/50 hover:bg-white'}`}>
                        <Bell className="w-5 h-5 text-gray-700" />
                        {notifications > 0 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
                            {notifications > 9 ? '9+' : notifications}
                          </span>
                        )}
                      </button>

                      {/* Mobile View */}
                      <button 
                        onClick={() => window.location.href = '/?view=mobile'}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all group ${currentIdentity === 'platform' ? 'bg-[#101010] hover:bg-black' : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:shadow-lg'}`}
                        title="切换到小程序端"
                      >
                        <Smartphone className={`w-5 h-5 ${currentIdentity === 'platform' ? 'text-[#D8FF38]' : 'text-white'}`} />
                      </button>

                      {/* Logout */}
                      <button className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${currentIdentity === 'platform' ? 'border border-slate-200 bg-white hover:bg-slate-50' : 'bg-white/50 hover:bg-white'}`}>
                        <LogOut className="w-5 h-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                  
                  {/* 供应链中心子标签 */}
                  {currentPage === 'supply-chain' && (
                    <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => setSupplyChainTab('selection')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          supplyChainTab === 'selection'
                            ? currentIdentity === 'platform' ? 'bg-[#101010] text-[#D8FF38] shadow-none' : 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : currentIdentity === 'platform' ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50' : 'bg-white/50 text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Target className="w-4 h-4" />
                        <span className="text-sm font-medium">选品中心</span>
                      </button>
                      
                      <button
                        onClick={() => setSupplyChainTab('management')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          supplyChainTab === 'management'
                            ? currentIdentity === 'platform' ? 'bg-[#101010] text-[#D8FF38] shadow-none' : 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : currentIdentity === 'platform' ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50' : 'bg-white/50 text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Package className="w-4 h-4" />
                        <span className="text-sm font-medium">产品管理</span>
                      </button>
                      
                      <button
                        onClick={() => setSupplyChainTab('suppliers')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          supplyChainTab === 'suppliers'
                            ? currentIdentity === 'platform' ? 'bg-[#101010] text-[#D8FF38] shadow-none' : 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : currentIdentity === 'platform' ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50' : 'bg-white/50 text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                        <span className="text-sm font-medium">供应商</span>
                      </button>
                      
                      <button
                        onClick={() => setSupplyChainTab('data')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          supplyChainTab === 'data'
                            ? currentIdentity === 'platform' ? 'bg-[#101010] text-[#D8FF38] shadow-none' : 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : currentIdentity === 'platform' ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50' : 'bg-white/50 text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Database className="w-4 h-4" />
                        <span className="text-sm font-medium">数据中心</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </header>

          {/* Page Content */}
          <main className={`flex-1 overflow-y-auto ${(tabs.find(t => t.id === activeTabId)?.id === 'product_upload' || tabs.find(t => t.id === activeTabId)?.label === 'AI 智能上货') ? 'p-0' : 'p-2'}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {(() => {
                  const currentTab = tabs.find(t => t.id === activeTabId);
                  const isFullLayout = currentTab && ['商品上架', '自营商品上架', '发布商品', 'AI 智能上货'].includes(currentTab.label);
                  const isAIUpload = currentTab?.label === 'AI 智能上货' || currentTab?.id === 'product_upload';
                  
                  return (
                    <div className={`min-h-full relative ${isFullLayout ? '' : 'bg-white rounded-lg shadow-sm border border-gray-200'}`}>
                      {isAIUpload && (
                        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-3 pointer-events-none">
                            {/* Ecosystem Linkage Status */}
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="pointer-events-auto bg-black/90 backdrop-blur-xl text-white text-[10px] px-4 py-2 rounded-xl border border-gray-800 flex items-center gap-3 shadow-2xl"
                            >
                                <div className="flex items-center gap-1.5">
                                    <div className="relative">
                                        <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse"></div>
                                        <div className="absolute inset-0 w-2 h-2 rounded-full bg-[#CCFF00] blur-sm opacity-50"></div>
                                    </div>
                                    <span className="text-gray-400 font-medium">SaaS Core:</span>
                                    <span className="font-bold text-[#CCFF00]">Connected</span>
                                </div>
                                <span className="w-px h-3 bg-gray-700"></span>
                                <div className="flex items-center gap-1.5">
                                    <Globe className="w-3 h-3 text-blue-400" />
                                    <span className="text-gray-400 font-medium">Eco-System:</span>
                                    <span className="font-bold text-white">Synced</span>
                                </div>
                            </motion.div>

                            <button
                              onClick={() => {
                                // 1. Switch to supply chain tab first
                                const supplyChainTab = tabs.find(t => t.id === 'supply-chain');
                                if (supplyChainTab) {
                                  setActiveTabId('supply-chain');
                                  setCurrentPage('supply-chain');
                                  // Dispatch event to ensure internal view is self-upload
                                  setTimeout(() => {
                                    window.dispatchEvent(new CustomEvent('SWITCH_VIEW_TO_SELF_UPLOAD'));
                                  }, 50);
                                }
                                
                                // 2. Close the AI Upload tab
                                const newTabs = tabs.filter(t => t.id !== 'product_upload');
                                setTabs(newTabs);
                              }}
                              className="pointer-events-auto flex items-center gap-3 px-6 py-3.5 bg-black hover:bg-gray-900 text-white rounded-full shadow-2xl hover:shadow-[#CCFF00]/20 border border-gray-800 hover:border-[#CCFF00]/50 transition-all group"
                            >
                              <div className="bg-gray-800 rounded-full p-1 group-hover:bg-[#CCFF00] transition-colors">
                                  <ChevronLeft className="w-4 h-4 text-white group-hover:text-black transition-colors" />
                              </div>
                              <span className="font-bold text-sm tracking-wide">返回自营中枢</span>
                            </button>
                        </div>
                      )}
                      <Suspense fallback={<PageLoadingFallback />}>
                        {renderPage()}
                      </Suspense>
                    </div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
    </TabContext.Provider>
  );
}

export default MainApp;
