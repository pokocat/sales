# 赛博朋克UI快速参考卡片 🎨⚡

> 供应商模块统一风格速查手册

## 🎯 核心配色（复制即用）

```tsx
// 主色系
bg-[#0a0f0d]              // 深黑绿背景
text-[#CCFF00]            // 黄绿霓虹主色
border-[#CCFF00]/20       // 黄绿边框20%

// 半透明层次
bg-[#CCFF00]/10           // 轻微发光
bg-[#CCFF00]/20           // 中度发光
bg-black/40               // 半透明黑

// 文本透明度
text-[#CCFF00]/60         // 次级文本
text-[#CCFF00]/80         // 强调文本
text-[#CCFF00]            // 主文本

// 霓虹光效
shadow-[0_0_10px_rgba(204,255,0,0.3)]    // 轻光晕
shadow-[0_0_20px_rgba(204,255,0,0.3)]    // 中光晕
shadow-[0_0_30px_rgba(204,255,0,0.5)]    // 强光晕

// 辅助色
text-red-400              // 警示红
text-yellow-400           // 提醒黄
text-green-400            // 成功绿
text-blue-400             // 信息蓝
```

## 📦 组件模板（复制即用）

### 1. 页面容器
```tsx
<div className="flex flex-col h-full bg-[#0a0f0d]">
  {/* Header */}
  {/* Tab */}
  {/* Content */}
</div>
```

### 2. Header区域
```tsx
<div className="bg-gradient-to-r from-black via-[#0a0f0d] to-black rounded-b-[35px] px-5 pt-4 pb-6 flex-shrink-0 border-b border-[#CCFF00]/20">
  <h1 className="text-xl font-black text-[#CCFF00] mb-4 tracking-wide">
    页面标题
  </h1>
  {/* KPI卡片网格 */}
  <div className="grid grid-cols-4 gap-2 mb-4">
    {/* 见下方KPI卡片模板 */}
  </div>
  {/* 操作按钮组 */}
  <div className="flex gap-2">
    {/* 见下方按钮模板 */}
  </div>
</div>
```

### 3. KPI卡片
```tsx
<div className="bg-[#CCFF00]/10 backdrop-blur-md rounded-xl p-2.5 border border-[#CCFF00]/20">
  <div className="flex items-center justify-center mb-1">
    <Icon className="w-3.5 h-3.5 text-[#CCFF00]" />
  </div>
  <div className="text-center">
    <div className="text-[10px] text-[#CCFF00]/60 font-medium mb-0.5">
      标签
    </div>
    <div className="text-[16px] font-black text-[#CCFF00] font-mono">
      数字
    </div>
  </div>
</div>
```

