import { useState } from 'react';
import {
  UserPlus,
  Share2,
  Gift,
  DollarSign,
  TrendingUp,
  Users,
  Award,
  Copy,
  QrCode,
  Sparkles,
  CheckCircle,
  Clock,
  XCircle,
  Settings,
  Target,
} from 'lucide-react';

interface InviteReward {
  id: string;
  name: string;
  type: 'fixed' | 'percentage' | 'tiered' | 'custom';
  description: string;
  config: any;
  isActive: boolean;
  aiRecommended?: boolean;
}

interface InvitedSupplier {
  id: string;
  name: string;
  inviter: string;
  inviteDate: string;
  status: 'pending' | 'approved' | 'rejected';
  productsCount: number;
  revenue: number;
  reward: number;
}

export function SupplierInviteSystem() {
  const [showRewardConfig, setShowRewardConfig] = useState(false);
  const [selectedRewardMode, setSelectedRewardMode] = useState<string>('');

  // 邀请奖励模式
  const rewardModes: InviteReward[] = [
    {
      id: '1',
      name: '固定奖励模式',
      type: 'fixed',
      description: '每成功邀请一个供应商，奖励固定金额',
      config: {
        amount: 500,
        condition: '供应商审核通过即可获得',
      },
      isActive: true,
      aiRecommended: false,
    },
    {
      id: '2',
      name: '销售提成模式',
      type: 'percentage',
      description: '按照供应商的销售额提成',
      config: {
        percentage: 3,
        duration: '永久',
        maxAmount: null,
      },
      isActive: false,
      aiRecommended: true,
    },
    {
      id: '3',
      name: '阶梯奖励模式',
      type: 'tiered',
      description: '根据供应商表现阶梯式奖励',
      config: {
        tiers: [
          { condition: '月销售额 ≥ 1万', reward: 200 },
          { condition: '月销售额 ≥ 5万', reward: 800 },
          { condition: '月销售额 ≥ 10万', reward: 2000 },
        ],
      },
      isActive: false,
      aiRecommended: true,
    },
    {
      id: '4',
      name: '综合激励模式',
      type: 'custom',
      description: 'AI推荐：固定奖励 + 持续提成 + 里程碑奖励',
      config: {
        signup: 300,
        commission: 2,
        milestones: [
          { products: 10, reward: 200 },
          { products: 50, reward: 1000 },
          { sales: 100000, reward: 3000 },
        ],
      },
      isActive: false,
      aiRecommended: true,
    },
  ];

  // 邀请数据
  const inviteStats = {
    totalInvited: 45,
    approved: 32,
    pending: 8,
    rejected: 5,
    totalReward: 28500,
    monthlyReward: 4200,
  };

  // 邀请记录
  const invitedSuppliers: InvitedSupplier[] = [
    {
      id: '1',
      name: '优品国际贸易',
      inviter: '张经理',
      inviteDate: '2025-11-20',
      status: 'approved',
      productsCount: 156,
      revenue: 285000,
      reward: 8550,
    },
    {
      id: '2',
      name: '健康知识学院',
      inviter: '李老师',
      inviteDate: '2025-11-22',
      status: 'approved',
      productsCount: 89,
      revenue: 145000,
      reward: 4350,
    },
    {
      id: '3',
      name: '跨境优选供应商',
      inviter: '王总',
      inviteDate: '2025-11-24',
      status: 'pending',
      productsCount: 0,
      revenue: 0,
      reward: 0,
    },
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'approved':
        return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', text: '已通过' };
      case 'pending':
        return { icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50', text: '审核中' };
      case 'rejected':
        return { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50', text: '已拒绝' };
      default:
        return { icon: Clock, color: 'text-gray-500', bg: 'bg-gray-50', text: '未知' };
    }
  };

  const handleCopyInviteLink = () => {
    const link = 'https://dms.com/supplier/invite?code=ABC123';
    navigator.clipboard.writeText(link);
    alert('邀请链接已复制到剪贴板');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">供应商邀请系统</h1>
        <p className="text-gray-600">邀请优质供应商，获得丰厚奖励</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-blue-100 text-sm mb-1">累计邀请</p>
              <p className="text-4xl font-semibold">{inviteStats.totalInvited}</p>
            </div>
            <Users className="w-12 h-12 opacity-30" />
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded-full">
              已通过: {inviteStats.approved}
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full">
              审核中: {inviteStats.pending}
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">累计奖励</p>
              <p className="text-4xl font-semibold">¥{inviteStats.totalReward.toLocaleString()}</p>
            </div>
            <DollarSign className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-green-100 text-sm mt-4">
            本月奖励: ¥{inviteStats.monthlyReward.toLocaleString()}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">通过率</p>
              <p className="text-4xl font-semibold">
                {((inviteStats.approved / inviteStats.totalInvited) * 100).toFixed(0)}%
              </p>
            </div>
            <TrendingUp className="w-12 h-12 opacity-30" />
          </div>
          <p className="text-purple-100 text-sm mt-4">
            平均奖励: ¥{(inviteStats.totalReward / inviteStats.approved).toFixed(0)}
          </p>
        </div>
      </div>

      {/* 邀请操作区 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <h2 className="text-xl font-semibold mb-6">开始邀请供应商</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button
            onClick={handleCopyInviteLink}
            className="p-6 border-2 border-blue-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
          >
            <Share2 className="w-12 h-12 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold mb-1">分享邀请链接</h3>
            <p className="text-sm text-gray-600">复制专属链接分享给供应商</p>
          </button>

          <button className="p-6 border-2 border-purple-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all group">
            <QrCode className="w-12 h-12 text-purple-500 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold mb-1">生成邀请二维码</h3>
            <p className="text-sm text-gray-600">生成专属二维码海报</p>
          </button>

          <button className="p-6 border-2 border-green-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all group">
            <UserPlus className="w-12 h-12 text-green-500 mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold mb-1">直接添加供应商</h3>
            <p className="text-sm text-gray-600">手动录入供应商信息</p>
          </button>
        </div>

        {/* 邀请码展示 */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-2">您的专属邀请码</p>
              <p className="text-3xl font-mono font-semibold">ABC123</p>
            </div>
            <button
              onClick={handleCopyInviteLink}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all flex items-center gap-2"
            >
              <Copy className="w-5 h-5" />
              复制邀请链接
            </button>
          </div>
        </div>
      </div>

      {/* 奖励模式配置 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-1">邀请奖励模式</h2>
            <p className="text-sm text-gray-600">配置供应商邀请的奖励规则</p>
          </div>
          <button
            onClick={() => setShowRewardConfig(!showRewardConfig)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            <Settings className="w-5 h-5" />
            配置奖励
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rewardModes.map((mode) => {
            const isActive = mode.isActive;

            return (
              <div
                key={mode.id}
                className={`p-6 border-2 rounded-xl transition-all ${
                  isActive
                    ? 'border-green-500 bg-green-50'
                    : mode.aiRecommended
                    ? 'border-purple-200 bg-purple-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{mode.name}</h3>
                    {mode.aiRecommended && (
                      <span className="px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        AI推荐
                      </span>
                    )}
                  </div>
                  {isActive && (
                    <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      使用中
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 mb-4">{mode.description}</p>

                {/* 配置详情 */}
                <div className="bg-white rounded-lg p-4 space-y-2 text-sm">
                  {mode.type === 'fixed' && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">固定奖励金额</span>
                      <span className="font-semibold text-green-600">¥{mode.config.amount}</span>
                    </div>
                  )}

                  {mode.type === 'percentage' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">提成比例</span>
                        <span className="font-semibold text-green-600">{mode.config.percentage}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">提成时长</span>
                        <span className="font-medium">{mode.config.duration}</span>
                      </div>
                    </>
                  )}

                  {mode.type === 'tiered' && (
                    <div className="space-y-2">
                      {mode.config.tiers.map((tier: any, idx: number) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span className="text-gray-600">{tier.condition}</span>
                          <span className="font-semibold text-green-600">¥{tier.reward}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {mode.type === 'custom' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">注册奖励</span>
                        <span className="font-semibold text-green-600">¥{mode.config.signup}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">销售提成</span>
                        <span className="font-semibold text-green-600">{mode.config.commission}%</span>
                      </div>
                      <div className="pt-2 border-t border-gray-200">
                        <p className="text-gray-600 mb-2">里程碑奖励:</p>
                        {mode.config.milestones.map((milestone: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                            <span className="text-gray-500">
                              {milestone.products ? `${milestone.products}个产品` : `¥${milestone.sales.toLocaleString()}`}
                            </span>
                            <span className="font-semibold text-green-600">¥{milestone.reward}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  className={`w-full mt-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                  disabled={isActive}
                >
                  {isActive ? '当前使用' : '启用此模式'}
                </button>
              </div>
            );
          })}
        </div>

        {/* AI建议 */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">AI智能建议</h3>
              <p className="text-sm text-gray-700 mb-3">
                根据您的业务数据和行业标准，AI推荐使用"综合激励模式"，该模式结合了固定奖励、持续提成和里程碑奖励，能够：
              </p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>快速吸引供应商注册（注册即得¥300）</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>激励供应商持续销售（2%永久提成）</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>鼓励供应商提升表现（里程碑额外奖励）</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>预计ROI提升40%，供应商留存率提升60%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 邀请记录 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-6">邀请记录</h2>

        <div className="space-y-4">
          {invitedSuppliers.map((supplier) => {
            const statusInfo = getStatusInfo(supplier.status);
            const StatusIcon = statusInfo.icon;

            return (
              <div
                key={supplier.id}
                className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{supplier.name}</h3>
                      <span className={`px-3 py-1 ${statusInfo.bg} ${statusInfo.color} rounded-full text-xs font-medium flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusInfo.text}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>邀请人: {supplier.inviter}</span>
                      <span>邀请时间: {supplier.inviteDate}</span>
                    </div>
                  </div>

                  {supplier.status === 'approved' && (
                    <div className="text-right">
                      <p className="text-2xl font-semibold text-green-600">
                        ¥{supplier.reward.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-500">累计奖励</p>
                    </div>
                  )}
                </div>

                {supplier.status === 'approved' && (
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <p className="text-2xl font-semibold text-blue-600">{supplier.productsCount}</p>
                      <p className="text-sm text-gray-500 mt-1">供应产品</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-semibold text-purple-600">
                        ¥{(supplier.revenue / 10000).toFixed(1)}万
                      </p>
                      <p className="text-sm text-gray-500 mt-1">销售额</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-semibold text-orange-600">
                        {((supplier.reward / supplier.revenue) * 100).toFixed(1)}%
                      </p>
                      <p className="text-sm text-gray-500 mt-1">提成比例</p>
                    </div>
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
