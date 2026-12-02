总仓/云仓/实体仓业务逻辑指令文档
一、仓库类型定义
// 仓库类型枚举
enum WarehouseType {
  CLOUD = 'cloud',           // 云仓（虚拟中央仓库）
  PHYSICAL = 'physical',     // 实体仓库
  VIRTUAL_ALL = 'all',       // 虚拟视图：全部仓库
  VIRTUAL_PHYSICAL_ALL = 'physical_all'  // 虚拟视图：所有实体仓
}

// 仓库数据结构
interface Warehouse {
  id: string;              // 仓库唯一ID
  name: string;            // 仓库名称
  type: WarehouseType;     // 仓库类型
  location?: string;       // 地理位置（仅实体仓）
  stock: number;           // 当前库存
  capacity?: number;       // 仓库容量（可选）
  status: 'active' | 'inactive' | 'maintenance';  // 仓库状态
}
二、库存计算规则
1. 总仓视图 (effectiveWhId === 'all')
// 显示逻辑
- 包含范围：云仓 + 所有实体仓
- 库存计算：SUM(云仓库存 + 实体仓1库存 + 实体仓2库存 + ...)
- 显示文本："总存 XXX"
- 展开内容：
  ✓ 全渠道总库存汇总卡片（黑色背景 + 荧光绿）
  ✓ 分仓库存明细列表（云仓 + 所有实体仓）
  ✓ 每个仓库可独立展开查看进出货记录

// 业务规则
- 云仓优先显示（排第一位，紫色标识）
- 实体仓按库存量倒序排列
- 仓库卡片显示：库存数 + 进货累计 + 出货累计
- 支持钻取到单个仓库详情
示例代码片段：

// 总仓库存计算
const totalStock = warehouses.reduce((sum, wh) => sum + wh.stock, 0);

// 仓库排序规则
const sortedWarehouses = warehouses.sort((a, b) => {
  if (a.id === 'cloud') return -1;  // 云仓排第一
  if (b.id === 'cloud') return 1;
  return b.stock - a.stock;  // 其他按库存倒序
});
2. 实体仓总览 (effectiveWhId === 'physical_all')
// 显示逻辑
- 包含范围：仅所有实体仓（排除云仓）
- 库存计算：SUM(实体仓1库存 + 实体仓2库存 + ...)
- 显示文本："总存 XXX"
- 展开内容：
  ✓ 实体仓总库存汇总（不含云仓）
  ✓ 分仓库存明细列表（仅实体仓）
  ✗ 云仓不在列表中

// 业务规则
- 过滤掉 warehouse.id === 'cloud'
- 用于查看线下实体仓总体情况
- 通常用于物流配送决策（就近发货）
示例代码片段：

// 实体仓库存计算
const physicalStock = warehouses
  .filter(wh => wh.id !== 'cloud')
  .reduce((sum, wh) => sum + wh.stock, 0);
3. 云仓视图 (effectiveWhId === 'cloud')
// 显示逻辑
- 包含范围：仅云仓
- 库存计算：云仓当前库存
- 显示文本："本仓 XXX"
- 展开内容：
  ✓ 仅显示云仓单个仓库的详细数据
  ✗ 不显示"全渠道总库存"汇总卡片
  ✗ 不显示"分仓库存明细"列表

// 业务规则
- 云仓是虚拟中央仓库，支持一件代发
- 虚拟商品(virtual)和知识付费(knowledge)通常存储在云仓
- 云仓显示"激活码池"而非"防伪码段"
- 云仓卡片样式：紫色渐变 + Package图标
云仓特性：

// 云仓特殊属性
interface CloudWarehouseExtra {
  activationPool?: string;     // 激活码池ID（虚拟商品）
  digitalAssetUrl?: string;    // 数字资产存储URL（知识付费）
  dropshipEnabled: boolean;    // 是否支持一件代发
  autoFulfillment: boolean;    // 是否自动履约
}

// 云仓显示逻辑
if (warehouse.id === 'cloud') {
  if (product.type === 'virtual' || product.type === 'knowledge') {
    display.codeInfo = `激活码池: ${warehouse.activationPool}`;
  } else {
    display.supplyMethod = '一件代发';
  }
}
4. 单个实体仓视图 (effectiveWhId === 'warehouse_001')
// 显示逻辑
- 包含范围：指定的单个实体仓
- 库存计算：该仓库当前库存
- 显示文本："本仓 XXX"
- 展开内容：
  ✓ 仅显示该实体仓的详细数据
  ✗ 不显示"全渠道总库存"汇总卡片
  ✗ 不显示"分仓库存明细"列表

