import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  Sparkles,
  TrendingUp,
  Users,
  Target,
  Brain,
  Zap,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Download,
} from 'lucide-react';

export function Statistics() {
  const [activeTab, setActiveTab] = useState('overview');

  // AI洞察数据
  const aiInsights = [
    {
      type: 'opportunity',
      title: '高价值潜在客户识别',
      description: 'AI识别出238位高购买意向客户，建议重点培育',
      action: '查看客户列表',
      impact: '预计提升转化率18%',
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      type: 'warning',
      title: '社群活跃度下降',
      description: '华东区社群活跃度下降22%，需要新的运营策略',
      action: '查看建议方案',
      impact: '建议调整内容策略',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      type: 'success',
      title: '爆款产品预测',
      description: 'AI预测笔记本电脑下月销量将增长45%',
      action: '优化库存',
      impact: '建议备货1200台',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      type: 'insight',
      title: '最佳促销时机',
      description: '数据显示每月15-20日客户购买意愿最强',
      action: '制定促销计划',
      impact: '预计提升销售28%',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  // 用户画像数据
  const customerSegments = [
    {
      name: '高价值客户',
      count: 156,
      percentage: 12.5,
      avgValue: '¥8,560',
      features: ['复购率高', '客单价高', '活跃度高'],
      color: '#10b981',
      recommendation: '提供VIP专属服务和优先新品体验',
    },
    {
      name: '成长型客户',
      count: 432,
      percentage: 34.6,
      avgValue: '¥3,280',
      features: ['有潜力', '购买频次中', '关注度高'],
      color: '#3b82f6',
      recommendation: '通过优惠券和积分激励提升购买频次',
    },
    {
      name: '沉睡客户',
      count: 298,
      percentage: 23.9,
      avgValue: '¥1,850',
      features: ['长期未购买', '曾经活跃', '流失风险'],
      color: '#f59e0b',
      recommendation: '唤醒活动：专属优惠+新品推荐',
    },
    {
      name: '新注册客户',
      count: 362,
      percentage: 29.0,
      avgValue: '¥890',
      features: ['首单', '观望中', '需要引导'],
      color: '#8b5cf6',
      recommendation: '新人专享礼包+社群运营培育',
    },
  ];

  // 产品表现数据
  const productPerformance = [
    {
      name: '高端笔记本',
      sales: 4560,
      revenue: '¥4.2M',
      trend: '+45%',
      hotIndex: 95,
      stockDays: 8,
      prediction: '热销中，建议补货',
      aiAction: '立即补货1200台',
    },
    {
      name: '无线耳机',
      sales: 8920,
      revenue: '¥2.7M',
      trend: '+32%',
      hotIndex: 88,
      stockDays: 15,
      prediction: '稳定增长',
      aiAction: '维持现有库存',
    },
    {
      name: '智能手表',
      sales: 3456,
      revenue: '¥1.8M',
      trend: '-12%',
      hotIndex: 62,
      stockDays: 45,
      prediction: '滞销风险',
      aiAction: '建议促销清库',
    },
    {
      name: '平板电脑',
      sales: 2340,
      revenue: '¥1.5M',
      trend: '+18%',
      hotIndex: 75,
      stockDays: 22,
      prediction: '潜力产品',
      aiAction: '加大推广力度',
    },
  ];

  // 转化漏斗数据
  const conversionFunnel = [
    { stage: '访问', count: 12458, percentage: 100, aiTip: '流量质量良好' },
    { stage: '浏览商品', count: 8920, percentage: 71.6, aiTip: '商品吸引力强' },
    { stage: '加入购物车', count: 5678, percentage: 45.6, aiTip: '购买意向明确' },
    { stage: '提交订单', count: 3456, percentage: 27.7, aiTip: '支付转化偏低' },
    { stage: '支付成功', count: 2890, percentage: 23.2, aiTip: '建议优化支付流程' },
  ];

  // 社群运营数据
  const communityData = [
    {
      name: '华东渠道商群',
      members: 456,
      activeRate: '78%',
      conversionRate: '34%',
      avgValue: '¥5,680',
      hotTopics: ['新品发布', '促销活动', '使用教程'],
      aiSuggestion: '活跃度高，适合推广高端产品',
    },
    {
      name: '华北渠道商群',
      members: 382,
      activeRate: '65%',
      conversionRate: '28%',
      avgValue: '¥4,280',
      hotTopics: ['价格咨询', '库存查询', '物流问题'],
      aiSuggestion: '价格敏感，建议推送优惠活动',
    },
    {
      name: 'VIP客户群',
      members: 156,
      activeRate: '92%',
      conversionRate: '56%',
      avgValue: '¥12,800',
      hotTopics: ['新品内测', 'VIP特权', '专属客服'],
      aiSuggestion: '高价值群，优先推送新品和高端产品',
    },
    {
      name: '新手体验群',
      members: 628,
      activeRate: '45%',
      conversionRate: '15%',
      avgValue: '¥1,280',
      hotTopics: ['新手教程', '基础问题', '平台规则'],
      aiSuggestion: '需要加强培育，提供更多教程和支持',
    },
  ];

  // 用户行为雷达图数据
  const behaviorRadarData = [
    {
      metric: '购买频次',
      value: 85,
      fullMark: 100,
    },
    {
      metric: '客单价',
      value: 72,
      fullMark: 100,
    },
    {
      metric: '活跃度',
      value: 90,
      fullMark: 100,
    },
    {
      metric: '分享传播',
      value: 65,
      fullMark: 100,
    },
    {
      metric: '复购率',
      value: 78,
      fullMark: 100,
    },
    {
      metric: '推荐意愿',
      value: 88,
      fullMark: 100,
    },
  ];

  const salesTrendData = [
    { month: '6月', sales: 185000, orders: 145, aiPredict: 190000 },
    { month: '7月', sales: 198000, orders: 158, aiPredict: 205000 },
    { month: '8月', sales: 215000, orders: 172, aiPredict: 220000 },
    { month: '9月', sales: 228000, orders: 189, aiPredict: 235000 },
    { month: '10月', sales: 245000, orders: 198, aiPredict: 252000 },
    { month: '11月', sales: 268000, orders: 215, aiPredict: 275000 },
    { month: '12月(预测)', sales: null, orders: null, aiPredict: 295000 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>AI智能数据分析</h2>
          <p className="text-gray-600 mt-1">AI驱动的数据洞察，助力精准决策</p>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          导出报告
        </Button>
      </div>

      {/* AI洞察卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {aiInsights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <Card key={index} className={`${insight.bgColor} border-0`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Icon className={`w-6 h-6 ${insight.color} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm mb-1">{insight.title}</h4>
                    <p className="text-xs text-gray-600 mb-2">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{insight.impact}</span>
                      <Button size="sm" variant="ghost" className="h-6 text-xs">
                        {insight.action}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">综合概览</TabsTrigger>
          <TabsTrigger value="customers">用户画像</TabsTrigger>
          <TabsTrigger value="products">产品分析</TabsTrigger>
          <TabsTrigger value="conversion">转化分析</TabsTrigger>
          <TabsTrigger value="community">社群运营</TabsTrigger>
          <TabsTrigger value="prediction">AI预测</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  销售趋势与AI预测
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#3b82f6"
                      name="实际销售额"
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="aiPredict"
                      stroke="#8b5cf6"
                      name="AI预测"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: '#8b5cf6' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="text-sm text-purple-900">AI预测分析</span>
                  </div>
                  <p className="text-xs text-purple-700">
                    根据历史数据和市场趋势，预测12月销售额将达到¥295,000，环比增长10.1%
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  用户行为分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={behaviorRadarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="metric" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="用户行为指标"
                      dataKey="value"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-900">综合评分：82分</span>
                  </div>
                  <p className="text-xs text-blue-700">
                    用户活跃度和复购率表现优秀，建议提升分享传播和客单价
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customerSegments.map((segment, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="mb-2">{segment.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{segment.count} 人</span>
                        <span>{segment.percentage}%</span>
                        <span className="text-green-600">{segment.avgValue}</span>
                      </div>
                    </div>
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${segment.color}20` }}
                    >
                      <span className="text-xl" style={{ color: segment.color }}>
                        {segment.percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {segment.features.map((feature, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-700 mb-2">
                          <strong>AI建议：</strong>
                          {segment.recommendation}
                        </p>
                        <Button size="sm" variant="outline" className="h-7 text-xs">
                          查看详细方案
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="products" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>产品表现分析</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {productPerformance.map((product, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="mb-2">{product.name}</h4>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-600">销量: {product.sales}</span>
                          <span className="text-green-600">营收: {product.revenue}</span>
                          <span
                            className={
                              product.trend.startsWith('+')
                                ? 'text-green-600'
                                : 'text-red-600'
                            }
                          >
                            {product.trend}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-gray-600">热度指数</span>
                          <span className="text-lg">{product.hotIndex}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          库存可售{product.stockDays}天
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-blue-50 rounded">
                        <p className="text-xs text-blue-900 mb-1">AI预测</p>
                        <p className="text-xs text-blue-700">{product.prediction}</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded">
                        <p className="text-xs text-purple-900 mb-1">建议操作</p>
                        <p className="text-xs text-purple-700">{product.aiAction}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversion" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>转化漏斗分析</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {conversionFunnel.map((stage, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">{stage.stage}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">{stage.count} 人</span>
                        <span className="text-sm">{stage.percentage}%</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all"
                          style={{ width: `${stage.percentage}%` }}
                        />
                      </div>
                      {index < conversionFunnel.length - 1 && (
                        <div className="absolute -bottom-2 right-0 text-xs text-red-600">
                          流失{' '}
                          {(
                            conversionFunnel[index].percentage -
                            conversionFunnel[index + 1].percentage
                          ).toFixed(1)}
                          %
                        </div>
                      )}
                    </div>
                    <div className="mt-2 p-2 bg-purple-50 rounded text-xs text-purple-700 flex items-center gap-2">
                      <Sparkles className="w-3 h-3" />
                      <span>AI分析: {stage.aiTip}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
                <h4 className="text-orange-900 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  优化建议
                </h4>
                <ul className="space-y-2 text-sm text-orange-800">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600">•</span>
                    <span>
                      支付转化率偏低（23.2%），建议优化支付流程，增加支付方式
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600">•</span>
                    <span>加购到下单转化率60.8%，可通过限时优惠提升紧迫感</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600">•</span>
                    <span>建议对浏览未购买用户进行精准推送，预计提升转化15%</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="community" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {communityData.map((group, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="mb-2">{group.name}</h4>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span>{group.members} 人</span>
                        <span>•</span>
                        <span>活跃度 {group.activeRate}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">转化率</p>
                      <p className="text-2xl text-green-600">{group.conversionRate}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-600 mb-2">平均客单价</p>
                    <p className="text-xl text-blue-600">{group.avgValue}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-600 mb-2">热门话题</p>
                    <div className="flex flex-wrap gap-2">
                      {group.hotTopics.map((topic, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Brain className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-900 mb-2">
                          <strong>AI运营建议：</strong>
                        </p>
                        <p className="text-xs text-gray-700">{group.aiSuggestion}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>精准客户定位策略</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <Target className="w-8 h-8 text-blue-600 mb-3" />
                  <h4 className="mb-2">高端产品推广</h4>
                  <p className="text-sm text-gray-700 mb-3">
                    定位VIP客户群和高价值客户，推送高端笔记本、专业设备
                  </p>
                  <Button size="sm" className="w-full">
                    创建推广计划
                  </Button>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <Users className="w-8 h-8 text-green-600 mb-3" />
                  <h4 className="mb-2">新客转化培育</h4>
                  <p className="text-sm text-gray-700 mb-3">
                    针对新手体验群，推送入门套餐和教程，提升首单转化
                  </p>
                  <Button size="sm" className="w-full">
                    启动培育计划
                  </Button>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-purple-600 mb-3" />
                  <h4 className="mb-2">沉睡客户唤醒</h4>
                  <p className="text-sm text-gray-700 mb-3">
                    针对3个月未购买客户，发送专属优惠和新品推荐
                  </p>
                  <Button size="sm" className="w-full">
                    发起唤醒活动
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prediction" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  销售预测
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">本月预测销售额</span>
                      <span className="text-2xl text-purple-600">¥285,000</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '68%' }} />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">已完成68%，预计可达成</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">下月预测</p>
                    <p className="text-xl text-blue-600 mb-1">¥312,000</p>
                    <p className="text-xs text-green-600">环比增长 +9.5%</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">年度预测</p>
                    <p className="text-xl text-green-600 mb-1">¥3.2M</p>
                    <p className="text-xs text-green-600">同比增长 +28.5%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  库存优化建议
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-white rounded-lg border-l-4 border-red-500">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="text-sm">高端笔记本</h5>
                      <Badge className="bg-red-100 text-red-700">紧急</Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">
                      当前库存仅够8天，预测需求增长45%
                    </p>
                    <p className="text-xs text-blue-600">建议补货: 1200台</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border-l-4 border-orange-500">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="text-sm">智能手表</h5>
                      <Badge className="bg-orange-100 text-orange-700">警告</Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">
                      库存45天，销量下降12%，滞销风险
                    </p>
                    <p className="text-xs text-blue-600">建议促销: 8折清仓</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border-l-4 border-green-500">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="text-sm">无线耳机</h5>
                      <Badge className="bg-green-100 text-green-700">健康</Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">
                      库存15天，销量稳定增长32%
                    </p>
                    <p className="text-xs text-blue-600">维持现状即可</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
