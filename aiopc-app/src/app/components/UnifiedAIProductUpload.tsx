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
  BookOpen,
  Heart,
  Share2,
  Video,
  FileText,
  Users,
  MessageSquare,
} from 'lucide-react';

export function UnifiedAIProductUpload() {
  const [productType, setProductType] = useState<'knowledge' | 'health' | 'cps'>('knowledge');
  const [productName, setProductName] = useState('');
  const [isAIProcessing, setIsAIProcessing] = useState(false);

  // AI技术说明
  const aiTechInfo = {
    provider: '多模型融合',
    models: [
      { name: 'OpenAI GPT-4', usage: '文案生成、内容创作' },
      { name: 'Claude 3.5', usage: '商品分析、策略建议' },
      { name: '通义千问', usage: '中文优化、本地化' },
      { name: 'Midjourney', usage: '图片生成、优化' },
      { name: 'Stable Diffusion', usage: '图片处理、风格转换' },
    ],
    features: ['多模型协同', '智能路由', '成本优化', '效果最优'],
  };

  // 知识付费产品AI建议
  const knowledgeSuggestions = {
    title: '【爆款课程】30天学会短视频运营 | 零基础到月入3万+ | 实战教学',
    description:
      '本课程由10年互联网运营专家倾力打造，从账号定位、内容创作到流量变现全流程实战教学。已帮助3000+学员实现副业月入过万，课程包含50+实战案例、100+剪辑模板、永久社群答疑。',
    tags: ['短视频运营', '抖音变现', 'IP打造', '零基础', '实战课程'],
    price: '¥399',
    marketingCopy:
      '🔥30天掌握短视频赚钱秘诀！💰已有3000+学员月入过万！✨送价值1999元剪辑模板+永久社群！限时特惠仅需399元！',
    targetAudience: '宝妈、大学生、上班族、创业者',
    commissionRate: '50%',
    bestCategory: 'CPS佣金高',
  };

  // 大健康产品AI建议
  const healthSuggestions = {
    title: '【进口品质】深海鱼油软胶囊 Omega-3 护心脑 降血脂 中老年保健',
    description:
      '精选深海鱼类提取，每粒含EPA+DHA 1000mg，通过GMP认证。有效保护心脑血管健康，降低胆固醇，改善记忆力。适合中老年人、高血压人群、脑力工作者长期服用。',
    tags: ['深海鱼油', 'Omega-3', '心脑血管', '中老年保健', '进口品质'],
    price: '¥299',
    marketingCopy:
      '💊守护父母健康！深海鱼油Omega-3，护心脑降血脂！✅进口品质GMP认证，❤️孝心之选，买2送1限时优惠！',
    targetAudience: '中老年人、子女孝敬、健康养生人群',
    commissionRate: '35%',
    bestCategory: '高复购率',
  };

  // CPS产品AI建议
  const cpsSuggestions = {
    title: '【淘宝爆款】居家收纳神器 | 高佣金40% | 月销10万+ | 全网最低价',
    description:
      '淘宝/京东/拼多多三平台爆款，月销量10万+件，好评率99.8%。高佣金40%，单件佣金8-15元。产品质量过硬，复购率高，适合社群推广和朋友圈分享。',
    tags: ['淘宝联盟', '高佣金', '爆款产品', '居家收纳', 'CPS推广'],
    price: '¥39.9',
    marketingCopy:
      '🎁居家收纳必备神器！💰高佣金40%，月入过万不是梦！🔥全网最低价39.9元，已售10万+件！',
    targetAudience: '家庭主妇、精打细算人群、居家达人',
    commissionRate: '40%',
    bestCategory: 'CPS高佣',
  };

  const getCurrentSuggestions = () => {
    switch (productType) {
      case 'knowledge':
        return knowledgeSuggestions;
      case 'health':
        return healthSuggestions;
      case 'cps':
        return cpsSuggestions;
    }
  };

  const suggestions = getCurrentSuggestions();

  // 模拟AI生成
  const generateAIContent = () => {
    setIsAIProcessing(true);
    setTimeout(() => {
      setIsAIProcessing(false);
    }, 2000);
  };

  // 产品类型配置
  const productTypes = [
    {
      id: 'knowledge' as const,
      name: '知识付费',
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      description: '课程、培训、咨询服务',
      examples: ['短视频课程', '编程教程', '营销培训', '技能提升'],
      advantage: '高佣金50%+',
    },
    {
      id: 'health' as const,
      name: '大健康产品',
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      description: '保健品、医疗器械、养生产品',
      examples: ['深海鱼油', '维生素', '血压计', '养生茶'],
      advantage: '高复购率',
    },
    {
      id: 'cps' as const,
      name: 'CPS联盟',
      icon: Share2,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      description: '淘宝/京东/拼多多联盟商品',
      examples: ['日用百货', '家居用品', '数码配件', '服饰鞋包'],
      advantage: '零库存风险',
    },
  ];

  // 智能定价分析
  const pricingAnalysis = {
    knowledge: {
      market: { lowest: '¥299', average: '¥450', highest: '¥599' },
      recommendation: '¥399',
      reason: '略低于市场均价，吸引力强，佣金空间足',
      competitiveness: 88,
      profitMargin: '50%',
    },
    health: {
      market: { lowest: '¥199', average: '¥320', highest: '¥499' },
      recommendation: '¥299',
      reason: '符合大众心理价位，复购率高',
      competitiveness: 85,
      profitMargin: '35%',
    },
    cps: {
      market: { lowest: '¥29.9', average: '¥45', highest: '¥59.9' },
      recommendation: '¥39.9',
      reason: '全网最低价策略，走量为主',
      competitiveness: 92,
      profitMargin: '40%',
    },
  };

  const currentPricing = pricingAnalysis[productType];

  // 推广渠道推荐
  const channelRecommendations = {
    knowledge: [
      {
        name: '知识学习群',
        match: 95,
        conversion: 45,
        reason: '目标人群精准，购买意愿强',
      },
      {
        name: '职场交流群',
        match: 88,
        conversion: 38,
        reason: '提升技能需求旺盛',
      },
      {
        name: '宝妈社群',
        match: 82,
        conversion: 32,
        reason: '副业刚需，付费意愿高',
      },
    ],
    health: [
      {
        name: '中老年养生群',
        match: 96,
        conversion: 52,
        reason: '核心目标人群，复购率高',
      },
      {
        name: '孝心子女群',
        match: 90,
        conversion: 48,
        reason: '送礼刚需，客单价高',
      },
      {
        name: '健康管理群',
        match: 85,
        conversion: 40,
        reason: '健康意识强，长期消费',
      },
    ],
    cps: [
      {
        name: '居家生活群',
        match: 92,
        conversion: 35,
        reason: '日常需求，高频复购',
      },
      {
        name: '省钱优惠群',
        match: 90,
        conversion: 42,
        reason: '价格敏感，转化快',
      },
      {
        name: '朋友圈推广',
        match: 85,
        conversion: 28,
        reason: '熟人信任，传播快',
      },
    ],
  };

  const currentChannels = channelRecommendations[productType];

  return (
    <div className="space-y-6">
      {/* AI技术说明卡片 */}
      <Card className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Brain className="w-8 h-8 text-purple-600 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-purple-900 mb-2">AI智能上货系统 - 多模型融合技术</h3>
              <p className="text-purple-700 text-sm mb-4">
                采用{aiTechInfo.provider}架构，整合OpenAI GPT-4、Claude 3.5、通义千问等顶级AI模型，
                从商品分析、文案生成、图片优化到营销推广，全流程AI智能化处理
              </p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
                {aiTechInfo.models.map((model, index) => (
                  <div
                    key={index}
                    className="p-3 bg-white rounded-lg border border-purple-100"
                  >
                    <p className="text-xs text-purple-900 mb-1">{model.name}</p>
                    <p className="text-xs text-gray-600">{model.usage}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {aiTechInfo.features.map((feature, index) => (
                  <Badge key={index} className="bg-purple-100 text-purple-700">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 产品类型选择 */}
      <Card>
        <CardHeader>
          <CardTitle>选择产品类型</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {productTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = productType === type.id;
              return (
                <div
                  key={type.id}
                  onClick={() => setProductType(type.id)}
                  className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected
                      ? `${type.borderColor} ${type.bgColor} ring-2 ring-offset-2`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`${type.bgColor} ${type.color} w-12 h-12 rounded-lg flex items-center justify-center`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="mb-1">{type.name}</h4>
                      <Badge className={`${type.bgColor} ${type.color}`}>
                        {type.advantage}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {type.examples.map((example, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-gray-100 rounded">
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="basic">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="basic">基础信息</TabsTrigger>
          <TabsTrigger value="ai-optimize">AI优化</TabsTrigger>
          <TabsTrigger value="pricing">智能定价</TabsTrigger>
          <TabsTrigger value="content">内容生成</TabsTrigger>
          <TabsTrigger value="channels">推广渠道</TabsTrigger>
          <TabsTrigger value="materials">营销素材</TabsTrigger>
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
                      placeholder={
                        productType === 'knowledge'
                          ? '例如：短视频运营实战课程'
                          : productType === 'health'
                          ? '例如：深海鱼油软胶囊'
                          : '例如：居家收纳神器'
                      }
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
                  <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <div className="flex items-start gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-purple-900 mb-1">AI优化标题</p>
                        <p className="text-sm text-purple-700">{suggestions.title}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full mt-2">
                      应用AI标题
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>目标人群</Label>
                  <Input value={suggestions.targetAudience} readOnly />
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-blue-900">AI人群分析</span>
                    </div>
                    <p className="text-xs text-blue-700">
                      {productType === 'knowledge' &&
                        '该课程适合想提升副业收入的人群，付费意愿强'}
                      {productType === 'health' &&
                        '中老年保健品，子女孝敬和自购都是刚需，复购率高'}
                      {productType === 'cps' &&
                        '日常生活用品，价格实惠，适合社群快速推广'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>商品描述</Label>
                <Textarea rows={5} value={suggestions.description} readOnly />
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="p-2 bg-green-50 rounded text-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mx-auto mb-1" />
                    <p className="text-green-700">SEO优化</p>
                  </div>
                  <div className="p-2 bg-blue-50 rounded text-center">
                    <CheckCircle className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                    <p className="text-blue-700">痛点切入</p>
                  </div>
                  <div className="p-2 bg-purple-50 rounded text-center">
                    <CheckCircle className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                    <p className="text-purple-700">价值呈现</p>
                  </div>
                </div>
              </div>

              {productType === 'knowledge' && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="text-blue-900 mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    课程内容大纲（AI自动生成）
                  </h4>
                  <div className="space-y-2 text-sm text-blue-800">
                    <p>• 第1-5天：账号定位与内容规划</p>
                    <p>• 第6-15天：爆款视频创作技巧</p>
                    <p>• 第16-25天：流量增长与粉丝运营</p>
                    <p>• 第26-30天：变现模式与案例实操</p>
                  </div>
                </div>
              )}

              {productType === 'health' && (
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <h4 className="text-red-900 mb-3 flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    产品卖点（AI智能提炼）
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-red-800">
                    <div className="p-2 bg-white rounded">✓ 进口品质，GMP认证</div>
                    <div className="p-2 bg-white rounded">✓ EPA+DHA含量高</div>
                    <div className="p-2 bg-white rounded">✓ 护心脑降血脂</div>
                    <div className="p-2 bg-white rounded">✓ 中老年人必备</div>
                  </div>
                </div>
              )}

              {productType === 'cps' && (
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h4 className="text-purple-900 mb-3 flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    CPS推广优势（AI分析）
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-white rounded">
                      <p className="text-xs text-gray-600 mb-1">佣金比例</p>
                      <p className="text-lg text-purple-600">{suggestions.commissionRate}</p>
                    </div>
                    <div className="p-3 bg-white rounded">
                      <p className="text-xs text-gray-600 mb-1">月销量</p>
                      <p className="text-lg text-green-600">10万+</p>
                    </div>
                    <div className="p-3 bg-white rounded">
                      <p className="text-xs text-gray-600 mb-1">好评率</p>
                      <p className="text-lg text-blue-600">99.8%</p>
                    </div>
                    <div className="p-3 bg-white rounded">
                      <p className="text-xs text-gray-600 mb-1">单件佣金</p>
                      <p className="text-lg text-orange-600">¥8-15</p>
                    </div>
                  </div>
                </div>
              )}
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
                      {suggestions.tags.map((tag, index) => (
                        <Badge
                          key={index}
                          className="bg-purple-100 text-purple-700 cursor-pointer"
                        >
                          {tag}
                          <CheckCircle className="w-3 h-3 ml-1" />
                        </Badge>
                      ))}
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <Wand2 className="w-4 h-4 mr-2" />
                      AI重新生成标签
                    </Button>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <h4 className="text-sm text-purple-900 mb-2">标签优化建议</h4>
                    <ul className="space-y-1 text-xs text-purple-700">
                      {productType === 'knowledge' && (
                        <>
                          <li>• 包含"零基础"降低学习门槛</li>
                          <li>• 添加"实战"强调实用性</li>
                          <li>• "月入过万"刺激购买欲望</li>
                          <li>• 平台标签提升搜索曝光</li>
                        </>
                      )}
                      {productType === 'health' && (
                        <>
                          <li>• 强调"进口品质"增加信任</li>
                          <li>• "中老年"精准定位人群</li>
                          <li>• "护心脑"突出核心功效</li>
                          <li>• "GMP认证"建立专业形象</li>
                        </>
                      )}
                      {productType === 'cps' && (
                        <>
                          <li>• "高佣金"吸引推广者</li>
                          <li>• "爆款"增强信心</li>
                          <li>• "月销10万+"社会证明</li>
                          <li>• "全网最低价"价格优势</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  精准人群画像
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {productType === 'knowledge' && (
                    <>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">宝妈群体</span>
                          <span className="text-sm text-blue-600">35%</span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">副业刚需，时间灵活</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">上班族</span>
                          <span className="text-sm text-green-600">40%</span>
                        </div>
                        <div className="w-full bg-green-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '40%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">提升技能，增加收入</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">创业者</span>
                          <span className="text-sm text-purple-600">25%</span>
                        </div>
                        <div className="w-full bg-purple-200 rounded-full h-2">
                          <div
                            className="bg-purple-600 h-2 rounded-full"
                            style={{ width: '25%' }}
                          />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">学习引流变现</p>
                      </div>
                    </>
                  )}

                  {productType === 'health' && (
                    <>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">中老年自购</span>
                          <span className="text-sm text-red-600">45%</span>
                        </div>
                        <div className="w-full bg-red-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{ width: '45%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">健康意识强，长期复购</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">子女孝敬</span>
                          <span className="text-sm text-orange-600">40%</span>
                        </div>
                        <div className="w-full bg-orange-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full" style={{ width: '40%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">送礼刚需，客单价高</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">养生人群</span>
                          <span className="text-sm text-green-600">15%</span>
                        </div>
                        <div className="w-full bg-green-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '15%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">预防保健，品质要求高</p>
                      </div>
                    </>
                  )}

                  {productType === 'cps' && (
                    <>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">家庭主妇</span>
                          <span className="text-sm text-purple-600">50%</span>
                        </div>
                        <div className="w-full bg-purple-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full" style={{ width: '50%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">居家刚需，高频复购</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">精打细算人群</span>
                          <span className="text-sm text-blue-600">30%</span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '30%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">价格敏感，转化快</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">居家达人</span>
                          <span className="text-sm text-green-600">20%</span>
                        </div>
                        <div className="w-full bg-green-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '20%' }} />
                        </div>
                        <p className="text-xs text-gray-600 mt-2">追求品质生活</p>
                      </div>
                    </>
                  )}

                  <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg mt-4">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-900 mb-1">
                          <strong>AI营销建议：</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          {productType === 'knowledge' &&
                            '主打宝妈和上班族市场，文案强调"时间自由"和"副业增收"'}
                          {productType === 'health' &&
                            '定位中老年人群和孝心子女，强调"健康守护"和"孝心之选"'}
                          {productType === 'cps' &&
                            '聚焦家庭主妇和省钱人群，突出"性价比"和"实用性"'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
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
                    <Label>市场价格区间分析</Label>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">市场最低价</span>
                        <span className="text-sm">{currentPricing.market.lowest}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded">
                        <span className="text-sm text-blue-900">市场平均价</span>
                        <span className="text-sm text-blue-900">
                          {currentPricing.market.average}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">市场最高价</span>
                        <span className="text-sm">{currentPricing.market.highest}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-green-600" />
                      <h4 className="text-green-900">AI推荐价格</h4>
                    </div>
                    <p className="text-3xl text-green-600 mb-2">
                      {currentPricing.recommendation}
                    </p>
                    <p className="text-sm text-green-700 mb-3">{currentPricing.reason}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-white rounded">
                        <p className="text-gray-600 mb-1">竞争力评分</p>
                        <p className="text-green-600">{currentPricing.competitiveness}分</p>
                      </div>
                      <div className="p-2 bg-white rounded">
                        <p className="text-gray-600 mb-1">
                          {productType === 'cps' ? '佣金比例' : '利润率'}
                        </p>
                        <p className="text-green-600">{currentPricing.profitMargin}</p>
                      </div>
                    </div>
                  </div>

                  {productType !== 'cps' && (
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h5 className="text-sm text-yellow-900 mb-2">定价策略建议</h5>
                      <ul className="space-y-1 text-xs text-yellow-800">
                        {productType === 'knowledge' && (
                          <>
                            <li>• 首发优惠价吸引种子用户</li>
                            <li>• 后期可调整至¥499正常价</li>
                            <li>• 配合限时优惠提升紧迫感</li>
                          </>
                        )}
                        {productType === 'health' && (
                          <>
                            <li>• 买2送1策略提升客单价</li>
                            <li>• 会员价¥269增加粘性</li>
                            <li>• 节假日礼盒装可提价至¥399</li>
                          </>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  最佳上架时机
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="text-orange-900 mb-3">AI推荐上架时间</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">最佳日期</span>
                        <span className="text-orange-600">
                          {productType === 'knowledge'
                            ? '周二/周三'
                            : productType === 'health'
                            ? '周六/周日'
                            : '周五'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">最佳时段</span>
                        <span className="text-orange-600">
                          {productType === 'knowledge'
                            ? '19:00-21:00'
                            : productType === 'health'
                            ? '09:00-11:00'
                            : '15:00-17:00'}
                        </span>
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
                        <p className="text-xs text-blue-700">
                          {productType === 'knowledge' &&
                            '周中晚上是上班族学习充电的黄金时间，付费意愿最强'}
                          {productType === 'health' &&
                            '周末上午中老年人群活跃度最高，有时间了解产品'}
                          {productType === 'cps' &&
                            '周五下午用户开始规划周末采购，转化率提升35%'}
                        </p>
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
                        <p className="text-xs text-green-700">
                          {productType === 'knowledge' &&
                            '预计24小时内获得800+浏览，转化率预估18-25%'}
                          {productType === 'health' &&
                            '预计48小时内获得600+浏览，转化率预估25-35%'}
                          {productType === 'cps' &&
                            '预计24小时内获得1500+浏览，转化率预估12-18%'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    设置定时上架
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 内容生成 */}
        <TabsContent value="content" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                AI内容生成器
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-yellow-600" />
                    <h4 className="text-yellow-900">AI营销文案</h4>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{suggestions.marketingCopy}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <RefreshCw className="w-3 h-3 mr-2" />
                      重新生成
                    </Button>
                    <Button size="sm" className="flex-1">
                      复制文案
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button variant="outline" className="h-auto py-3">
                    <div className="text-center">
                      <p className="text-sm mb-1">🔥</p>
                      <p className="text-xs">热销爆款</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto py-3">
                    <div className="text-center">
                      <p className="text-sm mb-1">💰</p>
                      <p className="text-xs">限时优惠</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto py-3">
                    <div className="text-center">
                      <p className="text-sm mb-1">❤️</p>
                      <p className="text-xs">情感共鸣</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto py-3">
                    <div className="text-center">
                      <p className="text-sm mb-1">✨</p>
                      <p className="text-xs">高端品质</p>
                    </div>
                  </Button>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h5 className="text-sm text-blue-900 mb-2 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      朋友圈文案
                    </h5>
                    <p className="text-xs text-gray-700 mb-2">
                      {productType === 'knowledge' &&
                        '💻【30天变现训练营】从0到月入3万的短视频运营秘诀！已有3000+学员成功上岸💰 限时特惠仅需399元，送全套模板+永久社群！🎁'}
                      {productType === 'health' &&
                        '❤️【孝心之选】给爸妈买的深海鱼油到了！进口品质，护心脑降血脂💊 中老年人必备保健品，买2送1超划算！'}
                      {productType === 'cps' &&
                        '🏠居家收纳神器太好用了！39.9元解决所有收纳难题✨ 月销10万+件，好评如潮！限时高佣40%，自用省钱分享赚钱💰'}
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      一键复制
                    </Button>
                  </div>

                  <div className="p-3 bg-green-50 rounded-lg">
                    <h5 className="text-sm text-green-900 mb-2 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      社群推广文案
                    </h5>
                    <p className="text-xs text-gray-700 mb-2">
                      {productType === 'knowledge' &&
                        '【新课上线】短视频运营实战训练营开班啦！🔥\n✅ 零基础也能学会\n✅ 30天系统化学习\n✅ 3000+学员成功案例\n✅ 送全套模板+永久社群\n💰限时优惠399元（原价599元）\n👉点击链接立即报名'}
                      {productType === 'health' &&
                        '【健康推荐】深海鱼油软胶囊，守护爸妈健康！❤️\n✅ 进口品质，GMP认证\n✅ EPA+DHA含量高\n✅ 护心脑降血脂\n✅ 中老年人必备\n🎁买2送1，仅需299元\n👉孝心不等待，立即下单'}
                      {productType === 'cps' &&
                        '【爆款推荐】居家收纳神器，月销10万+件！🏠\n✅ 全网最低价39.9元\n✅ 好评率99.8%\n✅ 高佣金40%\n✅ 实用又省钱\n💰自用分享两不误\n👉点击链接立即购买'}
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      一键复制
                    </Button>
                  </div>

                  {productType === 'knowledge' && (
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <h5 className="text-sm text-purple-900 mb-2 flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        短视频脚本
                      </h5>
                      <div className="text-xs text-gray-700 space-y-1 mb-2">
                        <p>
                          <strong>开场（0-3秒）：</strong>
                          "还在为副业发愁？30天让你月入3万！"
                        </p>
                        <p>
                          <strong>痛点（3-8秒）：</strong>
                          展示学员收益截图，对比前后变化
                        </p>
                        <p>
                          <strong>解决方案（8-15秒）：</strong>
                          课程大纲快速展示，强调系统化学习
                        </p>
                        <p>
                          <strong>结尾（15-20秒）：</strong>
                          限时优惠+赠品，引导下单
                        </p>
                      </div>
                      <Button size="sm" variant="outline" className="w-full">
                        生成完整脚本
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 推广渠道 */}
        <TabsContent value="channels" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-600" />
                AI智能推广渠道匹配
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentChannels.map((channel, index) => (
                  <div key={index} className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <h4 className="text-sm text-gray-900 mb-3">{channel.name}</h4>
                    <div className="space-y-2 mb-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">匹配度</span>
                          <span className="text-xs text-blue-600">{channel.match}%</span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-1.5">
                          <div
                            className="bg-blue-600 h-1.5 rounded-full"
                            style={{ width: `${channel.match}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">预计转化率</span>
                          <span className="text-xs text-green-600">{channel.conversion}%</span>
                        </div>
                        <div className="w-full bg-green-200 rounded-full h-1.5">
                          <div
                            className="bg-green-600 h-1.5 rounded-full"
                            style={{ width: `${channel.conversion}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-700 mb-3">{channel.reason}</p>
                    <Button size="sm" className="w-full">
                      立即推送
                    </Button>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <h4 className="text-purple-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI推广策略建议
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  {productType === 'knowledge' && (
                    <>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第一步：种子用户</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          先推送给知识学习群，收集好评和案例
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第二步：社交裂变</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          用学员案例在职场群和宝妈群传播
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第三步：朋友圈爆破</strong>
                        </p>
                        <p className="text-xs text-gray-700">学员晒收益，引发FOMO效应</p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第四步：持续运营</strong>
                        </p>
                        <p className="text-xs text-gray-700">社群每日打卡，增强粘性</p>
                      </div>
                    </>
                  )}

                  {productType === 'health' && (
                    <>
                      <div className="p-3 bg-white rounded">
                        <p className="text-red-900 mb-1">
                          <strong>第一步：信任建立</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          养生群分享健康知识，建立专业形象
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-red-900 mb-1">
                          <strong>第二步：产品推荐</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          结合健康痛点，软性植入产品
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-red-900 mb-1">
                          <strong>第三步：案例见证</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          真实用户反馈，增强购买信心
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-red-900 mb-1">
                          <strong>第四步：复购维护</strong>
                        </p>
                        <p className="text-xs text-gray-700">定期回访，促进长期复购</p>
                      </div>
                    </>
                  )}

                  {productType === 'cps' && (
                    <>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第一步：自用晒单</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          朋友圈真实使用体验，建立信任
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第二步：社群推广</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          居家生活群、省钱群快速传播
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第三步：限时促销</strong>
                        </p>
                        <p className="text-xs text-gray-700">
                          强调高佣金，吸引分销推广
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded">
                        <p className="text-purple-900 mb-1">
                          <strong>第四步：持续上新</strong>
                        </p>
                        <p className="text-xs text-gray-700">保持活跃度，建立购物习惯</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 营销素材 */}
        <TabsContent value="materials" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-purple-600" />
                AI营销素材生成
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-purple-400 transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-2">上传产品图片</p>
                    <p className="text-xs text-gray-500">AI将自动优化并生成多种营销素材</p>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <h4 className="text-sm text-purple-900 mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      AI图片处理能力
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-white rounded text-center">
                        <p className="text-purple-600">背景去除</p>
                      </div>
                      <div className="p-2 bg-white rounded text-center">
                        <p className="text-purple-600">智能裁剪</p>
                      </div>
                      <div className="p-2 bg-white rounded text-center">
                        <p className="text-purple-600">添加水印</p>
                      </div>
                      <div className="p-2 bg-white rounded text-center">
                        <p className="text-purple-600">尺寸优化</p>
                      </div>
                      <div className="p-2 bg-white rounded text-center">
                        <p className="text-purple-600">促销标签</p>
                      </div>
                      <div className="p-2 bg-white rounded text-center">
                        <p className="text-purple-600">海报生成</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm">AI自动生成素材预览</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg p-4 flex items-center justify-center">
                      <p className="text-xs text-center text-gray-700">朋友圈海报</p>
                    </div>
                    <div className="aspect-square bg-gradient-to-br from-green-100 to-blue-100 rounded-lg p-4 flex items-center justify-center">
                      <p className="text-xs text-center text-gray-700">社群宣传图</p>
                    </div>
                    <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 rounded-lg p-4 flex items-center justify-center">
                      <p className="text-xs text-center text-gray-700">详情页长图</p>
                    </div>
                    <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-4 flex items-center justify-center">
                      <p className="text-xs text-center text-gray-700">短视频封面</p>
                    </div>
                  </div>
                  <Button className="w-full">
                    <Wand2 className="w-4 h-4 mr-2" />
                    AI一键生成全套素材
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 底部操作栏 */}
      <Card className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-gray-900 mb-1">AI优化完成</h4>
              <p className="text-sm text-gray-600">
                {productType === 'knowledge' && '知识付费产品已完成智能优化，可以上架推广'}
                {productType === 'health' && '大健康产品已完成智能优化，可以上架推广'}
                {productType === 'cps' && 'CPS联盟产品已完成智能优化，可以上架推广'}
              </p>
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
