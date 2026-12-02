import { X, CheckCircle, ArrowRight } from 'lucide-react';

interface QuickGuideProps {
  onClose: () => void;
}

export function QuickGuide({ onClose }: QuickGuideProps) {
  const steps = [
    {
      title: '1. 查看待审核申请',
      description: '在生态总览或申请列表中查看待审核的渠道申请，AI会自动评分并给出推荐',
      highlight: 'AI评分：0-100分，90分以上强烈推荐',
    },
    {
      title: '2. 审核申请',
      description: '点击申请查看详细信息，包括公司资质、业务规划、AI分析报告等',
      highlight: '可咨询AI审核助手获取更多建议',
    },
    {
      title: '3. 配置系统',
      description: '审核通过后进入配置向导，依次完成产品模式、模板、分润、功能四步配置',
      highlight: 'AI会根据企业特点给出配置推荐',
    },
    {
      title: '4. 管理关系',
      description: '在关系管理中可视化查看系统生态，拖拽调整布局，查看AI优化建议',
      highlight: '支持实时编辑分润比例和系统关系',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-1">快速入门指南</h2>
            <p className="text-gray-600">4步完成渠道商系统审核与配置</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-medium mb-2">{step.title}</h3>
                <p className="text-gray-700 mb-2">{step.description}</p>
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-indigo-900">{step.highlight}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">需要更多帮助？</p>
              <p className="text-sm text-indigo-600">点击右上角AI助手按钮获取实时帮助</p>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              开始使用
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
