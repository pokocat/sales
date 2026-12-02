# 📱 小程序展示中心 - 完整使用文档

## 📋 目录
- [项目概述](#项目概述)
- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [数据配置](#数据配置)
- [API文档](#api文档)
- [定制指南](#定制指南)
- [常见问题](#常见问题)

---

## 🎯 项目概述

**小程序展示中心**是一个完整的、可独立运行的展示系统，用于呈现"1+4"双层架构的小程序矩阵：
- **1个B2B运营端**：6种系统模版（BOSS养成、传统代理、CPS模式等）
- **4个B2C项目端**：6种项目模版（AI教育、体重管理、电商、短视频等）

### 核心价值
✅ 完整的展示系统，开箱即用  
✅ 支持全屏预览、缩放、拖拽  
✅ 多机型适配（iPhone、小米、华为）  
✅ Motion动画效果，用户体验流畅  
✅ 模块化设计，易于扩展和定制  

---

## ✨ 功能特性

### 1. 小程序展示
- **B2B运营端**（6种）
  - BOSS养成式B2B
  - BOSS养成多模式
  - BOSS养成单模式
  - 传统代理系统
  - CPS BOSS养成
  - CPS传统系统

- **B2C项目端**（6种）
  - 惊艳AI知识合伙人（黄绿色主题）
  - 知识合伙人·多模式
  - 知识合伙人·单模式
  - 体重管理小程序（绿色主题）
  - 发财小店（橙色主题）
  - 短视频带货工厂（紫色主题）

### 2. 交互功能
- 🖱️ **点击卡片** → 全屏预览小程序
- 🔍 **缩放控制** → 50%-150%自由缩放
- 🖐️ **拖拽移动** → 自由调整预览位置
- 📱 **机型切换** → 4种主流手机型号
- 📄 **文档对比** → 查看结构图和业务图

### 3. 视觉设计
- 🎨 **黑色渐变背景** → 科技感十足
- 💡 **黄绿主色调** (#CCFF00) → 品牌识别
- ✨ **Motion动画** → 交错淡入和缩放效果
- 🌈 **多彩主题** → B2C项目独立配色
- 📐 **响应式布局** → 适配移动/平板/桌面

---

## 🛠️ 技术栈

```json
{
  "框架": "React 18+ with TypeScript",
  "动画": "Motion (Framer Motion)",
  "样式": "Tailwind CSS v4",
  "图标": "Lucide React",
  "构建": "Vite / Next.js / Create React App"
}
```

---

## 🚀 快速开始

### 步骤1：安装依赖

```bash
npm install motion lucide-react
# 或
yarn add motion lucide-react
# 或
pnpm add motion lucide-react
```

### 步骤2：复制文件

将 `EXPORT_MiniAppShowcase_Complete.tsx` 复制到您的项目中：

```bash
cp EXPORT_MiniAppShowcase_Complete.tsx src/components/MiniAppShowcase.tsx
```

### 步骤3：基础使用

```tsx
import { MiniAppShowcase } from './components/MiniAppShowcase';

function App() {
  return (
    <MiniAppShowcase 
      onBackToHome={() => {
        console.log('返回首页');
        // 处理返回逻辑
      }}
    />
  );
}

export default App;
```

### 步骤4：集成实际小程序（可选）

在 `renderMiniApp` 函数中替换占位内容：

```tsx
import { YourMiniApp } from './miniapps/YourMiniApp';

const renderMiniApp = (appId: MiniAppType) => {
  switch (appId) {
    case "amazing":
      return <YourMiniApp onBack={() => {}} />;
    // ... 其他小程序
  }
};
```

---

## 📊 数据配置

### 小程序配置结构

```typescript
interface MiniAppConfig {
  id: MiniAppType;           // 唯一标识
  name: string;              // 显示名称
  description: string;       // 描述文案
  color: string;             // 主题色（HEX格式）
  bgGradient: string;        // 背景渐变（Tailwind类名）
  icon: string;              // Emoji图标
  features: string[];        // 功能特性列表（3-5项）
  category: "b2b" | "b2c";  // 分类
}
```

### 添加新的小程序

在 `miniApps` 数组中添加配置：

```typescript
const miniApps: MiniAppConfig[] = [
  // ... 现有配置
  {
    id: "newApp",
    name: "新小程序",
    description: "这是一个新的小程序",
    color: "#FF6B6B",
    bgGradient: "from-red-900 via-pink-900 to-black",
    icon: "🎨",
    category: "b2c",
    features: [
      "功能特性1",
      "功能特性2",
      "功能特性3"
    ]
  }
];
```

### 手机型号配置

```typescript
const phoneModels = {
  iphone16promax: { name: "iPhone 16 Pro Max", width: 430, height: 932 },
  iphone15pro: { name: "iPhone 15 Pro", width: 393, height: 852 },
  xiaomi14: { name: "小米14", width: 440, height: 960 },
  huaweimate60: { name: "华为Mate 60", width: 436, height: 948 }
};
```

---

## 📚 API文档

### Props

#### `MiniAppShowcaseProps`

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `onBackToHome` | `() => void` | 否 | - | 点击"返回首页"按钮的回调函数 |

### 示例

```tsx
// 基础使用
<MiniAppShowcase />

// 带返回功能
<MiniAppShowcase 
  onBackToHome={() => navigate('/')}
/>

// 与React Router集成
import { useNavigate } from 'react-router';

function ShowcasePage() {
  const navigate = useNavigate();
  
  return (
    <MiniAppShowcase 
      onBackToHome={() => navigate('/home')}
    />
  );
}
```

---

## 🎨 定制指南

### 1. 修改主题色

在代码中搜索 `#CCFF00`，替换为您的品牌色：

```tsx
// 原色：#CCFF00（黄绿色）
text-[#CCFF00]
bg-[#CCFF00]

// 改为：#FF6B6B（红色）
text-[#FF6B6B]
bg-[#FF6B6B]
```

### 2. 调整卡片布局

修改网格列数：

```tsx
// 原布局：移动1列 → 平板2列 → 桌面3列
grid-cols-1 md:grid-cols-2 lg:grid-cols-3

// 改为：移动1列 → 平板3列 → 桌面4列
grid-cols-1 md:grid-cols-3 lg:grid-cols-4
```

### 3. 自定义动画

修改Motion动画参数：

```tsx
// 原动画：淡入 + 向上移动
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}

// 改为：淡入 + 缩放
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}
```

### 4. 更换背景渐变

```tsx
// 原背景
bg-gradient-to-br from-gray-900 via-gray-800 to-black

// 改为深蓝渐变
bg-gradient-to-br from-blue-900 via-indigo-900 to-black
```

### 5. 修改卡片特性数量

在 `miniApps` 配置中调整 `features` 数组：

```typescript
features: [
  "功能1",
  "功能2",
  "功能3",
  "功能4",  // 添加更多
  "功能5"   // 添加更多
]
```

---

## 🔧 高级定制

### 集成路由

#### React Router

```tsx
import { useNavigate } from 'react-router';

function ShowcasePage() {
  const navigate = useNavigate();
  
  return (
    <MiniAppShowcase 
      onBackToHome={() => navigate('/home')}
    />
  );
}
```

#### Next.js

```tsx
import { useRouter } from 'next/router';

export default function ShowcasePage() {
  const router = useRouter();
  
  return (
    <MiniAppShowcase 
      onBackToHome={() => router.push('/')}
    />
  );
}
```

### 添加分析埋点

```tsx
onClick={() => {
  // Google Analytics
  window.gtag('event', 'view_miniapp', {
    app_name: app.name,
    app_id: app.id
  });
  
  // 自定义埋点
  analytics.track('MiniApp Viewed', {
    appId: app.id,
    category: app.category
  });
  
  setSelectedApp(app.id);
}}
```

### 添加搜索功能

```tsx
const [searchQuery, setSearchQuery] = useState("");

const filteredApps = miniApps.filter(app =>
  app.name.includes(searchQuery) || 
  app.description.includes(searchQuery)
);
```

---

## ❓ 常见问题

### Q1: 如何隐藏"返回首页"按钮？

不传 `onBackToHome` 属性即可：

```tsx
<MiniAppShowcase />
```

### Q2: 如何修改卡片的悬停颜色？

找到 `hover:border-[#CCFF00]/50` 并修改：

```tsx
// 原代码
hover:border-[#CCFF00]/50

// 改为蓝色
hover:border-blue-500/50
```

### Q3: 如何添加更多手机型号？

在 `phoneModels` 对象中添加：

```typescript
const phoneModels = {
  // ... 现有型号
  samsungS24: {
    name: "Samsung S24",
    width: 412,
    height: 915
  }
};
```

然后在 select 下拉框中添加 option：

```tsx
<option value="samsungS24" className="bg-gray-900">
  Samsung S24
</option>
```

### Q4: 如何禁用拖拽功能？

移除拖拽事件处理：

```tsx
// 删除这些属性
onMouseMove={handleMouseMove}
onMouseUp={handleMouseUp}
onMouseLeave={handleMouseUp}
onMouseDown={handleMouseDown}

// 修改cursor样式
cursor: 'default' // 原来是 'grab'
```

### Q5: 如何导出为静态页面？

使用构建工具：

```bash
# Vite
npm run build

# Next.js
npm run build && npm run export

# Create React App
npm run build
```

### Q6: 为什么点击卡片没有显示实际小程序内容？

需要在 `renderMiniApp` 函数中引入实际的小程序组件。默认显示的是占位内容。

```tsx
// 替换占位内容
case "amazing":
  return <YourActualMiniApp onBack={() => {}} />;
```

---

## 📝 更新日志

### v1.0.0 (2026-04-06)
- 🎉 初始版本发布
- ✅ 完整的12个小程序展示
- ✅ 全屏预览功能
- ✅ 缩放和拖拽支持
- ✅ 4种手机型号适配
- ✅ Motion动画效果
- ✅ 文档对比入口

---

## 📄 许可证

MIT License - 可自由使用、修改和分发

---

## 🤝 支持

如有问题或建议，欢迎联系：
- 📧 Email: your-email@example.com
- 💬 微信: your-wechat-id
- 🐛 Issues: GitHub Issues

---

## 🙏 致谢

感谢以下开源项目：
- [React](https://react.dev/)
- [Motion](https://motion.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

**最后更新：2026年4月6日**
