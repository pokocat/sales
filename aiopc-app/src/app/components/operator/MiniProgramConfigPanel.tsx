import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Smartphone,
  Layout,
  Palette,
  Sparkles,
  Zap,
  Bot,
  ChevronRight,
  Save,
  Globe,
  Search,
  ShoppingCart,
  User,
  Menu,
  Box,
  Layers,
  FileText,
  Type,
  Image as ImageIcon,
  Grid,
  List,
  CheckCircle,
  Settings,
  ArrowLeft,
  Eye,
  Monitor,
  Share2,
  MessageSquare,
  Copy,
  Phone,
  Filter,
  ChevronDown,
  Minus,
  Plus,
  RotateCcw,
  Star,
  Smile,
  Wallet,
  Brain,
  TrendingUp,
  Heart,
  ShoppingBag,
  Building,
  Briefcase,
  IdCard,
  CreditCard
} from 'lucide-react';
import robotImage from 'figma:asset/38cdb59eb8c4edf501d3cd927d14f3ff16aefc13.png';
import templateGame from 'figma:asset/6607780e7e4e83ab51ef347a4e0e17cfc6661b50.png';
import templateMember from 'figma:asset/fea19861e8461a9820b6d17a08b03a441b1f116b.png';
import templateSocial from 'figma:asset/50500f975a522c5f50dcb7be916f7884519fcbbf.png';
import templateLoginForest from 'figma:asset/645f01998b5da15e92f02be2fd5bba10d3c3b3e9.png';
import templateLoginMusic from 'figma:asset/8713cdd45bdcea8179fbbd47b670d201745f7d61.png';
import templateLoginShow from 'figma:asset/5d3fee927c44645f7c5429915f33183ceaa9f5d9.png';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { MiniSelectionPage } from '../miniapp/MiniSelectionPage';
import { MiniManagedSelection } from '../miniapp/MiniManagedSelection';
import { MiniTemplateSelection } from '../miniapp/MiniTemplateSelection';
import { MiniProductAudit, MiniSupplyCenter, MiniSupplierMgr, MiniSelfUpload, MiniSelectionManifest, MiniProductLibrary } from '../miniapp/MiniAppPages';
import { MiniAgentWarehouse } from '../miniapp/MiniAgentWarehouse';

interface MiniProgramConfigPanelProps {
  onClose: () => void;
  programId: string;
}

