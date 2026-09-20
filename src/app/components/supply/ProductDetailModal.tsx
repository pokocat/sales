import { useState } from 'react';
import {
  X,
  Package,
  TrendingUp,
  Star,
  Tag,
  DollarSign,
  Users,
  Calendar,
  Eye,
  Edit,
  Check,
  AlertCircle,
  Sparkles,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  Video,
  ShoppingCart,
  Award,
  Target,
  Zap,
  BarChart3,
} from 'lucide-react';

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit?: () => void;
  productData: any;
}

export function ProductDetailModal({
  isOpen,
  onClose,
  onEdit,
  productData,
}: ProductDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'score' | 'materials' | 'pricing'>('overview');

  if (!isOpen) return null;

  const tabs = [
    { id: 'overview', name: '产品概览', icon: Package },
    { id: 'score', name: 'AI评分详情', icon: Award },
    { id: 'materials', name: '营销素材', icon: ImageIcon },
    { id: 'pricing', name: '价格策略', icon: DollarSign },
  ];

  // 模拟评分数据
  const scoreDetails = [
    { name: '基础信息', score: 95, icon: Package, color: 'blue', items: ['产品名称', '品牌', '分类', '描述', '规格'] },
    { name: '主图素材', score: 90, icon: ImageIcon, color: 'purple', items: ['白底图', '场景图', '细节图', '功能图', '对比图', '氛围图'] },
    { name: '详情页', score: 88, icon: FileText, color: 'indigo', items: ['展示图', '卖点图', '场景图', '成分图', '方法图', '故事图', '评价图', '保障图'] },
    { name: '朋友圈素材', score: 92, icon: MessageSquare, color: 'pink', items: ['种草文案', '促销文案', '使用心得'] },
    { name: '社群种草', score: 85, icon: Users, color: 'cyan', items: ['产品介绍', '成交话术', 'FAQ话术'] },
    { name: '定价策略', score: 93, icon: DollarSign, color: 'green', items: ['成本价', '零售价', '渠道价', '佣金设置'] },
    { name: '产品视频', score: 80, icon: Video, color: 'orange', items: ['展示视频', '教程视频', '直播脚本'] },
    { name: 'SKU信息', score: 87, icon: ShoppingCart, color: 'red', items: ['规格设置', '库存管理', '价格配置'] },
  ];

  const avgScore = Math.round(scoreDetails.reduce((sum, item) => sum + item.score, 0) / scoreDetails.length);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="relative px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-2xl">
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {productData.name || '产品详情'}
                </h2>
                <p className="text-sm text-white/90 mt-1">
                  AI智能评分：{avgScore}分 · 完整度：{productData.completeness || 95}%
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {onEdit && (
                <button
                  onClick={onEdit}
                  className="px-5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-xl font-medium transition-all flex items-center gap-2 border border-white/30 shadow-lg hover:shadow-xl"
                >
                  <Edit className="w-4 h-4" />
                  编辑产品
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2.5 hover:bg-white/20 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* AI评分徽章 */}
        <div className="px-6 py-5 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 border-b border-purple-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <div className="w-[72px] h-[72px] rounded-full bg-white flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                        {avgScore}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">分</span>
                    </div>
                  </div>
                  <div className="absolute -top-1 -right-1 p-1.5 bg-yellow-400 rounded-full shadow-md">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">AI综合评分</p>
                  <p className="text-sm text-gray-600">优秀产品，信息完整度高</p>
                </div>
              </div>

              <div className="h-14 w-px bg-gray-300"></div>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1.5">上传日期</p>
                  <p className="font-semibold text-gray-900">{productData.uploadDate || '2025-11-25'}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1.5">供应商</p>
                  <p className="font-semibold text-gray-900">{productData.supplier || '深圳优品供应链'}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1.5">审核状态</p>
                  <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium shadow-sm ${
                    productData.status === 'pending'
                      ? 'bg-orange-100 text-orange-700 border border-orange-200'
                      : productData.status === 'reviewing'
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'bg-red-100 text-red-700 border border-red-200'
                  }`}>
                    {productData.status === 'pending' ? '待审核' : productData.status === 'reviewing' ? '审核中' : '需补充'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {productData.tags?.map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-white border border-purple-200 text-purple-700 rounded text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-4 gap-3">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-3 rounded-xl transition-all flex items-center gap-2.5 justify-center ${
                      activeTab === tab.id
                        ? 'text-purple-600 bg-gradient-to-br from-purple-50 to-pink-50 shadow-md border-2 border-purple-300'
                        : 'text-gray-600 bg-white hover:text-purple-600 hover:bg-purple-50/50 border-2 border-gray-200 hover:border-purple-200'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm font-semibold">{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {/* 产品概览 */}
          {activeTab === 'overview' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 bg-white rounded-xl shadow-md border border-gray-200 p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">基本信息</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-600">产品名称</label>
                        <p className="text-sm font-medium text-gray-900 mt-1">{productData.name}</p>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">品牌</label>
                        <p className="text-sm font-medium text-gray-900 mt-1">{productData.brand || '海蓝之谜'}</p>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">分类</label>
                        <p className="text-sm font-medium text-gray-900 mt-1">{productData.category}</p>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">产品类型</label>
                        <p className="text-sm font-medium text-gray-900 mt-1">{productData.productType || '一件代发'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <label className="text-xs text-gray-600">产品描述</label>
                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                      这款面霜蕴含深海精粹，为肌肤提供深层滋养，改善细纹、提升紧致度。采用专利技术，快速吸收不油腻，适合各种肤质使用。48小时长效保湿，让肌肤水润透亮。
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <label className="text-xs text-gray-600 block mb-2">产品卖点</label>
                    <div className="flex flex-wrap gap-2">
                      {['深海精粹配方', '48小时保湿', '淡化细纹', '提升紧致', '温和不刺激', '快速吸收'].map((point, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-700 rounded-lg text-xs font-medium"
                        >
                          ✓ {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-medium opacity-90">建议零售价</p>
                      <DollarSign className="w-5 h-5 opacity-70" />
                    </div>
                    <p className="text-3xl font-bold mb-1">¥{productData.price || 299}</p>
                    <p className="text-xs opacity-75 font-medium">市场价：¥{productData.marketPrice || 399}</p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-medium opacity-90">渠道价格</p>
                      <Users className="w-5 h-5 opacity-70" />
                    </div>
                    <p className="text-3xl font-bold mb-1">¥{productData.agentPrice || 199}</p>
                    <p className="text-xs opacity-75 font-medium">利润空间：¥{(productData.price || 299) - (productData.agentPrice || 199)}</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-medium opacity-90">成本价</p>
                      <Tag className="w-5 h-5 opacity-70" />
                    </div>
                    <p className="text-3xl font-bold mb-1">¥{productData.costPrice || 120}</p>
                    <p className="text-xs opacity-75 font-medium">毛利率：{Math.round(((productData.price || 299) - (productData.costPrice || 120)) / (productData.price || 299) * 100)}%</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">产品图片</h3>
                <div className="grid grid-cols-6 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="aspect-square border-2 border-dashed border-gray-300 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-purple-50 hover:to-pink-50 hover:border-purple-300 flex items-center justify-center transition-all shadow-sm hover:shadow-md cursor-pointer group"
                    >
                      <ImageIcon className="w-8 h-8 text-gray-400 group-hover:text-purple-600 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI评分详情 */}
          {activeTab === 'score' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 border-2 border-purple-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-md">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">AI智能评分系统</h3>
                    <p className="text-sm text-gray-700 mb-4">
                      基于8个核心维度对产品信息完整度进行智能评估，帮助您优化产品资料，提升转化率
                    </p>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-600">90分以上：优秀</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span className="text-xs text-gray-600">80-90分：良好</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <span className="text-xs text-gray-600">70-80分：一般</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="text-xs text-gray-600">70分以下：待优化</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {scoreDetails.map((item, idx) => {
                  const Icon = item.icon;
                  const scoreColor =
                    item.score >= 90
                      ? 'green'
                      : item.score >= 80
                      ? 'blue'
                      : item.score >= 70
                      ? 'yellow'
                      : 'red';

                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-xl shadow-sm border-2 border-gray-200 hover:border-blue-300 hover:shadow-md transition-all p-5"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 bg-${item.color}-100 rounded-lg`}>
                            <Icon className={`w-5 h-5 text-${item.color}-600`} />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900">{item.name}</h4>
                            <p className="text-xs text-gray-500">{item.items.length} 项检查</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold text-${scoreColor}-600`}>{item.score}</p>
                          <p className="text-xs text-gray-500">分</p>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 transition-all`}
                            style={{ width: `${item.score}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        {item.items.map((checkItem, itemIdx) => (
                          <div key={itemIdx} className="flex items-center gap-2 text-xs">
                            <Check className={`w-3 h-3 text-${scoreColor}-600 flex-shrink-0`} />
                            <span className="text-gray-600">{checkItem}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 营销素材 */}
          {activeTab === 'materials' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl shadow-lg p-6 text-white">
                  <MessageSquare className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="text-lg font-semibold mb-2">朋友圈素材</h3>
                  <p className="text-sm opacity-90 mb-4">3套文案 + 9宫格图片</p>
                  <div className="text-xs opacity-75">种草、促销、心得</div>
                </div>

                <div className="bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl shadow-lg p-6 text-white">
                  <Users className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="text-lg font-semibold mb-2">社群话术</h3>
                  <p className="text-sm opacity-90 mb-4">7种专业话术</p>
                  <div className="text-xs opacity-75">介绍、成交、FAQ</div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
                  <Video className="w-8 h-8 mb-3 opacity-90" />
                  <h3 className="text-lg font-semibold mb-2">视频脚本</h3>
                  <p className="text-sm opacity-90 mb-4">4类视频 + 话术</p>
                  <div className="text-xs opacity-75">展示、教程、直播</div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">朋友圈文案示例</h3>
                <div className="space-y-4">
                  {['种草文案', '促销文案', '使用心得'].map((type, idx) => (
                    <div
                      key={idx}
                      className="p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-gray-900">{type}</h4>
                        <span className="px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs">
                          AI生成
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        ✨ 姐妹们！终于找到宝藏好物了！用了这款产品一周，真的太惊喜了！肌肤状态明显改善...
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {['#好物分享', '#美妆种草', '#变美日记'].map((tag, tagIdx) => (
                          <span key={tagIdx} className="text-xs text-blue-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 价格策略 */}
          {activeTab === 'pricing' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 border border-green-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">AI智能定价策略</h3>
                    <p className="text-sm text-gray-700">
                      基于成本、市场行情和竞品分析，AI自动计算合理价格体系和佣金比例
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-4">价格体系</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600">成本价</span>
                      <span className="text-lg font-semibold text-gray-900">¥{productData.costPrice || 120}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="text-sm text-green-700">建议零售价</span>
                      <span className="text-lg font-semibold text-green-600">¥{productData.price || 299}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <span className="text-sm text-blue-700">渠道价格</span>
                      <span className="text-lg font-semibold text-blue-600">¥{productData.agentPrice || 199}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <span className="text-sm text-orange-700">活动价格</span>
                      <span className="text-lg font-semibold text-orange-600">¥{productData.activityPrice || 249}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-4">佣金设置</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-purple-700">一级渠道佣金</span>
                        <span className="text-xl font-semibold text-purple-600">15%</span>
                      </div>
                      <p className="text-xs text-purple-600">每单可得：¥{Math.round((productData.price || 299) * 0.15)}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-blue-700">二级渠道佣金</span>
                        <span className="text-xl font-semibold text-blue-600">10%</span>
                      </div>
                      <p className="text-xs text-blue-600">每单可得：¥{Math.round((productData.price || 299) * 0.10)}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-green-700">三级渠道佣金</span>
                        <span className="text-xl font-semibold text-green-600">5%</span>
                      </div>
                      <p className="text-xs text-green-600">每单可得：¥{Math.round((productData.price || 299) * 0.05)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-sm font-medium text-gray-700 mb-4">利润分析</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <p className="text-xs text-green-700 mb-1">毛利润</p>
                    <p className="text-2xl font-bold text-green-600">
                      ¥{(productData.price || 299) - (productData.costPrice || 120)}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-700 mb-1">毛利率</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {Math.round(((productData.price || 299) - (productData.costPrice || 120)) / (productData.price || 299) * 100)}%
                    </p>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <p className="text-xs text-purple-700 mb-1">总佣金比例</p>
                    <p className="text-2xl font-bold text-purple-600">30%</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>由AI智能分析生成</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
            >
              关闭
            </button>
            {onEdit && (
              <button
                onClick={onEdit}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                <Edit className="w-4 h-4" />
                编辑产品
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
