import { useState } from 'react';
import { Search, Filter, Download, Sparkles, TrendingUp, AlertCircle } from 'lucide-react';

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

interface ApplicationListProps {
  onApplicationSelect: (application: Application) => void;
}

export function ApplicationList({ onApplicationSelect }: ApplicationListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'time' | 'score'>('time');

  const mockApplications: Application[] = [
    {
      id: '1',
      applicantName: '张三',
      applicantCompany: '上海优品科技有限公司',
      systemType: 'SAAS系统层',
      productTypes: ['云仓囤货', '一件代发'],
      status: 'pending',
      submitTime: '2025-11-26 10:30',
      aiScore: 95,
      aiRecommendation: '强烈推荐通过，申请资料完整，业务模式清晰，预计月GMV可达500万',
    },
    {
      id: '2',
      applicantName: '李四',
      applicantCompany: '北京创新电商',
      systemType: '平台系统层',
      productTypes: ['CPS', '跨境'],
      status: 'pending',
      submitTime: '2025-11-26 09:15',
      parentSystemId: 'SYS-001',
      aiScore: 88,
      aiRecommendation: '建议通过，具备跨境电商经验，建议配置跨境专属模板',
    },
    {
      id: '3',
      applicantName: '王五',
      applicantCompany: '深圳智联网络',
      systemType: 'SAAS系统层',
      productTypes: ['知识付费'],
      status: 'approved',
      submitTime: '2025-11-25 16:20',
      aiScore: 92,
      aiRecommendation: '已通过，知识付费垂直领域，建议配置内容运营模板',
    },
    {
      id: '4',
      applicantName: '赵六',
      applicantCompany: '广州健康医药',
      systemType: '平台系统层',
      productTypes: ['药品'],
      status: 'pending',
      submitTime: '2025-11-25 14:00',
      parentSystemId: 'SYS-002',
      aiScore: 72,
      aiRecommendation: '需谨慎审核，药品类目需验证相关资质证书',
    },
    {
      id: '5',
      applicantName: '孙七',
      applicantCompany: '成都智慧供应链',
      systemType: 'SAAS系统层',
      productTypes: ['云仓囤货', 'CPS'],
      status: 'rejected',
      submitTime: '2025-11-24 11:30',
      aiScore: 58,
      aiRecommendation: '建议拒绝，缺少核心资质材料，业务描述不清晰',
    },
    {
      id: '6',
      applicantName: '周八',
      applicantCompany: '杭州跨境优选',
      systemType: '平台系统层',
      productTypes: ['跨境', '一件代发'],
      status: 'pending',
      submitTime: '2025-11-26 08:00',
      parentSystemId: 'SYS-001',
      aiScore: 85,
      aiRecommendation: '建议通过，跨境业务经验丰富，建议配置海外仓模板',
    },
  ];

  const filteredApplications = mockApplications
    .filter((app) => {
      const matchesSearch =
        app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicantCompany.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'score') {
        return (b.aiScore || 0) - (a.aiScore || 0);
      }
      return new Date(b.submitTime).getTime() - new Date(a.submitTime).getTime();
    });

  const stats = {
    total: mockApplications.length,
    pending: mockApplications.filter((a) => a.status === 'pending').length,
    approved: mockApplications.filter((a) => a.status === 'approved').length,
    rejected: mockApplications.filter((a) => a.status === 'rejected').length,
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-orange-100 text-orange-700',
      approved: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
    };
    const labels = {
      pending: '待审核',
      approved: '已通过',
      rejected: '已拒绝',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const getAIScoreColor = (score: number) => {
    if (score >= 90) return 'from-green-500 to-emerald-600';
    if (score >= 80) return 'from-blue-500 to-indigo-600';
    if (score >= 70) return 'from-orange-500 to-amber-600';
    return 'from-red-500 to-rose-600';
  };

  return (
    <div className="p-8">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">渠道申请审核中心</h1>
        <p className="text-gray-600">AI智能评分 · 快速审核</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm mb-2">全部申请</p>
          <p className="text-3xl">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm mb-2">待审核</p>
          <p className="text-3xl text-orange-600">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm mb-2">已通过</p>
          <p className="text-3xl text-green-600">{stats.approved}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-600 text-sm mb-2">已拒绝</p>
          <p className="text-3xl text-red-600">{stats.rejected}</p>
        </div>
      </div>

      {/* 搜索和筛选 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="✨ AI智能搜索申请人或公司名称..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
            />
          </div>

          <div className="flex gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">全部状态</option>
              <option value="pending">待审核</option>
              <option value="approved">已通过</option>
              <option value="rejected">已拒绝</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'time' | 'score')}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="time">按时间排序</option>
              <option value="score">按AI评分排序</option>
            </select>

            <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
              <Download className="w-5 h-5" />
              导出
            </button>
          </div>
        </div>
      </div>

      {/* 申请列表 */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <div
            key={application.id}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onApplicationSelect(application)}
          >
            <div className="flex items-start gap-6">
              {/* AI评分 */}
              <div className="flex-shrink-0">
                <div
                  className={`w-20 h-20 rounded-xl bg-gradient-to-br ${getAIScoreColor(
                    application.aiScore || 0
                  )} flex flex-col items-center justify-center text-white`}
                >
                  <div className="text-2xl">{application.aiScore}</div>
                  <div className="text-xs opacity-90">AI评分</div>
                </div>
              </div>

              {/* 主要信息 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl mb-1">{application.applicantCompany}</h3>
                    <p className="text-gray-600">
                      申请人：{application.applicantName} · {application.submitTime}
                    </p>
                  </div>
                  {getStatusBadge(application.status)}
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                    {application.systemType}
                  </span>
                  {application.productTypes.map((type, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {type}
                    </span>
                  ))}
                  {application.parentSystemId && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      上级系统: {application.parentSystemId}
                    </span>
                  )}
                </div>

                {/* AI推荐 */}
                {application.aiRecommendation && (
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm mb-1">AI智能建议</p>
                        <p className="text-gray-700 text-sm">{application.aiRecommendation}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 操作按钮 */}
              <div className="flex-shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onApplicationSelect(application);
                  }}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  查看详情
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">没有找到符合条件的申请</p>
        </div>
      )}
    </div>
  );
}