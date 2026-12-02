/**
 * Boss养成B2B系统 - 18级等级配置
 * 融合游戏化境界 + 商业化称号 + 实战导向
 */

// 身份类型
export type WorkspaceRole = "platform" | "supplier" | "agent" | "saas";

// 核心能力维度
export interface AbilityMetrics {
  learning: number;      // 学习力
  cognition: number;     // 认知力
  creativity: number;    // 创造力
  leadership: number;    // 领导力
  organization: number;  // 组织力
  execution: number;     // 执行力
}

// 价值产出维度
export interface ValueMetrics {
  commercialization: number;  // 商业变现
  supplyChain: number;        // 供应链调度
  influence: number;          // 生态影响力
  teamGrowth: number;         // 团队裂变
  executionPower: number;     // 综合执行力
}

// 等级配置
export interface LevelConfig {
  level: number;
  title: string;              // 主称号
  subtitle: string;           // 副标题（境界）
  businessTitle: string;      // 商业称号
  wCoinThreshold: number;     // W-Coin门槛
  abilityThresholds: AbilityMetrics;  // 能力指数阈值
  valueRequirements: {        // 价值考核要求
    description: string;
    target: number;
    unit: string;
  }[];
  privileges: string[];       // 解锁特权
  bossAppearance: {          // Boss形象
    name: string;
    description: string;
    imageUrl?: string;
  };
  secretaryRole: {           // 小秘职能
    name: string;
    ability: string;
    description: string;
  };
}

