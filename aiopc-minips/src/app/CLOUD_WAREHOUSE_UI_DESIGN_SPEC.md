# 云仓管理页面 UI 设计规范

## 📋 页面概述

**页面名称**：云仓管理（MiniCloudWarehouse）  
**文件路径**：`/src/app/components/miniapp/MiniCloudWarehouse.tsx`  
**设计风格**：赛博朋克黄绿黑 + 仓储科技感  
**核心功能**：实时监控、库存管理、分区详情

---

## 🎨 设计理念

### 视觉定位
- **赛博朋克科技感**：霓虹黄绿 + 深黑背景 + 动态效果
- **智能仓储系统**：网格动画 + 扫描线 + 实时数据
- **信息可视化**：进度条 + 状态指示灯 + 数据卡片

### 情感传达
- 🚀 **未来科技**：动态网格背景 + 扫描线效果
- ⚡ **实时监控**：脉动状态点 + 实时数据更新
- 🎯 **精准控制**：清晰的分区管理 + 库存预警

---

## 🎨 核心配色方案

### 主色系
```css
/* 赛博朋克黄绿 */
--cyber-green: #CCFF00;
--cyber-green-dark: #B8E600;

/* 深黑背景 */
--cyber-bg: #0a0f0d;
--cyber-black: #000000;
--cyber-gray-900: #111111;

/* 半透明层 */
--cyber-white-5: rgba(255, 255, 255, 0.05);
--cyber-white-10: rgba(255, 255, 255, 0.1);
--cyber-white-20: rgba(255, 255, 255, 0.2);
```

### 状态色系
```css
/* 库存状态 */
--status-sufficient: #10b981;  /* 绿色 - 充足 */
--status-low: #f59e0b;         /* 琥珀色 - 偏低 */
--status-critical: #ef4444;    /* 红色 - 告急 */

/* 功能色 */
--inbound: #10b981;            /* 绿色 - 入库 */
--outbound: #3b82f6;           /* 蓝色 - 出库 */
--temperature: #f97316;        /* 橙色 - 温度 */
--humidity: #3b82f6;           /* 蓝色 - 湿度 */
```

### 渐变色
```css
/* Header渐变 */
background: linear-gradient(to bottom right, #000, #1a1a1a, #000);

/* 价值卡片渐变 */
background: linear-gradient(to bottom right, #000, #1a1a1a, #000);

/* 入库卡片渐变 */
background: linear-gradient(to bottom right, #10b981, #059669);

/* 出库卡片渐变 */
background: linear-gradient(to bottom right, #3b82f6, #0891b2);

/* 操作按钮渐变 */
background: linear-gradient(to bottom right, #CCFF00, #B8E600);
```

---

## 🧩 组件规范

### 1. Header区域（赛博朋克风格）

#### 整体结构
```tsx
<div className="bg-gradient-to-br from-black via-gray-900 to-black px-5 pt-14 pb-6 relative overflow-hidden">
  {/* 动态网格背景 */}
  {/* 扫描线效果 */}
  {/* 霓虹光线 */}
  {/* 返回按钮 */}
  {/* 标题区 */}
  {/* 统计卡片 */}
  {/* 浮动粒子 */}
</div>
```

#### 动态网格背景
```tsx
{/* 网格背景 + 脉动动画 */}
<div className="absolute inset-0 opacity-20">
  <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px] animate-pulse"></div>
</div>
```

**关键特征**：
- 黄绿色网格线（30%透明度）
- 20px × 20px 网格尺寸
- `animate-pulse` 脉动效果
- 整体20%透明度（层次感）

#### 扫描线效果
```tsx
{/* 垂直扫描线 - 无限循环 */}
<motion.div
  className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"
  animate={{ top: ["0%", "100%"] }}
  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
></motion.div>
```

**关键特征**：
- 2px高度的水平光线
- 黄绿色渐变（两端透明）
- 3秒从顶部扫描到底部
- 无限循环 + 线性缓动

