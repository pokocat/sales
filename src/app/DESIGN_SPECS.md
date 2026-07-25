# 分润配置系统 - 详细设计规范

## 🎨 方案A：向导模式 - 详细设计

### Step 1: 场景选择页

#### 布局结构
```
┌─────────────────────────────────┐
│  [进度条] 1━━━○━━━○              │
├─────────────────────────────────┤
│                                 │
│      [✨图标]                   │
│   选择配置场景                   │
│   根据您的业务需求选择合适方案    │
│                                 │
│  ┌────────────────────┐         │
│  │ 🚀 快速起盘    [推荐]│         │
│  │ 简单直接的固定分润    │         │
│  │ [📊固定] [🎁直推]    │         │
│  └────────────────────┘         │
│                                 │
│  ┌────────────────────┐         │
│  │ 📈 增长裂变    [热门]│         │
│  │ 激励团队快速扩张      │         │
│  │ [📈阶梯] [⚡裂变]    │         │
│  └────────────────────┘         │
│                                 │
│        [下一步 →]               │
└─────────────────────────────────┘
```

#### 交互细节
1. **场景卡片状态**
   - 未选中：border-[#2a2a2a]，灰色文字
   - 悬停：border-[#3a3a3a]，scale(1.02)
   - 选中：border-[#CCFF00]，渐变背景，显示✓图标

2. **渐变背景动画**
   ```tsx
   {isSelected && (
     <motion.div
       layoutId="active-scene"
       className="absolute inset-0 bg-gradient-to-br from-[#CCFF00]/5 to-transparent"
       transition={{ type: 'spring', bounce: 0.2 }}
     />
   )}
   ```

3. **标签设计**
   - 推荐：bg-[#CCFF00] text-black
   - 热门：bg-[#00FFCC] text-black
   - 高级：bg-[#FF0066] text-white

### Step 2: 配置分润方式

#### 收益模拟器设计
```
┌─────────────────────────────────┐
│ 💰 收益模拟器                    │
├─────────────────────────────────┤
│ 订单金额                         │
│ [$] [____1000____] 元           │
├─────────────────────────────────┤
│ 预计收益        ¥120            │
│                                 │
│ 📊 固定分润  ............. ¥80  │
│ 🎁 直推奖励  ............. ¥40  │
└─────────────────────────────────┘
```

#### 方式配置卡片
```
┌─────────────────────────────────┐
│ [💰]  固定比例分润        [🗑️]  │
├─────────────────────────────────┤
│ ⚙️ 参数配置                     │
│                                 │
│ 分润比例                        │
│ [%] [___10___] %               │
│                                 │
│ 💡 提示：该等级固定获得10%分润   │
└─────────────────────────────────┘
```

#### 参数输入组件
- **数字输入**：
  - 左侧图标：DollarSign / Percent
  - 边框：focus时变为[#CCFF00]
  - 右侧单位：灰色文字
  - 等宽字体：font-mono

### Step 3: 分配到身份

#### 配置预览卡片
```
┌─────────────────────────────────┐
│ 将应用以下配置                   │
├─────────────────────────────────┤
│ [📊 固定分润] [🎁 直推奖励]      │
└─────────────────────────────────┘
```

#### 身份选择卡片
```
┌─────────────────────────────────┐
│ [🏢]  招商总监        [☑️]      │
│       公司                       │
│       已配置 2 个方式             │
└─────────────────────────────────┘

未选中状态：border-[#2a2a2a]
选中状态：border-[#CCFF00]，背景高亮
```

---

## 🎨 方案B：工作台模式 - 详细设计

### 顶部工具栏
```
┌─────────────────────────────────┐
│ 卡片工作台                 [网格] │
│ 拖拽分润方式到身份卡片      [保存] │
├─────────────────────────────────┤
│ [🔍] 搜索分润方式...             │
├─────────────────────────────────┤
│ [📦全部12] [💰基础3] [🎁激励3]  │
└─────────────────────────────────┘
```

### 分润方式卡片（左侧）
```
┌─────────────────────────────────┐
│ [⋮⋮] [☑️] [3]                   │ ← 拖拽手柄 复选框 使用数
│                                 │
│  📊  固定比例分润                │
│      该等级固定获得订单金额的X%  │
│      ⚫⚫⚫⚪⚪ 复杂度            │
└─────────────────────────────────┘

拖拽状态：opacity-50，跟随鼠标移动
悬停状态：scale(1.02)，边框高亮
```

### 身份卡片（右侧）
```
┌─────────────────────────────────┐
│ [🏢]  招商总监            [∨]   │
│       公司                       │
│       3 个分润方式               │
├─────────────────────────────────┤
│ [📊固定] [🎁直推] [🌲N代]        │
├─────────────────────────────────┤
│ [复制配置]              [🗑️]    │
└─────────────────────────────────┘

拖拽悬停：border-[#CCFF00]，背景渐变
显示提示：[+ 释放添加]
```

### 拖拽交互流程
```
1. 鼠标按下方式卡片
   ↓
2. 卡片变为半透明，跟随鼠标
   ↓
3. 悬停到身份卡片上
   ↓
4. 身份卡片高亮，显示"释放添加"
   ↓
5. 释放鼠标
   ↓
6. 方式添加到身份，播放动画
```

### 批量操作
```
[已选3个方式]  [⚡批量应用]

点击后弹出确认对话框：
┌─────────────────────────────────┐
│ 批量应用到所有身份？             │
├─────────────────────────────────┤
│ 将应用以下3个方式：              │
│ • 固定比例分润                   │
│ • 直推奖励                       │
│ • N代抽成                        │
│                                 │
│ 到 6 个身份                      │
├─────────────────────────────────┤
│      [取消]      [确认应用]     │
└────��────────────────────────────┘
```

---

## 🎨 方案C：AI助手模式 - 详细设计

### 聊天界面布局
```
┌─────────────────────────────────┐
│ [🤖] AI配置助手      [🔄重新开始] │
│      在线中                       │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│ [业务][需求][推荐][配置]         │ ← 进度指示
└─────────────────────────────────┘
```

### AI消息气泡
```
┌─────────────────────────────────┐
│ [🤖]                            │
│      ┌──────────────────┐       │
│      │ 你好！我是AI助手  │       │
│      │ 请告诉我你的业务  │       │
│      │ 类型是什么？      │       │
│      └──────────────────┘       │
│      12:30                      │
│                                 │
│      [电商平台] [教育培训]       │
│      [金融服务] [其他行业]       │ ← 快捷建议
└─────────────────────────────────┘
```

### 用户消息气泡
```
┌─────────────────────────────────┐
│                            [👤] │
│       ┌──────────────────┐      │
│       │    电商平台      │      │
│       └──────────────────┘      │
│                      12:31      │
└─────────────────────────────────┘

AI消息：bg-[#1a1a1a]，左对齐
用户消息：bg-gradient(#CCFF00→#99FF00)，右对齐
```

### 配置预览卡片（在消息中）
```
┌─────────────────────────────────┐
│ 这是详细的配置预览：             │
│ ┌───────────────────────────┐   │
│ │ 预计收益        ¥1200     │   │
│ ├───────────────────────────┤   │
│ │ 📊 固定分润 .......... ¥800│   │
│ │ 🎁 直推奖励 .......... ¥300│   │
│ │ 🌲 N代抽成  .......... ¥100│   │
│ ├───────────────────────────┤   │
│ │ 将应用到 6 个身份          │   │
│ └───────────────────────────┘   │
│                                 │
│ [确认应用] [调整参数]            │
└─────────────────────────────────┘
```

### AI正在输入动画
```
[🤖] ┌──────────────┐
     │ ⚫⚫⚫      │ ← 三个点跳动动画
     └──────────────┘
```

### 输入框设计
```
┌─────────────────────────────────┐
│ [💡] [给我推荐] [查看示例] [帮助] │ ← 智能建议
├─────────────────────────────────┤
│ [输入你的回答或需求... 💬]  [📤] │
└─────────────────────────────────┘
```

---

## 🎯 统一组件库

### 1. 按钮组件

#### 主按钮 (Primary)
```tsx
className="bg-[#CCFF00] text-black font-black px-6 py-3 rounded-xl 
           hover:scale-105 active:scale-95 transition-all shadow-lg"
```

#### 次按钮 (Secondary)
```tsx
className="bg-[#1a1a1a] text-white border border-[#2a2a2a] 
           hover:bg-[#2a2a2a] px-6 py-3 rounded-xl transition-all"
```

#### 图标按钮
```tsx
className="w-9 h-9 rounded-lg bg-[#1a1a1a] hover:bg-[#2a2a2a] 
           flex items-center justify-center transition-all"
```

### 2. 输入框组件

#### 文本输入
```tsx
<div className="relative">
  <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
  <input
    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg 
               pl-10 pr-4 py-3 text-white focus:border-[#CCFF00] 
               focus:outline-none transition-all"
  />
  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
    单位
  </span>
</div>
```

### 3. 徽章组件

#### 数字徽章
```tsx
<span className="bg-[#CCFF00] text-black text-xs font-black 
               px-2 py-0.5 rounded-full">
  3
</span>
```

#### 状态徽章
```tsx
<span className="bg-orange-500/20 text-orange-400 text-xs font-bold 
               px-2 py-1 rounded-full">
  公司
</span>
```

### 4. 卡片组件

#### 基础卡片
```tsx
<div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] 
               p-4 hover:border-[#3a3a3a] transition-all">
```

#### 高亮卡片
```tsx
<div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] 
               rounded-2xl border border-[#CCFF00] p-4 
               shadow-lg shadow-[#CCFF00]/20">
```

---

## 📐 间距系统

```css
/* Tailwind间距映射 */
gap-1    → 4px
gap-2    → 8px
gap-3    → 12px
gap-4    → 16px
gap-6    → 24px

p-2      → 8px
p-3      → 12px
p-4      → 16px
p-6      → 24px
p-8      → 32px
```

---

## 🎬 动画规范

### 1. 页面切换
```tsx
<motion.div
  initial={{ opacity: 0, x: 20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -20 }}
  transition={{ duration: 0.3 }}
>
```

### 2. 元素出现
```tsx
<motion.div
  initial={{ scale: 0, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ type: 'spring', bounce: 0.4 }}
>
```

### 3. 列表项动画
```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05 }}
  >
))}
```

### 4. 按钮交互
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

---

## 📱 移动端适配

### 断点系统
```css
sm: 640px   /* 小屏手机 */
md: 768px   /* 平板 */
lg: 1024px  /* 桌面 */
```

### 响应式网格
```tsx
// 移动端单列，桌面端双列
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

// 移动端单列，平板2列，桌面3列
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

### 移动端字体缩放
```tsx
// 移动端更小，桌面端正常
<h1 className="text-base lg:text-xl">

// 移动端隐藏，桌面端显示
<span className="hidden lg:block">
```

---

## 🌈 特殊效果

### 1. 霓虹发光
```tsx
className="shadow-lg shadow-[#CCFF00]/20"
```

### 2. 渐变背景
```tsx
className="bg-gradient-to-br from-[#CCFF00] to-[#99FF00]"
className="bg-gradient-to-r from-[#CCFF00]/10 to-transparent"
```

### 3. 毛玻璃效果
```tsx
className="backdrop-blur-lg bg-black/50"
```

### 4. 脉冲动画
```tsx
className="animate-pulse"
```

---

## ✅ 可访问性

### 1. 键盘导航
- Tab键切换焦点
- Enter键确认操作
- Esc键取消/关闭

### 2. 屏幕阅读器
```tsx
<span className="sr-only">删除</span>
<button aria-label="添加分润方式">
```

### 3. 对比度
- 文字与背景对比度 ≥ 4.5:1
- 重要信息对比度 ≥ 7:1

---

## 🎯 性能优化

### 1. 懒加载
```tsx
const WizardScheme = lazy(() => import('./WizardScheme'));
```

### 2. 虚拟滚动
```tsx
// 长列表使用虚拟滚动
import { FixedSizeList } from 'react-window';
```

### 3. 防抖优化
```tsx
// 搜索输入防抖
const debouncedSearch = useDebouncedCallback(
  (value) => setSearchQuery(value),
  300
);
```

---

## 📝 代码规范

### 命名约定
```typescript
// 组件：PascalCase
function WizardScheme() {}

// 函数：camelCase
function handleSaveConfig() {}

// 常量：UPPER_SNAKE_CASE
const MAX_METHODS = 16;

// 类型：PascalCase
type ConfigScheme = 'wizard' | 'workspace' | 'ai-assistant';
```

### 文件组织
```
/components/
  /miniapp/
    /profit-config-schemes/
      SchemeSelector.tsx       # 单一职责
      WizardScheme.tsx
      types.ts                 # 类型定义
      utils.ts                 # 工具函数
      constants.ts             # 常量
      index.ts                 # 统一导出
```

---

这份设计规范确保了三个方案的视觉一致性和交互流畅性，同时提供了详细的实现指导。
