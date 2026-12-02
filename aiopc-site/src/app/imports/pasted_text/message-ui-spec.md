# 📱 Boss搞钱控制台 - 消息页UI设计规范

## 📋 目录
1. [页面概述](#页面概述)
2. [布局结构](#布局结构)
3. [配色方案](#配色方案)
4. [字体规范](#字体规范)
5. [组件规范](#组件规范)
6. [交互设计](#交互设计)
7. [数据结构](#数据结构)
8. [完整设计Prompt](#完整设计prompt)

---

## 页面概述

**页面名称**: 消息列表页（Message List / Home Page）  
**页面定位**: Boss养成体系的主交互入口，AI助手团队的消息中心  
**核心功能**: 待办任务提醒 + AI角色消息列表  
**设计风格**: 极客风 + 卡片式 + 成长主题  
**目标用户**: 创业者、平台运营者

---

## 布局结构

### 整体布局
```
┌─────────────────────────────────┐
│  📱 顶部导航栏 (固定)           │ ← pt-[50px] (避开刘海)
├─────────────────────────────────┤
│                                 │
│  💼 待办中心区域                │ ← px-5, mt-4, mb-6
│  (横向滚动卡片)                 │
│                                 │
├─────────────────────────────────┤
│                                 │
│  💬 AI助手消息列表              │ ← px-2, space-y-1
│  (6个角色卡片 vertical scroll)  │
│                                 │
│  ┌─ 小财神 (财务官)             │
│  ┌─ Boss小秘 (助理)             │
│  ┌─ 心心 (业务管家)             │
│  ┌─ 陈院长 (成长教练)           │
│  ┌─ 买买 (选品官)               │
│  └─ 小法师 (潜能分析师)         │
│                                 │
└─────────────────────────────────┘
   底部Tab导航栏 (固定)
```

### 页面容器
- **父容器**: `bg-white pb-[100px] overflow-y-auto`
- **顶部安全距离**: `pt-[50px]` (避开系统状态栏和刘海)
- **底部留白**: `pb-[100px]` (避免被Tab遮挡)

---

## 配色方案

### 主题色
| 颜色用途 | 色值 | 使用场景 |
|---------|------|---------|
| **荧光高亮** | `#CCFF00` | 重点强调、待办标识、重要按钮 |
| **纯黑底色** | `#0a0a0a` | 页面背景（深色模式） |
| **纯白底色** | `#ffffff` | 卡片背景（浅色模式） |
| **灰色背景** | `#F5F5F5` | 次级背景色 |

### AI角色配色系统
| 角色 | 标签背景色 | 标签文字色 | 语义 |
|-----|----------|----------|------|
| **小财神** | `#FFF8E1` | `#F57F17` | 财务/金融（琥珀色系） |
| **Boss小秘** | `#E0F2F1` | `#004D40` | 助理/管理（青绿色系） |
| **心心** | `#F5F5F5` | `#666666` | 业务/中性（灰色系） |
| **陈院长** | `#E0F7FA` | `#006064` | 成长/教育（青蓝色系） |
| **买买** | `#FFF3E0` | `#E65100` | 选品/购物（橙色系） |
| **小法师** | `#F3E8FF` | `#7E22CE` | 潜能/神秘（紫色系） |

### 功能色
| 功能 | 颜色 | 使用场景 |
|-----|------|---------|
| **成功/完成** | `bg-green-50 text-green-600` | 完成状态、通过 |
| **警告/待办** | `bg-orange-50 text-orange-600` | 待处理、提醒 |
| **错误/风险** | `bg-red-50 text-red-500` | 异常、拒绝 |
| **中性/普通** | `bg-gray-50 text-gray-600` | 常规信息 |

---

## 字体规范

### 文字层级系统

| 层级 | className | 字号 | 粗细 | 使用场景 |
|-----|-----------|------|------|---------|
| **超大标题** | `text-[17px] font-black` | 17px | 900 | 区域标题（待办中心） |
| **大标题** | `text-[15px] font-bold` | 15px | 700 | AI角色名称 |
| **正文** | `text-[12px] font-medium` | 12px | 500 | 消息内容 |
| **小字** | `text-[10px] font-bold` | 10px | 700 | 标签、按钮文字 |
| **微小字** | `text-[9px] font-bold` | 9px | 700 | 时间、辅助信息 |
| **极小字** | `text-[8px] font-medium` | 8px | 500 | 角标内文字 |

### 字体家族
- **英文/数字**: `font-mono` (等宽字体)
- **中文**: 系统默认 San-serif
- **强调文字**: `tracking-wide` (增加字间距)
- **紧凑文字**: `tracking-tighter` (减少字间距)

---

## 组件规范

### 1️⃣ 待办中心区域

#### 标题组件
```tsx
结构：
┌─────────────────────────────────┐
│  待办中心          [3] [▪️]      │
│  ▔▔▔▔▔▔                         │
└─────────────────────────────────┘
    └─ 黄色底纹强调

样式细节：
- 标题容器: relative inline-block
- 黄色底纹: absolute bottom-1.5 left-0 w-full h-2.5 bg-[#CCFF00] -z-10
- 标题文字: text-[17px] font-black text-black tracking-wide
- 数量角标: bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full animate-pulse
- 装饰图标: w-5 h-5 bg-black rounded-[6px] (内含白色小方块)
```

#### 待办卡片
```tsx
尺寸: w-[150px] h-[86px] flex-shrink-0
布局: flex flex-col justify-between

结构：
┌────────────────────┐
│ 待审商品      [📦]  │  ← 顶部：标题 + 图标
│ 商品上架申请        │  ← 描述
│                    │
│ ● 12 项待处理      │  ← 底部：指示器 + 数量
└────────────────────┘

样式：
- 背景: bg-white border border-gray-200 rounded-2xl
- 内边距: p-3.5
- 阴影: shadow-sm
- Hover: hover:border-black (边框变黑)
- 交互: active:scale-95 transition-all

图标圆环：
- 尺寸: w-7 h-7
- 配色: bg-black (黑底黄字) / bg-gray-100 (灰底黑字) / bg-[#CCFF00]/20
- 内部图标: w-3.5 h-3.5

状态指示器：
- 待处理: bg-[#CCFF00] animate-pulse (黄色脉冲)
- 已完成: bg-gray-300 (灰色静态)
```

#### 完成状态（空状态）
```tsx
结构：
┌─────────────────────────────┐
│        ┌──────┐              │
│        │  ✓   │              │  ← 绿色渐变圆环
│        └──────┘              │
│    全部处理完毕！            │
│   暂无待办事项，继续保持      │
└─────────────────────────────┘

样式：
- 容器: bg-gradient-to-br from-gray-50 to-white
- 边框: border-2 border-dashed border-gray-200
- 圆角: rounded-2xl
- 内边距: p-8
- 对齐: flex flex-col items-center justify-center

图标：
- 尺寸: w-14 h-14
- 背景: bg-gradient-to-br from-green-100 to-green-50
- 圆角: rounded-full
- 阴影: shadow-sm
- 图标: CheckCircle w-7 h-7 text-green-600
```

---

### 2️⃣ AI助手消息列表

#### 消息卡片完整结构
```tsx
┌─────────────────────────────────────────┐
│  ┌─┐ 小财神        财务官    昨天 08:30   │  ← 顶部行
│  │❤️│                                    │
│  └─┘ 昨日收益已到账，请核对              │  ← 消息标题
│      ● 为您核对了昨天的流水，共计...      │  ← 副标题（带绿点）
│                                          │
│      [查看账目 →]                        │  ← 操作按钮
└─────────────────────────────────────────┘

尺寸规范：
- 卡片: 全宽，min-height自适应
- 头像: w-[48px] h-[48px] rounded-full
- 角标: min-w-[18px] h-[18px] 绝对定位在右上角
```

#### 头像系统（使用Unsplash图片）
```tsx
头像规格：
- 尺寸: w-[48px] h-[48px]
- 圆角: rounded-full
- 边框: border-2 border-white
- 阴影: shadow-md
- 底色: 对应角色主题色 (见配色表)

6个角色头像URL：
1. 小财神: "3d render character cute boy business suit cartoon"
2. Boss小秘: "3d render character cute girl office assistant cartoon"
3. 心心: "3d render character cute girl pink heart love cartoon"
4. 陈院长: "3d render character doctor male cartoon"
5. 买买: "3d render character girl fashion shopping cartoon"
6. 小法师: "3d render character boy tech glasses creative cartoon"

身份指示器（Identity Indicator）：
- 位置: absolute -bottom-1 -right-1
- 尺寸: w-5 h-5
- 背景: bg-white rounded-full border border-gray-100
- 图标: TrendingUp w-3 h-3 text-blue-600
```

#### 角色标签
```tsx
样式：
- 内边距: px-1.5 py-0.5
- 圆角: rounded
- 字体: text-[10px] font-bold
- 边框: border (与背景色相匹配)

6个角色标签样式：
1. 财务官: bg-[#CCFF00] text-black border-[#CCFF00]
2. Boss助理: bg-gray-100 text-gray-600 border-gray-200
3. 业务管家: bg-gray-100 text-gray-600 border-gray-200
4. 成长教练: bg-[#CCFF00] text-black border-[#CCFF00]
5. 选品官: bg-[#CCFF00] text-black border-[#CCFF00]
6. 天赋潜能分析师: bg-gray-100 text-gray-600 border-gray-200

规则：重要角色用黄色强调（财务官、成长教练、选品官）
```

#### 消息气泡
```tsx
主消息：
- 字体: text-[12px] text-gray-600 font-medium
- 截断: truncate (单行超出省略)

副标题：
- 前置图标: w-1.5 h-1.5 rounded-full bg-green-500 (在线状态)
- 字体: text-[10px] text-gray-400
- 截断: truncate
```

#### 操作按钮
```tsx
常规按钮：
- 尺寸: h-7 px-3
- 圆角: rounded-full
- 字体: text-[11px] font-bold
- 样式: bg-white text-black border border-gray-200
- Hover: hover:bg-gray-50

高亮按钮：
- 背景: bg-[#CCFF00]
- 文字: text-black
- Hover: hover:bg-[#b3ff00]
- 无边框: border-transparent

右侧图标：
- ChevronRight w-3 h-3 opacity-60
```

#### 通知角标
```tsx
位置: absolute -top-1 -right-1
尺寸: min-w-[18px] h-[18px] px-1
背景: bg-black
文字: text-[#CCFF00] text-[10px] font-bold
圆角: rounded-full
边框: border-2 border-white
阴影: shadow-sm
层级: z-20

数量显示：
- 1-99: 直接显示数字
- ≥100: 显示 "99+"
```

---

## 交互设计

### Hover效果
```tsx
待办卡片 Hover:
- border-gray-200 → border-black
- group-hover:text-black (文字加深)

消息卡片 Hover:
- 背景: hover:bg-gray-50
- 光标: cursor-pointer
```

### 点击效果
```tsx
待办卡片点击：
- active:scale-95 (缩小动画)
- 300ms延迟后跳转页面
- 卡片消失（添加到completedTasks）

消息卡片点击：
- active:bg-gray-100
- 立即跳转聊天详情页
- 保存activeChat状态
```

### 动画效果
```tsx
待办角标：
- bg-red-500 animate-pulse (红色脉冲呼吸)

状态指示器：
- bg-[#CCFF00] animate-pulse (黄色脉冲)

卡片过渡：
- transition-all duration-300
```

### 滚动行为
```tsx
待办区域：
- overflow-x-auto no-scrollbar (横向滚动，隐藏滚动条)
- pb-2 (底部留白防止阴影被裁切)

消息列表：
- overflow-y-auto (纵向滚动)
- space-y-1 (卡片间距 4px)
```

---

## 数据结构

### 待办任务数据
```typescript
interface TodoTask {
  title: string;        // "待审商品"
  count: number;        // 12
  desc: string;         // "商品上架申请"
  icon: LucideIcon;     // Package
  page: string;         // "product_audit" (路由)
  bg: string;           // "bg-black"
  text: string;         // "text-[#CCFF00]"
}

示例数据：
[
  {
    title: "待审商品",
    count: 12,
    desc: "商品上架申请",
    icon: Package,
    page: "product_audit",
    bg: "bg-black",
    text: "text-[#CCFF00]"
  },
  {
    title: "入驻审批",
    count: 5,
    desc: "新供应商审核",
    icon: Building,
    page: "supplier_risk",
    bg: "bg-gray-100",
    text: "text-black"
  },
  {
    title: "风险预警",
    count: 2,
    desc: "资质异常提醒",
    icon: AlertCircle,
    page: "supplier_risk",
    bg: "bg-[#CCFF00]/20",
    text: "text-black"
  }
]
```

### AI助手消息数据
```typescript
interface AIMessage {
  name: string;           // "小财神"
  tag: string;            // "财务官"
  tagColor: string;       // "bg-[#FFF8E1] text-[#F57F17]"
  time: string;           // "昨天 08:30"
  msg: string;            // "昨日收益已到账，请核对"
  btn: string;            // "查看账目"
  btnYellow?: boolean;    // true (是否高亮按钮)
  badge: number;          // 5 (未读消息数)
  sub: string;            // "为您核对了昨天的流水，共计营收 12,580 元"
}

完整6个角色数据：
[
  {
    name: "小财神",
    tag: "财务官",
    tagColor: "bg-[#FFF8E1] text-[#F57F17]",
    time: "昨天 08:30",
    msg: "昨日收益已到账，请核对",
    btn: "查看账目",
    badge: 5,
    sub: "为您核对了昨天的流水，共计营收 12,580 元"
  },
  {
    name: "Boss小秘",
    tag: "Boss助理",
    tagColor: "bg-[#E0F2F1] text-[#004D40]",
    time: "昨天 09:45",
    msg: "今日日程安排已更新",
    btn: "查看日报",
    btnYellow: true,
    badge: 1,
    sub: "Boss，今天有3个重要会议，请注意查看"
  },
  {
    name: "心心",
    tag: "业务管家",
    tagColor: "bg-[#F5F5F5] text-gray-600",
    time: "昨天 10:30",
    msg: "本周客户增长趋势",
    btn: "查看报表",
    badge: 2,
    sub: "本周新增客户 128 人，环比增长 15%"
  },
  {
    name: "陈院长",
    tag: "成长教练",
    tagColor: "bg-[#E0F7FA] text-[#006064]",
    time: "昨天 10:30",
    msg: "今日成长计划已生成",
    btn: "查看计划",
    badge: 6,
    sub: "主要是陪伴boss成长，制定成长计划后的跟踪执行等"
  },
  {
    name: "买买",
    tag: "选品官",
    tagColor: "bg-[#FFF3E0] text-[#E65100]",
    time: "昨天 11:15",
    msg: "请先完成供应商入驻申请",
    btn: "去申请",
    badge: 1,
    sub: "需要完善企业信息后方可对接供应链"
  },
  {
    name: "小法师",
    tag: "天赋潜能分析师",
    tagColor: "bg-[#F3E8FF] text-[#7E22CE]",
    time: "昨天 10:30",
    msg: "测一测，自己做什么更挣钱",
    btn: "MBTI测试",
    badge: 6,
    sub: "亲，测试越详细，给你的养成计划越精准"
  }
]
```

---

## 完整设计Prompt

### 🎨 设计任务
创建一个面向创业者的小程序"消息页"，这是一个Boss养成体系的核心交互界面，采用极客风格 + 卡片式设计。

### 📐 布局要求
1. **顶部区域**：待办中心（横向滚动卡片）
2. **主体区域**：AI助手消息列表（6个角色，纵向滚动）
3. **底部区域**：固定Tab导航栏（5个Tab）

### 🎨 设计风格
- **主题**: 极客风 + 成长主题
- **主色**: 荧光黄 `#CCFF00` + 纯黑 `#0a0a0a`
- **辅色**: 白色卡片 + 6种角色主题色
- **圆角**: 大圆角 `rounded-2xl` (16px)
- **阴影**: 轻柔阴影 `shadow-sm`

### 🔤 文字规范
| 场景 | 字号 | 粗细 |
|------|------|------|
| 区域标题 | 17px | 900 (Black) |
| 角色名称 | 15px | 700 (Bold) |
| 消息内容 | 12px | 500 (Medium) |
| 标签按钮 | 10px | 700 (Bold) |
| 时间信息 | 9px | 700 (Bold) |

### 🎯 核心组件

#### 1. 待办中心标题
- 文字下方有黄色底纹强调 (`#CCFF00`)
- 右侧显示红色数量角标（动态脉冲动画）
- 带装饰性图标（黑色圆角方块）

#### 2. 待办卡片（3张横向滚动）
```
尺寸: 150x86px
布局: 上部分（标题+图标） + 下部分（状态+数量）
样式: 白色背景，灰色边框，hover变黑
交互: 点击缩小动画，300ms后跳转

3张卡片：
1. 待审商品 (12项) - 黑底黄字图标
2. 入驻审批 (5项) - 灰底黑字图标
3. 风险预警 (2项) - 黄色透明底图标
```

#### 3. AI助手消息卡片（6张纵向排列）
```
结构：
┌─────────────────────────────────┐
│ [头像] 名称 [标签]        时间   │  ← 第1行
│        消息标题                  │  ← 第2行
│        ● 副标题/描述              │  ← 第3行
│        [操作按钮 →]              │  ← 第4行
└─────────────────────────────────┘

头像: 48x48px 圆形，Unsplash 3D卡通风格
角标: 右上角未读数量（黑底黄字）
标签: 圆角小标签（重要角色用黄底黑字）
按钮: 普通白底 / 高亮黄底（Boss小秘专属）
```

### 🌈 6个AI角色设定
| 角色 | 职能 | 标签色 | 头像关键词 | 按钮样式 |
|-----|------|-------|-----------|---------|
| 小财神 | 财务官 | 琥珀色 | boy business suit | 白底 |
| Boss小秘 | Boss助理 | 青绿色 | girl office assistant | **黄底**⭐ |
| 心心 | 业务管家 | 灰色 | girl pink heart | 白底 |
| 陈院长 | 成长教练 | 青蓝色 | doctor male | 白底 |
| 买买 | 选品官 | 橙色 | girl shopping | 白底 |
| 小法师 | 潜能分析师 | 紫色 | boy tech glasses | 白底 |

### 🎬 交互动画
1. **待办卡片**: hover边框变黑，点击缩小 `scale-95`
2. **消息卡片**: hover背景变灰 `bg-gray-50`
3. **角标**: 红色脉冲动画 `animate-pulse`
4. **状态点**: 黄色脉冲动画 (有待办时)
5. **滚动**: 待办区横向滚动隐藏滚动条，消息列表纵向滚动

### 📦 资源需求
- **图标库**: Lucide React
- **图片源**: Unsplash (3D卡通角色)
- **字体**: 系统默认 + 数字等宽字体
- **框架**: React + Tailwind CSS v4

### ✅ 验收标准
- [ ] 待办中心标题有黄色底纹
- [ ] 3个待办卡片可横向滚动
- [ ] 6个AI助手消息卡片布局正确
- [ ] 所有头像使用Unsplash 3D卡通风格
- [ ] Boss小秘的按钮是唯一的黄色高亮
- [ ] 所有动画流畅自然
- [ ] 响应式适配各种手机屏幕

---

## 附录：完整代码片段

### 待办中心完整JSX
\`\`\`tsx
<div className="px-5 mt-4 mb-6">
  {/* 标题行 */}
  <div className="flex justify-between items-center mb-4">
    <div className="relative inline-block">
      <div className="absolute bottom-1.5 left-0 w-full h-2.5 bg-[#CCFF00] -z-10"></div>
      <h2 className="text-[17px] font-black text-black relative z-0 tracking-wide">
        待办中心
      </h2>
    </div>
    <div className="flex items-center gap-2">
      <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
        3
      </div>
      <div className="w-5 h-5 bg-black rounded-[6px] flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-[1px]"></div>
      </div>
    </div>
  </div>

  {/* 待办卡片 */}
  <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
    {tasks.map((task, i) => (
      <div 
        key={i}
        className="w-[150px] h-[86px] flex-shrink-0 bg-white rounded-2xl p-3.5 border border-gray-200 hover:border-black shadow-sm active:scale-95 transition-all cursor-pointer"
      >
        <div className="flex justify-between items-start">
          <div>
            <span className="font-black text-[13px] text-gray-900">{task.title}</span>
            <span className="text-[10px] text-gray-500 font-medium">{task.desc}</span>
          </div>
          <div className={`w-7 h-7 rounded-full ${task.bg}`}>
            <task.icon className={`w-3.5 h-3.5 ${task.text}`} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="h-1.5 w-1.5 rounded-full bg-[#CCFF00] animate-pulse"></div>
          <span className="text-[10px] font-bold text-black">
            {task.count} 项待处理
          </span>
        </div>
      </div>
    ))}
  </div>
</div>
\`\`\`

### AI消息卡片完整JSX
\`\`\`tsx
<div className="px-2 space-y-1">
  {messages.map((item, i) => (
    <div
      key={i}
      onClick={() => handleChatClick(item)}
      className="flex gap-3 px-4 py-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
    >
      {/* 头像 */}
      <div className="relative">
        <ImageWithFallback 
          src={getAvatarUrl(item.name)} 
          className="w-[48px] h-[48px] rounded-full shadow-md border-2 border-white" 
        />
        {item.badge > 0 && (
          <div className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-black text-[#CCFF00] text-[10px] font-bold rounded-full flex items-center justify-center px-1 border-2 border-white z-10">
            {item.badge}
          </div>
        )}
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full border border-gray-100 flex items-center justify-center">
          <TrendingUp className="w-3 h-3 text-blue-600" />
        </div>
      </div>

      {/* 内容 */}
      <div className="flex-1 min-w-0">
        {/* 第1行：名称+标签+时间 */}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[15px] text-gray-900">{item.name}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold border ${item.tagColor}`}>
              {item.tag}
            </span>
          </div>
          <span className="text-[11px] text-gray-400 font-medium">{item.time}</span>
        </div>

        {/* 第2行：消息标题 */}
        <p className="text-[12px] text-gray-600 font-medium truncate mb-0.5">
          {item.msg}
        </p>

        {/* 第3行：副标题 */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          <p className="text-[10px] text-gray-400 truncate">{item.sub}</p>
        </div>

        {/* 第4行：操作按钮 */}
        <div className={`h-7 px-3 rounded-full flex items-center gap-1 text-[11px] font-bold ${
          item.btnYellow 
            ? "bg-[#CCFF00] text-black" 
            : "bg-white text-black border border-gray-200"
        }`}>
          <span>{item.btn}</span>
          <ChevronRight className="w-3 h-3 opacity-60" />
        </div>
      </div>
    </div>
  ))}
</div>
\`\`\`

---

## 版本信息
- **文档版本**: v1.0
- **最后更新**: 2024-05-19
- **设计师**: AI Assistant
- **适用平台**: 微信小程序 / H5 / React Native

---

*本文档为Boss搞钱控制台小程序消息页的完整UI设计规范，包含所有视觉、交互、数据细节。可直接用于开发、设计评审或AI重建。*
