# 云仓管理 UI 快速参考卡 🏢⚡

> 赛博朋克智能仓储系统设计速查

## 🎨 核心配色（复制即用）

```tsx
// Header区域
bg-gradient-to-br from-black via-gray-900 to-black

// 网格背景（20px）
bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px]

// 扫描线
bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent

// 统计卡片
bg-white/5 backdrop-blur-xl border border-white/10

// 入库绿色渐变
bg-gradient-to-br from-green-500 to-emerald-600

// 出库蓝色渐变
bg-gradient-to-br from-blue-500 to-cyan-600

// 操作按钮黄绿渐变
bg-gradient-to-br from-[#CCFF00] to-[#B8E600]

// 库存价值卡片
bg-gradient-to-br from-black via-gray-900 to-black
```

## 📦 Header组件（完整模板）

```tsx
<div className="bg-gradient-to-br from-black via-gray-900 to-black px-5 pt-14 pb-6 relative overflow-hidden">
  {/* 1. 动态网格背景 */}
  <div className="absolute inset-0 opacity-20">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px] animate-pulse"></div>
  </div>

  {/* 2. 扫描线（3秒无限循环） */}
  <motion.div
    className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"
    animate={{ top: ["0%", "100%"] }}
    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
  ></motion.div>

  {/* 3. 霓虹光线 */}
  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"></div>
  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent"></div>

  {/* 4. 返回按钮 */}
  <button className="absolute top-12 left-4 w-9 h-9 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20 hover:bg-[#CCFF00] hover:border-[#CCFF00] transition-all group">
    <ChevronLeft className="w-5 h-5 text-white group-hover:text-black transition-colors" />
  </button>

  {/* 5. 标题区 */}
  <div className="relative z-10">
    <div className="flex items-center gap-3 mb-4">
      {/* 图标容器 */}
      <div className="w-12 h-12 bg-[#CCFF00] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.4)] relative">
        <Warehouse className="w-6 h-6 text-black" />
        {/* 在线状态点 */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>
      </div>
      {/* 标题 */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          📦 云仓管理
        </h1>
        <p className="text-xs text-gray-400 font-medium mt-0.5">
          Smart Warehouse System
        </p>
      </div>
    </div>

    {/* 6. 统计卡片（3列） */}
    <div className="grid grid-cols-3 gap-2">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-2.5">
        <div className="flex items-center gap-1.5 mb-1">
          <Box className="w-3 h-3 text-[#CCFF00]" />
          <span className="text-[9px] text-gray-400 font-bold">库存总量</span>
        </div>
        <p className="text-lg font-black text-white">2910</p>
        <p className="text-[9px] text-gray-500 font-medium">SKU数</p>
      </div>
      {/* 其他2个卡片... */}
    </div>
  </div>

  {/* 7. 浮动粒子 */}
  <div className="absolute top-1/4 right-10 w-2 h-2 bg-[#CCFF00] rounded-full animate-ping"></div>
  <div className="absolute bottom-1/4 left-10 w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-pulse"></div>
</div>
```

## 🏷️ Tab导航栏

```tsx
<div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 bg-white sticky top-0 z-20">
  {[
    { id: "overview", label: "📊 实时监控" },
    { id: "inventory", label: "📦 库存管理" },
    { id: "zones", label: "🏢 分区详情" },
  ].map((tab) => (
    <button
      key={tab.id}
      className={`flex-1 px-3 py-2.5 rounded-xl font-bold text-xs transition-all ${
        activeTab === tab.id
          ? "bg-black text-[#CCFF00] shadow-lg"
          : "bg-gray-50 text-gray-500 hover:bg-gray-100"
      }`}
    >
      {tab.label}
    </button>
  ))}
</div>
```

## 💎 库存价值卡片

```tsx
<div className="bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl p-5 relative overflow-hidden">
  {/* 网格背景 */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.5)_1px,transparent_1px)] bg-[size:15px_15px]"></div>
  </div>

  <div className="relative z-10">
    <div className="flex items-center gap-2 mb-4">
      <Layers className="w-5 h-5 text-[#CCFF00]" />
      <h3 className="text-sm font-black text-white">💎 库存价值</h3>
    </div>
    <p className="text-4xl font-black text-[#CCFF00] mb-2">¥568.0万</p>
    <p className="text-xs text-gray-400">当前仓储总价值</p>
  </div>

  {/* 光晕装饰 */}
  <div className="absolute top-5 right-5 w-20 h-20 bg-[#CCFF00]/10 rounded-full blur-3xl"></div>
</div>
```

## ↕️ 出入库流量卡片（2列）

