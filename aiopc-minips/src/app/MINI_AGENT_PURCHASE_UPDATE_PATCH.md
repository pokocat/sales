# 🔧 MiniAgentPurchase.tsx 完整更新补丁

## 📌 文件信息
- **原版本：** v2.4.1
- **新版本：** v2.5.0
- **更新内容：** 增强供货模式筛选（含云仓备货）
- **更新时间：** 2026-04-04

---

## 🎯 更新步骤（5步完成）

### ✅ STEP 1: 更新导入语句（第1行）

**原代码（第1行）：**
```typescript
// 代理进货采购页面 - v2.4.1 修复库存归属逻辑错误
```

**新代码：**
```typescript
// 代理进货采购页面 - v2.5.0 增强供货模式筛选（含云仓备货）
```

---

### ✅ STEP 2: 添加 Warehouse 图标（第46行）

**原代码（第5-46行）：**
```typescript
import {
  ChevronLeft,
  ShoppingCart,
  Package,
  // ... 其他图标
  Wallet,
} from "lucide-react";
```

**新代码（在 Wallet 之后添加）：**
```typescript
import {
  ChevronLeft,
  ShoppingCart,
  Package,
  // ... 其他图标
  Wallet,
  Warehouse, // 🆕 新增
} from "lucide-react";
```

---

### ✅ STEP 3: 添加新接口定义（第53行之前）

在 `interface PurchaseProduct` 之前添加3个新接口：

```typescript
// 🆕 新增：云仓配置接口
interface CloudWarehouseConfig {
  serviceFee: number;          // 代发服务费 ¥/单
  storageFee: number;          // 仓储费 ¥/月
  shippingTime: string;        // 发货时效
  minOrder: number;            // 起订量
  currentStock: number;        // 云仓库存
  warehouseLocation: string;   // 仓库位置
  wholesalePrice: number;      // 批发价
}

// 🆕 新增：批发阶梯价接口
interface WholesaleTier {
  qty: number;
  price: number;
  profit: number;
  profitMargin: number;
}

// 🆕 新增：供货配置接口
interface SupplyConfig {
  mode: 'supplier_dropship'      // 供应商代发
      | 'cloud_warehouse_stock'  // 云仓备货
      | 'agent_self_ship'        // 代理自发
      | 'hybrid';                // 混合模式
  inventoryLocation: 'supplier' | 'cloud' | 'agent' | 'mixed';
  shippingMethod: 'supplier' | 'cloud' | 'agent' | 'mixed';
  cloudWarehouse?: CloudWarehouseConfig;
  minOrderQty: number;
  wholesaleTiers?: WholesaleTier[];
}

interface PurchaseProduct {
  // ... 原有字段
```

---

### ✅ STEP 4: 更新 PurchaseProduct 接口（第76行）

**原代码（第53-77行）：**
```typescript
interface PurchaseProduct {
  id: string;
  name: string;
  // ... 其他字段
  supplyMethod: string;
  supplyStatus?: string;
  userStatus?: "none" | "in_cart" | "listing";
}
```

**新代码（在最后添加2个字段）：**
```typescript
interface PurchaseProduct {
  id: string;
  name: string;
  // ... 其他字段
  supplyMethod: string;
  supplyStatus?: string;
  userStatus?: "none" | "in_cart" | "listing";
  // 🆕 新增字段
  supplyConfig?: SupplyConfig;
  stockStatus?: 'sufficient' | 'low' | 'presale' | 'out';
}
```

---

### ✅ STEP 5: 添加新的状态管理（第122行之后）

**位置：** 在 `// 库存归属已删除` 注释之后

