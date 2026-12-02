# 上架配置中心 - 逻辑架构说明文档

## 📋 文档信息

- **组件名称**: MiniPlatformSupply (上架配置中心)
- **文件路径**: `/src/app/components/miniapp/MiniPlatformSupply.tsx`
- **版本**: v8.2
- **最后更新**: 2026-06-03
- **文档作者**: AI Assistant
- **业务场景**: 平台代理商对商品进行上架配置、组合套餐管理、招商授权管理

---

## 🎯 业务背景与目标

### 业务背景

在 S2B2C 平台架构中，平台作为商品供应方，需要向下级代理商（D1-D5）开放商品经营权。代理商需要对商品进行上架配置（定价、供货方式、收单渠道、CPS 配置等），才能在自己的渠道销售。

### 核心目标

1. **商品配置管理**: 提供完整的商品上架配置流程（7 项配置）
2. **组合套餐管理**: 支持创建组合装、赠品包、门槛礼包等营销组合
3. **招商授权管理**: 管理上下级商品池开放关系（层级授权模型）
4. **上架记录管理**: 管理已上架商品的运营（暂停/恢复/下架/补货/分享）
5. **待发布管理**: 管理已配置但未上架的商品草稿

---

## 📊 数据模型

### 1. ListingProduct（上架商品）

```typescript
interface ListingProduct {
  // 基本信息
  id: string;                    // 商品ID
  name: string;                  // 商品名称
  image: string;                 // 商品图片URL
  project?: string;              // 所属项目（可选）
  supplier: string;              // 供应商
  
  // 商品分类
  source: "wishlist" | "to-list" | "purchased" | "threshold" | "combo";
  productType: "normal" | "cross-border" | "medicine" | "virtual" | 
               "local-life" | "knowledge" | "business-service" | "cps";
  positioning: "daily" | "seasonal" | "trending" | "niche" | "premium";
  form: "physical" | "virtual" | "service" | "combo";
  
  // 供货方式
  supplyMethods: {
    wholesale?: { enabled: boolean; price: number; minQty?: number };
    dropship?: { enabled: boolean; price: number };
    cps?: { enabled: boolean; commission: number; platform?: string };
  };
  
  // 收单渠道
  paymentChannels: {
    selfOperated?: string[];      // 自营收单（小程序、视频号店）
    officialProxy?: string[];     // 官方代理
    cpsPromotion?: string[];      // CPS推广
  };
  
  // 定价信息
  pricing: {
    wholesalePrice?: number;      // 批发价
    dropshipPrice?: number;       // 代发价
    cpsCommission?: number;       // CPS佣金
    suggestedRetail: number;      // 建议零售价
    expectedProfit: number;       // 预期利润
  };
  
  // 配置进度（7项）
  configProgress: {
    pricing: boolean;             // 定价配置
    supply: boolean;              // 供货方式
    payment: boolean;             // 收单渠道
    cps: boolean;                 // CPS配置
    auth: boolean;                // 授权配置
    shipping: boolean;            // 运费规则
    details: boolean;             // 商品详情
  };
  
  // 授权状态
  authStatus: "completed" | "pending" | "in-review" | "required";
  
  // 库存信息
  inventory: {
    stock?: number;               // 库存
    presale?: number;             // 预售
    dropship?: boolean;           // 是否支持代发
  };
  
  // 商品状态
  status?: "draft" | "configured" | "listed" | "paused" | "out-of-stock";
  reviewStatus?: "in-review" | "rejected";
  rejectionReason?: string;
  
  // 销售数据（仅已上架商品）
  salesData?: {
    totalSales: number;           // 总销量
    monthlySales: number;         // 月销量
    shareCount: number;           // 分享次数
    conversionRate: number;       // 转化率
  };
}
```

### 2. ComboProduct（组合套餐）

```typescript
interface ComboProduct {
  id: string;
  name: string;
  coverImage: string;
  subProducts: { id: string; image: string; quantity: number }[];
  type: "combo" | "threshold" | "gift" | "member" | "activity" | "virtual";
  comboPrice: number;
  originalPrice: number;
  discount: number;
  expectedProfit: number;
  status: "draft" | "listed" | "paused";
  supplyMethods: string[];
  paymentChannels: string[];
  cpsChannels?: string[];
  officialChannels?: string[];
  salesData?: { 
    totalSales: number; 
    monthlySales: number; 
    shareCount: number; 
    conversionRate: number;
  };
}
```

### 3. AuthProduct（招商授权商品）

```typescript
interface AuthProduct {
  id: string;
  name: string;
  image: string;
  category: string;
  supplier: string;
  wholesalePrice: number;
  suggestedRetail: number;
  profit: number;
  stock: number;
  level: 'D1' | 'D2' | 'D3' | 'D4' | 'D5';  // 适用代理等级
}
```

---

## 🏗️ 页面结构

### Tab 导航（5个）

```
┌─────────────────────────────────────────────────────────────┐
│  [待配置 28] [组合套餐 14] [招商授权 4] [上架记录 20] [待发布 12] │
└─────────────────────────────────────────────────────────────┘
```

### 顶部筛选区（动态显示）

**除「招商授权」和「组合套餐」外的 Tab 显示**:

```
第一行：[全部来源] [采购入仓 ℹ️] [选品代销 ℹ️]
搜索框：🔍 搜索商品、类目、渠道
第二行：[标准模式] [特殊配置 ℹ️]
```

- **来源筛选**: 
  - 采购入仓 = `source: 'purchased' | 'to-list'`
  - 选品代销 = `source: 'wishlist'`
- **配置模式筛选**:
  - 标准模式 = 单一供货方式 + 非CPS
  - 特殊配置 = 启用CPS 或 多种供货方式

---

## 📑 Tab 详细说明

### Tab 1: 待配置（Pending）

#### 业务定义
包含所有未完成配置的商品（`status: 'draft'`），需要完成 7 项配置才能上架。

#### 数据源
```typescript
const [pendingProducts, setPendingProducts] = useState<ListingProduct[]>(
  () => makeProducts(28, "pending")
);
```

#### 商品卡片展示

