import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  X,
  Package,
  Layers,
  ShoppingBag,
  FileText,
  DollarSign,
  Bot,
  User,
  History,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Building2,
  Tag,
  Image as ImageIcon,
  BarChart3,
  Receipt,
  CreditCard,
  Wallet,
  Send,
  CheckCheck,
  Copy,
  Truck,
  RotateCcw,
  Users,
  QrCode,
  Star,
  Sparkles,
  Upload,
  LayoutGrid,
  List,
  Share2,
  Target,
  Zap,
  Database,
  Globe,
  BookOpen,
  Pill,
  Store,
  Warehouse,
  Award,
  Settings,
  Flame,
  ArrowUpRight,
  Minus,
  Plus,
  Check,
} from 'lucide-react';
import { SupplierAuditWorkflow } from './SupplierAuditWorkflow';
import { ProductCardForSelection, SupplierInfo as CardSupplierInfo } from './ProductCardForSelection';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { SupplierOrderList } from './SupplierOrderList';

interface Product {
  id: string;
  name: string;
  sku: string;
  supplierSku: string;
  image: string;
  category: string;
  price: number;
  stock: number;
  inSupplyLibrary: boolean;
  onSale: boolean;
  salesCount: number;
  addedDate: string;
}

interface Order {
  id: string;
  orderNo: string;
  productName: string;
  quantity: number;
  totalAmount: number;
  status: '待确认' | '已确认' | '已发货' | '已完成' | '已取消';
  createDate: string;
  updateDate: string;
  customerName: string;
}

interface Statement {
  id: string;
  statementNo: string;
  period: string;
  totalOrders: number;
  totalAmount: number;
  paidAmount: number;
  unpaidAmount: number;
  status: '未结算' | '部分结算' | '已结算';
  createDate: string;
  dueDate: string;
}

interface BotReconciliation {
  id: string;
  pushDate: string;
  statementNo: string;
  totalAmount: number;
  orderCount: number;
  status: '已推送' | '已确认' | '有异议' | '已处理';
  botName: string;
  pushedTo: string;
  confirmedDate?: string;
  notes?: string;
}

interface SupplierProductsDetailProps {
  supplier: any;
  onClose: () => void;
  initialTab?: 'products' | 'supply' | 'sale' | 'orders' | 'statements' | 'bot-reconciliation' | 'details' | 'logs';
}

