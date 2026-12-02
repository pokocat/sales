/**
 * Boss养成定制面板 - 18级养成体系（已修复）
 * 包含：核心能力雷达图、W-Coin资产、晋级卡片、Boss形象、小秘团队
 */

import { useState } from "react";
import { motion } from "motion/react";
import {
  Crown,
  TrendingUp,
  Star,
  Lock,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Trophy,
  Target,
  Rocket,
  Brain,
} from "lucide-react";
import {
  BOSS_LEVELS,
  getLevelConfig,
  getNextLevelConfig,
  calculateUpgradeProgress,
  ROLE_ABILITY_WEIGHTS,
  ROLE_VALUE_WEIGHTS,
  getAbilityDescription,
  getValueDescription,
  REALM_CLASSIFICATION,
  type WorkspaceRole,
  type LevelConfig,
} from "../../config/bossLevelConfig";

interface BossCustomizationPanelProps {
  workspaceRole: WorkspaceRole;
  onBack: () => void;
}

export function BossCustomizationPanel({ workspaceRole, onBack }: BossCustomizationPanelProps) {
  // 当前Boss数据（模拟数据，实际应从状态管理获取）
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentWCoin, setCurrentWCoin] = useState(100);
  const [currentAbilities] = useState({
    learning: 10,
    cognition: 10,
    creativity: 5,
    leadership: 5,
    organization: 5,
    execution: 10,
  });

  // Tab切换
  const [activeTab, setActiveTab] = useState<"boss" | "secretary">("boss");

  // 获取当前和下一级配置
  const currentConfig = getLevelConfig(currentLevel);
  const nextConfig = getNextLevelConfig(currentLevel);
  const upgradeProgress = calculateUpgradeProgress(currentWCoin, currentLevel);

  // 能力描述
  const abilityDescriptions = getAbilityDescription(workspaceRole);
  const valueDescriptions = getValueDescription(workspaceRole);

  // 六边形雷达图数据
  const radarData = [
    { label: "学习力", value: currentAbilities.learning, max: 100 },
    { label: "认知力", value: currentAbilities.cognition, max: 100 },
    { label: "创造力", value: currentAbilities.creativity, max: 100 },
    { label: "领导力", value: currentAbilities.leadership, max: 100 },
    { label: "组织力", value: currentAbilities.organization, max: 100 },
    { label: "执行力", value: currentAbilities.execution, max: 100 },
  ];

  // 简化的雷达图渲染（使用进度条代替复杂的SVG）
  const renderRadarChart = () => {
    return (
      <div className="space-y-3">
        {radarData.map((item, index) => {
          const abilityKey = ['learning', 'cognition', 'creativity', 'leadership', 'organization', 'execution'][index] as keyof typeof currentAbilities;
          const nextThreshold = nextConfig?.abilityThresholds[abilityKey] || 100;
          const isReached = item.value >= nextThreshold;

          return (
            <div key={item.label} className="relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold text-gray-900">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono font-bold text-gray-600">
                    {item.value}/{nextThreshold}
                  </span>
                  {isReached && (
                    <Check className="w-3 h-3 text-[#CCFF00]" />
                  )}
                </div>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / nextThreshold) * 100}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`h-full rounded-full ${
                    isReached
                      ? "bg-gradient-to-r from-[#CCFF00] to-[#00FF9D]"
                      : "bg-gradient-to-r from-gray-300 to-gray-400"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 渲染晋级卡片
  const renderLevelCard = (config: LevelConfig, status: "achieved" | "current" | "locked") => {
    const realmColor = Object.values(REALM_CLASSIFICATION).find(realm =>
      realm.levels.includes(config.level)
    )?.color || "#CCFF00";

    return (
      <motion.div
        key={config.level}
        className={`min-w-[280px] h-[420px] rounded-[24px] p-5 relative overflow-hidden ${
          status === "achieved"
            ? "bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 opacity-80"
            : status === "current"
            ? "bg-gradient-to-br from-black to-gray-900 border-2 border-[#CCFF00] shadow-[0_0_30px_rgba(204,255,0,0.3)]"
            : "bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 opacity-50"
        }`}
      >
        {/* 状态徽章 */}
        <div className="absolute top-4 right-4">
          {status === "achieved" && (
            <div className="px-2 py-1 rounded-full bg-[#CCFF00] border border-black/10 flex items-center gap-1">
              <Check className="w-3 h-3 text-black" />
              <span className="text-[8px] font-black text-black">已达成</span>
            </div>
          )}
          {status === "current" && (
            <div className="px-2 py-1 rounded-full bg-[#CCFF00] border border-[#CCFF00]/30 flex items-center gap-1 animate-pulse">
              <Target className="w-3 h-3 text-black" />
              <span className="text-[8px] font-black text-black">当前目标</span>
            </div>
          )}
          {status === "locked" && (
            <div className="px-2 py-1 rounded-full bg-gray-700 border border-gray-600 flex items-center gap-1">
              <Lock className="w-3 h-3 text-gray-400" />
              <span className="text-[8px] font-black text-gray-400">未解锁</span>
            </div>
          )}
        </div>

        {/* 等级标题 */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: realmColor }}
            >
              <span className="text-sm font-black text-black">Lv.{config.level}</span>
            </div>
            <div className="flex-1">
              <h3
                className={`text-sm font-black leading-none mb-0.5 ${
                  status === "achieved" ? "text-gray-600" : "text-white"
                }`}
              >
                {config.title}
              </h3>
              <p
                className={`text-[9px] font-medium leading-none ${
                  status === "achieved" ? "text-gray-400" : "text-gray-400"
                }`}
              >
                {config.subtitle}
              </p>
            </div>
          </div>
          <div className="px-2 py-1 rounded-lg bg-black/20 border border-white/10 inline-block">
            <span className="text-[8px] font-bold text-gray-300">{config.businessTitle}</span>
          </div>
        </div>

        {/* 核心能力考核 */}
        <div className="mb-4">
          <div className="flex items-center gap-1 mb-2">
            <Brain className="w-3 h-3 text-[#CCFF00]" />
            <span className="text-[9px] font-black text-white">核心能力考核</span>
          </div>
          <div className="space-y-1.5">
            {Object.entries(config.abilityThresholds).map(([key, threshold]) => {
              const current = currentAbilities[key as keyof typeof currentAbilities];
              const progress = status === "achieved" ? 100 : status === "current" ? (current / threshold) * 100 : 0;

              return (
                <div key={key} className="flex items-center gap-2">
                  <span className="text-[8px] font-medium text-gray-400 w-12">{key}</span>
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#CCFF00] to-[#00FF9D] rounded-full"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                  <span className="text-[8px] font-mono text-gray-500">
                    {status === "achieved" ? threshold : current}/{threshold}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 价值产出考核 */}
        <div className="mb-4">
          <div className="flex items-center gap-1 mb-2">
            <TrendingUp className="w-3 h-3 text-[#CCFF00]" />
            <span className="text-[9px] font-black text-white">综合价值产出</span>
          </div>
          <div className="space-y-1.5">
            {config.valueRequirements.slice(0, 3).map((req, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className={`mt-0.5 w-3 h-3 rounded-full border-2 flex items-center justify-center ${
                  status === "achieved"
                    ? "border-[#CCFF00] bg-[#CCFF00]"
                    : "border-gray-600 bg-transparent"
                }`}>
                  {status === "achieved" && <Check className="w-2 h-2 text-black" />}
                </div>
                <span className="text-[8px] font-medium text-gray-300 leading-tight flex-1">
                  {req.description}
                </span>
              </div>
            ))}
            {config.valueRequirements.length > 3 && (
              <p className="text-[7px] text-gray-500 text-right">
                +{config.valueRequirements.length - 3} 项考核...
              </p>
            )}
          </div>
        </div>

        {/* 解锁特权 */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="p-2 rounded-lg bg-black/40 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-1 mb-1">
              <Sparkles className="w-2.5 h-2.5 text-[#CCFF00]" />
              <span className="text-[8px] font-black text-[#CCFF00]">解锁特权</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {config.privileges.slice(0, 2).map((privilege, idx) => (
                <span
                  key={idx}
                  className="text-[7px] font-medium text-gray-300 px-1.5 py-0.5 rounded bg-white/5"
                >
                  {privilege}
                </span>
              ))}
              {config.privileges.length > 2 && (
                <span className="text-[7px] text-gray-500">+{config.privileges.length - 2}</span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto no-scrollbar">
      {/* 顶部导航 */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-black hover:text-gray-600 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-bold">返回</span>
          </button>
          <h1 className="text-base font-black text-black">Boss养成定制</h1>
          <div className="w-16"></div> {/* Spacer */}
        </div>
      </div>

      {/* W-Coin资产卡 */}
      <div className="p-4">
        <div className="relative bg-gradient-to-br from-black to-gray-900 rounded-[24px] p-5 border border-[#CCFF00]/20 shadow-[0_0_30px_rgba(204,255,0,0.1)] overflow-hidden">
          {/* 装饰背景 */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00]/5 rounded-full blur-3xl"></div>

          {/* 当前等级徽章 */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center border-2"
              style={{
                backgroundColor: Object.values(REALM_CLASSIFICATION).find(realm =>
                  realm.levels.includes(currentLevel)
                )?.color || "#CCFF00",
                borderColor: "rgba(0,0,0,0.1)",
              }}
            >
              <Crown className="w-6 h-6 text-black" />
            </div>
            <div className="flex-1">
              <h2 className="text-sm font-black text-white leading-none mb-1">
                {currentConfig?.title}
              </h2>
              <p className="text-[9px] text-gray-400 font-medium leading-none">
                Lv.{currentLevel} · {currentConfig?.subtitle}
              </p>
            </div>
            <div className="text-right">
              <div className="text-[9px] text-gray-400 font-medium mb-0.5">全网排名</div>
              <div className="text-sm font-black text-[#CCFF00]">#1,234</div>
            </div>
          </div>

          {/* W-Coin资产 */}
          <div className="bg-black/30 rounded-xl p-4 border border-white/10 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-gray-400 font-medium">累计财富资产库</span>
              <Star className="w-4 h-4 text-[#CCFF00]" />
            </div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-black text-white font-mono">{currentWCoin.toLocaleString()}</span>
              <span className="text-xs font-bold text-[#CCFF00]">W-Coin</span>
            </div>
            <div className="flex items-center gap-4 text-[9px]">
              <span className="text-gray-400">今日收益 <span className="text-[#00FF9D] font-bold">+50</span></span>
              <span className="text-gray-400">待结算 <span className="text-yellow-400 font-bold">150</span></span>
            </div>
          </div>

          {/* 升级进度 */}
          {nextConfig && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] text-gray-400 font-medium">
                  距离 Lv.{nextConfig.level} {nextConfig.title}
                </span>
                <span className="text-[9px] font-mono font-bold text-[#CCFF00]">
                  {upgradeProgress.toFixed(0)}%
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${upgradeProgress}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-to-r from-[#CCFF00] to-[#00FF9D] rounded-full"
                />
              </div>
              <p className="text-[8px] text-gray-500 mt-1">
                W-Coin产出将1:1同步计入晋级卡片的「商业变现」指标
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 核心能力雷达图 */}
      <div className="px-4 pb-4">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-[24px] p-5 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-black flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#CCFF00]" />
              核心能力指数
            </h3>
            <span className="text-[9px] text-gray-500 font-medium">
              适配{workspaceRole === "platform" ? "平台" : workspaceRole === "supplier" ? "供应商" : workspaceRole === "agent" ? "渠道商" : "SaaS"}身份
            </span>
          </div>
          {renderRadarChart()}
        </div>
      </div>

      {/* 晋级之路 - 横向滑动卡片 */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <Trophy className="w-4 h-4 text-[#CCFF00]" />
          <h3 className="text-sm font-black text-black">晋级之路</h3>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>
        <p className="text-[9px] text-gray-500 mb-3 font-medium">
          <span className="text-black font-bold">晋级公式:</span> 核心能力指数达标 + 价值考核满足
        </p>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-4 pb-2">
            {BOSS_LEVELS.map((config) => {
              let status: "achieved" | "current" | "locked" = "locked";
              if (config.level < currentLevel) status = "achieved";
              if (config.level === currentLevel) status = "current";
              if (config.level === currentLevel + 1) status = "current"; // 下一级也显示为当前目标

              return renderLevelCard(config, status);
            })}
          </div>
        </div>
        <p className="text-[8px] text-gray-400 text-center mt-3">
          ← 左右滑动查看18级完整晋升路径 →
        </p>
      </div>

      {/* Boss形象与小秘团队 */}
      <div className="px-4 pb-6">
        <div className="bg-gradient-to-br from-black to-gray-900 rounded-[24px] p-5 border border-[#CCFF00]/20">
          {/* Tab切换 */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveTab("boss")}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "boss"
                  ? "bg-[#CCFF00] text-black"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              Boss形象定制
            </button>
            <button
              onClick={() => setActiveTab("secretary")}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "secretary"
                  ? "bg-[#CCFF00] text-black"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              小秘团队招募
            </button>
          </div>

          {/* Boss形象列表 */}
          {activeTab === "boss" && (
            <div className="space-y-3">
              {BOSS_LEVELS.map((config) => {
                const isUnlocked = config.level <= currentLevel;
                return (
                  <div
                    key={config.level}
                    className={`p-3 rounded-xl border transition-all ${
                      isUnlocked
                        ? "bg-white/5 border-[#CCFF00]/30 hover:bg-white/10"
                        : "bg-white/5 border-white/10 opacity-40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        isUnlocked ? "bg-[#CCFF00]" : "bg-gray-700"
                      }`}>
                        {isUnlocked ? (
                          <Sparkles className="w-6 h-6 text-black" />
                        ) : (
                          <Lock className="w-6 h-6 text-gray-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xs font-black text-white leading-none mb-1">
                          {config.bossAppearance.name}
                        </h4>
                        <p className="text-[9px] text-gray-400 leading-tight">
                          {config.bossAppearance.description}
                        </p>
                      </div>
                      {!isUnlocked && (
                        <div className="px-2 py-1 rounded-lg bg-gray-800 border border-gray-700">
                          <span className="text-[8px] font-bold text-gray-400">Lv.{config.level}解锁</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 小秘团队列表 */}
          {activeTab === "secretary" && (
            <div className="space-y-3">
              {BOSS_LEVELS.map((config) => {
                const isUnlocked = config.level <= currentLevel;
                return (
                  <div
                    key={config.level}
                    className={`p-3 rounded-xl border transition-all ${
                      isUnlocked
                        ? "bg-white/5 border-[#CCFF00]/30 hover:bg-white/10"
                        : "bg-white/5 border-white/10 opacity-40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        isUnlocked ? "bg-[#00FF9D]" : "bg-gray-700"
                      }`}>
                        {isUnlocked ? (
                          <Rocket className="w-6 h-6 text-black" />
                        ) : (
                          <Lock className="w-6 h-6 text-gray-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-xs font-black text-white leading-none">
                            {config.secretaryRole.name}
                          </h4>
                          <span className="px-1.5 py-0.5 rounded bg-[#CCFF00]/20 text-[#CCFF00] text-[7px] font-bold">
                            {config.secretaryRole.ability}
                          </span>
                        </div>
                        <p className="text-[9px] text-gray-400 leading-tight">
                          {config.secretaryRole.description}
                        </p>
                      </div>
                      {!isUnlocked && (
                        <div className="px-2 py-1 rounded-lg bg-gray-800 border border-gray-700">
                          <span className="text-[8px] font-bold text-gray-400">Lv.{config.level}解锁</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}