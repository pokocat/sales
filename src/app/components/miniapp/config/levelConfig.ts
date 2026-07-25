/**
 * 等级配置统一管理
 * - D1-D5：渠道代理体系（平台模式）
 * - G1-G5：分润等级体系（分润配置）
 */

// ============================================================
// D1-D5 渠道代理体系配置（平台模式）
// ============================================================

export interface DistributionLevel {
  id: string;
  name: string;
  code: string;
  role: "company" | "agent";

  // 颜色系统（赛博朋克黄绿黑主题）
  color: string;
  bgColor: string;
  textColor: string;
  gradientFrom: string;
  gradientTo: string;
  borderColor: string;
  glowColor: string;

  // 业务配置
  discount: number;
  team: string;
  conditions: string;
  benefits: string;

  // 图标
  icon: string;
  emoji: string;
}

export const DISTRIBUTION_LEVELS: DistributionLevel[] = [
  {
    id: "D1",
    name: "创始人",
    code: "Founder",
    role: "company",

    color: "#CCFF00",
    bgColor: "bg-[#CCFF00]",
    textColor: "text-black",
    gradientFrom: "from-[#CCFF00]",
    gradientTo: "to-[#FFD700]",
    borderColor: "border-[#CCFF00]",
    glowColor: "shadow-[0_0_20px_rgba(204,255,0,0.5)]",

    discount: 50,
    team: "全平台",
    conditions: "平台创始人/股东",
    benefits: "最高分润权益 · 全平台配置权限 · 战略决策权",
    icon: "👑",
    emoji: "⚡",
  },
  {
    id: "D2",
    name: "核心合伙人",
    code: "Core Partner",
    role: "company",

    color: "#a855f7",
    bgColor: "bg-purple-500",
    textColor: "text-white",
    gradientFrom: "from-purple-500",
    gradientTo: "to-purple-600",
    borderColor: "border-purple-500",
    glowColor: "shadow-[0_0_15px_rgba(168,85,247,0.4)]",

    discount: 60,
    team: "≥100人",
    conditions: "公司核心管理层",
    benefits: "核心分润权益 · 业务管理权限 · 战略参与权",
    icon: "💎",
    emoji: "🔮",
  },
  {
    id: "D3",
    name: "事业合伙人",
    code: "Business Partner",
    role: "company",

    color: "#3b82f6",
    bgColor: "bg-blue-500",
    textColor: "text-white",
    gradientFrom: "from-blue-500",
    gradientTo: "to-blue-600",
    borderColor: "border-blue-500",
    glowColor: "shadow-[0_0_15px_rgba(59,130,246,0.4)]",

    discount: 70,
    team: "≥50人",
    conditions: "事业部/大区负责人",
    benefits: "事业部分润 · 区域管理权 · 团队激励权",
    icon: "🏆",
    emoji: "🌟",
  },
  {
    id: "D4",
    name: "分公司负责人",
    code: "Branch Director",
    role: "agent",

    color: "#f59e0b",
    bgColor: "bg-amber-500",
    textColor: "text-white",
    gradientFrom: "from-amber-500",
    gradientTo: "to-amber-600",
    borderColor: "border-amber-500",
    glowColor: "shadow-[0_0_12px_rgba(245,158,11,0.3)]",

    discount: 80,
    team: "≥20人",
    conditions: "分公司全面管理者",
    benefits: "分公司经营权 · 独家代理权 · 招募管理权",
    icon: "📊",
    emoji: "🔥",
  },
  {
    id: "D5",
    name: "分公司合伙人",
    code: "Branch Partner",
    role: "agent",

    color: "#10b981",
    bgColor: "bg-emerald-500",
    textColor: "text-white",
    gradientFrom: "from-emerald-500",
    gradientTo: "to-emerald-600",
    borderColor: "border-emerald-500",
    glowColor: "shadow-[0_0_10px_rgba(16,185,129,0.3)]",

    discount: 88,
    team: "≥5人",
    conditions: "分公司合伙股东",
    benefits: "分公司分红权 · 区域代理权 · 团队招募权",
    icon: "🌱",
    emoji: "✨",
  },
];

// ============================================================
// G1-G5 分润等级体系配置（分润配置）
// ============================================================

export interface ProfitLevel {
  id: string;
  name: string;
  code: string;
  role: "company" | "agent";

  // 颜色系统（赛博朋克黄绿黑主题）
  color: string;
  bgColor: string;
  textColor: string;
  gradientFrom: string;
  gradientTo: string;
  borderColor: string;
  glowColor: string;

  // 业务配置
  discount: number;
  team: string;
  conditions: string;
  benefits: string;

  // 图标
  icon: string;
  emoji: string;
}

