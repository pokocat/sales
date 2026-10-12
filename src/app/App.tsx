import { useState, useEffect, lazy, Suspense, startTransition, useCallback } from "react";
import { motion } from "motion/react";
import { Toaster } from "sonner";
import {
  ArrowRight,
  Smartphone,
  Monitor,
  Sparkles,
  Settings,
  TruckIcon,
  Loader2,
} from "lucide-react";

// 懒加载组件 - 预加载函数
const mainAppImport = () => import("./components/MainApp");
const mobilePreviewImport = () => import("./components/MobilePreviewWrapper");
const miniAppShowcaseImport = () => import("./components/MiniAppShowcase");
const messagePageImport = () => import("./components/MessagePageShowcase");
const profitConfigImport = () => import("./components/ProfitConfigDemo");
const codeManagementImport = () => import("./components/admin/CodeManagement");
const deliveryOrderImport = () => import("./components/miniapp/DeliveryOrderDemo");
const bossMiniAppImport = () => import("./components/miniapp/BossMiniApp");
const bossGrowthFlowImport = () => import("./components/agent-system/BOSSGrowthFlow");

const MainApp = lazy(mainAppImport);
const MobilePreviewWrapper = lazy(mobilePreviewImport);
const MiniAppShowcase = lazy(miniAppShowcaseImport);
const MessagePageShowcase = lazy(messagePageImport);
const ProfitConfigDemo = lazy(profitConfigImport);
const CodeManagement = lazy(codeManagementImport);
const DeliveryOrderDemo = lazy(deliveryOrderImport);
const BossMiniApp = lazy(async () => {
  const module = await bossMiniAppImport();
  return { default: module.BossMiniApp };
});
const BOSSGrowthFlow = lazy(async () => {
  const module = await bossGrowthFlowImport();
  return { default: module.BOSSGrowthFlow };
});

// 首页组件
import { Hero } from "./components/Hero";
import { Navigation } from "./components/Navigation";
import { FeatureCards } from "./components/FeatureCards";
import { StatsPanel } from "./components/StatsPanel";
import { AISection } from "./components/AISection";
import { OnePersonCompany } from "./components/OnePersonCompany";
import { Footer } from "./components/Footer";
import { BossMiniApp as DirectBossMiniApp } from "./components/miniapp/BossMiniApp";
import { BOSSGrowthFlow as DirectBOSSGrowthFlow } from "./components/agent-system/BOSSGrowthFlow";

// 加载占位
const LoadingFallback = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
    <div className="text-center">
      <Loader2 className="w-12 h-12 text-[#CCFF00] animate-spin mx-auto mb-4" />
      <p className="text-white text-lg font-bold">加载中...</p>
      <p className="text-gray-400 text-sm mt-2">正在为您准备最佳体验</p>
    </div>
  </div>
);

