# 方案一（修订版）：产品详情页完善 📦

> **核心调整**：所有7种产品类型都支持多种供货方式选择，价格阶梯为：囤货（批发）< 一件代发 < CPS推广

---

## 一、核心价格体系设计 💰

### 1.1 供货方式价格阶梯

**统一价格模型**（适用于所有7种产品类型）：

```typescript
interface ProductPricing {
  // 囤货模式（批发）- 最便宜
  bulkPurchase: {
    price: number;           // 批发单价
    minQuantity: number;     // 最低起订量
    priceSteps?: {           // 阶梯价格（可选）
      quantity: number;      // 数量
      price: number;         // 该数量对应的单价
    }[];
  };
  
  // 一件代发模式 - 中等价格
  dropshipping: {
    price: number;           // 一件代发单价
    minQuantity: number;     // 最低起订量（通常为1）
    shippingFee?: number;    // 单件运费（可选）
  };
  
  // CPS推广模式 - 最贵但无需囤货
  cps: {
    price: number;           // CPS零售价（最高）
    commissionRate: number;  // 佣金率（%）
    commission: number;      // 预估佣金
    linkUrl?: string;        // 推广链接
  };
  
  // 建议零售价（参考）
  retailPrice: number;
}
```

**价格示例**（以智能保温杯为例）：
```javascript
{
  bulkPurchase: {
    price: 39,              // 批发价：¥39
    minQuantity: 50,        // 最低50个起订
    priceSteps: [
      { quantity: 50, price: 39 },    // 50-99个：¥39/个
      { quantity: 100, price: 37 },   // 100-199个：¥37/个
      { quantity: 200, price: 35 },   // 200+个：¥35/个
    ]
  },
  dropshipping: {
    price: 49,              // 一件代发价：¥49
    minQuantity: 1,         // 1个起订
    shippingFee: 0          // 包邮
  },
  cps: {
    price: 89,              // CPS零售价：¥89
    commissionRate: 30,     // 佣金率30%
    commission: 26.7,       // 预估佣金：¥26.7
    linkUrl: 'https://...'  // 推广链接
  },
  retailPrice: 199          // 建议零售价：¥199
}
```

### 1.2 利润计算逻辑

**利润计算器**（根据选择的供货方式）：

```typescript
// 囤货模式利润计算
function calculateBulkProfit(bulkPrice: number, retailPrice: number, quantity: number) {
  const cost = bulkPrice * quantity;
  const revenue = retailPrice * quantity;
  const profit = revenue - cost;
  const profitMargin = ((profit / revenue) * 100).toFixed(2);
  return { cost, revenue, profit, profitMargin };
}

// 一件代发利润计算
function calculateDropshipProfit(dropshipPrice: number, retailPrice: number) {
  const profit = retailPrice - dropshipPrice;
  const profitMargin = ((profit / retailPrice) * 100).toFixed(2);
  return { profit, profitMargin };
}

// CPS推广利润（就是佣金）
function calculateCpsProfit(cpsPrice: number, commissionRate: number) {
  const commission = cpsPrice * (commissionRate / 100);
  return { commission };
}
```

---

## 二、统一组件设计 🎨

### 2.1 供货方式选择器（核心组件）

**组件名称**：`SupplyMethodSelector.tsx`

**文件路径**：`/components/miniapp/product-details/SupplyMethodSelector.tsx`

**UI设计**（白色简洁风格）：

```
┌────────────────────────────────────────────┐
│  选择供货方式                               │
├────────────────────────────────────────────┤
│                                            │
│  ○ 囤货批发（推荐）                         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
│  ¥39/件  最低50件起订                       │
│  利润率: 80% | 100件利润: ¥16,000          │
│  💡 囤货价最低，利润最高！                   │
│                                            │
│  ○ 一件代发                                │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
│  ¥49/件  1件起订  包邮                      │
│  利润率: 75% | 单件利润: ¥150               │
│  💡 无需囤货，降低风险                       │
│                                            │
│  ○ CPS推广                                 │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
│  ¥89/件  佣金率30%                          │
│  预估佣金: ¥26.7/件                         │
│  💡 零成本，分享即赚                         │
│                                            │
│  [批发阶梯价查看 >]                         │
└────────────────────────────────────────────┘
```

**交互逻辑**：
- 默认选中"囤货批发"（利润最高）
- 点击切换供货方式，下方价格和利润动态更新
- 显示每种方式的优势标签（利润最高/零风险/零成本）

