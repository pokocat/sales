import { useState } from 'react';
import {
  Sparkles,
  Wand2,
  CheckCircle,
  AlertCircle,
  Loader2,
  Image as ImageIcon,
  FileText,
  Video,
  DollarSign,
  Package,
  MessageSquare,
  Users,
  ShoppingCart,
  Info,
  TrendingUp,
  Zap,
  Target,
  BarChart3,
  ArrowRight,
  X,
  RefreshCw,
  Download,
  Eye,
  Clock,
  Star,
  Award,
  Lightbulb,
  Activity,
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface AIOptimizationEngineProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  productName: string;
  currentScores: {
    basicInfo: number;
    mainImages: number;
    detailImages: number;
    momentsMaterial: number;
    communityMaterial: number;
    pricingStrategy: number;
    productVideo: number;
    skuInfo: number;
  };
}

interface OptimizationTask {
  id: string;
  dimension: string;
  icon: any;
  name: string;
  currentScore: number;
  targetScore: number;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  estimatedTime: string;
  improvements: string[];
  aiActions: string[];
}

export function AIOptimizationEngine({
  isOpen,
  onClose,
  productId,
  productName,
  currentScores,
}: AIOptimizationEngineProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'dimensions' | 'preview'>('overview');
  const [selectedDimensions, setSelectedDimensions] = useState<string[]>([
    'basicInfo',
    'mainImages',
    'detailImages',
    'momentsMaterial',
    'communityMaterial',
    'pricingStrategy',
    'productVideo',
    'skuInfo',
  ]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationProgress, setOptimizationProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);

  if (!isOpen) return null;

  // 计算总体分数
  const calculateTotalScore = (scores: typeof currentScores) => {
    const values = Object.values(scores);
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  };

  const totalScore = calculateTotalScore(currentScores);

  // 优化任务列表
  const optimizationTasks: OptimizationTask[] = [
    {
      id: 'basicInfo',
      dimension: 'basicInfo',
      icon: FileText,
      name: '基础信息完整度',
      currentScore: currentScores.basicInfo,
      targetScore: 95,
      priority: currentScores.basicInfo < 70 ? 'high' : 'medium',
      status: 'pending',
      estimatedTime: '2分钟',
      improvements: [
        'AI智能生成产品标题（SEO优化）',
        '自动填充产品属性和参数',
        '生成产品卖点和特色描述',
        '补充品牌故事和背景',
      ],
      aiActions: [
        '分析市场热词生成优化标题',
        '智能提取产品核心卖点',
        '自动补充缺失的必填项',
      ],
    },
    {
      id: 'mainImages',
      dimension: 'mainImages',
      icon: ImageIcon,
      name: '主图素材完整度',
      currentScore: currentScores.mainImages,
      targetScore: 95,
      priority: currentScores.mainImages < 70 ? 'high' : 'medium',
      status: 'pending',
      estimatedTime: '5分钟',
      improvements: [
        'AI智能抠图去背景',
        '自动添加营销文案水印',
        '生成多角度展示图',
        '智能裁剪和尺寸优化',
        '添加产品标签和促销信息',
      ],
      aiActions: [
        '一键生成5张主图',
        '智能添加场景化背景',
        '自动优化图片质量',
      ],
    },
    {
      id: 'detailImages',
      dimension: 'detailImages',
      icon: Package,
      name: '详情页完整度',
      currentScore: currentScores.detailImages,
      targetScore: 90,
      priority: currentScores.detailImages < 60 ? 'high' : 'low',
      status: 'pending',
      estimatedTime: '8分钟',
      improvements: [
        'AI生成详情页框架结构',
        '自动排版产品参数表',
        '生成使用场景图文',
        '添加对比说明和证书',
        '生成FAQ常见问题',
      ],
      aiActions: [
        '智能生成详情页模板',
        '自动添加卖点图示',
        '生成产品对比表',
      ],
    },
    {
      id: 'momentsMaterial',
      dimension: 'momentsMaterial',
      icon: MessageSquare,
      name: '朋友圈素材完整度',
      currentScore: currentScores.momentsMaterial,
      targetScore: 90,
      priority: currentScores.momentsMaterial < 70 ? 'high' : 'medium',
      status: 'pending',
      estimatedTime: '3分钟',
      improvements: [
        'AI生成朋友圈文案（多种风格）',
        '自动设计朋友圈9宫格图',
        '生成短视频脚本',
        '推荐最佳发布时间',
        '生成话题标签',
      ],
      aiActions: [
        '一键生成10条朋友圈文案',
        '智能生成9宫格素材',
        '分析用户画像优化内容',
      ],
    },
    {
      id: 'communityMaterial',
      dimension: 'communityMaterial',
      icon: Users,
      name: '社群种草完整度',
      currentScore: currentScores.communityMaterial,
      targetScore: 85,
      priority: currentScores.communityMaterial < 70 ? 'high' : 'low',
      status: 'pending',
      estimatedTime: '4分钟',
      improvements: [
        'AI生成种草笔记（小红书风格）',
        '自动生成社群推广话术',
        '生成用户评价模板',
        '设计社群活动方案',
        '生成互动问答话题',
      ],
      aiActions: [
        '一键生成种草内容',
        '智能匹配社群场景',
        '生成互动引导话术',
      ],
    },
    {
      id: 'pricingStrategy',
      dimension: 'pricingStrategy',
      icon: DollarSign,
      name: '定价策略完整度',
      currentScore: currentScores.pricingStrategy,
      targetScore: 92,
      priority: currentScores.pricingStrategy < 80 ? 'high' : 'medium',
      status: 'pending',
      estimatedTime: '2分钟',
      improvements: [
        'AI分析市场价格定位',
        '智能推荐阶梯价格',
        '生成促销方案',
        '计算最优毛利率',
        '分析竞品价格策略',
      ],
      aiActions: [
        '智能定价建议',
        '自动生成价格方案',
        '优化分润比例',
      ],
    },
    {
      id: 'productVideo',
      dimension: 'productVideo',
      icon: Video,
      name: '产品视频完整度',
      currentScore: currentScores.productVideo,
      targetScore: 88,
      priority: currentScores.productVideo < 60 ? 'high' : 'low',
      status: 'pending',
      estimatedTime: '10分钟',
      improvements: [
        'AI生成视频脚本',
        '自动剪辑产品视频',
        '添加字幕和配音',
        '生成短视频版本',
        '智能配乐和特效',
      ],
      aiActions: [
        '一键生成产品视频',
        '智能剪辑和配乐',
        '自动生成多平台版本',
      ],
    },
    {
      id: 'skuInfo',
      dimension: 'skuInfo',
      icon: ShoppingCart,
      name: 'SKU信息完整度',
      currentScore: currentScores.skuInfo,
      targetScore: 95,
      priority: currentScores.skuInfo < 70 ? 'high' : 'medium',
      status: 'pending',
      estimatedTime: '3分钟',
      improvements: [
        'AI智能生成SKU规格',
        '自动补充库存信息',
        '生成SKU图片',
        '智能定价差异化',
        '推荐热销组合',
      ],
      aiActions: [
        '智能生成SKU组合',
        '自动设置价格梯度',
        '优化库存策略',
      ],
    },
  ];

  // 筛选选中的任务
  const selectedTasks = optimizationTasks.filter((task) =>
    selectedDimensions.includes(task.dimension)
  );

  // 计算预期提升
  const expectedImprovement = Math.round(
    selectedTasks.reduce((sum, task) => sum + (task.targetScore - task.currentScore), 0) /
      selectedTasks.length
  );

  const expectedTotalScore = Math.min(100, totalScore + expectedImprovement);

  // 计算总预估时间
  const totalEstimatedTime = selectedTasks.reduce((sum, task) => {
    const minutes = parseInt(task.estimatedTime);
    return sum + minutes;
  }, 0);

  // 切换维度选择
  const toggleDimension = (dimensionId: string) => {
    setSelectedDimensions((prev) =>
      prev.includes(dimensionId)
        ? prev.filter((id) => id !== dimensionId)
        : [...prev, dimensionId]
    );
  };

  // 开始优化
  const startOptimization = () => {
    setIsOptimizing(true);
    setOptimizationProgress(0);
    setActiveTab('dimensions');

    // 模拟优化进度
    const interval = setInterval(() => {
      setOptimizationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsOptimizing(false);
          setShowResults(true);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  // 获取优先级颜色
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high':
        return '高优先级';
      case 'medium':
        return '中优先级';
      case 'low':
        return '低优先级';
      default:
        return '普通';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* 头部 */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="text-white">
              <h2 className="text-xl">AI智能优化引擎</h2>
              <p className="text-sm text-white/80">一键提升产品全维度评分</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 标签页导航 */}
        <div className="border-b border-gray-200 px-6">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-3 px-2 border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                <span>优化概览</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('dimensions')}
              className={`py-3 px-2 border-b-2 transition-colors ${
                activeTab === 'dimensions'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span>维度详情</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`py-3 px-2 border-b-2 transition-colors ${
                activeTab === 'preview'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                <span>优化预览</span>
              </div>
            </button>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 产品信息卡片 */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl">{productName}</h3>
                      <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full">
                        ID: {productId}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      准备使用AI智能引擎对产品进行全方位优化，提升产品竞争力
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600 mb-1">当前综合评分</div>
                    <div className="text-4xl text-blue-600">{totalScore}</div>
                    <div className="text-xs text-gray-500">/ 100</div>
                  </div>
                </div>
              </div>

              {/* 优化策略卡片 */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* 预期提升 */}
                <div className="bg-white rounded-xl p-6 border-2 border-green-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">预期提升</div>
                      <div className="text-2xl text-green-600">+{expectedImprovement}分</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <ArrowRight className="w-4 h-4" />
                    <span>优化后预计: {expectedTotalScore}分</span>
                  </div>
                </div>

                {/* 优化项目 */}
                <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">优化项目</div>
                      <div className="text-2xl text-purple-600">
                        {selectedTasks.length}/{optimizationTasks.length}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Activity className="w-4 h-4" />
                    <span>已选择 {selectedTasks.length} 个维度</span>
                  </div>
                </div>

                {/* 预估时间 */}
                <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">预估时间</div>
                      <div className="text-2xl text-blue-600">{totalEstimatedTime}分钟</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Lightbulb className="w-4 h-4" />
                    <span>AI全自动处理</span>
                  </div>
                </div>
              </div>

              {/* 维度选择 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-600" />
                    选择优化维度
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setSelectedDimensions(optimizationTasks.map((t) => t.dimension))
                      }
                      className="px-3 py-1 text-sm text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                    >
                      全选
                    </button>
                    <button
                      onClick={() => setSelectedDimensions([])}
                      className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      清空
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {optimizationTasks.map((task) => {
                    const Icon = task.icon;
                    const isSelected = selectedDimensions.includes(task.dimension);
                    const scoreGap = task.targetScore - task.currentScore;

                    return (
                      <div
                        key={task.id}
                        onClick={() => toggleDimension(task.dimension)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0">
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                isSelected ? 'bg-purple-600' : 'bg-gray-100'
                              }`}
                            >
                              <Icon
                                className={`w-5 h-5 ${
                                  isSelected ? 'text-white' : 'text-gray-600'
                                }`}
                              />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="truncate">{task.name}</span>
                              <span
                                className={`px-2 py-0.5 text-xs rounded-full border ${getPriorityColor(
                                  task.priority
                                )}`}
                              >
                                {getPriorityLabel(task.priority)}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                              <span className="text-gray-600">
                                当前: {task.currentScore}分
                              </span>
                              <ArrowRight className="w-3 h-3 text-gray-400" />
                              <span className="text-green-600">
                                目标: {task.targetScore}分
                              </span>
                            </div>
                            <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                              <Clock className="w-3 h-3" />
                              <span>{task.estimatedTime}</span>
                              <span>•</span>
                              <span className="text-green-600">+{scoreGap}分</span>
                            </div>
                          </div>
                          <div className="flex-shrink-0">
                            {isSelected && (
                              <CheckCircle className="w-5 h-5 text-purple-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* AI能力说明 */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-2">AI智能优化能力</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>智能内容生成：AI自动生成高质量文案、图片和视频</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>市场分析：实时分析市场趋势和竞品策略</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>SEO优化：自动优化标题和关键词提升搜索排名</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>智能定价：基于大数据推荐最优价格策略</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>素材制作：一键生成多平台营销素材</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>持续优化：AI持续学习和优化产品表现</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dimensions' && (
            <div className="space-y-4">
              {/* 优化进度 */}
              {isOptimizing && (
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
                  <div className="flex items-center gap-4 mb-4">
                    <Loader2 className="w-6 h-6 text-purple-600 animate-spin" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">AI正在优化中...</span>
                        <span className="text-sm text-purple-600">
                          {optimizationProgress}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${optimizationProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    正在使用AI技术对所选维度进行智能优化，请稍候...
                  </p>
                </div>
              )}

              {/* 维度详情列表 */}
              {selectedTasks.map((task, index) => {
                const Icon = task.icon;
                const scoreGap = task.targetScore - task.currentScore;

                return (
                  <div
                    key={task.id}
                    className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg">{task.name}</h3>
                          <span
                            className={`px-2 py-1 text-xs rounded-full border ${getPriorityColor(
                              task.priority
                            )}`}
                          >
                            {getPriorityLabel(task.priority)}
                          </span>
                          <span className="text-xs text-gray-500">{task.estimatedTime}</span>
                        </div>
                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">
                              当前得分: {task.currentScore}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-400" />
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-green-600">
                              目标得分: {task.targetScore}
                            </span>
                          </div>
                          <div className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded">
                            +{scoreGap}分
                          </div>
                        </div>

                        {/* 进度条 */}
                        <div className="mb-4">
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all"
                              style={{
                                width: `${(task.currentScore / task.targetScore) * 100}%`,
                              }}
                            />
                          </div>
                        </div>

                        {/* 优化项目 */}
                        <div className="mb-4">
                          <div className="text-sm text-gray-600 mb-2">优化项目：</div>
                          <div className="space-y-1">
                            {task.improvements.map((improvement, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{improvement}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* AI操作 */}
                        <div>
                          <div className="text-sm text-gray-600 mb-2">AI智能操作：</div>
                          <div className="flex flex-wrap gap-2">
                            {task.aiActions.map((action, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-purple-50 text-purple-600 text-xs rounded-full flex items-center gap-1"
                              >
                                <Sparkles className="w-3 h-3" />
                                {action}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="space-y-6">
              {/* 优化效果对比 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg mb-4">优化效果对比</h3>
                <div className="grid grid-cols-2 gap-6">
                  {/* 优化前 */}
                  <div>
                    <div className="text-sm text-gray-600 mb-3">优化前</div>
                    <div className="space-y-3">
                      {selectedTasks.map((task) => {
                        const Icon = task.icon;
                        return (
                          <div
                            key={task.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4 text-gray-600" />
                              <span className="text-sm">{task.name}</span>
                            </div>
                            <span className="text-lg text-gray-900">
                              {task.currentScore}
                            </span>
                          </div>
                        );
                      })}
                      <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <span className="text-sm">综合评分</span>
                        <span className="text-2xl text-blue-600">{totalScore}</span>
                      </div>
                    </div>
                  </div>

                  {/* 优化后 */}
                  <div>
                    <div className="text-sm text-gray-600 mb-3">优化后（预期）</div>
                    <div className="space-y-3">
                      {selectedTasks.map((task) => {
                        const Icon = task.icon;
                        const improvement = task.targetScore - task.currentScore;
                        return (
                          <div
                            key={task.id}
                            className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                          >
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4 text-green-600" />
                              <span className="text-sm">{task.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-lg text-green-600">
                                {task.targetScore}
                              </span>
                              <span className="text-xs text-green-600">+{improvement}</span>
                            </div>
                          </div>
                        );
                      })}
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-300">
                        <span className="text-sm">综合评分</span>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl text-green-600">
                            {expectedTotalScore}
                          </span>
                          <span className="text-sm text-green-600">
                            +{expectedImprovement}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 优化亮点 */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-center gap-3 mb-4">
                  <Star className="w-6 h-6 text-yellow-600" />
                  <h3 className="text-lg">优化亮点</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-yellow-600 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      1
                    </div>
                    <div>
                      <div className="text-sm mb-1">智能内容生成</div>
                      <div className="text-xs text-gray-600">
                        AI自动生成专业的产品文案、图片和视频素材
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-yellow-600 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      2
                    </div>
                    <div>
                      <div className="text-sm mb-1">SEO优化</div>
                      <div className="text-xs text-gray-600">
                        基于搜索引擎算法优化标题和关键词布局
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-yellow-600 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      3
                    </div>
                    <div>
                      <div className="text-sm mb-1">多平台素材</div>
                      <div className="text-xs text-gray-600">
                        一键生成朋友圈、社群、小红书等多平台内容
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-yellow-600 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                      4
                    </div>
                    <div>
                      <div className="text-sm mb-1">智能定价</div>
                      <div className="text-xs text-gray-600">
                        基于市场数据推荐最优价格和促销策略
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 预期收益 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg mb-4">预期收益</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-sm text-gray-600 mb-1">产品竞争力</div>
                    <div className="text-2xl text-green-600">+{expectedImprovement}%</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-sm text-gray-600 mb-1">转化率提升</div>
                    <div className="text-2xl text-blue-600">+25%</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="text-sm text-gray-600 mb-1">运营效率</div>
                    <div className="text-2xl text-purple-600">+50%</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 底部操作栏 */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {selectedTasks.length > 0 ? (
                <>
                  已选择 <span className="text-purple-600">{selectedTasks.length}</span> 个维度 •
                  预计提升 <span className="text-green-600">{expectedImprovement}</span> 分 •
                  需要约 <span className="text-blue-600">{totalEstimatedTime}</span> 分钟
                </>
              ) : (
                <span className="text-gray-500">请先选择需要优化的维度</span>
              )}
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={startOptimization}
                disabled={selectedTasks.length === 0 || isOptimizing}
                className={`px-6 py-2 rounded-lg flex items-center gap-2 transition-all ${
                  selectedTasks.length === 0 || isOptimizing
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
                }`}
              >
                {isOptimizing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>优化中...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    <span>开始AI优化</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 成功提示弹窗 */}
        {showResults && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl mb-2">优化完成！</h3>
              <p className="text-gray-600 mb-6">
                AI已成功优化所选维度，产品评分已提升至{' '}
                <span className="text-green-600">{expectedTotalScore}分</span>
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowResults(false);
                    onClose();
                  }}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  关闭
                </button>
                <button
                  onClick={() => {
                    setShowResults(false);
                    setActiveTab('preview');
                  }}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  查看详情
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
