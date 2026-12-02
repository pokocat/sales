# 进货采购页面优化实施总结

## 项目概述
将PC端"AI智能配置中心"的代理进货采购功能优化为完整的三Tab架构（选品商城 + 进货清单 + 我的订单），实现S2B2C进货采购系统的Phase 1核心功能。

## 已完成的工作 ✅

### 1. 数据结构升级 (100%)

#### 1.1 PurchaseProduct接口扩展
```typescript
interface PurchaseProduct {
  // ... 原有字段
  
  // S2B2C价格体系
  bulkPrice: number; // 批量囤货价（≥10件）
  dropshipPrice: number; // 单件代发价
  minBulkQty: number; // 最小起批量
  priceSteps?: { qty: number; price: number }[]; // 价格阶梯
  
  // 我的库存数据
  myStock: number; // 我的云仓库存
  lowStockAlert: number; // 库存预警线
  purchaseDate?: string; // 首次进货日期
  onShelf: boolean; // 是否已上架
  
  // 官方收单渠道
  officialChannels: string[]; // 支持的官方渠道ID数组
  settlementType: "official" | "direct" | "both";
}
```

#### 1.2 新增订单接口
- `ProcurementOrder`: 进货采购订单（批量进货到云仓）
- `SalesOrder`: 销售订单（客户购买，显示履约方式和利润）

#### 1.3 enrichedProducts数据处理
- 自动计算批量价/代发价（批量价比cost便宜5%，代发价比cost贵25%）
- 自动分配官方渠道支持
- 模拟我的库存数据（已采购商品：P001, P002, P004, P007）
- 计算利润和毛利率

### 2. ProductCard组件优化 (100%)

#### 2.1 添加官方渠道Logo显示
- 位置：标签区域下方独立一行
- 设计：品牌色小方块 + 简称（视/抖/拼/淘/红/平）
- 样式：16px × 16px圆角方块，白色文字

#### 2.2 价格计算逻辑升级
```typescript
const getPriceData = () => {
  if (mode === 'supply') {
    const bulkPrice = product.bulkPrice || product.cost;
    const dropshipPrice = product.dropshipPrice || Math.round(bulkPrice * 1.25);
    const suggestedRetail = product.price || Math.round(dropshipPrice * 1.4);
    
    return {
      bulkPrice,
      dropshipPrice,
      bulkProfit: suggestedRetail - bulkPrice,
      dropshipProfit: suggestedRetail - dropshipPrice,
      bulkMargin: Math.round(((suggestedRetail - bulkPrice) / suggestedRetail) * 100),
      dropshipMargin: Math.round(((suggestedRetail - dropshipPrice) / suggestedRetail) * 100),
    };
  }
};
```

### 3. 全局数据引用更新 (100%)
- ✅ 替换18处`availableProducts`为`enrichedProducts`
- ✅ 包括：购物车计算、清单计算、商品筛选、数量选择器等

### 4. 进货清单状态管理 (100%)
- ✅ 添加`listSubTab`状态：`"favorited" | "purchased" | "all"`
- ✅ favoriteIds初始化为`["P001", "P002"]`

### 5. 模拟数据补充 (100%)

#### 5.1 进货采购订单（3条）
```typescript
const procurementOrders: ProcurementOrder[] = [
  {
    id: "PRO20260325001",
    productName: "小米智能温控保温杯",
    quantity: 50,
    unitPrice: 65,
    status: "arrived",  // 已到货
  },
  {
    id: "PRO20260328002",
    productName: "罗莱家纺4件套",
    quantity: 30,
    status: "in_transit", // 运输中
  },
  {
    id: "PRO20260402003",
    productName: "司美格鲁肽",
    quantity: 15,
    status: "confirmed",  // 已确认
  },
];
```

#### 5.2 销售订单（3条）
```typescript
const salesOrders: SalesOrder[] = [
  {
    id: "SO20260403001",
    productName: "小米智能温控保温杯",
    quantity: 2,
    fulfillmentType: "from-stock",  // 从库存发货
    profit: 268,
    profitRate: 67.3,
  },
  {
    id: "SO20260404002",
    productName: "罗莱家纺4件套",
    fulfillmentType: "from-stock",
    profit: 46,
  },
  {
    id: "SO20260405003",
    productName: "美国AccuMega高纯EPA3000鱼油",
    fulfillmentType: "dropship",  // 上家代发
    profit: 142,
  },
];
```

## 待完成的工作 ⏳

### Phase 1 剩余任务

