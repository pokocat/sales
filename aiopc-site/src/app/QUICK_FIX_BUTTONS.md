# ⚡ 快速修复：批量和筛选按钮样式同步

## 🎯 目标
使**商品审核页面**的按钮样式与**供品中心**完全一致。

---

## 📝 修改步骤

### 步骤 1：打开文件
`/components/miniapp/MiniSelectionPage.tsx`

---

### 步骤 2：定位到第 353 行

**查找以下代码：**
```tsx
className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}
```

**修改为（只改一个词）：**
```tsx
className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-[#EFF2E6] text-gray-600 hover:bg-black hover:text-white'}`}
```

**改动：** `bg-gray-100` → `bg-[#EFF2E6]`

---

### 步骤 3：定位到第 358 行

**查找以下代码：**
```tsx
<button onClick={() => setShowFilters(!showFilters)} className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${showFilters ? 'bg-black text-[#CCFF00] shadow-lg rotate-90 scale-105' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}>
```

**修改为：**
```tsx
<button onClick={() => setShowFilters(!showFilters)} className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${showFilters ? 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white rotate-90 scale-105' : 'bg-black text-[#CCFF00] shadow-lg'}`}>
```

**改动：** 对调三元运算符 `? :` 的两个分支

---

## ✅ 验证

修改完成后，商品审核和供品中心的按钮应该完全一致：

| 按钮 | 默认状态 | 激活后 |
|------|----------|--------|
| **批量** | 浅绿灰 `#EFF2E6` | 黑底黄字 |
| **筛选** | **黑底黄字** 🌟 | 灰底+旋转 |

**设计理念：** 筛选按钮作为默认焦点，黑底黄字更符合赛博朋克风格 ⚡

---

## 🔍 快速搜索定位

在编辑器中使用 Ctrl+F 搜索：

1. **第 353 行**：搜索 `'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}` 
2. **第 358 行**：搜索 `showFilters ? 'bg-black text-[#CCFF00] shadow-lg rotate-90 scale-105'`

每个搜索结果的**第一个匹配项**就是要修改的地方。

---

**预计修改时间：1 分钟** ⏱️
