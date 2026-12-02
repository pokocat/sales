import { useState } from "react"; // force-reload
import { motion } from "motion/react";
import { Monitor, Home, ZoomIn, ZoomOut, RotateCcw, Smartphone, ChevronDown, Users, User, Building2, X, GripVertical, Plus, Check, Sparkles, Layout, Loader2, AppWindow } from "lucide-react";
import DealerMiniApp from "./miniapp/DealerMiniApp";
import AIConfigCenterModal from "./miniapp/AIConfigCenterModal";
import { channelConfig, projectMarketData } from "./miniapp/projectData";

// 加载占位组件
const MiniAppLoadingFallback = () => (
  <div className="flex items-center justify-center h-full">
    <div className="text-center">
      <Loader2 className="w-8 h-8 text-[#CCFF00] animate-spin mx-auto mb-2" />
      <p className="text-white text-xs">加载小程序...</p>
    </div>
  </div>
);

interface MobilePreviewWrapperProps {
  onSwitchToPC?: () => void;
  onBackToHome: () => void;
}

// 常见手机型号尺寸
const phoneModels = [
  { name: 'iPhone 16 Pro Max', width: 440, height: 956, rounded: '3.5rem', scale: 1 },
  { name: 'iPhone 14 Pro', width: 393, height: 852, rounded: '3.5rem', scale: 1 },
  { name: 'iPhone SE', width: 375, height: 667, rounded: '2rem', scale: 1 },
  { name: 'Pixel 7', width: 412, height: 915, rounded: '2.5rem', scale: 1 },
];

// 身份列表 (平台端=集合管理视图)
const roles = [
  { id: 'agent', name: '经销商', icon: User },
  { id: 'supplier', name: '供应商', icon: Building2 },
  { id: 'platform', name: '平台端', icon: Users },
];

const readStoredMiniAppRole = () => {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    return window.localStorage.getItem('miniapp-workspace-role');
  } catch {
    return null;
  }
};

