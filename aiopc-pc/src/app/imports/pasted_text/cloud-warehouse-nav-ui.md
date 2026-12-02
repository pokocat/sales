云仓管理页面顶部导航区 - UI设计指令文档
📐 一、整体容器设计
容器基础样式
className={`
  px-4 pt-4 pb-6                    // 内边距：左右4，上4，下6
  rounded-b-[35px]                  // 底部大圆角35px
  shadow-sm                         // 轻微阴影
  relative overflow-hidden          // 相对定位，溢出隐藏
  shrink-0 z-20                     // 不收缩，层级20
  ${isAI ? 'bg-[#1A1A1A]' : 'bg-[#CCFF00]'}  // AI模式黑底/普通模式荧光绿底
`}
装饰性背景光晕
AI模式（暗色系）：

右上角：荧光绿光晕（32×32，模糊60px，透明度20%）
左下角：紫色光晕（24×24，模糊40px，透明度20%）
普通模式（亮色系）：

右上角：白色光晕（32×32，模糊2xl，透明度20%）
左下角：白色光晕（24×24，模糊xl，透明度20%）
{isAI ? (
  <>
    <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] rounded-full blur-[60px] opacity-20 -mr-10 -mt-10 pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500 rounded-full blur-[40px] opacity-20 -ml-5 -mb-5 pointer-events-none" />
  </>
) : (
  <>
    <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full blur-xl -ml-5 -mb-5 pointer-events-none" />
  </>
)}
🔝 二、顶部标题栏设计
布局结构
[← 返回按钮] [云仓管理]          [Tab切换器: 库存总览 | 补货建议 | 流转记录]
返回按钮
<button className={`
  w-8 h-8                           // 尺寸：8×8
  rounded-full                      // 圆形
  flex items-center justify-center  // 居中对齐
  shadow-sm border                  // 轻微阴影+边框
  active:scale-95 transition-all    // 按下缩放95%
  shrink-0 group                    // 不收缩，作为group容器
  ${isAI 
    ? 'bg-black/40 backdrop-blur-sm border-white/10 text-white hover:bg-black/60'  // AI模式
    : 'bg-white/90 backdrop-blur-sm border-black/5 text-black hover:bg-white'      // 普通模式
  }
`}>
  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
</button>
交互状态：

Hover：背景加深，箭头向左移动0.5像素
Active：整体缩放至95%
标题文字
<h1 className={`
  text-[18px]                       // 字号：18px
  font-black                        // 字重：Black（900）
  tracking-tight                    // 字间距：紧凑
  ${isAI ? 'text-white' : 'text-black'}  // AI模式白字/普通模式黑字
`}>
  云仓管理
</h1>
Tab切换器（3个Tab）
容器：

<div className={`
  flex p-1                          // 内边距1
  rounded-full                      // 圆角胶囊形
  border                            // 边框
  shadow-sm backdrop-blur-sm        // 阴影+背景模糊
  ${isAI 
    ? 'bg-black/40 border-white/10'     // AI模式：半透明黑+白边
    : 'bg-white/80 border-gray-200'     // 普通模式：半透明白+灰边
  }
`} />
单个Tab按钮：

<button className={`
  px-3 py-1.5                       // 内边距：左右3，上下1.5
  rounded-full                      // 圆角
  text-[10px]                       // 字号：10px
  font-black                        // 字重：Black
  transition-all                    // 所有属性过渡
  ${activeTab === 'XXX'
    ? (isAI ? 'bg-[#CCFF00] text-black' : 'bg-black text-[#CCFF00]')  // 选中态
    : (isAI ? 'text-white/60' : 'text-gray-400')                      // 未选中态
  }
`}>
Tab状态颜色规则：

状态	AI模式	普通模式
选中	荧光绿底 + 黑字	黑底 + 荧光绿字
未选中	白字60%透明	灰色文字
特殊Tab：补货建议（带AI图标）：