// 18级完整配置
export const BOSS_LEVELS: LevelConfig[] = [
  // ========== 觉醒境 (Lv.1-3)：新手启航 ==========
  {
    level: 1,
    title: "见习创客",
    subtitle: "觉醒境·初阶",
    businessTitle: "商业学徒",
    wCoinThreshold: 100,
    abilityThresholds: {
      learning: 10,
      cognition: 10,
      creativity: 5,
      leadership: 5,
      organization: 5,
      execution: 10,
    },
    valueRequirements: [
      { description: "完成平台注册与身份认证", target: 1, unit: "次" },
      { description: "观看新手引导教程", target: 3, unit: "个" },
      { description: "领取专属AI小秘", target: 1, unit: "位" },
    ],
    privileges: ["Boss形象-见习制服", "小秘-基础助手", "新手任务包"],
    bossAppearance: {
      name: "见习制服",
      description: "极简黑色商务套装，胸口霓虹绿线条装饰，象征刚踏入数字商业世界的新人",
    },
    secretaryRole: {
      name: "商业增长引擎",
      ability: "基础数据分析",
      description: "提供流量转化分析、销售数据统计、每日任务提醒等基础功能",
    },
  },
  {
    level: 2,
    title: "觉醒新星",
    subtitle: "觉醒境·进阶",
    businessTitle: "初级操盘手",
    wCoinThreshold: 2000,
    abilityThresholds: {
      learning: 30,
      cognition: 25,
      creativity: 20,
      leadership: 15,
      organization: 20,
      execution: 30,
    },
    valueRequirements: [
      { description: "完成首笔项目销售", target: 2000, unit: "¥利润" },
      { description: "消耗进货额度", target: 10000, unit: "¥" },
      { description: "绑定社媒账号并发布内容", target: 3, unit: "个账号" },
      { description: "全网内容曝光量", target: 10000, unit: "次" },
      { description: "连续完成每日任务", target: 7, unit: "天" },
    ],
    privileges: ["Boss形象-生态机能", "AI拟真声纹(基础)", "项目市场VIP体验"],
    bossAppearance: {
      name: "生态机能先锋",
      description: "机能风夹克，肩部发光数据流纹路，腰间挂载全息终端设备",
    },
    secretaryRole: {
      name: "营销策略师",
      ability: "智能文案生成",
      description: "自动生成营销话术、朋友圈文案、产品卖点提炼，初步内容创作辅助",
    },
  },
  {
    level: 3,
    title: "破冰行者",
    subtitle: "觉醒境·突破",
    businessTitle: "生态合伙人",
    wCoinThreshold: 5000,
    abilityThresholds: {
      learning: 45,
      cognition: 40,
      creativity: 35,
      leadership: 30,
      organization: 35,
      execution: 45,
    },
    valueRequirements: [
      { description: "累计销售利润", target: 5000, unit: "¥" },
      { description: "建立首批团队节点", target: 5, unit: "人" },
      { description: "社媒矩阵曝光突破", target: 50000, unit: "次" },
      { description: "完成供应链首次周转", target: 1, unit: "轮" },
    ],
    privileges: ["AI声纹定制(高级)", "流量扶持池权限", "下级分润1.0%"],
    bossAppearance: {
      name: "破冰战术装",
      description: "赛博朋克风衣，内嵌智能光纤，背部投影实时数据流瀑布",
    },
    secretaryRole: {
      name: "数据洞察官",
      ability: "趋势预测分析",
      description: "提供市场趋势预判、热点追踪、竞品分析、用户画像洞察",
    },
  },

  // ========== 破局境 (Lv.4-6)：流量爆发 ==========
  {
    level: 4,
    title: "探路先锋",
    subtitle: "破局境·开拓",
    businessTitle: "区域渠道商Boss",
    wCoinThreshold: 10000,
    abilityThresholds: {
      learning: 55,
      cognition: 50,
      creativity: 50,
      leadership: 45,
      organization: 45,
      execution: 55,
    },
    valueRequirements: [
      { description: "矩阵账号全网曝光", target: 100000, unit: "次" },
      { description: "直属渠道商拓展", target: 10, unit: "人" },
      { description: "月度销售额突破", target: 50000, unit: "¥" },
      { description: "内容互动率提升", target: 500, unit: "次评论" },
    ],
    privileges: ["Boss形象-矩阵探索者", "小秘-内容创意总监", "爆款内容推荐位"],
    bossAppearance: {
      name: "矩阵探索者",
      description: "多功能战术背心，集成全息屏幕，手臂外骨骼增强设备",
    },
    secretaryRole: {
      name: "内容创意总监",
      ability: "爆款文案引擎",
      description: "AI生成10W+爆款文案、短视频脚本、热点蹭流量策略、标题优化",
    },
  },
  {
    level: 5,
    title: "商业新星",
    subtitle: "破局境·崛起",
    businessTitle: "跨界操盘手",
    wCoinThreshold: 20000,
    abilityThresholds: {
      learning: 60,
      cognition: 60,
      creativity: 60,
      leadership: 55,
      organization: 55,
      execution: 60,
    },
    valueRequirements: [
      { description: "私域流量池建立", target: 500, unit: "人" },
      { description: "累计W-Coin收益", target: 20000, unit: "枚" },
      { description: "跨平台账号矩阵", target: 5, unit: "平台" },
      { description: "团队月度GMV", target: 100000, unit: "¥" },
    ],
    privileges: ["Boss形象-跨界精英", "私域运营工具包", "VIP进货折扣10%"],
    bossAppearance: {
      name: "跨界商务精英",
      description: "高定西装+数字披风组合，领口全息领带，智能手表实时显示财富数据",
    },
    secretaryRole: {
      name: "私域运营管家",
      ability: "用户标签管理",
      description: "自动化私域用户分层、精准推送、转化漏斗优化、复购提醒",
    },
  },
  {
    level: 6,
    title: "资源捕手",
    subtitle: "破局境·整合",
    businessTitle: "供应链操盘手",
    wCoinThreshold: 50000,
    abilityThresholds: {
      learning: 65,
      cognition: 65,
      creativity: 65,
      leadership: 65,
      organization: 70,
      execution: 65,
    },
    valueRequirements: [
      { description: "供应链完整闭环", target: 3, unit: "轮周转" },
      { description: "进货额度消耗", target: 200000, unit: "¥" },
      { description: "库存周转率", target: 85, unit: "%" },
      { description: "渠道商网络扩展", target: 20, unit: "人" },
    ],
    privileges: ["Boss形象-供应链指挥官", "智能补货系统", "优先上架权"],
    bossAppearance: {
      name: "供应链指挥官",
      description: "工业风机械装甲，肩部集成物流扫描仪，全息仓储管理面板",
    },
    secretaryRole: {
      name: "供应链智脑",
      ability: "智能库存预测",
      description: "自动进货建议、库存预警、滞销品处理方案、供应商评级",
    },
  },

  // ========== 掌控境 (Lv.7-9)：团队裂变 ==========
  {
    level: 7,
    title: "团队核心",
    subtitle: "掌控境·聚合",
    businessTitle: "组织架构师",
    wCoinThreshold: 100000,
    abilityThresholds: {
      learning: 70,
      cognition: 70,
      creativity: 70,
      leadership: 75,
      organization: 75,
      execution: 70,
    },
    valueRequirements: [
      { description: "管理渠道商节点", target: 30, unit: "人" },
      { description: "团队累计GMV", target: 500000, unit: "¥" },
      { description: "SOP标准化流程", target: 5, unit: "套" },
      { description: "团队培训场次", target: 10, unit: "次" },
    ],
    privileges: ["Boss形象-组织指挥官", "SOP自动化系统", "团队管理看板"],
    bossAppearance: {
      name: "组织指挥官",
      description: "指挥官战术制服，胸前团队实时数据全息屏，语音指令控制系统",
    },
    secretaryRole: {
      name: "团队协作中枢",
      ability: "组织效率优化",
      description: "团队任务分配、进度追踪、绩效分析、协作工具集成",
    },
  },
  {
    level: 8,
    title: "矩阵操盘手",
    subtitle: "掌控境·掌控",
    businessTitle: "生态架构师",
    wCoinThreshold: 200000,
    abilityThresholds: {
      learning: 75,
      cognition: 75,
      creativity: 75,
      leadership: 80,
      organization: 80,
      execution: 75,
    },
    valueRequirements: [
      { description: "月度被动收益", target: 10000, unit: "¥" },
      { description: "多平台矩阵账号", target: 10, unit: "个" },
      { description: "全网月曝光量", target: 1000000, unit: "次" },
      { description: "孵化高级渠道", target: 20, unit: "人" },
    ],
    privileges: ["Boss形象-矩阵高管", "小秘-全域操盘管家", "下级节点分润3%"],
    bossAppearance: {
      name: "矩阵高管定制",
      description: "顶级赛博商务套装，多屏全息操作界面，AI助理随行投影",
    },
    secretaryRole: {
      name: "全域操盘管家",
      ability: "SOP多平台分发",
      description: "一键多平台内容分发、自动化运营脚本、矩阵数据统一看板",
    },
  },
  {
    level: 9,
    title: "裂变狂人",
    subtitle: "掌控境·爆发",
    businessTitle: "增长黑客",
    wCoinThreshold: 500000,
    abilityThresholds: {
      learning: 78,
      cognition: 78,
      creativity: 80,
      leadership: 85,
      organization: 80,
      execution: 78,
    },
    valueRequirements: [
      { description: "团队规模突破", target: 50, unit: "人" },
      { description: "裂变增长率", target: 200, unit: "%" },
      { description: "社群用户规模", target: 5000, unit: "人" },
      { description: "月度分润收益", target: 30000, unit: "¥" },
    ],
    privileges: ["Boss形象-增长黑客", "裂变工具箱", "社群自动化运营"],
    bossAppearance: {
      name: "增长黑客战甲",
      description: "黑客风科技战衣，代码流光效果，背部裂变增长数据可视化翅膀",
    },
    secretaryRole: {
      name: "裂变增长引擎",
      ability: "病毒式传播策略",
      description: "裂变活动策划、邀请机制设计、增长漏斗优化、用户激励体系",
    },
  },

  // ========== 霸主境 (Lv.10-12)：资本运作 ==========
  {
    level: 10,
    title: "跨界巨头",
    subtitle: "霸主境·称霸",
    businessTitle: "多元化Boss",
    wCoinThreshold: 1000000,
    abilityThresholds: {
      learning: 80,
      cognition: 82,
      creativity: 82,
      leadership: 88,
      organization: 85,
      execution: 80,
    },
    valueRequirements: [
      { description: "全网曝光量突破", target: 5000000, unit: "次" },
      { description: "跨领域业务布局", target: 3, unit: "个赛道" },
      { description: "月度GMV突破", target: 1000000, unit: "¥" },
      { description: "品牌合作案例", target: 5, unit: "个" },
    ],
    privileges: ["Boss形象-跨界霸主", "全局分红池5%", "品牌联名权限"],
    bossAppearance: {
      name: "跨界霸主战袍",
      description: "多元素融合战袍，集商务、科技、街头于一体，全息光环环绕",
    },
    secretaryRole: {
      name: "战略规划师",
      ability: "商业模式设计",
      description: "跨界业务分析、商业模式画布、战略路径规划、风险评估",
    },
  },
  {
    level: 11,
    title: "商业大亨",
    subtitle: "霸主境·统御",
    businessTitle: "联合创始人",
    wCoinThreshold: 2000000,
    abilityThresholds: {
      learning: 82,
      cognition: 85,
      creativity: 85,
      leadership: 90,
      organization: 88,
      execution: 82,
    },
    valueRequirements: [
      { description: "团队规模达到", target: 100, unit: "人" },
      { description: "季度利润突破", target: 500000, unit: "¥" },
      { description: "品牌影响力指数", target: 90, unit: "分" },
      { description: "生态节点覆盖", target: 10, unit: "城市" },
    ],
    privileges: ["Boss形象-商业大亨", "联合创始人头衔", "董事会投票权"],
    bossAppearance: {
      name: "商业大亨礼服",
      description: "奢华定制礼服+数字王冠，周身财富数据流光，权力象征图腾",
    },
    secretaryRole: {
      name: "商业智囊团",
      ability: "决策支持系统",
      description: "董事会报告生成、投资决策分析、风险控制建议、财务健康诊断",
    },
  },
  {
    level: 12,
    title: "资本猎手",
    subtitle: "霸主境·掠夺",
    businessTitle: "资本操盘手",
    wCoinThreshold: 5000000,
    abilityThresholds: {
      learning: 85,
      cognition: 88,
      creativity: 85,
      leadership: 92,
      organization: 90,
      execution: 85,
    },
    valueRequirements: [
      { description: "月利润突破", target: 100000, unit: "¥" },
      { description: "资本运作案例", target: 3, unit: "笔" },
      { description: "投资回报率", target: 150, unit: "%" },
      { description: "生态分润占比", target: 20, unit: "%" },
    ],
    privileges: ["Boss形象-资本猎手", "小秘-资本运作顾问", "投资决策权"],
    bossAppearance: {
      name: "资本猎手装甲",
      description: "金融战争装甲，实时股市数据流，资本猎杀瞄准系统，财富雷达",
    },
    secretaryRole: {
      name: "资本运作顾问",
      ability: "生态分润优化",
      description: "资本布局建议、并购机会分析、分润模型优化、财务杠杆计算",
    },
  },

  // ========== 造物境 (Lv.13-15)：生态掌控 ==========
  {
    level: 13,
    title: "规则编织者",
    subtitle: "造物境·立法",
    businessTitle: "生态立法者",
    wCoinThreshold: 10000000,
    abilityThresholds: {
      learning: 88,
      cognition: 90,
      creativity: 88,
      leadership: 95,
      organization: 92,
      execution: 88,
    },
    valueRequirements: [
      { description: "制定生态规则", target: 10, unit: "条" },
      { description: "影响用户规模", target: 10000, unit: "人" },
      { description: "生态GMV贡献", target: 5000000, unit: "¥" },
      { description: "规则执行率", target: 95, unit: "%" },
    ],
    privileges: ["Boss形象-规则编织者", "平台流量调节权", "生态规则制定权"],
    bossAppearance: {
      name: "规则编织者法袍",
      description: "数字法袍，代码法则环绕，手持规则编译权杖，生态秩序光环",
    },
    secretaryRole: {
      name: "生态治理官",
      ability: "规则引擎",
      description: "生态规则设计、合规审查、纠纷仲裁、秩序维护、黑名单管理",
    },
  },
  {
    level: 14,
    title: "生态造物主",
    subtitle: "造物境·创世",
    businessTitle: "平台造物主",
    wCoinThreshold: 20000000,
    abilityThresholds: {
      learning: 90,
      cognition: 92,
      creativity: 92,
      leadership: 97,
      organization: 95,
      execution: 90,
    },
    valueRequirements: [
      { description: "独立品牌SaaS搭建", target: 1, unit: "套" },
      { description: "生态用户突破", target: 50000, unit: "人" },
      { description: "平台年GMV", target: 50000000, unit: "¥" },
      { description: "生态伙伴数量", target: 100, unit: "家" },
    ],
    privileges: ["Boss形象-造物主", "供应链定价权", "独立SaaS系统"],
    bossAppearance: {
      name: "生态造物主圣装",
      description: "创世神袍，周身星云状生态网络，双手操控数字宇宙沙盘",
    },
    secretaryRole: {
      name: "生态创世AI",
      ability: "平台架构设计",
      description: "SaaS系统搭建、生态模型设计、平台功能规划、技术架构建议",
    },
  },
  {
    level: 15,
    title: "行业寡头",
    subtitle: "造物境·垄断",
    businessTitle: "行业垄断者",
    wCoinThreshold: 50000000,
    abilityThresholds: {
      learning: 92,
      cognition: 95,
      creativity: 95,
      leadership: 98,
      organization: 97,
      execution: 92,
    },
    valueRequirements: [
      { description: "细分赛道市场占有率", target: 60, unit: "%" },
      { description: "生态总用户", target: 100000, unit: "人" },
      { description: "季度利润", target: 10000000, unit: "¥" },
      { description: "行业话语权指数", target: 95, unit: "分" },
    ],
    privileges: ["Boss形象-行业寡头", "战略投资决策权", "行业标准制定权"],
    bossAppearance: {
      name: "行业寡头王座装",
      description: "行业统治者战甲+数字王座，垄断光环，行业地图投影掌中",
    },
    secretaryRole: {
      name: "行业情报官",
      ability: "垄断战略",
      description: "竞争对手监控、并购标的筛选、垄断布局策略、反垄断风险预警",
    },
  },

  // ========== 神话境 (Lv.16-18)：全域称王 ==========
  {
    level: 16,
    title: "全域领主",
    subtitle: "神话境·领主",
    businessTitle: "数字领主",
    wCoinThreshold: 100000000,
    abilityThresholds: {
      learning: 95,
      cognition: 97,
      creativity: 97,
      leadership: 99,
      organization: 98,
      execution: 95,
    },
    valueRequirements: [
      { description: "资产破亿", target: 100000000, unit: "¥" },
      { description: "跨国业务布局", target: 5, unit: "国家" },
      { description: "生态总GMV", target: 500000000, unit: "¥" },
      { description: "全网影响力", target: 1000000, unit: "粉丝" },
    ],
    privileges: ["Boss形象-全域幻影", "最高分红比例10%", "全球资源调度权"],
    bossAppearance: {
      name: "全域领主幻影",
      description: "顶级神话战甲，全息幻影分身，周身环绕全球商业数据流，领主光环",
    },
    secretaryRole: {
      name: "全域战争AI",
      ability: "全球化布局",
      description: "跨国业务协调、全球供应链、多币种结算、国际市场拓展策略",
    },
  },
  {
    level: 17,
    title: "赛博财神",
    subtitle: "神话境·财神",
    businessTitle: "财富之神",
    wCoinThreshold: 500000000,
    abilityThresholds: {
      learning: 97,
      cognition: 98,
      creativity: 98,
      leadership: 99,
      organization: 99,
      execution: 97,
    },
    valueRequirements: [
      { description: "全网财富榜", target: 10, unit: "TOP排名" },
      { description: "年度利润", target: 100000000, unit: "¥" },
      { description: "生态伙伴企业", target: 1000, unit: "家" },
      { description: "财富创造速度", target: 1000000, unit: "¥/日" },
    ],
    privileges: ["Boss形象-赛博财神", "平台最高分红15%", "财富榜专属标识"],
    bossAppearance: {
      name: "赛博财神圣衣",
      description: "财神黄金战甲，周身W-Coin粒子流，财富磁场，点金术光效",
    },
    secretaryRole: {
      name: "财富增殖AI",
      ability: "财富倍增策略",
      description: "复利计算模型、资产配置优化、税务筹划、财富传承规划",
    },
  },
  {
    level: 18,
    title: "纪元元首",
    subtitle: "神话境·至尊",
    businessTitle: "数字宇宙主宰",
    wCoinThreshold: 1000000000,
    abilityThresholds: {
      learning: 100,
      cognition: 100,
      creativity: 100,
      leadership: 100,
      organization: 100,
      execution: 100,
    },
    valueRequirements: [
      { description: "全域统治者", target: 1, unit: "人" },
      { description: "系统控制权", target: 100, unit: "%" },
      { description: "生态总价值", target: 1000000000, unit: "¥" },
      { description: "商业帝国版图", target: 100, unit: "城市" },
    ],
    privileges: ["Boss形象-纪元元首", "系统最高控制权", "平台股权20%", "永久荣耀殿堂"],
    bossAppearance: {
      name: "纪元元首神装",
      description: "终极神话形态，数字王冠+宇宙披风，掌控数字宇宙的至高存在",
    },
    secretaryRole: {
      name: "纪元掌控者",
      ability: "全知全能",
      description: "系统最高权限、全局数据掌控、规则重写、时空回溯、未来预判",
    },
  },
];

