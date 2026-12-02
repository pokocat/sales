import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { AIChatDialog } from './AIChatDialog';
import {
  MessageCircle,
  Sparkles,
  GraduationCap,
  Target,
  TrendingUp,
  Users,
  Gift,
  Bell,
  ChevronRight,
  Zap,
  BookOpen,
  Trophy,
  CheckCircle,
} from 'lucide-react';

export function MiniHome() {
  const [selectedAI, setSelectedAI] = useState<string | null>(null);

  // AI助手角色列表
  const aiAssistants = [
    {
      id: 'trainer',
      name: '李院长',
      role: '培训学院院长',
      avatar: '👨‍🏫',
      status: 'online',
      lastMessage: '您好！我为您准备了本周的成长计划，点击查看吧~',
      time: '2分钟前',
      unread: 2,
      badge: '新计划',
      color: 'from-blue-500 to-cyan-500',
      description: '专业培训指导 · 成长规划',
    },
    {
      id: 'companion',
      name: '小美',
      role: '成长陪伴官',
      avatar: '👩‍💼',
      status: 'online',
      lastMessage: '今天的3个任务您已完成2个，继续加油！还差最后一个哦💪',
      time: '10分钟前',
      unread: 1,
      badge: '每日任务',
      color: 'from-pink-500 to-rose-500',
      description: '每日陪伴 · 任务引导',
    },
    {
      id: 'content',
      name: '创意师',
      role: 'AI内容助手',
      avatar: '🎨',
      status: 'online',
      lastMessage: '已为您生成5条爆款文案和3张海报，快来查看吧！',
      time: '30分钟前',
      unread: 0,
      badge: '素材就绪',
      color: 'from-purple-500 to-indigo-500',
      description: '智能创作 · 素材生成',
    },
    {
      id: 'analyst',
      name: '数据官',
      role: 'AI数据分析师',
      avatar: '📊',
      status: 'online',
      lastMessage: '您的转发数据已更新，本周表现优秀，排名上升3位！',
      time: '1小时前',
      unread: 0,
      badge: null,
      color: 'from-green-500 to-emerald-500',
      description: '数据洞察 · 效果分析',
    },
    {
      id: 'mentor',
      name: '王导师',
      role: '销售导师',
      avatar: '👔',
      status: 'online',
      lastMessage: '根据您的客户画像，我推荐了3个高转化话术模板',
      time: '2小时前',
      unread: 0,
      badge: null,
      color: 'from-orange-500 to-amber-500',
      description: '销售技巧 · 话术指导',
    },
  ];

  // 今日数据概览
  const todayStats = {
    tasksCompleted: 2,
    tasksTotal: 3,
    postsShared: 5,
    engagement: 128,
    newFollowers: 12,
  };

  // 快速成就
  const achievements = [
    { icon: '🏆', label: '连续打卡7天', color: 'bg-yellow-100 text-yellow-700' },
    { icon: '⭐', label: '本周任务王', color: 'bg-blue-100 text-blue-700' },
    { icon: '🔥', label: '转发达人', color: 'bg-red-100 text-red-700' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部栏 */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 pt-safe pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="text-white">
            <p className="text-sm opacity-90">早上好 👋</p>
            <h2 className="text-lg mt-1">张经理</h2>
          </div>
          <button className="relative text-white">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* 今日进度 */}
        <Card className="bg-white/95 backdrop-blur">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-600" />
                今日成长进度
              </h3>
              <span className="text-xs text-blue-600">
                {todayStats.tasksCompleted}/{todayStats.tasksTotal}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                style={{
                  width: `${(todayStats.tasksCompleted / todayStats.tasksTotal) * 100}%`,
                }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 bg-blue-50 rounded">
                <p className="text-blue-600 mb-0.5">{todayStats.postsShared}</p>
                <p className="text-gray-600">转发内容</p>
              </div>
              <div className="p-2 bg-purple-50 rounded">
                <p className="text-purple-600 mb-0.5">{todayStats.engagement}</p>
                <p className="text-gray-600">互动量</p>
              </div>
              <div className="p-2 bg-pink-50 rounded">
                <p className="text-pink-600 mb-0.5">+{todayStats.newFollowers}</p>
                <p className="text-gray-600">新增粉丝</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 成就徽章 */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm">🎖️ 我的成就</h3>
          <button className="text-xs text-blue-600">查看全部</button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`flex-shrink-0 px-3 py-2 rounded-lg ${achievement.color} flex items-center gap-2`}
            >
              <span className="text-base">{achievement.icon}</span>
              <span className="text-xs whitespace-nowrap">{achievement.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI助手对话列表 */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            AI智能助手团队
          </h3>
          <Badge className="bg-purple-100 text-purple-700 text-xs">5位助手在线</Badge>
        </div>

        <div className="space-y-2">
          {aiAssistants.map((assistant) => (
            <Card
              key={assistant.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedAI(assistant.id)}
            >
              <CardContent className="p-3">
                <div className="flex items-start gap-3">
                  {/* 头像 */}
                  <div className="relative">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${assistant.color} rounded-full flex items-center justify-center text-2xl`}
                    >
                      {assistant.avatar}
                    </div>
                    {assistant.status === 'online' && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                    )}
                    {assistant.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                        {assistant.unread}
                      </div>
                    )}
                  </div>

                  {/* 内容 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm">{assistant.name}</h4>
                        <Badge
                          variant="outline"
                          className="text-xs px-1.5 py-0 bg-gradient-to-r from-blue-50 to-purple-50"
                        >
                          {assistant.role}
                        </Badge>
                      </div>
                      <span className="text-xs text-gray-400">{assistant.time}</span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{assistant.description}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-900 line-clamp-1 flex-1">
                        {assistant.lastMessage}
                      </p>
                      {assistant.badge && (
                        <Badge className="ml-2 bg-orange-500 text-white text-xs flex-shrink-0">
                          {assistant.badge}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* 箭头 */}
                  <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* 快速入口 */}
      <div className="px-4 pb-4">
        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
          <CardContent className="p-4">
            <h3 className="text-sm mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-600" />
              快速功能
            </h3>
            <div className="grid grid-cols-4 gap-3">
              <button className="flex flex-col items-center">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-1 shadow-sm">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-xs text-gray-700">培训课程</span>
              </button>
              <button className="flex flex-col items-center">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-1 shadow-sm">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                </div>
                <span className="text-xs text-gray-700">任务中心</span>
              </button>
              <button className="flex flex-col items-center">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-1 shadow-sm">
                  <Gift className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-xs text-gray-700">素材库</span>
              </button>
              <button className="flex flex-col items-center">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-1 shadow-sm">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-xs text-gray-700">数据报告</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI对话弹窗 */}
      {selectedAI && (
        <AIChatDialog
          assistant={aiAssistants.find((a) => a.id === selectedAI)!}
          onClose={() => setSelectedAI(null)}
        />
      )}
    </div>
  );
}
