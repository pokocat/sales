import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
  Check,
  X,
  Bot,
  User,
  Zap,
  Calculator,
  Target,
  Percent,
  DollarSign,
  Users,
  TrendingUp,
  ChevronRight,
  RefreshCw,
  Save,
  MessageSquare
} from 'lucide-react';

interface AIAssistantSchemeProps {
  levels: any[];
  profitMethods: any[];
  onSave: (config: any) => void;
}

type Message = {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  configuration?: any;
  preview?: any;
};

type ConversationStage = 
  | 'greeting'
  | 'understanding_business'
  | 'collecting_requirements'
  | 'recommending_solution'
  | 'configuring_details'
  | 'reviewing_preview'
  | 'finalizing';

export function AIAssistantScheme({ levels, profitMethods, onSave }: AIAssistantSchemeProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [stage, setStage] = useState<ConversationStage>('greeting');
  const [collectedData, setCollectedData] = useState<any>({
    businessType: null,
    levelCount: null,
    mainGoal: null,
    budget: null,
    preferences: []
  });
  const [recommendedConfig, setRecommendedConfig] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // 初始问候
    addAIMessage(
      '你好！我是AI配置助手 🤖\n\n我会通过几个简单的问题，帮你快速配置最适合的分润方案。\n\n请告诉我，你的业务类型是什么？',
      ['电商平台', '教育培训', '金融服务', '其他行业']
    );
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addAIMessage = (content: string, suggestions?: string[], configuration?: any, preview?: any) => {
    const message: Message = {
      id: Date.now().toString(),
      role: 'ai',
      content,
      timestamp: new Date(),
      suggestions,
      configuration,
      preview
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (content: string) => {
    const message: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const simulateAIThinking = (duration: number = 1000) => {
    setIsTyping(true);
    return new Promise(resolve => setTimeout(() => {
      setIsTyping(false);
      resolve(true);
    }, duration));
  };

  const handleSendMessage = async (message?: string) => {
    const text = message || inputValue.trim();
    if (!text) return;

    addUserMessage(text);
    setInputValue('');
    
    await simulateAIThinking();
    await processUserInput(text);
  };

  const processUserInput = async (input: string) => {
    switch (stage) {
      case 'greeting':
        // 收集业务类型
        setCollectedData(prev => ({ ...prev, businessType: input }));
        setStage('understanding_business');
        
        addAIMessage(
          `明白了，${input}行业！\n\n接下来，你计划设置几个等级的分销体系？`,
          ['2-3个等级', '4-6个等级', '7个以上', '不确定']
        );
        break;

      case 'understanding_business':
        // 收集等级数量
        setCollectedData(prev => ({ ...prev, levelCount: input }));
        setStage('collecting_requirements');
        
        addAIMessage(
          `好的！那么你配置分润方案的主要目标是什么？`,
          ['快速起盘', '增长裂变', '团队激励', '长期稳定']
        );
        break;

      case 'collecting_requirements':
        // 收集主要目标
        setCollectedData(prev => ({ ...prev, mainGoal: input }));
        setStage('recommending_solution');
        
        await simulateAIThinking(1500);
        
        // 生成推荐方案
        const recommendation = generateRecommendation({
          ...collectedData,
          mainGoal: input
        });
        
        setRecommendedConfig(recommendation);
        
        addAIMessage(
          `太棒了！基于你的需求，我为你推荐以下配置方案：\n\n📊 **${recommendation.name}**\n${recommendation.description}\n\n这个方案包含 ${recommendation.methods.length} 个分润方式，预计能实现你的"${input}"目标。`,
          ['查看详情', '修改方案', '直接应用'],
          recommendation
        );
        break;

      case 'recommending_solution':
        if (input === '查看详情' || input.includes('详情')) {
          addAIMessage(
            `这是详细的配置预览：`,
            ['确认应用', '调整参数', '重新推荐'],
            recommendedConfig,
            generatePreview(recommendedConfig)
          );
          setStage('reviewing_preview');
        } else if (input === '修改方案' || input.includes('修改')) {
          addAIMessage(
            `没问题！你想修改什么？`,
            ['更换分润方式', '调整比例', '重新开始']
          );
        } else if (input === '直接应用' || input.includes('应用')) {
          applyConfiguration(recommendedConfig);
        }
        break;

      case 'reviewing_preview':
        if (input === '确认应用' || input.includes('确认') || input.includes('应用')) {
          applyConfiguration(recommendedConfig);
        } else if (input === '调整参数' || input.includes('调整')) {
          setStage('configuring_details');
          addAIMessage(
            `好的，你想调整哪个方式的参数？`,
            recommendedConfig.methods.map((m: any) => {
              const method = profitMethods.find(pm => pm.id === m.method);
              return method ? method.name : '';
            }).filter(Boolean)
          );
        } else if (input === '重新推荐' || input.includes('重新')) {
          setStage('collecting_requirements');
          addAIMessage(
            `没问题！让我们重新选择目标。你最看重的是什么？`,
            ['快速起盘', '增长裂变', '团队激励', '长期稳定']
          );
        }
        break;

      case 'configuring_details':
        addAIMessage(
          `收到！我已经更新了参数。还需要其他调整吗？`,
          ['继续调整', '预览效果', '完成配置']
        );
        break;

      default:
        addAIMessage(
          `我不太明白你的意思，能换个说法吗？`,
          ['重新开始', '查看帮助']
        );
    }
  };

  const generateRecommendation = (data: any) => {
    // 根据用户输入智能推荐配置
    const goalMap: any = {
      '快速起盘': {
        name: '快速起盘方案',
        description: '简单直接的固定分润，让新人快速理解和上手',
        methods: [
          { method: 'fixed_rate', config: { rate: 10 } },
          { method: 'direct_reward', config: { amount: 50 } }
        ]
      },
      '增长裂变': {
        name: '增长裂变方案',
        description: '激励推荐和团队扩张，实现指数级增长',
        methods: [
          { method: 'ladder_rate', config: { tiers: [{ min: 0, max: 10000, rate: 8 }, { min: 10000, max: 50000, rate: 12 }] } },
          { method: 'fission_bonus', config: { rate: 5 } },
          { method: 'peer_reward', config: { rate: 3 } }
        ]
      },
      '团队激励': {
        name: '团队激励方案',
        description: '强化团队协作，提升整体业绩',
        methods: [
          { method: 'team_performance', config: { threshold: 50000, rate: 8 } },
          { method: 'generation_commission', config: { generations: 3, rates: [10, 5, 3] } }
        ]
      },
      '长期稳定': {
        name: '长期稳定方案',
        description: '平衡各方利益，确保体系可持续发展',
        methods: [
          { method: 'tier_difference', config: { upperRate: 60, lowerRate: 70 } },
          { method: 'equity_dividend', config: { rate: 2 } }
        ]
      }
    };

    return goalMap[data.mainGoal] || goalMap['快速起盘'];
  };

  const generatePreview = (config: any) => {
    // 生成配置预览数据
    return {
      estimatedRevenue: 1200,
      breakdown: config.methods.map((m: any) => {
        const method = profitMethods.find(pm => pm.id === m.method);
        return {
          name: method?.name || '',
          amount: Math.floor(Math.random() * 500) + 100
        };
      }),
      applicableLevels: levels.length
    };
  };

  const applyConfiguration = (config: any) => {
    setStage('finalizing');
    
    addAIMessage(
      `✅ 配置已应用！\n\n我已经将"${config.name}"应用到所有 ${levels.length} 个身份。\n\n你可以随时在其他模式中查看和调整细节。祝你生意兴隆！🎉`,
      ['查看配置', '继续优化', '重新配置']
    );

    // 转换并保存配置
    const finalConfig = levels.map(level => ({
      levelId: level.id,
      profitMethods: config.methods
    }));
    
    setTimeout(() => {
      onSave(finalConfig);
    }, 500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const handleRestart = () => {
    setMessages([]);
    setStage('greeting');
    setCollectedData({
      businessType: null,
      levelCount: null,
      mainGoal: null,
      budget: null,
      preferences: []
    });
    setRecommendedConfig(null);
    
    addAIMessage(
      '让我们重新开始吧！\n\n请告诉我，你的业务类型是什么？',
      ['电商平台', '教育培训', '金融服务', '其他行业']
    );
  };

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col bg-[#0a0a0a]">
      {/* 顶部状态栏 */}
      <div className="bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] border-b border-[#2a2a2a] px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center">
              <Bot className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="text-sm font-black text-white">AI 配置助手</div>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                <div className="w-2 h-2 rounded-full bg-[#00FF00] animate-pulse" />
                <span>在线中</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleRestart}
            className="flex items-center gap-1.5 bg-[#2a2a2a] hover:bg-[#3a3a3a] text-gray-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
          >
            <RefreshCw className="w-3 h-3" />
            重新开始
          </button>
        </div>

        {/* 进度指示 */}
        <div className="mt-3 flex items-center gap-2">
          {['业务', '需求', '推荐', '配置'].map((step, index) => {
            const stageIndex = ['greeting', 'understanding_business', 'collecting_requirements', 'recommending_solution', 'reviewing_preview', 'configuring_details', 'finalizing'].indexOf(stage);
            const isActive = index <= Math.floor(stageIndex / 2);
            
            return (
              <div key={step} className="flex items-center gap-2">
                <div className={`text-[10px] font-bold transition-all ${
                  isActive ? 'text-[#CCFF00]' : 'text-gray-600'
                }`}>
                  {step}
                </div>
                {index < 3 && (
                  <ChevronRight className={`w-3 h-3 transition-all ${
                    isActive ? 'text-[#CCFF00]' : 'text-gray-600'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'ai' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-black" />
                </div>
              )}

              <div className={`max-w-[80%] ${message.role === 'user' ? 'order-first' : ''}`}>
                <div className={`rounded-2xl px-4 py-3 ${
                  message.role === 'ai'
                    ? 'bg-[#1a1a1a] border border-[#2a2a2a] text-white'
                    : 'bg-gradient-to-r from-[#CCFF00] to-[#99FF00] text-black'
                }`}>
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </div>

                  {/* 配置预览卡片 */}
                  {message.preview && (
                    <div className="mt-3 bg-[#0a0a0a] rounded-xl p-3 border border-[#2a2a2a]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-gray-400">预计收益</span>
                        <span className="text-lg font-black text-[#CCFF00]">
                          ¥{message.preview.estimatedRevenue}
                        </span>
                      </div>
                      <div className="space-y-1">
                        {message.preview.breakdown.map((item: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between text-[10px]">
                            <span className="text-gray-500">{item.name}</span>
                            <span className="font-bold text-gray-300">¥{item.amount}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 pt-2 border-t border-[#2a2a2a] text-[10px] text-gray-500">
                        将应用到 {message.preview.applicableLevels} 个身份
                      </div>
                    </div>
                  )}
                </div>

                {/* 快捷建议按钮 */}
                {message.suggestions && message.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {message.suggestions.map((suggestion, idx) => (
                      <motion.button
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#2a2a2a] hover:border-[#CCFF00] text-gray-300 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                      >
                        {suggestion}
                      </motion.button>
                    ))}
                  </div>
                )}

                <div className="text-[9px] text-gray-600 mt-1 px-1">
                  {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* AI正在输入 */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center">
              <Bot className="w-4 h-4 text-black" />
            </div>
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-4 py-3">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 输入框 */}
      <div className="border-t border-[#2a2a2a] bg-[#0a0a0a] p-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="输入你的回答或需求..."
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#CCFF00] transition-all"
            />
            <MessageSquare className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          </div>
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputValue.trim() || isTyping}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              inputValue.trim() && !isTyping
                ? 'bg-[#CCFF00] hover:bg-[#99FF00] text-black hover:scale-105'
                : 'bg-[#2a2a2a] text-gray-600 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        {/* 智能建议 */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
          <Lightbulb className="w-4 h-4 text-[#CCFF00] flex-shrink-0" />
          <div className="flex gap-2">
            {['给我推荐', '查看示例', '需要帮助'].map((tip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(tip)}
                className="bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#2a2a2a] text-gray-400 hover:text-white px-3 py-1 rounded-full text-[10px] font-bold transition-all whitespace-nowrap"
              >
                {tip}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
