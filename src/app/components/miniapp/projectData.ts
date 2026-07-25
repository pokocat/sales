// 项目数据模型和Mock数据

export interface Project {
  id: string;
  name: string;
  slogan: string; // 项目标语
  supplier: string;
  supplierLogo?: string;
  category: string;
  description: string;
  productsCount: number;
  supportedChannels: string[]; // 项目支持的收单渠道
  supplyMethodRatio: {
    CPS: number;
    dropship: number;
    stock: number;
  };
  minLevel: number; // 最低Boss等级要求
  deposit: number; // 保证金
  depositRefundable: boolean; // 保证金是否可退
  certification: 'personal' | 'business'; // 实名认证类型
  profitRange: [number, number]; // 利润率区间
  status: 'joined' | 'available' | 'locked'; // joined:已加入 available:可加入 locked:未解锁
  tags: string[];
  banner?: string;
  joinedAgents: number; // 已加入代理数
  
  // 代理体系
  agentLevels: {
    level: number;
    name: string;
    selfCommission: number; // 自购佣金%
    teamCommission: number; // 团队佣金%
  }[];
  
  // 当前业绩（仅已加入项目）
  currentPerformance?: {
    sales: number;
    orders: number;
    profit: number;
    currentLevel: string;
  };
}

export interface AgentProject {
  projectId: string;
  status: 'approved' | 'pending' | 'rejected';
  joinDate: string;
  myChannels: string[]; // 我擅长的渠道（项目范围内）
  selectedCount: number; // 已选商品数
}

// 收单渠道配置 - 更新为8个项目的小程序
export const channelConfig: Record<string, { 
  name: string; 
  brandColor: string; 
  shortName: string;
  icon: string;
}> = {
  'wechat_video': { 
    name: '视频号小店', 
    brandColor: '#07C160', 
    shortName: '视',
    icon: '🎬'
  },
  'douyin': { 
    name: '抖音小店', 
    brandColor: '#000000', 
    shortName: '抖',
    icon: '🎵'
  },
  'pinduoduo': { 
    name: '拼多多', 
    brandColor: '#E02E24', 
    shortName: '拼',
    icon: '🛍️'
  },
  'taobao': { 
    name: '淘宝联盟', 
    brandColor: '#FF6A00', 
    shortName: '淘',
    icon: '🛒'
  },
  'xiaohongshu': { 
    name: '小红书', 
    brandColor: '#FF2442', 
    shortName: '红',
    icon: '📕'
  },
  
  // 8个项目的小程序
  'caiyun_miniapp': { 
    name: '财运便利店', 
    brandColor: '#CCFF00', 
    shortName: '财',
    icon: '💰'
  },
  'kaosheng_miniapp': { 
    name: '考生星球', 
    brandColor: '#4A90E2', 
    shortName: '考',
    icon: '📚'
  },
  'nutrition_miniapp': { 
    name: '营养补充剂', 
    brandColor: '#10B981', 
    shortName: '营',
    icon: '💊'
  },
  'jingyan_miniapp': { 
    name: '惊艳知识付费', 
    brandColor: '#8B5CF6', 
    shortName: '惊',
    icon: '🎓'
  },
  'aisinger_miniapp': { 
    name: 'AI歌手', 
    brandColor: '#EC4899', 
    shortName: 'AI歌',
    icon: '🎤'
  },
  'aiad_miniapp': { 
    name: 'AI超级广告', 
    brandColor: '#F59E0B', 
    shortName: 'AI广',
    icon: '📢'
  },
  'aimedia_miniapp': { 
    name: 'AI自媒体', 
    brandColor: '#06B6D4', 
    shortName: 'AI媒',
    icon: '✍️'
  },
  'aiip_miniapp': { 
    name: 'AI创始人IP', 
    brandColor: '#EF4444', 
    shortName: 'AI IP',
    icon: '👑'
  },
  
  'zhishixingqiu': {
    name: '知识星球',
    brandColor: '#4A90E2',
    shortName: '星',
    icon: '🌟'
  },
  'private_domain': {
    name: '私域成交',
    brandColor: '#8B5CF6',
    shortName: '私',
    icon: '💼'
  }
};

