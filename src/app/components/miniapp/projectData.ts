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
  joinedAgents: number; // 已加入渠道数
  // 上游项目预先配置的账号授权要求，平台仅负责绑定，不修改合作模式
  accountAuthorization?: {
    type: 'cps' | 'mcn' | 'leader' | 'supplier';
    label: string;
    status: 'bound' | 'missing' | 'pending';
  };

  // 申请的经营权限类型（申请的本质：经销权/开店权/小程序开通权）
  authorizationType: 'agency' | 'store' | 'miniapp';
  authorizationLabel: string; // 权限展示名（区域经销权/开店权/小程序开通权）

  // 平台视角：项目小程序归属与开通成本
  ownership: 'self' | 'official'; // self:自营开通小程序 official:官方小程序·申请推广关系
  openFee?: number; // 自营路径1：系统费用（元/年）
  creditReward?: number; // 自营路径2：进货拿授权送的积分（抵扣系统费用）

  // 渠道商视角：项目推广准入与货架佣金
  agentGate: 'free' | 'authorized'; // free:免授权直接推广 authorized:需开通项目授权
  shelf: {
    cps: number; // CPS 佣金产品佣金率%
    dropship: number; // 一件代发产品佣金率%
    wholesale: number; // 批发囤货产品收益（收单扣库存，货款归渠道商）
  };

  // 首批进货要求（部分项目申请授权的门槛）
  firstPurchaseRequirement?: {
    quantity: number; // 首批进货数量
    unit: string; // 单位（件/盒/箱）
  };
  
  // 适合的B端变现人群与变现预估（资源变现推荐）
  audience?: {
    tags: string[]; // 适合的B端类型标签（由其粉丝属性决定）
    customers: string[]; // 这些B端背后的C端客群
    matchRate: number; // 与当前用户粉丝画像的匹配度（%）
    followersBase: number; // 变现预估的基准粉丝数
    monthlyIncome: [number, number]; // 预计月变现区间
  };

  // 招募名额信息（稀缺名额逻辑，区分渠道位与用户位）
  recruitment?: {
    agentSlots: number; // 渠道位限量
    agentsJoined: number; // 已招募渠道商数
    userSlots: number; // 用户位限量
    usersJoined: number; // 已招募用户数
  };

  // 渠道体系
  agentLevels: {
    level: number;
    name: string;
    selfCommission: number; // 自购佣金%
    teamCommission: number; // 团队佣金%
    authFee?: number; // 授权费（元，0/缺省 = 免授权费）
    firstPurchaseQty?: number; // 该档首批进货量（件）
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
  myChannels: string[];
  selectedCount: number;
}

export type ProjectMiniAppTab = 'home' | 'catalog' | 'orders' | 'profile';

export interface ProjectMiniAppConfig {
  projectId: string;
  name: string;
  primaryColor: string;
  accentColor: string;
  homeTitle: string;
  homeSubtitle: string;
  tabs: Array<{ id: ProjectMiniAppTab; label: string }>;
  homeModule: 'retail' | 'generic';
  enabled: boolean;
}

const projectMiniAppTabs: ProjectMiniAppConfig['tabs'] = [
  { id: 'home', label: '首页' },
  { id: 'catalog', label: '商品' },
  { id: 'orders', label: '订单' },
  { id: 'profile', label: '我的' },
];