### 2.2 批发阶梯价组件

**组件名称**：`BulkPriceSteps.tsx`

**展开后UI设计**：

```
┌────────────────────────────────────────────┐
│  批发阶梯价格                               │
├────────────────────────────────────────────┤
│                                            │
│  购买数量             单价        总成本    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
│  50 - 99件           ¥39       ¥1,950+    │
│  100 - 199件  [推荐] ¥37       ¥3,700+    │
│  200件以上    [最优] ¥35       ¥7,000+    │
│                                            │
│  💡 购买越多，单价越低！                     │
│  💎 推荐采购100件以上，利润率最高             │
└────────────────────────────────────────────┘
```

### 2.3 利润计算器（交互式）

**组件名称**：`ProfitCalculator.tsx`

**UI设计**：

```
┌────────────────────────────────────────────┐
│  利润计算器                                 │
├────────────────────────────────────────────┤
│                                            │
│  供货方式: [囤货批发 ▼]                     │
│                                            │
│  采购数量: [100] 件                         │
│  ━━━━━━━  (拖动滑块: 1 ━━●━━ 500)          │
│                                            │
│  我的零售价: ¥ [199] 元                     │
│                                            │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
│                                            │
│  📊 利润分析                                │
│  成本:     ¥3,700    (¥37 x 100)          │
│  零售额:   ¥19,900   (¥199 x 100)         │
│  毛利润:   ¥16,200                         │
│  利润率:   81.4%                           │
│                                            │
│  💰 预估收益: ¥16,200                       │
└────────────────────────────────────────────┘
```

**交互逻辑**：
- 切换供货方式，自动重新计算
- 拖动数量滑块，实时更新利润
- 修改零售价，动态计算利润率

### 2.4 数量选择器（区分供货方式）

**组件名称**：`QuantitySelector.tsx`

**UI设计**：

```
┌────────────────────────────────────────────┐
│  购买数量                                   │
├────────────────────────────────────────────┤
│                                            │
│  囤货批发（最低50件起订）                    │
│                                            │
│  [-]  [100]  [+]                           │
│                                            │
│  快速选择: [50件] [100件] [200件] [500件]   │
│                                            │
│  当前单价: ¥37/件                           │
│  总成本:   ¥3,700                           │
│  预估利润: ¥16,200 (按零售价¥199计算)       │
│                                            │
│  [加入进货单]  [立即采购]                   │
└────────────────────────────────────────────┘
```

**逻辑规则**：
- 囤货模式：显示起订量限制，数量按阶梯价自动调整单价
- 一件代发：1件起，无数量限制
- CPS推广：不显示数量选择器，直接显示"生成推广链接"按钮

---

## 三、7种产品类型详情页设计 📋

### 3.1 通用布局结构（所有类型共享）

```
┌────────────────────────────────────────────┐
│  [← 返回]               [分享] [收藏]       │
├────────────────────────────────────────────┤
│                                            │
│  📸 商品轮播图（3-5张）                      │
│     [图1] [图2] [图3] [图4] [图5]          │
│     • • • • •  (指示器)                    │
│                                            │
├────────────────────────────────────────────┤
│  智能温控保温杯 Pro Max                     │
│  24h长效保温 | 智能显温 | 316不锈钢          │
│                                            │
│  [📦 普通商品]  [⭐ 4.9分 | 1.2万评价]      │
├────────────────────────────────────────────┤
│                                            │
│  ===== 供货方式选择器（核心） =====         │
│  (SupplyMethodSelector 组件)               │
│                                            │
├────────────────────────────────────────────┤
│                                            │
│  ===== 特定类型专属内容区 =====             │
│  (根据产品类型动态渲染)                     │
│                                            │
├────────────────────────────────────────────┤
│                                            │
│  ===== 利润计算器 =====                    │
│  (ProfitCalculator 组件)                   │
│                                            │
├────────────────────────────────────────────┤
│                                            │
│  ===== 数量选择与操作按钮 =====             │
│  (QuantitySelector 组件)                   │
│                                            │
├────────────────────────────────────────────┤
│  Tab切换: [商品详情] [规格参数] [评价]      │
│  (详细内容)                                 │
└────────────────────────────────────────────┘
```

### 3.2 各类型专属内容区（在供货方式选择器下方）

#### 🔹 普通商品详情页

