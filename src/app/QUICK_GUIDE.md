# ✅ 角色Tab切换器 - 快速完成指南

## 🎯 目标

在**商品审核**和**供品中心**的黄绿色搜索区域添加Tab角色切换器（🏢 公司角色 ⇄ 👤 代理角色）

---

## ✅ 已完成

1. ✅ 创建了 `RoleTabSearchHeader` 组件
2. ✅ 添加了角色过滤状态和导入

---

## 🚀 只需2步完成

### 步骤 1：替换第 322-362 行（商品审核页搜索栏）

**文件**：`/components/miniapp/MiniSelectionPage.tsx`

**找到第 322 行**：
```tsx
<div className="relative z-10">
```

**将第 322-362 行的全部内容替换为**：
```tsx
<div className="relative z-10">
    <RoleTabSearchHeader
      roleFilter={roleFilter}
      onRoleChange={setRoleFilter}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      sortBy={sortBy}
      onSortChange={(val) => setSortBy(val as any)}
      isBatchMode={isBatchMode}
      onBatchToggle={() => {
        setIsBatchMode(!isBatchMode);
        if(isBatchMode) setSelectedProductIds([]);
      }}
      showFilters={showFilters}
      onFilterToggle={() => setShowFilters(!showFilters)}
      placeholder="搜索待审核商品..."
      batchLabel="批量审核"
      layoutId="activeRoleTabAudit"
    />
</div>
```

---

### 步骤 2：替换第 567-607 行（供品中心页搜索栏）

**找到第 567 行**：
```tsx
<div className="relative z-10">
```

**将第 567-607 行的全部内容替换为**：
```tsx
<div className="relative z-10">
    <RoleTabSearchHeader
      roleFilter={roleFilter}
      onRoleChange={setRoleFilter}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      sortBy={sortBy}
      onSortChange={(val) => setSortBy(val as any)}
      isBatchMode={isBatchMode}
      onBatchToggle={() => {
        setIsBatchMode(!isBatchMode);
        if(isBatchMode) setSelectedProductIds([]);
      }}
      showFilters={showFilters}
      onFilterToggle={() => setShowFilters(!showFilters)}
      placeholder="搜索选品库..."
      batchLabel="批量"
      layoutId="activeRoleTabSelection"
    />
</div>
```

---

## 🎨 完成后效果

```
┌──────────────────────────────────────┐
│  黄绿色区域 #CCFF00                   │
│                                      │
│  ┌────────────────────────────┐     │
│  │ 🏢 公司角色  👤 代理角色      │     │  ← 新增Tab
│  └────────────────────────────┘     │
│                                      │
│  [搜索框] [排序] [批量] [筛选]       │  ← 原搜索栏
│                                      │
└──────────────────────────────────────┘
```

**仅需替换两处，即可完成！** 🎉

---

## 📝 关键区别

### 商品审核（第322行）
- placeholder: "搜索待审核商品..."  
- batchLabel: "批量审核"  
- layoutId: "activeRoleTabAudit"

### 供品中心（第567行）  
- placeholder: "搜索选品库..."  
- batchLabel: "批量"  
- layoutId: "activeRoleTabSelection"

---

## ✨ 技术实现

### RoleTabSearchHeader 组件功能

1. **Tab切换器**：圆形容器 + 2个Tab横向排列
   - 公司角色：橙红渐变 `from-orange-500 to-red-500`
   - 代理角色：蓝青渐变 `from-blue-500 to-cyan-500`

2. **滑动动画**：使用 Motion `layoutId` 实现流畅背景切换

3. **搜索栏**：保持原样式（白色毛玻璃 + 搜索/排序/批量/筛选）

### 状态管理

```tsx
const [roleFilter, setRoleFilter] = useState<'company' | 'agent'>('company');
```

已在第 53 行添加完成 ✅

---

## 🔧 如何替换（VS Code）

1. 打开 `/components/miniapp/MiniSelectionPage.tsx`
2. 按 `Ctrl+G`（Windows）或 `Cmd+G`（Mac）跳转到第 322 行
3. 选中第 322-362 行，粘贴步骤1的代码
4. 跳转到第 567 行，选中第 567-607 行，粘贴步骤2的代码
5. 保存文件

**完成！打开小程序验证效果** 🚀

---

## 🎯 验证步骤

1. 打开小程序 → 选品中心
2. 查看顶部黄绿色区域是否有 Tab 切换器
3. 点击切换公司/代理角色，观察滑动动画
4. 切换到商品审核页面，验证同样效果
5. 确认两个页面的 Tab 动画独立（不互相干扰）

---

**仅需2步替换，即可完成整个功能！** ✨