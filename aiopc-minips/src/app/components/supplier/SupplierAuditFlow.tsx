import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle,
  XCircle,
  ArrowRight,
  User,
  Briefcase,
  Building,
  Clock,
  AlertTriangle,
  FileText,
  MessageSquare,
  Sparkles,
  Edit,
  Save,
  X
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  businessLicense: string;
  category: string;
  status: 'pending_recommender' | 'pending_manager' | 'pending_company' | 'approved' | 'rejected';
  recommender: {
    id: string;
    name: string;
    role: 'salesman' | 'manager';
    level: string;
  };
  manager?: {
    id: string;
    name: string;
  };
  companyInfo: {
    registeredCapital: string;
    foundedYear: string;
    employeeCount: string;
    mainProducts: string;
  };
}

interface SupplierAuditFlowProps {
  supplier: Supplier;
  currentUserRole: 'recommender' | 'manager' | 'company';
  onApprove: (comment: string, optimizedData?: Partial<Supplier>) => void;
  onReject: (reason: string) => void;
  onReturn: (feedback: string) => void;
  onClose: () => void;
}

export function SupplierAuditFlow({
  supplier,
  currentUserRole,
  onApprove,
  onReject,
  onReturn,
  onClose
}: SupplierAuditFlowProps) {
  const [action, setAction] = useState<'approve' | 'reject' | 'return' | null>(null);
  const [comment, setComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState<Partial<Supplier>>({
    name: supplier.name,
    contactPerson: supplier.contactPerson,
    phone: supplier.phone,
    email: supplier.email,
    address: supplier.address,
    companyInfo: { ...supplier.companyInfo }
  });
  const [aiOptimizing, setAiOptimizing] = useState(false);

  // 获取当前审核步骤
  const getCurrentStep = () => {
    if (supplier.status === 'pending_recommender') return 1;
    if (supplier.status === 'pending_manager') return 2;
    if (supplier.status === 'pending_company') return 3;
    return 0;
  };

  const currentStep = getCurrentStep();

  // 审核流程步骤
  const steps = [
    {
      id: 1,
      role: 'recommender',
      title: '推荐人审核',
      name: supplier.recommender.name,
      description: '初审供应商资质，优化基础信息',
      icon: User,
      color: 'blue',
      permissions: ['查看资料', '编辑优化', '通过/拒绝/退回']
    },
    {
      id: 2,
      role: 'manager',
      title: '经理审核',
      name: supplier.manager?.name || '待分配',
      description: '复审供应商资质，确认合作资格',
      icon: Briefcase,
      color: 'purple',
      permissions: ['查看资料', '补充意见', '通过/拒绝/退回']
    },
    {
      id: 3,
      role: 'company',
      title: '公司审核',
      name: '负责人',
      description: '最终审批，决定是否合作',
      icon: Building,
      color: 'green',
      permissions: ['查看资料', '最终决策', '通过/拒绝']
    }
  ];

  // AI优化数据
  const handleAIOptimize = async () => {
    setAiOptimizing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setEditedData({
      ...editedData,
      name: editedData.name + '（已认证）',
      companyInfo: {
        ...editedData.companyInfo!,
        mainProducts: editedData.companyInfo!.mainProducts + '，通过ISO9001质量认证'
      }
    });
    
    setAiOptimizing(false);
    alert('AI已优化供应商资料：\n\n✓ 补充企业认证信息\n✓ 优化产品描述\n✓ 增加资质说明\n✓ 规范联系方式');
  };

  const handleSubmit = () => {
    if (!action) return;
    
    if (!comment.trim()) {
      alert('请填写审核意见');
      return;
    }

    if (action === 'approve') {
      if (isEditing) {
        onApprove(comment, editedData);
      } else {
        onApprove(comment);
      }
    } else if (action === 'reject') {
      onReject(comment);
    } else if (action === 'return') {
      onReturn(comment);
    }
  };

  const canEdit = currentUserRole === 'recommender' && supplier.status === 'pending_recommender';
  const canReturn = currentUserRole !== 'company';

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* 头部 */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-1">供应商审核</h2>
              <p className="text-sm text-blue-100">多级审核流程 · 严格把控供应商质量</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-3 gap-6">
            {/* 左侧：审核流程 */}
            <div className="col-span-1 space-y-4">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-gray-600" />
                  审核流程
                </h3>
                
                <div className="space-y-3">
                  {steps.map((step, index) => {
                    const StepIcon = step.icon;
                    const isCompleted = currentStep > step.id;
                    const isCurrent = currentStep === step.id;
                    const isPending = currentStep < step.id;

                    return (
                      <div key={step.id}>
                        <div className={`rounded-xl p-4 border-2 transition-all ${
                          isCurrent
                            ? `bg-${step.color}-50 border-${step.color}-500`
                            : isCompleted
                            ? 'bg-green-50 border-green-500'
                            : 'bg-white border-gray-200'
                        }`}>
                          <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                              isCompleted
                                ? 'bg-green-500 text-white'
                                : isCurrent
                                ? `bg-${step.color}-500 text-white`
                                : 'bg-gray-200 text-gray-400'
                            }`}>
                              {isCompleted ? (
                                <CheckCircle className="w-6 h-6" />
                              ) : isCurrent ? (
                                <Clock className="w-6 h-6 animate-pulse" />
                              ) : (
                                <StepIcon className="w-6 h-6" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className={`font-semibold text-sm ${
                                  isCurrent ? `text-${step.color}-900` : 'text-gray-900'
                                }`}>
                                  {step.title}
                                </h4>
                                {isCompleted && (
                                  <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                                    已完成
                                  </span>
                                )}
                                {isCurrent && (
                                  <span className={`text-xs bg-${step.color}-500 text-white px-2 py-0.5 rounded-full animate-pulse`}>
                                    进行中
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-gray-600 mb-2">{step.description}</p>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="text-gray-500">审核人:</span>
                                <span className="font-medium text-gray-900">{step.name}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        {index < steps.length - 1 && (
                          <div className="flex justify-center py-2">
                            <ArrowRight className={`w-5 h-5 ${
                              isCompleted ? 'text-green-500' : 'text-gray-300'
                            }`} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 审核权限说明 */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2 text-sm">当前权限</h4>
                <ul className="space-y-1 text-xs text-blue-700">
                  {steps.find(s => s.id === currentStep)?.permissions.map((perm, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3" />
                      {perm}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 中间：供应商信息 */}
            <div className="col-span-2 space-y-4">
              {/* 编辑模式切换 */}
              {canEdit && (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-600" />
                      <div>
                        <h4 className="font-semibold text-purple-900 text-sm">推荐人特权</h4>
                        <p className="text-xs text-purple-700">您可以优化供应商资料，提升审核通过率</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!isEditing && (
                        <>
                          <button
                            onClick={handleAIOptimize}
                            disabled={aiOptimizing}
                            className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all text-sm font-medium flex items-center gap-1.5 disabled:opacity-50"
                          >
                            {aiOptimizing ? (
                              <>
                                <Clock className="w-4 h-4 animate-spin" />
                                AI优化中...
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-4 h-4" />
                                AI优化
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => setIsEditing(true)}
                            className="px-3 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium flex items-center gap-1.5"
                          >
                            <Edit className="w-4 h-4" />
                            编辑资料
                          </button>
                        </>
                      )}
                      {isEditing && (
                        <>
                          <button
                            onClick={() => {
                              setIsEditing(false);
                              setEditedData({
                                name: supplier.name,
                                contactPerson: supplier.contactPerson,
                                phone: supplier.phone,
                                email: supplier.email,
                                address: supplier.address,
                                companyInfo: { ...supplier.companyInfo }
                              });
                            }}
                            className="px-3 py-1.5 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
                          >
                            取消
                          </button>
                          <button
                            onClick={() => setIsEditing(false)}
                            className="px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium flex items-center gap-1.5"
                          >
                            <Save className="w-4 h-4" />
                            保存修改
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 基本信息 */}
              <div className="bg-white rounded-xl p-5 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  基本信息
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">公司名称</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.name}
                        onChange={(e) => setEditedData({ ...editedData, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">联系人</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.contactPerson}
                        onChange={(e) => setEditedData({ ...editedData, contactPerson: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.contactPerson}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">联系电话</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.phone}
                        onChange={(e) => setEditedData({ ...editedData, phone: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.phone}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">邮箱地址</label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editedData.email}
                        onChange={(e) => setEditedData({ ...editedData, email: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.email}</p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-gray-600 mb-1 block">公司地址</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.address}
                        onChange={(e) => setEditedData({ ...editedData, address: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.address}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* 公司信息 */}
              <div className="bg-white rounded-xl p-5 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Building className="w-5 h-5 text-gray-600" />
                  公司信息
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">营业执照</label>
                    <p className="font-medium text-gray-900 text-sm">{supplier.businessLicense}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">注册资金</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.companyInfo?.registeredCapital}
                        onChange={(e) => setEditedData({
                          ...editedData,
                          companyInfo: { ...editedData.companyInfo!, registeredCapital: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.companyInfo.registeredCapital}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">成立年份</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.companyInfo?.foundedYear}
                        onChange={(e) => setEditedData({
                          ...editedData,
                          companyInfo: { ...editedData.companyInfo!, foundedYear: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.companyInfo.foundedYear}年</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-1 block">员工规模</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.companyInfo?.employeeCount}
                        onChange={(e) => setEditedData({
                          ...editedData,
                          companyInfo: { ...editedData.companyInfo!, employeeCount: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.companyInfo.employeeCount}</p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-gray-600 mb-1 block">主营产品</label>
                    {isEditing ? (
                      <textarea
                        value={editedData.companyInfo?.mainProducts}
                        onChange={(e) => setEditedData({
                          ...editedData,
                          companyInfo: { ...editedData.companyInfo!, mainProducts: e.target.value }
                        })}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    ) : (
                      <p className="font-medium text-gray-900 text-sm">{supplier.companyInfo.mainProducts}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* 审核操作 */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-gray-600" />
                  审核决策
                </h3>
                
                {/* 操作选择 */}
                <div className="flex gap-3 mb-4">
                  <button
                    onClick={() => setAction('approve')}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all ${
                      action === 'approve'
                        ? 'bg-green-500 border-green-500 text-white shadow-lg'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-green-500'
                    }`}
                  >
                    <CheckCircle className="w-6 h-6 mx-auto mb-1" />
                    <p className="text-sm font-medium">通过</p>
                  </button>
                  {canReturn && (
                    <button
                      onClick={() => setAction('return')}
                      className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all ${
                        action === 'return'
                          ? 'bg-yellow-500 border-yellow-500 text-white shadow-lg'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-yellow-500'
                      }`}
                    >
                      <AlertTriangle className="w-6 h-6 mx-auto mb-1" />
                      <p className="text-sm font-medium">退回修改</p>
                    </button>
                  )}
                  <button
                    onClick={() => setAction('reject')}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all ${
                      action === 'reject'
                        ? 'bg-red-500 border-red-500 text-white shadow-lg'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-red-500'
                    }`}
                  >
                    <XCircle className="w-6 h-6 mx-auto mb-1" />
                    <p className="text-sm font-medium">拒绝</p>
                  </button>
                </div>

                {/* 审核意见 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    审核意见 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={
                      action === 'approve' ? '请填写通过原因和建议...' :
                      action === 'reject' ? '请详细说明拒绝原因...' :
                      action === 'return' ? '请说明需要修改的内容...' :
                      '请选择审核操作后填写意见...'
                    }
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                {/* AI建议 */}
                {action && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-blue-900 mb-1">AI建议</p>
                        <p className="text-xs text-blue-700">
                          {action === 'approve' && '该供应商资质齐全，建议通过审核。注意关注后续产品质量。'}
                          {action === 'reject' && '拒绝时请详细说明原因，帮助供应商改进。'}
                          {action === 'return' && '退回时请明确指出需要完善的具体内容。'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="bg-gray-50 px-6 py-4 flex gap-3 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors font-medium text-sm"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!action || !comment.trim()}
            className="flex-1 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium text-sm shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            提交审核
          </button>
        </div>
      </motion.div>
    </div>
  );
}