// 身份差异化权重配置
export const ROLE_ABILITY_WEIGHTS: Record<WorkspaceRole, AbilityMetrics> = {
  platform: {
    learning: 20,
    cognition: 25,
    creativity: 10,
    leadership: 25,
    organization: 15,
    execution: 5,
  },
  supplier: {
    learning: 15,
    cognition: 20,
    creativity: 25,
    leadership: 15,
    organization: 20,
    execution: 5,
  },
  agent: {
    learning: 25,
    cognition: 15,
    creativity: 20,
    leadership: 20,
    organization: 10,
    execution: 10,
  },
  saas: {
    learning: 30,
    cognition: 20,
    creativity: 15,
    leadership: 10,
    organization: 15,
    execution: 10,
  },
};

export const ROLE_VALUE_WEIGHTS: Record<WorkspaceRole, ValueMetrics> = {
  platform: {
    commercialization: 15,
    supplyChain: 10,
    influence: 30,
    teamGrowth: 30,
    executionPower: 15,
  },
  supplier: {
    commercialization: 30,
    supplyChain: 35,
    influence: 10,
    teamGrowth: 15,
    executionPower: 10,
  },
  agent: {
    commercialization: 35,
    supplyChain: 15,
    influence: 25,
    teamGrowth: 20,
    executionPower: 5,
  },
  saas: {
    commercialization: 25,
    supplyChain: 10,
    influence: 20,
    teamGrowth: 15,
    executionPower: 30,
  },
};