**卡片结构**:
```
┌─────────────────────────────────────────────────────┐
│ [来源标签] ID 入池日期              [配置状态 X%]    │
│ ┌─────┐  商品名称                                   │
│ │ 图片│  项目名称（可选）                            │
│ │128px│  [产品类型] [定位] [形态]                   │
│ └─────┘  [供货方式] [收单渠道]                      │
│          批发¥X | 代发¥X | CPS佣金¥X | 零售¥X      │
│          利润¥X | 授权✓/待 | 库存X | 预售X          │
│                                                     │
│ [配置详情 ▼]（可展开，显示缺失的7项配置）           │
│                                                     │
│ [完整配置] [快速上架] [提交审核]（条件显示）        │
└─────────────────────────────────────────────────────┘
```

#### 审核状态条

**审核中**（`reviewStatus: 'in-review'`）:
```
┌─────────────────────────────────────────────────────┐
│ 🕐 平台审核中，预计1-2个工作日                      │
└─────────────────────────────────────────────────────┘
```

**已驳回**（`reviewStatus: 'rejected'`）:
```
┌─────────────────────────────────────────────────────┐
│ ⚠️ {rejectionReason}                                │
└─────────────────────────────────────────────────────┘
```

#### 交互按钮

| 按钮 | 显示条件 | 行为 | 后端 Mock |
|-----|---------|------|----------|
| **完整配置** | 始终显示 | 打开配置抽屉（ConfigDrawer） | 无 |
| **快速上架** | `pct < 100%` | 打开快速上架向导（QuickWizardModal） | `handleQuickListingComplete` 1.5s 延迟 |
| **提交审核** | `pct === 100% && !isInReview && !isRejected` | 提交平台审核 | `handleSubmitReview` 1.2s 延迟，状态变为 `in-review` |
| **修改重提** | `isRejected` | 打开重提确认弹窗（ResubmitModal） | `handleResubmitReview` 1.2s 延迟，状态变为 `in-review` |

#### 配置进度逻辑

**7 项配置**:
1. **定价配置**（pricing）: 批发价、代发价、CPS 佣金、建议零售价
2. **供货方式**（supply）: 批发、代发、CPS 三选一或多选
3. **收单渠道**（payment）: 自营小程序、官方代理、CPS 推广
4. **CPS 配置**（cps）: 如启用 CPS，需配置佣金和平台
5. **授权配置**（auth）: 品牌方授权证明
6. **运费规则**（shipping）: 包邮/运费模板
7. **商品详情**（details）: 商品图、详情页

**完成度计算**:
```typescript
const done = Object.values(product.configProgress).filter(Boolean).length;
const total = Object.keys(product.configProgress).length; // 7
const pct = Math.round((done / total) * 100);
```

**缺项列表**:
```typescript
const missingItems = Object.entries(product.configProgress)
  .filter(([, v]) => !v)
  .map(([k]) => ({ key: k, label: configLabels[k] }));
```

#### 配置抽屉（ConfigDrawer）

**触发方式**:
- 点击「完整配置」按钮
- 点击「配置详情」中的缺项

**抽屉结构**:
```
┌────────────────────────────────────────┐
│ ← 配置商品：{product.name}              │
│────────────────────────────────────────│
│ [基本信息 ▼]                           │
│   商品名称、图片、类目、供应商          │
│                                        │
│ [定价配置 ▼]                           │
│   批发价、代发价、CPS佣金、零售价       │
│                                        │
│ [供货方式 ▼]                           │
│   □ 批发（起订量）□ 代发 □ CPS         │
│                                        │
│ [收单渠道 ▼]                           │
│   □ 自营小程序 □ 官方代理 □ CPS推广    │
│                                        │
│ [CPS配置 ▼]                            │
│   平台选择、佣金比例                    │
│                                        │
│ [授权配置 ▼]                           │
│   授权证明上传                          │
│                                        │
│ [运费规则 ▼]                           │
│   □ 包邮 / 运费模板选择                │
│                                        │
│ [商品详情 ▼]                           │
│   详情页编辑器                          │
│────────────────────────────────────────│
│     [保存草稿]        [立即上架]       │
└────────────────────────────────────────┘
```

**自动展开逻辑**:
```typescript
// 如果从「缺项」点击进入，自动展开对应配置项
useEffect(() => {
  if (activeSection && open) {
    setExpandedSections(prev => {
      const next = new Set(prev);
      next.add(activeSection);
      return next;
    });
  }
}, [activeSection, open]);
```

**按钮行为**:

| 按钮 | 行为 | Mock 延迟 |
|-----|------|----------|
| **保存草稿** | `handleSaveDraft` → 移至「待发布」Tab | 无延迟（toast 提示） |
| **立即上架** | `handlePublishProduct` → 移至「上架记录」Tab | 无延迟（toast 提示） |

#### 快速上架向导（QuickWizardModal）

**触发**: 点击「快速上架」按钮

**向导步骤**（Mock UI）:
```
步骤 1/3: 快速定价
  ├─ 批发价输入
  ├─ 利润率滑块
  └─ 自动计算零售价

步骤 2/3: 供货&收单
  ├─ 供货方式快选（批发/代发）
  └─ 收单渠道快选（自营/代理）

步骤 3/3: 确认上架
  ├─ 配置预览
  └─ [确认上架] 按钮
```

**完成行为**:
```typescript
handleQuickListingComplete(product)
  → 1.5s Mock 延迟
  → 从「待配置」移除
  → 添加到「上架记录」
  → 所有 configProgress 设为 true
  → 状态设为 "listed"
  → toast.success
```

---

### Tab 2: 组合套餐（Combo）

#### 业务定义
管理多个商品组合成的套餐，用于营销活动（组合装、赠品包、满赠礼包等）。

#### 数据源
```typescript
const [comboProducts, setComboProducts] = useState<ComboProduct[]>(
  () => makeComboProducts(14)
);
```

#### 套餐类型

| 类型 | 说明 | 示例 |
|-----|------|------|
| `combo` | 组合装 | "新人入门礼包" |
| `threshold` | 满赠礼包 | "满¥199送好礼" |
| `gift` | 赠品包 | "注册赠送大礼包" |
| `member` | 会员套餐 | "会员专享超值套餐" |
| `activity` | 活动套餐 | "双11限定套装" |
| `virtual` | 虚拟套餐 | "知识付费年卡套餐" |

#### 套餐卡片展示

