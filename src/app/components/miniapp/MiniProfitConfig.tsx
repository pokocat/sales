import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Settings,
  Percent,
  Plus,
  Trash2,
  Edit2,
  DollarSign,
  Crown,
  Save,
  Star,
  Award,
  Zap,
  Users,
  X,
  TrendingUp,
  Gift,
  Sparkles,
  ShoppingCart,
  Layers,
  BarChart3,
  Check,
  ChevronRight,
  Target,
  Shield,
  Calculator,
  Building2,
  Briefcase,
  Info,
  ChevronDown,
  Globe,
  MapPin,
  Coins,
  Wallet,
  AlertCircle
} from 'lucide-react';

// Force rebuild v3
// 分润方式类型
type ProfitMethod = 
  | 'fixed_rate'           // 1. 固定比例分润
  | 'tier_difference'      // 2. 层级差价
  | 'ladder_rate'          // 3. 阶梯比例
  | 'cumulative_rebate'    // 4. 累计返点
  | 'direct_reward'        // 5. 直推奖励
  | 'generation_commission'// 6. N代抽成
  | 'peer_reward'          // 7. 平级奖励
  | 'team_performance'     // 8. 团队业绩奖
  | 'fission_bonus'        // 9. 裂变加速奖
  | 'global_dividend'      // 10. 全球分红
  | 'regional_dividend'    // 11. 区域分红
  | 'category_dividend'    // 12. 品类分红
  | 'equity_dividend'      // 13. 股权分红
  | 'point_difference'     // 14. 见点差
  | 'service_commission'   // 15. 服务费分润
  | 'activity_bonus';      // 16. 活动专项奖

// 分润方式配置
interface ProfitMethodConfig {
  id: ProfitMethod;
  name: string;
  icon: string;
  description: string;
  example: string;
  calculation: string;
  complexity: 1 | 2 | 3 | 4 | 5; // 复杂度 1-5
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
      { label: '我的拿货折扣', key: 'myDiscount', type: 'percentage', unit: '%', placeholder: '60' },
      { label: '下级拿货折扣', key: 'subDiscount', type: 'percentage', unit: '%', placeholder: '70' }
    ]
  },
  {
    id: 'ladder_rate',
    name: '阶梯比例',
    icon: '📈',
    description: '业绩越高，分润比例越高',
    example: '0-10万8%，10-50万10%，50万+12%',
    calculation: '根据业绩档位动态计算',
    complexity: 3,
    configFields: [
      { label: '阶梯1门槛', key: 'tier1Threshold', type: 'number', unit: '元', placeholder: '100000' },
      { label: '阶梯1比例', key: 'tier1Rate', type: 'percentage', unit: '%', placeholder: '8' },
      { label: '阶梯2门槛', key: 'tier2Threshold', type: 'number', unit: '元', placeholder: '500000' },
      { label: '阶梯2比例', key: 'tier2Rate', type: 'percentage', unit: '%', placeholder: '10' },
      { label: '阶梯3比例', key: 'tier3Rate', type: 'percentage', unit: '%', placeholder: '12' }
    ]
  },
  {
    id: 'cumulative_rebate',
    name: '累计返点',
    icon: '🎁',
    description: '月度/季度累计业绩返点',
    example: '月度¥10万返1%，¥50万返3%',
    calculation: '期末结算',
    complexity: 2,
    configFields: [
      { label: '返点周期', key: 'period', type: 'text', placeholder: '月度/季度' },
      { label: '门槛1', key: 'threshold1', type: 'number', unit: '元', placeholder: '100000' },
      { label: '返点1', key: 'rebate1', type: 'percentage', unit: '%', placeholder: '1' },
      { label: '门槛2', key: 'threshold2', type: 'number', unit: '元', placeholder: '500000' },
      { label: '返点2', key: 'rebate2', type: 'percentage', unit: '%', placeholder: '3' }
    ]
  },
  {
    id: 'direct_reward',
    name: '直推奖励',
    icon: '🎯',
    description: '只对直接邀请的下级业绩分润',
    example: '直推下级成交，获得10%',
    calculation: '下级订单¥1000 → 分润¥100',
    complexity: 2,
    configFields: [
      { label: '直推奖励比例', key: 'directRate', type: 'percentage', unit: '%', placeholder: '10' }
    ]
  },
  {
    id: 'generation_commission',
    name: 'N代抽成',
    icon: '🌳',
    description: '向下N层都能获得分润',
    example: '1代10%、2代5%、3代3%',
    calculation: '多层累加',
    complexity: 4,
    configFields: [
      { label: '1代比例', key: 'gen1Rate', type: 'percentage', unit: '%', placeholder: '10' },
      { label: '2代比例', key: 'gen2Rate', type: 'percentage', unit: '%', placeholder: '5' },
      { label: '3代比例', key: 'gen3Rate', type: 'percentage', unit: '%', placeholder: '3' },
      { label: '4代比例', key: 'gen4Rate', type: 'percentage', unit: '%', placeholder: '2' }
    ]
  },
  {
    id: 'peer_reward',
    name: '平级奖励',
    icon: '⚡',
    description: '下级升到同级时额外奖励',
    example: '基础5% + 平级3%',
    calculation: '触发条件结算',
    complexity: 3,
    configFields: [
      { label: '基础分润', key: 'baseRate', type: 'percentage', unit: '%', placeholder: '5' },
      { label: '平级额外奖励', key: 'peerBonus', type: 'percentage', unit: '%', placeholder: '3' }
    ]
  },
  {
    id: 'team_performance',
    name: '团队业绩奖',
    icon: '👥',
    description: '整个团队总业绩提成',
    example: '团队月度¥100万，获得总额2%奖励',
    calculation: '月度结算',
    complexity: 3,
    configFields: [
      { label: '团队业绩门槛', key: 'teamThreshold', type: 'number', unit: '元', placeholder: '1000000' },
      { label: '团队奖励比例', key: 'teamRate', type: 'percentage', unit: '%', placeholder: '2' }
    ]
  },
  {
    id: 'fission_bonus',
    name: '裂变加速奖',
    icon: '🚀',
    description: '邀请人数达标，获得倍增奖励',
    example: '邀请10人×1.2倍、20人×1.5倍',
    calculation: '倍数加成',
    complexity: 3,
    configFields: [
      { label: '基础分润', key: 'baseRate', type: 'percentage', unit: '%', placeholder: '5' },
      { label: '邀请10人倍数', key: 'multiplier10', type: 'number', placeholder: '1.2' },
      { label: '邀请20人倍数', key: 'multiplier20', type: 'number', placeholder: '1.5' }
    ]
  },
  {
    id: 'global_dividend',
    name: '全球分红',
    icon: '🌍',
    description: '平台总业绩按比例分配',
    example: '总营收30%分红池，按权重分配',
    calculation: '月度/季度统一结算',
    complexity: 4,
    configFields: [
      { label: '分红池比例', key: 'poolRate', type: 'percentage', unit: '%', placeholder: '30' },
      { label: '我的权重', key: 'weight', type: 'number', placeholder: '10' },
      { label: '结算周期', key: 'period', type: 'text', placeholder: '月度/季度' }
    ]
  },
  {
    id: 'regional_dividend',
    name: '区域分红',
    icon: '🗺️',
    description: '所在区域总业绩分红',
    example: '华东区月度业绩20%分红池',
    calculation: '区域排名分配',
    complexity: 4,
    configFields: [
      { label: '区域范围', key: 'region', type: 'text', placeholder: '省/市/区' },
      { label: '分红池比例', key: 'poolRate', type: 'percentage', unit: '%', placeholder: '20' },
      { label: '排名权重', key: 'rankWeight', type: 'number', placeholder: '1-10' }
    ]
  },
  {
    id: 'category_dividend',
    name: '品类分红',
    icon: '📦',
    description: '特定商品类目的分红',
    example: '电子产品类目5%分红池',
    calculation: '类目维度结算',
    complexity: 3,
    configFields: [
      { label: '商品类目', key: 'category', type: 'text', placeholder: '电子产品/服装等' },
      { label: '分红池比例', key: 'poolRate', type: 'percentage', unit: '%', placeholder: '5' }
    ]
  },
  {
    id: 'equity_dividend',
    name: '股权分红',
    icon: '💎',
    description: '达到顶级后，获得平台股权分红',
    example: '平台总裁获得0.1%股权，年度分红',
    calculation: '年度结算',
    complexity: 5,
    configFields: [
      { label: '股权比例', key: 'equityRate', type: 'percentage', unit: '%', placeholder: '0.1' },
      { label: '年度分红比例', key: 'dividendRate', type: 'percentage', unit: '%', placeholder: '50' }
    ]
  },
  {
    id: 'point_difference',
    name: '见点差',
    icon: '⚖️',
    description: '所有上级分享固定点差',
    example: '统一20%，上级10%+5%+3%+2%',
    calculation: '自动向上分配',
    complexity: 2,
    configFields: [
      { label: '总点差', key: 'totalPoints', type: 'percentage', unit: '%', placeholder: '20' },
      { label: '直属上级', key: 'level1Points', type: 'percentage', unit: '%', placeholder: '10' },
      { label: '二级上级', key: 'level2Points', type: 'percentage', unit: '%', placeholder: '5' },
      { label: '三级上级', key: 'level3Points', type: 'percentage', unit: '%', placeholder: '3' }
    ]
  },
  {
    id: 'service_commission',
    name: '服务费分润',
    icon: '💳',
    description: '对订单服务费/手续费分润',
    example: '订单手续费3%，分给渠道商50%',
    calculation: '服务费维度',
    complexity: 2,
    configFields: [
      { label: '订单手续费', key: 'serviceFee', type: 'percentage', unit: '%', placeholder: '3' },
      { label: '渠道分润比例', key: 'agentRate', type: 'percentage', unit: '%', placeholder: '50' }
    ]
  },
  {
    id: 'activity_bonus',
    name: '活动专项奖',
    icon: '🎉',
    description: '特定活动期间额外奖励',
    example: '双11期间额外+5%',
    calculation: '活动期间生效',
    complexity: 2,
    configFields: [
      { label: '活动名称', key: 'activityName', type: 'text', placeholder: '双11/618等' },
      { label: '基础分润', key: 'baseRate', type: 'percentage', unit: '%', placeholder: '5' },
      { label: '活动额外奖励', key: 'bonusRate', type: 'percentage', unit: '%', placeholder: '5' }
    ]
  }
];