export function MiniProgramConfigPanel({ onClose, programId }: MiniProgramConfigPanelProps) {
  const [activePage, setActivePage] = useState('login');
  const [workspaceRole, setWorkspaceRole] = useState<'agent' | 'supplier' | 'platform'>('agent');
  const [activeChat, setActiveChat] = useState<any>(null);
  const [activeSubPage, setActiveSubPage] = useState<string | null>(null);
  const [viewScale, setViewScale] = useState(0.85);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showReferrerPopup, setShowReferrerPopup] = useState(false);
  const [showServicePopup, setShowServicePopup] = useState(false);
  const [selectedModel, setSelectedModel] = useState('iphone-16-pro-max');
  const [config, setConfig] = useState({
    theme: 'minimalist',
    primaryColor: 'black',
    density: 'comfortable',
    showSearch: true,
    showBanner: true,
    gridColumns: 2,
    aiRecommendation: true
  });

  const [previewTemplateImage, setPreviewTemplateImage] = useState<string | null>(null);
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(null);
  const [previewPageIndex, setPreviewPageIndex] = useState(0);
  const [previewIsDouble, setPreviewIsDouble] = useState(true);
  const [activeTemplateTab, setActiveTemplateTab] = useState<'business' | 'login'>('business');

  const TEMPLATES = [
    { id: 'boss', name: '电竞陪练', subName: '首页', img: templateGame, pageIndex: 0, tag: '服务预约', color: 'bg-green-500', isDouble: true },
    { id: 'boss', name: '电竞陪练', subName: '详情页', img: templateGame, pageIndex: 1, tag: '大神主页', color: 'bg-green-500/80', isDouble: true },
    { id: 'classic', name: '会员中心', subName: '首页', img: templateMember, pageIndex: 0, tag: '权益体系', color: 'bg-yellow-500', isDouble: true },
    { id: 'classic', name: '会员中心', subName: '权益页', img: templateMember, pageIndex: 1, tag: '积分商城', color: 'bg-yellow-500/80', isDouble: true },
    { id: 'social', name: '兴趣社区', subName: '首页', img: templateSocial, pageIndex: 0, tag: '社交互动', color: 'bg-purple-500', isDouble: true },
    { id: 'social', name: '兴趣社区', subName: '详情页', img: templateSocial, pageIndex: 1, tag: '热门话题', color: 'bg-purple-500/80', isDouble: true },
  ];

  const LOGIN_TEMPLATES = [
     { id: 'login-forest', name: '森林派对', subName: '登录页', img: templateLoginForest, pageIndex: 0, tag: '清新风', color: 'bg-green-400', isDouble: false },
     { id: 'login-music', name: '汽水音乐', subName: '登录页', img: templateLoginMusic, pageIndex: 0, tag: '潮流风', color: 'bg-green-300', isDouble: false },
     { id: 'login-show', name: '哇噻秀', subName: '登录页', img: templateLoginShow, pageIndex: 0, tag: '简约风', color: 'bg-emerald-400', isDouble: false },
  ];

  // 模拟 AI 生成过程
  const handleAIGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  const pages = [
    { 
      id: 'login', 
      name: '注册/登录', 
      icon: <Smartphone className="w-4 h-4" />,
      subPages: [
        { id: 'login_main', name: '登录页' },
        { id: 'register_main', name: '注册页' },
        { id: 'wechat_auth', name: '微信授权' }
      ]
    },
    { 
      id: 'home', 
      name: '首页', 
      icon: <Layout className="w-4 h-4" />,
      subPages: [
        { id: 'home_main', name: '首页主屏' },
        { id: 'search_result', name: '搜索结果' }
      ]
    },
    { id: 'catalog', name: '商品目录', icon: <Grid className="w-4 h-4" /> },
    { id: 'cart', name: '采购车', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: 'orders', name: '订单中心', icon: <FileText className="w-4 h-4" /> },
    { id: 'profile', name: '商户中心', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 bg-gray-50 flex flex-col"
    >
      {/* 顶部导航栏 */}
      <div className="bg-white border-b border-gray-200 flex flex-col flex-shrink-0 z-20">
        {/* Top Bar */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-600" />
                AI 智能配置中心
              </h2>
              <p className="text-xs text-gray-500">正在配置: {programId || '未命名小程序'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors">
              <Eye className="w-4 h-4" />
              预览
            </button>
            <button 
              onClick={handleAIGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-70"
            >
              {isGenerating ? (
                <>
                  <Zap className="w-4 h-4 animate-spin" />
                  正在生成...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  应用更改
                </>
              )}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        {/* Navigation Tabs */}
        <div className="flex flex-col w-full">
            {/* Custom Nav Configuration */}
            {(() => {
              const navTabs = [
                { id: 'login', name: '注册登陆', icon: <Smartphone className="w-4 h-4" /> },
                { 
                  id: 'home', 
                  name: '消息', 
                  icon: <MessageSquare className="w-4 h-4" />, 
                  subPages: [
                    { id: 'msg_all', name: '全部消息' },
                    { id: 'chat_boss_secretary', name: 'Boss小秘' },
                    { id: 'chat_business_steward', name: '心心' },
                    { id: 'chat_growth_coach', name: '陈院长' },
                    { id: 'chat_talent_analyst', name: '小法师' },
                    { id: 'chat_financial', name: '小财神' },
                    { id: 'chat_selection', name: '买买' }
                  ]
                },
                { id: 'task', name: '搞钱任务', icon: <Zap className="w-4 h-4" />, subPages: [
                    { id: 'task_new', name: '新手任务' },
                    { id: 'task_daily', name: '每日任务' },
                    { id: 'task_achievement', name: '成就系统' }
                ]},
                { id: 'workspace', name: '工作台', icon: <Layout className="w-4 h-4" />, subPages: [
                    { id: 'ws_dashboard', name: '经营数据' },
                    { id: 'ws_orders', name: '订单管理' },
                    { id: 'ws_clients', name: '客户列表' }
                ]},
                { id: 'market', name: '项目市场', icon: <Box className="w-4 h-4" />, subPages: [
                    { id: 'mkt_recommend', name: '推荐项目' },
                    { id: 'mkt_new', name: '最新上架' },
                    { id: 'mkt_hot', name: '热门排行' }
                ]},
                { id: 'profile', name: '我的', icon: <User className="w-4 h-4" />, subPages: [
                    { id: 'pf_info', name: '个人信息' },
                    { id: 'pf_security', name: '账号安全' },
                    { id: 'pf_settings', name: '设置' }
                ]}
              ];

              const currentTab = navTabs.find(t => t.id === activePage) || navTabs[0];

              return (
                <>
                  <div className="flex items-center px-6 gap-8 h-12 overflow-x-auto no-scrollbar border-b border-gray-50">
                    {navTabs.map((page) => {
                      const isLoginActive = page.id === 'login' && ['login', 'wechat_auth', 'register_success', 'register_failed'].includes(activePage);
                      const isActive = activePage === page.id || isLoginActive;
                      
                      return (
                        <button
                          key={page.id}
                          onClick={() => {
                            setActivePage(page.id);
                            
                            // 切换页面时自动切换模版库
                            if (page.id === 'login') {
                              setActiveTemplateTab('login');
                            } else {
                              setActiveTemplateTab('business');
                            }

                            if (page.subPages && page.subPages.length > 0) {
                              if (typeof setActiveSubPage === 'function') {
                                setActiveSubPage(page.subPages[0].id);
                              }
                            } else {
                              if (typeof setActiveSubPage === 'function') {
                                setActiveSubPage(undefined);
                              }
                            }
                          }}
                          className={`flex items-center gap-2 h-full text-sm font-bold transition-all relative px-1 shrink-0 ${
                            isActive
                              ? 'text-black' 
                              : 'text-gray-500 hover:text-black'
                          }`}
                        >
                          {page.icon}
                          {page.name}
                          {isActive && (
                            <motion.div
                              layoutId="activeTab"
                              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Sub Navigation */}
                  <AnimatePresence mode="wait">
                    {(['login', 'wechat_auth', 'register_success', 'register_failed'].includes(activePage)) ? (
                      <motion.div 
                        key="login-sub"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="flex items-center px-6 gap-3 py-2 bg-gray-50/50 border-b border-gray-100 overflow-x-auto no-scrollbar"
                      >
                          {[
                            { id: 'login', name: '登录页' },
                            { id: 'wechat_auth', name: '授权页' },
                            { id: 'register_success', name: '注册成功' },
                            { id: 'register_failed', name: '注册失败' }
                          ].map(sub => (
                            <button
                              key={sub.id}
                              onClick={() => setActivePage(sub.id)}
                              className={`text-xs px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                                activePage === sub.id
                                  ? 'bg-blue-600 text-white shadow-sm font-medium'
                                  : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
                              }`}
                            >
                              {sub.name}
                            </button>
                          ))}
                      </motion.div>
                    ) : (currentTab.subPages && (
                      <motion.div 
                        key="other-sub"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="flex items-center px-6 gap-3 py-2 bg-gray-50/50 border-b border-gray-100 overflow-x-auto no-scrollbar"
                      >
                          {currentTab.subPages.map(sub => (
                            <button
                              key={sub.id}
                              onClick={() => {
                                if (typeof setActiveSubPage === 'function') setActiveSubPage(sub.id);
                                if (['chat_boss_secretary', 'chat_business_steward', 'chat_growth_coach', 'chat_talent_analyst', 'chat_financial', 'chat_selection'].includes(sub.id)) {
                                  setActiveChat({ 
                                    name: sub.name, 
                                    tag: sub.id === 'chat_boss_secretary' ? 'Boss助理' :
                                         sub.id === 'chat_business_steward' ? '业务管家' :
                                         sub.id === 'chat_growth_coach' ? '成长教练' :
                                         sub.id === 'chat_talent_analyst' ? '天赋潜能分析师' :
                                         sub.id === 'chat_financial' ? '财务官' :
                                         sub.id === 'chat_selection' ? '选品官' : 'AI Assistant',
                                    tagColor: sub.id === 'chat_boss_secretary' ? 'bg-[#E0F2F1] text-[#004D40]' :
                                              sub.id === 'chat_business_steward' ? 'bg-[#F5F5F5] text-gray-600' :
                                              sub.id === 'chat_growth_coach' ? 'bg-[#E0F7FA] text-[#006064]' :
                                              sub.id === 'chat_talent_analyst' ? 'bg-[#F3E8FF] text-[#7E22CE]' :
                                              sub.id === 'chat_financial' ? 'bg-[#FFF8E1] text-[#F57F17]' :
                                              sub.id === 'chat_selection' ? 'bg-[#FFF3E0] text-[#E65100]' : 'bg-black text-white',
                                    time: 'Just now',
                                    msg: sub.id === 'chat_boss_secretary' ? 'Boss，上周的经营数据已生成，请查阅。' : '为您服务，Boss。',
                                    badge: 0,
                                    showDetail: false 
                                  });
                                  setActivePage('chat_detail');
                                }
                              }}
                              className={`text-xs px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                                (activeSubPage === sub.id) || (currentTab.subPages && activeSubPage === undefined && sub === currentTab.subPages[0])
                                  ? 'bg-blue-600 text-white shadow-sm font-medium'
                                  : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
                              }`}
                            >
                              {sub.name}
                            </button>
                          ))}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </>
              );
            })()}
        </div>
      </div>

      {/* 主体内容区 - 三栏布局 */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* 左侧：实时预览 (B2B 风格) */}
        {/* 左侧：实时预览 (B2B 风格) */}
        <div className="w-[480px] flex-shrink-0 bg-gray-100 flex flex-col border-r border-gray-200 relative overflow-hidden">
          {/* Controls Overlay */}
          <div className="absolute inset-0 pointer-events-none z-50">
            <div className="absolute top-4 left-4 z-[60] bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-gray-200 flex items-center gap-2 transition-all hover:shadow-md hover:border-gray-300 pointer-events-auto scale-75 origin-top-left">
               <div className="p-1 bg-gray-100 rounded-full">
                 <Smartphone className="w-3 h-3 text-gray-600" />
               </div>
               <div className="flex flex-col">
                 <span className="text-[8px] text-gray-400 font-medium leading-none mb-0.5">Device Preview</span>
                 <div className="relative">
                   <select 
                     value={selectedModel}
                     onChange={(e) => setSelectedModel(e.target.value)}
                     className="bg-transparent text-[10px] font-bold text-gray-900 outline-none cursor-pointer appearance-none pr-4 w-full"
                   >
                      <option value="iphone-16-pro-max">iPhone 16 Pro Max</option>
                      <option value="iphone-15-pro">iPhone 15 Pro</option>
                      <option value="iphone-14-pro">iPhone 14 Pro</option>
                      <option value="iphone-13-mini">iPhone 13 Mini</option>
                   </select>
                   <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                 </div>
               </div>
               <div className="w-px h-4 bg-gray-200 mx-0.5"></div>
               <button onClick={() => setViewScale(0.5)} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors" title="Reset Scale (50%)">
                 <RotateCcw className="w-3 h-3" />
               </button>
            </div>

            <div className="absolute top-4 right-4 z-10 pointer-events-auto">
              <div className="relative group z-50">
                <button className="bg-white/80 backdrop-blur-xl shadow-sm border border-gray-200 rounded-full pl-1.5 pr-3.5 py-1.5 flex items-center gap-2.5 hover:bg-white hover:border-gray-300 hover:shadow-md transition-all duration-300">
                  <div className="w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-lg shadow-gray-900/20">
                    <Filter className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex flex-col items-start gap-[1px]">
                    <span className="text-[9px] text-gray-400 font-medium uppercase tracking-wider">Template</span>
                    <span className="text-xs font-bold text-gray-900 leading-none">
                      {[
                        { id: 'boss', name: 'Boss模式' },
                        { id: 'classic', name: '经典电商' },
                        { id: 'social', name: '社交裂变' },
                        { id: 'content', name: '内容种草' }
                      ].find(t => t.id === config.theme)?.name || 'Boss模式'}
                    </span>
                  </div>
                  <div className="w-px h-5 bg-gray-200 mx-0.5"></div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-900 group-hover:rotate-180 transition-transform duration-300" />
                </button>

                {/* Dropdown Panel */}
                <div className="absolute right-0 top-full mt-2 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-100/50 p-2 hidden group-hover:block animate-in fade-in zoom-in-95 slide-in-from-top-2 origin-top-right">
                  <div className="px-2 py-2 border-b border-gray-100 mb-1 flex items-center justify-between">
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Template</p>
                     <span className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded text-xs">4 Available</span>
                  </div>
                  <div className="space-y-1 max-h-[300px] overflow-y-auto no-scrollbar">
                    {[
                      { id: 'boss', name: 'Boss模式', desc: '极简黑白灰 · 养成系', icon: Sparkles, color: 'text-black bg-black/5' },
                      { id: 'classic', name: '经典电商', desc: '高效转化 · 传统布局', icon: ShoppingCart, color: 'text-orange-600 bg-orange-50' },
                      { id: 'social', name: '社交裂变', desc: '拼团分销 · 快速获客', icon: Share2, color: 'text-purple-600 bg-purple-50' },
                      { id: 'content', name: '内容种草', desc: '图文视频 · 沉浸体验', icon: Layers, color: 'text-pink-600 bg-pink-50' }
                    ].map((template) => (
                      <button
                        key={template.id}
                        onClick={() => setConfig({ ...config, theme: template.id })}
                        className={`w-full flex items-start gap-3 p-2.5 rounded-xl transition-all group/item ${
                          config.theme === template.id 
                            ? 'bg-gray-100 ring-1 ring-black/5' 
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-lg ${template.color} flex items-center justify-center shrink-0 shadow-sm group-hover/item:scale-110 transition-transform`}>
                          <template.icon className="w-4.5 h-4.5" />
                        </div>
                        <div className="flex-1 text-left pt-0.5">
                          <div className="flex items-center justify-between">
                            <span className={`text-xs font-bold ${config.theme === template.id ? 'text-gray-900' : 'text-gray-700'}`}>
                              {template.name}
                            </span>
                            {config.theme === template.id && <CheckCircle className="w-3.5 h-3.5 text-black" />}
                          </div>
                          <span className="text-[10px] text-gray-400 leading-tight block mt-0.5 font-medium">
                            {template.desc}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  {/* Footer */}
                  <div className="mt-1 pt-2 border-t border-gray-100 px-1">
                     <button className="w-full py-1.5 text-[10px] text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-center gap-1">
                        <Settings className="w-3 h-3" />
                        配置模版参数
                     </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Canvas Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-full px-2 py-1.5 border border-gray-100 ring-1 ring-black/5 transform transition-all hover:scale-105 pointer-events-auto">
                <button onClick={() => setViewScale(s => Math.max(0.4, s - 0.1))} className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded-full text-gray-500 transition-colors"><Minus className="w-3.5 h-3.5" /></button>
                <span className="text-[10px] font-bold text-gray-700 w-9 text-center tabular-nums">{Math.round(viewScale * 100)}%</span>
                <button onClick={() => setViewScale(s => Math.min(1.5, s + 0.1))} className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded-full text-gray-500 transition-colors text-[15px]"><Plus className="w-3.5 h-3.5" /></button>
                <div className="w-px h-3 bg-gray-200 mx-1"></div>
                <button onClick={() => setViewScale(0.85)} className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded-full text-gray-500 transition-colors" title="复位"><RotateCcw className="w-3.5 h-3.5" /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col items-center py-20 no-scrollbar relative">


            <motion.div 
              drag
              dragMomentum={false}
              initial={{ y: 0 }}
              animate={{ 
                scale: viewScale,
                width: selectedModel === 'iphone-16-pro-max' ? 440 : 
                       selectedModel === 'iphone-15-pro' || selectedModel === 'iphone-14-pro' ? 393 : 375,
                height: selectedModel === 'iphone-16-pro-max' ? 956 : 
                        selectedModel === 'iphone-15-pro' || selectedModel === 'iphone-14-pro' ? 852 : 812,
                borderRadius: selectedModel === 'iphone-16-pro-max' ? 60 : 
                              selectedModel === 'iphone-13-mini' ? 48 : 55
              }}
              className="bg-white shadow-2xl border-[12px] border-[#1a1a1a] relative overflow-hidden select-none font-sans shrink-0 cursor-grab active:cursor-grabbing box-content ring-8 ring-gray-900/5"
              style={{ touchAction: 'none' }}
              onPointerDown={(e) => {
                // 允许内部交互
              }}
            >
              {/* 手机灵动岛 (Dynamic Island) */}
              <motion.div 
                animate={{ 
                   width: selectedModel === 'iphone-16-pro-max' ? 126 : 120 
                }}
                className="absolute top-[11px] left-1/2 -translate-x-1/2 h-[35px] bg-black rounded-full z-50 pointer-events-none"
              ></motion.div>
              
              {/* 状态栏 - 始终置顶 */}
              <div className="absolute top-0 w-full h-14 z-50 flex justify-between items-center px-8 pt-3 text-black pointer-events-none">
                  <span className="text-[14px] font-semibold">9:41</span>
                  <div className="flex gap-1.5 items-center">
                     <div className="flex gap-[1px] items-end h-3">
                        <div className="w-[3px] h-1.5 bg-black rounded-[1px]"></div>
                        <div className="w-[3px] h-2.5 bg-black rounded-[1px]"></div>
                        <div className="w-[3px] h-3.5 bg-black rounded-[1px]"></div>
                        <div className="w-[3px] h-3 bg-black rounded-[1px]"></div>
                     </div>
                     <div className="w-6 h-3 border-[1.5px] border-black/30 rounded-[4px] p-[1.5px] relative">
                        <div className="w-full h-full bg-black rounded-[1px]"></div>
                     </div>
                  </div>
              </div>

              {/* 核心内容区域 - Scrollable */}
              <div 
                className="w-full h-full relative bg-white overflow-y-auto no-scrollbar scroll-smooth"
                onPointerDown={(e) => e.stopPropagation()}
              >
                {previewTemplateImage ? (
                  <div className="w-full h-full relative bg-gray-900 flex flex-col group/preview overflow-hidden">
                     {/* Split View Slider */}
                     <div className="relative w-full h-full overflow-hidden">
                       {previewIsDouble ? (
                         <div 
                           className="h-full flex transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] will-change-transform"
                           style={{ 
                             width: '200%', 
                             transform: `translateX(-${previewPageIndex * 50}%)` 
                           }}
                         >
                            <div className="w-1/2 h-full relative flex items-start justify-center bg-gray-950">
                                {/* Page 1 Image */}
                                <div className="w-full h-full relative overflow-hidden">
                                   <ImageWithFallback 
                                     src={previewTemplateImage} 
                                     className="w-[200%] max-w-none h-full object-cover object-left-top absolute top-0 left-0" 
                                   />
                                   {/* Edit Overlay 1 */}
                                   <div className="absolute inset-0 bg-black/0 group-hover/preview:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover/preview:opacity-100 pointer-events-none group-hover/preview:pointer-events-auto">
                                      <button 
                                        onClick={() => {
                                          if (previewTemplateId) {
                                             setConfig(prev => ({ ...prev, theme: previewTemplateId }));
                                             setPreviewTemplateImage(null);
                                          }
                                        }}
                                        className="bg-white/90 backdrop-blur text-black px-5 py-2.5 rounded-full text-sm font-bold shadow-xl hover:bg-white transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                                      >
                                         <Sparkles className="w-4 h-4 text-purple-600" />
                                         应用并编辑
                                      </button>
                                   </div>
                                </div>
                            </div>
                            <div className="w-1/2 h-full relative flex items-start justify-center bg-gray-950">
                                {/* Page 2 Image */}
                                <div className="w-full h-full relative overflow-hidden">
                                   <ImageWithFallback 
                                     src={previewTemplateImage} 
                                     className="w-[200%] max-w-none h-full object-cover object-left-top absolute top-0 left-[-100%]" 
                                   />
                                   {/* Edit Overlay 2 */}
                                   <div className="absolute inset-0 bg-black/0 group-hover/preview:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover/preview:opacity-100 pointer-events-none group-hover/preview:pointer-events-auto">
                                      <button 
                                        onClick={() => {
                                          if (previewTemplateId) {
                                             setConfig(prev => ({ ...prev, theme: previewTemplateId }));
                                             setPreviewTemplateImage(null);
                                          }
                                        }}
                                        className="bg-white/90 backdrop-blur text-black px-5 py-2.5 rounded-full text-sm font-bold shadow-xl hover:bg-white transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                                      >
                                         <Sparkles className="w-4 h-4 text-purple-600" />
                                         应用并编辑
                                      </button>
                                   </div>
                                </div>
                            </div>
                         </div>
                       ) : (
                         <div className="w-full h-full relative bg-gray-950">
                            <ImageWithFallback 
                               src={previewTemplateImage} 
                               className="w-full h-full object-cover object-top" 
                             />
                             <div className="absolute inset-0 bg-black/0 group-hover/preview:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover/preview:opacity-100 pointer-events-none group-hover/preview:pointer-events-auto">
                                <button 
                                  onClick={() => {
                                    if (previewTemplateId) {
                                       if (activeTemplateTab === 'login') {
                                           setActivePage('login');
                                       } else {
                                           setConfig(prev => ({ ...prev, theme: previewTemplateId }));
                                       }
                                       setPreviewTemplateImage(null);
                                    }
                                  }}
                                  className="bg-white/90 backdrop-blur text-black px-5 py-2.5 rounded-full text-sm font-bold shadow-xl hover:bg-white transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                                >
                                   <Sparkles className="w-4 h-4 text-purple-600" />
                                   应用并编辑
                                </button>
                             </div>
                         </div>
                       )}
                     </div>

                     {/* Bottom Controls */}
                     <div className="absolute bottom-8 left-0 right-0 flex justify-center z-50 pointer-events-auto">
                        <button 
                          onClick={() => setPreviewTemplateImage(null)}
                          className="bg-black/60 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-xs font-bold border border-white/20 shadow-xl hover:bg-black/80 transition-all active:scale-95 flex items-center gap-2"
                        >
                          <X className="w-3.5 h-3.5" />
                          退出预览
                        </button>
                     </div>
                  </div>
                ) : activePage === 'login' ? (
                  <div className="w-full min-h-full flex flex-col relative bg-black overflow-hidden" onPointerDown={(e) => e.stopPropagation()}>
                    {/* Background - using Boss style black/green */}
                    <div className="absolute inset-0 bg-black z-0 pointer-events-none">
                        <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] bg-[#CCFF00] rounded-full blur-[120px] opacity-10 animate-pulse"></div>
                        <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-purple-600 rounded-full blur-[120px] opacity-10"></div>
                    </div>
                  
                  {/* Top Bar: Logo & Capsule */}
                  <div className="absolute top-[60px] left-0 w-full px-8 flex justify-between items-center z-40">
                     {/* Logo - Editable (Figma Style Selection) */}
                     <div tabIndex={0} className="group relative outline-none cursor-pointer p-2 -m-2 rounded-lg border-2 border-transparent hover:border-[#0C8CE9]/30 focus:border-[#0C8CE9] transition-all z-50">
                       {/* Figma Label Tag */}
                       <div className="absolute -top-[18px] left-[-2px] bg-[#0C8CE9] text-white text-[9px] font-medium px-1.5 h-[18px] flex items-center rounded-t-sm opacity-0 group-focus:opacity-100 transition-opacity pointer-events-none shadow-sm">
                          Header Component
                       </div>
                       
                       {/* Selection Handles (Visible on Focus) */}
                       <div className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-white border border-[#0C8CE9] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                       <div className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-white border border-[#0C8CE9] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                       <div className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-white border border-[#0C8CE9] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                       <div className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-white border border-[#0C8CE9] opacity-0 group-focus:opacity-100 pointer-events-none"></div>

                       <div className="flex items-end select-none" style={{ fontFamily: '"YouSheBiaoTiHei", sans-serif' }}>
                         <span className="font-extrabold text-[28px] leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#CCFF00] via-[#F0FDF4] to-white italic tracking-tighter" style={{ fontFamily: '"MiSans", sans-serif', WebkitTextStroke: '0.5px black' }}>
                            {(config as any).headerTitle || 'BOSS'}
                         </span>
                         <span className="font-black text-[22px] leading-none text-white ml-1 tracking-tighter">
                            {(config as any).subTitle || '养成式！'}
                         </span>
                       </div>
                       
                       {/* Edit Popup (Floating Toolbar Style) */}
                       <div className="absolute top-[calc(100%+8px)] left-0 w-64 bg-[#1e1e1e] text-white rounded-lg shadow-2xl p-3 z-50 invisible group-focus-within:visible animate-in slide-in-from-top-1 fade-in duration-200">
                          <div className="space-y-3">
                              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                                 <div className="flex items-center gap-2">
                                    <Type className="w-3 h-3 text-white/50" />
                                    <span className="text-[10px] font-bold text-white/90">Text Properties</span>
                                 </div>
                                 <div className="flex items-center gap-1">
                                    <span className="text-[9px] text-[#0C8CE9] font-bold bg-[#0C8CE9]/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                                      <Bot className="w-2.5 h-2.5" />
                                      AI Auto
                                    </span>
                                 </div>
                              </div>
                              <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                      <label className="text-[9px] text-white/50 w-10 shrink-0">TITLE</label>
                                      <div className="relative flex-1">
                                          <input 
                                            type="text" 
                                            value={(config as any).headerTitle || 'Boss'}
                                            onChange={(e) => setConfig({...config, headerTitle: e.target.value} as any)}
                                            className="w-full text-[10px] bg-[#2c2c2c] border border-transparent focus:border-[#0C8CE9] rounded px-2 py-1 text-white outline-none transition-all" 
                                          />
                                      </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                      <label className="text-[9px] text-white/50 w-10 shrink-0">SUB</label>
                                      <div className="relative flex-1">
                                          <input 
                                            type="text" 
                                            value={(config as any).subTitle || '养成式！'}
                                            onChange={(e) => setConfig({...config, subTitle: e.target.value} as any)}
                                            className="w-full text-[10px] bg-[#2c2c2c] border border-transparent focus:border-[#0C8CE9] rounded px-2 py-1 text-white outline-none transition-all" 
                                          />
                                          <button className="absolute right-1 top-1/2 -translate-y-1/2 text-white/30 hover:text-[#0C8CE9] transition-colors" title="AI Rewrite">
                                              <Sparkles className="w-2.5 h-2.5" />
                                          </button>
                                      </div>
                                  </div>
                              </div>
                              
                              {/* AI Insight (Dark Mode) */}
                              <div className="bg-[#2c2c2c] rounded p-2 flex flex-col gap-2">
                                  <div className="flex gap-2">
                                      <Sparkles className="w-2.5 h-2.5 text-[#0C8CE9] mt-0.5" />
                                      <p className="text-[9px] text-white/70 leading-relaxed">
                                          Detected <span className="text-white font-medium">B2B Context</span>. Suggesting professional copy.
                                      </p>
                                  </div>
                                  <button 
                                      onClick={() => setConfig({...config, subTitle: '专业货源平台'} as any)}
                                      className="w-full py-1 bg-[#0C8CE9]/10 border border-[#0C8CE9]/20 rounded text-[9px] font-medium text-[#0C8CE9] hover:bg-[#0C8CE9]/20 transition-all"
                                  >
                                      Apply: 专业货源平台
                                  </button>
                              </div>
                          </div>
                       </div>
                     </div>
                     
                     {/* Capsule */}
                     <div className="flex items-center bg-white/60 backdrop-blur-md border border-gray-200/50 rounded-full h-[32px] px-3 gap-3 shadow-sm">
                        <div className="flex gap-[3px]">
                          <div className="w-1 h-1 rounded-full bg-black"></div>
                          <div className="w-1 h-1 rounded-full bg-black"></div>
                          <div className="w-1 h-1 rounded-full bg-black"></div>
                        </div>
                        <div className="w-[1px] h-3.5 bg-gray-300"></div>
                        <div className="w-3.5 h-3.5 rounded-full border-[1.5px] border-black flex items-center justify-center">
                           <div className="w-1 h-1 rounded-full bg-black"></div>
                        </div>
                     </div>
                  </div>

                  {/* 页面内容 */}
                  <div className="flex-1 flex flex-col pt-44 px-8 relative z-20">
                    
                    <div className="w-full space-y-6">
                      <div className="text-center mb-10">
                         <h2 className="text-[16px] font-black text-black mb-3 tracking-wide">Boss养成计划启动</h2>
                         <p className="text-[12px] text-gray-400 font-normal tracking-wider">
                           让商业游戏化，让赚钱趣味化，让养成AI化
                         </p>
                      </div>

                      {/* Inputs Group - Editable (Figma Style) */}
                      <div tabIndex={0} className="group relative outline-none space-y-4 p-4 -m-4 rounded-lg border-2 border-transparent hover:border-[#CCFF00]/30 focus:border-[#CCFF00] cursor-pointer mt-2 z-40 transition-all">
                          {/* Figma Label Tag */}
                          <div className="absolute -top-[18px] left-[-2px] bg-[#CCFF00] text-black text-[9px] font-medium px-1.5 h-[18px] flex items-center rounded-t-sm opacity-0 group-focus:opacity-100 transition-opacity pointer-events-none shadow-sm">
                             Input Group
                          </div>
                          
                          {/* Handles */}
                          <div className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                          <div className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                          <div className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                          <div className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>

                          {/* Phone Input */}
                          <div className="relative pointer-events-none">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2">
                               <Smartphone className="w-4 h-4 text-[#CCFF00] stroke-[1.5]" />
                            </div>
                            <input 
                              type="text" 
                              placeholder="手机号码" 
                              className="w-full pl-[50px] pr-[16px] h-[38px] rounded-[30px] border border-white/20 text-sm font-normal text-white placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-[#CCFF00]/10 focus:border-[#CCFF00] bg-white/5 transition-all shadow-sm"
                            />
                          </div>

                          {/* Code Input */}
                          <div className="relative pointer-events-none">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2">
                               <MessageSquare className="w-4 h-4 text-[#CCFF00] stroke-[1.5]" />
                            </div>
                            <input 
                              type="text" 
                              placeholder="验证码" 
                              className="w-full pl-[50px] pr-32 h-[38px] rounded-[30px] border border-white/20 text-sm font-normal text-white placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-[#CCFF00]/10 focus:border-[#CCFF00] bg-white/5 transition-all shadow-sm"
                            />
                            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-6 bg-[#CCFF00]/20 hover:bg-[#CCFF00]/30 text-[#CCFF00] rounded-full px-3 text-[10px] font-normal transition-colors flex items-center justify-center">
                              发送验证码
                            </button>
                          </div>
                          
                          {/* Edit Popup (Dark Toolbar) */}
                          <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-[#1e1e1e] text-white rounded-lg shadow-2xl p-3 z-50 invisible group-focus-within:visible animate-in slide-in-from-top-1 fade-in duration-200">
                              <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-2">
                                  <div className="flex items-center gap-2">
                                     <Layout className="w-3 h-3 text-white/50" />
                                     <span className="text-[10px] font-bold text-white/90">Layout</span>
                                  </div>
                                  <button className="text-[9px] text-[#CCFF00] font-bold bg-[#CCFF00]/10 px-1.5 py-0.5 rounded flex items-center gap-1 hover:bg-[#CCFF00]/20 transition-colors">
                                      <Sparkles className="w-2.5 h-2.5" /> Match
                                  </button>
                              </div>
                              <div className="flex items-center gap-2">
                                 <span className="text-[9px] font-medium text-white/50 w-10">RADIUS</span>
                                 <input type="range" className="flex-1 h-1 bg-[#2c2c2c] rounded-lg accent-[#CCFF00] cursor-pointer appearance-none" />
                              </div>
                          </div>
                      </div>

                      {/* Checkbox */}
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <div className="w-3 h-3 rounded-[3px] bg-[#4FD1C5] flex items-center justify-center shadow-sm cursor-pointer">
                          <CheckCircle className="w-2.5 h-2.5 text-white fill-current" />
                        </div>
                        <span className="text-[10px] text-gray-400 font-normal">我已阅读并同意Boss养成系《用户协议》和《隐私政策》</span>
                      </div>

                      {/* Action Buttons - Editable (Figma Style) */}
                      <div tabIndex={0} className="group relative outline-none p-4 -m-4 rounded-lg border-2 border-transparent hover:border-[#CCFF00]/30 focus:border-[#CCFF00] cursor-pointer mt-2 z-30 transition-all">
                        {/* Figma Label Tag */}
                        <div className="absolute -top-[18px] left-[-2px] bg-[#CCFF00] text-black text-[9px] font-medium px-1.5 h-[18px] flex items-center rounded-t-sm opacity-0 group-focus:opacity-100 transition-opacity pointer-events-none shadow-sm">
                           Button
                        </div>
                        
                        {/* Handles */}
                        <div className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                        <div className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                        <div className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>
                        <div className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-white border border-[#CCFF00] opacity-0 group-focus:opacity-100 pointer-events-none"></div>

                        <div className="flex flex-col items-center gap-2 pointer-events-none">
                            <button 
                              className="w-full h-[32px] bg-[#CCFF00] text-black rounded-full text-xs font-bold shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:bg-[#b3ff00] transition-all"
                            >
                              登录
                            </button>
                            <p className="text-[9px] text-gray-400 font-light scale-90">
                              未注册用户验证后将自动创建账号
                            </p>
                        </div>
                        
                        {/* Edit Popup (Dark Toolbar) */}
                        <div className="absolute bottom-[calc(100%+8px)] left-0 right-0 bg-[#1e1e1e] text-white rounded-lg shadow-2xl p-3 z-50 invisible group-focus-within:visible animate-in slide-in-from-bottom-1 fade-in duration-200">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                                     <div className="flex items-center gap-2">
                                        <Palette className="w-3 h-3 text-white/50" />
                                        <span className="text-[10px] font-bold text-white/90">Fill</span>
                                     </div>
                                     <div className="flex items-center gap-1.5 bg-[#2c2c2c] px-2 py-0.5 rounded border border-white/5">
                                        <Bot className="w-3 h-3 text-white/40" />
                                        <span className="text-[9px] text-white/40">Rec:</span>
                                        <span className="text-[9px] font-bold text-[#CCFF00]">Acid</span>
                                     </div>
                                </div>
                                <div className="flex justify-between gap-2">
                                    {[
                                      { id: 'minimalist', color: 'bg-[#0F172A]', label: 'Dark' },
                                      { id: 'tech', color: 'bg-[#CCFF00]', label: 'Acid' },
                                      { id: 'warm', color: 'bg-orange-500', label: 'Orange' },
                                      { id: 'industrial', color: 'bg-gray-800', label: 'Gray' }
                                    ].map(theme => (
                                        <button 
                                          key={theme.id}
                                          onClick={(e) => {
                                              e.stopPropagation(); 
                                              setConfig({...config, theme: theme.id} as any);
                                          }}
                                          className={`flex-1 h-6 rounded shadow-sm transition-all border border-white/10 ${theme.color} flex items-center justify-center group/btn relative overflow-hidden hover:scale-105`}
                                        >
                                          {config.theme === theme.id && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                      </div>
                      
                      {/* Third Party Login */}
                      <div className="flex flex-col items-center relative mb-6">
                        <div className="flex gap-8 relative z-10 pt-2">
                          <button 
                            onClick={() => setActivePage('home')}
                            className="w-10 h-10 rounded-full bg-[#29CFFF]/20 border border-[#29CFFF]/50 flex items-center justify-center text-[#29CFFF] shadow-[0_0_15px_rgba(41,207,255,0.2)] hover:scale-110 transition-transform"
                          >
                             <Smartphone className="w-5 h-5 fill-current" />
                          </button>
                          <button 
                            onClick={() => setActivePage('wechat_auth')}
                            className="w-10 h-10 rounded-full bg-[#07C160]/20 border border-[#07C160]/50 flex items-center justify-center text-[#07C160] shadow-[0_0_15px_rgba(7,193,96,0.2)] hover:scale-110 transition-transform"
                          >
                             <div className="relative w-6 h-6">
                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d="M17.472 14.382c.297-.132.575-.293.833-.486 1.87-1.42 1.87-3.737 0-5.157-1.72-1.304-4.52-1.304-6.24 0-1.734 1.314-1.854 3.414-.306 4.888l-.297 1.637 1.696-.86c.64.215 1.32.327 2.013.328 2.228 0 4.035-1.504 4.035-3.36 0-1.855-1.807-3.36-4.035-3.36s-4.035 1.505-4.035 3.36c0 .822.355 1.577.935 2.15.545.54 1.284.852 2.083.89l-.273 1.51c-.04.22.19.395.39.295l1.597-.803c.594.195 1.226.297 1.865.297 2.07 0 3.748-1.397 3.748-3.12 0-1.722-1.678-3.12-3.748-3.12z"/></svg>
                             </div>
                          </button>
                        </div>
                      </div>

                      {/* Referrer Info */}
                      <div className="w-full bg-white rounded-xl p-3 border border-gray-100 shadow-sm relative z-10">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm shrink-0 mt-0.5">
                            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&q=80" alt="Referrer" className="w-full h-full object-cover" />
                          </div>
                          
                          <div className="flex-1 min-w-0 space-y-1.5">
                            {/* Row 1: Role Label + Name + Copy Name */}
                            <div className="flex items-center gap-2">
                               <span className="text-[10px] bg-[#4FD1C5]/10 text-[#4FD1C5] px-1.5 py-0.5 rounded-[4px] font-medium shrink-0">推荐人</span>
                               <div className="flex items-center gap-1.5 min-w-0">
                                 <span className="text-xs font-bold text-gray-900 truncate">Sarah (张经理)</span>
                                 <button className="text-gray-400 hover:text-gray-600 transition-colors p-0.5" title="复制名字">
                                   <Copy className="w-3 h-3" />
                                 </button>
                               </div>
                            </div>

                            {/* Row 2: ID + Copy */}
                            <div className="flex items-center gap-2">
                               <div className="flex items-center gap-1 text-[10px] text-gray-500">
                                 <span>ID:</span>
                                 <span className="font-medium text-gray-700">882910</span>
                               </div>
                               <button className="text-gray-400 hover:text-gray-600 transition-colors p-0.5" title="复制ID">
                                 <Copy className="w-3 h-3" />
                               </button>
                            </div>
                            
                            {/* Row 3: WeChat ID + Copy */}
                            <div className="flex items-center gap-2">
                               <div className="flex items-center gap-1 text-[10px] text-gray-500">
                                 <span>微信号:</span>
                                 <span className="font-medium text-gray-700">BOSS_SARAH</span>
                               </div>
                               <button className="text-gray-400 hover:text-gray-600 transition-colors p-0.5" title="复制微信号">
                                 <Copy className="w-3 h-3" />
                               </button>
                            </div>

                            {/* Row 4: Phone + Direct Call */}
                            <div className="flex items-center gap-2">
                               <div className="flex items-center gap-1 text-[10px] text-gray-500">
                                 <span>手机号:</span>
                                 <span className="font-medium text-gray-700">138 8888 8888</span>
                               </div>
                               <a href="tel:13888888888" className="flex items-center gap-1 bg-green-50 hover:bg-green-100 text-green-600 px-2 py-0.5 rounded-full transition-colors text-[10px] font-medium no-underline">
                                 <Phone className="w-2.5 h-2.5 fill-current" />
                                 拨打
                               </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative Background Elements */}
                  <div className="absolute top-[-10%] right-[-30%] w-[400px] h-[400px] bg-[#E0F7FA] rounded-full blur-[100px] pointer-events-none z-0 opacity-80"></div>
                  <div className="absolute bottom-[-10%] right-[-20%] w-[350px] h-[350px] bg-[#D1C4E9]/30 rounded-full blur-[80px] pointer-events-none z-0"></div>
                </div>
              ) : activePage === 'wechat_auth' ? (
                <div 
                  className="w-full min-h-full h-auto flex flex-col bg-white relative overflow-visible"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                   {/* Top Bar */}
                   <div className="absolute top-[50px] left-0 w-full px-4 flex items-center justify-between z-10">
                      <button onClick={() => setActivePage('login')} className="p-2 -ml-2">
                        <ArrowLeft className="w-5 h-5 text-black" />
                      </button>
                      <span className="text-[17px] font-medium text-black">微信登录</span>
                      <div className="w-9"></div> {/* Spacer */}
                   </div>

                   {/* Content */}
                   <div className="flex-1 px-8 pt-32 flex flex-col items-center">
                      <div className="relative group mb-4">
                         <div className="w-16 h-16 rounded-full bg-[#CCFF00] flex items-center justify-center shadow-lg overflow-hidden relative transition-all group-hover:scale-105 cursor-pointer border-2 border-transparent group-hover:border-black">
                            <span className="font-extrabold text-black text-lg italic tracking-tighter" style={{ fontFamily: '"MiSans", sans-serif' }}>BOSS</span>
                            
                            {/* Config Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-all backdrop-blur-[2px]">
                               <button 
                                 className="w-7 h-7 rounded-full bg-white/20 hover:bg-white hover:text-[#29CFFF] text-white flex items-center justify-center transition-colors backdrop-blur-md border border-white/20" 
                                 title="上传 Logo"
                               >
                                  <ImageIcon className="w-3.5 h-3.5" />
                               </button>
                               <button 
                                 className="w-7 h-7 rounded-full bg-purple-500/80 hover:bg-purple-500 text-white flex items-center justify-center transition-colors backdrop-blur-md shadow-lg shadow-purple-500/30" 
                                 title="AI 生成 Logo"
                               >
                                  <Sparkles className="w-3.5 h-3.5" />
                               </button>
                            </div>
                         </div>
                         
                         {/* Floating Label */}
                         <div className="absolute top-1/2 -right-2 translate-x-full -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 px-2 py-1 bg-gray-900 text-white text-[10px] rounded pointer-events-none">
                            自定义 Logo
                            <div className="absolute top-1/2 left-0 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                         </div>
                      </div>
                      <h2 className="text-lg font-bold text-gray-900 mb-8">Boss 养成式</h2>
                      
                      <div className="w-full border-t border-gray-100 mb-8"></div>
                      
                      <div className="w-full">
                         <h3 className="text-base font-bold text-gray-900 mb-3">申请获取以下权限</h3>
                         <p className="text-sm text-gray-500 mb-6">获得你的公开信息（昵称、头像、地区及性别）</p>
                         
                         <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                            <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400">
                               <User className="w-6 h-6" />
                            </div>
                            <div>
                               <p className="text-sm font-bold text-gray-900">微信用户</p>
                               <p className="text-xs text-gray-400">微信个人信息</p>
                            </div>
                            <CheckCircle className="w-5 h-5 text-[#07C160] ml-auto" />
                         </div>
                      </div>
                   </div>

                   {/* Bottom Buttons */}
                   <div className="px-8 pb-12 w-full space-y-3">
                      <button 
                        onClick={() => setActivePage('home')}
                        className="w-full h-12 bg-[#07C160] text-white rounded-lg text-base font-bold flex items-center justify-center hover:bg-[#06ad56] transition-colors"
                      >
                        允许
                      </button>
                      <button 
                        onClick={() => setActivePage('login')}
                        className="w-full h-12 bg-gray-100 text-gray-500 rounded-lg text-base font-medium flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                        拒绝
                      </button>
                   </div>
                </div>
              ) : activePage === 'register_success' ? (
                <div 
                  className="w-full min-h-full h-auto flex flex-col bg-white relative overflow-visible"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                   {/* Top Bar */}
                   <div className="absolute top-[50px] left-0 w-full px-4 flex items-center justify-between z-10">
                      <button onClick={() => setActivePage('login')} className="p-2 -ml-2">
                        <ArrowLeft className="w-5 h-5 text-black" />
                      </button>
                      <span className="text-[17px] font-medium text-black">注册成功</span>
                      <div className="w-9"></div> 
                   </div>

                   <div className="pt-28 pb-10 px-6 flex flex-col items-center">
                      {/* Success Header */}
                      <div className="flex flex-col items-center mb-8">
                        <div className="w-16 h-16 rounded-full bg-[#07C160]/10 flex items-center justify-center mb-4">
                           <CheckCircle className="w-8 h-8 text-[#07C160] fill-current" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-1">恭喜成为 Boss</h2>
                        <p className="text-sm text-gray-500">您的专属账号已开通</p>
                      </div>

                      {/* Wechat Group Card */}
                      <div className="w-full bg-[#CCFF00] rounded-2xl p-4 text-black mb-6 relative overflow-hidden shadow-lg shadow-[#CCFF00]/30">
                         <div className="relative z-10 flex items-center justify-between gap-4">
                            <div className="flex flex-col items-start">
                                <div className="flex items-center gap-1.5 mb-1">
                                   <div className="p-1 bg-black/10 rounded-lg backdrop-blur-sm">
                                      <MessageSquare className="w-3.5 h-3.5 text-black fill-current" />
                                   </div>
                                   <h3 className="text-base font-bold">核心经销商群</h3>
                                </div>
                                <p className="text-[10px] text-black/80 mb-3 max-w-[150px] leading-relaxed font-medium opacity-90">
                                   获取最新货源资讯与扶持政策，与 500+ Boss 共同成长
                                </p>
                                <div className="inline-flex items-center gap-1 bg-black/10 border border-black/10 backdrop-blur-md px-2 py-1 rounded-lg text-[9px] text-black font-medium">
                                    <Sparkles className="w-2.5 h-2.5" />
                                    <span>长按二维码加入</span>
                                </div>
                            </div>
                            
                            <div className="w-20 h-20 bg-white p-1.5 rounded-xl shadow-inner shrink-0 rotate-1">
                               <div className="w-full h-full bg-gray-900 flex items-center justify-center text-gray-500 text-xs rounded-lg overflow-hidden">
                                  <img 
                                     src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=WechatGroup" 
                                     alt="QR Code" 
                                     className="w-full h-full object-contain mix-blend-multiply opacity-90"
                                  />
                               </div>
                            </div>
                         </div>
                         
                         {/* Decor */}
                         <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
                         <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full -translate-x-1/2 translate-y-1/2 blur-xl"></div>
                      </div>

                       {/* Contact Cards Grid Layout */}
                       <div className="w-full space-y-3">
                          <h3 className="text-sm font-bold text-gray-900 pl-1">专属服务团队</h3>
                          
                          <div className="grid grid-cols-2 gap-3">
                              {/* Referrer Card - Compact */}
                              <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm relative z-10 flex flex-col gap-2">
                                  <div className="flex items-center gap-2">
                                      <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-white shadow-sm shrink-0">
                                         <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&q=80" alt="Referrer" className="w-full h-full object-cover" />
                                      </div>
                                      <div className="min-w-0 overflow-hidden">
                                          <div className="flex items-center gap-1">
                                             <span className="text-[9px] bg-[#4FD1C5]/10 text-[#4FD1C5] px-1 py-[1px] rounded-[3px] font-medium whitespace-nowrap">推荐人</span>
                                          </div>
                                          <p className="text-[11px] font-bold text-gray-900 truncate mt-0.5">Sarah</p>
                                      </div>
                                  </div>
                                  
                                  <div className="space-y-1.5 pt-1 border-t border-gray-50">
                                      <div className="flex justify-between items-center text-[10px]">
                                          <span className="text-gray-400">ID: 882910</span>
                                          <button className="text-gray-400 hover:text-gray-900 p-1 rounded-md hover:bg-gray-50 transition-colors">
                                              <Copy className="w-3 h-3" />
                                          </button>
                                      </div>
                                      <div className="flex justify-between items-center text-[10px]">
                                          <span className="text-gray-400">WeChat</span>
                                          <button className="text-gray-400 hover:text-gray-900 p-1 rounded-md hover:bg-gray-50 transition-colors">
                                              <Copy className="w-3 h-3" />
                                          </button>
                                      </div>
                                      <a href="tel:13888888888" className="flex items-center justify-center gap-1 bg-gray-900 text-white w-full py-1.5 rounded-lg text-[10px] font-bold mt-1 active:scale-95 transition-transform no-underline hover:bg-black">
                                          <Phone className="w-3 h-3" />
                                          <span>拨打电话</span>
                                      </a>
                                  </div>
                              </div>

                              {/* Support Card - Compact */}
                              <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm relative z-10 flex flex-col justify-between">
                                  <div>
                                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-50 text-blue-500 mb-2">
                                         <MessageSquare className="w-4 h-4 fill-current" />
                                      </div>
                                      <h4 className="text-[11px] font-bold text-gray-900">平台客服</h4>
                                      <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">全天在线<br/>解答问题</p>
                                  </div>
                                  
                                  <button 
                                    onClick={() => setShowServicePopup(true)}
                                    className="flex items-center justify-center gap-1 bg-white border border-gray-200 text-gray-900 w-full py-1.5 rounded-lg text-[10px] font-bold mt-2 hover:bg-gray-50 active:scale-95 transition-all"
                                  >
                                      联系客服
                                  </button>
                              </div>
                          </div>
                       </div>

                      <div className="w-full h-20"></div> {/* Spacer */}
                   </div>

                   {/* Bottom Action */}
                   <div className="absolute bottom-0 w-full p-6 bg-white border-t border-gray-50 pb-10">
                      <button 
                        onClick={() => setActivePage('home')}
                        className="w-full h-12 bg-[#0F172A] text-white rounded-full text-base font-bold flex items-center justify-center shadow-lg shadow-gray-200 hover:scale-[1.02] active:scale-95 transition-all"
                      >
                        进入经营中心
                      </button>
                   </div>
                </div>
              ) : activePage === 'register_failed' ? (
                <div 
                  className="w-full min-h-full h-auto flex flex-col bg-white relative overflow-visible"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                   {/* Top Bar */}
                   <div className="absolute top-[50px] left-0 w-full px-4 flex items-center justify-between z-10">
                      <button onClick={() => setActivePage('login')} className="p-2 -ml-2">
                        <ArrowLeft className="w-5 h-5 text-black" />
                      </button>
                      <span className="text-[17px] font-medium text-black">注册失败</span>
                      <div className="w-9"></div> 
                   </div>

                   <div className="pt-32 pb-10 px-6 flex flex-col items-center flex-1">
                      {/* Failed Header */}
                      <div className="flex flex-col items-center mb-8">
                        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
                           <X className="w-8 h-8 text-red-500 fill-current" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-1">注册申请未通过</h2>
                        <p className="text-sm text-gray-500 text-center px-4">您的账户审核未通过，暂时无法访问。</p>
                      </div>

                      {/* Error Info Card */}
                      <div className="w-full bg-red-50 rounded-xl p-5 border border-red-100 mb-6">
                        <div className="flex items-start gap-3">
                           <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                              <div className="w-1 h-3 bg-red-400 rounded-full"></div>
                              <div className="absolute w-1 h-3 bg-red-400 rounded-full rotate-90"></div>
                           </div>
                           <div>
                              <h4 className="text-sm font-bold text-red-900 mb-1">审核驳回原因</h4>
                              <p className="text-xs text-red-700 leading-relaxed">
                                 系统检测到您的手机号已绑定其他区域经销商账号。根据平台规则，同一手机号不能重复注册不同区域。
                              </p>
                           </div>
                        </div>
                      </div>

                      {/* Support Contact */}
                      <div className="w-full space-y-4">
                         <p className="text-xs text-center text-gray-400">如有疑问，请联系平台客服或推荐人</p>
                         
                         <div className="grid grid-cols-2 gap-3">
                            <button 
                               onClick={() => setShowServicePopup(true)}
                               className="h-12 bg-white text-gray-900 rounded-xl flex items-center justify-center gap-2 font-medium border border-gray-200 hover:bg-gray-50 active:scale-95 transition-all shadow-sm"
                            >
                               <MessageSquare className="w-4 h-4 text-gray-600" />
                               联系客服
                            </button>
                            <button 
                               onClick={() => setShowReferrerPopup(true)}
                               className="h-12 bg-white text-gray-900 rounded-xl flex items-center justify-center gap-2 font-medium border border-gray-200 hover:bg-gray-50 active:scale-95 transition-all shadow-sm"
                            >
                               <User className="w-4 h-4 text-gray-600" />
                               联系推荐人
                            </button>
                         </div>
                      </div>
                      
                      <div className="flex-1"></div>

                      {/* Bottom Action */}
                      <div className="w-full space-y-3 pb-8">
                         <button 
                           onClick={() => setActivePage('login')}
                           className="w-full h-12 bg-[#0F172A] text-white rounded-full text-base font-bold flex items-center justify-center shadow-lg shadow-gray-200 hover:scale-[1.02] active:scale-95 transition-all mx-[0px] my-[80px]"
                         >
                           返回登录页
                         </button>
                         <button className="w-full h-12 text-gray-500 text-sm font-medium flex items-center justify-center hover:text-gray-900 transition-colors m-[0px] mx-[0px] my-[-80px]">
                           ��新提交申请
                         </button>
                      </div>
                   </div>
                </div>
              ) : activePage === 'chat_detail' ? (
                <div 
                  className="w-full min-h-full h-auto flex flex-col bg-gray-50 relative overflow-visible"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                   {/* Top Bar */}
                   <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-0 z-10 pt-14">
                      <div className="flex items-center gap-3">
                         <button onClick={() => setActivePage('home')} className="p-1 -ml-1 hover:bg-gray-50 rounded-full transition-colors">
                            <ChevronRight className="w-5 h-5 text-gray-900 rotate-180" />
                         </button>
                         <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center relative overflow-hidden shrink-0">
                               {activeChat?.name === '小财神' && <div className="w-full h-full bg-[#FFF8E1] border border-[#FFE082] flex items-center justify-center"><Wallet className="w-4 h-4 text-[#F57F17]" /></div>}
                               {activeChat?.name === 'Boss小秘' && <div className="w-full h-full bg-[#E0F2F1] border border-[#B2DFDB] flex items-center justify-center"><Bot className="w-5 h-5 text-[#00695C]" /></div>}
                               {activeChat?.name === '心心' && <div className="w-full h-full bg-[#FFF0F0] border border-[#FFCDD2] flex items-center justify-center"><Heart className="w-4 h-4 text-[#E53935] fill-current" /></div>}
                               {activeChat?.name === '陈院长' && <div className="w-full h-full bg-[#E0F7FA] border border-[#B2EBF2] flex items-center justify-center"><Brain className="w-5 h-5 text-[#006064]" /></div>}
                               {activeChat?.name === '买买' && <div className="w-full h-full bg-[#FFF3E0] border border-[#FFCC80] flex items-center justify-center"><ShoppingBag className="w-5 h-5 text-[#E65100]" /></div>}
                               {activeChat?.name === '小法师' && <div className="w-full h-full bg-[#F3E8FF] border border-[#D8B4FE] flex items-center justify-center"><Sparkles className="w-4 h-4 text-[#7E22CE]" /></div>}
                            </div>
                            <div>
                               <div className="flex items-center gap-1.5">
                                  <span className="text-sm font-bold text-gray-900">{activeChat?.name || 'User'}</span>
                                  <span className={`text-[9px] px-1 py-0.5 rounded-[3px] font-medium ${activeChat?.tagColor || 'bg-gray-100 text-gray-500'}`}>
                                    {activeChat?.tag || 'Tag'}
                                  </span>
                               </div>
                            </div>
                         </div>
                      </div>
                      <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400">
                         <Menu className="w-5 h-5" />
                      </button>
                   </div>

                   {/* Chat Content */}
                   <div className="flex-1 overflow-y-auto space-y-4 pb-[140px] no-scrollbar pt-[16px] pb-[100px] px-[16px] py-[0px] pt-[0px] pr-[16px] pl-[16px]">
                      <div className="flex justify-center my-4">
                         <span className="text-[10px] text-gray-400/80 bg-gray-100/50 backdrop-blur px-3 py-1 rounded-full font-medium shadow-sm">{activeChat?.time || 'Today 10:30'}</span>
                      </div>

                      {/* Mock User Message - Context Trigger */}
                      <div className="flex items-end justify-end gap-2.5">
                         <div className="bg-[#29CFFF] p-3.5 rounded-2xl rounded-tr-sm shadow-[0_2px_8px_rgba(41,207,255,0.15)] max-w-[80%] text-white">
                            <p className="text-sm font-medium leading-relaxed">
                              {activeChat?.name === '小法师' ? '最近感觉有点迷茫，适合做什么副业？' :
                               activeChat?.name === '买买' ? '我想申请成为供应商，需要什么资料？' :
                               activeChat?.name === 'Boss小秘' ? '我是新来的Boss，这个平台怎么玩？' :
                               activeChat?.name === '心心' ? '帮我查一下T恤的库存情况' : '有最新的搞钱路子吗？'}
                            </p>
                         </div>
                         <div className="w-9 h-9 rounded-full bg-gray-100 overflow-hidden shrink-0 border-2 border-white shadow-sm">
                            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&q=80" className="w-full h-full object-cover" />
                         </div>
                      </div>

                      {/* Bot Response */}
                      <div className="flex items-start gap-3">
                         {/* Avatar - Consistent Planet Style */}
                         <div className="w-9 h-9 shrink-0 relative mt-1">
                               {activeChat?.name === '小财神' && <div className="w-full h-full rounded-full bg-[#FFF8E1] border border-[#FFE082] flex items-center justify-center shadow-sm"><Wallet className="w-5 h-5 text-[#F57F17]" /></div>}
                               {activeChat?.name === 'Boss小秘' && <div className="w-full h-full rounded-full bg-[#E0F2F1] border border-[#B2DFDB] flex items-center justify-center shadow-sm"><Bot className="w-6 h-6 text-[#00695C]" /></div>}
                               {activeChat?.name === '心心' && <div className="w-full h-full rounded-full bg-[#FFF0F0] border border-[#FFCDD2] flex items-center justify-center shadow-sm"><Heart className="w-5 h-5 text-[#E53935] fill-current" /></div>}
                               {activeChat?.name === '陈院长' && <div className="w-full h-full rounded-full bg-[#E0F7FA] border border-[#B2EBF2] flex items-center justify-center shadow-sm"><Brain className="w-6 h-6 text-[#006064]" /></div>}
                               {activeChat?.name === '买买' && <div className="w-full h-full rounded-full bg-[#FFF3E0] border border-[#FFCC80] flex items-center justify-center shadow-sm"><ShoppingBag className="w-6 h-6 text-[#E65100]" /></div>}
                               {activeChat?.name === '小法师' && <div className="w-full h-full rounded-full bg-[#F3E8FF] border border-[#D8B4FE] flex items-center justify-center shadow-sm"><Sparkles className="w-5 h-5 text-[#7E22CE]" /></div>}
                               {activeChat?.badge > 0 && <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white z-10"></div>}
                         </div>
                         
                         <div className="flex flex-col gap-2 max-w-[85%]">
                             {/* Text Bubble */}
                             <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100/50">
                                <p className="text-sm text-gray-800 leading-relaxed font-medium">
                                   {activeChat?.name === 'Boss小秘' 
                                      ? 'Boss你好！我是你的贴身助理。Boss养成式是一个助你从0到1打造商业帝国的实战演��平台。为了让你更快上手，我整理了一份《新手生存指南》。'
                                      : (activeChat?.msg || '收到，正在为您分析...')}
                                </p>
                             </div>

                             {/* Rich Card */}
                             <div 
                                onClick={() => setActiveChat({ ...activeChat, showDetail: true })}
                                className="bg-white p-3.5 rounded-2xl rounded-tl-sm shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden relative group cursor-pointer transition-all active:scale-[0.98] hover:shadow-[0_8px_16px_rgba(0,0,0,0.06)]"
                             >
                                {/* Shared Decor - Top Right */}
                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-transparent to-gray-50/80 rounded-bl-full opacity-60 pointer-events-none transition-opacity group-hover:opacity-100"></div>
                                
                                {activeChat?.name === '小财神' ? (
                                  <>
                                    <div className="flex items-start gap-3.5 relative z-10">
                                       <div className="w-[52px] h-[52px] bg-gradient-to-br from-[#FFF8E1] to-[#FFE082] text-[#F57F17] rounded-2xl flex items-center justify-center shrink-0 border border-[#FFE082] shadow-sm shadow-yellow-100">
                                          <Wallet className="w-6 h-6 stroke-[2px]" />
                                       </div>
                                       <div className="flex-1 min-w-0">
                                          <div className="flex justify-between items-start">
                                            <h4 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight">每日财务简报</h4>
                                            <span className="text-[9px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider scale-90 origin-right">FINANCE</span>
                                          </div>
                                          <p className="text-[11px] text-gray-500 leading-relaxed font-medium">昨日营收 ¥12,580，环比增长 15%</p>
                                       </div>
                                    </div>
                                    <div className="mt-3.5 space-y-2">
                                       <div className="flex items-center justify-between p-2 bg-gray-50 rounded-xl border border-gray-100">
                                          <div className="flex items-center gap-2">
                                             <div className="w-4 h-4 rounded-full bg-yellow-100 flex items-center justify-center">
                                                <TrendingUp className="w-2.5 h-2.5 text-yellow-600" />
                                             </div>
                                             <span className="text-[10px] text-gray-700 font-bold">查看收支明细</span>
                                          </div>
                                          <span className="text-[9px] text-gray-400 font-medium">昨日</span>
                                       </div>
                                       <button 
                                          onClick={() => setActiveChat({ ...activeChat, showDetail: true })}
                                          className="w-full mt-2 py-2 bg-[#F57F17] text-white text-[10px] rounded-lg font-bold hover:bg-[#E65100] transition-colors shadow-lg shadow-yellow-100 flex items-center justify-center gap-1"
                                       >
                                          查看完整报表 <ChevronRight className="w-3 h-3" />
                                       </button>
                                    </div>
                                  </>
                               ) : activeChat?.name === '小法师' ? (
                                  <>
                                    <div className="flex items-start gap-3.5 relative z-10">
                                       <div className="w-[52px] h-[52px] bg-gradient-to-br from-[#F3E8FF] to-[#E9D5FF] text-[#9333EA] rounded-2xl flex items-center justify-center shrink-0 border border-[#E9D5FF] shadow-sm shadow-purple-100">
                                          <Zap className="w-6 h-6 fill-current stroke-[2.5px]" />
                                       </div>
                                       <div className="flex-1 min-w-0">
                                          <div className="flex justify-between items-start">
                                            <h4 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight">MBTI 搞钱人格测试</h4>
                                            <span className="text-[9px] bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider scale-90 origin-right">New</span>
                                          </div>
                                          <p className="text-[11px] text-gray-500 leading-relaxed font-medium">基于荣格八维理论，深度解析你的商业基因。</p>
                                       </div>
                                    </div>
                                    <div className="mt-3.5 flex items-center justify-between bg-gray-50/50 rounded-xl p-2 border border-gray-50">
                                       <div className="flex items-center gap-1.5">
                                           <div className="flex -space-x-1.5">
                                              {[1,2,3].map(i => (
                                                  <div key={i} className="w-4 h-4 rounded-full bg-gray-200 border border-white ring-1 ring-white/50"></div>
                                              ))}
                                           </div>
                                           <span className="text-[10px] text-gray-400 font-medium">2.3w 人已测</span>
                                       </div>
                                       <button className="px-3 py-1.5 bg-gray-900 text-white text-[10px] rounded-lg font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-lg shadow-gray-200">
                                          立即测试 <ChevronRight className="w-3 h-3" />
                                       </button>
                                    </div>
                                  </>
                               ) : activeChat?.name === '陈院长' ? (
                                  <>
                                    <div className="flex items-start gap-3.5 relative z-10">
                                       <div className="w-[52px] h-[52px] bg-gradient-to-br from-[#E0F7FA] to-[#B2EBF2] text-[#006064] rounded-2xl flex items-center justify-center shrink-0 border border-[#B2EBF2] shadow-sm shadow-cyan-100">
                                          <Brain className="w-6 h-6 stroke-[2px]" />
                                       </div>
                                       <div className="flex-1 min-w-0">
                                          <div className="flex justify-between items-start">
                                            <h4 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight">今日成长计划</h4>
                                            <span className="text-[9px] bg-cyan-100 text-cyan-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider scale-90 origin-right">DAILY</span>
                                          </div>
                                          <p className="text-[11px] text-gray-500 leading-relaxed font-medium">阶段一：商业认知觉醒 (Day 3)</p>
                                       </div>
                                    </div>
                                    <div className="mt-3.5 space-y-2">
                                       <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl border border-gray-100">
                                          <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center"></div>
                                          <span className="text-[10px] text-gray-600 font-medium">制定第一份经营计划书</span>
                                       </div>
                                       <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl border border-gray-100">
                                          <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center"></div>
                                          <span className="text-[10px] text-gray-600 font-medium">赚取第一个 ¥1,000</span>
                                       </div>
                                       <button className="w-full mt-2 py-2 bg-[#006064] text-white text-[10px] rounded-lg font-bold hover:bg-[#004D40] transition-colors shadow-lg shadow-cyan-100">
                                          查看详情
                                       </button>
                                    </div>
                                  </>
                               ) : activeChat?.name === '买买' ? (
                                  <>
                                    <div className="flex items-start gap-3.5 relative z-10">
                                       <div className="w-[52px] h-[52px] bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2] text-[#E65100] rounded-2xl flex items-center justify-center shrink-0 border border-[#FFE0B2] shadow-sm shadow-orange-100">
                                          <ShoppingBag className="w-6 h-6 stroke-[2px]" />
                                       </div>
                                       <div className="flex-1 min-w-0">
                                          <div className="flex justify-between items-start">
                                            <h4 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight">供应商服务进度</h4>
                                            <span className="text-[9px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider scale-90 origin-right">SUPPLY</span>
                                          </div>
                                          <p className="text-[11px] text-gray-500 leading-relaxed font-medium">当前状态：待提交资料</p>
                                       </div>
                                    </div>
                                    <div className="mt-3.5 space-y-2">
                                       <div className="flex items-center justify-between p-2 bg-gray-50 rounded-xl border border-gray-100">
                                          <div className="flex items-center gap-2">
                                             <div className="w-4 h-4 rounded-full bg-gray-200 flex items-center justify-center">
                                                <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                                             </div>
                                             <span className="text-[10px] text-gray-700 font-bold">填写申请信息</span>
                                          </div>
                                          <span className="text-[9px] text-gray-400 font-medium">待进行</span>
                                       </div>
                                       <button 
                                          onClick={() => setActiveChat({ ...activeChat, showDetail: true })}
                                          className="w-full mt-2 py-2 bg-[#E65100] text-white text-[10px] rounded-lg font-bold hover:bg-[#BF360C] transition-colors shadow-lg shadow-orange-100 flex items-center justify-center gap-1"
                                       >
                                          立即填写资料 <ChevronRight className="w-3 h-3" />
                                       </button>
                                    </div>
                                  </>
                               ) : activeChat?.name === 'Boss小秘' ? (
                                  <>
                                    <div className="flex items-start gap-3.5 relative z-10">
                                       <div className="w-[52px] h-[52px] bg-gradient-to-br from-[#10B981] to-[#34D399] text-white rounded-2xl flex items-center justify-center shrink-0 border border-[#34D399] shadow-sm shadow-green-100">
                                          <Bot className="w-6 h-6 fill-current stroke-[2.5px]" />
                                       </div>
                                       <div className="flex-1 min-w-0">
                                          <div className="flex items-center justify-between mb-1">
                                            <h4 className="text-[15px] font-bold text-gray-900 leading-tight">Boss养成指南</h4>
                                            <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider scale-90 origin-right">GUIDE</span>
                                          </div>
                                          <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                                             <span className="text-gray-900 font-bold">做决策、看报表、搞钱！</span> 3分钟快速了解平台玩法。
                                          </p>
                                       </div>
                                    </div>

                                    {/* Project Preview */}
                                    <div className="mt-3 bg-gray-50/80 rounded-xl p-3 border border-gray-100/50 flex flex-col gap-2">
                                       <div className="flex items-center gap-2">
                                          <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                          <span className="text-[11px] font-bold text-gray-900">什么是Boss养成式？</span>
                                       </div>
                                       <div className="flex items-center gap-2">
                                          <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                          <span className="text-[11px] font-bold text-gray-900">在这里我要做什么？</span>
                                       </div>
                                       <div className="flex items-center gap-2">
                                          <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                          <span className="text-[11px] font-bold text-gray-900">怎么赚到第一桶金？</span>
                                       </div>
                                    </div>

                                    {/* Action Button */}
                                    <div className="mt-3 pt-3 border-t border-gray-50">
                                        <button className="w-full py-2.5 bg-[#0F172A] text-white text-[12px] rounded-xl font-bold hover:bg-black transition-colors shadow-lg shadow-gray-200 flex items-center justify-center gap-1.5 group/btn">
                                           立即查看攻略
                                           <ChevronRight className="w-3.5 h-3.5 text-white/50 group-hover/btn:text-white transition-colors" />
                                        </button>
                                    </div>
                                  </>
                               ) : activeChat?.name === '心心' ? (
                                  <>
                                    <div className="flex items-start gap-3.5 relative z-10">
                                       <div className="w-[52px] h-[52px] bg-gradient-to-br from-[#FFEDD5] to-[#FED7AA] text-[#F97316] rounded-2xl flex items-center justify-center shrink-0 border border-[#FED7AA] shadow-sm shadow-orange-100 relative overflow-visible">
                                          <ShoppingCart className="w-6 h-6 fill-current stroke-[2.5px]" />
                                          <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#EF4444] rounded-full border-2 border-white shadow-sm flex items-center justify-center">
                                              <span className="text-[8px] font-bold text-white">!</span>
                                          </div>
                                       </div>
                                       <div className="flex-1 min-w-0">
                                          <h4 className="text-[15px] font-bold text-gray-900 mb-1 leading-tight">库存预警提醒</h4>
                                          <p className="text-[11px] text-gray-600 mb-1.5 leading-tight">
                                            热销商品 <span className="font-bold text-gray-900 bg-gray-100 px-1 rounded">纯棉重磅T恤</span> 库存紧张
                                          </p>
                                          
                                          <div className="flex items-center gap-2">
                                              <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                                 <div className="h-full bg-[#EF4444] w-[92%] rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                                              </div>
                                              <span className="text-[10px] font-bold text-[#EF4444] tabular-nums">剩5件</span>
                                          </div>
                                       </div>
                                    </div>
                                    <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                                       <button className="py-2 border border-gray-200 text-gray-600 text-[11px] rounded-xl font-bold hover:bg-gray-50 transition-colors">稍后提醒</button>
                                       <button className="py-2 bg-[#F97316] text-white text-[11px] rounded-xl font-bold hover:bg-[#EA580C] shadow-lg shadow-orange-200 transition-colors">立即补货</button>
                                    </div>
                                  </>
                               ) : (
                                  <>
                                     <div className="flex items-center gap-3 mb-2 opacity-50">
                                        <div className="w-10 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                                        <div className="space-y-2 flex-1">
                                           <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                                           <div className="h-2 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                                        </div>
                                     </div>
                                  </>
                               )}

                               {/* Detail Pages Overlay */}
                               <AnimatePresence>
                                 {activeChat?.showDetail && (
                                   <motion.div
                                      initial={{ y: "100%" }}
                                      animate={{ y: 0 }}
                                      exit={{ y: "100%" }}
                                      transition={{ type: "spring", damping: 30, stiffness: 300 }}
                                      onClick={(e) => e.stopPropagation()}
                                      className="fixed inset-0 z-[100] bg-gray-50 flex flex-col overflow-hidden"
                                      // Note: In this context, 'fixed' inside a transformed parent (the phone container) acts like 'absolute'. 
                                      // It will cover the phone screen perfectly.
                                   >
                                      {/* Detail Header */}
                                      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100 sticky top-0 z-10 pt-14 shrink-0">
                                         <button 
                                            onClick={() => setActiveChat({ ...activeChat, showDetail: false })}
                                            className="w-8 h-8 flex items-center justify-center -ml-2 hover:bg-gray-50 rounded-full transition-colors"
                                         >
                                            <ArrowLeft className="w-5 h-5 text-gray-900" />
                                         </button>
                                         <span className="text-[16px] font-bold text-gray-900">
                                            {activeChat?.name === '小法师' ? 'MBTI 测试' :
                                             activeChat?.name === '陈院长' ? '成长计划' :
                                             activeChat?.name === '买买' ? '供应商入驻' :
                                             activeChat?.name === '小财神' ? '财务报表' :
                                             activeChat?.name === 'Boss小秘' ? '经营周报' : '库存管理'}
                                         </span>
                                         <div className="w-8"></div>
                                      </div>

                                      {/* Detail Content */}
                                      <div className="flex-1 overflow-y-auto p-4">
                                         {activeChat?.name === '陈院长' ? (
                                             <div className="space-y-6">
                                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-cyan-50 relative overflow-hidden">
                                                   <div className="flex items-center gap-4 mb-6">
                                                      <div className="w-16 h-16 bg-[#E0F7FA] rounded-2xl flex items-center justify-center text-[#006064] shadow-sm">
                                                         <Brain className="w-8 h-8" />
                                                      </div>
                                                      <div>
                                                         <h3 className="text-lg font-bold text-gray-900">Boss 成长计划</h3>
                                                         <p className="text-sm text-gray-500">阶段一：商业认知觉醒</p>
                                                      </div>
                                                   </div>
                                                   <div className="space-y-4">
                                                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                                                         <div className="w-5 h-5 rounded-full border-2 border-[#006064] bg-[#006064] flex items-center justify-center"><CheckCircle className="w-3 h-3 text-white" /></div>
                                                         <span className="text-sm text-gray-400 line-through">完成 MBTI 潜力测试</span>
                                                      </div>
                                                      <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-cyan-200 shadow-sm ring-1 ring-cyan-100">
                                                         <div className="w-5 h-5 rounded-full border-2 border-[#006064] flex items-center justify-center"></div>
                                                         <span className="text-sm font-bold text-gray-900">制定第一份经营计划书</span>
                                                      </div>
                                                   </div>
                                                </div>
                                             </div>
                                         ) : activeChat?.name === '小财神' ? (
                                            <div className="space-y-6">
                                               {/* Dashboard Header */}
                                               <div className="bg-white rounded-2xl p-5 shadow-sm border border-yellow-100 relative overflow-hidden">
                                                  <div className="flex justify-between items-start mb-4 relative z-10">
                                                     <div>
                                                        <h3 className="text-sm font-bold text-gray-400 mb-1">本月总营收</h3>
                                                        <div className="flex items-baseline gap-2">
                                                            <span className="text-3xl font-black text-gray-900">¥128,580</span>
                                                            <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+15.2%</span>
                                                        </div>
                                                     </div>
                                                     <div className="w-10 h-10 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600">
                                                        <Wallet className="w-5 h-5" />
                                                     </div>
                                                  </div>
                                                  
                                                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50 relative z-10">
                                                     <div>
                                                        <p className="text-[10px] text-gray-400 mb-0.5">净利润</p>
                                                        <p className="text-sm font-bold text-gray-900">¥45,230</p>
                                                     </div>
                                                     <div>
                                                        <p className="text-[10px] text-gray-400 mb-0.5">订单数</p>
                                                        <p className="text-sm font-bold text-gray-900">1,208</p>
                                                     </div>
                                                  </div>
                                                  
                                                  {/* Background Decor */}
                                                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-full blur-2xl -mr-10 -mt-10 opacity-60"></div>
                                               </div>

                                               {/* Daily Trend Chart (Mock) */}
                                               <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                                                  <div className="flex items-center justify-between mb-4">
                                                     <h4 className="text-sm font-bold text-gray-900">近7日营收趋势</h4>
                                                     <div className="flex gap-2">
                                                         {['7日', '30日'].map(t => (
                                                             <button key={t} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${t === '7日' ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>{t}</button>
                                                         ))}
                                                     </div>
                                                  </div>
                                                  <div className="h-32 flex items-end justify-between gap-2 px-2">
                                                     {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                                                         <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                                                             <div className="w-full bg-yellow-100 rounded-t-sm relative transition-all group-hover:bg-yellow-400" style={{ height: `${h}%` }}>
                                                                {i === 6 && (
                                                                   <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[9px] px-1.5 py-0.5 rounded font-bold">¥2.8k</div>
                                                                )}
                                                             </div>
                                                             <span className="text-[9px] text-gray-300">{i + 20}日</span>
                                                         </div>
                                                     ))}
                                                  </div>
                                               </div>

                                               {/* Store Performance List */}
                                               <div className="space-y-3">
                                                  <div className="flex items-center justify-between px-1">
                                                     <h4 className="text-sm font-bold text-gray-900">门店经营状况</h4>
                                                     <span className="text-[10px] text-gray-400">共 3 家门店</span>
                                                  </div>
                                                  
                                                  {[
                                                     { name: '旗舰店', type: '自营', revenue: '¥85,200', growth: '+12%', color: 'bg-purple-100 text-purple-600' },
                                                     { name: '大学城店', type: '加盟', revenue: '¥32,150', growth: '+5%', color: 'bg-blue-100 text-blue-600' },
                                                     { name: '社区店', type: '自营', revenue: '¥11,230', growth: '-2%', color: 'bg-green-100 text-green-600' }
                                                  ].map((store, i) => (
                                                     <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 flex items-center justify-between">
                                                        <div className="flex items-center gap-3">
                                                           <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${store.color}`}>
                                                              <Building className="w-5 h-5 fill-current" />
                                                           </div>
                                                           <div>
                                                              <div className="flex items-center gap-1.5">
                                                                 <h5 className="text-sm font-bold text-gray-900">{store.name}</h5>
                                                                 <span className="text-[9px] bg-gray-100 text-gray-500 px-1 py-0.5 rounded border border-gray-200">{store.type}</span>
                                                              </div>
                                                              <p className="text-[10px] text-gray-400 mt-0.5">昨日订单: 126</p>
                                                           </div>
                                                        </div>
                                                        <div className="text-right">
                                                           <p className="text-sm font-bold text-gray-900">{store.revenue}</p>
                                                           <p className={`text-[10px] font-medium ${store.growth.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>{store.growth}</p>
                                                        </div>
                                                     </div>
                                                  ))}
                                               </div>
                                            </div>
                                         ) : activeChat?.name === '小法师' ? (
                                            <div className="space-y-6">
                                               {/* Question Card */}
                                               <div className="bg-white p-6 rounded-2xl shadow-sm border border-purple-50 text-center relative overflow-hidden">
                                                  <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
                                                     <div className="w-1/3 h-full bg-purple-600"></div>
                                                  </div>
                                                  <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-purple-100">
                                                     <Sparkles className="w-8 h-8" />
                                                  </div>
                                                  <h3 className="text-lg font-bold text-gray-900 mb-2">Q1. ��对风险决策</h3>
                                                  <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                                                     当有一批高利润但非热销季节的货物可以低价吃进时，你的第一反应是？
                                                  </p>
                                                  
                                                  <div className="space-y-3">
                                                     {['相信直觉，富贵险中求', '先做市场调研��理性分析', '咨询行内前辈的意见'].map((opt, i) => (
                                                        <button key={i} className="w-full py-3.5 px-4 bg-gray-50 hover:bg-purple-50 hover:text-purple-700 hover:font-bold border border-transparent hover:border-purple-200 rounded-xl text-sm text-gray-700 transition-all text-left flex items-center justify-between group">
                                                           {opt}
                                                           <div className="w-4 h-4 rounded-full border border-gray-300 group-hover:border-purple-500 group-hover:bg-purple-500"></div>
                                                        </button>
                                                     ))}
                                                  </div>
                                               </div>
                                            </div>
                                         ) : activeChat?.name === '买买' ? (
                                            <div className="space-y-6">
                                               {/* Application Form */}
                                               <div className="bg-white rounded-2xl shadow-sm border border-orange-50 relative overflow-hidden">
                                                  {/* Header */}
                                                  <div className="p-5 border-b border-gray-100 bg-orange-50/30">
                                                      <div className="flex items-center gap-3">
                                                         <div className="w-12 h-12 bg-[#FFF3E0] rounded-xl flex items-center justify-center text-[#E65100] shadow-sm">
                                                            <FileText className="w-6 h-6" />
                                                         </div>
                                                         <div>
                                                            <h3 className="text-base font-bold text-gray-900">供应商入驻申请</h3>
                                                            <p className="text-xs text-gray-500">请如实填写企业信息，审核通过后生效</p>
                                                         </div>
                                                      </div>
                                                  </div>
                                                  
                                                  <div className="p-5 space-y-6">
                                                     {/* Section 1: Basic Info */}
                                                     <div className="space-y-3">
                                                        <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1">
                                                            <Building className="w-3.5 h-3.5 text-orange-500" />
                                                            企业基础信息
                                                        </h4>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">营业执照 (OCR自动识别)</label>
                                                            <div className="w-full h-32 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-orange-300 hover:bg-orange-50 transition-all group">
                                                               <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                                                  <Plus className="w-4 h-4 text-gray-400 group-hover:text-orange-500" />
                                                               </div>
                                                               <span className="text-[10px] text-gray-400 group-hover:text-orange-600">上传营业执照</span>
                                                            </div>
                                                        </div>

                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">企业名称</label>
                                                            <input type="text" placeholder="请输入工商注册全称" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">统一社会信用代码</label>
                                                            <input type="text" placeholder="18位信用代码" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>

                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">注册资本</label>
                                                                <input type="text" placeholder="如: 100万元" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">成立日期</label>
                                                                <input type="text" placeholder="YYYY-MM-DD" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">注册地址</label>
                                                            <input type="text" placeholder="营业执照注册地址" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">实际经营地址</label>
                                                            <input type="text" placeholder="实际办公/仓库地址" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>
                                                     </div>

                                                     <div className="h-px bg-gray-100"></div>

                                                     {/* Section 2: Legal Rep */}
                                                     <div className="space-y-3">
                                                        <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1">
                                                            <User className="w-3.5 h-3.5 text-orange-500" />
                                                            法人代表信息
                                                        </h4>
                                                        
                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div className="h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-orange-300 transition-all">
                                                               <IdCard className="w-5 h-5 text-gray-300" />
                                                               <span className="text-[9px] text-gray-400">身份证人像面</span>
                                                            </div>
                                                            <div className="h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-orange-300 transition-all">
                                                               <IdCard className="w-5 h-5 text-gray-300" />
                                                               <span className="text-[9px] text-gray-400">身份证国徽面</span>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">法人姓名</label>
                                                                <input type="text" placeholder="姓名" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">��系电话</label>
                                                                <input type="text" placeholder="手机号" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">电子邮箱</label>
                                                            <input type="email" placeholder="接收通知邮件" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>
                                                     </div>

                                                     <div className="h-px bg-gray-100"></div>

                                                     {/* Section 3: Manager Info */}
                                                     <div className="space-y-3">
                                                        <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1">
                                                            <Briefcase className="w-3.5 h-3.5 text-orange-500" />
                                                            负责人信息 (业务对接)
                                                        </h4>
                                                        
                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div className="h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-orange-300 transition-all">
                                                               <IdCard className="w-5 h-5 text-gray-300" />
                                                               <span className="text-[9px] text-gray-400">身份证人像面</span>
                                                            </div>
                                                            <div className="h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-orange-300 transition-all">
                                                               <IdCard className="w-5 h-5 text-gray-300" />
                                                               <span className="text-[9px] text-gray-400">身份证国徽面</span>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">负责人姓名</label>
                                                                <input type="text" placeholder="姓名" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">联系电话</label>
                                                                <input type="text" placeholder="手机号" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">电子邮箱</label>
                                                                <input type="email" placeholder="邮箱" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                            <div className="space-y-1.5">
                                                                <label className="text-[10px] text-gray-500">微信号</label>
                                                                <input type="text" placeholder="WeChat ID" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                            </div>
                                                        </div>
                                                     </div>

                                                     <div className="h-px bg-gray-100"></div>

                                                     {/* Section 4: Bank Info */}
                                                     <div className="space-y-3">
                                                        <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1">
                                                            <CreditCard className="w-3.5 h-3.5 text-orange-500" />
                                                            对公账户信息
                                                        </h4>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">银行开户许可证</label>
                                                            <div className="w-full h-24 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-orange-300 transition-all">
                                                               <Plus className="w-4 h-4 text-gray-400" />
                                                               <span className="text-[9px] text-gray-400">上传许可证照片</span>
                                                            </div>
                                                        </div>

                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">账户名称</label>
                                                            <input type="text" placeholder="需与企业名称一致" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">开户银行</label>
                                                            <input type="text" placeholder="如: 中国工商银行" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>

                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">支行名称</label>
                                                            <input type="text" placeholder="如: 深圳科技园支行" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">银行账号</label>
                                                            <input type="text" placeholder="请输入对公银行账号" className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 transition-all" />
                                                        </div>
                                                     </div>

                                                     <div className="h-px bg-gray-100"></div>

                                                     {/* Section 5: Other */}
                                                     <div className="space-y-3">
                                                        <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1">
                                                            <Layers className="w-3.5 h-3.5 text-orange-500" />
                                                            经营信息
                                                        </h4>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">主营类目</label>
                                                            <div className="relative">
                                                               <select className="w-full h-9 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-orange-500 appearance-none transition-all">
                                                                  <option>请选择主营类目</option>
                                                                  <option>服饰箱包</option>
                                                                  <option>美妆个护</option>
                                                                  <option>家居百��</option>
                                                                  <option>数码家电</option>
                                                                  <option>食品生鲜</option>
                                                               </select>
                                                               <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="space-y-1.5">
                                                            <label className="text-[10px] text-gray-500">其他资质 (ISO、商标等)</label>
                                                            <div className="w-full h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-orange-300 transition-all">
                                                               <Plus className="w-4 h-4 text-gray-400" />
                                                               <span className="text-[9px] text-gray-400">点击上传文件</span>
                                                            </div>
                                                        </div>
                                                     </div>

                                                     <div className="mt-8 pt-4">
                                                         <div className="flex items-start gap-2 mb-4">
                                                            <div className="w-3.5 h-3.5 mt-0.5 rounded border border-gray-300 flex items-center justify-center shrink-0">
                                                               <CheckCircle className="w-2.5 h-2.5 text-white" />
                                                            </div>
                                                            <p className="text-[10px] text-gray-500 leading-tight">
                                                               我已阅读并同意 <span className="text-blue-600 font-bold">《供应商入驻协议》</span> 及 <span className="text-blue-600 font-bold">《承诺书》</span>，保证所有信息真实有效。
                                                            </p>
                                                         </div>
                                                         <button 
                                                            onClick={() => {
                                                                setActiveChat({ ...activeChat, showDetail: false });
                                                                // Could add logic here to update chat status to 'pending'
                                                            }}
                                                            className="w-full py-3 bg-[#E65100] text-white rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-[#EF6C00] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                                         >
                                                            <Save className="w-4 h-4" />
                                                            提交入驻申请
                                                         </button>
                                                         <p className="text-[9px] text-center text-gray-400 mt-3">提交后将在 1-3 个工作日内完成审核</p>
                                                     </div>
                                                  </div>
                                               </div>
                                            </div>
                                         ) : activeChat?.name === '小财神' ? (
                                            <div className="space-y-6">
                                               {/* Dashboard Header */}
                                               <div className="bg-white rounded-2xl p-5 shadow-sm border border-yellow-100 relative overflow-hidden">
                                                  <div className="flex justify-between items-start mb-4 relative z-10">
                                                     <div>
                                                        <h3 className="text-sm font-bold text-gray-400 mb-1">本月总营收</h3>
                                                        <div className="flex items-baseline gap-2">
                                                            <span className="text-3xl font-black text-gray-900">¥128,580</span>
                                                            <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">+15.2%</span>
                                                        </div>
                                                     </div>
                                                     <div className="w-10 h-10 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600">
                                                        <Wallet className="w-5 h-5" />
                                                     </div>
                                                  </div>
                                                  
                                                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50 relative z-10">
                                                     <div>
                                                        <p className="text-[10px] text-gray-400 mb-0.5">净利润</p>
                                                        <p className="text-sm font-bold text-gray-900">¥45,230</p>
                                                     </div>
                                                     <div>
                                                        <p className="text-[10px] text-gray-400 mb-0.5">订单数</p>
                                                        <p className="text-sm font-bold text-gray-900">1,208</p>
                                                     </div>
                                                  </div>
                                                  
                                                  {/* Background Decor */}
                                                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-full blur-2xl -mr-10 -mt-10 opacity-60"></div>
                                               </div>

                                               {/* Daily Trend Chart (Mock) */}
                                               <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                                                  <div className="flex items-center justify-between mb-4">
                                                     <h4 className="text-sm font-bold text-gray-900">近7日营收趋势</h4>
                                                     <div className="flex gap-2">
                                                         {['7日', '30日'].map(t => (
                                                             <button key={t} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${t === '7日' ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>{t}</button>
                                                         ))}
                                                     </div>
                                                  </div>
                                                  <div className="h-32 flex items-end justify-between gap-2 px-2">
                                                     {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                                                         <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                                                             <div className="w-full bg-yellow-100 rounded-t-sm relative transition-all group-hover:bg-yellow-400" style={{ height: `${h}%` }}>
                                                                {i === 6 && (
                                                                   <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-white text-[9px] px-1.5 py-0.5 rounded font-bold">¥2.8k</div>
                                                                )}
                                                             </div>
                                                             <span className="text-[9px] text-gray-300">{i + 20}日</span>
                                                         </div>
                                                     ))}
                                                  </div>
                                               </div>

                                               {/* Store Performance List */}
                                               <div className="space-y-3">
                                                  <div className="flex items-center justify-between px-1">
                                                     <h4 className="text-sm font-bold text-gray-900">门店经营状况</h4>
                                                     <span className="text-[10px] text-gray-400">共 3 家门店</span>
                                                  </div>
                                                  
                                                  {[
                                                     { name: '旗舰店', type: '自营', revenue: '¥85,200', growth: '+12%', color: 'bg-purple-100 text-purple-600' },
                                                     { name: '大学城店', type: '加盟', revenue: '¥32,150', growth: '+5%', color: 'bg-blue-100 text-blue-600' },
                                                     { name: '社区店', type: '自营', revenue: '¥11,230', growth: '-2%', color: 'bg-green-100 text-green-600' }
                                                  ].map((store, i) => (
                                                     <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 flex items-center justify-between">
                                                        <div className="flex items-center gap-3">
                                                           <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${store.color}`}>
                                                              <Building className="w-5 h-5 fill-current" />
                                                           </div>
                                                           <div>
                                                              <div className="flex items-center gap-1.5">
                                                                 <h5 className="text-sm font-bold text-gray-900">{store.name}</h5>
                                                                 <span className="text-[9px] bg-gray-100 text-gray-500 px-1 py-0.5 rounded border border-gray-200">{store.type}</span>
                                                              </div>
                                                              <p className="text-[10px] text-gray-400 mt-0.5">昨日订单: 126</p>
                                                           </div>
                                                        </div>
                                                        <div className="text-right">
                                                           <p className="text-sm font-bold text-gray-900">{store.revenue}</p>
                                                           <p className={`text-[10px] font-medium ${store.growth.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>{store.growth}</p>
                                                        </div>
                                                     </div>
                                                  ))}
                                               </div>
                                            </div>
                                         ) : activeChat?.name === 'Boss小秘' ? (
                                            activeChat?.stage === 'dashboard' ? (
                                                <div className="space-y-4">
                                                   <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] p-5 rounded-2xl text-white shadow-lg shadow-gray-200">
                                                      <div className="flex items-center justify-between mb-6">
                                                         <div className="flex items-center gap-2">
                                                            <div className="p-1.5 bg-white/10 rounded-lg">
                                                               <Zap className="w-4 h-4 text-[#29CFFF]" />
                                                            </div>
                                                            <span className="text-sm font-medium text-white/80">可用资金</span>
                                                         </div>
                                                         <span className="text-xs bg-[#29CFFF]/20 text-[#29CFFF] px-2 py-0.5 rounded border border-[#29CFFF]/20">初始资金</span>
                                                      </div>
                                                      <div className="flex items-baseline gap-2 mb-2">
                                                         <span className="text-3xl font-bold font-mono">¥10,000</span>
                                                         <span className="text-xs text-[#4FD1C5] font-bold flex items-center">
                                                            已到账 <CheckCircle className="w-3 h-3 ml-1" />
                                                         </span>
                                                      </div>
                                                      <p className="text-xs text-white/50">请尽快投入经营以产生收益</p>
                                                   </div>
            
                                                   <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                                      <h4 className="text-sm font-bold text-gray-900 mb-4">推荐启动项目</h4>
                                                      <div className="space-y-3">
                                                          <div className="p-3 border border-gray-100 rounded-xl flex gap-3 hover:border-gray-900 transition-colors cursor-pointer group">
                                                              <div className="w-12 h-12 bg-gray-100 rounded-lg shrink-0 overflow-hidden relative">
                                                                  <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=100&h=100&q=80" className="w-full h-full object-cover" />
                                                              </div>
                                                              <div className="flex-1 min-w-0">
                                                                  <div className="flex justify-between items-start mb-1">
                                                                      <h5 className="text-sm font-bold text-gray-900">潮牌服饰一件代发</h5>
                                                                      <span className="text-[10px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-bold">HOT</span>
                                                                  </div>
                                                                  <p className="text-xs text-gray-500 mb-2">低成本 / 高利润 / 适合新手</p>
                                                                  <div className="flex items-center justify-between">
                                                                      <span className="text-[10px] text-gray-400">起步资金: ¥5,000</span>
                                                                      <button className="px-3 py-1 bg-black text-white text-[10px] rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                                                          开始经营
                                                                      </button>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                          
                                                          <div className="p-3 border border-gray-100 rounded-xl flex gap-3 hover:border-gray-900 transition-colors cursor-pointer group">
                                                              <div className="w-12 h-12 bg-gray-100 rounded-lg shrink-0 overflow-hidden relative">
                                                                  <img src="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=100&h=100&q=80" className="w-full h-full object-cover" />
                                                              </div>
                                                              <div className="flex-1 min-w-0">
                                                                  <div className="flex justify-between items-start mb-1">
                                                                      <h5 className="text-sm font-bold text-gray-900">网红球鞋清洗</h5>
                                                                      <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold">蓝海</span>
                                                                  </div>
                                                                  <p className="text-xs text-gray-500 mb-2">技术流 / 这是一个手艺活</p>
                                                                  <div className="flex items-center justify-between">
                                                                      <span className="text-[10px] text-gray-400">起步资金: ¥2,000</span>
                                                                      <button className="px-3 py-1 bg-black text-white text-[10px] rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                                                          开始经营
                                                                      </button>
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </div>
                                                   </div>
                                                   
                                                   <div className="flex gap-3">
                                                      <button className="flex-1 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold text-xs shadow-sm">查看更多项目</button>
                                                      <button className="flex-1 py-3 bg-[#0F172A] text-white rounded-xl font-bold text-xs shadow-lg shadow-gray-200">生成经营计划</button>
                                                   </div>
                                                </div>
                                            ) : (
                                                <div className="space-y-4">
                                                   {/* Guide Section 1: Intro */}
                                                   <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                                                      <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center mb-4 shadow-md shadow-gray-200">
                                                         <Star className="w-5 h-5 fill-current" />
                                                      </div>
                                                      <h3 className="text-lg font-black text-gray-900 mb-2">Boss养成式是什么？</h3>
                                                      <p className="text-sm text-gray-600 leading-relaxed text-justify">
                                                         这不仅仅是一个游戏，而是一个<span className="font-bold text-gray-900">高拟真的商业实战模拟��统</span>。在这里，你将作为一名创业者，从零开始建立自己的商业帝国，体验真实的商业决策逻辑与市场博弈。
                                                      </p>
                                                   </div>
    
                                                   {/* Guide Section 2: How to play */}
                                                   <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                                                      <div className="w-10 h-10 bg-blue-500 text-white rounded-xl flex items-center justify-center mb-4 shadow-md shadow-blue-100">
                                                         <Zap className="w-5 h-5 fill-current" />
                                                      </div>
                                                      <h3 className="text-lg font-black text-gray-900 mb-4">这里该怎么玩？</h3>
                                                      
                                                      <div className="space-y-4">
                                                         <div className="flex gap-4">
                                                            <div className="flex-col items-center gap-1 hidden">
                                                               <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                                                               <div className="w-px h-full bg-gray-200"></div>
                                                            </div>
                                                            <div>
                                                               <h4 className="text-sm font-bold text-gray-900 mb-1">1. 选择赛道与项目</h4>
                                                               <p className="text-xs text-gray-500 leading-relaxed">
                                                                  没有最好的项目，只有最适合当下的决策。结合市场热度、资金状况，选择你的起步生意。
                                                               </p>
                                                            </div>
                                                         </div>
                                                         
                                                         <div className="flex gap-4">
                                                            <div>
                                                               <h4 className="text-sm font-bold text-gray-900 mb-1">2. 经营与决策</h4>
                                                               <p className="text-xs text-gray-500 leading-relaxed">
                                                                  进货、定价、营销、招聘。每一个环节都需要你亲自拍板。善用<span className="text-blue-600 font-bold">小法师</span>与<span className="text-blue-600 font-bold">小��神</span>的建议��
                                                               </p>
                                                            </div>
                                                         </div>
    
                                                         <div className="flex gap-4">
                                                            <div>
                                                               <h4 className="text-sm font-bold text-gray-900 mb-1">3. 分析与扩张</h4>
                                                               <p className="text-xs text-gray-500 leading-relaxed">
                                                                  关注每日<span className="text-blue-600 font-bold">经营报表</span>，复盘盈亏原因。当现金流稳定后，解锁更多商业版图。
                                                               </p>
                                                            </div>
                                                         </div>
                                                      </div>
                                                   </div>
    
                                                   {/* Guide Section 3: Goal */}
                                                   <div className="bg-gradient-to-br from-gray-900 to-black p-5 rounded-2xl shadow-lg shadow-gray-300 text-white relative overflow-hidden">
                                                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
                                                      
                                                      <h3 className="text-lg font-black mb-2 relative z-10">你的终极目标</h3>
                                                      <p className="text-sm text-gray-400 mb-6 leading-relaxed relative z-10">
                                                         积累财富，提升商业认知，从个体户成长为真正的商业巨鳄。
                                                      </p>
                                                      
                                                      <button 
                                                         onClick={() => setActiveChat({ ...activeChat, stage: 'dashboard' })}
                                                         className="w-full py-3 bg-white text-black rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors shadow-lg relative z-10"
                                                      >
                                                         领取新手启动资金 ¥10,000
                                                      </button>
                                                   </div>
                                                </div>
                                            )
                                         ) : (
                                            <div className="space-y-4">
                                               {/* Product Card */}
                                               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
                                                  <div className="w-20 h-20 bg-gray-100 rounded-lg shrink-0 overflow-hidden">
                                                     <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&q=80" className="w-full h-full object-cover" />
                                                  </div>
                                                  <div className="flex-1 py-0.5">
                                                     <div className="flex justify-between items-start mb-1">
                                                        <h4 className="text-sm font-bold text-gray-900">纯棉重磅T恤</h4>
                                                        <span className="text-xs font-bold text-gray-900">¥59</span>
                                                     </div>
                                                     <p className="text-xs text-gray-500 mb-2">白色 / XL码 / 280g重磅</p>
                                                     <div className="flex items-center gap-2">
                                                        <span className="text-[10px] bg-red-50 text-red-500 px-1.5 py-0.5 rounded font-bold">库存紧张</span>
                                                        <span className="text-[10px] text-gray-400">当前剩余 5 件</span>
                                                     </div>
                                                  </div>
                                               </div>

                                               {/* Action Card */}
                                               <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                                                  <div className="flex items-center justify-between mb-6">
                                                     <span className="text-sm font-bold text-gray-900">补货数量</span>
                                                     <div className="flex items-center gap-3">
                                                        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                                                           <Minus className="w-4 h-4 text-gray-600" />
                                                        </button>
                                                        <span className="text-lg font-bold font-mono w-8 text-center">50</span>
                                                        <button className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800">
                                                           <Plus className="w-4 h-4" />
                                                        </button>
                                                     </div>
                                                  </div>
                                                  
                                                  <div className="space-y-3 mb-6">
                                                     <div className="flex justify-between text-xs">
                                                        <span className="text-gray-500">采购单价</span>
                                                        <span className="font-medium">¥35.00</span>
                                                     </div>
                                                     <div className="flex justify-between text-xs">
                                                        <span className="text-gray-500">预估运费</span>
                                                        <span className="font-medium">¥0.00 (包邮)</span>
                                                     </div>
                                                     <div className="h-px bg-gray-100 my-2"></div>
                                                     <div className="flex justify-between text-sm font-bold">
                                                        <span className="text-gray-900">合计金额</span>
                                                        <span className="text-xl text-gray-900">¥1,750</span>
                                                     </div>
                                                  </div>
                                                  
                                                  <button className="w-full h-12 bg-[#F97316] text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-200 active:scale-95 transition-all">
                                                     确认补货
                                                  </button>
                                               </div>
                                            </div>
                                         )}
                                      </div>
                                   </motion.div>
                                 )}
                               </AnimatePresence>
                             </div>
                         </div>
                      </div>
                   </div>

                   {/* Bottom Input Area */}
                   <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 z-50">
                      {/* Quick Actions Shortcuts - Fixed above input */}
                      {activeChat?.name === 'Boss小秘' && (
                         <div className="grid grid-cols-4 gap-2 px-3 py-2 border-b border-gray-50">
                            {[
                                { icon: Layout, label: '经营看板', color: 'bg-blue-50 text-blue-600' },
                                { icon: Box, label: '货源中心', color: 'bg-purple-50 text-purple-600' },
                                { icon: User, label: '客户管理', color: 'bg-orange-50 text-orange-600' },
                                { icon: Settings, label: '店铺设置', color: 'bg-gray-50 text-gray-600' }
                            ].map((action, idx) => (
                                <button key={idx} className="flex flex-col items-center gap-1.5 group/btn py-1 hover:bg-gray-50 rounded-lg transition-colors">
                                    <div className={`w-9 h-9 rounded-xl ${action.color} flex items-center justify-center transition-transform group-hover/btn:scale-110`}>
                                        <action.icon className="w-4.5 h-4.5" />
                                    </div>
                                    <span className="text-[9px] text-gray-500 font-medium">{action.label}</span>
                                </button>
                            ))}
                         </div>
                      )}

                      <div className="flex items-center gap-3 pt-2 px-3 pb-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full">
                           <Plus className="w-5 h-5" />
                        </button>
                        <div className="flex-1 h-10 bg-gray-50 rounded-full flex items-center px-4">
                           <input type="text" placeholder="发消息..." className="w-full bg-transparent border-none focus:ring-0 text-sm p-0" />
                        </div>
                        <button className="p-2 text-gray-400 hover:text-gray-600">
                           <Smile className="w-6 h-6" />
                        </button>
                      </div>
                   </div>
                </div>
              ) : activePage === 'login' ? (
                <div 
                  className="w-full min-h-full h-auto flex flex-col relative bg-white overflow-hidden"
                  onPointerDown={(e) => e.stopPropagation()} // 阻止拖拽事件传播，允许滚动
                >
                   {/* Chat Header */}
                   <div className="pt-14 px-6 pb-2 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur z-20 border-b border-gray-50">
                       <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-[#0F172A] flex items-center justify-center p-0.5 shadow-md shadow-gray-200">
                               <Bot className="w-6 h-6 text-white" />
                           </div>
                           <div>
                               <h1 className="text-base font-bold text-gray-900">Boss小秘</h1>
                               <div className="flex items-center gap-1.5">
                                   <span className="relative flex h-2 w-2">
                                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#07C160] opacity-75"></span>
                                     <span className="relative inline-flex rounded-full h-2 w-2 bg-[#07C160]"></span>
                                   </span>
                                   <span className="text-[10px] text-gray-400 font-medium">AI 引导注册中...</span>
                               </div>
                           </div>
                       </div>
                       <button onClick={() => setActivePage('home')} className="text-xs text-gray-400 font-medium hover:text-gray-900 px-2 py-1 rounded-md hover:bg-gray-50 transition-colors">跳过</button>
                   </div>

                   {/* Chat Stream */}
                   <div className="flex-1 px-5 py-6 space-y-6 overflow-y-auto pb-44">
                       <div className="flex justify-center">
                           <span className="text-[10px] text-gray-400 bg-gray-50 px-3 py-1 rounded-full">Today 09:41</span>
                       </div>

                       {/* Bot Welcome */}
                       <div className="flex items-start gap-3 animate-in slide-in-from-left-2 duration-500">
                            <div className="w-9 h-9 rounded-full bg-[#0F172A] flex items-center justify-center shrink-0 mt-1 shadow-sm">
                               <Bot className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex flex-col gap-2 max-w-[85%]">
                                <div className="bg-gray-50 p-4 rounded-2xl rounded-tl-sm text-sm text-gray-800 leading-relaxed shadow-sm border border-gray-100/50">
                                    <p><b>欢迎加入 Boss 养成计划！</b> 👋</p>
                                    <p className="mt-2 text-gray-600">我是您的专属 AI 经营助理。在这里，我将协助您完成品牌入驻、选品上架到首单开张的全过程。</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-2xl rounded-tl-sm text-sm text-gray-800 leading-relaxed shadow-sm border border-gray-100/50 animate-in fade-in duration-700 delay-300">
                                    <p>为了为您创建专属的数字化生意档案，首先，请告诉我您的<b>手机号码</b>？</p>
                                </div>
                            </div>
                       </div>
                   </div>
                   
                   {/* Bottom Input Area */}
                   <div className="absolute bottom-0 w-full bg-white border-t border-gray-50 px-6 pt-4 pb-10 z-20 shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
                       {/* Quick Actions / Suggestions */}
                       <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
                           <button className="whitespace-nowrap px-4 py-2 bg-gray-50 text-xs font-medium text-gray-600 rounded-full border border-gray-100 hover:bg-black hover:text-white hover:border-black transition-all">微信一键授权</button>
                           <button className="whitespace-nowrap px-4 py-2 bg-gray-50 text-xs font-medium text-gray-600 rounded-full border border-gray-100 hover:bg-black hover:text-white hover:border-black transition-all">我是老用户</button>
                       </div>

                       {/* Input Field */}
                       <div className="relative flex items-center gap-2">
                           <div className="flex-1 h-12 bg-gray-50 rounded-2xl flex items-center px-4 border border-transparent focus-within:border-black focus-within:bg-white transition-all group">
                               <span className="text-gray-400 font-medium border-r border-gray-200 pr-3 mr-3">+86</span>
                               <input type="tel" placeholder="请输入手机号" className="flex-1 bg-transparent border-none focus:ring-0 p-0 text-sm font-medium outline-none text-gray-900" />
                           </div>
                           <button onClick={() => setActivePage('home')} className="w-12 h-12 bg-[#0F172A] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-gray-200 hover:scale-105 active:scale-95 transition-all">
                               <ArrowLeft className="w-5 h-5 rotate-180" />
                           </button>
                       </div>
                       
                       <p className="text-[10px] text-gray-300 text-center mt-4">
                           注册即代表同意《用户协议》与《隐私政策》
                       </p>
                   </div>
                </div>
              ) : (
                <div 
                  className="w-full min-h-full h-auto flex flex-col relative bg-white overflow-visible"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  {/* Custom Header */}
                  <div className="pt-14 pb-2 px-5 flex justify-between items-center bg-white z-10 shadow-sm border-b border-gray-50">
                     <div className="relative">
                       <h1 className="text-[20px] font-black tracking-tight flex items-center text-gray-900">
                          {activePage === 'task' ? '搞钱任务' : 
                           activePage === 'market' ? '项目市场' : 
                           activePage === 'profile' ? '个人中心' : 
                           activePage === 'workspace' ? '工作台' : (
                            <>
                              <span className="text-[#CCFF00] italic mr-1 text-[26px]" style={{ fontFamily: 'system-ui', WebkitTextStroke: '1px black', textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>BOSS</span> 
                              <span className="text-black not-italic text-[20px] font-black tracking-tight">养成式!</span>
                            </>
                           )}
                       </h1>
                     </div>
                     
                     <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-3 py-1.5 shadow-sm">
                        <div className="flex gap-[3px]">
                          <div className="w-[3px] h-[3px] rounded-full bg-black"></div>
                          <div className="w-[3px] h-[3px] rounded-full bg-black"></div>
                          <div className="w-[3px] h-[3px] rounded-full bg-black"></div>
                        </div>
                        <div className="w-[1px] h-3 bg-gray-200"></div>
                        <div className="w-4 h-4 rounded-full border-[1.5px] border-black flex items-center justify-center">
                           <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                        </div>
                     </div>
                  </div>

                  {/* Scrollable Content */}
                  <div className="flex-1 overflow-visible pb-[100px] bg-white px-[16px] py-[20px] pt-[0px] pl-[0px] pr-[0px]">
                     {activePage === 'task' ? (
                        // Task Content
                        <div className="px-5 mt-4">
                          <div className="bg-black text-white p-5 rounded-2xl mb-6 relative overflow-hidden shadow-lg shadow-gray-200">
                             <div className="relative z-10">
                                <h3 className="text-sm font-bold mb-1 text-gray-400">今日搞钱指数</h3>
                                <div className="text-3xl font-black font-mono mb-4 flex items-baseline">85<span className="text-sm font-normal text-gray-500 ml-1">/100</span></div>
                                <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                                   <div className="w-[85%] h-full bg-[#CCFF00] shadow-[0_0_10px_#CCFF00]"></div>
                                </div>
                             </div>
                             <Sparkles className="absolute top-4 right-4 text-[#CCFF00] w-12 h-12 opacity-20 rotate-12" />
                          </div>
                          
                          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                             <Zap className="w-5 h-5 text-[#F57F17] fill-current" />
                             每日必做
                          </h3>
                          <div className="space-y-3">
                             {['分享今日收益海报', '浏览选品市场 5 分钟', '回复 3 位客户咨询'].map((task, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-gray-300 transition-colors">
                                   <div className="flex items-center gap-3">
                                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${i===0 ? 'bg-black border-black text-white' : 'border-gray-300 bg-white'}`}>
                                         {i===0 && <CheckCircle className="w-3 h-3" />}
                                      </div>
                                      <span className={`text-sm font-medium ${i===0 ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{task}</span>
                                   </div>
                                   <span className="text-xs font-bold text-[#F57F17] bg-[#FFF8E1] px-2 py-1 rounded-full">+50 金币</span>
                                </div>
                             ))}
                          </div>
                          
                          <h3 className="font-bold text-lg mb-4 mt-8 flex items-center gap-2">
                             <Star className="w-5 h-5 text-purple-600 fill-current" />
                             成就奖励
                          </h3>
                          <div className="grid grid-cols-2 gap-3">
                             <div className="p-4 bg-purple-50 rounded-xl border border-purple-100 flex flex-col items-center text-center">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-2xl">💰</div>
                                <div className="text-sm font-bold text-gray-900">第一桶金</div>
                                <div className="text-[10px] text-gray-500 mt-1">赚取 ¥10,000</div>
                             </div>
                             <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex flex-col items-center text-center grayscale opacity-60">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-2xl">👑</div>
                                <div className="text-sm font-bold text-gray-900">带货达人</div>
                                <div className="text-[10px] text-gray-500 mt-1">销量破 1000</div>
                             </div>
                          </div>
                        </div>
                     ) : activePage === 'market' ? (
                        // Market Content - Discovery Style (Refined based on User Request)
                        <div className="flex flex-col h-full bg-[#F5F7F9]">
                           {/* Banner / Top Area */}
                           <div className="bg-[#CCFF00] px-5 pt-4 pb-8 rounded-b-[30px] shadow-sm relative overflow-hidden shrink-0">
                              {/* Decor */}
                              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
                              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5"></div>
                              
                              <h2 className="text-xl font-black text-black mb-1 relative z-10">发现新商机</h2>
                              <p className="text-xs font-bold text-black/60 mb-4 relative z-10">今日新增 12 个高利润项目</p>
                              
                              {/* Search/Filter Bar */}
                              <div className="bg-white rounded-full h-10 flex items-center px-4 shadow-sm border border-[#B5E600]/50 relative z-10">
                                 <Search className="w-4 h-4 text-gray-400 mr-2" />
                                 <input type="text" placeholder="搜索项目、货源..." className="flex-1 text-xs bg-transparent border-none outline-none placeholder:text-gray-400" />
                                 <div className="w-px h-4 bg-gray-200 mx-2"></div>
                                 <Filter className="w-3.5 h-3.5 text-gray-900" />
                              </div>
                           </div>

                           {/* Tabs - Floating overlap */}
                           <div className="px-4 -mt-3 relative z-20 overflow-x-auto no-scrollbar pb-2 shrink-0">
                               <div className="flex gap-2">
                                  {['全部', '零成本', '一件代发', '地推', '私域', '短视频'].map((tag, i) => (
                                     <button key={i} className={`px-4 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap shadow-sm border transition-all ${i===0 ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-white'}`}>
                                        {tag}
                                     </button>
                                  ))}
                               </div>
                           </div>
                           
                           <div className="px-4 pb-20 space-y-3 mt-1 overflow-y-auto no-scrollbar">
                              {/* Featured Card */}
                              <div className="bg-white rounded-[24px] p-3 shadow-sm border border-gray-100 group cursor-pointer hover:shadow-md transition-all">
                                 <div className="aspect-[2/1] bg-gray-100 rounded-[20px] overflow-hidden relative mb-3">
                                    <img src="https://images.unsplash.com/photo-1556740758-90de2929450a?w=600&q=80" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-3 left-3 bg-[#CCFF00] text-black text-[10px] font-black px-2 py-1 rounded-lg shadow-sm">
                                       HOT 🔥
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10">
                                       <h3 className="text-white font-bold text-sm">无人售货机加盟</h3>
                                       <p className="text-white/80 text-[10px]">被动收入 / 场景灵活</p>
                                    </div>
                                 </div>
                                 <div className="flex justify-between items-center px-1">
                                    <div className="flex items-center gap-[-8px]">
                                       {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white -ml-2 first:ml-0 relative z-0"></div>)}
                                       <span className="text-[10px] text-gray-500 ml-2 font-medium">1.2k 人已加入</span>
                                    </div>
                                    <button className="bg-black text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-lg hover:scale-105 transition-transform">
                                       去查看
                                    </button>
                                 </div>
                              </div>

                              {/* Grid Items */}
                              <div className="grid grid-cols-2 gap-3">
                                 {[
                                    { title: '校园跑腿', tag: '低门槛', color: 'bg-blue-50 text-blue-600', icon: Zap },
                                    { title: '游戏陪玩', tag: '时薪高', color: 'bg-purple-50 text-purple-600', icon: Heart },
                                    { title: '闲置回收', tag: '环保', color: 'bg-green-50 text-green-600', icon: RotateCcw },
                                    { title: '更多项目', tag: 'NEW', color: 'bg-gray-50 text-gray-600', icon: Grid }
                                 ].map((item, i) => (
                                    <div key={i} className="bg-white p-3.5 rounded-[20px] shadow-sm border border-gray-100 flex flex-col justify-between h-[110px] relative overflow-hidden group hover:border-black/10 transition-colors cursor-pointer">
                                       <div className="flex justify-between items-start">
                                          <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center`}>
                                             <item.icon className="w-4 h-4 fill-current" />
                                          </div>
                                          <span className="text-[9px] font-bold border border-gray-100 px-1.5 py-0.5 rounded text-gray-400 group-hover:bg-black group-hover:text-white group-hover:border-black transition-colors">{item.tag}</span>
                                       </div>
                                       <div>
                                          <h4 className="text-sm font-bold text-gray-900 leading-tight">{item.title}</h4>
                                          <p className="text-[9px] text-gray-400 mt-1">点击探索详情</p>
                                       </div>
                                       
                                       {/* Hover Effect */}
                                       <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-black rounded-full opacity-0 group-hover:opacity-5 transition-opacity"></div>
                                    </div>
                                 ))}
                              </div>
                           </div>
                        </div>
                     ) : activePage === 'profile' ? (
                        // Profile Content
                        <div className="px-5 mt-2">
                           <div className="flex items-center gap-4 mb-8 pt-4">
                              <div className="w-16 h-16 rounded-full border-2 border-white shadow-lg relative">
                                 <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&q=80" className="w-full h-full object-cover rounded-full" />
                                 <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#CCFF00] rounded-full border-2 border-white flex items-center justify-center">
                                    <Star className="w-3 h-3 text-black fill-black" />
                                 </div>
                              </div>
                              <div>
                                 <h3 className="text-xl font-black text-gray-900">Boss_888</h3>
                                 <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[10px] bg-black text-[#CCFF00] px-1.5 py-0.5 rounded font-bold">LV.3 初级合伙人</span>
                                    <span className="text-[10px] text-gray-400 font-medium">ID: 89757</span>
                                 </div>
                              </div>
                           </div>
                           
                           <div className="grid grid-cols-2 gap-3 mb-6">
                              <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                                 <div className="text-xs text-gray-400 mb-1 font-medium">累计收益</div>
                                 <div className="text-lg font-black font-mono text-gray-900">¥12,580</div>
                              </div>
                              <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                                 <div className="text-xs text-gray-400 mb-1 font-medium">本月订单</div>
                                 <div className="text-lg font-black font-mono text-gray-900">1,208</div>
                              </div>
                           </div>
                           
                           <div className="space-y-2">
                              {[
                                 { icon: Wallet, label: '我的钱包', color: 'text-blue-500' },
                                 { icon: Share2, label: '邀请好友', badge: '得 ¥50', color: 'text-green-500' },
                                 { icon: MessageSquare, label: '官方客服', color: 'text-purple-500' },
                                 { icon: Settings, label: '系统设置', color: 'text-gray-500' }
                              ].map((item, i) => (
                                 <button key={i} className="w-full flex items-center justify-between p-4 bg-white border border-gray-50 hover:border-gray-200 hover:shadow-sm rounded-xl transition-all group active:scale-[0.98]">
                                    <div className="flex items-center gap-3">
                                       <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                                          <item.icon className={`w-4 h-4 ${item.color}`} />
                                       </div>
                                       <span className="text-sm font-bold text-gray-700">{item.label}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                       {item.badge && <span className="text-[10px] bg-[#FF4D4F] text-white px-1.5 py-0.5 rounded-full font-bold shadow-sm">{item.badge}</span>}
                                       <ChevronRight className="w-4 h-4 text-gray-300" />
                                    </div>
                                 </button>
                              ))}
                           </div>
                        </div>
                     ) : activePage === 'supply_selection' ? (
                        <div className="h-full flex flex-col bg-white relative group/page">
                           {/* 潮流悬浮导航栏 */}
                           <div className="absolute top-0 left-0 w-full px-4 pt-3 pb-0 flex justify-between items-start z-50 pointer-events-none">
                              {/* Back Button - White Circle Style */}
                              <button 
                                 onClick={() => setActivePage('workspace')} 
                                 className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.1)] pointer-events-auto hover:scale-110 active:scale-90 transition-all border border-gray-100/50"
                              >
                                 <ArrowLeft className="w-5 h-5 text-black stroke-[2.5px]" />
                              </button>
                              
                              {/* Right Actions */}
                              <div className="flex gap-2.5 pointer-events-auto">

                                 

                              </div>
                           </div>

                           <div className="flex-1 overflow-hidden relative rounded-t-[0px]">
                              <MiniSelectionPage 
                                currentIdentity="platform" 
                                onNavigate={(page) => setActivePage(page)}
                                config={config}
                              />
                           </div>
                           
                           {/* 底部悬浮操作按钮 (FAB) - 可拖拽 + 智能助手 */}
                           <motion.div 
                               className="absolute bottom-6 right-5 z-40"
                               drag
                               dragConstraints={{ left: -300, right: 0, top: -600, bottom: 0 }}
                               dragMomentum={false}
                               whileDrag={{ scale: 1.1 }}
                               whileTap={{ scale: 0.95 }}
                           >
                               <button className="w-14 h-14 relative flex items-center justify-center group hover:scale-105 transition-transform shadow-[0_8px_20px_rgba(0,0,0,0.15)] rounded-full bg-white cursor-move">
                                  {/* Offset Green Circle Background */}
                                  <div className="absolute right-2 bottom-2 w-8 h-8 bg-[#CCFF00] rounded-full group-hover:scale-110 transition-transform"></div>
                                  <Bot className="w-7 h-7 text-black relative z-10 stroke-[2px]" />
                                  
                                  {/* Badge */}
                                  <div className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                                    AI
                                  </div>
                               </button>
                           </motion.div>
                        </div>
                     ) : activePage === 'selection-managed' ? (
                        <div className="h-full relative z-0">
                           <MiniManagedSelection onBack={() => setActivePage('supply_selection')} />
                        </div>
                     ) : activePage === 'selection-templates' ? (
                        <div className="h-full relative z-0">
                           <MiniTemplateSelection onBack={() => setActivePage('supply_selection')} />
                        </div>
                     ) : activePage === 'product_audit' ? (
                        <div className="h-full relative z-0">
                           <MiniProductAudit onBack={() => setActivePage('workspace')} />
                        </div>
                     ) : activePage === 'supply_center' ? (
                        <div className="h-full relative z-0">
                           <MiniSupplyCenter onBack={() => setActivePage('workspace')} />
                        </div>
                     ) : activePage === 'supplier_mgr' ? (
                        <div className="h-full relative z-0">
                           <MiniSupplierMgr onBack={() => setActivePage('workspace')} />
                        </div>
                     ) : activePage === 'self_upload' ? (
                        <div className="h-full relative z-0">
                           <MiniSelfUpload onBack={() => setActivePage('workspace')} />
                        </div>
                     ) : activePage === 'selection_manifest' ? (
                        <div className="h-full relative z-0">
                           <MiniSelectionManifest onBack={() => setActivePage('workspace')} />
                        </div>
                     ) : activePage === 'cloud_warehouse' ? (
                        <div className="h-full relative z-0">
                           <MiniAgentWarehouse onBack={() => setActivePage('workspace')} />
                        </div>
                     ) : activePage === 'product_library' ? (
                        <div className="h-full relative z-0">
                           <MiniProductLibrary onBack={() => setActivePage('workspace')} />
                        </div>
                     ) : activePage === 'workspace' ? (
                        // Workspace Content
                        <div className="px-4 mt-2">
                           {/* Role Switcher - Capsule Style */}
                           <div className="flex p-1.5 bg-white border border-gray-100 rounded-full mb-6 relative shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                              {['agent', 'supplier', 'platform'].map((role) => (
                                 <button 
                                    key={role}
                                    onClick={() => setWorkspaceRole(role as any)}
                                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold rounded-full transition-all relative z-10 whitespace-nowrap px-3 ${
                                       workspaceRole === role 
                                       ? 'bg-black text-[#CCFF00] shadow-lg shadow-black/20' 
                                       : 'text-gray-400 hover:text-gray-900'
                                    }`}
                                 >
                                    {role === 'agent' && <Briefcase className="w-3.5 h-3.5" />}
                                    {role === 'supplier' && <Building className="w-3.5 h-3.5" />}
                                    {role === 'platform' && <Globe className="w-3.5 h-3.5" />}
                                    {role === 'agent' ? '我是渠道商' : role === 'supplier' ? '我是供应商' : '我是平台'}
                                 </button>
                              ))}
                           </div>

                           {/* Dashboard Card - Pro Style */}
                           <div className="rounded-[32px] p-7 bg-black text-white mb-8 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] relative overflow-hidden group cursor-pointer border border-white/10">
                              <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-[#CCFF00] rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
                              <div className="absolute bottom-[-10%] left-[-10%] w-40 h-40 bg-purple-600 rounded-full blur-[60px] opacity-10 duration-500"></div>
                              
                              <div className="flex justify-between items-start mb-8 relative z-10">
                                 <div>
                                    <div className="flex items-center gap-2 mb-2">
                                       <div className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm flex items-center gap-1.5">
                                          <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-pulse"></div>
                                          <span className="text-[10px] text-gray-300 font-bold uppercase tracking-wider leading-none pb-[1px]">
                                             {workspaceRole === 'agent' ? 'Profit Estimate' : workspaceRole === 'supplier' ? 'To Settle' : 'Total GMV'}
                                          </span>
                                       </div>
                                    </div>
                                    <div className="text-4xl font-black font-mono tracking-tighter text-white leading-none mt-1">
                                       {workspaceRole === 'agent' ? '¥12,845' : workspaceRole === 'supplier' ? '¥45,230' : '¥1,280k'}
                                       <span className="text-lg text-gray-500 font-bold ml-1">.00</span>
                                    </div>
                                 </div>
                                 <div className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[#CCFF00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <TrendingUp className="w-6 h-6 text-[#CCFF00] group-hover:text-black relative z-10 stroke-[1.5px]" />
                                 </div>
                              </div>
                              
                              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 relative z-10">
                                 {workspaceRole === 'agent' ? (
                                    <>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">进��总额</div>
                                          <div className="font-bold text-sm text-gray-200">¥8.5w</div>
                                       </div>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">下级进货</div>
                                          <div className="font-bold text-sm text-gray-200">¥3.2w</div>
                                       </div>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">库存货值</div>
                                          <div className="font-bold text-sm text-gray-200">¥12w</div>
                                       </div>
                                    </>
                                 ) : workspaceRole === 'supplier' ? (
                                    <>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">今日订单</div>
                                          <div className="font-bold text-sm text-gray-200">128</div>
                                       </div>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">待发货</div>
                                          <div className="font-bold text-sm text-gray-200">45</div>
                                       </div>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">退款/售后</div>
                                          <div className="font-bold text-sm text-gray-200">2</div>
                                       </div>
                                    </>
                                 ) : (
                                    <>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">总利润</div>
                                          <div className="font-bold text-sm text-gray-200">¥12.8w</div>
                                       </div>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">新增用户</div>
                                          <div className="font-bold text-sm text-gray-200">342</div>
                                       </div>
                                       <div>
                                          <div className="text-[10px] text-gray-500 mb-0.5 font-medium">活跃供应商</div>
                                          <div className="font-bold text-sm text-gray-200">56</div>
                                       </div>
                                    </>
                                 )}
                              </div>
                           </div>

                           {/* Function Modules - Trendy Icons */}
                           <div className="space-y-8 pb-6">
                              {(() => {
                                 const getModules = () => {
                                    if (workspaceRole === 'agent') {
                                       return [
                                          { title: '采购管理', items: [
                                             { name: '我的采购', icon: ShoppingCart },
                                             { name: '我的提货', icon: ShoppingBag, badge: 2 },
                                             { name: '云仓管理', icon: Layers },
                                             { name: '我的财务', icon: Wallet }
                                          ]},
                                          { title: '渠道与销售', items: [
                                             { name: '下级进货', icon: TrendingUp },
                                             { name: '下级提货', icon: Share2, badge: 5 },
                                             { name: '店铺出货', icon: Building },
                                             { name: '渠道管理', icon: User }
                                          ]}
                                       ];
                                    } else if (workspaceRole === 'supplier') {
                                        return [
                                          { title: '商品管理', items: [
                                             { name: '商品上货', icon: Plus },
                                             { name: '邀请渠道商', icon: Share2 },
                                             { name: '订单管理', icon: FileText, badge: 8 },
                                             { name: '数据中心', icon: Monitor }
                                          ]}
                                        ];
                                    } else {
                                        return [
                                           { title: 'AI供应链', items: [
                                              { name: '双源选品中心', icon: Sparkles, action: () => setActivePage('supply_selection') },
                                              { name: '商品审核', icon: CheckCircle },
                                              { name: '供品中心', icon: Box },
                                              { name: '供应商管理', icon: Building },
                                              { name: '自营上货中心', icon: Plus }
                                           ]},
                                           { title: '平台运营', items: [
                                              { name: '会员列表', icon: User },
                                              { name: '营销活动', icon: Zap },
                                              { name: '资金结算', icon: Wallet, badge: 3 },
                                              { name: '平台日志', icon: FileText }
                                           ]}
                                        ];
                                    }
                                 };

                                 return getModules().map((group, groupIdx) => (
                                    <div key={groupIdx}>
                                       <h4 className="text-xs font-black text-black mb-4 px-1 uppercase tracking-wider flex items-center gap-2 text-[14px]">
                                          <div className="w-1 h-3 bg-[#CCFF00]"></div>
                                          {group.title}
                                       </h4>
                                       <div className="grid grid-cols-4 gap-y-6 gap-x-2">
                                          {(group.title === 'AI供应链' ? [
                                             { name: '供应商管理', icon: Building, action: () => setActivePage('supplier_mgr') },
                                             { name: '商品审核', icon: CheckCircle, action: () => setActivePage('product_audit'), badge: 12 },
                                             { name: '供品中心', icon: Box, action: () => setActivePage('supply_center') },
                                             { name: 'AI全��选品', icon: Sparkles, action: () => setActivePage('supply_selection') },
                                             { name: '选品配置单', icon: FileText, action: () => setActivePage('selection_manifest') },
                                             { name: '在售商品库', icon: Grid, action: () => setActivePage('product_library') },
                                             { name: '智能云仓', icon: Layers, action: () => setActivePage('cloud_warehouse') },
                                             { name: '自营上货', icon: Plus, action: () => setActivePage('self_upload') }
                                          ] : group.items).map((item: any, i) => (
                                             <div 
                                                key={i} 
                                                className="flex flex-col items-center gap-2 group cursor-pointer"
                                                onClick={() => {
                                                   if (item.action) {
                                                      item.action();
                                                   } else {
                                                      // Auto-route to corresponding pages
                                                      const routeMap: Record<string, any> = {
                                                         // Platform
                                                         '商品审核': 'product_audit',
                                                         '供品中心': 'supply_center',
                                                         '供应商管理': 'supplier_mgr',
                                                         '自营上货中心': 'self_upload',
                                                         '会员列表': 'member_list',
                                                         '营销活动': 'marketing',
                                                         '资金结算': 'settlement',
                                                         '平台日志': 'logs',
                                                         // Agent
                                                         '我的采购': 'agent_purchase',
                                                         '我的提货': 'agent_delivery',
                                                         '云仓管理': 'agent_warehouse',
                                                         '我的财务': 'agent_finance',
                                                         '下级进货': 'agent_sub_purchase',
                                                         '下级提货': 'agent_sub_delivery',
                                                         '店铺出货': 'agent_shop',
                                                         '渠道管理': 'agent_mgr',
                                                         // Supplier
                                                         '商品上货': 'supplier_upload',
                                                         '邀请渠道商': 'supplier_invite',
                                                         '订单管理': 'supplier_orders',
                                                         '数据中心': 'supplier_data'
                                                      };
                                                      if (routeMap[item.name]) {
                                                         setActivePage(routeMap[item.name]);
                                                      }
                                                   }
                                                }}
                                             >
                                                {/* Trendy Icon Container */}
                                                <div className="w-14 h-14 relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                                   {/* Offset Green Spot - More pronounced */}
                                                   <div className="absolute right-0 bottom-0 w-9 h-9 bg-[#CCFF00] rounded-full group-hover:bg-black transition-colors duration-300 border-[2.5px] border-white shadow-sm"></div>
                                                   {/* Icon - Fine stroke */}
                                                   <item.icon className="w-7 h-7 text-black group-hover:text-[#CCFF00] transition-colors relative z-10 stroke-[1.5px]" />
                                                   
                                                   {/* Notification Badge */}
                                                   {item.badge && (
                                                       <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF4D4F] text-white text-[9px] font-bold flex items-center justify-center rounded-full border border-white z-20 shadow-sm animate-pulse">
                                                           {item.badge > 99 ? '99+' : item.badge}
                                                       </div>
                                                   )}
                                                </div>
                                                <span className="text-[12px] text-gray-500 font-bold group-hover:text-black transition-colors text-center leading-tight font-normal">
                                                   {item.name === 'AI全托选品' ? '选品中心' : item.name}
                                                </span>
                                             </div>
                                          ))}
                                       </div>
                                    </div>
                                 ));
                              })()}
                           </div>
                           
                           {/* Old Modules Hidden */}
                           <div className="space-y-6 pb-6 hidden">
                              {workspaceRole === 'agent' ? (
                                 <>
                                    {/* Group 1: Procurement */}
                                    <div>
                                       <h4 className="text-xs font-bold text-gray-400 mb-3 px-1 uppercase tracking-wider">采购管理</h4>
                                       <div className="grid grid-cols-4 gap-3">
                                          {[
                                             { name: '我的采购', icon: ShoppingCart, color: 'text-blue-600' },
                                             { name: '我的提货', icon: ShoppingBag, color: 'text-blue-600' },
                                             { name: '云仓管理', icon: Layers, color: 'text-indigo-600' },
                                             { name: '我的财务', icon: Wallet, color: 'text-orange-600' }
                                          ].map((item, i) => (
                                             <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm text-gray-600 group-hover:scale-105 group-hover:border-blue-500 group-hover:text-blue-500 transition-all">
                                                   <item.icon className={`w-5 h-5 ${item.color}`} />
                                                </div>
                                                <span className="text-[10px] text-gray-600 font-medium">{item.name}</span>
                                             </div>
                                          ))}
                                       </div>
                                    </div>

                                    {/* Group 2: Channel & Sales */}
                                    <div>
                                       <h4 className="text-xs font-bold text-gray-400 mb-3 px-1 uppercase tracking-wider">渠道与销售</h4>
                                       <div className="grid grid-cols-4 gap-3">
                                          {[
                                             { name: '下级进货', icon: TrendingUp, color: 'text-green-600' },
                                             { name: '下级提货', icon: Share2, color: 'text-green-600' },
                                             { name: '店铺出货', icon: Building, color: 'text-purple-600' },
                                             { name: '渠道管理', icon: User, color: 'text-cyan-600' },
                                             { name: '��的商品', icon: Grid, color: 'text-pink-600' }
                                          ].map((item, i) => (
                                             <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm text-gray-600 group-hover:scale-105 group-hover:border-black group-hover:text-black transition-all">
                                                   <item.icon className={`w-5 h-5 ${item.color}`} />
                                                </div>
                                                <span className="text-[10px] text-gray-600 font-medium">{item.name}</span>
                                             </div>
                                          ))}
                                       </div>
                                    </div>
                                 </>
                              ) : workspaceRole === 'supplier' ? (
                                 <>
                                    {/* Supplier Modules */}
                                    <div className="grid grid-cols-2 gap-3">
                                       <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 hover:border-black transition-colors cursor-pointer group">
                                          <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                                             <Plus className="w-5 h-5" />
                                          </div>
                                          <div>
                                             <div className="text-sm font-bold text-gray-900">商品上货</div>
                                             <div className="text-[10px] text-gray-400">发布新商品/管理SKU</div>
                                          </div>
                                       </div>
                                       <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 hover:border-black transition-colors cursor-pointer group">
                                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm group-hover:scale-110 transition-transform">
                                             <Share2 className="w-5 h-5" />
                                          </div>
                                          <div>
                                             <div className="text-sm font-bold text-gray-900">邀请渠道商</div>
                                             <div className="text-[10px] text-gray-400">生成邀请码/海报</div>
                                          </div>
                                       </div>
                                    </div>

                                    <div>
                                       <h4 className="text-xs font-bold text-gray-400 mb-3 px-1 uppercase tracking-wider">业务管理</h4>
                                       <div className="grid grid-cols-4 gap-3">
                                          {[
                                             { name: '订单管理', icon: FileText, color: 'text-orange-600' },
                                             { name: '财务对账', icon: CreditCard, color: 'text-green-600' },
                                             { name: '售后处理', icon: MessageSquare, color: 'text-red-600' },
                                             { name: '数据中心', icon: Monitor, color: 'text-purple-600' }
                                          ].map((item, i) => (
                                             <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm text-gray-600 group-hover:scale-105 group-hover:border-black group-hover:text-black transition-all">
                                                   <item.icon className={`w-5 h-5 ${item.color}`} />
                                                </div>
                                                <span className="text-[10px] text-gray-600 font-medium">{item.name}</span>
                                             </div>
                                          ))}
                                       </div>
                                    </div>
                                 </>
                              ) : (
                                 <>
                                    {/* Platform Modules */}
                                    <div>
                                       <h4 className="text-xs font-bold text-gray-400 mb-3 px-1 uppercase tracking-wider">资源管理</h4>
                                       <div className="grid grid-cols-4 gap-3">
                                          {[
                                             { name: '供应商审核', icon: CheckCircle, color: 'text-blue-600' },
                                             { name: '商品审核', icon: Box, color: 'text-orange-600' },
                                             { name: '类目管理', icon: List, color: 'text-purple-600' },
                                             { name: '品牌管理', icon: Star, color: 'text-yellow-600' }
                                          ].map((item, i) => (
                                             <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm text-gray-600 group-hover:scale-105 group-hover:border-black group-hover:text-black transition-all">
                                                   <item.icon className={`w-5 h-5 ${item.color}`} />
                                                </div>
                                                <span className="text-[10px] text-gray-600 font-medium">{item.name}</span>
                                             </div>
                                          ))}
                                       </div>
                                    </div>

                                    <div>
                                       <h4 className="text-xs font-bold text-gray-400 mb-3 px-1 uppercase tracking-wider">用户与运营</h4>
                                       <div className="grid grid-cols-4 gap-3">
                                          {[
                                             { name: '会员列表', icon: User, color: 'text-cyan-600' },
                                             { name: '渠道等级', icon: Star, color: 'text-yellow-500' },
                                             { name: '营销活动', icon: Zap, color: 'text-red-500' },
                                             { name: '公告通知', icon: MessageSquare, color: 'text-green-600' },
                                             { name: '资金结算', icon: Wallet, color: 'text-indigo-600' },
                                             { name: '提现审核', icon: CreditCard, color: 'text-pink-600' },
                                             { name: '权限设置', icon: Settings, color: 'text-gray-600' },
                                             { name: '平台日志', icon: FileText, color: 'text-slate-600' }
                                          ].map((item, i) => (
                                             <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
                                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm text-gray-600 group-hover:scale-105 group-hover:border-black group-hover:text-black transition-all">
                                                   <item.icon className={`w-5 h-5 ${item.color}`} />
                                                </div>
                                                <span className="text-[10px] text-gray-600 font-medium">{item.name}</span>
                                             </div>
                                          ))}
                                       </div>
                                    </div>

                                    {/* AI Supply Chain Modules */}
                                    <div>
                                       <h4 className="text-xs font-bold text-gray-400 mb-3 px-1 uppercase tracking-wider">AI供应链服务中心</h4>
                                       <div className="grid grid-cols-4 gap-3">
                                          {[
                                             { name: '双源选品中心', icon: Sparkles, color: 'text-purple-600' },
                                             { name: '商品审核', icon: CheckCircle, color: 'text-orange-600' },
                                             { name: '供品中心', icon: Box, color: 'text-blue-600' },
                                             { name: '供应商管理', icon: Building, color: 'text-cyan-600' },
                                             { name: '自营上货中心', icon: Plus, color: 'text-green-600' }
                                          ].map((item, i) => (
                                             <div 
                                                key={i} 
                                                className="flex flex-col items-center gap-2 group cursor-pointer"
                                                onClick={() => item.name === '双源选品中心' && setActivePage('supply_selection')}
                                             >
                                                <div className="w-12 h-12">
                                                   {/* Hover Effect: Acid Green Glow */}
                                                   <div className="absolute inset-0 bg-gradient-to-tr from-[#CCFF00]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                   <item.icon className={`w-5 h-5 transition-colors duration-300 relative z-10 ${item.color} group-hover:text-[#CCFF00]`} />
                                                </div>
                                                <span className="text-[10px] text-gray-500 font-bold group-hover:text-black transition-colors">{item.name}</span>
                                             </div>
                                          ))}
                                       </div>
                                    </div>
                                 </>
                              )}
                           </div>
                           
                           {/* Todo List Style Update */}
                           <div className="mt-2">
                              <h3 className="font-black text-sm text-black mb-4 flex items-center gap-2">
                                <List className="w-4 h-4" />
                                待办事项
                              </h3>
                              <div className="space-y-3">
                                 <div className="p-4 bg-white border border-gray-100 rounded-[20px] flex items-center justify-between shadow-sm group hover:border-black transition-all">
                                    <div className="flex items-center gap-3">
                                       <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                       <span className="text-xs font-bold text-gray-700">3 个待发货订单</span>
                                    </div>
                                    <button className="text-[10px] px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full font-bold group-hover:bg-black group-hover:text-[#CCFF00] transition-colors">去处理</button>
                                 </div>
                                 <div className="p-4 bg-white border border-gray-100 rounded-[20px] flex items-center justify-between shadow-sm group hover:border-black transition-all">
                                    <div className="flex items-center gap-3">
                                       <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                       <span className="text-xs font-bold text-gray-700">库存预警: T恤(白色/XL)</span>
                                    </div>
                                    <button className="text-[10px] px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full font-bold group-hover:bg-black group-hover:text-[#CCFF00] transition-colors">补货</button>
                                 </div>
                              </div>
                           </div>
                        </div>
                     ) : (
                        // Default Home (Message List)
                        <>
                           {/* Hot Q&A Section */}
                           <div className="px-5 mt-4 mb-6">
                        <div className="flex justify-between items-center mb-4">
                           <div className="relative inline-block">
                              <div className="absolute bottom-1.5 left-0 w-full h-2.5 bg-[#CCFF00] -z-10"></div>
                              <h2 className="text-[17px] font-black text-black relative z-0 tracking-wide">热门问答</h2>
                           </div>
                           <div className="w-5 h-5 bg-black rounded-[6px] flex items-center justify-center">
                               <div className="w-2 h-2 bg-white rounded-[1px]"></div>
                           </div>
                        </div>
                        
                        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 p-[0px]">
                           {/* Card 1 */}
                           <div className="w-[150px] h-[86px] flex-shrink-0 bg-[#F5F5FF] rounded-2xl p-3.5 flex flex-col justify-between relative overflow-hidden">
                              <div className="flex justify-between items-start">
                                 <span className="font-black text-[13px] text-gray-900">纯爱战士</span>
                                 <span className="text-xs">💘</span>
                              </div>
                              <p className="text-[9px] text-gray-400 leading-tight font-medium">为纯真的爱的战士们守护他们的幸福...</p>
                           </div>
                           {/* Card 2 */}
                           <div className="w-[150px] h-[86px] flex-shrink-0 bg-[#F0FFF5] rounded-2xl p-3.5 flex flex-col justify-between relative overflow-hidden">
                              <div className="flex justify-between items-start">
                                 <span className="font-black text-[13px] text-gray-900">旅游方案攻略</span>
                                 <span className="text-xs">🧸</span>
                              </div>
                              <p className="text-[9px] text-gray-400 leading-tight font-medium">为纯真的��的战士们守护他们的幸福...</p>
                           </div>
                           {/* Card 3 */}
                           <div className="w-[150px] h-[86px] flex-shrink-0 bg-[#FFF8E1] rounded-2xl p-3.5 flex flex-col justify-between relative overflow-hidden">
                              <div className="flex justify-between items-start">
                                 <span className="font-black text-[13px] text-gray-900">财务周报</span>
                                 <span className="text-xs">💰</span>
                              </div>
                              <p className="text-[9px] text-gray-500 leading-tight font-medium">本周营收环比增长 15%，点击查看详情...</p>
                           </div>
                        </div>
                     </div>

                     {/* Message List */}
                     <div className="px-2 space-y-1">
                        {[
                          { name: '小财神', tag: '财务官', tagColor: 'bg-[#FFF8E1] text-[#F57F17]', time: '昨天 08:30', msg: '昨日收益已到账，请核对', btn: '查看账目', badge: 5, sub: '为您核对了昨天的流水，共计营收 12,580 元' },
                          { name: 'Boss小秘', tag: 'Boss助理', tagColor: 'bg-[#E0F2F1] text-[#004D40]', time: '昨天 09:45', msg: '今日日程安排已更新', btn: '查看日报', btnYellow: true, badge: 1, sub: 'Boss，今天有3个重要会议，请注意查看' },
                          { name: '心心', tag: '业务管家', tagColor: 'bg-[#F5F5F5] text-gray-600', time: '昨天 10:30', msg: '本周客户增长趋势', btn: '查看报表', badge: 2, sub: '本周新增客户 128 人，环比增长 15%' },
                          { name: '陈院长', tag: '成长教练', tagColor: 'bg-[#E0F7FA] text-[#006064]', time: '昨天 10:30', msg: '今日成长计划已生成', btn: '查看计划', badge: 6, sub: '主要是陪伴boss成长，制定成长计划后的跟踪执行等' },
                          { name: '买买', tag: '选��官', tagColor: 'bg-[#FFF3E0] text-[#E65100]', time: '昨天 11:15', msg: '请先完成供应商入驻申请', btn: '去申请', badge: 1, sub: '需要完善企业信息后方可对接供应链' },
                          { name: '小法师', tag: '天赋潜能分析师', tagColor: 'bg-[#F3E8FF] text-[#7E22CE]', time: '昨天 10:30', msg: '测一测，自己做什么更挣钱', btn: 'MBTI测试', badge: 6, sub: '��，测试越详细，给你的养成计划越精准' },
                        ].map((item, i) => (
                           <div 
                              key={i} 
                              onClick={() => {
                                setActiveChat(item);
                                setActivePage('chat_detail');
                              }}
                              className="flex gap-3 px-[12px] py-[0px] border-b border-gray-50 last:border-0 active:bg-gray-50 transition-colors relative cursor-pointer"
                           >
                              <div className="relative flex-shrink-0 mt-1">
                                 {/* Planet Avatar CSS */}
                                 {/* Custom Avatars */}
                                 {item.name === '小财神' && (
                                    <div className="w-[50px] h-[50px] rounded-full bg-[#FFF8E1] border border-[#FFE082] flex items-center justify-center relative overflow-hidden shadow-sm">
                                       <Wallet className="w-6 h-6 text-[#F57F17] relative z-10" />
                                    </div>
                                 )}
                                 {item.name === 'Boss小秘' && (
                                    <div className="w-[50px] h-[50px] rounded-full bg-[#E0F2F1] border border-[#B2DFDB] flex items-center justify-center relative overflow-hidden shadow-sm">
                                       <Bot className="w-7 h-7 text-[#00695C] relative z-10" />
                                    </div>
                                 )}
                                 {item.name === '心心' && (
                                    <div className="w-[50px] h-[50px] rounded-full bg-[#FFF0F0] border border-[#FFCDD2] flex items-center justify-center relative overflow-hidden shadow-sm">
                                       <Heart className="w-6 h-6 text-[#E53935] relative z-10 fill-current" />
                                    </div>
                                 )}
                                 {item.name === '陈院长' && (
                                    <div className="w-[50px] h-[50px] rounded-full bg-[#E0F7FA] border border-[#B2EBF2] flex items-center justify-center relative overflow-hidden shadow-sm">
                                       <Brain className="w-7 h-7 text-[#006064] relative z-10" />
                                    </div>
                                 )}
                                 {item.name === '买买' && (
                                    <div className="w-[50px] h-[50px] rounded-full bg-[#FFF3E0] border border-[#FFCC80] flex items-center justify-center relative overflow-hidden shadow-sm">
                                       <ShoppingBag className="w-6 h-6 text-[#E65100] relative z-10" />
                                    </div>
                                 )}
                                 {item.name === '小法师' && (
                                    <div className="w-[50px] h-[50px] rounded-full bg-[#F3E8FF] border border-[#D8B4FE] flex items-center justify-center relative overflow-hidden shadow-sm">
                                       <Sparkles className="w-6 h-6 text-[#7E22CE] relative z-10" />
                                    </div>
                                 )}
                                 {/* Badge */}
                                 <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF4D4F] text-white text-[10px] flex items-center justify-center rounded-full border-[1.5px] border-white font-bold shadow-sm">
                                    {item.badge}
                                 </div>
                              </div>
                              
                              <div className="flex-1 min-w-0 pt-0.5">
                                 <div className="flex justify-between items-start mb-1.5">
                                    <div className="flex items-center gap-2">
                                       <span className="font-bold text-[15px] text-gray-900">{item.name}</span>
                                       <span className={`text-[10px] px-1.5 py-[2px] rounded-[4px] font-medium ${item.tagColor}`}>{item.tag}</span>
                                    </div>
                                    <span className="text-[10px] text-gray-300 font-medium scale-90 origin-right text-justify mx-[40px] my-[0px] mt-[0px] mr-[-90px] mb-[0px] ml-[40px]">{item.time}</span>
                                 </div>
                                 
                                 <p className="text-[11px] text-gray-400 mb-1.5 font-medium">{item.msg}</p>
                                 <p className="text-[10px] text-gray-400/80 truncate font-light tracking-wide">{item.sub}</p>
                              </div>
                              
                              <div className="flex items-end pb-1 pl-1">
                                 <button className={`h-[22px] px-2.5 rounded text-[10px] font-bold flex items-center shadow-sm ${item.btnYellow ? 'bg-[#EBFF00] text-black' : 'bg-[#E5FF00] text-black'}`}>
                                    {item.btn}
                                 </button>
                              </div>
                           </div>
                        ))}
                     </div>
                  </>
               )}
            </div>

                  {/* Custom TabBar for Home */}
                  {['home', 'task', 'market', 'workspace', 'profile'].includes(activePage) && (
                     <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] h-[64px] bg-[#111] rounded-[24px] flex items-center justify-between px-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)] z-40 border border-white/10 backdrop-blur-md">
                         {[
                             { id: 'home', icon: MessageSquare, label: '消息' },
                             { id: 'task', icon: Zap, label: '搞钱' },
                             { id: 'market', icon: ShoppingBag, label: '市场' },
                             { id: 'workspace', icon: Briefcase, label: '工作' },
                             { id: 'profile', icon: User, label: '我的' }
                         ].map((tab) => {
                             const isActive = activePage === tab.id;
                             return (
                                 <button
                                     key={tab.id}
                                     onClick={() => setActivePage(tab.id)}
                                     className="relative flex-1 h-full flex flex-col items-center justify-center gap-1 group"
                                 >
                                     {isActive && (
                                         <motion.div
                                             layoutId="tab-indicator"
                                             className="absolute w-10 h-10 bg-[#CCFF00] rounded-[18px] top-1/2 -translate-y-1/2 -z-10 shadow-[0_0_15px_rgba(204,255,0,0.4)]"
                                             transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                         />
                                     )}
                                     <tab.icon 
                                         className={`w-6 h-6 transition-all duration-300 ${isActive ? 'text-black translate-y-0 stroke-[2.5px]' : 'text-gray-500 group-hover:text-gray-300 stroke-[1.5px]'}`} 
                                     />
                                     {!isActive && (
                                         <span className="text-[9px] text-gray-500 font-medium scale-0 group-hover:scale-100 transition-transform absolute -bottom-1">
                                             {tab.label}
                                         </span>
                                     )}
                                 </button>
                             )
                         })}
                     </div>
                  )}
                  
                  <div className="hidden">
                  {/* 顶部搜索 */}
                  <div className="bg-white p-4 sticky top-0 z-10 shadow-sm shrink-0">
                    <div className="bg-gray-100 h-10 rounded-xl flex items-center px-4 gap-2 text-[15px]">
                      <Search className="w-4 h-4 text-gray-400" />
                      <span className="text-[10px] text-gray-400 text-[24px] not-italic italic text-[16px] font-[Abhaya_Libre_ExtraBold]">搜索商品名称/货号</span>
                    </div>
                  </div>

                  {/* Banner */}
                  {config.showBanner && (
                    <div className="mx-4 mt-2 h-40 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0">
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80')] bg-cover bg-center opacity-40"></div>
                      <div className="relative z-10 text-center">
                        <h3 className="text-white font-bold text-xl">春季订货会</h3>
                        <p className="text-gray-200 text-sm mt-1">新品首发 满赠优惠</p>
                      </div>
                    </div>
                  )}

                  {/* 快捷导航 */}
                  <div className="grid grid-cols-4 gap-4 p-5 shrink-0">
                    {[
                      { icon: Box, label: '新品' },
                      { icon: Zap, label: '热销' },
                      { icon: Star, label: '推荐' },
                      { icon: List, label: '分类' }
                    ].map((item, i) => (
                      <div key={i} className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-700">
                          <item.icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs text-gray-600">{item.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* 商品列表 */}
                  <div className="px-4">
                    <h4 className="font-bold text-gray-900 mb-3 text-base">精选货源</h4>
                    <div className={`grid gap-3 ${config.gridColumns === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                          <div className="aspect-square bg-gray-100 rounded-lg mb-3 relative">
                             <div className="absolute top-1.5 left-1.5 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded">
                               订货价
                             </div>
                          </div>
                          <div className="h-4 bg-gray-100 rounded w-3/4 mb-2"></div>
                          <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                          <div className="flex justify-between items-end mt-3">
                            <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                            <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                              <Plus className="w-3.5 h-3.5 text-white" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  </div>
                </div>
              )}
            </div>

            {/* Global Popups */}
            <AnimatePresence>
              {showReferrerPopup && (
                <>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowReferrerPopup(false)}
                    className="absolute inset-0 bg-black/40 z-50 backdrop-blur-[2px]"
                  />
                  <motion.div 
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="absolute bottom-0 left-0 w-full bg-white rounded-t-[24px] z-50 p-6 flex flex-col items-center"
                  >
                    <div className="w-12 h-1 bg-gray-200 rounded-full mb-6"></div>
                    
                    <div className="w-20 h-20 rounded-full p-1 border border-gray-100 shadow-lg mb-4 relative">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&q=80" alt="Referrer" className="w-full h-full object-cover rounded-full" />
                      <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#07C160] rounded-full flex items-center justify-center border-2 border-white text-white">
                        <MessageSquare className="w-3 h-3 fill-current" />
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-gray-900">Sarah (张经理)</h3>
                      <button className="p-1 bg-gray-50 text-gray-500 rounded-lg hover:bg-gray-100 transition-colors" title="复��微信号">
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mb-6">ID: 882910</p>
                    
                    <div className="w-full space-y-3">
                      {/* WeChat ID Display */}
                      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="flex items-center gap-2">
                           <span className="text-xs text-gray-500">微信号</span>
                           <span className="text-sm font-bold text-gray-900">{(config as any).wechatId || 'BOSS_888'}</span>
                        </div>
                        <button className="text-xs font-medium text-gray-900 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50 active:scale-95 transition-all flex items-center gap-1">
                           <Copy className="w-3 h-3" />
                           复制
                        </button>
                      </div>

                      <button className="w-full h-12 bg-[#07C160] text-white rounded-xl flex items-center justify-center gap-2 font-medium shadow-lg shadow-green-100 active:scale-95 transition-all">
                        <div className="relative w-5 h-5">
                           <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d="M17.472 14.382c.297-.132.575-.293.833-.486 1.87-1.42 1.87-3.737 0-5.157-1.72-1.304-4.52-1.304-6.24 0-1.734 1.314-1.854 3.414-.306 4.888l-.297 1.637 1.696-.86c.64.215 1.32.327 2.013.328 2.228 0 4.035-1.504 4.035-3.36 0-1.855-1.807-3.36-4.035-3.36s-4.035 1.505-4.035 3.36c0 .822.355 1.577.935 2.15.545.54 1.284.852 2.083.89l-.273 1.51c-.04.22.19.395.39.295l1.597-.803c.594.195 1.226.297 1.865.297 2.07 0 3.748-1.397 3.748-3.12 0-1.722-1.678-3.12-3.748-3.12z"/></svg>
                        </div>
                        添加微信好友
                      </button>
                      
                      <div className="grid grid-cols-2 gap-3">
                         <button className="h-12 bg-gray-50 text-gray-900 rounded-xl flex items-center justify-center gap-2 font-medium border border-gray-100 hover:bg-gray-100 active:scale-95 transition-all">
                           <Phone className="w-4 h-4 text-gray-600" />
                           拨打电话
                         </button>
                         <button className="h-12 bg-gray-50 text-gray-900 rounded-xl flex items-center justify-center gap-2 font-medium border border-gray-100 hover:bg-gray-100 active:scale-95 transition-all">
                           <Share2 className="w-4 h-4 text-gray-600" />
                           分享名片
                         </button>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setShowReferrerPopup(false)}
                      className="mt-6 text-sm text-gray-400 font-medium py-2 px-4"
                    >
                      取消
                    </button>
                  </motion.div>
                </>
              )}

              {showServicePopup && (
                <>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowServicePopup(false)}
                    className="absolute inset-0 bg-black/40 z-50 backdrop-blur-[2px]"
                  />
                  <motion.div 
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="absolute bottom-0 left-0 w-full bg-white rounded-t-[24px] z-50 p-6 flex flex-col items-center"
                  >
                    <div className="w-12 h-1 bg-gray-200 rounded-full mb-6"></div>
                    
                    <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-4 relative shadow-lg shadow-blue-100">
                      <MessageSquare className="w-10 h-10 text-blue-500 fill-current" />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-1">平台官方客服</h3>
                    <p className="text-xs text-gray-400 mb-6">工作时间: 9:00 - 22:00</p>
                    
                    <div className="w-full space-y-3">
                      <div className="p-4 bg-gray-50 rounded-xl flex items-center gap-4">
                         <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shrink-0">
                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Support" alt="QR" className="w-full h-full object-contain p-1" />
                         </div>
                         <div>
                            <p className="text-sm font-bold text-gray-900">扫码添加客服微信</p>
                            <p className="text-xs text-gray-400 mt-0.5">获取一对一专业指导</p>
                         </div>
                      </div>

                      <button className="w-full h-12 bg-[#0F172A] text-white rounded-xl flex items-center justify-center gap-2 font-medium shadow-lg shadow-gray-200 active:scale-95 transition-all">
                        <Phone className="w-4 h-4" />
                        拨打客服热线
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => setShowServicePopup(false)}
                      className="mt-6 text-sm text-gray-400 font-medium py-2 px-4"
                    >
                      取消
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>



            {/* 底部 Home Indicator - Always on top */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-36 h-1.5 bg-gray-900 rounded-full z-50 pointer-events-none"></div>
          </motion.div>
        </div>
      </div>

        {/* 中间：页面导航 */}
        {/* 右侧：配置面板 (整合导航与配置) */}
        <div className="flex-1 bg-white flex flex-col min-w-0 border-l border-gray-200">
          
          {/* 顶部标签导航 - 已移除重复部分 */}

          {/* 内容区域 */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
            <div className="max-w-3xl mx-auto space-y-6">
              
              {/* Login Sub-Nav - 已移除重复部分 */}

              {/* Login/Register AI Configuration */}
              {['login', 'wechat_auth', 'register_success', 'register_failed'].includes(activePage) && (
                <motion.div
                  key="login-config"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >


                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-gray-500" />
                        当前页面配置模块
                    </h4>
                  </div>

                  {/* Login/Register Config Modules */}
                  <div className="space-y-4">
                      
                      {/* Module 1: Copywriting & Content */}
                      <div className="hidden">
                          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                              <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                                      <Type className="w-5 h-5" />
                                  </div>
                                  <div>
                                      <span className="text-sm font-bold text-gray-900 block">
                                        {activePage === 'wechat_auth' ? '授权引导文案' : 
                                         activePage === 'register_success' ? '成功提示文案' : 
                                         activePage === 'register_failed' ? '失败提示文案' : '页面文案'}
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        AI 已自动优化语气与措辞
                                      </span>
                                  </div>
                              </div>
                              <button className="text-xs font-medium text-orange-600 bg-orange-50 px-3 py-1.5 rounded-lg hover:bg-orange-100 transition-colors">
                                  AI 改写
                              </button>
                          </div>
                          <div className="p-4 bg-white">
                               <div className="space-y-3">
                                  <div>
                                    <label className="text-xs font-medium text-gray-500 mb-1 block">标题</label>
                                    <input 
                                      type="text" 
                                      defaultValue={
                                        activePage === 'wechat_auth' ? '申请获取您的公开信息' :
                                        activePage === 'register_success' ? '审核通过' :
                                        activePage === 'register_failed' ? '审核未通过' : 'Boss养成计划启动'
                                      }
                                      className="w-full text-sm border-b border-gray-200 pb-2 focus:border-black focus:outline-none bg-transparent"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-xs font-medium text-gray-500 mb-1 block">副标题/说明</label>
                                    <textarea 
                                      rows={2}
                                      defaultValue={
                                        activePage === 'wechat_auth' ? '为了提供更好的服务，我们需要获取您的昵称、头像等公开信息' :
                                        activePage === 'register_success' ? '恭喜！您已成为正式经销商，快去选品吧' :
                                        activePage === 'register_failed' ? '抱歉，您的资质审核未通过，请完善信息后重试' : '让商业游戏化，让赚钱趣味化，让养成AI化'
                                      }
                                      className="w-full text-sm border-b border-gray-200 pb-2 focus:border-black focus:outline-none bg-transparent resize-none"
                                    />
                                  </div>
                               </div>
                          </div>
                      </div>

                  {/* Visual Editor Canvas - Interactive Phone Mode */}
                  <div className="flex justify-center py-6">
                    <div className="relative w-[320px] h-[640px] bg-white rounded-[40px] border-[8px] border-gray-900 shadow-2xl overflow-hidden ring-1 ring-gray-200 select-none transform origin-top scale-100">
                      
                      {/* Dynamic Island */}
                      <div className="absolute top-[11px] left-1/2 -translate-x-1/2 w-[100px] h-[30px] bg-black rounded-full z-50 pointer-events-none"></div>

                      {/* Status Bar */}
                      <div className="absolute top-0 w-full h-12 z-50 flex justify-between items-center px-6 pt-3 text-black">
                          <span className="text-[12px] font-semibold">9:41</span>
                          <div className="flex gap-1.5 items-center">
                             <div className="flex gap-[1px] items-end h-2.5">
                                <div className="w-[2.5px] h-1 bg-black rounded-[1px]"></div>
                                <div className="w-[2.5px] h-2 bg-black rounded-[1px]"></div>
                                <div className="w-[2.5px] h-3 bg-black rounded-[1px]"></div>
                                <div className="w-[2.5px] h-2.5 bg-black rounded-[1px]"></div>
                             </div>
                             <div className="w-5 h-2.5 border-[1.5px] border-black/30 rounded-[3px] p-[1px] relative">
                                <div className="w-full h-full bg-black rounded-[0.5px]"></div>
                             </div>
                          </div>
                      </div>

                      {/* Content Container (Matches Left Side Logic) */}
                      <div className={`w-full h-full flex flex-col relative bg-gradient-to-b transition-colors duration-500 ${
                        config.theme === 'tech' ? 'from-blue-50 via-white to-blue-50' :
                        config.theme === 'warm' ? 'from-orange-50 via-white to-orange-50' :
                        config.theme === 'industrial' ? 'from-gray-200 via-gray-50 to-gray-200' :
                        'from-[#E0F7FA] via-white to-[#E3F2FD]'
                      }`}>
                          
                          {/* 1. EDITABLE HEADER (Logo & Capsule) */}
                          <div className="absolute top-[50px] left-0 w-full px-6 flex justify-between items-center z-40">
                               {/* Logo with Edit Capability */}
                               <div 
                                  tabIndex={0} 
                                  className="group relative outline-none cursor-pointer p-2 -m-2 rounded-xl transition-all hover:bg-white/30 focus:bg-white/50"
                               >
                                   <div className="flex items-end select-none">
                                     <span className="font-extrabold text-[24px] leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#29CFFF] via-[#4FD1C5] to-white italic tracking-tighter" style={{ fontFamily: '"MiSans", sans-serif', WebkitTextStroke: '0.5px black' }}>
                                        {(config as any).headerTitle || 'Boss'}
                                     </span>
                                     <span className="font-black text-[18px] leading-none text-black ml-1 tracking-tighter" style={{ WebkitTextStroke: '0.5px black' }}>
                                        {(config as any).subTitle || '养成式！'}
                                     </span>
                                   </div>
                                   
                                   {/* Edit Panel for Header */}
                                   <div className="absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-100 p-3 z-50 invisible group-focus:visible animate-in slide-in-from-top-2 fade-in duration-200 ring-1 ring-black/5">
                                      <div className="space-y-3">
                                          <div>
                                              <label className="text-[9px] text-gray-400 font-bold uppercase block mb-1">Brand Name</label>
                                              <input 
                                                type="text" 
                                                value={(config as any).headerTitle || 'Boss'}
                                                onChange={(e) => setConfig({...config, headerTitle: e.target.value} as any)}
                                                className="w-full text-xs border-b border-gray-200 pb-1 focus:border-black outline-none bg-transparent font-bold text-gray-900" 
                                              />
                                          </div>
                                          <div>
                                              <label className="text-[9px] text-gray-400 font-bold uppercase block mb-1">Slogan</label>
                                              <input 
                                                type="text" 
                                                value={(config as any).subTitle || '养成式！'}
                                                onChange={(e) => setConfig({...config, subTitle: e.target.value} as any)}
                                                className="w-full text-xs border-b border-gray-200 pb-1 focus:border-black outline-none bg-transparent font-bold text-gray-900" 
                                              />
                                          </div>
                                      </div>
                                   </div>
                               </div>

                               {/* Capsule */}
                               <div className="flex items-center bg-white/60 backdrop-blur-md border border-gray-200/50 rounded-full h-[28px] px-2.5 gap-2 shadow-sm scale-90 origin-right">
                                  <div className="flex gap-[2px]">
                                    <div className="w-[3px] h-[3px] rounded-full bg-black"></div>
                                    <div className="w-[3px] h-[3px] rounded-full bg-black"></div>
                                    <div className="w-[3px] h-[3px] rounded-full bg-black"></div>
                                  </div>
                                  <div className="w-[1px] h-3 bg-gray-300"></div>
                                  <div className="w-3 h-3 rounded-full border-[1.5px] border-black flex items-center justify-center">
                                     <div className="w-[2px] h-[2px] rounded-full bg-black"></div>
                                  </div>
                               </div>
                          </div>

                          {/* Main Content Area */}
                          <div className="flex-1 flex flex-col pt-36 px-6 relative z-20">
                              
                              <div className="w-full space-y-5">
                                  <div className="text-center mb-6">
                                     <h2 className="text-[14px] font-black text-black mb-2 tracking-wide">Boss养成计划启动</h2>
                                     <p className="text-[10px] text-gray-400 font-normal tracking-wider">
                                       让商业游戏化，让赚钱趣味化，让养成AI化
                                     </p>
                                  </div>

                                  {/* 2. EDITABLE INPUTS */}
                                  <div 
                                     tabIndex={0}
                                     className="group relative outline-none cursor-pointer p-4 -m-4 rounded-2xl transition-all hover:bg-white/40 focus:bg-white/60 space-y-3"
                                  >
                                      {/* Phone Input */}
                                      <div className="relative pointer-events-none">
                                         <div className="absolute left-5 top-1/2 -translate-y-1/2"><Smartphone className="w-3.5 h-3.5 text-gray-800 stroke-[1.5]" /></div>
                                         <input type="text" placeholder="手机号码" className="w-full pl-[44px] pr-[16px] h-[36px] rounded-[30px] border-[1.5px] border-[#4FD1C5] text-xs font-normal text-gray-900 placeholder:text-gray-300 bg-white" />
                                      </div>
                                      {/* Code Input */}
                                      <div className="relative pointer-events-none">
                                         <div className="absolute left-5 top-1/2 -translate-y-1/2"><MessageSquare className="w-3.5 h-3.5 text-gray-800 stroke-[1.5]" /></div>
                                         <input type="text" placeholder="验证码" className="w-full pl-[44px] pr-28 h-[36px] rounded-[30px] border-[1.5px] border-[#4FD1C5] text-xs font-normal text-gray-900 placeholder:text-gray-300 bg-white" />
                                         <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-5 bg-[#4FD1C5]/20 text-black rounded-full px-2.5 text-[9px] font-normal">发送验证码</button>
                                      </div>
                                      
                                      {/* Edit Panel for Inputs */}
                                      <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-100 p-3 z-50 invisible group-focus:visible animate-in slide-in-from-top-2 fade-in duration-200 ring-1 ring-black/5">
                                          <div className="flex items-center justify-between">
                                              <span className="text-[10px] font-bold text-gray-500 uppercase">Corner Radius</span>
                                              <input type="range" className="w-24 h-1 bg-gray-200 rounded-lg accent-black cursor-pointer" />
                                          </div>
                                      </div>
                                  </div>

                                  {/* Checkbox (Static) */}
                                  <div className="flex items-center justify-center gap-1.5 mt-1">
                                    <div className="w-2.5 h-2.5 rounded-[2px] bg-[#4FD1C5] flex items-center justify-center shadow-sm">
                                      <CheckCircle className="w-2 h-2 text-white fill-current" />
                                    </div>
                                    <span className="text-[9px] text-gray-400 font-normal">我已阅读并同意Boss养成系《用户协议》</span>
                                  </div>

                                  {/* 3. EDITABLE BUTTONS */}
                                  <div 
                                     tabIndex={0}
                                     className="group relative outline-none cursor-pointer p-4 -m-4 rounded-2xl transition-all hover:bg-white/40 focus:bg-white/60 mt-2"
                                  >
                                      <button className={`w-full h-[32px] text-white rounded-full text-xs font-normal shadow-lg shadow-gray-200/50 pointer-events-none transition-all ${
                                           config.theme === 'tech' ? 'bg-blue-600' :
                                           config.theme === 'warm' ? 'bg-orange-500' :
                                           config.theme === 'industrial' ? 'bg-gray-800' :
                                           'bg-[#0F172A]'
                                      }`}>
                                        登录
                                      </button>
                                      <p className="text-[9px] text-gray-400 font-light text-center mt-2 scale-90">
                                        未注册用户验证后将自动创建账号
                                      </p>
                                      
                                      {/* Edit Panel for Buttons */}
                                      <div className="absolute bottom-full left-0 right-0 mb-2 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-100 p-3 z-50 invisible group-focus:visible animate-in slide-in-from-bottom-2 fade-in duration-200 ring-1 ring-black/5">
                                          <div className="space-y-2">
                                              <label className="text-[9px] text-gray-400 font-bold uppercase block">Button Color Theme</label>
                                              <div className="flex justify-between gap-1">
                                                  {[
                                                    { id: 'minimalist', color: 'bg-[#0F172A]' },
                                                    { id: 'tech', color: 'bg-blue-600' },
                                                    { id: 'warm', color: 'bg-orange-500' },
                                                    { id: 'industrial', color: 'bg-gray-800' },
                                                    { id: 'green', color: 'bg-[#16A34A]' }
                                                  ].map(theme => (
                                                      <button 
                                                        key={theme.id}
                                                        onClick={(e) => {
                                                            e.stopPropagation(); // Prevent closing
                                                            if (theme.id !== 'green') setConfig({...config, theme: theme.id} as any);
                                                        }}
                                                        className={`w-6 h-6 rounded-full shadow-sm hover:scale-110 transition-transform ring-1 ring-gray-200 ${theme.color} flex items-center justify-center`}
                                                      >
                                                        {(config.theme === theme.id) && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                                      </button>
                                                  ))}
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                                  
                                  {/* Third Party Login (Static) */}
                                  <div className="flex flex-col items-center relative mt-2">
                                    <div className="flex gap-6 relative z-10 pt-2 opacity-80">
                                      <div className="w-8 h-8 rounded-full bg-[#29CFFF] flex items-center justify-center text-white shadow-sm">
                                         <Smartphone className="w-4 h-4 fill-current" />
                                      </div>
                                      <div className="w-8 h-8 rounded-full bg-[#07C160] flex items-center justify-center text-white shadow-sm">
                                         <div className="relative w-4 h-4">
                                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d="M17.472 14.382c.297-.132.575-.293.833-.486 1.87-1.42 1.87-3.737 0-5.157-1.72-1.304-4.52-1.304-6.24 0-1.734 1.314-1.854 3.414-.306 4.888l-.297 1.637 1.696-.86c.64.215 1.32.327 2.013.328 2.228 0 4.035-1.504 4.035-3.36 0-1.855-1.807-3.36-4.035-3.36s-4.035 1.505-4.035 3.36c0 .822.355 1.577.935 2.15.545.54 1.284.852 2.083.89l-.273 1.51c-.04.22.19.395.39.295l1.597-.803c.594.195 1.226.297 1.865.297 2.07 0 3.748-1.397 3.748-3.12 0-1.722-1.678-3.12-3.748-3.12z"/></svg>
                                         </div>
                                      </div>
                                    </div>
                                  </div>

                              </div>
                          </div>
                          
                          {/* Decorative Background Elements */}
                          <div className="absolute top-[-10%] right-[-30%] w-[300px] h-[300px] bg-[#E0F7FA] rounded-full blur-[80px] pointer-events-none z-0 opacity-80"></div>
                          <div className="absolute bottom-[-10%] right-[-20%] w-[250px] h-[250px] bg-[#D1C4E9]/30 rounded-full blur-[60px] pointer-events-none z-0"></div>
                      </div>

                    </div>
                  </div>
                  
                  <div className="flex justify-center -mt-4">
                     <p className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Monitor className="w-3 h-3" />
                        点击上方手机内的元素即可直接编辑
                     </p>
                  </div>



                  </div>
                </motion.div>
              )}

              {/* Home Configuration (AI Mode) */}
              {activePage === 'home' && (
                <motion.div
                  key="home-config"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* AI Command Center */}
                  <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 text-white mb-6 relative overflow-hidden shadow-lg">
                      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl"></div>
                      <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
                      
                      <div className="relative z-10">
                          <h3 className="text-lg font-bold flex items-center gap-2 mb-3">
                              <Sparkles className="w-5 h-5 text-yellow-400 fill-current" />
                              AI 页面配置助理
                          </h3>
                          <p className="text-gray-300 text-sm mb-5 leading-relaxed">
                              已深度分析您的商品库数据（128 SKU）。
                              <br/>
                              AI 建议采用 <span className="text-white font-bold border-b border-gray-500">极简黑白</span> 风格以突显 B2B 专业感，
                              并自动开启 <span className="text-white font-bold border-b border-gray-500">双列瀑布流</span> 以提升浏览效率。
                          </p>
                          
                          <div className="bg-white/10 backdrop-blur-md rounded-xl p-1.5 border border-white/10 flex gap-2">
                              <div className="flex-1 px-3 py-2">
                                  <input 
                                      type="text" 
                                      placeholder="输入指令，例如：'把风格调整得更活泼一些'..." 
                                      className="w-full bg-transparent border-none text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-0 p-0"
                                  />
                              </div>
                              <button className="bg-white text-gray-900 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-100 transition-colors flex items-center gap-1.5 shadow-sm">
                                  <Zap className="w-3.5 h-3.5" />
                                  执行优化
                              </button>
                          </div>

                          {/* AI Recommended Templates - Integrated in Command Center */}
                          <div className="mt-6 pt-5 border-t border-white/10">
                             <div className="flex items-center justify-between mb-3">
                                <h4 className="text-xs font-bold text-gray-200 flex items-center gap-1.5">
                                    <Sparkles className="w-3 h-3 text-yellow-400 fill-current" />
                                    AI 场景模版推荐
                                </h4>
                                <span className="text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded-full">根据您的行业自动匹配</span>
                             </div>
                             
                             {/* Template Type Tabs */}
                             <div className="flex items-center gap-2 mb-4 bg-gray-800/50 p-1 rounded-lg w-max">
                                <button 
                                  onClick={() => setActiveTemplateTab('business')}
                                  className={`px-3 py-1.5 rounded-md text-[10px] font-bold transition-all ${activeTemplateTab === 'business' ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
                                >
                                  业务模版
                                </button>
                                <button 
                                  onClick={() => setActiveTemplateTab('login')}
                                  className={`px-3 py-1.5 rounded-md text-[10px] font-bold transition-all ${activeTemplateTab === 'login' ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
                                >
                                  登录模版
                                </button>
                             </div>

                             <div className="grid grid-cols-3 gap-3">
                                {(activeTemplateTab === 'business' ? TEMPLATES : LOGIN_TEMPLATES).map((tpl, index) => (
                                  <div 
                                    key={index}
                                    onClick={() => {
                                      setPreviewTemplateImage(tpl.img);
                                      setPreviewTemplateId(tpl.id);
                                      setPreviewPageIndex(tpl.pageIndex);
                                      setPreviewIsDouble(tpl.isDouble);
                                    }}
                                    className="group relative bg-gray-800 rounded-lg border border-white/10 overflow-hidden hover:border-white/30 transition-all cursor-pointer active:scale-95"
                                  >
                                    <div className="aspect-[9/14] bg-gray-900 relative overflow-hidden">
                                      <div 
                                        className="h-full flex transition-transform duration-0"
                                        style={{ 
                                           width: tpl.isDouble ? '200%' : '100%',
                                           transform: tpl.isDouble ? `translateX(-${tpl.pageIndex * 50}%)` : 'none' 
                                        }}
                                      >
                                        <ImageWithFallback src={tpl.img} alt={tpl.name} className="w-full h-full object-cover object-left-top opacity-80 group-hover:opacity-100 transition-opacity" />
                                      </div>
                                      
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>
                                      <div className="absolute bottom-2 left-2 right-2 pointer-events-none">
                                         <div className="text-[10px] font-bold text-white mb-0.5 flex items-center justify-between">
                                            {tpl.name}
                                            <div className={`w-1.5 h-1.5 rounded-full ${tpl.color}`}></div>
                                         </div>
                                         <div className="flex gap-1">
                                           <span className="text-[8px] bg-white/20 px-1 rounded text-white/90">{tpl.subName}</span>
                                           <span className="text-[8px] bg-white/10 px-1 rounded text-white/60">{tpl.tag}</span>
                                         </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                             </div>
                          </div>

                      </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-gray-500" />
                        AI 可配置模块一览
                    </h4>
                    <span className="text-xs text-gray-400">检测到 3 个可优化区域</span>
                  </div>

                  {/* Configurable Modules List */}
                  <div className="space-y-4">
                      
                      {/* Module 1: Visual Theme */}
                      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all hover:shadow-md group">
                          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                              <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                      <Palette className="w-5 h-5" />
                                  </div>
                                  <div>
                                      <span className="text-sm font-bold text-gray-900 block">全局视觉风格</span>
                                      <span className="text-xs text-gray-500 flex items-center gap-1">
                                        当前：{config.theme === 'minimalist' ? '极简黑白' : config.theme === 'tech' ? '科技蓝' : config.theme === 'warm' ? '温馨暖色' : '工业风'} 
                                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                        AI 推荐匹配度 95%
                                      </span>
                                  </div>
                              </div>
                              <button className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors opacity-0 group-hover:opacity-100">
                                  重新��成
                              </button>
                          </div>
                          <div className="p-4 bg-white">
                               <div className="grid grid-cols-4 gap-3">
                                  {[
                                    { id: 'minimalist', name: '极简黑白', color: 'bg-black' },
                                    { id: 'tech', name: '科技蓝', color: 'bg-blue-600' },
                                    { id: 'warm', name: '温馨暖色', color: 'bg-orange-500' },
                                    { id: 'industrial', name: '工业风', color: 'bg-gray-600' },
                                  ].map((theme) => (
                                    <button 
                                      key={theme.id}
                                      onClick={() => setConfig({ ...config, theme: theme.id })}
                                      className={`flex flex-col items-center gap-2 p-2 rounded-lg transition-all ${
                                        config.theme === theme.id 
                                          ? 'bg-gray-50 ring-2 ring-black ring-inset' 
                                          : 'hover:bg-gray-50'
                                      }`}
                                    >
                                      <div className={`w-8 h-8 rounded-full ${theme.color} shadow-sm border border-black/5`}>
                                        {config.theme === theme.id && <CheckCircle className="w-full h-full text-white p-1.5 opacity-50" />}
                                      </div>
                                      <span className={`text-xs font-medium ${config.theme === theme.id ? 'text-black' : 'text-gray-500'}`}>{theme.name}</span>
                                    </button>
                                  ))}
                               </div>
                          </div>
                      </div>

                      {/* Module 2: Layout Strategy */}
                      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all hover:shadow-md group">
                          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                              <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                                      <Layout className="w-5 h-5" />
                                  </div>
                                  <div>
                                      <span className="text-sm font-bold text-gray-900 block">页面布局策略</span>
                                      <span className="text-xs text-gray-500">基于商品数量自适应调整</span>
                                  </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">自适应中</span>
                              </div>
                          </div>
                          <div className="p-4 grid grid-cols-2 gap-4">
                               <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-gray-300 transition-colors">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                                        <Grid className="w-4 h-4" />
                                     </div>
                                     <div className="flex flex-col">
                                        <span className="text-xs font-bold text-gray-900">列表样式</span>
                                        <span className="text-[10px] text-gray-400">{config.gridColumns === 1 ? '单列大图' : '双列瀑布流'}</span>
                                     </div>
                                  </div>
                                  <div className="flex bg-gray-100 rounded-md p-0.5">
                                     <button onClick={() => setConfig({...config, gridColumns: 1})} className={`w-6 h-6 rounded flex items-center justify-center ${config.gridColumns === 1 ? 'bg-white shadow-sm' : 'text-gray-400'}`}><List className="w-3 h-3" /></button>
                                     <button onClick={() => setConfig({...config, gridColumns: 2})} className={`w-6 h-6 rounded flex items-center justify-center ${config.gridColumns === 2 ? 'bg-white shadow-sm' : 'text-gray-400'}`}><Grid className="w-3 h-3" /></button>
                                  </div>
                               </div>

                               <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-gray-300 transition-colors">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                                        <ImageIcon className="w-4 h-4" />
                                     </div>
                                     <div className="flex flex-col">
                                        <span className="text-xs font-bold text-gray-900">营销 Banner</span>
                                        <span className="text-[10px] text-gray-400">{config.showBanner ? '已开启' : '已��藏'}</span>
                                     </div>
                                  </div>
                                  <button 
                                    onClick={() => setConfig({...config, showBanner: !config.showBanner})}
                                    className={`w-10 h-6 rounded-full p-1 transition-colors ${config.showBanner ? 'bg-black' : 'bg-gray-200'}`}
                                  >
                                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.showBanner ? 'translate-x-4' : ''}`}></div>
                                  </button>
                               </div>
                          </div>
                      </div>

                      {/* Module 3: Intelligence */}
                      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all hover:shadow-md group">
                          <div className="p-4 flex justify-between items-center">
                              <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                                      <Bot className="w-5 h-5" />
                                  </div>
                                  <div>
                                      <div className="flex items-center gap-2">
                                        <span className="text-sm font-bold text-gray-900">智能流量引擎</span>
                                        <span className="text-[10px] px-1.5 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded font-medium">PRO</span>
                                      </div>
                                      <span className="text-xs text-gray-500">自动根据访客偏好调整内容排序</span>
                                  </div>
                              </div>
                              <div className="flex items-center gap-3">
                                   {config.aiRecommendation && <span className="text-xs text-purple-600 font-medium animate-pulse">运行中</span>}
                                   <button 
                                      onClick={() => setConfig({...config, aiRecommendation: !config.aiRecommendation})}
                                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${config.aiRecommendation ? 'bg-purple-600' : 'bg-gray-200'}`}
                                    >
                                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition transition-transform ${config.aiRecommendation ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                              </div>
                          </div>
                      </div>

                  </div>

                  
                  {/* AI Recommended Templates - Moved to Command Center */}

                </motion.div>
              )}

              {/* Login/Register Config Placeholder - REMOVED since we implemented actual config */}
              {/* Other Pages Placeholder */}
              {!['home', 'login', 'wechat_auth', 'register_success', 'register_failed'].includes(activePage) && (
                 <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-gray-400"
                 >
                    <Box className="w-16 h-16 mb-4 opacity-20" />
                    <p>该页面暂无配置项</p>
                 </motion.div>
              )}

              {/* 调试/提示信息 */}
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-500 flex items-start gap-2">
                <div className="mt-0.5">
                  <Settings className="w-3.5 h-3.5" />
                </div>
                <p>
                  当前配置将实��应用于 <span className="font-mono font-medium text-gray-900">{programId}</span>。
                  点击右上角"应用更改"后，预计 1-2 分钟内同步至生产环境。
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// 辅助图标组件 - 已从lucide-react导入Star和Plus，无需自定义