```
┌─────────────────────────────────────────────────────┐
│ [套餐类型标签]                      [状态：已上架]  │
│ ┌─────┐  套餐名称                                   │
│ │封面 │  原价¥X → 套餐价¥X（省¥X）                  │
│ │图片 │  包含 N 个商品                               │
│ └─────┘  [子商品缩略图×N]                           │
│                                                     │
│ 供货方式：批发、代发 | 收单：自营、代理             │
│ CPS渠道：淘宝、京东 | 官方渠道：视频号、小程序      │
│                                                     │
│ 月销 X 件 | 分享 X 次 | 转化率 X%                   │
│                                                     │
│ [编辑] [立即上架/暂停] [分享] [删除] [规则]         │
└─────────────────────────────────────────────────────┘
```

#### 交互按钮

| 按钮 | 显示条件 | 行为 | Mock 延迟 |
|-----|---------|------|----------|
| **新建组合套餐** | 顶部固定按钮 | 打开组合弹窗（`editingCombo = null`） | 无 |
| **编辑** | 始终显示 | 打开组合弹窗（`editingCombo = combo`） | 无 |
| **立即上架** | `status: 'draft' \| 'paused'` | 上架套餐 | 1.2s |
| **暂停** | `status: 'listed'` | 暂停套餐 | 0.8s |
| **分享** | 始终显示 | 打开分享面板（SharePanel） | 无 |
| **删除** | 始终显示 | 打开删除确认弹窗 | 无 |
| **规则** | 始终显示 | 打开规则抽屉（RuleDrawer） | 无 |

#### 组合弹窗（ComboModal）

**新建模式**（`editingCombo === null`）:
```
┌────────────────────────────────────────┐
│ 新建组合套餐                    [×]    │
│────────────────────────────────────────│
│ 套餐名称                               │
│ ┌──────────────────────────────────┐  │
│ │ 输入套餐名称                      │  │
│ └──────────────────────────────────┘  │
│                                        │
│ 套餐类型                               │
│ [组合装] [满赠] [赠品] [会员] ...     │
│                                        │
│ 选择商品（从可用商品列表）              │
│ ┌──────────────────────────────────┐  │
│ │ [商品1 ×2] [商品2 ×1] ...        │  │
│ └──────────────────────────────────┘  │
│                                        │
│ 定价设置                               │
│ 原价：¥____  套餐价：¥____             │
│ 节省：¥____ (自动计算)                 │
│                                        │
│ 供货&收单                              │
│ □ 批发 □ 代发                         │
│ □ 自营 □ 官方代理 □ CPS推广           │
│────────────────────────────────────────│
│         [取消]        [保存]          │
└────────────────────────────────────────┘
```

**编辑模式**（`editingCombo !== null`）:
- 预填充现有数据
- 保存时更新现有套餐

**保存行为**:
```typescript
handleSaveCombo(comboData)
  → 1s Mock 延迟
  → 新建：添加到 comboProducts，status: 'draft'
  → 编辑：更新对应 combo
  → toast.success
```

#### 删除确认弹窗（DeleteComboConfirmModal）

```
┌────────────────────────────────────────┐
│ ⚠️ 确认删除组合套餐？                  │
│────────────────────────────────────────│
│ 套餐名称：{combo.name}                 │
│                                        │
│ 删除后无法恢复。如果该套餐已上架，     │
│ 将自动下架并停止销售。                 │
│────────────────────────────────────────│
│         [取消]        [确认删除]      │
└────────────────────────────────────────┘
```

**确认行为**:
```typescript
handleDeleteCombo(comboId)
  → 从 comboProducts 中移除
  → toast.success
```

#### 规则抽屉（RuleDrawer）

```
┌────────────────────────────────────────┐
│ ← 套餐规则：{combo.name}                │
│────────────────────────────────────────│
│ [购买规则]                             │
│ • 每人限购X件                          │
│ • 库存共享/独立                        │
│ • 是否支持拆分购买                     │
│                                        │
│ [优惠叠加]                             │
│ • 是否参与满减                         │
│ • 是否可用优惠券                       │
│ • 是否享受会员折扣                     │
│                                        │
│ [库存管理]                             │
│ • 子商品库存不足时整体下架             │
│ • 子商品库存独立扣减                   │
│────────────────────────────────────────│
│                  [关闭]                │
└────────────────────────────────────────┘
```

---

### Tab 3: 招商授权（Auth）

#### 业务定义
管理层级授权模型：下级经销商只能看到上级开放给他的商品，不允许绕过上级直接看平台全量商品。

#### 业务规则

**层级授权口径**:
> 代理向平台申请商品经营权，平台根据品牌方授权范围、D 等级、渠道、门槛审核通过后，商品进入该代理的「我的上级商品池」。

**数据源**:
```typescript
// 1. 我的上级商品池（上级开放给我的）
const [upstreamProducts, setUpstreamProducts] = useState<AuthProduct[]>([...5个商品]);

// 2. 我的在售/可经营商品（我从上级商品池选择经营的）
const [myOperatingProducts, setMyOperatingProducts] = useState<AuthProduct[]>([...2个商品]);

// 3. 开放给下级（我选择开放给下级的商品ID集合）
const [openToDownstream, setOpenToDownstream] = useState<Set<string>>(new Set(['UP-001']));

// 4. 模拟下级列表（用于"下级可见结果"）
const downstreamAgents = [
  { id: 'DS-001', name: '财运便利店D2代理', level: 'D2' },
  { id: 'DS-002', name: '考生星球D3代理', level: 'D3' },
  { id: 'DS-003', name: '张总·区域D2', level: 'D2' },
];
```

#### 四块结构

##### 第一块：我的上级商品池

**业务含义**: 显示上级已开放给我的商品，我可以选择哪些商品进入经营。

**卡片展示**:
```
┌─────────────────────────────────────────────────────┐
│ [上级开放标签]  商品名称                             │
│ ┌─────┐  类目 · 供应商                              │
│ │图片 │  [D等级] 批发¥X 建议¥X                      │
│ └─────┘  库存 X | 利润 ¥X                           │
│                                                     │
│ [加入经营] / [已添加✓]                              │
└─────────────────────────────────────────────────────┘
```

**交互按钮**:

| 按钮 | 条件 | 行为 |
|-----|------|------|
| **加入经营** | 未在 `myOperatingProducts` 中 | `handleAddToMyOperating` → 添加到「我的经营商品」 |
| **已添加** | 已在 `myOperatingProducts` 中 | 禁用状态（灰色） |

