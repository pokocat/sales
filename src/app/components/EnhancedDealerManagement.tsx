import { motion } from "motion/react";
import { 
  Users,
  Bot,
  TrendingUp,
  DollarSign,
  Search,
  Filter,
  Plus,
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  Award,
  Star,
  Sparkles,
  Eye,
  Edit,
  Trash2,
  GitBranch,
  Target
} from 'lucide-react';
import { useState } from "react";

export function EnhancedDealerManagement() {
  const [viewMode, setViewMode] = useState<'all' | 'pending' | 'active' | 'inactive'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const dealerStats = [
    {
      title: 'AI自动审核',
      value: '23',
      subtitle: '待审核申请',
      icon: Bot,
      gradient: 'from-purple-500 to-purple-600',
      action: 'AI已评分'
    },
    {
      title: '活跃渠道商',
      value: '247',
      subtitle: '+12 本月新增',
      icon: Users,
      gradient: 'from-blue-500 to-blue-600',
      action: '查看详情'
    },
    {
      title: '本月分润',
      value: '¥45.2K',
      subtitle: '+28.5%',
      icon: DollarSign,
      gradient: 'from-teal-500 to-teal-600',
      action: 'AI自动结算'
    },
    {
      title: '综合评分',
      value: '92.5',
      subtitle: 'AI综合评估',
      icon: Award,
      gradient: 'from-pink-500 to-pink-600',
      action: '优秀'
    },
  ];

  const pendingApplications = [
    {
      id: '1',
      name: '张三',
      company: '北京科技有限公司',
      type: '一级渠道',
      aiScore: 95,
      creditScore: 'A+',
      experience: '5年',
      capital: '100万',
      market: '华北地区',
      status: 'pending',
      appliedDate: '2024-12-01',
      aiSuggestion: '强烈推荐'
    },
    {
      id: '2',
      name: '李四',
      company: '上海贸易公司',
      type: '二级渠道',
      aiScore: 88,
      creditScore: 'A',
      experience: '3年',
      capital: '50万',
      market: '华东地区',
      status: 'pending',
      appliedDate: '2024-12-01',
      aiSuggestion: '推荐'
    },
    {
      id: '3',
      name: '王五',
      company: '广州商贸',
      type: '一级渠道',
      aiScore: 76,
      creditScore: 'B+',
      experience: '2年',
      capital: '30万',
      market: '华南地区',
      status: 'pending',
      appliedDate: '2024-12-02',
      aiSuggestion: '谨慎考虑'
    },
  ];

  const activeDealers = [
    {
      id: 'D001',
      name: '华东区总渠道',
      level: '一级渠道',
      members: 45,
      sales: '¥328,000',
      commission: '¥12,500',
      performance: 95,
      status: 'active',
      joinDate: '2024-01-15'
    },
    {
      id: 'D002',
      name: '华北区总渠道',
      level: '一级渠道',
      members: 38,
      sales: '¥298,000',
      commission: '¥10,800',
      performance: 92,
      status: 'active',
      joinDate: '2024-02-20'
    },
    {
      id: 'D003',
      name: '华南区总渠道',
      level: '一级渠道',
      members: 32,
      sales: '¥256,000',
      commission: '¥9,200',
      performance: 88,
      status: 'active',
      joinDate: '2024-03-10'
    },
    {
      id: 'D004',
      name: '西南区总渠道',
      level: '二级渠道',
      members: 28,
      sales: '¥198,000',
      commission: '¥7,100',
      performance: 85,
      status: 'active',
      joinDate: '2024-04-05'
    },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100 border-green-200';
    if (score >= 80) return 'text-blue-600 bg-blue-100 border-blue-200';
    if (score >= 70) return 'text-orange-600 bg-orange-100 border-orange-200';
    return 'text-red-600 bg-red-100 border-red-200';
  };

  const getSuggestionColor = (suggestion: string) => {
    if (suggestion === '强烈推荐') return 'bg-green-500';
    if (suggestion === '推荐') return 'bg-blue-500';
    return 'bg-orange-500';
  };

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">AI渠道管理中心</h2>
          <p className="text-gray-600 mt-1">AI自动审核 · 智能分润 · 零人工成本</p>
        </div>
        <button className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-teal-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all">
          <Plus className="w-5 h-5" />
          <span>AI智能招募</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dealerStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-2 py-1 rounded-lg bg-purple-100 text-purple-600 text-xs font-semibold">
                      {stat.action}
                    </span>
                  </div>

                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-1">{stat.title}</div>
                  <div className="text-xs text-gray-500">{stat.subtitle}</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* AI Pending Applications */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl font-bold text-gray-900">AI待审核申请</h3>
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-600 text-sm font-semibold">
              23个待审核
            </span>
          </div>
          <button className="px-4 py-2 rounded-xl bg-white/80 border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-white transition-all">
            AI一键审批
          </button>
        </div>

        <div className="grid gap-4">
          {pendingApplications.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-start gap-6">
                {/* Avatar & Basic Info */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-teal-500 flex items-center justify-center text-white text-xl font-bold">
                    {app.name.charAt(0)}
                  </div>
                </div>

                {/* Info Grid */}
                <div className="flex-1 grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{app.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{app.company}</p>
                    <span className="inline-block px-3 py-1 rounded-lg bg-blue-100 text-blue-600 text-xs font-semibold">
                      {app.type}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">经验:</span>
                      <span className="text-sm font-semibold text-gray-900">{app.experience}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">资金:</span>
                      <span className="text-sm font-semibold text-gray-900">{app.capital}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">市场:</span>
                      <span className="text-sm font-semibold text-gray-900">{app.market}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">信用:</span>
                      <span className="px-2 py-1 rounded-lg bg-green-100 text-green-600 text-xs font-bold">
                        {app.creditScore}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">申请日期:</span>
                      <span className="text-sm text-gray-600">{app.appliedDate}</span>
                    </div>
                  </div>
                </div>

                {/* AI Score & Actions */}
                <div className="flex-shrink-0 text-right space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                      <span className="text-xs text-gray-500">AI评分</span>
                    </div>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${getScoreColor(app.aiScore)}`}>
                      <span className="text-2xl font-bold">{app.aiScore}</span>
                      <span className="text-xs">分</span>
                    </div>
                  </div>

                  <div className={`px-3 py-1 rounded-lg ${getSuggestionColor(app.aiSuggestion)} text-white text-xs font-semibold`}>
                    {app.aiSuggestion}
                  </div>

                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors">
                      <XCircle className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-semibold transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Active Dealers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">活跃渠道商</h3>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="✨ AI智能搜索渠道商..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-xl border-2 border-purple-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 placeholder:text-purple-400"
              />
            </div>
            <button className="px-4 py-2 rounded-xl bg-white/80 border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-white transition-all">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  渠道商信息
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  级别
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  下级成员
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  本月销售
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  本月分润
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  绩效评分
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {activeDealers.map((dealer, index) => (
                <motion.tr
                  key={dealer.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white font-bold">
                        {dealer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{dealer.name}</p>
                        <p className="text-xs text-gray-500">{dealer.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 rounded-lg bg-purple-100 text-purple-600 text-sm font-semibold">
                      {dealer.level}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-gray-400" />
                      <span className="font-semibold text-gray-900">{dealer.members}</span>
                      <span className="text-xs text-gray-500">人</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-900">{dealer.sales}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-teal-600">{dealer.commission}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            dealer.performance >= 90 ? 'bg-green-500' :
                            dealer.performance >= 80 ? 'bg-blue-500' : 'bg-orange-500'
                          }`}
                          style={{ width: `${dealer.performance}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-gray-900 w-12">
                        {dealer.performance}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <Edit className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <MoreVertical className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
