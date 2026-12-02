import { useState } from 'react';
import {
  Users,
  Building2,
  Store,
  ShoppingCart,
  TrendingUp,
  Award,
  Target,
  Briefcase,
  Crown,
  Smartphone,
  Globe,
  DollarSign,
  ArrowRight,
  CheckCircle,
  Clock,
  XCircle,
  Sparkles,
  Plus,
  Eye,
  Settings,
  BarChart3,
  Package,
  Zap,
} from 'lucide-react';

// 层级定义
const LEVELS = {
  L0: { name: '超级生态主', icon: Crown, color: 'from-yellow-500 to-orange-500' },
  L1: { name: '生态主', icon: Building2, color: 'from-purple-500 to-indigo-500' },
  L2: { name: '一级推广员', icon: Users, color: 'from-blue-500 to-cyan-500' },
  L3: { name: '二级推广员', icon: Users, color: 'from-cyan-500 to-teal-500' },
  L4: { name: 'SAAS系统主', icon: Briefcase, color: 'from-green-500 to-emerald-500' },
  L5: { name: '一级渠道', icon: Award, color: 'from-indigo-500 to-purple-500' },
  L6: { name: '二级渠道', icon: Target, color: 'from-purple-500 to-pink-500' },
  L7: { name: '平台主', icon: Store, color: 'from-pink-500 to-rose-500' },
  L8: { name: '一级渠道', icon: TrendingUp, color: 'from-orange-500 to-amber-500' },
  L9: { name: '二级渠道/收单', icon: ShoppingCart, color: 'from-amber-500 to-yellow-500' },
};

// 收单渠道类型
const SALES_CHANNELS = {
  自建小程序: [
    '跨境营养补充剂会员制平台',
    '知识付费会员制平台',
    '推客平台',
    '企业采购内购平台',
    '云仓囤货平台',
    '一件代发平台',
    'CPS分销平台',
    '药品电商平台',
  ],
  第三方电商: [
    '淘宝店',
    '抖音店',
    '微信小店',
    '快手店',
    '拼多多',
    '京东店',
    '1688',
    '小红书店',
  ],
  社交电商: ['快团团', '微信群接龙', '企业微信商城', '微店'],
  线下渠道: ['实体门店', '体验店', '加盟店'],
};

// 模拟数据
const mockApplications = [
  {
    id: 'app-001',
    applicantName: '张三',
    company: '上海优品科技有限公司',
    level: 'L1',
    status: 'pending',
    appliedAt: '2025-01-20 10:30',
    aiScore: 85,
  },
  {
    id: 'app-002',
    applicantName: '李四',
    company: '北京创新网络',
    level: 'L4',
    status: 'approved',
    appliedAt: '2025-01-19 14:20',
    aiScore: 92,
  },
  {
    id: 'app-003',
    applicantName: '王五',
    company: '深圳智慧商城',
    level: 'L7',
    status: 'configuring',
    appliedAt: '2025-01-18 16:45',
    aiScore: 78,
  },
];

