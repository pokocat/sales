# 角色Tab切换器同步 - 实施指南

## ✅ 已完成

1. ✅ 创建了可复用组件 `/components/miniapp/RoleTabSearchHeader.tsx`
2. ✅ 在 MiniSelectionPage.tsx 中添加了角色过滤状态：`roleFilter: 'company' | 'agent'`  
3. ✅ 导入了 RoleTabSearchHeader 组件

## 🔧 需要手动完成的步骤

### 步骤 1：替换商品审核页面的搜索栏（第 322-362 行）

**位置**：`/components/miniapp/MiniSelectionPage.tsx` 第 322-362 行

**原代码**：
```tsx
<div className="relative z-10">
    {/* Search Bar - Unified Style - Optimized */}
    <div className="bg-white/90 backdrop-blur-md rounded-full h-11 ...">
        ...整个搜索栏代码...
    </div>
</div>
```

**替换为**：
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

### 步骤 2：替换供品中心页面的搜索栏（第 567-607 行）

**位置**：`/components/miniapp/MiniSelectionPage.tsx` 第 567-607 行

**原代码**：
```tsx
<div className="relative z-10">
    {/* Search Bar - Unified Style - Optimized */}
    <div className="bg-white/90 backdrop-blur-md rounded-full h-11 ...">
        ...整个搜索栏代码...
    </div>
</div>
```

**替换为**：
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

**注意区别**：
- 商品审核：`placeholder="搜索待审核商品..."`、`batchLabel="批量审核"`、`layoutId="activeRoleTabAudit"`
- 供品中心：`placeholder="搜索选品库..."`、`batchLabel="批量"`、`layoutId="activeRoleTabSelection"`

---

## 🎨 最终效果

### 黄绿色搜索区域结构

```
┌─────────────────────────────────────┐
│  黄绿色背景 (#CCFF00)                 │
│                                     │
│  ┌────────────────────────────┐    │
│  │ ▓▓▓▓▓▓▓▓▓  ░░░░░░░░░░      │    │
│  │ 🏢 公司角色  👤 代理角色      │    │  ← Tab切换器
│  │ (橙红渐变)   (蓝青渐变)       │    │
│  └────────────────────────────┘    │
│                                     │
│  [搜索框] [排序] [批量] [筛选]      │  ← 搜索栏
│                                     │
└─────────────────────────────────────┘
```

### Tab切换器特点

1. **圆形容器**：黑色半透明背景 + 毛玻璃效果
2. **2个Tab横向排列**：
   - 🏢 公司角色：橙红渐变 `from-orange-500 to-red-500`
   - 👤 代理角色：蓝青渐变 `from-blue-500 to-cyan-500`
3. **滑动动画**：使用 Motion `layoutId` 实现流畅切换
4. **白色文字**：选中态白色，未选中灰色

---

## 🚀 验证步骤

完成替换后：

1. 打开小程序端 → 选品中心
2. 查看顶部黄绿色区域是否有Tab切换器
3. 点击切换公司/代理角色，观察滑动动画
4. 切换到商品审核页面，验证同样效果

---

## 📝 技术细节

### 组件 Props

```typescript
interface RoleTabSearchHeaderProps {
  roleFilter: 'company' | 'agent';        // 当前角色
  onRoleChange: (role) => void;          // 切换回调
  searchQuery: string;                    // 搜索词
  onSearchChange: (value) => void;       // 搜索回调
  sortBy: 'ai' | 'profit' | 'sales' | 'price'; // 排序
  onSortChange: (value) => void;         // 排序回调
  isBatchMode: boolean;                   // 批量模式
  onBatchToggle: () => void;             // 批量切换
  showFilters: boolean;                   // 筛选显示
  onFilterToggle: () => void;            // 筛选切换
  placeholder?: string;                   // 搜索占位符
  batchLabel?: string;                    // 批量按钮文字
  layoutId?: string;                      // 动画ID（防冲突）
}
```

### 样式系统

- **容器**：`bg-black/10 backdrop-blur-sm rounded-full p-1 border border-black/20`
- **Tab按钮**：`px-5 py-2 rounded-full font-black text-xs uppercase`
- **选中态**：渐变背景 + 白色文字 + 阴影
- **未选中**：透明背景 + 半透明黑色文字

---

## ✨ 后续优化建议

如果需要角色过滤生效，可以：

1. 在商品数据中添加 `roleCategory: 'company' | 'agent'` 字段
2. 在 `getSortedProducts()` 函数中添加角色过滤：
   ```tsx
   if (roleFilter) {
     sorted = sorted.filter(p => p.roleCategory === roleFilter);
   }
   ```

3. 更新模拟数据示例：
   ```tsx
   {
     id: 'LOCAL001',
     name: '智能温控保温杯',
     roleCategory: 'company',  // 添加此字段
     ...
   }
   ```

---

## 📞 如有问题

如果替换过程中遇到问题，请检查：
1. 是否正确导入了 `RoleTabSearchHeader` 组件
2. 是否添加了 `roleFilter` 状态
3. layoutId 是否在两个位置使用不同值（防止动画冲突）

**替换完成后，您将拥有与分润配置页面一致的Tab角色切换体验！** 🎉