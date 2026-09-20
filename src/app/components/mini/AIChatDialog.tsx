import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dialog, DialogContent } from '../ui/dialog';
import {
  ArrowLeft,
  Send,
  图片,
  Paperclip,
  Sparkles,
  CheckCircle,
  Clock,
  Share2,
  Link2,
  TrendingUp,
  复制,
  Download,
  MoreHorizontal,
} from 'lucide-react';

interface AIAssistant {
  id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
  description: string;
}

interface AIChatDialogProps {
  assistant: AIAssistant;
  onClose: () => void;
}

export function AIChatDialog({ assistant, onClose }: AIChatDialogProps) {
  const [message, setMessage] = useState('');
  const [accountBound, setAccountBound] = useState(false);

  // 根据不同AI角色生成不同的对话内容
  const getConversation = () => {
    switch (assistant.id) {
      case 'trainer':
        return trainerConversation;
      case 'companion':
        return companionConversation;
      case 'content':
        return contentConversation;
      case 'analyst':
        return analystConversation;
      default:
        return [];
    }
  };

  // 培训院长对话
  const trainerConversation = [
    {
      type: 'ai',
      content: '您好张经理！我是李院长，很高兴为您服务 😊',
      time: '09:00',
    },
    {
      type: 'ai',
      content:
        '根据您的当前等级（金牌渠道）和业绩表现，我为您定制了一套7天成长计划。这个计划将帮助您突破到钻石渠道商级别！',
      time: '09:01',
    },
    {
      type: 'ai',
      component: 'training-plan',
      time: '09:01',
    },
    {
      type: 'user',
      content: '看起来不错！具体怎么开始呢？',
      time: '09:05',
    },
    {
      type: 'ai',
      content:
        '太好了！建议您从第1天的课程开始。我已经为您准备好了视频课程和配套的学习资料。完成后别忘了做小测验哦～',
      time: '09:05',
    },
    {
      type: 'ai',
      component: 'course-card',
      time: '09:06',
    },
  ];

  // 成长陪伴官对话
  const companionConversation = [
    {
      type: 'ai',
      content: '早上好呀！今天又是充满能量的一天 ⚡',
      time: '08:00',
    },
    {
      type: 'ai',
      content: '您已经连续打卡7天了，太棒了！👏 今天我为您准备了3个任务：',
      time: '08:00',
    },
    {
      type: 'ai',
      component: 'daily-tasks',
      time: '08:01',
    },
    {
      type: 'user',
      content: '任务1和2已经完成啦！',
      time: '14:30',
    },
    {
      type: 'ai',
      content: '哇！效率超高！🎉 您今天的表现非常出色。任务3是转发今日的爆款素材，我已经为您生成好了，要看看吗？',
      time: '14:31',
    },
    {
      type: 'ai',
      component: 'share-material',
      time: '14:31',
    },
  ];

  // 内容助手对话
  const contentConversation = [
    {
      type: 'ai',
      content: '嗨！我是您的创意师 🎨',
      time: '10:00',
    },
    {
      type: 'ai',
      content: '基于您最近推广的【深海鱼油】产品，我用AI为您创作了5条不同风格的爆款文案和3张精美海报！',
      time: '10:00',
    },
    {
      type: 'ai',
      component: 'content-materials',
      time: '10:01',
    },
    {
      type: 'user',
      content: '太棒了！能帮我生成朋友圈九宫格吗？',
      time: '10:15',
    },
    {
      type: 'ai',
      content: '当然可以！正在为您生成专业的九宫格海报...',
      time: '10:15',
      loading: true,
    },
    {
      type: 'ai',
      component: 'grid-poster',
      time: '10:16',
    },
  ];

  // 数据分析师对话
  const analystConversation = [
    {
      type: 'ai',
      content: '您好！我是数据官，为您带来本周的数据分析报告 📊',
      time: '16:00',
    },
    {
      type: 'ai',
      component: 'data-report',
      time: '16:01',
    },
    {
      type: 'ai',
      content: '您的转发效果提升了32%！尤其是下午3-5点的转发效果最好。建议您在这个时间段多发布内容哦～',
      time: '16:02',
    },
  ];

  const conversation = getConversation();

  const handleSend = () => {
    if (message.trim()) {
      // 发送消息逻辑
      setMessage('');
    }
  };

  const handleBindAccount = () => {
    setAccountBound(true);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] h-[90vh] p-0 gap-0">
        {/* 顶部栏 */}
        <div className="bg-white border-b px-4 py-3 flex items-center gap-3">
          <button onClick={onClose}>
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div
            className={`w-10 h-10 bg-gradient-to-br ${assistant.color} rounded-full flex items-center justify-center text-xl`}
          >
            {assistant.avatar}
          </div>
          <div className="flex-1">
            <h3 className="text-sm">{assistant.name}</h3>
            <p className="text-xs text-gray-600">{assistant.role}</p>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-xs text-gray-600">在线</span>
          </div>
        </div>

        {/* 对话内容 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {conversation.map((msg, index) => (
            <div key={index}>
              {msg.type === 'ai' ? (
                <div className="flex items-start gap-2">
                  <div
                    className={`w-8 h-8 bg-gradient-to-br ${assistant.color} rounded-full flex items-center justify-center text-sm flex-shrink-0`}
                  >
                    {assistant.avatar}
                  </div>
                  <div className="flex-1">
                    {msg.component ? (
                      <div className="mb-1">
                        {renderComponent(msg.component, accountBound, handleBindAccount)}
                      </div>
                    ) : (
                      <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-[80%]">
                        <p className="text-sm text-gray-900">{msg.content}</p>
                      </div>
                    )}
                    <span className="text-xs text-gray-400 ml-2">{msg.time}</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2 justify-end">
                  <div className="flex-1 flex justify-end">
                    <div className="bg-blue-600 rounded-lg rounded-tr-none p-3 max-w-[80%]">
                      <p className="text-sm text-white">{msg.content}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 输入框 */}
        <div className="bg-white border-t px-4 py-3">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Paperclip className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Image className="w-5 h-5 text-gray-600" />
            </button>
            <Input
              placeholder="输入消息..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1"
            />
            <Button size="sm" onClick={handleSend}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// 渲染不同的组件
function renderComponent(
  component: string,
  accountBound: boolean,
  handleBindAccount: () => void
) {
  switch (component) {
    case 'training-plan':
      return <TrainingPlanCard />;
    case 'course-card':
      return <CourseCard />;
    case 'daily-tasks':
      return <DailyTasksCard />;
    case 'share-material':
      return <ShareMaterialCard accountBound={accountBound} onBind={handleBindAccount} />;
    case 'content-materials':
      return <ContentMaterialsCard />;
    case 'grid-poster':
      return <GridPosterCard />;
    case 'data-report':
      return <DataReportCard />;
    default:
      return null;
  }
}

// 培训计划卡片
function TrainingPlanCard() {
  const plans = [
    { day: 1, title: '产品知识精通', status: 'completed', duration: '2小时' },
    { day: 2, title: '客户沟通技巧', status: 'completed', duration: '1.5小时' },
    { day: 3, title: '社交媒体营销', status: 'current', duration: '2小时' },
    { day: 4, title: '成交话术训练', status: 'pending', duration: '2小时' },
    { day: 5, title: '团队管理基础', status: 'pending', duration: '1.5小时' },
    { day: 6, title: '数据分析应用', status: 'pending', duration: '1小时' },
    { day: 7, title: '综合实战演练', status: 'pending', duration: '3小时' },
  ];

  return (
    <Card>
      <CardContent className="p-3">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-purple-600" />
          <h4 className="text-sm">7天钻石渠道商成长计划</h4>
        </div>
        <div className="space-y-2">
          {plans.map((plan) => (
            <div
              key={plan.day}
              className={`flex items-center gap-3 p-2 rounded-lg ${
                plan.status === 'current'
                  ? 'bg-blue-50 border border-blue-200'
                  : plan.status === 'completed'
                  ? 'bg-green-50'
                  : 'bg-gray-50'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                  plan.status === 'completed'
                    ? 'bg-green-500 text-white'
                    : plan.status === 'current'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {plan.status === 'completed' ? <CheckCircle className="w-4 h-4" /> : plan.day}
              </div>
              <div className="flex-1">
                <p className="text-sm">{plan.title}</p>
                <p className="text-xs text-gray-600">{plan.duration}</p>
              </div>
              {plan.status === 'current' && (
                <Badge className="bg-blue-500 text-white text-xs">进行中</Badge>
              )}
            </div>
          ))}
        </div>
        <Button className="w-full mt-3" size="sm">
          开始今日学习
        </Button>
      </CardContent>
    </Card>
  );
}

// 课程卡片
function CourseCard() {
  return (
    <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
      <CardContent className="p-3">
        <div className="flex gap-3">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200"
            alt="课程"
            className="w-20 h-20 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h4 className="text-sm mb-1">社交媒体营销实战</h4>
            <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
              <Clock className="w-3 h-3" />
              <span>2小时 · 12节课</span>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="flex-1 h-7 text-xs">
                开始学习
              </Button>
              <Button size="sm" variant="outline" className="h-7 text-xs">
                查看大纲
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// 每日任务卡片
function DailyTasksCard() {
  const tasks = [
    { id: 1, title: '完成今日培训课程', completed: true, points: 50 },
    { id: 2, title: '添加5位潜在客户', completed: true, points: 30 },
    { id: 3, title: '转发今日爆款素材', completed: false, points: 20 },
  ];

  return (
    <Card>
      <CardContent className="p-3">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm flex items-center gap-2">
            📋 今日任务
          </h4>
          <Badge className="bg-orange-100 text-orange-700 text-xs">2/3已完成</Badge>
        </div>
        <div className="space-y-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-2 rounded-lg ${
                task.completed ? 'bg-green-50' : 'bg-gray-50'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  task.completed ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                {task.completed && <CheckCircle className="w-4 h-4 text-white" />}
              </div>
              <div className="flex-1">
                <p className={`text-sm ${task.completed ? 'line-through text-gray-500' : ''}`}>
                  {task.title}
                </p>
              </div>
              <Badge variant="outline" className="text-xs">
                +{task.points}积分
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// 分享素材卡片
function ShareMaterialCard({
  accountBound,
  onBind,
}: {
  accountBound: boolean;
  onBind: () => void;
}) {
  const [shared, setShared] = useState(false);

  return (
    <Card>
      <CardContent className="p-3">
        <div className="mb-3">
          <img
            src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400"
            alt="素材"
            className="w-full h-40 object-cover rounded-lg"
          />
        </div>
        <div className="mb-3">
          <h4 className="text-sm mb-2">🔥 今日爆款素材</h4>
          <p className="text-xs text-gray-600 mb-2">
            "深海鱼油限时特惠！原价¥399，今日仅需¥299！健康好礼，送给最爱的人❤️"
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span>预计转化率 68% · 参考销量 3240件</span>
          </div>
        </div>

        {!accountBound ? (
          <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200 mb-3">
            <p className="text-xs text-yellow-800 mb-2">
              💡 绑定社交账号后，可一键转发并自动追踪数据
            </p>
            <Button size="sm" onClick={onBind} className="w-full h-7 text-xs">
              <Link2 className="w-3 h-3 mr-1" />
              绑定账号
            </Button>
          </div>
        ) : !shared ? (
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1 h-8 text-xs"
              onClick={() => setShared(true)}
            >
              <Share2 className="w-3 h-3 mr-1" />
              一键转发
            </Button>
            <Button size="sm" variant="outline" className="h-8 text-xs">
              <Copy className="w-3 h-3 mr-1" />
              复制
            </Button>
            <Button size="sm" variant="outline" className="h-8 text-xs">
              <Download className="w-3 h-3 mr-1" />
              下载
            </Button>
          </div>
        ) : (
          <div className="p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-800">已成功转发！</span>
            </div>
            <p className="text-xs text-green-700 mb-2">
              正在追踪数据中... 预计1小时后可查看效果
            </p>
            <Button size="sm" variant="outline" className="w-full h-7 text-xs">
              查看实时数据
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// 内容素材卡片
function ContentMaterialsCard() {
  const materials = [
    { type: '文案', title: '情感共鸣版', style: '温馨', engagement: '高' },
    { type: '文案', title: '专业科普版', style: '理性', engagement: '中' },
    { type: '海报', title: '促销活动版', style: '活泼', engagement: '高' },
  ];

  return (
    <Card>
      <CardContent className="p-3">
        <h4 className="text-sm mb-3 flex items-center gap-2">
          🎨 AI生成素材包
        </h4>
        <div className="space-y-2 mb-3">
          {materials.map((material, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {material.type}
                </Badge>
                <span className="text-sm">{material.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600">{material.style}</span>
                <Badge
                  className={`text-xs ${
                    material.engagement === '高' ? 'bg-green-500' : 'bg-yellow-500'
                  } text-white`}
                >
                  {material.engagement}互动
                </Badge>
              </div>
            </div>
          ))}
        </div>
        <Button size="sm" className="w-full h-8 text-xs">
          查看全部素材（5条文案 · 3张海报）
        </Button>
      </CardContent>
    </Card>
  );
}

// 九宫格海报卡片
function GridPosterCard() {
  return (
    <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
      <CardContent className="p-3">
        <h4 className="text-sm mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-600" />
          九宫格海报已生成
        </h4>
        <div className="grid grid-cols-3 gap-1 mb-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded"
            />
          ))}
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="flex-1 h-7 text-xs">
            <Download className="w-3 h-3 mr-1" />
            下载全部
          </Button>
          <Button size="sm" variant="outline" className="flex-1 h-7 text-xs">
            <Share2 className="w-3 h-3 mr-1" />
            分享
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// 数据报告卡片
function DataReportCard() {
  return (
    <Card>
      <CardContent className="p-3">
        <h4 className="text-sm mb-3 flex items-center gap-2">
          📊 本周数据报告
        </h4>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1 text-xs">
              <span className="text-gray-600">转发次数</span>
              <span className="text-blue-600">28次 ↑32%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1 text-xs">
              <span className="text-gray-600">总互动量</span>
              <span className="text-green-600">1,245 ↑28%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '82%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1 text-xs">
              <span className="text-gray-600">新增粉丝</span>
              <span className="text-purple-600">156人 ↑45%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '90%' }} />
            </div>
          </div>
        </div>
        <div className="mt-3 p-2 bg-green-50 rounded text-center">
          <p className="text-xs text-green-800">
            🎉 您的数据表现优秀，在团队中排名第3！
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
