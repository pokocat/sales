# 云仓管理页面 UI 设计规范（正确版本）

## ❗ 重要说明

**云仓管理页面采用混合设计风格，与供应商模块的全页面深色主题不同！**

- ✅ Header区域：黑色赛博朋克风格（科技感）
- ✅ 内容区域：白色背景 + 浅色卡片（清爽易读）
- ❌ 不是全页面深色主题！

---

## 🎨 正确的配色方案

### 页面背景
```tsx
// 主容器 - 白色背景
<div className="h-full bg-white flex flex-col relative">
```

### Header区域（黑色赛博朋克）
```tsx
// Header容器 - 黑色渐变
<div className="bg-gradient-to-br from-black via-gray-900 to-black px-5 pt-14 pb-6 relative overflow-hidden">
```

### Tab导航栏（白色背景）
```tsx
// Tab容器 - 白色背景
<div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 bg-white sticky top-0 z-20">

// 激活态Tab - 黑底黄绿文本
className="bg-black text-[#CCFF00] shadow-lg"

// 未激活Tab - 灰底灰文本
className="bg-gray-50 text-gray-500 hover:bg-gray-100"
```

### 内容区域卡片
```tsx
// 白色卡片 + 灰色边框
<div className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-[#CCFF00] transition-all">

// 灰色背景小卡片
<div className="bg-gray-50 rounded-xl p-3">

// 库存价值卡片 - 黑色渐变（特殊）
<div className="bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl p-5 relative overflow-hidden">
```

---

## 🧩 组件设计规范

### 1. Header区域（黑色赛博朋克）

#### 完整结构
```tsx
<div className="bg-gradient-to-br from-black via-gray-900 to-black px-5 pt-14 pb-6 relative overflow-hidden">
  {/* 1. 网格背景（20%透明度） */}
  <div className="absolute inset-0 opacity-20">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.3)_1px,transparent_1px)] bg-[size:20px_20px] animate-pulse"></div>
  </div>

  {/* 2. 扫描线 */}
  <motion.div
    className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"
    animate={{ top: ["0%", "100%"] }}
    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
  ></motion.div>

  {/* 3. 霓虹光线 */}
  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent"></div>
  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#CCFF00]/50 to-transparent"></div>

  {/* 4. 返回按钮（半透明白） */}
  <button className="absolute top-12 left-4 w-9 h-9 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20 hover:bg-[#CCFF00] hover:border-[#CCFF00] transition-all group">
    <ChevronLeft className="w-5 h-5 text-white group-hover:text-black transition-colors" />
  </button>

  {/* 5. 标题 + 图标 */}
  <div className="relative z-10">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-12 h-12 bg-[#CCFF00] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.4)] relative">
        <Warehouse className="w-6 h-6 text-black" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>
      </div>
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          📦 云仓管理
        </h1>
        <p className="text-xs text-gray-400 font-medium mt-0.5">
          Smart Warehouse System
        </p>
      </div>
    </div>

    {/* 6. 统计卡片（半透明白） */}
    <div className="grid grid-cols-3 gap-2">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-2.5">
        <div className="flex items-center gap-1.5 mb-1">
          <Box className="w-3 h-3 text-[#CCFF00]" />
          <span className="text-[9px] text-gray-400 font-bold">库存总量</span>
        </div>
        <p className="text-lg font-black text-white">2910</p>
        <p className="text-[9px] text-gray-500 font-medium">SKU数</p>
      </div>
      {/* 其他统计卡片... */}
    </div>
  </div>

  {/* 7. 浮动粒子 */}
  <div className="absolute top-1/4 right-10 w-2 h-2 bg-[#CCFF00] rounded-full animate-ping"></div>
  <div className="absolute bottom-1/4 left-10 w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-pulse"></div>
</div>
```

**关键颜色**：
- 容器背景：黑色渐变（`from-black via-gray-900 to-black`）
- 网格线：黄绿色30%透明度
- 返回按钮：白色10%透明度 + 毛玻璃
- 标题：白色文本
- 统计卡片：白色5%透明度 + 10%白边框

