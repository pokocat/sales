import { useState } from 'react';
import { X, Send, Sparkles, User, Bot } from 'lucide-react';

interface Application {
  id: string;
  applicantName: string;
  applicantCompany: string;
  systemType: string;
  productTypes: string[];
  status: string;
  aiScore?: number;
}

interface AIReviewAssistantProps {
  application: Application;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export function AIReviewAssistant({ application, onClose }: AIReviewAssistantProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `你好！我是AI审核助手。我已经分析了${application.applicantCompany}的申请资料，AI评分为${application.aiScore}分。我可以帮你解答以下问题：\n\n1. 为什么给出这个评分？\n2. 有哪些风险需要注意？\n3. 应该如何配置系统？\n4. 是否建议通过申请？\n\n请问有什么我可以帮助你的吗？`,
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  const quickQuestions = [
    '为什么给出这个评分？',
    '有哪些风险需要注意？',
    '建议的系统配置是什么？',
    '预计能产生多少GMV？',
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages([...messages, userMessage]);
    setInput('');

    // 模拟AI回复
    setTimeout(() => {
      const response = generateAIResponse(input);
      const aiMessage: Message = {
        role: 'assistant',
        content: response,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('评分') || lowerQuestion.includes('分数')) {
      return `根据我的综合分析，给出${application.aiScore}分的原因如下：\n\n✅ 加分项：\n• 企业资质齐全，营业执照、身份证等证件真实有效（+20分）\n• 团队规模适中（15人），具备基本运营能力（+15分）\n• 已有成熟渠道（微信、抖音、淘宝），月活8万+（+25分）\n• 业务规划清晰，目标GMV 500万/月合理（+20分）\n• 产品类型选择与企业背景高度匹配（+15分）\n\n⚠️ 减分项：\n• 资金证明文件尚未补充（-5分）\n\n综合评分：95分，属于优质申请，强烈建议通过。`;
    }

    if (lowerQuestion.includes('风险')) {
      return `经过风险评估，识别到以下几点需要注意：\n\n🔴 中等风险：\n• 资金证明待补充 - 建议在开通系统前要求补充完整\n• 跨区域运营经验不足 - 建议初期先聚焦华东市场\n\n🟡 低风险：\n• 团队规模相对较小 - 建议配置自动化运营工具\n\n✅ 风险控制建议：\n1. 设置月度GMV考核指标，未达标及时介入\n2. 初期可设置库存上限，避免囤货风险\n3. 配置数据实时监控，异常及时预警\n4. 建议签订对赌协议，保障平台利益\n\n总体风险可控，建议通过。`;
    }

    if (lowerQuestion.includes('配置') || lowerQuestion.includes('系统')) {
      return `基于该企业的特点，我建议的系统配置方案如下：\n\n🎯 系统类型：SAAS系统层\n\n📦 产品模式：\n• 主推：云仓囤货 + 一件代发组合模式\n• 云仓囤货：适合高频SKU，提升发货速度\n• 一件代发：扩大SKU覆盖，降低库存压力\n\n🎨 模板配置：\n• 装修模板：私域电商精品模板\n• 运营模板：社交裂变增长模板\n• 分润模板：三级分销模板\n\n⚙️ 功能配置：\n• 开通AI智能上货系统\n• 开通内容素材制作工具\n• 开通数据分析看板\n• 开通客户管理CRM\n\n💰 分润设置：\n• 一级代理：8%\n• 二级代理：3%\n• 三级代理：1%\n\n预计配置时间：15分钟`;
    }

    if (lowerQuestion.includes('gmv') || lowerQuestion.includes('业绩')) {
      return `基于AI模型预测和同类型商家数据分析：\n\n📊 GMV预测（首月）：\n• 保守估计：300-400万\n• 正常表现：500-600万\n• 优秀表现：700-900万\n\n📈 增长曲线预测：\n• 第1个月：500万（启动期）\n• 第2-3个月：700万（增长期）\n• 第4-6个月：1000万（稳定期）\n\n🎯 关键成功因素：\n• 私域流量转化（当前月活8万，预计转化率12%）\n• 复购率维持（当前45%，行业优秀水平）\n• SKU扩充速度（建议首月上线200个SKU）\n• 活动运营频次（建议每周2-3次）\n\n💡 建议：该商家基础扎实，达成目标GMV的概率很高（85%），值得重点扶持。`;
    }

    return `我理解你的问题。基于${application.applicantCompany}的申请情况，这是一个${application.aiScore! >= 90 ? '非常优质' : '合格'}的申请。\n\n主要优势：\n• 企业资质完整\n• 团队经验丰富\n• 业务规划清晰\n• 现有渠道成熟\n\n我建议通过该申请，并配置云仓囤货+一件代发的组合模式。\n\n你还有其他问题吗？我可以提供更详细的分析。`;
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col">
        {/* 头部 */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl">AI审核助手</h2>
              <p className="text-sm text-gray-600">智能分析 · 实时解答</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 消息区域 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {/* 头像 */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'assistant'
                    ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
                    : 'bg-gray-200'
                }`}
              >
                {message.role === 'assistant' ? (
                  <Bot className="w-5 h-5 text-white" />
                ) : (
                  <User className="w-5 h-5 text-gray-600" />
                )}
              </div>

              {/* 消息内容 */}
              <div className={`flex-1 ${message.role === 'user' ? 'flex flex-col items-end' : ''}`}>
                <div
                  className={`inline-block p-4 rounded-2xl max-w-[85%] ${
                    message.role === 'assistant'
                      ? 'bg-gray-100 text-gray-900'
                      : 'bg-indigo-600 text-white'
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                </div>
                <span className="text-xs text-gray-500 mt-1 px-2">{message.timestamp}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 快捷问题 */}
        {messages.length === 1 && (
          <div className="px-6 pb-4">
            <p className="text-sm text-gray-600 mb-3">快捷问题：</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 输入区域 */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="输入你的问题..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              发送
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
