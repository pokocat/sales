import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Search, 
  Sparkles, 
  Eye,
  Download,
  Star,
  TrendingUp
} from 'lucide-react';

interface TemplateMarketProps {
  templateType: 'mode' | 'design' | 'operation';
  onNext?: () => void;
  onBack?: () => void;
}

export function TemplateMarket({ templateType, onNext, onBack }: TemplateMarketProps) {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const modeTemplates = [
    {
      id: 'dealer-distribution',
      name: '经销商分销模式',
      description: '传统层级分销，适合快消品、电子产品等',
      icon: '🏪',
      features: ['多级渠道商', '区域保护', '价格体系', '返点政策'],
      aiRecommended: true,
      popularity: 95,
      users: 1250,
    },
    {
      id: 'social-commerce',
      name: '社交电商模式',
      description: '社群裂变分销，适合美妆、母婴等',
      icon: '👥',
      features: ['社群管理', '分销裂变', '内容营销', '会员体系'],
      aiRecommended: false,
      popularity: 88,
      users: 892,
    },
    {
      id: 'platform-unified',
      name: '平台统采统销',
      description: '平台集中采购，统一配送',
      icon: '📦',
      features: ['集中采购', '云仓管理', '统一配送', '价格优势'],
      aiRecommended: false,
      popularity: 76,
      users: 456,
    },
    {
      id: 'dropship-model',
      name: '一件代发模式',
      description: '无需囤货，厂家直发',
      icon: '🚚',
      features: ['零库存', '厂家直发', '自动发货', '实时库存'],
      aiRecommended: false,
      popularity: 82,
      users: 678,
    },
    {
      id: 'cps-alliance',
      name: 'CPS联盟模式',
      description: '推广分佣，效果付费',
      icon: '💰',
      features: ['推广链接', '佣金结算', '数据追踪', '多平台对接'],
      aiRecommended: false,
      popularity: 71,
      users: 234,
    },
    {
      id: 'saas-franchise',
      name: 'SAAS加盟模式',
      description: '出售系统，发展下级',
      icon: '⚡',
      features: ['系统销售', '层级分润', '独立运营', '数据打通'],
      aiRecommended: true,
      popularity: 90,
      users: 567,
    },
  ];

  const designTemplates = [
    {
      id: 'modern-minimal',
      name: '现代简约',
      description: '简洁大气，适合B2B企业',
      preview: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
      aiRecommended: true,
      popularity: 92,
      users: 1560,
    },
    {
      id: 'fashion-trend',
      name: '时尚潮流',
      description: '年轻活力，适合美妆服饰',
      preview: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
      aiRecommended: false,
      popularity: 85,
      users: 892,
    },
    {
      id: 'tech-future',
      name: '科技未来',
      description: '科技感强，适合电子产品',
      preview: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
      aiRecommended: false,
      popularity: 78,
      users: 645,
    },
    {
      id: 'warm-natural',
      name: '温馨自然',
      description: '亲和温暖，适合母婴食品',
      preview: 'https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=400',
      aiRecommended: false,
      popularity: 81,
      users: 734,
    },
  ];

  const operationTemplates = [
    {
      id: 'new-product-launch',
      name: '新品上市营销',
      description: '新品预热、发布、推广全流程',
      icon: '🚀',
      steps: ['预热造势', '首发优惠', '达人推荐', '用户裂变'],
      aiRecommended: true,
      effectiveness: '转化率提升45%',
    },
    {
      id: 'dealer-recruitment',
      name: '渠道招募计划',
      description: '快速招募优质渠道商',
      icon: '👨‍💼',
      steps: ['招募文案', '激励政策', '培训体系', '考核机制'],
      aiRecommended: false,
      effectiveness: '招募效率提升60%',
    },
    {
      id: 'festival-promotion',
      name: '节日促销活动',
      description: '节假日营销活动方案',
      icon: '🎉',
      steps: ['主题策划', '优惠设计', '传播推广', '转化跟进'],
      aiRecommended: false,
      effectiveness: '销售额提升80%',
    },
    {
      id: 'member-growth',
      name: '会员增长体系',
      description: '会员拉新、促活、留存',
      icon: '📈',
      steps: ['等级设计', '权益配置', '任务体系', '积分商城'],
      aiRecommended: true,
      effectiveness: '留存率提升35%',
    },
  ];

  const templates = templateType === 'mode' 
    ? modeTemplates 
    : templateType === 'design'
    ? designTemplates
    : operationTemplates;

  const getTitle = () => {
    switch (templateType) {
      case 'mode':
        return '选择业务模式';
      case 'design':
        return '选择装修模板';
      case 'operation':
        return '选择运营模板';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{getTitle()}</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              AI智能推荐，也可以手动选择适合您的模板
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="搜索模板..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 w-48"
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {templateType === 'mode' && modeTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                selectedTemplate === template.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {template.aiRecommended && (
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded">
                    AI推荐
                  </span>
                </div>
              )}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{template.icon}</span>
                <div>
                  <h4>{template.name}</h4>
                  <p className="text-xs text-gray-600">{template.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {template.features.map((feature, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-gray-600">
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-500" />
                  <span>{template.popularity}%</span>
                </div>
                <span>{template.users} 人使用</span>
              </div>
            </div>
          ))}

          {templateType === 'design' && designTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`rounded-lg border-2 cursor-pointer transition-all overflow-hidden ${
                selectedTemplate === template.id
                  ? 'border-blue-500 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {template.aiRecommended && (
                <div className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-1 bg-orange-500 text-white rounded text-xs">
                  <Sparkles className="w-3 h-3" />
                  AI推荐
                </div>
              )}
              <div className="relative aspect-video">
                <img
                  src={template.preview}
                  alt={template.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-50 transition-all flex items-center justify-center">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="opacity-0 hover:opacity-100 transition-opacity"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    预览
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <h4 className="mb-1">{template.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500" />
                    <span>{template.popularity}%</span>
                  </div>
                  <span>{template.users} 人使用</span>
                </div>
              </div>
            </div>
          ))}

          {templateType === 'operation' && operationTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                selectedTemplate === template.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {template.aiRecommended && (
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded">
                    AI推荐
                  </span>
                </div>
              )}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{template.icon}</span>
                <div>
                  <h4>{template.name}</h4>
                  <p className="text-xs text-gray-600">{template.description}</p>
                </div>
              </div>
              <div className="space-y-1 mb-4">
                {template.steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="w-3 h-3" />
                <span>{template.effectiveness}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          {onBack && (
            <Button variant="outline" onClick={onBack}>
              上一步
            </Button>
          )}
          {onNext && (
            <Button onClick={onNext} disabled={!selectedTemplate} className="ml-auto">
              下一步
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