---

### 2. Tab导航栏（白色背景）

```tsx
<div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 bg-white sticky top-0 z-20">
  {tabs.map((tab) => (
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

**关键颜色**：
- 容器背景：**白色**（`bg-white`）
- 底部边框：灰色（`border-gray-100`）
- 激活Tab：**黑底** + **黄绿文本** + 阴影
- 未激活Tab：**灰底** + 灰文本 + 悬停加深

---

### 3. 内容区域（白色背景 + 浅色卡片）

#### 3.1 库存价值卡片（黑色特殊卡片）
```tsx
<div className="bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl p-5 relative overflow-hidden">
  {/* 15px网格背景 */}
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

  {/* 光晕 */}
  <div className="absolute top-5 right-5 w-20 h-20 bg-[#CCFF00]/10 rounded-full blur-3xl"></div>
</div>
```

**关键颜色**：
- 背景：黑色渐变（特殊强调）
- 文本：白色/黄绿色
- 网格：黄绿50%透明度（整体10%）

#### 3.2 入库/出库流量卡片（彩色渐变）
```tsx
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
  {/* 同上结构 */}
</div>
```

**关键颜色**：
- 入库：绿色渐变（`from-green-500 to-emerald-600`）
- 出库：蓝色渐变（`from-blue-500 to-cyan-600`）
- 文本：全部白色
- 光晕：白色10%透明度

#### 3.3 分区状态总览（白色容器）
```tsx
<div className="bg-white border-2 border-gray-100 rounded-2xl p-4">
  <h3 className="text-sm font-black text-black mb-4 flex items-center gap-2">
    🏢 分区状态总览
  </h3>
  <div className="space-y-3">
    {zones.map((zone) => (
      <div className="bg-gray-50 rounded-xl p-3">
        {/* 分区信息 */}
      </div>
    ))}
  </div>
