# 方案一补充说明 - 待审核项 📋

> 针对第5、6、7点的详细推荐方案，请审核后确认

---

## 问题5：供货方式选择器位置方案 📍

### 方案对比

我提供3个方案供您选择：

#### 🅰️ 方案A：跟随页面滚动（推荐⭐⭐⭐⭐⭐）

**布局示意**：
```
┌─────────────────────────────┐
│ [← 返回]        [分享][收藏] │ ← 固定顶部导航
├─────────────────────────────┤
│                             │
│  📸 商品轮播图                │ ↓
│                             │ ↓ 可滚动区域
│  商品名称 + 基本信息          │ ↓
│                             │
│  ┌───────────────────────┐  │
│  │ 供货方式选择器          │  │ ← 跟随滚动
│  │ ○ 囤货批发 ¥39         │  │
│  │ ○ 一件代发 ¥49         │  │
│  │ ○ CPS推广 ¥89          │  │
│  └───────────────────────┘  │
│                             │
│  专属内容区...               │
│                             │
│  利润计算器...               │
│                             │
│  商品详情Tab...              │
│                             │
└─────────────────────────────┘
│ [加入进货单] [立即采购]      │ ← 固定底部按钮
└─────────────────────────────┘
```

**优点**：
- ✅ 用户先看到商品信息，再选择供货方式，符合认知流程
- ✅ 不占用底部空间，留给操作按钮
- ✅ 配合利润计算器，形成完整的决策流程
- ✅ 适合内容较多的详情页

**缺点**：
- ⚠️ 用户滚动到底部后，修改供货方式需要向上滚动

**适用场景**：
- 商品信息丰富，需要完整展示
- 用户需要详细了解后再决策

---

#### 🅱️ 方案B：智能吸顶（推荐⭐⭐⭐⭐）

**布局示意**：
```
初始状态（供货方式在内容区）：
┌─────────────────────────────┐
│ [← 返回]        [分享][收藏] │
├─────────────────────────────┤
│  📸 商品轮播图                │
│  商品名称 + 基本信息          │
│  ┌───────────────────────┐  │
│  │ 供货方式选择器          │  │ ← 初始位置
│  └───────────────────────┘  │
│  专属内容区...               │
└─────────────────────────────┘

滚动后（供货方式吸顶）：
┌─────────────────────────────┐
│ [← 返回]        [分享][收藏] │
├─────────────────────────────┤
│ ┌───────────────────────┐  │ ← 吸顶状态
│ │ 囤货¥39 | 代发¥49 | CPS│  │   (压缩版)
│ └───────────────────────┘  │
├─────────────────────────────┤
│  专属内容区...               │
│  商品详情Tab...              │
└─────────────────────────────┘
│ [加入进货单] [立即采购]      │
└─────────────────────────────┘
```

**优点**：
- ✅ 滚动后仍可见，方便随时切换
- ✅ 吸顶时自动压缩为简化版，不占空间
- ✅ 交互体验最佳，兼顾信息展示和操作便利

**缺点**：
- ⚠️ 需要处理滚动监听，代码稍复杂
- ⚠️ 吸顶动画需要优化性能

**适用场景**：
- 详情页内容很长（多个Tab）
- 用户可能频繁切换供货方式对比

---

#### 🅲️ 方案C：固定底部浮层（不推荐⭐⭐）

**布局示意**：
```
┌─────────────────────────────┐
│ [← 返回]        [分享][收藏] │
├─────────────────────────────┤
│                             │
│  📸 商品轮播图                │ ↓
│  商品名称 + 基本信息          │ ↓ 可滚动区域
│  专属内容区...               │ ↓
│  利润计算器...               │
│  商品详情Tab...              │
│                             │
└─────────────────────────────┘
┌─────────────────────────────┐
│ 囤货¥39 | 代发¥49 | CPS¥89  │ ← 固定底部
│ [加入进货单] [立即采购]      │
└─────────────────────────────┘
```

**优点**：
- ✅ 始终可见，方便切换
- ✅ 结合操作按钮，决策+操作一步完成

**缺点**：
- ❌ 占用底部大量空间（尤其在小屏手机）
- ❌ 供货方式选择器内容较多，压缩后不好展示
- ❌ 遮挡底部内容

**适用场景**：
- 商品信息简单，详情页内容少
- 强调快速下单