**文件**：`/components/miniapp/product-details/NormalProductDetail.tsx`

**专属内容区**：
```
┌────────────────────────────────────────────┐
│  📦 商品信息                                │
├────────────────────────────────────────────┤
│  材质: 316不锈钢                            │
│  容量: 500ml                               │
│  颜色: 星空黑/珍珠白/玫瑰金                  │
│  尺寸: 7cm x 7cm x 22cm                    │
│  重量: 350g                                │
│  保温时长: 24小时                           │
│                                            │
│  🚚 物流信息                                │
│  发货地: 广东深圳                           │
│  运费: 满50件包邮                           │
│  预计到货: 下单后3-5天                      │
└────────────────────────────────────────────┘
```

**数据结构**：
```typescript
interface NormalProductData {
  specifications: {
    material: string;
    capacity: string;
    colors: string[];
    size: string;
    weight: string;
    [key: string]: any;
  };
  logistics: {
    origin: string;
    shippingFee: string;
    estimatedDelivery: string;
  };
}
```

#### 🔹 跨境电商详情页

**文件**：`/components/miniapp/product-details/CrossBorderDetail.tsx`

**专属内容区**：
```
┌────────────────────────────────────────────┐
│  🌏 跨境商品信息                            │
├────────────────────────────────────────────┤
│  原产地: 🇯🇵 日本                           │
│  海外仓: 日本东京仓（现货）                  │
│  清关方式: 保税区清关                        │
│  预计清关: 3-5个工作日                       │
│                                            │
│  💰 关税计算器                              │
│  采购数量: [100] 件                         │
│  商品价值: ¥3,700                           │
│  预估关税: ¥185 (5% 税率)                   │
│  总成本:   ¥3,885                           │
│                                            │
│  📜 资质认证                                │
│  [✓] 进口许可证                             │
│  [✓] 原产地证明                             │
│  [✓] 质检报告                               │
│  [查看证书详情 >]                           │
└────────────────────────────────────────────┘
```

**特殊逻辑**：
- 关税自动计算（根据采购数量）
- 显示海外仓库存状态
- 支持多币种价格显示（¥/$/¥）

#### 🔹 CPS分销详情页

**文件**：`/components/miniapp/product-details/CpsProductDetail.tsx`

**专属内容区**：
```
┌────────────────────────────────────────────┐
│  💰 CPS推广信息                             │
├────────────────────────────────────────────┤
│  佣金率: 30%                                │
│  预估佣金: ¥26.7/单                         │
│  结算周期: T+7                              │
│  提现方式: 微信/支付宝                       │
│                                            │
│  📱 支持的CPS平台 (6个)                     │
│  [✓] 微信小店CPS                            │
│  [✓] 淘宝联盟                               │
│  [✓] 京东联盟                               │
│  [✓] 抖音精选联盟                           │
│  [✓] 拼多多联盟                             │
│  [✓] 小红书联盟                             │
│                                            │
│  🎨 推广素材包                              │
│  [下载海报 3张]                             │
│  [下载文案模板 5条]                          │
│  [下载短视频脚本 2个]                        │
│                                            │
│  [生成专属推广链接]                          │
└────────────────────────────────────────────┘
```

**特殊功能**：
- 一键生成推广链接
- 推广素材包下载
- 佣金实时计算
- CPS平台选择器

#### 🔹 知识付费详情页

**文件**：`/components/miniapp/product-details/KnowledgeProductDetail.tsx`

**专属内容区**：
```
┌────────────────────────────────────────────┐
│  📚 课程信息                                │
├────────────────────────────────────────────┤
│  课程类型: 视频课程                         │
│  课程时长: 12小时 (共36节课)                │
│  更新进度: 已完结                           │
│  有效期: 永久有效                           │
│                                            │
│  👨‍🏫 讲师信息                              │
│  [头像] 张老师                              │
│  资深电商运营专家 | 10年从业经验             │
│  学员: 12,345人 | 好评率: 98%               │
│                                            │
│  📖 课程大纲 (可展开)                       │
│  ▼ 第一章：电商基础 (5节)                   │
│    01. 电商行业概述                         │
│    02. 平台选择策略                         │
│    ...                                     │
│  ▶ 第二章：选品技巧 (8节)                   │
│  ▶ 第三章：运营实战 (12节)                  │
│  ...                                       │
│                                            │
│  🎬 [免费试看第1节]                         │
└────────────────────────────────────────────┘
```

