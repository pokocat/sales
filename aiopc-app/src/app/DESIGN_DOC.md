# 分润配置系统 - 赛博朋克风格 + Tab角色切换 ✅

## 🎨 最终设计方案

已成功将**分润规则配置页面**全面优化为赛博朋克风格（黄绿黑配色），并在顶部添加了**经典Tab切换器**（公司角色 ⇄ 代理角色）。

---

## 📋 修改文件清单

### 1. **MiniAppRender.tsx** - 主入口页面
✅ **新增功能**：
- 角色过滤状态：`profitConfigRoleFilter`（company/agent，默认company）
- 移除"全部"选项，只保留2个角色Tab

✅ **Tab切换器设计**：
```tsx
<div className="bg-[#1a1a1a] rounded-xl p-1 inline-flex border border-[#2a2a2a]">
  [🏢 公司角色] [👤 代理角色]
</div>
```

**样式特点**：
- **容器**：黑底 `bg-[#1a1a1a]` + 深色边框 + 圆角
- **未选中Tab**：灰色文字 + 半透明，hover变亮
- **选中Tab**：
  - 公司角色：橙红渐变背景 `from-orange-500 to-red-500` + 黑色文字
  - 代理角色：蓝青渐变背景 `from-blue-500 to-cyan-500` + 黑色文字
  - 发光效果：`shadow-[0_0_15px_rgba(204,255,0,0.4)]`
  - 流畅动画：`layoutId="activeRoleTab"` 实现滑动切换

### 2. **MiniProfitConfigWizard.tsx** - 向导模式
✅ **Props修改**：`roleFilter: 'company' | 'agent'`（移除'all'）
✅ **过滤逻辑**：直接按角色过滤，无需判断

### 3. **MiniProfitConfigWorkspace.tsx** - 工作台模式
✅ **Props修改**：`roleFilter: 'company' | 'agent'`
✅ **过滤逻辑**：直接过滤对应角色身份

### 4. **MiniProfitConfigAI.tsx** - AI助手模式
✅ **Props修改**：`roleFilter: 'company' | 'agent'`
✅ **过滤逻辑**：AI配置仅针对当前选中角色

---

## 🎯 Tab切换器详细设计

### 视觉结构

```
┌─────────────────────────────────────────────────┐
│  返回  分润规则配置                              │
│        Commission Config                        │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌──────────────────────────────────────┐      │
│  │ ╔════════════╗  ┌────────────┐      │      │
│  │ ║ 🏢 公司角色 ║  │ 👤 代理角色 │      │      │
│  │ ╚════════════╝  └────────────┘      │      │
│  └──────────────────────────────────────┘      │
│      ↑ 选中态：渐变背景 + 发光                   │
│                                                 │
│  配置方案                                        │
│  [向导模式] [工作台] [AI助手]                   │
└─────────────────────────────────────────────────┘
```

### 动画效果

**切换动画**：
- 使用 Motion `layoutId` 实现背景滑动
- Spring弹簧动画，duration 0.5s
- 选中态背景从左滑到右（或反向）

**交互反馈**：
- 点击：`whileTap={{ scale: 0.95 }}`
- Hover：文字颜色从 `text-gray-500` → `text-gray-300`

### 颜色方案

| 角色 | 背景渐变 | 文字颜色 | 发光效果 |
|------|---------|---------|---------|
| 公司角色 | `from-orange-500 to-red-500` | 黑色 | 极光绿光晕 |
| 代理角色 | `from-blue-500 to-cyan-500` | 黑色 | 极光绿光晕 |
| 未选中 | 无 | `text-gray-500` | 无 |

---

## 🎨 完整配色规范

### 赛博朋克风格配色

```css
/* 背景系统 */
--canvas-bg: #FFFFFF          /* 画布底色（纯白）*/
--header-bg: #000000          /* 顶部栏（纯黑）*/
--card-bg-primary: #0a0a0a    /* 深黑卡片 */
--card-bg-secondary: #1a1a1a  /* 黑色卡片 */
--border-dark: #2a2a2a        /* 暗色边框 */
--border-dim: #3a3a3a         /* 淡边框（hover）*/

/* 文字系统 */
--text-primary: #FFFFFF       /* 白色主文字 */
--text-accent: #CCFF00        /* 极光绿强调 */
--text-secondary: #9CA3AF     /* 灰色次要 */
--text-disabled: #6B7280      /* 灰色禁用 */
--text-dark: #4B5563          /* 深灰 */

/* 强调色 */
--accent-neon: #CCFF00        /* 极光绿 */
--accent-bright: #99FF00      /* 亮绿 */

/* 角色渐变 */
--role-company-from: #f97316  /* 橙色 */
--role-company-to: #dc2626    /* 红色 */
--role-agent-from: #3b82f6    /* 蓝色 */
--role-agent-to: #06b6d4      /* 青色 */

/* 发光效果 */
--glow-soft: 0 0 15px rgba(204,255,0,0.3)
--glow-strong: 0 0 20px rgba(204,255,0,0.5)
--glow-tab: 0 0 15px rgba(204,255,0,0.4)
```

