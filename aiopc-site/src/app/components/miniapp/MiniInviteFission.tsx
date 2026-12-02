// 邀请裂变 - 与进货采购统一UI设计
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronLeft,
  Share2,
  Users,
  Gift,
  Copy,
  QrCode,
  Download,
  MessageSquare,
  Send,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  Crown,
  Zap,
  Target,
  Link2,
  Image as ImageIcon,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface InvitedUser {
  id: string;
  name: string;
  avatar: string;
  joinDate: string;
  level: number;
  contribution: number;
  status: "active" | "inactive";
}

interface InviteReward {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  reward: number;
  claimed: boolean;
}

interface MiniInviteFissionProps {
  onBack: () => void;
}

export function MiniInviteFission({ onBack }: MiniInviteFissionProps) {
  const [activeTab, setActiveTab] = useState<"invite" | "team" | "rewards">("invite");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [inviteCode] = useState("ABC123XYZ");

  // 邀请数据
  const invitedUsers: InvitedUser[] = [
    {
      id: "1",
      name: "张小美",
      avatar: "👩",
      joinDate: "2026-04-10",
      level: 3,
      contribution: 5600,
      status: "active",
    },
    {
      id: "2",
      name: "李大壮",
      avatar: "👨",
      joinDate: "2026-04-08",
      level: 2,
      contribution: 3200,
      status: "active",
    },
    {
      id: "3",
      name: "王小花",
      avatar: "👧",
      joinDate: "2026-04-05",
      level: 4,
      contribution: 8900,
      status: "active",
    },
    {
      id: "4",
      name: "赵小明",
      avatar: "👦",
      joinDate: "2026-03-28",
      level: 1,
      contribution: 1200,
      status: "inactive",
    },
  ];

  // 邀请奖励
  const inviteRewards: InviteReward[] = [
    {
      id: "1",
      title: "邀请1人",
      description: "成功邀请1位新成员",
      target: 1,
      current: 4,
      reward: 100,
      claimed: true,
    },
    {
      id: "2",
      title: "邀请3人",
      description: "成功邀请3位新成员",
      target: 3,
      current: 4,
      reward: 500,
      claimed: true,
    },
    {
      id: "3",
      title: "邀请5人",
      description: "成功邀请5位新成员",
      target: 5,
      current: 4,
      reward: 1000,
      claimed: false,
    },
    {
      id: "4",
      title: "邀请10人",
      description: "成功邀请10位新成员",
      target: 10,
      current: 4,
      reward: 3000,
      claimed: false,
    },
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(inviteCode);
    toast.success("邀请码已复制");
  };

  const handleCopyLink = () => {
    const link = `https://app.example.com/invite/${inviteCode}`;
    navigator.clipboard.writeText(link);
    toast.success("邀请链接已复制");
  };

  const handleShare = (platform: string) => {
    toast.success(`分享到${platform}`);
  };

  const handleClaimReward = (reward: InviteReward) => {
    if (reward.claimed) {
      toast.info("奖励已领取");
    } else if (reward.current >= reward.target) {
      toast.success(`领取成功！获得 ${reward.reward} W-Coin`);
    } else {
      toast.error(`还需邀请 ${reward.target - reward.current} 人`);
    }
  };

  // 统计数据
  const totalInvites = invitedUsers.length;
  const activeInvites = invitedUsers.filter(u => u.status === "active").length;
  const totalContribution = invitedUsers.reduce((sum, u) => sum + u.contribution, 0);
  const claimedRewards = inviteRewards.filter(r => r.claimed).reduce((sum, r) => sum + r.reward, 0);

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
              <Share2 className="w-5 h-5" />
              邀请裂变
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
              { id: "invite", label: "邀请分享", icon: Share2 },
              { id: "team", label: "我的团队", icon: Users },
              { id: "rewards", label: "奖励中心", icon: Gift },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
                  activeTab === tab.id
                    ? "bg-black text-[#CCFF00] shadow-sm"
                    : "text-black/40 hover:text-black/60"
                }`}
              >
                <tab.icon className="w-3 h-3" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">邀请总数</div>
              <div className="text-[16px] font-black font-mono text-black">{totalInvites}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">活跃成员</div>
              <div className="text-[16px] font-black font-mono text-black">{activeInvites}</div>
            </div>
            <div className="bg-white/80 rounded-xl p-2 shadow-sm border border-white">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">团队贡献</div>
              <div className="text-[16px] font-black font-mono text-black">{(totalContribution / 1000).toFixed(0)}K</div>
            </div>
            <div className="bg-white/40 rounded-xl p-2 shadow-sm border border-white/60">
              <div className="text-[11px] text-gray-600 font-bold mb-0.5">已获奖励</div>
              <div className="text-[16px] font-black font-mono text-black">{claimedRewards}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {activeTab === "invite" && (
          <>
            {/* Invite Code */}
            <div className={`${cardBg} rounded-2xl p-6 shadow-sm text-center`}>
              <h3 className={`text-sm font-black ${textColor} mb-3`}>我的邀请码</h3>
              <div className="bg-gradient-to-r from-[#CCFF00]/20 to-green-400/20 rounded-xl p-4 mb-4">
                <div className="text-3xl font-black font-mono text-black mb-2 tracking-wider">
                  {inviteCode}
                </div>
                <button
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 px-4 py-2 bg-black text-[#CCFF00] rounded-lg text-xs font-black"
                >
                  <Copy className="w-3 h-3" />
                  复制邀请码
                </button>
              </div>
              <button
                onClick={handleCopyLink}
                className="w-full py-3 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl font-black flex items-center justify-center gap-2"
              >
                <Link2 className="w-4 h-4" />
                复制邀请链接
              </button>
            </div>

            {/* Share Methods */}
            <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
              <h3 className={`text-sm font-black ${textColor} mb-3`}>分享方式</h3>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { id: "wechat", label: "微信", icon: "💬", color: "bg-green-500" },
                  { id: "moments", label: "朋友圈", icon: "🔗", color: "bg-blue-500" },
                  { id: "poster", label: "海报", icon: "🖼️", color: "bg-purple-500" },
                  { id: "qr", label: "二维码", icon: "📱", color: "bg-orange-500" },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => {
                      if (method.id === "poster") {
                        setShowPosterModal(true);
                      } else {
                        handleShare(method.label);
                      }
                    }}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl ${
                      isDarkMode ? "bg-white/5 hover:bg-white/10" : "bg-gray-50 hover:bg-gray-100"
                    } transition-all`}
                  >
                    <div className="text-2xl">{method.icon}</div>
                    <span className={`text-xs font-bold ${textColor}`}>{method.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Invite Benefits */}
            <div className={`${cardBg} rounded-2xl p-4 shadow-sm`}>
              <h3 className={`text-sm font-black ${textColor} mb-3 flex items-center gap-2`}>
                <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                邀请福利
              </h3>
              <div className="space-y-3">
                {[
                  { icon: Gift, text: "好友注册立得 100 W-Coin", color: "text-green-600" },
                  { icon: DollarSign, text: "好友消费获得 10% 分佣", color: "text-blue-600" },
                  { icon: Crown, text: "团队达标解锁专属权益", color: "text-purple-600" },
                  { icon: Award, text: "月度邀请榜单额外奖励", color: "text-orange-600" },
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${
                      isDarkMode ? "bg-white/5" : "bg-gray-50"
                    } flex items-center justify-center`}>
                      <benefit.icon className={`w-4 h-4 ${benefit.color}`} />
                    </div>
                    <span className={`text-sm ${textMuted}`}>{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "team" && (
          <div className="space-y-3">
            {invitedUsers.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${cardBg} rounded-2xl p-4 shadow-sm`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#CCFF00]/20 rounded-xl flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`text-sm font-bold ${textColor}`}>{user.name}</h3>
                      <span className="px-2 py-0.5 bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded text-[10px] text-black font-bold">
                        Lv.{user.level}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        user.status === "active"
                          ? "bg-green-500/20 text-green-600 border border-green-500/30"
                          : "bg-gray-500/20 text-gray-600 border border-gray-500/30"
                      }`}>
                        {user.status === "active" ? "活跃" : "不活跃"}
                      </span>
                    </div>
                    <div className={`text-xs ${textMuted}`}>
                      加入时间: {user.joinDate}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-black text-[#CCFF00]">
                      ¥{(user.contribution / 1000).toFixed(1)}K
                    </div>
                    <div className={`text-xs ${textMuted}`}>贡献值</div>
                  </div>
                </div>
              </motion.div>
            ))}

            {invitedUsers.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20">
                <Users className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-gray-500 font-bold">暂无团队成员</p>
                <p className="text-xs text-gray-400 mt-2">快去邀请好友加入吧！</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "rewards" && (
          <div className="space-y-3">
            {inviteRewards.map((reward) => (
              <motion.div
                key={reward.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${cardBg} rounded-2xl p-4 shadow-sm`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    reward.claimed ? "bg-gray-500/20" :
                    reward.current >= reward.target ? "bg-gradient-to-br from-[#CCFF00] to-green-400" :
                    "bg-[#CCFF00]/20"
                  }`}>
                    <Gift className={`w-6 h-6 ${
                      reward.claimed ? "text-gray-600" :
                      reward.current >= reward.target ? "text-black" :
                      "text-black"
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-sm font-bold ${textColor} mb-1`}>{reward.title}</h3>
                    <p className={`text-xs ${textMuted} mb-2`}>{reward.description}</p>
                    
                    {/* Progress */}
                    <div className="mb-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs ${textMuted}`}>
                          进度: {reward.current}/{reward.target}
                        </span>
                        <span className="text-xs font-bold text-[#CCFF00]">
                          +{reward.reward} W-Coin
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            reward.claimed ? "bg-gray-400" :
                            "bg-gradient-to-r from-[#CCFF00] to-green-400"
                          }`}
                          style={{ width: `${Math.min((reward.current / reward.target) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div>
                    {reward.claimed ? (
                      <div className="flex items-center gap-1 text-gray-500">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-xs font-bold">已领取</span>
                      </div>
                    ) : reward.current >= reward.target ? (
                      <button
                        onClick={() => handleClaimReward(reward)}
                        className="px-3 py-1.5 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-lg text-xs font-black"
                      >
                        领取
                      </button>
                    ) : (
                      <div className={`text-xs font-bold ${textMuted}`}>
                        还需{reward.target - reward.current}人
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Poster Modal */}
      <AnimatePresence>
        {showPosterModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
            onClick={() => setShowPosterModal(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              
              <h2 className="text-xl font-black text-black mb-4">邀请海报</h2>

              {/* Poster Preview */}
              <div className="bg-gradient-to-br from-[#CCFF00] to-green-400 rounded-2xl p-8 mb-6 text-center">
                <div className="text-4xl mb-4">🎁</div>
                <h3 className="text-2xl font-black text-black mb-2">
                  邀请好友，共享收益
                </h3>
                <p className="text-sm text-black/70 mb-6">
                  注册立得100 W-Coin<br />
                  消费分佣最高10%
                </p>
                <div className="bg-white rounded-xl p-4 inline-block">
                  <QrCode className="w-32 h-32 text-black" />
                  <div className="text-sm font-bold text-black mt-2">
                    扫码加入
                  </div>
                </div>
                <div className="mt-4 text-xs font-mono text-black">
                  邀请码: {inviteCode}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => toast.success("海报已保存")}
                  className="py-3 bg-black text-[#CCFF00] rounded-xl font-black flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  保存海报
                </button>
                <button
                  onClick={() => toast.success("海报已分享")}
                  className="py-3 bg-gradient-to-r from-[#CCFF00] to-[#A3FF00] text-black rounded-xl font-black flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  分享海报
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