**特殊逻辑**：
- 课程大纲折叠展开
- 试看视频播放器
- 知识付费类通常只支持CPS推广或一件代发（虚拟商品）

#### 🔹 药品保健详情页

**文件**：`/components/miniapp/product-details/MedicineProductDetail.tsx`

**专属内容区**：
```
┌────────────────────────────────────────────┐
│  💊 药品信息                                │
├────────────────────────────────────────────┤
│  批准文号: 国药准字Z20123456                │
│  生产企业: XX制药有限公司                    │
│  规格: 60粒/瓶                              │
│  有效期: 24个月                             │
│                                            │
│  🧪 主要成分                                │
│  维生素C、维生素E、葡萄籽提取物...            │
│  [查看完整成分表 >]                         │
│                                            │
│  ✅ 功效说明                                │
│  • 增强免疫力                               │
│  • 抗氧化                                   │
│  • 美白淡斑                                 │
│                                            │
│  ⚠️ 禁忌人群                                │
│  • 孕妇及哺乳期妇女慎用                      │
│  • 对本品过敏者禁用                          │
│  • 儿童必须在成人监护下使用                  │
│                                            │
│  📋 用法用量                                │
│  每日2次，每次2粒，饭后温水送服              │
│                                            │
│  📜 资质证书                                │
│  [药品生产许可证] [GMP认证] [质检报告]       │
└────────────────────────────────────────────┘
```

**特殊要求**：
- 显示药品批号和资质
- 禁忌人群醒目警示（红色）
- 支持证书图片查看

#### 🔹 本地生活详情页

**文件**：`/components/miniapp/product-details/LocalLifeDetail.tsx`

**专属内容区**：
```
┌────────────────────────────────────────────┐
│  🏪 服务信息                                │
├────────────────────────────────────────────┤
│  服务类型: 美发套餐                         │
│  门店名称: 型格造型工作室                    │
│                                            │
│  📍 门店地址                                │
│  [地图组件]                                 │
│  深圳市南山区科技园XX路XX号                  │
│  [导航] [电话: 0755-12345678]               │
│                                            │
│  🕐 营业时间                                │
│  周一至周日: 10:00 - 22:00                  │
│  节假日: 10:00 - 23:00                      │
│                                            │
│  💇 服务内容                                │
│  • 洗剪吹造型                               │
│  • 专业染发                                 │
│  • 头皮护理                                 │
│  • 免费WiFi + 饮品                          │
│                                            │
│  📅 预约时间                                │
│  [选择日期] 2026-04-16 ▼                    │
│  [选择时段] 14:00-15:00 ▼                   │
│                                            │
│  📸 门店环境 (6张)                          │
│  [图片轮播]                                 │
└────────────────────────────────────────────┘
```

**特殊功能**：
- 地图定位（集成地图API）
- 预约时间选择器
- 电话一键拨打
- 门店环境相册

#### 🔹 企业服务详情页

**文件**：`/components/miniapp/product-details/BusinessServiceDetail.tsx`

**专属内容区**：
```
┌────────────────────────────────────────────┐
│  🏢 企业服务信息                            │
├────────────────────────────────────────────┤
│  服务名称: 企业财税代理服务                  │
│  服务商: XX财税咨询有限公司                  │
│                                            │
│  📅 服务周期                                │
│  ○ 月度服务  ¥3,000/月                      │
│  ● 季度服务  ¥8,000/季 (省¥1,000)          │
│  ○ 年度服务  ¥30,000/年 (省¥6,000)         │
│                                            │
│  🚀 交付方式                                │
│  • 在线服务（远程协作）                      │
│  • 到店服务（预约上门）                      │
│  • 混合模式（线上+线下）                     │
│                                            │
│  📋 服务范围                                │
│  • 记账报税                                 │
│  • 税务筹划                                 │
│  • 工商变更                                 │
│  • 年度审计                                 │
│  • 财务顾问                                 │
│                                            │
│  🏆 典型客户案例 (3个)                      │
│  [案例卡片1] [案例卡片2] [案例卡片3]        │
│                                            │
│  📄 [下载合同模板]                          │
│  📝 [提交定制需求]                          │
└────────────────────────────────────────────┘
```

**特殊功能**：
- 服务周期选择（影响价格）
- 定制需求表单
- 合同模板下载
- 客户案例展示

---

## 四、白色简洁风格设计规范 🎨

