import { useState } from 'react';
import { motion } from 'motion/react';
import {
  X,
  CheckCircle,
  XCircle,
  Building2,
  FileText,
  Shield,
  Award,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  Package,
  TrendingUp,
  Users,
  Sparkles,
  Wand2,
  RefreshCw,
  Upload,
  Download,
  Eye,
  AlertTriangle,
  Send,
  ArrowRight
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  companyName: string;
  logo: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  category: string;
  registrationDate: string;
  status: string;
  salesmanName: string;
  salesmanId: string;
  managerName?: string;
  productCount: number;
  totalSales: number;
  commission: number;
  businessLicense: string;
  taxId: string;
  bankAccount: string;
  qualityScore: number;
  complianceScore: number;
  currentReviewer?: string;
  reviewNotes?: string;
}

interface SupplierAuditModalProps {
  supplier: Supplier;
  onClose: () => void;
  onApprove: (supplierId: string, notes: string) => void;
  onReject: (supplierId: string, reason: string) => void;
}

export function SupplierAuditModal({ supplier, onClose, onApprove, onReject }: SupplierAuditModalProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [approveNotes, setApproveNotes] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [aiOptimizing, setAiOptimizing] = useState(false);
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({
    companyName: supplier.companyName,
    contactPerson: supplier.contactPerson,
    phone: supplier.phone,
    email: supplier.email,
    address: supplier.address,
    category: supplier.category
  });

  const tabs = [
    { id: 'basic', name: '基本信息', icon: Building2, color: 'blue' },
    { id: 'qualifications', name: '资质证照', icon: Shield, color: 'green' },
    { id: 'business', name: '经营信息', icon: TrendingUp, color: 'purple' },
    { id: 'flow', name: '审核流程', icon: ArrowRight, color: 'orange' }
  ];

  const auditFlow = [
    {
      stage: '业务员初审',
      reviewer: supplier.salesmanName,
      status: ['salesman-review', 'manager-review', 'admin-review', 'approved'].includes(supplier.status) ? 'completed' : 'pending',
      time: '2024-12-01 10:30',
      notes: '供应商资质齐全，已优化基本信息'
    },
    {
      stage: '业务经理复审',
      reviewer: supplier.managerName || '王总监',
      status: ['manager-review', 'admin-review', 'approved'].includes(supplier.status) ? 'current' : 'pending',
      time: supplier.status === 'manager-review' ? '进行中' : '-',
      notes: supplier.status === 'manager-review' ? '审核中...' : '等待初审完成'
    },
    {
      stage: '公司负责人终审',
      reviewer: '张总',
      status: supplier.status === 'approved' ? 'completed' : ['admin-review'].includes(supplier.status) ? 'current' : 'pending',
      time: supplier.status === 'approved' ? '2024-12-03 14:20' : supplier.status === 'admin-review' ? '进行中' : '-',
      notes: supplier.status === 'approved' ? '审核通过，已开通权限' : supplier.status === 'admin-review' ? '最终审核中...' : '等待复审完成'
    }
  ];

  const handleAIOptimize = async () => {
    setAiOptimizing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setFieldValues({
      ...fieldValues,
      companyName: fieldValues.companyName + '（已认证）',
      address: fieldValues.address + ' | 注册地址与经营地址一致'
    });
    
    alert('AI已优化供应商信息：\n\n✓ 补充公司认证标识\n✓ 优化地址格式\n✓ 验证联系方式\n✓ 标准化类目分类\n\n建议继续审核流程');
    setAiOptimizing(false);
  };

  const handleApproveClick = () => {
    if (!approveNotes.trim()) {
      alert('请填写审核意见');
      return;
    }
    onApprove(supplier.id, approveNotes);
  };

  const handleRejectClick = () => {
    if (!rejectReason.trim()) {
      alert('请填写拒绝原因');
      return;
    }
    onReject(supplier.id, rejectReason);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* 头部 */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                {supplier.logo}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{supplier.name}</h3>
                <p className="text-sm text-white/80">{supplier.companyName}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* 供应商概览信息 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-white/70 mb-1">推荐业务员</p>
                <p className="font-semibold">{supplier.salesmanName}</p>
              </div>
              <div>
                <p className="text-xs text-white/70 mb-1">产品数量</p>
                <p className="font-semibold">{supplier.productCount} 个</p>
              </div>
              <div>
                <p className="text-xs text-white/70 mb-1">累计销售额</p>
                <p className="font-semibold">¥{supplier.totalSales.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-white/70 mb-1">业务员收益</p>
                <p className="font-semibold text-yellow-300">¥{supplier.commission.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* 标签页 */}
          <div className="flex gap-2 mt-3 border-b border-white/20">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'basic' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">基本信息</h4>
                <button
                  onClick={handleAIOptimize}
                  disabled={aiOptimizing}
                  className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all text-sm font-medium flex items-center gap-2 disabled:opacity-50"
                >
                  {aiOptimizing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      优化中...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4" />
                      AI优化信息
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">公司全称</label>
                  <input
                    type="text"
                    value={fieldValues.companyName}
                    onChange={(e) => setFieldValues({ ...fieldValues, companyName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">业务类目</label>
                  <input
                    type="text"
                    value={fieldValues.category}
                    onChange={(e) => setFieldValues({ ...fieldValues, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">联系人</label>
                  <input
                    type="text"
                    value={fieldValues.contactPerson}
                    onChange={(e) => setFieldValues({ ...fieldValues, contactPerson: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">联系电话</label>
                  <input
                    type="text"
                    value={fieldValues.phone}
                    onChange={(e) => setFieldValues({ ...fieldValues, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">电子邮箱</label>
                  <input
                    type="email"
                    value={fieldValues.email}
                    onChange={(e) => setFieldValues({ ...fieldValues, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">注册时间</label>
                  <input
                    type="text"
                    value={supplier.registrationDate}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">公司地址</label>
                  <input
                    type="text"
                    value={fieldValues.address}
                    onChange={(e) => setFieldValues({ ...fieldValues, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'qualifications' && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 mb-4">资质证照</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-gray-900">营业执照</span>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">已上传</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    证照编号: {supplier.businessLicense}
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm flex items-center justify-center gap-1">
                      <Eye className="w-4 h-4" />
                      查看
                    </button>
                    <button className="flex-1 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm flex items-center justify-center gap-1">
                      <Download className="w-4 h-4" />
                      下载
                    </button>
                  </div>
                </div>

                <div className="border-2 border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-gray-900">税务登记证</span>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">已上传</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    税号: {supplier.taxId}
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm flex items-center justify-center gap-1">
                      <Eye className="w-4 h-4" />
                      查看
                    </button>
                    <button className="flex-1 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm flex items-center justify-center gap-1">
                      <Download className="w-4 h-4" />
                      下载
                    </button>
                  </div>
                </div>

                <div className="border-2 border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-purple-600" />
                      <span className="font-medium text-gray-900">开户许可证</span>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">已上传</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    账号: {supplier.bankAccount}****
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm flex items-center justify-center gap-1">
                      <Eye className="w-4 h-4" />
                      查看
                    </button>
                    <button className="flex-1 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm flex items-center justify-center gap-1">
                      <Download className="w-4 h-4" />
                      下载
                    </button>
                  </div>
                </div>

                <div className="border-2 border-dashed border-orange-300 rounded-xl p-4 bg-orange-50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-orange-600" />
                      <span className="font-medium text-gray-900">品牌授权书</span>
                    </div>
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">待上传</span>
                  </div>
                  <div className="text-sm text-orange-600 mb-2">
                    建议补充品牌授权证明
                  </div>
                  <button className="w-full px-3 py-1.5 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition-colors text-sm flex items-center justify-center gap-1">
                    <Upload className="w-4 h-4" />
                    上传文件
                  </button>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-blue-900 mb-1">AI智能审核建议</h5>
                    <p className="text-sm text-blue-700">
                      ✓ 营业执照有效期正常，注册资本充足<br/>
                      ✓ 税务登记信息完整，纳税信用良好<br/>
                      ⚠ 建议补充品牌授权书，提升合规性
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'business' && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 mb-4">经营信息</h4>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">产品数量</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{supplier.productCount}</p>
                  <p className="text-xs text-gray-600 mt-1">个在售产品</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-700">累计销售额</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">¥{supplier.totalSales.toLocaleString()}</p>
                  <p className="text-xs text-gray-600 mt-1">总销售金额</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium text-gray-700">业务员收益</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">¥{supplier.commission.toLocaleString()}</p>
                  <p className="text-xs text-gray-600 mt-1">推荐佣金</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="border border-gray-200 rounded-xl p-4">
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-orange-500" />
                    质量评分
                  </h5>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="h-3 rounded-full bg-gradient-to-r from-orange-400 to-orange-600"
                        style={{ width: `${supplier.qualityScore || 0}%` }}
                      />
                    </div>
                    <span className="text-lg font-bold text-gray-900">{supplier.qualityScore || 0}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">基于产品质量、服务评价等综合评估</p>
                </div>

                <div className="border border-gray-200 rounded-xl p-4">
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-500" />
                    合规评分
                  </h5>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="h-3 rounded-full bg-gradient-to-r from-green-400 to-green-600"
                        style={{ width: `${supplier.complianceScore}%` }}
                      />
                    </div>
                    <span className="text-lg font-bold text-gray-900">{supplier.complianceScore}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">基于资质完整度、合规性等评估</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'flow' && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 mb-4">审核流程</h4>
              
              <div className="relative">
                {auditFlow.map((step, index) => (
                  <div key={index} className="relative pb-8 last:pb-0">
                    {index < auditFlow.length - 1 && (
                      <div className={`absolute left-6 top-12 bottom-0 w-0.5 ${
                        step.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                      }`} />
                    )}
                    
                    <div className={`relative flex gap-4 p-4 rounded-xl border-2 ${
                      step.status === 'completed' ? 'bg-green-50 border-green-300' :
                      step.status === 'current' ? 'bg-blue-50 border-blue-300' :
                      'bg-gray-50 border-gray-200'
                    }`}>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                        step.status === 'completed' ? 'bg-green-500' :
                        step.status === 'current' ? 'bg-blue-500' :
                        'bg-gray-300'
                      }`}>
                        {step.status === 'completed' ? (
                          <CheckCircle className="w-6 h-6 text-white" />
                        ) : step.status === 'current' ? (
                          <RefreshCw className="w-6 h-6 text-white animate-spin" />
                        ) : (
                          <span className="text-white font-bold">{index + 1}</span>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-semibold text-gray-900">{step.stage}</h5>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            step.status === 'completed' ? 'bg-green-100 text-green-700' :
                            step.status === 'current' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {step.status === 'completed' ? '已完成' :
                             step.status === 'current' ? '进行中' :
                             '待审核'}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            审核人: {step.reviewer}
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            时间: {step.time}
                          </div>
                          {step.notes && (
                            <div className="flex items-start gap-2 mt-2 p-2 bg-white rounded border border-gray-200">
                              <FileText className="w-4 h-4 flex-shrink-0 mt-0.5" />
                              <span>{step.notes}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 底部操作区 */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          {supplier.status !== 'approved' && supplier.status !== 'rejected' ? (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">审核意见</label>
                <textarea
                  value={approveNotes}
                  onChange={(e) => setApproveNotes(e.target.value)}
                  placeholder="请填写审核意见，如发现问题请详细说明..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    if (rejectReason || confirm('确定要拒绝该供应商吗？请填写拒绝原因。')) {
                      const reason = prompt('请输入拒绝原因：');
                      if (reason) {
                        onReject(supplier.id, reason);
                      }
                    }
                  }}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  拒绝
                </button>
                <button
                  onClick={handleApproveClick}
                  className="flex-1 px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  通过并提交下一级审核
                </button>
              </div>
            </>
          ) : (
            <div className="flex justify-between items-center">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                supplier.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {supplier.status === 'approved' ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">该供应商已审核通过</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5" />
                    <span className="font-medium">该供应商已被拒绝</span>
                  </>
                )}
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                关闭
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
