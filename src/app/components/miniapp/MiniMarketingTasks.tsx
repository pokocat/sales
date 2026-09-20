// 营销任务中心 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  Target,
  TrendingUp,
  Gift,
  Zap,
  CheckCircle2,
  Clock,
  Users,
  Share2,
  Award,
  Flame,
  Star,
  Trophy,
  DollarSign,
  Percent,
  Heart,
  MessageCircle,
  ShoppingBag,
  Video,
  Eye,
  ThumbsUp,
  Send,
  Search,
  Filter,
  X,
  Calendar,
  Sparkles,
} from "lucide-react";

interface MarketingTask {
  id: string;
  title: string;
  description: string;
  category: "daily" | "weekly" | "special" | "challenge";
  reward: {
    type: "coin" | "points" | "coupon";
    amount: number;
    description: string;
  };
  progress: {
    current: number;
    target: number;
  };
  status: "locked" | "available" | "in_progress" | "completed" | "claimed";
  deadline?: string;
  icon: any;
  difficulty: "easy" | "medium" | "hard";
}

interface MiniMarketingTasksProps {
  onBack: () => void;
}

export function MiniMarketingTasks({ onBack }: MiniMarketingTasksProps) {
  const [activeTab, setActiveTab] = useState<"all" | "daily" | "weekly" | "special">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedTask, setSelectedTask] = useState<MarketingTask | null>(null);

  // 模拟任务数据
  const tasks: MarketingTask[] = [
    {
      id: "1",
      title: "每日分享朋友圈",
      description: "分享商品到朋友圈，提升品牌曝光",
      category: "daily",
      reward: { type: "coin", amount: 50, description: "W-Coin" },
      progress: { current: 1, target: 1 },
      status: "completed",
      deadline: "今日23:59",
      icon: Share2,
      difficulty: "easy",
    },
    {
      id: "2",
      title: "完成3笔订单",
      description: "成功促成3笔订单交易",
      category: "daily",
      reward: { type: "coin", amount: 100, description: "W-Coin" },
      progress: { current: 2, target: 3 },
      status: "in_progress",
      deadline: "今日23:59",
      icon: ShoppingBag,
      difficulty: "medium",
    },
    {
      id: "3",
      title: "邀请新成员",
      description: "成功邀请1位新渠道商加入",
      category: "weekly",
      reward: { type: "coin", amount: 500, description: "W-Coin + 经验值" },
      progress: { current: 0, target: 1 },
      status: "available",
      deadline: "本周日23:59",
      icon: Users,
      difficulty: "hard",
    },
    {
      id: "4",
      title: "观看培训视频",
      description: "完整观看平台提供的营销培训视频",
      category: "daily",
      reward: { type: "points", amount: 20, description: "积分" },
      progress: { current: 1, target: 1 },
      status: "claimed",
      deadline: "今日23:59",
      icon: Video,
      difficulty: "easy",
    },
    {
      id: "5",
      title: "销售额突破挑战",
      description: "本周销售额达到10000元",
      category: "special",
      reward: { type: "coin", amount: 1000, description: "W-Coin + 专属徽章" },
      progress: { current: 6500, target: 10000 },
      status: "in_progress",
      deadline: "2026-04-20",
      icon: Trophy,
      difficulty: "hard",
    },
    {
      id: "6",
      title: "社群活跃度",
      description: "在社群中发送10条有价值的消息",
      category: "daily",
      reward: { type: "points", amount: 30, description: "积分" },
      progress: { current: 7, target: 10 },
      status: "in_progress",
      deadline: "今日23:59",
      icon: MessageCircle,
      difficulty: "easy",
    },
  ];

  const filteredTasks = tasks.filter(task => {
    const matchTab = activeTab === "all" || task.category === activeTab;
    const matchSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       task.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTab && matchSearch;
  });

  const handleClaimReward = (task: MarketingTask) => {
    if (task.status === "completed") {
      toast.success(`领取成功！获得 ${task.reward.amount} ${task.reward.description}`);
    } else if (task.status === "claimed") {
      toast.info("奖励已领取");
    } else {
      toast.error("任务未完成");
    }
    setSelectedTask(null);
  };

  // 统计数据
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === "completed" || t.status === "claimed").length;
  const inProgressTasks = tasks.filter(t => t.status === "in_progress").length;
  const totalRewards = tasks
    .filter(t => t.status === "claimed")
    .reduce((sum, t) => sum + t.reward.amount, 0);

  const bgColor = isDarkMode ? "bg-gradient-to-br from-gray-900 via-black to-gray-900" : "bg-[#F5F7F9]";
  const cardBg = isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100";
  const textColor = isDarkMode ? "text-white" : "text-black";
  const textMuted = isDarkMode ? "text-white/60" : "text-gray-600";

  return (
    <div className={`h-full ${bgColor} flex flex-col relative`}>
      {/* Fixed Header */}
      <div className="bg-[#CCFF00] rounded-b-[35px] shadow-sm relative overflow-hidden shrink-0 z-30 p-[16px]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-black/70 hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-bold">返回</span>
            </button>
            <h1 className="text-lg font-black text-black flex items-center gap-2">
              <Target className="w-5 h-5" />
              营销任务中心
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-all"
            >
              {isDarkMode ? "🌙" : "☀️"}
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex bg-black/10 p-1 rounded-[14px] relative">
            {[
              { id: "all", label: "全部任务" },
              { id: "daily", label: "每日" },
              { id: "weekly", label: "每周" },
              { id: "special", label: "特殊" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">总任务</div>
              <div className="text-[16px] font-black font-mono text-black">{totalTasks}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">已完成</div>
              <div className="text-[16px] font-black font-mono text-black">{completedTasks}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">进行中</div>
              <div className="text-[16px] font-black font-mono text-black">{inProgressTasks}</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">已获奖励</div>
              <div className="text-[16px] font-black font-mono text-black">{totalRewards}</div>
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white/80 rounded-[12px] px-3 py-2 shadow-sm border border-white">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索任务..."
                className="flex-1 text-[11px] font-bold bg-transparent outline-none text-black placeholder:text-gray-400"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}>
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {filteredTasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelectedTask(task)}
            className={`${cardBg} rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-all`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                task.status === "completed" ? "bg-green-500/20" :
                task.status === "claimed" ? "bg-gray-500/20" :
                task.status === "in_progress" ? "bg-blue-500/20" :
                "bg-[#CCFF00]/20"
              }`}>
                <task.icon className={`w-6 h-6 ${
                  task.status === "completed" ? "text-green-600" :
                  task.status === "claimed" ? "text-gray-600" :
                  task.status === "in_progress" ? "text-blue-600" :
                  "text-black"
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className={`text-sm font-bold ${textColor} line-clamp-1`}>{task.title}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    task.difficulty === "easy" ? "bg-green-500/20 text-green-600 border border-green-500/30" :
                    task.difficulty === "medium" ? "bg-yellow-500/20 text-yellow-600 border border-yellow-500/30" :
                    "bg-red-500/20 text-red-600 border border-red-500/30"
                  }`}>
                    {task.difficulty === "easy" && "简单"}
                    {task.difficulty === "medium" && "中等"}
                    {task.difficulty === "hard" && "困难"}
                  </span>
                </div>
                <p className={`text-xs ${textMuted} line-clamp-2 mb-2`}>{task.description}</p>
                
                {/* Progress Bar */}
                <div className="mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs ${textMuted}`}>
                      进度: {task.progress.current}/{task.progress.target}
                    </span>
                    <span className="text-xs font-bold text-black">
                      {Math.round((task.progress.current / task.progress.target) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        task.status === "completed" ? "bg-green-500" :
                        task.status === "claimed" ? "bg-gray-400" :
                        "bg-gradient-to-r from-[#CCFF00] to-blue-400"
                      }`}
                      style={{ width: `${Math.min((task.progress.current / task.progress.target) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Reward & Deadline */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-[#CCFF00]">
                    <Gift className="w-3 h-3" />
                    <span className="text-black font-bold">+{task.reward.amount} {task.reward.description}</span>
                  </div>
                  {task.deadline && (
                    <div className="flex items-center gap-1 text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>{task.deadline}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Badge */}
              <div>
                {task.status === "completed" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClaimReward(task);
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-lg text-xs font-black"
                  >
                    领取
                  </button>
                )}
                {task.status === "claimed" && (
                  <div className="flex items-center gap-1 text-gray-500">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs font-bold">已领取</span>
                  </div>
                )}
                {task.status === "in_progress" && (
                  <div className="px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-lg text-xs font-bold text-blue-600">
                    进行中
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <Target className="w-16 h-16 text-gray-300 mb-4" />
            <p className="text-gray-500 font-bold">暂无任务</p>
          </div>
        )}
      </div>

      {/* Task Detail Modal */}
      <AnimatePresence>
        {selectedTask && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
            onClick={() => setSelectedTask(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-[#CCFF00]/20 rounded-2xl flex items-center justify-center">
                  <selectedTask.icon className="w-8 h-8 text-black" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-black text-black mb-2">{selectedTask.title}</h2>
                  <p className="text-sm text-gray-600 mb-3">{selectedTask.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Gift className="w-4 h-4 text-[#CCFF00]" />
                      <span className="text-black font-bold">
                        +{selectedTask.reward.amount} {selectedTask.reward.description}
                      </span>
                    </div>
                    {selectedTask.deadline && (
                      <div className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-4 h-4" />
                        {selectedTask.deadline}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-black">任务进度</span>
                  <span className="text-sm font-bold text-black">
                    {selectedTask.progress.current}/{selectedTask.progress.target}
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#CCFF00] to-green-400"
                    style={{ width: `${Math.min((selectedTask.progress.current / selectedTask.progress.target) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {selectedTask.status === "completed" && (
                <button
                  onClick={() => handleClaimReward(selectedTask)}
                  className="w-full py-4 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl font-black text-base shadow-lg"
                >
                  领取奖励
                </button>
              )}
              {selectedTask.status === "claimed" && (
                <div className="w-full py-4 bg-gray-200 text-gray-600 rounded-xl font-black text-base text-center">
                  ✓ 奖励已领取
                </div>
              )}
              {selectedTask.status === "in_progress" && (
                <div className="w-full py-4 bg-blue-500/20 text-blue-600 rounded-xl font-black text-base text-center">
                  任务进行中...
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
