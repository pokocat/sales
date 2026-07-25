import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  Bot,
  User,
  Lightbulb,
  MessageSquare,
  RefreshCw,
  Save,
  Sparkles
} from 'lucide-react';

interface MiniProfitConfigAIProps {
  levels: any[];
  roleFilter: 'company' | 'agent';
  onBack: () => void;
  onUpdateLevels: (levels: any[]) => void;
}

type Message = {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  configuration?: any;
};

export function MiniProfitConfigAI({ levels, roleFilter, onBack, onUpdateLevels }: MiniProfitConfigAIProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [stage, setStage] = useState<string>('greeting');
  const [recommendedConfig, setRecommendedConfig] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 根据角色过滤身份列表
  const filteredLevels = levels.filter(level => level.roleCategory === roleFilter);

  useEffect(() => {
    addAIMessage(
      '你好！我是AI配置助手 🤖\n\n我会通过几个简单的问题，帮你快速配置最适合的分润方案。\n\n请告诉我，你的业务类型是什么？',
      ['电商平台', '教育培训', '金融服务', '其他行业']
    );
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addAIMessage = (content: string, suggestions?: string[], configuration?: any) => {
    const message: Message = {
      id: Date.now().toString(),
      role: 'ai',
      content,
      timestamp: new Date(),
      suggestions,
      configuration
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
        setStage('understanding_business');
        addAIMessage(
          `明白了，${input}行业！\n\n接下来，你计划设置几个等级的分销体系？`,
          ['2-3个等级', '4-6个等级', '7个以上', '不确定']
        );
        break;

      case 'understanding_business':
        setStage('recommending_solution');
        await simulateAIThinking(1500);
        
        const recommendation = {
          name: '快速起盘方案',
          description: '简单直接的固定分润，让新人快速理解和上手',
          methods: [
            { method: 'fixed_rate', config: { rate: 10 } },
            { method: 'direct_reward', config: { amount: 50 } }
          ]
        };
        
        setRecommendedConfig(recommendation);
        
        addAIMessage(
          `太棒了！基于你的需求，我为你推荐以下配置方案：\n\n📊 **${recommendation.name}**\n${recommendation.description}\n\n这个方案包含 ${recommendation.methods.length} 个分润方式。`,
          ['查看详情', '修改方案', '直接应用'],
          recommendation
        );
        break;

      case 'recommending_solution':
        if (input.includes('应用') || input.includes('确认')) {
          applyConfiguration(recommendedConfig);
        } else {
          addAIMessage(
            `好的，我们可以调整方案。你想修改什么？`,
            ['更换分润方式', '调整比例', '重新开始']
          );
        }
        break;

      default:
        addAIMessage(
          `我不太明白你的意思，能换个说法吗？`,
          ['重新开始', '查看帮助']
        );
    }
  };

  const applyConfiguration = (config: any) => {
    setStage('finalizing');
    
    addAIMessage(
      `✅ 配置已应用！\n\n我已经将"${config.name}"应用到所有 ${filteredLevels.length} 个身份。\n\n你可以随时调整细节。祝你生意兴隆！🎉`,
      ['查看配置', '继续优化']
    );

    setTimeout(() => {
      const updatedLevels = levels.map(level => ({
        ...level,
        profitMethods: config.methods
      }));
      onUpdateLevels(updatedLevels);
    }, 500);
  };

  const handleRestart = () => {
    setMessages([]);
    setStage('greeting');
    setRecommendedConfig(null);
    
    addAIMessage(
      '让我们重新开始吧！\n\n请告诉我，你的业务类型是什么？',
      ['电商平台', '教育培训', '金融服务', '其他行业']
    );
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* 顶部状态栏 */}
      <div className="bg-gradient-to-r from-black to-[#1a1a1a] border-b border-[#CCFF00]/20 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#CCFF00] to-[#99FF00] flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.4)]">
              <Bot className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="text-sm font-black text-white">AI 配置助手</div>
              <div className="flex items-center gap-1.5 text-[10px] text-[#CCFF00] uppercase tracking-wider">
                <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                <span>Online</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleRestart}
            className="flex items-center gap-1.5 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-[#CCFF00] hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all border border-[#CCFF00]/20"
          >
            <RefreshCw className="w-3 h-3" />
            重新开始
          </button>
        </div>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#0a0a0a] to-black">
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
                </div>

                {message.suggestions && message.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {message.suggestions.map((suggestion, idx) => (
                      <motion.button
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        onClick={() => handleSendMessage(suggestion)}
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
      <div className="border-t border-[#CCFF00]/20 bg-black p-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="输入你的回答或需求..."
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 pr-12 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#CCFF00] transition-all"
            />
            <MessageSquare className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          </div>
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputValue.trim() || isTyping}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              inputValue.trim() && !isTyping
                ? 'bg-[#CCFF00] hover:bg-[#99FF00] text-black hover:shadow-[0_0_20px_rgba(204,255,0,0.5)]'
                : 'bg-[#1a1a1a] text-gray-600 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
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