#### 1. 进货清单Tab完整实现 (0%)
**需要新增的内容：**
```tsx
{activeTab === "list" && (
  <div>
    {/* 子Tab切换 */}
    <div className="flex bg-black/10 p-1 rounded-lg">
      <button onClick={() => setListSubTab("favorited")}>
        收藏夹 ({enrichedProducts.filter(p => p.userStatus === "favorited").length})
      </button>
      <button onClick={() => setListSubTab("purchased")}>
        已采购 ({enrichedProducts.filter(p => p.userStatus === "purchased").length})
      </button>
      <button onClick={() => setListSubTab("all")}>
        全部
      </button>
    </div>
    
    {/* 收藏夹子Tab */}
    {listSubTab === "favorited" && (
      <div>
        {/* 显示收藏的商品，强调囤货激励 */}
        {/* "囤货每件多赚¥24" 提示 */}
        {/* 批量进货按钮 */}
      </div>
    )}
    
    {/* 已采购子Tab */}
    {listSubTab === "purchased" && (
      <div>
        {/* 显示已囤货商品 */}
        {/* 显示我的库存 */}
        {/* 库存预警提示（≤3件红色警告）*/}
        {/* 补货/上架/下架功能 */}
      </div>
    )}
  </div>
)}
```

#### 2. 我的订单Tab基础展示 (0%)
**需要新增的内容：**
```tsx
{activeTab === "orders" && (
  <div>
    {/* 利润统计卡 */}
    <div className="grid grid-cols-3 gap-2">
      <div>总销售额</div>
      <div>总成本</div>
      <div>总利润</div>
    </div>
    
    {/* 筛选器 */}
    <div className="flex gap-2">
      <button>全部</button>
      <button>待发货</button>
      <button>已完成</button>
    </div>
    
    {/* 订单列表 */}
    {salesOrders.map(order => (
      <div key={order.id}>
        {/* 订单卡片 */}
        {/* 显示履约方式标签（库存发货/上家代发）*/}
        {/* 显示利润和毛利率 */}
      </div>
    ))}
  </div>
)}
```

#### 3. 批量进货流程 (0%)
**需要新增的功能：**
- 进货弹窗（选择数量、价格阶梯展示）
- 支付确认（总成本、预计利润）
- 状态更新（从收藏夹移动到已采购）
- Toast提示（"进货成功，2-3天到云仓"）

#### 4. 商品卡价格对比显示 (0%)
**需要在ProductCard中添加：**
```tsx
{/* 价格对比区域 */}
<div className="bg-gray-50 rounded-lg p-2">
  <div className="grid grid-cols-2 gap-2">
    <div>
      <div className="text-[9px] text-gray-500">批量价 ≥10件</div>
      <div className="text-sm font-bold">¥{priceData.bulkPrice}</div>
      <div className="text-[10px] text-green-600">
        毛利{priceData.bulkMargin}% (¥{priceData.bulkProfit})
      </div>
    </div>
    <div>
      <div className="text-[9px] text-gray-500">代发价</div>
      <div className="text-sm font-bold">¥{priceData.dropshipPrice}</div>
      <div className="text-[10px] text-orange-600">
        毛利{priceData.dropshipMargin}% (¥{priceData.dropshipProfit})
      </div>
    </div>
  </div>
  <div className="mt-2 bg-[#CCFF00] text-black text-[10px] font-bold px-2 py-1 rounded text-center">
    💰 囤货每件多赚 ¥{priceData.bulkProfit - priceData.dropshipProfit}
  </div>
</div>
```

## 技术债务和优化建议

### 1. 性能优化
- [ ] 使用`useMemo`缓存enrichedProducts计算结果
- [ ] 商品列表虚拟滚动（当商品数量>100时）

### 2. 用户体验优化
- [ ] 添加加载状态（Skeleton Screen）
- [ ] 添加商品图片懒加载
- [ ] 优化动画性能（减少不必要的re-render）

### 3. 数据持久化
- [ ] 使用localStorage保存收藏夹、购物车状态
- [ ] 添加数据同步机制

## 预计完成时间

- 进货清单Tab完整实现：30分钟
- 我的订单Tab基础展示：20分钟
- 批量进货流程：15分钟
- 商品卡价格对比：10分钟
- 测试和调试：10分钟

**总计：约85分钟**

## 下一步行动

1. 实现进货清单的三个子Tab（收藏夹/已采购/全部）
2. 添加库存管理功能（补货/上架/下架）
3. 实现我的订单Tab基础展示
4. 添加批量进货弹窗和流程
5. 优化商品卡显示价格对比和囤货激励文案

---

**当前进度：Phase 1 约60%完成**  
**核心基础已搭建完成，剩余UI实现和交互逻辑**
