import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Users,
  Search,
  TrendingUp,
  Award,
  Target,
  UserPlus,
  Phone,
  MessageCircle,
  BarChart3,
  Crown,
  Star,
  Zap,
  Brain,
  Gift,
  ChevronRight,
  Share2,
} from 'lucide-react';

export function MiniTeam() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // 团队整体数据
  const teamStats = {
    totalMembers: 23,
    activeMembers: 18,
    newThisMonth: 5,
    totalSales: '¥156,800',
    teamCommission: '¥45,680',
    avgPerformance: '¥6,817',
    growthRate: '+28.5%',
  };

  // 层级数据
  const hierarchyData = [
    { level: 1, name: '直属渠道商', count: 8, sales: '¥89,600', commission: '¥26,880' },
    { level: 2, name: '二级渠道', count: 12, sales: '¥52,400', commission: '¥13,100' },
    { level: 3, name: '三级渠道', count: 3, sales: '¥14,800', commission: '¥5,700' },
  ];

  // 团队成员数据
  const teamMembers = [
    {
      id: 1,
      name: '王芳',
      avatar: '👩',
      level: '金牌渠道',
      tier: 1,
      members: 5,
      sales: '¥28,900',
      commission: '¥8,670',
      growth: '+35%',
      status: 'active',
      isTop: true,
      joinDate: '2023-06',
    },
    {
      id: 2,
      name: '李明',
      avatar: '👨',
      level: '银牌渠道',
      tier: 1,
      members: 3,
      sales: '¥18,600',
      commission: '¥5,580',
      growth: '+22%',
      status: 'active',
      isTop: true,
      joinDate: '2023-08',
    },
    {
      id: 3,
      name: '刘洋',
      avatar: '👨',
      level: '铜牌渠道',
      tier: 1,
      members: 2,
      sales: '¥12,300',
      commission: '¥3,690',
      growth: '+18%',
      status: 'active',
      isTop: false,
      joinDate: '2023-10',
    },
    {
      id: 4,
      name: '陈静',
      avatar: '👩',
      level: '普通渠道',
      tier: 2,
      members: 1,
      sales: '¥8,500',
      commission: '¥2,550',
      growth: '+12%',
      status: 'active',
      isTop: false,
      joinDate: '2023-12',
    },
    {
      id: 5,
      name: '赵强',
      avatar: '👨',
      level: '新手渠道商',
      tier: 1,
      members: 0,
      sales: '¥3,200',
      commission: '¥960',
      growth: 'NEW',
      status: 'new',
      isTop: false,
      joinDate: '2024-01',
    },
  ];

  // AI团队分析
  const aiInsights = [
    {
      type: 'star',
      title: '明星渠道商识别',
      content: '王芳本月业绩突出，建议重点培养并分享成功经验',
      action: '查看详情',
    },
    {
      type: 'warning',
      title: '潜力渠道商提醒',
      content: '刘洋最近活跃度下降，建议主动沟通了解情况',
      action: '立即联系',
    },
    {
      type: 'growth',
      title: '团队增长建议',
      content: '当前团队规模适合拓展，建议本月新增3-5名渠道商',
      action: '招募成员',
    },
  ];

  const getLevelColor = (level: string) => {
    if (level.includes('金牌')) return 'bg-yellow-500 text-white';
    if (level.includes('银牌')) return 'bg-gray-400 text-white';
    if (level.includes('铜牌')) return 'bg-orange-600 text-white';
    return 'bg-blue-500 text-white';
  };

  const filteredMembers = teamMembers.filter((member) =>
    member.name.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* 顶部栏 */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 pt-safe pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="text-white">
            <h2 className="text-lg mb-1">我的团队</h2>
            <p className="text-xs opacity-90">团队规模 {teamStats.totalMembers}人</p>
          </div>
          <Button size="sm" variant="secondary">
            <UserPlus className="w-4 h-4 mr-1" />
            招募
          </Button>
        </div>

        {/* 核心数据 */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/20 backdrop-blur rounded-lg p-3 text-center">
            <Users className="w-4 h-4 text-white mx-auto mb-1 opacity-80" />
            <p className="text-xs text-white/80 mb-0.5">活跃成员</p>
            <p className="text-sm text-white">{teamStats.activeMembers}人</p>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-lg p-3 text-center">
            <TrendingUp className="w-4 h-4 text-white mx-auto mb-1 opacity-80" />
            <p className="text-xs text-white/80 mb-0.5">团队销售</p>
            <p className="text-sm text-white">{teamStats.totalSales}</p>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-lg p-3 text-center">
            <Gift className="w-4 h-4 text-white mx-auto mb-1 opacity-80" />
            <p className="text-xs text-white/80 mb-0.5">团队佣金</p>
            <p className="text-sm text-white">{teamStats.teamCommission}</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4 py-4">
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="members">成员</TabsTrigger>
          <TabsTrigger value="analysis">分析</TabsTrigger>
        </TabsList>

        {/* 概览Tab */}
        <TabsContent value="overview" className="space-y-3">
          {/* 层级结构 */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-600" />
                团队层级结构
              </h3>
              <div className="space-y-2">
                {hierarchyData.map((level, index) => (
                  <div
                    key={index}
                    className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">
                          L{level.level}
                        </div>
                        <div>
                          <p className="text-sm">{level.name}</p>
                          <p className="text-xs text-gray-600">{level.count}人</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-white rounded">
                        <p className="text-gray-600 mb-0.5">销售额</p>
                        <p className="text-green-600">{level.sales}</p>
                      </div>
                      <div className="p-2 bg-white rounded">
                        <p className="text-gray-600 mb-0.5">佣金</p>
                        <p className="text-purple-600">{level.commission}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 本月新增 */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-600" />
                  本月新增
                </h3>
                <Badge className="bg-green-500 text-white">
                  +{teamStats.newThisMonth}人
                </Badge>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-900 mb-1">团队增长 {teamStats.growthRate}</p>
                <p className="text-xs text-green-700">
                  环比上月增长明显，建议保持当前招募节奏
                </p>
              </div>
            </CardContent>
          </Card>

          {/* AI智能分析 */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-600" />
                AI团队分析
              </h3>
              <div className="space-y-2">
                {aiInsights.map((insight, index) => (
                  <div
                    key={index}
                    className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="text-sm mb-1 flex items-center gap-1">
                          {insight.type === 'star' && '⭐'}
                          {insight.type === 'warning' && '⚠️'}
                          {insight.type === 'growth' && '📈'}
                          {insight.title}
                        </h4>
                        <p className="text-xs text-gray-700">{insight.content}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full h-7 text-xs">
                      {insight.action}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 成员Tab */}
        <TabsContent value="members" className="space-y-3">
          {/* 搜索 */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="搜索成员姓名..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-9 text-sm"
            />
          </div>

          {/* 排行榜 */}
          <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
            <CardContent className="p-4">
              <h3 className="text-sm mb-3 flex items-center gap-2">
                <Crown className="w-4 h-4 text-yellow-600" />
                本月业绩排行
              </h3>
              <div className="space-y-2">
                {filteredMembers
                  .filter((m) => m.isTop)
                  .map((member, index) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 p-2 bg-white rounded-lg"
                    >
                      <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-xs">
                        {index + 1}
                      </div>
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-lg">
                        {member.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{member.name}</p>
                        <p className="text-xs text-gray-600">{member.sales}</p>
                      </div>
                      <Star className="w-4 h-4 text-yellow-500" />
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* 成员列表 */}
          <div className="space-y-2">
            {filteredMembers.map((member) => (
              <Card key={member.id}>
                <CardContent className="p-3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-2xl relative">
                      {member.avatar}
                      {member.status === 'new' && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                          N
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm">{member.name}</h4>
                        <Badge className={`text-xs ${getLevelColor(member.level)}`}>
                          {member.level}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          L{member.tier}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <span>下级{member.members}人</span>
                        <span>•</span>
                        <span>加入{member.joinDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                    <div className="p-2 bg-blue-50 rounded text-center">
                      <p className="text-gray-600 mb-0.5">销售额</p>
                      <p className="text-blue-600">{member.sales}</p>
                    </div>
                    <div className="p-2 bg-green-50 rounded text-center">
                      <p className="text-gray-600 mb-0.5">佣金</p>
                      <p className="text-green-600">{member.commission}</p>
                    </div>
                    <div className="p-2 bg-purple-50 rounded text-center">
                      <p className="text-gray-600 mb-0.5">增长</p>
                      <p
                        className={
                          member.growth === 'NEW' ? 'text-orange-600' : 'text-purple-600'
                        }
                      >
                        {member.growth}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 h-7 text-xs">
                      <Phone className="w-3 h-3 mr-1" />
                      电话
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 h-7 text-xs">
                      <MessageCircle className="w-3 h-3 mr-1" />
                      消息
                    </Button>
                    <Button size="sm" className="flex-1 h-7 text-xs">
                      <BarChart3 className="w-3 h-3 mr-1" />
                      详情
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 分析Tab */}
        <TabsContent value="analysis" className="space-y-3">
          {/* 团队数据分析 */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm mb-3 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                团队数据分析
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2 text-xs">
                    <span className="text-gray-600">人均业绩</span>
                    <span className="text-blue-600">{teamStats.avgPerformance}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: '75%' }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2 text-xs">
                    <span className="text-gray-600">活跃度</span>
                    <span className="text-green-600">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: '78%' }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2 text-xs">
                    <span className="text-gray-600">复购率</span>
                    <span className="text-purple-600">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: '65%' }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 团队成长趋势 */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                团队成长趋势
              </h3>
              <div className="h-32 bg-gradient-to-t from-green-50 to-transparent rounded-lg flex items-end justify-around p-2">
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-green-400 rounded-t" style={{ height: '40%' }} />
                  <span className="text-xs text-gray-600 mt-1">1月</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-green-500 rounded-t" style={{ height: '60%' }} />
                  <span className="text-xs text-gray-600 mt-1">2月</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-green-600 rounded-t" style={{ height: '80%' }} />
                  <span className="text-xs text-gray-600 mt-1">3月</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 bg-green-700 rounded-t" style={{ height: '95%' }} />
                  <span className="text-xs text-gray-600 mt-1">本月</span>
                </div>
              </div>
              <div className="mt-3 p-2 bg-green-50 rounded text-center">
                <p className="text-xs text-green-800">
                  团队持续增长中，本月增速{teamStats.growthRate}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 培养建议 */}
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-4">
              <h3 className="text-sm mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-600" />
                AI培养建议
              </h3>
              <div className="space-y-2">
                <div className="p-3 bg-white rounded-lg">
                  <h4 className="text-sm mb-1">📚 新人培训</h4>
                  <p className="text-xs text-gray-700 mb-2">
                    赵强等5名新渠道商需要系统培训，建议安排产品和销售技巧培训
                  </p>
                  <Button size="sm" variant="outline" className="w-full h-7 text-xs">
                    安排培训
                  </Button>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <h4 className="text-sm mb-1">🎯 目标激励</h4>
                  <p className="text-xs text-gray-700 mb-2">
                    李明距离金牌渠道仅差¥10,400，建议设置冲刺奖励
                  </p>
                  <Button size="sm" variant="outline" className="w-full h-7 text-xs">
                    设置奖励
                  </Button>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <h4 className="text-sm mb-1">💡 经验分享</h4>
                  <p className="text-xs text-gray-700 mb-2">
                    王芳的成功经验值得团队学习，建议组织分享会
                  </p>
                  <Button size="sm" variant="outline" className="w-full h-7 text-xs">
                    组织分享
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 悬浮招募按钮 */}
      <button className="fixed right-4 bottom-20 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg flex items-center justify-center text-white z-40">
        <UserPlus className="w-6 h-6" />
      </button>
    </div>
  );
}
