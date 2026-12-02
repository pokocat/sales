# 🔧 手动替换指南

由于文件编辑工具遇到字符串匹配问题，请手动完成以下两步替换：

---

## 第 1 步：替换商品审核页面搜索栏（第 322-362 行）

### 找到以下代码（约在第322行）：

```tsx
              <div className="relative z-10">
                  {/* Search Bar - Unified Style - Optimized */}
                  <div className="bg-white/90 backdrop-blur-md rounded-full h-11 flex items-center px-4 shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-white/60 ring-1 ring-black/5">
                      <Sparkles className="w-4 h-4 text-black mr-2 shrink-0 animate-pulse" />
                      <input 
                          type="text" 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="搜索待审核商品..." 
                          className="flex-1 text-xs bg-transparent border-none outline-none placeholder:text-gray-400 font-bold text-black" 
                      />
                      <div className="w-px h-4 bg-gray-200 mx-2"></div>
                      <div className="flex items-center relative mr-1">
                          <ArrowUpDown className="w-3 h-3 text-black absolute left-0 pointer-events-none opacity-60" />
                          <select 
                              value={sortBy}
                              onChange={(e) => setSortBy(e.target.value as any)}
                              className="appearance-none bg-transparent text-[10px] font-bold text-gray-700 pl-4 py-1 focus:outline-none cursor-pointer hover:text-black transition-colors"
                          >
                              <option value="ai" className="text-black">AI推荐</option>
                              <option value="profit" className="text-black">利润优先</option>
                              <option value="sales" className="text-black">销量优先</option>
                              <option value="price" className="text-black">价格最低</option>
                          </select>
                      </div>
                      <div className="w-px h-4 bg-gray-200 mr-2"></div>
                      <button 
                        onClick={() => {
                            setIsBatchMode(!isBatchMode);
                            if(isBatchMode) setSelectedProductIds([]);
                        }}
                        className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}
                      >
                        {isBatchMode ? '完成' : '批量审核'}
                      </button>
                      <div className="w-px h-4 bg-gray-200 mr-2"></div>
                      <button onClick={() => setShowFilters(!showFilters)} className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${showFilters ? 'bg-black text-[#CCFF00] shadow-lg rotate-90 scale-105' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}>
                          <Filter className="w-3.5 h-3.5" />
                      </button>
                  </div>
              </div>
```

### 替换为：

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

## 第 2 步：替换供品中心页面搜索栏（第 568-608 行）

### 找到以下代码（约在第568行）：

```tsx
              <div className="relative z-10">
                  {/* Search Bar - Unified Style - Optimized */}
                  <div className="bg-white/90 backdrop-blur-md rounded-full h-11 flex items-center px-4 shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-white/60 ring-1 ring-black/5">
                      <Sparkles className="w-4 h-4 text-black mr-2 shrink-0 animate-pulse" />
                      <input 
                          type="text" 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="搜索选品库..." 
                          className="flex-1 text-xs bg-transparent border-none outline-none placeholder:text-gray-400 font-bold text-black" 
                      />
                      <div className="w-px h-4 bg-gray-200 mx-2"></div>
                      <div className="flex items-center relative mr-1">
                          <ArrowUpDown className="w-3 h-3 text-black absolute left-0 pointer-events-none opacity-60" />
                          <select 
                              value={sortBy}
                              onChange={(e) => setSortBy(e.target.value as any)}
                              className="appearance-none bg-transparent text-[10px] font-bold text-gray-700 pl-4 py-1 focus:outline-none cursor-pointer hover:text-black transition-colors"
                          >
                              <option value="ai" className="text-black">AI推荐</option>
                              <option value="profit" className="text-black">利润优先</option>
                              <option value="sales" className="text-black">销量优先</option>
                              <option value="price" className="text-black">价格最低</option>
                          </select>
                      </div>
                      <div className="w-px h-4 bg-gray-200 mr-2"></div>
                      <button 
                        onClick={() => {
                            setIsBatchMode(!isBatchMode);
                            if(isBatchMode) setSelectedProductIds([]);
                        }}
                        className={`h-7 px-3 rounded-lg text-[10px] font-black tracking-wide transition-all mr-2 flex items-center justify-center whitespace-nowrap ${isBatchMode ? 'bg-black text-[#CCFF00] shadow-md' : 'bg-[#EFF2E6] text-gray-600 hover:bg-black hover:text-white'}`}
                      >
                        {isBatchMode ? '完成' : '批量'}
                      </button>
                      <div className="w-px h-4 bg-gray-200 mr-2"></div>
                      <button onClick={() => setShowFilters(!showFilters)} className={`p-1.5 rounded-full transition-all duration-300 ease-out active:scale-95 ${showFilters ? 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white rotate-90 scale-105' : 'bg-black text-[#CCFF00] shadow-lg'}`}>
                          <Filter className="w-3.5 h-3.5" />
                      </button>
                  </div>
              </div>
```

### 替换为：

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

## ✅ 检查清单

完成替换后，请确认：

- [ ] 第一处（商品审核）使用 `layoutId="activeRoleTabAudit"`
- [ ] 第二处（供品中心）使用 `layoutId="activeRoleTabSelection"`  
- [ ] placeholder 分别为 "搜索待审核商品..." 和 "搜索选品库..."
- [ ] batchLabel 分别为 "批量审核" 和 "批量"
- [ ] 文件已保存
- [ ] 无语法错误

---

## 🎯 验证

1. 打开浏览器开发工具
2. 进入选品中心 → 看到Tab切换器  
3. 进入商品审核 → 看到Tab切换器
4. 点击切换角色，观察动画效果

**完成后，您将拥有与分润配置页面完全一致的Tab体验！** 🎉