// 根据身份获取能力权重描述
export const getAbilityDescription = (role: WorkspaceRole): Record<keyof AbilityMetrics, string> => {
  const descriptions: Record<WorkspaceRole, Record<keyof AbilityMetrics, string>> = {
    platform: {
      learning: "平台规则与生态认知深度",
      cognition: "战略决策与商业模式理解",
      creativity: "平台功能与玩法创新",
      leadership: "多节点协作与生态治理",
      organization: "平台资源与流量调配",
      execution: "政策执行与规则落地",
    },
    supplier: {
      learning: "供应链知识与商品认知",
      cognition: "市场趋势与选品策略",
      creativity: "商品创新与差异化能力",
      leadership: "供应商协作与谈判能力",
      organization: "进销存资源调配与仓储",
      execution: "备货发货与履约效率",
    },
    agent: {
      learning: "营销技巧与销售话术学习",
      cognition: "客户需求洞察与市场分析",
      creativity: "营销创意与爆款内容制作",
      leadership: "团队裂变与下级渠道管理",
      organization: "客户资源管理与私域运营",
      execution: "销售转化与任务达成",
    },
    saas: {
      learning: "SaaS工具学习与技术应用",
      cognition: "数据分析与系统逻辑理解",
      creativity: "自动化流程与工具创新",
      leadership: "技术团队协作与API对接",
      organization: "数据资源管理与配置优化",
      execution: "系统执行效率与稳定性",
    },
  };
  return descriptions[role];
};

