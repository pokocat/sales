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
const PlatformSupplyChainHub = lazy(() => import("./platform/PlatformSupplyChainHub").then(m => ({ default: m.PlatformSupplyChainHub })));
const SelfOperatedProductUpload = lazy(() => import("./platform/SelfOperatedProductUpload").then(m => ({ default: m.SelfOperatedProductUpload })));
const DataAnalyticsHub = lazy(() => import("./analytics/DataAnalyticsHub").then(m => ({ default: m.DataAnalyticsHub })));
const SupplierManagementCenter = lazy(() => import("./supplier/SupplierManagementCenter").then(m => ({ default: m.SupplierManagementCenter })));
const AIOperatorHub = lazy(() => import("./operator/AIOperatorHub").then(m => ({ default: m.AIOperatorHub })));
const AgentModelConfigCenter = lazy(() => import("./platform/AgentModelConfigCenter").then(m => ({ default: m.AgentModelConfigCenter })));
const SOPRhythmEngine = lazy(() => import("./platform/SOPRhythmEngine").then(m => ({ default: m.SOPRhythmEngine })));
const SystemInitWizard = lazy(() => import("./platform/SystemInitWizard").then(m => ({ default: m.SystemInitWizard })));
const AIConfigCenterModal = lazy(() => import("./miniapp/AIConfigCenterModal").then(m => ({ default: m.AIConfigCenterModal })));
const CodeManagement = lazy(() => import("./admin/CodeManagement").then(m => ({ default: m.CodeManagement })));