// 项目市场数据 - 8个完整项目
export const projectMarketData: Project[] = [
  // ✅ 已加入项目 (3个)
  {
    id: 'proj_caiyun',
    name: '财运便利店',
    slogan: '财富自由',
    supplier: '财运集团',
    supplierLogo: '💰',
    category: '24小时无人便利店',
    description: '24小时无人便利店，智能零售，3级代理体系',
    productsCount: 1248,
    supportedChannels: ['wechat_video', 'douyin', 'caiyun_miniapp', 'private_domain'],
    supplyMethodRatio: {
      CPS: 0.2,
      dropship: 0.5,
      stock: 0.3
    },
    minLevel: 1, // Boss Lv1
    deposit: 2000,
    depositRefundable: true,
    certification: 'personal',
    profitRange: [15, 28],
    status: 'joined',
    tags: ['已加入', '智能零售', '高利润'],
    joinedAgents: 2145,
    agentLevels: [
      { level: 1, name: '店主', selfCommission: 15, teamCommission: 0 },
      { level: 2, name: '区域合伙人', selfCommission: 20, teamCommission: 8 },
      { level: 3, name: '城市合伙人', selfCommission: 28, teamCommission: 12 },
    ],
    currentPerformance: {
      sales: 68500,
      orders: 234,
      profit: 13700,
      currentLevel: '区域合伙人'
    }
  },
  {
    id: 'proj_kaosheng',
    name: '考生星球教育社群',
    slogan: '学霸养成',
    supplier: '考生星球',
    supplierLogo: '📚',
    category: '在线教育',
    description: '在线教育 + 学习用品销售，4级代理体系，高佣金',
    productsCount: 856,
    supportedChannels: ['wechat_video', 'kaosheng_miniapp', 'zhishixingqiu', 'private_domain'],
    supplyMethodRatio: {
      CPS: 0.6,
      dropship: 0.3,
      stock: 0.1
    },
    minLevel: 2, // Boss Lv2
    deposit: 3000,
    depositRefundable: true,
    certification: 'personal',
    profitRange: [18, 40],
    status: 'joined',
    tags: ['已加入', '在线教育', '高佣金'],
    joinedAgents: 1523,
    agentLevels: [
      { level: 1, name: '学习委员', selfCommission: 18, teamCommission: 0 },
      { level: 2, name: '班长', selfCommission: 25, teamCommission: 10 },
      { level: 3, name: '年级主任', selfCommission: 32, teamCommission: 15 },
      { level: 4, name: '校长', selfCommission: 40, teamCommission: 20 },
    ],
    currentPerformance: {
      sales: 125600,
      orders: 387,
      profit: 40192,
      currentLevel: '年级主任'
    }
  },
  {
    id: 'proj_nutrition',
    name: '营养补充剂平台',
    slogan: '健康守护',
    supplier: '营养健康集团',
    supplierLogo: '💊',
    category: '进口营养品',
    description: '进口营养品直供，健康产业，5级代理体系',
    productsCount: 1089,
    supportedChannels: ['wechat_video', 'xiaohongshu', 'nutrition_miniapp', 'private_domain'],
    supplyMethodRatio: {
      CPS: 0.3,
      dropship: 0.5,
      stock: 0.2
    },
    minLevel: 3, // Boss Lv3
    deposit: 5000,
    depositRefundable: true,
    certification: 'personal',
    profitRange: [12, 40],
    status: 'joined',
    tags: ['已加入', '健康产业', '进口直供'],
    joinedAgents: 987,
    agentLevels: [
      { level: 1, name: '健康顾问', selfCommission: 12, teamCommission: 0 },
      { level: 2, name: '银牌顾问', selfCommission: 18, teamCommission: 6 },
      { level: 3, name: '金牌顾问', selfCommission: 25, teamCommission: 10 },
      { level: 4, name: '铂金顾问', selfCommission: 32, teamCommission: 15 },
      { level: 5, name: '钻石顾问', selfCommission: 40, teamCommission: 22 },
    ],
    currentPerformance: {
      sales: 156800,
      orders: 428,
      profit: 39200,
      currentLevel: '金牌顾问'
    }
  },
  
  // 🔓 可加入项目 (4个)
  {
    id: 'proj_jingyan',
    name: '惊艳知识付费平台',
    slogan: '知识变现',
    supplier: '惊艳教育科技',
    supplierLogo: '🎓',
    category: '知识付费',
    description: 'AI赋能知识创作，视频号+小程序双引擎，高佣金零门槛',
    productsCount: 687,
    supportedChannels: ['wechat_video', 'jingyan_miniapp', 'zhishixingqiu', 'private_domain'],
    supplyMethodRatio: {
      CPS: 0.85,
      dropship: 0.15,
      stock: 0
    },
    minLevel: 1, // Boss Lv1
    deposit: 0, // 零门槛
    depositRefundable: true,
    certification: 'personal',
    profitRange: [25, 45],
    status: 'available',
    tags: ['零门槛', '高佣金', '知识付费核心项目', '推荐'],
    joinedAgents: 3245,
    agentLevels: [
      { level: 1, name: '推客', selfCommission: 25, teamCommission: 0 },
      { level: 2, name: '达人', selfCommission: 35, teamCommission: 15 },
      { level: 3, name: '机构', selfCommission: 45, teamCommission: 25 },
    ]
  },
  {
    id: 'proj_aisinger',
    name: 'AI歌手一人公司',
    slogan: 'AI音乐',
    supplier: 'AI音乐工厂',
    supplierLogo: '🎤',
    category: 'AI音乐制作',
    description: 'AI歌手孵化 + 音乐制作，个人IP打造，适合音乐爱好者',
    productsCount: 234,
    supportedChannels: ['wechat_video', 'douyin', 'aisinger_miniapp'],
    supplyMethodRatio: {
      CPS: 0.7,
      dropship: 0.3,
      stock: 0
    },
    minLevel: 2, // Boss Lv2
    deposit: 1000,
    depositRefundable: true,
    certification: 'personal',
    profitRange: [30, 45],
    status: 'available',
    tags: ['高佣金', 'AI音乐', '个人IP'],
    joinedAgents: 456,
    agentLevels: [
      { level: 1, name: '音乐推广人', selfCommission: 30, teamCommission: 0 },
      { level: 2, name: 'AI音乐导师', selfCommission: 45, teamCommission: 20 },
    ]
  },
  {
    id: 'proj_aiad',
    name: 'AI超级广告一人公司',
    slogan: 'AI投放',
    supplier: 'AI广告科技',
    supplierLogo: '📢',
    category: 'AI智能广告',
    description: 'AI智能广告投放，一人公司运营，B端服务高客单价',
    productsCount: 178,
    supportedChannels: ['wechat_video', 'douyin', 'aiad_miniapp', 'private_domain'],
    supplyMethodRatio: {
      CPS: 0.5,
      dropship: 0.5,
      stock: 0
    },
    minLevel: 3, // Boss Lv3
    deposit: 5000,
    depositRefundable: true,
    certification: 'personal',
    profitRange: [20, 40],
    status: 'available',
    tags: ['B端服务', '高客单价', 'AI投放'],
    joinedAgents: 312,
    agentLevels: [
      { level: 1, name: '广告顾问', selfCommission: 20, teamCommission: 0 },
      { level: 2, name: '投放专家', selfCommission: 30, teamCommission: 12 },
      { level: 3, name: 'AI投放导师', selfCommission: 40, teamCommission: 18 },
    ]
  },
  {
    id: 'proj_aimedia',
    name: 'AI自媒体一人公司',
    slogan: 'AI创作',
    supplier: 'AI创作工场',
    supplierLogo: '✍️',
    category: 'AI内容创作',
    description: 'AI内容创作工具，自媒体变现，适合内容创作者',
    productsCount: 523,
    supportedChannels: ['wechat_video', 'douyin', 'xiaohongshu', 'aimedia_miniapp'],
    supplyMethodRatio: {
      CPS: 0.75,
      dropship: 0.25,
      stock: 0
    },
    minLevel: 2, // Boss Lv2
    deposit: 2000,
    depositRefundable: true,
    certification: 'personal',
    profitRange: [25, 45],
    status: 'available',
    tags: ['AI创作', '适合创作者', '高佣金'],
    joinedAgents: 1867,
    agentLevels: [
      { level: 1, name: '内容创作者', selfCommission: 25, teamCommission: 0 },
      { level: 2, name: '自媒体导师', selfCommission: 35, teamCommission: 15 },
      { level: 3, name: 'AI创作大师', selfCommission: 45, teamCommission: 22 },
    ]
  },
  
  // 🔒 暂未解锁项目 (1个)
  {
    id: 'proj_aiip',
    name: 'AI创始人IP一人公司',
    slogan: 'IP打造',
    supplier: 'AI IP工场',
    supplierLogo: '👑',
    category: 'AI个人品牌',
    description: 'AI赋能个人品牌，创始人IP孵化，高端IP打造',
    productsCount: 89,
    supportedChannels: ['wechat_video', 'xiaohongshu', 'aiip_miniapp', 'private_domain'],
    supplyMethodRatio: {
      CPS: 0.6,
      dropship: 0.4,
      stock: 0
    },
    minLevel: 4, // Boss Lv4 (当前Lv3，未解锁)
    deposit: 10000,
    depositRefundable: true,
    certification: 'business', // 企业认证
    profitRange: [28, 42],
    status: 'locked',
    tags: ['需要Lv4', '企业认证', '高端IP'],
    joinedAgents: 0,
    agentLevels: [
      { level: 1, name: 'IP助理', selfCommission: 28, teamCommission: 0 },
      { level: 2, name: 'IP导师', selfCommission: 42, teamCommission: 20 },
    ]
  }
];

