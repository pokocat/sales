import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { SystemBuilder } from './SystemBuilder';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { 
  Store, 
  Check, 
  Sparkles,
  Layers,
  Smartphone,
  Database,
  Users,
  ShoppingBag
} from 'lucide-react';

export function SystemMarketplace() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showBuilder, setShowBuilder] = useState(false);

  const systemProducts = [
    {
      id: 'saas-standard',
      name: 'SAAS标准版',
      type: 'SAAS系统',
      price: '¥19,800',
      period: '/年',
      description: '适合中小型经销商，快速搭建自己的分销体系',
      icon: Store,
      color: 'from-blue-500 to-blue-600',
      features: [
        '支持50个下级经销商',
        'B2B小程序',
        '数据打通功能',
        '基础分润系统',
        '10GB存储空间',
        '基础技术支持',
      ],
      popular: false,
    },
    {
      id: 'saas-professional',
      name: 'SAAS专业版',
      type: 'SAAS系统',
      price: '¥39,800',
      period: '/年',
      description: '适合大型经销商，功能全面，支持更多下级',
      icon: Store,
      color: 'from-purple-500 to-purple-600',
      features: [
        '支持200个下级经销商',
        'B2B小程序 + B2C商城',
        '数据打通功能',
        '高级分润系统',
        '50GB存储空间',
        '优先技术支持',
        'AI智能助手',
        '自定义品牌',
      ],
      popular: true,
    },
    {
      id: 'platform-basic',
      name: '平台基础版',
      type: '平台系统',
      price: '¥9,800',
      period: '/年',
      description: '适合终端销售，搭建自己的B2C收单系统',
      icon: Layers,
      color: 'from-green-500 to-green-600',
      features: [
        'B2C收单小程序',
        '商品管理系统',
        '订单管理',
        '客户管理',
        '5GB存储空间',
        '基础营销工具',
      ],
      popular: false,
    },
    {
      id: 'platform-advanced',
      name: '平台高级版',
      type: '平台系统',
      price: '¥16,800',
      period: '/年',
      description: '功能强大的终端销售平台，支持多种营销玩法',
      icon: Layers,
      color: 'from-orange-500 to-orange-600',
      features: [
        'B2C收单小程序',
        'B2B批发系统',
        '全功能商品管理',
        '高级营销工具',
        '会员系统',
        '数据分析',
        '20GB存储空间',
        'AI智能推荐',
      ],
      popular: false,
    },
  ];

  const addons = [
    {
      name: 'AI智能助手包',
      price: '¥3,800/年',
      description: 'AI文案生成、图片处理、视频制作',
    },
    {
      name: '数据分析高级版',
      price: '¥2,800/年',
      description: '深度数据分析、销售预测、智能报表',
    },
    {
      name: '存储空间扩展',
      price: '¥800/50GB/年',
      description: '额外存储空间，支持更多商品和素材',
    },
    {
      name: '专属技术支持',
      price: '¥5,800/年',
      description: '1对1技术顾问、优先响应、定制开发',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Sparkles className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="text-blue-900 mb-2">系统商城</h3>
              <p className="text-blue-700 text-sm mb-4">
                选择适合您的系统套餐，快速开通并开始运营。支持年付和月付，随时升级。
              </p>
              <div className="flex items-center gap-4 text-sm text-blue-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>7天无理由退款</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>免费技术支持</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>随时升级套餐</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h3 className="mb-4">SAAS系统套餐</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systemProducts
            .filter((p) => p.type === 'SAAS系统')
            .map((product) => {
              const Icon = product.icon;
              return (
                <Card
                  key={product.id}
                  className={`relative ${
                    product.popular ? 'border-2 border-purple-500 shadow-lg' : ''
                  }`}
                >
                  {product.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-purple-600 text-white">
                        🔥 最受欢迎
                      </Badge>
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${product.color} rounded-lg flex items-center justify-center text-white`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <div>
                        <CardTitle className="mb-1">{product.name}</CardTitle>
                        <p className="text-sm text-gray-600">{product.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl">{product.price}</span>
                        <span className="text-gray-600">{product.period}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full" variant={product.popular ? 'default' : 'outline'}>
                      立即购买
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
        </div>
      </div>

      <div>
        <h3 className="mb-4">平台系统套餐</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systemProducts
            .filter((p) => p.type === '平台系统')
            .map((product) => {
              const Icon = product.icon;
              return (
                <Card key={product.id}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${product.color} rounded-lg flex items-center justify-center text-white`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <div>
                        <CardTitle className="mb-1">{product.name}</CardTitle>
                        <p className="text-sm text-gray-600">{product.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl">{product.price}</span>
                        <span className="text-gray-600">{product.period}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full" variant="outline">
                      立即购买
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>增值服务</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addons.map((addon, index) => (
              <div
                key={index}
                className="p-4 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4>{addon.name}</h4>
                  <span className="text-sm text-blue-600">{addon.price}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{addon.description}</p>
                <Button size="sm" variant="outline">
                  添加到购物车
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-green-50 to-blue-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Database className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-gray-900 mb-2">购买说明</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div>
                  <p className="mb-1">
                    <strong>开通流程：</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>选择套餐并支付</li>
                    <li>系统自动开通（5分钟内）</li>
                    <li>接收账号和配置信息</li>
                    <li>开始使用并运营</li>
                  </ol>
                </div>
                <div>
                  <p className="mb-1">
                    <strong>注意事项：</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>所有套餐支持7天无理由退款</li>
                    <li>可随时升级到更高套餐</li>
                    <li>数据打通需要上级系统同意</li>
                    <li>提供免费迁移和培训服务</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showBuilder} onOpenChange={setShowBuilder}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>AI智能系统搭建器</DialogTitle>
            <DialogDescription>
              5分钟快速搭建一个完整的业务系统
            </DialogDescription>
          </DialogHeader>
          <SystemBuilder />
        </DialogContent>
      </Dialog>
    </div>
  );
}