// 根据身份获取价值产出描述
export const getValueDescription = (role: WorkspaceRole): Record<keyof ValueMetrics, string> => {
  const descriptions: Record<WorkspaceRole, Record<keyof ValueMetrics, string>> = {
    platform: {
      commercialization: "平台整体GMV与分润收益",
      supplyChain: "供应商资源整合与商品池丰富度",
      influence: "平台品牌影响力与用户规模",
      teamGrowth: "生态节点拓展与伙伴招募",
      executionPower: "平台规则执行与运营效率",
    },
    supplier: {
      commercialization: "商品销售额与利润创造",
      supplyChain: "进货额度周转与库存优化",
      influence: "商品曝光度与品牌认知",
      teamGrowth: "下级供应商发展与渠道商覆盖",
      executionPower: "发货速度与售后服务质量",
    },
    agent: {
      commercialization: "个人销售业绩与提成收益",
      supplyChain: "商品推广效率与复购率",
      influence: "社媒矩阵曝光与内容引流",
      teamGrowth: "下级渠道招募与团队裂变",
      executionPower: "销售转化率与任务完成度",
    },
    saas: {
      commercialization: "SaaS订阅收益与增值服务",
      supplyChain: "技术资源调度与API调用",
      influence: "技术文档传播与开发者生态",
      teamGrowth: "技术合作伙伴与集成数量",
      executionPower: "系统稳定性与自动化执行",
    },
  };
  return descriptions[role];
};