### 4.1 色彩系统（严格执行）

```css
/* 背景色 */
--bg-primary: #FFFFFF;        /* 主背景 */
--bg-secondary: #F8F9FA;      /* 次级背景 */
--bg-tertiary: #F0F0F0;       /* 三级背景（卡片边框等） */

/* 文字颜色 */
--text-primary: #1A1A1A;      /* 主要文字（深灰黑） */
--text-secondary: #666666;    /* 次要文字（中灰） */
--text-tertiary: #999999;     /* 辅助文字（浅灰） */
--text-disabled: #CCCCCC;     /* 禁用文字 */

/* 强调色 */
--color-price: #FF4D4F;       /* 价格红色 */
--color-profit: #52C41A;      /* 利润绿色 */
--color-primary: #1890FF;     /* 主题蓝色（按钮） */
--color-warning: #FAAD14;     /* 警告橙色 */

/* 边框和分割线 */
--border-light: #F0F0F0;      /* 浅边框 */
--border-default: #D9D9D9;    /* 默认边框 */
--border-dark: #BFBFBF;       /* 深边框 */

/* 阴影 */
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 2px 8px rgba(0,0,0,0.08);
--shadow-lg: 0 4px 12px rgba(0,0,0,0.12);
```

### 4.2 组件样式规范

**卡片组件**：
```typescript
<div className="bg-white rounded-lg border border-[#F0F0F0] p-4 shadow-sm">
  {/* 卡片内容 */}
</div>
```

**按钮组件**：
```typescript
// 主按钮
<button className="bg-[#1890FF] text-white px-6 py-3 rounded-md hover:bg-[#40A9FF] transition-colors">
  立即采购
</button>

// 次级按钮
<button className="bg-white text-[#1890FF] border border-[#1890FF] px-6 py-3 rounded-md hover:bg-[#F0F8FF] transition-colors">
  加入进货单
</button>
```

**标签组件**：
```typescript
<span className="inline-block bg-[#F5F5F5] text-[#666666] px-3 py-1 rounded text-sm">
  普通商品
</span>
```

**价格显示**：
```typescript
<div className="flex items-baseline gap-2">
  <span className="text-2xl font-bold text-[#FF4D4F]">¥39</span>
  <span className="text-sm text-[#999999] line-through">¥199</span>
</div>
```

### 4.3 布局间距规范

```css
/* 统一间距变量 */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 12px;
--spacing-lg: 16px;
--spacing-xl: 24px;
--spacing-2xl: 32px;

/* 使用示例 */
gap-2  /* 8px */
gap-3  /* 12px */
gap-4  /* 16px */
gap-6  /* 24px */

p-4    /* padding: 16px */
px-6   /* padding-left/right: 24px */
py-3   /* padding-top/bottom: 12px */

mb-4   /* margin-bottom: 16px */
mt-6   /* margin-top: 24px */
```

### 4.4 字体规范

```css
/* 标题字号 */
--text-3xl: 24px;   /* 大标题 */
--text-2xl: 20px;   /* 中标题 */
--text-xl: 18px;    /* 小标题 */
--text-lg: 16px;    /* 正文大 */
--text-base: 14px;  /* 正文 */
--text-sm: 12px;    /* 辅助文字 */
--text-xs: 11px;    /* 极小文字 */

/* 字重 */
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* 行高 */
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

---

## 五、数据结构定义 📊

### 5.1 完整产品数据接口

```typescript
// 统一产品详情数据接口
interface ProductDetailData {
  // 基础信息（所有类型共有）
  id: string;
  name: string;
  subtitle: string;
  images: string[];
  category: string;
  productType: 'normal' | 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'local-life' | 'business-service';
  
  // 价格体系（所有类型共有）
  pricing: {
    bulkPurchase: {
      price: number;
      minQuantity: number;
      priceSteps?: { quantity: number; price: number; }[];
    };
    dropshipping: {
      price: number;
      minQuantity: number;
      shippingFee?: number;
    };
    cps: {
      price: number;
      commissionRate: number;
      commission: number;
      linkUrl?: string;
    };
    retailPrice: number;
  };
  
  // 评价信息
  rating: number;
  reviews: number;
  
  // 库存状态
  stock: {
    available: number;
    lowStockAlert: number;
    isInStock: boolean;
  };
  