</div>
```

**关键颜色**：
- 外层容器：**白色** + 灰色边框
- 分区卡片：**灰色背景**（`bg-gray-50`）
- 标题：黑色文本
- 状态点：绿/琥珀/红色 + 脉动

#### 3.4 快捷操作按钮（彩色渐变）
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

**关键颜色**：
- 入库：黄绿渐变 + 黑色文本
- 出库：黑色渐变 + 白色文本
- 盘点：蓝色渐变 + 白色文本
- 扫码：紫色渐变 + 白色文本

#### 3.5 搜索筛选栏（灰色背景）
```tsx
<div className="px-5 py-4 space-y-3 bg-gray-50 border-b border-gray-100 sticky top-[60px] z-10">
  {/* 搜索框 */}
  <div className="relative">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
    <input
      type="text"
      className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium focus:border-[#CCFF00] focus:outline-none transition-colors"
    />
  </div>

  {/* 分区筛选 */}
  <div className="flex gap-2">
    <button className={`
      px-4 py-1.5 rounded-full text-xs font-bold
      ${selected ? 'bg-black text-[#CCFF00]' : 'bg-white text-gray-600 border border-gray-200'}
    `}>
      全部分区
    </button>
  </div>
</div>
```

**关键颜色**：
- 容器背景：**灰色**（`bg-gray-50`）
- 搜索框：**白色** + 灰色边框 + 聚焦黄绿边框
- 激活筛选：**黑底** + **黄绿文本**
- 未激活筛选：**白底** + 灰文本 + 灰边框

#### 3.6 库存商品卡片（白色卡片）
```tsx
<div className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-[#CCFF00] transition-all">
  {/* 标题 + 状态徽章 */}
  <div className="flex items-start justify-between mb-3">
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-1">
        <h4 className="text-sm font-black text-black">智能手环 Pro</h4>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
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
  </div>

  {/* 进度条 */}
  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
    <div className="h-full bg-green-500"></div>
  </div>

  {/* 操作按钮 */}
  <div className="flex gap-2">
    <button className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-200">
      查看详情
    </button>
    <button className="px-4 py-2 bg-black text-[#CCFF00] rounded-xl text-xs font-bold hover:bg-gray-900">
      出库
    </button>
  </div>
</div>
```

**关键颜色**：
- 卡片背景：**白色**
- 卡片边框：**灰色**（默认）→ **黄绿**（悬停）
- 状态徽章：浅色背景 + 深色文本
- 位置标签：**灰色背景**（`bg-gray-50`）
- 进度条容器：**灰色**（`bg-gray-100`）
- 进度条填充：绿/琥珀/红色
- 次级按钮：**灰色背景** + 灰文本
- 主操作按钮：**黑底** + **黄绿文本**

#### 3.7 环境监控卡片（浅色渐变背景）
```tsx
<div className="grid grid-cols-3 gap-2">
  {/* 温度 - 橙色浅渐变 */}
  <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-2.5 text-center">
    <ThermometerSun className="w-4 h-4 text-orange-500 mx-auto mb-1" />
    <p className="text-xs font-black text-orange-700">25°C</p>
    <p className="text-[9px] text-orange-600 font-medium">温度</p>
  </div>

  {/* 湿度 - 蓝色浅渐变 */}
  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-2.5 text-center">
    <Activity className="w-4 h-4 text-blue-500 mx-auto mb-1" />
    <p className="text-xs font-black text-blue-700">60%</p>
    <p className="text-[9px] text-blue-600 font-medium">湿度</p>
  </div>

  {/* SKU数 - 紫色浅渐变 */}
  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-2.5 text-center">
    <Box className="w-4 h-4 text-purple-500 mx-auto mb-1" />
    <p className="text-xs font-black text-purple-700">1,250</p>
    <p className="text-[9px] text-purple-600 font-medium">SKU数</p>
  </div>
</div>
```

**关键颜色**：
- 温度：橙红浅色渐变（`from-orange-50 to-red-50`）
- 湿度：蓝青浅色渐变（`from-blue-50 to-cyan-50`）
- SKU：紫粉浅色渐变（`from-purple-50 to-pink-50`）
- 图标：中等饱和度彩色
- 数字：深色彩色（700级）
- 标签：中等彩色（600级）

---

## 🎨 完整配色对照表

| 区域 | 背景色 | 文本色 | 边框色 | 特殊说明 |
|------|--------|--------|--------|----------|
| **页面主容器** | `bg-white` | - | - | 白色背景 |
| **Header区域** | `from-black via-gray-900 to-black` | `text-white` | - | 黑色赛博朋克 |
| **Header统计卡** | `bg-white/5` | `text-white`/`text-[#CCFF00]` | `border-white/10` | 半透明白 |
| **Tab导航栏** | `bg-white` | - | `border-gray-100` | 白色背景 |
| **激活Tab** | `bg-black` | `text-[#CCFF00]` | - | 黑底黄绿文本 |
| **未激活Tab** | `bg-gray-50` | `text-gray-500` | - | 灰底灰文本 |
| **搜索筛选栏** | `bg-gray-50` | - | `border-gray-100` | 灰色背景 |
| **搜索框** | `bg-white` | `text-black` | `border-gray-200` | 白底灰边框 |
| **激活筛选** | `bg-black` | `text-[#CCFF00]` | - | 黑底黄绿文本 |
| **未激活筛选** | `bg-white` | `text-gray-600` | `border-gray-200` | 白底灰边框 |
| **库存价值卡** | `from-black via-gray-900 to-black` | `text-white`/`text-[#CCFF00]` | - | 黑色特殊卡片 |
| **入库卡片** | `from-green-500 to-emerald-600` | `text-white` | - | 绿色渐变 |
| **出库卡片** | `from-blue-500 to-cyan-600` | `text-white` | - | 蓝色渐变 |
| **白色容器卡** | `bg-white` | `text-black` | `border-gray-100` | 白底灰边框 |
| **分区小卡片** | `bg-gray-50` | `text-black` | - | 灰色背景 |
| **商品卡片** | `bg-white` | `text-black` | `border-gray-100` → `border-[#CCFF00]`悬停 | 白底悬停黄绿边框 |
| **位置标签** | `bg-gray-50` | `text-gray-700` | - | 灰色背景 |
| **状态徽章** | `bg-green-50`等 | `text-green-700`等 | - | 浅色背景深色文本 |
| **环境监控** | `from-orange-50`等渐变 | `text-orange-700`等 | - | 浅色渐变 |
| **快捷操作** | 4色渐变 | 黑/白色 | - | 黄绿/黑/蓝/紫渐变 |
| **次级按钮** | `bg-gray-100` | `text-gray-700` | - | 灰底灰文本 |
| **主操作按钮** | `bg-black` | `text-[#CCFF00]` | - | 黑底黄绿文本 |

---

## ✅ 设计检查清单

### 页面整体
- [ ] 主容器使用白色背景（`bg-white`）
- [ ] **不是**深色主题页面

### Header区域
- [ ] 黑色渐变背景（`from-black via-gray-900 to-black`）
- [ ] 网格背景20px黄绿 + 脉动动画
- [ ] 扫描线3秒循环
- [ ] 霓虹光线（顶2px + 底1px）
- [ ] 返回按钮白色半透明 + 悬停黄绿
- [ ] 标题白色文本
- [ ] 统计卡片白色5%透明度

### Tab栏
- [ ] 白色背景（`bg-white`）
- [ ] 灰色底部边框
- [ ] 激活Tab黑底黄绿文本
- [ ] 未激活Tab灰底灰文本

### 内容区域
- [ ] 搜索栏灰色背景（`bg-gray-50`）
- [ ] 搜索框白底聚焦黄绿边框
- [ ] 筛选按钮激活态黑底黄绿文本
- [ ] 库存价值卡片黑色渐变（特殊）
- [ ] 入库/出库彩色渐变卡片
- [ ] 分区总览白底卡片 + 灰色分区卡片
- [ ] 商品卡片白底灰边框 + 悬停黄绿边框
- [ ] 位置标签灰色背景
- [ ] 环境监控浅色渐变背景
- [ ] 快捷操作4色渐变
- [ ] 主操作按钮黑底黄绿文本
- [ ] 次级按钮灰底灰文本

---

## 🎯 与供应商模块的区别

| 特性 | 云仓管理 | 供应商模块 |
|------|----------|-----------|
| **页面背景** | ✅ 白色（`bg-white`） | ❌ 深黑绿（`bg-[#0a0f0d]`） |
| **Header** | ✅ 黑色赛博朋克 | ✅ 黑色赛博朋克 |
| **Tab栏** | ✅ 白底 + 黑底激活态 | ❌ 黑色半透明 + 黄绿激活态 |
| **内容卡片** | ✅ 白底灰边框 | ❌ 黑色半透明 + 黄绿边框 |
| **搜索筛选** | ✅ 灰色背景区域 | ❌ 深色背景 |
| **文本颜色** | ✅ 黑色为主 | ❌ 黄绿色为主 |
| **设计风格** | ✅ 混合风格（黑Header + 白内容） | ❌ 全页面深色主题 |

---

## 📝 总结

**云仓管理页面不是全页面深色主题！**

正确的设计结构：
1. **黑色赛博朋克Header**：科技感、动态效果
2. **白色Tab导航**：清爽、易切换
3. **白色内容区域**：易读、卡片式布局

配色原则：
- Header区域：黑底 + 白色/黄绿文本
- Tab区域：白底 + 黑底激活态
- 内容区域：白底 + 灰色卡片 + 彩色点缀

---

**文档版本**：v2.0.0（修正版）  
**最后更新**：2026-05-04  
**状态**：✅ 已修正所有错误
