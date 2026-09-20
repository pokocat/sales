import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { ArrowLeft, Send, Sparkles } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface AIAssistantProps {
  onBack: () => void;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function AIAssistant({ onBack }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '您好！我是您的AI运营助手。我可以帮您解答关于经销商管理、产品运营、营销策略等问题。请问有什么可以帮您的吗？',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const quickQuestions = [
    '如何提升渠道商积极性？',
    '库存周转率低怎么办？',
    '如何制定有效的促销策略？',
    '新产品如何快速打开市场？',
    '如何提高复购率？',
    '渠道商培训应该讲什么？',
  ];

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    // 模拟AI回复
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const generateResponse = (question: string): string => {
    if (question.includes('渠道商') || question.includes('积极性')) {
      return `关于提升渠道商积极性，我有以下建议：

**1. 激励机制优化**
- 设置阶梯式返点：销售额越高，返点比例越高
- 月度/季度奖励：超额完成目标给予额外奖励
- 新品首发权：优秀渠道商优先获得新品经销权

**2. 培训支持**
- 定期组织产品知识培训
- 分享成功案例和销售技巧
- 提供营销素材和话术模板

**3. 区域保护**
- 严格的区域划分，避免价格冲突
- 保护渠道商的市场权益

**4. 情感维系**
- 定期拜访和沟通
- 节日问候和关怀
- 组织渠道商交流活动

建议每季度评估一次渠道商满意度，及时调整策略。`;
    }

    if (question.includes('库存') || question.includes('周转')) {
      return `库存周转率低的解决方案：

**1. 促销清库**
- 针对滞销产品设计限时优惠活动
- 买赠活动：搭配滞销品和畅销品
- 渠道商激励：清库产品提高返点

**2. 数据分析**
- 分析哪些产品周转慢
- 找出原因：定价、功能、市场需求等
- 调整采购策略，减少慢周转产品库存

**3. 灵活调配**
- 区域间库存调拨，将库存转移到需求旺盛区域
- 考虑退换货政策，帮助渠道商减轻压力

**4. 预测优化**
- 使用AI销售预测，更准确地规划库存
- 建立安全库存预警机制

目标是将库存周转率提升到行业平均水平（通常为6-8次/年）。`;
    }

    return `感谢您的提问！这是一个很好的问题。

针对您的问题，我建议：

1. **分析现状**：先深入了解当前情况，收集相关数据
2. **制定策略**：基于数据分析，制定针对性的解决方案
3. **执行落地**：将策略分解为具体行动步骤
4. **监测优化**：定期评估效果，及时调整优化

如果您需要更具体的建议，可以提供更多细节信息，我会给出更有针对性的方案。

您还有其他问题吗？`;
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回
        </Button>
        <div>
          <h2>AI智能助手</h2>
          <p className="text-gray-600 mt-1">24小时在线的运营顾问</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              对话助手
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      {message.role === 'assistant' && (
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-4 h-4 text-blue-600" />
                          <span className="text-xs text-gray-600">AI助手</span>
                        </div>
                      )}
                      <p className="text-sm whitespace-pre-wrap">
                        {message.content}
                      </p>
                      <p
                        className={`text-xs mt-2 ${
                          message.role === 'user'
                            ? 'text-blue-100'
                            : 'text-gray-500'
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString('zh-CN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="flex gap-2">
              <Input
                placeholder="输入您的问题..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button onClick={handleSend}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>快捷提问</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-3"
                  onClick={() => handleQuickQuestion(question)}
                >
                  <span className="text-sm">{question}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI助手能力</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="text-blue-900 mb-2">运营策略咨询</h4>
              <p className="text-sm text-blue-700">
                提供渠道商管理、产品运营、市场拓展等方面的专业建议
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="text-purple-900 mb-2">问题诊断分析</h4>
              <p className="text-sm text-purple-700">
                帮助分析业务问题，找出根本原因，提供解决方案
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="text-green-900 mb-2">经验知识分享</h4>
              <p className="text-sm text-green-700">
                分享行业最佳实践、成功案例和实用技巧
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
