# 🎨 批量和筛选按钮样式同步

## 📍 需要修改的位置

### ✅ 目标样式（供品中心 - 第599和604行）
```tsx
// 批量按钮（未激活时）
className={`... ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-[#EFF2E6] text-gray-600 hover:bg-black hover:text-white'}`}

// 筛选按钮（默认黑底黄字）
className={`... ${showFilters ? 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white rotate-90 scale-105' : 'bg-black text-[#CCFF00] shadow-lg'}`}
```

---

## 🔧 修改 1：商品审核页面 - 批量按钮（第353行）

### 查找：
```tsx
className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}
```

### 替换为：
```tsx
className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-[#EFF2E6] text-gray-600 hover:bg-black hover:text-white'}`}
```

**改动：** `bg-gray-100` → `bg-[#EFF2E6]` （浅绿灰色）

---

## 🔧 修改 2：商品审核页面 - 筛选按钮（第358行）

### 查找：
```tsx
<button onClick={() => setShowFilters(!showFilters)} className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${showFilters ? 'bg-black text-[#CCFF00] shadow-lg rotate-90 scale-105' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}>
```

### 替换为：
```tsx
<button onClick={() => setShowFilters(!showFilters)} className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${showFilters ? 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white rotate-90 scale-105' : 'bg-black text-[#CCFF00] shadow-lg'}`}>
```

**改动：** 对调三元运算符的两个分支（默认显示黑底黄字）

---

## ✅ 预期效果

修改完成后，**商品审核**和**供品中心**的按钮将完全一致：

| 按钮 | 默认状态 | 激活状态 |
|------|----------|----------|
| 批量 | 浅绿灰底 `#EFF2E6` | 黑底黄字 `#CCFF00` |
| 筛选 | **黑底黄字** `#CCFF00` | 灰底 + 旋转90° |

**视觉统一度：** 默认状态下，筛选按钮作为黑底黄字的"焦点按钮"，与整体赛博朋克风格呼应 🎯