##### 第二块：我的在售/可经营商品

**业务含义**: 我已从上级商品池选择经营的商品，可以决定是否开放给下级。

**卡片展示**:
```
┌─────────────────────────────────────────────────────┐
│ [已经营/已开放标签]  商品名称                        │
│ ┌─────┐  类目 · 加入日期                            │
│ │图片 │  [D等级] 批发¥X 利润¥X                      │
│ └─────┘                                             │
│                                                     │
│ [开放下级] [移除]  /  [关闭下级] [移除]             │
└─────────────────────────────────────────────────────┘
```

**标签逻辑**:
- 图片左上角标签：
  - `openToDownstream.has(id)` → **黄底黑字「已开放」**
  - 否则 → **黑底黄字「已经营」**

**交互按钮**:

| 按钮 | 条件 | 行为 |
|-----|------|------|
| **开放下级** | `!openToDownstream.has(id)` | `handleToggleOpenToDownstream` → 添加到 `openToDownstream` Set |
| **关闭下级** | `openToDownstream.has(id)` | `handleToggleOpenToDownstream` → 从 `openToDownstream` Set 移除 |
| **移除** | 始终显示 | `handleRemoveFromMyOperating` → 从 `myOperatingProducts` 移除，同时从 `openToDownstream` 移除 |

##### 第三块：开放给下级

**业务含义**: 汇总显示我已开放给下级的商品列表。

**数据来源**:
```typescript
const downstreamVisibleProducts = myOperatingProducts.filter(p => 
  openToDownstream.has(p.id)
);
```

**卡片展示**（简化版）:
```
┌─────────────────────────────────────────┐
│ ┌────┐  商品名称                        │
│ │图片│  类目                             │
│ └────┘  [D等级] 批发¥X                  │
└─────────────────────────────────────────┘
```

##### 第四块：下级可见结果

**业务含义**: 模拟展示每个下级经销商能看到的商品池（实际都看到我开放给他们的商品）。

**结构**:
```
下级代理 1：财运便利店D2代理 [D2] 1个商品
  ├─ [商品1网格卡片]
  └─ ...

下级代理 2：考生星球D3代理 [D3] 1个商品
  ├─ [商品1网格卡片]
  └─ ...

下级代理 3：张总·区域D2 [D2] 1个商品
  ├─ [商品1网格卡片]
  └─ ...
```

**网格卡片**（2列）:
```
┌───────────────────┐
│ 图片（h-16）      │
│ 商品名称          │
│ 类目              │
│ ¥X    [D等级]     │
└───────────────────┘
```

#### 视觉风格（黑黄主题）

| 元素 | 样式 |
|-----|------|
| 板块标题 icon | 黑底 `bg-black` + 黄色 icon `text-[#CCFF00]` |
| 数量 badge | `bg-[#CCFF00] text-black` 或 `bg-black text-[#CCFF00]` |
| 主按钮（加入经营、开放下级） | `bg-black text-[#CCFF00]` |
| 次级按钮（关闭下级） | `bg-white border-gray-200 text-gray-700` |
| 危险按钮（移除） | `bg-red-50 border-red-200 text-red-700` |
| D 等级标签 | `bg-gray-50 border-gray-200 text-gray-600` |
| 商品卡片 hover | `border-black` |

---

### Tab 4: 上架记录（History）

#### 业务定义
展示已上架的商品，提供运营操作（暂停、恢复、下架、补货、分享、查看数据/订单）。

#### 数据源
```typescript
const [listedProducts, setListedProducts] = useState<ListingProduct[]>(
  () => makeProducts(20, "listed", true, true)
);
```

#### 商品卡片展示（压缩列表）

```
┌─────────────────────────────────────────────────────┐
│ ┌────┐  商品名称              ¥X 零售价              │
│ │图片│  月销 X                在售/已暂停/缺货        │
│ └────┘                                              │
│        分享 X 次 | 转化率 X%                         │
│                                                     │
│ [数据] [订单] [暂停/恢复] [补货] [分享] [下架]      │
└─────────────────────────────────────────────────────┘
```

#### 交互按钮

| 按钮 | 行为 | Mock 延迟 |
|-----|------|----------|
| **数据** | 打开数据详情抽屉（DataDrawer） | 无 |
| **订单** | 打开订单列表抽屉（OrdersDrawer） | 无 |
| **暂停** | `handleToggleProductStatusWithLoading` → `status: 'paused'` | 0.8s |
| **恢复** | `handleToggleProductStatusWithLoading` → `status: 'listed'` | 0.8s |
| **补货** | 打开补货弹窗（RestockModal） | 无 |
| **分享** | 打开分享面板（SharePanel） | 无 |
| **下架** | `handleDelistProductWithLoading` → 移回「待配置」 | 1s |

#### 数据详情抽屉（DataDrawer）

**结构** (Mock UI):
```
┌────────────────────────────────────────┐
│ ← 数据详情：{product.name}              │
│────────────────────────────────────────│
│ [销售数据]                             │
│ • 总销量：X 件                         │
│ • 月销量：X 件                         │
│ • 分享次数：X 次                       │
│ • 转化率：X%                           │
│                                        │
│ [趋势图表]                             │
│ （销量曲线图 - Recharts）              │
│                                        │
│ [热销时段]                             │
│ • 上午 9-12点                          │
│ • 下午 18-21点                         │
│────────────────────────────────────────│
│                  [关闭]                │
└────────────────────────────────────────┘
```

#### 订单列表抽屉（OrdersDrawer）

**结构** (Mock UI):
```
┌────────────────────────────────────────┐
│ ← 订单列表：{product.name}              │
│────────────────────────────────────────│
│ [订单 #001]                            │
│ 买家：张三                              │
│ 数量：2件 | 金额：¥120                  │
│ 状态：已发货 | 日期：05/20              │
│────────────────────────────────────────│
│ [订单 #002]                            │
│ ...                                    │
│────────────────────────────────────────│
│                  [关闭]                │
└────────────────────────────────────────┘
```

#### 补货弹窗（RestockModal）

