import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight, Layers, Calendar, Palette, BookOpen, Settings,
  Users, TrendingUp, Zap, Crown, Award, ArrowRight
} from "lucide-react";
import { PlatformMode } from "./platform-build/PlatformMode";
import { OperationRhythm } from "./platform-build/OperationRhythm";
import { BrandDecoration } from "./platform-build/BrandDecoration";
import { ContentEmpower } from "./platform-build/ContentEmpower";
import { SystemSettings } from "./platform-build/SystemSettings";
import { LevelUpTracker } from "./platform-build/LevelUpTracker";
import { useDistributionLevels } from "./context/LevelContext";

// ─── 子模块配置 ──────────────────────────────────────────────────
const modules = [
  {
    id: "mode",
    title: "模式配置",
    subtitle: "分销模式 · 等级体系 · 招募礼包",
    icon: Layers,
    emoji: "🏗️",
    color: "#CCFF00",
    tags: ["分销模式", "D1-D5", "礼包管理"],
    stats: [
      { label: "等级数", value: "5" },
      { label: "分销模式", value: "多级" },
      { label: "礼包数", value: "3" },
    ],
  },
  {
    id: "rhythm",
    title: "操盘节奏",
    subtitle: "活动日历 · 活动管理 · 模板库 · 数据分析",
    icon: Calendar,
    emoji: "📅",
    color: "#a855f7",
    tags: ["日历视图", "活动管理", "ROI分析"],
    stats: [
      { label: "本月活动", value: "3" },
      { label: "模板数", value: "5" },
      { label: "累计GMV", value: "128万" },
    ],
  },
  {
    id: "brand",
    title: "品牌装修",
    subtitle: "品牌信息 · 主题配色 · 素材中心 · 效果预览",
    icon: Palette,
    emoji: "🎨",
    color: "#3b82f6",
    tags: ["品牌识别", "主题配色", "素材库"],
    stats: [
      { label: "当前主题", value: "赛博" },
      { label: "素材数", value: "8" },
      { label: "完成度", value: "85%" },
    ],
  },
  {
    id: "content",
    title: "内容赋能",
    subtitle: "公告管理 · 培训课程（视频）· 话术模板",
    icon: BookOpen,
    emoji: "📚",
    color: "#f59e0b",
    tags: ["公告通知", "视频课程", "话术库"],
    stats: [
      { label: "课程数", value: "3" },
      { label: "公告数", value: "4" },
      { label: "话术模板", value: "6" },
    ],
  },
  {
    id: "settings",
    title: "系统设置",
    subtitle: "基础设置 · 支付配置 · 通知设置 · 安全策略",
    icon: Settings,
    emoji: "⚙️",
    color: "#6b7280",
    tags: ["基础配置", "支付接入", "安全防护"],
    stats: [
      { label: "支付方式", value: "2" },
      { label: "通知渠道", value: "3" },
      { label: "安全等级", value: "高" },
    ],
  },
  {
    id: "levelup",
    title: "等级晋升追踪",
    subtitle: "G1-G5晋升路径 · 任务进度 · 成员分布",
    icon: Award,
    emoji: "🏆",
    color: "#10b981",
    tags: ["晋升进度", "成员分布", "任务追踪"],
    stats: [
      { label: "当前进度", value: "G3 68%" },
      { label: "团队成员", value: "14/20" },
      { label: "GMV达成", value: "68%↑" },
    ],
  },
];

type ModuleId = "mode" | "rhythm" | "brand" | "content" | "settings" | "levelup";

