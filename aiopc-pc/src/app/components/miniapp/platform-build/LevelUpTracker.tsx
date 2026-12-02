/**
 * 等级晋升追踪器 - 显示G1-G5等级进度与晋升路径
 * 赛博朋克黄绿黑风格
 */
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  ChevronRight, X, Users, DollarSign,
  Check, Lock, Zap, Target, Crown, Star
} from "lucide-react";

const spring = { type: "spring", damping: 30, stiffness: 300 };

// ─── 等级定义 ────────────────────────────────────────────────
const levels = [
  {
    id: "G1", name: "平台总裁", role: "company",
    color: "#CCFF00", bg: "bg-[#CCFF00]", textOn: "text-black",
    badge: "👑",
    conditions: { directRecruit: 0, gmv: 0, teamSize: 0, custom: "平台创始人" },
    benefits: ["全平台分润配置权", "最高级别奖金", "G2-G5全部间推收益", "平台品牌共建权"],
    progress: 100, achieved: true,
    members: 1,
    reward: "¥无上限",
  },
  {
    id: "G2", name: "选品总监", role: "company",
    color: "#a855f7", bg: "bg-purple-500", textOn: "text-white",
    badge: "💎",
    conditions: { directRecruit: 3, gmv: 500, teamSize: 50, custom: "直招≥3名G3" },
    benefits: ["选品权限开放", "G3以下全部间推", "品牌大使资格", "年度峰会席位"],
    progress: 100, achieved: true,
    members: 8,
    reward: "¥8,000~¥50,000/月",
  },
  {
    id: "G3", name: "招商主席", role: "company",
    color: "#3b82f6", bg: "bg-blue-500", textOn: "text-white",
    badge: "🏆",
    conditions: { directRecruit: 5, gmv: 100, teamSize: 20, custom: "直招≥5名G4" },
    benefits: ["G4以下间推收益", "招商主席专享返利", "团队管理工具", "月度战略会议"],
    progress: 68, achieved: false,
    members: 45,
    currentGmv: 68, targetGmv: 100,
    currentTeam: 14, targetTeam: 20,
    currentDirect: 3, targetDirect: 5,
    reward: "¥3,000~¥15,000/月",
  },
  {
    id: "G4", name: "招商经理", role: "agent",
    color: "#f59e0b", bg: "bg-amber-500", textOn: "text-white",
    badge: "⭐",
    conditions: { directRecruit: 3, gmv: 10, teamSize: 5, custom: "单月GMV≥10万" },
    benefits: ["管理G5团队", "招商经理专属返利", "优先进货权", "季度奖金"],
    progress: 100, achieved: true,
    members: 1280,
    reward: "¥800~¥5,000/月",
  },
  {
    id: "G5", name: "招商专员", role: "agent",
    color: "#6b7280", bg: "bg-gray-500", textOn: "text-white",
    badge: "🌱",
    conditions: { directRecruit: 0, gmv: 0, teamSize: 0, custom: "实名认证+缴纳保证金" },
    benefits: ["基础分润权益", "个人招商奖励", "平台商城进货权", "话术素材库"],
    progress: 100, achieved: true,
    members: 23450,
    reward: "¥100~¥2,000/月",
  },
];

