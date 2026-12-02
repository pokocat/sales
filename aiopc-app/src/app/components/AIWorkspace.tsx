import { useState } from 'react';
import { AICopywriter } from './AICopywriter';
import { AIMaterialMaker } from './AIMaterialMaker';
import { AIInsights } from './AIInsights';
import { AIAssistant } from './AIAssistant';
import { Card, CardContent } from './ui/card';
import { 
  FileText, 
  Image, 
  TrendingUp, 
  MessageSquare,
  Sparkles,
  Zap,
  Target,
  Users
} from 'lucide-react';

type AIToolType = 'home' | 'copywriter' | 'material' | 'insights' | 'assistant';

export function AIWorkspace() {
  const [currentTool, setCurrentTool] = useState<AIToolType>('home');

  const aiTools = [
    {
      id: 'copywriter' as AIToolType,
      title: 'AI文案生成',
      description: '生成产品描述、种草文案、渠道招募话术',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600',
      features: ['产品文案', '种草内容', '招募话术', '营销邮件'],
    },
    {
      id: 'material' as AIToolType,
      title: 'AI素材制作',
      description: '一键生成营销海报、朋友圈素材、渠道商物料',
      icon: Image,
      color: 'bg-purple-100 text-purple-600',
      features: ['产品海报', '朋友圈配图', '招募海报', '促销素材'],
    },
    {
      id: 'insights' as AIToolType,
      title: 'AI数据洞察',
      description: '智能分析销售数据，提供运营优化建议',
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600',
      features: ['销售预测', '库存优化', '定价策略', '趋势分析'],
    },
    {
      id: 'assistant' as AIToolType,
      title: 'AI智能助手',
      description: '24小时在线AI顾问，解答运营问题',
      icon: MessageSquare,
      color: 'bg-orange-100 text-orange-600',
      features: ['智能问答', '策略建议', '经验分享', '问题诊断'],
    },
  ];

  const renderTool = () => {
    switch (currentTool) {
      case 'copywriter':
        return <AICopywriter onBack={() => setCurrentTool('home')} />;
      case 'material':
        return <AIMaterialMaker onBack={() => setCurrentTool('home')} />;
      case 'insights':
        return <AIInsights onBack={() => setCurrentTool('home')} />;
      case 'assistant':
        return <AIAssistant onBack={() => setCurrentTool('home')} />;
      default:
        return (
          <div className="space-y-6">
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI智能工作台
              </h2>
              <p className="text-gray-600 mt-2">
                利用AI技术提升产品运营效率，自动生成营销素材
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aiTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Card
                    key={tool.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setCurrentTool(tool.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`${tool.color} p-3 rounded-lg`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-2">{tool.title}</h3>
                          <p className="text-sm text-gray-600 mb-4">
                            {tool.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {tool.features.map((feature) => (
                              <span
                                key={feature}
                                className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Zap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-blue-900 mb-2">AI应用场景示例</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="bg-white p-4 rounded-lg">
                        <Target className="w-5 h-5 text-green-600 mb-2" />
                        <p className="text-sm">
                          <strong>产品上新：</strong>
                          快速生成产品卖点文案和推广海报
                        </p>
                      </div>
                      <div className="bg-white p-4 rounded-lg">
                        <Users className="w-5 h-5 text-purple-600 mb-2" />
                        <p className="text-sm">
                          <strong>招募渠道商：</strong>
                          批量制作渠道招募素材和话术模板
                        </p>
                      </div>
                      <div className="bg-white p-4 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-orange-600 mb-2" />
                        <p className="text-sm">
                          <strong>运营优化：</strong>
                          AI分析数据并给出库存和定价建议
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return <div>{renderTool()}</div>;
}
