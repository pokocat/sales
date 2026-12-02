// 每日打卡 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  Calendar,
  CheckCircle2,
  Gift,
  Award,
  TrendingUp,
  Flame,
  Star,
  Trophy,
  Zap,
  Clock,
  Target,
  Crown,
  Sparkles,
} from "lucide-react";

interface CheckinRecord {
  date: string;
  checked: boolean;
  reward: number;
}

interface CheckinReward {
  day: number;
  reward: number;
  type: "coin" | "special";
  claimed: boolean;
}

interface MiniDailyCheckinProps {
  onBack: () => void;
}

export function MiniDailyCheckin({ onBack }: MiniDailyCheckinProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(5);
  const [hasCheckedToday, setHasCheckedToday] = useState(false);

  // 本月打卡日历
  const generateCalendar = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const calendar: (CheckinRecord | null)[] = [];

    // 填充前置空白
    for (let i = 0; i < firstDay; i++) {
      calendar.push(null);
    }

    // 填充日期
    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = day === today.getDate();
      const isPast = day < today.getDate();
      
      calendar.push({
        date,
        checked: isPast || (isToday && hasCheckedToday),
        reward: 10,
      });
    }

    return calendar;
  };

  const calendar = generateCalendar();

  // 连续打卡奖励
  const streakRewards: CheckinReward[] = [
    { day: 3, reward: 50, type: "coin", claimed: currentStreak >= 3 },
    { day: 7, reward: 100, type: "special", claimed: currentStreak >= 7 },
    { day: 15, reward: 200, type: "coin", claimed: false },
    { day: 30, reward: 500, type: "special", claimed: false },
  ];

  const handleCheckin = () => {
    if (hasCheckedToday) {
      toast.info("今日已打卡");
      return;
    }
    setHasCheckedToday(true);
    setCurrentStreak(currentStreak + 1);
    setShowRewardModal(true);
    toast.success("打卡成功！获得 10 W-Coin");
  };

  const handleClaimReward = (reward: CheckinReward) => {
    if (reward.claimed) {
      toast.info("奖励已领取");
    } else if (currentStreak >= reward.day) {
      toast.success(`领取成功！获得 ${reward.reward} W-Coin`);
    } else {
      toast.error(`需要连续打卡 ${reward.day} 天`);
    }
  };

  // 统计数据
  const totalCheckins = calendar.filter(c => c?.checked).length;
  const monthlyReward = totalCheckins * 10;
  const streakReward = streakRewards.filter(r => r.claimed).reduce((sum, r) => sum + r.reward, 0);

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
              <Calendar className="w-5 h-5" />
              每日打卡
            </h1>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center hover:bg-black/20 transition-all"
            >
              {isDarkMode ? "🌙" : "☀️"}
            </button>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">本月打卡</div>
              <div className="text-[16px] font-black font-mono text-black">{totalCheckins}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">连续天数</div>
              <div className="text-[16px] font-black font-mono text-black">{currentStreak}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">月度奖励</div>
              <div className="text-[16px] font-black font-mono text-black">{monthlyReward}</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">连续奖励</div>
              <div className="text-[16px] font-black font-mono text-black">{streakReward}</div>
            </div>
          </div>

          {/* Checkin Button */}
          <button
            onClick={handleCheckin}
            disabled={hasCheckedToday}
            className={`w-full py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all ${
              hasCheckedToday
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-black to-gray-800 text-[#CCFF00] shadow-lg hover:shadow-xl"
            }`}
          >
            {hasCheckedToday ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                今日已打卡
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                立即打卡
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Calendar */}
        <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
          <h3 className={`text-sm font-black ${textColor} mb-3 flex items-center gap-2`}>
            <Calendar className="w-4 h-4" />
            2026年4月
          </h3>
          
          {/* Week Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {["日", "一", "二", "三", "四", "五", "六"].map((day) => (
              <div key={day} className={`text-center text-xs font-bold ${textMuted}`}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendar.map((day, idx) => (
              <div
                key={idx}
                className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm font-bold transition-all ${
                  !day
                    ? ""
                    : day.checked
                    ? "bg-gradient-to-br from-[#CCFF00] to-green-400 text-black shadow-sm"
                    : isDarkMode
                    ? "bg-white/5 text-white/60 hover:bg-white/10"
                    : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                }`}
              >
                {day && (
                  <>
                    <div>{new Date(day.date).getDate()}</div>
                    {day.checked && <CheckCircle2 className="w-3 h-3 mt-0.5" />}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Streak Rewards */}
        <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
          <h3 className={`text-sm font-black ${textColor} mb-3 flex items-center gap-2`}>
            <Flame className="w-4 h-4 text-orange-500" />
            连续打卡奖励
          </h3>
          
          <div className="space-y-3">
            {streakRewards.map((reward) => (
              <div
                key={reward.day}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                  reward.claimed
                    ? isDarkMode
                      ? "bg-white/5 border-white/10"
                      : "bg-gray-50 border-gray-200"
                    : currentStreak >= reward.day
                    ? "bg-gradient-to-r from-[#CCFF00]/20 to-green-400/20 border-[#CCFF00]"
                    : isDarkMode
                    ? "bg-white/5 border-white/10"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    reward.type === "special"
                      ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                      : "bg-gradient-to-br from-[#CCFF00] to-green-400"
                  }`}>
                    {reward.type === "special" ? (
                      <Trophy className="w-5 h-5 text-black" />
                    ) : (
                      <Gift className="w-5 h-5 text-black" />
                    )}
                  </div>
                  <div>
                    <div className={`text-sm font-bold ${textColor}`}>
                      连续打卡 {reward.day} 天
                    </div>
                    <div className="text-xs text-[#CCFF00] font-bold">
                      +{reward.reward} W-Coin
                      {reward.type === "special" && " + 专属徽章"}
                    </div>
                  </div>
                </div>
                
                {reward.claimed ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                ) : currentStreak >= reward.day ? (
                  <button
                    onClick={() => handleClaimReward(reward)}
                    className="px-3 py-1.5 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-lg text-xs font-black"
                  >
                    领取
                  </button>
                ) : (
                  <div className={`text-xs font-bold ${textMuted}`}>
                    {reward.day - currentStreak}天
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
          <h3 className={`text-sm font-black ${textColor} mb-2 flex items-center gap-2`}>
            <Sparkles className="w-4 h-4 text-[#CCFF00]" />
            打卡小贴士
          </h3>
          <ul className={`text-xs ${textMuted} space-y-1.5`}>
            <li>• 每日打卡可获得 10 W-Coin</li>
            <li>• 连续打卡可解锁额外奖励</li>
            <li>• 每月累计打卡天数越多，奖励越丰厚</li>
            <li>• 断签将重置连续打卡天数</li>
          </ul>
        </div>
      </div>

      {/* Reward Modal */}
      <AnimatePresence>
        {showRewardModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
            onClick={() => setShowRewardModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-[300px] text-center relative overflow-hidden"
            >
              {/* Confetti Effect */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{
                      y: 300,
                      opacity: [0, 1, 0],
                      x: Math.random() * 200 - 100,
                    }}
                    transition={{
                      duration: 2,
                      delay: Math.random() * 0.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                    className="absolute top-0 w-2 h-2 bg-[#CCFF00] rounded-full"
                    style={{ left: `${Math.random() * 100}%` }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-[#CCFF00] to-green-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-black" />
                </div>
                <h2 className="text-2xl font-black text-black mb-2">打卡成功！</h2>
                <p className="text-sm text-gray-600 mb-4">
                  已连续打卡 <span className="text-[#CCFF00] font-black">{currentStreak}</span> 天
                </p>
                <div className="bg-gradient-to-r from-[#CCFF00]/20 to-green-400/20 rounded-xl p-4 mb-6">
                  <div className="text-3xl font-black text-black mb-1">+10</div>
                  <div className="text-sm text-gray-600">W-Coin</div>
                </div>
                <button
                  onClick={() => setShowRewardModal(false)}
                  className="w-full py-3 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl font-black"
                >
                  太棒了
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
