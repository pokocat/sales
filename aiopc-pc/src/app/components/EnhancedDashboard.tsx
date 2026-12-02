import { motion } from "motion/react";
import { 
  TrendingUp, 
  Bot, 
  Zap, 
  Clock,
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Activity,
  Target
} from 'lucide-react';

export function EnhancedDashboard() {
  const aiStats = [
    {
      title: 'AI自动化率',
      value: '92%',
      change: '+8%',
      trend: 'up',
      icon: Bot,
      gradient: 'from-purple-500 to-purple-600',
      description: '相当于10人团队工作量'
    },
    {
      title: '节省时间',
      value: '340小时',
      change: '+45小时',
      trend: 'up',
      icon: Clock,
      gradient: 'from-blue-500 to-blue-600',
      description: '本月自动化处理'
    },
    {
      title: '本月收益',
      value: '¥128.5K',
      change: '+35.8%',
      trend: 'up',
      icon: DollarSign,
      gradient: 'from-teal-500 to-teal-600',
      description: '收益倍增5.8倍'
    },
    {
      title: 'AI处理任务',
      value: '12,847',
      change: '+2,341',
      trend: 'up',
      icon: Zap,
      gradient: 'from-pink-500 to-pink-600',
      description: '持续学习优化中'
    },
  ];

  const businessStats = [
    { label: '活跃渠道商', value: '247', icon: Users, color: 'text-blue-600' },
    { label: '产品SKU', value: '892', icon: Package, color: 'text-purple-600' },
    { label: '本月订单', value: '1,429', icon: ShoppingCart, color: 'text-teal-600' },
    { label: '转化率', value: '67.8%', icon: Target, color: 'text-orange-600' },
  ];

  const aiActivities = [
    {
      time: '2分钟前',
      action: 'AI自动审核通过渠道申请',
      detail: '张三 - 信用评分95分',
      status: 'success',
      icon: CheckCircle2
    },
    {
      time: '15分钟前',
      action: 'AI自动生成产品素材',
      detail: '新款运动鞋 - 已生成8类营销素材',
      status: 'success',
      icon: Sparkles
    },
    {
      time: '32分钟前',
      action: 'AI智能分润已完成',
      detail: '订单#1247 - 3级分润已自动结算',
      status: 'success',
      icon: DollarSign
    },
    {
      time: '1小时前',
      action: 'AI检测异常订单',
      detail: '订单#1256 - 需要人工确认',
      status: 'warning',
      icon: AlertCircle
    },
  ];

  const quickActions = [
    {
      title: 'AI智能上货',
      description: '上传产品，AI自动优化',
      icon: Zap,
      gradient: 'from-purple-500 to-pink-500',
      count: '23待处理'
    },
    {
      title: '渠道审核',
      description: 'AI已评分，快速审批',
      icon: Users,
      gradient: 'from-blue-500 to-teal-500',
      count: '12待审核'
    },
    {
      title: '订单管理',
      description: 'AI自动处理异常',
      icon: ShoppingCart,
      gradient: 'from-teal-500 to-green-500',
      count: '3需确认'
    },
    {
      title: '数据洞察',
      description: 'AI分析市场趋势',
      icon: Activity,
      gradient: 'from-orange-500 to-red-500',
      count: '新报告'
    },
  ];

  const trends = [
    { label: '今日', value: 148, color: 'bg-purple-500' },
    { label: '昨日', value: 132, color: 'bg-purple-400' },
    { label: '本周', value: 956, color: 'bg-blue-500' },
    { label: '本月', value: 3847, color: 'bg-teal-500' },
  ];

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">一人公司控制台</h2>
          <p className="text-gray-600 mt-1">AI为你全自动化运营 · 实时数据监控</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-green-100 to-teal-100 border border-green-200">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-semibold text-green-700">AI系统运行正常</span>
        </div>
      </div>

      {/* AI Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {aiStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative group"
            >
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-100 border border-green-200">
                      <TrendingUp className="w-3 h-3 text-green-600" />
                      <span className="text-xs font-semibold text-green-600">{stat.change}</span>
                    </div>
                  </div>

                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-2">{stat.title}</div>
                  <div className="text-xs text-gray-500">{stat.description}</div>
                </div>
              </div>

              <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition-opacity -z-10`} />
            </motion.div>
          );
        })}
      </div>

      {/* Business Stats */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-4">业务数据</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {businessStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-gray-900">快捷操作</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative"
                >
                  <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all text-left">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-purple-100 text-purple-600 text-xs font-semibold">
                        {action.count}
                      </span>
                    </div>
                    
                    <h4 className="font-bold text-gray-900 mb-1">{action.title}</h4>
                    <p className="text-sm text-gray-600">{action.description}</p>

                    <div className="mt-4 flex items-center gap-2 text-purple-600 font-semibold text-sm">
                      <span>立即处理</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Trends Chart */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">AI处理任务趋势</h3>
            <div className="space-y-3">
              {trends.map((trend, index) => (
                <div key={trend.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{trend.label}</span>
                    <span className="text-sm font-bold text-gray-900">{trend.value} 任务</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(trend.value / 4000) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full ${trend.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Activity Feed */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900">AI实时动态</h3>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
            <div className="space-y-4">
              {aiActivities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`flex gap-3 p-3 rounded-xl ${
                      activity.status === 'success' 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-orange-50 border border-orange-200'
                    }`}
                  >
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg ${
                      activity.status === 'success'
                        ? 'bg-green-500'
                        : 'bg-orange-500'
                    } flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-600 mt-1">{activity.detail}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button className="w-full mt-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-semibold text-gray-700">
              查看全部动态
            </button>
          </div>

          {/* AI Tips */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5" />
              <h4 className="font-bold">AI优化建议</h4>
            </div>
            <p className="text-sm text-white/90 mb-4">
              本月AI为你优化了234个产品，平均提升转化率28%。建议继续使用AI智能上货功能。
            </p>
            <button className="w-full py-2 rounded-xl bg-white/20 hover:bg-white/30 transition-colors text-sm font-semibold backdrop-blur-sm">
              查看详细建议
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