// 扩展 ProfitLevel 类型
interface ProfitLevel {
  id: string;
  name: string;
  minRevenue: number;
  commissionRate: number;
  roleCategory?: 'company' | 'agent';
  upgradeCondition?: string;
  benefits?: string[];
  color?: string;
  iconName?: string;
  // 新增：分润方式相关（支持多个分润方式）
  profitMethods?: Array<{
    method: ProfitMethod;
    config: Record<string, any>;
  }>;
}

type RoleTab = 'company' | 'agent';

// 预设模版类型
interface Template {
  id: string;
  name: string;
  icon: string;
  description: string;
  badge?: string;
  levels: ProfitLevel[];
  category: 'basic' | 'fission' | 'partner' | 'retail';
}

// 扩展的模版数据定义（新增裂变、合伙人、零售型）
const templates: Template[] = [
  // 基础类
  {
    id: 'standard',
    name: '标准模式',
    icon: '📦',
    description: '公司3级 + 渠道商2级，固定比例分润',
    badge: '推荐',
    category: 'basic',
    levels: [
      { 
        id: '5', 
        name: 'G1平台总裁', 
        minRevenue: 1000000, 
        commissionRate: 15, 
        roleCategory: 'company', 
        upgradeCondition: '业绩达¥100万，持有平台股份', 
        iconName: 'Crown', 
        profitMethods: [
          { method: 'fixed_rate', config: { rate: 15 } },
          { method: 'equity_dividend', config: { equityPercent: 10, dividendCycle: '季度' } },
          { method: 'global_dividend', config: { poolPercent: 5, minShare: 1000 } }
        ]
      },
      { 
        id: '4', 
        name: 'G2选品总监', 
        minRevenue: 500000, 
        commissionRate: 12, 
        roleCategory: 'company', 
        upgradeCondition: '业绩达¥50万，负责选品决策', 
        iconName: 'Star', 
        profitMethods: [
          { method: 'fixed_rate', config: { rate: 12 } },
          { method: 'category_dividend', config: { categoryPercent: 3, categoryName: '所负责品类' } }
        ]
      },
      { 
        id: '3', 
        name: 'G3招商主席', 
        minRevenue: 200000, 
        commissionRate: 10, 
        roleCategory: 'company', 
        upgradeCondition: '业绩达¥20万，团队GMV ¥50万', 
        iconName: 'Award', 
        profitMethods: [
          { method: 'fixed_rate', config: { rate: 10 } },
          { method: 'team_performance', config: { teamThreshold: 500000, teamRate: 5 } }
        ]
      },
      { 
        id: '2', 
        name: 'G4招商经理', 
        minRevenue: 50000, 
        commissionRate: 8, 
        roleCategory: 'agent', 
        upgradeCondition: '业绩达¥5万，邀请10人', 
        iconName: 'Zap', 
        profitMethods: [
          { method: 'fixed_rate', config: { rate: 8 } },
          { method: 'direct_reward', config: { directRate: 5 } },
          { method: 'generation_commission', config: { gen1Rate: 3, gen2Rate: 2 } }
        ]
      },
      { 
        id: '1', 
        name: 'G5招商专员', 
        minRevenue: 0, 
        commissionRate: 5, 
        roleCategory: 'agent', 
        upgradeCondition: '新人起步等级', 
        iconName: 'Users', 
        profitMethods: [
          { method: 'fixed_rate', config: { rate: 5 } },
          { method: 'direct_reward', config: { directRate: 3 } }
        ]
      }
    ]
  },
  {
    id: 'fast',
    name: '快速模式',
    icon: '⚡',
    description: '扁平化2级结构，快速起步',
    badge: '简约',
    category: 'basic',
    levels: [
      { id: '2', name: '运营总监', minRevenue: 100000, commissionRate: 10, roleCategory: 'company', upgradeCondition: '业绩达¥10万', iconName: 'Crown', profitMethod: 'fixed_rate', methodConfig: { rate: 10 } },
      { id: '1', name: '推广专员', minRevenue: 0, commissionRate: 5, roleCategory: 'agent', upgradeCondition: '新人起步等级', iconName: 'Users', profitMethod: 'fixed_rate', methodConfig: { rate: 5 } }
    ]
  },
  {
    id: 'elite',
    name: '精英模式',
    icon: '🎯',
    description: '公司主导5级，高分润激励',
    badge: '高激励',
    category: 'basic',
    levels: [
      { id: '5', name: 'G1平台总裁', minRevenue: 1000000, commissionRate: 15, roleCategory: 'company', upgradeCondition: '业绩达¥100万', iconName: 'Crown', profitMethod: 'fixed_rate', methodConfig: { rate: 15 } },
      { id: '4', name: 'G2选品总监', minRevenue: 500000, commissionRate: 12, roleCategory: 'company', upgradeCondition: '业绩达¥50万', iconName: 'Star', profitMethod: 'fixed_rate', methodConfig: { rate: 12 } },
      { id: '3', name: 'G3招商主席', minRevenue: 200000, commissionRate: 10, roleCategory: 'company', upgradeCondition: '业绩达¥20万', iconName: 'Award', profitMethod: 'fixed_rate', methodConfig: { rate: 10 } },
      { id: '2', name: '业务经理', minRevenue: 50000, commissionRate: 8, roleCategory: 'company', upgradeCondition: '业绩达¥5万', iconName: 'Briefcase', profitMethod: 'fixed_rate', methodConfig: { rate: 8 } },
      { id: '1', name: '运营专员', minRevenue: 0, commissionRate: 6, roleCategory: 'company', upgradeCondition: '新人起步等级', iconName: 'Users', profitMethod: 'fixed_rate', methodConfig: { rate: 6 } }
    ]
  },
  // 裂变类
  {
    id: 'fission',
    name: '裂变增长模式',
    icon: '🚀',
    description: '直推+N代抽成，激励团队裂变',
    badge: '裂变',
    category: 'fission',
    levels: [
      { id: '4', name: '裂变总监', minRevenue: 500000, commissionRate: 10, roleCategory: 'company', upgradeCondition: '直推30人，团队¥50万', iconName: 'Crown', profitMethod: 'generation_commission', methodConfig: { gen1Rate: 10, gen2Rate: 5, gen3Rate: 3, gen4Rate: 2 } },
      { id: '3', name: '裂变经理', minRevenue: 200000, commissionRate: 8, roleCategory: 'agent', upgradeCondition: '直推20人', iconName: 'Zap', profitMethod: 'direct_reward', methodConfig: { directRate: 10 } },
      { id: '2', name: '裂变专员', minRevenue: 50000, commissionRate: 6, roleCategory: 'agent', upgradeCondition: '直推10人', iconName: 'Users', profitMethod: 'direct_reward', methodConfig: { directRate: 8 } },
      { id: '1', name: '新人', minRevenue: 0, commissionRate: 5, roleCategory: 'agent', upgradeCondition: '新人起步', iconName: 'Users', profitMethod: 'fixed_rate', methodConfig: { rate: 5 } }
    ]
  },
  {
    id: 'team_growth',
    name: '团队成长模式',
    icon: '👥',
    description: '平级奖励+团队业绩奖，培养型',
    badge: '培养',
    category: 'fission',
    levels: [
      { id: '3', name: '团队总监', minRevenue: 500000, commissionRate: 10, roleCategory: 'company', upgradeCondition: '培养5个经理', iconName: 'Crown', profitMethod: 'peer_reward', methodConfig: { baseRate: 10, peerBonus: 3 } },
      { id: '2', name: '团队经理', minRevenue: 100000, commissionRate: 8, roleCategory: 'agent', upgradeCondition: '培养3个专员', iconName: 'Award', profitMethod: 'peer_reward', methodConfig: { baseRate: 8, peerBonus: 2 } },
      { id: '1', name: '团队专员', minRevenue: 0, commissionRate: 5, roleCategory: 'agent', upgradeCondition: '新人起步', iconName: 'Users', profitMethod: 'team_performance', methodConfig: { teamThreshold: 100000, teamRate: 2 } }
    ]
  },
  // 合伙人类
  {
    id: 'partner',
    name: '合伙人模式',
    icon: '💎',
    description: '股权+全球分红，长期绑定',
    badge: '合伙人',
    category: 'partner',
    levels: [
      { id: '3', name: '股东合伙人', minRevenue: 1000000, commissionRate: 15, roleCategory: 'company', upgradeCondition: '业绩¥100万，获得股权', iconName: 'Crown', profitMethod: 'equity_dividend', methodConfig: { equityRate: 0.1, dividendRate: 50 } },
      { id: '2', name: '高级合伙人', minRevenue: 500000, commissionRate: 12, roleCategory: 'company', upgradeCondition: '业绩¥50万', iconName: 'Star', profitMethod: 'global_dividend', methodConfig: { poolRate: 30, weight: 10, period: '季度' } },
      { id: '1', name: '初级合伙人', minRevenue: 100000, commissionRate: 8, roleCategory: 'company', upgradeCondition: '业绩¥10万', iconName: 'Award', profitMethod: 'global_dividend', methodConfig: { poolRate: 30, weight: 5, period: '季度' } }
    ]
  },
  {
    id: 'regional',
    name: '区域合伙模式',
    icon: '🗺️',
    description: '区域分红，城市合伙人体系',
    badge: '区域',
    category: 'partner',
    levels: [
      { id: '3', name: '省级合伙人', minRevenue: 1000000, commissionRate: 12, roleCategory: 'company', upgradeCondition: '省级独家', iconName: 'Crown', profitMethod: 'regional_dividend', methodConfig: { region: '省', poolRate: 25, rankWeight: 10 } },
      { id: '2', name: '市级合伙人', minRevenue: 500000, commissionRate: 10, roleCategory: 'company', upgradeCondition: '市级独家', iconName: 'Star', profitMethod: 'regional_dividend', methodConfig: { region: '市', poolRate: 20, rankWeight: 8 } },
      { id: '1', name: '区级合伙人', minRevenue: 100000, commissionRate: 8, roleCategory: 'agent', upgradeCondition: '区级渠道', iconName: 'MapPin', profitMethod: 'regional_dividend', methodConfig: { region: '区', poolRate: 15, rankWeight: 5 } }
    ]
  },
  // 零售类
  {
    id: 'retail',
    name: '零售差价模式',
    icon: '💰',
    description: '层级差价，适合零售型平台',
    badge: '零售',
    category: 'retail',
    levels: [
      { id: '4', name: '创始合伙人', minRevenue: 500000, commissionRate: 50, roleCategory: 'company', upgradeCondition: '拿货5折，卖原价赚50%', iconName: 'Crown', profitMethod: 'tier_difference', methodConfig: { myDiscount: 50, subDiscount: 60 } },
      { id: '3', name: '核心渠道', minRevenue: 200000, commissionRate: 40, roleCategory: 'company', upgradeCondition: '拿货6折，卖原价赚40%', iconName: 'Star', profitMethod: 'tier_difference', methodConfig: { myDiscount: 60, subDiscount: 70 } },
      { id: '2', name: '高级渠道', minRevenue: 50000, commissionRate: 30, roleCategory: 'agent', upgradeCondition: '拿货7折，卖原价赚30%', iconName: 'Award', profitMethod: 'tier_difference', methodConfig: { myDiscount: 70, subDiscount: 80 } },
      { id: '1', name: '普通渠道', minRevenue: 0, commissionRate: 20, roleCategory: 'agent', upgradeCondition: '拿货8折，卖原价赚20%', iconName: 'Users', profitMethod: 'tier_difference', methodConfig: { myDiscount: 80, subDiscount: 90 } }
    ]
  },
  {
    id: 'ladder',
    name: '阶梯激励模式',
    icon: '📈',
    description: '业绩越高比例越高，动态激励',
    badge: '动态',
    category: 'retail',
    levels: [
      { id: '2', name: '高级销售', minRevenue: 100000, commissionRate: 12, roleCategory: 'company', upgradeCondition: '业绩越高比例越高', iconName: 'TrendingUp', profitMethod: 'ladder_rate', methodConfig: { tier1Threshold: 100000, tier1Rate: 8, tier2Threshold: 500000, tier2Rate: 10, tier3Rate: 12 } },
      { id: '1', name: '销售专员', minRevenue: 0, commissionRate: 8, roleCategory: 'agent', upgradeCondition: '新人起步', iconName: 'Users', profitMethod: 'ladder_rate', methodConfig: { tier1Threshold: 50000, tier1Rate: 5, tier2Threshold: 100000, tier2Rate: 8, tier3Rate: 10 } }
    ]
  }
];