export const SupplierProductsDetail = ({ supplier, onClose, initialTab = 'products' }: SupplierProductsDetailProps) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [searchTerm, setSearchTerm] = useState('');

  // --- 选品中心复用状态 ---
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [filterMode, setFilterMode] = useState<"all" | "cross-border" | "cps" | "knowledge" | "medicine" | "normal" | "local-life" | "business-service">("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterSupplyMethods, setFilterSupplyMethods] = useState<string[]>([]);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [filterSource, setFilterSource] = useState<"all" | "platform" | "supplier" | "self">("all");
  const [isFilterExpanded, setIsFilterExpanded] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'sales-desc' | 'ai-score-desc' | 'profit-desc' | 'conversion-desc'>('default');
  const [quickFilter, setQuickFilter] = useState<'all' | 'high-profit-low-competition' | 'high-conversion' | 'trending' | 'beginner-friendly'>('all');
  const [expandedProductIds, setExpandedProductIds] = useState<string[]>([]);
  const [shelvedProducts, setShelvedProducts] = useState<string[]>([]);

  const supplyMethods = [
    "一件代发", "云仓批发", "实体批发", "独家授权", "OEM", "在线服务",
    "自营平台CPS", "微信小店CPS", "抖店CPS", "淘宝CPS", "京东CPS", "拼多多CPS", "快手CPS", "小红书CPS"
  ];
  const allTags = ["门槛", "利润品", "引流品", "复购品", "每日团购", "每日秒杀", "赠品"];
  
  const toggleSupplyMethod = (method: string) => {
    setFilterSupplyMethods(prev => prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]);
  };

  const toggleTag = (tag: string) => {
    setFilterTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };

  const toggleProductExpand = (productId: string) => {
    setExpandedProductIds(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };
  
  const applyQuickFilter = (product: any) => {
    if (quickFilter === 'all') return true;
    switch (quickFilter) {
      case 'high-profit-low-competition': return (product.profitMargin || 0) > 50; 
      case 'high-conversion': return (product.conversionRate || 0) > 35;
      case 'trending': return product.marketTrend === 'up';
      case 'beginner-friendly': return (product.aiScore || 0) >= 90;
      default: return true;
    }
  };
  const [expandedStatement, setExpandedStatement] = useState<string | null>(null);

  // 模拟商品数据
  const generateProducts = (count: number): Product[] => {
    return Array.from({ length: count }, (_, i) => ({
      id: `prod-${i + 1}`,
      name: `商品${i + 1} - ${['连衣裙', '衬衫', '裤子', 'T恤', '外套'][i % 5]}`,
      sku: `SKU${String(i + 1).padStart(5, '0')}`,
      supplierSku: `SUP${String(i + 1).padStart(6, '0')}`,
      image: `https://images.unsplash.com/photo-${1500000000000 + i}?w=200&h=200&fit=crop`,
      category: ['女装', '男装', '童装', '配饰'][i % 4],
      price: Math.floor(Math.random() * 500) + 50,
      stock: Math.floor(Math.random() * 1000) + 10,
      inSupplyLibrary: Math.random() > 0.3,
      onSale: Math.random() > 0.5,
      salesCount: Math.floor(Math.random() * 500),
      addedDate: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`
    }));
  };

  // 模拟订单数据
  const generateOrders = (count: number): Order[] => {
    const statuses: Order['status'][] = ['待确认', '已确认', '已发货', '已完成', '已取消'];
    return Array.from({ length: count }, (_, i) => ({
      id: `order-${i + 1}`,
      orderNo: `ORD${Date.now()}${String(i).padStart(4, '0')}`,
      productName: `商品${i % 20 + 1}`,
      quantity: Math.floor(Math.random() * 10) + 1,
      totalAmount: Math.floor(Math.random() * 5000) + 100,
      status: statuses[i % statuses.length],
      createDate: `2024-12-${String(Math.floor(Math.random() * 25) + 1).padStart(2, '0')}`,
      updateDate: `2024-12-${String(Math.floor(Math.random() * 25) + 1).padStart(2, '0')}`,
      customerName: `客户${i + 1}`
    }));
  };

  // 模拟对账单数据
  const generateStatements = (count: number): Statement[] => {
    const statuses: Statement['status'][] = ['未结算', '部分结算', '已结算'];
    return Array.from({ length: count }, (_, i) => ({
      id: `stmt-${i + 1}`,
      statementNo: `STMT${String(i + 1).padStart(6, '0')}`,
      period: `2024年${12 - i}月`,
      totalOrders: Math.floor(Math.random() * 100) + 20,
      totalAmount: Math.floor(Math.random() * 100000) + 10000,
      paidAmount: Math.floor(Math.random() * 50000),
      unpaidAmount: 0,
      status: statuses[i % statuses.length],
      createDate: `2024-${String(12 - i).padStart(2, '0')}-28`,
      dueDate: `2024-${String(13 - i).padStart(2, '0')}-10`
    })).map(s => ({ ...s, unpaidAmount: s.totalAmount - s.paidAmount }));
  };

  // 模拟机器人对账推送记录
  const generateBotReconciliations = (count: number): BotReconciliation[] => {
    const statuses: BotReconciliation['status'][] = ['已推送', '已确认', '有异议', '已处理'];
    return Array.from({ length: count }, (_, i) => ({
      id: `bot-${i + 1}`,
      pushDate: `2024-12-${String(25 - i).padStart(2, '0')} ${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      statementNo: `STMT${String(i + 1).padStart(6, '0')}`,
      totalAmount: Math.floor(Math.random() * 50000) + 5000,
      orderCount: Math.floor(Math.random() * 50) + 10,
      status: statuses[i % statuses.length],
      botName: ['对账助手A', '对账助手B', '对账助手C'][i % 3],
      pushedTo: supplier.wechatName || '供应商微信',
      confirmedDate: i % 3 === 0 ? `2024-12-${String(25 - i + 1).padStart(2, '0')} 10:30` : undefined,
      notes: i % 4 === 0 ? '供应商对第3笔订单金额有异议' : undefined
    }));
  };

  const totalProducts = Math.floor(Math.random() * 150) + 50;
  const allProducts = generateProducts(totalProducts);
  const supplyProducts = allProducts.filter(p => p.inSupplyLibrary);
  const saleProducts = allProducts.filter(p => p.onSale);
  const orders = generateOrders(80);
  const statements = generateStatements(6);
  const botReconciliations = generateBotReconciliations(12);

  // 统计数据
  const stats = {
    totalProducts: allProducts.length,
    supplyProducts: supplyProducts.length,
    saleProducts: saleProducts.length,
    totalOrders: orders.length,
    completedOrders: orders.filter(o => o.status === '已完成').length,
    totalRevenue: orders.filter(o => o.status === '已完成').reduce((sum, o) => sum + o.totalAmount, 0),
    unpaidAmount: statements.reduce((sum, s) => sum + s.unpaidAmount, 0)
  };

  const tabs = [
    { id: 'products', label: '全部商品', icon: Package, count: stats.totalProducts },
    { id: 'supply', label: '已进供品库', icon: Layers, count: stats.supplyProducts },
    { id: 'sale', label: '销售中', icon: ShoppingBag, count: stats.saleProducts },
    { id: 'orders', label: '订单管理', icon: FileText, count: stats.totalOrders },
    { id: 'statements', label: '对账单', icon: Receipt, count: statements.length },
    { id: 'bot-reconciliation', label: '机器人对账', icon: Bot, count: botReconciliations.length },
    { id: 'details', label: '供应商详情', icon: User },
    { id: 'logs', label: '操作记录', icon: History }
  ];

  const renderProductList = (products: Product[]) => {
    // 过滤逻辑
    const filteredProducts = products.filter((product) => {
      // 搜索筛选
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesSku = product.sku.toLowerCase().includes(query);
        if (!matchesName && !matchesSku) return false;
      }

      // 模式筛选 (Mock)
      if (filterMode !== "all" && filterMode !== "normal") return false; // Default everything to normal for now

      // 分类筛选
      if (filterCategory !== "all" && product.category !== filterCategory) return false;
      
      return true;
    });

    // 排序逻辑 (Mock)
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'sales-desc') return b.salesCount - a.salesCount;
        return 0;
    });

    return (
    <div className="flex flex-col h-full">
      {/* 快捷筛选区 - 置顶显示 */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 py-3 shadow-sm transition-all duration-300 -mx-6 -mt-6 mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gray-100 rounded-lg">
              <Filter className="w-3.5 h-3.5 text-gray-600" />
            </div>
            <span className="text-xs font-bold text-gray-700 tracking-tight">货源渠道</span>
          </div>

          <div className="h-4 w-px bg-gray-200"></div>

          <div className="flex gap-2 flex-1">
            {[
              { id: 'all', label: '全部货源', icon: Layers },
              { id: 'platform', label: '供应链平台', icon: Globe },
              { id: 'supplier', label: '供应商供货', icon: Building2 },
              { id: 'self', label: '自营上架', icon: Store },
            ].map((source) => {
              const Icon = source.icon;
              const isActive = filterSource === source.id;
              
              return (
                <motion.button
                  key={source.id}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFilterSource(source.id as any)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                    isActive
                      ? 'bg-gray-900 text-white border-gray-900 shadow-md shadow-gray-200'
                      : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  {source.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 搜索和筛选栏 */}
      <div className="bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 rounded-xl border border-purple-100/50 overflow-hidden mb-4">
        {/* 筛选面板标题栏 */}
        <motion.div
          onClick={() => setIsFilterExpanded(!isFilterExpanded)}
          className="flex items-center justify-between p-4 cursor-pointer hover:bg-purple-50/50 transition-colors border-b border-purple-100/50"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg shadow-md">
              <Filter className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">高级筛选</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {isFilterExpanded ? '点击收起筛选面板' : '点击展开更多筛选选项'}
              </p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isFilterExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-6 h-6 text-gray-600" />
          </motion.div>
        </motion.div>

        {/* 筛选内容区 */}
        <AnimatePresence>
          {isFilterExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-4 space-y-3 px-[16px] py-[10px]">
                {/* 产品类型筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-medium text-gray-600 min-w-[56px]">产品类型</span>
                        <div className="flex flex-wrap gap-1.5">
                            <motion.button onClick={() => setFilterMode('all')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'all' ? 'bg-gray-600 text-white shadow-sm' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'}`}>全部</motion.button>
                            <motion.button onClick={() => setFilterMode('cross-border')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'cross-border' ? 'bg-blue-500 text-white shadow-sm shadow-blue-200' : 'bg-gray-50 text-gray-700 hover:bg-blue-50 border border-gray-200'}`}>🌏 跨境电商</motion.button>
                            <motion.button onClick={() => setFilterMode('cps')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'cps' ? 'bg-purple-500 text-white shadow-sm shadow-purple-200' : 'bg-gray-50 text-gray-700 hover:bg-purple-50 border border-gray-200'}`}>💰 CPS分销</motion.button>
                            <motion.button onClick={() => setFilterMode('knowledge')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'knowledge' ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-200' : 'bg-gray-50 text-gray-700 hover:bg-indigo-50 border border-gray-200'}`}>📚 知识付费</motion.button>
                            <motion.button onClick={() => setFilterMode('medicine')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'medicine' ? 'bg-green-500 text-white shadow-sm shadow-green-200' : 'bg-gray-50 text-gray-700 hover:bg-green-50 border border-gray-200'}`}>💊 药品保健</motion.button>
                            <motion.button onClick={() => setFilterMode('normal')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'normal' ? 'bg-gray-600 text-white shadow-sm' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'}`}>📦 普通商品</motion.button>
                            <motion.button onClick={() => setFilterMode('local-life')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'local-life' ? 'bg-orange-500 text-white shadow-sm shadow-orange-200' : 'bg-gray-50 text-gray-700 hover:bg-orange-50 border border-gray-200'}`}>🏪 本地生活</motion.button>
                            <motion.button onClick={() => setFilterMode('business-service')} className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${filterMode === 'business-service' ? 'bg-teal-500 text-white shadow-sm shadow-teal-200' : 'bg-gray-50 text-gray-700 hover:bg-teal-50 border border-gray-200'}`}>🏢 企业服务</motion.button>
                        </div>
                    </div>
                </div>

                {/* 分类筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-medium text-gray-600 min-w-[56px]">商品分类</span>
                        <div className="flex flex-wrap gap-1.5">
                            {["全部", "美妆个护", "保健品", "在线课程", "药品", "本地生活", "日用品", "服饰", "家居", "电子产品", "箱包", "企业服务"].map((cat) => (
                                <motion.button
                                    key={cat}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setFilterCategory(cat === "全部" ? "all" : cat)}
                                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                                        (filterCategory === "all" && cat === "全部") || filterCategory === cat
                                            ? "bg-gray-800 text-white shadow-sm"
                                            : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                                    }`}
                                >
                                    {cat}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 进货形式筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-2 min-w-[56px]">
                            <span className="text-xs font-medium text-gray-600">进货形式</span>
                            {filterSupplyMethods.length > 0 && (
                                <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[10px] rounded-full font-medium">
                                    {filterSupplyMethods.length}
                                </span>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-1.5 flex-1">
                            {supplyMethods.map((method) => (
                                <motion.button
                                    key={method}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => toggleSupplyMethod(method)}
                                    className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
                                        filterSupplyMethods.includes(method)
                                            ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-200'
                                            : 'bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-600 border border-gray-200'
                                    }`}
                                >
                                    {method}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 标签筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-2 min-w-[56px]">
                            <span className="text-xs font-medium text-gray-600">商品标签</span>
                            {filterTags.length > 0 && (
                                <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[10px] rounded-full font-medium">
                                    {filterTags.length}
                                </span>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {allTags.map((tag) => (
                                <motion.button
                                    key={tag}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => toggleTag(tag)}
                                    className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all flex items-center gap-1 ${
                                        filterTags.includes(tag)
                                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm shadow-purple-200'
                                            : 'bg-gray-50 text-gray-600 hover:bg-purple-50 hover:text-purple-600 border border-gray-200'
                                    }`}
                                >
                                    <Tag className="w-3 h-3" />
                                    {tag}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* AI搜索框与快捷筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50 flex flex-col md:flex-row gap-3 items-center">
                    <div className="relative group flex-1 w-full">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors z-10" />
                        <input
                            type="text"
                            placeholder="✨ AI智能搜索产品、供应商、品类..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all text-sm placeholder-gray-400 shadow-sm"
                        />
                    </div>
                    
                    {/* 快捷筛选指标 */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto no-scrollbar shrink-0">
                        {[
                            { id: 'high-profit-low-competition', label: '🔥 高利蓝海', color: 'text-orange-600 bg-orange-50 border-orange-200' },
                            { id: 'high-conversion', label: '🚀 高转化率', color: 'text-blue-600 bg-blue-50 border-blue-200' },
                            { id: 'trending', label: '📈 趋势上升', color: 'text-green-600 bg-green-50 border-green-200' },
                            { id: 'beginner-friendly', label: '✨ 新手友好', color: 'text-purple-600 bg-purple-50 border-purple-200' },
                        ].map((item) => (
                            <motion.button
                                key={item.id}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setQuickFilter(quickFilter === item.id ? 'all' : item.id as any)}
                                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap border ${
                                    quickFilter === item.id
                                        ? `${item.color} ring-2 ring-offset-1 ring-opacity-50`
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                }`}
                            >
                                {item.label}
                            </motion.button>
                        ))}
                    </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 商品列表 */}
      <div className="flex flex-col gap-4 pb-20">
         {sortedProducts.map((product, index) => (
             <ProductCardForSelection 
                 key={product.id}
                 product={{
                     id: product.id,
                     barcode: product.sku,
                     name: product.name,
                     category: product.category,
                     price: product.price,
                     cost: Math.floor(product.price * 0.6),
                     supplier: supplier.name,
                     images: 5,
                     addedDate: product.addedDate,
                     aiScore: 85 + (index % 10),
                     completeness: 90,
                     productMode: 'normal' as any,
                     supplyMethods: ['云仓批发'],
                     tags: product.inSupplyLibrary ? ['供品库'] : (product.onSale ? ['销售中'] : []),
                     image: product.image,
                     totalSales: product.salesCount,
                     monthlySales: Math.floor(product.salesCount / 12),
                     shareCount: Math.floor(product.salesCount / 5),
                     conversionRate: 20 + (index % 20),
                     stockAvailable: product.stock,
                     preorderStock: 0,
                     shippingSpeed: '24h',
                     preorderDelivery: '3天',
                     source: 'supplier'
                 }}
                 index={index}
                 isSelected={selectedProducts.includes(product.id)}
                 isExpanded={expandedProductIds.includes(product.id)}
                 onToggleSelect={() => toggleProductSelection(product.id)}
                 onToggleExpand={() => toggleProductExpand(product.id)}
                 onSelectProduct={() => toggleProductSelection(product.id)}
                 onViewDetails={() => toast.info('查看详情: ' + product.name)}
             />
         ))}
      </div>

      {sortedProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无商品数据</p>
        </div>
      )}
    </div>
  );
  };

  const renderOrders = () => (
    <div className="space-y-3">
      {/* 订单统计卡片 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-blue-600 mb-1">总订单</div>
              <div className="text-2xl font-bold text-blue-900">{stats.totalOrders}</div>
            </div>
            <FileText className="w-8 h-8 text-blue-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-green-600 mb-1">已完成</div>
              <div className="text-2xl font-bold text-green-900">{stats.completedOrders}</div>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-purple-600 mb-1">总营收</div>
              <div className="text-2xl font-bold text-purple-900">¥{stats.totalRevenue.toLocaleString()}</div>
            </div>
            <DollarSign className="w-8 h-8 text-purple-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-orange-600 mb-1">待结算</div>
              <div className="text-2xl font-bold text-orange-900">¥{stats.unpaidAmount.toLocaleString()}</div>
            </div>
            <AlertCircle className="w-8 h-8 text-orange-600 opacity-50" />
          </div>
        </div>
      </div>

      {/* 订单列表 */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">订单号</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">商品名称</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">数量</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700">金额</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">状态</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">客户</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">创建时间</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.slice(0, 20).map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-blue-600 font-semibold">{order.orderNo}</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(order.orderNo);
                          toast.success('订单号已复制');
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">{order.productName}</td>
                  <td className="px-4 py-3 text-center text-sm font-semibold">{order.quantity}</td>
                  <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">¥{order.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === '已完成' ? 'bg-green-100 text-green-700' :
                      order.status === '已发货' ? 'bg-blue-100 text-blue-700' :
                      order.status === '已确认' ? 'bg-purple-100 text-purple-700' :
                      order.status === '待确认' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.customerName}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{order.createDate}</td>
                  <td className="px-4 py-3 text-center">
                    <button className="text-blue-600 hover:text-blue-700 text-xs font-medium">
                      查看详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderStatements = () => (
    <div className="space-y-4">
      {/* 对账统计 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-blue-600 mb-1">总账单</div>
              <div className="text-2xl font-bold text-blue-900">{statements.length}</div>
            </div>
            <Receipt className="w-8 h-8 text-blue-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-green-600 mb-1">已结算</div>
              <div className="text-2xl font-bold text-green-900">
                {statements.filter(s => s.status === '已结算').length}
              </div>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-orange-600 mb-1">待结算金额</div>
              <div className="text-xl font-bold text-orange-900">¥{stats.unpaidAmount.toLocaleString()}</div>
            </div>
            <Wallet className="w-8 h-8 text-orange-600 opacity-50" />
          </div>
        </div>
      </div>

      {/* 对账单列表 */}
      <div className="space-y-3">
        {statements.map(statement => (
          <div key={statement.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            {/* 对账单头部 */}
            <div
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setExpandedStatement(expandedStatement === statement.id ? null : statement.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-gray-900">{statement.period}</h3>
                    <span className="font-mono text-sm text-gray-500">{statement.statementNo}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      statement.status === '已结算' ? 'bg-green-100 text-green-700' :
                      statement.status === '部分结算' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {statement.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">订单数: </span>
                      <span className="font-semibold">{statement.totalOrders}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">总金额: </span>
                      <span className="font-bold text-gray-900">¥{statement.totalAmount.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">已付: </span>
                      <span className="font-semibold text-green-600">¥{statement.paidAmount.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">未付: </span>
                      <span className="font-semibold text-orange-600">¥{statement.unpaidAmount.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>创建: {statement.createDate}</span>
                    <span>到期: {statement.dueDate}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm">
                    <Download className="w-4 h-4 inline mr-1" />
                    导出
                  </button>
                  {expandedStatement === statement.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>
            </div>

            {/* 展开的详细信息 */}
            <AnimatePresence>
              {expandedStatement === statement.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-200 bg-gray-50"
                >
                  <div className="p-4">
                    <h4 className="font-semibold text-sm text-gray-700 mb-3">包含订单明细</h4>
                    <div className="bg-white rounded border border-gray-200 overflow-hidden">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">订单号</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">商品</th>
                            <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600">数量</th>
                            <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">金额</th>
                            <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600">状态</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {orders.slice(0, 5).map(order => (
                            <tr key={order.id}>
                              <td className="px-3 py-2 font-mono text-xs text-blue-600">{order.orderNo}</td>
                              <td className="px-3 py-2 text-xs">{order.productName}</td>
                              <td className="px-3 py-2 text-center text-xs">{order.quantity}</td>
                              <td className="px-3 py-2 text-right text-xs font-semibold">¥{order.totalAmount.toLocaleString()}</td>
                              <td className="px-3 py-2 text-center">
                                <span className="text-xs text-green-600">{order.status}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBotReconciliation = () => (
    <div className="space-y-4">
      {/* 机器人对账统计 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-purple-600 mb-1">推送次数</div>
              <div className="text-2xl font-bold text-purple-900">{botReconciliations.length}</div>
            </div>
            <Send className="w-8 h-8 text-purple-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-green-600 mb-1">已确认</div>
              <div className="text-2xl font-bold text-green-900">
                {botReconciliations.filter(b => b.status === '已确认').length}
              </div>
            </div>
            <CheckCheck className="w-8 h-8 text-green-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-orange-600 mb-1">有异议</div>
              <div className="text-2xl font-bold text-orange-900">
                {botReconciliations.filter(b => b.status === '有异议').length}
              </div>
            </div>
            <AlertCircle className="w-8 h-8 text-orange-600 opacity-50" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-blue-600 mb-1">机器人</div>
              <div className="text-xl font-bold text-blue-900">3个</div>
            </div>
            <Bot className="w-8 h-8 text-blue-600 opacity-50" />
          </div>
        </div>
      </div>

      {/* 机器人对账记录列表 */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">推送时间</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">账单号</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">订单数</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700">金额</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">机器人</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">推送至</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">状态</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">确认时间</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {botReconciliations.map(record => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      {record.pushDate}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-blue-600 font-semibold">{record.statementNo}</span>
                  </td>
                  <td className="px-4 py-3 text-center text-sm font-semibold">{record.orderCount}</td>
                  <td className="px-4 py-3 text-right text-sm font-bold text-gray-900">¥{record.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Bot className="w-3 h-3 text-purple-600" />
                      <span className="text-xs text-purple-600 font-medium">{record.botName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-gray-600">{record.pushedTo}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      record.status === '已确认' ? 'bg-green-100 text-green-700' :
                      record.status === '已处理' ? 'bg-blue-100 text-blue-700' :
                      record.status === '有异议' ? 'bg-orange-100 text-orange-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {record.status === '已确认' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {record.status === '有异议' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {record.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">
                    {record.confirmedDate || '-'}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">
                    {record.notes ? (
                      <span className="text-orange-600">{record.notes}</span>
                    ) : (
                      '-'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSupplierDetails = () => (
    <div className="grid grid-cols-2 gap-6">
      {/* 基本信息 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-blue-600" />
          基本信息
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-sm text-gray-500 w-24 flex-shrink-0">公司名称:</span>
            <span className="text-sm text-gray-900 font-semibold">{supplier.companyName}</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-sm text-gray-500 w-24 flex-shrink-0">供应商编号:</span>
            <span className="text-sm text-blue-600 font-mono font-semibold">{supplier.name}</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-sm text-gray-500 w-24 flex-shrink-0">简称:</span>
            <span className="text-sm text-gray-900">{supplier.shortName}</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-sm text-gray-500 w-24 flex-shrink-0">分类:</span>
            <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">{supplier.category}</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-sm text-gray-500 w-24 flex-shrink-0">联系人:</span>
            <span className="text-sm text-gray-900">{supplier.contactPerson}</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-sm text-gray-500 w-24 flex-shrink-0">申请时间:</span>
            <span className="text-sm text-gray-600">{supplier.submittedDate}</span>
          </div>
        </div>
      </div>

      {/* 联系方式 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-green-600" />
          联系方式
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-500 w-20">电话:</span>
            <span className="text-sm text-gray-900">{supplier.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-500 w-20">邮箱:</span>
            <span className="text-sm text-gray-900">{supplier.email}</span>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
            <span className="text-sm text-gray-500 w-20">地址:</span>
            <span className="text-sm text-gray-900">{supplier.address}</span>
          </div>
        </div>
      </div>

      {/* 微信信息 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-green-600" />
          微信信息
        </h3>
        <div className="flex items-center gap-4 mb-4">
          <img
            src={supplier.wechatAvatar}
            alt={supplier.wechatName}
            className="w-16 h-16 rounded-full border-2 border-gray-200"
          />
          <div>
            <div className="font-semibold text-gray-900">{supplier.wechatName}</div>
            <div className="text-sm text-green-600 font-mono">{supplier.wechatId}</div>
          </div>
        </div>
        <div className="space-y-2">
          <button className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
            <MessageSquare className="w-4 h-4" />
            微信添加
          </button>
          <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
            <Building2 className="w-4 h-4" />
            企微添加
          </button>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-600" />
          数据统计
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{stats.totalProducts}</div>
            <div className="text-xs text-gray-600 mt-1">供应商品</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{stats.supplyProducts}</div>
            <div className="text-xs text-gray-600 mt-1">进供品库</div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{stats.saleProducts}</div>
            <div className="text-xs text-gray-600 mt-1">销售中</div>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">{stats.totalOrders}</div>
            <div className="text-xs text-gray-600 mt-1">总订单</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOperationLogs = () => (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">操作记录</h3>
      </div>
      <div className="divide-y divide-gray-100">
        {Array.from({ length: 20 }, (_, i) => ({
          id: i + 1,
          action: ['添加好友', '邀请入群', '更新商品', '创建订单', '对账推送'][i % 5],
          operator: ['系统', '管理员', '机器人A', '机器人B'][i % 4],
          time: `2024-12-${String(25 - Math.floor(i / 3)).padStart(2, '0')} ${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
          details: '操作成功'
        })).map(log => (
          <div key={log.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  log.operator === '系统' ? 'bg-blue-100' :
                  log.operator.startsWith('机器人') ? 'bg-purple-100' :
                  'bg-green-100'
                }`}>
                  {log.operator === '系统' ? <Sparkles className="w-4 h-4 text-blue-600" /> :
                   log.operator.startsWith('机器人') ? <Bot className="w-4 h-4 text-purple-600" /> :
                   <User className="w-4 h-4 text-green-600" />}
                </div>
                <div>
                  <div className="font-medium text-sm text-gray-900">{log.action}</div>
                  <div className="text-xs text-gray-500">{log.details}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">{log.operator}</div>
                <div className="text-xs text-gray-400">{log.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-[95vw] h-[90vh] flex flex-col"
      >
        {/* 头部 */}
        <div className="bg-gray-50 border-b border-gray-200 flex-shrink-0">
          <div className="p-4 relative pr-10">
            {/* 关闭按钮 */}
            <button
              onClick={onClose}
              className="absolute top-4 right-2 z-10 w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-500 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* 供应商卡片内容复刻 */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden p-3">
              <div className="flex gap-2">
                {/* 左侧：序号、申请信息和微信 */}
                <div className="flex flex-col gap-1 w-32 flex-shrink-0">
                  {/* 序号和时间 */}
                  <div className="bg-gray-50 rounded p-1">
                    <div className="flex items-center gap-1 mb-0.5">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-[8px]">#</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[7px] text-gray-500 leading-none">通过时间</span>
                          <span className="text-[8px] text-gray-900 font-semibold truncate leading-tight">{supplier.approvedDate || supplier.submittedDate || '2024-01-01'}</span>
                        </div>
                      </div>
                    </div>
                    <div className="pl-5">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="text-[7px] text-gray-500 leading-none">编号</span>
                        <span className="text-[8px] font-mono font-bold text-gray-900 truncate leading-tight">{supplier.name}</span>
                      </div>
                      {supplier.shortName && (
                        <div className="text-[8px] text-gray-700 truncate leading-tight">{supplier.shortName}</div>
                      )}
                    </div>
                  </div>

                  {/* 微信信息和服务群整合卡片 */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded p-1">
                    {/* 第一行：微信头像和信息 */}
                    <div className="flex gap-1 mb-1">
                      <img
                        src={supplier.wechatAvatar || 'https://github.com/shadcn.png'}
                        alt={supplier.wechatName}
                        className="w-8 h-8 rounded object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[8px] font-semibold text-gray-900 truncate leading-tight">
                          {supplier.wechatName || '未绑定'}
                        </div>
                        <div className="text-[7px] text-green-600 truncate font-medium leading-tight">
                          {supplier.wechatId || '-'}
                        </div>
                        <div className="text-[7px] font-semibold text-blue-900 leading-tight mt-0.5 truncate">
                          {supplier.name}-{supplier.shortName || '供应商'}-{supplier.contactPerson}
                        </div>
                      </div>
                    </div>

                    {/* 第二行：添加好友按钮 */}
                    <div className="flex gap-1 mb-[8px] pb-[8px] border-b border-green-100 pt-[0px] pr-[0px] pl-[0px] mt-[0px] mr-[0px] ml-[0px]">
                      <button className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded px-1 py-0.5 text-[10px] font-medium transition-all leading-none">
                        <MessageSquare className="w-2 h-2 inline mr-0.5" />
                        微信添加
                      </button>
                      <button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded px-[4px] py-[6px] text-[10px] font-medium transition-all leading-none">
                        <Building2 className="w-2 h-2 inline mr-0.5" />
                        企微添加
                      </button>
                    </div>

                    {/* 第三行：服务群二维码和群昵称 */}
                    <div className="flex gap-1 items-center">
                      <div className="w-8 h-8 bg-white rounded p-0.5 flex items-center justify-center relative flex-shrink-0">
                        <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 rounded flex items-center justify-center">
                          <QrCode className="w-5 h-5 text-purple-600" />
                          <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full flex items-center justify-center">
                            <RotateCcw className="w-1 h-1 text-white" />
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[7px] text-purple-700 flex items-center gap-0.5 leading-none">
                          <Users className="w-2 h-2" />
                          <span>服务群</span>
                        </div>
                        <div className="text-[7px] font-semibold text-purple-900 truncate leading-tight">
                          {supplier.name}-{supplier.shortName || '供应商'}
                        </div>
                        <button className="mt-0.5 w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded px-[4px] py-[6px] text-[10px] font-medium transition-all leading-none">
                          进群
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 中间：供应商基本信息 */}
                <div className="flex-1 min-w-0 space-y-1 mx-2">
                  {/* 公司名称和分类 */}
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-bold text-gray-900 text-sm">{supplier.companyName}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold text-gray-900 text-sm">{supplier.rating || 5.0}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-md border border-blue-200 px-2 py-0.5">
                        <span className="text-xs font-semibold text-blue-700">{supplier.category}</span>
                        <span className="text-xs text-gray-400">·</span>
                        <span className="text-xs text-gray-600">{supplier.contactPerson}</span>
                      </div>
                      {(() => {
                        const typeMap: any = {
                          '跨境电商': { emoji: '🌏', bgClass: 'bg-blue-500' },
                          'CPS分销': { emoji: '💰', bgClass: 'bg-purple-500' },
                          '知识付费': { emoji: '📚', bgClass: 'bg-indigo-500' },
                          '药品保健': { emoji: '💊', bgClass: 'bg-green-500' },
                          '普通商品': { emoji: '📦', bgClass: 'bg-gray-600' },
                          '本地生活': { emoji: '🏪', bgClass: 'bg-orange-500' },
                          '企业服务': { emoji: '🏢', bgClass: 'bg-teal-500' },
                        };
                        const style = typeMap[supplier.productType] || { emoji: '📦', bgClass: 'bg-gray-600' };
                        return (
                          <span className={`px-1.5 py-0.5 ${style.bgClass}/90 backdrop-blur-sm text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-md`}>
                            {style.emoji} {supplier.productType || '普通商品'}
                          </span>
                        );
                      })()}
                      {supplier.purchaseType && supplier.purchaseType.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {supplier.purchaseType.map((type: string, idx: number) => (
                            <span key={idx} className="px-2.5 py-1 text-[11px] rounded-md font-medium bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-200">
                              {type}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 联系信息 */}
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-gray-400" />
                      {supplier.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-gray-400" />
                      {supplier.email}
                    </span>
                  </div>

                  {/* 地址 */}
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{supplier.address}</span>
                  </div>

                  {/* 推荐关系链 */}
                  <div className="flex-1 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-lg border border-green-200 p-2">
                    <div className="text-[9px] text-gray-500 mb-1">推荐关系链</div>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {/* 推荐人 */}
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <img
                          src={supplier.referrerWechatAvatar || 'https://github.com/shadcn.png'}
                          alt={supplier.referrerWechatName}
                          className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <div className="text-[9px] font-semibold text-gray-900">{supplier.referrerWechatName || '无'}</div>
                          <div className="text-[7px] text-green-600">推荐人</div>
                        </div>
                      </div>

                      <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                      {/* 上级 */}
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <img
                          src={supplier.auditHistory?.superior?.auditorAvatar || 'https://github.com/shadcn.png'}
                          alt={supplier.auditHistory?.superior?.auditor}
                          className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.superior?.auditor || '待定'}</div>
                          <div className="text-[7px] text-blue-600">上级</div>
                        </div>
                      </div>

                      <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />

                      {/* 公司 */}
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <img
                          src={supplier.auditHistory?.company?.auditorAvatar || 'https://github.com/shadcn.png'}
                          alt={supplier.auditHistory?.company?.auditor}
                          className="w-6 h-6 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <div className="text-[9px] font-semibold text-gray-900">{supplier.auditHistory?.company?.auditor || '待定'}</div>
                          <div className="text-[7px] text-indigo-600">公司</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 交易额 */}
                  <div className="flex items-center gap-1 text-xs mt-1">
                    <DollarSign className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-gray-500">交易额:</span>
                    <span className="font-semibold text-green-600">¥{((supplier.totalRevenue || 0) / 10000).toFixed(1)}万</span>
                    <span className="mx-2 text-gray-300">|</span>
                    <ShoppingBag className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-gray-500">商品数:</span>
                    <span className="font-semibold text-blue-600">{supplier.productCount || 0}</span>
                  </div>
                </div>

                {/* 右侧：审核流程状态 */}
                <div className="w-40 flex-shrink-0 flex flex-col">
                  <div className="text-[10px] px-2 py-0.5 rounded-full font-medium mb-1 text-center bg-green-100 text-green-700">
                    ✓ 审核已通过
                  </div>

                  <div className="flex flex-col gap-1 flex-1">
                    {/* 推荐人审核 */}
                    <div className="rounded-lg p-1.5 border bg-green-50 border-green-300">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[9px] font-semibold text-gray-700">推荐人审核</div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.referrer?.auditor || '已通过'}</div>
                        </div>
                      </div>
                    </div>

                    {/* 上级审核 */}
                    <div className="rounded-lg p-1.5 border bg-green-50 border-green-300">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[9px] font-semibold text-gray-700">上级审核</div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.superior?.auditor || '已通过'}</div>
                        </div>
                      </div>
                    </div>

                    {/* 公司审核 */}
                    <div className="rounded-lg p-1.5 border bg-green-50 border-green-300">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-[9px] font-semibold text-gray-700">公司审核</div>
                          <div className="text-[8px] text-gray-600">{supplier.auditHistory?.company?.auditor || '已通过'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 标签页导航 */}
          <div className="flex items-center gap-2 px-6 pb-2 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap text-sm ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm border border-gray-200 font-bold'
                    : 'bg-transparent text-gray-600 hover:bg-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 内容区域 */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'products' && renderProductList(allProducts)}
              {activeTab === 'supply' && renderProductList(supplyProducts)}
              {activeTab === 'sale' && renderProductList(saleProducts)}
              {activeTab === 'orders' && <SupplierOrderList supplier={supplier} />}
              {activeTab === 'statements' && renderStatements()}
              {activeTab === 'bot-reconciliation' && renderBotReconciliation()}
              {activeTab === 'details' && (
                <SupplierAuditWorkflow 
                  supplier={supplier} 
                  onClose={() => setActiveTab('products')} 
                  embedded={true}
                />
              )}
              {activeTab === 'logs' && renderOperationLogs()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