#### 霓虹光线（顶部/底部）
```tsx
{/* 顶部强光线 */}
<div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"></div>

{/* 底部弱光线 */}
<div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent"></div>
```

**关键特征**：
- 顶部2px，底部1px（视觉层次）
- 底部光线50%透明度（更柔和）
- 渐变从透明到黄绿再到透明

#### 返回按钮
```tsx
<button className="
  absolute top-12 left-4 
  w-9 h-9 
  bg-white/10 backdrop-blur-xl 
  rounded-xl 
  flex items-center justify-center 
  border border-white/20 
  hover:bg-[#CCFF00] hover:border-[#CCFF00] 
  transition-all 
  group
">
  <ChevronLeft className="w-5 h-5 text-white group-hover:text-black transition-colors" />
</button>
```

**关键特征**：
- 半透明白色背景（10%） + 毛玻璃
- 白色边框（20%透明度）
- 悬停变黄绿色底 + 图标变黑
- Group联动（图标颜色跟随容器）

#### 标题图标容器
```tsx
<div className="
  w-12 h-12 
  bg-[#CCFF00] 
  rounded-2xl 
  flex items-center justify-center 
  shadow-[0_0_20px_rgba(204,255,0,0.4)]
  relative
">
  <Warehouse className="w-6 h-6 text-black" />
  {/* 在线状态指示灯 */}
  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>
</div>
```

**关键特征**：
- 黄绿色底（品牌色）
- 霓虹光晕（20px模糊）
- 右上角绿色状态点（在线）
- 状态点脉动动画

#### 标题文本
```tsx
<div>
  <h1 className="text-2xl font-black text-white flex items-center gap-2">
    📦 云仓管理
  </h1>
  <p className="text-xs text-gray-400 font-medium mt-0.5">
    Smart Warehouse System
  </p>
</div>
```

**关键特征**：
- 2xl字号（24px）+ 超粗体
- Emoji增强视觉识别
- 英文副标题（国际化/科技感）
- 灰色副标题（层次区分）

#### 统计卡片（3列网格）
```tsx
<div className="grid grid-cols-3 gap-2">
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-2.5">
    <div className="flex items-center gap-1.5 mb-1">
      <Box className="w-3 h-3 text-[#CCFF00]" />
      <span className="text-[9px] text-gray-400 font-bold">库存总量</span>
    </div>
    <p className="text-lg font-black text-white">2910</p>
    <p className="text-[9px] text-gray-500 font-medium">SKU数</p>
  </div>
  {/* 其他卡片... */}
</div>
```

**关键特征**：
- 半透明白色背景（5%） + 毛玻璃
- 白色边框（10%透明度）
- 图标黄绿色 + 9px小标签
- 18px超粗体数字（白色/黄绿）
- 9px单位说明（深灰）

#### 浮动粒子（装饰）
```tsx
{/* 右上粒子 - ping动画 */}
<div className="absolute top-1/4 right-10 w-2 h-2 bg-[#CCFF00] rounded-full animate-ping"></div>

{/* 左下粒子 - pulse动画 */}
<div className="absolute bottom-1/4 left-10 w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-pulse"></div>
```

**关键特征**：
- 不同位置 + 不同尺寸
- 不同动画（ping扩散 vs pulse脉动）
- 增强科技氛围

---

### 2. Tab导航栏

#### 整体结构
```tsx
<div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 bg-white sticky top-0 z-20">
  {tabs.map((tab) => (
    <button className={`
      flex-1 px-3 py-2.5 rounded-xl font-bold text-xs transition-all
      ${activeTab === tab.id
        ? "bg-black text-[#CCFF00] shadow-lg"
        : "bg-gray-50 text-gray-500 hover:bg-gray-100"
      }
    `}>
      {tab.label}
    </button>
  ))}
</div>
```

**关键特征**：
- Sticky定位（滚动时固定）
- 3个Tab均分宽度（`flex-1`）
- 激活态：黑底 + 黄绿文本 + 阴影
- 未激活：灰底 + 灰文本 + 悬停加深
- Emoji前缀增强识别

