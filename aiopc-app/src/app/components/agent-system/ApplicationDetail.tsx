import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  FileText,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Sparkles,
  MessageSquare,
  TrendingUp,
  Users,
  DollarSign,
} from 'lucide-react';
import { AIReviewAssistant } from './AIReviewAssistant';

interface Application {
  id: string;
  applicantName: string;
  applicantCompany: string;
  systemType: string;
  productTypes: string[];
  status: 'pending' | 'approved' | 'rejected';
  submitTime: string;
  parentSystemId?: string;
  aiScore?: number;
  aiRecommendation?: string;
}

interface ApplicationDetailProps {
  application: Application;
  onBack: () => void;
  onUpdate: (application: Application) => void;
  onApproveAndConfig: (application: Application) => void;
}

export function ApplicationDetail({
  application,
  onBack,
  onUpdate,
  onApproveAndConfig,
}: ApplicationDetailProps) {
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [reviewNote, setReviewNote] = useState('');

  // 模拟详细数据
  const detailData = {
    contactInfo: {
      name: application.applicantName,
      email: 'zhangsan@youpin.com',
      phone: '13800138000',
      position: '运营总监',
    },
    companyInfo: {
      name: application.applicantCompany,
      address: '上海市浦东新区张江高科技园区',
      registrationNumber: '91310000MA1234567X',
      businessScope: '电子商务、软件开发、技术服务',
      foundedDate: '2020-03-15',
      employeeCount: '50-100人',
    },
    businessPlan: {
      expectedGMV: '500万/月',
      targetMarket: '华东地区中高端消费品市场',
      teamSize: 15,
      existingChannels: ['微信小程序', '抖音店铺', '淘宝店铺'],
      advantages: '拥有成熟的私域流量池，月活用户8万+，复购率达45%',
    },
    documents: [
      { name: '营业执照', status: 'verified', url: '#' },
      { name: '法人身份证', status: 'verified', url: '#' },
      { name: '商业计划书', status: 'verified', url: '#' },
      { name: '团队介绍', status: 'verified', url: '#' },
      { name: '资金证明', status: 'pending', url: '#' },
    ],
    aiAnalysis: {
      score: application.aiScore || 0,
      strengths: [
        '企业资质齐全，证照真实有效',
        '团队规模适中，具备运营能力',
        '已有成熟的渠道和用户基础',
        '业务规划清晰，目标明确',
        '所选产品类型与企业背景匹配',
      ],
      risks: [
        '资金证明待补充',
        '跨区域运营经验不足',
      ],
      suggestions: [
        '建议配置云仓囤货模式，降低库存压力',
        '建议开通一件代发功能，扩大SKU覆盖',
        '建议配置私域运营模板，发挥现有优势',
        '建议设置月度考核指标，GMV目标500万',
      ],
    },
  };

  const handleApprove = () => {
    const updatedApp = { ...application, status: 'approved' as const };
    onUpdate(updatedApp);
    onApproveAndConfig(updatedApp);
  };

  const handleReject = () => {
    if (reviewNote.trim()) {
      const updatedApp = { ...application, status: 'rejected' as const };
      onUpdate(updatedApp);
      alert('申请已拒绝');
      onBack();
    } else {
      alert('请填写拒绝理由');
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 返回按钮 */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        返回列表
      </button>

      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">{application.applicantCompany}</h1>
        <div className="flex items-center gap-4">
          <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full">
            {application.systemType}
          </span>
          {application.status === 'pending' && (
            <span className="px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full">
              待审核
            </span>
          )}
          {application.status === 'approved' && (
            <span className="px-4 py-1.5 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              已通过
            </span>
          )}
          {application.status === 'rejected' && (
            <span className="px-4 py-1.5 bg-red-100 text-red-700 rounded-full flex items-center gap-1">
              <XCircle className="w-4 h-4" />
              已拒绝
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：详细信息 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 联系人信息 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-600" />
              联系人信息
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">姓名</p>
                  <p>{detailData.contactInfo.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">邮箱</p>
                  <p>{detailData.contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">电话</p>
                  <p>{detailData.contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">职位</p>
                  <p>{detailData.contactInfo.position}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 公司信息 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-600" />
              公司信息
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">公司地址</p>
                  <p>{detailData.companyInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">统一社会信用代码</p>
                  <p>{detailData.companyInfo.registrationNumber}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">成立日期</p>
                  <p>{detailData.companyInfo.foundedDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">员工规模</p>
                  <p>{detailData.companyInfo.employeeCount}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-600">经营范围</p>
                  <p>{detailData.companyInfo.businessScope}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 业务规划 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              业务规划
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">预期GMV</p>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <p className="text-xl text-green-600">{detailData.businessPlan.expectedGMV}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">目标市场</p>
                <p>{detailData.businessPlan.targetMarket}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">团队规模</p>
                <p>{detailData.businessPlan.teamSize} 人</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">现有渠道</p>
                <div className="flex flex-wrap gap-2">
                  {detailData.businessPlan.existingChannels.map((channel, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {channel}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">核心优势</p>
                <p>{detailData.businessPlan.advantages}</p>
              </div>
            </div>
          </div>

          {/* 产品类型 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl mb-4">申请产品类型</h2>
            <div className="flex flex-wrap gap-3">
              {application.productTypes.map((type, index) => (
                <div key={index} className="px-4 py-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                  <p className="text-indigo-700">{type}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 资料文件 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              提交资料
            </h2>
            <div className="space-y-3">
              {detailData.documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-gray-400" />
                    <span>{doc.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {doc.status === 'verified' ? (
                      <span className="flex items-center gap-1 text-green-600 text-sm">
                        <CheckCircle className="w-4 h-4" />
                        已验证
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-orange-600 text-sm">
                        <AlertTriangle className="w-4 h-4" />
                        待补充
                      </span>
                    )}
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm">
                      查看
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：AI分析和操作 */}
        <div className="space-y-6">
          {/* AI评分 */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl">AI智能评分</h2>
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="text-center mb-6">
              <div className="text-6xl mb-2">{detailData.aiAnalysis.score}</div>
              <p className="opacity-90">综合评分</p>
            </div>
            {detailData.aiAnalysis.score >= 90 && (
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                <p className="font-medium">🎉 强烈推荐通过</p>
                <p className="text-sm opacity-90 mt-1">该申请质量优秀</p>
              </div>
            )}
          </div>

          {/* AI分析详情 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl mb-4">AI分析报告</h2>

            {/* 优势 */}
            <div className="mb-4">
              <p className="text-sm mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                优势分析
              </p>
              <div className="space-y-2">
                {detailData.aiAnalysis.strengths.map((strength, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5" />
                    <span className="text-gray-700">{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 风险 */}
            <div className="mb-4">
              <p className="text-sm mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                风险提示
              </p>
              <div className="space-y-2">
                {detailData.aiAnalysis.risks.map((risk, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5" />
                    <span className="text-gray-700">{risk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 建议 */}
            <div>
              <p className="text-sm mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                配置建议
              </p>
              <div className="space-y-2">
                {detailData.aiAnalysis.suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5" />
                    <span className="text-gray-700">{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI助手 */}
          <button
            onClick={() => setShowAIAssistant(!showAIAssistant)}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            咨询AI审核助手
          </button>

          {/* 审核操作 */}
          {application.status === 'pending' && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl mb-4">审核操作</h2>

              <textarea
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                placeholder="请输入审核意见..."
                className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows={4}
              />

              <div className="flex gap-3">
                <button
                  onClick={handleApprove}
                  className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  通过并配置系统
                </button>
                <button
                  onClick={handleReject}
                  className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                  <XCircle className="w-5 h-5" />
                  拒绝申请
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI助手对话框 */}
      {showAIAssistant && (
        <AIReviewAssistant
          application={application}
          onClose={() => setShowAIAssistant(false)}
        />
      )}
    </div>
  );
}
