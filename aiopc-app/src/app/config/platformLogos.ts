/**
 * 电商平台 Logo 配置
 * 使用 /imports/2046.jpg 作为 sprite 图
 */

export interface PlatformLogoConfig {
  name: string;
  // Sprite 图中的位置 (基于6列布局，每个logo约为 130x60px)
  position: {
    row: number;    // 行号 (0-based)
    col: number;    // 列号 (0-based)
  };
  brandColor: string;
  shortName: string;
}

// Logo sprite 图的布局参数
export const SPRITE_CONFIG = {
  totalColumns: 6,
  totalRows: 8,
  logoWidth: 130,   // 每个logo的宽度
  logoHeight: 60,   // 每个logo的高度
  spriteImage: '/imports/2046.jpg'
};

/**
 * 收单渠道平台 Logo 配置
 */
export const platformLogos: Record<string, PlatformLogoConfig> = {
  // 国内主流电商平台
  'douyin': {
    name: '抖音小店',
    position: { row: 0, col: 0 },
    brandColor: '#000000',
    shortName: '抖'
  },
  'kuaishou': {
    name: '快手小店',
    position: { row: 0, col: 1 },
    brandColor: '#FF6A00',
    shortName: '快'
  },
  'wechat_video': {
    name: '视频号小店',
    position: { row: 0, col: 2 }, // 使用微赞小店作为替代
    brandColor: '#07C160',
    shortName: '视'
  },
  'wechat_shop': {
    name: '微信小商店',
    position: { row: 0, col: 3 },
    brandColor: '#FA5151',
    shortName: '微'
  },
  'taobao': {
    name: '淘宝',
    position: { row: 1, col: 3 },
    brandColor: '#FF6A00',
    shortName: '淘'
  },
  'tmall': {
    name: '天猫',
    position: { row: 1, col: 4 },
    brandColor: '#FF0036',
    shortName: '天'
  },
  'pinduoduo': {
    name: '拼多多',
    position: { row: 2, col: 1 },
    brandColor: '#E02E24',
    shortName: '拼'
  },
  'pdd': {
    name: '拼多多',
    position: { row: 2, col: 1 },
    brandColor: '#E02E24',
    shortName: '拼'
  },
  'jd': {
    name: '京东',
    position: { row: 2, col: 2 },
    brandColor: '#E3393C',
    shortName: '京'
  },
  'jd_vc': {
    name: '京东VC',
    position: { row: 2, col: 3 },
    brandColor: '#0066CC',
    shortName: 'VC'
  },
  'dangdang': {
    name: '当当网',
    position: { row: 2, col: 4 },
    brandColor: '#FF6600',
    shortName: '当'
  },
  'xiaohongshu': {
    name: '小红书',
    position: { row: 3, col: 4 },
    brandColor: '#FF2442',
    shortName: '红'
  },
  'vip': {
    name: '唯品会',
    position: { row: 3, col: 0 },
    brandColor: '#D4145A',
    shortName: '唯'
  },
  'weidian': {
    name: '微店',
    position: { row: 1, col: 2 },
    brandColor: '#5CB85C',
    shortName: '微'
  },
  'youzan': {
    name: '有赞',
    position: { row: 4, col: 2 },
    brandColor: '#FF6A00',
    shortName: '赞'
  },
  'mogujie': {
    name: '蘑菇街',
    position: { row: 5, col: 0 },
    brandColor: '#E91E63',
    shortName: '菇'
  },
  'meilishuo': {
    name: '美丽说',
    position: { row: 5, col: 1 },
    brandColor: '#FF1493',
    shortName: '美'
  },
  'kuaituan': {
    name: '快团团',
    position: { row: 0, col: 5 },
    brandColor: '#07C160',
    shortName: '团'
  },
  
  // 跨境电商平台 (使用品牌色作为备用方案)
  'amazon': {
    name: '亚马逊',
    position: { row: -1, col: -1 }, // 不在sprite图中
    brandColor: '#FF9900',
    shortName: 'A'
  },
  'aliexpress': {
    name: '速卖通',
    position: { row: -1, col: -1 },
    brandColor: '#E62E04',
    shortName: '速'
  },
  'ebay': {
    name: 'eBay',
    position: { row: -1, col: -1 },
    brandColor: '#E53238',
    shortName: 'E'
  },
  'shopee': {
    name: '虾皮',
    position: { row: -1, col: -1 },
    brandColor: '#EE4D2D',
    shortName: '虾'
  },
  'lazada': {
    name: 'Lazada',
    position: { row: -1, col: -1 },
    brandColor: '#0F156D',
    shortName: 'L'
  },
  'wish': {
    name: 'Wish',
    position: { row: -1, col: -1 },
    brandColor: '#2FB7EC',
    shortName: 'W'
  },
  'temu': {
    name: 'Temu',
    position: { row: -1, col: -1 },
    brandColor: '#FF6E14',
    shortName: 'T'
  },
  'independent': {
    name: '独立站',
    position: { row: -1, col: -1 },
    brandColor: '#6366F1',
    shortName: '独'
  },
  
  // 平台自有
  'platform_miniapp': {
    name: '平台小程序',
    position: { row: -1, col: -1 },
    brandColor: '#CCFF00',
    shortName: '平'
  },
  'caiyun_miniapp': {
    name: '财运便利店',
    position: { row: -1, col: -1 },
    brandColor: '#16A34A',
    shortName: '财'
  },
  'kaosheng_miniapp': {
    name: '考生星球',
    position: { row: -1, col: -1 },
    brandColor: '#2563EB',
    shortName: '考'
  },
  'nutrition_miniapp': {
    name: '营养补充剂',
    position: { row: -1, col: -1 },
    brandColor: '#65A30D',
    shortName: '营'
  },
  'jingyan_miniapp': {
    name: '惊艳知识付费',
    position: { row: -1, col: -1 },
    brandColor: '#9333EA',
    shortName: '惊'
  },
  'aisinger_miniapp': {
    name: 'AI歌手',
    position: { row: -1, col: -1 },
    brandColor: '#DB2777',
    shortName: '歌'
  },
  'aiad_miniapp': {
    name: 'AI超级广告',
    position: { row: -1, col: -1 },
    brandColor: '#EA580C',
    shortName: '广'
  },
  'aimedia_miniapp': {
    name: 'AI自媒体',
    position: { row: -1, col: -1 },
    brandColor: '#0891B2',
    shortName: '媒'
  },
  'aiip_miniapp': {
    name: 'AI创始人IP',
    position: { row: -1, col: -1 },
    brandColor: '#4F46E5',
    shortName: 'IP'
  },
  'zhishixingqiu': {
    name: '知识星球',
    position: { row: -1, col: -1 },
    brandColor: '#2563EB',
    shortName: '星'
  },
  'private_domain': {
    name: '私域成交',
    position: { row: -1, col: -1 },
    brandColor: '#6D28D9',
    shortName: '私'
  }
};