<Sparkles className="w-3 h-3" />  // 3×3的闪光图标
📊 三、数据卡片设计
布局
[总库存: 1,245件]  [待提货: 328件]
卡片容器
<div className="relative z-10 flex items-center gap-3 mb-5">
  {/* 左卡片：总库存 */}
  <div className={`
    flex-1                          // 平分宽度
    flex flex-col                   // 垂直排列
    px-4 py-3                       // 内边距：左右4，上下3
    rounded-2xl                     // 圆角16px
    ${isAI 
      ? 'bg-white/5 border border-white/10'          // AI模式：半透明白+白边
      : 'bg-white/40 border border-white/60 shadow-sm' // 普通模式：半透明白+白边+阴影
    }
  `}>
    <span className={`text-[11px] font-bold mb-1 ${isAI ? 'text-gray-400' : 'text-gray-600'}`}>
      总库存
    </span>
    <span className={`text-[20px] font-black font-mono leading-none ${isAI ? 'text-white' : 'text-black'}`}>
      {currentStats.total.toLocaleString()}
    </span>
  </div>

  {/* 右卡片：待提货（强调色） */}
  <div className={`
    flex-1
    flex flex-col
    px-4 py-3
    rounded-2xl
    ${isAI 
      ? 'bg-[#CCFF00]/10 border border-[#CCFF00]/20'  // AI模式：荧光绿10%底+荧光绿20%边
      : 'bg-white/80 border border-white shadow-sm'   // 普通模式：半透明白+白边
    }
  `}>
    <span className={`text-[11px] font-bold mb-1 ${isAI ? 'text-[#CCFF00]' : 'text-gray-600'}`}>
      待提货
    </span>
    <span className={`text-[20px] font-black font-mono leading-none ${isAI ? 'text-[#CCFF00]' : 'text-black'}`}>
      {currentStats.pickup.toLocaleString()}
    </span>
  </div>
</div>
设计细节：

标签文字：11px，粗体，灰色
数值文字：20px，超粗体，等宽字体，无行高
待提货强调：AI模式用荧光绿，普通模式用白色
数字格式化：使用toLocaleString()添加千位分隔符
🏢 四、仓库类型切换器
布局
[总仓] [云仓] [实体仓]
容器
<div className={`
  flex p-1                          // 内边距1
  rounded-[14px]                    // 圆角14px
  relative
  ${isAI ? 'bg-white/10' : 'bg-black/10'}  // AI模式白底10%/普通模式黑底10%
`}>
单个按钮
<button className={`
  flex-1                            // 平分宽度
  py-2                              // 上下内边距2
  rounded-[10px]                    // 圆角10px
  text-[12px]                       // 字号：12px
  font-black                        // 字重：Black
  transition-all                    // 所有属性过渡
  relative z-10                     // 层级10
  flex items-center justify-center  // 居中对齐
  gap-1.5                           // 间距1.5
  ${activeWarehouse === tab.id
    ? (isAI ? 'bg-[#CCFF00] text-black shadow-sm' : 'bg-black text-[#CCFF00] shadow-sm')  // 选中态
    : (isAI ? 'text-white/60 hover:text-white' : 'text-black/40 hover:text-black/60')     // 未选中态
  }
`}>
状态颜色规则：

