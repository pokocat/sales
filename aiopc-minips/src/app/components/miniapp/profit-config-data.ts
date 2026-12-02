// 抽离自 MiniProfitConfigNew.tsx 的初始数据与常量
// 仅包含纯数据/纯函数,不依赖组件闭包,可被安全复用

export const PRESET_OPTIONS = [
  {
    id: "conservative",
    title: "保守模式",
    desc: "低分润高门槛",
  },
  {
    id: "balanced",
    title: "均衡模式",
    desc: "平衡分润与门槛",
  },
  {
    id: "aggressive",
    title: "激进模式",
    desc: "高分润低门槛",
  },
  { id: "custom", title: "自定义", desc: "完全自主配置" },
];

export const DEFAULT_SAVED_TEMPLATES: Array<{
  id: string;
  name: string;
  date: string;
  description: string;
  strategy: string;
  params: {
    platformRetain: number;
    companyPool: number;
    externalPool: number;
    companyRole: string;
    recruitLevel: string;
    reviewMode: string;
  };
  changes: Array<{
    label: string;
    current: string;
    template: string;
    tone?: "up" | "down" | "neutral";
  }>;
}> = [
  {
    id: "1",
    name: "保守模式",
    date: "2024-04-15",
    description: "低分润高门槛，适合稳健运营",
    strategy: "平台预留保持稳健，公司角色池略高，适合刚启动或需要控成本阶段。",
    params: {
      platformRetain: 10,
      companyPool: 25,
      externalPool: 65,
      companyRole: "G1-G3 稳健梯度",
      recruitLevel: "G4-G5 严格审核",
      reviewMode: "平台审核后生效",
    },
    changes: [
      { label: "平台预留", current: "10%", template: "10%", tone: "neutral" },
      { label: "公司角色池", current: "20%", template: "25%", tone: "up" },
      { label: "对外分润池", current: "70%", template: "65%", tone: "down" },
      { label: "G4-G5 招募权限", current: "标准招商", template: "严格审核", tone: "neutral" },
      { label: "升级门槛", current: "标准门槛", template: "提高 20%", tone: "up" },
    ],
  },
  {
    id: "2",
    name: "激进模式",
    date: "2024-04-10",
    description: "高分润低门槛，快速扩张",
    strategy: "降低平台预留和公司角色池，提高外部招商激励，适合快速扩充货盘阶段。",
    params: {
      platformRetain: 8,
      companyPool: 12,
      externalPool: 80,
      companyRole: "G1-G3 轻管理",
      recruitLevel: "G4-G5 开放招商",
      reviewMode: "异常供应商复核",
    },
    changes: [
      { label: "平台预留", current: "10%", template: "8%", tone: "down" },
      { label: "公司角色池", current: "20%", template: "12%", tone: "down" },
      { label: "对外分润池", current: "70%", template: "80%", tone: "up" },
      { label: "G4-G5 招募权限", current: "标准招商", template: "开放招商", tone: "up" },
      { label: "升级门槛", current: "标准门槛", template: "降低 15%", tone: "down" },
    ],
  },
];

export const DEFAULT_PROFIT_TEMPLATES: {
  [templateId: string]: {
    name: string;
    color: string;
    icon: string;
    description: string;
    config: {
      [level: string]: {
        percentage: number;
        amount: number;
      };
    };
  };
} = {
  template_high: {
    name: "高利润模板",
    color: "#10b981",
    icon: "💰",
    description: "适用于利润品、爆款产品",
    config: {
      G1: { percentage: 80, amount: 80 },
      G2: { percentage: 60, amount: 60 },
      G3: { percentage: 40, amount: 40 },
      G4: { percentage: 30, amount: 30 },
      G5: { percentage: 20, amount: 20 },
    },
  },
  template_medium: {
    name: "中利润模板",
    color: "#f59e0b",
    icon: "💵",
    description: "适用于引流品、常规产品",
    config: {
      G1: { percentage: 50, amount: 50 },
      G2: { percentage: 40, amount: 40 },
      G3: { percentage: 30, amount: 30 },
      G4: { percentage: 20, amount: 20 },
      G5: { percentage: 10, amount: 10 },
    },
  },
  template_low: {
    name: "低利润模板",
    color: "#6b7280",
    icon: "💳",
    description: "适用于门槛品、引流款",
    config: {
      G1: { percentage: 30, amount: 30 },
      G2: { percentage: 25, amount: 25 },
      G3: { percentage: 20, amount: 20 },
      G4: { percentage: 15, amount: 15 },
      G5: { percentage: 10, amount: 10 },
    },
  },
};

