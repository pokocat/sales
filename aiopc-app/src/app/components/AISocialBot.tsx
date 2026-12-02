import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  Bot, 
  MessageSquare, 
  Users, 
  Send,
  Settings,
  Play,
  Pause,
  BarChart3,
  Sparkles
} from 'lucide-react';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function AISocialBot() {
  const [botEnabled, setBotEnabled] = useState(true);

  const socialGroups = [
    { id: 1, name: '华东渠道商交流群', platform: '微信', members: 156, status: 'active' },
    { id: 2, name: '产品推广群A', platform: '微信', members: 248, status: 'active' },
    { id: 3, name: 'VIP客户群', platform: '微信', members: 89, status: 'paused' },
    { id: 4, name: '新品体验官', platform: '微信', members: 342, status: 'active' },
  ];

  const botActivities = [
    {
      time: '14:30',
      group: '华东渠道商交流群',
      type: 'answer',
      content: '客户询问：笔记本续航多久？',
      response: 'AI回复：在正常办公使用情况下，续航时间可达18小时...',
    },
    {
      time: '14:15',
      group: '产品推广群A',
      type: 'recommend',
      content: 'AI主动推荐',
      response: '根据您之前关注的产品，为您推荐这款高端笔记本...',
    },
    {
      time: '13:45',
      group: 'VIP客户群',
      type: 'answer',
      content: '客户询问：有什么优惠活动？',
      response: 'AI回复：目前正在进行双11优惠活动，全场5折起...',
    },
  ];

  const statistics = [
    { label: '今日互动次数', value: '156', trend: '+12%' },
    { label: '问题解答率', value: '94%', trend: '+5%' },
    { label: '转化咨询', value: '23', trend: '+18%' },
    { label: '客户满意度', value: '4.8', trend: '+0.2' },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-blue-900 mb-1">AI社群种草机器人</h3>
                <p className="text-sm text-blue-700 mb-3">
                  基于产品知识库，智能回答客户问题，主动推荐产品，提升转化率
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-700">运行中</span>
                  </div>
                  <span className="text-gray-600">已服务 4 个社群</span>
                  <span className="text-gray-600">今日互动 156 次</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">总开关</span>
              <Switch checked={botEnabled} onCheckedChange={setBotEnabled} />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {statistics.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">{stat.label}</p>
              <h3 className="mt-2">{stat.value}</h3>
              <p className="text-sm text-green-600 mt-1">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="groups">
        <TabsList>
          <TabsTrigger value="groups">管理社群</TabsTrigger>
          <TabsTrigger value="config">机器人配置</TabsTrigger>
          <TabsTrigger value="activities">实时动态</TabsTrigger>
          <TabsTrigger value="analytics">数据分析</TabsTrigger>
        </TabsList>

        <TabsContent value="groups" className="space-y-4 mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>已接入社群</CardTitle>
              <Button>
                <Users className="w-4 h-4 mr-2" />
                添加社群
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {socialGroups.map((group) => (
                  <div
                    key={group.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="mb-1">{group.name}</h4>
                        <p className="text-sm text-gray-600">
                          {group.platform} · {group.members} 人
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          group.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {group.status === 'active' ? '运行中' : '已暂停'}
                      </span>
                      <Button size="sm" variant="outline">
                        {group.status === 'active' ? (
                          <>
                            <Pause className="w-3 h-3 mr-1" />
                            暂停
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 mr-1" />
                            启动
                          </>
                        )}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="w-3 h-3 mr-1" />
                        配置
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="config" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>基础配置</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>机器人名称</Label>
                  <Input className="mt-2" placeholder="AI小助手" defaultValue="AI小助手" />
                </div>

                <div>
                  <Label>回复风格</Label>
                  <Select defaultValue="friendly">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">专业严谨</SelectItem>
                      <SelectItem value="friendly">亲切友好</SelectItem>
                      <SelectItem value="enthusiastic">热情洋溢</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>知识库选择</Label>
                  <Select defaultValue="all">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部知识库</SelectItem>
                      <SelectItem value="laptop">笔记本电脑</SelectItem>
                      <SelectItem value="earphone">蓝牙耳机</SelectItem>
                      <SelectItem value="watch">智能手表</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>自动回复</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>主动推荐产品</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>@提及时响应</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>关键词触发</Label>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>高级设置</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>响应速度</Label>
                  <Select defaultValue="normal">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instant">立即响应</SelectItem>
                      <SelectItem value="normal">正常（3-5秒）</SelectItem>
                      <SelectItem value="slow">延迟（10秒+）</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600 mt-1">
                    建议设置延迟，更像真人回复
                  </p>
                </div>

                <div>
                  <Label>每日活跃时段</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Input type="time" defaultValue="09:00" />
                    <Input type="time" defaultValue="22:00" />
                  </div>
                </div>

                <div>
                  <Label>每日最大互动次数</Label>
                  <Input className="mt-2" type="number" defaultValue="500" />
                </div>

                <div>
                  <Label>触发关键词（用逗号分隔）</Label>
                  <Textarea
                    className="mt-2"
                    rows={3}
                    placeholder="例如：咨询,购买,价格,优惠,参数,续航"
                    defaultValue="咨询,购买,价格,优惠,参数,续航"
                  />
                </div>

                <div>
                  <Label>不回复的关键词（黑名单）</Label>
                  <Textarea
                    className="mt-2"
                    rows={2}
                    placeholder="例如：广告,加好友,投票"
                  />
                </div>

                <Button className="w-full">
                  <Sparkles className="w-4 h-4 mr-2" />
                  保存配置
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="activities" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>实时互动动态</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {botActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-gray-900">{activity.group}</span>
                      </div>
                      <span className="text-xs text-gray-600">{activity.time}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm text-gray-700 bg-white p-2 rounded">
                        {activity.content}
                      </div>
                      <div className="text-sm text-blue-700 bg-blue-50 p-2 rounded">
                        {activity.response}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>数据分析</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="text-blue-900 mb-2">互动效果</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">总互动次数：</span>
                        <span>1,245</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">问答回复：</span>
                        <span>892</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">主动推荐：</span>
                        <span>353</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="text-green-900 mb-2">转化效果</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">咨询转化：</span>
                        <span>156</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">成交转化：</span>
                        <span>23</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">转化率：</span>
                        <span className="text-green-600">14.7%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="text-purple-900 mb-2">热门话题</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-purple-200 h-2 rounded" />
                        <span>续航时间</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-12 bg-purple-200 h-2 rounded" />
                        <span>价格优惠</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-10 bg-purple-200 h-2 rounded" />
                        <span>参数配置</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="mb-3">高频问题 TOP 5</h4>
                  <div className="space-y-2">
                    {[
                      { q: '笔记本续航多久？', count: 45 },
                      { q: '有什么优惠活动？', count: 38 },
                      { q: '支持分期付款吗？', count: 32 },
                      { q: '保修期多长？', count: 28 },
                      { q: '什么时候发货？', count: 25 },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-2 bg-white rounded"
                      >
                        <span className="text-sm">
                          {index + 1}. {item.q}
                        </span>
                        <span className="text-xs text-gray-600">{item.count} 次</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