---

### 🎯 我的最终推荐

**推荐：方案B（智能吸顶）**

**理由**：
1. **用户体验最佳**：初始时完整展示，滚动后吸顶不丢失
2. **信息优先级清晰**：用户先看商品信息，再看供货方式，符合决策流程
3. **操作便利**：滚动查看详情时，仍可随时切换供货方式对比
4. **空间利用合理**：吸顶后压缩为简化版，不影响其他内容

**实现方案**：
```typescript
// 智能吸顶逻辑
const [isSticky, setIsSticky] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    const selectorTop = selectorRef.current?.offsetTop || 0;
    const scrollTop = window.scrollY;
    setIsSticky(scrollTop > selectorTop);
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

**吸顶时的简化版UI**：
```
普通状态（高度120px）：
┌─────────────────────────────┐
│ 选择供货方式                 │
│ ○ 囤货批发 ¥39/件           │
│   利润率80% | 利润¥16,000    │
│ ○ 一件代发 ¥49/件           │
│ ○ CPS推广 佣金30%            │
└─────────────────────────────┘

吸顶状态（高度48px）：
┌─────────────────────────────┐
│ ● 囤货¥39 | ○ 代发¥49 | ○ CPS│ ← 水平排列，点击展开
└─────────────────────────────┘
```

---

## 问题6：利润计算器显示策略 📊

### 方案对比

#### 🅰️ 方案A：始终显示（推荐⭐⭐⭐⭐⭐）

**位置**：供货方式选择器下方，专属内容区上方

**UI设计**：
```
┌─────────────────────────────┐
│ 供货方式选择器               │
│ ● 囤货批发 ¥39              │
└─────────────────────────────┘
       ↓
┌─────────────────────────────┐
│ 💰 利润计算器（实时）        │ ← 自动联动
│ 采购数量: [100] 件           │
│ 我的零售价: ¥[199]          │
│ ━━━━━━━━━━━━━━━━━━━━━━━   │
│ 成本: ¥3,700                │
│ 利润: ¥16,200 (81%)         │
└─────────────────────────────┘
```

**优点**：
- ✅ 实时反馈，帮助用户决策
- ✅ 切换供货方式时，利润自动更新，对比直观
- ✅ 数量调整时，利润同步变化，增强交互感

**缺点**：
- ⚠️ 占用一定空间

**适用场景**：所有场景（推荐）

---

#### 🅱️ 方案B：按需展开（不推荐⭐⭐）

**初始折叠，点击"利润计算"按钮展开**

**优点**：
- ✅ 节省空间

**缺点**：
- ❌ 用户可能忽略这个功能
- ❌ 增加操作步骤

---

#### 🅲️ 方案C：仅在加购时显示（不推荐⭐）

**点击"加入进货单"时，弹出二次确认框，包含利润计算**

**优点**：
- ✅ 节省详情页空间

**缺点**：
- ❌ 用户在详情页无法对比利润
- ❌ 影响决策效率

---

### 🎯 我的最终推荐

**推荐：方案A（始终显示）**

**理由**：
1. **决策辅助**：用户在选品时最关心利润，实时显示帮助决策
2. **交互反馈**：切换供货方式/调整数量时，利润实时变化，增强参与感
3. **信息透明**：不需要额外操作，所有关键信息一目了然
4. **空间可控**：设计简洁，占用空间约80-100px

**实现细节**：
- 与供货方式选择器联动，自动计算
- 支持拖动滑块调整数量（1-500件）
- 支持修改零售价，动态计算利润率
- 利润高于60%显示绿色，低于30%显示红色警示

---

## 问题7：Mock数据策略 🗂️

### 我的建议方案

#### 📸 图片资源策略

**阶段1：开发测试阶段（当前）**
- 使用 **Unsplash API** 自动获取高质量图片
- 优点：免费、高质量、无版权问题、自动化
- 每种产品类型准备3-5张不同角度的图片

**Unsplash使用示例**：
```typescript
// 自动获取图片的工具函数
async function getUnsplashImage(keyword: string, count: number = 3) {
  // 使用unsplash_tool获取图片
  const images = [];
  for (let i = 0; i < count; i++) {
    const img = await unsplash_tool({ query: keyword });
    images.push(img);
  }
  return images;
}

