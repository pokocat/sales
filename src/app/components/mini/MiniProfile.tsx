import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { MiniTeam } from './MiniTeam';
import {
  ChevronRight,
  Settings,
  Bell,
  HelpCircle,
  Shield,
  CreditCard,
  BarChart3,
  Store,
  Users,
  LogOut,
  Smartphone,
  Share2,
  Gift,
  ArrowLeft,
} from 'lucide-react';

export function MiniProfile() {
  const [currentPage, setCurrentPage] = useState<'profile' | 'team'>('profile');

  const userInfo = {
    name: '张经理',
    level: '金牌渠道',
    avatar: '👨‍💼',
    id: 'DL-2024-001',
    phone: '138****8888',
  };

  const stats = [
    { label: '本月销售', value: '¥45,680', icon: CreditCard, color: 'text-green-600' },
    { label: '团队人数', value: '23人', icon: Users, color: 'text-blue-600' },
    { label: '本月佣金', value: '¥12,340', icon: Gift, color: 'text-purple-600' },
  ];

  const menuSections = [
    {
      title: '业务管理',
      items: [
        { label: '我的团队', icon: Users, badge: null, action: 'team' },
        { label: '业绩报表', icon: BarChart3, badge: null, action: null },
        { label: '分润明细', icon: CreditCard, badge: '新', action: null },
        { label: '我的商城', icon: Store, badge: null, action: null },
      ],
    },
    {
      title: '工具服务',
      items: [
        { label: '小程序码', icon: Smartphone, badge: null, action: null },
        { label: '分享海报', icon: Share2, badge: '热', action: null },
        { label: '营销工具', icon: Gift, badge: null, action: null },
      ],
    },
    {
      title: '设置',
      items: [
        { label: '消息通知', icon: Bell, badge: '3', action: null },
        { label: '账号设置', icon: Settings, badge: null, action: null },
        { label: '隐私安全', icon: Shield, badge: null, action: null },
        { label: '帮助中心', icon: HelpCircle, badge: null, action: null },
      ],
    },
  ];

  const handleMenuClick = (action: string | null) => {
    if (action === 'team') {
      setCurrentPage('team');
    }
  };

  // 如果在团队页面，显示团队组件
  if (currentPage === 'team') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b sticky top-0 z-10 px-4 py-3 pt-safe">
          <button
            onClick={() => setCurrentPage('profile')}
            className="flex items-center gap-2 text-gray-700"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回</span>
          </button>
        </div>
        <MiniTeam />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-safe">
      {/* 个人信息卡片 */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 pt-safe pb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl">
            {userInfo.avatar}
          </div>
          <div className="flex-1 text-white">
            <h2 className="text-lg mb-1">{userInfo.name}</h2>
            <div className="flex items-center gap-2 mb-1">
              <Badge className="bg-yellow-500 text-white text-xs">{userInfo.level}</Badge>
              <span className="text-xs opacity-90">{userInfo.id}</span>
            </div>
            <p className="text-xs opacity-80">{userInfo.phone}</p>
          </div>
          <ChevronRight className="w-5 h-5 text-white opacity-60" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/20 backdrop-blur rounded-lg p-3 text-center">
                <Icon className={`w-4 h-4 ${stat.color} mx-auto mb-1 opacity-80`} />
                <p className="text-xs text-white/80 mb-0.5">{stat.label}</p>
                <p className="text-sm text-white">{stat.value}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 菜单列表 */}
      <div className="px-4 py-3 space-y-3">
        {menuSections.map((section, sectionIndex) => (
          <Card key={sectionIndex}>
            <CardContent className="p-3">
              {section.title && (
                <h3 className="text-xs text-gray-500 mb-2 px-1">{section.title}</h3>
              )}
              <div className="space-y-0.5">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={itemIndex}
                      onClick={() => handleMenuClick(item.action)}
                      className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm text-gray-900">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <Badge
                            className={`text-xs px-1.5 py-0 ${
                              item.badge === '新'
                                ? 'bg-red-500 text-white'
                                : item.badge === '热'
                                ? 'bg-orange-500 text-white'
                                : 'bg-blue-500 text-white'
                            }`}
                          >
                            {item.badge}
                          </Badge>
                        )}
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* 退出登录 */}
        <Button variant="outline" className="w-full h-12 text-red-600 border-red-200">
          <LogOut className="w-4 h-4 mr-2" />
          退出登录
        </Button>
      </div>

      {/* 版本信息 */}
      <div className="text-center py-4 text-xs text-gray-400">
        <p>AI经销商管理系统 v1.0.0</p>
        <p className="mt-1">由多模型AI驱动 · 智能高效</p>
      </div>
    </div>
  );
}
