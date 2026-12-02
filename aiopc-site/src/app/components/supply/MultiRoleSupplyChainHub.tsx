import { SuperEcoSupplyView } from "./SuperEcoSupplyView";
import { EcoSupplyView } from "./EcoSupplyView";
import { SaasSupplyView } from "./SaasSupplyView";
import { PlatformSupplyView } from "./PlatformSupplyView";
import { UnifiedProductSelection } from "./UnifiedProductSelection";
import { CrossLevelDispatch } from "./CrossLevelDispatch";
import { FullChainDataBoard } from "./FullChainDataBoard";
import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Crown,
  Building2,
  Server,
  Store,
  Package,
  TrendingUp,
  Users,
  ShoppingCart,
  Layers,
  Network,
  Info,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Zap,
  Globe,
  DollarSign,
  LucideIcon
} from "lucide-react";

interface MultiRoleSupplyChainHubProps {
  currentIdentity?: 'super-eco' | 'eco' | 'saas' | 'platform';
}

interface StatData {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
}

interface SupplyChainViewData {
  role: string;
  roleType: 'super-eco' | 'eco' | 'saas' | 'platform';
  icon: LucideIcon;
  gradient: string;
  description: string;
  stats: StatData[];
  features: string[];
}

export function MultiRoleSupplyChainHub({ currentIdentity = 'super-eco' }: MultiRoleSupplyChainHubProps) {
  const [activeView, setActiveView] = useState<'all' | 'super-eco' | 'eco' | 'saas' | 'platform'>('all');
  const [detailView, setDetailView] = useState<'super-eco' | 'eco' | 'saas' | 'platform' | null>(currentIdentity);
  const [quickActionView, setQuickActionView] = useState<'selection' | 'dispatch' | 'data' | null>(null);

  // 当currentIdentity改变时，更新detailView
  useState(() => {
    setDetailView(currentIdentity);
  });

  // 监听currentIdentity变化
  React.useEffect(() => {
    setDetailView(currentIdentity);
  }, [currentIdentity]);

  // 模拟用户拥有的所有身份
  const userIdentities: SupplyChainViewData[] = [
    {
      role: '超级生态主',
      roleType: 'super-eco',
      icon: Crown,
      gradient: 'from-yellow-500 to-orange-500',
      description: '管理整个生态系统的供应链，掌控所有层级',
      stats: [
        { title: '生态总GMV', value: '¥128.5M', subtitle: '全生态交易额', icon: TrendingUp },
        { title: '生态节点', value: '847', subtitle: '下级生态+SAAS', icon: Network },
        { title: '总订单', value: '234.5K', subtitle: '全生态订单', icon: ShoppingCart },
        { title: '供应商', value: '1,247', subtitle: '全球供应商', icon: Building2 },
      ],
      features: [
        '查看全生态供应链数据',
        '管理所有下级生态的供应商',
        '设置全局供应链规则',
        '跨生态供应商调配',
        '全局库存调度',
        '生态间数据打通'
      ]
    },
    {
      role: '生态管理员',
      roleType: 'eco',
      icon: Building2,
      gradient: 'from-purple-500 to-pink-500',
      description: '管理您的生态内供应链，对接多个SAAS系统',
      stats: [
        { title: '生态GMV', value: '¥32.8M', subtitle: '本生态交易额', icon: TrendingUp },
        { title: 'SAAS系统', value: '23', subtitle: '下级SAAS数', icon: Server },
        { title: '生态订单', value: '45.2K', subtitle: '本生态订单', icon: ShoppingCart },
        { title: '合作供应商', value: '156', subtitle: '本生态供应商', icon: Building2 },
      ],
      features: [
        '管理本生态供应商',
        '查看下级SAAS数据',
        '设置生态供应规则',
        '生态内库存管理',
        '供应商评级系统',
        '自动分润到SAAS'
      ]
    },
    {
      role: 'SAAS系统运营者',
      roleType: 'saas',
      icon: Server,
      gradient: 'from-blue-500 to-cyan-500',
      description: '管理您的SAAS系统供应链，服务多个平台',
      stats: [
        { title: 'SAAS GMV', value: '¥8.6M', subtitle: '系统总交易额', icon: TrendingUp },
        { title: '平台数', value: '67', subtitle: '接入平台', icon: Store },
        { title: '系统订单', value: '12.3K', subtitle: '本系统订单', icon: ShoppingCart },
        { title: '可选供应商', value: '89', subtitle: '可用供应商', icon: Building2 },
      ],
      features: [
        '选择上级生态供应商',
        '管理本系统产品',
        '查看平台销售数据',
        '自动同步库存',
        '平台订单分发',
        '自动分润到平台'
      ]
    },
    {
      role: '平台终端',
      roleType: 'platform',
      icon: Store,
      gradient: 'from-teal-500 to-green-500',
      description: '管理您的平台供应链，选择SAAS供应商',
      stats: [
        { title: '平台GMV', value: '¥2.3M', subtitle: '平台交易额', icon: TrendingUp },
        { title: '渠道商', value: '234', subtitle: '平台渠道商', icon: Users },
        { title: '平台订单', value: '5.6K', subtitle: '本平台订单', icon: ShoppingCart },
        { title: '在售产品', value: '892', subtitle: 'SKU数量', icon: Package },
      ],
      features: [
        '从SAAS选品',
        '管理渠道体系',
        '查看销售数据',
        '库存预警提醒',
        '订单自动处理',
        '分润自动结算'
      ]
    }
  ];

  const renderViewCard = (view: SupplyChainViewData, index: number) => {
    const Icon = view.icon;

    return (
      <motion.div
        key={view.roleType}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg overflow-hidden"
      >
        {/* Header */}
        <div className={`p-6 bg-gradient-to-r ${view.gradient} text-white`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{view.role}</h3>
                <p className="text-sm text-white/80 mt-1">{view.description}</p>
              </div>
            </div>
            <div className="px-3 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-xs font-semibold">
              已激活
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {view.stats.map((stat, i) => {
              const StatIcon = stat.icon;
              return (
                <div key={i} className="p-4 rounded-xl bg-gray-50">
                  <div className="flex items-center gap-2 mb-2">
                    <StatIcon className="w-4 h-4 text-gray-600" />
                    <span className="text-xs text-gray-600">{stat.title}</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.subtitle}</div>
                </div>
              );
            })}
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3">可用功能</h4>
            <div className="grid grid-cols-2 gap-2">
              {view.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${view.gradient}`} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <button
            className={`w-full mt-6 py-3 rounded-xl bg-gradient-to-r ${view.gradient} text-white font-semibold hover:shadow-lg transition-all`}
            onClick={() => setDetailView(view.roleType)}
          >
            进入{view.role}视图
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6 p-8">
      {/* 如果有快捷操作页面打开，全屏显示 */}
      {quickActionView ? (
        <div className="fixed inset-0 bg-gray-50 z-50 overflow-auto">
          {quickActionView === 'selection' && <UnifiedProductSelection onBack={() => setQuickActionView(null)} />}
          {quickActionView === 'dispatch' && <CrossLevelDispatch onBack={() => setQuickActionView(null)} />}
          {quickActionView === 'data' && <FullChainDataBoard onBack={() => setQuickActionView(null)} />}
        </div>
      ) : detailView ? (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-gray-50 z-50 overflow-auto"
        >
          {/* 详细视图导航栏 */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                {/* 面包屑导航 */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setDetailView(null)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium"
                  >
                    <Layers className="w-4 h-4" />
                    聚合视图
                  </button>
                  <span className="text-gray-400">/</span>
                  <div className="flex items-center gap-2">
                    {detailView === 'super-eco' && (
                      <>
                        <Crown className="w-5 h-5 text-yellow-600" />
                        <span className="font-semibold text-gray-900">超级生态主控制台</span>
                      </>
                    )}
                    {detailView === 'eco' && (
                      <>
                        <Building2 className="w-5 h-5 text-purple-600" />
                        <span className="font-semibold text-gray-900">生态管理员控制台</span>
                      </>
                    )}
                    {detailView === 'saas' && (
                      <>
                        <Server className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-gray-900">SAAS系统运营控制台</span>
                      </>
                    )}
                    {detailView === 'platform' && (
                      <>
                        <Store className="w-5 h-5 text-teal-600" />
                        <span className="font-semibold text-gray-900">平台终端控制台</span>
                      </>
                    )}
                  </div>
                </div>

                {/* 快速切换身份 */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 mr-2">快速切换:</span>
                  {userIdentities.map((identity) => {
                    const Icon = identity.icon;
                    return (
                      <button
                        key={identity.roleType}
                        onClick={() => setDetailView(identity.roleType)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          detailView === identity.roleType
                            ? `bg-gradient-to-r ${identity.gradient} text-white shadow-lg`
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="hidden md:inline">{identity.role}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 详细视图内容 */}
          <div className="max-w-7xl mx-auto">
            {detailView === 'super-eco' && <SuperEcoSupplyView onBack={() => setDetailView(null)} />}
            {detailView === 'eco' && <EcoSupplyView onBack={() => setDetailView(null)} />}
            {detailView === 'saas' && <SaasSupplyView onBack={() => setDetailView(null)} />}
            {detailView === 'platform' && <PlatformSupplyView onBack={() => setDetailView(null)} />}
          </div>

          {/* 浮动返回按钮 */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            onClick={() => setDetailView(null)}
            className="fixed bottom-8 right-8 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all z-50 font-semibold"
          >
            <Layers className="w-5 h-5" />
            返回聚合视图
          </motion.button>
        </motion.div>
      ) : (
        <>
          {/* Header */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">供应链中心 · 多身份聚合视图</h2>
            <p className="text-gray-600 mt-1">智能识别您的所有身份 · 一个界面掌控全局 · 无需切换</p>
          </div>

          {/* Identity Info Banner */}
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <Info className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">🎉 检测到您拥有 {userIdentities.length} 个身份权限</h3>
                <p className="text-white/90 mb-4">
                  系统已自动为您聚合所有身份的供应链数据。您无需手动切换身份，
                  可以在一个界面中查看和管理不同层级的供应链信息。
                </p>
                <div className="flex flex-wrap gap-2">
                  {userIdentities.map((identity) => {
                    const Icon = identity.icon;
                    return (
                      <div key={identity.roleType} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm">
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-semibold">{identity.role}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* View Tabs */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveView('all')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                activeView === 'all'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white/80 text-gray-700 hover:bg-white border border-gray-200'
              }`}
            >
              <Layers className="w-4 h-4" />
              全部视图 ({userIdentities.length})
            </button>

            {userIdentities.map((identity) => {
              const Icon = identity.icon;
              return (
                <button
                  key={identity.roleType}
                  onClick={() => setActiveView(identity.roleType)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                    activeView === identity.roleType
                      ? `bg-gradient-to-r ${identity.gradient} text-white shadow-lg`
                      : 'bg-white/80 text-gray-700 hover:bg-white border border-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {identity.role}
                </button>
              );
            })}
          </div>

          {/* Content */}
          {activeView === 'all' ? (
            <div className="grid lg:grid-cols-2 gap-6">
              {userIdentities.map((view, index) => renderViewCard(view, index))}
            </div>
          ) : (
            <div className="max-w-4xl">
              {userIdentities
                .filter(v => v.roleType === activeView)
                .map((view, index) => renderViewCard(view, index))}
            </div>
          )}

          {/* Data Flow Diagram */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-6">🔄 您的供应链数据流</h3>
            
            <div className="flex items-center justify-between">
              {[
                { icon: Crown, label: '超级生态主', color: 'yellow', desc: '全局管理' },
                { icon: Building2, label: '生态管理员', color: 'purple', desc: '生态运营' },
                { icon: Server, label: 'SAAS系统', color: 'blue', desc: '系统服务' },
                { icon: Store, label: '平台终端', color: 'teal', desc: '终端销售' },
              ].map((level, index) => {
                const Icon = level.icon;
                return (
                  <div key={index} className="flex items-center">
                    <div className="text-center">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${level.color}-500 to-${level.color}-600 flex items-center justify-center shadow-lg mx-auto mb-2`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-sm font-bold text-gray-900">{level.label}</p>
                      <p className="text-xs text-gray-600">{level.desc}</p>
                    </div>
                    {index < 3 && (
                      <div className="mx-4">
                        <div className="flex items-center gap-1">
                          <div className="w-8 h-0.5 bg-gradient-to-r from-gray-400 to-gray-300" />
                          <div className="w-2 h-2 bg-gray-400 rounded-full" />
                        </div>
                        <p className="text-xs text-gray-500 mt-1 whitespace-nowrap">数据同步</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-teal-50 to-green-50 border border-teal-200">
              <p className="text-sm text-gray-700">
                ✨ <strong>智能聚合：</strong>系统自动识别您的身份，数据实时同步。
                上级身份可查看下级所有数据，下级身份仅看到本级及可用上级资源。
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6">
            <button
              className="p-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white text-left hover:shadow-xl transition-all"
              onClick={() => setQuickActionView('selection')}
            >
              <Package className="w-8 h-8 mb-3" />
              <h4 className="font-bold text-lg mb-1">统一选品中心</h4>
              <p className="text-sm text-white/80">从所有可用供应商选品</p>
            </button>

            <button
              className="p-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-left hover:shadow-xl transition-all"
              onClick={() => setQuickActionView('dispatch')}
            >
              <Network className="w-8 h-8 mb-3" />
              <h4 className="font-bold text-lg mb-1">跨层级调度</h4>
              <p className="text-sm text-white/80">智能库存跨层级调配</p>
            </button>

            <button
              className="p-6 rounded-2xl bg-gradient-to-br from-teal-500 to-green-500 text-white text-left hover:shadow-xl transition-all"
              onClick={() => setQuickActionView('data')}
            >
              <TrendingUp className="w-8 h-8 mb-3" />
              <h4 className="font-bold text-lg mb-1">全链路数据</h4>
              <p className="text-sm text-white/80">查看完整数据流转</p>
            </button>
          </div>

          {/* Real-time Activity Monitor */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Live Activities */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-600" />
                  实时活动
                </h3>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 border border-green-300">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-semibold text-green-700">实时</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { 
                    action: '新订单', 
                    detail: '平台终端 #234 收到新订单 #45678', 
                    time: '2分钟前', 
                    icon: ShoppingCart, 
                    color: 'teal' 
                  },
                  { 
                    action: '库存预警', 
                    detail: 'SAAS系统 #12 产品库存低于阈值', 
                    time: '5分钟前', 
                    icon: AlertCircle, 
                    color: 'orange' 
                  },
                  { 
                    action: '自动分润', 
                    detail: '生态管理员 #5 分润 ¥12,450', 
                    time: '10分钟前', 
                    icon: DollarSign, 
                    color: 'green' 
                  },
                  { 
                    action: '供应商上新', 
                    detail: '供应商添加了 23 个新产品', 
                    time: '15分钟前', 
                    icon: Package, 
                    color: 'purple' 
                  },
                  { 
                    action: '数据同步', 
                    detail: '全生态数据同步完成', 
                    time: '20分钟前', 
                    icon: CheckCircle, 
                    color: 'blue' 
                  },
                ].map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className={`w-10 h-10 rounded-lg bg-${activity.color}-100 flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-5 h-5 text-${activity.color}-600`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm">{activity.action}</p>
                        <p className="text-xs text-gray-600 truncate">{activity.detail}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <button className="w-full mt-4 py-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors">
                查看所有活动 →
              </button>
            </div>

            {/* AI Recommendations */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  AI智能推荐
                </h3>
                <div className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200">
                  <span className="text-xs font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">AI驱动</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    type: '选品建议',
                    title: '高潜力产品发现',
                    desc: 'AI发现3款趋势产品，预计转化率提升45%',
                    action: '查看详情',
                    gradient: 'from-purple-500 to-pink-500',
                    icon: TrendingUp
                  },
                  {
                    type: '库存优化',
                    title: '智能补货建议',
                    desc: '15个SKU建议补货，避免缺货损失',
                    action: '一键补货',
                    gradient: 'from-blue-500 to-cyan-500',
                    icon: Package
                  },
                  {
                    type: '价格策略',
                    title: '动态定价优化',
                    desc: '调整8个产品价格，预计利润增加12%',
                    action: '应用建议',
                    gradient: 'from-teal-500 to-green-500',
                    icon: DollarSign
                  },
                  {
                    type: '供应商推荐',
                    title: '优质供应商匹配',
                    desc: '发现2个高评分供应商，产品更优质',
                    action: '查看供应商',
                    gradient: 'from-orange-500 to-red-500',
                    icon: Building2
                  },
                ].map((rec, index) => {
                  const Icon = rec.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all bg-white/50"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${rec.gradient} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-gray-500">{rec.type}</span>
                          </div>
                          <p className="font-bold text-gray-900 text-sm mb-1">{rec.title}</p>
                          <p className="text-xs text-gray-600 mb-3">{rec.desc}</p>
                          <button className={`text-xs font-semibold bg-gradient-to-r ${rec.gradient} bg-clip-text text-transparent hover:opacity-80 transition-opacity`}>
                            {rec.action} →
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              供应链健康度
            </h3>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { 
                  label: '订单履约率', 
                  value: '98.5%', 
                  change: '+2.3%', 
                  trend: 'up', 
                  color: 'green',
                  icon: CheckCircle 
                },
                { 
                  label: '库存周转天数', 
                  value: '12天', 
                  change: '-3天', 
                  trend: 'up', 
                  color: 'blue',
                  icon: Package 
                },
                { 
                  label: '平均交付时效', 
                  value: '2.3天', 
                  change: '-0.5天', 
                  trend: 'up', 
                  color: 'purple',
                  icon: Zap 
                },
                { 
                  label: '供应商满意度', 
                  value: '4.8分', 
                  change: '+0.2', 
                  trend: 'up', 
                  color: 'orange',
                  icon: Building2 
                },
              ].map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-5 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`w-5 h-5 text-${metric.color}-600`} />
                      <div className={`flex items-center gap-1 text-xs font-semibold ${
                        metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3" />
                        )}
                        {metric.change}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                    <div className="text-xs text-gray-600">{metric.label}</div>
                    
                    {/* Progress bar */}
                    <div className="mt-3 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r from-${metric.color}-500 to-${metric.color}-600 rounded-full`}
                        style={{ width: metric.value.includes('%') ? metric.value : '95%' }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Global Supply Chain Map */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              全球供应链分布
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { region: '亚太地区', suppliers: 456, orders: '145K', growth: '+23%', flag: '🌏' },
                { region: '欧洲地区', suppliers: 234, orders: '67K', growth: '+18%', flag: '🌍' },
                { region: '美洲地区', suppliers: 178, orders: '45K', growth: '+15%', flag: '🌎' },
              ].map((region, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200"
                >
                  <div className="text-3xl mb-3">{region.flag}</div>
                  <h4 className="font-bold text-gray-900 mb-2">{region.region}</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">供应商</span>
                      <span className="font-semibold text-gray-900">{region.suppliers}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">订单量</span>
                      <span className="font-semibold text-gray-900">{region.orders}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">增长率</span>
                      <span className="font-semibold text-green-600">{region.growth}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}