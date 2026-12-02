# 上架配置中心 - 完整设计规划文档

## 📋 文档信息
- **项目名称**: AI智能配置中心 - 上架配置模块
- **设计风格**: 暗黑霓虹赛博朋克 (黑底荧光黄 #CCFF00)
- **目标平台**: 微信小程序 (竖屏交互)
- **最后更新**: 2026-05-24

---

## 🎯 一、核心业务逻辑

### 1.1 业务流程概述
```
供应商上架商品 → 平台审核通过 → 加入项目市场 → 代理申请项目 → 代理在项目下选品采购
```

### 1.2 三身份权限体系

| 身份 | 上架配置中心权限 | 核心功能 |
|------|-----------------|----------|
| **我是平台** | 审核所有商品、设置平台规则、管理项目市场 | 商品审核台、规则配置器、市场管理 |
| **我是供应商** | 上架商品、配置供货方式、设置代理政策 | 商品录入、供货设置、佣金配置 |
| **我是代理** | 查看可采购商品、选品上架到自己店铺 | 选品中心、采购下单、店铺管理 |

### 1.3 18级晋级体系关联
- **L1-L6**: 初级代理，只能查看基础商品，单品采购限制
- **L7-L12**: 中级代理，可查看进阶商品，批量采购权限
- **L13-L18**: 高级代理，全商品库访问，定制化采购方案

### 1.4 W-Coin财富值系统集成
- **上架保证金**: 供应商上架商品需冻结W-Coin作为保证金
- **审核激励**: 平台审核员每审核一件商品获得W-Coin奖励
- **选品返利**: 代理选品采购后，供应商和平台按比例分配W-Coin佣金

---

## 🏗️ 二、页面架构设计

### 2.1 导航结构

```
上架配置中心 (主页面)
│
├─ Tab 1: 商品管理
│   ├─ 待上架草稿 (Draft)
│   ├─ 审核中 (Pending)
│   ├─ 已上架 (Published)
│   └─ 已下架 (Archived)
│
├─ Tab 2: 供货配置
│   ├─ 批发囤货设置
│   ├─ 一件代发设置
│   └─ CPS推广设置
│
├─ Tab 3: 项目市场
│   ├─ 我的项目列表
│   ├─ 创建新项目
│   └─ 项目数据看板
│
└─ Tab 4: 数据分析
    ├─ 上架数据统计
    ├─ 销售转化漏斗
    └─ W-Coin收益报表
```

### 2.2 页面层级关系

```
L1: 上架配置中心首页 (MiniListingCenter.tsx)
 │
 ├─ L2: 商品录入页 (MiniProductEditor.tsx)
 │   ├─ L3: 产品类型选择器 (ProductTypeSelector.tsx)
 │   ├─ L3: 动态表单渲染器 (DynamicFormRenderer.tsx)
 │   └─ L3: 媒体上传器 (MediaUploader.tsx)
 │
 ├─ L2: 供货方式配置页 (MiniSupplyConfig.tsx)
 │   ├─ L3: 批发价格阶梯编辑器 (WholesalePriceTiers.tsx)
 │   ├─ L3: 代发物流设置 (DropshipLogistics.tsx)
 │   └─ L3: CPS佣金计算器 (CPSCommissionCalc.tsx)
 │
 ├─ L2: 项目市场管理页 (MiniProjectMarket.tsx)
 │   ├─ L3: 项目创建向导 (ProjectWizard.tsx)
 │   └─ L3: 商品关联选择器 (ProductLinkSelector.tsx)
 │
 └─ L2: 审核工作台 (MiniReviewDashboard.tsx) [仅平台身份可见]
     ├─ L3: 商品详情审核卡片 (ReviewCard.tsx)
     └─ L3: 批量审核操作面板 (BatchReviewPanel.tsx)
```

---

## 🎨 三、UI/UX设计规范

### 3.1 赛博朋克视觉系统

#### 配色方案
```css
/* 主色调 */
--cyber-black: #000000;        /* 纯黑背景 */
--cyber-dark: #111111;         /* 次级黑 */
--cyber-yellow: #CCFF00;       /* 荧光黄(主色) */

/* 功能色 */
--cyber-success: #00FF88;      /* 成功/通过 */
--cyber-warning: #FFAA00;      /* 警告/待审核 */
--cyber-danger: #FF0055;       /* 危险/拒绝 */
--cyber-info: #00DDFF;         /* 信息/提示 */

/* 透明度变体 */
--cyber-yellow-10: rgba(204, 255, 0, 0.1);
--cyber-yellow-20: rgba(204, 255, 0, 0.2);
--cyber-yellow-40: rgba(204, 255, 0, 0.4);
--cyber-yellow-80: rgba(204, 255, 0, 0.8);

/* 边框发光 */
--glow-yellow: 0 0 10px rgba(204, 255, 0, 0.5);
--glow-yellow-strong: 0 0 20px rgba(204, 255, 0, 0.8);
```

#### 组件样式规范

**1. 卡片容器 (Card Container)**
```tsx
<div className="bg-black border border-[#CCFF00]/40 rounded-lg p-4 shadow-[0_0_10px_rgba(204,255,0,0.2)]">
  {/* 卡片内容 */}
</div>
```

**2. 主按钮 (Primary Button)**
```tsx
<button className="bg-[#CCFF00] text-black px-6 py-3 rounded-md font-bold shadow-[0_0_15px_rgba(204,255,0,0.5)] hover:shadow-[0_0_25px_rgba(204,255,0,0.8)] transition-all">
  上架商品
</button>
```

**3. 次级按钮 (Secondary Button)**
```tsx
<button className="bg-black border border-[#CCFF00]/60 text-[#CCFF00] px-6 py-3 rounded-md hover:bg-[#CCFF00]/20 transition-all">
  保存草稿
</button>
```

**4. 输入框 (Input Field)**
```tsx
<input 
  className="w-full bg-[#111] border border-[#CCFF00]/40 text-[#CCFF00] px-4 py-3 rounded-md focus:border-[#CCFF00] focus:shadow-[0_0_10px_rgba(204,255,0,0.3)] outline-none transition-all"
  placeholder="请输入商品名称"
/>
```

**5. 状态标签 (Status Badge)**
```tsx
{/* 待审核 */}
<span className="px-3 py-1 bg-[#FFAA00]/20 border border-[#FFAA00]/60 text-[#FFAA00] text-xs rounded-full">
  审核中
</span>

{/* 已通过 */}
<span className="px-3 py-1 bg-[#00FF88]/20 border border-[#00FF88]/60 text-[#00FF88] text-xs rounded-full">
  已上架
</span>

{/* 已拒绝 */}
<span className="px-3 py-1 bg-[#FF0055]/20 border border-[#FF0055]/60 text-[#FF0055] text-xs rounded-full">
  已拒绝
</span>
```

### 3.2 动效设计

**页面切换动画**
```tsx
// 使用 motion/react
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3, ease: "easeOut" }}
>
  {/* 页面内容 */}
</motion.div>
```

**按钮点击反馈**
```tsx
<motion.button
  whileTap={{ scale: 0.95 }}
  whileHover={{ scale: 1.02 }}
  className="..."
>
  提交审核
</motion.button>
```

**发光脉冲动画**
```css
@keyframes cyber-pulse {
  0%, 100% { box-shadow: 0 0 10px rgba(204, 255, 0, 0.3); }
  50% { box-shadow: 0 0 20px rgba(204, 255, 0, 0.6); }
}

.cyber-glow {
  animation: cyber-pulse 2s ease-in-out infinite;
}
```

---

## 🗂️ 四、数据模型定义

### 4.1 七种产品类型及字段配置

#### 类型1: 实物商品 (Physical Goods)
```typescript
interface PhysicalProduct {
  // 基础字段 (所有类型共有)
  id: string;
  productType: 'physical';
  title: string;
  subtitle?: string;
  coverImage: string;
  mediaGallery: string[];
  description: string;
  
  // 实物商品特有字段
  sku: string;                    // 库存单位
  weight: number;                 // 重量(克)
  dimensions: {                   // 尺寸(厘米)
    length: number;
    width: number;
    height: number;
  };
  inventory: number;              // 库存数量
  minOrderQty: number;            // 起订量
  shippingTemplateId: string;     // 运费模板ID
  
  // 供货方式配置
  supplyMethods: {
    wholesale?: {                 // 批发囤货
      enabled: boolean;
      priceTiers: Array<{
        minQty: number;
        price: number;
      }>;
    };
    dropship?: {                  // 一件代发
      enabled: boolean;
      basePrice: number;
      shippingFee: number;
    };
    cps?: {                       // CPS推广
      enabled: boolean;
      commissionRate: number;     // 佣金比例(%)
      cookieDays: number;         // Cookie有效期(天)
    };
  };
  
  // W-Coin相关
  depositAmount: number;          // 保证金(W-Coin)
  status: 'draft' | 'pending' | 'published' | 'rejected' | 'archived';
  createdAt: string;
  updatedAt: string;
}
```

#### 类型2: 虚拟商品 (Digital Goods)
```typescript
interface DigitalProduct {
  // ...基础字段 (同上)
  productType: 'digital';
  
  // 虚拟商品特有字段
  downloadUrl?: string;           // 下载链接
  activationCode?: string;        // 激活码
  validityPeriod?: number;        // 有效期(天)
  deliveryMethod: 'instant' | 'email' | 'api'; // 交付方式
  fileFormat?: string;            // 文件格式 (e.g., PDF, MP4)
  fileSize?: number;              // 文件大小(MB)
  
  // 供货方式 (虚拟商品通常不支持批发囤货)
  supplyMethods: {
    dropship?: { ... };
    cps?: { ... };
  };
}
```

#### 类型3: 服务商品 (Service)
```typescript
interface ServiceProduct {
  // ...基础字段
  productType: 'service';
  
  // 服务商品特有字段
  serviceType: 'consultation' | 'installation' | 'training' | 'maintenance';
  duration: number;               // 服务时长(小时)
  serviceArea: string[];          // 服务区域
  bookingRequired: boolean;       // 是否需要预约
  cancellationPolicy: string;     // 取消政策
  
  // 服务人员配置
  providers: Array<{
    providerId: string;
    name: string;
    rating: number;
  }>;
}
```

#### 类型4: 组合套餐 (Bundle)
```typescript
interface BundleProduct {
  // ...基础字段
  productType: 'bundle';
  
  // 套餐特有字段
  bundleItems: Array<{
    productId: string;
    quantity: number;
    discountRate?: number;        // 单品折扣
  }>;
  bundleDiscount: number;         // 整体套餐折扣(%)
  canSplitShip: boolean;          // 是否可分批发货
}
```

#### 类型5: 定制商品 (Customizable)
```typescript
interface CustomizableProduct {
  // ...基础字段
  productType: 'customizable';
  
  // 定制商品特有字段
  customizationOptions: Array<{
    optionName: string;           // e.g., "颜色", "尺寸", "刻字"
    optionType: 'select' | 'input' | 'upload';
    choices?: string[];           // 选项列表
    priceAdjustment?: number;     // 价格调整
    required: boolean;
  }>;
  productionTime: number;         // 生产周期(天)
  mockupGenerator?: string;       // 效果预览生成器URL
}
```

#### 类型6: 预售商品 (Pre-order)
```typescript
interface PreOrderProduct {
  // ...基础字段
  productType: 'preorder';
  
  // 预售商品特有字段
  preOrderPrice: number;          // 预售价
  regularPrice: number;           // 正式价
  preOrderStartDate: string;
  preOrderEndDate: string;
  estimatedShipDate: string;      // 预计发货日期
  depositAmount: number;          // 定金(若分批付款)
  remainingPaymentDue: string;    // 尾款截止日期
}
```

#### 类型7: 订阅商品 (Subscription)
```typescript
interface SubscriptionProduct {
  // ...基础字段
  productType: 'subscription';
  
  // 订阅商品特有字段
  subscriptionPlans: Array<{
    planId: string;
    name: string;                 // e.g., "月度会员", "年度会员"
    billingCycle: 'daily' | 'weekly' | 'monthly' | 'yearly';
    price: number;
    trialPeriod?: number;         // 试用期(天)
  }>;
  autoRenewal: boolean;           // 自动续订
  cancellationAllowed: boolean;
  minSubscriptionPeriod?: number; // 最短订阅期(月)
}
```

### 4.2 供货方式详细配置

#### 批发囤货 (Wholesale)
```typescript
interface WholesaleConfig {
  enabled: boolean;
  priceTiers: Array<{
    minQty: number;               // 最小数量
    maxQty?: number;              // 最大数量(可选)
    price: number;                // 单价
    discountRate: number;         // 折扣率(%)
  }>;
  moq: number;                    // Minimum Order Quantity
  leadTime: number;               // 备货周期(天)
  paymentTerms: 'prepay' | 'net30' | 'net60'; // 付款条款
  
  // 代理分润配置
  agentCommission: {
    L1_L6: number;                // 初级代理佣金比例(%)
    L7_L12: number;               // 中级代理
    L13_L18: number;              // 高级代理
  };
}
```

#### 一件代发 (Dropshipping)
```typescript
interface DropshipConfig {
  enabled: boolean;
  basePrice: number;              // 成本价
  suggestedRetailPrice: number;   // 建议零售价
  shippingFee: number;            // 配送费
  shippingTime: {                 // 发货时效
    min: number;                  // 最快(天)
    max: number;                  // 最慢(天)
  };
  
  // 自动化配置
  autoFulfillment: boolean;       // 自动履单
  inventorySync: boolean;         // 库存实时同步
  trackingSync: boolean;          // 物流单号同步
  
  // 代理分润
  agentCommission: {
    fixedAmount?: number;         // 固定佣金(元)
    percentage?: number;          // 百分比佣金(%)
  };
}
```

#### CPS推广 (Commission Per Sale)
```typescript
interface CPSConfig {
  enabled: boolean;
  commissionRate: number;         // 佣金比例(%)
  cookieDays: number;             // Cookie有效期(天)
  
  // 阶梯佣金
  tieredCommission?: Array<{
    minSales: number;             // 最低销售额
    rate: number;                 // 佣金比例(%)
  }>;
  
  // 推广素材
  promotionMaterials: {
    banners: string[];            // 推广Banner图
    landingPageUrl?: string;      // 落地页
    shareText?: string;           // 分享文案
  };
  
  // 结算规则
  settlementCycle: 'daily' | 'weekly' | 'monthly';
  minSettlementAmount: number;    // 最低提现额度(W-Coin)
}
```

### 4.3 项目市场数据模型

```typescript
interface ProjectMarket {
  id: string;
  projectName: string;            // 项目名称
  projectType: 'vertical' | 'regional' | 'seasonal'; // 项目类型
  coverImage: string;
  description: string;
  
  // 商品关联
  productIds: string[];           // 关联的商品ID列表
  productCategories: string[];    // 商品分类
  
  // 项目规则
  rules: {
    minAgentLevel: number;        // 最低代理等级(1-18)
    depositRequired: number;      // 申请项目保证金(W-Coin)
    exclusivity: boolean;         // 是否独家项目
    maxAgents?: number;           // 最大代理数
  };
  
  // 数据统计
  stats: {
    totalProducts: number;
    activeAgents: number;
    totalSales: number;
    totalRevenue: number;
  };
  
  status: 'draft' | 'active' | 'paused' | 'closed';
  createdBy: string;              // 创建者ID(供应商或平台)
  createdAt: string;
  updatedAt: string;
}
```

---

## 🔄 五、交互流程设计

### 5.1 供应商上架商品流程

```mermaid
graph TD
    A[进入上架配置中心] --> B{选择商品类型}
    B --> C1[实物商品]
    B --> C2[虚拟商品]
    B --> C3[服务商品]
    B --> C4[组合套餐]
    B --> C5[定制商品]
    B --> C6[预售商品]
    B --> C7[订阅商品]
    
    C1 --> D[填写商品信息]
    C2 --> D
    C3 --> D
    C4 --> D
    C5 --> D
    C6 --> D
    C7 --> D
    
    D --> E[上传商品图片/视频]
    E --> F[配置供货方式]
    F --> G{选择供货模式}
    
    G --> H1[批发囤货设置]
    G --> H2[一件代发设置]
    G --> H3[CPS推广设置]
    
    H1 --> I[设置代理佣金]
    H2 --> I
    H3 --> I
    
    I --> J{选择操作}
    J --> K1[保存草稿]
    J --> K2[提交审核]
    
    K1 --> L[草稿箱]
    K2 --> M[冻结W-Coin保证金]
    M --> N[进入平台审核队列]
    
    N --> O{平台审核}
    O --> |通过| P[商品上架到项目市场]
    O --> |拒绝| Q[返回修改]
    O --> |待补充| R[补充材料]
    
    Q --> D
    R --> D
    
    P --> S[加入项目市场]
    S --> T[代理可见并采购]
```

### 5.2 平台审核商品流程

```mermaid
sequenceDiagram
    participant S as 供应商
    participant P as 平台审核员
    participant SYS as 系统
    participant A as 代理
    
    S->>SYS: 提交商品审核
    SYS->>SYS: 冻结保证金(W-Coin)
    SYS->>P: 推送审核任务
    
    P->>SYS: 进入审核工作台
    SYS->>P: 展示商品详情
    
    alt 审核通过
        P->>SYS: 点击"通过"
        SYS->>S: 发送通过通知
        SYS->>P: 奖励审核W-Coin
        SYS->>SYS: 商品状态→已上架
        SYS->>A: 商品出现在项目市场
    else 审核拒绝
        P->>SYS: 点击"拒绝"+填写原因
        SYS->>S: 发送拒绝通知+原因
        SYS->>SYS: 退还保证金
        SYS->>S: 商品状态→已拒绝
    else 要求补充
        P->>SYS: 点击"待补充"+列出要求
        SYS->>S: 发送补充材料通知
        S->>SYS: 提交补充材料
        SYS->>P: 重新进入审核队列
    end
```

### 5.3 代理选品采购流程

```mermaid
graph TD
    A[代理进入项目市场] --> B[浏览可申请项目]
    B --> C{检查代理等级}
    C --> |等级不足| D[显示等级限制提示]
    C --> |等级满足| E[申请项目]
    
    E --> F[支付项目保证金]
    F --> G[进入项目商品库]
    
    G --> H[浏览项目内商品]
    H --> I{选择供货方式}
    
    I --> J1[批发囤货]
    I --> J2[一件代发]
    I --> J3[CPS推广]
    
    J1 --> K1[查看批发价格阶梯]
    K1 --> L1[选择采购数量]
    L1 --> M1[支付批发款项]
    M1 --> N1[等待供应商发货]
    N1 --> O1[收货入库到代理仓]
    
    J2 --> K2[查看代发价格]
    K2 --> L2[添加到代理店铺]
    L2 --> M2[客户下单时自动通知供应商]
    M2 --> N2[供应商代发给客户]
    N2 --> O2[代理获得差价佣金]
    
    J3 --> K3[获取推广链接]
    K3 --> L3[分享推广素材]
    L3 --> M3[客户通过链接购买]
    M3 --> N3[系统记录归属]
    N3 --> O3[代理获得CPS佣金]
    
    O1 --> P[W-Coin佣金结算]
    O2 --> P
    O3 --> P
    
    P --> Q[代理财富值增长]
    Q --> R[晋级体系判定]
```

---

## 🔐 六、权限控制方案

### 6.1 功能权限矩阵

| 功能模块 | 平台 | 供应商 | 代理 (L1-L6) | 代理 (L7-L12) | 代理 (L13-L18) |
|---------|------|--------|-------------|--------------|---------------|
| **商品管理** |
| 上架新商品 | ✓ | ✓ | ✗ | ✗ | ✗ |
| 编辑商品信息 | ✓ | ✓(仅自己的) | ✗ | ✗ | ✗ |
| 删除商品 | ✓ | ✓(仅未审核的) | ✗ | ✗ | ✗ |
| 查看所有商品 | ✓ | ✓(仅自己的) | ✗ | ✗ | ✗ |
| **审核功能** |
| 审核商品 | ✓ | ✗ | ✗ | ✗ | ✗ |
| 设置审核规则 | ✓ | ✗ | ✗ | ✗ | ✗ |
| 批量审核 | ✓ | ✗ | ✗ | ✗ | ✗ |
| **供货配置** |
| 设置批发价格 | ✓ | ✓ | ✗ | ✗ | ✗ |
| 设置代发规则 | ✓ | ✓ | ✗ | ✗ | ✗ |
| 设置CPS佣金 | ✓ | ✓ | ✗ | ✗ | ✗ |
| **项目市场** |
| 创建项目 | ✓ | ✓ | ✗ | ✗ | ✗ |
| 申请项目 | ✗ | ✗ | ✓(基础项目) | ✓(进阶项目) | ✓(全部项目) |
| 项目数据看板 | ✓ | ✓(仅自己的) | ✓(已申请的) | ✓ | ✓ |
| **选品采购** |
| 批发囤货 | ✗ | ✗ | ✓(限额) | ✓(标准) | ✓(无限) |
| 一件代发 | ✗ | ✗ | ✓ | ✓ | ✓ |
| CPS推广 | ✗ | ✗ | ✓ | ✓ | ✓ |
| **数据分析** |
| 查看平台总数据 | ✓ | ✗ | ✗ | ✗ | ✗ |
| 查看供应商数据 | ✓ | ✓(仅自己的) | ✗ | ✗ | ✗ |
| 查看代理采购数据 | ✓ | ✓(自己商品的) | ✓(仅自己的) | ✓ | ✓ |

### 6.2 数据权限控制

**行级别安全策略 (Row Level Security - RLS)**

```sql
-- 供应商只能查看和编辑自己上架的商品
CREATE POLICY supplier_own_products ON products
  FOR ALL
  USING (auth.uid() = supplier_id);

-- 代理只能查看已审核通过的商品
CREATE POLICY agent_view_approved ON products
  FOR SELECT
  USING (status = 'published' AND agent_level_required <= auth.user_metadata.agent_level);

-- 平台管理员可以查看所有商品
CREATE POLICY platform_view_all ON products
  FOR SELECT
  USING (auth.user_metadata.role = 'platform');
```

### 6.3 操作日志记录

所有敏感操作需记录审计日志:

```typescript
interface AuditLog {
  id: string;
  userId: string;
  userRole: 'platform' | 'supplier' | 'agent';
  action: 'create' | 'update' | 'delete' | 'approve' | 'reject';
  resourceType: 'product' | 'project' | 'supply_config';
  resourceId: string;
  changes?: {
    before: any;
    after: any;
  };
  ipAddress: string;
  timestamp: string;
}
```

---

## 📱 七、小程序页面实现方案

### 7.1 核心组件列表

#### 组件1: 商品类型选择器
```tsx
// src/app/components/mini/ProductTypeSelector.tsx
import { motion } from 'motion/react';

interface ProductType {
  id: string;
  name: string;
  icon: string;
  description: string;
}

const productTypes: ProductType[] = [
  { id: 'physical', name: '实物商品', icon: '📦', description: '有形商品,需要物流配送' },
  { id: 'digital', name: '虚拟商品', icon: '💾', description: '数字产品,在线交付' },
  { id: 'service', name: '服务商品', icon: '🔧', description: '提供专业服务' },
  { id: 'bundle', name: '组合套餐', icon: '🎁', description: '多商品打包销售' },
  { id: 'customizable', name: '定制商品', icon: '🎨', description: '支持个性化定制' },
  { id: 'preorder', name: '预售商品', icon: '⏰', description: '提前预订优惠' },
  { id: 'subscription', name: '订阅商品', icon: '🔄', description: '周期性订阅服务' },
];

export function ProductTypeSelector({ onSelect }: { onSelect: (type: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 p-4">
      {productTypes.map((type, index) => (
        <motion.button
          key={type.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(type.id)}
          className="bg-black border border-[#CCFF00]/40 rounded-lg p-4 hover:border-[#CCFF00] hover:shadow-[0_0_15px_rgba(204,255,0,0.4)] transition-all group"
        >
          <div className="text-3xl mb-2">{type.icon}</div>
          <div className="text-[#CCFF00] font-bold text-sm mb-1">{type.name}</div>
          <div className="text-[#CCFF00]/60 text-xs">{type.description}</div>
        </motion.button>
      ))}
    </div>
  );
}
```

#### 组件2: 动态表单渲染器
```tsx
// src/app/components/mini/DynamicFormRenderer.tsx
import { useState } from 'react';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'textarea' | 'select' | 'image' | 'switch';
  required: boolean;
  placeholder?: string;
  options?: Array<{ label: string; value: string }>;
}

// 根据产品类型动态生成表单字段
const getFieldsByProductType = (productType: string): FormField[] => {
  const baseFields: FormField[] = [
    { name: 'title', label: '商品名称', type: 'text', required: true, placeholder: '请输入商品名称' },
    { name: 'coverImage', label: '封面图', type: 'image', required: true },
    { name: 'description', label: '商品描述', type: 'textarea', required: true, placeholder: '详细描述商品特点' },
  ];

  const typeSpecificFields: Record<string, FormField[]> = {
    physical: [
      { name: 'sku', label: 'SKU编码', type: 'text', required: true },
      { name: 'weight', label: '重量(克)', type: 'number', required: true },
      { name: 'inventory', label: '库存数量', type: 'number', required: true },
    ],
    digital: [
      { name: 'downloadUrl', label: '下载链接', type: 'text', required: false },
      { name: 'validityPeriod', label: '有效期(天)', type: 'number', required: false },
      { name: 'deliveryMethod', label: '交付方式', type: 'select', required: true, options: [
        { label: '即时交付', value: 'instant' },
        { label: '邮箱发送', value: 'email' },
        { label: 'API对接', value: 'api' },
      ]},
    ],
    service: [
      { name: 'duration', label: '服务时长(小时)', type: 'number', required: true },
      { name: 'serviceArea', label: '服务区域', type: 'text', required: true },
      { name: 'bookingRequired', label: '需要预约', type: 'switch', required: false },
    ],
    // ... 其他类型字段配置
  };

  return [...baseFields, ...(typeSpecificFields[productType] || [])];
};

export function DynamicFormRenderer({ productType }: { productType: string }) {
  const fields = getFieldsByProductType(productType);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const renderField = (field: FormField) => {
    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            className="w-full bg-[#111] border border-[#CCFF00]/40 text-[#CCFF00] px-4 py-3 rounded-md focus:border-[#CCFF00] focus:shadow-[0_0_10px_rgba(204,255,0,0.3)] outline-none"
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
          />
        );
      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            rows={4}
            className="w-full bg-[#111] border border-[#CCFF00]/40 text-[#CCFF00] px-4 py-3 rounded-md focus:border-[#CCFF00] focus:shadow-[0_0_10px_rgba(204,255,0,0.3)] outline-none resize-none"
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
          />
        );
      case 'select':
        return (
          <select
            className="w-full bg-[#111] border border-[#CCFF00]/40 text-[#CCFF00] px-4 py-3 rounded-md focus:border-[#CCFF00] outline-none"
            onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
          >
            <option value="">请选择</option>
            {field.options?.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        );
      case 'switch':
        return (
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only peer"
                onChange={(e) => setFormData({ ...formData, [field.name]: e.target.checked })}
              />
              <div className="w-11 h-6 bg-[#111] border border-[#CCFF00]/40 rounded-full peer-checked:bg-[#CCFF00]/20 peer-checked:border-[#CCFF00] transition-all"></div>
              <div className="absolute left-1 top-1 w-4 h-4 bg-[#CCFF00]/60 rounded-full peer-checked:translate-x-5 peer-checked:bg-[#CCFF00] transition-all"></div>
            </div>
            <span className="text-[#CCFF00]/80 text-sm">启用</span>
          </label>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 p-4">
      {fields.map(field => (
        <div key={field.name} className="space-y-2">
          <label className="text-[#CCFF00] text-sm font-medium flex items-center gap-1">
            {field.label}
            {field.required && <span className="text-[#FF0055]">*</span>}
          </label>
          {renderField(field)}
        </div>
      ))}
    </div>
  );
}
```

#### 组件3: 供货方式配置面板
```tsx
// src/app/components/mini/SupplyMethodConfig.tsx
import { useState } from 'react';

type SupplyMethod = 'wholesale' | 'dropship' | 'cps';

export function SupplyMethodConfig() {
  const [enabledMethods, setEnabledMethods] = useState<SupplyMethod[]>([]);

  const toggleMethod = (method: SupplyMethod) => {
    setEnabledMethods(prev =>
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  return (
    <div className="space-y-4 p-4">
      {/* 供货方式选择 */}
      <div className="space-y-3">
        <h3 className="text-[#CCFF00] font-bold">选择供货方式</h3>
        
        {/* 批发囤货 */}
        <button
          onClick={() => toggleMethod('wholesale')}
          className={`w-full p-4 rounded-lg border transition-all ${
            enabledMethods.includes('wholesale')
              ? 'bg-[#CCFF00]/10 border-[#CCFF00] shadow-[0_0_10px_rgba(204,255,0,0.3)]'
              : 'bg-black border-[#CCFF00]/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <div className="text-[#CCFF00] font-bold">📦 批发囤货</div>
              <div className="text-[#CCFF00]/60 text-xs mt-1">代理批量采购,自行库存管理</div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              enabledMethods.includes('wholesale') ? 'border-[#CCFF00] bg-[#CCFF00]' : 'border-[#CCFF00]/40'
            }`}>
              {enabledMethods.includes('wholesale') && (
                <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
        </button>

        {/* 一件代发 */}
        <button
          onClick={() => toggleMethod('dropship')}
          className={`w-full p-4 rounded-lg border transition-all ${
            enabledMethods.includes('dropship')
              ? 'bg-[#CCFF00]/10 border-[#CCFF00] shadow-[0_0_10px_rgba(204,255,0,0.3)]'
              : 'bg-black border-[#CCFF00]/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <div className="text-[#CCFF00] font-bold">🚚 一件代发</div>
              <div className="text-[#CCFF00]/60 text-xs mt-1">零库存,订单自动转发供应商</div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              enabledMethods.includes('dropship') ? 'border-[#CCFF00] bg-[#CCFF00]' : 'border-[#CCFF00]/40'
            }`}>
              {enabledMethods.includes('dropship') && (
                <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
        </button>

        {/* CPS推广 */}
        <button
          onClick={() => toggleMethod('cps')}
          className={`w-full p-4 rounded-lg border transition-all ${
            enabledMethods.includes('cps')
              ? 'bg-[#CCFF00]/10 border-[#CCFF00] shadow-[0_0_10px_rgba(204,255,0,0.3)]'
              : 'bg-black border-[#CCFF00]/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <div className="text-[#CCFF00] font-bold">💰 CPS推广</div>
              <div className="text-[#CCFF00]/60 text-xs mt-1">分享赚佣金,按成交计费</div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              enabledMethods.includes('cps') ? 'border-[#CCFF00] bg-[#CCFF00]' : 'border-[#CCFF00]/40'
            }`}>
              {enabledMethods.includes('cps') && (
                <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
        </button>
      </div>

      {/* 批发囤货详细配置 */}
      {enabledMethods.includes('wholesale') && (
        <div className="mt-6 p-4 bg-[#111] border border-[#CCFF00]/40 rounded-lg space-y-4">
          <h4 className="text-[#CCFF00] font-bold">批发价格阶梯</h4>
          {/* 价格阶梯编辑器 */}
          <WholesalePriceTiers />
        </div>
      )}

      {/* 一件代发详细配置 */}
      {enabledMethods.includes('dropship') && (
        <div className="mt-6 p-4 bg-[#111] border border-[#CCFF00]/40 rounded-lg space-y-4">
          <h4 className="text-[#CCFF00] font-bold">代发配置</h4>
          {/* 代发配置表单 */}
          <DropshipConfig />
        </div>
      )}

      {/* CPS推广详细配置 */}
      {enabledMethods.includes('cps') && (
        <div className="mt-6 p-4 bg-[#111] border border-[#CCFF00]/40 rounded-lg space-y-4">
          <h4 className="text-[#CCFF00] font-bold">CPS佣金设置</h4>
          {/* CPS配置表单 */}
          <CPSConfig />
        </div>
      )}
    </div>
  );
}

// 子组件示例 - 批发价格阶梯编辑器
function WholesalePriceTiers() {
  const [tiers, setTiers] = useState([
    { minQty: 1, maxQty: 9, price: 100, discountRate: 0 },
    { minQty: 10, maxQty: 49, price: 90, discountRate: 10 },
    { minQty: 50, maxQty: null, price: 80, discountRate: 20 },
  ]);

  return (
    <div className="space-y-3">
      {tiers.map((tier, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <input
            type="number"
            value={tier.minQty}
            className="w-20 bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-2 py-1 rounded"
            placeholder="最小"
          />
          <span className="text-[#CCFF00]/60">-</span>
          <input
            type="number"
            value={tier.maxQty || ''}
            className="w-20 bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-2 py-1 rounded"
            placeholder="不限"
          />
          <span className="text-[#CCFF00]/60">件</span>
          <input
            type="number"
            value={tier.price}
            className="w-24 bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-2 py-1 rounded"
            placeholder="单价"
          />
          <span className="text-[#CCFF00]/60">元</span>
          <div className="text-[#00FF88] text-xs">-{tier.discountRate}%</div>
        </div>
      ))}
      <button className="text-[#CCFF00] text-sm border border-[#CCFF00]/40 px-3 py-1 rounded hover:bg-[#CCFF00]/10">
        + 添加阶梯
      </button>
    </div>
  );
}

function DropshipConfig() {
  return (
    <div className="space-y-3">
      <div>
        <label className="text-[#CCFF00]/80 text-xs">成本价</label>
        <input type="number" className="w-full bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-3 py-2 rounded mt-1" placeholder="0.00" />
      </div>
      <div>
        <label className="text-[#CCFF00]/80 text-xs">配送费</label>
        <input type="number" className="w-full bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-3 py-2 rounded mt-1" placeholder="0.00" />
      </div>
      <div>
        <label className="text-[#CCFF00]/80 text-xs">发货时效(天)</label>
        <div className="flex gap-2 mt-1">
          <input type="number" className="flex-1 bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-3 py-2 rounded" placeholder="最快" />
          <input type="number" className="flex-1 bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-3 py-2 rounded" placeholder="最慢" />
        </div>
      </div>
    </div>
  );
}

function CPSConfig() {
  return (
    <div className="space-y-3">
      <div>
        <label className="text-[#CCFF00]/80 text-xs">佣金比例 (%)</label>
        <input type="number" className="w-full bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-3 py-2 rounded mt-1" placeholder="0-100" />
      </div>
      <div>
        <label className="text-[#CCFF00]/80 text-xs">Cookie有效期 (天)</label>
        <input type="number" className="w-full bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-3 py-2 rounded mt-1" placeholder="7" />
      </div>
      <div>
        <label className="text-[#CCFF00]/80 text-xs">结算周期</label>
        <select className="w-full bg-black border border-[#CCFF00]/40 text-[#CCFF00] px-3 py-2 rounded mt-1">
          <option>每日结算</option>
          <option>每周结算</option>
          <option>每月结算</option>
        </select>
      </div>
    </div>
  );
}
```

### 7.2 主页面实现

```tsx
// src/app/components/mini/MiniListingCenter.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductTypeSelector } from './ProductTypeSelector';
import { DynamicFormRenderer } from './DynamicFormRenderer';
import { SupplyMethodConfig } from './SupplyMethodConfig';

type Tab = 'products' | 'supply' | 'projects' | 'analytics';
type Step = 'select-type' | 'edit-info' | 'config-supply' | 'preview';

export function MiniListingCenter({ role }: { role: string }) {
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [currentStep, setCurrentStep] = useState<Step>('select-type');
  const [selectedProductType, setSelectedProductType] = useState<string | null>(null);

  const tabs = [
    { id: 'products' as Tab, label: '商品管理', icon: '📦' },
    { id: 'supply' as Tab, label: '供货配置', icon: '⚙️' },
    { id: 'projects' as Tab, label: '项目市场', icon: '🎯' },
    { id: 'analytics' as Tab, label: '数据分析', icon: '📊' },
  ];

  const renderContent = () => {
    if (activeTab === 'products') {
      switch (currentStep) {
        case 'select-type':
          return <ProductTypeSelector onSelect={(type) => {
            setSelectedProductType(type);
            setCurrentStep('edit-info');
          }} />;
        case 'edit-info':
          return <DynamicFormRenderer productType={selectedProductType!} />;
        case 'config-supply':
          return <SupplyMethodConfig />;
        default:
          return null;
      }
    }
    // 其他Tab内容...
    return <div className="p-4 text-[#CCFF00]">开发中...</div>;
  };

  return (
    <div className="min-h-screen bg-black pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/95 backdrop-blur-xl border-b border-[#CCFF00]/40 px-4 py-3">
        <h1 className="text-[#CCFF00] font-bold text-lg flex items-center gap-2">
          <span className="text-2xl">🚀</span>
          上架配置中心
        </h1>
      </div>

      {/* Tab Bar */}
      <div className="sticky top-[52px] z-10 bg-black/90 backdrop-blur-md border-b border-[#CCFF00]/20 px-2 py-2 flex gap-1 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 min-w-[80px] px-3 py-2 rounded-md text-xs font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-[#CCFF00] text-black shadow-[0_0_10px_rgba(204,255,0,0.5)]'
                : 'bg-black/50 text-[#CCFF00]/60 border border-[#CCFF00]/20'
            }`}
          >
            <div>{tab.icon}</div>
            <div className="mt-1">{tab.label}</div>
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Action Bar */}
      {activeTab === 'products' && (
        <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-[#CCFF00]/40 p-4 flex gap-3">
          <button className="flex-1 bg-black border border-[#CCFF00]/60 text-[#CCFF00] py-3 rounded-md font-bold">
            保存草稿
          </button>
          <button className="flex-1 bg-[#CCFF00] text-black py-3 rounded-md font-bold shadow-[0_0_15px_rgba(204,255,0,0.5)]">
            提交审核
          </button>
        </div>
      )}
    </div>
  );
}
```

---

## 🚀 八、开发实施计划

### 8.1 第一阶段: 基础框架搭建 (Week 1)
- [ ] 创建上架配置中心主页面 (`MiniListingCenter.tsx`)
- [ ] 实现Tab导航系统
- [ ] 搭建数据模型和TypeScript接口定义
- [ ] 配置状态管理 (使用React Context或Zustand)

### 8.2 第二阶段: 商品管理模块 (Week 2-3)
- [ ] 实现产品类型选择器
- [ ] 开发动态表单渲染引擎
- [ ] 创建7种产品类型的字段配置
- [ ] 实现媒体上传组件(图片/视频)
- [ ] 开发商品列表和状态筛选

### 8.3 第三阶段: 供货配置模块 (Week 4)
- [ ] 实现供货方式选择面板
- [ ] 开发批发价格阶梯编辑器
- [ ] 创建一件代发配置表单
- [ ] 实现CPS佣金计算器
- [ ] 开发代理佣金分级设置

### 8.4 第四阶段: 项目市场模块 (Week 5)
- [ ] 创建项目列表页面
- [ ] 实现项目创建向导
- [ ] 开发商品关联选择器
- [ ] 实现项目数据看板
- [ ] 集成W-Coin保证金系统

### 8.5 第五阶段: 审核工作台 (Week 6)
- [ ] 开发平台审核界面
- [ ] 实现商品详情审核卡片
- [ ] 创建批量审核操作面板
- [ ] 开发审核日志记录
- [ ] 实现审核通知推送

### 8.6 第六阶段: 数据分析模块 (Week 7)
- [ ] 实现上架数据统计图表
- [ ] 开发销售转化漏斗
- [ ] 创建W-Coin收益报表
- [ ] 集成数据导出功能

### 8.7 第七阶段: 测试与优化 (Week 8)
- [ ] 三身份权限测试
- [ ] 18级晋级体系联调测试
- [ ] 性能优化(图片懒加载、虚拟滚动)
- [ ] 用户体验优化
- [ ] Bug修复和代码重构

---

## 📊 九、数据流设计

### 9.1 状态管理架构

```typescript
// src/stores/listingStore.ts
import { create } from 'zustand';