export const projectMiniAppConfigs: Record<string, ProjectMiniAppConfig> = {
  proj_caiyun: {
    projectId: 'proj_caiyun',
    name: '财运便利店',
    primaryColor: '#0A0A0A',
    accentColor: '#CCFF00',
    homeTitle: '把好货，变成持续的收入',
    homeSubtitle: '24小时无人便利店 · 智能零售',
    tabs: projectMiniAppTabs,
    homeModule: 'retail',
    enabled: true,
  },
  proj_kaosheng: { projectId: 'proj_kaosheng', name: '考生星球教育社群', primaryColor: '#101827', accentColor: '#4A90E2', homeTitle: '陪你找到更好的学习路径', homeSubtitle: '考试规划 · 学习资料 · 社群服务', tabs: projectMiniAppTabs, homeModule: 'generic', enabled: true },
  proj_nutrition: { projectId: 'proj_nutrition', name: '营养补充剂平台', primaryColor: '#06251D', accentColor: '#10B981', homeTitle: '把健康方案带给更多人', homeSubtitle: '营养知识 · 精选方案 · 服务支持', tabs: projectMiniAppTabs, homeModule: 'generic', enabled: true },
  proj_jingyan: { projectId: 'proj_jingyan', name: '惊艳知识付费平台', primaryColor: '#1B102D', accentColor: '#8B5CF6', homeTitle: '让每一份知识产生价值', homeSubtitle: '知识内容 · 推广素材 · 服务专区', tabs: projectMiniAppTabs, homeModule: 'generic', enabled: true },
  proj_aisinger: { projectId: 'proj_aisinger', name: 'AI歌手一人公司', primaryColor: '#2D1022', accentColor: '#EC4899', homeTitle: '用AI创作，打开内容新机会', homeSubtitle: 'AI音乐 · 创作素材 · 项目服务', tabs: projectMiniAppTabs, homeModule: 'generic', enabled: true },
  proj_aiad: { projectId: 'proj_aiad', name: 'AI超级广告一人公司', primaryColor: '#2B1D05', accentColor: '#F59E0B', homeTitle: '让每一次创意都更接近成交', homeSubtitle: 'AI广告 · 创意工具 · 服务方案', tabs: projectMiniAppTabs, homeModule: 'generic', enabled: true },
  proj_aimedia: { projectId: 'proj_aimedia', name: 'AI自媒体一人公司', primaryColor: '#06242B', accentColor: '#06B6D4', homeTitle: '把内容做成持续的影响力', homeSubtitle: 'AI内容 · 运营素材 · 增长服务', tabs: projectMiniAppTabs, homeModule: 'generic', enabled: true },
  proj_aiip: { projectId: 'proj_aiip', name: 'AI创始人IP', primaryColor: '#2B1010', accentColor: '#EF4444', homeTitle: '打造属于你的创始人品牌', homeSubtitle: '个人品牌 · 内容资产 · IP服务', tabs: projectMiniAppTabs, homeModule: 'generic', enabled: true },
};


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
    description: '24小时无人便利店，智能零售，3级渠道体系',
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
    audience: { tags: ['社区团购团长', '本地生活号主'], customers: ['社区居民', '宝妈群体'], matchRate: 72, followersBase: 10000, monthlyIncome: [2000, 5000] },
    accountAuthorization: { type: 'cps', label: '微信小店 CPS', status: 'bound' },
    authorizationType: 'store', authorizationLabel: '开店权',
    ownership: 'self', openFee: 3000, creditReward: 2000,
    agentGate: 'free', shelf: { cps: 15, dropship: 20, wholesale: 28 },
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
    description: '在线教育 + 学习用品销售，4级渠道体系，高佣金',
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
    audience: { tags: ['教育类博主', '家长社群群主'], customers: ['学生家长', '考试人群'], matchRate: 64, followersBase: 10000, monthlyIncome: [3000, 8000] },
    accountAuthorization: { type: 'cps', label: '视频号 CPS', status: 'bound' },
    authorizationType: 'miniapp', authorizationLabel: '小程序开通权',
    ownership: 'self', openFee: 2000, creditReward: 1500,
    agentGate: 'free', shelf: { cps: 18, dropship: 25, wholesale: 40 },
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
    description: '进口营养品直供，健康产业，5级渠道体系',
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
    audience: { tags: ['健康养生号主', '私域店主'], customers: ['养生人群', '中老年客群'], matchRate: 58, followersBase: 10000, monthlyIncome: [4000, 10000] },
    accountAuthorization: { type: 'supplier', label: '供应商商品授权', status: 'bound' },
    authorizationType: 'agency', authorizationLabel: '区域经销权',
    ownership: 'self', openFee: 2600, creditReward: 2000,
    agentGate: 'authorized', shelf: { cps: 12, dropship: 20, wholesale: 40 },
    joinedAgents: 987,
    agentLevels: [
      { level: 1, name: '健康顾问', selfCommission: 12, teamCommission: 0, authFee: 0, firstPurchaseQty: 80 },
      { level: 2, name: '银牌顾问', selfCommission: 18, teamCommission: 6, authFee: 3000, firstPurchaseQty: 200 },
      { level: 3, name: '金牌顾问', selfCommission: 25, teamCommission: 10, authFee: 8000, firstPurchaseQty: 500 },
      { level: 4, name: '铂金顾问', selfCommission: 32, teamCommission: 15, authFee: 15000, firstPurchaseQty: 1000 },
      { level: 5, name: '钻石顾问', selfCommission: 40, teamCommission: 22, authFee: 30000, firstPurchaseQty: 2000 },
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
    audience: { tags: ['知识类博主', '职场号主'], customers: ['职场成长人群', '知识焦虑人群'], matchRate: 92, followersBase: 10000, monthlyIncome: [3000, 8000] },
    recruitment: { agentSlots: 300, agentsJoined: 276, userSlots: 3200, usersJoined: 2540 },
    accountAuthorization: { type: 'cps', label: '微信小店 CPS', status: 'missing' },
    authorizationType: 'miniapp', authorizationLabel: '小程序开通权',
    ownership: 'self', openFee: 2000, creditReward: 1500,
    agentGate: 'free', shelf: { cps: 25, dropship: 35, wholesale: 45 },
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
    audience: { tags: ['音乐娱乐号主', '才艺主播'], customers: ['音乐爱好者', '泛娱乐粉丝'], matchRate: 76, followersBase: 10000, monthlyIncome: [2500, 6000] },
    recruitment: { agentSlots: 100, agentsJoined: 88, userSlots: 400, usersJoined: 310 },
    accountAuthorization: { type: 'mcn', label: 'MCN 账号', status: 'missing' },
    authorizationType: 'agency', authorizationLabel: '区域经销权',
    ownership: 'official',
    agentGate: 'free', shelf: { cps: 30, dropship: 38, wholesale: 45 },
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
    audience: { tags: ['商业咨询博主', '企业服务号主'], customers: ['中小企业主', '创业者'], matchRate: 81, followersBase: 10000, monthlyIncome: [5000, 15000] },
    recruitment: { agentSlots: 70, agentsJoined: 62, userSlots: 280, usersJoined: 210 },
    accountAuthorization: { type: 'leader', label: '团长账号', status: 'missing' },
    authorizationType: 'agency', authorizationLabel: '区域经销权',
    ownership: 'self', openFee: 5000, creditReward: 4000,
    agentGate: 'authorized', shelf: { cps: 20, dropship: 30, wholesale: 40 },
    firstPurchaseRequirement: { quantity: 200, unit: '件' },
    joinedAgents: 312,
    agentLevels: [
      { level: 1, name: '广告顾问', selfCommission: 20, teamCommission: 0, authFee: 0, firstPurchaseQty: 200 },
      { level: 2, name: '投放专家', selfCommission: 30, teamCommission: 12, authFee: 3000, firstPurchaseQty: 600 },
      { level: 3, name: 'AI投放导师', selfCommission: 40, teamCommission: 18, authFee: 8000, firstPurchaseQty: 1500 },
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
    audience: { tags: ['自媒体创作者', '内容博主'], customers: ['内容消费者', '职场青年'], matchRate: 88, followersBase: 10000, monthlyIncome: [3500, 9000] },
    recruitment: { agentSlots: 400, agentsJoined: 356, userSlots: 1600, usersJoined: 1250 },
    accountAuthorization: { type: 'cps', label: '微信小店 CPS', status: 'missing' },
    authorizationType: 'miniapp', authorizationLabel: '小程序开通权',
    ownership: 'self', openFee: 1800, creditReward: 1200,
    agentGate: 'free', shelf: { cps: 25, dropship: 35, wholesale: 45 },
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
    status: 'available', // 锁定由等级动态判断：minLevel 4，Boss Lv4 后自动解锁
    tags: ['需要Lv4', '企业认证', '高端IP'],
    audience: { tags: ['创始人IP博主', '专业顾问'], customers: ['高净值人群', '企业决策者'], matchRate: 70, followersBase: 10000, monthlyIncome: [8000, 20000] },
    recruitment: { agentSlots: 20, agentsJoined: 0, userSlots: 80, usersJoined: 0 },
    accountAuthorization: { type: 'mcn', label: 'MCN 账号', status: 'missing' },
    authorizationType: 'agency', authorizationLabel: '创始人经销权',
    ownership: 'self', openFee: 12000, creditReward: 8000,
    agentGate: 'authorized', shelf: { cps: 28, dropship: 35, wholesale: 42 },
    firstPurchaseRequirement: { quantity: 500, unit: '件' },
    joinedAgents: 0,
    agentLevels: [
      { level: 1, name: 'IP助理', selfCommission: 28, teamCommission: 0, authFee: 0, firstPurchaseQty: 500 },
      { level: 2, name: 'IP导师', selfCommission: 42, teamCommission: 20, authFee: 19800, firstPurchaseQty: 1200 },
    ]
  }
];