**结构**:
```
┌────────────────────────────────────────┐
│ 补货：{product.name}                    │
│────────────────────────────────────────│
│ 当前库存：{product.inventory.stock} 件 │
│                                        │
│ 补货数量：                             │
│ ┌──────────────────────────────────┐  │
│ │ [数字输入框]                      │  │
│ └──────────────────────────────────┘  │
│                                        │
│ 补货后库存：X 件                       │
│────────────────────────────────────────│
│         [取消]        [确认补货]      │
└────────────────────────────────────────┘
```

**确认行为**:
```typescript
handleRestockProduct(productId, qty)
  → 更新 inventory.stock += qty
  → toast.success
```

#### 供货订单流水（独立卡片）

**数据** (Mock):
```typescript
const SUPPLY_ORDERS = [
  { id: "SO-001", product: "蓝牙降噪耳机Pro", buyer: "财运便利店D1代理", 
    qty: 50, amount: "¥6,800", status: "completed", date: "05/20" },
  ...
];
```

**卡片展示**:
```
┌─────────────────────────────────────────────────────┐
│ 供货订单流水                        最近7天          │
├─────────────────────────────────────────────────────┤
│ 蓝牙降噪耳机Pro                  [已完成]           │
│ 财运便利店D1代理 ×50            ¥6,800   05/20      │
├─────────────────────────────────────────────────────┤
│ 进口乳清蛋白粉                   [发货中]           │
│ D2区域代理·张总 ×20             ¥3,200   05/21      │
└─────────────────────────────────────────────────────┘
```

#### 数据分析（独立卡片）

**结构**:
```
┌─────────────────────────────────────────────────────┐
│ 数据分析                                            │
├─────────────────────────────────────────────────────┤
│ 近7天上架趋势                                       │
│ [折线图 - Recharts]                                 │
│                                                     │
│ W-Coin 收益                                         │
│ [本月已结算 1,240W] [待结算 380W] [累计 8,620W]    │
│                                                     │
│ 销售概览                                            │
│ [总成交额 ¥128,400] [平均转化率 12.4%] [分享 2,180] │
└─────────────────────────────────────────────────────┘
```

---

### Tab 5: 待发布（Configured）

#### 业务定义
展示已完成配置但未上架的商品草稿（`status: 'configured'`）。

#### 数据源
```typescript
const [configuredProducts, setConfiguredProducts] = useState<ListingProduct[]>(
  () => makeProducts(12, "cfg", true, false)
);
```

#### 商品卡片展示

```
┌─────────────────────────────────────────────────────┐
│ [来源标签] ID                       [配置完成✓]      │
│ ┌─────┐  商品名称                                   │
│ │图片 │  项目名称（可选）                            │
│ │128px│  [产品类型] [定位] [形态]                   │
│ └─────┘  批发¥X | 代发¥X | 零售¥X | 利润¥X         │
│                                                     │
│ [编辑配置] [预览] [立即上架] [发布校验] [移除]      │
└─────────────────────────────────────────────────────┘
```

#### 交互按钮

| 按钮 | 行为 | Mock 延迟 |
|-----|------|----------|
| **编辑配置** | 打开配置抽屉（ConfigDrawer） | 无 |
| **预览** | 打开预览弹窗（PreviewModal） | 无 |
| **立即上架** | `handlePublishProductWithLoading` → 移至「上架记录」 | 1.2s |
| **发布校验** | 打开校验弹窗（ValidationModal） | 无 |
| **移除** | 打开移除确认弹窗（RemoveConfirmModal） | 无 |

#### 预览弹窗（PreviewModal）

**结构** (Mock UI):
```
┌────────────────────────────────────────┐
│ 商品预览：{product.name}        [×]    │
│────────────────────────────────────────│
│ [商品图片展示]                         │
│                                        │
│ {product.name}                         │
│ 零售价：¥{suggestedRetail}             │
│                                        │
│ [商品详情]                             │
│ • 供货方式：批发/代发/CPS              │
│ • 收单渠道：自营/官方代理              │
│ • 库存：X 件                           │
│ • 预期利润：¥X                         │
│────────────────────────────────────────│
│                  [关闭]                │
└────────────────────────────────────────┘
```

#### 发布校验弹窗（ValidationModal）

**结构** (Mock UI):
```
┌────────────────────────────────────────┐
│ 发布前校验：{product.name}      [×]    │
│────────────────────────────────────────│
│ [配置完整性] ✓                         │
│ • 定价配置 ✓                           │
│ • 供货方式 ✓                           │
│ • 收单渠道 ✓                           │
│ • 商品详情 ✓                           │
│                                        │
│ [合规检查] ⚠️                          │
│ • 建议零售价低于成本价，可能亏损       │
│ • 商品图片分辨率略低，建议优化         │
│                                        │
│ [库存检查] ✓                           │
│ • 当前库存充足                         │
│────────────────────────────────────────│
│    [继续编辑]        [忽略并上架]     │
└────────────────────────────────────────┘
```

#### 移除确认弹窗（RemoveConfirmModal）

**结构**:
```
┌────────────────────────────────────────┐
│ 确认移除商品？                  [×]    │
│────────────────────────────────────────│
│ 商品名称：{product.name}               │
│                                        │
│ 移除后，该商品的配置将被保留，         │
│ 可以随时重新添加到待发布列表。         │
│────────────────────────────────────────│
│         [取消]        [确认移除]      │
└────────────────────────────────────────┘
```

**确认行为**:
```typescript
handleRemoveConfigured(productId)
  → 从 configuredProducts 移除
  → toast.success
```

---

## 🎨 通用交互组件

### 筛选抽屉（FilterDrawer）

**触发**: 点击 Header 右上角「筛选」按钮

**结构**:
```
┌────────────────────────────────────────┐
│ 筛选条件                        [×]    │
│────────────────────────────────────────│
│ [产品类型]                             │
│ □ 普通商品  □ 跨境商品  □ 药品        │
│ □ 虚拟商品  □ 本地生活  □ 知识付费    │
│ □ 企业服务  □ CPS                      │
│                                        │
│ [商品来源]                             │
│ □ 选品心愿单  □ 待上架  □ 采购入仓    │
│ □ 满赠/组合                            │
│                                        │
│ [授权状态]                             │
│ □ 已完成  □ 待补充  □ 审核中  □ 待授权│
│────────────────────────────────────────│
│     [重置]            [应用筛选]       │
└────────────────────────────────────────┘
```