// 图标映射
const iconMap: Record<string, any> = {
  "平台总裁": Crown,
  "选品总监": Star,
  "招商主席": Award,
  "招商经理": Zap,
  "招商专员": Users,
  "MapPin": MapPin,
  "TrendingUp": TrendingUp,
  "Gift": Gift,
  "Zap": Zap,
  "Crown": Crown,
  "Award": Award,
  "Star": Star,
  "Users": Users
};

// 分润方式分组
const methodCategories = [
  { id: 'basic', name: '基础分润类', methods: ['fixed_rate', 'tier_difference', 'ladder_rate', 'cumulative_rebate'] },
  { id: 'team', name: '团队裂变类', methods: ['direct_reward', 'generation_commission', 'peer_reward', 'team_performance', 'fission_bonus'] },
  { id: 'dividend', name: '分红池类', methods: ['global_dividend', 'regional_dividend', 'category_dividend', 'equity_dividend'] },
  { id: 'special', name: '特殊激励类', methods: ['point_difference', 'service_commission', 'activity_bonus'] }
];

export function MiniProfitConfig({
  onBack,
  levels,
  onUpdateLevels
}: {
  onBack: () => void;
  levels: ProfitLevel[];
  onUpdateLevels: (levels: ProfitLevel[]) => void;
}) {
  const [activeTab, setActiveTab] = useState<RoleTab>('company');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<ProfitLevel>>({});
  const [showTemplateSelect, setShowTemplateSelect] = useState(false);
  const [showMethodSelector, setShowMethodSelector] = useState(false);
  const [templateFilter, setTemplateFilter] = useState<'all' | 'basic' | 'fission' | 'partner' | 'retail'>('all');
  const [editingMethodIndex, setEditingMethodIndex] = useState<number | null>(null); // 正在编辑的分润方式索引
  const [showInlineMethodSelector, setShowInlineMethodSelector] = useState(false); // 内联分润方式选择器
  const [configMode, setConfigMode] = useState<'individual' | 'batch'>('individual'); // 配置模式：individual=单身份配置, batch=批量配置
  const [globalProfitMethods, setGlobalProfitMethods] = useState<Array<{ method: ProfitMethod; config: Record<string, any> }>>([]); // 全局分润方式（批量模式用）

  // 根据Tab筛选等级
  const filteredLevels = levels
    .filter(l => l.roleCategory === activeTab)
    .sort((a, b) => b.minRevenue - a.minRevenue)
    .map(level => {
      // 兼容性处理：将旧格式转换为新格式
      if ('profitMethod' in level && 'methodConfig' in level && !level.profitMethods) {
        const { profitMethod, methodConfig, ...rest } = level as any;
        return {
          ...rest,
          profitMethods: profitMethod && methodConfig 
            ? [{ method: profitMethod, config: methodConfig }]
            : []
        } as ProfitLevel;
      }
      return level;
    });

  const handleEditLevel = (level: ProfitLevel) => {
    // 兼容性处理：确保总是使用新格式
    let formattedLevel = { ...level };
    if ('profitMethod' in formattedLevel && 'methodConfig' in formattedLevel && !formattedLevel.profitMethods) {
      const { profitMethod, methodConfig, ...rest } = formattedLevel as any;
      formattedLevel = {
        ...rest,
        profitMethods: profitMethod && methodConfig 
          ? [{ method: profitMethod, config: methodConfig }]
          : []
      } as ProfitLevel;
    }
    
    setEditingId(level.id);
    setEditForm(formattedLevel);
  };

  const handleSaveEdit = () => {
    if (editingId && editForm.name) {
      const updatedLevels = levels.map(l => l.id === editingId ? editForm as ProfitLevel : l);
      onUpdateLevels(updatedLevels);
      setEditingId(null);
      setEditForm({});
      setEditingMethodIndex(null);
    }
  };

  const handleDeleteLevel = (id: string) => {
    if (confirm('确定要删除这个等级吗？')) {
      onUpdateLevels(levels.filter(l => l.id !== id));
    }
  };

  const handleAddLevel = () => {
    const newId = Math.max(...levels.map(l => Number(l.id)), 0) + 1;
    const newLevel: ProfitLevel = {
      id: newId.toString(),
      name: '新等级',
      minRevenue: 0,
      commissionRate: 5,
      roleCategory: activeTab,
      profitMethods: [
        { method: 'fixed_rate', config: { rate: 5 } }
      ]
    };
    onUpdateLevels([...levels, newLevel]);
    setEditingId(newId.toString());
    setEditForm(newLevel);
  };

  // 添加分润方式
  const handleAddProfitMethod = () => {
    setEditingMethodIndex(null);
    setShowInlineMethodSelector(true); // 显示内联选择器而不是弹窗
  };

  // 选择分润方式（新增或编辑）
  const handleSelectMethod = (methodId: ProfitMethod) => {
    const method = profitMethods.find(m => m.id === methodId);
    if (method) {
      const defaultConfig: Record<string, any> = {};
      method.configFields.forEach(field => {
        defaultConfig[field.key] = '';
      });
      
      const currentMethods = editForm.profitMethods || [];
      
      if (editingMethodIndex !== null) {
        // 编辑现有分润方式
        const updatedMethods = [...currentMethods];
        updatedMethods[editingMethodIndex] = {
          method: methodId,
          config: defaultConfig
        };
        setEditForm({
          ...editForm,
          profitMethods: updatedMethods
        });
      } else {
        // 添加新分润方式
        setEditForm({
          ...editForm,
          profitMethods: [
            ...currentMethods,
            { method: methodId, config: defaultConfig }
          ]
        });
      }
      
      setShowMethodSelector(false);
      setShowInlineMethodSelector(false); // 同时关闭内联选择器
      setEditingMethodIndex(null);
    }
  };

  // 更新分润方式配置
  const handleUpdateMethodConfig = (index: number, key: string, value: any) => {
    const currentMethods = editForm.profitMethods || [];
    const updatedMethods = [...currentMethods];
    updatedMethods[index] = {
      ...updatedMethods[index],
      config: {
        ...updatedMethods[index].config,
        [key]: value
      }
    };
    setEditForm({
      ...editForm,
      profitMethods: updatedMethods
    });
  };

  // 删除分润方式
  const handleDeleteMethod = (index: number) => {
    const currentMethods = editForm.profitMethods || [];
    const updatedMethods = currentMethods.filter((_, i) => i !== index);
    setEditForm({
      ...editForm,
      profitMethods: updatedMethods
    });
  };

  // 编辑分润方式
  const handleEditMethod = (index: number) => {
    setEditingMethodIndex(index);
    setShowMethodSelector(true);
  };

  // 筛选模版
  const filteredTemplates = templateFilter === 'all' 
    ? templates 
    : templates.filter(t => t.category === templateFilter);

  // 批量模式：添加全局分润方式
  const handleAddGlobalProfitMethod = () => {
    setShowInlineMethodSelector(true);
  };

  // 批量模式：选择分润方式
  const handleSelectGlobalMethod = (methodId: ProfitMethod) => {
    const method = profitMethods.find(m => m.id === methodId);
    if (method) {
      const defaultConfig: Record<string, any> = {};
      method.configFields.forEach(field => {
        defaultConfig[field.key] = '';
      });
      
      setGlobalProfitMethods([
        ...globalProfitMethods,
        { method: methodId, config: defaultConfig }
      ]);
      
      setShowInlineMethodSelector(false);
    }
  };

  // 批量模式：删除全局分润方式
  const handleDeleteGlobalMethod = (index: number) => {
    setGlobalProfitMethods(globalProfitMethods.filter((_, i) => i !== index));
  };

  // 批量模式：更新全局分润方式配置
  const handleUpdateGlobalMethodConfig = (index: number, key: string, value: any) => {
    const updated = [...globalProfitMethods];
    updated[index] = {
      ...updated[index],
      config: {
        ...updated[index].config,
        [key]: value
      }
    };
    setGlobalProfitMethods(updated);
  };

  // 批量模式：切换身份的分润方式
  const handleToggleLevelMethod = (levelId: string, methodId: ProfitMethod, config: Record<string, any>, isChecked: boolean) => {
    const updatedLevels = levels.map(l => {
      if (l.id === levelId) {
        if (isChecked) {
          // 添加分润方式
          return {
            ...l,
            profitMethods: [...(l.profitMethods || []), { method: methodId, config }]
          };
        } else {
          // 移除分润方式
          return {
            ...l,
            profitMethods: (l.profitMethods || []).filter(m => m.method !== methodId)
          };
        }
      }
      return l;
    });
    onUpdateLevels(updatedLevels);
  };

  return (
    <div className="h-full bg-[#F5F7F9] flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 bg-white border-b border-gray-200 flex justify-between items-center sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <ArrowLeft className="w-4 h-4 text-gray-700" />
          </button>
          <div>
            <h1 className="font-black text-base text-gray-900">分润规则配置</h1>
            <p className="text-[10px] text-gray-400 font-medium">Commission Rules Configuration</p>
          </div>
        </div>
        <button 
          onClick={() => setShowTemplateSelect(true)}
          className="flex items-center gap-1.5 text-[11px] font-black text-white bg-black px-4 py-2 rounded-full shadow-md hover:scale-105 transition-all"
        >
          <Layers className="w-3.5 h-3.5" />
          模式模版
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="p-4 space-y-4">
          {/* 配置模式切换器 */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-3">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <h3 className="font-black text-xs text-gray-900 mb-1">配置模式</h3>
                <p className="text-[9px] text-gray-500">选择适合的配置方式</p>
              </div>
              <div className="flex p-1 bg-gray-100 rounded-xl">
                <button
                  onClick={() => setConfigMode('individual')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    configMode === 'individual'
                      ? 'bg-black text-[#CCFF00] shadow-md'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Edit2 className="w-3 h-3" />
                    <span>单身份配置</span>
                  </div>
                </button>
                <button
                  onClick={() => setConfigMode('batch')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    configMode === 'batch'
                      ? 'bg-black text-[#CCFF00] shadow-md'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3 h-3" />
                    <span>批量配置</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* 批量配置模式 */}
          {configMode === 'batch' ? (
            <>
              {/* 分润方式管理区域 */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="font-black text-sm text-gray-900">分润方式管理</h2>
                    <p className="text-[10px] text-gray-500 mt-0.5">统一配置分润方式，批量应用到身份</p>
                  </div>
                  <button
                    onClick={handleAddGlobalProfitMethod}
                    className="flex items-center gap-1.5 text-xs font-black text-white bg-black px-3 py-2 rounded-xl shadow-md hover:scale-105 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    添加方式
                  </button>
                </div>

                {/* 分润方式列表 */}
                {globalProfitMethods.length === 0 && !showInlineMethodSelector ? (
                  <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-300">
                    <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 font-medium mb-2">还没有配置分润方式</p>
                    <p className="text-xs text-gray-500 mb-4">添加分润方式后，可以批量应用到多个身份</p>
                    <button
                      onClick={handleAddGlobalProfitMethod}
                      className="inline-flex items-center gap-2 text-sm font-bold text-black bg-[#CCFF00] px-4 py-2 rounded-xl hover:scale-105 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      添加第一个分润方式
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {globalProfitMethods.map((pm, index) => {
                      const methodInfo = profitMethods.find(m => m.id === pm.method);
                      if (!methodInfo) return null;
                      
                      return (
                        <div key={index} className="bg-gradient-to-r from-[#CCFF00]/5 to-white rounded-xl border-2 border-gray-200 hover:border-[#CCFF00]/50 transition-all">
                          {/* 分润方式头部 */}
                          <div className="p-3 border-b border-gray-100">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3 flex-1">
                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#CCFF00] to-[#CCFF00]/70 flex items-center justify-center text-xl shadow-md">
                                  {methodInfo.icon}
                                </div>
                                <div className="flex-1">
                                  <div className="font-black text-sm text-gray-900 mb-0.5">{methodInfo.name}</div>
                                  <div className="text-[10px] text-gray-500">{methodInfo.description}</div>
                                </div>
                              </div>
                              <button
                                onClick={() => handleDeleteGlobalMethod(index)}
                                className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-red-500 hover:text-white text-gray-500 flex items-center justify-center transition-all"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* 配置区域 */}
                          <div className="p-3 space-y-3">
                            {/* 参数配置 */}
                            {methodInfo.configFields.length > 0 && (
                              <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                  <Settings className="w-3.5 h-3.5 text-gray-600" />
                                  <span className="text-[10px] font-black text-gray-600 uppercase">参数配置</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                  {methodInfo.configFields.map((field) => (
                                    <div key={field.key} className={field.type === 'text' ? 'col-span-3' : ''}>
                                      <label className="text-[9px] font-bold text-gray-500 mb-1 block">{field.label}</label>
                                      <div className="relative">
                                        {field.type === 'percentage' && (
                                          <Percent className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                                        )}
                                        {field.type === 'number' && field.unit === '元' && (
                                          <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                                        )}
                                        <input
                                          type={field.type === 'text' ? 'text' : 'number'}
                                          value={pm.config?.[field.key] || ''}
                                          onChange={(e) => handleUpdateGlobalMethodConfig(index, field.key, field.type === 'text' ? e.target.value : Number(e.target.value))}
                                          className="w-full bg-white border-2 border-gray-200 rounded-lg pl-7 pr-2 py-1.5 text-[10px] font-bold font-mono focus:outline-none focus:border-[#CCFF00] transition-all"
                                          placeholder={field.placeholder}
                                        />
                                        {field.unit && (
                                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-gray-400 font-medium">{field.unit}</span>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* 应用到身份 */}
                            <div>
                              <div className="flex items-center gap-1.5 mb-2">
                                <Users className="w-3.5 h-3.5 text-gray-600" />
                                <span className="text-[10px] font-black text-gray-600 uppercase">应用到身份</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {levels.map((level) => {
                                  const isApplied = level.profitMethods?.some(m => m.method === pm.method) || false;
                                  return (
                                    <label 
                                      key={level.id}
                                      className={`flex items-center gap-2 border-2 rounded-lg px-2.5 py-2 cursor-pointer transition-all ${
                                        isApplied
                                          ? 'bg-[#CCFF00]/10 border-[#CCFF00] shadow-sm'
                                          : 'bg-gray-50 hover:bg-[#CCFF00]/5 border-gray-200 hover:border-[#CCFF00]/30'
                                      }`}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isApplied}
                                        onChange={(e) => handleToggleLevelMethod(level.id, pm.method, pm.config, e.target.checked)}
                                        className="w-4 h-4 rounded border-2 border-gray-300 text-black focus:ring-2 focus:ring-[#CCFF00]"
                                      />
                                      <div className="flex-1">
                                        <div className="text-xs font-bold text-gray-700">{level.name}</div>
                                        <div className={`text-[9px] font-medium ${
                                          level.roleCategory === 'company' ? 'text-orange-600' : 'text-blue-600'
                                        }`}>
                                          {level.roleCategory === 'company' ? '公司' : '渠道商'}
                                        </div>
                                      </div>
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* 内联分润方式选择器 */}
                    {showInlineMethodSelector && (
                      <div className="bg-white rounded-xl border-2 border-[#CCFF00] shadow-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Calculator className="w-4 h-4 text-gray-700" />
                            <span className="text-sm font-black text-gray-900">选择分润方式</span>
                          </div>
                          <button
                            onClick={() => setShowInlineMethodSelector(false)}
                            className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                          >
                            <X className="w-3.5 h-3.5 text-gray-600" />
                          </button>
                        </div>
                        
                        {/* 分组显示分润方式 */}
                        <div className="space-y-3 max-h-[400px] overflow-y-auto">
                          {methodCategories.map(category => (
                            <div key={category.id}>
                              <div className="text-[10px] font-black text-gray-600 mb-2 px-1 uppercase tracking-wide">{category.name}</div>
                              <div className="grid grid-cols-2 gap-2">
                                {category.methods.map(methodId => {
                                  const method = profitMethods.find(m => m.id === methodId);
                                  if (!method) return null;
                                  return (
                                    <button
                                      key={method.id}
                                      onClick={() => handleSelectGlobalMethod(method.id)}
                                      className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-3 text-left hover:border-[#CCFF00] hover:shadow-md transition-all group"
                                    >
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="text-lg">{method.icon}</span>
                                        <span className="text-[11px] font-black text-gray-900 leading-tight">{method.name}</span>
                                      </div>
                                      <p className="text-[9px] text-gray-500 leading-snug line-clamp-2">{method.description}</p>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 身份概览 */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
                <h2 className="font-black text-sm text-gray-900 mb-3">身份配置概览</h2>
                <div className="space-y-2">
                  {levels.map((level) => {
                    const IconComponent = iconMap[level.name] || Shield;
                    const levelMethods = level.profitMethods || [];
                    return (
                      <div key={level.id} className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-sm ${
                            level.roleCategory === 'company' 
                              ? 'bg-gradient-to-br from-orange-500 to-red-500' 
                              : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                          }`}>
                            <IconComponent className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-xs text-gray-900">{level.name}</div>
                            <div className="text-[9px] text-gray-500">
                              {levelMethods.length > 0 ? `${levelMethods.length} 个分润方式` : '未配置'}
                            </div>
                          </div>
                        </div>
                        {levelMethods.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {levelMethods.map((pm, idx) => {
                              const methodInfo = profitMethods.find(m => m.id === pm.method);
                              return methodInfo ? (
                                <span 
                                  key={idx} 
                                  className="flex items-center gap-1 text-[#CCFF00] bg-black/5 px-2 py-0.5 rounded-full border border-black/10"
                                >
                                  <span className="text-[9px]">{methodInfo.icon}</span>
                                  <span className="text-[9px] font-bold">{methodInfo.name}</span>
                                </span>
                              ) : null;
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            /* 单身份配置模式（原有UI） */
            <>
              {/* Tab Switcher with Role Descriptions */}
              <div className="flex p-1.5 bg-white rounded-2xl shadow-sm border border-gray-200">
            <button
              onClick={() => setActiveTab('company')}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 rounded-xl transition-all ${
                activeTab === 'company'
                  ? 'bg-black text-[#CCFF00] shadow-lg'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span className="font-black text-sm">公司角色</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  activeTab === 'company' 
                    ? 'bg-[#CCFF00]/20 text-[#CCFF00]' 
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {levels.filter(l => l.roleCategory === 'company').length}
                </span>
              </div>
              <span className={`text-[9px] ${
                activeTab === 'company' ? 'text-[#CCFF00]/70' : 'text-gray-400'
              }`}>
                平台核心团队，负责运营决策
              </span>
            </button>
            <button
              onClick={() => setActiveTab('agent')}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 rounded-xl transition-all ${
                activeTab === 'agent'
                  ? 'bg-black text-[#CCFF00] shadow-lg'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span className="font-black text-sm">渠道商角色</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  activeTab === 'agent' 
                    ? 'bg-[#CCFF00]/20 text-[#CCFF00]' 
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {levels.filter(l => l.roleCategory === 'agent').length}
                </span>
              </div>
              <span className={`text-[9px] ${
                activeTab === 'agent' ? 'text-[#CCFF00]/70' : 'text-gray-400'
              }`}>
                推广渠道商，负责市场拓展
              </span>
            </button>
          </div>

          {/* Rules List */}
          {filteredLevels.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border-2 border-dashed border-gray-300">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                activeTab === 'company' 
                  ? 'bg-gradient-to-br from-orange-500 to-red-500' 
                  : 'bg-gradient-to-br from-blue-500 to-cyan-500'
              }`}>
                {activeTab === 'company' ? (
                  <Building2 className="w-8 h-8 text-white" />
                ) : (
                  <Briefcase className="w-8 h-8 text-white" />
                )}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">
                暂无{activeTab === 'company' ? '公司' : '渠道商'}角色配置
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                点击下方按钮添加第一个{activeTab === 'company' ? '公司' : '渠道商'}等级
              </p>
              <button
                onClick={handleAddLevel}
                className="inline-flex items-center gap-2 bg-black text-[#CCFF00] px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition-transform"
              >
                <Plus className="w-4 h-4" />
                添加等级
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredLevels.map((level, index) => {
                const isEditing = editingId === level.id;
                const IconComponent = iconMap[level.name] || Shield;
                const isHighest = index === 0;

                if (isEditing) {
                  return (
                    <motion.div
                      key={level.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white rounded-2xl shadow-xl border-2 border-[#CCFF00] overflow-hidden"
                    >
                      <div className="bg-black text-[#CCFF00] px-5 py-4 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Edit2 className="w-4 h-4" />
                          <span className="font-bold text-sm">编辑规则</span>
                        </div>
                        <button 
                          onClick={() => {
                            setEditingId(null);
                            setEditForm({});
                            setEditingMethodIndex(null);
                            setShowInlineMethodSelector(false);
                          }}
                          className="w-8 h-8 rounded-full bg-[#CCFF00]/20 hover:bg-[#CCFF00]/30 flex items-center justify-center transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
                        {/* 基础信息 */}
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 mb-2 block">等级名称</label>
                          <input
                            type="text"
                            value={editForm.name || ''}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all"
                            placeholder="例如：招商专员"
                          />
                        </div>

                        {/* 分润方式管理 */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="text-[10px] font-bold text-gray-500">分润方式</label>
                            <button
                              onClick={handleAddProfitMethod}
                              className="flex items-center gap-1 text-[10px] font-bold text-[#CCFF00] bg-black px-2 py-1 rounded-md hover:scale-105 transition-all"
                            >
                              <Plus className="w-3 h-3" />
                              添加方式
                            </button>
                          </div>
                          
                          {(!editForm.profitMethods || editForm.profitMethods.length === 0) && !showInlineMethodSelector ? (
                            <div className="bg-gray-50 rounded-xl p-6 text-center border-2 border-dashed border-gray-300">
                              <Calculator className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-xs text-gray-500 mb-3">还没有配置分润方式</p>
                              <button
                                onClick={handleAddProfitMethod}
                                className="inline-flex items-center gap-1 text-xs font-bold text-black bg-[#CCFF00] px-3 py-1.5 rounded-lg hover:scale-105 transition-all"
                              >
                                <Plus className="w-3 h-3" />
                                添加第一个
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {editForm.profitMethods && editForm.profitMethods.map((pm, index) => {
                                const methodInfo = profitMethods.find(m => m.id === pm.method);
                                if (!methodInfo) return null;
                                
                                return (
                                  <div key={index} className="bg-gradient-to-r from-[#CCFF00]/10 to-[#CCFF00]/5 rounded-xl p-3 border border-[#CCFF00]/30">
                                    <div className="flex items-start justify-between mb-2">
                                      <div className="flex items-center gap-2 flex-1">
                                        <span className="text-lg">{methodInfo.icon}</span>
                                        <div className="flex-1">
                                          <div className="font-bold text-xs text-gray-900">{methodInfo.name}</div>
                                          <div className="text-[10px] text-gray-500">{methodInfo.description}</div>
                                        </div>
                                      </div>
                                      <div className="flex gap-1">
                                        <button
                                          onClick={() => handleDeleteMethod(index)}
                                          className="w-6 h-6 rounded-md bg-white/50 hover:bg-red-500 hover:text-white text-gray-600 flex items-center justify-center transition-all"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    </div>
                                    
                                    {/* 配置参数 */}
                                    {methodInfo.configFields.length > 0 && (
                                      <div className="bg-white/50 rounded-lg p-2 space-y-2">
                                        <div className="flex items-center gap-1">
                                          <Settings className="w-3 h-3 text-gray-500" />
                                          <span className="text-[10px] font-bold text-gray-600">参数配置</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                          {methodInfo.configFields.map((field) => (
                                            <div key={field.key} className={field.type === 'text' ? 'col-span-2' : ''}>
                                              <label className="text-[9px] font-bold text-gray-500 mb-1 block">{field.label}</label>
                                              <div className="relative">
                                                {field.type === 'percentage' && (
                                                  <Percent className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                                                )}
                                                {field.type === 'number' && field.unit === '元' && (
                                                  <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                                                )}
                                                <input
                                                  type={field.type === 'text' ? 'text' : 'number'}
                                                  value={pm.config?.[field.key] || ''}
                                                  onChange={(e) => handleUpdateMethodConfig(index, field.key, field.type === 'text' ? e.target.value : Number(e.target.value))}
                                                  className="w-full bg-white border border-gray-200 rounded-lg pl-7 pr-3 py-1.5 text-[10px] font-bold font-mono focus:outline-none focus:border-[#CCFF00] transition-all"
                                                  placeholder={field.placeholder}
                                                />
                                                {field.unit && (
                                                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-gray-400 font-medium">{field.unit}</span>
                                                )}
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                              
                              {/* 内联分润方式选择器 */}
                              {showInlineMethodSelector && (
                                <div className="bg-white rounded-xl border-2 border-[#CCFF00] p-4 space-y-3">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                      <Calculator className="w-4 h-4 text-gray-700" />
                                      <span className="text-xs font-black text-gray-900">选择分润方式</span>
                                    </div>
                                    <button
                                      onClick={() => setShowInlineMethodSelector(false)}
                                      className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                                    >
                                      <X className="w-3 h-3 text-gray-600" />
                                    </button>
                                  </div>
                                  
                                  {/* 分组显示分润方式 */}
                                  <div className="space-y-3 max-h-[300px] overflow-y-auto">
                                    {methodCategories.map(category => (
                                      <div key={category.id}>
                                        <div className="text-[10px] font-black text-gray-600 mb-2 uppercase">{category.name}</div>
                                        <div className="grid grid-cols-2 gap-2">
                                          {category.methods.map(methodId => {
                                            const method = profitMethods.find(m => m.id === methodId);
                                            if (!method) return null;
                                            return (
                                              <button
                                                key={method.id}
                                                onClick={() => handleSelectMethod(method.id)}
                                                className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-lg p-2 text-left hover:border-[#CCFF00] hover:shadow-md transition-all group"
                                              >
                                                <div className="flex items-center gap-2 mb-1">
                                                  <span className="text-base">{method.icon}</span>
                                                  <span className="text-[10px] font-bold text-gray-900 leading-tight">{method.name}</span>
                                                </div>
                                                <p className="text-[9px] text-gray-500 leading-tight line-clamp-2">{method.description}</p>
                                              </button>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* 晋升门槛 */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 mb-2 block">晋升门槛 (元)</label>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="number"
                                value={editForm.minRevenue || 0}
                                onChange={(e) => setEditForm({ ...editForm, minRevenue: Number(e.target.value) })}
                                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm font-bold font-mono focus:outline-none focus:border-black transition-all"
                                placeholder="50000"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 mb-2 block">显示比例 (%)</label>
                            <div className="relative">
                              <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="number"
                                value={editForm.commissionRate || 0}
                                onChange={(e) => setEditForm({ ...editForm, commissionRate: Number(e.target.value) })}
                                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm font-bold font-mono focus:outline-none focus:border-black transition-all"
                                placeholder="5"
                              />
                            </div>
                          </div>
                        </div>

                        {/* 晋升条件 */}
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 mb-2 block">晋升条件</label>
                          <input
                            type="text"
                            value={editForm.upgradeCondition || ''}
                            onChange={(e) => setEditForm({ ...editForm, upgradeCondition: e.target.value })}
                            className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-all"
                            placeholder="例如：业绩达¥5万，邀请10人"
                          />
                        </div>

                        {/* 操作按钮 */}
                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => {
                              setEditingId(null);
                              setEditForm({});
                              setEditingMethodIndex(null);
                              setShowInlineMethodSelector(false);
                            }}
                            className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                          >
                            取消
                          </button>
                          <button
                            onClick={handleSaveEdit}
                            className="flex-1 bg-black text-[#CCFF00] font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
                          >
                            <Save className="w-4 h-4" />
                            保存
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                }

                // 显示模式
                const levelMethods = level.profitMethods || [];

                return (
                  <motion.div
                    key={level.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all overflow-hidden group"
                  >
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md ${
                          level.roleCategory === 'company' 
                            ? 'bg-gradient-to-br from-orange-500 to-red-500' 
                            : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                        }`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-black text-base text-gray-900">{level.name}</h3>
                            {isHighest && (
                              <span className="text-[9px] px-2 py-0.5 bg-[#CCFF00] text-black rounded-full font-black">
                                MAX
                              </span>
                            )}
                            <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                              level.roleCategory === 'company' 
                                ? 'bg-orange-100 text-orange-600' 
                                : 'bg-blue-100 text-blue-600'
                            }`}>
                              {level.roleCategory === 'company' ? '公司' : '渠道商'}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Percent className="w-3 h-3" />
                              {level.commissionRate}%
                            </span>
                            <span className="flex items-center gap-1">
                              <Target className="w-3 h-3" />
                              ¥{(level.minRevenue / 10000).toFixed(1)}万
                            </span>
                          </div>
                          {/* 显示多个分润方式 */}
                          {levelMethods.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {levelMethods.map((pm, idx) => {
                                const methodInfo = profitMethods.find(m => m.id === pm.method);
                                return methodInfo ? (
                                  <span 
                                    key={idx} 
                                    className="flex items-center gap-1 text-[#CCFF00] bg-black/5 px-2 py-0.5 rounded-full border border-black/10"
                                  >
                                    <span className="text-[10px]">{methodInfo.icon}</span>
                                    <span className="text-[10px] font-bold">{methodInfo.name}</span>
                                  </span>
                                ) : null;
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEditLevel(level)}
                          className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-black hover:text-[#CCFF00] text-gray-600 flex items-center justify-center transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteLevel(level.id)}
                          className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-red-500 hover:text-white text-gray-600 flex items-center justify-center transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {level.upgradeCondition && (
                      <div className="px-4 pb-4">
                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                          <div className="flex items-center gap-2 mb-1">
                            <TrendingUp className="w-3 h-3 text-gray-500" />
                            <span className="text-[10px] font-bold text-gray-500">晋升条件</span>
                          </div>
                          <p className="text-xs font-medium text-gray-700">{level.upgradeCondition}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Floating Add Button */}
          {filteredLevels.length > 0 && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={handleAddLevel}
              className="fixed bottom-6 right-6 w-14 h-14 bg-black text-[#CCFF00] rounded-full shadow-[0_0_30px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30"
            >
              <Plus className="w-6 h-6" />
            </motion.button>
          )}
      </>
    )}
  </div>
</div>

      {/* Method Selector Modal */}
      <AnimatePresence>
        {showMethodSelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowMethodSelector(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-black to-gray-900 text-[#CCFF00] px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calculator className="w-5 h-5" />
                  <h2 className="font-black text-lg">选择分润方式</h2>
                </div>
                <button
                  onClick={() => setShowMethodSelector(false)}
                  className="w-8 h-8 rounded-full bg-[#CCFF00]/20 hover:bg-[#CCFF00]/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 overflow-y-auto max-h-[calc(85vh-80px)] space-y-4">
                {/* Tips */}
                <div className="bg-gradient-to-r from-[#CCFF00]/20 to-[#CCFF00]/10 rounded-2xl p-3 border border-[#CCFF00]/30">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-gray-700 mt-0.5 flex-shrink-0" />
                    <p className="text-[11px] text-gray-700 leading-relaxed">
                      共16种分润方式供选择，每种方式适用不同的业务场景。选择后可以配置具体参数。
                    </p>
                  </div>
                </div>

                {/* Method Categories */}
                {methodCategories.map((category) => (
                  <div key={category.id}>
                    <h3 className="text-xs font-black text-gray-700 mb-2 flex items-center gap-2">
                      <div className="w-1 h-4 bg-[#CCFF00] rounded-full"></div>
                      {category.name}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {category.methods.map((methodId) => {
                        const method = profitMethods.find(m => m.id === methodId);
                        if (!method) return null;
                        
                        const isSelected = editForm.profitMethod === method.id;
                        
                        return (
                          <button
                            key={method.id}
                            onClick={() => handleSelectMethod(method.id)}
                            className={`text-left p-3 rounded-xl border-2 transition-all hover:scale-[1.02] ${
                              isSelected
                                ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                                : 'border-gray-200 bg-white hover:border-[#CCFF00]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xl">{method.icon}</span>
                              <div className="flex items-center gap-1">
                                {[...Array(method.complexity)].map((_, i) => (
                                  <div key={i} className="w-1 h-1 rounded-full bg-gray-400"></div>
                                ))}
                              </div>
                            </div>
                            <div className="font-bold text-xs text-gray-900 mb-1">{method.name}</div>
                            <div className="text-[10px] text-gray-500 line-clamp-2">{method.description}</div>
                            {isSelected && (
                              <div className="mt-2 flex items-center gap-1 text-[#CCFF00] text-[10px] font-bold">
                                <Check className="w-3 h-3" />
                                已选择
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Template Select Modal */}
      <AnimatePresence>
        {showTemplateSelect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowTemplateSelect(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-md w-full max-h-[85vh] overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="bg-black text-[#CCFF00] px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Layers className="w-5 h-5" />
                  <h2 className="font-black text-lg">模式模版选择</h2>
                </div>
                <button
                  onClick={() => setShowTemplateSelect(false)}
                  className="w-8 h-8 rounded-full bg-[#CCFF00]/20 hover:bg-[#CCFF00]/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Filter Tabs */}
              <div className="px-4 pt-4">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {[
                    { id: 'all', name: '全部', icon: '📦' },
                    { id: 'basic', name: '基础', icon: '⭐' },
                    { id: 'fission', name: '裂变', icon: '🚀' },
                    { id: 'partner', name: '合伙人', icon: '💎' },
                    { id: 'retail', name: '零售', icon: '💰' }
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setTemplateFilter(filter.id as any)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                        templateFilter === filter.id
                          ? 'bg-black text-[#CCFF00]'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <span>{filter.icon}</span>
                      <span>{filter.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-4 overflow-y-auto max-h-[calc(85vh-180px)] space-y-3">
                {/* Tips */}
                <div className="bg-gradient-to-r from-[#CCFF00]/20 to-[#CCFF00]/10 rounded-2xl p-3 border border-[#CCFF00]/30">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-gray-700 mt-0.5 flex-shrink-0" />
                    <p className="text-[11px] text-gray-700 leading-relaxed">
                      选择一个预设模版快速配置分润体系，每个模版都已配置好分润方式和参数
                    </p>
                  </div>
                </div>

                {/* Template Cards */}
                {filteredTemplates.map((template, index) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 hover:border-[#CCFF00] overflow-hidden transition-all group"
                  >
                    <div className="p-4">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-sm">
                            <span className="text-2xl">{template.icon}</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <h3 className="font-black text-base text-gray-900">{template.name}</h3>
                              {template.badge && (
                                <span className="text-[9px] px-2 py-0.5 rounded-full font-black bg-[#CCFF00] text-black">
                                  {template.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-gray-500 font-medium">{template.description}</p>
                          </div>
                        </div>
                      </div>

                      {/* Level Summary */}
                      <div className="bg-gray-50 rounded-xl p-3 mb-3">
                        <div className="flex items-center justify-between text-[10px] mb-2">
                          <span className="font-bold text-gray-500">等级结构</span>
                          <span className="font-black text-gray-900">
                            共 {template.levels.length} 级 |
                            公司 {template.levels.filter(l => l.roleCategory === 'company').length} 级 |
                            渠道商 {template.levels.filter(l => l.roleCategory === 'agent').length} 级
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {template.levels.slice(0, 3).map((level) => {
                            const method = level.profitMethod ? profitMethods.find(m => m.id === level.profitMethod) : null;
                            return (
                              <div key={level.id} className="flex items-center justify-between text-[11px]">
                                <div className="flex items-center gap-2">
                                  <span className={`w-1.5 h-1.5 rounded-full ${
                                    level.roleCategory === 'company' ? 'bg-orange-500' : 'bg-blue-500'
                                  }`}></span>
                                  <span className="font-bold text-gray-700">{level.name}</span>
                                  {method && (
                                    <span className="text-[9px] px-1.5 py-0.5 bg-gray-200 rounded-full">
                                      {method.icon} {method.name}
                                    </span>
                                  )}
                                </div>
                                <span className="font-black text-gray-900 font-mono">{level.commissionRate}%</span>
                              </div>
                            );
                          })}
                          {template.levels.length > 3 && (
                            <div className="text-[10px] text-gray-400 text-center pt-1">
                              +{template.levels.length - 3} 个等级...
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => {
                          onUpdateLevels(template.levels);
                          setShowTemplateSelect(false);
                        }}
                        className="w-full bg-black text-[#CCFF00] py-3 rounded-xl font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        应用此模版
                      </button>
                    </div>
                  </motion.div>
                ))}

                {/* Custom Mode */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: filteredTemplates.length * 0.05 }}
                  className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-xl border-2 border-gray-700 overflow-hidden"
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#CCFF00]/20 flex items-center justify-center shadow-sm">
                          <Settings className="w-6 h-6 text-[#CCFF00]" />
                        </div>
                        <div>
                          <h3 className="font-black text-base text-[#CCFF00] mb-0.5">自定义模式</h3>
                          <p className="text-[11px] text-[#CCFF00]/70 font-medium">保持当前配置，手动调整</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 mb-3 backdrop-blur-sm">
                      <p className="text-[11px] text-[#CCFF00]/80 leading-relaxed">
                        当前配置：<span className="font-black text-[#CCFF00]">共 {levels.length} 级</span>（
                        公司 {levels.filter(l => l.roleCategory === 'company').length} 级 |
                        渠道商 {levels.filter(l => l.roleCategory === 'agent').length} 级）
                      </p>
                    </div>
                    <button
                      onClick={() => setShowTemplateSelect(false)}
                      className="w-full bg-[#CCFF00] text-black py-3 rounded-xl font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      继续使用当前配置
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
