# 📝 代理进货采购页面 - 关键代码片段更新

## 🎯 快速导航

1. [更新1：导入和接口定义](#更新1导入和接口定义)
2. [更新2：状态管理](#更新2状态管理)
3. [更新3：筛选选项定义](#更新3筛选选项定义)
4. [更新4：筛选面板UI](#更新4筛选面板ui)
5. [更新5：Mock数据示例](#更新5mock数据示例)

---

## 更新1：导入和接口定义

### 位置：文件开头（第1-77行）

#### A. 添加 Warehouse 图标

在导入语句中添加（第46行附近）：

```typescript
import {
  // ... 所有原有图标
  Warehouse, // 新增：云仓图标 - 添加到最后
} from "lucide-react";
```

#### B. 在 `interface PurchaseProduct` 之前添加新接口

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
```

#### C. 更新 `PurchaseProduct` 接口

在接口末尾（第76行附近）添加两个新字段：

```typescript
interface PurchaseProduct {
  // ... 所有原有字段
  userStatus?: "none" | "in_cart" | "listing";
  // 🆕 新增字段
  supplyConfig?: SupplyConfig;
  stockStatus?: 'sufficient' | 'low' | 'presale' | 'out';
}
```

---

## 更新2：状态管理

### 位置：组件内部（第112-122行附近）

在 `// 筛选相关状态` 部分，添加新状态：

```typescript
  // 筛选相关状态
  const [filterMode, setFilterMode] = useState<"simple" | "advanced">("simple");
  const [cardTemplate, setCardTemplate] = useState<"standard" | "detailed">("standard");
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(["all"]);
  const [selectedSupplyMethods, setSelectedSupplyMethods] = useState<string[]>(["全部"]);
  const [selectedSources, setSelectedSources] = useState<string[]>(["all"]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["all"]);
  const [selectedTags, setSelectedTags] = useState<string[]>(["全部"]);
  const [selectedOfficialChannels, setSelectedOfficialChannels] = useState<string[]>([]);
  const [selectedSettlementMethod, setSelectedSettlementMethod] = useState<string>("全部");
  
  // 🆕 新增：供货模式筛选
  const [selectedSupplyMode, setSelectedSupplyMode] = useState<string>("all");
  
  // 🆕 新增：发货方式筛选（条件显示）
  const [selectedShippingMethod, setSelectedShippingMethod] = useState<string>("all");
  
  // 🆕 新增：起订要求筛选
  const [selectedMinOrder, setSelectedMinOrder] = useState<string>("all");
  
  // 🆕 新增：库存状态筛选
  const [selectedStockStatus, setSelectedStockStatus] = useState<string>("all");
```

---

## 更新3：筛选选项定义

### 位置：在 `supplyMethods` 定义之后（第143行附近）

#### A. 在原有 `supplyMethods` 之后添加新的供货模式定义：

```typescript
  // 保留原有的 supplyMethods 用于进货形式
  const supplyMethods = [
    { id: "all", name: "全部", tag: null },
    { id: "dropship", name: "一件代发", tag: "推荐" },
    { id: "presale", name: "预采购", tag: null },
    { id: "presale_official", name: "预采购+官方代销", tag: "⭐" },
    { id: "exclusive", name: "独家授权", tag: "💎" },
    { id: "oem", name: "OEM贴牌", tag: "🏷️" },
    { id: "cps", name: "纯CPS", tag: "热门" },
    { id: "virtual", name: "虚拟商品", tag: null },
    { id: "overseas", name: "海外直邮", tag: null },
    { id: "service", name: "服务交付", tag: null },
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
```

---

## 更新4：筛选面板UI

### 位置：FilterPanel 组件内部（第843行之后，在"进货形式"筛选之后）

在"进货形式"筛选部分之后，添加新的筛选维度：

```tsx
            {/* 进货形式 */}
            <div>
              {/* ... 原有代码 ... */}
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

            {/* 原有的其他筛选维度... */}
```

---

## 更新5：Mock数据示例

### 位置：availableProducts 数组（第229行开始）

更新前3个商品作为示例，其他商品可以按相同模式更新：

```typescript
  const availableProducts: PurchaseProduct[] = [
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
    {
      id: "P002",
      name: "美国AccuMega高纯EPA3000鱼油 60粒/瓶，550mg/粒",
      supplier: "跨境保健品直供",
      image: "figma:asset/5d3fee927c44645f7c5429915f33183ceaa9f5d9.png",
      price: 299,
      cost: 145,
      profit: 154,
      profitMargin: 51.5,
      stock: 800,
      presaleStock: 1200,
      sales: 5600,
      monthSales: 2100,
      rating: 4.9,
      reviews: 1200,
      category: "保健品",
      productType: "cross-border",
      tags: ["进口", "高端"],
      aiScore: 88,
      shareUsers: 1500,
      status: "active",
      supplyMethod: "海外直邮",
      supplyStatus: "platform-hot",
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
    {
      id: "P003",
      name: "onda溶脂仪器瘦腿体验",
      supplier: "本地美容院",
      image: "figma:asset/645f01998b5da15e92f02be2fd5bba10d3c3b3e9.png",
      price: 168,
      cost: 68,
      profit: 100,
      profitMargin: 59.5,
      stock: 1500,
      presaleStock: 2000,
      sales: 1200,
      monthSales: 450,
      rating: 4.7,
      reviews: 320,
      category: "美容体验",
      productType: "local-life",
      tags: ["体验券", "季节性"],
      aiScore: 85,
      shareUsers: 320,
      status: "active",
      supplyMethod: "一件代发",
      supplyStatus: "new",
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
    // 其他商品按相同模式添加 supplyConfig 和 stockStatus 字段
  ];
```

---

## 📝 更新检查清单

完成以上更新后，请检查：

- [ ] 导入语句包含 `Warehouse` 图标
- [ ] 新增3个接口定义（CloudWarehouseConfig, WholesaleTier, SupplyConfig）
- [ ] PurchaseProduct 接口添加2个新字段
- [ ] 添加4个新状态（supplyMode, shippingMethod, minOrder, stockStatus）
- [ ] 添加4个新筛选选项数组
- [ ] 筛选面板UI添加新的筛选维度
- [ ] Mock数据更新（至少前3个商品）
- [ ] 无TypeScript编译错误

---

## 🎯 下一步

完成以上更新后，你还需要：

1. **更新筛选逻辑** - 在 `getFilteredProducts` 函数中添加新的筛选条件
2. **更新商品卡片** - 在详细模式下显示云仓服务信息
3. **测试功能** - 确保筛选和显示正常工作

需要我提供这些部分的代码吗？
