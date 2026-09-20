import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Package,
  Star,
  TrendingUp,
  DollarSign,
  Eye,
  ShoppingCart,
  Filter,
  Sparkles,
  CheckCircle,
  Target,
  Building2,
  Globe,
  Truck,
  Warehouse,
  Clock,
  FileText,
  XCircle,
  Store,
  Layers,
  ChevronDown,
  Search,
  BarChart3,
  Plus,
  Check,
  X
} from 'lucide-react';
import { toast } from "sonner";
import { ProductCardForSelection } from "./ProductCardForSelection";
import { getSupplyCatalog, getSupplyLifecycleSnapshot, type SupplyCatalogProduct } from '@aiopc/supply-workflow';

interface ProductInLibrary {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sales: number;
  rating: number;
  reviews: number;
  image: string;
  status: 'active' | 'inactive';
  approvedDate: string;
  profit: number;
  profitMargin: number;
  aiScore: number;
  complianceScore: number;
  qualityScore: number;
  marketPotential: number;
  currentStock: number;
  presaleStock: number;
  monthSales: number;
  shareUsers: number;
  conversionRate: number;
  images: string[];
  supplyMethods: string[];
  tags: string[];
  source: 'platform' | 'supplier' | 'self';
  productMode: string;
}

export function PlatformProductLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [expandedProducts, setExpandedProducts] = useState<string[]>([]);
  const [collapsedSupplySections, setCollapsedSupplySections] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [catalogProducts, setCatalogProducts] = useState<SupplyCatalogProduct[]>([]);
  const [publishedProductIds, setPublishedProductIds] = useState<string[]>([]);
  const tenantId = 'demo-platform';
  
  // 高级筛选状态
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [filterSource, setFilterSource] = useState<'all' | 'platform' | 'supplier' | 'self'>('all');
  const [filterMode, setFilterMode] = useState<'all' | 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life' | 'business-service'>('all');
  const [filterSupplyMethods, setFilterSupplyMethods] = useState<string[]>([]);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'sales-desc' | 'rating-desc' | 'profit-desc' | 'price-asc' | 'price-desc'>('default');
  
  // 智能推荐筛选状态
  const [quickFilter, setQuickFilter] = useState<'all' | 'best-seller' | 'high-profit' | 'trending' | 'high-rating'>('all');

  // 进货形式选项
  const supplyMethods = [
    '一件代发',
    '云仓批发',
    '实体批发',
    '独家授权',
    'OEM',
    '自营平台CPS',
    '微信小店CPS',
    '抖店CPS',
    '淘宝CPS',
    '京东CPS',
    '拼多多CPS',
    '快手CPS',
    '小红书CPS',
  ];
  
  // 标签选项
  const allTags = [
    '门槛',
    '利润品',
    '引流品',
    '复购品',
    '每日团购',
    '每日秒杀',
    '赠品',
  ];
  
  // 进货形式筛选切换
  const toggleSupplyMethod = (method: string) => {
    setFilterSupplyMethods(prev =>
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };
  
  // 标签筛选切换
  const toggleTag = (tag: string) => {
    setFilterTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };
  
  // 获取标签颜色
  const getTagColor = (tag: string) => {
    const colorMap: { [key: string]: string } = {
      '门槛': 'bg-red-500 text-white',
      '利润品': 'bg-blue-500 text-white',
      '引流品': 'bg-purple-500 text-white',
      '复购品': 'bg-green-500 text-white',
      '每日团购': 'bg-orange-500 text-white',
      '每日秒杀': 'bg-pink-500 text-white',
      '赠品': 'bg-indigo-500 text-white',
    };
    return colorMap[tag] || 'bg-gray-500 text-white';
  };

  const toggleProductExpand = (productId: string) => {
    setExpandedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleSupplySection = (productId: string) => {
    setCollapsedSupplySections(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Deprecated seed data retained temporarily for visual-field reference during API migration.
  const seedProductsInLibrary: ProductInLibrary[] = [
    {
      id: 'P001',
      name: '智能温控保温杯',
      supplier: '优质日用品供应商',
      category: '日用品',
      price: 199,
      cost: 89,
      stock: 1250,
      sales: 3420,
      rating: 4.8,
      reviews: 856,
      image: '🥤',
      status: 'active',
      approvedDate: '2024-11-15',
      profit: 110,
      profitMargin: 55.3,
      aiScore: 92,
      complianceScore: 95,
      qualityScore: 94,
      marketPotential: 90,
      currentStock: 1580,
      presaleStock: 5000,
      monthSales: 1234,
      shareUsers: 856,
      conversionRate: 68.5,
      images: ['🥤'],
      supplyMethods: ['一件代发', '云仓批发', '美体批发', '独家授权'],
      tags: ['引流品', '复购品', '每日团购']
    },
    {
      id: 'P005',
      name: '无线快充充电宝',
      supplier: '电子产品批发中心',
      category: '电子产品',
      price: 159,
      cost: 78,
      stock: 890,
      sales: 2156,
      rating: 4.6,
      reviews: 523,
      image: '🔋',
      status: 'active',
      approvedDate: '2024-11-18',
      profit: 81,
      profitMargin: 50.9,
      aiScore: 88,
      complianceScore: 92,
      qualityScore: 90,
      marketPotential: 85,
      currentStock: 890,
      presaleStock: 3000,
      monthSales: 856,
      shareUsers: 523,
      conversionRate: 62.3,
      images: ['🔋'],
      supplyMethods: ['一件代发', '云仓批发'],
      tags: ['利润品', '每日秒杀']
    },
    {
      id: 'P008',
      name: '时尚运动套装',
      supplier: '时尚服饰工厂',
      category: '服饰',
      price: 168,
      cost: 68,
      stock: 2340,
      sales: 4520,
      rating: 4.9,
      reviews: 1234,
      image: '👕',
      status: 'active',
      approvedDate: '2024-11-12',
      profit: 100,
      profitMargin: 59.5,
      aiScore: 95,
      complianceScore: 98,
      qualityScore: 96,
      marketPotential: 92,
      currentStock: 2340,
      presaleStock: 8000,
      monthSales: 2100,
      shareUsers: 1234,
      conversionRate: 72.8,
      images: ['👕'],
      supplyMethods: ['一件代发', 'OEM'],
      tags: ['引流品', '每日团购']
    },
    {
      id: 'P012',
      name: '智能手环Pro',
      supplier: '电子产品批发中心',
      category: '电子产品',
      price: 299,
      cost: 145,
      stock: 560,
      sales: 1890,
      rating: 4.7,
      reviews: 445,
      image: '⌚',
      status: 'active',
      approvedDate: '2024-11-20',
      profit: 154,
      profitMargin: 51.5,
      aiScore: 90,
      complianceScore: 94,
      qualityScore: 91,
      marketPotential: 88,
      currentStock: 560,
      presaleStock: 2000,
      monthSales: 678,
      shareUsers: 445,
      conversionRate: 65.2,
      images: ['⌚'],
      supplyMethods: ['一件代发', '独家授权'],
      tags: ['利润品', '复购品']
    },
    {
      id: 'P015',
      name: '高端化妆镜',
      supplier: '优质日用品供应商',
      category: '家居',
      price: 228,
      cost: 98,
      stock: 345,
      sales: 876,
      rating: 4.8,
      reviews: 234,
      image: '🪞',
      status: 'active',
      approvedDate: '2024-11-22',
      profit: 130,
      profitMargin: 57.0,
      aiScore: 93,
      complianceScore: 96,
      qualityScore: 94,
      marketPotential: 89,
      currentStock: 345,
      presaleStock: 1500,
      monthSales: 456,
      shareUsers: 234,
      conversionRate: 69.4,
      images: ['🪞'],
      supplyMethods: ['一件代发', '云仓批发'],
      tags: ['利润品', '每日团购']
    },
    {
      id: 'P018',
      name: '便携蓝牙音箱',
      supplier: '电子产品批发中心',
      category: '电子产品',
      price: 188,
      cost: 88,
      stock: 670,
      sales: 1456,
      rating: 4.5,
      reviews: 367,
      image: '🔊',
      status: 'active',
      approvedDate: '2024-11-25',
      profit: 100,
      profitMargin: 53.2,
      aiScore: 87,
      complianceScore: 91,
      qualityScore: 89,
      marketPotential: 86,
      currentStock: 670,
      presaleStock: 2500,
      monthSales: 678,
      shareUsers: 367,
      conversionRate: 61.8,
      images: ['🔊'],
      supplyMethods: ['一件代发', '云仓批发', 'OEM'],
      tags: ['引流品', '复购品']
    },
    {
      id: 'P021',
      name: '公司注册一站式服务',
      supplier: '企业服务-工商注册专家',
      category: '企业服务',
      price: 1680,
      cost: 800,
      stock: 999,
      sales: 280,
      rating: 4.9,
      reviews: 125,
      image: '🏢',
      status: 'active',
      approvedDate: '2024-12-01',
      profit: 880,
      profitMargin: 52.4,
      aiScore: 92,
      complianceScore: 95,
      qualityScore: 93,
      marketPotential: 87,
      currentStock: 999,
      presaleStock: 0,
      monthSales: 280,
      shareUsers: 125,
      conversionRate: 25.8,
      images: ['🏢'],
      supplyMethods: ['在线服务'],
      tags: ['引流品', '复购品']
    },
    {
      id: 'P022',
      name: '发明专利申请渠道服务',
      supplier: '知产服务平台-专利之家',
      category: '企业服务',
      price: 5800,
      cost: 3200,
      stock: 999,
      sales: 95,
      rating: 4.7,
      reviews: 42,
      image: '📋',
      status: 'active',
      approvedDate: '2024-12-05',
      profit: 2600,
      profitMargin: 44.8,
      aiScore: 88,
      complianceScore: 92,
      qualityScore: 90,
      marketPotential: 84,
      currentStock: 999,
      presaleStock: 0,
      monthSales: 95,
      shareUsers: 42,
      conversionRate: 18.5,
      images: ['📋'],
      supplyMethods: ['在线服务'],
      tags: ['利润品', '复购品']
    },
    {
      id: 'P023',
      name: '渠道商记账年度套餐',
      supplier: '财税服务-账无忧',
      category: '企业服务',
      price: 2400,
      cost: 1200,
      stock: 999,
      sales: 450,
      rating: 4.8,
      reviews: 185,
      image: '💼',
      status: 'active',
      approvedDate: '2024-12-08',
      profit: 1200,
      profitMargin: 50.0,
      aiScore: 86,
      complianceScore: 90,
      qualityScore: 88,
      marketPotential: 85,
      currentStock: 999,
      presaleStock: 0,
      monthSales: 450,
      shareUsers: 185,
      conversionRate: 31.2,
      images: ['💼'],
      supplyMethods: ['在线服务'],
      tags: ['复购品']
    },
  ];

  useEffect(() => {
    let isCurrent = true;
    void Promise.all([getSupplyCatalog(), getSupplyLifecycleSnapshot(tenantId)])
      .then(([catalog, lifecycle]) => {
        if (!isCurrent) return;
        setCatalogProducts(catalog.products);
        setPublishedProductIds(
          Object.entries(lifecycle.products)
            .filter(([, product]) => product.lifecycleStatus === 'published')
            .map(([productId]) => productId),
        );
      })
      .catch((error) => {
        console.warn('Unable to load published supply products', error);
        toast.error('供品中心加载失败');
      });

    return () => {
      isCurrent = false;
    };
  }, [tenantId]);

  const productsInLibrary: ProductInLibrary[] = catalogProducts
    .filter((product) => publishedProductIds.includes(product.id))
    .map((product) => {
      const offers = product.suppliers as Array<{ supplyMethods?: string[] }>;
      const supplyMethods = Array.from(new Set(offers.flatMap((offer) => offer.supplyMethods ?? [])));
      return {
        id: product.id,
        name: product.name,
        supplier: product.supplier,
        category: product.category,
        price: product.price,
        cost: product.costPrice,
        stock: product.stockAvailable,
        sales: product.totalSales,
        rating: Number((4.4 + product.aiScore / 200).toFixed(1)),
        reviews: product.shareCount,
        image: product.name,
        status: 'active',
        approvedDate: product.addedDate,
        profit: product.price - product.costPrice,
        profitMargin: product.profitMargin,
        aiScore: product.aiScore,
        complianceScore: product.completeness,
        qualityScore: product.completeness,
        marketPotential: Math.round(product.conversionRate * 2.5),
        currentStock: product.stockAvailable,
        presaleStock: product.preorderStock,
        monthSales: product.monthlySales,
        shareUsers: product.shareCount,
        conversionRate: product.conversionRate,
        images: [product.name],
        supplyMethods,
        tags: product.tags,
        source: product.source,
        productMode: product.productMode,
      };
    });

  // 自建标签分类管理
  const [categories, setCategories] = useState<string[]>([
    "全部",
    "美妆个护",
    "保健品",
    "在线课程",
    "药品",
    "本地生活",
    "日用品",
    "服饰",
    "家居",
    "电子产品",
    "企业服务",
  ]);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  // 添加新分类
  const handleAddCategory = () => {
    if (newCategoryName.trim() && !categories.includes(newCategoryName.trim())) {
      setCategories([...categories, newCategoryName.trim()]);
      setNewCategoryName("");
      setShowAddCategory(false);
      toast.success(`已添加分类：${newCategoryName.trim()}`);
    } else if (categories.includes(newCategoryName.trim())) {
      toast.error("该分类已存在");
    }
  };

  // 删除分类
  const handleDeleteCategory = (category: string) => {
    if (category === "全部") {
      toast.error('无法删除"全部"分类');
      return;
    }
    setCategories(categories.filter(c => c !== category));
    if (filterCategory === category) {
      setFilterCategory("all");
    }
    toast.success(`已删除分类：${category}`);
  };

  // 应用快速筛选
  const applyQuickFilter = (product: any) => {
    if (quickFilter === 'all') return true;
    
    switch (quickFilter) {
      case 'best-seller':
        return product.sales > 500;
      case 'high-profit':
        return product.profitMargin > 40;
      case 'trending':
        return product.conversionRate > 25;
      case 'high-rating':
        return product.rating >= 4.5;
      default:
        return true;
    }
  };

  const filteredProducts = productsInLibrary.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesSource = filterSource === 'all' || product.source === filterSource;
    const matchesMode = filterMode === 'all' || product.productMode === filterMode;
    const matchesSupplyMethods = filterSupplyMethods.length === 0 || filterSupplyMethods.every(method => product.supplyMethods.includes(method));
    const matchesTags = filterTags.length === 0 || filterTags.every(tag => product.tags.includes(tag));
    const matchesQuickFilter = applyQuickFilter(product);
    return matchesSearch && matchesCategory && matchesSource && matchesMode && matchesSupplyMethods && matchesTags && matchesQuickFilter;
  });

  // 应用排序
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'sales-desc':
        return b.sales - a.sales;
      case 'rating-desc':
        return b.rating - a.rating;
      case 'profit-desc':
        return b.profitMargin - a.profitMargin;
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const stats = {
    totalProducts: productsInLibrary.length,
    totalSales: productsInLibrary.reduce((sum, p) => sum + p.sales, 0),
    totalRevenue: productsInLibrary.reduce((sum, p) => sum + (p.sales * p.price), 0),
    avgRating: productsInLibrary.length
      ? (productsInLibrary.reduce((sum, p) => sum + p.rating, 0) / productsInLibrary.length).toFixed(1)
      : '0.0'
  };

  return (
    <div className="p-6">
      {/* 顶部统计 */}
      <div className="grid grid-cols-8 gap-3 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Package className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-gray-600">总产品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{stats.totalProducts}</p>
          <p className="text-xs text-gray-500 mt-0.5">全部商品</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Store className="w-5 h-5 text-green-600" />
            <span className="text-xs text-gray-600">已上架</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor(stats.totalProducts * 0.75)}</p>
          <p className="text-xs text-gray-500 mt-0.5">在售中</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <span className="text-xs text-gray-600">已动销</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor(stats.totalProducts * 0.58)}</p>
          <p className="text-xs text-gray-500 mt-0.5">有销量</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Building2 className="w-5 h-5 text-purple-600" />
            <span className="text-xs text-gray-600">平台供品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor(stats.totalProducts * 0.35)}</p>
          <p className="text-xs text-gray-500 mt-0.5">自营货源</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Warehouse className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-gray-600">供应商</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor(stats.totalProducts * 0.45)}</p>
          <p className="text-xs text-gray-500 mt-0.5">合作供品</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Truck className="w-5 h-5 text-cyan-600" />
            <span className="text-xs text-gray-600">一件代发</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor(stats.totalProducts * 0.20)}</p>
          <p className="text-xs text-gray-500 mt-0.5">代发货源</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Globe className="w-5 h-5 text-indigo-600" />
            <span className="text-xs text-gray-600">跨境商品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor(stats.totalProducts * 0.28)}</p>
          <p className="text-xs text-gray-500 mt-0.5">海外货源</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Layers className="w-5 h-5 text-pink-600" />
            <span className="text-xs text-gray-600">知识/服务</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor(stats.totalProducts * 0.12)}</p>
          <p className="text-xs text-gray-500 mt-0.5">虚拟产品</p>
        </motion.div>
      </div>

      {/* 搜索和筛选栏 */}
      <div className="bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 rounded-xl shadow-lg border border-purple-100/50 overflow-hidden mb-6 px-[0px] py-[-20px] py-[-4px]">
        {/* 筛选面板标题栏 - 可点击展开/收起 */}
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
            {(filterSource !== 'all' || filterMode !== 'all' || filterCategory !== 'all' || filterSupplyMethods.length > 0 || filterTags.length > 0) && (
              <span className="ml-2 px-2.5 py-1 bg-purple-500 text-white text-xs rounded-full font-medium">
                {[
                  filterSource !== 'all' ? 1 : 0,
                  filterMode !== 'all' ? 1 : 0,
                  filterCategory !== 'all' ? 1 : 0,
                  filterSupplyMethods.length > 0 ? 1 : 0,
                  filterTags.length > 0 ? 1 : 0,
                ].reduce((a, b) => a + b, 0)} 个筛选条件
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: isFilterExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-6 h-6 text-gray-600" />
          </motion.div>
        </motion.div>

        {/* 筛选内容区 - 可展开/收起 */}
        <AnimatePresence>
          {isFilterExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-4 space-y-3">
                {/* 货源筛选 */}
                <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 p-3 rounded-xl border border-blue-200/60 shadow-sm">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 mr-1">
                      <div className="p-1.5 bg-white rounded-lg shadow-sm">
                        <Filter className="w-3.5 h-3.5 text-purple-600" />
                      </div>
                      <span className="text-xs font-semibold text-gray-700">货源筛选</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFilterSource('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        filterSource === 'all'
                          ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md shadow-purple-200'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <Layers className="w-3 h-3 inline-block mr-1" />
                      全部货源
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFilterSource('platform')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        filterSource === 'platform'
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md shadow-blue-200'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <Globe className="w-3 h-3 inline-block mr-1" />
                      供应链平台
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFilterSource('supplier')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        filterSource === 'supplier'
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md shadow-green-200'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <Building2 className="w-3 h-3 inline-block mr-1" />
                      供应商供货
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFilterSource('self')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        filterSource === 'self'
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <Store className="w-3 h-3 inline-block mr-1" />
                      自营上架
                    </motion.button>
                  </div>
                </div>

                {/* 产品类型筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-gray-600 min-w-[56px]">产品类型</span>
                    <div className="flex flex-wrap gap-1.5">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('all')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'all'
                            ? 'bg-gray-600 text-white shadow-sm'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                        }`}
                      >
                        全部
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('cross-border')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'cross-border'
                            ? 'bg-blue-500 text-white shadow-sm shadow-blue-200'
                            : 'bg-gray-50 text-gray-700 hover:bg-blue-50 border border-gray-200'
                        }`}
                      >
                        🌏 跨境电商
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('cps')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'cps'
                            ? 'bg-purple-500 text-white shadow-sm shadow-purple-200'
                            : 'bg-gray-50 text-gray-700 hover:bg-purple-50 border border-gray-200'
                        }`}
                      >
                        💰 CPS分销
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('knowledge')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'knowledge'
                            ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-200'
                            : 'bg-gray-50 text-gray-700 hover:bg-indigo-50 border border-gray-200'
                        }`}
                      >
                        📚 知识付费
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('medicine')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'medicine'
                            ? 'bg-green-500 text-white shadow-sm shadow-green-200'
                            : 'bg-gray-50 text-gray-700 hover:bg-green-50 border border-gray-200'
                        }`}
                      >
                        💊 药品保健
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('normal')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'normal'
                            ? 'bg-gray-600 text-white shadow-sm'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                        }`}
                      >
                        📦 普通商品
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('local-life')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'local-life'
                            ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                            : 'bg-gray-50 text-gray-700 hover:bg-orange-50 border border-gray-200'
                        }`}
                      >
                        🏪 本地生活
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterMode('business-service')}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                          filterMode === 'business-service'
                            ? 'bg-teal-500 text-white shadow-sm shadow-teal-200'
                            : 'bg-gray-50 text-gray-700 hover:bg-teal-50 border border-gray-200'
                        }`}
                      >
                        🏢 企业服务
                      </motion.button>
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
                              : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          {method}
                        </motion.button>
                      ))}
                    </div>
                    {filterSupplyMethods.length > 0 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterSupplyMethods([])}
                        className="px-2.5 py-1 text-[11px] bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-all font-medium border border-red-200"
                      >
                        <XCircle className="w-3 h-3 inline-block mr-0.5" />
                        清空
                      </motion.button>
                    )}
                  </div>
                </div>

                {/* 标签筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="flex items-center gap-2 min-w-[56px]">
                      <span className="text-xs font-medium text-gray-600">标签筛选</span>
                      {filterTags.length > 0 && (
                        <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[10px] rounded-full font-medium">
                          {filterTags.length}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 flex-1">
                      {allTags.map((tag) => (
                        <motion.button
                          key={tag}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleTag(tag)}
                          className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
                            filterTags.includes(tag)
                              ? getTagColor(tag) + ' shadow-sm'
                              : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          {tag}
                        </motion.button>
                      ))}
                    </div>
                    {filterTags.length > 0 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilterTags([])}
                        className="px-2.5 py-1 text-[11px] bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-all font-medium border border-red-200"
                      >
                        <XCircle className="w-3 h-3 inline-block mr-0.5" />
                        清空
                      </motion.button>
                    )}
                  </div>
                </div>

                {/* 分类筛选 */}
                <div className="bg-white/60 backdrop-blur-sm p-2.5 rounded-lg border border-gray-200/50">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-gray-600 min-w-[56px]">分类</span>
                    <div className="flex flex-wrap gap-1.5">
                      {categories.map((category) => (
                        <div key={category} className="relative group">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilterCategory(category === '全部' ? 'all' : category)}
                            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                              filterCategory === (category === '全部' ? 'all' : category)
                                ? 'bg-purple-500 text-white shadow-sm shadow-purple-200'
                                : 'bg-gray-50 text-gray-700 hover:bg-purple-50 border border-gray-200'
                            }`}
                          >
                            {category}
                          </motion.button>
                          {category !== '全部' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteCategory(category);
                              }}
                              className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white border border-gray-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:border-red-200 hover:text-red-500 shadow-sm"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </div>
                      ))}
                      
                      {/* 添加分类按钮/输入框 */}
                      {showAddCategory ? (
                        <div className="flex items-center gap-1 animate-in fade-in zoom-in duration-200">
                          <input
                            type="text"
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleAddCategory();
                              if (e.key === 'Escape') setShowAddCategory(false);
                            }}
                            placeholder="输入分类名..."
                            className="w-24 px-2 py-1 text-xs border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                            autoFocus
                          />
                          <button
                            onClick={handleAddCategory}
                            className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setShowAddCategory(false);
                              setNewCategoryName("");
                            }}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowAddCategory(true)}
                          className="px-2 py-1 rounded-md text-xs font-medium bg-white text-gray-500 hover:bg-purple-50 hover:text-purple-600 border border-dashed border-gray-300 hover:border-purple-300 transition-all flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          添加
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 搜索框 + 智能推荐 + 排序 + 统计 - 单行布局 */}
        <div className="p-4 bg-gradient-to-r from-purple-50/50 to-blue-50/50 border-t border-purple-100/50 px-[16px] py-[8px]">
          <div className="flex items-center gap-3">
            {/* 搜索框 */}
            <div className="relative group flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 group-focus-within:text-purple-600 transition-colors z-10" />
              <input
                type="text"
                placeholder="✨ AI智能搜索平台商品、供应商、类别..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchSuggestions(true);
                }}
                onFocus={() => {
                  setSearchFocused(true);
                  setShowSearchSuggestions(true);
                }}
                onBlur={() => {
                  setTimeout(() => {
                    setSearchFocused(false);
                    setShowSearchSuggestions(false);
                  }, 200);
                }}
                className="w-full pl-11 pr-10 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm placeholder:text-purple-300 transition-all shadow-sm hover:shadow-md"
              />
            </div>

            {/* 智能推荐下拉 */}
            <div className="relative">
              <div className="flex items-center gap-1.5 px-3 py-2.5 bg-white rounded-lg shadow-sm border border-purple-200 hover:border-purple-300 transition-all cursor-pointer min-w-[160px]">
                <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <select
                  value={quickFilter}
                  onChange={(e) => setQuickFilter(e.target.value as any)}
                  className="text-sm text-gray-700 bg-transparent border-none outline-none cursor-pointer w-full appearance-none pr-6"
                >
                  <option value="all">全部商品</option>
                  <option value="best-seller">🔥 热销商品</option>
                  <option value="high-profit">💰 高利润商品</option>
                  <option value="trending">📈 趋势商品</option>
                  <option value="high-rating">⭐ 高评分商品</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 pointer-events-none" />
              </div>
            </div>

            {/* 排序方式下拉 */}
            <div className="relative">
              <div className="flex items-center gap-1.5 px-3 py-2.5 bg-white rounded-lg shadow-sm border border-blue-200 hover:border-blue-300 transition-all cursor-pointer min-w-[140px]">
                <BarChart3 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-sm text-gray-700 bg-transparent border-none outline-none cursor-pointer w-full appearance-none pr-6"
                >
                  <option value="default">默认排序</option>
                  <option value="sales-desc">销量 ↓</option>
                  <option value="rating-desc">评分 ↓</option>
                  <option value="profit-desc">利润 ↓</option>
                  <option value="price-asc">价格 ↑</option>
                  <option value="price-desc">价格 ↓</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 pointer-events-none" />
              </div>
            </div>

            {/* 结果统计 */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-2.5 bg-white rounded-lg shadow-sm border border-purple-100">
                <Package className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  共 <span className="font-bold text-purple-600">{filteredProducts.length}</span> 个商品
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 商品列表 */}
      <div className="space-y-4">
        {sortedProducts.map((product, index) => {
          const isSelected = selectedProducts.includes(product.id);
          return (
            <div 
              key={product.id} 
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isSelected 
                  ? 'bg-purple-50/10 border-purple-500 ring-1 ring-purple-500 shadow-lg shadow-purple-100/50 z-10 relative' 
                  : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-50/50'
              }`}
            >
              <ProductCardForSelection
                index={index}
                product={{
                  id: product.id,
                  barcode: product.id,
                  name: product.name,
                  category: product.category,
                  price: product.price,
                  cost: product.cost,
                  supplier: product.supplier,
                  images: product.images.length,
                  addedDate: product.approvedDate,
                  aiScore: product.aiScore,
                  completeness: product.complianceScore,
                  productMode: 'normal',
                  supplyMethods: product.supplyMethods,
                  tags: product.tags,
                  image: product.image,
                  totalSales: product.sales,
                  monthlySales: product.monthSales,
                  shareCount: product.shareUsers,
                  conversionRate: product.conversionRate,
                  stockAvailable: product.currentStock,
                  preorderStock: product.presaleStock,
                  shippingSpeed: '24h',
                  preorderDelivery: '3-7天',
                  source: 'platform'
                }}
                isSelected={isSelected}
                isExpanded={expandedProducts.includes(product.id)}
                onToggleSelect={() => setSelectedProducts(prev => 
                  prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]
                )}
                onToggleExpand={() => toggleProductExpand(product.id)}
              />
            </div>
          );
        })}
        
        {sortedProducts.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">未找到符合条件的商品</p>
            <p className="text-sm text-gray-400 mt-2">请尝试调整筛选条件</p>
          </div>
        )}
      </div>
    </div>
  );
}
