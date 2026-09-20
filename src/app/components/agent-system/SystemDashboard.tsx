import { TrendingUp, Users, Building2, Network, AlertCircle, CheckCircle, Clock, Sparkles } from 'lucide-react';

interface SystemDashboardProps {
  onViewApplications: () => void;
}

export function SystemDashboard({ onViewApplications }: SystemDashboardProps) {
  const stats = [
    {
      label: '总系统数',
      value: '128',
      change: '+12',
      trend: 'up',
      icon: Building2,
      color: 'bg-blue-500',
    },
    {
      label: '待审核申请',
      value: '23',
      change: '+5',
      trend: 'up',
      icon: Clock,
      color: 'bg-orange-500',
    },
    {
      label: '活跃渠道商',
      value: '456',
      change: '+28',
      trend: 'up',
      icon: Users,
      color: 'bg-green-500',
    },
    {
      label: '系统关系',
      value: '342',
      change: '+15',
      trend: 'up',
      icon: Network,
      color: 'bg-purple-500',
    },
  ];

  const recentApplications = [
    {
      id: '1',
      applicant: '张三',
      company: '上海优品科技有限公司',
      type: 'SAAS系统层',
      status: 'pending',
      aiScore: 95,
      time: '2025-11-26 10:30',
    },
    {
      id: '2',
      applicant: '李四',
      company: '北京创新电商',
      type: '平台系统层',
      status: 'pending',
      aiScore: 88,
      time: '2025-11-26 09:15',
    },
    {
      id: '3',
      applicant: '王五',
      company: '深圳智联网络',
      type: 'SAAS系统层',
      status: 'approved',
      aiScore: 92,
      time: '2025-11-25 16:20',
    },
  ];

  const systemLayers = [
    {
      name: '生态母平台（B2B）',
      count: 1,
      status: 'active',
      revenue: '¥2,580,000',
    },
    {
      name: 'SAAS系统层',
      count: 45,
      status: 'active',
      revenue: '¥1,280,000',
    },
    {
      name: '平台系统层',
      count: 82,
      status: 'active',
      revenue: '¥680,000',
    },
  ];

  const productTypeDistribution = [
    { type: '云仓囤货', count: 32, percentage: 25 },
    { type: '一件代发', count: 45, percentage: 35 },
    { type: 'CPS', count: 28, percentage: 22 },
    { type: '跨境', count: 15, percentage: 12 },
    { type: '知识付费', count: 5, percentage: 4 },
    { type: '药品', count: 3, percentage: 2 },
  ];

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

  return (
    <div className="p-8">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">生态系统总览</h1>
        <p className="text-gray-600">多层级SAAS生态架构 · AI智能管理</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl mb-2">{stat.value}</p>
                  <div className="flex items-center gap-1 text-green-600 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>{stat.change} 本月</span>
                  </div>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* 系统层级分布 */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-6">系统层级分布</h2>
          <div className="space-y-4">
            {systemLayers.map((layer, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{layer.name}</h3>
                      <p className="text-sm text-gray-600">{layer.count} 个系统</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600 font-medium">{layer.revenue}</p>
                    <span className="text-xs text-gray-500">本月收益</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">运行正常</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 产品类型分布 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl mb-6">产品类型分布</h2>
          <div className="space-y-4">
            {productTypeDistribution.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">{item.type}</span>
                  <span className="text-sm">{item.count}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 最新申请 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600" />
            <h2 className="text-xl">最新申请（AI智能评分）</h2>
          </div>
          <button
            onClick={onViewApplications}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            查看全部
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4">申请人</th>
                <th className="text-left py-3 px-4">公司名称</th>
                <th className="text-left py-3 px-4">系统类型</th>
                <th className="text-left py-3 px-4">AI评分</th>
                <th className="text-left py-3 px-4">状态</th>
                <th className="text-left py-3 px-4">申请时间</th>
                <th className="text-left py-3 px-4">操作</th>
              </tr>
            </thead>
            <tbody>
              {recentApplications.map((app) => (
                <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">{app.applicant}</td>
                  <td className="py-4 px-4">{app.company}</td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                      {app.type}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                        {app.aiScore}
                      </div>
                      {app.aiScore >= 90 && (
                        <span className="text-xs text-green-600">强烈推荐</span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">{getStatusBadge(app.status)}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{app.time}</td>
                  <td className="py-4 px-4">
                    <button
                      onClick={onViewApplications}
                      className="text-indigo-600 hover:text-indigo-800 text-sm"
                    >
                      查看详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI提示 */}
      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-medium mb-2">AI智能建议</h3>
            <p className="text-gray-700 mb-3">
              检测到23个待审核申请，其中8个获得AI高分评级（90分以上）。建议优先审核：
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>上海优品科技（95分）- 建议配置云仓囤货+一件代发模式</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>深圳智联网络（92分）- 建议配置跨境+CPS模式</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                <span>3个申请存在风险提示，需要人工复核</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
