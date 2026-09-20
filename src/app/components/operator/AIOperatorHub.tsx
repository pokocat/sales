import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Package,
  Settings,
  Smartphone,
  Users,
  MessageSquare,
  Image as ImageIcon,
  Video,
  FileText,
  TrendingUp,
  Target,
  Layout,
  Palette,
  Link2,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Copy,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  Zap,
  Globe,
  ShoppingBag,
  Megaphone,
  BarChart3,
  DollarSign,
  Share2,
  Download,
  Upload,
  RefreshCw,
  Filter,
  Search,
  Grid,
  List,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Bot,
  Layers,
  Box,
  Tag,
  Percent,
  ArrowRight,
  ExternalLink,
  Save,
  BookOpen,
  Heart,
  ThumbsUp,
  Hash,
  PlayCircle,
} from 'lucide-react';
import { MiniProgramConfigPanel } from './MiniProgramConfigPanel';

interface SelectedProduct {
  id: string;
  name: string;
  image: string;
  category: string;
  price: number;
  costPrice: number;
  stock: number;
  status: 'pending' | 'configured' | 'published';
  hasMarketing: boolean;
  hasCommunity: boolean;
  platforms: string[];
  addedDate: string;
}

interface MiniProgram {
  id: string;
  name: string;
  type: 'B2B' | 'B2C';
  status: 'active' | 'inactive' | 'draft';
  template: string;
  linkedB2B?: string;
  products: number;
  visits: number;
  orders: number;
  qrCode: string;
}

interface PlatformConfig {
  name: string;
  platforms: string[];
  contentStyle: string;
  targetAudience: string[];
  publishFrequency: string;
  publishTime: string[];
  videoDuration: string;
  copyStyle: string;
  hashtagStrategy: string;
  interactionStrategy: string;
  conversionGoal: string;
  operationMode: string;
  commissionRate: number;
  agentLevel: string;
  settlementCycle: string;
}

interface ConfigTemplate {
  id: string;
  name: string;
  description: string;
  type: 'system' | 'custom';
  icon: string;
  config: PlatformConfig;
  createdAt: string;
}