---

## 💡 设计亮点

### 1. **经典Tab切换**
- 紧凑的横向布局，两个选项紧挨
- 选中态背景滑动动画，体验流畅
- 角色渐变色区分清晰（橙红 vs 蓝青）

### 2. **赛博朋克风格**
- 纯黑容器 + 极光绿点缀
- 发光阴影营造霓虹感
- 暗色调降低视觉疲劳

### 3. **白色画布底**
- 内容区纯白背景，保持清爽
- 黑色卡片在白底上对比明显
- 符合"背景画布底色为白色"要求

### 4. **智能过滤**
- Tab切换自动过滤身份列表
- 3种配置方案同步响应
- 统计数字实时更新

---

## 🔄 交互流程

### 角色切换完整体验

```
1. 用户进入分润配置页
   ↓
   默认显示"公司角色" Tab（橙红渐变背景）
   ↓
   身份列表显示：招商主席、选品总监、平台总裁（3个）

2. 用户点击"代理角色" Tab
   ↓
   背景从橙红滑动切换为蓝青渐变
   ↓
   身份列表更新为：招商专员、招商经理（2个）
   ↓
   配置数据同步更新

3. 三种方案同步响应
   ↓
   向导模式：Step 3 只显示对应角色身份
   工作台：身份看板自动过滤
   AI助手：配置推荐针对当前角色
```

---

## 📊 组件对比

### Tab容器

| 属性 | 样式值 |
|-----|-------|
| 背景 | `bg-[#1a1a1a]` |
| 边框 | `border border-[#2a2a2a]` |
| 圆角 | `rounded-xl` |
| 内边距 | `p-1` |
| 布局 | `inline-flex` |

### Tab按钮（未选中）

| 属性 | 样式值 |
|-----|-------|
| 文字 | `text-gray-500` |
| Hover文字 | `hover:text-gray-300` |
| 内边距 | `px-6 py-2.5` |
| 字体 | `font-black text-xs uppercase tracking-wider` |

### Tab按钮（选中）

| 属性 | 公司角色 | 代理角色 |
|-----|---------|---------|
| 背景渐变 | `from-orange-500 to-red-500` | `from-blue-500 to-cyan-500` |
| 文字颜色 | `text-black` | `text-black` |
| 发光 | `shadow-[0_0_15px_rgba(204,255,0,0.4)]` | 同左 |
| 动画 | `layoutId="activeRoleTab"` + Spring | 同左 |

---

## ✨ 代码示例

### Tab切换器完整代码

```tsx
{/* 角色分类 Tab 切换器 */}
<div className="mb-4">
  <div className="bg-[#1a1a1a] rounded-xl p-1 inline-flex border border-[#2a2a2a]">
    {[
      { id: 'company', name: '🏢 公司角色', gradient: 'from-orange-500 to-red-500' },
      { id: 'agent', name: '👤 代理角色', gradient: 'from-blue-500 to-cyan-500' }
    ].map((role) => {
      const isActive = profitConfigRoleFilter === role.id;
      return (
        <motion.button
          key={role.id}
          onClick={() => setProfitConfigRoleFilter(role.id as any)}
          whileTap={{ scale: 0.95 }}
          className={`relative px-6 py-2.5 rounded-lg font-black text-xs uppercase tracking-wider transition-all ${
            isActive
              ? 'text-black shadow-[0_0_15px_rgba(204,255,0,0.4)]'
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          {/* 背景渐变（激活态）*/}
          {isActive && (
            <motion.div
              layoutId="activeRoleTab"
              className={`absolute inset-0 bg-gradient-to-r ${role.gradient} rounded-lg`}
              transition={{ type: 'spring', duration: 0.5 }}
            />
          )}
          <span className="relative z-10">{role.name}</span>
        </motion.button>
      );
    })}
  </div>
