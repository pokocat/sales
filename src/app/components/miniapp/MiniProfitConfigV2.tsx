import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

// 导入三个配置方案组件
import { SchemeSelector, ConfigScheme } from './profit-config-schemes/SchemeSelector';
import { WizardScheme } from './profit-config-schemes/WizardScheme';
import { WorkspaceScheme } from './profit-config-schemes/WorkspaceScheme';
import { AIAssistantScheme } from './profit-config-schemes/AIAssistantScheme';

// 分润方式类型
type ProfitMethod = 
  | 'fixed_rate'
  | 'tier_difference'
  | 'ladder_rate'
  | 'cumulative_rebate'
  | 'direct_reward'
  | 'generation_commission'
  | 'peer_reward'
  | 'team_performance'
  | 'fission_bonus'
  | 'global_dividend'
  | 'regional_dividend'
  | 'category_dividend'
  | 'equity_dividend'
  | 'point_difference'
  | 'service_commission'
  | 'activity_bonus';

// 分润方式配置
interface ProfitMethodConfig {
  id: ProfitMethod;
  name: string;
  icon: string;
  description: string;
  example: string;
  calculation: string;
  complexity: 1 | 2 | 3 | 4 | 5;
  configFields: {
    label: string;
    key: string;
    type: 'number' | 'text' | 'percentage' | 'multi';
    unit?: string;
    placeholder?: string;
  }[];
}

