import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Layout, Sparkles, Monitor, Check, GripVertical, Plus, Network, CalendarDays, Rocket, Smartphone, Users, DollarSign, Bell, Database, Box, PlayCircle, Settings, MessageSquare, Image as ImageIcon, Clock, Bot, TrendingUp } from "lucide-react";

interface AIConfigCenterModalProps {
  onClose: () => void;
  previewComponent?: React.ReactNode | ((page: string) => React.ReactNode);
}

export function AIConfigCenterModal({ onClose, previewComponent }: AIConfigCenterModalProps) {
  const [activeDimension, setActiveDimension] = useState<'miniapp' | 'agent' | 'sop' | 'wizard'>('miniapp');
  
  // --- MiniApp States ---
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

  // --- Agent States ---
  const [agentLevels, setAgentLevels] = useState([
    { id: "1", name: "品牌/平台方", commission: 30, condition: "利润源头", type: "platform" },
    { id: "2", name: "联席总裁", commission: 40, condition: "直推10人", type: "agent" },
    { id: "3", name: "合伙人", commission: 20, condition: "购买399元礼包", type: "agent" },
    { id: "4", name: "VIP会员", commission: 10, condition: "注册送", type: "agent" },
  ]);
  const [activeAgentId, setActiveAgentId] = useState("2");
  const [simulatePrice, setSimulatePrice] = useState(299);

  // --- SOP States ---
  const [sopTasks, setSopTasks] = useState([
    { id: "1", day: 1, time: "10:00", title: "首发预热宣发", type: "material", target: "所有渠道商", content: "下发悬念海报" },
    { id: "2", day: 2, time: "14:00", title: "内部剧透", type: "message", target: "合伙人", content: "评测话术" },
    { id: "3", day: 3, time: "20:00", title: "正式开售", type: "commission", target: "所有渠道商", content: "佣金限时翻倍" },
  ]);
  const [activeSopId, setActiveSopId] = useState("3");

  // --- Wizard States ---
  const [wizardStep, setWizardStep] = useState(1);
  const [selectedModel, setSelectedModel] = useState('s2b2c');

  const toggleModule = (moduleId: string) => {
    setActiveModules(prev => 
      prev.map(m => m.id === moduleId ? { ...m, enabled: !m.enabled } : m)
    );
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-[1440px] h-[90vh] bg-[#0A0A0A] rounded-2xl overflow-hidden flex flex-col shadow-[0_0_80px_rgba(204,255,0,0.2)] border border-[#CCFF00]/30 relative"
        onClick={e => e.stopPropagation()}
      >
        {/* Animated Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#CCFF00] rounded-full blur-3xl opacity-10 pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600 rounded-full blur-3xl opacity-10 pointer-events-none"></div>
        <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-blue-600 rounded-full blur-3xl opacity-10 pointer-events-none"></div>

        {/* Cyberpunk Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.02)_1px,transparent_1px)] bg-[size:20px_20px] opacity-60"></div>

        {/* Header - 顶部有标签切换器 */}
        <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-[#CCFF00]/20 bg-black/40 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[#CCFF00]/20 animate-pulse"></div>
                <Sparkles className="w-6 h-6 text-[#CCFF00] relative z-10" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  AI智能配置中心
                  <span className="px-2 py-0.5 rounded-full bg-[#CCFF00]/20 border border-[#CCFF00]/40 text-[#CCFF00] text-[10px] font-bold">BETA</span>
                </h2>
                <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                  <span className="font-mono">{activePage}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-600" />
                  <span>智能排版与生成</span>
                </div>
              </div>
            </div>

            <div className="h-10 w-px bg-[#CCFF00]/20" />

            {/* Dimension Switcher - 维度切换 */}
            <div className="flex bg-black/60 p-1 rounded-xl border border-[#CCFF00]/20">
              <button
                onClick={() => setActiveDimension('miniapp')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                  activeDimension === 'miniapp'
                    ? 'bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204,255,0,0.4)]'
                    : 'text-gray-400 hover:text-[#CCFF00]'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                页面装修
              </button>
              <button
                onClick={() => setActiveDimension('agent')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                  activeDimension === 'agent'
                    ? 'bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                    : 'text-gray-400 hover:text-purple-400'
                }`}
              >
                <Network className="w-4 h-4" />
                渠道模式
              </button>
              <button
                onClick={() => setActiveDimension('sop')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                  activeDimension === 'sop'
                    ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]'
                    : 'text-gray-400 hover:text-blue-400'
                }`}
              >
                <CalendarDays className="w-4 h-4" />
                操盘SOP
              </button>
              <button
                onClick={() => setActiveDimension('wizard')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                  activeDimension === 'wizard'
                    ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]'
                    : 'text-gray-400 hover:text-orange-400'
                }`}
              >
                <Rocket className="w-4 h-4" />
                全局向导
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              关闭
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#CCFF00] hover:bg-[#CCFF00]/90 text-black font-bold text-sm shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:shadow-[0_0_30px_rgba(204,255,0,0.5)] transition-all flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              应用更改
            </button>
          </div>
        </div>

        {/* Main Content Area - 三栏布局 */}
        <div className="flex-1 overflow-hidden relative z-10 flex">
          
          {/* 左侧：导航栏 */}
          <div className="w-[280px] bg-black/60 backdrop-blur-xl border-r border-[#CCFF00]/20 flex flex-col h-full shrink-0">
            {activeDimension === 'miniapp' && (
              <>
                <div className="p-4 border-b border-[#CCFF00]/20">
                  <h3 className="font-bold text-white mb-1 flex items-center gap-2">
                    <div className="w-1 h-4 bg-[#CCFF00] rounded-full"></div>
                    页面导航
                  </h3>
                  <p className="text-xs text-gray-400">选择要配置的页面节点</p>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
                  {['首页', '商品分类', '商品详情', '购物车', '个人中心', '订单结算', '支付成功'].map((page, index) => (
                    <button
                      key={page}
                      onClick={() => setActivePage(page)}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between group transition-all relative ${
                        activePage === page
                          ? 'bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/50 shadow-[0_0_15px_rgba(204,255,0,0.1)]'
                          : 'hover:bg-white/5 text-gray-300 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono border ${
                          activePage === page ? 'bg-[#CCFF00] border-[#CCFF00] text-black shadow-[0_0_10px_rgba(204,255,0,0.4)]' : 'bg-white/5 border-white/20 text-gray-500'
                        }`}>
                          {index + 1}
                        </span>
                        <span className="font-semibold text-sm">{page}</span>
                      </div>
                      {activePage === page && (
                        <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] shadow-[0_0_8px_rgba(204,255,0,0.8)]" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="p-4 bg-black/80 border-t border-[#CCFF00]/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gray-400 uppercase">当前模版</span>
                    <button className="text-xs text-[#CCFF00] hover:underline font-semibold">更换</button>
                  </div>
                  <div className="aspect-[2/1] bg-white/5 rounded-lg border border-[#CCFF00]/20 p-2 shadow-[0_0_10px_rgba(204,255,0,0.05)] flex items-center gap-3 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#CCFF00]/5 pointer-events-none"></div>
                    <div className="w-1/3 h-full bg-[#CCFF00]/10 rounded border border-[#CCFF00]/20 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-[#CCFF00]/50" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">赛博零售版 v1.0</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">Cyberpunk Retail</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeDimension === 'agent' && (
              <>
                <div className="p-4 border-b border-purple-500/20">
                  <h3 className="font-bold text-white mb-1 flex items-center gap-2">
                    <div className="w-1 h-4 bg-purple-500 rounded-full"></div>
                    渠道层级拓扑
                  </h3>
                  <p className="text-xs text-gray-400">切换身份预览其手机端工作台</p>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
                  {agentLevels.map((level, index) => (
                    <button
                      key={level.id}
                      onClick={() => setActiveAgentId(level.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between group transition-all relative ${
                        activeAgentId === level.id
                          ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                          : 'hover:bg-white/5 text-gray-300 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${
                          activeAgentId === level.id ? 'bg-purple-500 border-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.4)]' : 'bg-white/5 border-white/20 text-gray-500'
                        }`}>
                          Lv{index}
                        </div>
                        <div>
                           <span className="font-semibold text-sm block">{level.name}</span>
                           <span className="text-[10px] opacity-60">佣金比: {level.commission}%</span>
                        </div>
                      </div>
                      {activeAgentId === level.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                      )}
                    </button>
                  ))}
                  <button className="w-full mt-2 p-3 rounded-xl border-2 border-dashed border-white/10 hover:border-purple-500/50 text-gray-500 hover:text-purple-400 flex items-center justify-center gap-2 text-sm transition-all">
                    <Plus className="w-4 h-4" /> 添加层级
                  </button>
                </div>
              </>
            )}

            {activeDimension === 'sop' && (
              <>
                <div className="p-4 border-b border-blue-500/20">
                  <h3 className="font-bold text-white mb-1 flex items-center gap-2">
                    <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
                    时间轴节点
                  </h3>
                  <p className="text-xs text-gray-400">选择节点预览手机端效果</p>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar relative">
                  <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10 z-0"></div>
                  {sopTasks.map((task) => (
                    <button
                      key={task.id}
                      onClick={() => setActiveSopId(task.id)}
                      className={`w-full text-left pl-10 pr-4 py-3 rounded-xl flex items-center justify-between group transition-all relative z-10 ${
                        activeSopId === task.id
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                          : 'hover:bg-white/5 text-gray-300 border border-transparent'
                      }`}
                    >
                      <div className={`absolute left-[-16px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 ${
                        activeSopId === task.id ? 'bg-blue-500 border-[#111] shadow-[0_0_8px_#3b82f6]' : 'bg-gray-600 border-[#111]'
                      }`}></div>
                      <div className="flex flex-col gap-0.5 w-full">
                         <div className="flex justify-between items-center w-full">
                           <span className="font-bold text-sm truncate">{task.title}</span>
                           <span className="text-xs font-mono bg-black/40 px-1.5 py-0.5 rounded text-gray-400">Day {task.day}</span>
                         </div>
                         <span className="text-[10px] opacity-60 flex items-center gap-1">
                           <Clock className="w-3 h-3" /> {task.time}触发
                         </span>
                      </div>
                    </button>
                  ))}
                  <button className="w-full mt-4 p-3 rounded-xl border-2 border-dashed border-white/10 hover:border-blue-500/50 text-gray-500 hover:text-blue-400 flex items-center justify-center gap-2 text-sm transition-all ml-4">
                    <Plus className="w-4 h-4" /> 新增节点
                  </button>
                </div>
              </>
            )}

            {activeDimension === 'wizard' && (
              <>
                <div className="p-4 border-b border-orange-500/20">
                  <h3 className="font-bold text-white mb-1 flex items-center gap-2">
                    <div className="w-1 h-4 bg-orange-500 rounded-full"></div>
                    向导步骤
                  </h3>
                  <p className="text-xs text-gray-400">按步骤完成平台顶层设计</p>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                  {[
                    { step: 1, title: '底层商业架构', desc: 'S2B2C / B2B2C' },
                    { step: 2, title: '渠道分润拓扑', desc: '层级与利益分配' },
                    { step: 3, title: '操盘SOP灵魂', desc: '注入自动化引擎' },
                    { step: 4, title: 'AI预演与发布', desc: '模拟收益并上线' }
                  ].map((s) => (
                    <div
                      key={s.step}
                      onClick={() => setWizardStep(s.step)}
                      className={`flex items-start gap-4 p-3 rounded-xl cursor-pointer transition-all ${
                        wizardStep === s.step 
                          ? 'bg-orange-500/10 border border-orange-500/30 shadow-inner' 
                          : 'hover:bg-white/5 border border-transparent opacity-60'
                      }`}
                    >
                      <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold font-mono text-sm shadow-md ${
                        wizardStep >= s.step ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400'
                      }`}>
                        {wizardStep > s.step ? <Check className="w-4 h-4" /> : s.step}
                      </div>
                      <div>
                        <h4 className={`font-bold text-sm ${wizardStep === s.step ? 'text-orange-400' : 'text-gray-300'}`}>{s.title}</h4>
                        <p className="text-[10px] text-gray-500 mt-1">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* 中间：375x750的小程序尺寸真机预览区 */}
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-black/20 border-r border-[#CCFF00]/20 relative overflow-hidden">
            {/* Background Details for Preview Area */}
            <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(${
              activeDimension === 'agent' ? '168,85,247' : 
              activeDimension === 'sop' ? '59,130,246' : 
              activeDimension === 'wizard' ? '249,115,22' : '204,255,0'
            },0.05)_0%,transparent_70%)] pointer-events-none transition-colors duration-500`}></div>
            
            <div className="mb-4 flex items-center gap-3">
              <div className={`px-3 py-1.5 rounded-full bg-black/60 border text-xs font-mono font-semibold flex items-center gap-2 shadow-md ${
                activeDimension === 'agent' ? 'border-purple-500/30 text-purple-400 shadow-purple-500/10' :
                activeDimension === 'sop' ? 'border-blue-500/30 text-blue-400 shadow-blue-500/10' :
                activeDimension === 'wizard' ? 'border-orange-500/30 text-orange-400 shadow-orange-500/10' :
                'border-[#CCFF00]/30 text-[#CCFF00] shadow-[#CCFF00]/10'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  activeDimension === 'agent' ? 'bg-purple-500' :
                  activeDimension === 'sop' ? 'bg-blue-500' :
                  activeDimension === 'wizard' ? 'bg-orange-500' :
                  'bg-[#CCFF00]'
                }`}></span>
                LIVE PREVIEW
              </div>
              <div className="text-xs text-gray-500 font-mono">375 × 750</div>
            </div>

            {/* 真机框 */}
            <div className="w-[375px] h-[750px] bg-black rounded-[40px] border-4 border-[#1A1A1A] relative shadow-[0_0_50px_rgba(0,0,0,0.8)] ring-1 ring-white/10 overflow-hidden group">
              {/* StatusBar Fake */}
              <div className="absolute top-0 w-full h-7 bg-transparent z-50 flex items-center px-6 justify-between pointer-events-none">
                <span className="text-[11px] font-semibold text-white/80">9:41</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-3.5 h-2.5 bg-white/80 rounded-[2px]"></div>
                  <div className="w-3 h-3 rounded-full border-[1.5px] border-white/80"></div>
                </div>
              </div>
              
              {/* Dynamic Content Rendering based on page */}
              <div className="w-full h-full relative pt-0">
                {activeDimension === 'miniapp' && (
                  typeof previewComponent === 'function' ? (
                    previewComponent(activePage)
                  ) : previewComponent ? (
                    activePage === '首页' ? previewComponent : (
                      <div className="w-full h-full bg-black flex items-center justify-center">
                        <p className="text-[#CCFF00] text-sm font-mono opacity-60">加载中 {activePage}...</p>
                      </div>
                    )
                  ) : (
                    <div className="w-full h-full bg-black flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-[#CCFF00]/10 flex items-center justify-center mb-4">
                        <Sparkles className="w-6 h-6 text-[#CCFF00]" />
                      </div>
                      <p className="text-[#CCFF00] font-bold mb-2">预览模式</p>
                      <p className="text-gray-500 text-xs">小程序内容将在此处渲染</p>
                    </div>
                  )
                )}

                {/* Agent Mobile Preview */}
                {activeDimension === 'agent' && (
                  <div className="w-full h-full bg-[#050505] text-white flex flex-col overflow-y-auto custom-scrollbar">
                    {agentLevels.filter(l => l.id === activeAgentId).map(level => (
                      <div key={level.id} className="p-4 pt-12">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                              {level.name[0]}
                            </div>
                            <div>
                              <h3 className="font-bold text-sm">{level.name} 工作台</h3>
                              <span className="px-2 py-0.5 rounded text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30">Lv.{activeAgentId} 认证</span>
                            </div>
                          </div>
                          <Settings className="w-5 h-5 text-gray-500" />
                        </div>

                        {/* Stats */}
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/10 mb-4 shadow-xl">
                          <p className="text-xs text-gray-500 mb-1">今日预估收益 (¥)</p>
                          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#CCFF00] font-mono">
                            {level.type === 'platform' ? '89,240.00' : (450 * level.commission).toFixed(2)}
                          </h2>
                          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
                            <div>
                              <p className="text-[10px] text-gray-500 mb-0.5">直推佣金</p>
                              <p className="text-xs font-bold font-mono">{level.commission}%</p>
                            </div>
                            {level.type === 'agent' && (
                              <div>
                                <p className="text-[10px] text-gray-500 mb-0.5">极差分润</p>
                                <p className="text-xs font-bold font-mono text-purple-400">差额补贴</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Grid */}
                        <div className="grid grid-cols-4 gap-3 mb-6">
                          {[
                            { icon: Users, label: '团队管理' },
                            { icon: DollarSign, label: '提现中心' },
                            { icon: Box, label: '选品库' },
                            { icon: ImageIcon, label: '发圈素材' },
                          ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-1.5">
                              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                <item.icon className="w-4 h-4 text-purple-400" />
                              </div>
                              <span className="text-[10px] text-gray-400">{item.label}</span>
                            </div>
                          ))}
                        </div>

                        {/* Team List Mock */}
                        <h4 className="text-xs font-bold text-gray-400 mb-3">近期裂变动态</h4>
                        <div className="space-y-3">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                              <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-[10px]">新</div>
                              <div className="flex-1">
                                <p className="text-xs font-semibold text-white">新用户_{i}8x9 加入</p>
                                <p className="text-[10px] text-gray-500">刚刚</p>
                              </div>
                              <span className="text-xs font-bold text-[#CCFF00]">+¥{(level.commission * 2.5).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* SOP Mobile Preview */}
                {activeDimension === 'sop' && (
                  <div className="w-full h-full bg-[#050505] text-white flex flex-col pt-12 relative">
                     {sopTasks.filter(t => t.id === activeSopId).map(task => (
                       <div key={task.id} className="h-full flex flex-col">
                          {/* Top Nav Mock */}
                          <div className="flex items-center justify-center py-3 border-b border-white/10 mb-4 shrink-0">
                            <span className="font-bold text-sm">系统通知 / 助手推送</span>
                          </div>

                          <div className="flex-1 overflow-y-auto px-4 custom-scrollbar flex flex-col justify-end pb-8">
                             <div className="text-center text-[10px] text-gray-500 my-4 bg-black/40 py-1 rounded-full w-fit mx-auto px-4 border border-white/5">Day {task.day} • {task.time}</div>
                             
                             <motion.div 
                               initial={{ opacity: 0, y: 20 }}
                               animate={{ opacity: 1, y: 0 }}
                               key={`msg-${task.id}`}
                               className="flex gap-3 mb-4"
                             >
                               <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                                 <Bot className="w-4 h-4 text-white" />
                               </div>
                               <div className="flex-1 bg-[#1A1A1A] rounded-2xl rounded-tl-sm p-3 border border-white/10 shadow-lg">
                                 <h4 className="text-xs font-bold text-blue-400 mb-1 flex items-center gap-1">
                                   <Bell className="w-3 h-3" />
                                   {task.title}
                                 </h4>
                                 <p className="text-xs text-gray-300 leading-relaxed">
                                   {task.content}
                                 </p>
                                 {task.type === 'material' && (
                                   <div className="mt-2 h-32 bg-gray-800 rounded-lg flex items-center justify-center border border-white/10 relative overflow-hidden group">
                                      <ImageIcon className="w-8 h-8 text-gray-600" />
                                      <div className="absolute inset-0 bg-blue-500/20 mix-blend-overlay"></div>
                                   </div>
                                 )}
                                 {task.type === 'commission' && (
                                   <div className="mt-2 p-2 bg-[#CCFF00]/10 rounded border border-[#CCFF00]/30 text-[#CCFF00] text-xs font-bold flex items-center gap-2">
                                      <DollarSign className="w-4 h-4" /> 限时佣金提升生效中!
                                   </div>
                                 )}
                               </div>
                             </motion.div>

                             {/* Simulate User clicking */}
                             {task.type !== 'notification' && (
                               <motion.div 
                                 initial={{ opacity: 0 }}
                                 animate={{ opacity: 1 }}
                                 transition={{ delay: 1 }}
                                 className="flex justify-end gap-3"
                               >
                                 <div className="bg-[#CCFF00] text-black text-xs font-bold py-2 px-4 rounded-2xl rounded-tr-sm shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                                   一键转发至朋友圈
                                 </div>
                                 <div className="w-8 h-8 rounded-full bg-gray-800 border border-white/10 shrink-0"></div>
                               </motion.div>
                             )}
                          </div>
                       </div>
                     ))}
                  </div>
                )}

                {/* Wizard Mobile Preview */}
                {activeDimension === 'wizard' && (
                  <div className="w-full h-full bg-[#050505] flex items-center justify-center p-6 text-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.1)_0%,transparent_60%)] animate-pulse"></div>
                    
                    <AnimatePresence mode="wait">
                      {wizardStep === 1 && (
                         <motion.div key="step1" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                           <div className="w-20 h-20 rounded-2xl bg-orange-500/20 border border-orange-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.3)] mb-6">
                             <Box className="w-10 h-10 text-orange-400" />
                           </div>
                           <h3 className="text-xl font-black text-white mb-2">生成底层架构</h3>
                           <p className="text-sm text-gray-400 leading-relaxed">选择 S2B2C 模式，系统正为您搭建分布式供应链节点...</p>
                         </motion.div>
                      )}
                      {wizardStep === 2 && (
                         <motion.div key="step2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                           <div className="w-20 h-20 rounded-2xl bg-purple-500/20 border border-purple-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.3)] mb-6 relative">
                             <Network className="w-10 h-10 text-purple-400 z-10" />
                             <div className="absolute inset-0 border-2 border-purple-400 rounded-2xl animate-[ping_2s_infinite]"></div>
                           </div>
                           <h3 className="text-xl font-black text-white mb-2">渠道商利润分发</h3>
                           <p className="text-sm text-gray-400 leading-relaxed">正在构建树状分润拓扑图，并自动计算极差算法...</p>
                         </motion.div>
                      )}
                      {wizardStep === 3 && (
                         <motion.div key="step3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                           <div className="w-20 h-20 rounded-2xl bg-blue-500/20 border border-blue-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)] mb-6 relative">
                             <CalendarDays className="w-10 h-10 text-blue-400 z-10" />
                             <div className="absolute w-full h-[2px] bg-blue-400 shadow-[0_0_10px_#3b82f6] top-1/2 -translate-y-1/2 animate-[scan_1.5s_ease-in-out_infinite]"></div>
                           </div>
                           <h3 className="text-xl font-black text-white mb-2">注入SOP灵魂</h3>
                           <p className="text-sm text-gray-400 leading-relaxed">正在将时间轴剧本植入系统执行引擎...</p>
                         </motion.div>
                      )}
                      {wizardStep === 4 && (
                         <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                           <div className="w-24 h-24 rounded-full bg-[#CCFF00]/20 border-4 border-[#CCFF00] flex items-center justify-center shadow-[0_0_40px_rgba(204,255,0,0.5)] mb-6">
                             <Check className="w-10 h-10 text-[#CCFF00]" />
                           </div>
                           <h3 className="text-2xl font-black text-white mb-2">初始化完成</h3>
                           <p className="text-sm text-[#CCFF00] font-mono mb-8">System.Ready()</p>
                           <button onClick={() => setActiveDimension('miniapp')} className="px-6 py-3 bg-[#CCFF00] text-black font-bold rounded-xl shadow-[0_0_20px_rgba(204,255,0,0.4)] flex items-center gap-2">
                             进入页面装修 <Smartphone className="w-4 h-4" />
                           </button>
                         </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* Overlay for "AI Processing" Effect (for miniapp tab='ai') */}
                {activeDimension === 'miniapp' && activeTab === 'ai' && (
                  <div className="absolute inset-0 pointer-events-none z-50 mix-blend-screen">
                    <div className="w-full h-full border-2 border-[#CCFF00]/0 group-hover:border-[#CCFF00]/40 transition-all duration-500"></div>
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-[#CCFF00] shadow-[0_0_15px_#CCFF00] animate-[scan_3s_ease-in-out_infinite] opacity-50"></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 右侧：动态配置面板 */}
          <div className="w-[400px] bg-black/60 backdrop-blur-xl flex flex-col h-full shrink-0 relative">
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              
              {/* === Agent Dimension Right Panel === */}
              {activeDimension === 'agent' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <div className="w-1 h-5 bg-purple-500 rounded-full"></div>
                      层级规则设置
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">设置当前层级的抽佣比例与晋升条件</p>
                  </div>
                  
                  {agentLevels.filter(l => l.id === activeAgentId).map(level => (
                    <div key={level.id} className="space-y-5">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-white">身份名称</label>
                        <input type="text" value={level.name} readOnly className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500/50 outline-none" />
                      </div>
                      
                      {level.type !== 'platform' && (
                        <>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <label className="text-sm font-bold text-white">分润比例</label>
                              <span className="text-purple-400 font-mono font-bold">{level.commission}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={level.commission} readOnly className="w-full accent-purple-500" />
                          </div>
                          
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-white">AI 晋升解析</label>
                            <textarea value={level.condition} readOnly className="w-full h-24 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm resize-none"></textarea>
                          </div>
                        </>
                      )}

                      {/* Simulation */}
                      <div className="p-4 bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/30 rounded-xl mt-4">
                        <h4 className="text-sm font-bold text-purple-400 mb-4 flex items-center gap-2">
                          <PlayCircle className="w-4 h-4" /> 沙盘推演
                        </h4>
                        <div className="space-y-3">
                          <div>
                            <span className="text-xs text-gray-500 block mb-1">模拟客单价 (¥)</span>
                            <input type="number" value={simulatePrice} onChange={(e) => setSimulatePrice(Number(e.target.value))} className="w-full bg-black/40 border border-purple-500/30 rounded-lg px-3 py-2 text-white font-mono" />
                          </div>
                          <div className="flex justify-between items-center p-2 bg-black/40 rounded-lg border border-white/5">
                            <span className="text-xs text-gray-400">当前层级预估赚取</span>
                            <span className="text-lg font-bold text-[#CCFF00] font-mono">¥{((simulatePrice * level.commission)/100).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* === SOP Dimension Right Panel === */}
              {activeDimension === 'sop' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <div className="w-1 h-5 bg-blue-500 rounded-full"></div>
                      触发动作配置
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">编辑自动化节点的执行逻辑</p>
                  </div>
                  
                  {sopTasks.filter(t => t.id === activeSopId).map(task => (
                    <div key={task.id} className="space-y-5">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-400">触发天数 (Day)</label>
                          <input type="number" value={task.day} readOnly className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-400">触发时间</label>
                          <input type="time" value={task.time} readOnly className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-400">动作类型</label>
                        <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center gap-2 text-blue-400 font-semibold text-sm">
                           {task.type === 'material' ? <ImageIcon className="w-4 h-4"/> : 
                            task.type === 'message' ? <MessageSquare className="w-4 h-4"/> :
                            task.type === 'commission' ? <DollarSign className="w-4 h-4"/> : <Bell className="w-4 h-4"/>}
                           {task.type === 'material' ? '素材下发' : 
                            task.type === 'message' ? '话术推送' :
                            task.type === 'commission' ? '佣金策略' : '系统通知'}
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-400">目标受众</label>
                        <select className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white appearance-none">
                          <option>{task.target}</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <label className="text-xs font-bold text-gray-400">AI 执行指令</label>
                          <button className="text-xs text-blue-400 flex items-center gap-1"><Sparkles className="w-3 h-3"/> 优化</button>
                        </div>
                        <textarea value={task.content} readOnly className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm resize-none"></textarea>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* === Wizard Dimension Right Panel === */}
              {activeDimension === 'wizard' && (
                <div className="p-6 space-y-6 flex flex-col h-full">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <div className="w-1 h-5 bg-orange-500 rounded-full"></div>
                      大模型沙盘推演
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">全局策略的AI预运算结果</p>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                       <h4 className="text-sm font-bold text-orange-400 mb-2 flex items-center gap-2">
                         <TrendingUp className="w-4 h-4" /> 首年GMV预估
                       </h4>
                       <div className="text-3xl font-black text-white font-mono mb-1">¥ 12,500,000</div>
                       <p className="text-xs text-gray-400">基于 {selectedModel.toUpperCase()} 模型的行业平均转化率</p>
                    </div>
                    
                    <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                       <h4 className="text-sm font-bold text-white mb-3">AI 风险评测报告</h4>
                       <ul className="space-y-2">
                         <li className="flex gap-2 text-sm">
                           <Check className="w-4 h-4 text-green-500 shrink-0" />
                           <span className="text-gray-300">佣金拨比安全，无穿透风险 (最高发放 70%)</span>
                         </li>
                         <li className="flex gap-2 text-sm">
                           <Check className="w-4 h-4 text-green-500 shrink-0" />
                           <span className="text-gray-300">SOP覆盖完整，包含3场大促战役预设</span>
                         </li>
                         <li className="flex gap-2 text-sm">
                           <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
                           <span className="text-orange-400">建议增加“团长”层级以提高下沉市场渗透率</span>
                         </li>
                       </ul>
                    </div>
                  </div>

                  {wizardStep === 4 && (
                    <button onClick={() => setActiveDimension('miniapp')} className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-[#CCFF00] text-black font-black text-lg shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:scale-[1.02] transition-transform">
                      部署至现网
                    </button>
                  )}
                </div>
              )}

              {/* === Miniapp Dimension Right Panel === */}
              {activeDimension === 'miniapp' && (
                <>
                  <div className="flex p-4 gap-2 border-b border-[#CCFF00]/20 shrink-0 sticky top-0 bg-black/60 backdrop-blur-xl z-10">
                    {[
                      { id: 'modules', label: '模块管理', icon: Layout },
                      { id: 'ai', label: 'AI智能配置', icon: Sparkles },
                      { id: 'pc', label: 'PC布局参考', icon: Monitor },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          activeTab === tab.id
                            ? 'bg-[#CCFF00] text-black shadow-[0_0_10px_rgba(204,255,0,0.4)]'
                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <tab.icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {activeTab === 'modules' && (
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                          <div className="w-1 h-5 bg-[#CCFF00] rounded-full"></div>
                          模块管理
                        </h3>
                        <p className="text-xs text-gray-400 mt-1">启用或禁用页面模块，拖拽调整顺序</p>
                      </div>

                      <div className="space-y-3 mt-4">
                        {activeModules.sort((a, b) => a.order - b.order).map((module) => (
                          <div
                            key={module.id}
                            className={`group p-4 rounded-xl border transition-all hover:shadow-[0_0_20px_rgba(204,255,0,0.1)] ${
                              module.enabled
                                ? 'bg-[#CCFF00]/5 border-[#CCFF00]/30 hover:border-[#CCFF00]/50'
                                : 'bg-white/5 border-white/10 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <button className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-[#CCFF00] transition-colors">
                                <GripVertical className="w-4 h-4" />
                              </button>

                              <div className="flex-1">
                                <h3 className={`font-semibold text-sm ${module.enabled ? 'text-white' : 'text-gray-400'}`}>
                                  {module.name}
                                </h3>
                                <p className="text-xs text-gray-500 mt-0.5">{module.id}</p>
                              </div>

                              <button
                                onClick={() => toggleModule(module.id)}
                                className={`relative w-12 h-6 rounded-full transition-all ${
                                  module.enabled
                                    ? 'bg-[#CCFF00] shadow-[0_0_10px_rgba(204,255,0,0.4)]'
                                    : 'bg-gray-700'
                                }`}
                              >
                                <div
                                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-black transition-all shadow-md ${
                                    module.enabled ? 'left-[26px]' : 'left-0.5'
                                  }`}
                                ></div>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Add New Module Button */}
                      <button className="w-full mt-4 p-4 rounded-xl border-2 border-dashed border-white/20 hover:border-[#CCFF00]/50 bg-white/5 hover:bg-[#CCFF00]/5 flex items-center justify-center gap-2 text-gray-400 hover:text-[#CCFF00] transition-all group">
                        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                        <span className="text-sm font-semibold">添加新模块</span>
                      </button>
                    </div>
                  )}

                  {activeTab === 'ai' && (
                    <div className="p-6 flex flex-col h-full">
                      <div className="mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
                          <div className="w-1 h-5 bg-[#CCFF00] rounded-full"></div>
                          AI智能配置
                        </h3>
                        <p className="text-xs text-gray-400">描述您想要的配置效果，AI将为您生成最佳方案</p>
                      </div>

                      {/* AI Prompt Input */}
                      <div className="space-y-3 mb-6">
                        <label className="text-sm font-bold text-white flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></div>
                          配置需求描述
                        </label>
                        <div className="relative">
                          <textarea
                            placeholder="例如：将首页轮播图改为3张，添加春节促销横幅，商品列表改为双列展示..."
                            className="w-full h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-[#CCFF00]/50 focus:bg-[#CCFF00]/5 focus:outline-none transition-all resize-none text-sm shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"
                          ></textarea>
                          <button className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#CCFF00] text-black text-xs font-bold rounded-lg shadow-[0_0_10px_rgba(204,255,0,0.3)] hover:shadow-[0_0_15px_rgba(204,255,0,0.5)] transition-all flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            生成
                          </button>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="space-y-3 flex-1">
                        <label className="text-sm font-bold text-white flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></div>
                          快捷操作指令
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            '✨ 优化首页布局',
                            '🎉 添加促销活动',
                            '🎨 调整配色方案',
                            '📱 响应式适配',
                            '💬 增加互动元素',
                            '🚀 优化加载速度',
                          ].map((action, index) => (
                            <button
                              key={index}
                              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#CCFF00]/50 hover:bg-[#CCFF00]/5 text-gray-300 text-sm font-medium transition-all text-left group flex items-center"
                            >
                              <span className="group-hover:text-[#CCFF00] transition-colors line-clamp-1">{action}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* AI Status Footer */}
                      <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#CCFF00]/10 to-transparent border border-[#CCFF00]/20">
                        <div className="flex items-center gap-3">
                          <div className="relative flex shrink-0">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] animate-ping absolute"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] relative"></div>
                          </div>
                          <p className="text-xs text-gray-300 leading-relaxed">
                            AI助手就绪，由GPT-4驱动，平均响应时间2-5秒。
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'pc' && (
                    <div className="p-6 space-y-6">
                      <div>
                        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
                          <div className="w-1 h-5 bg-[#CCFF00] rounded-full"></div>
                          PC端布局参考
                        </h3>
                        <p className="text-xs text-gray-400">同步PC端平台配置的布局模块到小程序</p>
                      </div>

                      {/* Sync Status */}
                      <div className="p-4 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/30 relative overflow-hidden">
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(204,255,0,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]"></div>
                        <div className="flex items-start gap-3 relative z-10">
                          <div className="w-8 h-8 rounded-lg bg-[#CCFF00] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(204,255,0,0.4)]">
                            <Check className="w-5 h-5 text-black" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-bold text-white mb-1">PC布局已就绪</h3>
                            <p className="text-xs text-gray-400 leading-relaxed">
                              成功获取PC端平台布局配置，可选择兼容模块应用至当前小程序。
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* PC Modules Preview */}
                      <div className="space-y-3">
                        <h3 className="text-sm font-bold text-white flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></div>
                          可用模块池
                        </h3>

                        <div className="space-y-2">
                          {[
                            { name: '大型轮播横幅', type: 'hero', compatible: true },
                            { name: '四宫格导航', type: 'category', compatible: true },
                            { name: '商品瀑布流', type: 'products', compatible: true },
                            { name: '限时促销倒计时', type: 'promo', compatible: true },
                            { name: '品牌墙展示', type: 'brand', compatible: false },
                            { name: '富文本资讯', type: 'news', compatible: true },
                          ].map((pcModule, index) => (
                            <div
                              key={index}
                              className={`p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                                pcModule.compatible
                                  ? 'bg-white/5 border-white/10 hover:border-[#CCFF00]/30 hover:bg-[#CCFF00]/5'
                                  : 'bg-red-500/5 border-red-500/20 opacity-60'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${pcModule.compatible ? 'bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]' : 'bg-red-500'}`}></div>
                                <div>
                                  <h4 className="text-sm font-semibold text-white leading-none mb-1">{pcModule.name}</h4>
                                  <p className="text-[10px] text-gray-500 font-mono uppercase">{pcModule.type}</p>
                                </div>
                              </div>
                              {pcModule.compatible ? (
                                <button className="px-3 py-1.5 rounded-lg bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] text-xs font-bold hover:bg-[#CCFF00] hover:text-black transition-all">
                                  同步
                                </button>
                              ) : (
                                <span className="text-xs text-red-400 font-semibold px-2 py-1 bg-red-500/10 rounded border border-red-500/20">不兼容</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
// Default export for lazy loading
export default AIConfigCenterModal;