interface ListingState {
  // 当前编辑的商品
  currentProduct: Partial<Product> | null;
  
  // 商品列表
  products: Product[];
  productStatus: 'draft' | 'pending' | 'published' | 'rejected' | 'archived';
  
  // 供货配置
  supplyConfig: SupplyConfig | null;
  
  // 项目市场
  projects: Project[];
  
  // Actions
  setCurrentProduct: (product: Partial<Product>) => void;
  updateProductField: (field: string, value: any) => void;
  submitForReview: () => Promise<void>;
  saveDraft: () => Promise<void>;
}

export const useListingStore = create<ListingState>((set, get) => ({
  currentProduct: null,
  products: [],
  productStatus: 'draft',
  supplyConfig: null,
  projects: [],
  
  setCurrentProduct: (product) => set({ currentProduct: product }),
  
  updateProductField: (field, value) => set(state => ({
    currentProduct: { ...state.currentProduct, [field]: value }
  })),
  
  submitForReview: async () => {
    const { currentProduct } = get();
    // 1. 验证表单数据
    // 2. 冻结W-Coin保证金
    // 3. 调用API提交审核
    // 4. 更新状态为'pending'
  },
  
  saveDraft: async () => {
    const { currentProduct } = get();
    // 调用API保存草稿
  },
}));
```

### 9.2 API接口设计

```typescript
// src/api/listing.ts

