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

interface EcosystemManagementHubOptimizedProps {
  currentAccount: Account;
}

export function EcosystemManagementHubOptimized({
  currentAccount,
}: EcosystemManagementHubOptimizedProps) {
  const [currentView, setCurrentView] = useState<EcosystemView>('overview');

  // 根据角色定义可访问的视图
  const getAccessibleViews = (role: AccountRole) => {
    const allViews = [
      {
        id: 'overview' as EcosystemView,
        label: '生态总览',
        icon: Network,
        color: 'blue',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
      },
      {
        id: 'architecture' as EcosystemView,
        label: '架构可视化',
        icon: Layers,
        color: 'purple',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'agent-audit' as EcosystemView,
        label: '渠道审核',
        icon: Users,
        color: 'green',
        badge: 'AI',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'system-config' as EcosystemView,
        label: '系统配置',
        icon: Settings,
        color: 'orange',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'hierarchy' as EcosystemView,
        label: '层级管理',
        icon: GitBranch,
        color: 'indigo',
        roles: ['super-admin', 'ecosystem-admin'],
      },
      {
        id: 'profit-sharing' as EcosystemView,
        label: '分润查看',
        icon: DollarSign,
        color: 'emerald',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
      },
      {
        id: 'data-integration' as EcosystemView,
        label: '数据统计',
        icon: BarChart3,
        color: 'cyan',
        roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
      },
      {
        id: 'order-tracking' as EcosystemView,
        label: '订单查看',
        icon: ShoppingCart,
        color: 'pink',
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
          stat1: { label: '系统总数', value: 156, sub: '运行中: 142', icon: Building2 },
          stat2: { label: '渠道商总数', value: 3456, sub: '待审核: 23', icon: Users },
          stat3: {
            label: '本月营收',
            value: '1250万',
            sub: '已分润: 234万',
            icon: DollarSign,
          },
        };
      case 'ecosystem-admin':
        return {
          stat1: { label: '我的系统', value: 1, sub: '正常运行', icon: Building2 },
          stat2: { label: '渠道商数量', value: 156, sub: '本月新增: 12', icon: Users },
          stat3: { label: '本月营收', value: '85万', sub: '我的分润: 15万', icon: DollarSign },
        };
      case 'platform-admin':
        return {
          stat1: { label: '我的订单', value: 234, sub: '本月订单', icon: ShoppingCart },
          stat2: { label: '销售额', value: '12万', sub: '本月销售', icon: TrendingUp },
          stat3: { label: '我的分润', value: '2.4万', sub: '本月分润', icon: DollarSign },
        };
    }
  };

  const stats = getStats(currentAccount.role);

  const renderOverview = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl mb-1">
          {currentAccount.role === 'super-admin' && '生态&渠道管理中心'}
          {currentAccount.role === 'ecosystem-admin' && '我的系统管理'}
          {currentAccount.role === 'platform-admin' && '我的平台'}
        </h1>
        <p className="text-sm text-gray-600">
          {currentAccount.role === 'super-admin' && '统一管理多层级SAAS生态架构和渠道体系'}
          {currentAccount.role === 'ecosystem-admin' && '管理我的SAAS系统和渠道商'}
          {currentAccount.role === 'platform-admin' && '查看我的销售数据和分润情况'}
        </p>
      </div>

      {/* 核心数据 - 缩小版 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {Object.values(stats).map((stat, idx) => {
          const Icon = stat.icon;
          const colors = ['blue', 'green', 'purple'];
          return (
            <div
              key={idx}
              className={`bg-gradient-to-br from-${colors[idx]}-500 to-${colors[idx]}-600 rounded-lg shadow p-4 text-white`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-xs opacity-90 mb-1">{stat.label}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                </div>
                <Icon className="w-8 h-8 opacity-30" />
              </div>
              <p className="text-xs opacity-75">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      {/* 超级管理员：三层架构 */}
      {currentAccount.role === 'super-admin' && (
        <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
          <h2 className="text-lg font-semibold mb-4">多层级SAAS生态架构</h2>

          <div className="space-y-4">
            {/* 第一层 */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">B2B生态母平台</h3>
                    <p className="text-xs text-blue-100">顶层管理平台</p>
                  </div>
                </div>
                <button className="px-3 py-1 bg-white/20 rounded text-xs hover:bg-white/30">
                  管理
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: '母平台', value: '1' },
                  { label: '下级系统', value: '156' },
                  { label: '数据权限', value: '全部' },
                  { label: '分润控制', value: '100%' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/10 rounded p-2 text-center">
                    <p className="text-lg font-semibold">{item.value}</p>
                    <p className="text-xs text-blue-100">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 第二层 */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">SAAS系统层（可多开）</h3>
                    <p className="text-xs text-green-100">独立系统配置</p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentView('system-config')}
                  className="px-3 py-1 bg-white/20 rounded text-xs hover:bg-white/30 flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  创建
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'SAAS系统', value: '156' },
                  { label: '产品模式', value: '6种' },
                  { label: '数据隔离', value: '独立' },
                  { label: '数据共享', value: '可选' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/10 rounded p-2 text-center">
                    <p className="text-lg font-semibold">{item.value}</p>
                    <p className="text-xs text-green-100">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 第三层 */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">平台系统层（终端）</h3>
                    <p className="text-xs text-purple-100">渠道商终端</p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentView('agent-audit')}
                  className="px-3 py-1 bg-white/20 rounded text-xs hover:bg-white/30 flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  审核
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: '终端系统', value: '3456' },
                  { label: '待审核', value: '23' },
                  { label: '分润结算', value: '自动' },
                  { label: '订单追踪', value: '实时' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/10 rounded p-2 text-center">
                    <p className="text-lg font-semibold">{item.value}</p>
                    <p className="text-xs text-purple-100">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 生态主：我的系统信息 */}
      {currentAccount.role === 'ecosystem-admin' && (
        <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
          <h2 className="text-lg font-semibold mb-4">我的SAAS系统</h2>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg">{currentAccount.company}</h3>
                <p className="text-sm text-gray-600">正常运行中 · 已启用3种模式</p>
              </div>
              <span className="px-3 py-1 bg-green-500 text-white text-sm rounded-full">
                运行中
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="text-2xl font-semibold text-blue-600">156</p>
                <p className="text-xs text-gray-600 mt-1">渠道商数量</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="text-2xl font-semibold text-green-600">1248</p>
                <p className="text-xs text-gray-600 mt-1">产品数量</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="text-2xl font-semibold text-purple-600">2.3万</p>
                <p className="text-xs text-gray-600 mt-1">本月订单</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <p className="text-2xl font-semibold text-orange-600">85万</p>
                <p className="text-xs text-gray-600 mt-1">本月销售</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {['云仓囤货', '一件代发', 'CPS分销'].map((mode, idx) => (
              <div key={idx} className="border-2 border-green-200 bg-green-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <Package className="w-5 h-5 text-green-600" />
                  <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded">
                    已启用
                  </span>
                </div>
                <p className="text-sm font-medium">{mode}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 平台主：我的业绩 */}
      {currentAccount.role === 'platform-admin' && (
        <div className="bg-white rounded-lg shadow-sm p-5 mb-6">
          <h2 className="text-lg font-semibold mb-4">本月业绩</h2>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">销售额</span>
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-3xl font-semibold text-blue-600 mb-1">¥12万</p>
              <p className="text-xs text-gray-500">较上月 +23%</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">我的分润</span>
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-3xl font-semibold text-green-600 mb-1">¥2.4万</p>
              <p className="text-xs text-gray-500">分润率 20%</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[
              { label: '订单数', value: '234', icon: ShoppingCart },
              { label: '客户数', value: '89', icon: Users },
              { label: '复购率', value: '45%', icon: TrendingUp },
              { label: '好评率', value: '98%', icon: CheckCircle },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-gray-50 rounded-lg p-3 text-center">
                  <Icon className="w-5 h-5 text-gray-600 mx-auto mb-2" />
                  <p className="text-xl font-semibold">{item.value}</p>
                  <p className="text-xs text-gray-600 mt-1">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 功能模块入口 - 缩小版 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {accessibleViews
          .filter((v) => v.id !== 'overview')
          .map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setCurrentView(view.id)}
                className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-all group text-center"
              >
                <div
                  className={`w-10 h-10 mx-auto bg-gradient-to-br from-${view.color}-500 to-${view.color}-600 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex items-center justify-center gap-1">
                  <h3 className="text-sm font-semibold">{view.label}</h3>
                  {view.badge && (
                    <span className="px-1.5 py-0.5 bg-orange-500 text-white text-xs rounded">
                      {view.badge}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
      </div>

      {/* 权限提示 */}
      {currentAccount.role === 'platform-admin' && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">权限说明</h4>
              <p className="text-sm text-blue-700">
                作为平台主，您可以查看自己的销售数据、订单信息和分润情况。如需更多权限，请联系您的生态主或系统管理员。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderAgentAudit = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl mb-1">
          {currentAccount.role === 'super-admin' ? 'AI渠道审核系统' : '渠道管理'}
        </h1>
        <p className="text-sm text-gray-600">
          {currentAccount.role === 'super-admin'
            ? '智能审核渠道申请，自动评分和风险检测'
            : '管理我的渠道商'}
        </p>
      </div>

      {/* 待审核列表 - 缩小版 */}
      <div className="bg-white rounded-lg shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            {currentAccount.role === 'super-admin' ? '待审核申请 (23)' : '我的渠道商 (156)'}
          </h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-gray-100 rounded text-sm hover:bg-gray-200">
              全部
            </button>
            <button className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded text-sm">
              高评分优先
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {[
            {
              name: '深圳市优品贸易有限公司',
              type: '企业',
              score: 95,
              risk: '低',
              level: '一级渠道',
            },
            {
              name: '张三（个体户）',
              type: '个人',
              score: 78,
              risk: '中',
              level: '二级渠道',
            },
            {
              name: '广州市跨境电商公司',
              type: '企业',
              score: 88,
              risk: '低',
              level: '一级渠道',
            },
          ].map((agent, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold mb-1">{agent.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <span>{agent.type}</span>
                    <span>•</span>
                    <span>申请: {agent.level}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span className="text-xl font-semibold text-purple-600">{agent.score}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      agent.risk === '低'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-yellow-50 text-yellow-600'
                    }`}
                  >
                    风险: {agent.risk}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 mb-3">
                {[
                  { label: '资质', value: '98%', color: 'blue' },
                  { label: '信用', value: '优秀', color: 'green' },
                  { label: '年限', value: '3年', color: 'purple' },
                  { label: '月销', value: '50万', color: 'orange' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`bg-${item.color}-50 rounded p-2 text-center`}
                  >
                    <p className="text-xs text-gray-600 mb-0.5">{item.label}</p>
                    <p className={`text-sm font-semibold text-${item.color}-600`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {currentAccount.role === 'super-admin' && (
                <div className="flex gap-2">
                  <button className="flex-1 py-1.5 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                    通过
                  </button>
                  <button className="flex-1 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">
                    补充
                  </button>
                  <button className="flex-1 py-1.5 bg-red-50 text-red-600 rounded text-sm hover:bg-red-100">
                    拒绝
                  </button>
                </div>
              )}

              {currentAccount.role === 'ecosystem-admin' && (
                <div className="flex gap-2">
                  <button className="flex-1 py-1.5 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                    查看详情
                  </button>
                  <button className="flex-1 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">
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
          <div className="p-6">
            <div className="text-center py-12">
              <p className="text-gray-500">功能开发中...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      {/* 导航标签 - 缩小版 */}
      {currentView !== 'overview' && (
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex gap-1 overflow-x-auto">
              {accessibleViews.map((view) => {
                const Icon = view.icon;
                const isActive = currentView === view.id;

                return (
                  <button
                    key={view.id}
                    onClick={() => setCurrentView(view.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 border-b-2 transition-colors whitespace-nowrap text-sm ${
                      isActive
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{view.label}</span>
                    {view.badge && (
                      <span className="px-1.5 py-0.5 bg-orange-500 text-white text-xs rounded">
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