// 渠道商已加入的项目（Mock数据）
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

// 工具函数：获取渠道商已加入的项目列表
export function getAgentApprovedProjects(): Project[] {
  const approvedProjectIds = agentProjectsData
    .filter(ap => ap.status === 'approved')
    .map(ap => ap.projectId);
  
  return projectMarketData.filter(p => approvedProjectIds.includes(p.id));
}

// 工具函数：获取渠道项目状态
export function getAgentProjectStatus(projectId: string): AgentProject | undefined {
  return agentProjectsData.find(ap => ap.projectId === projectId);
}

// 工具函数：检查渠道商是否可以申请项目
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

// ===== Boss 成长值（模块级可变状态，原型演示用）=====
// 做搞钱任务获得成长值，达到目标即升级；Lv4 解锁高端项目（如 AI创始人IP）

export const BOSS_LEVELS: Array<{ level: number; name: string; threshold: number; perk: string }> = [
  { level: 1, name: '见习 Boss', threshold: 0, perk: '解锁更多项目申请' },
  { level: 2, name: '精英 Boss', threshold: 3000, perk: '解锁进阶项目与更高佣金' },
  { level: 3, name: '区域合伙人', threshold: 6000, perk: '解锁高端项目申请（AI创始人IP）' },
  { level: 4, name: '城市合伙人', threshold: 12000, perk: '解锁团队分润权益' },
  { level: 5, name: '事业合伙人', threshold: 20000, perk: '解锁全部项目与专属权益' },
];

