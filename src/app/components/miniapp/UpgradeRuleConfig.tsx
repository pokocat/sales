import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {  X, Settings, Users, TrendingUp, Building2, UsersRound, Store, Wallet, Award } from 'lucide-react';
import { toast } from 'sonner';

interface UpgradeCondition {
  // 个人维度
  supplierCount: number;      // 直属有效供应商数量
  personalRevenue: number;    // 个人招商成交额（万元）
  enablePersonalRevenue: boolean;
  personalCommission: number; // 个人贡献佣金（万元）
  enablePersonalCommission: boolean;
  approvalRate: number;       // 供应商审核通过率（%）
  enableApprovalRate: boolean;
  activeCycleDays: number;    // 连续达标周期（天）
  enableActiveCycle: boolean;
  enableRiskClear: boolean;   // 风控状态：无严重违规
  
  // 团队维度 - 渠道商数
  directAgents: number;       // 直属下级渠道商数
  teamTotalAgents: number;    // 团队总渠道数
  enableDirectAgents: boolean;
  enableTeamTotalAgents: boolean;
  
  // 团队维度 - 供应商数
  directAgentsSuppliers: number;  // 直属下级供应商数
  teamTotalSuppliers: number;     // 团队供应商总数
  enableDirectAgentsSuppliers: boolean;
  enableTeamTotalSuppliers: boolean;
  
  // 团队维度 - 交易额
  teamTotalRevenue: number;   // 团队累计交易额（万元）
  enableTeamTotalRevenue: boolean;
  
  // 优质下级
  qualifiedAgentsCount: number;   // 至少几个下级
  qualifiedAgentsLevel: number;   // 达到几级（与 levels[] 一致，自下而上：0=G5, 1=G4, 2=G3, 3=G2, 4=G1）
  enableQualifiedAgents: boolean;
  
  // 条件组合
  conditionMode: 'AND' | 'OR';
  
  // 系统配置
  mode: 'auto' | 'manual';
  allowDowngrade: boolean;
}

interface Level {
  id: string;
  level: string;
  name: string;
  color: string;
}

interface UpgradeRuleConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'company' | 'agent';
  agentLevels: Level[];
  companyLevels: Level[];
  upgradeConditions: { [key: number]: UpgradeCondition };
  setUpgradeConditions: React.Dispatch<React.SetStateAction<{ [key: number]: UpgradeCondition }>>;
}

type ConfirmDialogState = {
  title: string;
  message: string;
  confirmText: string;
  tone?: 'primary' | 'danger';
  onConfirm: () => void;
};

function CompactConditionField({
  label,
  value,
  unit,
  min,
  max,
  step,
  highlight = false,
  onChange,
  onRemove,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step?: number;
  highlight?: boolean;
  onChange: (value: number) => void;
  onRemove?: () => void;
}) {
  return (
    <div
      className={`rounded-lg px-2 py-1.5 border flex items-center gap-2 ${
        highlight
          ? "bg-[#FCFFF5] border-[#CCFF00]/60"
          : "bg-gray-50 border-gray-200"
      }`}
    >
      <div className="text-[10px] text-gray-600 font-bold min-w-0 flex-1 truncate">
        {label}
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || min)}
          className="w-14 px-1.5 py-1 text-[13px] font-black text-gray-900 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-[#CCFF00] text-center"
        />
        <span className="text-[10px] text-gray-500 font-bold">{unit}</span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="w-4 h-4 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-500"
          >
            <X className="w-2.5 h-2.5" />
          </button>
        )}
      </div>
    </div>
  );
}

function StaticConditionField({
  label,
  value,
  highlight = false,
  onRemove,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  onRemove?: () => void;
}) {
  return (
    <div
      className={`rounded-lg px-2 py-1.5 border flex items-center gap-2 ${
        highlight
          ? "bg-[#FCFFF5] border-[#CCFF00]/60"
          : "bg-gray-50 border-gray-200"
      }`}
    >
      <div className="text-[10px] text-gray-600 font-bold min-w-0 flex-1 truncate">
        {label}
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <span className="px-2 py-1 rounded-md bg-white border border-gray-200 text-[10px] text-gray-900 font-black">
          {value}
        </span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="w-4 h-4 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-500"
          >
            <X className="w-2.5 h-2.5" />
          </button>
        )}
      </div>
    </div>
  );
}