**Tab标签**：
- 📊 实时监控（overview）
- 📦 库存管理（inventory）
- 🏢 分区详情（zones）

---

### 3. 实时监控 Tab（Overview）

#### 3.1 库存价值卡片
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
    <p className="text-4xl font-black text-[#CCFF00] mb-2">
      ¥568.0万
    </p>
    <p className="text-xs text-gray-400">当前仓储总价值</p>
  </div>

  {/* 光晕装饰 */}
  <div className="absolute top-5 right-5 w-20 h-20 bg-[#CCFF00]/10 rounded-full blur-3xl"></div>
</div>
```

**关键特征**：
- 黑色渐变背景（from-black via-gray-900 to-black）
- 15px网格背景（50%透明度，整体10%）
- 4xl超大黄绿数字（36px）
- 右上角光晕装饰（模糊圆形）

#### 3.2 出入库流量卡片（2列网格）
```tsx
<div className="grid grid-cols-2 gap-3">
  {/* 入库卡片 - 绿色渐变 */}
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

  {/* 出库卡片 - 蓝色渐变 */}
  <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-4 relative overflow-hidden">
    {/* 同上结构，使用ArrowUpRight图标 */}
  </div>
</div>
```

**关键特征**：
- 入库：绿色渐变（green-500 → emerald-600）
- 出库：蓝色渐变（blue-500 → cyan-600）
- 箭头图标区分方向（入↘ / 出↗）
- 右上角白色光晕（10%透明度 + 模糊）
- 3xl数字（30px）白色

#### 3.3 分区状态总览
```tsx
<div className="bg-white border-2 border-gray-100 rounded-2xl p-4">
  <h3 className="text-sm font-black text-black mb-4 flex items-center gap-2">
    🏢 分区状态总览
  </h3>
  <div className="space-y-3">
    {warehouseZones.map((zone, i) => (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.1 }}
        className="bg-gray-50 rounded-xl p-3"
      >
        {/* 分区名称 + 状态指示灯 */}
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
            transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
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
      </motion.div>
    ))}
  </div>