export function MobilePreviewWrapper({
  onSwitchToPC,
  onBackToHome,
}: MobilePreviewWrapperProps) {
  const [scale, setScale] = useState(0.85);
  const [currentModelIndex, setCurrentModelIndex] = useState(0);
  const [showModelMenu, setShowModelMenu] = useState(false);
  const [currentRole, setCurrentRole] = useState<'agent' | 'supplier' | 'platform'>(() => {
    const savedRole = readStoredMiniAppRole();
    return savedRole === 'supplier' || savedRole === 'platform' || savedRole === 'agent' ? savedRole : 'agent';
  });
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showMiniAppMenu, setShowMiniAppMenu] = useState(false);
  const [key, setKey] = useState(0); // Used to reset app state
  
  // AI Config States
  const [showAIConfigCenter, setShowAIConfigCenter] = useState(false);
  const [showModuleManager, setShowModuleManager] = useState(false);
  const [showPCReference, setShowPCReference] = useState(false);
  const [showAIEditor, setShowAIEditor] = useState(false);
  const [activeTab, setActiveTab] = useState<'modules' | 'ai' | 'pc'>('ai');
  const [activePage, setActivePage] = useState('首页');
  const [activeModules, setActiveModules] = useState([
    { id: 'hero', name: '首页轮播', enabled: true, order: 1 },
    { id: 'category', name: '分类导航', enabled: true, order: 2 },
    { id: 'products', name: '商品列表', enabled: true, order: 3 },
    { id: 'promo', name: '促销活动', enabled: true, order: 4 },
    { id: 'brand', name: '品牌专区', enabled: false, order: 5 },
    { id: 'news', name: '新闻资讯', enabled: false, order: 6 },
  ]);

  const currentModel = phoneModels[currentModelIndex];
  const activeRoleConfig = roles.find(r => r.id === currentRole) || roles[0];

  const handleRefresh = () => {
    setKey(prev => prev + 1);
  };

  const toggleModule = (moduleId: string) => {
    setActiveModules(prev => 
      prev.map(m => m.id === moduleId ? { ...m, enabled: !m.enabled } : m)
    );
  };

  const handleSyncPCLayout = () => {
    setShowPCReference(true);
    setActiveTab('pc');
    // Simulate PC layout sync
    setTimeout(() => {
      console.log('PC布局已同步到小程序');
    }, 1000);
  };

  const handleAIEdit = () => {
    setShowAIEditor(true);
    setActiveTab('ai');
  };

  const handleModuleManager = () => {
    setShowModuleManager(true);
    setActiveTab('modules');
  };

  return (
    <div className="flex flex-col h-full w-full bg-gray-100 overflow-hidden relative">
      {/* Toolbar */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBackToHome}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
            title="Return to Canvas"
          >
            <Home className="w-5 h-5" />
          </button>
          
          <div className="h-6 w-px bg-gray-200"></div>

          {/* Model Selector */}
          <div className="relative">
            <button 
              onClick={() => setShowModelMenu(!showModelMenu)}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors"
            >
              <Smartphone className="w-4 h-4" />
              {currentModel.name}
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
            
            {showModelMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowModelMenu(false)}></div>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20 py-1">
                  {phoneModels.map((model, index) => (
                    <button
                      key={model.name}
                      onClick={() => {
                        setCurrentModelIndex(index);
                        setShowModelMenu(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center justify-between ${
                        index === currentModelIndex ? 'text-blue-600 font-medium bg-blue-50' : 'text-gray-700'
                      }`}
                    >
                      {model.name}
                      {index === currentModelIndex && <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="h-6 w-px bg-gray-200"></div>

          {/* Role Selector */}
          <div className="relative">
            <button 
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors"
            >
              <activeRoleConfig.icon className="w-4 h-4" />
              {activeRoleConfig.name}端
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
            
            {showRoleMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowRoleMenu(false)}></div>
                <div className="absolute top-full left-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20 py-1">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => {
                        setCurrentRole(role.id as any);
                        setShowRoleMenu(false);
                        setKey(prev => prev + 1); // Reset app when switching role
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 ${
                        currentRole === role.id ? 'text-blue-600 font-medium bg-blue-50' : 'text-gray-700'
                      }`}
                    >
                      <role.icon className="w-4 h-4" />
                      {role.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setScale(Math.max(0.5, scale - 0.1))}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-gray-500 w-12 text-center">{Math.round(scale * 100)}%</span>
          <button 
            onClick={() => setScale(Math.min(1.5, scale + 0.1))}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <div className="h-6 w-px bg-gray-200 mx-2"></div>

          {/* 项目小程序切换：选择后在模拟器内直接打开对应项目的独立小程序 */}
          <div className="relative">
            <button 
              onClick={() => setShowMiniAppMenu(!showMiniAppMenu)}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
              title="项目小程序切换"
            >
              <AppWindow className="w-4 h-4" />
            </button>
            {showMiniAppMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowMiniAppMenu(false)}></div>
                <div className="absolute top-full right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20 py-1">
                  <p className="px-4 py-1.5 text-[10px] font-bold text-gray-400">打开项目小程序</p>
                  {projectMarketData.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent('launch-project-miniapp', { detail: { projectId: project.id } }));
                        setShowMiniAppMenu(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2.5 text-gray-700"
                    >
                      <span 
                        className="w-2 h-2 rounded-full shrink-0" 
                        style={{ backgroundColor: channelConfig[project.supportedChannels.find((ch) => ch.endsWith('_miniapp')) ?? '']?.brandColor ?? '#CCFF00' }}
                      ></span>
                      <span className="truncate">{project.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          
          <div className="h-6 w-px bg-gray-200 mx-2"></div>
          
          <button 
            onClick={handleRefresh}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
            title="Restart App"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-auto flex items-center justify-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] p-8">
        <div 
          style={{ transform: `scale(${scale})` }}
          className="transition-transform duration-300 ease-out origin-center"
        >
          {/* Phone Frame */}
          <div 
            className="bg-[#050505] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10 select-none relative z-[60] transition-all duration-500 ease-in-out group/device"
            style={{ 
              width: currentModel.width, 
              height: currentModel.height,
              borderRadius: currentModel.rounded
            }}
          >
            <div 
              className="w-full h-full bg-[#111111] overflow-hidden relative isolate transition-all duration-500 ring-1 ring-white/5"
              style={{ borderRadius: `calc(${currentModel.rounded} - 0.75rem)` }}
            >
              {/* Status Bar Time */}
              <div className="absolute top-[15px] left-[32px] z-50 text-black text-[14px] font-semibold tracking-wide pointer-events-none font-sans mix-blend-difference">
                 9:41
              </div>

              {/* Status Bar Icons (Right side) - WiFi, Cellular, Battery */}
              <div className="absolute top-[17px] right-[110px] z-50 flex items-center gap-1.5 pointer-events-none mix-blend-difference opacity-80">
                {/* Cellular */}
                <div className="flex items-end gap-0.5 h-[10px]">
                  <div className="w-[3px] h-[4px] bg-white rounded-sm"></div>
                  <div className="w-[3px] h-[6px] bg-white rounded-sm"></div>
                  <div className="w-[3px] h-[8px] bg-white rounded-sm"></div>
                  <div className="w-[3px] h-[10px] bg-white rounded-sm"></div>
                </div>
                {/* WiFi */}
                <svg width="14" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" x2="12.01" y1="20" y2="20"/></svg>
                {/* Battery */}
                <div className="w-[22px] h-[11px] border border-white rounded-[4px] p-[1.5px] flex items-center relative">
                  <div className="h-full bg-white rounded-[1px] w-[80%]"></div>
                  <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[2px] h-[4px] bg-white rounded-r-[2px]"></div>
                </div>
              </div>

              {/* 灵动岛 */}
              <div className="absolute top-[11px] left-1/2 transform -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-[20px] z-50 pointer-events-none border border-[#CCFF00]/20 flex items-center justify-end px-3 gap-2 overflow-hidden shadow-[0_0_15px_rgba(204,255,0,0.1)_inset]">
                 <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]/40 shadow-inner"></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-[#111] shadow-inner border border-[#CCFF00]/10 flex items-center justify-center">
                   <div className="w-1 h-1 rounded-full bg-[#CCFF00]/20"></div>
                 </div>
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[130px] h-[5px] bg-[#CCFF00]/40 rounded-full z-50 pointer-events-none backdrop-blur-md mix-blend-screen shadow-[0_0_10px_rgba(204,255,0,0.5)]"></div>

              {/* App Content & AI Editor Overlay */}
              <div data-miniapp-preview-root className="relative w-full h-full group/editor">
                <DealerMiniApp key={key} role={currentRole} onRoleChange={setCurrentRole} />
                
                {/* Workspace Role Content Base */}

                {/* AI Config Tools FAB (Floating Action Button) */}
                <div data-miniapp-preview-actions className="absolute bottom-[35px] right-[15px] z-[60] flex flex-col gap-3 group/fab">
                  {/* Expandable Tool Menu */}
                  <div className="flex flex-col gap-2 opacity-0 translate-y-4 pointer-events-none group-hover/fab:opacity-100 group-hover/fab:translate-y-0 group-hover/fab:pointer-events-auto transition-all duration-300 ease-out origin-bottom">
                    {/* Add/Remove Modules */}
                    <button 
                      onClick={handleModuleManager}
                      className="w-[40px] h-[40px] bg-black/80 backdrop-blur-md rounded-full border border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] shadow-[0_0_10px_rgba(204,255,0,0.2)] hover:bg-[#CCFF00]/20 hover:border-[#CCFF00] hover:shadow-[0_0_15px_rgba(204,255,0,0.5)] transition-all relative overflow-hidden group/btn" 
                      title="模块管理 (Module Management)"
                    >
                      <div className="absolute inset-0 bg-[#CCFF00]/0 group-hover/btn:bg-[#CCFF00]/10 transition-colors"></div>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
                    </button>
                    {/* PC Reference Sync */}
                    <button 
                      onClick={handleSyncPCLayout}
                      className="w-[40px] h-[40px] bg-black/80 backdrop-blur-md rounded-full border border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] shadow-[0_0_10px_rgba(204,255,0,0.2)] hover:bg-[#CCFF00]/20 hover:border-[#CCFF00] hover:shadow-[0_0_15px_rgba(204,255,0,0.5)] transition-all relative overflow-hidden group/btn" 
                      title="参考PC布局 (Reference PC Layout)"
                    >
                      <div className="absolute inset-0 bg-[#CCFF00]/0 group-hover/btn:bg-[#CCFF00]/10 transition-colors"></div>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="12" x="3" y="4" rx="2" ry="2"/><line x1="2" x2="22" y1="20" y2="20"/></svg>
                    </button>
                  </div>
                  
                  {/* Main AI Edit Trigger */}
                  <button 
                    onClick={handleAIEdit}
                    className="w-[48px] h-[48px] bg-black/95 backdrop-blur-xl rounded-full border border-[#CCFF00] flex items-center justify-center text-[#CCFF00] shadow-[0_0_20px_rgba(204,255,0,0.3)] relative group-hover/fab:shadow-[0_0_30px_rgba(204,255,0,0.6)] group-hover/fab:scale-105 transition-all duration-300 overflow-hidden" 
                    title="AI智能配置 (AI Smart Configuration)"
                  >
                    <div className="absolute inset-0 bg-[#CCFF00]/10 animate-pulse"></div>
                    {/* Glowing Core */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-[#CCFF00]/30 rounded-full blur-md"></div>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 drop-shadow-[0_0_8px_rgba(204,255,0,0.9)]"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
                  </button>
                </div>

                <div
                  id="miniapp-modal-root"
                  className="absolute inset-0 z-[220] pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unified AI Configuration Panel - Cyberpunk Style with AI Operator Layout */}
      {(showModuleManager || showPCReference || showAIEditor) && (
        <AIConfigCenterModal
          onClose={() => {
            setShowModuleManager(false);
            setShowPCReference(false);
            setShowAIEditor(false);
          }}
          previewComponent={(page) => {
            // 页面映射逻辑
            let targetPage = "home";
            if (page === "首页") targetPage = "home";
            if (page === "商品分类") targetPage = "market";
            if (page === "个人中心") targetPage = "profile";
            if (page === "商品详情") targetPage = "product-detail";
            if (page === "购物车") targetPage = "task";
            if (page === "订单结算") targetPage = "workspace";
            if (page === "支付成功") targetPage = "home";

            return <DealerMiniApp key={targetPage} role={currentRole} page={targetPage} onRoleChange={setCurrentRole} />;
          }}
        />
      )}
    </div>
  );
}

export default MobilePreviewWrapper;