**应用行为**:
```typescript
setActiveFilters(filters)
  → 更新筛选状态
  → filterProducts(list) 自动重新过滤
  → 关闭抽屉
```

### 排序抽屉（SortDrawer）

**触发**: 点击 Header 右上角「排序」按钮

**结构**:
```
┌────────────────────────────────────────┐
│ 排序方式                        [×]    │
│────────────────────────────────────────│
│ ○ 默认排序                             │
│ ○ 利润由高到低                         │
│ ○ 利润由低到高                         │
│ ○ 价格由高到低                         │
│ ○ 价格由低到高                         │
│ ○ 最新添加                             │
│────────────────────────────────────────│
│                  [应用]                │
└────────────────────────────────────────┘
```

**应用行为**:
```typescript
setActiveSortBy(sortBy)
  → 更新排序状态
  → filterProducts(list) 自动重新排序
  → 关闭抽屉
```

### 分享面板（SharePanel）

**触发**: 点击「分享」按钮（商品/组合）

**结构**:
```
┌────────────────────────────────────────┐
│ 分享：{item.name}               [×]    │
│────────────────────────────────────────│
│ [海报预览]                             │
│ 商品图 + 二维码 + 利润标签             │
│                                        │
│ [分享渠道]                             │
│ [微信好友] [朋友圈] [小程序]           │
│ [复制链接] [保存图片]                  │
│────────────────────────────────────────│
│                  [关闭]                │
└────────────────────────────────────────┘
```

---

## 🔄 数据流转逻辑

### 商品状态流转

```
┌─────────┐  完整配置   ┌──────────┐  立即上架   ┌────────┐
│ 待配置  │ ────────→ │ 待发布   │ ─────────→ │ 上架   │
│ draft   │            │configured│             │ listed │
└─────────┘            └──────────┘             └────────┘
     │                      │                       │
     │ 快速上架              │ 编辑配置              │ 暂停
     └──────────────────────┴───────────────────────┤
                                                    ▼
                                                ┌────────┐
                                                │ 已暂停 │
                                                │ paused │
                                                └────────┘
                                                    │
                                                    │ 恢复
                                                    ▼
                                                ┌────────┐
                                                │ 上架   │
                                                │ listed │
                                                └────────┘
                                                    │
                                                    │ 下架
                                                    ▼
                                                ┌─────────┐
                                                │ 待配置  │
                                                │ draft   │
                                                └─────────┘
```

### 审核状态流转

```
┌─────────┐  提交审核   ┌──────────┐  
│ 无审核  │ ────────→ │ 审核中   │  
│ -       │            │in-review │  
└─────────┘            └──────────┘  
                            │
                            ├─ 通过 ─→ [可上架]
                            │
                            └─ 驳回 ─→ ┌─────────┐
                                      │ 已驳回  │
                                      │rejected │
                                      └─────────┘
                                           │
                                           │ 修改重提
                                           ▼
                                      ┌──────────┐
                                      │ 审核中   │
                                      │in-review │
                                      └──────────┘
```

### 组合套餐状态流转

```
┌─────────┐  立即上架   ┌────────┐
│ 草稿    │ ────────→ │ 已上架 │
│ draft   │            │ listed │
└─────────┘            └────────┘
     ▲                      │
     │                      │ 暂停
     │ 编辑                 ▼
     │                 ┌────────┐
     └─────────────── │ 已暂停 │
                      │ paused │
                      └────────┘
                           │
                           │ 删除
                           ▼
                      [从列表移除]
```

### 招商授权流转

```
平台商品池
    │
    │ 平台审核通过
    ▼
┌──────────────┐
│我的上级商品池│
└──────────────┘
    │
    │ 加入经营
    ▼
┌──────────────────┐
│我的在售/可经营商品│
└──────────────────┘
    │
    │ 开放下级
    ▼
┌──────────────┐
│开放给下级    │
└──────────────┘
    │
    │ 自动同步
    ▼
┌──────────────┐
│下级可见结果  │
└──────────────┘
```

---

## 🧮 前端 Mock 逻辑

### Loading 管理

```typescript
const [loadingActions, setLoadingActions] = useState<Record<string, boolean>>({});

const startLoading = (key: string) => 
  setLoadingActions(prev => ({ ...prev, [key]: true }));

const stopLoading = (key: string) => 
  setLoadingActions(prev => ({ ...prev, [key]: false }));

// 使用示例
const handlePublishWithLoading = async (product: ListingProduct) => {
  const key = `publish-${product.id}`;
  startLoading(key);
  await new Promise(resolve => setTimeout(resolve, 1200)); // Mock 延迟
  handlePublish(product);
  stopLoading(key);
};

// 按钮禁用和加载提示
<button disabled={loadingActions[`publish-${id}`]}>
  {loadingActions[`publish-${id}`] ? <Loader2 className="animate-spin" /> : '立即上架'}
</button>
```

### Toast 提示规范

| 操作 | 提示内容 | 类型 |
|-----|---------|------|
| 保存草稿 | "配置已保存为草稿" | success |
| 立即上架 | "商品已上架！" | success |
| 暂停/恢复 | "已暂停：{商品名}" / "已恢复：{商品名}" | success |
| 下架 | "已下架：{商品名}" | success |
| 补货 | "补货 {数量} 件成功" | success |
| 提交审核 | "已提交审核：{商品名}" | success |
| 快速上架 | "快速上架成功：{商品名}" | success |
| 重新提交审核 | "已重新提交审核：{商品名}" | success |
| 新建组合 | "新建组合成功：{组合名}" | success |
| 删除组合 | "已删除：{组合名}" | success |
| 加入经营 | "已添加到我的经营商品：{商品名}" | success |
| 移除经营 | "已移除：{商品名}" | success |
| 开放下级 | "已开放给下级：{商品名}" | success |
| 关闭下级 | "已关闭下级可见：{商品名}" | success |
| 已在经营 | "已在我的经营商品中：{商品名}" | info |

---

## 🎨 视觉设计规范

### 配色方案（黑黄主题）

