// 供应商财务数据源 - 统一数据，确保4个财务页面数据一致性

export const supplierFinanceData = {
  // 关键财务指标（4页共享）
  balance: {
    available: 20100, // 可用余额
    pending: 68420, // 待结算
    frozen: 3200, // 冻结金额
  },

  // 本月统计
  currentMonth: {
    gmv: 189432, // GMV
    orders: 642, // 订单数
    profit: 78240, // 利润
    commission: 12360, // 佣金收入
  },

  // 销售业绩数据
  salesData: {
    '7d': {
      gmv: 45280,
      orders: 156,
      avgOrderValue: 290,
      profit: 18650,
    },
    '30d': {
      gmv: 189432,
      orders: 642,
      avgOrderValue: 295,
      profit: 78240,
    },
    '90d': {
      gmv: 523680,
      orders: 1856,
      avgOrderValue: 282,
      profit: 215920,
    },
  },

  // 待结算周期列表
  pendingSettlements: [
    {
      id: 'PS001',
      period: '2026年4月上旬（4.1-4.15）',
      startDate: '2026-04-01',
      endDate: '2026-04-15',
      amount: 32580,
      orders: 268,
      avgOrderValue: 121.6,
      status: '待结算',
      settlementDate: '2026-04-25',
    },
    {
      id: 'PS002',
      period: '2026年3月下旬（3.16-3.31）',
      startDate: '2026-03-16',
      endDate: '2026-03-31',
      amount: 28640,
      orders: 245,
      avgOrderValue: 116.9,
      status: '待结算',
      settlementDate: '2026-04-10',
    },
    {
      id: 'PS003',
      period: '2026年3月上旬（3.1-3.15）',
      startDate: '2026-03-01',
      endDate: '2026-03-15',
      amount: 7200,
      orders: 129,
      avgOrderValue: 55.8,
      status: '待结算',
      settlementDate: '2026-03-25',
    },
  ],

  // 收益明细流水
  revenueDetails: [
    {
      id: 'RD001',
      type: '商品销售',
      amount: 8955,
      orderNo: '202604280001',
      productName: '智能温控保温杯',
      createdAt: '2026-04-28 14:30',
      status: '已入账',
      balanceAfter: 20100,
      commission: 895,
    },
    {
      id: 'RD002',
      type: '提现',
      amount: -50000,
      createdAt: '2026-04-27 10:15',
      status: '已完成',
      balanceAfter: 11145,
      withdrawalNo: 'WD20260427001',
    },
    {
      id: 'RD003',
      type: '商品销售',
      amount: 9796,
      orderNo: '202604270015',
      productName: '有机花茶礼盒',
      createdAt: '2026-04-27 16:45',
      status: '已入账',
      balanceAfter: 61145,
      commission: 979,
    },
    {
      id: 'RD004',
      type: '退款',
      amount: -199,
      orderNo: '202604260008',
      productName: '智能手环',
      createdAt: '2026-04-26 11:20',
      status: '已退款',
      balanceAfter: 51349,
    },
    {
      id: 'RD005',
      type: '佣金收入',
      amount: 3200,
      createdAt: '2026-04-25 09:00',
      status: '已入账',
      balanceAfter: 51548,
      source: '下级供应商分润',
    },
  ],

  // 提现申请历史
  withdrawalHistory: [
    {
      id: 'WD001',
      amount: 50000,
      appliedAt: '2026-04-27 10:15',
      status: '已完成',
      completedAt: '2026-04-28 15:30',
      account: '招商银行 ****8888',
      fee: 0,
      actualAmount: 50000,
    },
    {
      id: 'WD002',
      amount: 30000,
      appliedAt: '2026-04-15 14:20',
      status: '已完成',
      completedAt: '2026-04-16 10:00',
      account: '招商银行 ****8888',
      fee: 0,
      actualAmount: 30000,
    },
  ],

  // 提现配置
  withdrawalConfig: {
    minAmount: 100, // 最低提现金额
    maxAmount: 100000, // 单次最高提现金额
    dailyLimit: 200000, // 日提现限额
    fee: 0, // 手续费率
    accounts: [
      { id: 'ACC001', bank: '招商银行', accountNo: '****8888', accountName: '深圳XX科技有限公司' },
      { id: 'ACC002', bank: '工商银行', accountNo: '****6666', accountName: '深圳XX科技有限公司' },
    ],
  },
};