状态	AI模式	普通模式
选中	荧光绿底 + 黑字 + 阴影	黑底 + 荧光绿字 + 阴影
未选中	白字60%透明	黑字40%透明
Hover	白字100%不透明	黑字60%透明
🔍 五、搜索栏设计（核心组件）
整体容器
<div className={`
  backdrop-blur-md                  // 背景模糊MD
  rounded-full                      // 圆角胶囊形
  h-11                              // 高度：44px
  flex items-center                 // 垂直居中
  px-4                              // 左右内边距4
  shadow-[0_8px_20px_rgba(0,0,0,0.08)]  // 自定义阴影
  border ring-1 ring-black/5        // 边框+外圈
  relative z-10                     // 层级10
  ${isAI 
    ? 'bg-[#0A0A0A]/90 border-white/10'     // AI模式：极黑底90%+白边
    : 'bg-white/90 border-white/60'         // 普通模式：白底90%+白边
  }
`}>
组件结构
🔍 [搜索输入框] | ⬍⬍ [排序下拉] | [批量按钮] | [筛选按钮]
1. 搜索图标
<Search className={`
  w-4 h-4                           // 尺寸：4×4
  mr-2                              // 右边距2
  shrink-0                          // 不收缩
  ${isAI ? 'text-gray-400' : 'text-black'}  // AI模式灰色/普通模式黑色
`} />
2. 搜索输入框
<input 
  type="text" 
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  placeholder="搜索商品名称/编号..." 
  className={`
    flex-1                          // 占据剩余空间
    text-xs                         // 字号：12px
    bg-transparent                  // 透明背景
    border-none outline-none        // 无边框无轮廓
    font-bold                       // 粗体
    ${isAI 
      ? 'text-white placeholder:text-gray-500'     // AI模式：白字+灰色占位符
      : 'text-black placeholder:text-gray-400'     // 普通模式：黑字+灰色占位符
    }
  `}
/>
3. 分隔线
<div className={`
  w-px                              // 宽度：1px
  h-4                               // 高度：16px
  mx-2                              // 左右边距2
  ${isAI ? 'bg-white/10' : 'bg-gray-200'}  // AI模式白色10%/普通模式灰色
`} />
4. 排序下拉菜单
<div className="flex items-center relative mr-1">
  {/* 左侧图标 */}
  <ArrowUpDown className={`
    w-3 h-3                         // 尺寸：3×3
    absolute left-0                 // 绝对定位左边
    pointer-events-none             // 不捕获事件
    opacity-60                      // 透明度60%
    ${isAI ? 'text-white' : 'text-black'}
  `} />
  
  {/* 下拉选择器 */}
  <select 
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    className={`
      appearance-none               // 去除默认样式
      bg-transparent                // 透明背景
      text-[10px]                   // 字号：10px
      font-bold                     // 粗体
      pl-4                          // 左内边距4（留空给图标）
      py-1                          // 上下内边距1
      focus:outline-none            // 聚焦时无轮廓
      cursor-pointer                // 指针样式
      transition-colors             // 颜色过渡
      ${isAI 
        ? 'text-gray-300 hover:text-white'      // AI模式
        : 'text-gray-700 hover:text-black'      // 普通模式
      }
    `}
  >
    <option value="ai" className="text-black">智能排序</option>
    <option value="stock" className="text-black">库存优先</option>
    <option value="sales" className="text-black">流转优先</option>
    <option value="time" className="text-black">临期优先</option>
  </select>
</div>
设计细节：

左侧图标使用absolute定位，与文字重叠
pl-4为图标留出空间
appearance-none去除浏览器默认下拉箭头
option元素统一黑字（下拉时显示）
5. 批量按钮
<button 
  onClick={() => setIsBatchMode(!isBatchMode)}
  className={`
    h-7                             // 高度：28px
    px-3                            // 左右内边距3
    rounded-lg                      // 圆角8px
    text-[10px]                     // 字号：10px
    font-black                      // 字重：Black
    tracking-wide                   // 字间距：宽
    transition-all                  // 所有属性过渡
    mr-2                            // 右边距2
    flex items-center justify-center // 居中对齐
    whitespace-nowrap               // 不换行
    ${isBatchMode 
      ? (isAI ? 'bg-[#CCFF00] text-black shadow-md' : 'bg-black text-[#CCFF00] shadow-md')  // 激活态
      : (isAI ? 'bg-[#1A1A1A] text-gray-400 hover:bg-white/10 hover:text-white' : 'bg-[#EFF2E6] text-gray-600 hover:bg-black hover:text-white')  // 未激活态
    }
  `}
>

  {isBatchMode ? '完成' : '批量'}
</button>
状态颜色规则：

