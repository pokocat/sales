import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Sparkles, Smartphone, Network, CalendarDays, 
  Rocket, Check, Plus, Monitor, PlayCircle, Image as ImageIcon, 
  MessageSquare, DollarSign, Bell, TrendingUp, GripVertical, Settings
} from 'lucide-react';

export function MiniAIConfigCenter({ onBack, initialTab = 'miniapp' }: { onBack: () => void, initialTab?: 'miniapp' | 'agent' | 'sop' | 'wizard' }) {
  const [activeTab, setActiveTab] = useState<'miniapp' | 'agent' | 'sop' | 'wizard'>(initialTab);
  
  // States for Miniapp Tab
  const [activePage, setActivePage] = useState('首页');
  const [modules, setModules] = useState([
    { id: 'hero', name: '大型轮播横幅', enabled: true },
    { id: 'nav', name: '金刚区导航', enabled: true },
    { id: 'products', name: '智能瀑布流', enabled: true },
    { id: 'promo', name: '限时秒杀', enabled: false },
  ]);

  // States for Agent Tab
  const [simulatePrice, setSimulatePrice] = useState(299);
  const agentLevels = [
    { id: "1", name: "品牌/平台方", commission: 30, condition: "利润源头", type: "platform" },
    { id: "2", name: "联席总裁", commission: 40, condition: "直推10人", type: "agent" },
    { id: "3", name: "合伙人", commission: 20, condition: "购买399元礼包", type: "agent" },
    { id: "4", name: "VIP创客", commission: 10, condition: "无门槛注册", type: "agent" },
  ];

  // States for SOP Tab
  const sopTasks = [
    { id: '1', day: 1, time: '10:00', title: '新晋渠道商破冰', type: 'message', content: '恭喜加入！这是为您准备的新手起航指南，包含3个必看避坑视频。', target: 'Lv4 VIP创客' },
    { id: '2', day: 3, time: '14:30', title: '首单促活激励', type: 'commission', content: '发现您还未开单，限时24小时内首单佣金提升至20%！', target: 'Lv4 (未开单)' },
    { id: '3', day: 7, time: '09:00', title: '周爆款素材', type: 'material', content: '本周转化率Top3的商品图文素材已生成，一键转发朋友圈即可锁粉。', target: '全量渠道商' },
  ];

  // States for Wizard Tab
  const [wizardStep, setWizardStep] = useState(1);

  const tabs = [
    { id: 'miniapp', label: '页面装修', icon: Smartphone, color: 'text-[#CCFF00]', bg: 'bg-[#CCFF00]', border: 'border-[#CCFF00]' },
    { id: 'agent', label: '渠道模式', icon: Network, color: 'text-purple-400', bg: 'bg-purple-500', border: 'border-purple-500' },
    { id: 'sop', label: '操盘SOP', icon: CalendarDays, color: 'text-blue-400', bg: 'bg-blue-500', border: 'border-blue-500' },
    { id: 'wizard', label: '全局向导', icon: Rocket, color: 'text-orange-400', bg: 'bg-orange-500', border: 'border-orange-500' },
  ] as const;

  const currentTheme = tabs.find(t => t.id === activeTab)!;

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col relative overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 ${currentTheme.bg} opacity-5 blur-[100px] pointer-events-none transition-colors duration-500`}></div>

      {/* Header */}
      <div className="flex items-center justify-center p-4 relative z-10 bg-black/60 backdrop-blur-xl border-b border-white/5 shrink-0 h-[60px]">
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-[16px] flex items-center gap-1.5">
            <Sparkles className={`w-4 h-4 ${currentTheme.color}`} />
            AI智能配置中心
          </h1>
          <span className="text-[10px] text-gray-500 font-mono">BETA v2.0</span>
        </div>
      </div>

      {/* Tab Navigation (Horizontal) */}
      <div className="flex gap-2 px-4 py-3 bg-black/40 border-b border-white/5 shrink-0 overflow-x-auto no-scrollbar relative z-10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full shrink-0 transition-all border ${
              activeTab === tab.id
                ? `${tab.bg}/20 ${tab.color} ${tab.border}/50 shadow-[0_0_15px_rgba(0,0,0,0.2)]`
                : 'bg-white/5 text-gray-400 border-transparent hover:bg-white/10'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-xs font-bold">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-4 space-y-6"
          >
            
            {/* === 1. 页面装修 (Miniapp) === */}
            {activeTab === 'miniapp' && (
              <>
                {/* AI Prompt Card */}
                <div className="p-4 bg-[#CCFF00]/5 border border-[#CCFF00]/20 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00]/10 blur-2xl rounded-full"></div>
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                    AI一键生成页面
                  </h3>
                  <div className="relative">
                    <textarea
                      placeholder="描述配置效果，例如：将首页改为新春促销风格，增加商品双列展示..."
                      className="w-full h-24 bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:border-[#CCFF00]/50 outline-none resize-none"
                    ></textarea>
                    <button className="absolute bottom-2 right-2 px-3 py-1.5 bg-[#CCFF00] text-black text-[10px] font-bold rounded-lg shadow-[0_0_10px_rgba(204,255,0,0.2)] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      执行
                    </button>
                  </div>
                </div>

                {/* Page Selector */}
                <div>
                  <h3 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">选择配置节点</h3>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {['首页', '分类', '详情', '购物车', '我的'].map(page => (
                      <button
                        key={page}
                        onClick={() => setActivePage(page)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                          activePage === page 
                            ? 'bg-white text-black shadow-lg' 
                            : 'bg-white/5 text-gray-400 border border-white/10'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Modules Config */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">当前页面模块</h3>
                    <span className="text-[10px] text-[#CCFF00]">长按拖拽排序</span>
                  </div>
                  <div className="space-y-2">
                    {modules.map((m, i) => (
                      <div key={m.id} className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
                        <GripVertical className="w-4 h-4 text-gray-600" />
                        <span className="w-5 h-5 rounded bg-black flex items-center justify-center text-[10px] font-mono text-gray-500">{i + 1}</span>
                        <span className={`text-sm flex-1 font-medium ${m.enabled ? 'text-white' : 'text-gray-500'}`}>{m.name}</span>
                        <button
                          onClick={() => {
                            const newM = [...modules];
                            newM[i].enabled = !newM[i].enabled;
                            setModules(newM);
                          }}
                          className={`relative w-10 h-5 rounded-full transition-all ${m.enabled ? 'bg-[#CCFF00]' : 'bg-gray-700'}`}
                        >
                          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-black transition-all ${m.enabled ? 'left-[22px]' : 'left-0.5'}`}></div>
                        </button>
                      </div>
                    ))}
                    <button className="w-full p-3 rounded-xl border border-dashed border-white/20 text-gray-400 hover:text-white hover:border-[#CCFF00]/50 text-xs font-bold flex items-center justify-center gap-1 transition-all">
                      <Plus className="w-3 h-3" /> 添加新模块
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* === 2. 渠道模式 (Agent) === */}
            {activeTab === 'agent' && (
              <div className="space-y-6">
                <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-2xl rounded-full"></div>
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <PlayCircle className="w-4 h-4 text-purple-400" />
                    利润沙盘推演
                  </h3>
                  <div className="flex items-center gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
                    <span className="text-xs text-gray-400">模拟客单价(¥)</span>
                    <input 
                      type="number" 
                      value={simulatePrice} 
                      onChange={(e) => setSimulatePrice(Number(e.target.value))}
                      className="flex-1 bg-transparent text-right text-purple-400 font-mono font-bold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">全局分润拓扑 (自上而下)</h3>
                  <div className="space-y-3">
                    {agentLevels.map((level, index) => (
                      <div key={level.id} className="p-4 bg-white/5 border border-white/10 rounded-xl relative overflow-hidden group hover:border-purple-500/30 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded bg-purple-500/20 text-purple-400 flex items-center justify-center text-[10px] font-bold border border-purple-500/30">
                              L{index}
                            </div>
                            <span className="font-bold text-sm">{level.name}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-gray-500">推演预计赚取</div>
                            <div className="text-sm font-mono font-bold text-[#CCFF00]">
                              ¥{((simulatePrice * level.commission) / 100).toFixed(2)}
                            </div>
                          </div>
                        </div>

                        {level.type !== 'platform' && (
                          <div className="space-y-2 mt-3 pt-3 border-t border-white/5">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-gray-400">抽佣比例</span>
                              <span className="text-xs font-bold text-purple-400">{level.commission}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={level.commission} readOnly className="w-full accent-purple-500 h-1 bg-white/10 rounded-full appearance-none" />
                            
                            <div className="mt-2 bg-black/40 p-2 rounded-lg text-[10px] text-gray-400 border border-white/5 flex items-start gap-1.5">
                              <Sparkles className="w-3 h-3 text-purple-500 shrink-0 mt-0.5" />
                              <span>AI 晋升条件解析: {level.condition}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* === 3. 操盘SOP (SOP) === */}
            {activeTab === 'sop' && (
              <div className="space-y-6">
                <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-2xl rounded-full"></div>
                  <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-blue-400" />
                    自动化执行引擎
                  </h3>
                  <p className="text-[10px] text-gray-400">通过AI配置生命周期任务，实现渠道商及用户的自动促活与转化。</p>
                </div>

                <div className="relative pl-6">
                  {/* Timeline Line */}
                  <div className="absolute left-[11px] top-2 bottom-0 w-[2px] bg-gradient-to-b from-blue-500/50 to-transparent"></div>

                  <div className="space-y-6">
                    {sopTasks.map((task) => (
                      <div key={task.id} className="relative">
                        {/* Timeline Dot */}
                        <div className="absolute -left-[30px] top-3 w-3 h-3 rounded-full bg-blue-500 border-[3px] border-[#050505] shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                        
                        <div className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-blue-500/30 transition-all">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                D{task.day} / {task.time}
                              </span>
                              <h4 className="font-bold text-sm text-white">{task.title}</h4>
                            </div>
                            <Settings className="w-4 h-4 text-gray-600" />
                          </div>
                          
                          <p className="text-xs text-gray-400 leading-relaxed mb-3">
                            {task.content}
                          </p>
                          
                          <div className="flex items-center justify-between border-t border-white/5 pt-3">
                            <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                              <TrendingUp className="w-3 h-3 text-blue-400" />
                              受众: {task.target}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                              {task.type === 'material' ? <ImageIcon className="w-3 h-3"/> : 
                               task.type === 'message' ? <MessageSquare className="w-3 h-3"/> :
                               task.type === 'commission' ? <DollarSign className="w-3 h-3"/> : <Bell className="w-3 h-3"/>}
                              {task.type === 'material' ? '素材下发' : 
                               task.type === 'message' ? '话术推送' :
                               task.type === 'commission' ? '佣金策略' : '系统通知'}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <div className="relative pt-2">
                      <div className="absolute -left-[29px] top-5 w-2.5 h-2.5 rounded-full bg-gray-700 border-[2px] border-[#050505]"></div>
                      <button className="w-full p-3 rounded-xl border border-dashed border-white/20 text-gray-400 hover:text-blue-400 hover:border-blue-500/50 text-xs font-bold flex items-center justify-center gap-1 transition-all">
                        <Plus className="w-3 h-3" /> 添加自动化节点
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* === 4. 全局向导 (Wizard) === */}
            {activeTab === 'wizard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-3 mb-2">
                  <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl">
                    <h4 className="text-[10px] font-bold text-orange-400 mb-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> 首年GMV预估
                    </h4>
                    <div className="text-xl font-black text-white font-mono">¥ 1250w</div>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                    <h4 className="text-[10px] font-bold text-gray-400 mb-1 flex items-center gap-1">
                      <Network className="w-3 h-3" /> 裂变层级安全
                    </h4>
                    <div className="text-xl font-black text-green-400 font-mono">100%</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">系统初始化进度</h3>
                  {[
                    { step: 1, title: '底层商业架构', desc: '已构建 S2B2C 分布式节点' },
                    { step: 2, title: '渠道分润拓扑', desc: '已计算 4级 极差分润体系' },
                    { step: 3, title: '操盘SOP灵魂', desc: '已植入 12条 自动化动作' },
                    { step: 4, title: 'AI预演与发布', desc: '准备部署至现网环境' }
                  ].map((s) => (
                    <div
                      key={s.step}
                      onClick={() => setWizardStep(s.step)}
                      className={`flex items-center gap-4 p-3.5 rounded-xl transition-all ${
                        wizardStep >= s.step 
                          ? 'bg-white/5 border border-white/10' 
                          : 'opacity-40 grayscale'
                      }`}
                    >
                      <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold text-xs ${
                        wizardStep > s.step ? 'bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.4)]' : 
                        wizardStep === s.step ? 'border-2 border-orange-500 text-orange-400' : 'bg-gray-800 text-gray-400'
                      }`}>
                        {wizardStep > s.step ? <Check className="w-4 h-4" /> : s.step}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-bold text-sm ${wizardStep === s.step ? 'text-orange-400' : 'text-gray-200'}`}>{s.title}</h4>
                        <p className="text-[10px] text-gray-500 mt-0.5">{s.desc}</p>
                      </div>
                      {wizardStep === s.step && (
                        <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_#f97316]"></div>
                      )}
                    </div>
                  ))}
                </div>

                {/* AI Risk Report */}
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl mt-4">
                  <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    AI 风险评测已通过
                  </h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    系统未发现合规风险，佣金拨比（最高70%）在安全范围内，无穿透风险。时间轴SOP覆盖了用户生命周期的关键节点。
                  </p>
                </div>

                <button 
                  onClick={() => setActiveTab('miniapp')} 
                  className="w-full py-4 mt-6 rounded-2xl bg-gradient-to-r from-orange-500 to-[#CCFF00] text-black font-black text-sm shadow-[0_0_20px_rgba(204,255,0,0.3)] flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                >
                  <Rocket className="w-4 h-4" /> 部署并进入装修
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