// 为不同产品类型准备图片
const productImages = {
  normal: await getUnsplashImage('thermal cup product', 3),
  crossBorder: await getUnsplashImage('japanese cosmetics', 3),
  cps: await getUnsplashImage('health supplement', 3),
  knowledge: await getUnsplashImage('online course laptop', 3),
  medicine: await getUnsplashImage('vitamin bottle', 3),
  localLife: await getUnsplashImage('hair salon interior', 3),
  businessService: await getUnsplashImage('business consulting office', 3),
};
```

**阶段2：生产环境（未来）**
- 替换为真实商品图片（从后端API获取）
- Mock数据中预留图片URL字段

---

#### 📊 Mock数据数量

**每种产品类型准备：3个完整数据**

**为什么是3个？**
1. ✅ 足够测试不同数据结构（基础、中等、复杂）
2. ✅ 可以测试列表展示效果
3. ✅ 不会太多导致维护困难
4. ✅ 能覆盖边界情况（最低价、最高价、特殊规格）

**数据示例分层**：

**示例1：基础款**（最简单的数据结构）
```typescript
{
  name: '智能保温杯',
  pricing: {
    bulkPurchase: {
      price: 39,
      minQuantity: 50,
      priceSteps: [{ quantity: 50, price: 39 }], // 单阶梯
    },
    // ...
  },
  typeSpecificData: {
    specifications: {
      material: '不锈钢',
      capacity: '500ml',
    }, // 最少字段
  }
}
```

**示例2：标准款**（中等复杂度）
```typescript
{
  name: '智能保温杯 Pro',
  pricing: {
    bulkPurchase: {
      price: 39,
      minQuantity: 50,
      priceSteps: [
        { quantity: 50, price: 39 },
        { quantity: 100, price: 37 },
      ], // 2个阶梯
    },
    // ...
  },
  typeSpecificData: {
    specifications: {
      material: '316不锈钢',
      capacity: '500ml',
      colors: ['黑色', '白色'],
      size: '7x7x22cm',
    }, // 标准字段
  }
}
```

**示例3：豪华款**（最复杂的数据结构）
```typescript
{
  name: '智能保温杯 Pro Max',
  pricing: {
    bulkPurchase: {
      price: 39,
      minQuantity: 50,
      priceSteps: [
        { quantity: 50, price: 39 },
        { quantity: 100, price: 37 },
        { quantity: 200, price: 35 },
        { quantity: 500, price: 32 },
      ], // 4个阶梯
    },
    // ...
  },
  typeSpecificData: {
    specifications: {
      material: '316不锈钢',
      capacity: '500ml',
      colors: ['星空黑', '珍珠白', '玫瑰金', '天空蓝'],
      size: '7x7x22cm',
      weight: '350g',
      insulationTime: '24小时',
      features: ['智能显温', '触摸开关', 'Type-C充电'],
    }, // 完整字段
  }
}
```

---

#### 📁 Mock数据文件结构

```
/components/miniapp/mock-data/
├── productDetailMockData.ts          # 主文件
├── normal-products.mock.ts           # 普通商品Mock (3个)
├── cross-border-products.mock.ts     # 跨境电商Mock (3个)
├── cps-products.mock.ts              # CPS分销Mock (3个)
├── knowledge-products.mock.ts        # 知识付费Mock (3个)
├── medicine-products.mock.ts         # 药品保健Mock (3个)
├── local-life-products.mock.ts       # 本地生活Mock (3个)
└── business-service-products.mock.ts # 企业服务Mock (3个)
```

**主文件示例**：
```typescript
// productDetailMockData.ts
import { normalProducts } from './normal-products.mock';
import { crossBorderProducts } from './cross-border-products.mock';
// ... 其他导入

export const allMockProducts = {
  normal: normalProducts,           // 3个
  'cross-border': crossBorderProducts, // 3个
  cps: cpsProducts,                 // 3个
  knowledge: knowledgeProducts,     // 3个
  medicine: medicineProducts,       // 3个
  'local-life': localLifeProducts,  // 3个
  'business-service': businessServiceProducts, // 3个
};

// 根据类型和ID获取Mock数据
export function getMockProductDetail(type: ProductType, id: string) {
  return allMockProducts[type]?.find(p => p.id === id);
}

