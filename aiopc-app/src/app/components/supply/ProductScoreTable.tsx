import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export interface ProductScoreDetails {
  basicInfo: number; // 基础信息完整度
  mainImages: number; // 主图完整度
  detailImages: number; // 详情图完整度
  momentsMaterial: number; // 朋友圈素材完整度
  communityMaterial: number; // 社群种草素材完整度
  pricingStrategy: number; // 定价策略完整度
  productVideo: number; // 产品视频完整度
  skuInfo: number; // SKU信息完整度
}

interface ProductScoreTableProps {
  scoreDetails: ProductScoreDetails;
  compact?: boolean; // 是否紧凑模式
  showDetails?: boolean; // 是否显示详细说明
}

export function ProductScoreTable({ scoreDetails, compact = false, showDetails = true }: ProductScoreTableProps) {
  // 获取评分颜色
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-blue-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // 获取评分文字颜色
  const getScoreTextColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  // 获取状态图标
  const getStatusIcon = (score: number) => {
    if (score >= 90) return <CheckCircle className="w-4 h-4 text-green-500" />;
    if (score >= 60) return <AlertCircle className="w-4 h-4 text-yellow-500" />;
    return <XCircle className="w-4 h-4 text-red-500" />;
  };

  // 获取状态文字
  const getStatusText = (score: number) => {
    if (score >= 90) return '完善';
    if (score >= 60) return '待优化';
    return '待完善';
  };

  const scoreItems = [
    { key: 'basicInfo', label: '基础信息', value: scoreDetails.basicInfo, tips: '产品名称、描述、规格参数等' },
    { key: 'mainImages', label: '主图素材', value: scoreDetails.mainImages, tips: '产品主图、白底图、场景图等' },
    { key: 'detailImages', label: '详情页', value: scoreDetails.detailImages, tips: '产品详情图、卖点展示图等' },
    { key: 'momentsMaterial', label: '朋友圈素材', value: scoreDetails.momentsMaterial, tips: 'AI生成的朋友圈文案和图片' },
    { key: 'communityMaterial', label: '社群种草', value: scoreDetails.communityMaterial, tips: '社群推广文案、话术等' },
    { key: 'pricingStrategy', label: '定价策略', value: scoreDetails.pricingStrategy, tips: '建议零售价、活动价、利润分析' },
    { key: 'productVideo', label: '产品视频', value: scoreDetails.productVideo, tips: '产品展示视频、使用教程等' },
    { key: 'skuInfo', label: 'SKU信息', value: scoreDetails.skuInfo, tips: '规格、库存、价格体系等' },
  ];

  // 计算总体完成度
  const totalScore = Math.round(
    scoreItems.reduce((acc, item) => acc + item.value, 0) / scoreItems.length
  );

  if (compact) {
    // 紧凑模式：只显示进度条
    return (
      <div className="space-y-1.5">
        {scoreItems.map((item) => (
          <div key={item.key} className="flex items-center gap-2">
            <span className="text-xs text-gray-600 w-20 flex-shrink-0">{item.label}</span>
            <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${getScoreColor(item.value)} transition-all`}
                style={{ width: `${item.value}%` }}
              />
            </div>
            <span className={`text-xs font-semibold w-8 text-right ${getScoreTextColor(item.value)}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    );
  }

  // 标准模式：显示表格
  return (
    <div className="bg-white rounded-lg border border-gray-200">
      {/* 总体评分 */}
      <div className="px-4 py-3 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-800">素材完整度</span>
            {getStatusIcon(totalScore)}
            <span className={`text-sm font-medium ${getScoreTextColor(totalScore)}`}>
              {getStatusText(totalScore)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">{totalScore}</span>
            <span className="text-gray-500">/100</span>
          </div>
        </div>
      </div>

      {/* 详细评分表格 */}
      <div className="divide-y divide-gray-100">
        {scoreItems.map((item) => (
          <div key={item.key} className="px-4 py-3 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {getStatusIcon(item.value)}
                <span className="font-medium text-gray-800">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-lg font-bold ${getScoreTextColor(item.value)}`}>
                  {item.value}
                </span>
                <span className="text-gray-400 text-sm">/100</span>
              </div>
            </div>
            
            {/* 进度条 */}
            <div className="mb-1">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getScoreColor(item.value)} transition-all`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
            
            {/* 提示信息 */}
            {showDetails && (
              <p className="text-xs text-gray-500 mt-1">{item.tips}</p>
            )}
          </div>
        ))}
      </div>

      {/* 操作提示 */}
      {totalScore < 90 && (
        <div className="px-4 py-3 bg-yellow-50 border-t border-yellow-100">
          <p className="text-xs text-yellow-800">
            <AlertCircle className="w-3 h-3 inline mr-1" />
            建议完善素材信息以提高产品转化率和推广效果
          </p>
        </div>
      )}
    </div>
  );
}