```tsx
<div className="grid grid-cols-2 gap-3">
  {/* 入库 - 绿色渐变 */}
  <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-4 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-3">
        <ArrowDownRight className="w-5 h-5 text-white" />
        <span className="text-xs text-white/80 font-bold">今日入库</span>
      </div>
      <p className="text-3xl font-black text-white mb-1">156</p>
      <p className="text-xs text-white/70 font-medium">件商品入仓</p>
    </div>
  </div>

  {/* 出库 - 蓝色渐变 */}
  <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-4 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-3">
        <ArrowUpRight className="w-5 h-5 text-white" />
        <span className="text-xs text-white/80 font-bold">今日出库</span>
      </div>
      <p className="text-3xl font-black text-white mb-1">234</p>
      <p className="text-xs text-white/70 font-medium">件商品出仓</p>
    </div>
  </div>
</div>
```

## 🏢 分区状态卡片

```tsx
<div className="bg-gray-50 rounded-xl p-3">
  {/* 头部 */}
  <div className="flex items-start justify-between mb-2">
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-1">
        <h4 className="text-xs font-black text-black">A区 - 常温仓</h4>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
      </div>
      <p className="text-[10px] text-gray-500 font-medium flex items-center gap-1">
        <MapPin className="w-3 h-3" />
        深圳 龙岗
      </p>
    </div>
    <div className="text-right">
      <p className="text-xs font-black text-black">75%</p>
      <p className="text-[9px] text-gray-500 font-medium">7500/10000</p>
    </div>
  </div>

  {/* 进度条 */}
  <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: "75%" }}
      className="h-full bg-green-500"
    ></motion.div>
  </div>

  {/* 环境数据 */}
  <div className="flex items-center gap-3">
    <div className="flex items-center gap-1">
      <ThermometerSun className="w-3 h-3 text-orange-500" />
      <span className="text-[10px] text-gray-600 font-bold">25°C</span>
    </div>
    <div className="flex items-center gap-1">
      <Activity className="w-3 h-3 text-blue-500" />
      <span className="text-[10px] text-gray-600 font-bold">60%</span>
    </div>
    <div className="flex items-center gap-1 ml-auto">
      <Box className="w-3 h-3 text-gray-500" />
      <span className="text-[10px] text-gray-600 font-bold">1250 SKU</span>
    </div>
  </div>
</div>
```

## ⚡ 快捷操作按钮（2x2网格）

```tsx
<div className="grid grid-cols-2 gap-3">
  {/* 入库登记 - 黄绿渐变 */}
  <button className="bg-gradient-to-br from-[#CCFF00] to-[#B8E600] rounded-xl p-4 text-left hover:scale-105 transition-transform">
    <Plus className="w-5 h-5 text-black mb-2" />
    <p className="text-sm font-black text-black">入库登记</p>
    <p className="text-[10px] text-black/60 font-medium">新商品入仓</p>
  </button>

  {/* 出库操作 - 黑色渐变 */}
  <button className="bg-gradient-to-br from-gray-800 to-black rounded-xl p-4 text-left hover:scale-105 transition-transform">
    <Minus className="w-5 h-5 text-[#CCFF00] mb-2" />
    <p className="text-sm font-black text-white">出库操作</p>
    <p className="text-[10px] text-gray-400 font-medium">商品发货出仓</p>
  </button>

  {/* 库存盘点 - 蓝色渐变 */}
  <button className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-left hover:scale-105 transition-transform">
    <RotateCw className="w-5 h-5 text-white mb-2" />
    <p className="text-sm font-black text-white">库存盘点</p>
    <p className="text-[10px] text-white/70 font-medium">盘点核对</p>
  </button>

  {/* 扫码管理 - 紫色渐变 */}
  <button className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-left hover:scale-105 transition-transform">
    <QrCode className="w-5 h-5 text-white mb-2" />
    <p className="text-sm font-black text-white">扫码管理</p>
    <p className="text-[10px] text-white/70 font-medium">快速操作</p>
  </button>
</div>
```

