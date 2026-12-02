import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Sparkles, 
  GitBranch,
  Database,
  ShoppingCart,
  Package,
  DollarSign,
  Users,
  Settings,
  Play,
  Save,
  Zap
} from 'lucide-react';

export function AIFlowDesigner() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const flowNodes = [
    {
      id: 'node-1',
      type: 'system',
      title: '母平台',
      icon: GitBranch,
      color: 'bg-blue-500',
      position: { x: 100, y: 50 },
      outputs: ['商品数据', '库存数据', '订单数据'],
    },
    {
      id: 'node-2',
      type: 'system',
      title: 'SAAS-001',
      icon: Database,
      color: 'bg-purple-500',
      position: { x: 400, y: 50 },
      inputs: ['商品数据', '库存数据'],
      outputs: ['订单数据', '分润数据'],
    },
    {
      id: 'node-3',
      type: 'system',
      title: 'PLATFORM-001',
      icon: ShoppingCart,
      color: 'bg-green-500',
      position: { x: 700, y: 50 },
      inputs: ['商品数据'],
      outputs: ['订单数据'],
    },
    {
      id: 'node-4',
      type: 'process',
      title: '库存同步',
      icon: Package,
      color: 'bg-orange-500',
      position: { x: 250, y: 200 },
    },
    {
      id: 'node-5',
      type: 'process',
      title: '自动分润',
      icon: DollarSign,
      color: 'bg-green-500',
      position: { x: 550, y: 200 },
    },
  ];

  const aiSuggestions = [
    {
      title: '添加订单自动流转',
      description: '当下级系统产生订单时，自动同步到上级系统',
      icon: ShoppingCart,
      color: 'text-blue-600',
    },
    {
      title: '启用智能库存预警',
      description: 'AI预测库存需求，自动触发补货流程',
      icon: Package,
      color: 'text-orange-600',
    },
    {
      title: '配置多级分润规则',
      description: '根据订单来源自动计算各层级分润',
      icon: DollarSign,
      color: 'text-green-600',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Sparkles className="w-8 h-8 text-purple-600 flex-shrink-0" />
            <div>
              <h3 className="text-purple-900 mb-2">AI流程设计器</h3>
              <p className="text-purple-700 text-sm mb-4">
                使用可视化拖拉方式配置系统间的业务流程和数据流向，AI自动优化流程
              </p>
              <div className="flex items-center gap-4 text-sm text-purple-700">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>拖拽式配置</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>AI智能推荐</span>
                </div>
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  <span>实时预览</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 组件面板 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">组件库</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="p-3 bg-blue-50 rounded-lg cursor-move hover:bg-blue-100 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <GitBranch className="w-4 h-4 text-blue-600" />
                <span className="text-sm">系统节点</span>
              </div>
              <p className="text-xs text-gray-600">代表一个业务系统</p>
            </div>

            <div className="p-3 bg-purple-50 rounded-lg cursor-move hover:bg-purple-100 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Database className="w-4 h-4 text-purple-600" />
                <span className="text-sm">数据同步</span>
              </div>
              <p className="text-xs text-gray-600">系统间数据同步</p>
            </div>

            <div className="p-3 bg-green-50 rounded-lg cursor-move hover:bg-green-100 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <ShoppingCart className="w-4 h-4 text-green-600" />
                <span className="text-sm">订单流转</span>
              </div>
              <p className="text-xs text-gray-600">订单处理流程</p>
            </div>

            <div className="p-3 bg-orange-50 rounded-lg cursor-move hover:bg-orange-100 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Package className="w-4 h-4 text-orange-600" />
                <span className="text-sm">库存管理</span>
              </div>
              <p className="text-xs text-gray-600">库存同步和预警</p>
            </div>

            <div className="p-3 bg-pink-50 rounded-lg cursor-move hover:bg-pink-100 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="w-4 h-4 text-pink-600" />
                <span className="text-sm">分润计算</span>
              </div>
              <p className="text-xs text-gray-600">自动分润结算</p>
            </div>

            <div className="p-3 bg-gray-50 rounded-lg cursor-move hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Settings className="w-4 h-4 text-gray-600" />
                <span className="text-sm">条件判断</span>
              </div>
              <p className="text-xs text-gray-600">业务逻辑判断</p>
            </div>
          </CardContent>
        </Card>

        {/* 画布区域 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">流程画布</CardTitle>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <Play className="w-3 h-3 mr-1" />
                  测试
                </Button>
                <Button size="sm">
                  <Save className="w-3 h-3 mr-1" />
                  保存
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded-lg p-6 min-h-[500px] relative">
              {/* 示例流程图 */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="10"
                    refX="9"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                  </marker>
                </defs>
                {/* 连接线 */}
                <line
                  x1="200"
                  y1="100"
                  x2="350"
                  y2="100"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
                <line
                  x1="500"
                  y1="100"
                  x2="600"
                  y2="100"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
              </svg>

              {/* 节点 */}
              <div
                className="absolute bg-blue-500 text-white p-4 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                style={{ left: '50px', top: '70px', width: '150px' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <GitBranch className="w-5 h-5" />
                  <span className="text-sm">母平台</span>
                </div>
                <div className="text-xs opacity-80">
                  <div>输出: 商品、库存</div>
                </div>
              </div>

              <div
                className="absolute bg-purple-500 text-white p-4 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                style={{ left: '350px', top: '70px', width: '150px' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-5 h-5" />
                  <span className="text-sm">SAAS-001</span>
                </div>
                <div className="text-xs opacity-80">
                  <div>输入: 商品、库存</div>
                  <div>输出: 订单</div>
                </div>
              </div>

              <div
                className="absolute bg-green-500 text-white p-4 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                style={{ left: '600px', top: '70px', width: '150px' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="text-sm">PLATFORM-001</span>
                </div>
                <div className="text-xs opacity-80">
                  <div>输入: 商品</div>
                  <div>输出: 订单</div>
                </div>
              </div>

              <div
                className="absolute bg-orange-500 text-white p-3 rounded-lg shadow-lg"
                style={{ left: '200px', top: '250px', width: '120px' }}
              >
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  <span className="text-xs">库存同步</span>
                </div>
              </div>

              <div
                className="absolute bg-pink-500 text-white p-3 rounded-lg shadow-lg"
                style={{ left: '450px', top: '250px', width: '120px' }}
              >
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-xs">自动分润</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI建议面板 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              AI建议
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiSuggestions.map((suggestion, index) => (
              <div
                key={index}
                className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200"
              >
                <div className="flex items-start gap-2 mb-2">
                  <suggestion.icon className={`w-4 h-4 ${suggestion.color} flex-shrink-0 mt-0.5`} />
                  <div>
                    <h5 className="text-sm mb-1">{suggestion.title}</h5>
                    <p className="text-xs text-gray-600">{suggestion.description}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full mt-2">
                  应用建议
                </Button>
              </div>
            ))}

            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-blue-600" />
                <h5 className="text-sm">快速模板</h5>
              </div>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 bg-white rounded text-xs hover:bg-blue-50 transition-colors">
                  标准三级分销流程
                </button>
                <button className="w-full text-left px-3 py-2 bg-white rounded text-xs hover:bg-blue-50 transition-colors">
                  跨境电商流程
                </button>
                <button className="w-full text-left px-3 py-2 bg-white rounded text-xs hover:bg-blue-50 transition-colors">
                  一件代发流程
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-green-50 to-blue-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Settings className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-gray-900 mb-2">使用说明</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
                <div>
                  <p className="mb-1">
                    <strong>拖拽添加：</strong>
                  </p>
                  <p>从左侧组件库拖拽组件到画布，自动连接相关节点</p>
                </div>
                <div>
                  <p className="mb-1">
                    <strong>AI优化：</strong>
                  </p>
                  <p>AI会分析您的流程并提供优化建议，一键应用</p>
                </div>
                <div>
                  <p className="mb-1">
                    <strong>实时预览：</strong>
                  </p>
                  <p>配置完成后可以测试运行，查看数据流转效果</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