</div>
```

**关键特征**：
- 白色容器 + 灰色边框（对比深色卡片）
- 状态指示灯：绿色（normal）/ 琥珀（warning）/ 红色（critical）
- 进度条颜色跟随状态
- Motion淡入 + 从左滑入动画（delay递增）
- 温度橙色 / 湿度蓝色 / SKU灰色
- 10px小号数据标签

#### 3.4 快捷操作（2x2网格）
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

**关键特征**：
- 4种不同渐变配色（功能区分）
- 悬停缩放105%（`hover:scale-105`）
- 图标 + 标题 + 副标题结构
- 左对齐布局（text-left）
- 副标题60-70%透明度

---

### 4. 库存管理 Tab（Inventory）

#### 4.1 搜索筛选栏
```tsx
<div className="px-5 py-4 space-y-3 bg-gray-50 border-b border-gray-100 sticky top-[60px] z-10">
  {/* 搜索框 */}
  <div className="relative">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
    <input
      type="text"
      placeholder="搜索商品名称、SKU..."
      className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium focus:border-[#CCFF00] focus:outline-none transition-colors"
    />
  </div>

  {/* 分区筛选 */}
  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
    <button className={`
      flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition-all
      ${selectedZone === 'all' 
        ? 'bg-black text-[#CCFF00]' 
        : 'bg-white text-gray-600 border border-gray-200'
      }
    `}>
      全部分区
    </button>
    {/* A区、B区、C区 */}
  </div>
</div>
```

**关键特征**：
- Sticky定位（距顶60px，Tab栏下方）
- 灰色背景区分内容区
- 搜索框聚焦黄绿边框
- 胶囊按钮（rounded-full）
- 横向滚动（overflow-x-auto）

#### 4.2 库存商品卡片
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.05 }}
  className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-[#CCFF00] transition-all"
>
  {/* 标题 + 状态徽章 */}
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
    <div className={`px-2 py-1 rounded-lg text-[10px] font-black
      ${status === 'sufficient' ? 'bg-green-50 text-green-700' :
        status === 'low' ? 'bg-amber-50 text-amber-700' :
        'bg-red-50 text-red-700'
      }
    `}>
      充足
    </div>
  </div>

  {/* 位置 + 分区 */}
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
        transition={{ delay: index * 0.05 + 0.2, duration: 0.5 }}
        className="h-full bg-green-500"
      ></motion.div>
    </div>
  </div>

  {/* 操作按钮 */}
  <div className="flex gap-2">
    {status === 'critical' && (
      <button className="flex-1 py-2 bg-red-500 text-white rounded-xl text-xs font-black hover:bg-red-600 transition-colors flex items-center justify-center gap-1">
        <AlertCircle className="w-3.5 h-3.5" />
        紧急补货
      </button>
    )}
    {status === 'low' && (
      <button className="flex-1 py-2 bg-amber-500 text-white rounded-xl text-xs font-black hover:bg-amber-600 transition-colors flex items-center justify-center gap-1">
        <Zap className="w-3.5 h-3.5" />
        补充库存
      </button>
    )}
    {status === 'sufficient' && (
      <button className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors">
        查看详情
      </button>
    )}
    <button className="px-4 py-2 bg-black text-[#CCFF00] rounded-xl text-xs font-bold hover:bg-gray-900 transition-colors">
      出库
    </button>
  </div>
</motion.div>
```

**关键特征**：
- 白底卡片悬停黄绿边框
- SKU使用等宽字体（`font-mono`）
- 状态徽章浅色背景 + 深色文本
- 位置标签灰色背景胶囊
- 进度条颜色跟随库存状态
- 操作按钮根据状态动态显示
- 危急/偏低状态按钮带图标

---

### 5. 分区详情 Tab（Zones）

```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: i * 0.1 }}
  className="bg-white border-2 border-gray-100 rounded-2xl p-5 hover:border-[#CCFF00] transition-all"
>
  {/* 分区头部 */}
  <div className="flex items-start justify-between mb-4">
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
        <h3 className="text-base font-black text-black">A区 - 常温仓</h3>
      </div>
      <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
        <MapPin className="w-3.5 h-3.5" />
        深圳 龙岗
      </p>
    </div>
    <div className={`
      px-3 py-1.5 rounded-full text-xs font-black
      ${status === 'normal' ? 'bg-green-50 text-green-700' :
        status === 'warning' ? 'bg-amber-50 text-amber-700' :
        'bg-red-50 text-red-700'
      }
    `}>
      正常运行
    </div>
  </div>

  {/* 使用率统计 */}
  <div className="grid grid-cols-2 gap-3 mb-4">
    <div className="bg-gray-50 rounded-xl p-3">
      <p className="text-[10px] text-gray-500 mb-1 font-medium">总容量</p>
      <p className="text-xl font-black text-black">10,000</p>
      <p className="text-[9px] text-gray-400 font-medium">件</p>
    </div>
    <div className="bg-gray-50 rounded-xl p-3">
      <p className="text-[10px] text-gray-500 mb-1 font-medium">已使用</p>
      <p className="text-xl font-black text-[#CCFF00]">7,500</p>
      <p className="text-[9px] text-gray-400 font-medium">75% 占用</p>
    </div>
  </div>

  {/* 进度条 */}
  <div className="mb-4">
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-bold text-gray-700">库容使用率</span>
      <span className="text-xs font-black text-black">75%</span>
    </div>
    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "75%" }}
        className="h-full bg-gradient-to-r from-green-500 to-emerald-600"
      ></motion.div>
    </div>
  </div>

  {/* 环境监控 */}
  <div className="grid grid-cols-3 gap-2 mb-4">
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-2.5 text-center">
      <ThermometerSun className="w-4 h-4 text-orange-500 mx-auto mb-1" />
      <p className="text-xs font-black text-orange-700">25°C</p>
      <p className="text-[9px] text-orange-600 font-medium">温度</p>
    </div>
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-2.5 text-center">
      <Activity className="w-4 h-4 text-blue-500 mx-auto mb-1" />
      <p className="text-xs font-black text-blue-700">60%</p>
      <p className="text-[9px] text-blue-600 font-medium">湿度</p>
    </div>
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-2.5 text-center">
      <Box className="w-4 h-4 text-purple-500 mx-auto mb-1" />
      <p className="text-xs font-black text-purple-700">1,250</p>
      <p className="text-[9px] text-purple-600 font-medium">SKU数</p>
    </div>
  </div>

  {/* 操作按钮 */}
  <div className="grid grid-cols-2 gap-2">
    <button className="py-2.5 bg-gradient-to-r from-[#CCFF00] to-[#B8E600] text-black rounded-xl text-xs font-black hover:scale-105 transition-transform">
      管理商品
    </button>
    <button className="py-2.5 bg-black text-[#CCFF00] rounded-xl text-xs font-bold hover:bg-gray-900 transition-colors">
      查看详情
    </button>
  </div>
</motion.div>
```

**关键特征**：
- 缩放淡入动画（`scale: 0.95 → 1`）
- 容量数据 2x2 网格
- 3格环境监控（温度橙/湿度蓝/SKU紫）
- 每个监控卡片独立渐变背景
- 进度条使用渐变（green → emerald）
- 管理按钮黄绿渐变 + 缩放悬停

---

## 🎬 动画规范

### 页面级动画
```tsx
// Tab切换内容淡入
<motion.div
  key="overview"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
>
```

### 列表项动画
```tsx
// 淡入 + 从下往上滑入
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.05 }}
>
```

### 进度条动画
```tsx
// 宽度从0到目标值
<motion.div
  initial={{ width: 0 }}
  animate={{ width: `${percent}%` }}
  transition={{ delay: 0.2, duration: 0.5 }}
>
```

### 扫描线动画
```tsx
// 垂直扫描（无限循环）
<motion.div
  animate={{ top: ["0%", "100%"] }}
  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
>
```

### 状态点动画
```tsx
// 脉动动画（Tailwind）
className="animate-pulse"

// 扩散动画（Tailwind）
className="animate-ping"
```

### 悬停缩放
```tsx
// 按钮悬停放大5%
className="hover:scale-105 transition-transform"
```

---

## 📐 尺寸规范

### 间距
```css
gap-2   /* 8px - 小间距 */
gap-3   /* 12px - 常规间距 */
gap-4   /* 16px - 大间距 */

p-2.5   /* 10px - 小内边距 */
p-3     /* 12px - 常规内边距 */
p-4     /* 16px - 中内边距 */
p-5     /* 20px - 大内边距 */

px-5 py-4  /* 水平20px 垂直16px - 常用区块 */
```

### 圆角
```css
rounded-xl   /* 12px - 小卡片 */
rounded-2xl  /* 16px - 大卡片 */
rounded-full /* 完全圆形 - 胶囊按钮 */
```

### 字号
```css
text-[9px]   /* 9px - 超小标签 */
text-[10px]  /* 10px - 小标签/辅助 */
text-xs      /* 12px - 常规小字 */
text-sm      /* 14px - 常规正文 */
text-base    /* 16px - 标题 */
text-lg      /* 18px - 中号数字 */
text-xl      /* 20px - 大号数字 */
text-2xl     /* 24px - 页面主标题 */
text-3xl     /* 30px - 中数据 */
text-4xl     /* 36px - 大数据 */
```

### 图标尺寸
```css
w-3 h-3      /* 12px - 小图标 */
w-3.5 h-3.5  /* 14px - 中小图标 */
w-4 h-4      /* 16px - 常规图标 */
w-5 h-5      /* 20px - 大图标 */
w-6 h-6      /* 24px - 主标题图标 */
```

---

## ✅ 设计检查清单

更新云仓页面时，请确保：

### Header区域
- [ ] 黑色渐变背景（from-black via-gray-900 to-black）
- [ ] 动态网格背景（20px网格 + 脉动动画）
- [ ] 垂直扫描线（3秒无限循环）
- [ ] 顶部/底部霓虹光线
- [ ] 返回按钮毛玻璃 + 悬停黄绿
- [ ] 标题图标黄绿底 + 霓虹光晕
- [ ] 在线状态绿点脉动
- [ ] 3列统计卡片（毛玻璃 + 白边框）
- [ ] 浮动粒子装饰

### Tab栏
- [ ] Sticky定位（top:0 z-20）
- [ ] 激活态黑底黄绿文本
- [ ] 未激活态灰底灰文本

### 实时监控Tab
- [ ] 库存价值卡片（黑色渐变 + 网格 + 光晕）
- [ ] 入库卡片绿色渐变
- [ ] 出库卡片蓝色渐变
- [ ] 分区状态白底卡片
- [ ] 进度条颜色跟随状态
- [ ] 4个快捷操作按钮（4种渐变）

### 库存管理Tab
- [ ] 搜索框聚焦黄绿边框
- [ ] 分区筛选胶囊按钮
- [ ] 商品卡片悬停黄绿边框
- [ ] SKU等宽字体
- [ ] 状态徽章浅色背景
- [ ] 进度条动画
- [ ] 操作按钮根据状态动态显示

### 分区详情Tab
- [ ] 卡片缩放淡入动画
- [ ] 容量数据2x2网格
- [ ] 环境监控3格（温橙/湿蓝/SKU紫）
- [ ] 进度条渐变（green → emerald）
- [ ] 管理按钮黄绿渐变 + 悬停缩放

### 动画
- [ ] 页面切换淡入/淡出
- [ ] 列表项延迟淡入
- [ ] 进度条宽度动画
- [ ] 扫描线无限循环
- [ ] 状态点脉动/扩散
- [ ] 悬停缩放

---

## 🎯 特色亮点

### 1. 赛博朋克氛围营造
- ✅ 动态网格背景
- ✅ 扫描线效果
- ✅ 霓虹光线/光晕
- ✅ 浮动粒子
- ✅ 黄绿主色调

### 2. 实时监控视觉
- ✅ 脉动状态指示灯
- ✅ 在线状态绿点
- ✅ 实时数据更新感
- ✅ 进度条动画

### 3. 信息层次清晰
- ✅ 深色Header + 浅色内容对比
- ✅ 3种Tab内容模式
- ✅ 卡片嵌套层次
- ✅ 颜色编码（状态/功能）

### 4. 交互反馈丰富
- ✅ 悬停边框变色
- ✅ 按钮缩放反馈
- ✅ 聚焦边框高亮
- ✅ 淡入滑入动画

---

## 📝 代码片段参考

### 完整Header模板
```tsx
<div className="bg-gradient-to-br from-black via-gray-900 to-black px-5 pt-14 pb-6 relative overflow-hidden">
  {/* 网格背景 */}
  <div className="absolute inset-0 opacity-20">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px] animate-pulse"></div>
  </div>
  
  {/* 扫描线 */}
  <motion.div
    className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"
    animate={{ top: ["0%", "100%"] }}
    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
  ></motion.div>
  
  {/* 霓虹光线 */}
  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"></div>
  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent"></div>
  
  {/* 内容 */}
  <div className="relative z-10">
    {/* 标题、统计卡片等 */}
  </div>
  
  {/* 浮动粒子 */}
  <div className="absolute top-1/4 right-10 w-2 h-2 bg-[#CCFF00] rounded-full animate-ping"></div>
</div>
```

---

## 📚 相关文档

- **总体风格指南**：`CYBERPUNK_UI_QUICK_REFERENCE.md`
- **供应商模块汇总**：`SUPPLIER_UI_CYBERPUNK_COMPLETE_SUMMARY.md`
- **设计完成报告**：`SUPPLIER_MODULES_CYBERPUNK_COMPLETE.md`

---

**文档版本**：v1.0.0  
**最后更新**：2026-05-04  
**页面状态**：✅ 已完成赛博朋克风格设计  
**维护团队**：UI设计组
