# 紧急修复说明

## 问题
MiniAgentPurchase.tsx 文件第243行的状态初始化值错误导致整个应用无法加载。

## 需要修复的文件和行号

1. `/components/miniapp/MiniAgentPurchase.tsx` - 第243行
2. `/components/miniapp/MiniAppPages.tsx` - 第156行  
3. `/components/miniapp/MiniSelectionPage.tsx` - 第58行
4. `/components/miniapp/MiniAgentWarehouse.tsx` - 第120行

## 修复内容

### 当前（错误）代码：
```typescript
const [selectedSupplyMethods, setSelectedSupplyMethods] = useState<string[]>(["全部"]);
```

### 应改为（正确）代码：
```typescript
const [selectedSupplyMethods, setSelectedSupplyMethods] = useState<string[]>(["all"]);
```

## 原因
supplyMethods 数组中"全部"的 id 是 `"all"`（见第266行），不是 `"全部"`。初始值必须匹配 id 值。

## 透明度修改（可选恢复）
如果需要恢复透明度修改，将以下三处的 `/30` 移除：
- 第1832-1839行：`bg-xxx-50/30` 改为 `bg-xxx-50`
- 第1879行：`bg-red-50/30` 改为 `bg-red-50`  
- 第1906行：`bg-slate-100/30` 改为 `bg-slate-100`
