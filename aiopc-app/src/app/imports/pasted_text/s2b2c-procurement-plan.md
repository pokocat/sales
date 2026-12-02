# 🛒 S2B2C进货采购系统 - 超级详细完整版方案

## 📋 目录

1. [系统定位与角色关系](#系统定位与角色关系)
2. [核心价格体系与激励机制](#核心价格体系与激励机制)
3. [完整业务流程](#完整业务流程)
4. [页面架构与功能模块](#页面架构与功能模块)
5. [关键业务逻辑](#关键业务逻辑)
6. [数据结构设计](#数据结构设计)
7. [用户界面设计规范](#用户界面设计规范)
8. [技术实现要点](#技术实现要点)
9. [业务规则与限制](#业务规则与限制)
10. [典型使用场景](#典型使用场景)

---

## 一、系统定位与角色关系

### 1.1 系统定位

**S2B2C进货采购系统**是Boss养成式多项目生态中的**核心交易中枢**，连接供应链端（平台/供应商）和代理商，为代理提供选品、进货、库存管理的一站式解决方案。

### 1.2 角色关系图

```
┌──────────────────────────────────────────────────────┐
│                  【平台/供应商】                      │
│                      (上家)                           │
│  ├─ 提供商品                                         │
│  ├─ 设置价格体系（批量价/代发价）                    │
│  ├─ 提供一件代发履约服务                             │
│  └─ 管理库存和物流                                   │
└─────────────────┬────────────────────────────────────┘
                  │
                  │ 供应商品、价格、履约能力
                  ↓
┌──────────────────────────────────────────────────────┐
│              【进货采购系统】                         │
│                 (交易中枢)                            │
│  ├─ 选品商城（商品展示）                             │
│  ├─ 进货清单（采购管理）                             │
│  ├─ 采购订单（交易记录）                             │
│  └─ 云仓库存（库存管理）                             │
└─────────────────┬────────────────────────────────────┘
                  │
                  │ 提供商品选择、进货便利、库存管理
                  ↓
┌──────────────────────────────────────────────────────┐
│                【代理商/Boss】                        │
│                    (我)                               │
│  ├─ 浏览选品                                         │
│  ├─ 决策囤货（可选）                                 │
│  ├─ 管理库存                                         │
│  ├─ 上架到小店                                       │
│  └─ 决定履约方式                                     │
└─────────────────┬────────────────────────────────────┘
                  │
                  │ 零售销售
                  ↓
┌──────────────────────────────────────────────────────┐
│               【终端客户】                            │
│              (零售消费者)                             │
│  └─ 从代理小店购买                                   │
└──────────────────────────────────────────────────────┘
```

### 1.3 关键定位说明

1. **非强制囤货**：代理可以选择收藏商品而不囤货，零库存起步
2. **价格激励囤货**：通过批量价和代发价的差异，激励代理囤货
3. **灵活履约决策**：客户下单后才决定履约方式（库存发货/上家代发/先补货）
4. **多业态融合**：同时支持实体商品、知识付费、数字资产等多种商品形态

---

## 二、核心价格体系与激励机制

### 2.1 价格层级体系

```
【完整价格链路】

1️⃣ 供应商成本价 ¥40
   └─ 供应商的采购/生产成本

2️⃣ 批量囤货价 ¥65（低价）✅
   └─ 代理批量采购（≥10件）到云仓的价格
   └─ 激励机制：囤货可享受低价

3️⃣ 单件代发价 ¥89（高价）⚠️
   └─ 代理零库存，客户下单后临时向上家采购1件的价格
   └─ 激励机制：不囤货则成本高

4️⃣ 建议零售价 ¥128
   └─ 平台给代理的零售定价建议
   └─ 代理可自主调整

5️⃣ 代理实际零售价 ¥128-¥158
   └─ 代理在自己小店的售价
   └─ 完全自主定价

6️⃣ 给下级代理的分销价 ¥96（零售价的75%）
   └─ 代理给下级的批发价
   └─ 构建分销体系
```

### 2.2 利润对比表

| 履约方式           | 成本 | 零售价 | 利润 | 毛利率 | 时间成本 | 综合评价          |
| ------------------ | ---- | ------ | ---- | ------ | -------- | ----------------- |
| **从我的库存发货** | ¥65  | ¥128   | ¥63  | 49.2%  | 0天      | ⭐⭐⭐⭐⭐ 最优   |
| **上家单件代发**   | ¥89  | ¥128   | ¥39  | 30.5%  | 1-2天    | ⭐⭐⭐ 利润低     |
| **先补货再发货**   | ¥65  | ¥128   | ¥63  | 49.2%  | 2-3天    | ⭐⭐⭐⭐ 延迟发货 |

**利润差异：**

- 囤货发货 vs 单件代发：每件多赚 **¥24**（利润差38.2%）
- 100件订单差异：囤货多赚 **¥2,400**

### 2.3 批量价格阶梯（激励大量囤货）

```
【进货数量越多，单价越低】

进货数量          单价       总成本      相比单件代发
1-9件         →  ¥89     →  ¥89-¥801   →  标准价
10-99件       →  ¥65     →  ¥650-¥6435 →  省27%（¥240-¥2,376）
100-499件     →  ¥60     →  ¥6,000-¥29,940 → 省33%（¥2,900-¥14,505）
500-999件     →  ¥55     →  ¥27,500-¥54,945 → 省38%（¥17,000-¥33,966）
1000件+       →  ¥50     →  ¥50,000+   →  省44%（¥39,000+）

【激励效果】
- 10件起批：立即节省27%成本
- 100件批量：每件多赚¥29
- 1000件+：每件多赚¥39，利润最大化
```

### 2.4 核心激励机制

#### 2.4.1 经济激励

```
【囤货带来的直接收益】

场景：月销100件

方案A：零库存，全部单件代发
├─ 成本：¥89 × 100件 = ¥8,900
├─ 收入：¥128 × 100件 = ¥12,800
└─ 利润：¥3,900（毛利30.5%）

方案B：一次性囤货100件
├─ 成本：¥60 × 100件 = ¥6,000
├─ 收入：¥128 × 100件 = ¥12,800
└─ 利润：¥6,800（毛利53.1%）

【对比】
- 囤货方案利润：¥6,800
- 代发方案利润：¥3,900
- 利润差：¥2,900（多赚74%）
- ROI提升：从43.8% → 113.3%
```

#### 2.4.2 发货速度激励

```
【履约时效对比】

从我的云仓发货：
├─ 订单确认：即时
├─ 拣货打包：2小时内
├─ 发货时效：当天发出
├─ 客户收货：1-2天
└─ 客户满意度：⭐⭐⭐⭐⭐

上家代发：
├─ 订单确认：即时
├─ 递交上家：需要1-4小时
├─ 上家处理：4-12小时
├─ 发货时效：次日或第三天
├─ 客户收货：2-4天
└─ 客户满意度：⭐⭐⭐⭐（相对较低）

【竞争力提升】
- 发货快 → 好评多 → 复购高
- 自控物流 → 包装品质可控 → 品牌形象好
```

#### 2.4.3 系统提示激励

系统在关键节点通过UI设计和文案引导囤货：

```
【收藏夹页面】
⚠️ 当前库存：0件（未囤货）
💡 提示：批量进货可节省27%成本，每件多赚¥24
[立即囤货到云仓] ← 高亮按钮

【客户下单时】
⚠️ 选项B：上家代发
    成本：¥89  利润：¥39  ⚠️ 少赚¥24
    建议：补货10件到云仓，后续订单可多赚¥24/件

【库存预警】
⚠️ 库存仅剩5件，低于预警线！
💰 建议补货：一次性补货50件，节省¥1,200成本
[立即补货]
```

---

## 三、完整业务流程

### 3.1 总流程图

```
【代理从选品到交付的完整链路】

阶段1: 选品阶段
┌─────────────────────────────────────────┐
│  1. 浏览选品商城                        │
│  2. 查看商品详情（价格对比）            │
│  3. 对比批量价 vs 代发价                │
│  4. 决策：收藏 or 立即进货？            │
└─────────┬───────────────────────────────┘
          │
          ├─ 选项A：收藏到进货清单（不囤货）
          │   └─ 零成本，灵活测试市场
          │
          └─ 选项B：立即批量进货到云仓（囤货）
              └─ 支付成本，锁定低价

↓

阶段2: 库存管理阶段
┌─────────────────────────────────────────┐
│  进货清单 - 已采购                      │
│  ├─ 查看库存数量                        │
│  ├─ 设置零售价                          │
│  ├─ 决定上架/下架                       │
│  └─ 监控库存预警                        │
└─────────┬───────────────────────────────┘
          │
          └─ 上架到我的小店

↓

阶段3: 客户下单阶段（核心决策点）⭐
┌─────────────────────────────────────────┐
│  客户在我的小店下单 1件                 │
│  └─ 触发【订单履约决策】                │
└─────────┬───────────────────────────────┘
          │
          ↓
┌─────────────────────────────────────────┐
│     【订单履约决策弹窗】                │
│                                         │
│  我的库存：50件 ✅                      │
│                                         │
│  ✅ 选项A：从我的库存发货【推荐】       │
│     成本：¥65  利润：¥63（49%）        │
│     发货：立即发货                      │
│                                         │
│  ⚠️ 选项B：上家代发                     │
│     成本：¥89  利润：¥39（30%）⚠️      │
│     少赚：¥24/件                        │
│                                         │
│  🔄 选项C：先补货10件再发               │
│     成本：¥65  利润：¥63（49%）        │
│     延迟：2-3天                         │
│                                         │
│  [确认选择]                             │
└─────────┬───────────────────────────────┘
          │
          ├─ 选择A → 扣减库存1件 → 立即发货
          ├─ 选择B → 递交订单给上家 → 上家发货
          └─ 选择C → 补货请求 → 等待到货 → 发货

↓

阶段4: 履约交付阶段
┌─────────────────────────────────────────┐
│  物流发出 → 客户收货 → 确认收货        │
│  └─ 利润结算 → 库存更新                │
└─────────────────────────────────────────┘

↓

阶段5: 复盘优化阶段
┌─────────────────────────────────────────┐
│  ├─ 查看销售数据                        │
│  ├─ 分析履约方式占比                    │
│  ├─ 对比不同方式的利润                  │
│  └─ 优化库存策略（增加囤货）            │
└─────────────────────────────────────────┘
```

### 3.2 分阶段详细流程

#### 阶段1：选品与囤货决策

**场景：** 代理在选品商城发现一款补水面膜

```
步骤1: 查看商品详情
┌──────────────────────────────────────┐
│ 补水保湿紧致面膜 5片装               │
├──────────────────────────────────────┤
│ 🏷️ 价格对比：                       │
│   ├─ 批量进货：¥65/件（≥10件）✅    │
│   │   └─ 一次性采购10件=¥650        │
│   └─ 单件代发：¥89/件 ⚠️            │
│                                      │
│ 💵 建议零售价：¥128                 │
│                                      │
│ 📊 利润对比：                        │
│   ├─ 囤货毛利：49.2%（¥63/件）✅    │
│   └─ 代发毛利：30.5%（¥39/件）⚠️   │
│                                      │
│ 💡 囤货优势：每件多赚¥24             │
│    10件订单可多赚¥240               │
│                                      │
│ 📦 供应商：快仓供应链                │
│ 🚚 支持一件代发                      │
│ 📍 库存：9999+                       │
└──────────────────────────────────────┘

步骤2: 决策点
┌──────────────────┬──────────────────┐
│ 选项A：收藏      │ 选项B：立即进货  │
├──────────────────┼──────────────────┤
│ 成本：¥0         │ 成本：¥650（10件）│
│ 风险：无         │ 风险：滞销        │
│ 利润：30.5%      │ 利润：49.2%       │
│ 适合：测试市场   │ 适合：有信心      │
└──────────────────┴──────────────────┘

步骤3A: 如果选择"收藏"
├─ 商品进入【进货清单-收藏夹】
├─ 我的库存：0件
├─ 状态：可上架销售（但订单需代发）
└─ 可随时批量进货

步骤3B: 如果选择"立即进货"
├─ 选择数量：10件（起批量）
├─ 支付：¥650
├─ 商品进入【进货清单-已采购】
├─ 我的库存：10件
├─ 2-3天到达云仓
└─ 到货后可立即销售
```

#### 阶段2：库存管理与上架

**场景：** 代理管理已采购商品

```
进货清单 - 已采购
┌─────────────────────────────────────┐
│ 补水保湿面膜                        │
├─────────────────────────────────────┤
│ 📦 我的库存：10件 ✅                │
│ 💰 进货成本：¥65/件（批量价）       │
│ 💵 我的零售价：¥128 [可修改]       │
│ 📊 毛利：¥63/件（49.2%）            │
│                                     │
│ 📈 销售数据：                       │
│   ├─ 已售：0件                      │
│   └─ 累计利润：¥0                   │
│                                     │
│ ⚠️ 库存预警线：3件（可修改）        │
│ ✅ 状态：已上架                     │
│                                     │
│ 操作：                              │
│ [补货] [调价] [下架] [查看详情]    │
└─────────────────────────────────────┘

上架操作：
├─ 点击"上架"按钮
├─ 自动同步到【我的小店】
├─ 设置库存显示（显示实际库存 or 虚拟库存）
└─ 客户可见可购买
```

#### 阶段3：订单履约决策（关键业务逻辑）⭐

**场景：** 客户在代理小店下单1件面膜，支付¥128

```
触发时机：客户支付成功后立即弹窗

┌──────────────────────────────────────────────┐
│  🎉 您收到新订单！                           │
├──────────────────────────────────────────────┤
│  商品：补水保湿面膜 × 1件                    │
│  客户支付：¥128                              │
│  收货地址：上海市浦东新区XX路XX号           │
│                                              │
│  请选择履约方式：                            │
├──────────────────────────────────────────────┤
│  ✅ 方案A：从我的云仓发货【推荐】            │
│     📦 库存：10件 → 9件                      │
│     💰 成本：¥65（囤货价）                   │
│     💵 利润：¥63（毛利49.2%）                │
│     🚀 发货：2小时内发出，1-2天送达          │
│     ⭐ 优势：利润高、发货快、客户满意度高    │
│                                              │
│     [选择此方案] ← 默认推荐                  │
├──────────────────────────────────────────────┤
│  ⚠️ 方案B：递交订单给上家代发                │
│     📦 不占用我的库存                        │
│     💰 成本：¥89（单件代发价）               │
│     💵 利润：¥39（毛利30.5%）                │
│     ⚠️ 少赚：¥24/件（利润减少38.1%）         │
│     🚚 发货：上家处理，2-4天送达             │
│     ❌ 劣势：利润低、发货慢、无法自控物流    │
│                                              │
│     💡 建议：及时补货到云仓，后续订单可多赚  │
│                                              │
│     [选择此方案]                             │
├──────────────────────────────────────────────┤
│  🔄 方案C：先补货到云仓再发货                │
│     📦 批量补货：10件（¥650）                │
│     💰 成本：¥65（囤货价）                   │
│     💵 利润：¥63（毛利49.2%）                │
│     ⏰ 发货延迟：2-3天（等待补货到仓）       │
│     💡 适合：库存紧张但想保持高利润          │
│                                              │
│     [选择此方案]                             │
└──────────────────────────────────────────────┘

决策逻辑树：

我的库存 > 0？
├─ YES（有库存10件）
│  ├─ 推荐：方案A（从库存发货）
│  ├─ 备选：方案B（上家代发）← 但系统明确提示少赚
│  └─ 备选：方案C（先补货）← 适合库存即将耗尽
│
└─ NO（库存为0）
   ├─ 只能：方案B（上家代发）
   └─ 或者：方案C（先补货再发）← 延迟发货
```

**执行流程：**

**如果选择方案A（从库存发货）：**

```
1. 系统扣减库存：10件 → 9件
2. 生成发货单：订单号、收货地址
3. 通知云仓拣货打包
4. 2小时内发出物流
5. 更新订单状态：已发货
6. 利润结算：¥63计入收益
7. 库存监控：如果≤3件，触发补货提醒
```

**如果选择方案B（上家代发）：**

```
1. 不扣减我的库存（保持10件）
2. 生成代发订单
3. 递交订单给上家：
   ├─ 订单号
   ├─ 收货地址（客户地址）
   ├─ 支付成本：¥89
   └─ 发货要求：48小时内
4. 上家确认接单
5. 上家发货
6. 更新订单状态：代发中
7. 利润结算：¥39计入收益（比方案A少¥24）
8. 系统提示：建议补货到云仓，避免后续利润损失
```

**如果选择方案C（先补货再发）：**

```
1. 暂停订单发货
2. 生成补货申请：
   ├─ 补货数量：10件（或自定义）
   ├─ 补货成本：¥650
   ├─ 到货时间：2-3天
3. 支付补货费用
4. 等待补货到仓
5. 到货后自动发货
6. 库存更新：10件 → 10+10-1=19件
7. 利润结算：¥63计入收益
8. 客户提示：因补货延迟，赠送优惠券
```

#### 阶段4：数据分析与优化

**场景：** 销售一段时间后查看数据

```
【我的销售数据分析】

商品：补水保湿面膜
统计周期：最近30天

销售总览：
├─ 总订单：50件
├─ 总营收：¥6,400
├─ 总成本：¥3,400
├─ 总利润：¥3,000
└─ 平均毛利率：46.9%

履约方式分布：
├─ 从库存发货：35件（70%）
│   ├─ 成本：¥65 × 35 = ¥2,275
│   ├─ 收入：¥128 × 35 = ¥4,480
│   └─ 利润：¥2,205（毛利49.2%）
│
├─ 上家代发：15件（30%）
│   ├─ 成本：¥89 × 15 = ¥1,335
│   ├─ 收入：¥128 × 15 = ¥1,920
│   └─ 利润：¥585（毛利30.5%）
│
└─ 先补货再发：0件

【利润损失分析】⚠️
如果全部从库存发货（不代发）：
├─ 成本：¥65 × 50 = ¥3,250
├─ 收入：¥128 × 50 = ¥6,400
├─ 利润：¥3,150
└─ 实际少赚：¥150（因15件代发导致）

【优化建议】💡
1. 提高库存水平：当前平均库存7件，建议保持15-20件
2. 设置自动补货：库存≤5件时自动补货10件
3. 预测未来需求：基于销售趋势，建议下月初囤货30件
4. 预期收益提升：如执行建议，下月利润可增加25%
```

---

## 四、页面架构与功能模块

### 4.1 整体架构

```
【进货采购系统】
├─ Tab 1: 选品商城 🛍️
│   ├─ 商品展示（网格/列表）
│   ├─ 筛选和搜索
│   ├─ 价格对比展示
│   ├─ 收藏和加入进货车
│   └─ 商品详情页
│
├─ Tab 2: 进货清单 📋（核心）⭐
│   ├─ 子Tab 2.1: 收藏夹 💝
│   │   ├─ 预选商品展示
│   │   ├─ 价格对比提示
│   │   ├─ 囤货激励文案
│   │   └─ 批量进货操作
│   │
│   ├─ 子Tab 2.2: 已采购 📦
│   │   ├─ 库存统计卡
│   │   ├─ 筛选器（全部/已上架/已下架/库存预警）
│   │   ├─ 商品库存列表
│   │   ├─ 上架/下架操作
│   │   ├─ 补货操作
│   │   └─ 定价管理
│   │
│   └─ 子Tab 2.3: 全部 📊
│       ├─ 收藏夹分组
│       └─ 已采购分组
│
└─ Tab 3: 采购订单 📜
    ├─ 订单列表
    ├─ 履约方式统计
    ├─ 利润分析
    └─ 订单详情
```

### 4.2 Tab2 进货清单详细设计

#### 4.2.1 收藏夹（Favorites）

**功能定位：** 商品预选池，未囤货的意向商品

**界面结构：**

```
┌────────────────────────────────────────────────┐
│  📌 进货清单 > 收藏夹                          │
├────────────────────────────────────────────────┤
│  [收藏夹] [已采购] [全部]                      │
│   ━━━━                                         │
├────────────────────────────────────────────────┤
│                                                │
│  💡 我的预选商品                               │
│  从选品商城挑选的心仪商品，共5款优选           │
│                                                │
├────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────┐ │
│  │ [图]  补水保湿面膜                        │ │
│  │       美妆护肤 · 跨境电商                 │ │
│  │                                           │ │
│  │       🏷️ 价格对比：                       │ │
│  │       批量进货：¥65/件（≥10件）✅        │ │
│  │       单件代发：¥89/件 ⚠️                │ │
│  │                                           │ │
│  │       💵 零售价：¥128                     │ │
│  │       囤货毛利：49%  代发毛利：30%        │ │
│  │                                           │ │
│  │       ⚠️ 当前库存：0件（未囤货）          │ │
│  │       💡 客户下单时需单件代发（利润低）   │ │
│  │                                           │ │
│  │       📦 快仓供应链  🚚 支持一件代发     │ │
│  │                                           │ │
│  │       [💔 取消收藏]  [🛒 批量进货到云仓] │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  [更多商品卡片...]                             │
│                                                │
├────────────────────────────────────────────────┤
│  空状态（无收藏时）：                          │
│  ┌──────────────────────────────────────────┐ │
│  │         ✨                                │ │
│  │     暂无预选商品                          │ │
│  │  去选品中心挑选心仪商品吧~                │ │
│  │  [去选品商城 →]                           │ │
│  └──────────────────────────────────────────┘ │
└────────────────────────────────────────────────┘
```

**关键数据展示：**

| 字段     | 说明           | 示例                   |
| -------- | -------------- | ---------------------- |
| 商品名称 | 完整标题       | 补水保湿紧致面膜 5片装 |
| 商品图片 | 主图           | 200x200px              |
| 分类标签 | 品类+项目      | 美妆护肤 · 跨境电商    |
| 批量价   | ≥10件的单价    | ¥65/件 ✅              |
| 代发价   | 单件代发单价   | ¥89/件 ⚠️              |
| 零售价   | 建议售价       | ¥128                   |
| 囤货毛利 | 批量价的利润率 | 49%                    |
| 代发毛利 | 代发价的利润率 | 30%                    |
| 库存状态 | 我的库存数量   | 0件（未囤货）⚠️        |
| 供应商   | 货源名称       | 快仓供应链             |
| 代发支持 | 是否支持代发   | 🚚 支持一件代发        |

**交互操作：**

1. **取消收藏**：从收藏夹移除
2. **批量进货到云仓**：
   - 点击后弹窗
   - 选择数量（默认10件起批）
   - 显示总价（如10件=¥650）
   - 确认支付
   - 进入【已采购】tab

#### 4.2.2 已采购（Purchased）

**功能定位：** 我的云仓库存管理后台

**界面结构：**

```
┌────────────────────────────────────────────────┐
│  📌 进货清单 > 已采购                          │
├────────────────────────────────────────────────┤
│  [收藏夹] [已采购] [全部]                      │
│           ━━━━                                 │
├────────────────────────────────────────────────┤
│  ┌──────────┬──────────┬──────────┐           │
│  │ 已上架   │ 已下架   │ 库存总值 │           │
│  │   3款    │   2款    │ ¥2.1K    │           │
│  └──────────┴──────────┴──────────┘           │
├────────────────────────────────────────────────┤
│  [全部] [已上架] [已下架] [库存预警]          │
│   ━━━━                                         │
├────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────┐ │
│  │ [图]  补水保湿面膜                        │ │
│  │       美妆护肤 · 项目A                    │ │
│  │                                           │ │
│  │       进货价 ¥65  |  零售价 ¥128         │ │
│  │       毛利 49%                            │ │
│  │                                           │ │
│  │       📦 我的库存：50件 ✅                │ │
│  │       ✅ 已上架  |  采购：2024-03-20      │ │
│  │                                           │ │
│  │       [补货] [下架] [查看详情]            │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │ [图]  智能电动牙刷                        │ │
│  │       生活电器 · 项目B                    │ │
│  │                                           │ │
│  │       进货价 ¥89  |  零售价 ¥178         │ │
│  │       毛利 50%                            │ │
│  │                                           │ │
│  │       📦 我的库存：50件 ✅                │ │
│  │       ⚠️ 已下架  |  采购：2024-03-22      │ │
│  │                                           │ │
│  │       [补货] [上架] [查看详情]            │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │ [图]  无线蓝牙耳机                        │ │
│  │       数码配件 · 项目C                    │ │
│  │                                           │ │
│  │       进货价 ¥128  |  零售价 ¥256        │ │
│  │       毛利 50%                            │ │
│  │                                           │ │
│  │       📦 我的库存：3件 ⚠️                 │ │
│  │       ⚠️ 库存预警：低于安全线！           │ │
│  │       ✅ 已上架  |  采购：2024-03-18      │ │
│  │                                           │ │
│  │       [立即补货] [下架] [查看详情]        │ │
│  └──────────────────────────────────────────┘ │
└────────────────────────────────────────────────┘
```

**顶部统计卡：**

```
┌──────────┬──────────┬──────────┐
│ 已上架   │ 已下架   │ 库存总值 │
├──────────┼──────────┼──────────┤
│   3款    │   2款    │ ¥2.1K    │
│  ✅ +2   │  ⚠️ +1   │  📈 +5%  │
└──────────┴──────────┴──────────┘
```

**筛选器：**

| 筛选项   | 说明             | 显示条件              |
| -------- | ---------------- | --------------------- |
| 全部     | 所有已采购商品   | 无条件                |
| 已上架   | 在小店展示的商品 | onShelf = true        |
| 已下架   | 暂不展示的商品   | onShelf = false       |
| 库存预警 | 库存低于预警线   | stock ≤ lowStockAlert |

**商品卡片信息：**

| 字段     | 说明                   | 交互     |
| -------- | ---------------------- | -------- |
| 进货价   | 我的采购成本           | 不可修改 |
| 零售价   | 我的售价               | 可修改   |
| 毛利率   | (零售价-进货价)/零售价 | 自动计算 |
| 我的库存 | 云仓可用库存           | 实时更新 |
| 上架状态 | 是否在小店展示         | 可切换   |
| 采购时间 | 首次进货日期           | 只读     |

**操作按钮：**

1. **补货**：
   - 弹出补货弹窗
   - 选择数量（默认10件起批）
   - 显示价格（批量价）
   - 确认后增加库存

2. **上架/下架**：
   - 一键切换上架状态
   - 上架后同步到小店
   - 下架后小店不可见

3. **查看详情**：
   - 跳转到库存详情页
   - 显示销售数据、利润分析等

#### 4.2.3 全部（All）

**功能定位：** 聚合视图，快速浏览所有相关商品

**界面结构：**

```
┌────────────────────────────────────────────────┐
│  📌 进货清单 > 全部                            │
├────────────────────────────────────────────────┤
│  [收藏夹] [已采购] [全部]                      │
│                     ━━━━                       │
├────────────────────────────────────────────────┤
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  📚 收藏夹（5款）                              │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │ [图]  补水保湿面膜                        │ │
│  │       进货价 ¥65  |  零售价 ¥128         │ │
│  │       囤货毛利 49%  代发毛利 30%          │ │
│  │       ⚠️ 未囤货  🔵 收藏中               │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  [更多收藏商品...]                             │
│                                                │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  📦 已采购（12款）                             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │ [图]  智能电动牙刷                        │ │
│  │       进货价 ¥89  |  库存 50件           │ │
│  │       毛利 50%                            │ │
│  │       ✅ 已上架  📦 有库存                │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │ [图]  无线蓝牙耳机                        │ │
│  │       进货价 ¥128  |  库存 3件 ⚠️        │ │
│  │       毛利 50%                            │ │
│  │       ✅ 已上架  ⚠️ 库存预警              │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  [更多已采购商品...]                           │
└────────────────────────────────────────────────┘
```

**分组显示逻辑：**

1. **收藏夹分组**：
   - 显示所有未囤货的商品
   - 强调"收藏中"状态
   - 突出价格对比

2. **已采购分组**：
   - 显示所有有库存的商品
   - 强调上架状态和库存数量
   - 突出库存预警

### 4.3 关键弹窗设计

#### 4.3.1 订单履约决策弹窗

这是整个系统最核心的交互弹窗，决定了代理的利润！

**触发时机：** 客户在代理小店下单并支付成功后立即弹出

**弹窗结构：**

```
┌─────────────────────────────────────────────────┐
│  🎉 恭喜！您收到新订单                           │
├─────────────────────────────────────────────────┤
│  订单号：#202404051234                           │
│  下单时间：2024-04-05 14:32                     │
├─────────────────────────────────────────────────┤
│  商品信息：                                     │
│  [图] 补水保湿面膜 × 1件                        │
│  客户支付：¥128                                 │
│  收货地址：上海市浦东新区XX路XX号               │
├─────────────────────────────────────────────────┤
│  请选择履约方式：                               │
├─────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────┐ │
│  │ ✅ 方案A：从我的云仓发货【系统推荐】      │ │
│  ├───────────────────────────────────────────┤ │
│  │ 💰 成本明细：                             │ │
│  │    ├─ 商品成本：¥65（批量囤货价）        │ │
│  │    ├─ 物流成本：¥0（云仓包邮）           │ │
│  │    └─ 总成本：¥65                        │ │
│  │                                           │ │
│  │ 💵 利润分析：                             │ │
│  │    ├─ 客户支付：¥128                     │ │
│  │    ├─ 实际利润：¥63                      │ │
│  │    └─ 毛利率：49.2% ✅                   │ │
│  │                                           │ │
│  │ 📦 库存变化：                             │ │
│  │    └─ 我的库存：10件 → 9件               │ │
│  │                                           │ │
│  │ 🚀 发货时效：                             │ │
│  │    ├─ 拣货打包：2小时内                  │ │
│  │    ├─ 发货时间：今天发出                 │ │
│  │    └─ 预计送达：1-2天                    │ │
│  │                                           │ │
│  │ ⭐ 综合优势：                             │ │
│  │    ✅ 利润最高（比代发多赚¥24）          │ │
│  │    ✅ 发货最快（客户满意度高）           │ │
│  │    ✅ 可控物流（品牌形象好）             │ │
│  │                                           │ │
│  │    [✅ 确认从库存发货] ← 高亮推荐        │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │ ⚠️ 方案B：递交订单给上家代发              │ │
│  ├───────────────────────────────────────────┤ │
│  │ 💰 成本明细：                             │ │
│  │    ├─ 商品成本：¥89（单件代发价）⚠️      │ │
│  │    ├─ 物流成本：¥0（上家包邮）           │ │
│  │    └─ 总成本：¥89                        │ │
│  │                                           │ │
│  │ 💵 利润分析：                             │ │
│  │    ├─ 客户支付：¥128                     │ │
│  │    ├─ 实际利润：¥39 ⚠️                   │ │
│  │    ├─ 毛利率：30.5%（低）                │ │
│  │    └─ ⚠️ 少赚：¥24/件（利润减少38.1%）   │ │
│  │                                           │ │
│  │ 📦 库存变化：                             │ │
│  │    └─ 不占用我的库存（保持10件）         │ │
│  │                                           │ │
│  │ 🚚 发货时效：                             │ │
│  │    ├─ 递交上家：1-4小时                  │ │
│  │    ├─ 上家处理：4-12小时                 │ │
│  │    ├─ 发货时间：明天或后天               │ │
│  │    └─ 预计送达：2-4天 ⚠️                 │ │
│  │                                           │ │
│  │ ❌ 综合劣势：                             │ │
│  │    ❌ 利润最低（少赚¥24）                │ │
│  │    ❌ 发货较慢（客户满意度一般）         │ │
│  │    ❌ 无法自控物流（可能包装不佳）       │ │
│  │                                           │ │
│  │ 💡 系统建议：                             │ │
│  │    及时补货到云仓，后续订单可多赚¥24/件  │ │
│  │    如果月销50件，全年可多赚¥14,400！    │ │
│  │                                           │ │
│  │    [选择代发方式]                         │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │ 🔄 方案C：先补货到云仓再发货              │ │
│  ├───────────────────────────────────────────┤ │
│  │ 💰 成本明细：                             │ │
│  │    ├─ 补货数量：10件（起批量）           │ │
│  │    ├─ 补货成本：¥65 × 10 = ¥650         │ │
│  │    ├─ 本单成本：¥65                      │ │
│  │    └─ 总成本：¥65                        │ │
│  │                                           │ │
│  │ 💵 利润分析：                             │ │
│  │    ├─ 客户支付：¥128                     │ │
│  │    ├─ 实际利润：¥63                      │ │
│  │    └─ 毛利率：49.2% ✅                   │ │
│  │                                           │ │
│  │ 📦 库存变化：                             │ │
│  │    └─ 补货后库存：10件 → 10+10-1=19件   │ │
│  │                                           │ │
│  │ ⏰ 发货时效：                             │ │
│  │    ├─ 补货到仓：2-3天 ⚠️                 │ │
│  │    ├─ 到货后发出：当天                   │ │
│  │    └─ 预计送达：3-5天（延迟）            │ │
│  │                                           │ │
│  │ 💡 适合场景：                             │ │
│  │    ✅ 库存即将耗尽，提前补货             │ │
│  │    ✅ 想保持高利润，可接受延迟           │ │
│  │    ✅ 客户不急，可以等待                 │ │
│  │                                           │ │
│  │ ⚠️ 注意事项：                             │ │
│  │    - 客户会收到延迟通知                  │ │
│  │    - 建议赠送优惠券补偿                  │ │
│  │                                           │ │
│  │    [选择补货方式]                         │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
├─────────────────────────────────────────────────┤
│  [取消] [帮助]                                  │
└─────────────────────────────────────────────────┘
```

**决策辅助可视化：**

```
三种方案对比表：

┌──────────┬──────────┬──────────┬────────��─┐
│  对比项  │  方案A   │  方案B   │  方案C   │
│          │ 库存发货 │ 上家代发 │ 先补货   │
├──────────┼──────────┼──────────┼──────────┤
│ 成本     │ ¥65 ✅   │ ¥89 ⚠️   │ ¥65 ✅   │
│ 利润     │ ¥63 ✅   │ ¥39 ❌   │ ¥63 ✅   │
│ 毛利率   │ 49.2% ✅ │ 30.5% ❌ │ 49.2% ✅ │
│ 发货时效 │ 立即 ✅  │ 延迟 ⚠️  │ 延迟 ❌  │
│ 客户满意 │ 高 ✅    │ 中 ⚠️    │ 低 ❌    │
│ 推荐度   │ ⭐⭐⭐⭐⭐│ ⭐⭐⭐    │ ⭐⭐⭐⭐  │
└──────────┴──────────┴──────────┴──────────┘
```

**条件显示逻辑：**

```typescript
if (myStock > 0) {
  // 有库存：显示A、B、C三个方案，推荐A
  showOption_A_FromStock = true; // 默认推荐
  showOption_B_Dropship = true;
  showOption_C_Replenish = true;
} else if (myStock === 0) {
  // 无库存：只显示B、C两个方案
  showOption_A_FromStock = false;
  showOption_B_Dropship = true; // 临时方案
  showOption_C_Replenish = true; // 建议方案
}

// 如果库存低于预警线，强烈提示选C
if (myStock > 0 && myStock <= lowStockAlert) {
  showReplenishAlert = true;
  alertMessage =
    "⚠️ 库存即将耗尽！建议选择方案C补货，避免后续订单利润损失";
}
```

---

## 五、关键业务逻辑

### 5.1 价格计算逻辑

```typescript
// 价格体系
interface PriceSystem {
  bulkPrice: number; // 批量囤货价（≥10件）
  dropshipPrice: number; // 单件代发价
  retailPrice: number; // 建议零售价
  myRetailPrice: number; // 我的实际零售价
  minBulkQty: number; // 最小批量
  priceSteps: {
    // 价格阶梯
    qty: number;
    price: number;
  }[];
}

// 利润计算
function calculateProfit(
  fulfillmentType: "from-stock" | "dropship",
  product: Product,
) {
  const cost =
    fulfillmentType === "from-stock"
      ? product.bulkPrice
      : product.dropshipPrice;

  const profit = product.myRetailPrice - cost;
  const profitRate = (
    (profit / product.myRetailPrice) *
    100
  ).toFixed(1);

  return {
    cost,
    profit,
    profitRate,
    profitDiff:
      fulfillmentType === "dropship"
        ? product.bulkPrice - product.dropshipPrice // 比囤货少赚
        : 0,
  };
}

// 批量价格计算
function getBulkPrice(
  quantity: number,
  priceSteps: PriceStep[],
) {
  // 找到适用的价格阶梯
  const applicableStep = priceSteps
    .filter((step) => quantity >= step.qty)
    .sort((a, b) => b.qty - a.qty)[0]; // 取最大满足条件的阶梯

  return applicableStep?.price || priceSteps[0].price;
}
```

### 5.2 库存管理逻辑

```typescript
// 库存状态
interface Stock {
  productId: string;
  myStock: number; // 我的云仓库存
  lowStockAlert: number; // 库存预警线
  onShelf: boolean; // 是否上架
  soldCount: number; // 已售数量
  replenishHistory: {
    // 补货记录
    date: string;
    quantity: number;
    cost: number;
  }[];
}

// 库存扣减
function reduceStock(productId: string, quantity: number) {
  const product = getProduct(productId);

  if (product.myStock < quantity) {
    throw new Error("库存不足");
  }

  product.myStock -= quantity;
  product.soldCount += quantity;

  // 检查是否需要预警
  if (product.myStock <= product.lowStockAlert) {
    triggerLowStockAlert(product);
  }

  return product;
}

// 库存预警
function triggerLowStockAlert(product: Product) {
  showNotification({
    type: "warning",
    title: "库存预警",
    message: `${product.name} 库存仅剩 ${product.myStock} 件，建议及时补货！`,
    actions: [
      {
        text: "立即补货",
        handler: () => openReplenishDialog(product),
      },
      {
        text: "稍后处理",
        handler: () => {},
      },
    ],
  });
}

// 自动补货建议
function suggestReplenishment(product: Product) {
  // 基于历史销量预测
  const avgDailySales = product.soldCount / 30; // 日均销量
  const daysToRunOut = product.myStock / avgDailySales; // 可售天数

  if (daysToRunOut < 7) {
    const suggestedQty = Math.ceil(avgDailySales * 30); // 建议补货一个月销量

    return {
      alert: true,
      suggestedQty,
      message: `按当前销售速度，库存将在 ${Math.floor(daysToRunOut)} 天内售罄，建议补货 ${suggestedQty} 件`,
    };
  }

  return { alert: false };
}
```

### 5.3 订单履约决策逻辑

```typescript
// 订单履约
interface OrderFulfillment {
  orderId: string;
  productId: string;
  quantity: number;
  customerPaid: number;
  fulfillmentType:
    | "from-stock"
    | "dropship"
    | "replenish-first";
  cost: number;
  profit: number;
  shippingStatus: string;
}

// 履约决策弹窗
function showFulfillmentDialog(order: Order) {
  const product = getProduct(order.productId);
  const hasStock = product.myStock >= order.quantity;

  const options: FulfillmentOption[] = [];

  // 选项A：从库存发货（如果有库存）
  if (hasStock) {
    const optionA = {
      type: "from-stock",
      title: "从我的云仓发货",
      recommended: true,
      cost: product.bulkPrice * order.quantity,
      profit:
        order.customerPaid - product.bulkPrice * order.quantity,
      profitRate: (
        ((order.customerPaid -
          product.bulkPrice * order.quantity) /
          order.customerPaid) *
        100
      ).toFixed(1),
      stockChange: `${product.myStock}件 → ${product.myStock - order.quantity}件`,
      shippingTime: "2小时内发出，1-2天送达",
      advantages: [
        "利润最高（比代发多赚¥" +
          (product.dropshipPrice - product.bulkPrice) *
            order.quantity +
          "）",
        "发货最快（客户满意度高）",
        "可控物流（品牌形象好）",
      ],
    };
    options.push(optionA);
  }

  // 选项B：上家代发
  const optionB = {
    type: "dropship",
    title: "递交订单给上家代发",
    recommended: false,
    cost: product.dropshipPrice * order.quantity,
    profit:
      order.customerPaid -
      product.dropshipPrice * order.quantity,
    profitRate: (
      ((order.customerPaid -
        product.dropshipPrice * order.quantity) /
        order.customerPaid) *
      100
    ).toFixed(1),
    profitLoss: hasStock
      ? (product.dropshipPrice - product.bulkPrice) *
        order.quantity
      : 0,
    stockChange: "不占用库存",
    shippingTime: "上家处理，2-4天送达",
    disadvantages: [
      "利润最低（少赚¥" +
        (product.dropshipPrice - product.bulkPrice) *
          order.quantity +
        "）",
      "发货较慢（客户满意度一般）",
      "无法自控物流（可能包装不佳）",
    ],
    suggestion: "建议及时补货到云仓，后续订单可多赚",
  };
  options.push(optionB);

  // 选项C：先补货再发
  const optionC = {
    type: "replenish-first",
    title: "先补货到云仓再发货",
    recommended: false,
    replenishQty: product.minBulkQty || 10,
    replenishCost:
      product.bulkPrice * (product.minBulkQty || 10),
    cost: product.bulkPrice * order.quantity,
    profit:
      order.customerPaid - product.bulkPrice * order.quantity,
    profitRate: (
      ((order.customerPaid -
        product.bulkPrice * order.quantity) /
        order.customerPaid) *
      100
    ).toFixed(1),
    stockChange: `补货后：${product.myStock + (product.minBulkQty || 10) - order.quantity}件`,
    shippingTime: "补货2-3天，到货后发出",
    suitableFor: [
      "库存即将耗尽，提前补货",
      "想保持高利润，可接受延迟",
      "客户不急，可以等待",
    ],
    notice: "客户会收到延迟通知，建议赠送优惠券补偿",
  };
  options.push(optionC);

  // 显示弹窗
  showDialog({
    title: "🎉 恭喜！您收到新订单",
    order,
    product,
    options,
    onConfirm: (selectedOption) =>
      executeFulfillment(order, selectedOption),
  });
}

// 执行履约
async function executeFulfillment(
  order: Order,
  option: FulfillmentOption,
) {
  const product = getProduct(order.productId);

  switch (option.type) {
    case "from-stock":
      // 从库存发货
      reduceStock(product.id, order.quantity);
      await createShippingOrder(order, "from-warehouse");
      recordProfit(order.id, option.profit);
      updateOrderStatus(order.id, "shipped");
      break;

    case "dropship":
      // 上家代发
      await submitDropshipOrder(order, product);
      recordProfit(order.id, option.profit);
      updateOrderStatus(order.id, "dropship-pending");
      // 提示补货
      if (product.myStock <= product.lowStockAlert) {
        showReplenishSuggestion(product);
      }
      break;

    case "replenish-first":
      // 先补货
      await createReplenishOrder(product, option.replenishQty);
      updateOrderStatus(order.id, "waiting-for-stock");
      notifyCustomer(
        order,
        "delayed",
        "商品补货中，预计2-3天发货",
      );
      offerCompensation(order, "coupon-5"); // 赠送5元优惠券
      break;
  }
}
```

### 5.4 利润分析逻辑

```typescript
// 利润分析
interface ProfitAnalysis {
  period: string; // 统计周期
  totalOrders: number; // 总订单数
  totalRevenue: number; // 总营收
  totalCost: number; // 总成本
  totalProfit: number; // 总利润
  avgProfitRate: number; // 平均毛利率

  // 按履约方式分析
  fulfillmentBreakdown: {
    fromStock: {
      orders: number;
      revenue: number;
      cost: number;
      profit: number;
      profitRate: number;
    };
    dropship: {
      orders: number;
      revenue: number;
      cost: number;
      profit: number;
      profitRate: number;
    };
    replenishFirst: {
      orders: number;
      revenue: number;
      cost: number;
      profit: number;
      profitRate: number;
    };
  };

  // 利润损失分析
  profitLoss: {
    amount: number; // 因代发损失的金额
    percentage: number; // 损失比例
    suggestion: string; // 优化建议
  };
}

// 计算利润分析
function calculateProfitAnalysis(
  orders: Order[],
  period: string,
): ProfitAnalysis {
  const analysis: ProfitAnalysis = {
    period,
    totalOrders: orders.length,
    totalRevenue: 0,
    totalCost: 0,
    totalProfit: 0,
    avgProfitRate: 0,
    fulfillmentBreakdown: {
      fromStock: {
        orders: 0,
        revenue: 0,
        cost: 0,
        profit: 0,
        profitRate: 0,
      },
      dropship: {
        orders: 0,
        revenue: 0,
        cost: 0,
        profit: 0,
        profitRate: 0,
      },
      replenishFirst: {
        orders: 0,
        revenue: 0,
        cost: 0,
        profit: 0,
        profitRate: 0,
      },
    },
    profitLoss: {
      amount: 0,
      percentage: 0,
      suggestion: "",
    },
  };

  // 按履约方式分组统计
  orders.forEach((order) => {
    const product = getProduct(order.productId);
    const revenue = order.customerPaid;
    let cost = 0;

    switch (order.fulfillmentType) {
      case "from-stock":
        cost = product.bulkPrice * order.quantity;
        analysis.fulfillmentBreakdown.fromStock.orders++;
        analysis.fulfillmentBreakdown.fromStock.revenue +=
          revenue;
        analysis.fulfillmentBreakdown.fromStock.cost += cost;
        break;
      case "dropship":
        cost = product.dropshipPrice * order.quantity;
        analysis.fulfillmentBreakdown.dropship.orders++;
        analysis.fulfillmentBreakdown.dropship.revenue +=
          revenue;
        analysis.fulfillmentBreakdown.dropship.cost += cost;
        // 计算利润损失
        analysis.profitLoss.amount +=
          (product.dropshipPrice - product.bulkPrice) *
          order.quantity;
        break;
      case "replenish-first":
        cost = product.bulkPrice * order.quantity;
        analysis.fulfillmentBreakdown.replenishFirst.orders++;
        analysis.fulfillmentBreakdown.replenishFirst.revenue +=
          revenue;
        analysis.fulfillmentBreakdown.replenishFirst.cost +=
          cost;
        break;
    }

    analysis.totalRevenue += revenue;
    analysis.totalCost += cost;
  });

  // 计算利润
  analysis.totalProfit =
    analysis.totalRevenue - analysis.totalCost;
  analysis.avgProfitRate =
    (analysis.totalProfit / analysis.totalRevenue) * 100;

  // 各方式的利润率
  Object.keys(analysis.fulfillmentBreakdown).forEach((key) => {
    const breakdown = analysis.fulfillmentBreakdown[key];
    breakdown.profit = breakdown.revenue - breakdown.cost;
    breakdown.profitRate =
      breakdown.revenue > 0
        ? (breakdown.profit / breakdown.revenue) * 100
        : 0;
  });

  // 利润损失分析
  if (analysis.profitLoss.amount > 0) {
    analysis.profitLoss.percentage =
      (analysis.profitLoss.amount / analysis.totalProfit) * 100;

    if (analysis.profitLoss.percentage > 20) {
      analysis.profitLoss.suggestion = `代发订单过多导致利润损失¥${analysis.profitLoss.amount}，建议：\n1. 提高库存水平至${analysis.fulfillmentBreakdown.dropship.orders * 2}件\n2. 设置自动补货：库存≤${Math.ceil(analysis.fulfillmentBreakdown.dropship.orders / 30)}件时补货\n3. 预期收益提升：如全部从库存发货，可增加利润¥${analysis.profitLoss.amount}（+${analysis.profitLoss.percentage.toFixed(1)}%）`;
    }
  }

  return analysis;
}
```

---

## 六、数据结构设计

### 6.1 商品数据（Product）

```typescript
interface Product {
  // 基础信息
  id: string;
  name: string;
  description: string;
  img: string;
  images: string[]; // 多图
  category: string; // 品类
  projectName: string; // 所属项目

  // 价格体系（核心）⭐
  bulkPrice: number; // 批量囤货价（≥10件）
  dropshipPrice: number; // 单件代发价
  retailPrice: number; // 建议零售价
  myRetailPrice?: number; // 我的实际零售价（可自定义）
  minBulkQty: number; // 最小批量数量
  priceSteps: {
    // 价格阶梯
    qty: number; // 数量门槛
    price: number; // 对应单价
  }[];

  // 货源信息
  sourceName: string; // 供应商名称
  sourceType: "platform" | "supplier"; // 平台自营 or 第三方供应商
  supplierId: string; // 供应商ID
  supplierStock: number; // 上家库存
  supportsDropship: boolean; // 是否支持一件代发

  // 我的库存信息（代理视角）
  myStock: number; // 我的云仓库存
  lowStockAlert: number; // 库存预警线（默认10）
  onShelf: boolean; // 是否在我的小店上架
  isFavorite: boolean; // 是否收藏

  // 统计数据
  soldCount: number; // 已售数量
  viewCount: number; // 浏览次数
  favoriteCount: number; // 收藏次数
  purchaseDate?: string; // 首次采购日期
  lastReplenishDate?: string; // 最近补货日期

  // 营销素材
  marketingMaterials: {
    posters: string[]; // 海报
    videos: string[]; // 视频
    copywriting: string[]; // 文案
  };

  // 详情
  specs: {
    // 规格参数
    key: string;
    value: string;
  }[];
  detailImages: string[]; // 详情图
  certificates: string[]; // 资质证书

  // 元数据
  createTime: string;
  updateTime: string;
}
```

### 6.2 订单数据（Order）

```typescript
interface Order {
  // 订单基础信息
  orderId: string;
  orderNo: string; // 订单号（展示用）
  createTime: string;
  updateTime: string;

  // 商品信息
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;

  // 价格信息
  unitPrice: number; // 单价（我的零售价）
  totalAmount: number; // 总价
  customerPaid: number; // 客户实付

  // 成本和利润
  unitCost: number; // 单件成本（批量价或代发价）
  totalCost: number; // 总成本
  profit: number; // 利润
  profitRate: number; // 毛利率

  // 履约信息（核心）⭐
  fulfillmentType:
    | "from-stock"
    | "dropship"
    | "replenish-first";
  fulfillmentStatus:
    | "pending"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  fulfillmentDetails: {
    // 如果是从库存发货
    warehouseId?: string;
    shippingNo?: string;
    shippingCompany?: string;
    shippingTime?: string;
    deliveryTime?: string;

    // 如果是上家代发
    supplierId?: string;
    supplierOrderNo?: string;
    supplierShippingNo?: string;

    // 如果是先补货
    replenishOrderId?: string;
    replenishStatus?: string;
    expectedShippingTime?: string;
  };

  // 客户信息
  customerId: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: {
    province: string;
    city: string;
    district: string;
    street: string;
    detail: string;
    fullAddress: string;
  };

  // 备注
  customerRemark?: string;
  sellerRemark?: string;

  // 售后
  refundStatus?:
    | "none"
    | "requested"
    | "processing"
    | "completed";
  refundAmount?: number;
}
```

### 6.3 库存记录（StockRecord）

```typescript
interface StockRecord {
  recordId: string;
  productId: string;
  type: "purchase" | "replenish" | "sale" | "refund" | "adjust";

  // 变动信息
  quantityBefore: number;
  quantityChange: number; // 正数=入库，负数=出库
  quantityAfter: number;

  // 关联信息
  relatedOrderId?: string;
  relatedPurchaseId?: string;

  // 成本信息
  unitCost: number;
  totalCost: number;

  // 操作信息
  operator: string;
  operateTime: string;
  remark?: string;
}
```

### 6.4 补货申请（ReplenishRequest）

```typescript
interface ReplenishRequest {
  requestId: string;
  productId: string;
  productName: string;
  productImage: string;

  // 补货信息
  quantity: number;
  unitPrice: number; // 批量价
  totalAmount: number;

  // 状态
  status:
    | "pending"
    | "paid"
    | "processing"
    | "shipped"
    | "received"
    | "cancelled";

  // 供应商信息
  supplierId: string;
  supplierName: string;

  // 物流信息
  shippingNo?: string;
  shippingCompany?: string;
  shippingTime?: string;
  expectedArrivalTime?: string;
  actualArrivalTime?: string;

  // 收货地址（云仓地址）
  warehouseId: string;
  warehouseAddress: string;

  // 时间
  createTime: string;
  updateTime: string;

  // 关联订单（如果是因客户订单触发的补货）
  triggerOrderId?: string;
}
```

### 6.5 利润分析报表（ProfitReport）

```typescript
interface ProfitReport {
  reportId: string;
  period: string; // 统计周期：'daily' | 'weekly' | 'monthly' | 'custom'
  startDate: string;
  endDate: string;

  // 总体数据
  summary: {
    totalOrders: number;
    totalRevenue: number;
    totalCost: number;
    totalProfit: number;
    avgProfitRate: number;
  };

  // 按履约方式分析
  fulfillmentBreakdown: {
    fromStock: {
      orders: number;
      percentage: number;
      revenue: number;
      cost: number;
      profit: number;
      profitRate: number;
    };
    dropship: {
      orders: number;
      percentage: number;
      revenue: number;
      cost: number;
      profit: number;
      profitRate: number;
    };
    replenishFirst: {
      orders: number;
      percentage: number;
      revenue: number;
      cost: number;
      profit: number;
      profitRate: number;
    };
  };

  // 利润损失分析
  profitLossAnalysis: {
    totalLoss: number; // 因代发损失的总金额
    lossPercentage: number; // 损失占比
    avgLossPerOrder: number; // 平均每单损失
    suggestion: string; // 优化建议
  };

  // 按商品分析
  productBreakdown: {
    productId: string;
    productName: string;
    orders: number;
    revenue: number;
    cost: number;
    profit: number;
    profitRate: number;
    fulfillmentDistribution: {
      fromStock: number;
      dropship: number;
      replenishFirst: number;
    };
  }[];

  // 趋势数据
  trend: {
    date: string;
    orders: number;
    revenue: number;
    profit: number;
  }[];

  createTime: string;
}
```

---

## 七、用户界面设计规范

### 7.1 配色方案

**暗黑极简风（AI模式）：**

```css
/* 背景色 */
--bg-primary: #000000; /* 极黑背景 */
--bg-secondary: #1a1a1a; /* 卡片背景 */
--bg-tertiary: rgba(255, 255, 255, 0.05); /* 悬浮层 */

/* 前景色 */
--text-primary: #ffffff; /* 主文字 */
--text-secondary: #cccccc; /* 次要文字 */
--text-tertiary: #999999; /* 辅助文字 */

/* 强调色 */
--accent-primary: #ccff00; /* 荧光绿（主强调） */
--accent-success: #00ff88; /* 成功绿 */
--accent-warning: #ffb800; /* 警告橙 */
--accent-danger: #ff4444; /* 危险红 */

/* 边框 */
--border-primary: rgba(255, 255, 255, 0.1);
--border-accent: rgba(204, 255, 0, 0.3);
```

**轻量风格（普通模式）：**

```css
/* 背景色 */
--bg-primary: #ffffff; /* 白色背景 */
--bg-secondary: #f5f5f5; /* 灰色背景 */
--bg-tertiary: #fafafa; /* 浅灰背景 */

/* 前景色 */
--text-primary: #000000; /* 黑色文字 */
--text-secondary: #666666; /* 灰色文字 */
--text-tertiary: #999999; /* 浅灰文字 */

/* 强调色 */
--accent-primary: #000000; /* 黑色（主强调） */
--accent-success: #00c853; /* 成功绿 */
--accent-warning: #ff9800; /* 警告橙 */
--accent-danger: #f44336; /* 危险红 */

/* 边框 */
--border-primary: #e0e0e0;
--border-accent: #ccff00;
```

### 7.2 字体规范

```css
/* 字号 */
--font-xxl: 20px; /* 页面标题 */
--font-xl: 16px; /* 区块标题 */
--font-lg: 14px; /* 正文大 */
--font-md: 13px; /* 正文 */
--font-sm: 11px; /* 小字 */
--font-xs: 10px; /* 辅助文字 */
--font-xxs: 9px; /* 标签文字 */

/* 字重 */
--font-black: 900; /* 超粗（强调数据） */
--font-bold: 700; /* 粗体（标题） */
--font-medium: 500; /* 中等（正文） */
--font-regular: 400; /* 常规 */
```

### 7.3 间距规范

```css
/* 内边距 */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 12px;
--spacing-lg: 16px;
--spacing-xl: 20px;
--spacing-xxl: 24px;

/* 外边距（组件间距） */
--gap-xs: 8px;
--gap-sm: 12px;
--gap-md: 16px;
--gap-lg: 20px;
--gap-xl: 24px;
```

### 7.4 圆角规范

```css
--radius-sm: 8px; /* 小卡片 */
--radius-md: 12px; /* 中卡片 */
--radius-lg: 16px; /* 大卡片 */
--radius-xl: 20px; /* 主卡片 */
--radius-full: 9999px; /* 圆形按钮/标签 */
```

### 7.5 组件样式规范

#### 价格展示

```tsx
{
  /* 批量价（推荐） */
}
<div className="flex items-center gap-1">
  <span className="text-[10px] text-gray-500">批量进货</span>
  <span className="text-[16px] font-black text-[#CCFF00]">
    ¥65
  </span>
  <span className="text-[10px] text-gray-500">/件</span>
  <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-[#CCFF00] text-black">
    推荐
  </span>
</div>;

{
  /* 代发价（警告） */
}
<div className="flex items-center gap-1">
  <span className="text-[10px] text-gray-500">单件代发</span>
  <span className="text-[16px] font-black text-orange-400">
    ¥89
  </span>
  <span className="text-[10px] text-gray-500">/件</span>
  <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-orange-500/20 text-orange-400">
    ⚠️ 少赚¥24
  </span>
</div>;
```

#### 毛利率标签

```tsx
{
  /* 高毛利（绿色） */
}
<div className="flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-green-500/20 border border-green-500/30">
  <span className="text-[9px] font-medium text-green-400">
    毛利
  </span>
  <span className="font-black text-[11px] leading-none text-green-400">
    49%
  </span>
</div>;

{
  /* 低毛利（橙色警告） */
}
<div className="flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-orange-500/20 border border-orange-500/30">
  <span className="text-[9px] font-medium text-orange-400">
    毛利
  </span>
  <span className="font-black text-[11px] leading-none text-orange-400">
    30%
  </span>
</div>;
```

#### 库存状态

```tsx
{
  /* 库存充足 */
}
<div className="flex items-center gap-1">
  <span className="text-[10px] text-gray-400">库存</span>
  <span className="text-[13px] font-black text-[#CCFF00]">
    50件
  </span>
  <span className="ml-1 w-1.5 h-1.5 rounded-full bg-green-500"></span>
</div>;

{
  /* 库存预警 */
}
<div className="flex items-center gap-1">
  <span className="text-[10px] text-gray-400">库存</span>
  <span className="text-[13px] font-black text-orange-400">
    3件
  </span>
  <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-orange-500/20 text-orange-400">
    ⚠️ 预警
  </span>
</div>;

{
  /* 零库存 */
}
<div className="flex items-center gap-1">
  <span className="text-[10px] text-gray-400">库存</span>
  <span className="text-[13px] font-black text-red-400">
    0件
  </span>
  <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-red-500/20 text-red-400">
    未囤货
  </span>
</div>;
```

#### 按钮样式

```tsx
{
  /* 主按钮（推荐操作） */
}
<button className="px-6 py-2.5 rounded-lg text-[13px] font-black bg-[#CCFF00] text-black hover:bg-[#DDFF33] transition-all">
  批量进货到云仓
</button>;

{
  /* 次要按钮 */
}
<button className="px-6 py-2.5 rounded-lg text-[13px] font-black bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all">
  取消收藏
</button>;

{
  /* 危险按钮（警告操作） */
}
<button className="px-6 py-2.5 rounded-lg text-[13px] font-black bg-orange-500/20 text-orange-400 border border-orange-500/30 hover:bg-orange-500/30 transition-all">
  上家代发 ⚠️
</button>;
```

---

## 八、业务规则与限制

### 8.1 进货规则

```
1. 批量起批量：
   - 最小批量：10件
   - 可自定义数量（10的倍数）
   - 低于起批量无法享受批量价

2. 支付规则：
   - 批量进货需预付全款
   - 货到云仓后不可退货（除质量问题）
   - 支持余额支付、微信支付、支付宝

3. 到货时效：
   - 国内供应商：2-3天
   - 跨境供应商：7-15天
   - 到货后自动入库

4. 质量保障：
   - 平台担保交易
   - 质量问题全额退款
   - 7天无理由退换（未销售的库存）
```

### 8.2 库存管理规则

```
1. 库存扣减：
   - 客户下单即扣减库存（锁定）
   - 客户取消订单，库存回退
   - 库存不能为负数

2. 库存预警：
   - 默认预警线：10件
   - 可自定义预警线
   - 低于预警线每日推送提醒

3. 上架限制：
   - 零库存商品可上架（但订单需代发）
   - 上家无货商品不可上架
   - 下架商品不影响库存

4. 库存盘点：
   - 每月1日自动盘点
   - 发现差异需人工核对
   - 支持手动调整库存
```

### 8.3 定价规则

```
1. 零售价设置：
   - 建议零售价：平台给出参考
   - 最低零售价：不得低于代发价（保证利润）
   - 最高零售价：不限制（自主定价）

2. 价格调整：
   - 可随时调整零售价
   - 调价不影响已下单订单
   - 建议调价后同步更新小店

3. 促销定价：
   - 支持限时促销价
   - 支持阶梯定价（买X件单价Y）
   - 支持组合套餐价
```

### 8.4 履约规则

```
1. 履约方式优先级：
   - 有库存：优先推荐从库存发货
   - 无库存：可选代发或补货
   - 库存不足：提示补货

2. 发货时效承诺：
   - 从库存发货：2小时内发出
   - 上家代发：48小时内发出
   - 补货后发货：3-5天

3. 物流费用：
   - 从库存发货：包邮（云仓到客户）
   - 上家代发：包邮（上家到客户）
   - 补货运费：计入成本

4. 异常处理：
   - 库存发货失败：自动转代发
   - 代发被拒：提示补货或取消订单
   - 补货延迟：通知客户并补偿
```

### 8.5 利润结算规则

```
1. 结算周期：
   - 订单确认收货后结算
   - T+7结算到账
   - 支持余额提现

2. 利润计算：
   - 利润 = 客户支付 - 商品成本 - 物流成本
   - 毛利率 = 利润 / 客户支付 × 100%
   - 净利率 = (利润 - 平台费) / 客户支付 × 100%

3. 平台费用：
   - 技术服务费：2%
   - 交易手续费：0.6%
   - 提现手续费：1‰（最低1元）

4. 分润规则：
   - 如有下级代理成交，按层级分润
   - 一级下级：给予10%分润
   - 二级下级：给予5%分润
```

---

## 九、典型使用场景

### 场景1：新手代理零成本测试市场

**背景：** 王小姐刚加入平台，想测试市场但不想囤货冒险

**操作流程：**

```
1. 浏览选品商城
   └─ 发现补水面膜，批量价¥65，代发价¥89

2. 点击"收藏"按钮
   └─ 商品进入【进货清单-收藏夹】
   └─ 我的库存：0件

3. 上架到小店
   └─ 零售价设置：¥128
   └─ 说明：库存显示"有货"，实际零库存

4. 客户下单1件，支付¥128
   └─ 触发【订单履约决策】弹窗

5. 王小姐选择：上家代发
   └─ 成本：¥89
   └─ 利润：¥39（30.5%）
   └─ 零风险测试成功

6. 累计卖出10件后有信心
   └─ 批量进货100件到云仓
   └─ 成本：¥60/件（大批量价）
   └─ 后续订单利润：¥68/件（53%）
   └─ 比代发多赚：¥29/件
```

**结果：**

- 零成本测试验证市场
- 10单测试期利润：¥390
- 转为囤货后，后续90单利润：¥6,120
- 总利润：¥6,510
- 如果一开始就囤货100件，总利润：¥6,800（多赚¥290）

**总结：** 新手可以零风险起步，验证市场后再囤货，虽然测试期利润略低，但降低了滞销风险。

---

### 场景2：成熟代理优化利润

**背景：** 李老板已运营半年，月销200单，发现利润损失严重

**当前状态（优化前）：**

```
月度数据：
├─ 总订单：200件
├─ 履约分布：
│   ├─ 从库存发货：120件（60%）
│   │   └─ 成本：¥65 × 120 = ¥7,800
│   │   └─ 收入：¥128 × 120 = ¥15,360
│   │   └─ 利润：¥7,560（毛利49%）
│   │
│   └─ 上家代发：80件（40%）⚠️
│       └─ 成本：¥89 × 80 = ¥7,120
│       └─ 收入：¥128 × 80 = ¥10,240
│       └─ 利润：¥3,120（毛利30%）
│
└─ 月度总利润：¥10,680

【问题诊断】
因80件代发导致利润损失：
- 如果全部从库存发货：¥65 × 80 = ¥5,200
- 实际代发成本：¥89 × 80 = ¥7,120
- 利润损失：¥1,920/月（22.8%）
```

**优化方案：**

```
1. 提高库存水平
   ├─ 当前平均库存：30件
   ├─ 建议库存水平：80件
   └─ 一次性补货：100件（成本¥6,000）

2. 设置自动补货
   ├─ 预警线设置：20件
   ├─ 自动补货量：50件
   └─ 确保库存充足率95%以上

3. 优化库存周转
   ├─ 根据销售数据预测
   ├─ 每月初补货一次
   └─ 减少紧急代发情况
```

**优化后效果（下月）：**

```
月度数据：
├─ 总订单：200件
├─ 履约分布：
│   ├─ 从库存发货：190件（95%）✅
│   │   └─ 成本：¥60 × 190 = ¥11,400（100件批发价）
│   │   └─ 收入：¥128 × 190 = ¥24,320
│   │   └─ 利润：¥12,920（毛利53%）
│   │
│   └─ 上家代发：10件（5%）
│       └─ 成本：¥89 × 10 = ¥890
│       └─ 收入：¥128 × 10 = ¥1,280
│       └─ 利润：¥390（毛利30%）
│
└─ 月度总利润：¥13,310

【优化效果】
- 利润提升：¥13,310 - ¥10,680 = ¥2,630/月（+24.6%）
- 年化增收：¥2,630 × 12 = ¥31,560
- ROI：¥31,560 / ¥6,000（补货成本）= 526%
```

**总结：** 通过提高库存水平和优化补货策略，月利润提升24.6%，年增收¥31,560。

---

### 场景3：爆款商品紧急补货

**背景：** 张总监推广的面膜突然爆单，库存即将耗尽

**场景还原：**

```
当前状态：
├─ 商品：补水面膜
├─ 我的库存：5件 ⚠️
├─ 预警线：10件
├─ 今日订单：15件（远超日常）
└─ 预计明天订单：10-20件

客户下单1件：
└─ 库存：5件 → 4件

再下单1件：
└─ 库存：4件 → 3件

又下单2件：
└─ 库存：3件 → 1件 ⚠️⚠️⚠️

系统触发紧急预警：
┌─────────────────────────────────────┐
│ ⚠️⚠️⚠️ 库存紧急预警！             │
├─────────────────────────────────────┤
│ 商品：补水面膜                      │
│ 当前库存：1件                       │
│ 今日已售：14件                      │
│ 预计明天：10-20件订单               │
│                                     │
│ 🚨 警告：                           │
│ 如不立即补货，明天将全部依赖代发   │
│ 预计利润损失：¥24 × 10-20件       │
│              = ¥240-¥480           │
│                                     │
│ 💡 建议：                           │
│ 立即补货100件，锁定低价             │
│ 成本：¥60 × 100 = ¥6,000          │
│ 可支撑销售：约7天                   │
│                                     │
│ [立即补货] [暂不处理]               │
└─────────────────────────────────────┘
```

**张总监决策：**

```
1. 点击"立即补货"
   ├─ 补货数量：200件（预判持续爆单）
   ├─ 补货成本：¥60 × 200 = ¥12,000（大批量价）
   └─ 支付完成

2. 当前库存只剩1件，再来3单
   └─ 触发【订单履约决策】

3. 张总监选择：先补货再发
   ├─ 暂停发货
   ├─ 通知客户：补货中，预计2天发货
   ├─ 赠送优惠券：下次可用
   └─ 客户接受延迟

4. 2天后补货到仓
   ├─ 库存：1件 → 201件 ✅
   ├─ 立即发出暂停的3单
   └─ 后续订单全部从库存发货

5. 接下来7天持续爆单
   ├─ 总计卖出：150件
   ├─ 全部从库存发货
   ├─ 成本：¥60 × 150 = ¥9,000
   ├─ 收入：¥128 × 150 = ¥19,200
   ├─ 利润：¥10,200（毛利53%）
   └─ 库存剩余：201 - 150 = 51件

6. 如果不补货，全部代发的话
   ├─ 成本：¥89 × 150 = ¥13,350
   ├─ 收入：¥19,200
   ├─ 利润：¥5,850（毛利30%）
   └─ 利润损失：¥4,350（少赚42.6%）
```

**总结：** 抓住爆款机会及时补货，7天多赚¥4,350，决策果断是关键。

---

### 场景4：知识付费产品零库存运营

**背景：** 赵老师销售AI课程，虚拟产品无需物流

**商品特点：**

```
商品：AI商业模式操盘课
类型：知识付费（虚拟商品）
特殊性：
├─ 无需物流（在线开通）
├─ 无库存限制（虚拟无限）
├─ 无囤货概念
└─ 但仍有价格差异
```

**价格体系：**

```
批量授权价：¥179/份（≥10份）
└─ 一次性采购10份授权，成本¥1,790

单份代发价：¥249/份
└─ 每售出1份向平台申请1份授权，成本¥249

零售价：¥299/份
└─ 赵老师的售价
```

**运营策略对比：**

**方案A：批量采购授权（囤授权份额）**

```
初期投入：
├─ 采购100份授权
├─ 成本：¥179 × 100 = ¥17,900
└─ 我的"库存"：100份

销售100份：
├─ 收入：¥299 × 100 = ¥29,900
├─ 成本：¥17,900
├─ 利润：¥12,000（毛利40%）
└─ ROI：67%
```

**方案B：零库存代发（按需申请授权）**

```
初期投入：¥0

销售100份：
├─ 收入：¥299 × 100 = ¥29,900
├─ 成本：¥249 × 100 = ¥24,900
├─ 利润：¥5,000（毛利16.7%）
└─ ROI：无限（零投入）

【对比】
- 方案A比方案B多赚：¥7,000（+140%）
- 但方案A需预付¥17,900
```

**赵老师的选择：混合策略**

```
1. 初期测试（0-30天）
   ├─ 采用方案B：零授权，按需代发
   ├─ 验证市场需求
   └─ 测试期售出15份，利润¥750

2. 验证后扩大（31-90天）
   ├─ 采购50份授权（成本¥8,950）
   ├─ 售出50份，利润¥6,000
   └─ 库存消耗完

3. 稳定运营（91天后）
   ├─ 每月初采购100份授权
   ├─ 成本锁定在¥179/份
   ├─ 月销100份，月利润¥12,000
   └─ 年利润：¥144,000

【总结】
虽然虚拟产品无需物流，但批量采购授权仍能显著提升利润。
赵老师通过"先测试再批量"策略，避免了风险，实现稳定盈利。
```

---

### 场景5：多SKU混合管理

**背景：** 刘总经营美妆小店，管理50个SKU

**库存策略：**

```
【分层管理】

A类商品（爆款，10个SKU）
├─ 策略：高库存，月初大批量补货
├─ 库存水平：月销量的1.5倍
├─ 补货频率：每月1次
├─ 履约方式：95%从库存发货
└─ 利润率：50-55%

示例：
商品：补水面膜（A类）
├─ 月销：200件
├─ 保持库存：300件
├─ 批量价：¥60/件（200件批发）
├─ 零售价：¥128/件
└─ 月利润：¥13,600

B类商品（稳销，20个SKU）
├─ 策略：中等库存，按需补货
├─ 库存水平：月销量的0.8倍
├─ 补货频率：每2周1次
├─ 履约方式：80%从库存，20%代发
└─ 利润率：40-45%

示例：
商品：眼霜（B类）
├─ 月销：50件
├─ 保持库存：40件
├─ 批量价：¥128/件（50件批发）
├─ 零售价：¥256/件
├─ 月利润：¥5,120（80%库存）+ ¥1,170（20%代发）= ¥6,290

C类商品（长尾，20个SKU）
├─ 策略：零库存，全部代发
├─ 库存水平：0件
├─ 补货频率：不补货
├─ 履约方式：100%代发
└─ 利润率：25-30%

示例：
商品：特殊功效精华（C类）
├─ 月销：10件
├─ 保持库存：0件
├─ 代发价：¥180/件
├─ 零售价：¥248/件
└─ 月利润：¥680
```

**月度利润对比：**

```
【当前策略（混合管理）】

A类商品（10个SKU）：
├─ 月利润：¥13,600 × 10 = ¥136,000
└─ 占比：79.2%

B类商品（20个SKU）：
├─ 月利润：¥6,290 × 20 = ¥125,800
└─ 占比：73.3%（加权平均）

C类商品（20个SKU）：
├─ 月利润：¥680 × 20 = ¥13,600
└─ 占比：27.4%（代发）

总月利润：¥136,000 + ¥125,800 + ¥13,600 = ¥275,400

【如果全部代发（假设场景）】

总月利润：约¥180,000
利润损失：¥95,400/月（34.6%）
年损失：¥1,144,800

【如果全部囤货（假设场景）】

总月利润：约¥290,000
但需要：
├─ 初始投入：约¥150,000（所有商品库存）
├─ 滞销风险��C类商品周转慢
└─ 资金压力：很大

对比当前：
├─ 多赚：¥14,600/月（5.3%）
├─ 增加投入：¥150,000
└─ ROI：12.2%（偏低）
```

**总结：**

- A类爆款：高库存，利润最大化
- B类稳销：中等库存，平衡资金和利润
- C类长尾：零库存，降低滞销风险

分层管理策略是最优解，月利润¥275,400，资金占用合理。

---

## 十、系统价值总结

### 10.1 对代理的价值

```
✅ 零门槛起步
   - 可以零库存开始
   - 先测试市场再囤货
   - 降低创业风险

✅ 利润透明可控
   - 清晰看到不同履约方式的利润
   - 自主决定囤货还是代发
   - 优化库存策略提升利润

✅ 灵活运营
   - 可以同时运营多个SKU
   - 不同商品不同策略
   - 适应市场变化

✅ 数据驱动决策
   - 实时查看销售数据
   - 利润分析报表
   - AI智能建议
```

### 10.2 对平台的价值

```
✅ 提升代理活跃度
   - 降低加入门槛
   - 提高留存率
   - 促进GMV增长

✅ 激励囤货行为
   - 通过价格差引导囤货
   - 代理囤货=平台提前回款
   - 提高资金周转效率

✅ 优化供应链效率
   - 减少单件代发比例
   - 批量出货降低物流成本
   - 提升整体利润率

✅ 建立生态闭环
   - 平台-代理-客户三方共赢
   - 数据驱动供应链优化
   - 持续迭代改进
```

### 10.3 核心竞争力

```
1. 价格激励机制
   - 批量价 vs 代发价的差异化定价
   - 明确的利润对比展示
   - 让代理主动选择囤货

2. 履约决策透明化
   - 订单履约三种方案
   - 实时成本和利润对比
   - 帮助代理做最优决策

3. 灵活的库存策略
   - 支持零库存起步
   - 支持分层库存管理
   - 适应不同代理能力

4. 完善的数据分析
   - 利润分析报表
   - 库存优化建议
   - AI智能预警

5. 多业态融合
   - 实体商品
   - 知识付费
   - 数字资产
   - 统一管理逻辑
```

---

## 🎊 结语

本文档详细阐述了**S2B2C进货采购系统**的完整设计方案，包括：

1. ✅ 系统定位与角色关系
2. ✅ 核心价格体系与激励机制（批量价 vs 代发价）
3. ✅ 完整业务流程（从选品到交付）
4. ✅ 页面架构与功能模块（3个Tab，3个子Tab）
5. ✅ 关键业务逻辑（订单履约决策、库存管理、利润计算）
6. ✅ 数据结构设计（Product、Order、Stock等）
7. ✅ 用户界面设计规范（配色、字体、组件样式）
8. ✅ 业务规则与限制
9. ✅ 典型使用场景（5个真实案例）
10. ✅ 系统价值总结

**核心理念：**

- 通过价格差异激励代理囤货
- 订单履约时才做决策
- 数据透明、利润可视
- 灵活运营、降低风险

**设计原则：**

- 用户体验优先
- 利润激励明确
- 操作流程简单
- 数据分析完善

---

**文档版本：** v1.0.0 超级详细完整版  
**编写日期：** 2024-04-05  
**适用系统：** Boss养成式多项目S2B2C进货采购系统

---

© 2024 DMS Pro - S2B2C进货采购系统完整方案文档