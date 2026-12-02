import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Calculator,
  DollarSign,
  Percent,
  Users,
  Save,
  Settings,
  Zap,
  TrendingUp,
  Target,
  Rocket
} from 'lucide-react';

interface MiniProfitConfigWizardProps {
  levels: any[];
  roleFilter: 'company' | 'agent';
  onBack: () => void;
  onUpdateLevels: (levels: any[]) => void;
}

export function MiniProfitConfigWizard({ levels, roleFilter, onBack, onUpdateLevels }: MiniProfitConfigWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    scene: null as string | null,
    selectedMethods: [] as any[],
    levelAssignments: {} as any
  });

  // 根据角色过滤身份列表
  const filteredLevels = levels.filter(level => level.roleCategory === roleFilter);

  const steps = [
    { id: 1, name: '选择场景', icon: Target },
    { id: 2, name: '配置方式', icon: Settings },
    { id: 3, name: '分配身份', icon: Users }
  ];

  const sceneTemplates = [
    {
      id: 'quick',
      name: '快速起盘',
      icon: Rocket,
      description: '适合新手，简单直接的固定分润',
      tag: '推荐',
      color: 'from-[#CCFF00]/20 via-[#CCFF00]/10 to-transparent',
      methods: ['fixed_rate', 'direct_reward']
    },
    {
      id: 'growth',
      name: '增长裂变',
      icon: TrendingUp,
      description: '激励团队快速扩张，多层级奖励',
      tag: '热门',
      color: 'from-cyan-500/20 via-cyan-500/10 to-transparent',
      methods: ['ladder_rate', 'fission_bonus', 'peer_reward']
    },
    {
      id: 'professional',
      name: '专业分销',
      icon: Target,
      description: '多层级精细化运营，全方位激励',
      tag: '高级',
      color: 'from-purple-500/20 via-purple-500/10 to-transparent',
      methods: ['tier_difference', 'generation_commission', 'team_performance']
    }
  ];

  const handleSceneSelect = (sceneId: string) => {
    const template = sceneTemplates.find(t => t.id === sceneId);
    setWizardData({
      ...wizardData,
      scene: sceneId,
      selectedMethods: template ? template.methods.map(m => ({ method: m, config: {} })) : []
    });
  };

  const handleComplete = () => {
    const updatedLevels = levels.map(level => {
      const assignment = wizardData.levelAssignments[level.id];
      if (assignment) {
        return { ...level, profitMethods: wizardData.selectedMethods };
      }
      return level;
    });
    onUpdateLevels(updatedLevels);
    onBack();
  };

  const handleLevelAssign = (levelId: string, assigned: boolean) => {
    const newAssignments = { ...wizardData.levelAssignments };
    if (assigned) {
      newAssignments[levelId] = true;
    } else {
      delete newAssignments[levelId];
    }
    setWizardData({ ...wizardData, levelAssignments: newAssignments });
  };

  const renderProgressBar = () => (
    <div className="flex items-center justify-between px-6 py-4 bg-black border-b border-[#CCFF00]/20">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;
        
        return (
          <div key={step.id} className="flex items-center flex-1">
            <button
              onClick={() => setCurrentStep(step.id)}
              className={`flex items-center gap-2 transition-all ${
                isActive || isCompleted ? 'opacity-100' : 'opacity-40'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                isCompleted
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : isActive
                  ? 'bg-[#1a1a1a] border-[#CCFF00] text-[#CCFF00]'
                  : 'bg-[#0a0a0a] border-[#2a2a2a] text-gray-600'
              }`}>
                {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={`text-xs font-black ${
                isActive ? 'text-white' : isCompleted ? 'text-[#CCFF00]' : 'text-gray-600'
              }`}>
                {step.name}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 transition-all ${
                currentStep > step.id ? 'bg-[#CCFF00]' : 'bg-[#2a2a2a]'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4 space-y-4 overflow-y-auto h-full"
    >
      <div className="text-center py-6">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center shadow-[0_0_30px_rgba(204,255,0,0.4)]">
          <Sparkles className="w-8 h-8 text-black" />
        </div>
        <h2 className="text-xl font-black text-white mb-2">选择配置场景</h2>
        <p className="text-sm text-gray-400">根据您的业务需求选择合适的配置方案</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {sceneTemplates.map((template) => {
          const isSelected = wizardData.scene === template.id;
          const Icon = template.icon;
          
          return (
            <motion.button
              key={template.id}
              onClick={() => handleSceneSelect(template.id)}
              whileTap={{ scale: 0.98 }}
              className={`relative overflow-hidden rounded-2xl border transition-all text-left ${
                isSelected
                  ? 'border-[#CCFF00] bg-[#1a1a1a] shadow-[0_0_20px_rgba(204,255,0,0.3)]'
                  : 'border-[#2a2a2a] bg-[#0a0a0a] hover:border-[#3a3a3a]'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${template.color}`} />
              {template.tag && isSelected && (
                <div className="absolute top-3 right-3 text-[9px] font-black px-2 py-1 rounded bg-[#CCFF00] text-black uppercase tracking-wider">
                  {template.tag}
                </div>
              )}
              <div className="relative p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-[#CCFF00]' : 'bg-[#1a1a1a]'
                  } transition-colors`}>
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-black' : 'text-gray-600'}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-base font-black mb-1 ${
                      isSelected ? 'text-white' : 'text-gray-400'
                    }`}>
                      {template.name}
                    </h3>
                    <p className="text-xs text-gray-500">{template.description}</p>
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-[#CCFF00] flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 text-black" />
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex gap-2 pt-4">
        <button
          onClick={() => setCurrentStep(2)}
          disabled={!wizardData.scene}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black text-sm transition-all ${
            wizardData.scene
              ? 'bg-[#CCFF00] text-black hover:shadow-[0_0_20px_rgba(204,255,0,0.5)]'
              : 'bg-[#1a1a1a] text-gray-600 cursor-not-allowed'
          }`}
        >
          <span>下一步</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4 space-y-4 overflow-y-auto h-full"
    >
      <div className="bg-[#1a1a1a] rounded-2xl border border-[#CCFF00]/20 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Calculator className="w-4 h-4 text-[#CCFF00]" />
          <span className="text-xs font-black text-white">收益模拟器</span>
        </div>
        <div className="bg-[#0a0a0a] rounded-xl p-3 border border-[#2a2a2a]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-gray-400">预计收益</span>
            <span className="text-xl font-black text-[#CCFF00]">¥120</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setCurrentStep(1)}
          className="px-6 py-4 rounded-xl bg-[#1a1a1a] text-[#CCFF00] font-black text-sm hover:bg-[#2a2a2a] transition-colors border border-[#CCFF00]/20"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => setCurrentStep(3)}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black text-sm bg-[#CCFF00] text-black hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] transition-all"
        >
          <span>下一步</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  const renderStep3 = () => {
    const assignedCount = Object.keys(wizardData.levelAssignments).length;
    
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="p-4 space-y-4 overflow-y-auto h-full"
      >
        <div className="space-y-3">
          {filteredLevels.map((level) => {
            const isAssigned = !!wizardData.levelAssignments[level.id];
            
            return (
              <motion.label
                key={level.id}
                whileTap={{ scale: 0.98 }}
                className={`block rounded-2xl border p-4 cursor-pointer transition-all ${
                  isAssigned
                    ? 'bg-[#1a1a1a] border-[#CCFF00] shadow-[0_0_15px_rgba(204,255,0,0.2)]'
                    : 'bg-[#0a0a0a] border-[#2a2a2a] hover:border-[#3a3a3a]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                    level.roleCategory === 'company'
                      ? 'bg-gradient-to-br from-orange-500 to-red-500'
                      : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                  }`}>
                    {level.roleCategory === 'company' ? '🏢' : '👤'}
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-black text-white">{level.name}</span>
                    <div className="text-[10px] text-gray-500">
                      {isAssigned ? '已配置' : '点击应用配置'}
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    isAssigned ? 'bg-[#CCFF00] border-[#CCFF00]' : 'border-[#2a2a2a]'
                  }`}>
                    {isAssigned && <Check className="w-4 h-4 text-black" />}
                  </div>
                  <input
                    type="checkbox"
                    checked={isAssigned}
                    onChange={(e) => handleLevelAssign(level.id, e.target.checked)}
                    className="sr-only"
                  />
                </div>
              </motion.label>
            );
          })}
        </div>

        <div className="flex gap-2 pt-4">
          <button
            onClick={() => setCurrentStep(2)}
            className="px-6 py-4 rounded-xl bg-[#1a1a1a] text-[#CCFF00] font-black text-sm hover:bg-[#2a2a2a] transition-colors border border-[#CCFF00]/20"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleComplete}
            disabled={assignedCount === 0}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black text-sm transition-all ${
              assignedCount > 0
                ? 'bg-[#CCFF00] text-black hover:shadow-[0_0_20px_rgba(204,255,0,0.5)]'
                : 'bg-[#1a1a1a] text-gray-600 cursor-not-allowed'
            }`}
          >
            <Save className="w-4 h-4" />
            <span>完成配置</span>
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {renderProgressBar()}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </AnimatePresence>
      </div>
    </div>
  );
}