// ─── 晋升任务卡片 ────────────────────────────────────────────
function UpgradeTaskCard({ level }: { level: typeof levels[0] }) {
  if (level.achieved && !level.currentGmv) return null;

  const tasks = [
    { label: `直招G4 (${level.currentDirect}/${level.conditions.directRecruit}人)`, value: level.currentDirect!, max: level.conditions.directRecruit, pct: Math.min(100, ((level.currentDirect || 0) / level.conditions.directRecruit) * 100) },
    { label: `团队规模 (${level.currentTeam}/${level.targetTeam}人)`, value: level.currentTeam!, max: level.targetTeam!, pct: Math.min(100, ((level.currentTeam || 0) / (level.targetTeam || 1)) * 100) },
    { label: `累计GMV (${level.currentGmv}万/${level.targetGmv}万)`, value: level.currentGmv!, max: level.targetGmv!, pct: Math.min(100, ((level.currentGmv || 0) / (level.targetGmv || 1)) * 100) },
  ].filter(t => t.max > 0);

  return (
    <div className="bg-white rounded-2xl border-2 border-[#CCFF00] overflow-hidden shadow-sm">
      <div className="bg-[#CCFF00] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{level.badge}</span>
          <div>
            <p className="text-[12px] font-black text-black">距离 {level.name} 还差</p>
            <p className="text-[10px] text-black/60">完成以下任务即可晋升</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[18px] font-black text-black">{Math.round(level.progress)}%</p>
          <p className="text-[10px] text-black/60">完成度</p>
        </div>
      </div>
      <div className="p-4 space-y-3">
        {tasks.map((t, i) => (
          <div key={i}>
            <div className="flex items-center justify-between text-[11px] mb-1">
              <span className="text-gray-600 font-bold">{t.label}</span>
              <span className={`font-black ${t.pct >= 100 ? "text-green-600" : "text-black"}`}>{Math.round(t.pct)}%</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${t.pct >= 100 ? "bg-green-400" : "bg-[#CCFF00]"}`}
                initial={{ width: 0 }}
                animate={{ width: `${t.pct}%` }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
              />
            </div>
          </div>
        ))}
        <button
          onClick={() => toast.success("晋升申请已提交，等待审核")}
          className="w-full py-3 bg-black text-[#CCFF00] rounded-xl text-[12px] font-black flex items-center justify-center gap-2 active:scale-95 mt-2"
        >
          <Zap className="w-4 h-4" /> 申请晋升
        </button>
      </div>
    </div>
  );
}

// ─── 等级卡片 ────────────────────────────────────────────────
function LevelCard({ level, index, onClick }: { level: typeof levels[0]; index: number; onClick: () => void }) {
  const isInProgress = !level.achieved && level.progress > 0;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full text-left"
    >
      <div className={`rounded-2xl overflow-hidden border-2 ${level.achieved ? "border-gray-100" : isInProgress ? "border-[#CCFF00] animate-pulse" : "border-gray-100 opacity-70"}`}>
        {/* 顶部彩条 */}
        <div className="h-1.5 w-full" style={{ background: level.color }} />
        <div className="p-4 bg-white">
          <div className="flex items-start gap-3">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm ${level.bg}`}
            >
              {level.badge}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[15px] font-black text-black">{level.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: level.color + "20", color: level.color === "#CCFF00" ? "#000" : level.color }}>
                  {level.id}
                </span>
                {level.role === "company" ? (
                  <span className="text-[9px] px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full font-bold">公司</span>
                ) : (
                  <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-bold">招商</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-[10px] text-gray-400">
                <span className="flex items-center gap-1"><Users className="w-3 h-3" />{level.members.toLocaleString()}人</span>
                <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{level.reward}</span>
              </div>
            </div>
            <div className="flex-shrink-0 flex flex-col items-end gap-1">
              {level.achieved ? (
                <div className="w-7 h-7 rounded-full bg-[#CCFF00] flex items-center justify-center">
                  <Check className="w-4 h-4 text-black" />
                </div>
              ) : (
                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
              )}
              <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            </div>
          </div>

          {/* 进度条 */}
          {!level.achieved && (
            <div className="mt-3">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-gray-400">晋升进度</span>
                <span className="font-black text-black">{Math.round(level.progress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#CCFF00] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${level.progress}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.button>
  );
}

// ─── 等级详情抽屉 ────────────────────────────────────────────
function LevelDetailDrawer({ level, onClose }: { level: typeof levels[0]; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div className="relative w-full bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={spring}>
        <div className="p-5">
          {/* 等级标题 */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl ${level.bg} ${level.textOn} flex items-center justify-center text-2xl shadow-sm`}>
                {level.badge}
              </div>
              <div>
                <h2 className="font-black text-black text-[16px]">{level.name}</h2>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-gray-400">{level.id}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${level.achieved ? "bg-[#CCFF00] text-black" : "bg-gray-100 text-gray-500"} font-black`}>
                    {level.achieved ? "✓ 已解锁" : "未解锁"}
                  </span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 统计数据 */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-[10px] text-gray-400 mb-1 flex items-center gap-1"><Users className="w-3 h-3" />当前成员数</div>
              <div className="text-[18px] font-black text-black">{level.members.toLocaleString()}</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-[10px] text-gray-400 mb-1 flex items-center gap-1"><DollarSign className="w-3 h-3" />月收益区间</div>
              <div className="text-[13px] font-black text-black">{level.reward}</div>
            </div>
          </div>

          {/* 晋升条件 */}
          <div className="mb-4">
            <h3 className="text-[12px] font-black text-black mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" /> 晋升条件
            </h3>
            <div className="bg-gray-50 rounded-xl p-3 text-[12px] text-gray-600 space-y-1.5">
              <p>{level.conditions.custom}</p>
              {level.conditions.directRecruit > 0 && <p>• 直招 ≥ {level.conditions.directRecruit} 名下一级成员</p>}
              {level.conditions.teamSize > 0 && <p>• 团队规模 ≥ {level.conditions.teamSize} 人</p>}
              {level.conditions.gmv > 0 && <p>• 累计GMV ≥ {level.conditions.gmv}万元</p>}
            </div>
          </div>

          {/* 等级权益 */}
          <div className="mb-5">
            <h3 className="text-[12px] font-black text-black mb-2 flex items-center gap-2">
              <Star className="w-4 h-4" /> 等级权益
            </h3>
            <div className="space-y-2">
              {level.benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                  <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ background: level.color + "30" }}>
                    <Check className="w-5 h-5 p-1" style={{ color: level.color === "#CCFF00" ? "#000" : level.color }} />
                  </div>
                  <span className="text-[12px] text-gray-700 font-bold">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => { onClose(); toast.info("查看该等级的招商人员"); }}
              className="flex-1 py-3 border border-gray-200 rounded-xl text-[13px] font-bold text-gray-600 flex items-center justify-center gap-1"
            >
              <Users className="w-4 h-4" /> 查看成员
            </button>
            {!level.achieved && (
              <button
                onClick={() => { onClose(); toast.success("晋升申请已提交"); }}
                className="flex-1 py-3 bg-black text-[#CCFF00] rounded-xl text-[13px] font-black flex items-center justify-center gap-1"
              >
                <Zap className="w-4 h-4" /> 申请晋升
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── 主组件 ────────────────────────────────────────────────────
export function LevelUpTracker({ onBack }: { onBack: () => void }) {
  const [selectedLevel, setSelectedLevel] = useState<typeof levels[0] | null>(null);

  const inProgressLevel = levels.find(l => !l.achieved && l.progress > 0);
  const unlockedCount = levels.filter(l => l.achieved).length;

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Header */}
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-5 flex-shrink-0 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center active:scale-90">
              <ChevronRight className="w-4 h-4 rotate-180 text-black" />
            </button>
            <div>
              <h1 className="text-[16px] font-black text-black">等级晋升追踪</h1>
              <p className="text-[10px] text-black/60">G1-G5 全路径晋升进度</p>
            </div>
          </div>
          {/* 总进度 */}
          <div className="bg-black/10 rounded-2xl p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-black/70">等级解锁进度</span>
              <span className="text-[13px] font-black text-black">{unlockedCount}/5</span>
            </div>
            <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-black rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / 5) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
            <div className="flex justify-between mt-2">
              {levels.map(l => (
                <div key={l.id} className={`flex flex-col items-center gap-0.5`}>
                  <div className={`w-5 h-5 rounded-full text-[9px] font-black flex items-center justify-center ${l.achieved ? "bg-black text-[#CCFF00]" : "bg-black/20 text-black/50"}`}>
                    {l.achieved ? "✓" : l.id.slice(1)}
                  </div>
                  <span className="text-[8px] text-black/50">{l.name.slice(0, 2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 space-y-3 pb-6 no-scrollbar">
        {/* 当前晋升任务 */}
        {inProgressLevel && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
            <UpgradeTaskCard level={inProgressLevel} />
          </motion.div>
        )}

        {/* 等级体系 */}
        <h3 className="text-[12px] font-black text-gray-400 px-1 pt-1">全部等级</h3>
        {levels.map((level, i) => (
          <LevelCard
            key={level.id}
            level={level}
            index={i}
            onClick={() => setSelectedLevel(level)}
          />
        ))}

        {/* 底部说明 */}
        <div className="bg-black rounded-2xl p-4 space-y-2">
          <h4 className="text-[#CCFF00] text-[12px] font-black flex items-center gap-2">
            <Crown className="w-4 h-4" /> 晋升说明
          </h4>
          <p className="text-gray-400 text-[10px]">• G1-G3 为公司角色，由平台总裁任命</p>
          <p className="text-gray-400 text-[10px]">• G4-G5 为招商等级，满足条件自动晋升</p>
          <p className="text-gray-400 text-[10px]">• 晋升申请需提交至上级审核，3个工作日内处理</p>
          <p className="text-gray-400 text-[10px]">• 降级规则：连续2个月不达标自动降级</p>
        </div>
      </div>

      {/* 详情抽屉 */}
      <AnimatePresence>
        {selectedLevel && (
          <LevelDetailDrawer level={selectedLevel} onClose={() => setSelectedLevel(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}