export const PROFIT_LEVELS: ProfitLevel[] = [
  {
    id: "G1",
    name: "平台总裁",
    code: "CEO",
    role: "company",

    color: "#CCFF00",
    bgColor: "bg-[#CCFF00]",
    textColor: "text-black",
    gradientFrom: "from-[#CCFF00]",
    gradientTo: "to-[#FFD700]",
    borderColor: "border-[#CCFF00]",
    glowColor: "shadow-[0_0_20px_rgba(204,255,0,0.5)]",

    discount: 60,
    team: "全平台",
    conditions: "平台创始人",
    benefits: "全平台最高分润，掌控所有配置权限",
    icon: "👑",
    emoji: "⚡",
  },
  {
    id: "G2",
    name: "选品总监",
    code: "CPO",
    role: "company",

    color: "#a855f7",
    bgColor: "bg-purple-500",
    textColor: "text-white",
    gradientFrom: "from-purple-500",
    gradientTo: "to-purple-600",
    borderColor: "border-purple-500",
    glowColor: "shadow-[0_0_15px_rgba(168,85,247,0.4)]",

    discount: 68,
    team: "≥50人",
    conditions: "直招≥3名G3+累计GMV≥500万",
    benefits: "享有选品权限，G3以下间推分润",
    icon: "🎯",
    emoji: "💎",
  },
  {
    id: "G3",
    name: "招商主席",
    code: "CCO",
    role: "company",

    color: "#3b82f6",
    bgColor: "bg-blue-500",
    textColor: "text-white",
    gradientFrom: "from-blue-500",
    gradientTo: "to-blue-600",
    borderColor: "border-blue-500",
    glowColor: "shadow-[0_0_15px_rgba(59,130,246,0.4)]",

    discount: 75,
    team: "≥20人",
    conditions: "直招≥5名G4+累计GMV≥100万",
    benefits: "招商主席权益，G4以下间推收益",
    icon: "🏆",
    emoji: "⚡",
  },
  {
    id: "G4",
    name: "招商经理",
    code: "RM",
    role: "agent",

    color: "#f59e0b",
    bgColor: "bg-amber-500",
    textColor: "text-white",
    gradientFrom: "from-amber-500",
    gradientTo: "to-amber-600",
    borderColor: "border-amber-500",
    glowColor: "shadow-[0_0_12px_rgba(245,158,11,0.3)]",

    discount: 82,
    team: "≥5人",
    conditions: "直招≥3名G5+单月GMV≥10万",
    benefits: "招商经理专属返利，管理G5团队",
    icon: "📊",
    emoji: "🔥",
  },
  {
    id: "G5",
    name: "招商专员",
    code: "RA",
    role: "agent",

    color: "#10b981",
    bgColor: "bg-emerald-500",
    textColor: "text-white",
    gradientFrom: "from-emerald-500",
    gradientTo: "to-emerald-600",
    borderColor: "border-emerald-500",
    glowColor: "shadow-[0_0_10px_rgba(16,185,129,0.3)]",

    discount: 90,
    team: "个人",
    conditions: "实名认证+缴纳保证金¥500",
    benefits: "基础分润权益，个人招商奖励",
    icon: "🌱",
    emoji: "✨",
  },
];

// ============================================================
// 索引映射关系
// ============================================================

// 存储索引映射（自下而上）
export const D_NAMES_BY_INDEX = ["D5", "D4", "D3", "D2", "D1"] as const;
export const G_NAMES_BY_INDEX = ["G5", "G4", "G3", "G2", "G1"] as const;

export const D_LEVEL_INDEX_MAP = {
  "D1": 4,
  "D2": 3,
  "D3": 2,
  "D4": 1,
  "D5": 0,
} as const;

export const G_LEVEL_INDEX_MAP = {
  "G1": 4,
  "G2": 3,
  "G3": 2,
  "G4": 1,
  "G5": 0,
} as const;

// ============================================================
// 工具函数
// ============================================================

export const getDistributionLevelByIndex = (index: number): DistributionLevel | undefined => {
  return DISTRIBUTION_LEVELS.find(l => D_LEVEL_INDEX_MAP[l.id as keyof typeof D_LEVEL_INDEX_MAP] === index);
};

export const getDistributionLevelById = (id: string): DistributionLevel | undefined => {
  return DISTRIBUTION_LEVELS.find(l => l.id === id);
};

export const getProfitLevelByIndex = (index: number): ProfitLevel | undefined => {
  return PROFIT_LEVELS.find(l => G_LEVEL_INDEX_MAP[l.id as keyof typeof G_LEVEL_INDEX_MAP] === index);
};

export const getProfitLevelById = (id: string): ProfitLevel | undefined => {
  return PROFIT_LEVELS.find(l => l.id === id);
};

// ============================================================
// 赛博朋克设计规范常量
// ============================================================

export const CYBER_COLORS = {
  primary: "#CCFF00",      // 荧光黄绿（主色）
  secondary: "#FFD700",    // 金色（辅助）
  background: "#F5F7F9",   // 浅灰背景
  cardBg: "#FFFFFF",       // 卡片白色
  activeBg: "#000000",     // 激活态黑色
  activeText: "#CCFF00",   // 激活态黄绿文字
  divider: "rgba(0,0,0,0.05)", // 分割线
} as const;

export const CYBER_ANIMATIONS = {
  spring: { type: "spring" as const, damping: 30, stiffness: 300 },
  cardStagger: 0.06,
  pageTransition: { duration: 0.2 },
} as const;
