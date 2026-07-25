// Boss搞钱控制台 - 消息页面
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Package,
  Building,
  AlertCircle,
  ChevronRight,
  CheckCircle,
  Search,
  Bell,
  Sparkles,
  Wallet,
  Users,
  Store,
  Activity,
} from "lucide-react";

// 待办任务数据结构
interface TodoTask {
  title: string;
  count: number;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  page: string;
  bg: string;
  text: string;
}

// AI助手消息数据结构
interface AIMessage {
  name: string;
  tag: string;
  tagColor: string;
  time: string;
  msg: string;
  preview: string;
  btn: string;
  btnYellow?: boolean;
  badge: number;
  sub: string;
  avatarUrl: string;
  status: "online" | "busy" | "offline";
  category: "收益" | "经营" | "客户" | "成长" | "选品" | "策略";
  metric: string;
  icon: React.ComponentType<{ className?: string }>;
}

// 待办任务数据
const todoTasks: TodoTask[] = [
  {
    title: "待审商品",
    count: 12,
    desc: "商品上架申请",
    icon: Package,
    page: "product_audit",
    bg: "bg-black",
    text: "text-[#CCFF00]",
  },
  {
    title: "入驻审批",
    count: 5,
    desc: "新供应商审核",
    icon: Building,
    page: "supplier_risk",
    bg: "bg-[#CCFF00]",
    text: "text-black",
  },
  {
    title: "风险预警",
    count: 2,
    desc: "资质异常提醒",
    icon: AlertCircle,
    page: "supplier_risk",
    bg: "bg-[#CCFF00]/20",
    text: "text-black",
  },
];

// AI助手消息数据
const aiMessages: AIMessage[] = [
  {
    name: "Ava Lin",
    tag: "财务官",
    tagColor: "bg-amber-50 text-amber-700 border-amber-200",
    time: "08:30",
    msg: "昨日收益已到账，请核对",
    preview: "已为你标记 3 笔高利润订单，建议优先复盘分润区间。",
    btn: "查看账目",
    badge: 5,
    sub: "为您核对了昨天的流水，共计营收 12,580 元",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&h=160&q=80",
    status: "online",
    category: "收益",
    metric: "+18.6%",
    icon: Wallet,
  },
  {
    name: "Mia Zhou",
    tag: "Boss助理",
    tagColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    time: "09:45",
    msg: "今日日程安排已更新",
    preview: "上午处理招商授权，下午跟进 2 个供应链异常。",
    btn: "查看日报",
    btnYellow: true,
    badge: 1,
    sub: "Boss，今天有3个重要会议，请注意查看",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80",
    status: "online",
    category: "经营",
    metric: "3项",
    icon: Bell,
  },
  {
    name: "Nina He",
    tag: "业务管家",
    tagColor: "bg-rose-50 text-rose-700 border-rose-200",
    time: "10:30",
    msg: "本周客户增长趋势",
    preview: "新增客户集中在私域裂变入口，建议今晚推送二次触达话术。",
    btn: "查看报表",
    badge: 2,
    sub: "本周新增客户 128 人，环比增长 15%",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&h=160&q=80",
    status: "busy",
    category: "客户",
    metric: "128人",
    icon: Users,
  },
  {
    name: "Dr. Chen",
    tag: "成长教练",
    tagColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
    time: "10:50",
    msg: "今日成长计划已生成",
    preview: "今日建议完成一次商品复盘和一次成交话术录音训练。",
    btn: "查看计划",
    badge: 6,
    sub: "主要是陪伴boss成长，制定成长计划后的跟踪执行等",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80",
    status: "online",
    category: "成长",
    metric: "2课题",
    icon: Activity,
  },
  {
    name: "Yuki Mai",
    tag: "选品官",
    tagColor: "bg-orange-50 text-orange-700 border-orange-200",
    time: "11:15",
    msg: "请先完成供应商入驻申请",
    preview: "3 个热销品类已进入候选池，待供应商资质确认后可上架。",
    btn: "去申请",
    badge: 1,
    sub: "需要完善企业信息后方可对接供应链",
    avatarUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&h=160&q=80",
    status: "busy",
    category: "选品",
    metric: "3款",
    icon: Store,
  },
  {
    name: "Leo Xu",
    tag: "天赋潜能分析师",
    tagColor: "bg-violet-50 text-violet-700 border-violet-200",
    time: "12:20",
    msg: "测一测，自己做什么更挣钱",
    preview: "已根据你的成交习惯生成 4 条角色优势假设。",
    btn: "MBTI测试",
    badge: 6,
    sub: "亲，测试越详细，给你的养成计划越精准",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80",
    status: "offline",
    category: "策略",
    metric: "4条",
    icon: Sparkles,
  },
];

interface MiniMessagePageProps {
  onBack?: () => void;
  onNavigate?: (page: string) => void;
  onChatClick?: (message: AIMessage) => void;
}