状态	AI模式	普通模式
激活	荧光绿底 + 黑字 + 阴影	黑底 + 荧光绿字 + 阴影
未激活	极黑底 + 灰字	浅绿底 + 灰字
Hover	半透明白底 + 白字	黑底 + 白字
6. 筛选按钮（圆形图标）
<button 
  onClick={() => setShowFilters(!showFilters)} 
  className={`
    p-1.5                           // 内边距：6px
    rounded-full                    // 圆形
    transition-all duration-300     // 300ms过渡
    ease-out                        // 缓出效果
    active:scale-95                 // 按下缩放95%
    ${showFilters 
      ? 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white rotate-90 scale-105'  // 展开态：旋转90度+放大105%
      : (isAI ? 'bg-[#CCFF00] text-black shadow-lg' : 'bg-black text-[#CCFF00] shadow-lg')  // 收起态
    }
  `}
>

  <Filter className="w-3.5 h-3.5" />
</button>
交互动画：

展开状态：旋转90度 + 放大至105% + 灰色背景
收起状态：初始状态 + 强调色背景 + 大阴影
Hover（展开时）：背景变黑 + 白色图标
Active：缩放至95%
🎨 六、颜色系统总结
AI模式（暗色系）
元素	颜色值	用途
主背景	#1A1A1A	页面背景
极黑	#0A0A0A	搜索栏背景
荧光绿	#CCFF00	强调色、选中态、按钮
纯白	#FFFFFF	主要文字
白色60%	white/60	次要文字、未选中态
白色10%	white/10	边框、分隔线
黑色40%	black/40	半透明背景
紫色	purple-500	装饰光晕
普通模式（亮色系）
元素	颜色值	用途
主背景	#CCFF00	页面背景（荧光绿）
纯黑	#000000	强调色、选中态、按钮
纯白	#FFFFFF	卡片背景
灰色400	gray-400	次要文字、未选中态
灰色600	gray-600	标签文字
黑色10%	black/10	半透明背景
浅绿	#EFF2E6	批量按钮未激活
🔄 七、交互状态规则
按钮通用交互
/* 按下效果 */
active:scale-95

/* 悬停效果 */
hover:bg-XXX
hover:text-XXX

/* 过渡动画 */
transition-all
transition-colors
transition-transform
状态切换动画
/* Tab切换 */
transition-all  /* 背景色、文字色同时过渡 */

/* 筛选按钮展开 */
duration-300 ease-out  /* 300ms缓出 */
rotate-90 scale-105    /* 旋转+放大 */
视觉层级（z-index）
z-20 - 整个顶部容器
z-10 - 内部所有可交互元素（统一层级）
📏 八、尺寸规范
间距系统
小间距：gap-1（4px）、gap-1.5（6px）
中间距：gap-2（8px）、gap-3（12px）
容器内边距：px-4（16px）、py-3（12px）、py-4（16px）
高度规范
返回按钮：h-8（32px）
搜索栏：h-11（44px）
批量按钮：h-7（28px）
Tab按钮：py-1.5（上下6px + 文字高度）
圆角规范
容器底部：rounded-b-[35px]（大圆角）
圆形按钮：rounded-full
搜索栏：rounded-full（胶囊形）
卡片：rounded-2xl（16px）
仓库切换：rounded-[14px]/rounded-[10px]
字号规范
页面标题：text-[18px]
数值文字：text-[20px]
Tab文字：text-[10px]
仓库按钮：text-[12px]
搜索输入：text-xs（12px）
标签文字：text-[11px]
✨ 九、设计原则
1. 模式一致性
所有组件严格遵循"AI模式/普通模式"双色系统，通过isAI变量控制。

2. 视觉层次
重要信息：荧光绿强调（待提货数字、选中状态）
次要信息：灰色系（标签、未选中态）
背景装饰：低透明度光晕（不干扰内容）
3. 交互反馈
即时反馈：Hover变色、Active缩放
状态明确：选中态与未选中态对比强烈
动画流畅：300ms过渡时间，缓出曲线
4. 信息密度
紧凑布局：顶部区域控制在pb-6内
清晰分组：标题栏、数据卡、切换器、搜索栏分4个区域
呼吸感：合理的gap和mb间距