// 业务规则
- 实体仓存储物理商品，需要物流配送
- 显示"防伪码段范围"而非"激活码池"
- 实体仓卡片样式：灰色 + Box图标
- 支持查看该仓库的地理位置和配送范围
实体仓特性：

// 实体仓特殊属性
interface PhysicalWarehouseExtra {
  securityCodeStart: string;   // 防伪码起始
  securityCodeEnd: string;     // 防伪码结束
  location: {                  // 地理位置
    province: string;
    city: string;
    address: string;
    lat: number;
    lng: number;
  };
  shippingRange: number;       // 配送半径（km）
  shippingMethods: string[];   // 支持的配送方式
}

// 实体仓显示逻辑
if (warehouse.type === 'physical') {
  display.codeInfo = `防伪码段: ${warehouse.securityCodeStart} ~ ${warehouse.securityCodeEnd}`;
  display.location = `${warehouse.location.city} ${warehouse.location.address}`;
}
三、库存操作权限矩阵
操作	总仓视图	实体仓总览	云仓	单个实体仓
查看库存	✅ 所有仓库	✅ 仅实体仓	✅ 仅云仓	✅ 单个仓
一键补货	✅ 可选目标仓	✅ 可选目标仓	✅ 补货到云仓	✅ 补货到本仓
直接提货	❌ 需选择仓库	❌ 需选择仓库	✅ 云仓提货	✅ 本仓提货
仓间调拨	✅ 显示调拨记录	✅ 显示调拨记录	✅ 可调出	✅ 可调入/调出
查看进货	✅ 所有进货	✅ 实体仓进货	✅ 云仓进货	✅ 本仓进货
查看出货	✅ 所有出货	✅ 实体仓出货	✅ 云仓出货	✅ 本仓出货
四、商品类型与仓库关联规则
1. 实体商品 (type === 'physical')
// 存储规则
- 可存储于：云仓 + 所有实体仓
- 推荐存储：云仓用于一件代发，实体仓用于本地配送
- 出货方式：物流配送、自提
- 溯源信息：防伪码段（实体仓）、激活码池（云仓代发）

// 补货策略
- 优先补货到就近实体仓（缩短配送时间）
- 滞销品转移到云仓（统一管理，支持全国代发）
- 爆款商品分散到多个实体仓（分担发货压力）
2. 虚拟商品 (type === 'virtual')
// 存储规则
- 仅存储于：云仓
- 库存表现：激活码数量
- 出货方式：自动发卡、在线查看、导出文件
- 溯源信息：激活码池ID、批次号

// 补货策略
- 向供应商采购新的激活码批次
- 补货即时到账（数字商品无物流）
- 按需采购，避免囤积过期卡密
3. 知识付费 (type === 'knowledge')
// 存储规则
- 仅存储于：云仓
- 库存表现：授权名额数量
- 出货方式：授权开通、生成授权码
- 溯源信息：授权码池、课程ID、有效期

// 补货策略
- 向平台采购授权名额包
- 支持分级授权（永久、年卡、月卡）
- 补货后可设置有效期规则
五、库存预警与补货建议
预警规则
// 库存状态判定
enum StockStatus {
  DANGER = 'danger',    // 危险：库存 < 20 或 近30天无出库
  WARNING = 'warning',  // 警告：库存 < 100
  NORMAL = 'normal',    // 正常：库存 >= 100
  ABUNDANT = 'abundant' // 充足：库存 > 500
}

