import { X, CheckCircle, AlertCircle, Image, FileText, MessageCircle, Users, DollarSign, Video, Package } from 'lucide-react';

interface ScoreDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  dimensionType: 'basicInfo' | 'mainImages' | 'detailImages' | 'momentsMaterial' | 'communityMaterial' | 'pricingStrategy' | 'productVideo' | 'skuInfo';
  score: number;
}

export function ScoreDetailModal({ isOpen, onClose, productName, dimensionType, score }: ScoreDetailModalProps) {
  if (!isOpen) return null;

  const getDimensionConfig = () => {
    switch (dimensionType) {
      case 'basicInfo':
        return {
          title: '基础信息',
          icon: FileText,
          color: 'blue',
          items: [
            { label: '产品名称', status: score >= 90 ? 'complete' : 'incomplete', description: '清晰、吸引人的产品标题' },
            { label: '产品描述', status: score >= 85 ? 'complete' : 'incomplete', description: '详细的产品功能和特点说明' },
            { label: '品牌信息', status: score >= 80 ? 'complete' : 'incomplete', description: '品牌介绍和背景' },
            { label: '规格参数', status: score >= 75 ? 'complete' : 'incomplete', description: '完整的产品规格和参数' },
            { label: '使用说明', status: score >= 70 ? 'complete' : 'incomplete', description: '清晰的使用方法和注意事项' },
            { label: '适用人群', status: score >= 85 ? 'complete' : 'incomplete', description: '明确的目标用户群体' },
            { label: '产品卖点', status: score >= 90 ? 'complete' : 'incomplete', description: '核心竞争优势和差异化卖点' },
          ],
        };
      case 'mainImages':
        return {
          title: '主图素材',
          icon: Image,
          color: 'purple',
          items: [
            { label: '主图1 (白底图)', status: score >= 95 ? 'complete' : 'incomplete', description: '800x800px以上，纯白背景' },
            { label: '主图2 (场景图)', status: score >= 90 ? 'complete' : 'incomplete', description: '展示产品使用场景' },
            { label: '主图3 (细节图)', status: score >= 85 ? 'complete' : 'incomplete', description: '产品细节特写' },
            { label: '主图4 (功能图)', status: score >= 80 ? 'complete' : 'incomplete', description: '展示产品核心功能' },
            { label: '主图5 (对比图)', status: score >= 75 ? 'complete' : 'incomplete', description: '与竞品或使用前后对比' },
            { label: '主图6 (氛围图)', status: score >= 70 ? 'complete' : 'incomplete', description: '生活方式场景展示' },
            { label: '图片质量', status: score >= 90 ? 'complete' : 'incomplete', description: '高清、无水印、专业拍摄' },
          ],
        };
      case 'detailImages':
        return {
          title: '详情页',
          icon: FileText,
          color: 'green',
          items: [
            { label: '产品展示图', status: score >= 90 ? 'complete' : 'incomplete', description: '多角度产品实拍图' },
            { label: '功能说明图', status: score >= 85 ? 'complete' : 'incomplete', description: '详细的功能解读配图' },
            { label: '使用场景图', status: score >= 80 ? 'complete' : 'incomplete', description: '真实使用场景展示' },
            { label: '尺寸参数图', status: score >= 75 ? 'complete' : 'incomplete', description: '详细的尺寸和规格标注' },
            { label: '材质工艺图', status: score >= 70 ? 'complete' : 'incomplete', description: '材质细节和工艺展示' },
            { label: '品质保证图', status: score >= 85 ? 'complete' : 'incomplete', description: '认证、检测报告等' },
            { label: '售后服务图', status: score >= 80 ? 'complete' : 'incomplete', description: '售后政策和服务承诺' },
          ],
        };
      case 'momentsMaterial':
        return {
          title: '朋友圈素材',
          icon: MessageCircle,
          color: 'pink',
          items: [
            { label: '9宫格图片', status: score >= 95 ? 'complete' : 'incomplete', description: '3张以上精美配图' },
            { label: '文案模板1', status: score >= 90 ? 'complete' : 'incomplete', description: '种草型文案' },
            { label: '文案模板2', status: score >= 85 ? 'complete' : 'incomplete', description: '促销型文案' },
            { label: '文案模板3', status: score >= 80 ? 'complete' : 'incomplete', description: '分享型文案' },
            { label: '短视频素材', status: score >= 75 ? 'complete' : 'incomplete', description: '15秒产品展示视频' },
            { label: 'Emoji表情', status: score >= 90 ? 'complete' : 'incomplete', description: '合适的表情符号搭配' },
            { label: '话题标签', status: score >= 85 ? 'complete' : 'incomplete', description: '热门话题和标签' },
          ],
        };
      case 'communityMaterial':
        return {
          title: '社群种草',
          icon: Users,
          color: 'indigo',
          items: [
            { label: '产品介绍话术', status: score >= 90 ? 'complete' : 'incomplete', description: '简洁有力的产品介绍' },
            { label: '痛点分析话术', status: score >= 85 ? 'complete' : 'incomplete', description: '精准切中用户痛点' },
            { label: '解决方案话术', status: score >= 80 ? 'complete' : 'incomplete', description: '展示产品如何解决问题' },
            { label: '使用教程话术', status: score >= 75 ? 'complete' : 'incomplete', description: '简单易懂的使用指导' },
            { label: '常见问题话术', status: score >= 85 ? 'complete' : 'incomplete', description: 'FAQ标准回复' },
            { label: '促单话术', status: score >= 90 ? 'complete' : 'incomplete', description: '刺激购买的话术技巧' },
            { label: '客户见证', status: score >= 80 ? 'complete' : 'incomplete', description: '真实用户评价和案例' },
          ],
        };
      case 'pricingStrategy':
        return {
          title: '定价策略',
          icon: DollarSign,
          color: 'emerald',
          items: [
            { label: '建议零售价', status: score >= 95 ? 'complete' : 'incomplete', description: '市场调研后的合理定价' },
            { label: '代理价格', status: score >= 90 ? 'complete' : 'incomplete', description: '多级代理价格体系' },
            { label: '活动价格', status: score >= 85 ? 'complete' : 'incomplete', description: '促销活动价格方案' },
            { label: '利润分析', status: score >= 90 ? 'complete' : 'incomplete', description: '详细的利润空间计算' },
            { label: '竞品对比', status: score >= 80 ? 'complete' : 'incomplete', description: '与同类产品价格对比' },
            { label: '定价建议', status: score >= 85 ? 'complete' : 'incomplete', description: 'AI智能定价建议' },
            { label: '阶梯定价', status: score >= 75 ? 'complete' : 'incomplete', description: '批量采购优惠方案' },
          ],
        };
      case 'productVideo':
        return {
          title: '产品视频',
          icon: Video,
          color: 'red',
          items: [
            { label: '产品展示视频', status: score >= 90 ? 'complete' : 'incomplete', description: '30-60秒全方位展示' },
            { label: '使用教程视频', status: score >= 85 ? 'complete' : 'incomplete', description: '详细的使用步骤演示' },
            { label: '功能演示视频', status: score >= 80 ? 'complete' : 'incomplete', description: '核心功能实际演示' },
            { label: '场景应用视频', status: score >= 75 ? 'complete' : 'incomplete', description: '真实场景中的应用' },
            { label: '短视频素材', status: score >= 85 ? 'complete' : 'incomplete', description: '15秒抖音/快手素材' },
            { label: '直播话术脚本', status: score >= 80 ? 'complete' : 'incomplete', description: '直播带货话术模板' },
            { label: '视频字幕', status: score >= 75 ? 'complete' : 'incomplete', description: '中英文双语字幕' },
          ],
        };
      case 'skuInfo':
        return {
          title: 'SKU信息',
          icon: Package,
          color: 'amber',
          items: [
            { label: 'SKU列表', status: score >= 95 ? 'complete' : 'incomplete', description: '完整的规格型号列表' },
            { label: '库存信息', status: score >= 90 ? 'complete' : 'incomplete', description: '实时库存数量' },
            { label: '价格体系', status: score >= 90 ? 'complete' : 'incomplete', description: '各规格对应价格' },
            { label: '规格图片', status: score >= 85 ? 'complete' : 'incomplete', description: '每个SKU的展示图' },
            { label: '尺码对照表', status: score >= 80 ? 'complete' : 'incomplete', description: '详细的尺码选择指南' },
            { label: '重量体积', status: score >= 75 ? 'complete' : 'incomplete', description: '物流所需基础信息' },
            { label: 'SKU编码', status: score >= 85 ? 'complete' : 'incomplete', description: '唯一的产品编码' },
          ],
        };
      default:
        return {
          title: '评分详情',
          icon: FileText,
          color: 'gray',
          items: [],
        };
    }
  };

  const config = getDimensionConfig();
  const Icon = config.icon;

  const getScoreLevel = () => {
    if (score >= 90) return { label: '优秀', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (score >= 75) return { label: '良好', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (score >= 60) return { label: '待优化', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { label: '需完善', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const scoreLevel = getScoreLevel();

  const getStatusIcon = (status: string) => {
    if (status === 'complete') {
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
    return <AlertCircle className="w-5 h-5 text-orange-500" />;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* 头部 */}
        <div className={`bg-gradient-to-r from-${config.color}-500 to-${config.color}-600 p-6 text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold">{config.title}</h2>
              <p className="text-white/80 text-sm mt-1">素材完整度详情</p>
            </div>
          </div>

          {/* 产品名称 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mb-3">
            <p className="text-white/80 text-sm mb-1">产品名称</p>
            <p className="font-medium">{productName}</p>
          </div>

          {/* 评分展示 */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm mb-1">当前评分</p>
              <div className="flex items-center gap-3">
                <span className="text-5xl font-bold">{score}</span>
                <span className={`px-3 py-1 ${scoreLevel.bgColor} ${scoreLevel.color} rounded-full text-sm font-medium`}>
                  {scoreLevel.label}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-sm mb-1">完成度</p>
              <div className="w-32 h-3 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all"
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-3">
            {config.items.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="mt-0.5">{getStatusIcon(item.status)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900">{item.label}</h4>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        item.status === 'complete'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {item.status === 'complete' ? '已完成' : '待完善'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* AI优化建议 */}
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">AI优化建议</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  {score < 90 && (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-500 mt-1">•</span>
                        <span>建议优先完善评分较低的项目，提升整体素材完整度</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-500 mt-1">•</span>
                        <span>可使用AI工具快速生成缺失的素材内容</span>
                      </li>
                    </>
                  )}
                  {score >= 90 && (
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>素材完整度优秀，可以开始推广运营</span>
                    </li>
                  )}
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>定期更新素材内容，保持产品竞争力</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 底部操作 */}
        <div className="border-t p-6 bg-gray-50 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            关闭
          </button>
          <button className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all font-medium">
            去完善素材
          </button>
        </div>
      </div>
    </div>
  );
}
