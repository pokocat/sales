import { useState } from 'react';
import {
  Network,
  GitBranch,
  Building2,
  Layers,
  Settings,
  Users,
  CheckCircle,
  DollarSign,
  TrendingUp,
  BarChart3,
  Package,
  Sparkles,
  Plus,
  ShoppingCart,
  FileText,
  Target,
  Eye,
  Lock,
  Award,
  Shield,
  ArrowRight,
  AlertCircle,
  Calendar,
} from 'lucide-react';
import type { Account, AccountRole } from './AccountSwitcher';

type EcosystemView =
  | 'overview'
  | 'architecture'
  | 'agent-audit'
  | 'system-config'
  | 'hierarchy'
  | 'profit-sharing'
  | 'data-integration'
  | 'order-tracking';

interface EcosystemManagementHubProps {
  currentAccount: Account;
}

export function EcosystemManagementHub({
  currentAccount,
}: EcosystemManagementHubProps) {
  const [currentView, setCurrentView] = useState<EcosystemView>('overview');

  // 根据角色定义可访问的视图
  const getAccessibleViews = (role: AccountRole) => {
    const allViews = [
      {
        id: 'overview' as EcosystemView,
        label: '生态总览',
        icon: Network,
        color: 'blue',
        description: '生态系统整体概览',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
      },
      {
        id: 'architecture' as EcosystemView,
        label: '架构可视化',
        icon: Layers,
        color: 'purple',
        description: '三层SAAS架构图',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'agent-audit' as EcosystemView,
        label: 'AI渠道审核',
        icon: Users,
        color: 'green',
        description: '智能审核渠道申请',
        badge: 'AI',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'system-config' as EcosystemView,
        label: '系统配置',
        icon: Settings,
        color: 'orange',
        description: 'SAAS系统创建和配置',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'hierarchy' as EcosystemView,
        label: '层级管理',
        icon: GitBranch,
        color: 'indigo',
        description: '多层级关系管理',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'profit-sharing' as EcosystemView,
        label: '分润管理',
        icon: DollarSign,
        color: 'emerald',
        description: '自动分润计算',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
      },
      {
        id: 'data-integration' as EcosystemView,
        label: '数据统计',
        icon: BarChart3,
        color: 'cyan',
        description: '跨系统数据统计',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
      },
      {
        id: 'order-tracking' as EcosystemView,
        label: '订单追踪',
        icon: ShoppingCart,
        color: 'pink',
        description: '跨系统订单追踪',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
      },
    ];

    return allViews.filter((view) => view.roles.includes(role));
  };

  const accessibleViews = getAccessibleViews(currentAccount.role);

  // 根据角色获取不同的统计数据
  const getStats = (role: AccountRole) => {
    switch (role) {
      case 'super-admin':
        return {
          stat1: { label: 'SAAS系统总数', value: 156, sub: '运行中: 142', icon: Building2, color: 'blue' },
          stat2: { label: '渠道商总数', value: 3456, sub: '待审核: 23', icon: Users, color: 'green' },
          stat3: {
            label: '本月总营收',
            value: '¥1250万',
            sub: '已分润: 234万',
            icon: DollarSign,
            color: 'purple',
          },
          stat4: {
            label: '跨系统订单',
            value: 12845,
            sub: '今日: 342',
            icon: ShoppingCart,
            color: 'orange',
          },
        };
      case 'ecosystem-admin':
        return {
          stat1: { label: '我的系统', value: 1, sub: '正常运行', icon: Building2, color: 'blue' },
          stat2: { label: '渠道商数量', value: 156, sub: '本月新增: 12', icon: Users, color: 'green' },
          stat3: { label: '本月营收', value: '¥85万', sub: '我的分润: 15万', icon: DollarSign, color: 'purple' },
          stat4: { label: '本月订单', value: 2345, sub: '今日: 89', icon: ShoppingCart, color: 'orange' },
        };
      case 'platform-admin':
        return {
          stat1: { label: '我的订单', value: 234, sub: '本月订单', icon: ShoppingCart, color: 'blue' },
          stat2: { label: '销售额', value: '¥12万', sub: '本月销售', icon: TrendingUp, color: 'green' },
          stat3: { label: '我的分润', value: '¥2.4万', sub: '本月分润', icon: DollarSign, color: 'purple' },
          stat4: { label: '客户数', value: 89, sub: '复购率45%', icon: Users, color: 'orange' },
        };
    }
  };

  const stats = getStats(currentAccount.role);

  const renderOverview = () => (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">
          {currentAccount.role === 'super-admin' && '生态&渠道管理中心'}
          {currentAccount.role === 'ecosystem-admin' && '我的SAAS系统'}
          {currentAccount.role === 'platform-admin' && '我的平台'}
        </h1>
        <p className="text-gray-600">
          {currentAccount.role === 'super-admin' && '统一管理多层级SAAS生态架构和渠道体系'}
          {currentAccount.role === 'ecosystem-admin' && '管理我的SAAS系统和渠道商'}
          {currentAccount.role === 'platform-admin' && '查看我的销售数据和分润情况'}
        </p>
      </div>

      {/* 核心数据统计 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Object.values(stats).map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className={`bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-xl shadow-lg p-6 text-white`}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-${stat.color}-100 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-semibold">{stat.value}</p>
                </div>
                <Icon className="w-12 h-12 opacity-30" />
              </div>
              <p className="text-${stat.color}-100 text-sm">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      {/* 超级管理员：三层架构详细展示 */}
      {currentAccount.role === 'super-admin' && (
        <>
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6">多层级SAAS生态架构</h2>

            <div className="space-y-6">
              {/* 第一层：B2B生态母平台 */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                      <Building2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">B2B生态母平台</h3>
                      <p className="text-sm text-blue-100">顶层管理平台 · 全局数据控制</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
                    管理母平台
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: '母平台', value: '1个', icon: Building2 },
                    { label: '下级系统', value: '156个', icon: Layers },
                    { label: '数据权限', value: '全部', icon: Shield },
                    { label: '分润控制', value: '100%', icon: DollarSign },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="bg-white/10 backdrop-blur rounded-lg p-4">
                        <Icon className="w-6 h-6 mb-2 opacity-80" />
                        <p className="text-2xl font-semibold mb-1">{item.value}</p>
                        <p className="text-xs text-blue-100">{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 第二层：SAAS系统层 */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                      <Layers className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">SAAS系统层（可多开）</h3>
                      <p className="text-sm text-green-100">独立系统配置 · 数据隔离</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentView('system-config')}
                    className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    创建新系统
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'SAAS系统', value: '156个', icon: Building2 },
                    { label: '产品模式', value: '6种', icon: Package },
                    { label: '数据隔离', value: '独立', icon: Shield },
                    { label: '数据共享', value: '可选', icon: Network },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="bg-white/10 backdrop-blur rounded-lg p-4">
                        <Icon className="w-6 h-6 mb-2 opacity-80" />
                        <p className="text-2xl font-semibold mb-1">{item.value}</p>
                        <p className="text-xs text-green-100">{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 第三层：平台系统层（终端） */}
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                      <Users className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">平台系统层（终端）</h3>
                      <p className="text-sm text-purple-100">渠道商终端 · 业务执行</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentView('agent-audit')}
                    className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    AI审核渠道商
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: '终端系统', value: '3456个', icon: Building2 },
                    { label: '待审核', value: '23个', icon: AlertCircle },
                    { label: '分润结算', value: '自动', icon: DollarSign },
                    { label: '订单追踪', value: '实时', icon: ShoppingCart },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="bg-white/10 backdrop-blur rounded-lg p-4">
                        <Icon className="w-6 h-6 mb-2 opacity-80" />
                        <p className="text-2xl font-semibold mb-1">{item.value}</p>
                        <p className="text-xs text-purple-100">{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 系统核心特色 */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-center">系统核心特色</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: Network,
                  title: '多层级生态',
                  color: 'blue',
                  features: [
                    '母平台 → SAAS系统 → 终端平台',
                    '三层架构，数据打通',
                    '层级管理，权限清晰',
                    '灵活扩展，支持多开',
                  ],
                },
                {
                  icon: DollarSign,
                  title: '自动分润',
                  color: 'green',
                  features: [
                    '5层分润体系',
                    '实时计算结算',
                    '跨系统追踪',
                    '透明可查',
                  ],
                },
                {
                  icon: Sparkles,
                  title: 'AI智能审核',
                  color: 'purple',
                  features: [
                    '渠道申请AI评分',
                    '多维度风险检测',
                    '自动化审核流程',
                    '智能推荐决策',
                  ],
                },
                {
                  icon: Package,
                  title: '6种产品模式',
                  color: 'orange',
                  features: [
                    '云仓囤货',
                    '一件代发',
                    'CPS分销',
                    '跨境/知识付费/药品',
                  ],
                },
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 bg-${feature.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        <Icon className={`w-6 h-6 text-${feature.color}-600`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-3">{feature.title}</h3>
                        <ul className="space-y-2">
                          {feature.features.map((item, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* 生态主：我的系统详细信息 */}
      {currentAccount.role === 'ecosystem-admin' && (
        <>
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6">我的SAAS系统</h2>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-semibold mb-2">{currentAccount.company}</h3>
                  <p className="text-gray-600">正常运行中 · 已启用3种产品模式</p>
                </div>
                <span className="px-4 py-2 bg-green-500 text-white rounded-full font-medium">
                  运行中
                </span>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: '渠道商数量', value: '156', icon: Users, color: 'blue' },
                  { label: '产品数量', value: '1248', icon: Package, color: 'green' },
                  { label: '本月订单', value: '2.3万', icon: ShoppingCart, color: 'purple' },
                  { label: '本月销售', value: '85万', icon: DollarSign, color: 'orange' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="bg-white rounded-lg p-4 text-center">
                      <Icon className={`w-6 h-6 text-${item.color}-600 mx-auto mb-2`} />
                      <p className={`text-2xl font-semibold text-${item.color}-600 mb-1`}>
                        {item.value}
                      </p>
                      <p className="text-xs text-gray-600">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <h3 className="font-semibold mb-4">已启用产品模式</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: '云仓囤货', desc: '统一仓储管理', icon: Package, color: 'blue' },
                { name: '一件代发', desc: '零库存运营', icon: ShoppingCart, color: 'green' },
                { name: 'CPS分销', desc: '多级分销体系', icon: TrendingUp, color: 'purple' },
              ].map((mode, idx) => {
                const Icon = mode.icon;
                return (
                  <div
                    key={idx}
                    className={`border-2 border-${mode.color}-200 bg-${mode.color}-50 rounded-lg p-5`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`w-6 h-6 text-${mode.color}-600`} />
                      <span className={`px-2 py-1 bg-${mode.color}-500 text-white text-xs rounded-full`}>
                        已启用
                      </span>
                    </div>
                    <h4 className="font-semibold mb-1">{mode.name}</h4>
                    <p className="text-sm text-gray-600">{mode.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl font-semibold mb-6">渠道商管理</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">渠道商总数</h3>
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-4xl font-semibold text-green-600 mb-2">156</p>
                <p className="text-sm text-gray-600">本月新增 12 位渠道商</p>
                <button
                  onClick={() => setCurrentView('agent-audit')}
                  className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  查看渠道列表
                </button>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">本月分润</h3>
                  <DollarSign className="w-8 h-8 text-purple-600" />
                </div>
                <p className="text-4xl font-semibold text-purple-600 mb-2">¥15万</p>
                <p className="text-sm text-gray-600">已发放渠道分润</p>
                <button
                  onClick={() => setCurrentView('profit-sharing')}
                  className="mt-4 w-full py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  查看分润明细
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 平台主：我的业绩 */}
      {currentAccount.role === 'platform-admin' && (
        <>
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6">本月业绩概览</h2>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-700 font-medium">销售额</span>
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-4xl font-semibold text-blue-600 mb-2">¥12万</p>
                <p className="text-sm text-gray-600">较上月 +23%</p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-700 font-medium">我的分润</span>
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-4xl font-semibold text-green-600 mb-2">¥2.4万</p>
                <p className="text-sm text-gray-600">分润率 20%</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {[
                { label: '订单数', value: '234', icon: ShoppingCart, color: 'blue' },
                { label: '客户数', value: '89', icon: Users, color: 'green' },
                { label: '复购率', value: '45%', icon: TrendingUp, color: 'purple' },
                { label: '好评率', value: '98%', icon: Award, color: 'orange' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-gray-50 rounded-lg p-5 text-center">
                    <Icon className={`w-6 h-6 text-${item.color}-600 mx-auto mb-3`} />
                    <p className="text-2xl font-semibold mb-1">{item.value}</p>
                    <p className="text-sm text-gray-600">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Lock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-900 mb-2">权限说明</h4>
                <p className="text-blue-700 mb-3">
                  作为平台主，您可以查看自己的销售数据、订单信息和分润情况。如需更多权限，请联系您的生态主或系统管理员。
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrentView('order-tracking')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
                  >
                    查看订单
                  </button>
                  <button
                    onClick={() => setCurrentView('profit-sharing')}
                    className="px-4 py-2 bg-white text-blue-600 rounded-lg text-sm hover:bg-blue-50 transition-colors"
                  >
                    分润明细
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 功能模块入口 */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-6">功能模块</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {accessibleViews
            .filter((v) => v.id !== 'overview')
            .map((view) => {
              const Icon = view.icon;
              return (
                <button
                  key={view.id}
                  onClick={() => setCurrentView(view.id)}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all group text-left"
                >
                  <div
                    className={`w-14 h-14 mx-auto bg-gradient-to-br from-${view.color}-500 to-${view.color}-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <h3 className="font-semibold">{view.label}</h3>
                      {view.badge && (
                        <span className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">
                          {view.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{view.description}</p>
                    <div className="flex items-center justify-center gap-1 text-sm text-blue-600 group-hover:gap-2 transition-all">
                      <span>进入</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );

  const renderAgentAudit = () => (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">
          {currentAccount.role === 'super-admin' ? 'AI渠道审核系统' : '渠道商管理'}
        </h1>
        <p className="text-gray-600">
          {currentAccount.role === 'super-admin'
            ? '智能审核渠道申请，自动评分和风险检测'
            : '查看和管理我的渠道商'}
        </p>
      </div>

      {/* 审核统计 */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { label: '待审核', value: '23', color: 'orange', icon: AlertCircle },
          { label: '已通过', value: '3456', color: 'green', icon: CheckCircle },
          { label: '本月新增', value: '145', color: 'blue', icon: TrendingUp },
          { label: 'AI平均分', value: '87', color: 'purple', icon: Sparkles },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className={`bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-xl shadow-lg p-6 text-white`}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className={`text-${stat.color}-100 text-sm mb-1`}>{stat.label}</p>
                  <p className="text-3xl font-semibold">{stat.value}</p>
                </div>
                <Icon className="w-10 h-10 opacity-30" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 待审核列表 */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">
            {currentAccount.role === 'super-admin' ? '待审核申请列表' : '我的渠道商'}
          </h2>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200">
              全部
            </button>
            <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm">
              高评分优先
            </button>
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200">
              低风险优先
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {[
            {
              name: '深圳市优品贸易有限公司',
              type: '企业',
              score: 95,
              risk: '低',
              level: '一级渠道',
              details: {
                qualification: '98%',
                credit: '优秀',
                years: '3年',
                monthlySales: '50万',
              },
            },
            {
              name: '张三（个体户）',
              type: '个人',
              score: 78,
              risk: '中',
              level: '二级渠道',
              details: {
                qualification: '82%',
                credit: '良好',
                years: '1年',
                monthlySales: '12万',
              },
            },
            {
              name: '广州市跨境电商公司',
              type: '企业',
              score: 88,
              risk: '低',
              level: '一级渠道',
              details: {
                qualification: '95%',
                credit: '优秀',
                years: '5年',
                monthlySales: '80万',
              },
            },
          ].map((agent, idx) => (
            <div
              key={idx}
              className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{agent.name}</h3>
                  <div className="flex items-center gap-3 text-gray-600">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm">
                      {agent.type}
                    </span>
                    <span>•</span>
                    <span>申请等级: {agent.level}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    <span className="text-sm text-gray-600">AI评分</span>
                  </div>
                  <p className="text-4xl font-semibold text-purple-600 mb-2">{agent.score}</p>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      agent.risk === '低'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-yellow-50 text-yellow-600'
                    }`}
                  >
                    风险等级: {agent.risk}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: '资质完整度', value: agent.details.qualification, color: 'blue' },
                  { label: '信用评级', value: agent.details.credit, color: 'green' },
                  { label: '经营年限', value: agent.details.years, color: 'purple' },
                  { label: '月均销售', value: agent.details.monthlySales, color: 'orange' },
                ].map((item, i) => (
                  <div key={i} className={`bg-${item.color}-50 rounded-lg p-4 text-center`}>
                    <p className="text-sm text-gray-600 mb-2">{item.label}</p>
                    <p className={`text-xl font-semibold text-${item.color}-600`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {currentAccount.role === 'super-admin' && (
                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors">
                    ✓ 通过审核
                  </button>
                  <button className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                    补充资料
                  </button>
                  <button className="flex-1 py-3 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors">
                    × 拒绝
                  </button>
                </div>
              )}

              {currentAccount.role === 'ecosystem-admin' && (
                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
                    查看详情
                  </button>
                  <button className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                    编辑信息
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'overview':
        return renderOverview();
      case 'agent-audit':
        return renderAgentAudit();
      default:
        return (
          <div className="p-8">
            <div className="text-center py-20">
              <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-xl text-gray-500">功能开发中...</p>
              <p className="text-gray-400 mt-2">该模块正在开发，敬请期待</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      {/* 导航标签 */}
      {currentView !== 'overview' && (
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex gap-1 overflow-x-auto">
              {accessibleViews.map((view) => {
                const Icon = view.icon;
                const isActive = currentView === view.id;

                return (
                  <button
                    key={view.id}
                    onClick={() => setCurrentView(view.id)}
                    className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{view.label}</span>
                    {view.badge && (
                      <span className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">
                        {view.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 内容区域 */}
      {renderContent()}
    </div>
  );
}
