import { useState } from 'react';
import {
  Settings,
  Package,
  Palette,
  FileText,
  Target,
  DollarSign,
  Users,
  Layers,
  Bell,
  Shield,
  Database,
  Mail,
  Zap,
  Gift,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import type { Account } from '../ecosystem/AccountSwitcher';

type SettingsView =
  | 'overview'
  | 'product-modes'
  | 'templates'
  | 'supplier-rewards'
  | 'profit-rules'
  | 'notifications'
  | 'security'
  | 'data-sync'
  | 'email';

interface SystemSettingsProps {
  currentAccount?: Account;
}

export function SystemSettings({ currentAccount }: SystemSettingsProps) {
  const [currentView, setCurrentView] = useState<SettingsView>('overview');

  // Default account if none provided
  const account = currentAccount || {
    id: 'default',
    name: '创业者',
    role: 'super-admin' as const,
    type: 'ecosystem-admin' as const,
    avatar: 'A',
    ecosystemName: '一人公司生态',
    platforms: []
  };

  const settingsCategories = [
    {
      id: 'product-modes' as SettingsView,
      label: '产品模式配置',
      icon: Package,
      color: 'blue',
      description: '6种产品模式开关和参数',
      roles: ['super-admin', 'ecosystem-admin'],
    },
    {
      id: 'templates' as SettingsView,
      label: '模版管理',
      icon: Palette,
      color: 'purple',
      description: '模式/装修/选品/运营模版',
      roles: ['super-admin', 'ecosystem-admin'],
    },
    {
      id: 'supplier-rewards' as SettingsView,
      label: '供应商邀请收益',
      icon: Gift,
      color: 'green',
      description: '邀请供应商入驻收益配置',
      badge: 'HOT',
      roles: ['super-admin', 'ecosystem-admin'],
    },
    {
      id: 'profit-rules' as SettingsView,
      label: '分润规则配置',
      icon: DollarSign,
      color: 'emerald',
      description: '多层级分润比例设置',
      roles: ['super-admin', 'ecosystem-admin'],
    },
    {
      id: 'notifications' as SettingsView,
      label: '通知设置',
      icon: Bell,
      color: 'orange',
      description: '系统通知和消息推送',
      roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
    },
    {
      id: 'security' as SettingsView,
      label: '安全设置',
      icon: Shield,
      color: 'red',
      description: '账号安全和权限管理',
      roles: ['super-admin', 'ecosystem-admin', 'platform-admin'],
    },
    {
      id: 'data-sync' as SettingsView,
      label: '数据同步',
      icon: Database,
      color: 'cyan',
      description: '跨系统数据同步配置',
      roles: ['super-admin', 'ecosystem-admin'],
    },
    {
      id: 'email' as SettingsView,
      label: '邮件设置',
      icon: Mail,
      color: 'indigo',
      description: 'SMTP和邮件模版配置',
      roles: ['super-admin', 'ecosystem-admin'],
    },
  ];

  const accessibleSettings = settingsCategories.filter((setting) =>
    setting.roles.includes(account.role)
  );

  const renderOverview = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl mb-1">系统设置</h1>
        <p className="text-sm text-gray-600">配置系统参数、模式、模版和收益规则</p>
      </div>

      {/* 快捷统计 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs opacity-90">已启用模式</span>
            <Package className="w-5 h-5 opacity-30" />
          </div>
          <p className="text-2xl font-semibold">3/6</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs opacity-90">邀请供应商</span>
            <Users className="w-5 h-5 opacity-30" />
          </div>
          <p className="text-2xl font-semibold">128</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs opacity-90">邀请收益</span>
            <Gift className="w-5 h-5 opacity-30" />
          </div>
          <p className="text-2xl font-semibold">¥32万</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs opacity-90">分润层级</span>
            <Layers className="w-5 h-5 opacity-30" />
          </div>
          <p className="text-2xl font-semibold">5层</p>
        </div>
      </div>

      {/* 设置分类卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {accessibleSettings.map((setting) => {
          const Icon = setting.icon;
          return (
            <button
              key={setting.id}
              onClick={() => setCurrentView(setting.id)}
              className="bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition-all group text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`w-12 h-12 bg-gradient-to-br from-${setting.color}-500 to-${setting.color}-600 rounded-lg flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                {setting.badge && (
                  <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                    {setting.badge}
                  </span>
                )}
              </div>
              <h3 className="font-semibold mb-1">{setting.label}</h3>
              <p className="text-sm text-gray-600 mb-3">{setting.description}</p>
              <div className="flex items-center text-sm text-blue-600 group-hover:translate-x-1 transition-transform">
                <span>配置</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderProductModes = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl mb-1">产品模式配置</h1>
        <p className="text-sm text-gray-600">配置6种产品模式的启用状态和参数</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            name: '云仓囤货',
            icon: Package,
            color: 'blue',
            enabled: true,
            description: '商家囤货到云仓，平台统一发货',
            features: ['库存管理', '批量发货', '仓储服务'],
          },
          {
            name: '一件代发',
            icon: Zap,
            color: 'green',
            enabled: true,
            description: '零库存模式，下单后供应商直接发货',
            features: ['零库存', '自动下单', '实时同步'],
          },
          {
            name: 'CPS分销',
            icon: TrendingUp,
            color: 'purple',
            enabled: true,
            description: '按销售额分佣，多级分销体系',
            features: ['多级分销', '自动分佣', '推广素材'],
          },
          {
            name: '跨境电商',
            icon: Package,
            color: 'orange',
            enabled: false,
            description: '海外商品保税仓，跨境物流',
            features: ['保税仓', '清关服务', '国际物流'],
          },
          {
            name: '知识付费',
            icon: FileText,
            color: 'indigo',
            enabled: true,
            description: '在线课程、会员、付费内容',
            features: ['内容管理', '会员体系', '在线学习'],
          },
          {
            name: '药品销售',
            icon: Shield,
            color: 'red',
            enabled: false,
            description: '医药资质认证，合规销售',
            features: ['资质认证', '处方管理', '合规审核'],
          },
        ].map((mode, idx) => {
          const Icon = mode.icon;
          return (
            <div
              key={idx}
              className={`border-2 rounded-lg p-5 transition-all ${
                mode.enabled
                  ? `border-${mode.color}-500 bg-${mode.color}-50`
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      mode.enabled
                        ? `bg-${mode.color}-500 text-white`
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{mode.name}</h3>
                    <p className="text-xs text-gray-600 mt-0.5">
                      {mode.enabled ? '已启用' : '未启用'}
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mode.enabled}
                    readOnly
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <p className="text-sm text-gray-700 mb-3">{mode.description}</p>

              <div className="flex flex-wrap gap-2">
                {mode.features.map((feature, i) => (
                  <span
                    key={i}
                    className={`px-2 py-1 text-xs rounded ${
                      mode.enabled
                        ? `bg-${mode.color}-100 text-${mode.color}-700`
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {mode.enabled && (
                <button
                  className={`w-full mt-4 py-2 bg-${mode.color}-500 text-white rounded-lg text-sm hover:bg-${mode.color}-600`}
                >
                  高级配置
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderSupplierRewards = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl mb-1">供应商邀请收益配置</h1>
        <p className="text-sm text-gray-600">设置邀请供应商入驻的收益模式和分成比例</p>
      </div>

      {/* 收益总览 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs opacity-90">累计邀请</span>
            <Users className="w-5 h-5 opacity-30" />
          </div>
          <p className="text-2xl font-semibold mb-1">128家</p>
          <p className="text-xs opacity-75">本月新增 23家</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs opacity-90">累计收益</span>
            <Gift className="w-5 h-5 opacity-30" />
          </div>
          <p className="text-2xl font-semibold mb-1">¥32万</p>
          <p className="text-xs opacity-75">本月收益 ¥8.5万</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs opacity-90">活跃供应商</span>
            <TrendingUp className="w-5 h-5 opacity-30" />
          </div>
          <p className="text-2xl font-semibold mb-1">98家</p>
          <p className="text-xs opacity-75">活跃率 76.6%</p>
        </div>
      </div>

      {/* 收益模式配置 */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">收益模式配置</h2>

        <div className="space-y-4">
          {/* 模式1: 入驻奖励 */}
          <div className="border border-blue-200 bg-blue-50 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Gift className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">入驻奖励</h3>
                  <p className="text-xs text-gray-600">供应商成功入驻后一次性奖励</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked readOnly className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">企业供应商奖励</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue="500"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <span className="text-sm text-gray-600">元</span>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">个人供应商奖励</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue="200"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <span className="text-sm text-gray-600">元</span>
                </div>
              </div>
            </div>
          </div>

          {/* 模式2: 销售分成 */}
          <div className="border border-green-200 bg-green-50 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">销售分成</h3>
                  <p className="text-xs text-gray-600">供应商每笔订单给予邀请人分成</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked readOnly className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-700 mb-2">分成比例</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue="3"
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <span className="text-sm text-gray-600">% 的订单金额</span>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">分成周期</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>永久分成</option>
                  <option>分成1年</option>
                  <option>分成2年</option>
                  <option>分成3年</option>
                </select>
              </div>
            </div>
          </div>

          {/* 模式3: 阶梯奖励 */}
          <div className="border border-purple-200 bg-purple-50 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">阶梯奖励</h3>
                  <p className="text-xs text-gray-600">达到销售额阶梯后额外奖励</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked readOnly className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>

            <div className="space-y-3">
              {[
                { threshold: '10万', reward: '1000' },
                { threshold: '50万', reward: '5000' },
                { threshold: '100万', reward: '15000' },
              ].map((tier, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white rounded-lg p-3">
                  <div className="flex-1">
                    <span className="text-sm text-gray-600">供应商累计销售达到</span>
                    <input
                      type="text"
                      defaultValue={tier.threshold}
                      className="w-20 mx-2 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                    />
                    <span className="text-sm text-gray-600">元</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">奖励</span>
                    <input
                      type="text"
                      defaultValue={tier.reward}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                    />
                    <span className="text-sm text-gray-600">元</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
            保存配置
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">
            重置
          </button>
        </div>
      </div>

      {/* 邀请记录 */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">邀请记录</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  供应商名称
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  入驻时间
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  入驻奖励
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  累计销售额
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  累计分成
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  状态
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  name: '深圳优品供应链',
                  date: '2025-01-15',
                  reward: '¥500',
                  sales: '¥85万',
                  commission: '¥2.55万',
                  status: '活跃',
                },
                {
                  name: '广州精选贸易',
                  date: '2025-02-03',
                  reward: '¥500',
                  sales: '¥62万',
                  commission: '¥1.86万',
                  status: '活跃',
                },
                {
                  name: '北京好物集',
                  date: '2025-03-12',
                  reward: '¥500',
                  sales: '¥38万',
                  commission: '¥1.14万',
                  status: '活跃',
                },
              ].map((record, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm">{record.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{record.date}</td>
                  <td className="py-3 px-4 text-sm font-medium text-green-600">
                    {record.reward}
                  </td>
                  <td className="py-3 px-4 text-sm">{record.sales}</td>
                  <td className="py-3 px-4 text-sm font-medium text-purple-600">
                    {record.commission}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderProfitRules = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl mb-1">分润规则配置</h1>
        <p className="text-sm text-gray-600">设置多层级分润比例和结算规则</p>
      </div>

      {/* 分润层级配置 */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">分润层级配置</h2>

        <div className="space-y-4">
          {[
            { level: '母平台', role: '超级生态主', defaultRate: '10', color: 'purple' },
            { level: 'SAAS系统', role: '生态主', defaultRate: '5', color: 'blue' },
            { level: '一级代理', role: '一级代理商', defaultRate: '30', color: 'green' },
            { level: '二级代理', role: '二级代理商', defaultRate: '20', color: 'orange' },
            { level: '三级代理', role: '三级代理商', defaultRate: '15', color: 'pink' },
          ].map((tier, idx) => (
            <div
              key={idx}
              className={`border-2 border-${tier.color}-200 bg-${tier.color}-50 rounded-lg p-4`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 bg-${tier.color}-500 text-white rounded-lg flex items-center justify-center font-semibold`}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold">{tier.level}</h3>
                    <p className="text-xs text-gray-600">{tier.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">分润比例:</span>
                  <input
                    type="number"
                    defaultValue={tier.defaultRate}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm text-center"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 分润示例 */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-blue-600" />
            分润计算示例
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-700">订单金额:</span>
              <span className="font-semibold">¥1000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">成本:</span>
              <span className="text-red-600">-¥200</span>
            </div>
            <div className="border-t border-blue-200 my-2"></div>
            <div className="flex justify-between">
              <span className="text-gray-700">母平台 (10%):</span>
              <span className="text-purple-600 font-semibold">¥100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">SAAS系统 (5%):</span>
              <span className="text-blue-600 font-semibold">¥50</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">一级代理 (30%):</span>
              <span className="text-green-600 font-semibold">¥300</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">二级代理 (20%):</span>
              <span className="text-orange-600 font-semibold">¥200</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">三级代理 (15%):</span>
              <span className="text-pink-600 font-semibold">¥150</span>
            </div>
            <div className="border-t border-blue-200 my-2"></div>
            <div className="flex justify-between font-semibold">
              <span className="text-gray-700">总分润:</span>
              <span className="text-blue-600">¥800</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
            保存规则
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">
            恢复默认
          </button>
        </div>
      </div>

      {/* 结算设置 */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">结算设置</h2>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              结算周期
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>实时结算 (T+0)</option>
              <option>次日结算 (T+1)</option>
              <option>每周结算</option>
              <option>每月结算</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              最低提现金额
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                defaultValue="100"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <span className="text-sm text-gray-600">元</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              结算方式
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>自动转账</option>
              <option>余额充值</option>
              <option>提现申请</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              手续费
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                defaultValue="0.6"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <span className="text-sm text-gray-600">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'overview':
        return renderOverview();
      case 'product-modes':
        return renderProductModes();
      case 'supplier-rewards':
        return renderSupplierRewards();
      case 'profit-rules':
        return renderProfitRules();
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
      {/* 导航标签 */}
      {currentView !== 'overview' && (
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex gap-1 overflow-x-auto">
              {accessibleSettings.map((setting) => {
                const Icon = setting.icon;
                const isActive = currentView === setting.id;

                return (
                  <button
                    key={setting.id}
                    onClick={() => setCurrentView(setting.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 border-b-2 transition-colors whitespace-nowrap text-sm ${
                      isActive
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{setting.label}</span>
                    {setting.badge && (
                      <span className="px-1.5 py-0.5 bg-red-500 text-white text-xs rounded">
                        {setting.badge}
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