export const DEFAULT_UPGRADE_CONDITIONS: any = {
  0: {
    supplierCount: 3,
    personalRevenue: 50,
    enablePersonalRevenue: true,
    personalCommission: 5,
    enablePersonalCommission: true,
    approvalRate: 60,
    enableApprovalRate: true,
    activeCycleDays: 7,
    enableActiveCycle: true,
    enableRiskClear: true,
    directAgents: 1,
    teamTotalAgents: 5,
    enableDirectAgents: false,
    enableTeamTotalAgents: false,
    directAgentsSuppliers: 5,
    teamTotalSuppliers: 10,
    enableDirectAgentsSuppliers: false,
    enableTeamTotalSuppliers: false,
    teamTotalRevenue: 100,
    enableTeamTotalRevenue: false,
    qualifiedAgentsCount: 1,
    qualifiedAgentsLevel: 0,
    enableQualifiedAgents: false,
    conditionMode: "AND" as const,
    mode: "auto",
    allowDowngrade: false,
  }, // G5 招商专员
  1: {
    supplierCount: 10,
    personalRevenue: 200,
    enablePersonalRevenue: true,
    personalCommission: 20,
    enablePersonalCommission: true,
    approvalRate: 70,
    enableApprovalRate: true,
    activeCycleDays: 15,
    enableActiveCycle: true,
    enableRiskClear: true,
    directAgents: 3,
    teamTotalAgents: 10,
    enableDirectAgents: false,
    enableTeamTotalAgents: false,
    directAgentsSuppliers: 15,
    teamTotalSuppliers: 20,
    enableDirectAgentsSuppliers: false,
    enableTeamTotalSuppliers: false,
    teamTotalRevenue: 200,
    enableTeamTotalRevenue: false,
    qualifiedAgentsCount: 2,
    qualifiedAgentsLevel: 0,
    enableQualifiedAgents: false,
    conditionMode: "AND" as const,
    mode: "auto",
    allowDowngrade: false,
  }, // G4 招商经理
  2: {
    supplierCount: 20,
    personalRevenue: 500,
    enablePersonalRevenue: true,
    personalCommission: 50,
    enablePersonalCommission: true,
    approvalRate: 75,
    enableApprovalRate: true,
    activeCycleDays: 30,
    enableActiveCycle: true,
    enableRiskClear: true,
    directAgents: 10,
    teamTotalAgents: 20,
    enableDirectAgents: true,
    enableTeamTotalAgents: true,
    directAgentsSuppliers: 30,
    teamTotalSuppliers: 50,
    enableDirectAgentsSuppliers: false,
    enableTeamTotalSuppliers: true,
    teamTotalRevenue: 500,
    enableTeamTotalRevenue: true,
    qualifiedAgentsCount: 3,
    qualifiedAgentsLevel: 1,
    enableQualifiedAgents: true,
    conditionMode: "AND" as const,
    mode: "auto",
    allowDowngrade: false,
  }, // G3 招商主席
  3: {
    supplierCount: 30,
    personalRevenue: 1000,
    enablePersonalRevenue: true,
    personalCommission: 100,
    enablePersonalCommission: true,
    approvalRate: 80,
    enableApprovalRate: true,
    activeCycleDays: 30,
    enableActiveCycle: true,
    enableRiskClear: true,
    directAgents: 20,
    teamTotalAgents: 50,
    enableDirectAgents: true,
    enableTeamTotalAgents: true,
    directAgentsSuppliers: 50,
    teamTotalSuppliers: 100,
    enableDirectAgentsSuppliers: false,
    enableTeamTotalSuppliers: true,
    teamTotalRevenue: 1000,
    enableTeamTotalRevenue: true,
    qualifiedAgentsCount: 5,
    qualifiedAgentsLevel: 2,
    enableQualifiedAgents: true,
    conditionMode: "AND" as const,
    mode: "auto",
    allowDowngrade: false,
  }, // G2 选品总监
  4: {
    supplierCount: 50,
    personalRevenue: 2000,
    enablePersonalRevenue: true,
    personalCommission: 200,
    enablePersonalCommission: true,
    approvalRate: 85,
    enableApprovalRate: true,
    activeCycleDays: 30,
    enableActiveCycle: true,
    enableRiskClear: true,
    directAgents: 30,
    teamTotalAgents: 100,
    enableDirectAgents: true,
    enableTeamTotalAgents: true,
    directAgentsSuppliers: 100,
    teamTotalSuppliers: 200,
    enableDirectAgentsSuppliers: false,
    enableTeamTotalSuppliers: true,
    teamTotalRevenue: 2000,
    enableTeamTotalRevenue: true,
    qualifiedAgentsCount: 8,
    qualifiedAgentsLevel: 3,
    enableQualifiedAgents: true,
    conditionMode: "AND" as const,
    mode: "auto",
    allowDowngrade: false,
  }, // G1 平台总裁
};

