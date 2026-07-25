/**
 * 平台模式配置页面 (D1-D5 渠道代理体系)
 * 复用MiniProfitConfigNew组件，通过props传递D1-D5配置
 */

import React from "react";
import { MiniProfitConfigNew } from "../MiniProfitConfigNew";

// D1-D5 等级名称映射
const D_LEVEL_NAMES = {
  D1: "创始人",
  D2: "核心合伙人",
  D3: "事业合伙人",
  D4: "分公司负责人",
  D5: "分公司合伙人",
};

// D1-D5 等级配置（对应索引0-4）
const D_LEVEL_CONFIG = [
  {
    id: "D5",
    name: "分公司合伙人",
    code: "D5",
    discount: 88,
    team: "≥5人",
    conditions: "分公司合伙股东",
    benefits: "分公司分红权 · 区域代理权 · 团队招募权",
  },
  {
    id: "D4",
    name: "分公司负责人",
    code: "D4",
    discount: 80,
    team: "≥20人",
    conditions: "分公司全面管理者",
    benefits: "分公司经营权 · 独家代理权 · 招募管理权",
  },
  {
    id: "D3",
    name: "事业合伙人",
    code: "D3",
    discount: 70,
    team: "≥50人",
    conditions: "事业部/大区负责人",
    benefits: "事业部分润 · 区域管理权 · 团队激励权",
  },
  {
    id: "D2",
    name: "核心合伙人",
    code: "D2",
    discount: 60,
    team: "≥100人",
    conditions: "公司核心管理层",
    benefits: "核心分润权益 · 业务管理权限 · 战略参与权",
  },
  {
    id: "D1",
    name: "创始人",
    code: "D1",
    discount: 50,
    team: "全平台",
    conditions: "平台创始人/股东",
    benefits: "最高分润权益 · 全平台配置权限 · 战略决策权",
  },
];

interface PlatformModeProps {
  onBack: () => void;
  levels?: any[];
  onUpdateLevels?: (levels: any[]) => void;
  purchaseProducts?: any[];
  onNavigate?: (page: string) => void;
  directToProductConfig?: boolean;
}

export function PlatformMode({
  onBack,
  levels = [],
  onUpdateLevels = () => {},
  purchaseProducts = [],
  onNavigate,
  directToProductConfig = false,
}: PlatformModeProps) {
  // 将传入的levels转换为D1-D5格式
  const convertedLevels = levels.length > 0
    ? levels.map((level, index) => ({
        ...level,
        id: D_LEVEL_CONFIG[index]?.id || level.id,
        name: D_LEVEL_CONFIG[index]?.name || level.name,
      }))
    : D_LEVEL_CONFIG.map((config, index) => ({
        id: String(index + 1),
        name: config.name,
        minRevenue: 0,
        commissionRate: 100 - config.discount,
        color: 'bg-blue-50',
        iconName: 'Star',
        roleCategory: index < 2 ? 'agent' : 'company',
        upgradeCondition: config.conditions,
        directCommission: 100 - config.discount,
      }));

  return (
    <MiniProfitConfigNew
      onBack={onBack}
      levels={convertedLevels}
      onUpdateLevels={onUpdateLevels}
      purchaseProducts={purchaseProducts}
      onNavigate={onNavigate}
      directToProductConfig={directToProductConfig}
      // 传递模式标识
      mode="distribution" // D1-D5渠道代理模式
      pageTitle="模式配置"
      pageSubtitle="D1-D5渠道代理体系设置"
      levelPrefix="D" // 使用D前缀
      tabCompanyLabel="公司角色 (D1-D3)"
      tabAgentLabel="代理等级 (D4-D5)"
      levelNames={D_LEVEL_NAMES}
    />
  );
}