  // 特定类型专属数据（根据productType动态）
  typeSpecificData: 
    | NormalProductData 
    | CrossBorderProductData 
    | CpsProductData 
    | KnowledgeProductData 
    | MedicineProductData 
    | LocalLifeProductData 
    | BusinessServiceData;
}

// 普通商品专属数据
interface NormalProductData {
  type: 'normal';
  specifications: {
    material: string;
    size: string;
    weight: string;
    colors: string[];
    [key: string]: any;
  };
  logistics: {
    origin: string;
    shippingFee: string;
    estimatedDelivery: string;
  };
}

// 跨境电商专属数据
interface CrossBorderProductData {
  type: 'cross-border';
  origin: {
    country: string;
    countryFlag: string;
  };
  warehouse: {
    location: string;
    inStock: boolean;
  };
  customs: {
    clearanceMethod: string;
    estimatedDays: string;
    taxRate: number;
  };
  certifications: {
    importLicense: boolean;
    originCert: boolean;
    qualityReport: boolean;
  };
}

// CPS分销专属数据
interface CpsProductData {
  type: 'cps';
  commission: {
    rate: number;
    amount: number;
    settlementCycle: string;
    withdrawMethod: string[];
  };
  supportedPlatforms: string[];
  materials: {
    posters: number;
    copywriting: number;
    videoScripts: number;
  };
}

// 知识付费专属数据
interface KnowledgeProductData {
  type: 'knowledge';
  course: {
    type: string;
    duration: string;
    lessons: number;
    updateStatus: string;
    validity: string;
  };
  instructor: {
    name: string;
    avatar: string;
    bio: string;
    students: number;
    rating: number;
  };
  outline: {
    chapter: string;
    lessons: { title: string; duration: string; }[];
  }[];
  trialVideo?: string;
}

// 药品保健专属数据
interface MedicineProductData {
  type: 'medicine';
  approval: {
    number: string;
    manufacturer: string;
    specification: string;
    validity: string;
  };
  ingredients: string[];
  effects: string[];
  contraindications: string[];
  usage: string;
  certifications: {
    productionLicense: boolean;
    gmpCert: boolean;
    qualityReport: boolean;
  };
}

// 本地生活专属数据
interface LocalLifeProductData {
  type: 'local-life';
  service: {
    type: string;
    storeName: string;
  };
  location: {
    address: string;
    lat: number;
    lng: number;
    phone: string;
  };
  businessHours: {
    weekday: string;
    weekend: string;
  };
  serviceContent: string[];
  booking: {
    availableDates: string[];
    timeSlots: string[];
  };
  storeImages: string[];
}

