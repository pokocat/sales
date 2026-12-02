import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Sparkles,
  Wand2,
  Image as ImageIcon,
  Tag,
  DollarSign,
  TrendingUp,
  Calendar,
  Package,
  Target,
  Brain,
  Zap,
  CheckCircle,
  AlertCircle,
  Upload,
  RefreshCw,
} from 'lucide-react';

export function AISmartProductUpload() {
  const [step, setStep] = useState(1);
  const [productName, setProductName] = useState('');
  const [isAIProcessing, setIsAIProcessing] = useState(false);

  // AI生成的建议数据
  const [aiSuggestions, setAiSuggestions] = useState({
    title: '',
    description: '',
    tags: [] as string[],
    price: '',
    marketingCopy: '',
    bestTime: '',
    stockRecommendation: '',
  });

  // 模拟AI生成
  const generateAIContent = () => {
    setIsAIProcessing(true);
    setTimeout(() => {
      setAiSuggestions({
        title: '【2024新款】高端商务办公笔记本电脑 轻薄便携 16GB内存 512GB固态',
        description:
          '这款高端商务笔记本搭载最新一代处理器，16GB大内存保证流畅运行，512GB固态硬盘提供超快读写速度。轻薄机身仅1.3kg，非常适合商务出行。全金属机身设计，彰显商务品质。',
        tags: ['笔记本电脑', '商务办公', '轻薄便携', '高性能', '新品上市'],
        price: '¥8,999',
        marketingCopy:
          '🔥限时特惠！商务精英之选，轻薄高性能！💼 办公娱乐两不误，让工作效率翻倍！✨ 前100名下单送价值299元蓝牙鼠标！',
        bestTime: '建议在周五下午3-5点上架，此时段用户活跃度最高',
        stockRecommendation: '建议首批备货200台，预计15天售罄',
      });
      setIsAIProcessing(false);
    }, 2000);
  };

  // 智能定价分析
  const pricingAnalysis = {
    market: {
      lowest: '¥7,299',
      average: '¥8,650',
      highest: '¥9,999',
    },
    recommendation: '¥8,999',
    reason: '略低于市场均价，具有竞争力，同时保证利润空间',
    competitiveness: 85,
    profitMargin: '35%',
  };

  // AI图片优化建议
  const imageOptimization = [
    {
      type: 'main',
      status: 'optimized',
      suggestion: '主图清晰度优秀，建议添加促销标签',
      score: 92,
    },
    {
      type: 'detail',
      status: 'warning',
      suggestion: '细节图建议突出卖点，增加文字说明',
      score: 78,
    },
    {
      type: 'scene',
      status: 'pending',
      suggestion: '建议添加使用场景图，提升转化率',
      score: 65,
    },
  ];

  // 上架时机分析
  const timingAnalysis = {
    bestDay: '周五',
    bestTime: '15:00-17:00',
    reason: '用户活跃度峰值，转化率提升28%',
    avoidTime: '周一早上、周末晚上',
    expectedViews: '预计24小时内获得1,200+浏览',
  };

  // 竞品分析
  const competitorAnalysis = [
    {
      name: '同类产品A',
      price: '¥8,599',
      sales: 1234,
      rating: 4.8,
      advantage: '价格较低',
      disadvantage: '配置稍弱',
    },
    {
      name: '同类产品B',
      price: '¥9,299',
      sales: 856,
      rating: 4.6,
      advantage: '品牌知名度高',
      disadvantage: '价格偏高',
    },
    {
      name: '同类产品C',
      price: '¥8,199',
      sales: 2340,
      rating: 4.9,
      advantage: '销量领先',
      disadvantage: '库存紧张',
    },
  ];

  return (
    <div className="space-y-6">
      {/* AI助手卡片 */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Brain className="w-8 h-8 text-purple-600 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-purple-900 mb-2">AI智能上货助手</h3>
              <p className="text-purple-700 text-sm mb-4">
                从商品信息到营销文案，从图片优化到定价策略，AI全流程智能优化，让商品上架更专业、更高效
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-2 text-purple-700">
                  <CheckCircle className="w-4 h-4" />
                  <span>AI标题优化</span>
                </div>
                <div className="flex items-center gap-2 text-purple-700">
                  <CheckCircle className="w-4 h-4" />
                  <span>智能定价</span>
                </div>
                <div className="flex items-center gap-2 text-purple-700">
                  <CheckCircle className="w-4 h-4" />
                  <span>图片优化</span>
                </div>
                <div className="flex items-center gap-2 text-purple-700">
                  <CheckCircle className="w-4 h-4" />
                  <span>营销文案</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="basic">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="basic">基础信息</TabsTrigger>
          <TabsTrigger value="ai-optimize">AI优化</TabsTrigger>
          <TabsTrigger value="pricing">智能定价</TabsTrigger>
          <TabsTrigger value="images">图片处理</TabsTrigger>
          <TabsTrigger value="marketing">营销推广</TabsTrigger>
        </TabsList>

        {/* 基础信息 */}
        <TabsContent value="basic" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                商品基础信息
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>商品名称</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="输入商品名称"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={generateAIContent}
                      disabled={isAIProcessing}
                    >
                      {isAIProcessing ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Wand2 className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  {aiSuggestions.title && (
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <div className="flex items-start gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-purple-900 mb-1">AI优化建议</p>
                          <p className="text-sm text-purple-700">{aiSuggestions.title}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="w-full">
                        应用AI建议
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>商品分类</Label>
                  <Input placeholder="选择分类" />
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">电子产品</Badge>
                    <Badge variant="outline">办公设备</Badge>
                    <Badge variant="outline">数码配件</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>商品描述</Label>
                <Textarea
                  placeholder="输入商品描述"
                  rows={5}
                  defaultValue={aiSuggestions.description}
                />
                {aiSuggestions.description && (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-blue-900">AI生成的描述已优化SEO和可读性</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>SKU编码</Label>
                  <Input placeholder="自动生成" />
                </div>
                <div className="space-y-2">
                  <Label>库存数量</Label>
                  <Input type="number" placeholder="200" />
                </div>
                <div className="space-y-2">
                  <Label>重量(kg)</Label>
                  <Input type="number" placeholder="1.5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI优化 */}
        <TabsContent value="ai-optimize" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="w-5 h-5 text-purple-600" />
                  AI智能标签
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label className="mb-2 block">AI推荐标签</Label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {aiSuggestions.tags.map((tag, index) => (
                        <Badge key={index} className="bg-purple-100 text-purple-700 cursor-pointer">
                          {tag}
                          <CheckCircle className="w-3 h-3 ml-1" />
                        </Badge>
                      ))}
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <Wand2 className="w-4 h-4 mr-2" />
                      重新生成标签
                    </Button>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="text-sm text-purple-900 mb-2">标签优化建议</h4>
                    <ul className="space-y-1 text-xs text-purple-700">
                      <li>• 包含核心关键词"笔记本电脑"</li>
                      <li>• 添加场景标签"商务办公"提升精准度</li>
                      <li>• "新品上市"标签可提高曝光率</li>
                      <li>• 建议添加"限时优惠"吸引用户</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  目标人群分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">商务人士</span>
                      <span className="text-sm text-blue-600">45%</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }} />
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">学生群体</span>
                      <span className="text-sm text-green-600">30%</span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '30%' }} />
                    </div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">设计师</span>
                      <span className="text-sm text-purple-600">25%</span>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '25%' }} />
                    </div>
                  </div>

                  <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg mt-4">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-900 mb-1">
                          <strong>AI建议：</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          主打商务人士市场，文案突出轻薄便携和专业性能
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                竞品分析
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {competitorAnalysis.map((competitor, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg border">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="mb-1">{competitor.name}</h4>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span>{competitor.price}</span>
                          <span>销量: {competitor.sales}</span>
                          <span className="text-yellow-600">★ {competitor.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-green-50 rounded">
                        <p className="text-green-900 mb-1">优势</p>
                        <p className="text-green-700">{competitor.advantage}</p>
                      </div>
                      <div className="p-2 bg-red-50 rounded">
                        <p className="text-red-900 mb-1">劣势</p>
                        <p className="text-red-700">{competitor.disadvantage}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 智能定价 */}
        <TabsContent value="pricing" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  AI智能定价
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>市场价格区间</Label>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">最低价</span>
                        <span className="text-sm">{pricingAnalysis.market.lowest}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
                        <span className="text-sm text-blue-900">平均价</span>
                        <span className="text-sm text-blue-900">
                          {pricingAnalysis.market.average}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">最高价</span>
                        <span className="text-sm">{pricingAnalysis.market.highest}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-green-600" />
                      <h4 className="text-green-900">AI推荐价格</h4>
                    </div>
                    <p className="text-3xl text-green-600 mb-2">
                      {pricingAnalysis.recommendation}
                    </p>
                    <p className="text-sm text-green-700 mb-3">{pricingAnalysis.reason}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-white rounded">
                        <p className="text-gray-600 mb-1">竞争力</p>
                        <p className="text-green-600">{pricingAnalysis.competitiveness}分</p>
                      </div>
                      <div className="p-2 bg-white rounded">
                        <p className="text-gray-600 mb-1">利润率</p>
                        <p className="text-green-600">{pricingAnalysis.profitMargin}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>自定义价格</Label>
                    <div className="flex gap-2 mt-2">
                      <Input type="number" placeholder="8999" />
                      <Button variant="outline">应用</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  上架时机分析
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="text-orange-900 mb-3">最佳上架时间</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">推荐日期</span>
                        <span className="text-orange-600">{timingAnalysis.bestDay}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">推荐时段</span>
                        <span className="text-orange-600">{timingAnalysis.bestTime}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Brain className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-blue-900 mb-1">
                          <strong>AI分析原因</strong>
                        </p>
                        <p className="text-xs text-blue-700">{timingAnalysis.reason}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-yellow-900 mb-1">
                          <strong>避免时段</strong>
                        </p>
                        <p className="text-xs text-yellow-700">{timingAnalysis.avoidTime}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-green-900 mb-1">
                          <strong>流量预测</strong>
                        </p>
                        <p className="text-xs text-green-700">{timingAnalysis.expectedViews}</p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    定时上架
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 图片处理 */}
        <TabsContent value="images" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-blue-600" />
                AI图片优化
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">上传商品主图</p>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">上传细节图</p>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">上传场景图</p>
                </div>
              </div>

              <div className="space-y-3">
                {imageOptimization.map((img, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${
                      img.status === 'optimized'
                        ? 'bg-green-50 border-green-200'
                        : img.status === 'warning'
                        ? 'bg-yellow-50 border-yellow-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-sm mb-1">
                          {img.type === 'main' && '主图'}
                          {img.type === 'detail' && '细节图'}
                          {img.type === 'scene' && '场景图'}
                        </h4>
                        <p className="text-xs text-gray-600">{img.suggestion}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm mb-1">AI评分</p>
                        <p
                          className={`text-2xl ${
                            img.score >= 90
                              ? 'text-green-600'
                              : img.score >= 70
                              ? 'text-yellow-600'
                              : 'text-red-600'
                          }`}
                        >
                          {img.score}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <Wand2 className="w-3 h-3 mr-2" />
                      AI一键优化
                    </Button>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                <h4 className="text-sm text-purple-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI图片处理能力
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                  <div className="p-2 bg-white rounded text-center">
                    <p className="text-purple-600 mb-1">背景去除</p>
                  </div>
                  <div className="p-2 bg-white rounded text-center">
                    <p className="text-purple-600 mb-1">尺寸优化</p>
                  </div>
                  <div className="p-2 bg-white rounded text-center">
                    <p className="text-purple-600 mb-1">添加水印</p>
                  </div>
                  <div className="p-2 bg-white rounded text-center">
                    <p className="text-purple-600 mb-1">智能裁剪</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 营销推广 */}
        <TabsContent value="marketing" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-600" />
                AI营销文案生成
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-yellow-600" />
                    <h4 className="text-yellow-900">AI生成营销文案</h4>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{aiSuggestions.marketingCopy}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <RefreshCw className="w-3 h-3 mr-2" />
                      重新生成
                    </Button>
                    <Button size="sm" className="flex-1">应用文案</Button>
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block">文案风格选择</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <Button variant="outline" className="h-auto py-3">
                      <div className="text-center">
                        <p className="text-sm mb-1">🔥</p>
                        <p className="text-xs">热销爆款</p>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-auto py-3">
                      <div className="text-center">
                        <p className="text-sm mb-1">💼</p>
                        <p className="text-xs">商务专业</p>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-auto py-3">
                      <div className="text-center">
                        <p className="text-sm mb-1">✨</p>
                        <p className="text-xs">时尚潮流</p>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-auto py-3">
                      <div className="text-center">
                        <p className="text-sm mb-1">🎁</p>
                        <p className="text-xs">促销优惠</p>
                      </div>
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h5 className="text-sm text-blue-900 mb-2">朋友圈文案</h5>
                    <p className="text-xs text-gray-700 mb-2">
                      💻【新品首发】高端商务笔记本，轻薄便携只有1.3kg！16G大内存+512G固态，办公娱乐样样行！前100名立减500元🎁
                    </p>
                    <Button size="sm" variant="outline" className="w-full">一键复制</Button>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <h5 className="text-sm text-green-900 mb-2">社群推广文案</h5>
                    <p className="text-xs text-gray-700 mb-2">
                      【商务精英之选】全新高性能笔记本今日上架！✨ 轻薄机身搭配强劲性能，让工作效率翻倍！限时特惠仅需¥8,999，送蓝牙鼠标！💼
                    </p>
                    <Button size="sm" variant="outline" className="w-full">一键复制</Button>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h5 className="text-sm text-purple-900 mb-2">短视频脚本</h5>
                    <p className="text-xs text-gray-700 mb-2">
                      开场：展示笔记本轻薄外观<br />
                      中段：演示流畅运行多个软件<br />
                      结尾：促销信息+购买链接
                    </p>
                    <Button size="sm" variant="outline" className="w-full">查看完整脚本</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>推广渠道建议</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="text-sm text-blue-900 mb-2">VIP客户群</h4>
                  <p className="text-xs text-gray-700 mb-3">
                    匹配度: 92%<br />
                    预计转化率: 45%
                  </p>
                  <Button size="sm" className="w-full">立即推送</Button>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="text-sm text-green-900 mb-2">商务人士群</h4>
                  <p className="text-xs text-gray-700 mb-3">
                    匹配度: 88%<br />
                    预计转化率: 38%
                  </p>
                  <Button size="sm" className="w-full">立即推送</Button>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="text-sm text-purple-900 mb-2">朋友圈广告</h4>
                  <p className="text-xs text-gray-700 mb-3">
                    预计曝光: 5000+<br />
                    预计转化率: 12%
                  </p>
                  <Button size="sm" className="w-full">创建广告</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 底部操作栏 */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-gray-900 mb-1">准备就绪</h4>
              <p className="text-sm text-gray-600">AI已完成所有优化，可以上架商品</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">保存草稿</Button>
              <Button variant="outline">预览效果</Button>
              <Button className="px-8">
                <Sparkles className="w-4 h-4 mr-2" />
                立即上架
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