export function BOSSGrowthFlow() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [showApplications, setShowApplications] = useState(false);
  const [showChannelConfig, setShowChannelConfig] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: { label: '待审核', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
      approved: { label: '已通过', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      rejected: { label: '已拒绝', color: 'bg-red-100 text-red-700', icon: XCircle },
      configuring: { label: '配置中', color: 'bg-blue-100 text-blue-700', icon: Settings },
    };
    return badges[status as keyof typeof badges] || badges.pending;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      {/* 顶部标题 */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
            <Crown className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl mb-1">BOSS养成计划</h1>
            <p className="text-gray-600">完整生态成长路径 · 9级分润体系 · 多渠道收单</p>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-4 mt-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">总用户数</span>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl">2,847</p>
            <p className="text-xs text-green-600 mt-1">↑ 12.5%</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">待审核申请</span>
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-2xl">23</p>
            <p className="text-xs text-gray-500 mt-1">需处理</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">活跃收单渠道</span>
              <ShoppingCart className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl">156</p>
            <p className="text-xs text-green-600 mt-1">↑ 8.3%</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">月度GMV</span>
              <DollarSign className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl">¥8.6M</p>
            <p className="text-xs text-green-600 mt-1">↑ 23.4%</p>
          </div>
        </div>

        {/* 供应商专区入口 - 紫粉渐变卡片 */}
        <div className="mt-6">
          <a
            href="/supplier"
            className="block bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
          >
            {/* 动态光效 */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                  <Package className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-2xl font-black text-white">我是供应商</h3>
                    <Zap className="w-5 h-5 text-yellow-300 animate-pulse" />
                  </div>
                  <p className="text-white/90 text-sm">
                    供应链管理中心 · 商品上架 · 订单处理 · 收益结算
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                {/* 快捷数据 */}
                <div className="hidden lg:flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-3 border border-white/30">
                    <p className="text-xs text-white/80 mb-1">在售商品</p>
                    <p className="text-2xl font-black text-white">32</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-3 border border-white/30">
                    <p className="text-xs text-white/80 mb-1">待发货</p>
                    <p className="text-2xl font-black text-yellow-300">8</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-3 border border-white/30">
                    <p className="text-xs text-white/80 mb-1">可提现</p>
                    <p className="text-2xl font-black text-green-300">¥12k</p>
                  </div>
                </div>

                {/* 进入箭头 */}
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-6 h-6 text-purple-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* 生态层级流程图 */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl">生态层级结构</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setShowApplications(!showApplications)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              查看申请
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              数据分析
            </button>
          </div>
        </div>

        {/* 流程图 */}
        <div className="space-y-4">
          {/* L0 超级生态主 */}
          <div className="flex items-center gap-4">
            <div
              className={`flex-shrink-0 w-48 p-4 bg-gradient-to-r ${LEVELS.L0.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
              onClick={() => setSelectedLevel('L0')}
            >
              <div className="flex items-center gap-3 mb-2">
                <Crown className="w-6 h-6" />
                <div>
                  <p className="font-medium">{LEVELS.L0.name}</p>
                  <p className="text-xs opacity-90">起点层级</p>
                </div>
              </div>
              <div className="text-xs opacity-90">分润: 5%</div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-sm text-gray-600">
              邀请 → 审核 → 开通B2B系统
            </div>
          </div>

          {/* L1 生态主 */}
          <div className="flex items-center gap-4">
            <div
              className={`flex-shrink-0 w-48 p-4 bg-gradient-to-r ${LEVELS.L1.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
              onClick={() => setSelectedLevel('L1')}
            >
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-6 h-6" />
                <div>
                  <p className="font-medium">{LEVELS.L1.name}</p>
                  <p className="text-xs opacity-90">B2B系统</p>
                </div>
              </div>
              <div className="text-xs opacity-90">分润: 10% · 当前: 12个</div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-sm text-gray-600">
              邀请推广员 → 发展团队
            </div>
          </div>

          {/* L2/L3 推广员 */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 flex gap-2">
              <div
                className={`w-24 p-3 bg-gradient-to-r ${LEVELS.L2.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => setSelectedLevel('L2')}
              >
                <p className="text-sm font-medium mb-1">一级</p>
                <p className="text-xs opacity-90">5%</p>
              </div>
              <div
                className={`w-24 p-3 bg-gradient-to-r ${LEVELS.L3.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => setSelectedLevel('L3')}
              >
                <p className="text-sm font-medium mb-1">二级</p>
                <p className="text-xs opacity-90">5%</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-sm text-gray-600">
              推广产品 → 可申请SAAS系统
            </div>
          </div>

          {/* L4 SAAS系统主 */}
          <div className="flex items-center gap-4">
            <div
              className={`flex-shrink-0 w-48 p-4 bg-gradient-to-r ${LEVELS.L4.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
              onClick={() => setSelectedLevel('L4')}
            >
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="w-6 h-6" />
                <div>
                  <p className="font-medium">{LEVELS.L4.name}</p>
                  <p className="text-xs opacity-90">SAAS系统</p>
                </div>
              </div>
              <div className="text-xs opacity-90">分润: 10% · 当前: 45个</div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-sm text-gray-600">
              招募渠道商 → 扩展业务
            </div>
          </div>

          {/* L5/L6 渠道商 */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 flex gap-2">
              <div
                className={`w-24 p-3 bg-gradient-to-r ${LEVELS.L5.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => setSelectedLevel('L5')}
              >
                <p className="text-sm font-medium mb-1">一级</p>
                <p className="text-xs opacity-90">7%</p>
              </div>
              <div
                className={`w-24 p-3 bg-gradient-to-r ${LEVELS.L6.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => setSelectedLevel('L6')}
              >
                <p className="text-sm font-medium mb-1">二级</p>
                <p className="text-xs opacity-90">8%</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-sm text-gray-600">
              推广SAAS → 二级可申请平台系统
            </div>
          </div>

          {/* L7 平台主 */}
          <div className="flex items-center gap-4">
            <div
              className={`flex-shrink-0 w-48 p-4 bg-gradient-to-r ${LEVELS.L7.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
              onClick={() => setSelectedLevel('L7')}
            >
              <div className="flex items-center gap-3 mb-2">
                <Store className="w-6 h-6" />
                <div>
                  <p className="font-medium">{LEVELS.L7.name}</p>
                  <p className="text-xs opacity-90">B2C平台</p>
                </div>
              </div>
              <div className="text-xs opacity-90">分润: 10% · 当前: 28个</div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex-1 text-sm text-gray-600">
              招募渠道商 → 多渠道收单
            </div>
          </div>

          {/* L8/L9 收单渠道商 */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 flex gap-2">
              <div
                className={`w-24 p-3 bg-gradient-to-r ${LEVELS.L8.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => setSelectedLevel('L8')}
              >
                <p className="text-sm font-medium mb-1">一级</p>
                <p className="text-xs opacity-90">8%</p>
              </div>
              <div
                className={`w-24 p-3 bg-gradient-to-r ${LEVELS.L9.color} text-white rounded-xl cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => {
                  setSelectedLevel('L9');
                  setShowChannelConfig(true);
                }}
              >
                <p className="text-sm font-medium mb-1">二级</p>
                <p className="text-xs opacity-90">15%</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <div className="flex-1">
              <button
                onClick={() => setShowChannelConfig(true)}
                className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition-all text-sm"
              >
                配置收单渠道 →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 收单渠道配置面板 */}
      {showChannelConfig && (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl">收单渠道配置</h2>
            <button
              onClick={() => setShowChannelConfig(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {/* 自建小程序 */}
            <div className="col-span-2 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-center gap-3 mb-4">
                <Smartphone className="w-6 h-6 text-indigo-600" />
                <h3 className="font-medium">自建B2C小程序</h3>
              </div>
              <div className="space-y-2">
                {SALES_CHANNELS.自建小程序.map((channel, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedChannel(channel)}
                    className="w-full px-4 py-2 bg-white rounded-lg hover:bg-indigo-50 transition-colors text-left text-sm border border-indigo-100"
                  >
                    {channel}
                  </button>
                ))}
              </div>
            </div>

            {/* 第三方电商 */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-6 h-6 text-blue-600" />
                <h3 className="font-medium">第三方电商</h3>
              </div>
              <div className="space-y-2">
                {SALES_CHANNELS.第三方电商.map((channel, idx) => (
                  <button
                    key={idx}
                    className="w-full px-4 py-2 bg-white rounded-lg hover:bg-blue-50 transition-colors text-left text-sm border border-blue-100"
                  >
                    {channel}
                  </button>
                ))}
                <div className="text-xs text-gray-500 text-center pt-2">
                  +92个平台...
                </div>
              </div>
            </div>

            {/* 社交电商 + 线下 */}
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-green-600" />
                  <h3 className="font-medium">社交电商</h3>
                </div>
                <div className="space-y-2">
                  {SALES_CHANNELS.社交电商.map((channel, idx) => (
                    <button
                      key={idx}
                      className="w-full px-3 py-2 bg-white rounded-lg hover:bg-green-50 transition-colors text-left text-sm border border-green-100"
                    >
                      {channel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-200">
                <div className="flex items-center gap-3 mb-4">
                  <Store className="w-6 h-6 text-orange-600" />
                  <h3 className="font-medium">线下渠道</h3>
                </div>
                <div className="space-y-2">
                  {SALES_CHANNELS.线下渠道.map((channel, idx) => (
                    <button
                      key={idx}
                      className="w-full px-3 py-2 bg-white rounded-lg hover:bg-orange-50 transition-colors text-left text-sm border border-orange-100"
                    >
                      {channel}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {selectedChannel && (
            <div className="mt-6 p-6 bg-indigo-50 rounded-xl border border-indigo-200">
              <h3 className="font-medium mb-4">配置: {selectedChannel}</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <button className="px-4 py-3 bg-white rounded-lg hover:bg-indigo-100 transition-colors text-sm">
                    选择模版
                  </button>
                  <button className="px-4 py-3 bg-white rounded-lg hover:bg-indigo-100 transition-colors text-sm">
                    配置功能
                  </button>
                  <button className="px-4 py-3 bg-white rounded-lg hover:bg-indigo-100 transition-colors text-sm">
                    对接供应链
                  </button>
                </div>
                <button className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
                  提交审核并开通
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 申请列表 */}
      {showApplications && (
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl">待处理申请</h2>
            <button
              onClick={() => setShowApplications(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="space-y-3">
            {mockApplications.map((app) => {
              const status = getStatusBadge(app.status);
              const StatusIcon = status.icon;
              const LevelInfo = LEVELS[app.level as keyof typeof LEVELS];

              return (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${LevelInfo.color} rounded-lg flex items-center justify-center`}
                    >
                      <LevelInfo.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-medium">{app.applicantName}</p>
                        <span className="text-xs text-gray-500">{app.company}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${status.color} flex items-center gap-1`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        申请层级: {LevelInfo.name} · AI评分: {app.aiScore}分 · {app.appliedAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {app.status === 'pending' && (
                      <>
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                          通过
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                          拒绝
                        </button>
                      </>
                    )}
                    {app.status === 'approved' && (
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm">
                        开始配置
                      </button>
                    )}
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
