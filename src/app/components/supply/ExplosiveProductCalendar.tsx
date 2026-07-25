import { useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MessageSquare,
  Video,
  Users,
  Book,
  Music2,
  LayoutGrid,
  TrendingUp,
  CheckCircle,
  Clock,
  Target,
  ArrowLeft,
  Package,
  DollarSign,
} from 'lucide-react';

type PlatformType = 'all' | 'moments' | 'xiaohongshu' | 'douyin' | 'shipinhao' | 'community';
type CampaignDuration = 3 | 7 | 15 | 30 | 90 | 180;

interface CalendarTask {
  id: string;
  date: string;
  platform: PlatformType;
  type: 'post' | 'video' | 'live' | 'community';
  title: string;
  description: string;
  status: 'completed' | 'pending' | 'scheduled';
  materials: string[];
}

interface Campaign {
  productName: string;
  duration: CampaignDuration;
  startDate: string;
  endDate: string;
  totalTasks: number;
  completedTasks: number;
}

interface ProductInfo {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  image: string;
}

interface ExplosiveProductCalendarProps {
  product?: ProductInfo;
  onBack?: () => void;
}

export function ExplosiveProductCalendar({ product, onBack }: ExplosiveProductCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 1)); // 2025年11月
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformType>('all');
  const [selectedDuration, setSelectedDuration] = useState<CampaignDuration>(30);
  const [showCampaignSetup, setShowCampaignSetup] = useState(false);

  const platforms = [
    { id: 'all' as PlatformType, name: '全部平台', icon: LayoutGrid, color: 'gray' },
    { id: 'moments' as PlatformType, name: '朋友圈', icon: MessageSquare, color: 'green' },
    { id: 'xiaohongshu' as PlatformType, name: '小红书', icon: Book, color: 'red' },
    { id: 'douyin' as PlatformType, name: '抖音', icon: Music2, color: 'black' },
    { id: 'shipinhao' as PlatformType, name: '视频号', icon: Video, color: 'blue' },
    { id: 'community' as PlatformType, name: '社群', icon: Users, color: 'purple' },
  ];

  const durations: { value: CampaignDuration; label: string }[] = [
    { value: 3, label: '3天冲刺' },
    { value: 7, label: '7天快闪' },
    { value: 15, label: '15天预热' },
    { value: 30, label: '30天标准' },
    { value: 90, label: '3个月长期' },
    { value: 180, label: '6个月持续' },
  ];

  // 模拟营销日历任务
  const tasks: CalendarTask[] = [
    {
      id: '1',
      date: '2025-11-01',
      platform: 'xiaohongshu',
      type: 'post',
      title: '产品测评种草文',
      description: '发布真实使用体验，重点突出产品功效',
      status: 'completed',
      materials: ['种草文案', '产品图片×9'],
    },
    {
      id: '2',
      date: '2025-11-01',
      platform: 'moments',
      type: 'post',
      title: '朋友圈预热',
      description: '简约型文案，制造悬念',
      status: 'completed',
      materials: ['文案×3', '配图×9'],
    },
    {
      id: '3',
      date: '2025-11-03',
      platform: 'douyin',
      type: 'video',
      title: '产品开箱短视频',
      description: '15秒快速展示产品亮点',
      status: 'completed',
      materials: ['视频脚本', '拍摄素材'],
    },
    {
      id: '4',
      date: '2025-11-05',
      platform: 'community',
      type: 'community',
      title: '社群互动话题',
      description: '发起使用心得讨论，收集用户反馈',
      status: 'completed',
      materials: ['话题文案', '互动图片'],
    },
    {
      id: '5',
      date: '2025-11-07',
      platform: 'xiaohongshu',
      type: 'post',
      title: '使用对比图文',
      description: '展示使用前后对比效果',
      status: 'pending',
      materials: ['对比图×6', '文案'],
    },
    {
      id: '6',
      date: '2025-11-10',
      platform: 'douyin',
      type: 'live',
      title: '直播带货',
      description: '晚上8点直播，重点讲解产品功效',
      status: 'scheduled',
      materials: ['直播脚本', '优惠券'],
    },
    {
      id: '7',
      date: '2025-11-12',
      platform: 'shipinhao',
      type: 'video',
      title: '专家背书视频',
      description: '邀请专家讲解产品成分和原理',
      status: 'scheduled',
      materials: ['视频脚本', '专家访谈'],
    },
    {
      id: '8',
      date: '2025-11-15',
      platform: 'moments',
      type: 'post',
      title: '促销活动预告',
      description: '发布限时优惠信息',
      status: 'scheduled',
      materials: ['促销海报', '文案'],
    },
    {
      id: '9',
      date: '2025-11-18',
      platform: 'xiaohongshu',
      type: 'post',
      title: '用户晒单笔记',
      description: '转发用户真实评价',
      status: 'scheduled',
      materials: ['用户评价', '晒单图'],
    },
    {
      id: '10',
      date: '2025-11-20',
      platform: 'community',
      type: 'community',
      title: '限时拼团活动',
      description: '社群内发起拼团，老带新优惠',
      status: 'scheduled',
      materials: ['拼团规则', '分享海报'],
    },
    {
      id: '11',
      date: '2025-11-22',
      platform: 'douyin',
      type: 'video',
      title: '爆款剪辑版',
      description: '精剪高点击率版本',
      status: 'scheduled',
      materials: ['剪辑视频', '热门音乐'],
    },
    {
      id: '12',
      date: '2025-11-25',
      platform: 'shipinhao',
      type: 'video',
      title: '用户案例视频',
      description: '真实用户使用心得视频',
      status: 'scheduled',
      materials: ['用户视频', '字幕'],
    },
  ];

  const campaign: Campaign = {
    productName: product?.name || 'NMN抗衰老胶囊 9000mg',
    duration: 30,
    startDate: '2025-11-01',
    endDate: '2025-11-30',
    totalTasks: tasks.length,
    completedTasks: tasks.filter((t) => t.status === 'completed').length,
  };

  // 获取当月天数
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  // 获取月份第一天是星期几
  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  // 生成日历网格
  const generateCalendarGrid = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const grid = [];

    // 空白天数
    for (let i = 0; i < firstDay; i++) {
      grid.push(null);
    }

    // 实际天数
    for (let i = 1; i <= daysInMonth; i++) {
      grid.push(i);
    }

    return grid;
  };

  // 获取指定日期的任务
  const getTasksForDate = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const date = String(day).padStart(2, '0');
    const dateStr = `${year}-${month}-${date}`;

    return tasks.filter((task) => {
      if (task.date !== dateStr) return false;
      if (selectedPlatform !== 'all' && task.platform !== selectedPlatform) return false;
      return true;
    });
  };

  // 切换月份
  const changeMonth = (delta: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + delta, 1));
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'post':
        return MessageSquare;
      case 'video':
        return Video;
      case 'live':
        return TrendingUp;
      case 'community':
        return Users;
      default:
        return MessageSquare;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'pending':
        return 'bg-orange-500';
      case 'scheduled':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* 返回按钮和产品信息 */}
      {product && (
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回选品中心</span>
          </button>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-4">
              {/* 产品图标 */}
              <div
                className={`w-20 h-20 bg-gradient-to-br ${product.image} rounded-xl flex items-center justify-center flex-shrink-0`}
              >
                <Package className="w-10 h-10 text-white opacity-50" />
              </div>

              {/* 产品基本信息 */}
              <div className="flex-1">
                <h2 className="text-xl font-semibold mb-1">{product.name}</h2>
                <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-gray-600">售价:</span>
                    <span className="font-semibold text-red-600">¥{product.price}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-600">利润:</span>
                    <span className="font-semibold text-green-600">¥{product.profit}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-gray-600">利润率:</span>
                    <span className="font-semibold text-blue-600">
                      {product.profitMargin.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 页面标题 */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2">爆品打造日历</h1>
            <p className="text-gray-600">AI规划内容节奏，多平台协同推广</p>
          </div>
          <button
            onClick={() => setShowCampaignSetup(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold flex items-center gap-2 hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <Sparkles className="w-5 h-5" />
            AI生成营销计划
          </button>
        </div>
      </div>

      {/* 营销活动概览 */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-blue-100 text-sm mb-1">当前营销计划</p>
            <h2 className="text-2xl font-semibold">{campaign.productName}</h2>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm mb-1">计划周期</p>
            <p className="text-xl font-semibold">{campaign.duration}天</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <p className="text-3xl font-semibold">{campaign.totalTasks}</p>
            <p className="text-blue-100 text-sm mt-1">总任务数</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <p className="text-3xl font-semibold">{campaign.completedTasks}</p>
            <p className="text-blue-100 text-sm mt-1">已完成</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <p className="text-3xl font-semibold">
              {((campaign.completedTasks / campaign.totalTasks) * 100).toFixed(0)}%
            </p>
            <p className="text-blue-100 text-sm mt-1">完成度</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
            <p className="text-3xl font-semibold">
              {campaign.totalTasks - campaign.completedTasks}
            </p>
            <p className="text-blue-100 text-sm mt-1">待执行</p>
          </div>
        </div>

        <div className="mt-4 bg-white/10 rounded-lg h-2">
          <div
            className="bg-white rounded-lg h-2 transition-all"
            style={{ width: `${(campaign.completedTasks / campaign.totalTasks) * 100}%` }}
          />
        </div>
      </div>

      {/* 周期选择和平台筛选 */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">选择打造周期</p>
          <div className="flex gap-2">
            {durations.map((duration) => (
              <button
                key={duration.value}
                onClick={() => setSelectedDuration(duration.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedDuration === duration.value
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {duration.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">筛选平台</p>
          <div className="flex gap-2">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isSelected = selectedPlatform === platform.id;

              return (
                <button
                  key={platform.id}
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    isSelected
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {platform.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 日历主体 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        {/* 日历头部 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">
            {currentDate.getFullYear()}年 {currentDate.getMonth() + 1}月
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => changeMonth(-1)}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
            >
              今天
            </button>
            <button
              onClick={() => changeMonth(1)}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 星期标题 */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['日', '一', '二', '三', '四', '五', '六'].map((day, index) => (
            <div key={index} className="text-center text-sm font-medium text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* 日历网格 */}
        <div className="grid grid-cols-7 gap-2">
          {generateCalendarGrid().map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="aspect-square" />;
            }

            const dayTasks = getTasksForDate(day);
            const isToday =
              day === new Date().getDate() &&
              currentDate.getMonth() === new Date().getMonth() &&
              currentDate.getFullYear() === new Date().getFullYear();

            return (
              <div
                key={day}
                className={`aspect-square border-2 rounded-lg p-2 hover:shadow-md transition-shadow ${
                  isToday ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}
              >
                <div className="text-sm font-medium mb-1">{day}</div>
                <div className="space-y-1">
                  {dayTasks.slice(0, 2).map((task) => {
                    const TaskIcon = getTaskIcon(task.type);
                    return (
                      <div
                        key={task.id}
                        className={`text-xs px-2 py-1 rounded ${getStatusColor(
                          task.status
                        )} text-white truncate flex items-center gap-1`}
                        title={task.title}
                      >
                        <TaskIcon className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{task.title}</span>
                      </div>
                    );
                  })}
                  {dayTasks.length > 2 && (
                    <div className="text-xs text-gray-500 pl-2">+{dayTasks.length - 2}个</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 任务列表（按平台分组） */}
      <div className="mt-8 space-y-4">
        <h3 className="text-xl font-semibold">任务详</h3>

        {platforms.slice(1).map((platform) => {
          const Icon = platform.icon;
          const platformTasks = tasks.filter((t) => t.platform === platform.id);

          if (platformTasks.length === 0) return null;

          return (
            <div key={platform.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 bg-${platform.color}-100 rounded-lg flex items-center justify-center`}
                >
                  <Icon className={`w-5 h-5 text-${platform.color}-600`} />
                </div>
                <h4 className="text-lg font-semibold">{platform.name}</h4>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  {platformTasks.length} 个任务
                </span>
              </div>

              <div className="space-y-3">
                {platformTasks.map((task) => {
                  const TaskIcon = getTaskIcon(task.type);
                  return (
                    <div
                      key={task.id}
                      className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 ${getStatusColor(task.status)}`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <TaskIcon className="w-4 h-4 text-gray-600" />
                          <h5 className="font-medium">{task.title}</h5>
                          <span className="text-xs text-gray-500">{task.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {task.materials.map((material, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-white border border-gray-200 text-xs rounded"
                            >
                              {material}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        {task.status === 'completed' && (
                          <span className="px-3 py-1 bg-green-50 text-green-600 text-xs rounded-full flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            已完成
                          </span>
                        )}
                        {task.status === 'pending' && (
                          <span className="px-3 py-1 bg-orange-50 text-orange-600 text-xs rounded-full flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            进行中
                          </span>
                        )}
                        {task.status === 'scheduled' && (
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full flex items-center gap-1">
                            <Target className="w-3 h-3" />
                            已安排
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}