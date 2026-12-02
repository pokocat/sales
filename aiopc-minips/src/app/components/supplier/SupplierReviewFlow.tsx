import { useState } from 'react';
import {
  FileCheck,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Award,
  FileText,
  Image as ImageIcon,
  Building2,
  Eye,
  Sparkles,
} from 'lucide-react';

type ReviewMode = 'review-first' | 'upload-first';
type ReviewStatus = 'pending' | 'reviewing' | 'approved' | 'rejected';

interface SupplierApplication {
  id: string;
  name: string;
  type: string;
  country: string;
  contact: string;
  phone: string;
  email: string;
  applyDate: string;
  status: ReviewStatus;
  reviewMode: ReviewMode;
  
  // 资质文件
  qualifications: {
    businessLicense?: string;
    taxCertificate?: string;
    certification?: string[];
    productPhotos?: string[];
  };
  
  // AI评分
  aiScore: {
    overall: number;
    qualificationComplete: number;
    businessStrength: number;
    riskAssessment: number;
  };
  
  // 产品信息（先上货后审核模式）
  products?: number;
  pendingReview?: boolean;
}

export function SupplierReviewFlow() {
  const [selectedApplication, setSelectedApplication] = useState<SupplierApplication | null>(null);

  // 申请列表
  const applications: SupplierApplication[] = [
    {
      id: '1',
      name: '优品国际贸易有限公司',
      type: '海外供应商',
      country: '美国',
      contact: '张经理',
      phone: '+1 323-555-0123',
      email: 'zhang@youpin.com',
      applyDate: '2025-11-24 10:30',
      status: 'pending',
      reviewMode: 'review-first',
      qualifications: {
        businessLicense: 'business_license.pdf',
        taxCertificate: 'tax_cert.pdf',
        certification: ['FDA认证', 'GMP认证'],
        productPhotos: ['photo1.jpg', 'photo2.jpg'],
      },
      aiScore: {
        overall: 92,
        qualificationComplete: 95,
        businessStrength: 88,
        riskAssessment: 93,
      },
    },
    {
      id: '2',
      name: '跨境优选供应商',
      type: '经销商',
      country: '日本',
      contact: '田中先生',
      phone: '+81 3-1234-5678',
      email: 'tanaka@jp.com',
      applyDate: '2025-11-25 14:20',
      status: 'reviewing',
      reviewMode: 'upload-first',
      qualifications: {
        businessLicense: 'license_jp.pdf',
        certification: ['原产地证明'],
      },
      products: 45,
      pendingReview: true,
      aiScore: {
        overall: 78,
        qualificationComplete: 72,
        businessStrength: 85,
        riskAssessment: 75,
      },
    },
    {
      id: '3',
      name: '良品药业供应链',
      type: '生产厂家',
      country: '中国',
      contact: '王总',
      phone: '020-12345678',
      email: 'wang@medicine.com',
      applyDate: '2025-11-26 09:15',
      status: 'approved',
      reviewMode: 'review-first',
      qualifications: {
        businessLicense: 'business_cn.pdf',
        taxCertificate: 'tax_cn.pdf',
        certification: ['药品经营许可证', 'GSP认证', 'GMP认证'],
      },
      products: 234,
      aiScore: {
        overall: 96,
        qualificationComplete: 98,
        businessStrength: 95,
        riskAssessment: 95,
      },
    },
  ];

  const getStatusInfo = (status: ReviewStatus) => {
    switch (status) {
      case 'pending':
        return { icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50', text: '待审核' };
      case 'reviewing':
        return { icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50', text: '审核中' };
      case 'approved':
        return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', text: '已通过' };
      case 'rejected':
        return { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50', text: '已拒绝' };
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const handleApprove = (id: string) => {
    alert(`已通过供应商审核：${id}`);
  };

  const handleReject = (id: string) => {
    alert(`已拒绝供应商申请：${id}`);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">供应商审核流程</h1>
        <p className="text-gray-600">管理供应商申请和资质审核</p>
      </div>

      {/* 申请列表 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">供应商申请列表</h2>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg text-sm">
              待审核 ({applications.filter(a => a.status === 'pending').length})
            </button>
            <button className="px-4 py-2 bg-green-100 text-green-600 rounded-lg text-sm">
              已通过 ({applications.filter(a => a.status === 'approved').length})
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {applications.map((app) => {
            const statusInfo = getStatusInfo(app.status);
            const StatusIcon = statusInfo.icon;
            const overallScoreColor = getScoreColor(app.aiScore.overall);

            return (
              <div
                key={app.id}
                className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow"
              >
                {/* 基本信息 */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{app.name}</h3>
                        <span className={`px-3 py-1 ${statusInfo.bg} ${statusInfo.color} rounded-full text-xs font-medium flex items-center gap-1`}>
                          <StatusIcon className="w-3 h-3" />
                          {statusInfo.text}
                        </span>
                        <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs">
                          {app.reviewMode === 'review-first' ? '先审核后上货' : '先上货后审核'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{app.type}</span>
                        <span>{app.country}</span>
                        <span>{app.contact}</span>
                        <span>{app.applyDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* AI评分 */}
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-purple-500" />
                      <span className="text-sm text-gray-600">AI综合评分</span>
                    </div>
                    <p className={`text-4xl font-semibold ${overallScoreColor}`}>
                      {app.aiScore.overall}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {app.aiScore.overall >= 90 ? '优秀' : app.aiScore.overall >= 75 ? '良好' : '一般'}
                    </p>
                  </div>
                </div>

                {/* 详细评分 */}
                <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <p className={`text-2xl font-semibold ${getScoreColor(app.aiScore.qualificationComplete)}`}>
                      {app.aiScore.qualificationComplete}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">资质完整度</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-2xl font-semibold ${getScoreColor(app.aiScore.businessStrength)}`}>
                      {app.aiScore.businessStrength}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">业务实力</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-2xl font-semibold ${getScoreColor(app.aiScore.riskAssessment)}`}>
                      {app.aiScore.riskAssessment}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">风险评估</p>
                  </div>
                </div>

                {/* 资质文件 */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">已提交资质:</p>
                  <div className="flex flex-wrap gap-2">
                    {app.qualifications.businessLicense && (
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        营业执照
                      </span>
                    )}
                    {app.qualifications.taxCertificate && (
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs flex items-center gap-1">
                        <FileCheck className="w-3 h-3" />
                        税务证明
                      </span>
                    )}
                    {app.qualifications.certification?.map((cert, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-xs flex items-center gap-1"
                      >
                        <Award className="w-3 h-3" />
                        {cert}
                      </span>
                    ))}
                    {app.qualifications.productPhotos && (
                      <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-lg text-xs flex items-center gap-1">
                        <ImageIcon className="w-3 h-3" />
                        产品图片 ({app.qualifications.productPhotos.length})
                      </span>
                    )}
                  </div>
                </div>

                {/* 产品信息（先上货后审核模式） */}
                {app.products !== undefined && (
                  <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      <p className="text-sm font-medium text-yellow-800">
                        该供应商已上传 {app.products} 个产品，待审核
                      </p>
                    </div>
                    <p className="text-xs text-yellow-700">
                      请及时审核供应商资质和产品信息，确保平台商品质量
                    </p>
                  </div>
                )}

                {/* 操作按钮 */}
                {app.status === 'pending' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => setSelectedApplication(app)}
                      className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                    >
                      查看详情
                    </button>
                    <button
                      onClick={() => handleApprove(app.id)}
                      className="flex-1 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium flex items-center justify-center gap-1"
                    >
                      <CheckCircle className="w-4 h-4" />
                      通过审核
                    </button>
                    <button
                      onClick={() => handleReject(app.id)}
                      className="flex-1 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      拒绝申请
                    </button>
                  </div>
                )}

                {app.status === 'approved' && (
                  <div className="flex gap-3">
                    <button className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm">
                      查看供应商详情
                    </button>
                    <button className="flex-1 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                      查看供应产品 ({app.products})
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}