// 代理已加入的项目（Mock数据）
export const agentProjectsData: AgentProject[] = [
  {
    projectId: 'proj_caiyun',
    status: 'approved',
    joinDate: '2024-01-15',
    myChannels: ['wechat_video', 'xiaohongshu'],
    selectedCount: 23
  },
  {
    projectId: 'proj_kaosheng',
    status: 'approved',
    joinDate: '2024-02-01',
    myChannels: ['wechat_video', 'douyin', 'platform_miniapp'],
    selectedCount: 15
  },
  {
    projectId: 'proj_nutrition',
    status: 'approved',
    joinDate: '2024-03-10',
    myChannels: ['wechat_video', 'platform_miniapp'],
    selectedCount: 8
  },
  {
    projectId: 'proj_jingyan',
    status: 'pending',
    joinDate: '2024-04-05',
    myChannels: [],
    selectedCount: 0
  }
];

// 工具函数：获取代理已加入的项目列表
export function getAgentApprovedProjects(): Project[] {
  const approvedProjectIds = agentProjectsData
    .filter(ap => ap.status === 'approved')
    .map(ap => ap.projectId);
  
  return projectMarketData.filter(p => approvedProjectIds.includes(p.id));
}

// 工具函数：获取代理项目状态
export function getAgentProjectStatus(projectId: string): AgentProject | undefined {
  return agentProjectsData.find(ap => ap.projectId === projectId);
}

// 工具函数：检查代理是否可以申请项目
export function canApplyProject(project: Project, agentLevel: number): {
  canApply: boolean;
  reason?: string;
} {
  // 检查等级要求
  if (agentLevel < project.minLevel) {
    return {
      canApply: false,
      reason: `需要达到LV${project.minLevel}才能申请`
    };
  }
  
  // 检查项目状态
  if (project.status === 'coming_soon') {
    return {
      canApply: false,
      reason: '项目即将上线，敬请期待'
    };
  }
  
  if (project.status === 'closed') {
    return {
      canApply: false,
      reason: '项目已关闭'
    };
  }
  
  // 检查是否已申请
  const existingStatus = getAgentProjectStatus(project.id);
  if (existingStatus) {
    if (existingStatus.status === 'approved') {
      return {
        canApply: false,
        reason: '已加入此项目'
      };
    }
    if (existingStatus.status === 'pending') {
      return {
        canApply: false,
        reason: '申请审核中'
      };
    }
  }
  
  return { canApply: true };
}