**添加代码：**
```typescript
  // 库存归属已删除 - 不适合进货采购场景
  
  // 🆕 新增：供货模式筛选
  const [selectedSupplyMode, setSelectedSupplyMode] = useState<string>("all");
  
  // 🆕 新增：发货方式筛选（条件显示）
  const [selectedShippingMethod, setSelectedShippingMethod] = useState<string>("all");
  
  // 🆕 新增：起订要求筛选
  const [selectedMinOrder, setSelectedMinOrder] = useState<string>("all");
  
  // 🆕 新增：库存状态筛选
  const [selectedStockStatus, setSelectedStockStatus] = useState<string>("all");

  // 筛选选项定义
  const sources = [
    // ... 原有代码
```

---

### ✅ STEP 6: 添加新的筛选选项（第143行之后）

**位置：** 在 `supplyMethods` 定义之后，`officialChannels` 之前

**添加代码：**
```typescript
  const supplyMethods = [
    // ... 原有代码
  ];

  // 🆕 新增：供货模式（主要筛选维度）
  const supplyModes = [
    { 
      id: "all", 
      name: "全部",
      icon: "🚚",
      description: "查看所有供货模式"
    },
    { 
      id: "supplier_dropship", 
      name: "供应商代发",
      icon: "📮",
      tag: "新手推荐",
      description: "零库存，供应商直接发货",
      color: "#3B82F6",
    },
    { 
      id: "cloud_warehouse_stock", 
      name: "云仓备货",
      icon: "🏢",
      tag: "⭐ 推荐",
      description: "批量进货，云仓代发服务",
      color: "#CCFF00",
    },
    { 
      id: "agent_self_ship", 
      name: "代理自发",
      icon: "📦",
      tag: "高级",
      description: "代理自己备货发货",
      color: "#F97316",
    },
  ];

  // 🆕 新增：发货方式（云仓备货时显示）
  const shippingMethods = [
    { id: "all", name: "全部", icon: "⚡" },
    { 
      id: "cloud", 
      name: "云仓代发", 
      icon: "🏢", 
      tag: "推荐",
      description: "24小时发货，¥2/单"
    },
    { 
      id: "agent", 
      name: "代理自发", 
      icon: "📦",
      description: "自己打包发货"
    },
  ];

  // 🆕 新增：起订要求
  const minOrderOptions = [
    { id: "all", name: "全部", range: [0, Infinity] },
    { id: "1", name: "1件起订", range: [1, 1], tag: "零门槛" },
    { id: "10", name: "10件起订", range: [2, 10] },
    { id: "50", name: "50件起订", range: [11, 50] },
    { id: "100", name: "100件起订", range: [51, Infinity] },
  ];

  // 🆕 新增：库存状态
  const stockStatusOptions = [
    { id: "all", name: "全部" },
    { id: "sufficient", name: "✅ 充足", threshold: "> 1000件" },
    { id: "low", name: "⚠️ 紧张", threshold: "< 100件" },
    { id: "presale", name: "⏳ 预售", deliveryTime: "15天" },
    { id: "out", name: "❌ 缺货", status: "补货中" },
  ];

  // 官方渠道选项 - 使用品牌色和logo标识
  const officialChannels = [
    // ... 原有代码
```

---

### ✅ STEP 7: 更新 Mock 数据（第229-580行）

为每个商品添加 `supplyConfig` 和 `stockStatus` 字段。这里提供前3个商品的完整示例：

**P001 - 智能温控保温杯（云仓备货示例）：**

```typescript
    {
      id: "P001",
      name: "小米智能温控保温杯",
      supplier: "小米生态链",
      image: "figma:asset/8713cdd45bdcea8179fbbd47b670d201745f7d61.png",
      price: 199,
      cost: 89,
      profit: 110,
      profitMargin: 55.3,
      stock: 1250,
      presaleStock: 5000,
      sales: 3420,
      monthSales: 1234,
      rating: 4.8,
      reviews: 856,
      category: "日用品",
      productType: "normal",
      tags: ["利润品", "引流品"],
      aiScore: 92,
      shareUsers: 856,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "supply-pool",
      userStatus: "none",
      // 🆕 新增：供货配置（云仓备货）
      supplyConfig: {
        mode: 'cloud_warehouse_stock',
        inventoryLocation: 'cloud',
        shippingMethod: 'cloud',
        minOrderQty: 50,
        cloudWarehouse: {
          serviceFee: 2,
          storageFee: 200,
          shippingTime: "24小时内",
          minOrder: 50,
          currentStock: 2500,
          warehouseLocation: "广州云仓",
          wholesalePrice: 120,
        },
        wholesaleTiers: [
          { qty: 50, price: 120, profit: 79, profitMargin: 39.7 },
          { qty: 100, price: 115, profit: 84, profitMargin: 42.2 },
          { qty: 200, price: 110, profit: 89, profitMargin: 44.7 },
        ],
      },
      stockStatus: 'sufficient',
    },
```