// 提交商品审核
export async function submitProductForReview(product: Partial<Product>): Promise<{ success: boolean; message: string }> {
  // POST /api/products/submit
  // 需要冻结保证金
}

// 保存草稿
export async function saveProductDraft(product: Partial<Product>): Promise<{ success: boolean; productId: string }> {
  // POST /api/products/draft
}

// 获取商品列表
export async function getProductList(status?: string): Promise<Product[]> {
  // GET /api/products?status={status}
}

// 更新供货配置
export async function updateSupplyConfig(productId: string, config: SupplyConfig): Promise<{ success: boolean }> {
  // PUT /api/products/{productId}/supply-config
}

// 创建项目
export async function createProject(project: Partial<Project>): Promise<{ success: boolean; projectId: string }> {
  // POST /api/projects
}

// 平台审核商品
export async function reviewProduct(productId: string, action: 'approve' | 'reject', reason?: string): Promise<{ success: boolean }> {
  // POST /api/admin/review/{productId}
}
```

---

## 🎯 十、关键技术要点

### 10.1 性能优化策略

**1. 图片懒加载**
```tsx
import { useState, useEffect, useRef } from 'react';

function LazyImage({ src, alt }: { src: string; alt: string }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLoaded(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <img
      ref={imgRef}
      src={isLoaded ? src : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E'}
      alt={alt}
      className="transition-opacity duration-300"
      style={{ opacity: isLoaded ? 1 : 0.3 }}
    />
  );
}
```

**2. 虚拟滚动(长列表优化)**
```tsx
import { FixedSizeList } from 'react-window';

function ProductList({ products }: { products: Product[] }) {
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      <ProductCard product={products[index]} />
    </div>
  );

  return (
    <FixedSizeList
      height={600}
      itemCount={products.length}
      itemSize={120}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}
```

### 10.2 表单验证方案

使用 `react-hook-form` + `zod` 进行类型安全的表单验证:

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const productSchema = z.object({
  title: z.string().min(5, '商品名称至少5个字符').max(100),
  coverImage: z.string().url('请上传有效的图片'),
  description: z.string().min(20, '商品描述至少20个字符'),
  sku: z.string().optional(),
  inventory: z.number().min(0, '库存不能为负数'),
});

function ProductForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = (data: any) => {
    console.log('提交数据:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} />
      {errors.title && <span className="text-[#FF0055]">{errors.title.message}</span>}
      {/* 其他字段... */}
    </form>
  );
}
```

### 10.3 文件上传处理

```typescript
async function uploadProductImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  
  // 上传到对象存储(如阿里云OSS、腾讯云COS)
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });
  
  const { url } = await response.json();
  return url;
}

// 图片压缩(前端处理)
function compressImage(file: File, maxWidth: number = 1200): Promise<Blob> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ratio = Math.min(maxWidth / img.width, 1);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;
        
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob((blob) => resolve(blob!), 'image/jpeg', 0.8);
      };
      img.src = e.target!.result as string;
    };
    reader.readAsDataURL(file);
  });
}
```

---

## 📝 十一、总结与展望

### 11.1 核心亮点

1. **业务深度整合**: 完整打通供应商上架→平台审核→代理采购全链路
2. **三身份无缝切换**: 同一系统支持平台、供应商、代理三种角色
3. **赛博朋克视觉**: 黑底荧光黄配色,打造沉浸式科幻体验
4. **动态表单系统**: 7种产品类型自动渲染不同字段,灵活可扩展
5. **W-Coin经济闭环**: 保证金、佣金、奖励全部基于W-Coin流转

### 11.2 扩展方向

- **AI智能定价**: 基于市场数据自动推荐批发价格阶梯
- **智能审核**: 使用AI预审核商品图片和描述,提高审核效率
- **数据大屏**: 为平台管理员提供实时数据监控大屏
- **多语言支持**: 国际化配置,支持跨境电商场景
- **区块链溯源**: 商品上架和交易记录上链,防篡改

### 11.3 技术债务

- 需要建立完善的单元测试和E2E测试
- 图片上传需要接入CDN加速
- 需要实现离线缓存机制(Service Worker)
- 长列表性能优化需要持续监控

---

## 📎 十二、附录

### 附录A: 快速开发检查清单

**新增产品类型时需要修改的位置:**
1. [ ] `ProductTypeSelector.tsx` - 添加类型选项
2. [ ] `DynamicFormRenderer.tsx` - 添加字段配置
3. [ ] TypeScript类型定义文件 - 添加接口
4. [ ] API接口 - 更新数据验证规则
5. [ ] 数据库Schema - 添加新字段

**新增供货方式时需要修改的位置:**
1. [ ] `SupplyMethodConfig.tsx` - 添加配置面板
2. [ ] 供货配置数据模型 - 扩展接口
3. [ ] 代理采购流程 - 适配新供货方式
4. [ ] 佣金计算逻辑 - 更新分润规则

### 附录B: 常见问题FAQ

**Q: 如何处理供应商修改已上架商品?**
A: 已上架商品若要修改,需要重新提交审核,修改期间商品状态变为"审核中",代理端仍可见旧版本,审核通过后自动切换到新版本。

**Q: 代理等级不足时能否查看高等级商品?**
A: 可以查看商品信息,但无法申请项目或采购,系统会显示"需达到LXX等级才可采购"的提示。

**Q: W-Coin保证金什么时候解冻?**
A: 商品下架后7天内无纠纷,保证金自动解冻;若有纠纷,根据平台仲裁结果处理。

**Q: 如何防止恶意上架刷W-Coin奖励?**
A: 平台审核员每日审核上限设置,且拒绝率过高会降低奖励;系统会识别异常上架行为(如批量提交雷同商品)。

---

**文档版本**: v1.0  
**创建日期**: 2026-05-24  
**维护团队**: AI智能配置中心开发组  
**联系方式**: dev@example.com