// 16种分润方式详细配置
const profitMethods: ProfitMethodConfig[] = [
  {
    id: 'fixed_rate',
    name: '固定比例分润',
    icon: '📊',
    description: '该等级固定获得订单金额的X%',
    example: '招商经理固定获得8%',
    calculation: '订单¥1000 → 分润¥80',
    complexity: 1,
    configFields: [
      { label: '分润比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '8' }
    ]
  },
  {
    id: 'tier_difference',
    name: '层级差价',
    icon: '💰',
    description: '赚取上下级之间的差价',
    example: '我60%拿货，下级70%拿货，赚10%差价',
    calculation: '订单¥1000 → 分润¥100',
    complexity: 2,
    configFields: [
      { label: '上级拿货价', key: 'upperRate', type: 'percentage', unit: '%', placeholder: '60' },
      { label: '下级拿货价', key: 'lowerRate', type: 'percentage', unit: '%', placeholder: '70' }
    ]
  },
  {
    id: 'ladder_rate',
    name: '阶梯比例',
    icon: '📈',
    description: '业绩越高，比例越高',
    example: '0-1万8%，1-5万12%，5万+15%',
    calculation: '业绩¥3万 → 前1万8% + 后2万12%',
    complexity: 3,
    configFields: [
      { label: '阶梯配置', key: 'tiers', type: 'multi', placeholder: '多级配置' }
    ]
  },
  {
    id: 'direct_reward',
    name: '直推奖励',
    icon: '🎁',
    description: '直接邀请下级获得奖励',
    example: '每邀请1人奖励¥50',
    calculation: '邀请10人 → 奖励¥500',
    complexity: 1,
    configFields: [
      { label: '单人奖励', key: 'amount', type: 'number', unit: '元', placeholder: '50' }
    ]
  },
  {
    id: 'peer_reward',
    name: '平级奖励',
    icon: '🤝',
    description: '同级别成员互相激励',
    example: '同级成员出单，自己获得3%',
    calculation: '同级出单¥1000 → 获得¥30',
    complexity: 2,
    configFields: [
      { label: '奖励比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '3' }
    ]
  },
  {
    id: 'fission_bonus',
    name: '裂变加速奖',
    icon: '⚡',
    description: '团队快速扩张获得额外奖励',
    example: '7天内团队+10人，奖励¥500',
    calculation: '达成裂变目标 → 一次性奖励',
    complexity: 3,
    configFields: [
      { label: '奖励比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '5' }
    ]
  },
  {
    id: 'generation_commission',
    name: 'N代抽成',
    icon: '🌲',
    description: '下级N代订单都有抽成',
    example: '1代10%，2代5%，3代3%',
    calculation: '3代体系综合收益',
    complexity: 4,
    configFields: [
      { label: '代数', key: 'generations', type: 'number', placeholder: '3' },
      { label: '各代比例', key: 'rates', type: 'multi', placeholder: '10,5,3' }
    ]
  },
  {
    id: 'team_performance',
    name: '团队业绩奖',
    icon: '👥',
    description: '团队总业绩达标获得奖励',
    example: '团队月业绩达5万，奖励8%',
    calculation: '团队总业绩 × 奖励比例',
    complexity: 3,
    configFields: [
      { label: '业绩门槛', key: 'threshold', type: 'number', unit: '元', placeholder: '50000' },
      { label: '奖励比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '8' }
    ]
  },
  {
    id: 'cumulative_rebate',
    name: '累计返点',
    icon: '🔄',
    description: '累计消费越多，返点越高',
    example: '累计消费满10万，返3%',
    calculation: '历史累计 × 返点率',
    complexity: 2,
    configFields: [
      { label: '累计门槛', key: 'threshold', type: 'number', unit: '元', placeholder: '100000' },
      { label: '返点比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '3' }
    ]
  },
  {
    id: 'global_dividend',
    name: '全球分红',
    icon: '🌍',
    description: '平台总业绩分红',
    example: '平台月GMV的0.5%分给股东',
    calculation: '平台总GMV × 分红比例',
    complexity: 5,
    configFields: [
      { label: '分红比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '0.5' }
    ]
  },
  {
    id: 'regional_dividend',
    name: '区域分红',
    icon: '📍',
    description: '区域业绩分红',
    example: '华东区月业绩的2%分给区域总监',
    calculation: '区域GMV × 分红比例',
    complexity: 4,
    configFields: [
      { label: '分红比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '2' }
    ]
  },
  {
    id: 'category_dividend',
    name: '品类分红',
    icon: '🏷️',
    description: '特定品类销售分红',
    example: '3C品类销售额的1.5%',
    calculation: '品类GMV × 分红比例',
    complexity: 3,
    configFields: [
      { label: '分红比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '1.5' },
      { label: '品类名称', key: 'category', type: 'text', placeholder: '3C数码' }
    ]
  },
  {
    id: 'equity_dividend',
    name: '股权分红',
    icon: '💎',
    description: '持股分红机制',
    example: '持股1%，年分红10万',
    calculation: '利润 × 持股比例',
    complexity: 5,
    configFields: [
      { label: '分红比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '2' }
    ]
  },
  {
    id: 'point_difference',
    name: '见点差',
    icon: '🎯',
    description: '固定点差收益',
    example: '每单固定¥5差价',
    calculation: '订单数 × 点差',
    complexity: 1,
    configFields: [
      { label: '点差金额', key: 'amount', type: 'number', unit: '元', placeholder: '5' }
    ]
  },
  {
    id: 'service_commission',
    name: '服务费分润',
    icon: '⚙️',
    description: '提供服务获得分润',
    example: '提供培训服务，获得20%服务费',
    calculation: '服务费 × 分润比例',
    complexity: 2,
    configFields: [
      { label: '分润比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '20' }
    ]
  },
  {
    id: 'activity_bonus',
    name: '活动专项奖',
    icon: '🎉',
    description: '特定活动期间额外奖励',
    example: '双11期间额外5%奖励',
    calculation: '活动期间订单 × 额外比例',
    complexity: 2,
    configFields: [
      { label: '奖励比例', key: 'rate', type: 'percentage', unit: '%', placeholder: '5' },
      { label: '活动名称', key: 'activity', type: 'text', placeholder: '双11大促' }
    ]
  }
];

// Boss等级配置
interface BossLevel {
  id: string;
  name: string;
  roleCategory: 'company' | 'agent';
  minRevenue: number;
  commissionRate: number;
  upgradeCondition?: string;
  profitMethods?: {
    method: ProfitMethod;
    config: any;
  }[];
}

interface MiniProfitConfigV2Props {
  onBack: () => void;
}

export default function MiniProfitConfigV2({ onBack }: MiniProfitConfigV2Props) {
  const [activeScheme, setActiveScheme] = useState<ConfigScheme>('wizard');
  
  // 初始化等级数据（示例）
  const [levels, setLevels] = useState<BossLevel[]>([
    {
      id: '1',
      name: '招商总监',
      roleCategory: 'company',
      minRevenue: 100000,
      commissionRate: 15,
      upgradeCondition: '业绩达¥10万，团队20人',
      profitMethods: []
    },
    {
      id: '2',
      name: 'G4招商经理',
      roleCategory: 'company',
      minRevenue: 50000,
      commissionRate: 12,
      upgradeCondition: '业绩达¥5万，团队10人',
      profitMethods: []
    },
    {
      id: '3',
      name: 'G5招商专员',
      roleCategory: 'company',
      minRevenue: 10000,
      commissionRate: 8,
      upgradeCondition: '业绩达¥1万',
      profitMethods: []
    },
    {
      id: '4',
      name: '金牌代理',
      roleCategory: 'agent',
      minRevenue: 30000,
      commissionRate: 10,
      upgradeCondition: '业绩达¥3万，推荐5人',
      profitMethods: []
    },
    {
      id: '5',
      name: '银牌代理',
      roleCategory: 'agent',
      minRevenue: 10000,
      commissionRate: 7,
      upgradeCondition: '业绩达¥1万',
      profitMethods: []
    },
    {
      id: '6',
      name: '普通代理',
      roleCategory: 'agent',
      minRevenue: 0,
      commissionRate: 5,
      profitMethods: []
    }
  ]);

  const handleSaveConfig = (config: any) => {
    console.log('保存配置:', config);
    
    // 更新levels数据
    const updatedLevels = levels.map(level => {
      const levelConfig = config.find((c: any) => c.levelId === level.id);
      if (levelConfig) {
        return {
          ...level,
          profitMethods: levelConfig.profitMethods
        };
      }
      return level;
    });
    
    setLevels(updatedLevels);
    
    // 显示成功提示
    alert('配置已保存成功！');
  };

  return (
    <div className="fixed inset-0 bg-[#0a0a0a] z-50 flex flex-col">
      {/* 顶部导航 */}
      <div className="bg-[#0a0a0a] border-b border-[#1a1a1a] px-4 py-3 flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-xl bg-[#1a1a1a] hover:bg-[#2a2a2a] flex items-center justify-center text-gray-400 hover:text-white transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-base font-black text-white">分润规则配置</h1>
          <p className="text-[10px] text-gray-400">三种方式任你选择</p>
        </div>
      </div>

      {/* 方案选择器 */}
      <SchemeSelector
        activeScheme={activeScheme}
        onSchemeChange={setActiveScheme}
      />

      {/* 方案内容区 */}
      <div className="flex-1 overflow-hidden">
        {activeScheme === 'wizard' && (
          <WizardScheme
            levels={levels}
            profitMethods={profitMethods}
            onSave={handleSaveConfig}
          />
        )}
        
        {activeScheme === 'workspace' && (
          <WorkspaceScheme
            levels={levels}
            profitMethods={profitMethods}
            onSave={handleSaveConfig}
          />
        )}
        
        {activeScheme === 'ai-assistant' && (
          <AIAssistantScheme
            levels={levels}
            profitMethods={profitMethods}
            onSave={handleSaveConfig}
          />
        )}
      </div>
    </div>
  );
}