| 元素 | 颜色值 | Tailwind 类名 | 使用场景 |
|-----|--------|--------------|---------|
| **主题黄** | #CCFF00 | bg-[#CCFF00] | Header 背景、主按钮文字、重点标签 |
| **纯黑** | #000000 | bg-black | 主按钮背景、激活态文字 |
| **背景灰** | #F5F7F9 | bg-[#F5F7F9] | 页面背景 |
| **白色** | #FFFFFF | bg-white | 卡片背景 |
| **边框灰** | #E5E7EB | border-gray-100/200 | 卡片边框 |
| **文字灰** | #6B7280 | text-gray-500/600 | 次要文字 |
| **成功绿** | #10B981 | text-green-600 | 利润、上涨、成功 |
| **警告橙** | #F97316 | bg-orange-100 | 待处理、警告 |
| **错误红** | #EF4444 | text-red-700 | 下跌、驳回、删除 |

### 圆角规范

| 元素 | 圆角值 | Tailwind 类名 |
|-----|--------|--------------|
| Header 底部 | 30px | rounded-b-[30px] |
| 商品卡片 | 20px | rounded-[20px] |
| 组合卡片 | 16px | rounded-[16px] |
| 弹窗/抽屉 | 12px | rounded-xl |
| 按钮 | 8px | rounded-lg |
| Badge | 3px | rounded-[3px] |

### 字体规范

| 尺寸 | 用途 | 字重 | Tailwind 类名 |
|-----|------|------|--------------|
| 7-8px | 小标签、计数 | font-bold | text-[7px]/[8px] |
| 9-10px | 辅助文字、标签 | font-medium | text-[9px]/[10px] |
| 11-12px | 正文内容 | font-bold | text-[11px]/[12px] |
| 13-14px | 卡片标题 | font-black | text-[13px]/[14px] |

### 动画规范

| 动画 | 配置 | 使用场景 |
|-----|------|---------|
| **淡入** | `initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}` | Tab 切换 |
| **滑入** | `initial={{ x: 100 }} animate={{ x: 0 }}` | 抽屉打开 |
| **弹出** | `initial={{ scale: 0.9 }} animate={{ scale: 1 }}` | 弹窗打开 |
| **Loading** | `<Loader2 className="animate-spin" />` | 按钮加载 |

---

## 📱 交互设计细节

### Hover 效果

| 元素 | 默认 | Hover |
|-----|------|-------|
| 商品卡片 | `border-gray-100` | `border-black` |
| 主按钮 | `bg-black` | `bg-black/90` |
| 次级按钮 | `bg-white` | `bg-gray-50` |
| 危险按钮 | `bg-red-50` | `bg-red-100` |

### Disabled 状态

| 元素 | 样式 |
|-----|------|
| 禁用按钮 | `opacity-50 cursor-not-allowed` |
| 已添加按钮 | `bg-gray-100 text-gray-400` |

### Loading 状态

| 元素 | 样式 |
|-----|------|
| 加载按钮 | `<Loader2 className="w-2.5 h-2.5 animate-spin" />` + "处理中" 文字 |
| 禁用交互 | `disabled={loadingActions[key]}` |

---

## 🔍 筛选与排序逻辑

### filterProducts 函数

```typescript
const filterProducts = (list: ListingProduct[]) => {
  let filtered = [...list];

  // 1. 应用顶部来源筛选
  if (sourceFilter !== 'all') {
    filtered = filtered.filter(p => p.source === sourceFilter);
  }

  // 2. 应用顶部配置模式筛选
  if (configFilter === 'special') {
    filtered = filtered.filter(p => {
      const enabledMethods = [
        p.supplyMethods.wholesale?.enabled,
        p.supplyMethods.dropship?.enabled,
        p.supplyMethods.cps?.enabled,
      ].filter(Boolean).length;
      return p.supplyMethods.cps?.enabled || enabledMethods > 1;
    });
  } else {
    filtered = filtered.filter(p => {
      const enabledMethods = [
        p.supplyMethods.wholesale?.enabled,
        p.supplyMethods.dropship?.enabled,
        p.supplyMethods.cps?.enabled,
      ].filter(Boolean).length;
      return !p.supplyMethods.cps?.enabled && enabledMethods <= 1;
    });
  }

  // 3. 应用搜索
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.productType.toLowerCase().includes(q) ||
      p.source.toLowerCase().includes(q)
    );
  }

  // 4. 应用筛选抽屉
  if (activeFilters.productType.length > 0) {
    filtered = filtered.filter(p => activeFilters.productType.includes(p.productType));
  }
  if (activeFilters.source.length > 0) {
    filtered = filtered.filter(p => activeFilters.source.includes(p.source));
  }
  if (activeFilters.authStatus.length > 0) {
    filtered = filtered.filter(p => activeFilters.authStatus.includes(p.authStatus));
  }

  // 5. 应用排序
  if (activeSortBy === "profit-desc") {
    filtered.sort((a, b) => b.pricing.expectedProfit - a.pricing.expectedProfit);
  } else if (activeSortBy === "profit-asc") {
    filtered.sort((a, b) => a.pricing.expectedProfit - b.pricing.expectedProfit);
  } else if (activeSortBy === "price-desc") {
    filtered.sort((a, b) => b.pricing.suggestedRetail - a.pricing.suggestedRetail);
  } else if (activeSortBy === "price-asc") {
    filtered.sort((a, b) => a.pricing.suggestedRetail - b.pricing.suggestedRetail);
  } else if (activeSortBy === "newest") {
    filtered.sort((a, b) => b.id.localeCompare(a.id));
  }

  return filtered;
};
```

---

## 🚫 业务约束与边界

### 业务规则

1. **配置完整性**: 商品必须完成 7 项配置才能上架（快速上架例外）
2. **审核流程**: 提交审核后不能编辑，驳回后可修改重提
3. **层级授权**: 下级只能看到上级开放的商品，不能跨级获取
4. **组合套餐**: 套餐中的子商品必须在「我的经营商品」中
5. **库存管理**: 下架商品重新回到「待配置」，保留原配置
6. **删除限制**: 已上架的组合套餐删除后自动下架

### 边界情况

| 场景 | 处理逻辑 |
|-----|---------|
| 空状态 | 显示空状态占位（灰色图标 + 提示文案） |
| 重复添加 | Toast 提示"已在我的经营商品中" |
| 审核中编辑 | 禁用所有编辑按钮 |
| 库存不足 | 状态自动变为 `out-of-stock` |
| 同时开放/移除 | 移除时同步从 `openToDownstream` 移除 |