**P002 - 鱼油（供应商代发示例）：**

```typescript
    {
      id: "P002",
      name: "美国AccuMega高纯EPA3000鱼油 60粒/瓶，550mg/粒",
      // ... 原有字段
      userStatus: "none",
      // 🆕 新增：供货配置（供应商代发）
      supplyConfig: {
        mode: 'supplier_dropship',
        inventoryLocation: 'supplier',
        shippingMethod: 'supplier',
        minOrderQty: 1,
      },
      stockStatus: 'sufficient',
    },
```

**P003 - 体验券（供应商代发示例）：**

```typescript
    {
      id: "P003",
      name: "onda溶脂仪器瘦腿体验",
      // ... 原有字段
      userStatus: "none",
      // 🆕 新增：供货配置（供应商代发）
      supplyConfig: {
        mode: 'supplier_dropship',
        inventoryLocation: 'supplier',
        shippingMethod: 'supplier',
        minOrderQty: 1,
      },
      stockStatus: 'sufficient',
    },
```

**其余商品（P004-P014）** 按相同模式添加：
- 对于一般商品：使用 `supplier_dropship` 模式
- 对于可以批量进货的：使用 `cloud_warehouse_stock` 模式
- 最少添加 `minOrderQty` 和 `stockStatus` 字段

---

### ✅ STEP 8: 在筛选面板中添加新的筛选UI

**找到位置：** 搜索 `{/* 进货形式 */}`（约第843行）

**在 "进货形式" 筛选部分之后，"官方收单渠道" 之前，添加以下代码：**