export const MiniMessagePage: React.FC<MiniMessagePageProps> = ({
  onBack,
  onNavigate,
  onChatClick,
}) => {
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  // 处理待办卡片点击
  const handleTaskClick = (task: TodoTask) => {
    // 点击动画后跳转
    setTimeout(() => {
      setCompletedTasks([...completedTasks, task.page]);
      onNavigate?.(task.page);
    }, 300);
  };

  // 处理聊天卡片点击
  const handleChatClick = (message: AIMessage) => {
    onChatClick?.(message);
  };

  // 过滤未完成的待办任务
  const activeTasks = todoTasks.filter(
    (task) => !completedTasks.includes(task.page)
  );
  const unreadCount = aiMessages.reduce((sum, item) => sum + item.badge, 0);
  const statusColor = {
    online: "bg-emerald-400",
    busy: "bg-amber-400",
    offline: "bg-gray-300",
  };

  return (
    <div className="bg-white min-h-screen overflow-y-auto px-[0px] pt-2 pb-[108px]">
      <div className="px-5 pt-2">
        <div className="h-10 rounded-xl bg-gray-100 px-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-gray-400" />
          <span className="text-[12px] text-gray-400">搜索助手、订单、供应商消息</span>
        </div>
      </div>

      {/* 待办中心区域 */}
      <div className="px-5 mt-3 mb-5">
        {/* 标题行 */}
        <div className="flex justify-between items-center mb-4">
          <div className="relative inline-block">
            {/* 黄色底纹 */}
            <div className="absolute bottom-1.5 left-0 w-full h-2.5 bg-[#CCFF00] -z-10 rounded-sm"></div>
            <h2 className="text-[17px] font-black text-black relative z-0 tracking-wide">
              待办中心
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {/* 数量角标 - 红色脉冲动画 */}
            {activeTasks.length > 0 && (
              <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {activeTasks.length}
              </div>
            )}
            {/* 装饰图标 */}
            <div className="w-5 h-5 bg-[#CCFF00] rounded-[6px] flex items-center justify-center">
              <div className="w-2 h-2 bg-black rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {/* 待办卡片 - 横向滚动 */}
        {activeTasks.length > 0 ? (
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {activeTasks.map((task, i) => (
              <motion.div
                key={i}
                onClick={() => handleTaskClick(task)}
                whileTap={{ scale: 0.95 }}
                className="w-[156px] h-[96px] flex-shrink-0 bg-white rounded-[22px] p-3.5 border border-black/5 shadow-sm transition-all cursor-pointer flex flex-col justify-between"
              >
                {/* 顶部：标题 + 图标 */}
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <span className="font-black text-[13px] text-black mb-0.5">
                      {task.title}
                    </span>
                    <span className="text-[10px] text-gray-500 font-medium">
                      {task.desc}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-2xl ${task.bg} flex items-center justify-center`}
                  >
                    <task.icon className={`w-3.5 h-3.5 ${task.text}`} />
                  </div>
                </div>

                {/* 底部：状态指示器 + 数量 */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-gray-900">
                    {task.count} 项待处理
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* 空状态 - 全部完成 */
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center">
            <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)] mb-3">
              <CheckCircle className="w-7 h-7 text-green-500" />
            </div>
            <p className="text-[15px] font-bold text-black mb-1">
              全部处理完毕！
            </p>
            <p className="text-[11px] text-gray-500">
              暂无待办事项，继续保持
            </p>
          </div>
        )}
      </div>

      {/* AI助手消息列表 - 微信会话风格 */}
      <div className="bg-white">
        <div className="px-5 flex items-end justify-between mb-1">
          <div>
            <h2 className="text-[17px] font-black text-black">消息</h2>
            <p className="text-[11px] text-gray-500 mt-0.5">{unreadCount} 条未读消息</p>
          </div>
          <span className="text-[11px] text-gray-400">刚刚同步</span>
        </div>

        <div className="mt-2">
        {aiMessages.map((item, i) => (
          <motion.div
            key={i}
            onClick={() => handleChatClick(item)}
            whileTap={{ scale: 0.99 }}
            className="px-5 py-3.5 cursor-pointer transition-all duration-200 border-b border-gray-100 last:border-b-0 active:bg-gray-50"
          >
            <div className="flex gap-3">
              {/* 头像区域 */}
              <div className="relative flex-shrink-0">
                <img
                  src={item.avatarUrl}
                  alt={item.name}
                  className="w-[48px] h-[48px] rounded-lg object-cover"
                />
                <div className={`absolute -right-0.5 bottom-0 w-3.5 h-3.5 rounded-full border-2 border-white ${statusColor[item.status]}`}></div>
                
                {/* 未读角标 - 红底白字 */}
                {item.badge > 0 && (
                  <div className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {item.badge > 99 ? "99+" : item.badge}
                  </div>
                )}
              </div>

              {/* 内容区域 */}
              <div className="flex-1 min-w-0">
                {/* 第1行：名称 + 标签（左）+ 时间（右对齐） */}
                <div className="flex items-start justify-between mb-1.5">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span className="font-black text-[15px] text-black truncate">
                      {item.name}
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold border flex-shrink-0 ${item.tagColor}`}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-400 font-medium ml-2 flex-shrink-0">
                    {item.time}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <p className="text-[13px] text-gray-900 font-medium truncate">
                        {item.msg}
                      </p>
                      <span className="text-[10px] text-gray-400 flex-shrink-0">
                        {item.category} · {item.metric}
                      </span>
                    </div>
                    <p className="text-[11px] leading-[16px] text-gray-500 truncate">
                      {item.preview}
                    </p>
                  </div>
                  <motion.div
                    whileTap={{ scale: 0.94 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChatClick(item);
                    }}
                    className={`h-7 px-2.5 rounded-full flex-shrink-0 flex items-center gap-0.5 text-[11px] font-bold ${
                      item.btnYellow
                        ? "bg-[#CCFF00] text-black"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <span>{item.btn}</span>
                    <ChevronRight className="w-3 h-3" />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        </div>
      </div>
    </div>
  );
};