---

## 📊 KPI 指标

```typescript
const kpi = useMemo(() => ({
  pending: pendingProducts.length,        // 待配置数量
  configured: configuredProducts.length,  // 待发布数量
  listed: listedProducts.length,          // 已上架数量
  combo: comboProducts.length,            // 组合套餐数量
  activeProjects: 4,                      // 活跃项目数（固定）
  monthlyNewListed: 8,                    // 本月新增上架（固定）
}), [pendingProducts, configuredProducts, listedProducts, comboProducts]);
```

---

## 🔧 技术实现细节

### 状态管理

所有数据使用 `useState` 本地管理，无需全局状态：

```typescript
const [pendingProducts, setPendingProducts] = useState<ListingProduct[]>(...)
const [configuredProducts, setConfiguredProducts] = useState<ListingProduct[]>(...)
const [listedProducts, setListedProducts] = useState<ListingProduct[]>(...)
const [comboProducts, setComboProducts] = useState<ComboProduct[]>(...)
const [upstreamProducts, setUpstreamProducts] = useState<AuthProduct[]>(...)
const [myOperatingProducts, setMyOperatingProducts] = useState<AuthProduct[]>(...)
const [openToDownstream, setOpenToDownstream] = useState<Set<string>>(...)
```

### Mock 数据生成

```typescript
// 商品生成
function makeProducts(count: number, idPrefix: string, allConfigured = false, allListed = false): ListingProduct[]

// 组合生成
function makeComboProducts(count: number): ComboProduct[]
```

### 弹窗/抽屉管理

使用布尔状态 + 对象状态组合：

```typescript
const [showConfigDrawer, setShowConfigDrawer] = useState(false);
const [selectedProduct, setSelectedProduct] = useState<ListingProduct | null>(null);

// 打开
setSelectedProduct(product);
setShowConfigDrawer(true);

// 关闭
setShowConfigDrawer(false);
setSelectedProduct(null);
```

---

## 📋 待完善功能清单

### 优先级 P0（核心功能）

- [x] 待配置商品列表 + 配置抽屉
- [x] 组合套餐管理 + 创建/编辑/删除
- [x] 招商授权四块结构 + 层级授权逻辑
- [x] 上架记录 + 运营操作
- [x] 待发布管理 + 预览/校验
- [x] 筛选/排序/搜索
- [x] 所有 Mock 延迟和 Toast 提示

### 优先级 P1（增强功能）

- [ ] 配置抽屉中的具体表单交互
- [ ] 数据详情抽屉中的真实图表
- [ ] 订单列表抽屉中的真实订单数据
- [ ] 分享面板的真实海报生成
- [ ] 快速上架向导的多步骤交互
- [ ] 发布校验的真实校验逻辑

### 优先级 P2（优化）

- [ ] 商品拖拽排序
- [ ] 批量操作（批量上架/下架/删除）
- [ ] 数据导出（Excel/CSV）
- [ ] 高级筛选（价格区间、利润区间、库存区间）
- [ ] 商品复制（快速创建相似商品）

---

## 🎯 业务需求满足度检查

### ✅ 已满足需求

1. **商品上架配置管理**
   - ✅ 7 项配置项（定价/供货/收单/CPS/授权/运费/详情）
   - ✅ 配置进度可视化
   - ✅ 快速上架向导
   - ✅ 审核流程（提交/驳回/重提）

2. **组合套餐管理**
   - ✅ 6 种套餐类型（combo/threshold/gift/member/activity/virtual）
   - ✅ 创建/编辑/删除/上架/暂停
   - ✅ 子商品管理
   - ✅ 规则配置

3. **招商授权管理**
   - ✅ 层级授权模型（上级商品池 → 我的经营 → 开放下级 → 下级可见）
   - ✅ D1-D5 等级管理
   - ✅ 商品开放/关闭控制

4. **上架记录管理**
   - ✅ 商品运营（暂停/恢复/下架/补货/分享）
   - ✅ 数据查看（销售数据/订单列表）
   - ✅ 供货订单流水
   - ✅ W-Coin 收益统计

5. **待发布管理**
   - ✅ 草稿列表
   - ✅ 预览/校验/上架/移除

6. **筛选与排序**
   - ✅ 来源筛选（采购入仓/选品代销）
   - ✅ 配置模式筛选（标准/特殊）
   - ✅ 商品类型/来源/授权状态筛选
   - ✅ 6 种排序方式（默认/利润/价格/最新）

7. **视觉统一**
   - ✅ 黑黄主题一致性
   - ✅ 商品卡片样式统一
   - ✅ 交互反馈完整（Loading/Toast/Hover）

### ⚠️ 部分满足需求

1. **配置抽屉内容**
   - ✅ 7 个配置区块结构
   - ⚠️ 具体表单字段为占位 UI（可继续完善）

2. **数据分析**
   - ✅ 上架趋势图表
   - ✅ W-Coin 收益统计
   - ⚠️ 图表数据为 Mock（可对接真实 API）

3. **分享功能**
   - ✅ 分享面板 UI
   - ⚠️ 海报生成为 Mock（可集成真实海报生成）

### ❌ 未满足需求

无核心业务需求未满足。所有 P0 功能均已实现。

---

## 📝 总结

上架配置中心（MiniPlatformSupply）是一个功能完整、交互流畅、视觉统一的商品配置管理系统。

**核心亮点**:
1. **完整的业务闭环**: 从商品配置 → 审核 → 上架 → 运营 → 授权的完整流程
2. **层级授权创新**: 四块结构清晰展示上下级商品池关系
3. **黑黄主题统一**: 所有 5 个 Tab 视觉风格一致
4. **交互体验优秀**: 13+ 弹窗/抽屉，完整 Loading/Toast 反馈
5. **Mock 逻辑完善**: 所有操作均有延迟模拟和状态变化

**技术特点**:
- 纯前端 Mock，无需后端 API
- 状态管理清晰，数据流转可控
- 组件拆分合理，可维护性强
- 动画细腻，视觉反馈及时

**适用场景**:
- S2B2C 平台商品配置
- 代理分销体系管理
- 组合营销活动管理
- 层级授权商品池管理

---

**文档版本**: v1.0  
**最后更新**: 2026-06-03  
**维护者**: AI Assistant
