import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Lightbulb } from 'lucide-react';
import { Badge } from './ui/badge';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface AIInsightsProps {
  onBack: () => void;
}

export function AIInsights({ onBack }: AIInsightsProps) {
  const [analyzing, setAnalyzing] = useState(false);

  const salesPrediction = [
    { month: '11月', actual: 268000, predicted: null },
    { month: '12月', actual: null, predicted: 295000 },
    { month: '1月', actual: null, predicted: 312000 },
    { month: '2月', actual: null, predicted: 285000 },
    { month: '3月', actual: null, predicted: 328000 },
  ];

  const insights = [
    {
      type: 'opportunity',
      priority: 'high',
      title: '库存预警：3款产品即将缺货',
      description: '无线蓝牙耳机、无线鼠标、智能手表库存量低于安全线，建议立即补货',
      impact: '预计影响未来7天销售额 ¥85,000',
      action: '查看详情',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      type: 'recommendation',
      priority: 'medium',
      title: '定价策略建议：高端笔记本降价促销',
      description: '基于竞品分析，建议将价格从¥8,999调整至¥8,499，预计销量提升35%',
      impact: '预计增加月销售额 ¥125,000',
      action: '应用建议',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      type: 'insight',
      priority: 'medium',
      title: '销售机会：华南区代理商潜力大',
      description: '华南区近3个月增长率达45%，建议增加该区域库存配额和促销支持',
      impact: '预计Q1销售额增长 ¥200,000',
      action: '制定方案',
      icon: Lightbulb,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      type: 'success',
      priority: 'low',
      title: '运营成效：代理招募活动表现优秀',
      description: '本月新增代理商15家，超出目标25%，招募素材转化率提升至8.5%',
      impact: '新增月销售潜力 ¥180,000',
      action: '查看报告',
      icon: CheckCircle,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  const recommendations = [
    {
      category: '库存优化',
      items: [
        { product: '无线蓝牙耳机', current: 28, suggested: 150, reason: '近30天日均销量12件，建议补货至150件' },
        { product: '无线鼠标', current: 15, suggested: 100, reason: '预测未来15天需求量95件，建议立即补货' },
        { product: '智能手表', current: 0, suggested: 80, reason: '热销产品已断货，预计损失销售额¥32,000/周' },
      ],
    },
    {
      category: '定价策略',
      items: [
        { product: '高端笔记本', current: '¥8,999', suggested: '¥8,499', reason: '竞品平均价格¥8,299，建议适度降价提升竞争力' },
        { product: '机械键盘', current: '¥599', suggested: '¥649', reason: '市场需求旺盛，建议小幅提价优化利润' },
      ],
    },
  ];

  const dealerInsights = [
    {
      name: '华东区代理商A',
      score: 95,
      trend: 'up',
      insights: '连续3个月超额完成目标，建议授予金牌优秀代理商称号',
    },
    {
      name: '华南区代理商C',
      score: 88,
      trend: 'up',
      insights: '近期订单频率提升60%，建议增加信用额度和库存支持',
    },
    {
      name: '东北区代理商E',
      score: 52,
      trend: 'down',
      insights: '连续2个月销售下滑，建议主动沟通了解困难并提供支持',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回
        </Button>
        <div>
          <h2>AI数据洞察</h2>
          <p className="text-gray-600 mt-1">智能分析业务数据，提供优化建议</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">AI分析次数</p>
            <h3 className="mt-2">156</h3>
            <p className="text-sm text-green-600 mt-1">本月</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">采纳建议</p>
            <h3 className="mt-2">89</h3>
            <p className="text-sm text-blue-600 mt-1">采纳率 57%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">收益提升</p>
            <h3 className="mt-2 text-green-600">¥285K</h3>
            <p className="text-sm text-gray-600 mt-1">本月</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">预警次数</p>
            <h3 className="mt-2 text-red-600">12</h3>
            <p className="text-sm text-gray-600 mt-1">待处理 3</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI智能洞察</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <div
                  key={index}
                  className={`${insight.bgColor} rounded-lg p-4 border border-gray-200`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`${insight.color} mt-1`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className={insight.color}>{insight.title}</h4>
                        <Badge
                          variant="outline"
                          className={
                            insight.priority === 'high'
                              ? 'border-red-300 text-red-700'
                              : insight.priority === 'medium'
                              ? 'border-yellow-300 text-yellow-700'
                              : 'border-gray-300 text-gray-700'
                          }
                        >
                          {insight.priority === 'high'
                            ? '高优先级'
                            : insight.priority === 'medium'
                            ? '中优先级'
                            : '低优先级'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">
                        {insight.description}
                      </p>
                      <p className={`text-sm ${insight.color} mb-3`}>
                        💡 {insight.impact}
                      </p>
                      <Button size="sm" variant="outline">
                        {insight.action}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>销售预测</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesPrediction}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#3b82f6"
                strokeWidth={2}
                name="实际销售额"
                connectNulls
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="AI预测销售额"
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>AI预测分析：</strong>
              基于历史数据和市场趋势，预计未来4个月销售额将保持增长态势。
              12月受节日影响增长约10%，春节前后（2月）略有回落，3月进入销售旺季预计增长22%。
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recommendations.map((rec, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{rec.category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {rec.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm">{item.product}</p>
                      <div className="flex items-center gap-2">
                        {rec.category === '库存优化' ? (
                          <>
                            <span className="text-sm text-red-600">
                              {item.current}
                            </span>
                            <span className="text-gray-400">→</span>
                            <span className="text-sm text-green-600">
                              {item.suggested}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-sm text-gray-600">
                              {item.current}
                            </span>
                            <span className="text-gray-400">→</span>
                            <span className="text-sm text-blue-600">
                              {item.suggested}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-gray-600">{item.reason}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>经销商智能分析</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dealerInsights.map((dealer, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    <span className="text-xl">{dealer.score}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4>{dealer.name}</h4>
                    {dealer.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{dealer.insights}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
