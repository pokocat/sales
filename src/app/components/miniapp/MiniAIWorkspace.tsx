import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Sparkles,
  Wand2,
  Image as ImageIcon,
  Video,
  FileText,
  TrendingUp,
  Target,
  Zap,
  Send,
  Mic,
  Paperclip,
  RefreshCw,
  Copy,
  Download,
  ThumbsUp,
  ThumbsDown,
  Clock,
  CheckCircle,
  Loader
} from 'lucide-react';

interface MiniAIWorkspaceProps {
  onBack: () => void;
}

export function MiniAIWorkspace({ onBack }: MiniAIWorkspaceProps) {
  const [activeFunction, setActiveFunction] = useState<'chat' | 'copywriter' | 'image' | 'video' | 'analysis'>('chat');
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // AI功能卡片
  const aiFunctions = [
    {
      id: 'chat' as const,
      name: 'AI助手',
      icon: Sparkles,
      gradient: 'from-purple-500 to-pink-500',
      desc: '智能问答'
    },
    {
      id: 'copywriter' as const,
      name: '文案生成',
      icon: FileText,
      gradient: 'from-blue-500 to-cyan-500',
      desc: '营销文案'
    },
    {
      id: 'image' as const,
      name: '图片处理',
      icon: ImageIcon,
      gradient: 'from-green-500 to-teal-500',
      desc: 'AI修图'
    },
    {
      id: 'video' as const,
      name: '视频制作',
      icon: Video,
      gradient: 'from-orange-500 to-red-500',
      desc: '自动剪辑'
    },
    {
      id: 'analysis' as const,
      name: '数据分析',
      icon: TrendingUp,
      gradient: 'from-indigo-500 to-purple-500',
      desc: '智能洞察'
    },
  ];

  // 聊天记录
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai' as const,
      content: '您好！我是AI助手，可以帮您解答问题、生成营销文案、分析数据等。有什么可以帮您的吗？',
      time: '10:30'
    }
  ]);

  // 快捷指令
  const quickCommands = [
    '帮我优化商品标题',
    '生成促销活动文案',
    '分析最近销售数据',
    '推荐热门商品',
  ];

  // 最近任务
  const recentTasks = [
    {
      id: 1,
      type: 'copywriter',
      title: '玻尿酸精华液营销文案',
      status: 'completed',
      time: '5分钟前',
      result: '深层补水，焕活肌肤...'
    },
    {
      id: 2,
      type: 'image',
      title: '商品主图优化',
      status: 'completed',
      time: '15分钟前',
      result: '已优化3张图片'
    },
    {
      id: 3,
      type: 'analysis',
      title: '本周销售数据分析',
      status: 'processing',
      time: '刚刚',
      result: '分析中...'
    },
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // 添加用户消息
    setMessages([...messages, {
      id: messages.length + 1,
      type: 'user' as const,
      content: inputText,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }]);

    setInputText('');
    setIsProcessing(true);

    // 模拟AI回复
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        type: 'ai' as const,
        content: '我已经理解您的需求。根据您的商品特点，我为您生成了以下优化建议...',
        time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsProcessing(false);
    }, 1500);
  };

  const renderChatView = () => (
    <div className="flex flex-col h-full">
      {/* 快捷指令 */}
      <div className="px-4 py-3 bg-white border-b border-gray-200">
        <div className="text-xs text-gray-500 mb-2">快捷指令</div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {quickCommands.map((cmd, index) => (
            <button
              key={index}
              onClick={() => setInputText(cmd)}
              className="flex-shrink-0 px-3 py-1.5 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-xs whitespace-nowrap hover:from-purple-200 hover:to-pink-200 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
              <div
                className={`rounded-2xl px-4 py-2 ${
                  msg.type === 'user'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                    : 'bg-white border border-gray-200 text-gray-900'
                }`}
              >
                {msg.type === 'ai' && (
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-3 h-3 text-purple-600" />
                    <span className="text-xs text-purple-600 font-medium">AI助手</span>
                  </div>
                )}
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <div className={`text-[10px] mt-1 ${msg.type === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                  {msg.time}
                </div>
              </div>
              {msg.type === 'ai' && (
                <div className="flex items-center gap-2 mt-2 ml-2">
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-red-600 transition-colors">
                    <ThumbsDown className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-green-600 transition-colors">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2">
                <Loader className="w-4 h-4 text-purple-600 animate-spin" />
                <span className="text-sm text-gray-600">AI正在思考...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 输入框 */}
      <div className="px-4 py-3 bg-white border-t border-gray-200">
        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <Paperclip className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="输入消息..."
            className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <Mic className="w-5 h-5" />
          </button>
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="p-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderTasksView = () => (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900">最近任务</h3>
        <button className="text-xs text-blue-600">查看全部</button>
      </div>
      {recentTasks.map((task) => {
        const getStatusConfig = () => {
          if (task.status === 'completed') {
            return { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' };
          }
          return { icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' };
        };
        const config = getStatusConfig();
        const StatusIcon = config.icon;

        return (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-3 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0`}>
                <StatusIcon className={`w-5 h-5 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 mb-1">{task.title}</h4>
                <p className="text-xs text-gray-600 mb-2">{task.result}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{task.time}</span>
                  {task.status === 'completed' && (
                    <button className="text-xs text-blue-600 hover:underline">查看结果</button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-white/20 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">AI工作台</h1>
          <div className="w-9" />
        </div>

        {/* 功能切换 */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mb-2">
          {aiFunctions.map((func) => {
            const Icon = func.icon;
            const isActive = activeFunction === func.id;
            return (
              <button
                key={func.id}
                onClick={() => setActiveFunction(func.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg transition-all ${
                  isActive
                    ? 'bg-white/20 backdrop-blur-sm'
                    : 'bg-white/10 hover:bg-white/15'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{func.name}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-hidden">
        {activeFunction === 'chat' && renderChatView()}
        {activeFunction !== 'chat' && renderTasksView()}
      </div>
    </div>
  );
}
