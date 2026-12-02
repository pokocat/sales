import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Settings,
  Users,
  Play,
  Calculator,
  DollarSign,
  Percent,
  Target,
  TrendingUp,
  Zap,
  Save,
  Eye,
  Download,
  Upload
} from 'lucide-react';

interface WizardSchemeProps {
  levels: any[];
  profitMethods: any[];
  onSave: (config: any) => void;
}

export function WizardScheme({ levels, profitMethods, onSave }: WizardSchemeProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    scene: null as string | null,
    template: null as any,
    selectedMethods: [] as any[],
    levelAssignments: {} as any,
    customizations: {} as any
  });

  const steps = [
    { id: 1, name: '选择场景', icon: Sparkles },
    { id: 2, name: '配置方式', icon: Settings },
    { id: 3, name: '分配身份', icon: Users }
  ];

  // 场景模板
  const sceneTemplates = [
    {
      id: 'quick',
      name: '快速起盘',
      icon: '🚀',
      description: '适合新手，简单直接',
      recommended: true,
      methods: ['fixed_rate', 'direct_reward'],
      params: {
        fixed_rate: { rate: 10 },
        direct_reward: { amount: 50 }
      },
      tag: '推荐',
      color: 'from-[#CCFF00] to-[#99FF00]'
    },
    {
      id: 'growth',
      name: '增长裂变',
      icon: '📈',
      description: '激励团队快速扩张',
      methods: ['ladder_rate', 'fission_bonus', 'peer_reward'],
      params: {
        ladder_rate: { tiers: [{ min: 0, max: 10000, rate: 8 }, { min: 10000, max: 50000, rate: 12 }] },
        fission_bonus: { rate: 5 },
        peer_reward: { rate: 3 }
      },
      tag: '热门',
      color: 'from-[#00FFCC] to-[#00CC99]'
    },
    {
      id: 'professional',
      name: '专业分销',
      icon: '💼',
      description: '多层级精细化运营',
      methods: ['tier_difference', 'generation_commission', 'team_performance'],
      params: {
        tier_difference: { upperRate: 60, lowerRate: 70 },
        generation_commission: { generations: 3, rates: [10, 5, 3] },
        team_performance: { threshold: 50000, rate: 8 }
      },
      tag: '高级',
      color: 'from-[#FF0066] to-[#CC0055]'
    },
    {
      id: 'custom',
      name: '自定义',
      icon: '🎨',
      description: '完全自由配置',
      methods: [],
      params: {},
      tag: '高级',
      color: 'from-gray-500 to-gray-700'
    }
  ];

  // 方式分类
  const methodCategories = [
    {
      id: 'basic',
      name: '基础分润',
      icon: '💰',
      methods: ['fixed_rate', 'tier_difference', 'ladder_rate']
    },
    {
      id: 'incentive',
      name: '激励分润',
      icon: '🎁',
      methods: ['direct_reward', 'peer_reward', 'fission_bonus']
    },
    {
      id: 'team',
      name: '团队分润',
      icon: '👥',
      methods: ['generation_commission', 'team_performance']
    },
    {
      id: 'dividend',
      name: '分红分润',
      icon: '💎',
      methods: ['global_dividend', 'regional_dividend', 'equity_dividend']
    }
  ];

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  const handleSceneSelect = (sceneId: string) => {
    const template = sceneTemplates.find(t => t.id === sceneId);
    setWizardData({
      ...wizardData,
      scene: sceneId,
      template: template,
      selectedMethods: sceneId !== 'custom' && template 
        ? template.methods.map(methodId => ({
            method: methodId,
            config: template.params[methodId] || {}
          }))
        : []
    });
  };

  const handleMethodToggle = (methodId: string) => {
    const exists = wizardData.selectedMethods.find(m => m.method === methodId);
    if (exists) {
      setWizardData({
        ...wizardData,
        selectedMethods: wizardData.selectedMethods.filter(m => m.method !== methodId)
      });
    } else {
      setWizardData({
        ...wizardData,
        selectedMethods: [...wizardData.selectedMethods, { method: methodId, config: {} }]
      });
    }
  };

  const handleMethodConfigUpdate = (methodId: string, key: string, value: any) => {
    setWizardData({
      ...wizardData,
      selectedMethods: wizardData.selectedMethods.map(m =>
        m.method === methodId
          ? { ...m, config: { ...m.config, [key]: value } }
          : m
      )
    });
  };

  const handleLevelAssign = (levelId: string, assigned: boolean) => {
    const newAssignments = { ...wizardData.levelAssignments };
    if (assigned) {
      newAssignments[levelId] = wizardData.selectedMethods;
    } else {
      delete newAssignments[levelId];
    }
    setWizardData({ ...wizardData, levelAssignments: newAssignments });
  };

  const handleBatchAssignAll = () => {
    const allAssignments: any = {};
    levels.forEach(level => {
      allAssignments[level.id] = wizardData.selectedMethods;
    });
    setWizardData({ ...wizardData, levelAssignments: allAssignments });
  };

  const handleComplete = () => {
    // 转换数据格式并保存
    const finalConfig = Object.entries(wizardData.levelAssignments).map(([levelId, methods]) => ({
      levelId,
      profitMethods: methods
    }));
    onSave(finalConfig);
  };

  const renderProgressBar = () => (
    <div className="flex items-center justify-between px-6 py-4 bg-[#0a0a0a] border-b border-[#1a1a1a]">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;
        
        return (
          <div key={step.id} className="flex items-center flex-1">
            <button
              onClick={() => goToStep(step.id)}
              className={`flex items-center gap-2 transition-all ${
                isActive || isCompleted ? 'opacity-100' : 'opacity-40'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                isCompleted
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : isActive
                  ? 'bg-[#1a1a1a] border-[#CCFF00] text-[#CCFF00]'
                  : 'bg-[#1a1a1a] border-[#2a2a2a] text-gray-600'
              }`}>
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>
              <span className={`text-xs font-black hidden sm:block ${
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

  // Step 1: 场景选择
  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-4 space-y-4"
    >
      <div className="text-center py-6">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-black" />
        </div>
        <h2 className="text-xl font-black text-white mb-2">选择配置场景</h2>
        <p className="text-sm text-gray-400">根据您的业务需求选择合适的配置方案</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {sceneTemplates.map((template) => {
          const isSelected = wizardData.scene === template.id;
          
          return (
            <motion.button
              key={template.id}
              onClick={() => handleSceneSelect(template.id)}
              whileTap={{ scale: 0.98 }}
              className={`relative overflow-hidden rounded-2xl border-2 transition-all text-left ${
                isSelected
                  ? 'border-[#CCFF00] bg-[#1a1a1a] shadow-lg shadow-[#CCFF00]/20'
                  : 'border-[#2a2a2a] bg-[#0a0a0a] hover:border-[#3a3a3a]'
              }`}
            >
              {/* 渐变背景 */}
              <div className={`absolute inset-0 bg-gradient-to-br ${template.color} opacity-5`} />
              
              {/* 标签 */}
              {template.tag && (
                <div className={`absolute top-3 right-3 text-[9px] font-black px-2 py-1 rounded-full ${
                  isSelected
                    ? 'bg-[#CCFF00] text-black'
                    : 'bg-[#2a2a2a] text-gray-500'
                }`}>
                  {template.tag}
                </div>
              )}
              
              <div className="relative p-4">
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{template.icon}</div>
                  <div className="flex-1">
                    <h3 className={`text-base font-black mb-1 ${
                      isSelected ? 'text-white' : 'text-gray-300'
                    }`}>
                      {template.name}
                    </h3>
                    <p className="text-xs text-gray-400 mb-3">{template.description}</p>
                    
                    {template.methods.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {template.methods.map((methodId) => {
                          const method = profitMethods.find(m => m.id === methodId);
                          return method ? (
                            <span
                              key={methodId}
                              className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${
                                isSelected
                                  ? 'bg-[#CCFF00]/20 text-[#CCFF00]'
                                  : 'bg-[#2a2a2a] text-gray-500'
                              }`}
                            >
                              <span>{method.icon}</span>
                              <span>{method.name}</span>
                            </span>
                          ) : null;
                        })}
                      </div>
                    )}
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
          onClick={() => goToStep(2)}
          disabled={!wizardData.scene}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black text-sm transition-all ${
            wizardData.scene
              ? 'bg-[#CCFF00] text-black hover:scale-[1.02] active:scale-[0.98]'
              : 'bg-[#2a2a2a] text-gray-600 cursor-not-allowed'
          }`}
        >
          <span>下一步</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  // Step 2: 配置分润方式
  const renderStep2 = () => {
    const selectedTemplate = wizardData.template;
    
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-4"
      >
        <div className="p-4 bg-[#0a0a0a] border-b border-[#1a1a1a] sticky top-[120px] z-40">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-white mb-1">配置分润方式</h2>
              <p className="text-xs text-gray-400">
                已选 {wizardData.selectedMethods.length} 个方式
              </p>
            </div>
            {wizardData.scene !== 'custom' && (
              <div className="text-[10px] font-bold text-[#CCFF00] bg-[#CCFF00]/10 px-3 py-1.5 rounded-full">
                基于模板：{selectedTemplate?.name}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* 分润模拟器 */}
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-2xl border border-[#2a2a2a] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Calculator className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-xs font-black text-white">收益模拟器</span>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-gray-400 mb-1 block">订单金额</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="number"
                    defaultValue={1000}
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg pl-10 pr-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#CCFF00]"
                    placeholder="1000"
                  />
                </div>
              </div>
              <div className="bg-[#0a0a0a] rounded-xl p-3 border border-[#2a2a2a]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-gray-400">预计收益</span>
                  <span className="text-xl font-black text-[#CCFF00]">¥120</span>
                </div>
                <div className="space-y-1">
                  {wizardData.selectedMethods.map((m, idx) => {
                    const method = profitMethods.find(pm => pm.id === m.method);
                    return method ? (
                      <div key={idx} className="flex items-center justify-between text-[10px]">
                        <span className="text-gray-500">{method.icon} {method.name}</span>
                        <span className="font-bold text-gray-300">¥80</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 分润方式列表 */}
          {wizardData.scene === 'custom' ? (
            // 自定义模式：显示所有可选方式
            <div className="space-y-3">
              {methodCategories.map((category) => (
                <div key={category.id}>
                  <div className="flex items-center gap-2 mb-2 px-1">
                    <span className="text-lg">{category.icon}</span>
                    <span className="text-xs font-black text-white">{category.name}</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {category.methods.map((methodId) => {
                      const method = profitMethods.find(m => m.id === methodId);
                      if (!method) return null;
                      
                      const isSelected = wizardData.selectedMethods.some(m => m.method === methodId);
                      
                      return (
                        <button
                          key={methodId}
                          onClick={() => handleMethodToggle(methodId)}
                          className={`text-left rounded-xl border-2 p-3 transition-all ${
                            isSelected
                              ? 'bg-[#1a1a1a] border-[#CCFF00]'
                              : 'bg-[#0a0a0a] border-[#2a2a2a] hover:border-[#3a3a3a]'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-2 flex-1">
                              <span className="text-xl">{method.icon}</span>
                              <div className="flex-1">
                                <div className="text-xs font-black text-white mb-0.5">
                                  {method.name}
                                </div>
                                <div className="text-[10px] text-gray-400">
                                  {method.description}
                                </div>
                              </div>
                            </div>
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                              isSelected
                                ? 'bg-[#CCFF00] border-[#CCFF00]'
                                : 'border-[#2a2a2a]'
                            }`}>
                              {isSelected && <Check className="w-3 h-3 text-black" />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // 模板模式：显示预设方式并允许配置参数
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-black text-white">方式列表</span>
                <span className="text-[10px] text-gray-400">
                  基于模板自动配置
                </span>
              </div>
              
              {wizardData.selectedMethods.map((selectedMethod, index) => {
                const method = profitMethods.find(m => m.id === selectedMethod.method);
                if (!method) return null;
                
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] rounded-2xl border border-[#2a2a2a] overflow-hidden"
                  >
                    {/* 方式头部 */}
                    <div className="p-4 border-b border-[#2a2a2a]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center text-xl">
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-black text-white mb-0.5">
                            {method.name}
                          </div>
                          <div className="text-[10px] text-gray-400">
                            {method.description}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 参数配置 */}
                    {method.configFields.length > 0 && (
                      <div className="p-4 space-y-3">
                        {method.configFields.map((field) => (
                          <div key={field.key}>
                            <label className="text-[10px] font-bold text-gray-400 mb-1.5 block">
                              {field.label}
                            </label>
                            <div className="relative">
                              {field.type === 'percentage' && (
                                <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                              )}
                              {field.type === 'number' && field.unit === '元' && (
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                              )}
                              <input
                                type={field.type === 'text' ? 'text' : 'number'}
                                value={selectedMethod.config?.[field.key] || ''}
                                onChange={(e) => handleMethodConfigUpdate(
                                  selectedMethod.method,
                                  field.key,
                                  field.type === 'text' ? e.target.value : Number(e.target.value)
                                )}
                                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg pl-10 pr-12 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#CCFF00]"
                                placeholder={field.placeholder}
                              />
                              {field.unit && (
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-medium">
                                  {field.unit}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-4 bg-[#0a0a0a] border-t border-[#1a1a1a] sticky bottom-0">
          <div className="flex gap-2">
            <button
              onClick={() => goToStep(1)}
              className="px-6 py-4 rounded-xl bg-[#1a1a1a] text-gray-300 font-black text-sm hover:bg-[#2a2a2a] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => goToStep(3)}
              disabled={wizardData.selectedMethods.length === 0}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black text-sm transition-all ${
                wizardData.selectedMethods.length > 0
                  ? 'bg-[#CCFF00] text-black hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-[#2a2a2a] text-gray-600 cursor-not-allowed'
              }`}
            >
              <span>下一步</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  // Step 3: 分配到身份
  const renderStep3 = () => {
    const assignedCount = Object.keys(wizardData.levelAssignments).length;
    
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-4"
      >
        <div className="p-4 bg-[#0a0a0a] border-b border-[#1a1a1a] sticky top-[120px] z-40">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-base font-black text-white mb-1">分配到身份</h2>
              <p className="text-xs text-gray-400">
                已配置 {assignedCount}/{levels.length} 个身份
              </p>
            </div>
            <button
              onClick={handleBatchAssignAll}
              className="text-[10px] font-black text-black bg-[#CCFF00] px-3 py-2 rounded-lg hover:scale-105 transition-all"
            >
              全部应用
            </button>
          </div>
          
          {/* 配置预览 */}
          <div className="bg-[#1a1a1a] rounded-xl p-3 border border-[#2a2a2a]">
            <div className="text-[10px] font-bold text-gray-400 mb-2">将应用以下配置</div>
            <div className="flex flex-wrap gap-1.5">
              {wizardData.selectedMethods.map((m, idx) => {
                const method = profitMethods.find(pm => pm.id === m.method);
                return method ? (
                  <span
                    key={idx}
                    className="flex items-center gap-1 text-[10px] font-bold bg-[#CCFF00]/20 text-[#CCFF00] px-2 py-1 rounded-full"
                  >
                    <span>{method.icon}</span>
                    <span>{method.name}</span>
                  </span>
                ) : null;
              })}
            </div>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {levels.map((level) => {
            const isAssigned = !!wizardData.levelAssignments[level.id];
            
            return (
              <motion.label
                key={level.id}
                whileTap={{ scale: 0.98 }}
                className={`block rounded-2xl border-2 p-4 cursor-pointer transition-all ${
                  isAssigned
                    ? 'bg-[#1a1a1a] border-[#CCFF00] shadow-lg shadow-[#CCFF00]/10'
                    : 'bg-[#0a0a0a] border-[#2a2a2a] hover:border-[#3a3a3a]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all ${
                    isAssigned
                      ? 'bg-gradient-to-br from-[#CCFF00] to-[#99FF00]'
                      : level.roleCategory === 'company'
                      ? 'bg-gradient-to-br from-orange-500 to-red-500'
                      : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                  }`}>
                    {isAssigned ? '✓' : level.roleCategory === 'company' ? '🏢' : '👤'}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-black text-white">{level.name}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        level.roleCategory === 'company'
                          ? 'bg-orange-500/20 text-orange-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {level.roleCategory === 'company' ? '公司' : '渠道商'}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-400">
                      {isAssigned ? `已配置 ${wizardData.selectedMethods.length} 个方式` : '点击应用配置'}
                    </div>
                  </div>
                  
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    isAssigned
                      ? 'bg-[#CCFF00] border-[#CCFF00]'
                      : 'border-[#2a2a2a]'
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

        <div className="p-4 bg-[#0a0a0a] border-t border-[#1a1a1a] sticky bottom-0">
          <div className="flex gap-2">
            <button
              onClick={() => goToStep(2)}
              className="px-6 py-4 rounded-xl bg-[#1a1a1a] text-gray-300 font-black text-sm hover:bg-[#2a2a2a] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleComplete}
              disabled={assignedCount === 0}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black text-sm transition-all ${
                assignedCount > 0
                  ? 'bg-[#CCFF00] text-black hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-[#2a2a2a] text-gray-600 cursor-not-allowed'
              }`}
            >
              <Save className="w-4 h-4" />
              <span>完成配置</span>
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {renderProgressBar()}
      <AnimatePresence mode="wait">
        {currentStep === 1 && <div key="step1">{renderStep1()}</div>}
        {currentStep === 2 && <div key="step2">{renderStep2()}</div>}
        {currentStep === 3 && <div key="step3">{renderStep3()}</div>}
      </AnimatePresence>
    </div>
  );
}