// 小组件 - 立即加载
import { MultiIdentityBadge, UserIdentity } from "./MultiIdentityBadge";
import { TabContext } from "../contexts/TabContext";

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
          label: "平台仪表盘", 
          icon: LayoutDashboard,
          gradient: "from-teal-500 to-green-600",
          description: "平台数据总览"
        },
        baseAIWorkspace,
        {
          id: "ai-config-center",
          label: "AI智能配置中心",
          icon: Sparkles,
          gradient: "from-emerald-500 to-teal-500",
          description: "平台新流程配置",
          badge: "AI"
        },
        { 
          id: "products", 
          label: "AI供应链服务中心", 
          icon: Package,
          gradient: "from-purple-500 to-pink-600",
          description: "从SAAS品",
          badge: "选品"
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
          id: "ai-operator", 
          label: "AI操盘手", 
          icon: Target,
          gradient: "from-orange-500 to-red-600",
          description: "产品运营中心",
          badge: "HOT"
        },
        { 
          id: "dealers", 
          label: "渠道管理", 
          icon: Users,
          gradient: "from-blue-500 to-cyan-600",
          description: "平台渠道体系"
        },
        { 
          id: "orders", 
          label: "订单中心", 
          icon: ShoppingCart,
          gradient: "from-green-500 to-green-600",
          description: "平台订单"
        },
        { 
          id: "finance", 
          label: "财务中心", 
          icon: Wallet,
          gradient: "from-emerald-500 to-emerald-600",
          description: "资金对账",
          badge: "AI"
        },
        { 
          id: "statistics", 
          label: "数据统计", 
          icon: BarChart3,
          gradient: "from-orange-500 to-red-600",
          description: "销售数据"
        },
        baseSettings,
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
          return <PlatformDashboard />;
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
      case "ai-operator":
        return <AIOperatorHub />;
      case "code-management":
        return <CodeManagement />;
      case "supply-chain":
        return <MultiRoleSupplyChainHub currentIdentity={currentIdentity} currentTab={supplyChainTab} />;
      case "suppliers":
        return <SupplierManagementCenter />;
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-teal-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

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
              className="w-72 flex-shrink-0"
            >
              <div className="h-full p-4 flex flex-col overflow-visible">
                {/* Logo & Brand */}
                <div className={`backdrop-blur-xl bg-white/70 rounded-2xl p-6 mb-4 border border-white/50 shadow-lg overflow-visible transition-all ${showIdentities ? 'relative z-[9999]' : 'relative z-10'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 rounded-xl blur opacity-75" />
                        <div className="relative bg-gradient-to-r from-purple-600 to-teal-600 p-2 rounded-xl">
                          <Bot className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div>
                        <h1 className="font-bold text-gray-900">一人公司</h1>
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
                  <div className="relative mt-4">
                    <button
                      onClick={() => setShowIdentities(!showIdentities)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 hover:shadow-md transition-all ${
                        getCurrentIdentityInfo().gradient ? `bg-gradient-to-r ${getCurrentIdentityInfo().gradient} text-white border-transparent` : 'bg-gradient-to-r from-purple-100 to-teal-100 border-purple-200'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md ${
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
                <div className="flex-1 overflow-y-auto backdrop-blur-xl bg-white/70 rounded-2xl p-3 border border-white/50 shadow-lg">
                  <div className="space-y-1">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = currentPage === item.id;

                      return (
                        <motion.button
                          key={item.id}
                          onClick={() => openPage(item)}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className={`w-full relative group`}
                        >
                          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                            isActive
                              ? 'bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg'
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
                              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 rounded-xl -z-10 blur opacity-50"
                              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* AI Status Card */}
                <div className="mt-4 backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-teal-500/10 rounded-2xl p-4 border border-white/50 shadow-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-semibold text-gray-900">AI系统运行中</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    已自动处理 <span className="font-bold text-purple-600">12,847</span> 项任务
                  </p>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50/30">
          {/* Browser Tabs Bar */}
          <div className="flex items-center gap-1 px-4 pt-3 bg-white/50 backdrop-blur-sm border-b border-gray-200 overflow-x-auto shrink-0 z-20">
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
                       ? 'bg-white border-gray-200 text-gray-900 shadow-[0_-2px_6px_rgba(0,0,0,0.02)] z-10' 
                       : 'bg-gray-100/50 border-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-700 mt-1 mb-[1px]'
                     }
                   `}
                 >
                   <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-purple-600' : 'text-gray-400'}`} />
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
                     <div className="absolute -bottom-[1px] left-0 right-0 h-[1px] bg-white z-20" />
                   )}
                 </div>
               );
             })}
          </div>

          {/* Top Bar */}
          <header className="flex-shrink-0 p-4 pt-2">
            {(() => {
              // Hide the top header on the AI Upload Wizard page to provide a full-screen immersive experience
              // This matches the "Back" button logic added earlier
              const currentTab = tabs.find(t => t.id === activeTabId);
              const isAIUploadWizard = activeTabId === 'product_upload' || currentTab?.label === 'AI 智能上货';
              
              if (isAIUploadWizard) return null;

              return (
                <div className="backdrop-blur-xl bg-white/70 rounded-2xl shadow-lg border border-white/50 py-[0px] mt-[10px] mr-[0px] mb-[0px] ml-[0px] m-[0px] px-[24px] py-[5px]">
                  <div className="flex items-center justify-between mx-[0px] my-[10px] mt-[5px] mr-[0px] mb-[8px] ml-[0px]">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-teal-500 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                      >
                        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                      </button>

                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-600" />
                        <h2 className="text-xl font-bold text-gray-900">
                          {menuItems.find(item => item.id === currentPage)?.label || "AI供应链服务中心"}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* AI智能搜索 */}
                      <div className="relative">
                        <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-500" />
                        <input
                          type="text"
                          placeholder="✨ AI智能搜索..."
                          className="pl-10 pr-4 py-2 rounded-xl bg-gradient-to-r from-purple-100 to-blue-100 border-2 border-purple-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-purple-400 w-64"
                        />
                      </div>

                      {/* Notifications */}
                      <button className="relative w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center hover:bg-white transition-all">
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
                        className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center hover:shadow-lg transition-all group"
                        title="切换到小程序端"
                      >
                        <Smartphone className="w-5 h-5 text-white" />
                      </button>

                      {/* Logout */}
                      <button className="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center hover:bg-white transition-all">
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
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : 'bg-white/50 text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Target className="w-4 h-4" />
                        <span className="text-sm font-medium">选品中心</span>
                      </button>
                      
                      <button
                        onClick={() => setSupplyChainTab('management')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          supplyChainTab === 'management'
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : 'bg-white/50 text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Package className="w-4 h-4" />
                        <span className="text-sm font-medium">产品管理</span>
                      </button>
                      
                      <button
                        onClick={() => setSupplyChainTab('suppliers')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          supplyChainTab === 'suppliers'
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : 'bg-white/50 text-gray-700 hover:bg-white'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                        <span className="text-sm font-medium">供应商</span>
                      </button>
                      
                      <button
                        onClick={() => setSupplyChainTab('data')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          supplyChainTab === 'data'
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                            : 'bg-white/50 text-gray-700 hover:bg-white'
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