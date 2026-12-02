import { useState } from 'react';
import { 
  Package, 
  Building, 
  AlertCircle, 
  CheckCircle, 
  ChevronRight,
  TrendingUp,
  Wallet,
  Bot,
  Heart,
  Brain,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface TodoTask {
  title: string;
  count: number;
  desc: string;
  icon: any;
  page: string;
  bg: string;
  text: string;
}

interface AIMessage {
  name: string;
  tag: string;
  tagColor: string;
  time: string;
  msg: string;
  btn: string;
  btnYellow?: boolean;
  badge: number;
  sub: string;
  avatarQuery: string;
}

interface MiniMessagePageProps {
  onNavigate?: (page: string, data?: any) => void;
  onChatClick?: (chat: AIMessage) => void;
}

export function MiniMessagePage({ onNavigate, onChatClick }: MiniMessagePageProps) {
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  // 待办任务数据
  const todoTasks: TodoTask[] = [
    {
      title: "待审商品",
      count: 12,
      desc: "商品上架申请",
      icon: Package,
      page: "product_audit",
      bg: "bg-black",
      text: "text-[#CCFF00]"
    },
    {
      title: "入驻审批",
      count: 5,
      desc: "新供应商审核",
      icon: Building,
      page: "supplier_risk",
      bg: "bg-gray-100",
      text: "text-black"
    },
    {
      title: "风险预警",
      count: 2,
      desc: "资质异常提醒",
      icon: AlertCircle,
      page: "supplier_risk",
      bg: "bg-[#CCFF00]/20",
      text: "text-black"
    }
  ];

  // 过滤已完成的任务
  const activeTasks = todoTasks.filter(task => !completedTasks.includes(task.title));
  const totalTasks = activeTasks.reduce((sum, task) => sum + task.count, 0);

  // AI助手消息数据
  const aiMessages: AIMessage[] = [
    {
      name: "小财神",
      tag: "财务官",
      tagColor: "bg-[#CCFF00] text-black border-[#CCFF00]",
      time: "昨天 08:30",
      msg: "昨日收益已到账，请核对",
      btn: "查看账目",
      badge: 5,
      sub: "为您核对了昨天的流水，共计营收 12,580 元",
      avatarQuery: "3d render character cute boy business suit cartoon"
    },
    {
      name: "Boss小秘",
      tag: "Boss助理",
      tagColor: "bg-gray-100 text-gray-600 border-gray-200",
      time: "昨天 09:45",
      msg: "今日日程安排已更新",
      btn: "查看日报",
      btnYellow: true,
      badge: 1,
      sub: "Boss，今天有3个重要会议，请注意查看",
      avatarQuery: "3d render character cute girl office assistant cartoon"
    },
    {
      name: "心心",
      tag: "业务管家",
      tagColor: "bg-gray-100 text-gray-600 border-gray-200",
      time: "昨天 10:30",
      msg: "本周客户增长趋势",
      btn: "查看报表",
      badge: 2,
      sub: "本周新增客户 128 人，环比增长 15%",
      avatarQuery: "3d render character cute girl pink heart love cartoon"
    },
    {
      name: "陈院长",
      tag: "成长教练",
      tagColor: "bg-[#CCFF00] text-black border-[#CCFF00]",
      time: "昨天 10:30",
      msg: "今日成长计划已生成",
      btn: "查看计划",
      badge: 6,
      sub: "主要是陪伴boss成长，制定成长计划后的跟踪执行等",
      avatarQuery: "3d render character doctor male cartoon"
    },
    {
      name: "买买",
      tag: "选品官",
      tagColor: "bg-[#CCFF00] text-black border-[#CCFF00]",
      time: "昨天 11:15",
      msg: "请先完成供应商入驻申请",
      btn: "去申请",
      badge: 1,
      sub: "需要完善企业信息后方可对接供应链",
      avatarQuery: "3d render character girl fashion shopping cartoon"
    },
    {
      name: "小法师",
      tag: "天赋潜能分析师",
      tagColor: "bg-gray-100 text-gray-600 border-gray-200",
      time: "昨天 10:30",
      msg: "测一测，自己做什么更挣钱",
      btn: "MBTI测试",
      badge: 6,
      sub: "亲，测试越详细，给你的养成计划越精准",
      avatarQuery: "3d render character boy tech glasses creative cartoon"
    }
  ];

  const handleTaskClick = (task: TodoTask) => {
    // 添加到已完成列表
    setTimeout(() => {
      setCompletedTasks([...completedTasks, task.title]);
      if (onNavigate) {
        onNavigate(task.page);
      }
    }, 300);
  };

  const handleChatClick = (chat: AIMessage) => {
    if (onChatClick) {
      onChatClick(chat);
    }
  };

  return (
    <div className="h-full bg-white pb-[100px] overflow-y-auto">
      {/* 顶部安全距离 */}
      <div className="pt-[50px]">
        {/* 待办中心区域 */}
        <div className="px-5 mt-4 mb-6">
          {/* 标题行 */}
          <div className="flex justify-between items-center mb-4">
            <div className="relative inline-block">
              {/* 黄色底纹 */}
              <div className="absolute bottom-1.5 left-0 w-full h-2.5 bg-[#CCFF00] -z-10"></div>
              <h2 className="text-[17px] font-black text-black relative z-0 tracking-wide">
                待办中心
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {totalTasks > 0 && (
                <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                  {totalTasks}
                </div>
              )}
              <div className="w-5 h-5 bg-black rounded-[6px] flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-[1px]"></div>
              </div>
            </div>
          </div>

          {/* 待办卡片 */}
          {activeTasks.length > 0 ? (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {activeTasks.map((task, i) => {
                const IconComponent = task.icon;
                return (
                  <div
                    key={i}
                    onClick={() => handleTaskClick(task)}
                    className="w-[150px] h-[86px] flex-shrink-0 bg-white rounded-2xl p-3.5 border border-gray-200 hover:border-black shadow-sm active:scale-95 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start mb-auto">
                      <div className="flex-1">
                        <div className="font-black text-[13px] text-gray-900 mb-0.5">
                          {task.title}
                        </div>
                        <div className="text-[10px] text-gray-500 font-medium">
                          {task.desc}
                        </div>
                      </div>
                      <div className={`w-7 h-7 rounded-full ${task.bg} flex items-center justify-center ml-2`}>
                        <IconComponent className={`w-3.5 h-3.5 ${task.text}`} />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#CCFF00] animate-pulse"></div>
                      <span className="text-[10px] font-bold text-black">
                        {task.count} 项待处理
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            // 空状态
            <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center mb-3 shadow-sm">
                <CheckCircle className="w-7 h-7 text-green-600" />
              </div>
              <div className="text-sm font-bold text-gray-900 mb-1">
                全部处理完毕！
              </div>
              <div className="text-xs text-gray-500">
                暂无待办事项，继续保持
              </div>
            </div>
          )}
        </div>

        {/* AI助手消息列表 */}
        <div className="px-2 space-y-1">
          {aiMessages.map((item, i) => (
            <div
              key={i}
              onClick={() => handleChatClick(item)}
              className="flex gap-3 px-4 py-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer active:bg-gray-100 transition-colors"
            >
              {/* 头像 */}
              <div className="relative shrink-0">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&crop=faces`}
                  alt={item.name}
                  className="w-[48px] h-[48px] rounded-full shadow-md border-2 border-white object-cover"
                />
                {item.badge > 0 && (
                  <div className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-black text-[#CCFF00] text-[10px] font-bold rounded-full flex items-center justify-center px-1 border-2 border-white z-20">
                    {item.badge > 99 ? '99+' : item.badge}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full border border-gray-100 flex items-center justify-center">
                  <TrendingUp className="w-3 h-3 text-blue-600" />
                </div>
              </div>

              {/* 内容 */}
              <div className="flex-1 min-w-0 flex gap-3">
                {/* 左侧：信息内容 */}
                <div className="flex-1 min-w-0">
                  {/* 第1行：名称+标签 */}
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-[15px] text-gray-900">
                      {item.name}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold border ${item.tagColor}`}>
                      {item.tag}
                    </span>
                  </div>

                  {/* 第2行：消息标题 */}
                  <p className="text-[12px] text-gray-600 font-medium truncate mb-0.5">
                    {item.msg}
                  </p>

                  {/* 第3行：副标题 */}
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    <p className="text-[10px] text-gray-400 truncate">
                      {item.sub}
                    </p>
                  </div>
                </div>

                {/* 右侧：时间+按钮 */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  {/* 时间 */}
                  <span className="text-[11px] text-gray-400 font-medium">
                    {item.time}
                  </span>

                  {/* 操作按钮 */}
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className={`h-7 px-3 rounded-full inline-flex items-center gap-1 text-[11px] font-bold transition-all ${
                      item.btnYellow
                        ? 'bg-[#CCFF00] text-black hover:bg-[#b3ff00]'
                        : 'bg-white text-black border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span>{item.btn}</span>
                    <ChevronRight className="w-3 h-3 opacity-60" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}