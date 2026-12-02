import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ProductCenter } from './ProductCenter';
import { TemplateMarket } from './TemplateMarket';
import { AIFlowDesigner } from './AIFlowDesigner';
import { 
  Sparkles, 
  Store, 
  Palette, 
  Package,
  Rocket,
  CheckCircle,
  Zap
} from 'lucide-react';

export function SystemBuilder() {
  const [step, setStep] = useState(1);
  const [systemType, setSystemType] = useState('');

  const buildSteps = [
    {
      number: 1,
      title: '选择系统类型',
      description: '选择要搭建的系统类型',
      icon: Store,
    },
    {
      number: 2,
      title: '选择模式模板',
      description: 'AI推荐或手动选择业务模式',
      icon: Zap,
    },
    {
      number: 3,
      title: '装修设计',
      description: '选择装修模板或自定义设计',
      icon: Palette,
    },
    {
      number: 4,
      title: '产品选品',
      description: '从选品中心选择商品',
      icon: Package,
    },
    {
      number: 5,
      title: '配置完成',
      description: '预览并发布系统',
      icon: Rocket,
    },
  ];

  const systemTypes = [
    {
      id: 'saas-b2b',
      name: 'SAAS B2B系统',
      description: '适合经销商分销模式',
      icon: '🏪',
      features: ['支持多级经销商', '云仓管理', '一件代发'],
      recommended: true,
    },
    {
      id: 'platform-b2c',
      name: '平台 B2C系统',
      description: '面向终端消费者',
      icon: '🛒',
      features: ['在线商城', '会员系统', '营销工具'],
      recommended: false,
    },
    {
      id: 'hybrid',
      name: '混合模式系统',
      description: 'B2B + B2C 一体化',
      icon: '⚡',
      features: ['批发零售', '多渠道销售', '统一管理'],
      recommended: false,
    },
    {
      id: 'social',
      name: '社交电商系统',
      description: '社群分销裂变',
      icon: '👥',
      features: ['社群管理', '分销裂变', 'CPS联盟'],
      recommended: false,
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Sparkles className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="text-blue-900 mb-2">AI智能系统搭建器</h3>
              <p className="text-blue-700 text-sm mb-4">
                通过AI技术和模板化配置，5分钟快速搭建一个完整的业务系统
              </p>
              <div className="flex items-center gap-4 text-sm text-blue-700">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>AI智能推荐</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>一键装修</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>快速选品</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>即时上线</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 步骤进度 */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {buildSteps.map((s, index) => {
              const Icon = s.icon;
              const isActive = step === s.number;
              const isCompleted = step > s.number;
              
              return (
                <div key={s.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                        isCompleted
                          ? 'bg-green-500 text-white'
                          : isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <p className={`text-sm text-center ${isActive ? 'font-medium' : ''}`}>
                      {s.title}
                    </p>
                    <p className="text-xs text-gray-500 text-center mt-1">
                      {s.description}
                    </p>
                  </div>
                  {index < buildSteps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      step > s.number ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* 步骤内容 */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>选择系统类型</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {systemTypes.map((type) => (
                <div
                  key={type.id}
                  onClick={() => setSystemType(type.id)}
                  className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                    systemType === type.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  {type.recommended && (
                    <div className="flex justify-end mb-2">
                      <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded">
                        AI推荐
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl">{type.icon}</span>
                    <div>
                      <h4>{type.name}</h4>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {type.features.map((feature, index) => (
                      <span
                        key={index}
                        className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-6">
              <Button onClick={() => setStep(2)} disabled={!systemType}>
                下一步：选择模式模板
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <TemplateMarket
          templateType="mode"
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <TemplateMarket
          templateType="design"
          onNext={() => setStep(4)}
          onBack={() => setStep(2)}
        />
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>产品选品</CardTitle>
          </CardHeader>
          <CardContent>
            <ProductCenter />
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setStep(3)}>
                上一步
              </Button>
              <Button onClick={() => setStep(5)}>
                下一步：预览系统
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 5 && (
        <Card>
          <CardHeader>
            <CardTitle>系统配置完成</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-green-900 mb-2">系统配置完成！</h3>
              <p className="text-gray-600 mb-6">
                您的系统已经配置完成，可以预览或直接发布上线
              </p>
              <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={() => setStep(1)}>
                  重新配置
                </Button>
                <Button variant="outline">预览系统</Button>
                <Button>
                  <Rocket className="w-4 h-4 mr-2" />
                  发布上线
                </Button>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h4 className="mb-4">配置摘要</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">系统类型</p>
                  <p className="mt-1">SAAS B2B系统</p>
                </div>
                <div>
                  <p className="text-gray-600">业务模式</p>
                  <p className="mt-1">经销商分销模式</p>
                </div>
                <div>
                  <p className="text-gray-600">装修模板</p>
                  <p className="mt-1">现代简约风格</p>
                </div>
                <div>
                  <p className="text-gray-600">已选产品</p>
                  <p className="mt-1">45 个商品</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI流程设计器入口 */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-purple-900 mb-1">高级配置：AI流程设计器</h4>
              <p className="text-sm text-purple-700">
                使用可视化拖拉方式配置系统间的业务流程和数据流向
              </p>
            </div>
            <Button variant="outline">
              <Sparkles className="w-4 h-4 mr-2" />
              打开AI设计器
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
