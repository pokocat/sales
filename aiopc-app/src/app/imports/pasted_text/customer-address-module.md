"发送到客户地址" 功能模块设计指令
一、模块概述
这是一个智能客户地址管理与匹配系统，用于补货/提货场景中快速选择或录入客户收货地址，融合了客户关系管理(CRM)与智能地址解析能力。

二、核心功能
1️⃣ 双模式地址录入
模式A: 匹配历史客户 → 自动填充地址
模式B: 手动输入/粘贴 → 智能识别解析
2️⃣ 智能客户匹配系统
支持搜索：微信名、真实姓名、手机号
显示客户画像：订单数、累计消费、标签
一键选择，自动填充完整收货信息
3️⃣ AI地址解析引擎
自动识别：姓名、电话、省市区、详细地址
置信度评分显示
结构化展示解析结果
三、视觉设计规范
🎨 配色方案
主色调：极黑背景 #000000
强调色：荧光绿 #CCFF00
辅助色：
  - 橙色图标 #FF6B35 (客户地址标识)
  - 白色透明层级：
    - bg-white/5   (未选中底色)
    - bg-white/10  (悬停态)
    - border-white/10 (边框)
    - border-white/20 (输入框边框)
  - 荧光绿渐变：
    - from-[#CCFF00]/10 (面板底色)
    - border-[#CCFF00]/30 (面板边框)
    - bg-[#CCFF00]/20 (标签底色)
📐 布局层级
┌─ 主选项卡 ─────────────────────────┐
│ [MapPin图标] 发送到我的客户地址      │
│ 直接发给终端客户 · 灵活配送地址        │
│                                    │
│ ┌─ 展开区域 ────────────────────┐  │
│ │ [匹配历史客户按钮 12个]          │  │
│ │                                │  │
│ │ ┌─ 客户匹配面板 ──────────┐    │  │
│ │ │ 🔍 搜索框                │    │  │
│ │ │ [客户列表 最高220px滚动]  │    │  │
│ │ └────────────────────────┘    │  │
│ │                                │  │
│ │ 📝 详细收货地址 [已智能识别]     │  │
│ │ [多行文本框 96px高度]           │  │
│ │                                │  │
│ │ ✨ 智能识别结果展示              │  │
│ │ [结构化2列网格显示]              │  │
│ └────────────────────────────┘  │
└────────────────────────────────┘
🔤 字体规范
标题层级：
  - 主标题：14px font-bold
  - 副标题：12px font-bold
  - 小标题：11px font-bold

正文层级：
  - 描述文本：11px text-gray-400
  - 输入框：13px
  - 提示文本：10px text-gray-400

标签文本：
  - 大标签：9px font-bold
  - 小标签：8px font-bold
四、交互逻辑流程
流程图
用户点击选项
    ↓
展开客户地址区域
    ↓
  分支选择：
    ├─→ 点击"匹配历史客户"
    │       ↓
    │   展开客户匹配面板
    │       ↓
    │   搜索/选择客户
    │       ↓
    │   自动填充地址到文本框
    │       ↓
    │   触发智能解析
    │
    └─→ 直接输入/粘贴地址
            ↓
        onChange触发
            ↓
        智能解析地址
            ↓
        展示结构化结果
关键交互点
✅ 选中态切换
// 主选项选中
replenishDestination === 'customer'
  ? 'border-[#CCFF00] bg-[#CCFF00]/10'
  : 'border-white/10 bg-white/5'

// Radio圆圈选中
{replenishDestination === 'customer' && <Check className="w-3 h-3 text-black" />}
🔍 客户搜索过滤
const filteredCustomers = customerDatabase.filter(customer =>
  customer.wechatName.includes(searchQuery) ||
  customer.realName.includes(searchQuery) ||
  customer.phone.includes(searchQuery)
);
🎯 客户选择事件
handleSelectCustomer(customer) {
  // 1. 设置selectedCustomer
  // 2. 组装完整地址字符串
  // 3. 填充到replenishAddress
  // 4. 触发智能解析
  // 5. 自动关联客户ID
}
✨ 智能地址解析
// 监听地址输入变化
onChange={(e) => {
  setReplenishAddress(e.target.value);
  // 触发解析函数
  parseAddress(e.target.value);
}}

// 解析返回结构
{
  name: "李明",
  phone: "13812345678",
  province: "广东省",
  city: "深圳市",
  district: "福田区",
  detailAddress: "华强北路1234号",
  confidence: 0.95  // 置信度
}
五、数据结构设计
客户数据库 (customerDatabase)
interface Customer {
  id: string;           // 客户ID
  wechatName: string;   // 微信昵称
  realName: string;     // 真实姓名
  phone: string;        // 手机号
  address: string;      // 详细地址
  tags: string[];       // 客户标签 ["老客户", "高消费"]
  orderCount: number;   // 订单数量
  totalSpent: number;   // 累计消费(分)
}
解析地址结果 (parsedAddress)
interface ParsedAddress {
  name?: string;         // 收货人
  phone?: string;        // 联系电话
  province?: string;     // 省份
  city?: string;         // 城市
  district?: string;     // 区/县
  detailAddress?: string; // 详细地址
  confidence: number;    // 置信度 0-1
}
六、状态管理清单
// 必需状态
const [replenishDestination, setReplenishDestination] = useState(''); 
// 'customer' | 'warehouse'

const [replenishAddress, setReplenishAddress] = useState('');
// 地址文本内容

const [showCustomerMatch, setShowCustomerMatch] = useState(false);
// 客户匹配面板展开状态

const [customerSearchQuery, setCustomerSearchQuery] = useState('');
// 搜索关键词

const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
// 选中的客户ID

const [parsedAddress, setParsedAddress] = useState<ParsedAddress | null>(null);
// 智能解析结果
七、UI组件清单
图标使用 (lucide-react)
MapPin       - 地址标识 (橙色)
Check        - 选中勾 (黑色/白色)
Link2        - 客户关联 (荧光绿)
Sparkles     - 智能标识 (荧光绿)
Search       - 搜索图标 (灰色)
User         - 用户头像 (荧光绿)
交互元素
主按钮: 整个区域可点击，带选中态
切换按钮: "匹配历史客户" 带计数徽章
搜索框: 带左侧图标，聚焦高亮
客户卡片: 可点击，悬停态，选中态
多行文本框: 固定高度96px，无resize
识别结果卡: 2列网格，渐变底色
八、细节打磨点
🎭 动画效果
transition-all        // 所有交互元素统一过渡
hover:bg-white/10     // 悬停提亮
focus:border-[#CCFF00] // 聚焦荧光绿边框
🛡️ 事件冒泡控制
onClick={(e) => e.stopPropagation()}
// 防止内部输入框点击触发外层按钮
📱 滚动优化
max-h-[220px] overflow-y-auto
// 客户列表固定最大高度，超出滚动
💡 用户引导
placeholder详细示例
提示文案带emoji
置信度百分比显示
客户数量徽章
九、扩展功能建议
地址簿收藏: 常用地址快捷选择
地址验证: 对接快递API验证有效性
智能纠错: 识别地址拼写错误
地图选点: 地图界面精准定位
历史记录: 最近使用的5个地址
批量导入: Excel批量导入客户地址
十、技术实现要点
智能解析算法 (伪代码)
function parseAddress(text) {
  // 1. 正则提取手机号
  const phonePattern = /1[3-9]\d{9}/;
  
  // 2. 识别姓名 (手机号前2-4字符)
  const namePattern = /^[\u4e00-\u9fa5]{2,4}/;
  
  // 3. 省市区匹配 (地名词库)
  const locationDB = ['广东省', '深圳市', '福田区'...];
  
  // 4. 剩余部分为详细地址
  
  // 5. 计算置信度
  const confidence = (匹配字段数 / 总字段数);
  
  return { name, phone, province, city, district, detailAddress, confidence };
}
性能优化
// 搜索防抖
const debouncedSearch = useMemo(
  () => debounce((query) => setCustomerSearchQuery(query), 300),
  []
);

// 虚拟滚动 (客户数>100时)
import { FixedSizeList } from 'react-window';