## 📦 库存商品卡片

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-[#CCFF00] transition-all"
>
  {/* 标题 + 状态 */}
  <div className="flex items-start justify-between mb-3">
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-1">
        <h4 className="text-sm font-black text-black">智能手环 Pro</h4>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-gray-400 font-mono font-bold">SKU20240001</span>
        <span className="text-[10px] text-gray-400">•</span>
        <span className="text-[10px] text-gray-500 font-medium">数码3C</span>
      </div>
    </div>
    <div className="px-2 py-1 rounded-lg text-[10px] font-black bg-green-50 text-green-700">
      充足
    </div>
  </div>

  {/* 位置标签 */}
  <div className="flex items-center gap-3 mb-3">
    <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1">
      <MapPin className="w-3 h-3 text-gray-500" />
      <span className="text-[10px] text-gray-700 font-bold">A区</span>
    </div>
    <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1">
      <Archive className="w-3 h-3 text-gray-500" />
      <span className="text-[10px] text-gray-700 font-bold">A-01-05</span>
    </div>
    <div className="flex items-center gap-1 ml-auto">
      <Clock className="w-3 h-3 text-gray-400" />
      <span className="text-[10px] text-gray-400 font-medium">2小时前</span>
    </div>
  </div>

  {/* 库存进度条 */}
  <div className="mb-3">
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-xs font-bold text-gray-700">库存数量</span>
      <span className="text-xs font-black text-black">450 / 200</span>
    </div>
    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        className="h-full bg-green-500"
      ></motion.div>
    </div>
  </div>

  {/* 操作按钮 */}
  <div className="flex gap-2">
    <button className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors">
      查看详情
    </button>
    <button className="px-4 py-2 bg-black text-[#CCFF00] rounded-xl text-xs font-bold hover:bg-gray-900 transition-colors">
      出库
    </button>
  </div>
</motion.div>
```

## 🌡️ 环境监控卡片（3列）

```tsx
<div className="grid grid-cols-3 gap-2">
  {/* 温度 */}
  <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-2.5 text-center">
    <ThermometerSun className="w-4 h-4 text-orange-500 mx-auto mb-1" />
    <p className="text-xs font-black text-orange-700">25°C</p>
    <p className="text-[9px] text-orange-600 font-medium">温度</p>
  </div>

  {/* 湿度 */}
  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-2.5 text-center">
    <Activity className="w-4 h-4 text-blue-500 mx-auto mb-1" />
    <p className="text-xs font-black text-blue-700">60%</p>
    <p className="text-[9px] text-blue-600 font-medium">湿度</p>
  </div>

  {/* SKU数 */}
  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-2.5 text-center">
    <Box className="w-4 h-4 text-purple-500 mx-auto mb-1" />
    <p className="text-xs font-black text-purple-700">1,250</p>
    <p className="text-[9px] text-purple-600 font-medium">SKU数</p>
  </div>
</div>
```

## 🎬 核心动画

```tsx
// 扫描线（无限循环）
<motion.div
  animate={{ top: ["0%", "100%"] }}
  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
/>

// 进度条（延迟宽度动画）
<motion.div
  initial={{ width: 0 }}
  animate={{ width: `${percent}%` }}
  transition={{ delay: 0.2, duration: 0.5 }}
/>

// 列表项淡入
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.05 }}
/>

// 缩放淡入（分区详情）
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: i * 0.1 }}
/>
```

## 🎯 状态色系

```tsx
// 库存状态徽章
const getStatusBadge = (status) => {
  switch (status) {
    case 'sufficient': // 充足
      return 'bg-green-50 text-green-700';
    case 'low':        // 偏低
      return 'bg-amber-50 text-amber-700';
    case 'critical':   // 告急
      return 'bg-red-50 text-red-700';
  }
};

// 进度条颜色
const getProgressColor = (status) => {
  switch (status) {
    case 'sufficient': return 'bg-green-500';
    case 'low':        return 'bg-amber-500';
    case 'critical':   return 'bg-red-500';
  }
};

// 状态指示灯
const getStatusDot = (status) => {
  switch (status) {
    case 'normal':   return 'bg-green-500';
    case 'warning':  return 'bg-amber-500';
    case 'critical': return 'bg-red-500';
  }
};
```

## ✅ 检查清单

更新云仓页面时，请确保：

### Header区域
- [ ] 黑色渐变背景
- [ ] 20px网格背景 + 脉动动画
- [ ] 3秒扫描线无限循环
- [ ] 顶部2px + 底部1px霓虹光线
- [ ] 返回按钮毛玻璃 + 悬停黄绿
- [ ] 标题图标黄绿底 + 20px光晕
- [ ] 绿色在线状态点脉动
- [ ] 3列统计卡片（毛玻璃）
- [ ] 浮动粒子（ping + pulse）

### Tab栏
- [ ] Sticky定位（top:0）
- [ ] 激活态黑底黄绿文本 + 阴影
- [ ] Emoji前缀

### 实时监控Tab
- [ ] 库存价值卡片（15px网格 + 光晕）
- [ ] 入库绿色渐变 + 光晕
- [ ] 出库蓝色渐变 + 光晕
- [ ] 分区状态白底卡片
- [ ] 快捷操作4色渐变
- [ ] 悬停缩放105%

### 库存管理Tab
- [ ] 搜索框聚焦黄绿边框
- [ ] 胶囊筛选按钮
- [ ] SKU等宽字体
- [ ] 进度条动画
- [ ] 操作按钮根据状态显示

### 分区详情Tab
- [ ] 缩放淡入动画
- [ ] 环境监控3色卡片
- [ ] 进度条green→emerald渐变

---

**快速参考版本**：v1.0.0  
**适用页面**：MiniCloudWarehouse  
**完整文档**：CLOUD_WAREHOUSE_UI_DESIGN_SPEC.md