export const bossState = { growth: 8600 };

// 当前 Boss 等级信息：等级、名称、下一级目标与权益（threshold 为进入该级的成长值门槛）
export function getBossInfo() {
  let current = BOSS_LEVELS[0];
  for (const item of BOSS_LEVELS) {
    if (bossState.growth >= item.threshold) current = item;
  }
  const next = BOSS_LEVELS.find((item) => item.level === current.level + 1);
  return { ...current, nextTarget: next?.threshold ?? current.threshold, perk: next?.perk ?? current.perk, hasNext: !!next };
}

export function getBossLevel(): number {
  return getBossInfo().level;
}

type BossStateListener = () => void;
const bossStateListeners = new Set<BossStateListener>();

export function subscribeBossState(listener: BossStateListener) {
  bossStateListeners.add(listener);
  return () => {
    bossStateListeners.delete(listener);
  };
}

// 完成任务增加成长值（达标自动升级，订阅方刷新等级卡与解锁状态）
export function addBossGrowth(amount: number) {
  const before = getBossLevel();
  bossState.growth += amount;
  const after = getBossLevel();
  bossStateListeners.forEach((listener) => listener());
  return { before, after, leveledUp: after > before };
}

// 项目锁定为动态判断：等级不够即锁定（升级后自动解锁可申请）
export function isProjectLocked(project: Project, agentLevel: number) {
  return project.minLevel > agentLevel;
}

export interface ApplicationRecord {
  projectId: string;
  status: 'pending' | 'approved';
  submittedAt: string;
  tierName?: string; // 申请的授权档位（需授权项目，如"L2 投放专家"）
  paidAmount?: number; // 申请时支付的授权费（元）
}

// 初始申请记录：由渠道商已加入/审核中数据生成
export const applicationRecords: ApplicationRecord[] = agentProjectsData
  .filter((ap) => ap.status === 'approved' || ap.status === 'pending')
  .map((ap) => ({ projectId: ap.projectId, status: ap.status as 'pending' | 'approved', submittedAt: ap.joinDate }));

type ApplicationListener = () => void;
const applicationListeners = new Set<ApplicationListener>();

// 订阅申请记录变化（组件挂载时使用，返回取消订阅函数）
export function subscribeApplications(listener: ApplicationListener) {
  applicationListeners.add(listener);
  return () => {
    applicationListeners.delete(listener);
  };
}

function notifyApplicationChange() {
  applicationListeners.forEach((listener) => listener());
}

// 提交申请：记录进入审核中（需授权项目可携带所选档位与授权费）
export function submitApplication(project: Project, tier?: { name: string; authFee: number }) {
  if (applicationRecords.some((record) => record.projectId === project.id)) return;
  applicationRecords.unshift({
    projectId: project.id,
    status: 'pending',
    submittedAt: '今天',
    tierName: tier?.name,
    paidAmount: tier?.authFee,
  });
  notifyApplicationChange();
}

// 模拟审核通过：记录变为已开通，项目进入经营中
export function approveApplication(projectId: string) {
  const record = applicationRecords.find((item) => item.projectId === projectId);
  if (!record || record.status !== 'pending') return;
  record.status = 'approved';
  const project = projectMarketData.find((item) => item.id === projectId);
  if (project && project.status !== 'joined') {
    project.status = 'joined';
    project.currentPerformance = project.currentPerformance ?? { sales: 0, orders: 0, profit: 0, currentLevel: '新开通' };
  }
  notifyApplicationChange();
}