function LevelSwitchOption({
  label,
  enabled,
  activeClass = "bg-[#CCFF00]",
  onClick,
}: {
  label: string;
  enabled: boolean;
  activeClass?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1 rounded-lg px-1 py-1 transition-all active:scale-95"
    >
      <span className={`text-[10px] font-black whitespace-nowrap ${enabled ? "text-gray-950" : "text-gray-500"}`}>
        {label}
      </span>
      <span
        className={`w-7 h-3.5 rounded-full transition-all relative shrink-0 ${
          enabled ? activeClass : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow transition-all ${
            enabled ? "left-[14px]" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}

function AddConditionButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-2 py-1 bg-gray-50 text-gray-700 border border-gray-100 rounded-md text-[10px] font-black hover:bg-[#F7FFE8] hover:border-[#CCFF00]/50 transition-colors"
    >
      <span className="text-[#8FD000]">+</span> {label}
    </button>
  );
}

function UpgradeConfirmDialog({
  config,
  onClose,
}: {
  config: ConfirmDialogState;
  onClose: () => void;
}) {
  const isDanger = config.tone === 'danger';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[180] bg-black/35 backdrop-blur-[2px] flex items-center justify-center px-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 12 }}
        transition={{ type: 'spring', damping: 24, stiffness: 280 }}
        className="w-full max-w-[320px] rounded-2xl bg-white shadow-2xl border border-gray-100 overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isDanger ? 'bg-red-50 text-red-500' : 'bg-[#F2FFD4] text-black'
            }`}>
              <Settings className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[15px] font-black text-gray-950 leading-tight">
                {config.title}
              </div>
              <div className="text-[10px] font-bold text-gray-400 mt-0.5">
                UPGRADE RULE CONFIRM
              </div>
            </div>
          </div>
          <div className="text-[12px] font-bold text-gray-600 leading-relaxed bg-gray-50 rounded-xl px-3 py-2">
            {config.message}
          </div>
        </div>
        <div className="flex gap-2 px-4 pb-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-10 rounded-xl bg-gray-100 text-gray-700 text-[13px] font-black active:scale-[0.98] transition-transform"
          >
            取消
          </button>
          <button
            type="button"
            onClick={config.onConfirm}
            className={`flex-1 h-10 rounded-xl text-[13px] font-black active:scale-[0.98] transition-transform ${
              isDanger
                ? 'bg-red-500 text-white'
                : 'bg-[#CCFF00] text-black'
            }`}
          >
            {config.confirmText}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function UpgradeRuleConfigModal({
  isOpen,
  onClose,
  initialTab = 'company',
  agentLevels,
  companyLevels,
  upgradeConditions,
  setUpgradeConditions
}: UpgradeRuleConfigModalProps) {
  const [activeGroup, setActiveGroup] = useState<'company' | 'agent'>(initialTab);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);
  const activeLevels = activeGroup === 'company' ? companyLevels : agentLevels;

  useEffect(() => {
    if (isOpen) {
      setActiveGroup(initialTab);
    }
  }, [initialTab, isOpen]);

  const getLevelStorageIndex = (level: Level, fallbackIndex: number) => {
    const levelNumber = Number(String(level.level).replace(/\D/g, ""));
    return Number.isFinite(levelNumber) && levelNumber >= 1 && levelNumber <= 5
      ? 5 - levelNumber
      : fallbackIndex;
  };

  const confirmSave = () => {
    toast.success('升级规则配置已保存');
    setConfirmDialog(null);
    onClose();
  };

  const handleSave = () => {
    setConfirmDialog({
      title: '确认保存配置？',
      message: '保存后将更新当前 G1-G5 升级条件，并影响后续角色升级判断。',
      confirmText: '确认保存',
      tone: 'primary',
      onConfirm: confirmSave,
    });
  };

  const updateCondition = (levelIndex: number, updates: Partial<UpgradeCondition>) => {
    setUpgradeConditions({
      ...upgradeConditions,
      [levelIndex]: { ...upgradeConditions[levelIndex], ...updates }
    });
  };

  const requestRemoveCondition = (
    levelIndex: number,
    label: string,
    updates: Partial<UpgradeCondition>,
  ) => {
    setConfirmDialog({
      title: `确认删除「${label}」？`,
      message: `删除后，该等级将不再使用「${label}」作为升级条件。`,
      confirmText: '确认删除',
      tone: 'danger',
      onConfirm: () => {
        updateCondition(levelIndex, updates);
        setConfirmDialog(null);
        toast.success(`已删除条件：${label}`);
      },
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#F5F7F9] z-[120] overflow-hidden"
        >
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="h-full w-full bg-white overflow-hidden flex flex-col"
          >
            {/* 弹窗头部 */}
            <div className="bg-gradient-to-r from-[#CCFF00] to-[#a8d600] p-4 flex-shrink-0 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
                    <Settings className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <div className="text-base font-black text-black">升级条件配置</div>
                    <div className="text-[10px] text-black/70 font-bold">统一设置 G1-G5 升级门槛</div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 bg-black/10 hover:bg-black/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-black" />
                </button>
              </div>
              <div className="flex bg-black/10 p-1 rounded-[14px]">
                <button
                  type="button"
                  onClick={() => setActiveGroup('company')}
                  className={`flex-1 py-2.5 rounded-[10px] text-xs font-black transition-all flex items-center justify-center gap-1 ${
                    activeGroup === 'company'
                      ? 'bg-black text-[#CCFF00] shadow-sm'
                      : 'text-black/45'
                  }`}
                >
                  <Building2 className="w-3 h-3" />
                  公司角色 G1-G3
                </button>
                <button
                  type="button"
                  onClick={() => setActiveGroup('agent')}
                  className={`flex-1 py-2.5 rounded-[10px] text-xs font-black transition-all flex items-center justify-center gap-1 ${
                    activeGroup === 'agent'
                      ? 'bg-black text-[#CCFF00] shadow-sm'
                      : 'text-black/45'
                  }`}
                >
                  <Users className="w-3 h-3" />
                  招商等级 G4-G5
                </button>
              </div>
            </div>

            {/* 统一说明 */}
            <div className="px-4 py-3 border-b border-gray-200 flex-shrink-0">
              <div className="rounded-xl bg-gray-50 border border-gray-100 px-3 py-2">
                <div className="text-xs font-black text-gray-900">
                  {activeGroup === 'company' ? 'G1-G3 公司角色升级条件' : 'G4-G5 招商等级升级条件'}
                </div>
                <div className="mt-1 text-[10px] font-bold text-gray-500 leading-relaxed">
                  {activeGroup === 'company'
                    ? '配置平台内部管理角色的升级门槛，负责平台级管理、招商机制和货盘审核等能力成长。'
                    : '配置外部招商角色的升级门槛，负责供应商招募、招商权限和商品分佣能力成长。'}
                </div>
              </div>
            </div>

            {/* 弹窗内容 - 可滚动 */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {activeLevels.map((level, idx) => {
                // 统一展示 G1-G5；存储索引自下而上：G5=0, G4=1, G3=2, G2=3, G1=4
                const levelIndex = getLevelStorageIndex(level, 4 - idx);
                const condition = upgradeConditions[levelIndex] || upgradeConditions[0];
                const displayLevelLabel =
                  level.level && String(level.level).trim()
                    ? level.level
                    : `G${5 - levelIndex}`;
                const personalConditionCount = [
                  true,
                  condition.enablePersonalRevenue,
                  condition.enablePersonalCommission,
                  condition.enableApprovalRate,
                  condition.enableActiveCycle,
                  condition.enableRiskClear,
                ].filter(Boolean).length;
                const teamConditionCount = [
                  condition.enableDirectAgents,
                  condition.enableTeamTotalAgents,
                  condition.enableDirectAgentsSuppliers,
                  condition.enableTeamTotalSuppliers,
                  condition.enableTeamTotalRevenue,
                  condition.enableQualifiedAgents,
                ].filter(Boolean).length;
                const badgeClass = activeGroup === 'agent'
                  ? idx === 0
                    ? 'bg-gradient-to-br from-[#CCFF00] to-[#a8d600] shadow-lg shadow-[#CCFF00]/30'
                    : 'bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-400/30'
                  : idx === 0
                    ? 'bg-gradient-to-br from-pink-400 to-pink-600 shadow-lg shadow-pink-400/30'
                    : idx === 1
                      ? 'bg-gradient-to-br from-purple-400 to-purple-600 shadow-lg shadow-purple-400/30'
                      : 'bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg shadow-blue-400/30';
                const badgeTextClass = activeGroup === 'agent' && idx === 0 ? 'text-black' : 'text-white';
                
                return (
                  <div key={levelIndex} className="bg-white rounded-2xl border border-gray-100 p-3 space-y-2.5 shadow-sm">
                    {/* 等级标题 */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0 ${badgeClass}`}
                          >
                            <span className={`text-sm font-black relative z-10 ${badgeTextClass}`}>
                              {displayLevelLabel}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-gray-900 text-[16px] leading-tight truncate">
                              {level.name}
                            </div>
                            <div className="text-[10px] text-gray-500 font-bold leading-tight mt-0.5">
                              {activeGroup === 'company' ? '公司角色升级门槛' : '招商等级升级门槛'}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0 max-w-[58%] overflow-x-auto scrollbar-hide">
                          <LevelSwitchOption
                            label={condition.conditionMode === 'AND' ? 'AND全满足' : 'OR满足一项'}
                            enabled={condition.conditionMode === 'AND'}
                            onClick={() =>
                              updateCondition(levelIndex, {
                                conditionMode: condition.conditionMode === 'AND' ? 'OR' : 'AND',
                              })
                            }
                          />
                          <LevelSwitchOption
                            label={condition.mode === 'auto' ? '自动升级' : '手动审核'}
                            enabled={condition.mode === 'auto'}
                            onClick={() =>
                              updateCondition(levelIndex, {
                                mode: condition.mode === 'auto' ? 'manual' : 'auto',
                              })
                            }
                          />
                          <LevelSwitchOption
                            label={condition.allowDowngrade ? '允许降级' : '不降级'}
                            enabled={condition.allowDowngrade}
                            activeClass="bg-orange-400"
                            onClick={() =>
                              updateCondition(levelIndex, {
                                allowDowngrade: !condition.allowDowngrade,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    {/* 个人维度条件 */}
                    <div className="space-y-1.5 pt-0.5">
                      <div className="flex items-center justify-between rounded-lg bg-gray-50 px-2 py-1 border border-gray-100">
                        <div className="text-xs text-gray-950 font-black flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-md bg-[#CCFF00] flex items-center justify-center">
                            <Users className="w-3 h-3 text-black" />
                          </span>
                          <span>个人维度条件</span>
                        </div>
                        <span className="text-[10px] font-black text-gray-500 bg-white border border-gray-100 rounded-full px-2 py-0.5">
                          已启用 {personalConditionCount} 项
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-1">
                        {/* 直属有效供应商（必需） */}
                        <CompactConditionField
                          label="直属有效供应商"
                          value={condition.supplierCount}
                          unit="家"
                          min={1}
                          max={100}
                          highlight
                          onChange={(value) =>
                            updateCondition(levelIndex, {
                              supplierCount: Math.min(100, Math.max(1, value)),
                            })
                          }
                        />

                        {/* 个人招商成交额（可选） */}
                        {condition.enablePersonalRevenue && (
                          <CompactConditionField
                            label="个人招商成交额"
                            value={condition.personalRevenue}
                            unit="万"
                            min={0}
                            max={10000}
                            step={10}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                personalRevenue: Math.min(10000, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '个人招商成交额', {
                                enablePersonalRevenue: false,
                              })
                            }
                          />
                        )}

                        {/* 个人贡献佣金（可选） */}
                        {condition.enablePersonalCommission && (
                          <CompactConditionField
                            label="个人贡献佣金"
                            value={condition.personalCommission ?? 0}
                            unit="万"
                            min={0}
                            max={1000}
                            step={1}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                personalCommission: Math.min(1000, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '个人贡献佣金', {
                                enablePersonalCommission: false,
                              })
                            }
                          />
                        )}

                        {/* 审核通过率（可选） */}
                        {condition.enableApprovalRate && (
                          <CompactConditionField
                            label="审核通过率"
                            value={condition.approvalRate ?? 70}
                            unit="%"
                            min={0}
                            max={100}
                            step={1}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                approvalRate: Math.min(100, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '审核通过率', {
                                enableApprovalRate: false,
                              })
                            }
                          />
                        )}

                        {/* 连续达标周期（可选） */}
                        {condition.enableActiveCycle && (
                          <CompactConditionField
                            label="连续达标周期"
                            value={condition.activeCycleDays ?? 7}
                            unit="天"
                            min={1}
                            max={365}
                            step={1}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                activeCycleDays: Math.min(365, Math.max(1, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '连续达标周期', {
                                enableActiveCycle: false,
                              })
                            }
                          />
                        )}

                        {/* 风控状态（可选） */}
                        {condition.enableRiskClear && (
                          <StaticConditionField
                            label="风控状态"
                            value="无严重违规"
                            highlight
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '风控状态', {
                                enableRiskClear: false,
                              })
                            }
                          />
                        )}
                      </div>
                    </div>

                    {/* 团队维度条件 */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between rounded-lg bg-gray-50 px-2 py-1 border border-gray-100">
                        <div className="text-xs text-gray-950 font-black flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-md bg-[#CCFF00] flex items-center justify-center">
                            <UsersRound className="w-3 h-3 text-black" />
                          </span>
                          <span>团队维度条件</span>
                        </div>
                        <span className="text-[10px] font-black text-gray-500 bg-white border border-gray-100 rounded-full px-2 py-0.5">
                          已启用 {teamConditionCount} 项
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-1">
                        {/* 直属下级渠道商数 */}
                        {condition.enableDirectAgents && (
                          <CompactConditionField
                            label="直属下级渠道商"
                            value={condition.directAgents}
                            unit="个"
                            min={0}
                            max={100}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                directAgents: Math.min(100, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '直属下级渠道商', {
                                enableDirectAgents: false,
                              })
                            }
                          />
                        )}

                        {/* 团队总渠道数 */}
                        {condition.enableTeamTotalAgents && (
                          <CompactConditionField
                            label="团队总渠道"
                            value={condition.teamTotalAgents}
                            unit="个"
                            min={0}
                            max={500}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                teamTotalAgents: Math.min(500, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '团队总渠道', {
                                enableTeamTotalAgents: false,
                              })
                            }
                          />
                        )}

                        {/* 直属下级供应商数 */}
                        {condition.enableDirectAgentsSuppliers && (
                          <CompactConditionField
                            label="下级供应商"
                            value={condition.directAgentsSuppliers}
                            unit="家"
                            min={0}
                            max={200}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                directAgentsSuppliers: Math.min(200, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '下级供应商', {
                                enableDirectAgentsSuppliers: false,
                              })
                            }
                          />
                        )}

                        {/* 团队供应商总数 */}
                        {condition.enableTeamTotalSuppliers && (
                          <CompactConditionField
                            label="团队供应商"
                            value={condition.teamTotalSuppliers}
                            unit="家"
                            min={0}
                            max={500}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                teamTotalSuppliers: Math.min(500, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '团队供应商', {
                                enableTeamTotalSuppliers: false,
                              })
                            }
                          />
                        )}

                        {/* 团队累计交易额 */}
                        {condition.enableTeamTotalRevenue && (
                          <CompactConditionField
                            label="团队交易额"
                            value={condition.teamTotalRevenue}
                            unit="万"
                            min={0}
                            max={50000}
                            step={100}
                            onChange={(value) =>
                              updateCondition(levelIndex, {
                                teamTotalRevenue: Math.min(50000, Math.max(0, value)),
                              })
                            }
                            onRemove={() =>
                              requestRemoveCondition(levelIndex, '团队交易额', {
                                enableTeamTotalRevenue: false,
                              })
                            }
                          />
                        )}
                      </div>

                      {/* 优质下级配置 */}
                      {condition.enableQualifiedAgents && (
                        <div className="bg-gray-50 rounded-lg px-2 py-1.5 border border-gray-200 col-span-2 flex items-center gap-2">
                          <div className="text-[10px] text-gray-600 font-bold min-w-0 flex-1 truncate">
                            优质下级数量
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <input
                              type="number"
                              min="1"
                              max="50"
                              value={condition.qualifiedAgentsCount}
                              onChange={(e) => updateCondition(levelIndex, { qualifiedAgentsCount: Math.min(50, Math.max(1, Number(e.target.value) || 1)) })}
                              className="w-11 px-1 py-1 text-[13px] font-black text-gray-900 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-[#CCFF00] text-center"
                            />
                            <span className="text-[10px] font-bold text-gray-500">个达到</span>
                            <select
                              value={condition.qualifiedAgentsLevel}
                              onChange={(e) => updateCondition(levelIndex, { qualifiedAgentsLevel: Number(e.target.value) })}
                              className="w-[68px] px-1.5 py-1 text-[10px] font-bold text-gray-900 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-[#CCFF00]"
                            >
                              {/* 只显示比当前等级低的等级选项（存储索引自下而上：0=G5...4=G1） */}
                              {levelIndex > 0 && <option value={0}>G5</option>}
                              {levelIndex > 1 && <option value={1}>G4</option>}
                              {levelIndex > 2 && <option value={2}>G3</option>}
                              {levelIndex > 3 && <option value={3}>G2</option>}
                              {levelIndex > 4 && <option value={4}>G1</option>}
                            </select>
                            <button
                              type="button"
                              onClick={() =>
                                requestRemoveCondition(levelIndex, '优质下级数量', {
                                  enableQualifiedAgents: false,
                                })
                              }
                              className="w-4 h-4 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-500"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 添加条件按钮 */}
                    <div className="flex gap-1 flex-wrap">
                      {!condition.enablePersonalRevenue && (
                        <AddConditionButton
                          label="个人招商成交额"
                          onClick={() => updateCondition(levelIndex, { enablePersonalRevenue: true })}
                        />
                      )}
                      {!condition.enablePersonalCommission && (
                        <AddConditionButton
                          label="个人贡献佣金"
                          onClick={() => updateCondition(levelIndex, { enablePersonalCommission: true })}
                        />
                      )}
                      {!condition.enableApprovalRate && (
                        <AddConditionButton
                          label="审核通过率"
                          onClick={() => updateCondition(levelIndex, { enableApprovalRate: true })}
                        />
                      )}
                      {!condition.enableActiveCycle && (
                        <AddConditionButton
                          label="连续达标"
                          onClick={() => updateCondition(levelIndex, { enableActiveCycle: true })}
                        />
                      )}
                      {!condition.enableRiskClear && (
                        <AddConditionButton
                          label="风控状态"
                          onClick={() => updateCondition(levelIndex, { enableRiskClear: true })}
                        />
                      )}
                      {!condition.enableDirectAgents && (
                        <AddConditionButton
                          label="直属下级"
                          onClick={() => updateCondition(levelIndex, { enableDirectAgents: true })}
                        />
                      )}
                      {!condition.enableTeamTotalAgents && (
                        <AddConditionButton
                          label="团队渠道商"
                          onClick={() => updateCondition(levelIndex, { enableTeamTotalAgents: true })}
                        />
                      )}
                      {!condition.enableDirectAgentsSuppliers && (
                        <AddConditionButton
                          label="下级供应商"
                          onClick={() => updateCondition(levelIndex, { enableDirectAgentsSuppliers: true })}
                        />
                      )}
                      {!condition.enableTeamTotalSuppliers && (
                        <AddConditionButton
                          label="团队供应商"
                          onClick={() => updateCondition(levelIndex, { enableTeamTotalSuppliers: true })}
                        />
                      )}
                      {!condition.enableTeamTotalRevenue && (
                        <AddConditionButton
                          label="团队交易额"
                          onClick={() => updateCondition(levelIndex, { enableTeamTotalRevenue: true })}
                        />
                      )}
                      {!condition.enableQualifiedAgents && (
                        <AddConditionButton
                          label="优质下级"
                          onClick={() => updateCondition(levelIndex, { enableQualifiedAgents: true })}
                        />
                      )}
                    </div>

                    {/* 实时影响分析 */}
                    <div className="bg-[#F7FFE8] rounded-lg px-3 py-2.5 border border-[#CCFF00]/30 flex items-center justify-between gap-2">
                      <div className="text-[11px] font-black text-gray-600">实时影响分析</div>
                      <div className="text-[11px] font-bold text-gray-700 text-right">
                        预计 <span className="font-black text-[#CCFF00] bg-black/80 px-1 rounded">23</span> 个角色满足
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 底部按钮 */}
            <div className="p-4 border-t border-gray-200 flex-shrink-0 flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2.5 bg-gradient-to-r from-[#CCFF00] to-[#a8d600] text-black rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-[#CCFF00]/30 transition-all"
              >
                保存配置
              </button>
            </div>

            <AnimatePresence>
              {confirmDialog && (
                <UpgradeConfirmDialog
                  config={confirmDialog}
                  onClose={() => setConfirmDialog(null)}
                />
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