// 获取当前等级配置
export const getLevelConfig = (level: number): LevelConfig | undefined => {
  return BOSS_LEVELS.find(l => l.level === level);
};

// 获取下一等级配置
export const getNextLevelConfig = (currentLevel: number): LevelConfig | undefined => {
  return BOSS_LEVELS.find(l => l.level === currentLevel + 1);
};

// 计算升级进度百分比
export const calculateUpgradeProgress = (currentWCoin: number, currentLevel: number): number => {
  const currentConfig = getLevelConfig(currentLevel);
  const nextConfig = getNextLevelConfig(currentLevel);
  
  if (!currentConfig || !nextConfig) return 100;
  
  const currentThreshold = currentConfig.wCoinThreshold;
  const nextThreshold = nextConfig.wCoinThreshold;
  const progress = ((currentWCoin - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
  
  return Math.min(Math.max(progress, 0), 100);
};

// 检查是否满足升级条件（能力+价值双轨）
export const checkUpgradeEligibility = (
  currentAbilities: AbilityMetrics,
  currentValues: ValueMetrics,
  currentWCoin: number,
  currentLevel: number,
  role: WorkspaceRole
): { eligible: boolean; missingRequirements: string[] } => {
  const nextConfig = getNextLevelConfig(currentLevel);
  if (!nextConfig) return { eligible: false, missingRequirements: ["已达到最高等级"] };
  
  const missingRequirements: string[] = [];
  
  // 检查W-Coin门槛
  if (currentWCoin < nextConfig.wCoinThreshold) {
    missingRequirements.push(`W-Coin不足，需要${nextConfig.wCoinThreshold}枚`);
  }
  
  // 检查能力指数
  const abilityChecks: (keyof AbilityMetrics)[] = ['learning', 'cognition', 'creativity', 'leadership', 'organization', 'execution'];
  abilityChecks.forEach(ability => {
    if (currentAbilities[ability] < nextConfig.abilityThresholds[ability]) {
      missingRequirements.push(`${ability}不足，需要${nextConfig.abilityThresholds[ability]}`);
    }
  });
  
  // 检查价值产出（这里简化处理，实际需要更复杂的逻辑）
  if (nextConfig.valueRequirements.length > 0) {
    missingRequirements.push(`还有${nextConfig.valueRequirements.length}项价值考核未完成`);
  }
  
  return {
    eligible: missingRequirements.length === 0,
    missingRequirements,
  };
};

// W-Coin门槛数组（用于自定义配置）
export const W_COIN_THRESHOLDS = BOSS_LEVELS.map(level => level.wCoinThreshold);

// 导出境界分类
export const REALM_CLASSIFICATION = {
  awakening: { name: "觉醒境", levels: [1, 2, 3], color: "#00FF9D" },
  breakthrough: { name: "破局境", levels: [4, 5, 6], color: "#CCFF00" },
  control: { name: "掌控境", levels: [7, 8, 9], color: "#FFD700" },
  domination: { name: "霸主境", levels: [10, 11, 12], color: "#FF6B35" },
  creation: { name: "造物境", levels: [13, 14, 15], color: "#9D4EDD" },
  mythology: { name: "神话境", levels: [16, 17, 18], color: "#FF1493" },
};