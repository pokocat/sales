# 赛博朋克黄绿黑 - 统一设计规范

## 配色方案

### 主色系
- **荧光黄绿** `#CCFF00` - 主色调，用于Header、G1/D1徽章、激活态文字
- **金色** `#FFD700` - 辅助渐变色
- **纯黑** `#000000` - 激活态背景、文字
- **浅灰背景** `#F5F7F9` - 页面底色
- **纯白** `#FFFFFF` - 卡片背景

### 等级配色（D1-D5 & G1-G5统一）

| 等级 | 颜色 | Hex | Tailwind Class |
|-----|------|-----|----------------|
| D1/G1 | 荧光黄绿 | #CCFF00 | bg-[#CCFF00] |
| D2/G2 | 紫色 | #a855f7 | bg-purple-500 |
| D3/G3 | 蓝色 | #3b82f6 | bg-blue-500 |
| D4/G4 | 琥珀色 | #f59e0b | bg-amber-500 |
| D5/G5 | 翠绿色 | #10b981 | bg-emerald-500 |

### 辉光效果
```css
/* D1/G1 - 荧光黄绿辉光 */
box-shadow: 0 0 20px rgba(204, 255, 0, 0.5);

/* D2/G2 - 紫色辉光 */
box-shadow: 0 0 15px rgba(168, 85, 247, 0.4);

/* D3/G3 - 蓝色辉光 */
box-shadow: 0 0 15px rgba(59, 130, 246, 0.4);

/* D4/G4 - 琥珀色辉光 */
box-shadow: 0 0 12px rgba(245, 158, 11, 0.3);

/* D5/G5 - 翠绿色辉光 */
box-shadow: 0 0 10px rgba(16, 185, 129, 0.3);
```

---

## 卡片样式

### 标准卡片
```jsx
className="bg-white rounded-2xl border border-gray-100 shadow-sm"
```

### 激活态卡片
```jsx
className="bg-black border-2 border-[#CCFF00] shadow-[0_0_20px_rgba(204,255,0,0.3)]"
```

### 等级徽章
```jsx
className="w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-black"
```

---

## 字体规范

| 用途 | 字重 | 字号 | Class |
|-----|-----|-----|-------|
| 页面标题 | 900 | 18px | font-black text-[18px] |
| 卡片标题 | 900 | 14px | font-black text-[14px] |
| 正文 | 700 | 13px | font-bold text-[13px] |
| 辅助文字 | 500 | 11px | font-medium text-[11px] |
| 说明文字 | 400 | 10px | text-[10px] |

---

## 动画效果

### 弹簧动画配置
```javascript
const spring = { 
  type: "spring", 
  damping: 30, 
  stiffness: 300 
};
```

### 卡片进入动画
```javascript
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.06, ...spring }}
>
```

### 按钮点击
```javascript
whileTap={{ scale: 0.95 }}
```

### 页面切换
```javascript
<motion.div
  initial={{ opacity: 0, x: 20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -20 }}
  transition={{ duration: 0.2 }}
>
```

---

## 组件规范

### Header
- 背景色：`bg-[#CCFF00]`
- 圆角：`rounded-b-[35px]`
- 辉光效果：白色半透明球体叠加
- 标题：font-black text-[16px-18px] text-black

### 底部导航
- 激活态图标：`text-[#CCFF00]`
- 非激活态：`text-gray-600`
- 图标尺寸：`w-5 h-5`
- 文字：`text-[9px] font-medium`

### 按钮
```jsx
{/* 主按钮 */}
className="bg-black text-[#CCFF00] rounded-xl font-black active:scale-95"

{/* 次按钮 */}
className="bg-gray-100 text-gray-600 rounded-xl font-bold active:scale-95"

{/* 危险按钮 */}
className="bg-red-500 text-white rounded-xl font-black"
```

---

## 使用示例

### 等级卡片完整示例
```jsx
import { DISTRIBUTION_LEVELS } from './config/levelConfig';

{DISTRIBUTION_LEVELS.map((level, index) => (
  <motion.div
    key={level.id}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.06, ...spring }}
    className="bg-white rounded-2xl border border-gray-100 shadow-sm"
  >
    <div className="flex items-center gap-3 p-4">
      <div className={`w-9 h-9 rounded-xl ${level.bgColor} ${level.textColor} flex items-center justify-center text-[11px] font-black ${level.glowColor}`}>
        {level.id}
      </div>
      <div>
        <h3 className="font-black text-[14px] text-black">{level.name}</h3>
        <p className="text-[10px] text-gray-400">{level.team} · {level.discount}折</p>
      </div>
    </div>
  </motion.div>
))}
```

---

## 禁止事项

❌ 不要使用圆角小于 `rounded-xl` (12px) 的卡片  
❌ 不要使用除指定5色外的等级颜色  
❌ 不要使用 `text-xl` 等非精确字号，统一用 `text-[Npx]`  
❌ D5/G5 不要再使用灰色 `#6b7280`，必须用翠绿色 `#10b981`  
❌ 激活态不要使用其他颜色，必须是黑底黄绿文字  

---

## 检查清单

✅ 所有Header使用 `bg-[#CCFF00]`  
✅ 所有激活态使用 `bg-black text-[#CCFF00]`  
✅ 所有卡片圆角 ≥ `rounded-xl`  
✅ D1/G1 使用荧光黄绿 `#CCFF00`  
✅ D5/G5 使用翠绿色 `#10b981`  
✅ 所有动画使用统一 spring 配置  
✅ 所有字体使用精确像素值  
✅ 辉光效果符合等级配色