// 获取某类型的所有Mock数据
export function getMockProductsByType(type: ProductType) {
  return allMockProducts[type] || [];
}
```

---

#### 🔄 数据生成策略

**自动生成 vs 手工编写**

**推荐：混合策略**

1. **基础字段**：手工编写（name, category, productType等）
2. **价格数据**：半自动生成（基于规则生成合理的价格阶梯）
3. **图片**：自动获取（Unsplash API）
4. **数字数据**：随机生成（rating, reviews, sales等）

**价格生成规则示例**：
```typescript
function generatePricing(basePrice: number) {
  return {
    bulkPurchase: {
      price: basePrice,
      minQuantity: 50,
      priceSteps: [
        { quantity: 50, price: basePrice },
        { quantity: 100, price: basePrice * 0.95 },
        { quantity: 200, price: basePrice * 0.90 },
      ],
    },
    dropshipping: {
      price: basePrice * 1.25, // 一件代发贵25%
      minQuantity: 1,
    },
    cps: {
      price: basePrice * 2.3, // CPS零售价是批发价2.3倍
      commissionRate: 30,
      commission: basePrice * 2.3 * 0.3,
    },
    retailPrice: basePrice * 5, // 建议零售价是批发价5倍
  };
}
```

---

### 🎯 最终建议总结

**图片策略**：
- 开发阶段：Unsplash API（自动化）
- 生产阶段：后端API（真实图片）

**数据数量**：
- 每种类型3个Mock数据（基础、标准、豪华）
- 总计21个完整Mock数据

**数据生成**：
- 基础字段手工编写（保证真实性）
- 价格/数字自动生成（保证一致性）
- 图片自动获取（提高效率）

**文件组织**：
- 按产品类型分文件（便于维护）
- 统一导出接口（便于使用）

---

## 总结：需要您审核确认的3个问题 ✅

### 问题5：供货方式选择器位置

**我的推荐**：方案B（智能吸顶）
- 初始位置：商品信息下方
- 滚动后：自动吸顶，压缩为简化版
- 优点：信息展示完整 + 操作便利

**请确认**：
- [ ] 同意方案B（智能吸顶）
- [ ] 选择方案A（跟随滚动）
- [ ] 选择方案C（固定底部）
- [ ] 其他建议：___________

---

### 问题6：利润计算器显示策略

**我的推荐**：方案A（始终显示）
- 位置：供货方式选择器下方
- 功能：实时计算利润，联动供货方式
- 优点：决策辅助强，交互反馈好

**请确认**：
- [ ] 同意方案A（始终显示）
- [ ] 选择方案B（按需展开）
- [ ] 选择方案C（仅加购时显示）
- [ ] 其他建议：___________

---

### 问题7：Mock数据策略

**我的推荐**：
- 图片：Unsplash API（开发阶段）
- 数量：每类型3个数据（基础/标准/豪华）
- 生成：混合策略（手工+自动）

**请确认**：
- [ ] 同意Unsplash图片方案
- [ ] 同意每类型3个数据
- [ ] 同意混合生成策略
- [ ] 其他建议：___________

---

## 📋 修订后的完整执行清单

确认以上3个问题后，执行清单如下：

### Phase 1: 通用组件（2天）
- [ ] SupplyMethodSelector.tsx（智能吸顶版）
- [ ] BulkPriceSteps.tsx
- [ ] ProfitCalculator.tsx（始终显示版）
- [ ] QuantitySelector.tsx（支持动态起订量）

### Phase 2: 7种详情页（3-4天）
- [ ] NormalProductDetail.tsx
- [ ] CrossBorderDetail.tsx（集成关税API）
- [ ] CpsProductDetail.tsx（集成CPS API）
- [ ] KnowledgeProductDetail.tsx
- [ ] MedicineProductDetail.tsx
- [ ] LocalLifeDetail.tsx
- [ ] BusinessServiceDetail.tsx

### Phase 3: Mock数据（1天）
- [ ] 使用Unsplash API获取图片
- [ ] 创建21个Mock数据（7类型 x 3个）
- [ ] 实现价格自动生成逻辑

### Phase 4: API对接准备（预留）
- [ ] 关税计算API接口定义
- [ ] CPS推广链接生成API接口定义
- [ ] 先用Mock实现，后期对接真实API

---

**请您逐项确认后，我立即开始实施！** 🚀