// 查询项目的申请状态
export function getApplicationStatus(projectId: string): 'pending' | 'approved' | undefined {
  return applicationRecords.find((record) => record.projectId === projectId)?.status;
}

// 跨页跳转意图：渠道管理「查看订单」→ 订单管理·渠道经营 Tab 并定位指定渠道商
export type OrderMgmtIntent = { tab: "channel_biz"; channel: string } | null;
export let orderMgmtIntent: OrderMgmtIntent = null;
export const setOrderMgmtIntent = (value: OrderMgmtIntent) => {
  orderMgmtIntent = value;
};

export type PlatformOrderPurchaseIntent = {
  procurementFlow?: "single" | "batch";
  sourceOrderAllocations?: { sourceOrderId: string; quantity: number; existingQuantity?: number; purchaseQuantity?: number; recipientName?: string; recipientPhone?: string; recipientCity?: string; recipientAddress?: string }[];
  procurementRequestId?: string;
  supplier?: string;
  supplierId?: string;
  quoteConfigId?: string;
  catalogMatched?: boolean;
  catalogAuthBlocked?: boolean;
  sourceProductName?: string;
  sourceProductSku?: string;
  candidateOrderLines?: {
    sourceOrderId: string;
    sourceProductId: string;
    sourceProductName: string;
    sourceProductSku?: string;
    supplierId: string;
    supplier: string;
    quoteConfigId: string;
    quantity: number;
    availableStockByWarehouse: { cloud: number; physical: number };
    requiredWarehouse?: 'cloud' | 'physical';
    recipientName: string;
    recipientPhone: string;
    recipientCity: string;
    recipientAddress: string;
    projectName?: string;
    productImage?: string;
  }[];
  inventoryAllocations?: {
    sourceOrderId: string;
    productId: string;
    supplierId: string;
    quoteConfigId: string;
    productName: string;
    warehouse: 'cloud' | 'physical';
    quantity: number;
    existingQuantity: number;
    purchaseQuantity: number;
  }[];
  purchaseLines?: {
    productId: string;
    supplierId: string;
    quoteConfigId: string;
    projectNames: string[];
    productName: string;
    supplier: string;
    specification?: string;
    productImage?: string;
    orderQuantity: number;
    existingQuantity: number;
    allocatedQuantity: number;
    surplusQuantity: number;
    quantity: number;
    unitPrice: number;
    freightAmount: number;
    totalCost: number;
    destinationType: 'cloud' | 'physical';
    sourceOrderAllocations: { sourceOrderId: string; productId: string; supplierId: string; quoteConfigId: string; productName: string; warehouse: 'cloud' | 'physical'; quantity: number; existingQuantity: number; purchaseQuantity: number; recipientName?: string; recipientPhone?: string; recipientCity?: string; recipientAddress?: string }[];
  }[];
  totalFreight?: number;
  specification?: string;
  sourceChain?: { name: string; badge?: string; detail?: string; avatar?: string }[];
  availableStock?: number;
  priceTiers?: { minimum: number; unitPrice: number }[];
  orderQuantity?: number;
  existingQuantity?: number;
  allocatedQuantity?: number;
  surplusQuantity?: number;
  sourceOrderId: string;
  productId: string;
  productName: string;
  productImage?: string;
  quantity: number;
  recipientName: string;
  recipientPhone: string;
  recipientCity: string;
  destinationType?: "cloud" | "physical" | "customer";
  destinationName?: string;
  destinationAddress?: string;
  projectName?: string;
  orderSource: string;
  linkedOrderId?: string;
  unitPrice?: number;
  totalCost?: number;
  procurementMode: "stock";
};

export type PlatformOrderPurchaseCompletion = {
  sourceOrderId: string;
  sourceOrderAllocations?: { sourceOrderId: string; quantity: number; existingQuantity?: number; purchaseQuantity?: number }[];
  procurementMode: "stock";
};

export let platformOrderPurchaseIntent: PlatformOrderPurchaseIntent | null = null;
export let platformOrderPurchaseCompletion: PlatformOrderPurchaseCompletion | null = null;

export const setPlatformOrderPurchaseIntent = (value: PlatformOrderPurchaseIntent | null) => {
  platformOrderPurchaseIntent = value;
};

export const setPlatformOrderPurchaseCompletion = (value: PlatformOrderPurchaseCompletion | null) => {
  platformOrderPurchaseCompletion = value;
};
