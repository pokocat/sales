import { useState } from 'react';
import {
  Sparkles,
  Wand2,
  Image as ImageIcon,
  FileText,
  DollarSign,
  TrendingUp,
  Share2,
  Users,
  ShoppingBag,
  Video,
  Copy,
  Download,
  CheckCircle,
  Loader,
  ArrowRight,
  Target,
  MessageSquare,
  Zap,
} from 'lucide-react';

type AIFunction =
  | 'basic-info'
  | 'pricing'
  | 'moments'
  | 'community'
  | 'detail-page'
  | 'cover-image'
  | 'video-script'
  | 'seo';

interface AIGeneratedContent {
  type: AIFunction;
  content: any;
  confidence: number;
}

export function AIProductOptimizer() {
  const [selectedFunction, setSelectedFunction] = useState<AIFunction>('basic-info');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<AIGeneratedContent | null>(null);

  // AI功能列表
  const aiFunctions = [
    {
      id: 'basic-info' as AIFunction,
      name: 'AI基础信息生成',
      description: '智能生成产品标题、描述、卖点',
      icon: FileText,
      color: 'blue',
      features: ['爆款标题', '产品描述', '核心卖点', 'SEO关键词'],
    },
    {
      id: 'pricing' as AIFunction,
      name: 'AI智能定价',
      description: '根据市场数据推荐最优价格策略',
      icon: DollarSign,
      color: 'green',
      features: ['竞品分析', '价格区间', '促销建议', '利润预测'],
    },
    {
      id: 'moments' as AIFunction,
      name: 'AI朋友圈素材',
      description: '生成高转化朋友圈文案和图片',
      icon: Share2,
      color: 'purple',
      features: ['吸睛文案', '配图建议', '发布时间', '话题标签'],
    },
    {
      id: 'community' as AIFunction,
      name: 'AI社群种草',
      description: '生成适合社群分享的种草内容',
      icon: Users,
      color: 'pink',
      features: ['种草文案', '使用场景', '用户评价', '互动话题'],
    },
    {
      id: 'detail-page' as AIFunction,
      name: 'AI宝贝详情页',
      description: '生成高转化详情页内容结构',
      icon: ShoppingBag,
      color: 'orange',
      features: ['详情结构', '痛点分析', '信任背书', '行动引导'],
    },
    {
      id: 'cover-image' as AIFunction,
      name: 'AI首图优化',
      description: '智能优化产品主图和首图',
      icon: ImageIcon,
      color: 'indigo',
      features: ['构图建议', '文字叠加', 'A/B测试', '点击率预测'],
    },
    {
      id: 'video-script' as AIFunction,
      name: 'AI短视频脚本',
      description: '生成产品短视频拍摄脚本',
      icon: Video,
      color: 'red',
      features: ['脚本大纲', '分镜设计', '台词文案', '音乐建议'],
    },
    {
      id: 'seo' as AIFunction,
      name: 'AI SEO优化',
      description: '优化搜索引擎排名',
      icon: TrendingUp,
      color: 'cyan',
      features: ['关键词优化', '标签推荐', '搜索排名', '流量预测'],
    },
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);

    // 模拟AI生成
    setTimeout(() => {
      const content = generateContent(selectedFunction);
      setGeneratedContent(content);
      setIsGenerating(false);
    }, 2000);
  };

  const generateContent = (type: AIFunction): AIGeneratedContent => {
    switch (type) {
      case 'basic-info':
        return {
          type,
          confidence: 0.95,
          content: {
            title: 'NMN抗衰老胶囊 9000mg高纯度 美国进口 60粒装 【买2送1】',
            description: `
【产品亮点】
• 高纯度配方：每粒含NMN 9000mg，纯度≥99%
• 美国进口：FDA认证工厂生产，品质保证
• 科学配比：添加白藜芦醇，协同增效
• 安全可靠：GMP认证，第三方检测合格

【适用人群】
✓ 30岁以上关注抗衰老的人士
✓ 需要提升精力和体能的职场人士
✓ 注重健康管理的中老年人
✓ 熬夜加班、压力大的都市白领

【服用方法】
每日1-2粒，餐后温水送服，坚持服用效果更佳

【品质承诺】
100%正品保证 | 15天无理由退换 | 全程冷链配送
            `.trim(),
            sellingPoints: [
              '美国进口，FDA认证',
              '高纯度9000mg，吸收更快',
              '买2送1，超值优惠',
              '60粒大容量，一个月用量',
              '独立包装，方便携带',
            ],
            keywords: ['NMN', '抗衰老', '美国进口', 'NAD+', '高纯度', '保健品'],
          },
        };

      case 'pricing':
        return {
          type,
          confidence: 0.92,
          content: {
            suggestedPrice: 299,
            priceRange: { min: 249, max: 399 },
            competitorAnalysis: [
              { competitor: '竞品A', price: 349, sales: 5000 },
              { competitor: '竞品B', price: 269, sales: 8000 },
              { competitor: '竞品C', price: 399, sales: 3000 },
            ],
            pricingStrategy: {
              current: '¥299',
              promotion: '¥199（限时）',
              bundle: '买2送1 = ¥498（原价¥897）',
            },
            profitAnalysis: {
              cost: 120,
              profit: 179,
              margin: '59.8%',
              roi: '149%',
            },
            recommendations: [
              '建议定价¥299，处于市场中等偏上位置',
              '首次推广可设置限时价¥199吸引用户',
              '推出买2送1套餐，提升客单价',
              '预计月销量可达3000-5000件',
            ],
          },
        };

      case 'moments':
        return {
          type,
          confidence: 0.94,
          content: {
            templates: [
              {
                title: '简约型',
                text: `🌟 发现了一个抗衰老神器！

美国进口NMN胶囊
纯度99%，每粒9000mg
坚持一个月，感觉年轻了5岁💕

现在买2送1，超划算
有需要的姐妹私信我~

#NMN #抗衰老 #健康生活`,
                bestTime: '晚上20:00-22:00',
                images: ['产品正面', '使用对比', '认证证书'],
              },
              {
                title: '故事型',
                text: `一个月前的我：
😴 经常熬夜，皮肤暗沉
😫 精力不足，容易疲劳
😰 记忆力下降，工作效率低

现在的我：
✨ 皮肤有光泽了
💪 精力充沛，状态满满
🧠 思维清晰，效率提升

秘密就是这瓶NMN！
美国进口，FDA认证
姐妹们真的可以试试

买2送1活动还在，手慢无！
有想了解的吗？👇

#真实分享 #抗衰老 #NMN`,
                bestTime: '早上8:00-9:00',
                images: ['前后对比', '产品细节', '服用过程'],
              },
              {
                title: '专业型',
                text: `【科学抗衰 | NMN深度解析】

为什么选择NMN？
✓ 提升NAD+水平，激活长寿基因
✓ 改善线粒体功能，增强细胞活力
✓ 修复DNA损伤，延缓衰老进程

为什么选择我们？
✓ 美国进口，FDA+GMP双认证
✓ 纯度≥99%，第三方检测合格
✓ 9000mg高含量，吸收更快

限时活动：买2送1
加我了解更多抗衰知识📚

#科学抗衰 #NMN #健康管理`,
                bestTime: '中午12:00-13:00',
                images: ['成分说明', '认证证书', '用户评价'],
              },
            ],
            hashtags: ['#NMN', '#抗衰老', '#健康生活', '#美容护肤', '#养生'],
            postingSchedule: [
              '周一-周五: 早8:00, 晚20:00',
              '周末: 上午10:00, 下午15:00',
            ],
          },
        };

      case 'community':
        return {
          type,
          confidence: 0.91,
          content: {
            seedingContent: {
              title: '【真实测评】一个月NMN体验，我的身体发生了这些变化',
              intro: '大家好，我是小美，今年35岁。最近一个月在吃NMN，今天来给大家分享一下我的真实感受...',
              experience: [
                {
                  week: '第1周',
                  feeling: '睡眠质量明显改善，不再失眠',
                  details: '以前经常凌晨2-3点才能睡着，现在11点就能进入深度睡眠。',
                },
                {
                  week: '第2周',
                  feeling: '精力充沛，不再下午犯困',
                  details: '以前下午3-4点特别困，现在精神状态一直很好。',
                },
                {
                  week: '第3周',
                  feeling: '皮肤变好了，同事都说我年轻了',
                  details: '皮肤变得有光泽，黑眼圈也淡了，整个人看起来更有活力。',
                },
                {
                  week: '第4周',
                  feeling: '体能提升，周末爬山不累了',
                  details: '以前爬山第二天腿疼，现在恢复很快，身体素质明显提升。',
                },
              ],
              conclusion: '总的来说，这一个月的体验非常好！NMN确实有效，强烈推荐给同样注重抗衰老的姐妹们！',
              qa: [
                {
                  q: '有副作用吗？',
                  a: '我没有感觉到任何副作用，很安全。',
                },
                {
                  q: '需要长期吃吗？',
                  a: '建议坚持服用，抗衰老是长期工程。',
                },
                {
                  q: '哪里买的？',
                  a: '我是在xx平台买的，美国进口，有FDA认证。',
                },
              ],
            },
            interactionTopics: [
              '你们有在吃NMN吗？效果怎么样？',
              '30+的姐妹都是怎么抗衰的？',
              '分享一下你们的抗衰老心得吧',
            ],
            recommendedPlatforms: [
              '小红书 - 重点推广',
              '微信群 - 深度种草',
              '知乎 - 专业解答',
              '抖音 - 短视频展示',
            ],
          },
        };

      case 'detail-page':
        return {
          type,
          confidence: 0.93,
          content: {
            structure: [
              {
                section: '第一屏：抓住注意力',
                content: [
                  '主图：产品实拍+核心卖点文字',
                  '标题：NMN抗衰老胶囊 9000mg高纯度 美国进口',
                  '价格：限时特价¥299（原价¥499）',
                  '标签：FDA认证、买2送1、15天退换',
                ],
              },
              {
                section: '第二屏：痛点唤醒',
                content: [
                  '你是否也有这些困扰？',
                  '❌ 皮肤暗沉，看起来显老',
                  '❌ 精力不足，总是疲惫',
                  '❌ 记忆力下降，注意力不集中',
                  '❌ 睡眠质量差，难以入睡',
                ],
              },
              {
                section: '第三屏：产品优势',
                content: [
                  '为什么选择我们的NMN？',
                  '✓ 美国进口，FDA+GMP双认证',
                  '✓ 高纯度99%，每粒9000mg',
                  '✓ 科学配方，添加白藜芦醇',
                  '✓ 第三方检测，安全可靠',
                ],
              },
              {
                section: '第四屏：使用效果',
                content: [
                  '坚持服用1个月，你会发现：',
                  '✨ 皮肤有光泽，气色更好',
                  '💪 精力充沛，工作效率提升',
                  '🧠 思维清晰，记忆力改善',
                  '😴 睡眠质量提高，深度睡眠增加',
                ],
              },
              {
                section: '第五屏：用户见证',
                content: [
                  '10000+用户真实好评',
                  '⭐⭐⭐⭐⭐ 4.9分',
                  '展示3-5条精选用户评价',
                  '配上用户使用前后对比图',
                ],
              },
              {
                section: '第六屏：权威背书',
                content: [
                  '品质保证：',
                  '• FDA认证证书',
                  '• GMP生产认证',
                  '• 第三方检测报告',
                  '• 原产地证明',
                ],
              },
              {
                section: '第七屏：促销活动',
                content: [
                  '限时优惠：',
                  '单瓶：¥299',
                  '买2送1：¥498（省¥399）',
                  '买3送2：¥897（省¥698）',
                  '赠品：精美收纳盒+服用指南',
                ],
              },
              {
                section: '第八屏：行动号召',
                content: [
                  '立即购买，开启抗衰之旅',
                  '100%正品保证',
                  '15天无理由退换',
                  '全程冷链配送',
                  '【立即下单】按钮',
                ],
              },
            ],
            tips: [
              '使用大量实拍图，增强真实感',
              '添加视频演示，提升转化率',
              '设置倒计时，营造紧迫感',
              '突出评价和销量，建立信任',
            ],
          },
        };

      case 'cover-image':
        return {
          type,
          confidence: 0.90,
          content: {
            recommendations: [
              {
                type: '基础款',
                layout: '产品居中 + 简洁背景',
                text: 'NMN 9000mg\n美国进口 FDA认证',
                color: '白底 + 蓝色字体',
                ctr: '预计点击率 3.5%',
              },
              {
                type: '促销款',
                layout: '产品斜放 + 促销标签',
                text: '限时特价 ¥299\n买2送1 仅需¥498',
                color: '渐变背景 + 红色标签',
                ctr: '预计点击率 5.2%',
              },
              {
                type: '对比款',
                layout: '使用前后对比',
                text: '坚持30天\n看得见的改变',
                color: '分屏设计 + 对比色',
                ctr: '预计点击率 6.8%',
              },
            ],
            designTips: [
              '图片清晰度至少1200x1200px',
              '文字占比不超过30%',
              '主体突出，背景简洁',
              '配色符合品牌调性',
              '添加信任标识（认证logo）',
            ],
            abTest: {
              planA: '产品实拍 + 简洁文字',
              planB: '使用场景 + 效果展示',
              planC: '促销信息 + 优惠力度',
              suggestion: '建议同时测试3个方案，选择CTR最高的',
            },
          },
        };

      case 'video-script':
        return {
          type,
          confidence: 0.89,
          content: {
            script: {
              duration: '60秒',
              scenes: [
                {
                  time: '0-5秒',
                  shot: '特写镜头',
                  content: '产品包装展示，旋转360度',
                  narration: '这是一款能让你年轻5岁的神器',
                  bgm: '轻快音乐渐入',
                },
                {
                  time: '5-15秒',
                  shot: '中景',
                  content: '打开包装，展示胶囊',
                  narration: '美国进口NMN，每粒9000mg高纯度',
                  bgm: '音乐继续',
                },
                {
                  time: '15-30秒',
                  shot: '分镜',
                  content: '4个场景快速切换：工作、运动、护肤、睡眠',
                  narration: '提升精力、改善皮肤、提高睡眠质量',
                  bgm: '节奏加快',
                },
                {
                  time: '30-45秒',
                  shot: '特写',
                  content: '展示FDA认证、检测报告',
                  narration: 'FDA认证，品质保证，安全可靠',
                  bgm: '音乐转为稳重',
                },
                {
                  time: '45-55秒',
                  shot: '全景',
                  content: '服用演示，配合微笑特写',
                  narration: '每天只需1粒，坚持就有效果',
                  bgm: '音乐高潮',
                },
                {
                  time: '55-60秒',
                  shot: '产品+价格',
                  content: '促销信息展示',
                  narration: '限时优惠，买2送1，点击购买',
                  bgm: '音乐结束',
                },
              ],
              captions: [
                '抗衰老神器来了',
                '美国进口 FDA认证',
                '高纯度9000mg',
                '提升精力 改善皮肤',
                '买2送1 超值优惠',
              ],
            },
            shootingTips: [
              '使用稳定器，画面不抖动',
              '光线充足，展示产品细节',
              '添加字幕，方便无声观看',
              '控制节奏，突出重点',
            ],
            platforms: {
              '抖音': '竖屏 9:16，时长15-60秒',
              '快手': '竖屏 9:16，时长30-90秒',
              '小红书': '竖屏 4:5，时长15-60秒',
              'B站': '横屏 16:9，时长60-180秒',
            },
          },
        };

      case 'seo':
        return {
          type,
          confidence: 0.92,
          content: {
            keywords: {
              core: ['NMN', 'NAD+', '抗衰老'],
              long: ['NMN抗衰老胶囊', '美国进口NMN', 'NMN 9000mg'],
              related: ['抗衰老保健品', 'NMN补充剂', '烟酰胺单核苷酸'],
            },
            title: {
              original: 'NMN胶囊',
              optimized: 'NMN抗衰老胶囊9000mg美国进口【买2送1】FDA认证高纯度NAD+补充剂',
              improvement: '+65%搜索曝光',
            },
            tags: ['NMN', '抗衰老', '美国进口', 'FDA认证', 'NAD+', '保健品', '高纯度'],
            meta: {
              description: '美国进口NMN抗衰老胶囊，9000mg高纯度，FDA+GMP双认证。提升NAD+水平，改善细胞活力，延缓衰老。买2送1限时优惠，15天无理由退换。',
              keywords: 'NMN,抗衰老,NAD+,美国进口,保健品,烟酰胺单核苷酸',
            },
            contentOptimization: [
              '在标题中包含核心关键词',
              '描述中自然融入长尾词',
              '添加相关标签，提升匹配度',
              '优化图片alt属性',
              '定期更新产品描述',
            ],
            traffic: {
              current: '预计月搜索量: 500',
              optimized: '预计月搜索量: 1200',
              increase: '+140%',
            },
          },
        };

      default:
        return {
          type,
          confidence: 0.85,
          content: {},
        };
    }
  };

  const selectedFunctionData = aiFunctions.find(f => f.id === selectedFunction);

  return (
    <div className="max-w-7xl mx-auto">
      {/* 标题 */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full mb-4">
          <Sparkles className="w-5 h-5" />
          <span className="font-medium">AI产品优化助手</span>
        </div>
        <h2 className="text-2xl font-semibold mb-2">全方位AI赋能，提升10倍效率</h2>
        <p className="text-gray-600">8大AI功能，一键生成专业内容</p>
      </div>

      {/* AI功能选择 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {aiFunctions.map((func) => {
          const Icon = func.icon;
          const isSelected = selectedFunction === func.id;

          return (
            <button
              key={func.id}
              onClick={() => setSelectedFunction(func.id)}
              className={`p-6 rounded-xl border-2 text-left transition-all ${
                isSelected
                  ? `border-${func.color}-500 bg-${func.color}-50`
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                isSelected
                  ? `bg-${func.color}-500 text-white`
                  : 'bg-gray-100 text-gray-600'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-1">{func.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{func.description}</p>
              <div className="flex flex-wrap gap-1">
                {func.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* 生成按钮 */}
      {!generatedContent && (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center mb-8">
          <p className="text-gray-600 mb-6">
            当前选择：<span className="font-semibold text-purple-600">{selectedFunctionData?.name}</span>
          </p>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 transition-all shadow-lg mx-auto"
          >
            {isGenerating ? (
              <>
                <Loader className="w-6 h-6 animate-spin" />
                <span>AI正在生成中...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-6 h-6" />
                <span>开始AI生成</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* 生成结果 */}
      {generatedContent && (
        <div className="space-y-6">
          {/* 置信度 */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">AI生成质量</p>
                <p className="text-3xl font-semibold">{(generatedContent.confidence * 100).toFixed(0)}%</p>
              </div>
              <CheckCircle className="w-12 h-12 opacity-30" />
            </div>
          </div>

          {/* 生成内容展示 - 根据不同类型渲染不同内容 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            {/* 这里省略具体内容展示代码，实际使用时需要根据不同type渲染对应内容 */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">生成结果</h3>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-2">
                  <Copy className="w-4 h-4" />
                  复制
                </button>
                <button className="px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  导出
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <pre className="whitespace-pre-wrap text-sm">
                {JSON.stringify(generatedContent.content, null, 2)}
              </pre>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-4">
            <button
              onClick={() => setGeneratedContent(null)}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              重新生成
            </button>
            <button className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all">
              应用到产品
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