export const DEFAULT_RECRUITMENT_PERMISSIONS: Record<
  number,
  {
    enableAdvancedPermission: boolean;
    requireApproval: boolean;
    allowSameLevel: boolean;
    allowHigherLevel: boolean;
    requireReview: boolean;
    allowedHigherLevels: number[];
  }
> = {
  0: {
    enableAdvancedPermission: false,
    requireApproval: true,
    allowSameLevel: true,
    allowHigherLevel: false,
    requireReview: true,
    allowedHigherLevels: [1, 2, 3, 4],
  },
  1: {
    enableAdvancedPermission: false,
    requireApproval: true,
    allowSameLevel: true,
    allowHigherLevel: false,
    requireReview: true,
    allowedHigherLevels: [2, 3, 4],
  },
  2: {
    enableAdvancedPermission: false,
    requireApproval: true,
    allowSameLevel: true,
    allowHigherLevel: true,
    requireReview: true,
    allowedHigherLevels: [3, 4],
  },
  3: {
    enableAdvancedPermission: false,
    requireApproval: true,
    allowSameLevel: true,
    allowHigherLevel: true,
    requireReview: true,
    allowedHigherLevels: [4],
  },
  4: {
    enableAdvancedPermission: false,
    requireApproval: true,
    allowSameLevel: true,
    allowHigherLevel: true,
    requireReview: false,
    allowedHigherLevels: [],
  },
};

