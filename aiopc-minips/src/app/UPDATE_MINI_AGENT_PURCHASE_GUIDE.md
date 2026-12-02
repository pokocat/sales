# 🚀 代理进货采购页面更新 - Step by Step

## 📋 更新计划

由于 MiniAgentPurchase.tsx 文件较大（2000+行），我将分步创建关键更新代码片段，你可以手动合并或我可以创建完整的新文件。

---

## Step 1: 更新接口定义

在文件顶部，替换原有的 `PurchaseProduct` 接口：

```typescript
// 新增：云仓配置接口
interface CloudWarehouseConfig {
  serviceFee: number;          // 代发服务费 ¥/单
  storageFee: number;          // 仓储费 ¥/月
  shippingTime: string;        // 发货时效
  minOrder: number;            // 起订量
  currentStock: number;        // 云仓库存
  warehouseLocation: string;   // 仓库位置
  wholesalePrice: number;      // 批发价
}

// 新增：批发阶梯价接口
interface WholesaleTier {
  qty: number;
  price: number;
  profit: number;
  profitMargin: number;
}

// 新增：供货配置接口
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
  id: string;
  name: string;
  supplier: string;
  image: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  stock: number;
  presaleStock: number;
  sales: number;
  monthSales: number;
  rating: number;
  reviews: number;
  category: string;
  productType: string;
  tags: string[];
  aiScore: number;
  shareUsers: number;
  status: "active";
  supplyMethod: string;
  supplyStatus?: string;
  userStatus?: "none" | "in_cart" | "listing";
  // 新增字段
  supplyConfig?: SupplyConfig;
  stockStatus?: 'sufficient' | 'low' | 'presale' | 'out';
}
```

---

## Step 2: 添加 Warehouse 图标导入

在导入部分添加：

```typescript
import {
  // ... 原有图标
  Warehouse, // 新增：云仓图标
} from "lucide-react";
```

---

## Step 3: 添加新的状态管理

在组件内部，添加新的状态：

```typescript
// 新增：供货模式筛选
const [selectedSupplyMode, setSelectedSupplyMode] = useState<string>("all");

// 新增：发货方式筛选（条件显示）
const [selectedShippingMethod, setSelectedShippingMethod] = useState<string>("all");

// 新增：起订要求筛选
const [selectedMinOrder, setSelectedMinOrder] = useState<string>("all");

// 新增：库存状态筛选
const [selectedStockStatus, setSelectedStockStatus] = useState<string>("all");
```

---

## Step 4: 定义供货模式选项

替换原有的 `supplyMethods`，改为：

```typescript
// 供货模式（主要筛选维度）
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

// 发货方式（云仓备货时显示）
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

// 起订要求
const minOrderOptions = [
  { id: "all", name: "全部", range: [0, Infinity] },
  { id: "1", name: "1件起订", range: [1, 1], tag: "零门槛" },
  { id: "10", name: "10件起订", range: [2, 10] },
  { id: "50", name: "50件起订", range: [11, 50] },
  { id: "100", name: "100件起订", range: [51, Infinity] },
];

// 库存状态
const stockStatusOptions = [
  { id: "all", name: "全部" },
  { id: "sufficient", name: "✅ 充足", threshold: "> 1000件" },
  { id: "low", name: "⚠️ 紧张", threshold: "< 100件" },
  { id: "presale", name: "⏳ 预售", deliveryTime: "15天" },
  { id: "out", name: "❌ 缺货", status: "补货中" },
];

// 保留原有的进货形式作为产品类型维度
const supplyTypes = [
  "全部",
  "标品一件代发",
  "预采购批发",
  "预采购+官方代销",
  "独家授权",
  "OEM贴牌",
  "纯CPS",
  "虚拟商品",
  "海外直邮",
  "服务交付",
];
```

---

## Step 5: 更新 Mock 数据（前3个商品示例）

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
    // 新增：供货配置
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
    // 新增：供货配置（供应商代发）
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
    // 新增：供货配置（供应商代发）
    supplyConfig: {
      mode: 'supplier_dropship',
      inventoryLocation: 'supplier',
      shippingMethod: 'supplier',
      minOrderQty: 1,
    },
    stockStatus: 'sufficient',
  },
  // ... 其他商品类似更新
];
```

---

## 下一步

我可以：

1. **创建完整的新文件** - 包含所有2000+行代码的完整更新版本
2. **继续提供代码片段** - 给你筛选面板UI、商品卡片等关键部分的更新代码
3. **创建补丁文件** - 只包含需要修改的部分

**你希望我怎么做？**

推荐：由于文件很大，我建议创建完整的新文件，这样可以确保所有更新都正确集成。

需要我创建完整文件吗？