export default function App() {
  const requestedView = new URLSearchParams(window.location.search).get("view");
  const [activeSection, setActiveSection] = useState("home");
  const [showMainApp, setShowMainApp] = useState(false);
  const [showProfitConfig, setShowProfitConfig] = useState(false);
  const [showMiniAppShowcase, setShowMiniAppShowcase] = useState(false);
  const [showMessagePage, setShowMessagePage] = useState(false);
  const [showCodeManagement, setShowCodeManagement] = useState(false);
  const [showDeliveryOrder, setShowDeliveryOrder] = useState(false);
  const [showBossMiniApp, setShowBossMiniApp] = useState(false);
  const [showBossGrowthFlow, setShowBossGrowthFlow] = useState(false);
  const [viewMode, setViewMode] = useState<"pc" | "mobile">("pc");
  const [refreshKey, setRefreshKey] = useState(0);

  // 预加载：首页渲染后立即开始预加载常用模块
  useEffect(() => {
    const timer = setTimeout(() => {
      mainAppImport();
      mobilePreviewImport();
      miniAppShowcaseImport();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // hover 预加载
  const preloadPC = useCallback(() => { mainAppImport(); }, []);
  const preloadMobile = useCallback(() => { mobilePreviewImport(); }, []);
  const preloadMiniApp = useCallback(() => { miniAppShowcaseImport(); }, []);
  const preloadCodeMgmt = useCallback(() => { codeManagementImport(); }, []);
  const preloadDelivery = useCallback(() => { deliveryOrderImport(); }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const view = params.get("view");
    if (view === "mobile") {
      setViewMode("mobile");
      setShowMainApp(true);
    } else if (view === "pc") {
      setViewMode("pc");
      setShowMainApp(true);
    } else if (view === "profit-config") {
      setShowProfitConfig(true);
    } else if (view === "mini-app-showcase") {
      setShowMiniAppShowcase(true);
    } else if (view === "message-page") {
      setShowMessagePage(true);
    } else if (view === "code-management") {
      setShowCodeManagement(true);
    } else if (view === "delivery-order") {
      setShowDeliveryOrder(true);
    } else if (view === "boss-mini-app") {
      setShowBossMiniApp(true);
    } else if (view === "boss-growth-flow") {
      setShowBossGrowthFlow(true);
    }
  }, []);

  const handleBackToHome = () => {
    startTransition(() => {
      setShowMainApp(false);
      setShowProfitConfig(false);
      setShowMiniAppShowcase(false);
      setShowMessagePage(false);
      setShowCodeManagement(false);
      setShowDeliveryOrder(false);
      setShowBossMiniApp(false);
      setShowBossGrowthFlow(false);
      setRefreshKey(prev => prev + 1);
    });
    const url = new URL(window.location.href);
    url.searchParams.delete("view");
    window.history.pushState({}, "", url.toString());
  };

  if (showMiniAppShowcase) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <MiniAppShowcase onBackToHome={handleBackToHome} />
      </Suspense>
    );
  }

  if (showMessagePage) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <MessagePageShowcase onBackToHome={handleBackToHome} />
      </Suspense>
    );
  }

  if (showProfitConfig) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <ProfitConfigDemo />
      </Suspense>
    );
  }

  if (showCodeManagement) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <CodeManagement />
      </Suspense>
    );
  }

  if (showDeliveryOrder) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <DeliveryOrderDemo />
      </Suspense>
    );
  }

  if (showBossMiniApp) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <BossMiniApp />
      </Suspense>
    );
  }

  if (showBossGrowthFlow) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <BOSSGrowthFlow />
      </Suspense>
    );
  }

  if (requestedView === "boss-mini-app") {
    return <DirectBossMiniApp />;
  }

  if (requestedView === "boss-growth-flow") {
    return <DirectBOSSGrowthFlow />;
  }

  if (showMainApp) {
    if (viewMode === "mobile") {
      return (
        <Suspense fallback={
          <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
            <div className="text-center">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#CCFF00] border-r-transparent mb-4"></div>
              <p className="text-white text-lg">正在加载小程序端...</p>
              <p className="text-gray-400 text-sm mt-2">请稍候</p>
            </div>
          </div>
        }>
          <MobilePreviewWrapper
            key={`mobile-${refreshKey}`}
            onSwitchToPC={() => {
              setViewMode("pc");
              setShowMainApp(true);
            }}
            onBackToHome={handleBackToHome}
          />
        </Suspense>
      );
    }
    return (
      <Suspense fallback={<LoadingFallback />}>
        <MainApp key={`pc-${refreshKey}`} />
      </Suspense>
    );
  }

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 relative overflow-hidden">
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse" />
          <div
            className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-teal-300/10 via-transparent to-transparent rounded-full blur-2xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div
          className="fixed bottom-8 right-8 z-[9999] flex flex-col gap-3"
          style={{ pointerEvents: 'auto' }}
        >
          <button
            onClick={() => {
              startTransition(() => {
                setViewMode("pc");
                setShowMainApp(true);
              });
              const url = new URL(window.location.href);
              url.searchParams.set("view", "pc");
              window.history.pushState({}, "", url.toString());
            }}
            onMouseEnter={preloadPC}
            className="group relative px-8 py-4 rounded-2xl overflow-hidden shadow-2xl cursor-pointer hover:scale-105 active:scale-95 transition-transform"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600 opacity-0 group-hover:opacity-100 blur transition-opacity" />
            <div className="relative flex items-center gap-3 text-white font-semibold">
              <Monitor className="w-6 h-6" />
              <span className="text-lg">PC端系统</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              startTransition(() => {
                setViewMode("mobile");
                setShowMainApp(true);
              });
              const url = new URL(window.location.href);
              url.searchParams.set("view", "mobile");
              window.history.pushState({}, "", url.toString());
            }}
            onMouseEnter={preloadMobile}
            className="group relative px-8 py-4 rounded-2xl overflow-hidden shadow-2xl cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            style={{ zIndex: 10000, position: 'relative', pointerEvents: 'auto' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 blur transition-opacity pointer-events-none" />
            <div className="relative flex items-center gap-3 text-white font-semibold pointer-events-none">
              <Smartphone className="w-6 h-6" />
              <span className="text-lg">小程序端</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <motion.button
            onClick={() => {
              startTransition(() => setShowMiniAppShowcase(true));
              const url = new URL(window.location.href);
              url.searchParams.set("view", "mini-app-showcase");
              window.history.pushState({}, "", url.toString());
            }}
            onMouseEnter={preloadMiniApp}
            onTouchStart={preloadMiniApp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-yellow-400 to-lime-500" />
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-yellow-400 to-lime-500 opacity-0 group-hover:opacity-100 blur transition-opacity" />
            <div className="relative flex items-center gap-3 text-black font-semibold">
              <Sparkles className="w-6 h-6" />
              <span className="text-lg">小程序展示中心</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>

          <motion.button
            onClick={() => {
              startTransition(() => setShowCodeManagement(true));
              const url = new URL(window.location.href);
              url.searchParams.set("view", "code-management");
              window.history.pushState({}, "", url.toString());
            }}
            onMouseEnter={preloadCodeMgmt}
            onTouchStart={preloadCodeMgmt}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-900" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-900 opacity-0 group-hover:opacity-100 blur transition-opacity" />
            <div className="relative flex items-center gap-3 text-white font-semibold">
              <Settings className="w-6 h-6" />
              <span className="text-lg">代码管理</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>

          <motion.button
            onClick={() => {
              startTransition(() => setShowDeliveryOrder(true));
              const url = new URL(window.location.href);
              url.searchParams.set("view", "delivery-order");
              window.history.pushState({}, "", url.toString());
            }}
            onMouseEnter={preloadDelivery}
            onTouchStart={preloadDelivery}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 blur transition-opacity" />
            <div className="relative flex items-center gap-3 text-white font-semibold">
              <TruckIcon className="w-6 h-6" />
              <span className="text-lg">发货单演示</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>
        </div>

        <div className="relative z-10">
          <Navigation
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
          <Hero onStartClick={() => {
            startTransition(() => setShowMainApp(true));
          }} />
          <FeatureCards />
          <StatsPanel />
          <AISection />
          <OnePersonCompany
            onStartClick={() => {
              startTransition(() => setShowMainApp(true));
            }}
          />
          <Footer />
        </div>
      </div>
    </>
  );
}