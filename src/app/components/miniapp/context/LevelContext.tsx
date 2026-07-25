/**
 * 等级配置上下文管理
 * 用于在平台模式（D1-D5）和分润配置（G1-G5）之间同步数据
 */

import { createContext, useContext, useState, ReactNode } from 'react';
import type { DistributionLevel, ProfitLevel } from '../config/levelConfig';
import { DISTRIBUTION_LEVELS, PROFIT_LEVELS } from '../config/levelConfig';

interface LevelContextType {
  // D1-D5 渠道代理等级
  distributionLevels: DistributionLevel[];
  updateDistributionLevel: (id: string, updates: Partial<DistributionLevel>) => void;
  resetDistributionLevels: () => void;

  // G1-G5 分润等级
  profitLevels: ProfitLevel[];
  updateProfitLevel: (id: string, updates: Partial<ProfitLevel>) => void;
  resetProfitLevels: () => void;
}

const LevelContext = createContext<LevelContextType | null>(null);

export const LevelProvider = ({ children }: { children: ReactNode }) => {
  const [distributionLevels, setDistributionLevels] = useState<DistributionLevel[]>(DISTRIBUTION_LEVELS);
  const [profitLevels, setProfitLevels] = useState<ProfitLevel[]>(PROFIT_LEVELS);

  // 更新渠道代理等级
  const updateDistributionLevel = (id: string, updates: Partial<DistributionLevel>) => {
    setDistributionLevels(prev =>
      prev.map(level =>
        level.id === id ? { ...level, ...updates } : level
      )
    );
  };

  // 重置渠道代理等级
  const resetDistributionLevels = () => {
    setDistributionLevels(DISTRIBUTION_LEVELS);
  };

  // 更新分润等级
  const updateProfitLevel = (id: string, updates: Partial<ProfitLevel>) => {
    setProfitLevels(prev =>
      prev.map(level =>
        level.id === id ? { ...level, ...updates } : level
      )
    );
  };

  // 重置分润等级
  const resetProfitLevels = () => {
    setProfitLevels(PROFIT_LEVELS);
  };

  return (
    <LevelContext.Provider
      value={{
        distributionLevels,
        updateDistributionLevel,
        resetDistributionLevels,
        profitLevels,
        updateProfitLevel,
        resetProfitLevels,
      }}
    >
      {children}
    </LevelContext.Provider>
  );
};

// 自定义Hook：使用渠道代理等级配置
export const useDistributionLevels = () => {
  const context = useContext(LevelContext);
  if (!context) {
    throw new Error('useDistributionLevels must be used within LevelProvider');
  }
  return {
    levels: context.distributionLevels,
    updateLevel: context.updateDistributionLevel,
    resetLevels: context.resetDistributionLevels,
  };
};

// 自定义Hook：使用分润等级配置
export const useProfitLevels = () => {
  const context = useContext(LevelContext);
  if (!context) {
    throw new Error('useProfitLevels must be used within LevelProvider');
  }
  return {
    levels: context.profitLevels,
    updateLevel: context.updateProfitLevel,
    resetLevels: context.resetProfitLevels,
  };
};

// 自定义Hook：完整的上下文访问
export const useLevelConfig = () => {
  const context = useContext(LevelContext);
  if (!context) {
    throw new Error('useLevelConfig must be used within LevelProvider');
  }
  return context;
};