/**
 * 计算 sprite 图中 logo 的 background-position
 */
export function getSpritePosition(row: number, col: number): string {
  const x = -(col * SPRITE_CONFIG.logoWidth);
  const y = -(row * SPRITE_CONFIG.logoHeight);
  return `${x}px ${y}px`;
}

/**
 * 获取平台 logo 样式配置
 */
export function getPlatformLogoStyle(platformId: string): {
  useLogo: boolean;
  backgroundImage?: string;
  backgroundPosition?: string;
  backgroundColor: string;
  shortName: string;
  platformName: string;
} {
  const config = platformLogos[platformId];
  
  if (!config) {
    return {
      useLogo: false,
      backgroundColor: '#9CA3AF',
      shortName: '?',
      platformName: '未知平台'
    };
  }
  
  // 如果在 sprite 图中有对应位置，使用 logo
  const hasSpriteLogo = config.position.row >= 0 && config.position.col >= 0;
  
  return {
    useLogo: hasSpriteLogo,
    backgroundImage: hasSpriteLogo ? `url(${SPRITE_CONFIG.spriteImage})` : undefined,
    backgroundPosition: hasSpriteLogo ? getSpritePosition(config.position.row, config.position.col) : undefined,
    backgroundColor: config.brandColor,
    shortName: config.shortName,
    platformName: config.name
  };
}

export function getScaledSpriteLogoStyle(
  platformId: string,
  cellWidth = 38,
  cellHeight = 18
): null | {
  backgroundImage: string;
  backgroundPosition: string;
  backgroundSize: string;
} {
  const config = platformLogos[platformId];
  if (!config || config.position.row < 0 || config.position.col < 0) {
    return null;
  }

  return {
    backgroundImage: `url(${SPRITE_CONFIG.spriteImage})`,
    backgroundPosition: `-${config.position.col * cellWidth}px -${config.position.row * cellHeight}px`,
    backgroundSize: `${SPRITE_CONFIG.totalColumns * cellWidth}px ${SPRITE_CONFIG.totalRows * cellHeight}px`,
  };
}