// 根据 purchaseProducts 或默认模拟数据构建商品例外配置初始值
export function createDefaultProductExceptions(
  purchaseProducts: any[] = []
): any {
  if (purchaseProducts && purchaseProducts.length > 0) {
    const products: any = {};
    purchaseProducts.forEach((product: any) => {
      const profit = (product.price || 0) - (product.cost || 0);
      const templateId =
        product.category === "门槛品"
          ? "template_low"
          : product.category === "引流品"
          ? "template_medium"
          : product.category === "利润品"
          ? "template_high"
          : null;

      products[product.id] = {
        name: product.name,
        serialNumber: product.id,
        itemNumber: product.sku || product.id,
        image: product.image,
        category: product.category as any,
        productType: "单品",
        price: product.price,
        retailPrice: product.retailPrice || product.price,
        cost: product.cost,
        bulkPrice: product.bulkPrice || product.cost,
        dropshipPrice: product.dropshipPrice || (product.cost ? Math.round(product.cost * 1.3) : undefined),
        cpsCommission: product.cpsCommission || product.commission || product.profit,
        cpsCommissionRate: product.cpsCommissionRate || product.commissionRate,
        supplyMethods: product.supplyMethods || [product.supplyMethod || "一件代发", "批发"],
        templateId: templateId,
        customTags: [],
        profitConfig: {
          G1: { percentage: 40, amount: Math.round(profit * 0.4) },
          G2: { percentage: 30, amount: Math.round(profit * 0.3) },
          G3: { percentage: 20, amount: Math.round(profit * 0.2) },
          G4: { percentage: 6, amount: Math.round(profit * 0.06) },
          G5: { percentage: 4, amount: Math.round(profit * 0.04) },
        },
      };
    });
    return products;
  }

  return {
    PROD001: {
      name: "商品A",
      serialNumber: "SN001",
      itemNumber: "IT2024001",
      image: "https://via.placeholder.com/60",
      category: "门槛品",
      productType: "单品",
      templateId: "template_low",
      profitConfig: {
        G1: { percentage: 30, amount: 30 },
        G2: { percentage: 25, amount: 25 },
        G3: { percentage: 20, amount: 20 },
        G4: { percentage: 15, amount: 15 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    PROD002: {
      name: "商品B",
      serialNumber: "SN002",
      itemNumber: "IT2024002",
      image: "https://via.placeholder.com/60",
      category: "引流品",
      productType: "单品",
      templateId: "template_medium",
      profitConfig: {
        G1: { percentage: 50, amount: 50 },
        G2: { percentage: 40, amount: 40 },
        G3: { percentage: 30, amount: 30 },
        G4: { percentage: 20, amount: 20 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    PROD003: {
      name: "商品C",
      serialNumber: "SN003",
      itemNumber: "IT2024003",
      image: "https://via.placeholder.com/60",
      category: "利润品",
      productType: "单品",
      templateId: "template_high",
      profitConfig: {
        G1: { percentage: 80, amount: 80 },
        G2: { percentage: 60, amount: 60 },
        G3: { percentage: 40, amount: 40 },
        G4: { percentage: 30, amount: 30 },
        G5: { percentage: 20, amount: 20 },
      },
    },
    PROD004: {
      name: "商品D",
      serialNumber: "SN004",
      itemNumber: "IT2024004",
      image: "https://via.placeholder.com/60",
      category: "其他",
      productType: "单品",
      templateId: null,
      profitConfig: {
        G1: { percentage: 45, amount: 45 },
        G2: { percentage: 35, amount: 35 },
        G3: { percentage: 25, amount: 25 },
        G4: { percentage: 18, amount: 18 },
        G5: { percentage: 12, amount: 12 },
      },
    },
    PROD005: {
      name: "商品E",
      serialNumber: "SN005",
      itemNumber: "IT2024005",
      image: "https://via.placeholder.com/60",
      category: "门槛品",
      productType: "单品",
      templateId: "template_low",
      profitConfig: {
        G1: { percentage: 30, amount: 30 },
        G2: { percentage: 25, amount: 25 },
        G3: { percentage: 20, amount: 20 },
        G4: { percentage: 15, amount: 15 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    PROD006: {
      name: "商品F",
      serialNumber: "SN006",
      itemNumber: "IT2024006",
      image: "https://via.placeholder.com/60",
      category: "利润品",
      productType: "单品",
      templateId: "template_high",
      profitConfig: {
        G1: { percentage: 80, amount: 80 },
        G2: { percentage: 60, amount: 60 },
        G3: { percentage: 40, amount: 40 },
        G4: { percentage: 30, amount: 30 },
        G5: { percentage: 20, amount: 20 },
      },
    },
    PROD007: {
      name: "商品G",
      serialNumber: "SN007",
      itemNumber: "IT2024007",
      image: "https://via.placeholder.com/60",
      category: "引流品",
      productType: "单品",
      templateId: "template_medium",
      profitConfig: {
        G1: { percentage: 50, amount: 50 },
        G2: { percentage: 40, amount: 40 },
        G3: { percentage: 30, amount: 30 },
        G4: { percentage: 20, amount: 20 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    PROD008: {
      name: "商品H",
      serialNumber: "SN008",
      itemNumber: "IT2024008",
      image: "https://via.placeholder.com/60",
      category: "利润品",
      productType: "单品",
      templateId: "template_high",
      profitConfig: {
        G1: { percentage: 80, amount: 80 },
        G2: { percentage: 60, amount: 60 },
        G3: { percentage: 40, amount: 40 },
        G4: { percentage: 30, amount: 30 },
        G5: { percentage: 20, amount: 20 },
      },
    },
    PROD009: {
      name: "商品I",
      serialNumber: "SN009",
      itemNumber: "IT2024009",
      image: "https://via.placeholder.com/60",
      category: "门槛品",
      productType: "单品",
      templateId: "template_low",
      profitConfig: {
        G1: { percentage: 30, amount: 30 },
        G2: { percentage: 25, amount: 25 },
        G3: { percentage: 20, amount: 20 },
        G4: { percentage: 15, amount: 15 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    PROD010: {
      name: "商品J",
      serialNumber: "SN010",
      itemNumber: "IT2024010",
      image: "https://via.placeholder.com/60",
      category: "其他",
      productType: "单品",
      templateId: "template_medium",
      profitConfig: {
        G1: { percentage: 50, amount: 50 },
        G2: { percentage: 40, amount: 40 },
        G3: { percentage: 30, amount: 30 },
        G4: { percentage: 20, amount: 20 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    PROD011: {
      name: "商品K",
      serialNumber: "SN011",
      itemNumber: "IT2024011",
      image: "https://via.placeholder.com/60",
      category: "利润品",
      productType: "单品",
      templateId: "template_high",
      profitConfig: {
        G1: { percentage: 80, amount: 80 },
        G2: { percentage: 60, amount: 60 },
        G3: { percentage: 40, amount: 40 },
        G4: { percentage: 30, amount: 30 },
        G5: { percentage: 20, amount: 20 },
      },
    },
    PROD012: {
      name: "商品L",
      serialNumber: "SN012",
      itemNumber: "IT2024012",
      image: "https://via.placeholder.com/60",
      category: "引流品",
      productType: "单品",
      templateId: "template_medium",
      profitConfig: {
        G1: { percentage: 50, amount: 50 },
        G2: { percentage: 40, amount: 40 },
        G3: { percentage: 30, amount: 30 },
        G4: { percentage: 20, amount: 20 },
        G5: { percentage: 10, amount: 10 },
      },
    },
    BUNDLE001: {
      name: "新手礼包",
      serialNumber: "SN013",
      itemNumber: "BDL2024001",
      image: "https://via.placeholder.com/60",
      category: "组合产品",
      productType: "组合产品",
      templateId: "template_high",
      profitConfig: {
        G1: { percentage: 80, amount: 80 },
        G2: { percentage: 60, amount: 60 },
        G3: { percentage: 40, amount: 40 },
        G4: { percentage: 30, amount: 30 },
        G5: { percentage: 20, amount: 20 },
      },
      bundleItems: [
        {
          id: "item1",
          productId: "PROD001",
          name: "商品A",
          quantity: 2,
          inheritConfig: true,
          profitConfig: {
            G1: { percentage: 80, amount: 80 },
            G2: { percentage: 60, amount: 60 },
            G3: { percentage: 40, amount: 40 },
            G4: { percentage: 30, amount: 30 },
            G5: { percentage: 20, amount: 20 },
          },
        },
        {
          id: "item2",
          productId: "PROD002",
          name: "商品B",
          quantity: 1,
          inheritConfig: false,
          profitConfig: {
            G1: { percentage: 70, amount: 70 },
            G2: { percentage: 50, amount: 50 },
            G3: { percentage: 35, amount: 35 },
            G4: { percentage: 25, amount: 25 },
            G5: { percentage: 15, amount: 15 },
          },
        },
        {
          id: "item3",
          productId: "PROD003",
          name: "商品C",
          quantity: 1,
          inheritConfig: true,
          profitConfig: {
            G1: { percentage: 80, amount: 80 },
            G2: { percentage: 60, amount: 60 },
            G3: { percentage: 40, amount: 40 },
            G4: { percentage: 30, amount: 30 },
            G5: { percentage: 20, amount: 20 },
          },
        },
      ],
    },
    BUNDLE002: {
      name: "豪华套装",
      serialNumber: "SN014",
      itemNumber: "BDL2024002",
      image: "https://via.placeholder.com/60",
      category: "组合产品",
      productType: "组合产品",
      templateId: "template_medium",
      profitConfig: {
        G1: { percentage: 50, amount: 50 },
        G2: { percentage: 40, amount: 40 },
        G3: { percentage: 30, amount: 30 },
        G4: { percentage: 20, amount: 20 },
        G5: { percentage: 10, amount: 10 },
      },
      bundleItems: [
        {
          id: "item1",
          productId: "PROD003",
          name: "商品C",
          quantity: 1,
          inheritConfig: true,
          profitConfig: {
            G1: { percentage: 50, amount: 50 },
            G2: { percentage: 40, amount: 40 },
            G3: { percentage: 30, amount: 30 },
            G4: { percentage: 20, amount: 20 },
            G5: { percentage: 10, amount: 10 },
          },
        },
        {
          id: "item2",
          productId: "PROD004",
          name: "商品D",
          quantity: 2,
          inheritConfig: true,
          profitConfig: {
            G1: { percentage: 50, amount: 50 },
            G2: { percentage: 40, amount: 40 },
            G3: { percentage: 30, amount: 30 },
            G4: { percentage: 20, amount: 20 },
            G5: { percentage: 10, amount: 10 },
          },
        },
      ],
    },
  };
}
