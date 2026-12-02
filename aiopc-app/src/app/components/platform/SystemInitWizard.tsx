import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Rocket,
  Network,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Bot,
  Sparkles,
  Zap,
  Globe,
  Database
} from "lucide-react";

interface SystemInitWizardProps {
  onComplete: () => void;
}

export function SystemInitWizard({ onComplete }: SystemInitWizardProps) {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(((step - 1) / 3) * 100);
  }, [step]);

  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedSOP, setSelectedSOP] = useState<string | null>(null);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#CCFF00] opacity-[0.03] blur-[150px] pointer-events-none rounded-full"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
        <motion.div 
          className="h-full bg-gradient-to-r from-purple-500 via-[#CCFF00] to-[#CCFF00] shadow-[0_0_10px_#CCFF00]" 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="w-full max-w-5xl relative z-10 p-8 flex flex-col min-h-[600px]">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 rounded-2xl bg-[#CCFF00]/20 border border-[#CCFF00]/40 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(204,255,0,0.2)]"
          >
            <Bot className="w-8 h-8 text-[#CCFF00]" />
          </motion.div>
          <h1 className="text-3xl font-black text-white mb-3 tracking-wider">
            {step === 1 && "选择底层商业架构"}
            {step === 2 && "构建渠道分润拓扑"}
            {step === 3 && "注入操盘 SOP 灵魂"}
            {step === 4 && "AI 全局沙盘推演中..."}
          </h1>
          <p className="text-gray-400">
            {step === 1 && "决定系统的基因，B2B2C 或 S2B2C"}
            {step === 2 && "设定您的层级裂变与财富分配引擎"}
            {step === 3 && "让平台具备自动运转的营销节奏"}
            {step === 4 && "正在使用大模型预演第一年的收益结构"}
          </p>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col justify-center relative">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Model Selection */}
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="grid grid-cols-3 gap-6 w-full"
              >
                {[
                  { id: "s2b2c", title: "S2B2C 赋能模式", desc: "平台统一供货，赋能小B渠道商分销，掌控全盘供应链。", icon: Network, color: "text-[#CCFF00]", bg: "bg-[#CCFF00]/10", border: "border-[#CCFF00]" },
                  { id: "b2b2c", title: "B2B2C 平台模式", desc: "多商家入驻，平台抽佣，构建类似天猫/淘宝的超级生态。", icon: Globe, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500" },
                  { id: "direct", title: "DTC 纯直销模式", desc: "品牌直达消费者，无中间环节，适合超级品牌私域运营。", icon: Zap, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500" },
                ].map(model => (
                  <div 
                    key={model.id}
                    onClick={() => setSelectedModel(model.id)}
                    className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 relative overflow-hidden group ${
                      selectedModel === model.id ? `${model.border} ${model.bg} shadow-[0_0_30px_rgba(204,255,0,0.1)] scale-105` : 'border-white/10 bg-[#111] hover:border-white/30 hover:bg-white/5'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${model.bg} border border-white/10`}>
                      <model.icon className={`w-6 h-6 ${model.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{model.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{model.desc}</p>
                    
                    {selectedModel === model.id && (
                      <div className="absolute top-4 right-4 text-[#CCFF00]">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            )}

            {/* Step 2: Agent Architecture Preview */}
            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="w-full flex flex-col items-center"
              >
                <div className="w-full max-w-3xl bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(204,255,0,0.05),transparent_50%)]"></div>
                  
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">推荐渠道分润架构</h3>
                      <p className="text-sm text-gray-400">基于 {selectedModel === 's2b2c' ? 'S2B2C' : '商业'} 模式为您生成的最佳实践</p>
                    </div>
                    <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-white transition-all flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                      AI 重新生成
                    </button>
                  </div>

                  <div className="relative z-10 flex flex-col gap-4">
                     {/* Visual hierarchy */}
                     <div className="flex items-center gap-4 bg-purple-500/10 border border-purple-500/30 p-4 rounded-xl">
                        <Database className="w-6 h-6 text-purple-400" />
                        <div className="flex-1">
                           <h4 className="font-bold text-white">平台/品牌方</h4>
                           <p className="text-xs text-purple-300 mt-1">全局利润源泉 (利润池 100%)</p>
                        </div>
                        <div className="text-right">
                           <span className="text-sm text-gray-400 block">默认截留</span>
                           <span className="text-xl font-mono font-bold text-white">30%</span>
                        </div>
                     </div>
                     <div className="w-px h-6 bg-gradient-to-b from-purple-500/50 to-[#CCFF00]/50 ml-10"></div>
                     <div className="flex items-center gap-4 bg-[#CCFF00]/10 border border-[#CCFF00]/30 p-4 rounded-xl ml-8">
                        <Network className="w-6 h-6 text-[#CCFF00]" />
                        <div className="flex-1">
                           <h4 className="font-bold text-white">联席合伙人 (最高代)</h4>
                           <p className="text-xs text-[#CCFF00]/70 mt-1">团队业绩极差分润</p>
                        </div>
                        <div className="text-right">
                           <span className="text-sm text-gray-400 block">极差拨比</span>
                           <span className="text-xl font-mono font-bold text-[#CCFF00]">40%</span>
                        </div>
                     </div>
                     <div className="w-px h-6 bg-[#CCFF00]/30 ml-[72px]"></div>
                     <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl ml-16">
                        <Network className="w-6 h-6 text-gray-400" />
                        <div className="flex-1">
                           <h4 className="font-bold text-white">普通VIP渠道商</h4>
                           <p className="text-xs text-gray-500 mt-1">直推分享佣金</p>
                        </div>
                        <div className="text-right">
                           <span className="text-sm text-gray-400 block">直推拨比</span>
                           <span className="text-xl font-mono font-bold text-white">30%</span>
                        </div>
                     </div>
                  </div>

                  <p className="text-xs text-center text-gray-500 mt-8">进入系统后，您可以在「蓝图引擎」中进行任意节点拖拽与详细参数配置</p>
                </div>
              </motion.div>
            )}

            {/* Step 3: SOP Rhythm Setup */}
            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="grid grid-cols-2 gap-6 w-full"
              >
                {[
                  { id: "sop1", title: "🌟 新品上市连爆模型", desc: "7天预热+3天引爆+14天长尾。适合新SKU上架时的全网动员打法。", tasks: "包含 12 个自动化任务节点" },
                  { id: "sop2", title: "💰 渠道商冲刺升级模型", desc: "每月最后5天启动，通过AI定点推送业绩差距与升降级预警，逼单成交。", tasks: "包含 5 个自动化任务节点" },
                  { id: "sop3", title: "🎉 大促节日拉新模型", desc: "双11/618专属，侧重于素材裂变、红包雨发放与佣金临时翻倍。", tasks: "包含 24 个自动化任务节点" },
                  { id: "sop4", title: "自定义空白画板", desc: "从零开始自由绘制你的操盘时间轴。", tasks: "自由配置" },
                ].map((sop, idx) => (
                  <div 
                    key={sop.id}
                    onClick={() => setSelectedSOP(sop.id)}
                    className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 relative overflow-hidden ${
                      selectedSOP === sop.id ? 'border-[#CCFF00] bg-[#CCFF00]/5 shadow-[0_0_30px_rgba(204,255,0,0.1)]' : 'border-white/10 bg-[#111] hover:border-white/30'
                    }`}
                  >
                    <h3 className="text-xl font-bold text-white mb-2">{sop.title}</h3>
                    <p className="text-sm text-gray-400 mb-4 h-10">{sop.desc}</p>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                      <CalendarDays className="w-3.5 h-3.5 text-[#CCFF00]" />
                      {sop.tasks}
                    </div>

                    {selectedSOP === sop.id && (
                      <div className="absolute top-4 right-4 text-[#CCFF00]">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            )}

            {/* Step 4: AI Simulation Loading */}
            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full flex flex-col items-center justify-center py-12"
              >
                <div className="relative w-40 h-40 mb-10 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-[#CCFF00]/20 border-t-[#CCFF00] animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-4 border-blue-500/20 border-l-blue-500 animate-[spin_2s_linear_infinite_reverse]"></div>
                  <Bot className="w-12 h-12 text-white animate-pulse" />
                </div>
                
                <div className="text-center space-y-4 max-w-md">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">正在组装基础运行环境...</span>
                    <span className="text-[#CCFF00] font-mono">100%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">正在生成渠道商拓扑图...</span>
                    <span className="text-[#CCFF00] font-mono">100%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">正在写入SOP引擎流...</span>
                    <span className="text-[#CCFF00] font-mono animate-pulse">写入中...</span>
                  </div>
                </div>

                <motion.button 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.5 }}
                  onClick={onComplete}
                  className="mt-12 px-8 py-4 rounded-full bg-[#CCFF00] text-black font-black text-lg shadow-[0_0_30px_rgba(204,255,0,0.4)] hover:scale-105 transition-transform flex items-center gap-3"
                >
                  <Rocket className="w-6 h-6" />
                  进入系统驾驶舱
                </motion.button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        {step < 4 && (
          <div className="mt-12 flex items-center justify-between pt-6 border-t border-white/10">
            <button 
              onClick={step === 1 ? onComplete : handlePrev}
              className="px-6 py-3 rounded-xl border border-white/20 text-gray-400 hover:text-white hover:bg-white/5 transition-all font-medium flex items-center gap-2"
            >
              {step === 1 ? "跳过向导" : "上一步"}
            </button>
            
            <button 
              onClick={handleNext}
              disabled={(step === 1 && !selectedModel) || (step === 3 && !selectedSOP)}
              className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
                (step === 1 && !selectedModel) || (step === 3 && !selectedSOP)
                  ? 'bg-white/10 text-gray-500 cursor-not-allowed'
                  : 'bg-[#CCFF00] hover:bg-[#b3ff00] text-black shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:scale-105'
              }`}
            >
              {step === 3 ? "生成系统预演" : "下一步"}
              {step !== 3 && <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
