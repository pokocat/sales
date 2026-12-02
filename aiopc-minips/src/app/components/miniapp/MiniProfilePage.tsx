import { useState } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Settings,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  CreditCard,
  Users,
  Package,
  BarChart3,
  Sparkles,
  Crown,
  Building2,
  Server,
  Store,
  DollarSign,
  TrendingUp,
  Award,
  Target,
  Zap,
  Globe,
  Phone,
  Mail,
  MapPin,
  Calendar
} from 'lucide-react';

interface MiniProfilePageProps {
  currentIdentity: 'super-eco' | 'eco' | 'saas' | 'platform';
  onIdentityChange: (identity: 'super-eco' | 'eco' | 'saas' | 'platform') => void;
  onNavigate?: (page: string) => void;
}

export function MiniProfilePage({ currentIdentity, onIdentityChange, onNavigate }: MiniProfilePageProps) {
  const [showIdentitySwitch, setShowIdentitySwitch] = useState(false);

  // 用户信息
  const userInfo = {
    name: '张经理',
    phone: '138****5678',
    email: 'zhang@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    joinDate: '2023-06-15',
    company: '优质供应链公司'
  };

  // 身份配置
  const identities = [
    {
      type: 'super-eco' as const,
      name: '超级生态主',
      icon: Crown,
      gradient: 'from-yellow-500 to-orange-500',
      level: '顶级权限',
      desc: '全生态管理权限'
    },
    {
      type: 'eco' as const,
      name: '生态管理员',
      icon: Building2,
      gradient: 'from-purple-500 to-pink-500',
      level: 'VIP生态',
      desc: '管理下级SAAS'
    },
    {
      type: 'saas' as const,
      name: 'SAAS系统',
      icon: Server,
      gradient: 'from-blue-500 to-cyan-500',
      level: '高级系统',
      desc: '独立系统运营'
    },
    {
      type: 'platform' as const,
      name: '平台终端',
      icon: Store,
      gradient: 'from-teal-500 to-green-500',
      level: '旗舰平台',
      desc: '终端销售平台'
    },
  ];

  const currentIdentityInfo = identities.find(i => i.type === currentIdentity) || identities[2];
  const CurrentIcon = currentIdentityInfo.icon;

  // 数据统计
  const stats = [
    { label: '总销售额', value: '¥128,560', icon: DollarSign, color: 'green' },
    { label: '商品数', value: '256', icon: Package, color: 'blue' },
    { label: '订单数', value: '1,234', icon: BarChart3, color: 'purple' },
    { label: '团队人数', value: '48', icon: Users, color: 'orange' },
  ];

  // 菜单项
  const menuSections = [
    {
      title: '业务管理',
      items: [
        { icon: Package, label: '我的商品', color: 'blue', badge: '256', page: 'supply' },
        { icon: Users, label: '我的团队', color: 'purple', badge: '48', page: 'team-management' },
        { icon: BarChart3, label: '数据报表', color: 'green', badge: null, page: 'data-analysis' },
        { icon: Award, label: '我的业绩', color: 'orange', badge: null, page: 'data-analysis' },
      ]
    },
    {
      title: '账户设置',
      items: [
        { icon: User, label: '个人资料', color: 'gray', badge: null },
        { icon: Shield, label: '安全设置', color: 'red', badge: null },
        { icon: Bell, label: '消息通知', color: 'yellow', badge: '8' },
        { icon: CreditCard, label: '支付管理', color: 'indigo', badge: null },
      ]
    },
    {
      title: '其他',
      items: [
        { icon: HelpCircle, label: '帮助中心', color: 'blue', badge: null },
        { icon: Settings, label: '系统设置', color: 'gray', badge: null },
      ]
    }
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-50 pb-4">
      {/* 用户信息卡片 */}
      <div className={`bg-gradient-to-r ${currentIdentityInfo.gradient} px-4 pt-6 pb-8 text-white relative overflow-hidden`}>
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="relative">
          {/* 头像和基本信息 */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center overflow-hidden">
              <img src={userInfo.avatar} alt={userInfo.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold mb-1">{userInfo.name}</h2>
              <p className="text-sm opacity-90">{userInfo.company}</p>
            </div>
          </div>

          {/* 当前身份 */}
          <button
            onClick={() => setShowIdentitySwitch(!showIdentitySwitch)}
            className="w-full bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <CurrentIcon className="w-5 h-5" />
              <div className="text-left">
                <div className="text-sm font-medium">{currentIdentityInfo.name}</div>
                <div className="text-xs opacity-90">{currentIdentityInfo.desc}</div>
              </div>
            </div>
            <ChevronRight className={`w-5 h-5 transition-transform ${showIdentitySwitch ? 'rotate-90' : ''}`} />
          </button>

          {/* 身份切换面板 */}
          {showIdentitySwitch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-2 space-y-2"
            >
              {identities.filter(i => i.type !== currentIdentity).map(identity => {
                const Icon = identity.icon;
                return (
                  <button
                    key={identity.type}
                    onClick={() => {
                      onIdentityChange(identity.type);
                      setShowIdentitySwitch(false);
                    }}
                    className="w-full bg-white/20 backdrop-blur-sm rounded-lg p-3 flex items-center gap-2 hover:bg-white/30 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                    <div className="text-left flex-1">
                      <div className="text-sm font-medium">{identity.name}</div>
                      <div className="text-xs opacity-90">{identity.desc}</div>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>

      {/* 数据统计 */}
      <div className="px-4 -mt-4 mb-4">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">数据概览</h3>
            <span className="text-xs text-blue-600">查看详情</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="text-center p-3 bg-gray-50 rounded-lg"
                >
                  <div className={`w-10 h-10 mx-auto mb-2 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 text-${stat.color}-600`} />
                  </div>
                  <div className="text-base font-semibold text-gray-900 mb-0.5">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 菜单列表 */}
      <div className="space-y-4">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-white">
            <div className="px-4 py-2">
              <h4 className="text-xs text-gray-500 font-medium">{section.title}</h4>
            </div>
            <div className="divide-y divide-gray-100">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={itemIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (sectionIndex * 0.1) + (itemIndex * 0.05) }}
                    onClick={() => item.page && onNavigate?.(item.page)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-9 h-9 rounded-lg bg-${item.color}-100 flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 text-${item.color}-600`} />
                    </div>
                    <span className="flex-1 text-left text-sm text-gray-900">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 退出登录按钮 */}
      <div className="px-4 mt-4">
        <button className="w-full bg-white rounded-xl py-3 flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 transition-colors shadow-sm">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">退出登录</span>
        </button>
      </div>

      {/* 版本信息 */}
      <div className="text-center mt-4 px-4">
        <p className="text-xs text-gray-400">AI生态数字化系统 v2.0.0</p>
        <p className="text-xs text-gray-400 mt-1">© 2024 All Rights Reserved</p>
      </div>
    </div>
  );
}