</div>
```

### 角色过滤逻辑

```tsx
// 所有子组件统一使用
const filteredLevels = levels.filter(level => level.roleCategory === roleFilter);
```

---

## 🎮 使用指南

### 进入路径
```
小程序端 → 工作台 → 我是平台 → STEP 1 → 分润配置
```

### 默认状态
- 默认选中：**公司角色**
- 显示身份：招商主席、选品总监、平台总裁
- 背景渐变：橙红色

### 切换操作
1. 点击"代理角色"Tab
2. 背景滑动切换为蓝青色
3. 身份列表切换为招商专员、招商经理
4. 所有配置方案同步更新

---

## 📱 视觉效果总结

### 顶部栏（纯黑赛博朋克）
```
纯黑背景 #000000
极光绿边框 border-[#CCFF00]/20
白色标题 + 极光绿副标题
黑色返回按钮 + 极光绿图标
```

### Tab切换器（经典横向）
```
黑色容器 #1a1a1a + 深色边框
2个Tab紧挨横向排列
选中态：角色渐变背景 + 滑动动画
未选中：灰色文字 + 透明背景
```

### 方案选择器
```
深黑卡片 #0a0a0a
选中：极光绿边框 + 发光
图标：极光绿底 + 黑色图标
```

### 内容区
```
纯白画布底 #FFFFFF
黑色系卡片组件
白色/极光绿文字
暗色/极光绿边框
```

---

## 🎯 技术实现

### 状态管理
```tsx
const [profitConfigRoleFilter, setProfitConfigRoleFilter] = 
  useState<'company' | 'agent'>('company'); // 默认公司角色
```

### Props传递
```tsx
// 主组件 → 3个子组件
<MiniProfitConfigWizard roleFilter={profitConfigRoleFilter} ... />
<MiniProfitConfigWorkspace roleFilter={profitConfigRoleFilter} ... />
<MiniProfitConfigAI roleFilter={profitConfigRoleFilter} ... />
```

### 身份过滤
```tsx
// 3个子组件统一实现
const filteredLevels = levels.filter(
  level => level.roleCategory === roleFilter
);
```

---

## ✅ 完成清单

**状态**：✅ 已全部完成  
**版本**：V6.0 - Tab切换版  
**日期**：2026-04-01

**已优化组件**：
- ✅ MiniAppRender.tsx（经典Tab切换器）
- ✅ MiniProfitConfigWizard.tsx（角色过滤优化）
- ✅ MiniProfitConfigWorkspace.tsx（角色过滤优化）
- ✅ MiniProfitConfigAI.tsx（角色过滤优化）

**设计特点**：
- ✅ 经典Tab横向切换（2选项）
- ✅ 角色渐变背景（橙红/蓝青）
- ✅ 滑动切换动画（layoutId）
- ✅ 赛博朋克黑底风格
- ✅ 白色画布底色

---

## 🚀 优势总结

### vs 原3卡片设计
| 对比项 | 原设计（3卡片） | 新设计（Tab） |
|-------|---------------|-------------|
| 空间占用 | 较大（3列网格） | 紧凑（横向2按钮） |
| 选项数量 | 3个（全部+2角色） | 2个（2角色） |
| 切换体验 | 卡片点击 | 流畅Tab滑动 |
| 视觉风格 | 分离式 | 一体化 |
| 经典度 | 现代化 | 经典Tab模式 ⭐ |

### 核心优势
1. **经典交互**：Tab切换是最直观的二选一交互
2. **空间高效**：横向布局节省垂直空间
3. **视觉统一**：黑色容器 + 渐变背景一体感强
4. **动画流畅**：背景滑动切换体验优秀
5. **角色明确**：橙红/蓝青渐变区分度高

---

## 🎨 最终效果

```
┌─────────────────────────────────────┐
│ [←]  分润规则配置                    │
│      COMMISSION CONFIG              │
├─────────────────────────────────────┤
│                                     │
│  ┌────────────────────────────┐    │
│  │ ▓▓▓▓▓▓▓▓▓  ░░░░░░░░░░      │    │
│  │ 🏢 公司角色  👤 代理角色      │    │
│  │ (橙红渐变)   (灰色文字)       │    │
│  └────────────────────────────┘    │
│                                     │
│  配置方案                            │
│  ┌─────┐ ┌─────┐ ┌─────┐          │
│  │向导 │ │工作台│ │AI  │          │
│  └─────┘ └─────┘ └─────┘          │
├─────────────────────────────────────┤
│                                     │
│  (纯白背景)                          │
│  [黑色卡片内容区]                    │
│                                     │
└─────────────────────────────────────┘
```

**现在您的分润配置拥有最经典的Tab切换体验！** 🎯✨