// 企业服务专属数据
interface BusinessServiceData {
  type: 'business-service';
  service: {
    name: string;
    provider: string;
  };
  pricingPlans: {
    period: 'monthly' | 'quarterly' | 'yearly';
    price: number;
    discount?: number;
  }[];
  deliveryMethod: string[];
  scope: string[];
  cases: {
    title: string;
    image: string;
    description: string;
  }[];
  contractTemplate?: string;
}
```

### 5.2 Mock数据示例

**普通商品Mock数据**：
```typescript
const mockNormalProduct: ProductDetailData = {
  id: 'P001',
  name: '智能温控保温杯 Pro Max',
  subtitle: '24h长效保温 | 智能显温 | 316不锈钢',
  images: [
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800',
    'https://images.unsplash.com/photo-1584300187210-4d0ca6d9c7d7?w=800',
    'https://images.unsplash.com/photo-1534057308160-1c6e0c1b1d5e?w=800',
  ],
  category: '家居生活',
  productType: 'normal',
  pricing: {
    bulkPurchase: {
      price: 39,
      minQuantity: 50,
      priceSteps: [
        { quantity: 50, price: 39 },
        { quantity: 100, price: 37 },
        { quantity: 200, price: 35 },
      ],
    },
    dropshipping: {
      price: 49,
      minQuantity: 1,
      shippingFee: 0,
    },
    cps: {
      price: 89,
      commissionRate: 30,
      commission: 26.7,
    },
    retailPrice: 199,
  },
  rating: 4.9,
  reviews: 12345,
  stock: {
    available: 9999,
    lowStockAlert: 100,
    isInStock: true,
  },
  typeSpecificData: {
    type: 'normal',
    specifications: {
      material: '316不锈钢',
      capacity: '500ml',
      colors: ['星空黑', '珍珠白', '玫瑰金'],
      size: '7cm x 7cm x 22cm',
      weight: '350g',
      insulationTime: '24小时',
    },
    logistics: {
      origin: '广东深圳',
      shippingFee: '满50件包邮',
      estimatedDelivery: '下单后3-5天',
    },
  },
};
```

---

## 六、实施步骤 🚀

### Phase 1: 通用组件开发（2天）

**Day 1**：
- [ ] 创建`SupplyMethodSelector.tsx`（供货方式选择器）
- [ ] 创建`BulkPriceSteps.tsx`（批发阶梯价）
- [ ] 创建`ProfitCalculator.tsx`（利润计算器）
- [ ] 创建`QuantitySelector.tsx`（数量选择器）

**Day 2**：
- [ ] 创建白色风格基础组件库
  - `WhiteCard.tsx`
  - `WhiteButton.tsx`
  - `WhiteTag.tsx`
  - `WhitePriceBox.tsx`
- [ ] 统一样式变量配置（Tailwind配置）

### Phase 2: 7种详情页开发（3-4天）

**Day 3**：
- [ ] `NormalProductDetail.tsx`（普通商品）
- [ ] `CrossBorderDetail.tsx`（跨境电商）

**Day 4**：
- [ ] `CpsProductDetail.tsx`（CPS分销）
- [ ] `KnowledgeProductDetail.tsx`（知识付费）

**Day 5**：
- [ ] `MedicineProductDetail.tsx`（药品保健）
- [ ] `LocalLifeDetail.tsx`（本地生活）

**Day 6**：
- [ ] `BusinessServiceDetail.tsx`（企业服务）
- [ ] 创建智能路由系统（根据productType渲染对应组件）

### Phase 3: Mock数据准备（1天）

**Day 7**：
- [ ] 为每种类型准备3个完整Mock数据
- [ ] 创建`productDetailMockData.ts`数据文件
- [ ] 集成到现有的产品数据生成器

### Phase 4: 集成与测试（1-2天）

**Day 8**：
- [ ] 将详情页集成到`MiniAgentPurchase.tsx`
- [ ] 测试所有7种类型的详情页
- [ ] 测试供货方式切换逻辑
- [ ] 测试价格计算准确性

**Day 9**（可选）：
- [ ] 性能优化（图片懒加载、代码分割）
- [ ] 细节调整（动画、交互优化）
- [ ] 完整测试流程

---

## 七、关键技术点 ⚙️

### 7.1 供货方式价格联动

```typescript
// 价格联动Hook
function useSupplyMethodPricing(pricing: ProductPricing) {
  const [selectedMethod, setSelectedMethod] = useState<'bulk' | 'dropship' | 'cps'>('bulk');
  const [quantity, setQuantity] = useState(pricing.bulkPurchase.minQuantity);
  
  // 计算当前价格
  const currentPrice = useMemo(() => {
    if (selectedMethod === 'bulk') {
      // 根据数量查找阶梯价格
      const step = pricing.bulkPurchase.priceSteps?.findLast(
        s => quantity >= s.quantity
      );
      return step?.price || pricing.bulkPurchase.price;
    }
    if (selectedMethod === 'dropship') {
      return pricing.dropshipping.price;
    }
    return pricing.cps.price;
  }, [selectedMethod, quantity, pricing]);
  
  // 计算总成本
  const totalCost = useMemo(() => {
    if (selectedMethod === 'cps') return 0; // CPS无成本
    return currentPrice * quantity;
  }, [currentPrice, quantity, selectedMethod]);
  
  // 计算利润
  const profit = useMemo(() => {
    if (selectedMethod === 'cps') {
      return pricing.cps.commission * quantity;
    }
    return (pricing.retailPrice - currentPrice) * quantity;
  }, [selectedMethod, currentPrice, quantity, pricing]);
  
  return {
    selectedMethod,
    setSelectedMethod,
    quantity,
    setQuantity,
    currentPrice,
    totalCost,
    profit,
  };
}
```

### 7.2 类型判断与动态渲染

```typescript
// 智能路由组件
function ProductDetailRouter({ productData }: { productData: ProductDetailData }) {
  const DetailComponent = useMemo(() => {
    switch (productData.productType) {
      case 'normal':
        return NormalProductDetail;
      case 'cross-border':
        return CrossBorderDetail;
      case 'cps':
        return CpsProductDetail;
      case 'knowledge':
        return KnowledgeProductDetail;
      case 'medicine':
        return MedicineProductDetail;
      case 'local-life':
        return LocalLifeDetail;
      case 'business-service':
        return BusinessServiceDetail;
      default:
        return NormalProductDetail; // 默认使用普通商品
    }
  }, [productData.productType]);
  
  return <DetailComponent productData={productData} />;
}
```

### 7.3 最低起订量校验

```typescript
// 数量选择器校验
function QuantitySelector({ supplyMethod, pricing, value, onChange }) {
  const minQty = useMemo(() => {
    if (supplyMethod === 'bulk') return pricing.bulkPurchase.minQuantity;
    if (supplyMethod === 'dropship') return pricing.dropshipping.minQuantity;
    return 0;
  }, [supplyMethod, pricing]);
  
  const handleChange = (newValue: number) => {
    if (newValue < minQty) {
      toast.error(`最低起订量为 ${minQty} 件`);
      onChange(minQty);
    } else {
      onChange(newValue);
    }
  };
  
  return (
    <div className="flex items-center gap-4">
      <button onClick={() => handleChange(value - 1)}>-</button>
      <input 
        type="number" 
        value={value} 
        onChange={(e) => handleChange(Number(e.target.value))}
        min={minQty}
      />
      <button onClick={() => handleChange(value + 1)}>+</button>
      <span className="text-sm text-gray-500">最低 {minQty} 件</span>
    </div>
  );
}
```

---

## 八、验收标准 ✅

### 8.1 功能完整性
- [ ] 7种产品类型详情页均已实现
- [ ] 供货方式选择器功能正常
- [ ] 价格阶梯计算准确
- [ ] 利润计算器实时计算正确
- [ ] 最低起订量校验生效
- [ ] 各类型专属内容正常显示

### 8.2 UI一致性
- [ ] 所有页面统一白色简洁风格
- [ ] 颜色使用符合设计规范
- [ ] 间距、字号、圆角统一
- [ ] 按钮、卡片、标签样式一致

### 8.3 交互流畅性
- [ ] 供货方式切换流畅
- [ ] 价格变化实时响应
- [ ] 图片加载流畅（懒加载）
- [ ] 无明显卡顿

### 8.4 数据准确性
- [ ] 批发阶梯价计算正确
- [ ] 利润率计算准确
- [ ] CPS佣金计算准确
- [ ] 总成本计算准确

---

## 九、后续扩展建议 💡

### 9.1 增强功能
- 商品对比功能（最多5个）
- 批量加购物车
- 商品收藏与历史浏览
- AR试穿/试用（本地生活类）

### 9.2 数据打通
- 与后端API对接
- 实时库存同步
- 价格自动更新
- 订单状态同步

### 9.3 AI辅助
- AI推荐最优供货方式
- AI生成商品描述
- AI智能定价建议

---

## 十、审核问题清单 ❓

请您审核以下关键点：

### 核心逻辑确认
1. ✅ **价格阶梯逻辑**：囤货（批发）< 一件代发 < CPS，是否符合您的业务模型？
2. ✅ **起订量设置**：批发通常50件起订，一件代发1件起订，是否合理？
3. ✅ **CPS无囤货**：CPS推广模式不需要囤货，只显示推广链接生成，是否正确？
4. ✅ **知识付费/本地生活/企业服务**：这三类是否也支持批发模式？还是只支持一件代发和CPS？

### UI/UX确认
5. ✅ **白色简洁风格**：设计稿中的色彩系统和组件样式是否符合预期？
6. ✅ **供货方式选择器位置**：放在商品基本信息下方，专属内容区上方，是否合理？
7. ✅ **利润计算器**：是否需要显示在详情页？还是只在加入购物车后显示？

### 功能范围确认
8. ✅ **跨境电商关税**：是否需要自动计算关税？税率如何获取？
9. ✅ **本地生活预约**：是否需要实现真实的预约功能？还是只展示预约入口？
10. ✅ **CPS推广链接**：是否需要真实生成？还是Mock展示？

### 数据准备确认
11. ✅ **Mock数据数量**：每种类型3个Mock数据是否足够？
12. ✅ **图片资源**：是否使用Unsplash？还是您会提供真实图片？

---

**请您逐项审核后，告诉我：**
1. 哪些地方需要调整？
2. 是否有理解偏差？
3. 确认无误后即可开始实施！

---

*修订版方案生成时间：2026-04-15*  
*状态：等待审核 ⏳*