```tsx
            {/* 进货形式 */}
            <div>
              <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                <Grid className="w-3 h-3" />
                进货形式
              </div>
              <div className="flex flex-wrap gap-1.5">
                {supplyMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedSupplyMethods(toggleSelection(selectedSupplyMethods, method.id, "all"))}
                    className={`text-[10px] px-2 py-1.5 rounded-lg font-bold border transition-all relative ${
                      selectedSupplyMethods.includes(method.id)
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {method.name}
                    {method.tag && (
                      <span className="ml-1 text-[8px] px-1 py-0.5 rounded bg-[#CCFF00] text-black">
                        {method.tag}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 🆕 新增：供货模式筛选 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-[10px] font-black text-gray-900 uppercase tracking-wider flex items-center gap-1">
                  <Truck className="w-3 h-3" />
                  供货模式
                </div>
                <span className="text-[8px] text-gray-400">核心维度</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {supplyModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedSupplyMode(mode.id)}
                    className={`text-[10px] px-2.5 py-1.5 rounded-lg font-bold border transition-all relative ${
                      selectedSupplyMode === mode.id
                        ? "bg-black text-[#CCFF00] border-black"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="mr-1">{mode.icon}</span>
                    {mode.name}
                    {mode.tag && (
                      <span className="ml-1 text-[8px] px-1 py-0.5 rounded bg-[#CCFF00] text-black">
                        {mode.tag}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              {/* 模式说明 */}
              {selectedSupplyMode !== "all" && (
                <div className="mt-2 text-[9px] text-gray-500 bg-gray-50 rounded-lg p-2">
                  {supplyModes.find(m => m.id === selectedSupplyMode)?.description}
                </div>
              )}
            </div>

            {/* 🆕 新增：详细模式专属筛选 */}
            {filterMode === "advanced" && (
              <>
                {/* 发货方式（条件显示） */}
                {selectedSupplyMode === "cloud_warehouse_stock" && (
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      <Zap className="w-3 h-3 text-[#CCFF00]" />
                      <span className="text-[10px] text-gray-600 font-bold">发货方式</span>
                      <span className="text-[8px] text-[#CCFF00] bg-black px-1.5 py-0.5 rounded">云仓专属</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {shippingMethods.map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setSelectedShippingMethod(method.id)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                            selectedShippingMethod === method.id
                              ? "bg-black text-[#CCFF00]"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          }`}
                        >
                          <span className="mr-1">{method.icon}</span>
                          {method.name}
                          {method.tag && (
                            <span className="ml-1 text-[8px] text-yellow-600">{method.tag}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* 起订要求 */}
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <Package className="w-3 h-3 text-gray-400" />
                    <span className="text-[10px] text-gray-600 font-bold">起订要求</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {minOrderOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setSelectedMinOrder(option.id)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                          selectedMinOrder === option.id
                            ? "bg-black text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {option.name}
                        {option.tag && (
                          <span className="ml-1 text-[8px] text-green-600">{option.tag}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* 库存状态 */}
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    <Box className="w-3 h-3 text-gray-400" />
                    <span className="text-[10px] text-gray-600 font-bold">库存状态</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {stockStatusOptions.map((status) => (
                      <button
                        key={status.id}
                        onClick={() => setSelectedStockStatus(status.id)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                          selectedStockStatus === status.id
                            ? "bg-black text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {status.name}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* 详细模式 - 官方收单渠道 */}
            {filterMode === "advanced" && (
              <div>
                <div className="text-[10px] font-black text-gray-900 mb-2 uppercase tracking-wider flex items-center gap-1">
                  <Store className="w-3 h-3" />
                  官方收单渠道
                </div>
                {/* ... 原有官方渠道代码 ... */}
              </div>
            )}
```

---

## ✅ 完成检查清单

完成以上8个步骤后，请检查：

- [ ] 文件版本号更新为 v2.5.0
- [ ] 添加了 Warehouse 图标
- [ ] 添加了3个新接口（CloudWarehouseConfig, WholesaleTier, SupplyConfig）
- [ ] PurchaseProduct 接口添加了 supplyConfig 和 stockStatus 字段
- [ ] 添加了4个新状态变量
- [ ] 添加了4个新筛选选项数组（supplyModes, shippingMethods, minOrderOptions, stockStatusOptions）
- [ ] 至少为P001-P003商品添加了供货配置
- [ ] 在筛选面板中添加了新的筛选UI
- [ ] 保存文件，无TypeScript编译错误

---

## 🎯 验证方法

1. **启动开发服务器** - 确保没有编译错误
2. **打开进货采购页面** - 点击筛选按钮
3. **查看供货模式筛选** - 应该看到4个选项（全部、供应商代发、云仓备货、代理自发）
4. **切换到详细模式** - 应该看到额外的筛选维度
5. **选择"云仓备货"** - 应该出现"发货方式"条件筛选

---

## 📝 注意事项

1. **Mock数据更新** - 建议至少为P001-P003添加完整的供货配置，其他商品可以只添加基本字段
2. **筛选逻辑** - 当前版本只添加了UI，筛选逻辑会在下一阶段添加
3. **商品卡片** - 详细模式的云仓服务信息展示会在下一阶段实现

---

## 🚀 下一阶段（可选）

如果需要完整功能，还需要：

1. **实现筛选逻辑** - 根据新的筛选条件过滤商品
2. **更新商品卡片** - 在详细模式下显示云仓服务信息
3. **添加ROI预估** - 显示投资回报分析

需要我提供这些功能的代码吗？

---

**更新时间：** 2026-04-04  
**版本：** v2.5.0  
**文档作者：** AI助手
