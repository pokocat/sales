import { motion } from 'motion/react';
import {
  UserCheck,
  Shield,
  Award,
  CheckCircle,
  Clock,
  AlertTriangle,
  ArrowRight,
  Users,
  Calendar,
  FileText,
  Sparkles
} from 'lucide-react';

interface AuditStep {
  id: string;
  stage: string;
  role: string;
  reviewer: string;
  status: 'completed' | 'current' | 'pending' | 'skipped';
  startTime?: string;
  endTime?: string;
  duration?: string;
  notes?: string;
  actions?: string[];
}

interface AuditFlowVisualizationProps {
  supplierId: string;
  supplierName: string;
  currentStage: string;
}

export function AuditFlowVisualization({ supplierId, supplierName, currentStage }: AuditFlowVisualizationProps) {
  const auditSteps: AuditStep[] = [
    {
      id: 'salesman',
      stage: '业务员初审',
      role: '推荐业务员',
      reviewer: '李明',
      status: ['manager-review', 'admin-review', 'approved'].includes(currentStage) ? 'completed' : 
              currentStage === 'salesman-review' ? 'current' : 'pending',
      startTime: '2024-12-01 10:30',
      endTime: currentStage !== 'salesman-review' && currentStage !== 'pending' ? '2024-12-01 14:20' : undefined,
      duration: '3小时50分钟',
      notes: '✓ 验证供应商资质完整性\n✓ 优化基本信息和联系方式\n✓ 初步评估经营能力',
      actions: ['验证资质', '优化信息', '初步评分']
    },
    {
      id: 'manager',
      stage: '业务经理复审',
      role: '业务经理',
      reviewer: '王总监',
      status: ['admin-review', 'approved'].includes(currentStage) ? 'completed' : 
              currentStage === 'manager-review' ? 'current' : 'pending',
      startTime: currentStage === 'manager-review' || ['admin-review', 'approved'].includes(currentStage) ? '2024-12-01 15:00' : undefined,
      endTime: ['admin-review', 'approved'].includes(currentStage) ? '2024-12-02 10:30' : undefined,
      duration: '19小时30分钟',
      notes: currentStage === 'manager-review' || ['admin-review', 'approved'].includes(currentStage) 
        ? '✓ 核实业务员审核结果\n✓ 深度评估供应链能力\n✓ 审查财务和信用状况' 
        : '等待业务员初审完成',
      actions: ['复核资质', '评估能力', '风险审查']
    },
    {
      id: 'admin',
      stage: '公司负责人终审',
      role: '公司负责人',
      reviewer: '张总',
      status: currentStage === 'approved' ? 'completed' : 
              currentStage === 'admin-review' ? 'current' : 'pending',
      startTime: currentStage === 'admin-review' || currentStage === 'approved' ? '2024-12-02 11:00' : undefined,
      endTime: currentStage === 'approved' ? '2024-12-02 14:30' : undefined,
      duration: '3小时30分钟',
      notes: currentStage === 'approved' 
        ? '✓ 最终确认供应商资质\n✓ 批准合作协议条款\n✓ 开通系统权限' 
        : currentStage === 'admin-review'
        ? '正在进行最终审核...'
        : '等待经理复审完成',
      actions: ['最终审批', '签署协议', '开通权限']
    }
  ];

  const getStageIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return CheckCircle;
      case 'current':
        return Clock;
      case 'pending':
        return AlertTriangle;
      default:
        return Clock;
    }
  };

  const getStageColor = (status: string) => {
    switch (status) {
      case 'completed':
        return { bg: 'bg-green-500', text: 'text-green-700', border: 'border-green-300', light: 'bg-green-50' };
      case 'current':
        return { bg: 'bg-blue-500', text: 'text-blue-700', border: 'border-blue-300', light: 'bg-blue-50' };
      case 'pending':
        return { bg: 'bg-gray-300', text: 'text-gray-600', border: 'border-gray-200', light: 'bg-gray-50' };
      default:
        return { bg: 'bg-gray-300', text: 'text-gray-600', border: 'border-gray-200', light: 'bg-gray-50' };
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            多级审核流程
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            供应商: <span className="font-medium text-gray-900">{supplierName}</span> | ID: {supplierId}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">当前进度</p>
          <p className="text-2xl font-bold text-blue-600">
            {auditSteps.filter(s => s.status === 'completed').length} / {auditSteps.length}
          </p>
        </div>
      </div>

      {/* 流程图 */}
      <div className="relative">
        {auditSteps.map((step, index) => {
          const StageIcon = getStageIcon(step.status);
          const colors = getStageColor(step.status);

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative pb-8 last:pb-0"
            >
              {/* 连接线 */}
              {index < auditSteps.length - 1 && (
                <div className={`absolute left-8 top-16 bottom-0 w-1 rounded-full ${
                  step.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                }`} />
              )}

              {/* 步骤卡片 */}
              <div className={`relative flex gap-4 p-5 rounded-xl border-2 ${colors.border} ${colors.light} transition-all hover:shadow-lg`}>
                {/* 步骤图标 */}
                <div className={`w-16 h-16 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  {step.status === 'completed' ? (
                    <CheckCircle className="w-8 h-8 text-white" />
                  ) : step.status === 'current' ? (
                    <div className="relative">
                      <Clock className="w-8 h-8 text-white animate-pulse" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping" />
                    </div>
                  ) : (
                    <span className="text-2xl font-bold text-white">{index + 1}</span>
                  )}
                </div>

                {/* 步骤详情 */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{step.stage}</h4>
                      <p className="text-sm text-gray-600">{step.role}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      step.status === 'completed' ? 'bg-green-100 text-green-700' :
                      step.status === 'current' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {step.status === 'completed' ? '✓ 已完成' :
                       step.status === 'current' ? '⏳ 进行中' :
                       '⏸ 待审核'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span>审核人: <span className="font-medium">{step.reviewer}</span></span>
                    </div>
                    {step.duration && step.status === 'completed' && (
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span>用时: <span className="font-medium">{step.duration}</span></span>
                      </div>
                    )}
                  </div>

                  {step.startTime && (
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>开始: {step.startTime}</span>
                      </div>
                      {step.endTime && (
                        <div className="flex items-center gap-2">
                          <ArrowRight className="w-4 h-4" />
                          <span>完成: {step.endTime}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {step.notes && (
                    <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
                      <div className="flex items-start gap-2">
                        <FileText className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs font-medium text-gray-700 mb-1">审核记录</p>
                          <p className="text-sm text-gray-600 whitespace-pre-line">{step.notes}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {step.actions && step.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {step.actions.map((action, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-1 rounded-md text-xs font-medium ${
                            step.status === 'completed' ? 'bg-green-100 text-green-700' :
                            step.status === 'current' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {action}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 底部说明 */}
      <div className="mt-6 p-4 bg-white rounded-xl border border-blue-200">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h5 className="font-medium text-gray-900 mb-1">审核流程说明</h5>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>业务员初审</strong>：验证供应商基本资质，优化信息，完成初步评估</li>
              <li>• <strong>业务经理复审</strong>：深度审查供应链能力、财务状况和风险评估</li>
              <li>• <strong>公司负责人终审</strong>：最终确认合作，签署协议，开通系统权限</li>
              <li>• 每个环节审核通过后自动流转至下一级，全部通过后供应商即可上传产品</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
