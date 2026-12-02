import { motion } from "motion/react";
import { useState } from "react";
import {
  Network,
  ArrowLeft,
  Package,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Zap,
  Clock,
  Crown,
  Building2,
  Server,
  Store,
  RefreshCw,
  Eye,
  Share2,
  BarChart3,
} from "lucide-react";

interface CrossLevelDispatchProps {
  onBack?: () => void;
}

interface DispatchRequest {
  id: string;
  productName: string;
  fromLevel: 'super-eco' | 'eco' | 'saas' | 'platform';
  fromName: string;
  toLevel: 'super-eco' | 'eco' | 'saas' | 'platform';
  toName: string;
  quantity: number;
  status: 'pending' | 'approved' | 'shipping' | 'completed';
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
  estimatedTime: string;
}

export function CrossLevelDispatch({ onBack }: CrossLevelDispatchProps) {
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'super-eco' | 'eco' | 'saas' | 'platform'>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'pending' | 'approved' | 'shipping' | 'completed'>('all');

  const dispatchRequests: DispatchRequest[] = [
    {
      id: '1',
      productName: '日本进口美白精华液',
      fromLevel: 'super-eco',
      fromName: '华东生态仓库',
      toLevel: 'platform',
      toName: '微信小店-001',
      quantity: 500,
      status: 'pending',
      priority: 'high',
      createdAt: '2025-12-02 10:30',
      estimatedTime: '2小时',
    },
    {
      id: '2',
      productName: '蓝牙降噪耳机',
      fromLevel: 'eco',
      fromName: '华南生态仓库',
      toLevel: 'saas',
      toName: 'SAAS-008',
      quantity: 200,
      status: 'approved',
      priority: 'medium',
      createdAt: '2025-12-02 09:15',
      estimatedTime: '4小时',
    },
    {
      id: '3',
      productName: '有机燕麦片',
      fromLevel: 'saas',
      fromName: 'SAAS-001',
      toLevel: 'platform',
      toName: '抖音小店-015',
      quantity: 1000,
      status: 'shipping',
      priority: 'medium',
      createdAt: '2025-12-01 16:20',
      estimatedTime: '已发货',
    },
    {
      id: '4',
      productName: '护肤三件套礼盒',
      fromLevel: 'super-eco',
      fromName: '全球总仓',
      toLevel: 'eco',
      toName: '华北生态',
      quantity: 300,
      status: 'completed',
      priority: 'low',
      createdAt: '2025-12-01 14:00',
      estimatedTime: '已完成',
    },
  ];

  const getLevelConfig = (level: string) => {
    switch (level) {
      case 'super-eco':
        return { label: '超级生态', color: 'bg-yellow-500', textColor: 'text-yellow-600', bgColor: 'bg-yellow-50', icon: Crown };
      case 'eco':
        return { label: '生态级', color: 'bg-purple-500', textColor: 'text-purple-600', bgColor: 'bg-purple-50', icon: Building2 };
      case 'saas':
        return { label: 'SAAS级', color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50', icon: Server };
      case 'platform':
        return { label: '平台级', color: 'bg-teal-500', textColor: 'text-teal-600', bgColor: 'bg-teal-50', icon: Store };
      default:
        return { label: '未知', color: 'bg-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50', icon: Package };
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: '待审批', color: 'bg-orange-500', textColor: 'text-orange-600', bgColor: 'bg-orange-50' };
      case 'approved':
        return { label: '已批准', color: 'bg-blue-500', textColor: 'text-blue-600', bgColor: 'bg-blue-50' };
      case 'shipping':
        return { label: '调拨中', color: 'bg-purple-500', textColor: 'text-purple-600', bgColor: 'bg-purple-50' };
      case 'completed':
        return { label: '已完成', color: 'bg-green-500', textColor: 'text-green-600', bgColor: 'bg-green-50' };
      default:
        return { label: '未知', color: 'bg-gray-500', textColor: 'text-gray-600', bgColor: 'bg-gray-50' };
    }
  };

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case 'high':
        return { label: '紧急', color: 'text-red-600', icon: '🔴' };
      case 'medium':
        return { label: '一般', color: 'text-yellow-600', icon: '🟡' };
      case 'low':
        return { label: '不急', color: 'text-green-600', icon: '🟢' };
      default:
        return { label: '未知', color: 'text-gray-600', icon: '⚪' };
    }
  };

  const filteredRequests = dispatchRequests
    .filter((r) => selectedLevel === 'all' || r.fromLevel === selectedLevel || r.toLevel === selectedLevel)
    .filter((r) => selectedStatus === 'all' || r.status === selectedStatus);

  const stats = {
    total: dispatchRequests.length,
    pending: dispatchRequests.filter((r) => r.status === 'pending').length,
    approved: dispatchRequests.filter((r) => r.status === 'approved').length,
    shipping: dispatchRequests.filter((r) => r.status === 'shipping').length,
    completed: dispatchRequests.filter((r) => r.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回供应链中心
        </button>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-blue-200 shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Network className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  跨层级调度中心
                </h1>
                <p className="text-gray-600 mt-1">智能库存调配 · 跨层级协同 · 实时追踪</p>
              </div>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-lg transition-all font-semibold">
              <Zap className="w-5 h-5" />
              发起调度申请
            </button>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-200"
        >
          <div className="flex items-center justify-between mb-3">
            <Network className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.total}</span>
          </div>
          <p className="text-sm text-gray-600">总调度单</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <Clock className="w-8 h-8 opacity-80" />
            <span className="text-2xl font-bold">{stats.pending}</span>
          </div>
          <p className="text-sm opacity-90">待审批</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <CheckCircle className="w-8 h-8 opacity-80" />
            <span className="text-2xl font-bold">{stats.approved}</span>
          </div>
          <p className="text-sm opacity-90">已批准</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <RefreshCw className="w-8 h-8 opacity-80" />
            <span className="text-2xl font-bold">{stats.shipping}</span>
          </div>
          <p className="text-sm opacity-90">调拨中</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <CheckCircle className="w-8 h-8 opacity-80" />
            <span className="text-2xl font-bold">{stats.completed}</span>
          </div>
          <p className="text-sm opacity-90">已完成</p>
        </motion.div>
      </div>

      {/* 筛选栏 */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-lg p-4 mb-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* 层级筛选 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">层级:</span>
            <div className="flex gap-2">
              {[
                { value: 'all', label: '全部', icon: Network },
                { value: 'super-eco', label: '超级生态', icon: Crown },
                { value: 'eco', label: '生态级', icon: Building2 },
                { value: 'saas', label: 'SAAS级', icon: Server },
                { value: 'platform', label: '平台级', icon: Store },
              ].map((level) => {
                const Icon = level.icon;
                return (
                  <button
                    key={level.value}
                    onClick={() => setSelectedLevel(level.value as any)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedLevel === level.value
                        ? 'bg-blue-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {level.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-6 w-px bg-gray-300" />

          {/* 状态筛选 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">状态:</span>
            <div className="flex gap-2">
              {[
                { value: 'all', label: '全部' },
                { value: 'pending', label: '待审批' },
                { value: 'approved', label: '已批准' },
                { value: 'shipping', label: '调拨中' },
                { value: 'completed', label: '已完成' },
              ].map((status) => (
                <button
                  key={status.value}
                  onClick={() => setSelectedStatus(status.value as any)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedStatus === status.value
                      ? 'bg-purple-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 调度流程可视化 */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-lg p-8 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">调度流程可视化</h2>
        <div className="flex items-center justify-between">
          {[
            { level: 'super-eco', label: '超级生态', icon: Crown, color: 'yellow' },
            { level: 'eco', label: '生态级', icon: Building2, color: 'purple' },
            { level: 'saas', label: 'SAAS级', icon: Server, color: 'blue' },
            { level: 'platform', label: '平台级', icon: Store, color: 'teal' },
          ].map((level, index) => {
            const Icon = level.icon;
            return (
              <div key={level.level} className="flex items-center">
                <div className="text-center">
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br from-${level.color}-500 to-${level.color}-600 flex items-center justify-center shadow-lg mx-auto mb-3`}>
                    <Icon className="w-12 h-12 text-white" />
                  </div>
                  <p className="font-bold text-gray-900 mb-1">{level.label}</p>
                  <p className="text-xs text-gray-600">可调度节点</p>
                </div>
                {index < 3 && (
                  <div className="mx-6">
                    <div className="flex flex-col items-center gap-2">
                      <ArrowRight className="w-8 h-8 text-blue-500" />
                      <ArrowRight className="w-8 h-8 text-gray-300 rotate-180" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
          <p className="text-sm text-gray-700">
            ✨ <strong>智能调度：</strong>系统自动识别库存分布，支持任意层级间的库存调配。
            上级仓库可向下级调拨，下级也可申请从上级调拨。
          </p>
        </div>
      </div>

      {/* 调度申请列表 */}
      <div className="space-y-4">
        {filteredRequests.map((request, index) => {
          const fromConfig = getLevelConfig(request.fromLevel);
          const toConfig = getLevelConfig(request.toLevel);
          const statusConfig = getStatusConfig(request.status);
          const priorityConfig = getPriorityConfig(request.priority);
          const FromIcon = fromConfig.icon;
          const ToIcon = toConfig.icon;

          return (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-200 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-gray-900">{request.productName}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusConfig.bgColor} ${statusConfig.textColor}`}>
                    {statusConfig.label}
                  </span>
                  <span className={`flex items-center gap-1 text-xs font-semibold ${priorityConfig.color}`}>
                    {priorityConfig.icon} {priorityConfig.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    查看详情
                  </button>
                  {request.status === 'pending' && (
                    <>
                      <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium">
                        批准
                      </button>
                      <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium">
                        拒绝
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* 调度流程 */}
              <div className="flex items-center gap-4 mb-4">
                {/* 来源 */}
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${fromConfig.bgColor} flex-1`}>
                  <div className={`p-2 ${fromConfig.color} rounded-lg`}>
                    <FromIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">调出方</p>
                    <p className={`font-bold ${fromConfig.textColor}`}>{request.fromName}</p>
                    <p className="text-xs text-gray-600">{fromConfig.label}</p>
                  </div>
                </div>

                {/* 箭头 */}
                <div className="flex flex-col items-center gap-1">
                  <ArrowRight className="w-8 h-8 text-blue-500" />
                  <span className="text-xs font-semibold text-blue-600">{request.quantity}件</span>
                </div>

                {/* 目标 */}
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${toConfig.bgColor} flex-1`}>
                  <div className={`p-2 ${toConfig.color} rounded-lg`}>
                    <ToIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">调入方</p>
                    <p className={`font-bold ${toConfig.textColor}`}>{request.toName}</p>
                    <p className="text-xs text-gray-600">{toConfig.label}</p>
                  </div>
                </div>
              </div>

              {/* 时间信息 */}
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>申请时间: {request.createdAt}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>预计时效: {request.estimatedTime}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 空状态 */}
      {filteredRequests.length === 0 && (
        <div className="bg-white rounded-xl p-12 text-center">
          <Network className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">暂无调度申请</h3>
          <p className="text-gray-600">当前筛选条件下没有找到调度记录</p>
        </div>
      )}
    </div>
  );
}