// ─── 快捷操作区 ──────────────────────────────────────────────────
function QuickActions({ onNavigate }: { onNavigate: (id: ModuleId) => void }) {
  const shortcuts = [
    { id: "mode" as ModuleId, icon: "🏗️", label: "模式配置", color: "bg-[#CCFF00]", textColor: "text-black" },
    { id: "rhythm" as ModuleId, icon: "📅", label: "操盘节奏", color: "bg-purple-500", textColor: "text-white" },
    { id: "brand" as ModuleId, icon: "🎨", label: "品牌装修", color: "bg-blue-500", textColor: "text-white" },
    { id: "content" as ModuleId, icon: "📚", label: "内容赋能", color: "bg-amber-500", textColor: "text-white" },
    { id: "settings" as ModuleId, icon: "⚙️", label: "系统设置", color: "bg-gray-500", textColor: "text-white" },
    { id: "levelup" as ModuleId, icon: "🏆", label: "晋升追踪", color: "bg-emerald-500", textColor: "text-white" },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {shortcuts.map((s, i) => (
        <motion.button
          key={s.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => onNavigate(s.id)}
          className="flex flex-col items-center gap-1.5 py-3 bg-white rounded-2xl border border-gray-100 shadow-sm active:shadow-none"
        >
          <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-xl shadow-sm`}>
            {s.icon}
          </div>
          <span className="text-[10px] font-black text-gray-700">{s.label}</span>
        </motion.button>
      ))}
    </div>
  );
}

// ─── 数据概览卡 ──────────────────────────────────────────────────
function PlatformOverview() {
  const stats = [
    { label: "平台成员", value: "10.5万", sub: "+1,280 本月", icon: Users, trend: "up" },
    { label: "月度GMV", value: "128.5万", sub: "+18.5%", icon: TrendingUp, trend: "up" },
    { label: "活动数", value: "5", sub: "本月", icon: Calendar, trend: "neutral" },
    { label: "招募转化", value: "23.4%", sub: "+2.1%", icon: Zap, trend: "up" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center">
              <s.icon className="w-4 h-4 text-gray-500" />
            </div>
            {s.trend === "up" && (
              <span className="text-[10px] text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded-full">↑</span>
            )}
          </div>
          <div className="text-[18px] font-black text-black">{s.value}</div>
          <div className="text-[10px] text-gray-400">{s.label}</div>
          <div className="text-[10px] text-green-600 font-bold mt-0.5">{s.sub}</div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── 模块卡片 ─────────────────────────────────────────────────
function ModuleCard({
  mod,
  index,
  onClick,
}: {
  mod: typeof modules[0];
  index: number;
  onClick: () => void;
}) {
  const Icon = mod.icon;

  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: "spring", damping: 30, stiffness: 300 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm text-left"
    >
      {/* 彩色顶部条 */}
      <div className="h-1.5 w-full" style={{ background: mod.color }} />

      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-sm"
            style={{ background: mod.color + "25" }}
          >
            {mod.emoji}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-black text-black">{mod.title}</h3>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
            <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">{mod.subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-2.5">
          {mod.stats.map((s, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-2 text-center">
              <div className="text-[12px] font-black text-black">{s.value}</div>
              <div className="text-[9px] text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {mod.tags.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] px-2 py-0.5 rounded-full font-bold"
              style={{ background: mod.color + "18", color: mod.color === "#CCFF00" ? "#555" : mod.color }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

// ─── 主组件 ──────────────────────────────────────────────────────
interface MiniPlatformBuildProps {
  onBack: () => void;
  onNavigate?: (page: string, params?: any) => void;
}

export function MiniPlatformBuild({ onBack, onNavigate }: MiniPlatformBuildProps) {
  // 默认打开"平台模式"（mode），而不是显示模块列表
  const [activeModule, setActiveModule] = useState<ModuleId | null>("mode");
  const { levels: distributionLevels, updateLevel } = useDistributionLevels();

  // 创建一个兼容的levels数组格式
  const [levelsState, setLevelsState] = useState(() =>
    distributionLevels.map((level, index) => ({
      id: String(index + 1),
      name: level.name,
      minRevenue: 0,
      commissionRate: 100 - level.discount,
      color: level.bgColor,
      iconName: 'Star',
      roleCategory: level.role,
      upgradeCondition: level.conditions,
      directCommission: 100 - level.discount,
    }))
  );

  const renderModule = () => {
    // 平台模式作为默认页面，返回时直接退出到工作台
    // 其他模块返回时回到模块列表
    const handleBack = () => {
      if (activeModule === "mode") {
        onBack(); // 平台模式直接返回工作台
      } else {
        setActiveModule(null); // 其他模块返回模块列表
      }
    };

    switch (activeModule) {
      case "mode":
        return <PlatformMode
          onBack={handleBack}
          levels={levelsState}
          onUpdateLevels={setLevelsState}
          purchaseProducts={[]}
          onNavigate={(page) => onNavigate?.(page)}
        />;
      case "rhythm":  return <OperationRhythm onBack={handleBack} />;
      case "brand":   return <BrandDecoration onBack={handleBack} />;
      case "content": return <ContentEmpower onBack={handleBack} />;
      case "settings":return <SystemSettings onBack={handleBack} />;
      case "levelup": return <LevelUpTracker onBack={handleBack} />;
      default: return null;
    }
  };

  if (activeModule) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModule}
          className="h-full"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
        >
          {renderModule()}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* ─── Header ───────────────────────────────────────────── */}
      <div className="bg-[#CCFF00] rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-44 h-44 bg-white/20 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/20 rounded-full blur-xl -ml-6 -mb-6 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center active:scale-90 transition-all"
            >
              <ChevronRight className="w-4 h-4 rotate-180 text-black" />
            </button>
            <div className="flex-1">
              <h1 className="text-[18px] font-black text-black">平台建设</h1>
              <p className="text-[11px] text-black/60">配置平台运营体系与基础设施</p>
            </div>
            <div className="bg-black text-[#CCFF00] px-3 py-1.5 rounded-full text-[10px] font-black">
              G1 专属
            </div>
          </div>

          {/* 平台总览数字 */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { icon: Crown, label: "等级", value: "G1-G5" },
              { icon: Users, label: "总成员", value: "10.5万" },
              { icon: TrendingUp, label: "月GMV", value: "128万" },
              { icon: Zap, label: "活跃率", value: "78%" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-black/10 rounded-xl p-2 text-center"
              >
                <item.icon className="w-3.5 h-3.5 mx-auto mb-0.5 text-black/70" />
                <div className="text-[11px] font-black text-black">{item.value}</div>
                <div className="text-[9px] text-black/60">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── 内容区 ──────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 space-y-4 pb-6 no-scrollbar">

        {/* 快捷入口 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[12px] font-black text-gray-700">快捷入口</h2>
            <span className="text-[10px] text-gray-400">6个子模块</span>
          </div>
          <QuickActions onNavigate={setActiveModule} />
        </div>

        {/* 平台数据概览 */}
        <div>
          <h2 className="text-[12px] font-black text-gray-700 mb-2">平台数据概览</h2>
          <PlatformOverview />
        </div>

        {/* 晋升追踪快速卡 */}
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveModule("levelup")}
          className="w-full bg-black rounded-2xl p-4 text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏆</span>
              <div>
                <p className="text-[13px] font-black text-[#CCFF00]">G3 招商主席 · 晋升进行中</p>
                <p className="text-[10px] text-gray-400">完成以下任务可晋升</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#CCFF00]" />
          </div>
          <div className="space-y-1.5">
            {[
              { label: "直招G4", pct: 60 },
              { label: "团队规模", pct: 70 },
              { label: "累计GMV", pct: 68 },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 w-14 flex-shrink-0">{t.label}</span>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#CCFF00] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${t.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                  />
                </div>
                <span className="text-[10px] font-bold text-[#CCFF00] w-8 text-right">{t.pct}%</span>
              </div>
            ))}
          </div>
        </motion.button>

        {/* 模块卡片列表 */}
        <div>
          <h2 className="text-[12px] font-black text-gray-700 mb-2">全部模块</h2>
          <div className="space-y-3">
            {modules.map((mod, i) => (
              <ModuleCard
                key={mod.id}
                mod={mod}
                index={i}
                onClick={() => setActiveModule(mod.id as ModuleId)}
              />
            ))}
          </div>
        </div>

        {/* 权限说明 */}
        <div className="bg-gray-100 rounded-2xl p-4 text-center">
          <p className="text-[11px] font-black text-gray-600">🔒 权限说明</p>
          <p className="text-[10px] text-gray-400 mt-1">G1 完整配置权 · G2/G3 可查看无法修改核心配置</p>
        </div>
      </div>
    </div>
  );
}