### 4. Tab切换栏
```tsx
<div className="px-4 pt-4 pb-3 flex-shrink-0">
  <div className="relative z-10 flex bg-black/40 backdrop-blur-md p-1 rounded-[14px] border border-[#CCFF00]/20">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => setCurrentTab(tab.id)}
        className={`flex-1 py-2 rounded-[10px] text-[11px] font-black transition-all ${
          currentTab === tab.id
            ? 'bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204,255,0,0.4)]'
            : 'text-[#CCFF00]/50 hover:text-[#CCFF00]/80'
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
</div>
```

### 5. 主按钮（Primary）
```tsx
<button className="
  bg-[#CCFF00] text-black 
  hover:bg-[#CCFF00]/90 
  shadow-[0_0_20px_rgba(204,255,0,0.3)]
  transition-all
  py-2.5 px-4 rounded-xl 
  font-black
  flex items-center justify-center gap-1.5
">
  <Icon className="w-3.5 h-3.5" />
  操作文本
</button>
```

### 6. 次级按钮（Secondary）
```tsx
<button className="
  bg-[#CCFF00]/10 text-[#CCFF00] 
  border border-[#CCFF00]/30 
  hover:bg-[#CCFF00]/20
  transition-all
  py-2.5 px-4 rounded-xl 
  font-bold
">
  操作文本
</button>
```

### 7. 搜索输入框
```tsx
<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#CCFF00]/60" />
  <input
    type="text"
    placeholder="搜索..."
    className="
      w-full pl-10 pr-3 py-2 
      bg-[#0a0f0d]/60 
      border border-[#CCFF00]/30 
      rounded-lg text-[11px] 
      text-[#CCFF00] 
      placeholder:text-[#CCFF00]/40 
      outline-none 
      focus:border-[#CCFF00] 
      focus:shadow-[0_0_10px_rgba(204,255,0,0.3)] 
      transition-all
    "
  />
</div>
```

### 8. 数据卡片（列表项）
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.05 }}
  className="
    bg-black/40 backdrop-blur-md 
    rounded-xl p-3 
    border border-[#CCFF00]/20 
    hover:border-[#CCFF00]/50 
    hover:shadow-[0_0_20px_rgba(204,255,0,0.2)]
    transition-all
    cursor-pointer
  "
>
  {/* 卡片内容 */}
</motion.div>
```

### 9. 状态徽章
```tsx
{/* 成功/默认 */}
<span className="
  px-2 py-0.5 
  bg-[#CCFF00]/20 text-[#CCFF00] 
  border border-[#CCFF00]/40 
  text-[8px] font-bold rounded
">
  状态
</span>

{/* 警告 */}
<span className="
  px-2 py-0.5 
  bg-yellow-500/20 text-yellow-400 
  border border-yellow-500/40 
  text-[8px] font-bold rounded
">
  警告
</span>

{/* 错误/紧急 */}
<span className="
  px-2 py-0.5 
  bg-red-500/20 text-red-400 
  border border-red-500/40 
  text-[8px] font-bold rounded
  animate-pulse
">
  紧急
</span>

{/* 信息 */}
<span className="
  px-2 py-0.5 
  bg-blue-500/20 text-blue-400 
  border border-blue-500/40 
  text-[8px] font-bold rounded
">
  信息
</span>
```

### 10. 对话框/模态框
```tsx
<AnimatePresence>
  {showDialog && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="
        absolute inset-0 
        bg-black/80 backdrop-blur-sm 
        z-50 flex items-center justify-center p-4
      "
      onClick={() => setShowDialog(false)}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="
          bg-[#0a0f0d] 
          border border-[#CCFF00]/30 
          rounded-2xl 
          shadow-[0_0_30px_rgba(204,255,0,0.2)]
          p-5 max-w-sm w-full
        "
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-[15px] font-bold text-[#CCFF00] mb-3">
          对话框标题
        </h3>
        {/* 对话框内容 */}
        <div className="flex gap-2 mt-4">
          <button className="flex-1 py-2.5 bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] rounded-lg">
            取消
          </button>
          <button className="flex-1 py-2.5 bg-[#CCFF00] text-black rounded-lg shadow-[0_0_15px_rgba(204,255,0,0.3)]">
            确认
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
```

### 11. 空状态
```tsx
<div className="flex flex-col items-center justify-center h-full">
  <Icon className="w-12 h-12 text-[#CCFF00]/30 mb-3" />
  <p className="text-[#CCFF00]/60 text-[12px] font-bold">
    暂无数据
  </p>
  <p className="text-[#CCFF00]/40 text-[10px] mt-1">
    说明文本
  </p>
</div>
```

### 12. 图片边框
```tsx
<img 
  src={url} 
  alt={name} 
  className="
    w-16 h-16 rounded-lg object-cover 
    border border-[#CCFF00]/30
  " 
/>
```

### 13. 信息容器
```tsx
<div className="
  bg-black/60 
  border border-[#CCFF00]/20 
  rounded-lg p-2.5
">
  <div className="flex items-center justify-between mb-2">
    <span className="text-[10px] text-[#CCFF00]/60">
      标签
    </span>
    <span className="text-[12px] font-bold text-[#CCFF00]">
      数值
    </span>
  </div>
</div>
```

## ⚡ 动画规范

### Motion淡入（列表项）
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.05 }}
>
```

### Motion柱状图（从下往上）
```tsx
<motion.div
  initial={{ height: 0 }}
  animate={{ height: `${percent}%` }}
  transition={{ delay: index * 0.1 }}
>
```

### Motion进度条（从左往右）
```tsx
<motion.div
  initial={{ width: 0 }}
  animate={{ width: `${percent}%` }}
  transition={{ delay: index * 0.1 }}
>
```

### 脉冲动画（紧急状态）
```tsx
className="animate-pulse"
```

### 点击缩放
```tsx
className="active:scale-95"
```

## 🎨 渐变模板

### Header渐变
```tsx
className="bg-gradient-to-r from-black via-[#0a0f0d] to-black"
```

### 柱状图渐变
```tsx
className="bg-gradient-to-t from-black via-[#CCFF00]/80 to-[#CCFF00]"
```

### 进度条渐变
```tsx
className="bg-gradient-to-r from-black via-[#CCFF00]/60 to-[#CCFF00]"
```

### 建议卡片渐变（蓝紫）
```tsx
className="bg-gradient-to-br from-blue-500/20 to-purple-500/20"
```

## 📐 尺寸规范

### 字号
```tsx
text-[8px]    // 超小号（徽章）
text-[9px]    // 小号（辅助信息）
text-[10px]   // 常规小（标签）
text-[11px]   // 常规（正文）
text-[12px]   // 中号（标题）
text-[13px]   // 大号（强调数字）
text-[14px]   // 特大号
text-[15px]   // 对话框标题
text-[16px]   // KPI数字
text-xl       // 页面主标题
```

### 圆角
```tsx
rounded        // 4px
rounded-lg     // 8px
rounded-xl     // 12px
rounded-2xl    // 16px
rounded-[14px] // 自定义14px
```

### 间距
```tsx
gap-1      // 4px
gap-1.5    // 6px
gap-2      // 8px
gap-3      // 12px

p-2.5      // 10px
p-3        // 12px
p-4        // 16px
p-5        // 20px

px-4 pt-4 pb-3  // 常用Tab栏
px-5 pt-4 pb-6  // 常用Header
```

### 图标尺寸
```tsx
w-3.5 h-3.5    // 14px（KPI卡片图标）
w-4 h-4        // 16px（常规图标）
w-12 h-12      // 48px（空状态图标）
```

## ✅ 检查清单

更新页面时，请确保：

- [ ] 页面背景色 `bg-[#0a0f0d]`
- [ ] Header渐变 `from-black via-[#0a0f0d] to-black`
- [ ] Header底部边框 `border-b border-[#CCFF00]/20`
- [ ] 主标题 `text-xl font-black text-[#CCFF00]`
- [ ] KPI卡片毛玻璃+黄绿边框
- [ ] KPI数字等宽字体 `font-mono`
- [ ] Tab栏黑色半透明容器
- [ ] Tab激活态黄绿底+霓虹光晕
- [ ] 主按钮黄绿底黑字+光晕
- [ ] 次级按钮半透明黄绿边框
- [ ] 输入框聚焦光效
- [ ] 卡片悬停霓虹光晕
- [ ] 状态徽章霓虹配色
- [ ] 对话框深黑主题+强光晕
- [ ] 列表项Motion淡入动画
- [ ] 图片黄绿边框
- [ ] 数字等宽字体 `font-mono`

## 🚀 快速开始

1. **复制页面模板**
```tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Icon1, Icon2 } from 'lucide-react';

export default function MiniSupplierXXX() {
  const [currentTab, setCurrentTab] = useState('tab1');
  
  return (
    <div className="flex flex-col h-full bg-[#0a0f0d]">
      {/* 复制Header区域模板 */}
      {/* 复制Tab栏模板 */}
      {/* 复制内容区模板 */}
    </div>
  );
}
```

2. **导入必要图标**
```tsx
import {
  Package,      // 商品/包裹
  TrendingUp,   // 趋势/增长
  AlertCircle,  // 警告/提示
  Clock,        // 时间/截止
  Search,       // 搜索
  CheckCircle,  // 成功/完成
  XCircle,      // 失败/关闭
  Truck,        // 物流/发货
  DollarSign,   // 金钱/收益
  MessageCircle // 消息/协商
} from 'lucide-react';
```

3. **根据功能调整模板**
   - 修改KPI数量和标签
   - 调整Tab数量和名称
   - 替换卡片内容结构
   - 添加特定交互逻辑

## 📚 参考文档

- 完整设计文档：`SUPPLIER_MODULES_CYBERPUNK_COMPLETE.md`
- 详细总结报告：`SUPPLIER_UI_CYBERPUNK_COMPLETE_SUMMARY.md`
- 本快速参考：`CYBERPUNK_UI_QUICK_REFERENCE.md`

---

**快速参考版本**：v1.0.0  
**最后更新**：2026-05-04  
**适用范围**：供应商模块所有子页面