// 预警触发条件
function getStockStatus(product: Product): StockStatus {
  if (product.stock < 20 || product.noShipmentDays >= 30) {
    return StockStatus.DANGER;  // 红色预警
  }
  if (product.stock < 100) {
    return StockStatus.WARNING; // 橙色预警
  }
  if (product.stock > 500) {
    return StockStatus.ABUNDANT;
  }
  return StockStatus.NORMAL;
}
补货建议算法
// 智能补货建议
function calculateReplenishSuggestion(product: Product): number {
  const avgDailySales = product.last30DaysShipments / 30;  // 日均销量
  const turnoverDays = product.stock / avgDailySales;      // 可售天数
  
  // 安全库存 = 30天销量 + 15天缓冲
  const safetyStock = avgDailySales * 45;
  
  // 建议补货量
  if (product.stock < safetyStock) {
    return Math.ceil(safetyStock - product.stock);
  }
  
  return 0;  // 库存充足，无需补货
}
六、进出货流水规则
进货记录 (Purchase)
interface PurchaseRecord {
  id: string;
  productId: string;
  warehouseId: string;        // 目标仓库
  quantity: number;            // 进货数量
  source: 'supplier' | 'transfer' | 'headquarters';  // 来源
  orderNo: string;             // 进货单号
  supplierName?: string;       // 供应商名称
  securityCodes?: string;      // 本批次防伪码段
  arrivalDate: Date;           // 到货日期
  status: 'pending' | 'arrived' | 'shelved';  // 状态
}

// 进货后库存变化
onPurchaseArrived(record: PurchaseRecord) {
  warehouse.stock += record.quantity;
  product.totalPurchases += record.quantity;
  
  // 生成溯源信息
  if (product.type === 'physical') {
    generateSecurityCodes(warehouse, record.quantity);
  }
}
出货记录 (Shipment)
interface ShipmentRecord {
  id: string;
  productId: string;
  warehouseId: string;         // 出货仓库
  quantity: number;             // 出货数量
  destination: 'agent' | 'dropship' | 'retail' | 'transfer';  // 目标
  orderNo: string;              // 出货单号
  customerName?: string;        // 客户名称
  customerLevel?: string;       // 客户等级（金牌代理、银牌代理等）
  shippingMethod: string;       // 配送方式
  shipmentDate: Date;           // 出货日期
  status: 'pending' | 'shipped' | 'delivered' | 'completed';
}

// 出货后库存变化
onShipment(record: ShipmentRecord) {
  warehouse.stock -= record.quantity;
  product.totalShipments += record.quantity;
  
  // 更新周转率
  updateTurnoverRate(product);
  
  // 触发库存预警检查
  checkStockAlert(product);
}
仓间调拨 (Transfer)
interface TransferRecord {
  id: string;
  productId: string;
  fromWarehouseId: string;     // 源仓库
  toWarehouseId: string;       // 目标仓库
  quantity: number;
  reason: string;              // 调拨原因
  transferDate: Date;
  status: 'pending' | 'in_transit' | 'completed';
}

// 调拨操作
onTransfer(record: TransferRecord) {
  fromWarehouse.stock -= record.quantity;  // 源仓库减少
  toWarehouse.stock += record.quantity;    // 目标仓库增加
  
  // 记录流水（进出货记录都要记录）
  createPurchaseRecord(toWarehouse, record.quantity, 'transfer');
  createShipmentRecord(fromWarehouse, record.quantity, 'transfer');
}
七、视图切换业务规则
切换场景
// 1. 从商品列表页切换仓库筛选器
用户点击顶部仓库筛选 → effectiveWhId 改变 → 商品列表重新渲染
- 'all' → 显示所有商品的总库存
- 'physical_all' → 显示所有商品的实体仓总库存
- 'cloud' → 显示所有商品的云仓库存
- 'warehouse_001' → 显示所有商品在该仓库的库存

// 2. 从商品卡片钻取到单个仓库
用户点击"分仓库存明细"中的某个仓库 → 打开该仓库详情浮层
- 显示该仓库的完整进出货流水
- 支持快捷操作：补货到此仓、从此仓提货
- 可继续钻取查看单笔订单详情

// 3. 从单个仓库返回总览
用户点击返回按钮 → 关闭仓库详情浮层 → 回到商品卡片
数据联动规则
// 库存数据实时联动
- 补货操作 → 立即更新对应仓库库存 → 重新计算总库存
- 提货操作 → 立即更新对应仓库库存 → 触发预警检查
- 仓间调拨 → 同时更新两个仓库库存 → 更新流水记录

// 视图数据刷新策略
- 总仓视图：每次进入重新聚合计算
- 单仓视图：可缓存5分钟，避免频繁查询
- 流水记录：分页加载，默认显示最近7天