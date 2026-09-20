import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Network,
  Settings,
  Plus,
  ArrowRight,
  TrendingUp,
  Percent,
  Box,
  Layers,
  Sparkles,
  Save,
  PlayCircle,
  Eye,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Zap,
  DollarSign
} from "lucide-react";

interface AgentLevel {
  id: string;
  name: string;
  commission: number;
  condition: string;
  type: "platform" | "agent" | "consumer";
}

export function AgentModelConfigCenter() {
  const [levels, setLevels] = useState<AgentLevel[]>([
    { id: "1", name: "品牌/平台方", commission: 30, condition: "成本价与零售价差额分配基数", type: "platform" },
    { id: "2", name: "联席总裁", commission: 40, condition: "直推10个合伙人，团队业绩100万", type: "agent" },
    { id: "3", name: "合伙人", commission: 20, condition: "直推5个VIP，团队业绩10万", type: "agent" },
    { id: "4", name: "VIP会员", commission: 10, condition: "购买399元大礼包", type: "agent" },
    { id: "5", name: "普通消费者", commission: 0, condition: "注册即送", type: "consumer" },
  ]);

  const [activeLevelId, setActiveLevelId] = useState<string>("2");
  
  // Simulation States
  const [simulatePrice, setSimulatePrice] = useState<number>(299);
  const [simulateCost, setSimulateCost] = useState<number>(99);
  const [showSimulation, setShowSimulation] = useState<boolean>(true);

  const profitPool = simulatePrice - simulateCost;

  const handleCommissionChange = (id: string, newCommission: number) => {
    // 简单的连动逻辑：保证总和不超100
    setLevels(levels.map(l => l.id === id ? { ...l, commission: newCommission } : l));
  };

  const totalCommission = levels.filter(l => l.type === "agent").reduce((acc, curr) => acc + curr.commission, 0);
  const platformProfit = 100 - totalCommission;

  return (
    <div className="h-full flex flex-col bg-[#050505] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#CCFF00] rounded-full blur-[150px] opacity-[0.05] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-purple-600 rounded-full blur-[150px] opacity-[0.05] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between px-8 py-5 border-b border-white/10 bg-black/40 backdrop-blur-md relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#CCFF00]/20 to-transparent border border-[#CCFF00]/30 flex items-center justify-center shadow-[0_0_15px_rgba(204,255,0,0.15)] relative overflow-hidden">
            <Network className="w-6 h-6 text-[#CCFF00] relative z-10" />
            <div className="absolute inset-0 bg-[#CCFF00] opacity-20 blur-md animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 flex items-center gap-3">
              全局渠道商与分润配置中心
              <span className="px-2.5 py-0.5 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[#CCFF00] text-xs font-mono font-medium tracking-wider uppercase">
                Blueprint Engine
              </span>
            </h1>
            <p className="text-sm text-gray-500 mt-1">设置层级、分润比例并使用AI沙盘推演利润模型</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mr-4 px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-sm">
            <span className="text-gray-400">利润拨比检测:</span>
            {totalCommission > 100 ? (
              <span className="text-red-500 font-bold flex items-center gap-1"><AlertTriangle className="w-4 h-4"/> 超出100% ({totalCommission}%)</span>
            ) : (
              <span className="text-[#CCFF00] font-bold flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/> 正常 ({totalCommission}%)</span>
            )}
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-all flex items-center gap-2 border border-white/10">
            <Save className="w-4 h-4" />
            保存草稿
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-[#CCFF00] hover:bg-[#b3ff00] text-black font-bold text-sm shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] transition-all flex items-center gap-2">
            <PlayCircle className="w-4 h-4" />
            发布至现网
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        
        {/* Left: Node Graph Canvas */}
        <div className="flex-1 overflow-auto relative custom-scrollbar flex flex-col items-center py-12">
          
          <div className="w-full max-w-4xl flex flex-col gap-6 relative">
            {/* Draw connecting lines behind nodes */}
            <div className="absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-[#CCFF00]/40 via-[#CCFF00]/10 to-transparent -z-10 rounded-full"></div>
            
            {levels.map((level, index) => (
              <div key={level.id} className="w-full flex justify-center group relative z-10">
                {/* Visual connecting arrow indicator */}
                {index > 0 && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[#CCFF00]/40 group-hover:text-[#CCFF00] transition-colors z-20 bg-[#050505] p-1">
                    <ArrowRight className="w-5 h-5 rotate-90" />
                  </div>
                )}
                
                <div 
                  onClick={() => setActiveLevelId(level.id)}
                  className={`w-2/3 backdrop-blur-xl rounded-2xl p-5 border-2 transition-all cursor-pointer relative overflow-hidden ${
                    activeLevelId === level.id 
                      ? 'bg-gradient-to-r from-[#CCFF00]/10 to-[#CCFF00]/5 border-[#CCFF00] shadow-[0_0_30px_rgba(204,255,0,0.15)] scale-[1.02] z-20' 
                      : 'bg-[#111] border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg ${
                        level.type === 'platform' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50' : 
                        level.type === 'consumer' ? 'bg-gray-800 text-gray-400 border border-gray-700' :
                        'bg-[#CCFF00]/20 text-[#CCFF00] border border-[#CCFF00]/50 shadow-[0_0_10px_rgba(204,255,0,0.2)]'
                      }`}>
                        {level.type === 'platform' ? <Box className="w-6 h-6" /> : 
                         level.type === 'consumer' ? <Eye className="w-6 h-6" /> : 
                         <Layers className="w-6 h-6" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-white">{level.name}</h3>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-gray-400 border border-white/10">
                            {level.type === 'platform' ? '利润池起点' : level.type === 'consumer' ? '终端裂变点' : `LV.${index}`}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-orange-400" />
                          晋升条件: {level.condition}
                        </p>
                      </div>
                    </div>

                    {level.type !== 'consumer' && (
                      <div className="text-right">
                        <div className="text-sm text-gray-400 mb-1">
                          {level.type === 'platform' ? '平台截留' : '分润比例'}
                        </div>
                        <div className={`text-3xl font-black font-mono tracking-tighter ${
                          level.type === 'platform' ? 'text-white' : 'text-[#CCFF00] drop-shadow-[0_0_10px_rgba(204,255,0,0.5)]'
                        }`}>
                          {level.type === 'platform' ? platformProfit : level.commission}%
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {activeLevelId === level.id && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#CCFF00]/10 blur-2xl rounded-full"></div>
                  )}
                </div>
              </div>
            ))}

            <div className="flex justify-center mt-4 relative z-10">
              <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#111] hover:bg-white/10 border border-dashed border-white/30 text-gray-400 hover:text-white transition-all font-medium border-[1.5px]">
                <Plus className="w-5 h-5" />
                新增渠道层级
              </button>
            </div>
          </div>
        </div>

        {/* Right: Config & AI Simulator Panel */}
        <div className="w-[450px] bg-black/60 border-l border-white/10 backdrop-blur-xl flex flex-col relative z-20 flex-shrink-0">
          
          {/* Active Node Config */}
          <div className="p-6 border-b border-white/10 flex-1 overflow-y-auto custom-scrollbar">
            <div className="flex items-center gap-2 mb-6">
              <Settings className="w-5 h-5 text-[#CCFF00]" />
              <h2 className="text-lg font-bold text-white">节点属性设置</h2>
            </div>

            {levels.filter(l => l.id === activeLevelId).map(activeLevel => (
              <div key={activeLevel.id} className="space-y-6">
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">身份名称</label>
                  <input 
                    type="text" 
                    value={activeLevel.name}
                    onChange={(e) => setLevels(levels.map(l => l.id === activeLevel.id ? {...l, name: e.target.value} : l))}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#CCFF00]/50 focus:ring-1 focus:ring-[#CCFF00]/50 transition-all font-medium"
                  />
                </div>

                {activeLevel.type === 'agent' && (
                  <>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-400">极差分润比例 (%)</label>
                        <span className="text-[#CCFF00] font-mono font-bold text-lg">{activeLevel.commission}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={activeLevel.commission}
                        onChange={(e) => handleCommissionChange(activeLevel.id, parseInt(e.target.value))}
                        className="w-full accent-[#CCFF00] h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #CCFF00 0%, #CCFF00 ${activeLevel.commission}%, rgba(255,255,255,0.1) ${activeLevel.commission}%, rgba(255,255,255,0.1) 100%)`
                        }}
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        注：极差模式下，当前层级实际获得佣金需扣除已发放给下级的佣金。
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">晋升条件配置 (AI解析)</label>
                      <textarea 
                        value={activeLevel.condition}
                        onChange={(e) => setLevels(levels.map(l => l.id === activeLevel.id ? {...l, condition: e.target.value} : l))}
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#CCFF00]/50 focus:ring-1 focus:ring-[#CCFF00]/50 transition-all h-24 resize-none text-sm"
                      />
                      <button className="w-full py-2.5 rounded-lg bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/20 hover:bg-[#CCFF00]/20 transition-all text-sm font-medium flex items-center justify-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        AI 智能生成晋升矩阵
                      </button>
                    </div>
                  </>
                )}
                
                {activeLevel.type === 'platform' && (
                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200 text-sm leading-relaxed">
                    这是生态利润的源头。系统将根据商品售价减去成本价，得出的利润池（100%基数）向下进行分拨。您剩余的截留比例为 <span className="font-bold text-white text-lg">{platformProfit}%</span>。
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* AI Simulation Area (Bottom Right) */}
          <div className="h-[380px] bg-gradient-to-t from-[#0A0A0A] to-[#111] border-t border-[#CCFF00]/20 p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent"></div>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#CCFF00]" />
                <h3 className="font-bold text-white">AI 沙盘推演</h3>
              </div>
              <div className="px-2 py-1 bg-[#CCFF00]/10 text-[#CCFF00] text-xs font-mono rounded border border-[#CCFF00]/20">
                实时演算
              </div>
            </div>

            <div className="flex gap-4 mb-4">
              <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-3">
                <div className="text-xs text-gray-500 mb-1">模拟售价 (¥)</div>
                <input 
                  type="number" 
                  value={simulatePrice}
                  onChange={(e) => setSimulatePrice(Number(e.target.value))}
                  className="w-full bg-transparent text-xl font-bold text-white focus:outline-none"
                />
              </div>
              <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-3">
                <div className="text-xs text-gray-500 mb-1">模拟成本 (¥)</div>
                <input 
                  type="number" 
                  value={simulateCost}
                  onChange={(e) => setSimulateCost(Number(e.target.value))}
                  className="w-full bg-transparent text-xl font-bold text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-between items-end mb-2 px-1">
              <div className="text-sm text-gray-400">总利润池 (100%)</div>
              <div className="text-2xl font-black text-[#CCFF00] font-mono">¥ {profitPool > 0 ? profitPool.toFixed(2) : '0.00'}</div>
            </div>

            {/* Simulated Distribution Chart */}
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 mt-2 space-y-2">
              <div className="flex items-center justify-between text-xs mb-1 px-1">
                <span className="text-gray-500">角色分润推演 (极差模式)</span>
                <span className="text-gray-500">预估收益</span>
              </div>
              
              {/* Platform Share */}
              <div className="flex flex-col gap-1 w-full group">
                <div className="flex justify-between text-sm px-1">
                  <span className="text-purple-300 font-medium">{levels[0].name} (截留 {platformProfit}%)</span>
                  <span className="text-white font-mono font-bold">¥ {Math.max(0, (profitPool * platformProfit / 100)).toFixed(2)}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${platformProfit}%` }}
                    className="h-full bg-purple-500 rounded-full"
                  />
                </div>
              </div>

              {/* Agent Shares */}
              {levels.filter(l => l.type === 'agent').map(level => (
                <div key={`sim-${level.id}`} className="flex flex-col gap-1 w-full group mt-2">
                  <div className="flex justify-between text-sm px-1">
                    <span className="text-gray-300 group-hover:text-white transition-colors">{level.name} ({level.commission}%)</span>
                    <span className="text-[#CCFF00] font-mono font-bold">¥ {Math.max(0, (profitPool * level.commission / 100)).toFixed(2)}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${level.commission}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-[#CCFF00] rounded-full shadow-[0_0_10px_rgba(204,255,0,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