export function AIOperatorHub() {
  const [activeTab, setActiveTab] = useState<'products' | 'platform' | 'miniprogram' | 'marketing' | 'community'>('products');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [showMiniProgramModal, setShowMiniProgramModal] = useState(false);
  const [miniProgramType, setMiniProgramType] = useState<'B2B' | 'B2C'>('B2C');
  
  // 模板相关状态
  const [showTemplateLibrary, setShowTemplateLibrary] = useState(false);
  const [showSaveTemplateModal, setShowSaveTemplateModal] = useState(false);
  const [currentConfig, setCurrentConfig] = useState<PlatformConfig>({
    name: '',
    platforms: [],
    contentStyle: '短视频',
    targetAudience: [],
    publishFrequency: '每日1次',
    publishTime: ['09:00', '18:00'],
    videoDuration: '30-60秒',
    copyStyle: '活泼有趣',
    hashtagStrategy: '热门+垂类',
    interactionStrategy: '积极回复',
    conversionGoal: '引导购买',
    operationMode: 'B2B2C模式',
    commissionRate: 15,
    agentLevel: '二级渠道',
    settlementCycle: '每日结算',
  });
  const [customTemplates, setCustomTemplates] = useState<ConfigTemplate[]>([]);

  // 小程序配置相关状态
  const [showMiniProgramConfig, setShowMiniProgramConfig] = useState(false);
  const [configMiniProgramId, setConfigMiniProgramId] = useState<string | null>(null);

  // 系统预设模板
  const systemTemplates: ConfigTemplate[] = [
    {
      id: 'tpl-douyin',
      name: '抖音带货模式',
      description: '适合抖音平台的短视频带货，强调产品卖点和转化',
      type: 'system',
      icon: '🎵',
      config: {
        name: '抖音带货模式',
        platforms: ['抖音'],
        contentStyle: '短视频',
        targetAudience: ['年轻女性', '18-35岁', '一二线城市'],
        publishFrequency: '每日3次',
        publishTime: ['09:00', '12:00', '18:00', '21:00'],
        videoDuration: '15-30秒',
        copyStyle: '简短有力',
        hashtagStrategy: '热门话题+产品关键词',
        interactionStrategy: '快速回复+引导购买',
        conversionGoal: '直接成交',
        operationMode: 'B2B2C模式',
        commissionRate: 20,
        agentLevel: '二级渠道',
        settlementCycle: '每日结算',
      },
      createdAt: '2024-01-01',
    },
    {
      id: 'tpl-xiaohongshu',
      name: '小红书种草模式',
      description: '注重内容质量和用户信任，适合生活方式类产品',
      type: 'system',
      icon: '📕',
      config: {
        name: '小红书种草模式',
        platforms: ['小红书'],
        contentStyle: '图文+短视频',
        targetAudience: ['都市白领', '25-40岁', '女性为主'],
        publishFrequency: '每日2次',
        publishTime: ['10:00', '20:00'],
        videoDuration: '60-90秒',
        copyStyle: '真诚分享',
        hashtagStrategy: '场景标签+效果标签',
        interactionStrategy: '详细解答+建立信任',
        conversionGoal: '种草转化',
        operationMode: '社交电商模式',
        commissionRate: 15,
        agentLevel: '三级渠道',
        settlementCycle: '每周结算',
      },
      createdAt: '2024-01-01',
    },
    {
      id: 'tpl-bilibili',
      name: 'B站测评模式',
      description: '深度测评内容，建立专业形象，适合数码、美妆等品类',
      type: 'system',
      icon: '📺',
      config: {
        name: 'B站测评模式',
        platforms: ['B站'],
        contentStyle: '中长视频',
        targetAudience: ['学生群体', '18-28岁', '对品质有要求'],
        publishFrequency: '每周2次',
        publishTime: ['19:00'],
        videoDuration: '5-10分钟',
        copyStyle: '专业客观',
        hashtagStrategy: '品类标签+测评标签',
        interactionStrategy: '专业解答+互动讨论',
        conversionGoal: '建立信任',
        operationMode: '纯B2C模式',
        commissionRate: 12,
        agentLevel: '二级渠道',
        settlementCycle: '每月结算',
      },
      createdAt: '2024-01-01',
    },
    {
      id: 'tpl-kuaishou',
      name: '快手直播模式',
      description: '直播带货为主，强调性价比和实惠',
      type: 'system',
      icon: '🎬',
      config: {
        name: '快手直播模式',
        platforms: ['快手'],
        contentStyle: '直播+短视频',
        targetAudience: ['下沉市场', '25-45岁', '注重性价比'],
        publishFrequency: '每日5次',
        publishTime: ['09:00', '12:00', '15:00', '18:00', '21:00'],
        videoDuration: '30-60秒',
        copyStyle: '接地气',
        hashtagStrategy: '优惠信息+产品功能',
        interactionStrategy: '热情互动+限时优惠',
        conversionGoal: '直播转化',
        operationMode: '分销渠道模式',
        commissionRate: 25,
        agentLevel: '多级渠道商',
        settlementCycle: '实时结算',
      },
      createdAt: '2024-01-01',
    },
    {
      id: 'tpl-shipinhao',
      name: '视频号团购模式',
      description: '结合微信生态，适合本地生活和团购',
      type: 'system',
      icon: '💬',
      config: {
        name: '视频号团购模式',
        platforms: ['视频号'],
        contentStyle: '短视频',
        targetAudience: ['本地用户', '全年龄段', '微信用户'],
        publishFrequency: '每日2次',
        publishTime: ['11:00', '19:00'],
        videoDuration: '30-60秒',
        copyStyle: '生活化',
        hashtagStrategy: '本地标签+团购优惠',
        interactionStrategy: '社群运营+私域转化',
        conversionGoal: '社群裂变',
        operationMode: 'B2B2C模式',
        commissionRate: 18,
        agentLevel: '二级渠道',
        settlementCycle: '每周结算',
      },
      createdAt: '2024-01-01',
    },
    {
      id: 'tpl-taobao',
      name: '淘宝直播模式',
      description: '电商直播专业化运营，注重转化率',
      type: 'system',
      icon: '🛒',
      config: {
        name: '淘宝直播模式',
        platforms: ['淘宝直播'],
        contentStyle: '直播',
        targetAudience: ['网购人群', '20-40岁', '全国范围'],
        publishFrequency: '每日1次',
        publishTime: ['20:00'],
        videoDuration: '2-4小时',
        copyStyle: '促销导向',
        hashtagStrategy: '品牌+优惠',
        interactionStrategy: '专业讲解+限时福利',
        conversionGoal: '销量最大化',
        operationMode: '纯B2C模式',
        commissionRate: 10,
        agentLevel: '二级渠道',
        settlementCycle: '每月结算',
      },
      createdAt: '2024-01-01',
    },
  ];

  const allTemplates = [...systemTemplates, ...customTemplates];

  // 模拟已选产品数据
  const selectedProducts: SelectedProduct[] = [
    {
      id: 'P001',
      name: '智能蓝牙耳机 TWS无线降噪入耳式运动耳机',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
      category: '数码配件',
      price: 299,
      costPrice: 120,
      stock: 1500,
      status: 'configured',
      hasMarketing: true,
      hasCommunity: true,
      platforms: ['B2C-1', 'B2C-2'],
      addedDate: '2024-01-15'
    },
    {
      id: 'P002',
      name: '便携式榨汁杯 USB充电迷你果汁机',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400',
      category: '家居生活',
      price: 89,
      costPrice: 35,
      stock: 3200,
      status: 'published',
      hasMarketing: true,
      hasCommunity: false,
      platforms: ['B2C-1', 'B2B-1'],
      addedDate: '2024-01-12'
    },
    {
      id: 'P003',
      name: '户外折叠桌椅套装 便携式野餐桌',
      image: 'https://images.unsplash.com/photo-1523198192437-f88d2cf0f407?w=400',
      category: '户外用品',
      price: 468,
      costPrice: 180,
      stock: 890,
      status: 'pending',
      hasMarketing: false,
      hasCommunity: false,
      platforms: [],
      addedDate: '2024-01-18'
    },
  ];

  // 模拟小程序列表
  const miniPrograms: MiniProgram[] = [
    {
      id: 'B2B-1',
      name: '渠道商管理中心',
      type: 'B2B',
      status: 'active',
      template: 'classic',
      products: 156,
      visits: 12450,
      orders: 890,
      qrCode: 'qr-b2b-1'
    },
    {
      id: 'B2C-1',
      name: '优品生活馆',
      type: 'B2C',
      status: 'active',
      template: 'modern',
      linkedB2B: 'B2B-1',
      products: 89,
      visits: 45620,
      orders: 3420,
      qrCode: 'qr-b2c-1'
    },
    {
      id: 'B2C-2',
      name: '智能数码专营店',
      type: 'B2C',
      status: 'active',
      template: 'tech',
      linkedB2B: 'B2B-1',
      products: 67,
      visits: 28340,
      orders: 1890,
      qrCode: 'qr-b2c-2'
    },
  ];

  // 应用模板
  const applyTemplate = (template: ConfigTemplate) => {
    setCurrentConfig(template.config);
    setShowTemplateLibrary(false);
    alert(`已应用模板: ${template.name}`);
  };

  // 保存为模板
  const saveAsTemplate = (name: string, description: string) => {
    const newTemplate: ConfigTemplate = {
      id: `tpl-custom-${Date.now()}`,
      name,
      description,
      type: 'custom',
      icon: '⭐',
      config: { ...currentConfig, name },
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCustomTemplates([...customTemplates, newTemplate]);
    setShowSaveTemplateModal(false);
    alert(`已保存模板: ${name}`);
  };

  // 删除模板
  const deleteTemplate = (id: string) => {
    if (confirm('确定要删除这个模板吗？')) {
      setCustomTemplates(customTemplates.filter(t => t.id !== id));
      alert('模板已删除');
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: '待配置', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
      configured: { label: '已配置', color: 'bg-blue-100 text-blue-700 border-blue-300' },
      published: { label: '已发布', color: 'bg-green-100 text-green-700 border-green-300' },
      active: { label: '运行中', color: 'bg-green-100 text-green-700 border-green-300' },
      inactive: { label: '已停用', color: 'bg-gray-100 text-gray-700 border-gray-300' },
      draft: { label: '草稿', color: 'bg-orange-100 text-orange-700 border-orange-300' },
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  // 产品列表视图
  const renderProductsTab = () => (
    <div className="space-y-4">
      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Package className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-purple-900">{selectedProducts.length}</span>
          </div>
          <p className="text-sm text-purple-700 font-medium">已选产品</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-900">
              {selectedProducts.filter(p => p.status === 'configured' || p.status === 'published').length}
            </span>
          </div>
          <p className="text-sm text-blue-700 font-medium">已配置</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-green-900">
              {selectedProducts.filter(p => p.status === 'published').length}
            </span>
          </div>
          <p className="text-sm text-green-700 font-medium">已发布</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold text-orange-900">
              {selectedProducts.filter(p => p.status === 'pending').length}
            </span>
          </div>
          <p className="text-sm text-orange-700 font-medium">待配置</p>
        </div>
      </div>

      {/* 操作栏 */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索产品..."
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">筛选</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 产品列表 - 使用与选品中心一致的设计 */}
      <div className="space-y-3">
        {selectedProducts.map((product, idx) => (
          <div key={product.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all">
            <div className="p-4">
              <div className="flex gap-4">
                {/* 左侧：图片区 */}
                <div className="flex flex-col items-center gap-0 w-44">
                  {/* 第一行：序号 + 上品时间 + 货号 */}
                  <div className="flex flex-col w-full mb-0.5 px-0.5 gap-0.5">
                    <div className="flex items-center gap-1 text-[7px] text-gray-500">
                      <span className="text-[10px] text-gray-700 font-bold">{idx + 1}</span>
                      <span className="text-[8px] font-bold">上品时间</span>
                      <span className="text-[8px] font-bold">{product.addedDate}</span>
                    </div>
                    <div className="text-[8px] text-gray-500 font-mono font-bold pl-5 mt-[-5px]">
                      货号 {product.id.padStart(8, '0')}
                    </div>
                  </div>

                  {/* 商品图片 */}
                  <div className="w-44 h-44 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    
                    {/* 左上角：状态标识 */}
                    <div className="absolute top-1.5 left-1.5">
                      <div className={`px-2 py-0.5 rounded text-[10px] font-semibold shadow-md ${
                        product.status === 'published' ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' :
                        product.status === 'configured' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' :
                        'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                      }`}>
                        {product.status === 'published' ? '已发布' : product.status === 'configured' ? '已配置' : '待配置'}
                      </div>
                    </div>

                    {/* 左下角：图片数量 */}
                    <div className="absolute bottom-1.5 left-1.5 bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[10px] font-medium">
                      5张
                    </div>

                    {/* 右下角：功能图标 */}
                    <div className="absolute bottom-1.5 right-1.5 flex gap-1">
                      {product.hasMarketing && (
                        <div className="bg-green-500 text-white p-1 rounded shadow-md" title="已配置营销">
                          <Megaphone className="w-3 h-3" />
                        </div>
                      )}
                      {product.hasCommunity && (
                        <div className="bg-blue-500 text-white p-1 rounded shadow-md" title="已配置社群">
                          <MessageSquare className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 中间左：产品基本信息 */}
                <div className="flex-1 min-w-0">
                  {/* 产品标题 */}
                  <h3 className="text-[16px] font-bold text-gray-900 mb-1">{product.name}</h3>
                  
                  {/* 分类标签 */}
                  <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                    <span className="px-2 py-0.5 bg-white text-teal-700 text-[10px] rounded border border-gray-300">
                      {product.category}
                    </span>
                  </div>

                  {/* 平台标签 */}
                  {product.platforms.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-1">
                      {product.platforms.map((platform) => (
                        <span key={platform} className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded border border-blue-300">
                          {platform}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* 库存信息 */}
                  <div className="grid grid-cols-2 gap-1.5 mb-1 mt-1">
                    <div className="bg-white rounded px-1.5 py-1 border border-green-200">
                      <div className="flex items-center gap-1">
                        <Package className="w-2.5 h-2.5 text-green-600 flex-shrink-0" />
                        <div className="flex items-baseline gap-0.5 flex-1 min-w-0">
                          <span className="text-[10px] text-gray-600">库存</span>
                          <span className="font-bold text-black text-[14px]">{product.stock}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded px-1.5 py-1 border border-gray-200">
                      <div className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 text-gray-600 flex-shrink-0" />
                        <div className="flex items-baseline gap-0.5 flex-1 min-w-0">
                          <span className="text-[10px] text-gray-600">状态</span>
                          <span className="font-bold text-black text-[11px]">
                            {product.status === 'published' ? '运营中' : product.status === 'configured' ? '待发布' : '待配置'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 中间右：价格和数据 */}
                <div className="w-[200px] flex-shrink-0 flex flex-col">
                  {/* 营销完成度 */}
                  <div className="flex items-center gap-1 mb-1">
                    <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-purple-50 rounded-lg">
                      <Sparkles className="w-3 h-3 text-purple-500" />
                      <span className="text-[10px] text-gray-600">营销</span>
                      <span className="text-[16px] font-bold text-purple-600">
                        {product.hasMarketing ? '100' : '0'}%
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-blue-50 rounded-lg">
                      <MessageSquare className="w-3 h-3 text-blue-500" />
                      <span className="text-[10px] text-gray-600">社群</span>
                      <span className="text-[16px] font-bold text-blue-600">
                        {product.hasCommunity ? '100' : '0'}%
                      </span>
                    </div>
                  </div>
                  
                  {/* 价格信息 */}
                  <div className="flex gap-1 text-xs mb-1">
                    <div className="px-1 py-0.5 bg-blue-50 rounded-lg border border-blue-100">
                      <div className="text-[10px] text-gray-500 mb-0.5">成本价</div>
                      <div className="font-bold text-blue-600 text-[16px]">¥{product.costPrice}</div>
                    </div>
                    <div className="px-1 py-0.5 bg-purple-50 rounded-lg border border-purple-100">
                      <div className="text-[10px] text-gray-500 mb-0.5">售价</div>
                      <div className="font-bold text-black text-[16px]">¥{product.price}</div>
                    </div>
                    <div className="px-1 py-0.5 bg-green-50 rounded-lg border border-green-100">
                      <div className="text-[10px] text-gray-500 mb-0.5">利润</div>
                      <div className="font-bold text-green-600 text-[16px]">
                        ¥{(product.price - product.costPrice).toFixed(0)}
                      </div>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex gap-1.5 mt-auto">
                    <button 
                      onClick={() => setSelectedProductId(product.id)}
                      className="flex-1 px-2 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg transition-colors flex items-center justify-center gap-0.5 text-[12px] font-medium hover:shadow-lg"
                    >
                      <Settings className="w-3 h-3" />
                      配置
                    </button>
                    <button 
                      className="flex-1 px-2 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg transition-colors flex items-center justify-center gap-0.5 text-[12px] font-medium hover:shadow-lg"
                    >
                      <Eye className="w-3 h-3" />
                      查看
                    </button>
                    <button 
                      className="px-2 py-1.5 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3 h-3 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // 平台模式配置 - 包含模板库和详细配置
  const renderPlatformTab = () => (
    <div className="space-y-6">
      {/* 操作栏：模板库和保存模板按钮 */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">平台运营配置</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowTemplateLibrary(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
          >
            <BookOpen className="w-4 h-4" />
            模板库
          </button>
          <button
            onClick={() => setShowSaveTemplateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
          >
            <Save className="w-4 h-4" />
            保存为模板
          </button>
        </div>
      </div>

      {/* 详细配置表单 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
        <div className="flex items-center gap-3 mb-6">
          <Settings className="w-8 h-8 text-purple-600" />
          <div>
            <h3 className="font-bold text-gray-900">详细配置</h3>
            <p className="text-sm text-gray-600">设置完整的运营参数</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* 基础配置 */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              基础配置
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">配置名称</label>
                <input
                  type="text"
                  value={currentConfig.name}
                  onChange={(e) => setCurrentConfig({...currentConfig, name: e.target.value})}
                  placeholder="例如：抖音带货配置"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">运营模式</label>
                <select
                  value={currentConfig.operationMode}
                  onChange={(e) => setCurrentConfig({...currentConfig, operationMode: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>B2B2C模式</option>
                  <option>纯B2C模式</option>
                  <option>社交电商模式</option>
                  <option>分销渠道模式</option>
                </select>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">佣金比例</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={currentConfig.commissionRate}
                    onChange={(e) => setCurrentConfig({...currentConfig, commissionRate: Number(e.target.value)})}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <span className="text-gray-600">%</span>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">渠道等级</label>
                <select
                  value={currentConfig.agentLevel}
                  onChange={(e) => setCurrentConfig({...currentConfig, agentLevel: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>二级渠道</option>
                  <option>三级渠道</option>
                  <option>多级渠道商</option>
                </select>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">结算周期</label>
                <select
                  value={currentConfig.settlementCycle}
                  onChange={(e) => setCurrentConfig({...currentConfig, settlementCycle: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>实时结算</option>
                  <option>每日结算</option>
                  <option>每周结算</option>
                  <option>每月结算</option>
                </select>
              </div>
            </div>
          </div>

          {/* 平台与内容 */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-purple-600" />
              平台与内容
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">发布平台（多选）</label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {['抖音', '快手', '小红书', 'B站', '视频号', '淘宝直播'].map((platform) => (
                    <label key={platform} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={currentConfig.platforms.includes(platform)}
                        onChange={(e) => {
                          const newPlatforms = e.target.checked
                            ? [...currentConfig.platforms, platform]
                            : currentConfig.platforms.filter(p => p !== platform);
                          setCurrentConfig({...currentConfig, platforms: newPlatforms});
                        }}
                        className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700">{platform}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">内容风格</label>
                <select
                  value={currentConfig.contentStyle}
                  onChange={(e) => setCurrentConfig({...currentConfig, contentStyle: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>短视频</option>
                  <option>中长视频</option>
                  <option>图文+短视频</option>
                  <option>直播</option>
                  <option>直播+短视频</option>
                </select>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">视频时长</label>
                <select
                  value={currentConfig.videoDuration}
                  onChange={(e) => setCurrentConfig({...currentConfig, videoDuration: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>15-30秒</option>
                  <option>30-60秒</option>
                  <option>60-90秒</option>
                  <option>1-3分钟</option>
                  <option>3-5分钟</option>
                  <option>5-10分钟</option>
                  <option>10分钟以上</option>
                </select>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">文案风格</label>
                <select
                  value={currentConfig.copyStyle}
                  onChange={(e) => setCurrentConfig({...currentConfig, copyStyle: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>简短有力</option>
                  <option>活泼有趣</option>
                  <option>真诚分享</option>
                  <option>专业客观</option>
                  <option>接地气</option>
                  <option>生活化</option>
                  <option>促销导向</option>
                </select>
              </div>
            </div>
          </div>

          {/* 受众与发布 */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-green-600" />
              受众与发布
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">目标受众（多选）</label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {['年轻女性', '都市白领', '学生群体', '宝妈群体', '下沉市场', '全年龄段'].map((audience) => (
                    <label key={audience} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={currentConfig.targetAudience.includes(audience)}
                        onChange={(e) => {
                          const newAudience = e.target.checked
                            ? [...currentConfig.targetAudience, audience]
                            : currentConfig.targetAudience.filter(a => a !== audience);
                          setCurrentConfig({...currentConfig, targetAudience: newAudience});
                        }}
                        className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700">{audience}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">发布频率</label>
                <select
                  value={currentConfig.publishFrequency}
                  onChange={(e) => setCurrentConfig({...currentConfig, publishFrequency: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>每日1次</option>
                  <option>每日2次</option>
                  <option>每日3次</option>
                  <option>每日5次</option>
                  <option>每周2次</option>
                  <option>每周3次</option>
                </select>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">话题标签策略</label>
                <select
                  value={currentConfig.hashtagStrategy}
                  onChange={(e) => setCurrentConfig({...currentConfig, hashtagStrategy: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>热门话题+产品关键词</option>
                  <option>场景标签+效果标签</option>
                  <option>品类标签+测评标签</option>
                  <option>优惠信息+产品功能</option>
                  <option>本地标签+团购优惠</option>
                  <option>品牌+优惠</option>
                  <option>热门+垂类</option>
                </select>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">互动策略</label>
                <select
                  value={currentConfig.interactionStrategy}
                  onChange={(e) => setCurrentConfig({...currentConfig, interactionStrategy: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>快速回复+引导购买</option>
                  <option>详细解答+建立信任</option>
                  <option>专业解答+互动讨论</option>
                  <option>热情互动+限时优惠</option>
                  <option>社群运营+私域转化</option>
                  <option>专业讲解+限时福利</option>
                  <option>积极回复</option>
                </select>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200 col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">转化目标</label>
                <select
                  value={currentConfig.conversionGoal}
                  onChange={(e) => setCurrentConfig({...currentConfig, conversionGoal: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>直接成交</option>
                  <option>种草转化</option>
                  <option>建立信任</option>
                  <option>直播转化</option>
                  <option>社群裂变</option>
                  <option>销量最大化</option>
                  <option>引导购买</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => {
              alert('配置已保存！');
            }}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
          >
            保存配置
          </button>
          <button
            onClick={() => setShowSaveTemplateModal(true)}
            className="px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            保存为模板
          </button>
        </div>
      </div>

      {/* 模板库弹窗 */}
      <AnimatePresence>
        {showTemplateLibrary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowTemplateLibrary(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-6 max-w-5xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <BookOpen className="w-7 h-7 text-purple-600" />
                    配置模板库
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">选择预设模板或使用自定义模板快速配置</p>
                </div>
                <button onClick={() => setShowTemplateLibrary(false)} className="text-gray-400 hover:text-gray-600">
                  <Plus className="w-7 h-7 rotate-45" />
                </button>
              </div>

              {/* 系统模板 */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  系统预设模板
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  {systemTemplates.map((template) => (
                    <motion.div
                      key={template.id}
                      whileHover={{ y: -4 }}
                      className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200 hover:border-purple-400 cursor-pointer transition-all"
                      onClick={() => applyTemplate(template)}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="text-3xl">{template.icon}</div>
                        <div className="flex-1">
                          <h5 className="font-bold text-gray-900 mb-1">{template.name}</h5>
                          <p className="text-xs text-gray-600 line-clamp-2">{template.description}</p>
                        </div>
                      </div>
                      <div className="space-y-1 mb-3">
                        <div className="flex items-center gap-2 text-xs">
                          <Smartphone className="w-3 h-3 text-purple-600" />
                          <span className="text-gray-600">平台:</span>
                          <span className="font-medium text-gray-900">{template.config.platforms.join(', ')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <PlayCircle className="w-3 h-3 text-blue-600" />
                          <span className="text-gray-600">时长:</span>
                          <span className="font-medium text-gray-900">{template.config.videoDuration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Hash className="w-3 h-3 text-green-600" />
                          <span className="text-gray-600">频率:</span>
                          <span className="font-medium text-gray-900">{template.config.publishFrequency}</span>
                        </div>
                      </div>
                      <button className="w-full px-3 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all">
                        应用模板
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 自定义模板 */}
              {customTemplates.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    我的自定义模板
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    {customTemplates.map((template) => (
                      <motion.div
                        key={template.id}
                        whileHover={{ y: -4 }}
                        className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200 hover:border-blue-400 cursor-pointer transition-all relative"
                      >
                        <div onClick={() => applyTemplate(template)}>
                          <div className="flex items-start gap-3 mb-3">
                            <div className="text-3xl">{template.icon}</div>
                            <div className="flex-1">
                              <h5 className="font-bold text-gray-900 mb-1">{template.name}</h5>
                              <p className="text-xs text-gray-600 line-clamp-2">{template.description}</p>
                            </div>
                          </div>
                          <div className="space-y-1 mb-3">
                            <div className="flex items-center gap-2 text-xs">
                              <Smartphone className="w-3 h-3 text-blue-600" />
                              <span className="text-gray-600">平台:</span>
                              <span className="font-medium text-gray-900">{template.config.platforms.join(', ')}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <PlayCircle className="w-3 h-3 text-purple-600" />
                              <span className="text-gray-600">时长:</span>
                              <span className="font-medium text-gray-900">{template.config.videoDuration}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => applyTemplate(template)}
                            className="flex-1 px-3 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                          >
                            应用
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteTemplate(template.id);
                            }}
                            className="px-3 py-2 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 保存模板弹窗 */}
      <AnimatePresence>
        {showSaveTemplateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowSaveTemplateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-6">
                <Save className="w-7 h-7 text-green-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">保存为模板</h3>
                  <p className="text-sm text-gray-600">将当前配置保存为模板，方便下次使用</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">模板名称</label>
                  <input
                    type="text"
                    id="template-name"
                    placeholder="例如：我的抖音带货配置"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">模板描述</label>
                  <textarea
                    id="template-description"
                    rows={3}
                    placeholder="简单描述这个模板的用途和特点"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowSaveTemplateModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      const name = (document.getElementById('template-name') as HTMLInputElement)?.value;
                      const description = (document.getElementById('template-description') as HTMLTextAreaElement)?.value;
                      if (name && description) {
                        saveAsTemplate(name, description);
                      } else {
                        alert('请填写模板名称和描述');
                      }
                    }}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                  >
                    保存
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  // 小程序管理
  const renderMiniProgramTab = () => (
    <div className="space-y-4">
      {/* 统计概览 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Smartphone className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-900">{miniPrograms.length}</span>
          </div>
          <p className="text-sm text-blue-700 font-medium">小程序总数</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-green-900">
              {miniPrograms.reduce((sum, mp) => sum + mp.visits, 0).toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-green-700 font-medium">总访问量</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <ShoppingBag className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-purple-900">
              {miniPrograms.reduce((sum, mp) => sum + mp.orders, 0).toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-purple-700 font-medium">总订单数</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <Package className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold text-orange-900">
              {miniPrograms.reduce((sum, mp) => sum + mp.products, 0)}
            </span>
          </div>
          <p className="text-sm text-orange-700 font-medium">商品总数</p>
        </div>
      </div>

      {/* 新建按钮 */}
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-900">小程序列表</h3>
        <button
          onClick={() => setShowMiniProgramModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          创建小程序
        </button>
      </div>

      {/* 小程序卡片 */}
      <div className="relative space-y-8 p-4">
        {/* 连接线 */}
        <div className="absolute left-[39px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-blue-200 to-purple-200 -z-10" />

        {[
          { type: 'B2B', title: '供应链中台 (B2B)', desc: '商品采买、库存管理与批发分销中心', icon: Layers, color: 'blue' },
          { type: 'B2C', title: '品牌零售端 (B2C)', desc: '面向终端消费者，提供完整的购物体验', icon: ShoppingBag, color: 'purple' }
        ].map((group) => {
          const groupPrograms = miniPrograms.filter(mp => mp.type === group.type);
          if (groupPrograms.length === 0) return null;

          return (
            <div key={group.type} className="relative pl-20">
              {/* 节点图标 */}
              <div className={`absolute left-0 top-0 w-[50px] h-[50px] rounded-2xl flex items-center justify-center shadow-md bg-white border-2 border-${group.color}-100 z-10`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-${group.color}-500`}>
                  <group.icon className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* 阶段标题 */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-gray-900">{group.title}</h3>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                    {groupPrograms.length} 个节点
                  </span>
                </div>
                <p className="text-sm text-gray-500">{group.desc}</p>
              </div>

              {/* 卡片网格 */}
              <div className="grid grid-cols-2 gap-4">
                {groupPrograms.map((mp) => (
                  <motion.div
                    key={mp.id}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className={`bg-white rounded-xl border-l-4 p-5 hover:shadow-lg transition-all relative overflow-hidden group flex flex-col ${
                      mp.type === 'B2B' ? 'border-l-blue-500 border-gray-200' : 'border-l-purple-500 border-gray-200'
                    } border-t border-r border-b cursor-pointer`}
                    onClick={() => setConfigMiniProgramId(mp.id)}
                  >
                    {/* 背景装饰 */}
                    <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-5 ${
                      mp.type === 'B2B' ? 'bg-blue-500' : 'bg-purple-500'
                    } group-hover:scale-150 transition-transform duration-500`} />
                    <div className="absolute -left-6 -bottom-6 w-20 h-20 rounded-full bg-gray-100 opacity-20 group-hover:scale-150 transition-transform duration-500" />

                    <div className="flex items-start justify-between mb-4 relative z-10">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${
                          mp.type === 'B2B' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                        }`}>
                          {mp.type === 'B2B' ? <Users className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                            {mp.name}
                            {mp.type === 'B2C' && (
                               <span className="px-1.5 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px] font-normal">零售</span>
                            )}
                          </h4>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-xs text-gray-400 font-mono">{mp.id}</span>
                            {mp.linkedB2B && (
                              <span className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded flex items-center gap-0.5 border border-blue-100">
                                <Link2 className="w-3 h-3" />
                                源: {mp.linkedB2B}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium border shadow-sm ${getStatusBadge(mp.status).color}`}>
                        {getStatusBadge(mp.status).label}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-4 relative z-10">
                      <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-100 group-hover:border-gray-200 transition-colors">
                        <p className="text-lg font-bold text-gray-900">{mp.products}</p>
                        <p className="text-[10px] text-gray-500 mb-1">商品数</p>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-100 group-hover:border-gray-200 transition-colors">
                        <p className="text-lg font-bold text-gray-900">{mp.visits.toLocaleString()}</p>
                        <p className="text-[10px] text-gray-500 mb-1">访问量</p>
                        <div className="flex items-center justify-center gap-0.5 text-green-600 text-[9px]">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+12%</span>
                        </div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-100 group-hover:border-gray-200 transition-colors">
                        <p className="text-lg font-bold text-gray-900">{mp.orders.toLocaleString()}</p>
                        <p className="text-[10px] text-gray-500 mb-1">订单数</p>
                        <div className="flex items-center justify-center gap-0.5 text-green-600 text-[9px]">
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>+5%</span>
                        </div>
                      </div>
                    </div>

                    {/* AI 智能建议栏 */}
                    <div className="mb-4 p-2 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-100 flex items-start gap-2 relative z-10 cursor-pointer hover:bg-amber-50/80 transition-colors"
                         onClick={(e) => {
                           e.stopPropagation();
                           window.open(`/ai-insight/${mp.id}`, '_blank');
                         }}
                    >
                       <Sparkles className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                       <div className="min-w-0">
                         <p className="text-[10px] font-bold text-amber-700 flex items-center gap-1">
                           AI 运营诊断
                           <ChevronRight className="w-2.5 h-2.5 opacity-50" />
                         </p>
                         <p className="text-[10px] text-amber-600 truncate">建议补充 3 款高转化率商品以提升留存</p>
                       </div>
                    </div>

                    <div className="flex gap-2 relative z-10 mt-auto">
                      <button 
                        onClick={(e) => {
                           e.stopPropagation();
                           setConfigMiniProgramId(mp.id);
                           setShowMiniProgramConfig(true);
                        }}
                        className="w-full px-3 py-2 rounded-lg text-xs font-bold hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 text-white shadow-md relative overflow-hidden group/btn bg-gray-900 border border-gray-800"
                      >
                        {/* 光效动画背景 */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000 ease-in-out skew-x-12" />
                        
                        <div className="relative z-10 flex items-center gap-1.5">
                          <Bot className="w-3.5 h-3.5 text-purple-400" />
                          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">AI 智能配置</span>
                        </div>
                        
                        <div className="absolute top-0 right-0 p-1">
                          <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping" />
                        </div>
                      </button>
                    </div>
                  </motion.div>
                ))}

                {/* 添加新节点卡片 */}
                <motion.button
                  onClick={() => window.open(`/create/${group.type.toLowerCase()}`, '_blank')}
                  whileHover={{ scale: 1.01, borderColor: group.color === 'blue' ? '#3b82f6' : '#a855f7' }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex flex-col items-center justify-center h-full min-h-[280px] border-2 border-dashed rounded-xl p-6 transition-all group ${
                    group.type === 'B2B' ? 'border-blue-200 hover:bg-blue-50/50' : 'border-purple-200 hover:bg-purple-50/50'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-all shadow-sm group-hover:shadow-md ${
                    group.type === 'B2B' ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white' : 'bg-purple-100 text-purple-600 group-hover:bg-purple-500 group-hover:text-white'
                  }`}>
                    <Plus className="w-7 h-7" />
                  </div>
                  <span className={`font-bold text-sm mb-1 ${
                    group.type === 'B2B' ? 'text-blue-900' : 'text-purple-900'
                  }`}>新增{group.title.split('(')[0]}</span>
                  <p className="text-xs text-gray-500 text-center px-4">
                    扩展您的业务网络，连接更多{group.type === 'B2B' ? '供应商' : '销售渠道'}
                  </p>
                </motion.button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 创建小程序弹窗 */}
      <AnimatePresence>
        {showMiniProgramModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowMiniProgramModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">创建新小程序</h3>
                <button onClick={() => setShowMiniProgramModal(false)} className="text-gray-400 hover:text-gray-600">
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">小程序类型</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setMiniProgramType('B2B')}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        miniProgramType === 'B2B'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Users className={`w-8 h-8 mx-auto mb-2 ${miniProgramType === 'B2B' ? 'text-blue-600' : 'text-gray-400'}`} />
                      <p className="font-medium text-gray-900">B2B渠道管理</p>
                      <p className="text-xs text-gray-500 mt-1">面向渠道商和分销商</p>
                    </button>
                    <button
                      onClick={() => setMiniProgramType('B2C')}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        miniProgramType === 'B2C'
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <ShoppingBag className={`w-8 h-8 mx-auto mb-2 ${miniProgramType === 'B2C' ? 'text-purple-600' : 'text-gray-400'}`} />
                      <p className="font-medium text-gray-900">B2C商城</p>
                      <p className="text-xs text-gray-500 mt-1">面向终端消费者</p>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">小程序名称</label>
                  <input
                    type="text"
                    placeholder="请输入小程序名称"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {miniProgramType === 'B2C' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">关联B2B小程序</label>
                    <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option value="">不关联</option>
                      {miniPrograms.filter(mp => mp.type === 'B2B').map(mp => (
                        <option key={mp.id} value={mp.id}>{mp.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">选择模板</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['经典', '现代', '简约'].map((template) => (
                      <div key={template} className="border-2 border-gray-200 rounded-lg p-3 hover:border-purple-500 cursor-pointer transition-all">
                        <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 rounded mb-2" />
                        <p className="text-sm font-medium text-center">{template}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowMiniProgramModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    取消
                  </button>
                  <button className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                    创建
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 小程序配置弹窗 */}
      <AnimatePresence>
        {showMiniProgramConfig && configMiniProgramId && (
          <MiniProgramConfigPanel
            onClose={() => setShowMiniProgramConfig(false)}
            programId={configMiniProgramId}
          />
        )}
      </AnimatePresence>
    </div>
  );

  // 营销素材配置
  const renderMarketingTab = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <div className="flex items-center gap-3 mb-6">
          <Megaphone className="w-8 h-8 text-green-600" />
          <div>
            <h3 className="font-bold text-gray-900">营销素材管理</h3>
            <p className="text-sm text-gray-600">配置产品的营销推广素材</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-6 h-6 text-blue-600" />
              <div>
                <p className="font-semibold text-gray-900">文案库</p>
                <p className="text-xs text-gray-500">156个文案</p>
              </div>
            </div>
            <button className="w-full px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
              管理文案
            </button>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <ImageIcon className="w-6 h-6 text-purple-600" />
              <div>
                <p className="font-semibold text-gray-900">图片库</p>
                <p className="text-xs text-gray-500">342张图片</p>
              </div>
            </div>
            <button className="w-full px-3 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors">
              管理图片
            </button>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <Video className="w-6 h-6 text-red-600" />
              <div>
                <p className="font-semibold text-gray-900">��频库</p>
                <p className="text-xs text-gray-500">89个视频</p>
              </div>
            </div>
            <button className="w-full px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors">
              管理视频
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-3">AI生成营销方案</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <Bot className="w-5 h-5 text-purple-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">AI文案生成</p>
                <p className="text-xs text-gray-600">自动生成产品营销文案</p>
              </div>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                生成
              </button>
            </div>

            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">AI海报设计</p>
                <p className="text-xs text-gray-600">智能设计营销海报</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                设计
              </button>
            </div>

            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <Video className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">AI视频剪辑</p>
                <p className="text-xs text-gray-600">自动生成短视频</p>
              </div>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                生成
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // 社群运营配置
  const renderCommunityTab = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border border-pink-200">
        <div className="flex items-center gap-3 mb-6">
          <MessageSquare className="w-8 h-8 text-pink-600" />
          <div>
            <h3 className="font-bold text-gray-900">社群运营方案</h3>
            <p className="text-sm text-gray-600">配置社群营销和用户运营策略</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              社群管理
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm text-gray-700">VIP客户群</span>
                <span className="text-xs text-gray-500">256人</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm text-gray-700">渠道商交流群</span>
                <span className="text-xs text-gray-500">89人</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm text-gray-700">新品体验群</span>
                <span className="text-xs text-gray-500">342人</span>
              </div>
            </div>
            <button className="w-full mt-3 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              管理社群
            </button>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-600" />
              自动化运营
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                <span className="text-sm text-gray-700">每日推送</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                <span className="text-sm text-gray-700">新品提醒</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                <span className="text-sm text-gray-700">活动通知</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                </label>
              </div>
            </div>
            <button className="w-full mt-3 px-3 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">
              配置规则
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-3">AI社群运营助手</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-900">智能客服</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">AI自动回复常见问题</p>
              <button className="w-full px-3 py-1.5 bg-purple-600 text-white rounded text-xs font-medium hover:bg-purple-700 transition-colors">
                启用
              </button>
            </div>

            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-900">活跃度分析</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">分析用户活跃情况</p>
              <button className="w-full px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors">
                查看
              </button>
            </div>

            <div className="p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-900">精准推送</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">根据用户画像推送</p>
              <button className="w-full px-3 py-1.5 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700 transition-colors">
                配置
              </button>
            </div>

            <div className="p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-900">数据报表</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">社群运营数据分析</p>
              <button className="w-full px-3 py-1.5 bg-orange-600 text-white rounded text-xs font-medium hover:bg-orange-700 transition-colors">
                查看
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* 页面头部 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              AI操盘手
            </h1>
            <p className="text-gray-600 mt-1">从选品到运营，全流程智能管理</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all">
              <Bot className="w-4 h-4" />
              AI助手
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              导出数据
            </button>
          </div>
        </div>

        {/* 导航标签 */}
        <div className="flex items-center gap-2 bg-white rounded-xl p-2 border border-gray-200">
          {[
            { id: 'products', label: '已选产品', icon: Package },
            { id: 'platform', label: '平台配置', icon: Settings },
            { id: 'miniprogram', label: '小程序管理', icon: Smartphone },
            { id: 'marketing', label: '营销素材', icon: Megaphone },
            { id: 'community', label: '社群运营', icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 内容区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'products' && renderProductsTab()}
          {activeTab === 'platform' && renderPlatformTab()}
          {activeTab === 'miniprogram' && renderMiniProgramTab()}
          {activeTab === 'marketing' && renderMarketingTab()}
          {activeTab === 'community' && renderCommunityTab()}
        </motion.div>
      </AnimatePresence>


    </div>
  );
}

function OldMiniProgramConfigPanel({
  show,
  onClose,
  programId,
  miniPrograms,
}: {
  show: boolean;
  onClose: () => void;
  programId: string | null;
  miniPrograms: any[];
}) {
  const mp = miniPrograms.find(m => m.id === programId);
  const [activeTab, setActiveTab] = useState('config');
  const [activePage, setActivePage] = useState('首页');
  
  // 模拟初始化
  if (show && !activeTab) {
      // 这里的逻辑其实由 useState 初始化替代了，因为每次 show 都会重新挂载
  }

  // 每次打开时读取 localStorage
  // 由于 React useState initializer 只运行一次，组件卸载重挂载时会重新运行
  // AnimatePresence 确保了 show=false 时组件被卸载
  const [initialized, setInitialized] = useState(false);
  if (!initialized && show) {
      const savedTab = localStorage.getItem('activeConfigTab');
      if (savedTab) setActiveTab(savedTab);
      setInitialized(true);
  }

  if (!show || !mp) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="bg-white w-full h-full md:w-[95vw] md:h-[90vh] md:rounded-2xl overflow-hidden flex flex-col shadow-2xl ring-1 ring-black/5"
        onClick={e => e.stopPropagation()}
      >
        {/* 顶部栏 */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white z-10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                 mp.type === 'B2B' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
              }`}>
                 {mp.type === 'B2B' ? <Users className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">{mp.name}</h2>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                   <span className="font-mono">{mp.id}</span>
                   <span className="w-1 h-1 rounded-full bg-gray-300" />
                   <span>{activeTab === 'config' ? '智能配置模式' : '策略配置模式'}</span>
                </div>
              </div>
            </div>
            
            <div className="h-8 w-px bg-gray-200" />

            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('config')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  activeTab === 'config' 
                    ? 'bg-white shadow text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Layout className="w-4 h-4" />
                配置
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                  activeTab === 'settings' 
                    ? 'bg-white shadow text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Settings className="w-4 h-4" />
                配置
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors" onClick={onClose}>
               取消
             </button>
             <button className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-gray-800 transition-colors shadow-sm flex items-center gap-2" onClick={onClose}>
               <Save className="w-4 h-4" />
               保存并发布
             </button>
          </div>
        </div>

        {/* 主内容区 */}
        <div className="flex-1 overflow-hidden bg-gray-50">
          {activeTab === 'config' ? (
            <div className="h-full flex">
              {/* 左侧：页面导航与模版 */}
              <div className="w-72 bg-white border-r border-gray-200 flex flex-col h-full z-10">
                <div className="p-4 border-b border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-1">页面导航</h3>
                  <p className="text-xs text-gray-500">选择要配置的页面节点</p>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-1">
                  {['注册/登录', '首页', '商品分类', '商品详情', '购物车', '个人中心', '订单结算', '支付成功'].map((page, index) => (
                    <button 
                      key={page}
                      onClick={() => setActivePage(page)}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between group transition-all relative ${
                        activePage === page 
                          ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-100' 
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono border ${
                           activePage === page ? 'bg-blue-200 border-blue-200 text-blue-700' : 'bg-gray-50 border-gray-200 text-gray-500'
                        }`}>
                          {index + 1}
                        </span>
                        <span className="font-medium text-sm">{page}</span>
                      </div>
                      {activePage === page && (
                        <motion.div layoutId="active-indicator" className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      )}
                    </button>
                  ))}
                </div>
                {/* 底部模版推荐 */}
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                   <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-gray-500 uppercase">当前模版</span>
                      <button className="text-xs text-blue-600 hover:underline">更换</button>
                   </div>
                   <div className="aspect-[2/1] bg-white rounded-lg border border-gray-200 p-2 shadow-sm flex items-center gap-3">
                      <div className="w-1/3 h-full bg-gray-100 rounded" />
                      <div>
                        <p className="text-xs font-bold text-gray-900">极简零售版 v2.0</p>
                        <p className="text-[10px] text-gray-500 mt-1">适用于大多数零售场景</p>
                      </div>
                   </div>
                </div>
              </div>
              
              {/* 中间：配置面板 */}
              <div className="flex-1 bg-white border-r border-gray-200 flex flex-col h-full max-w-md z-10">
                 <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur sticky top-0">
                   <div>
                     <h3 className="font-bold text-gray-900 flex items-center gap-2">
                       {activePage} 配置
                       <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-normal">AI 托管中</span>
                     </h3>
                   </div>
                   <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                     <RefreshCw className="w-4 h-4" />
                   </button>
                 </div>
                 
                 <div className="flex-1 overflow-y-auto p-5">
                    {/* AI 建议区域 */}
                    <div className="mb-6 p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-20 h-20 bg-blue-200 rounded-full blur-2xl opacity-20 -translate-y-1/2 translate-x-1/2" />
                       <div className="flex items-start gap-3 relative z-10">
                          <div className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center text-blue-600 flex-shrink-0">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-bold text-indigo-900 text-sm mb-1">AI 装修建议</h4>
                            <p className="text-xs text-indigo-800 leading-relaxed opacity-80">
                               根据您的商品属性，建议在{activePage}增加“限时秒杀”模块，预计可提升 15% 的转化率。
                            </p>
                            <button className="mt-3 px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg shadow-sm hover:bg-indigo-700 transition-all flex items-center gap-1.5 w-full justify-center">
                              <Bot className="w-3.5 h-3.5" />
                              一键采纳并应用
                            </button>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <div className="space-y-3">
                         <label className="text-sm font-medium text-gray-700">页面风格</label>
                         <div className="grid grid-cols-3 gap-2">
                            {['简约白', '暗夜黑', '活力橙'].map(theme => (
                              <button key={theme} className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-medium hover:border-blue-500 hover:bg-blue-50 text-gray-600 hover:text-blue-700 transition-all">
                                {theme}
                              </button>
                            ))}
                         </div>
                       </div>

                       <div className="space-y-3">
                         <label className="text-sm font-medium text-gray-700 flex items-center justify-between">
                            组件布局
                            <span className="text-xs text-blue-600 cursor-pointer">重置</span>
                         </label>
                         <div className="space-y-2">
                            {['搜索栏', '轮播图', '金刚区', '优惠券', '商品瀑布流'].map((item) => (
                              <div key={item} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-move hover:border-blue-300 transition-colors group">
                                 <Grid className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                                 <span className="text-sm text-gray-700 font-medium">{item}</span>
                                 <div className="ml-auto flex items-center gap-2">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                      <input type="checkbox" className="sr-only peer" defaultChecked />
                                      <div className="w-7 h-4 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-blue-600"></div>
                                    </label>
                                 </div>
                              </div>
                            ))}
                            <button className="w-full py-2 border-2 border-dashed border-gray-200 rounded-lg text-xs font-medium text-gray-500 hover:border-blue-300 hover:text-blue-600 transition-colors flex items-center justify-center gap-1">
                               <Plus className="w-3.5 h-3.5" />
                               添加组件
                            </button>
                         </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* 右侧：实时预览 */}
              <div className="flex-1 bg-gray-100 flex items-center justify-center p-8 overflow-hidden relative">
                 <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
                 
                 <div className="relative">
                    {/* 手机外壳 */}
                    <div className="w-[375px] h-[750px] bg-white rounded-[50px] shadow-2xl border-[8px] border-gray-900 relative overflow-hidden">
                       {/* 灵动岛 */}
                       <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[35px] w-[120px] bg-black rounded-b-[20px] z-20 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-black/50 blur-xl absolute -top-4" />
                       </div>
                       
                       {/* 状态栏 */}
                       <div className="h-12 w-full bg-white flex items-end justify-between px-6 pb-2 text-black z-10 relative">
                          <span className="text-[15px] font-semibold">9:41</span>
                          <div className="flex items-center gap-1.5">
                             <div className="w-4 h-4 rounded-full border border-gray-300" />
                             <div className="w-4 h-4 rounded-full border border-gray-300" />
                             <div className="w-6 h-3 rounded border border-gray-300 relative">
                                <div className="absolute inset-0.5 bg-black rounded-sm w-[70%]" />
                             </div>
                          </div>
                       </div>

                       {/* 预览内容区 */}
                       <div className="h-full overflow-y-auto pb-20 no-scrollbar bg-gray-50">
                          {/* 模拟 Header */}
                          <div className="sticky top-0 bg-white z-10 px-4 py-3 shadow-sm flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                               <ChevronDown className="w-4 h-4 rotate-90 text-gray-600" />
                             </div>
                             <div className="flex-1 h-8 bg-gray-100 rounded-full px-3 flex items-center gap-2 text-gray-400 text-sm">
                                <Search className="w-3.5 h-3.5" />
                                搜索商品
                             </div>
                          </div>

                          {/* 模拟 Banner */}
                          <div className="m-4 h-40 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl shadow-lg relative overflow-hidden group cursor-pointer">
                             <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                             <div className="absolute bottom-4 left-4 text-white">
                                <p className="font-bold text-lg">夏季新品发布</p>
                                <p className="text-xs opacity-90">全场 8 折起</p>
                             </div>
                          </div>

                          {/* 模拟 金刚区 */}
                          <div className="grid grid-cols-5 gap-3 px-4 mb-6">
                             {[1,2,3,4,5,6,7,8,9,10].map(i => (
                               <div key={i} className="flex flex-col items-center gap-1">
                                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
                                  <div className="w-8 h-2 bg-gray-100 rounded" />
                               </div>
                             ))}
                          </div>

                          {/* 模拟 商品瀑布流 */}
                          <div className="px-4 grid grid-cols-2 gap-3">
                             {[1,2,3,4].map(i => (
                               <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm">
                                  <div className="aspect-square bg-gray-100 animate-pulse" />
                                  <div className="p-2 space-y-2">
                                     <div className="w-2/3 h-3 bg-gray-100 rounded" />
                                     <div className="w-1/3 h-3 bg-gray-100 rounded" />
                                     <div className="flex items-center justify-between mt-2">
                                        <div className="w-10 h-4 bg-red-50 rounded text-red-500 text-xs flex items-center justify-center font-bold">¥99</div>
                                        <div className="w-6 h-6 rounded-full bg-gray-100" />
                                     </div>
                                  </div>
                               </div>
                             ))}
                          </div>
                       </div>
                       
                       {/* 底部 TabBar */}
                       <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex items-center justify-around pb-4 px-2">
                          {['首页', '分类', '购物车', '我的'].map((tab, i) => (
                            <div key={tab} className={`flex flex-col items-center gap-1 ${i === 0 ? 'text-blue-600' : 'text-gray-400'}`}>
                               <div className="w-6 h-6 rounded bg-current opacity-20" />
                               <span className="text-[10px] font-medium">{tab}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          ) : (
            <div className="p-8 h-full overflow-y-auto">
               <div className="max-w-4xl mx-auto space-y-8">
                 <div className="flex items-center justify-between">
                   <h3 className="text-xl font-bold text-gray-900">小程序配置策略</h3>
                   <span className="text-sm text-gray-500">上次更新：2023-12-30 14:30</span>
                 </div>
                 
                 {/* 复用之前的配置项布局，这里做简化展示 */}
                 <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                       <Settings className="w-5 h-5 text-gray-500" />
                       基础信息
                    </h4>
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">小程序名称</label>
                          <input type="text" defaultValue={mp.name} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">AppID</label>
                          <input type="text" placeholder="wx..." className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                       </div>
                    </div>
                 </div>

                 <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                       <DollarSign className="w-5 h-5 text-green-600" />
                       支付与结算
                    </h4>
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">商户号</label>
                          <input type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-700">支付密钥</label>
                          <input type="password" placeholder="••••••" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" />
                       </div>
                    </div>
                 </div>
               </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
