import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Package,
  AlertTriangle,
  TrendingUp,
  Filter,
  Search,
  Sparkles,
  Star,
  DollarSign,
  Users,
  BarChart3,
  MessageSquare,
  Image as ImageIcon,
  FileText,
  CheckSquare,
  Building2,
  Truck,
  Warehouse,
  Globe,
  Wallet,
  BookOpen,
  Pill,
  Store,
  Layers,
  Target,
  ChevronDown,
  Plus,
  Check,
  X
} from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ProductAuditModal } from './ProductAuditModal';
import { auditSupplyProduct, getSupplyCatalog, getSupplyLifecycleSnapshot } from '@aiopc/supply-workflow';

interface PendingProduct {
  id: string;
  name: string;
  supplier: string;
  supplierId: string;
  category: string;
  price: number;
  cost: number;
  images: string[];
  description: string;
  submitDate: string;
  status: 'pending' | 'approved' | 'rejected';
  aiScore: number;
  marketPotential: number;
  complianceScore: number;
  qualityScore: number;
  aiRecommendation: 'approve' | 'review' | 'reject';
  aiReason: string;
}

export function ProductAuditCenter() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<PendingProduct | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectingProductId, setRejectingProductId] = useState<string | null>(null);
  const [showApprovalNotes, setShowApprovalNotes] = useState(false);
  const [approvalNotes, setApprovalNotes] = useState('');
  const [expandedProducts, setExpandedProducts] = useState<string[]>([]);
  const [showTimelineDetail, setShowTimelineDetail] = useState(false);
  const [selectedTimeline, setSelectedTimeline] = useState<PendingProduct | null>(null);
  
  // 筛选面板状态
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<'all' | 'platform' | 'supplier' | 'self'>('all');
  const [filterMode, setFilterMode] = useState<'all' | 'cross-border' | 'cps' | 'knowledge' | 'medicine' | 'normal' | 'local-life' | 'business-service'>('all');
  const [filterSupplyMethods, setFilterSupplyMethods] = useState<string[]>([]);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [collapsedSupplySections, setCollapsedSupplySections] = useState<string[]>([]);
  
  // 智能推荐和排序状态
  const [quickFilter, setQuickFilter] = useState<'all' | 'high-score' | 'needs-review' | 'high-potential' | 'compliance-risk'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'ai-score-desc' | 'submit-date-desc' | 'price-desc' | 'potential-desc'>('default');
  
  // 添加通过确认对话框状态
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [approvingProductId, setApprovingProductId] = useState<string | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [approveNotes, setApproveNotes] = useState('');
  
  // 模块审核状态管理
  const [expandedModules, setExpandedModules] = useState<string[]>(['basic', 'images', 'specs', 'docs', 'price', 'supplier']);
  const [moduleStatus, setModuleStatus] = useState<Record<string, 'approved' | 'needs-work' | 'rejected' | 'pending'>>({});
  const [moduleFeedback, setModuleFeedback] = useState<Record<string, string>>({});
  const [auditProducts, setAuditProducts] = useState<PendingProduct[]>([]);
  const tenantId = 'demo-platform';

  const toggleSupplySection = (productId: string) => {
    setCollapsedSupplySections(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Deprecated seed data retained temporarily for visual-field reference during API migration.
  const seedPendingProducts: PendingProduct[] = [
    {
      id: 'P001',
      name: '智能温控保温杯',
      supplier: '优质日用品供应商',
      supplierId: 'SUP001',
      category: '日用品',
      price: 199,
      cost: 89,
      images: ['🥤'],
      description: '智能显示温度，长效保温24小时，食品级不锈钢内胆',
      submitDate: '2024-12-01',
      status: 'pending',
      aiScore: 92,
      marketPotential: 88,
      complianceScore: 95,
      qualityScore: 90,
      aiRecommendation: 'approve',
      aiReason: 'AI分析：该产品市场需求大，价格合理，供应商信誉良好，建议快速通过'
    },
    {
      id: 'P002',
      name: '无线蓝牙耳机Pro',
      supplier: '电子产品批发中心',
      supplierId: 'SUP002',
      category: '电子产品',
      price: 299,
      cost: 145,
      images: ['🎧'],
      description: '主动降噪，超长续航48小时，HiFi音质',
      submitDate: '2024-12-02',
      status: 'pending',
      aiScore: 85,
      marketPotential: 90,
      complianceScore: 82,
      qualityScore: 88,
      aiRecommendation: 'review',
      aiReason: 'AI分析：产品潜力大但需核实合规认证，建议人工复核产品资质'
    },
    {
      id: 'P003',
      name: '时尚运动套装',
      supplier: '时尚服饰工厂',
      supplierId: 'SUP003',
      category: '服饰',
      price: 168,
      cost: 68,
      images: ['👕'],
      description: '速干透气面料，四季可穿，多色可选',
      submitDate: '2024-12-01',
      status: 'pending',
      aiScore: 88,
      marketPotential: 85,
      complianceScore: 90,
      qualityScore: 86,
      aiRecommendation: 'approve',
      aiReason: 'AI分析：时尚运动品类热销，利润率合理，推荐通过审核'
    },
    {
      id: 'P004',
      name: '有机蛋白粉',
      supplier: '健康食品供应链',
      supplierId: 'SUP004',
      category: '保健品',
      price: 388,
      cost: 198,
      images: ['🥛'],
      description: '进口乳清蛋白，无添加，健身必备',
      submitDate: '2024-11-30',
      status: 'pending',
      aiScore: 72,
      marketPotential: 78,
      complianceScore: 68,
      qualityScore: 75,
      aiRecommendation: 'reject',
      aiReason: 'AI分析：食品类目需要完整资质证明，当前缺少必要认证文件'
    },
    {
      id: 'P005',
      name: '公司注册一站式服务',
      supplier: '企业服务-工商注册专家',
      supplierId: 'SUP005',
      category: '企业服务',
      price: 1680,
      cost: 800,
      images: ['🏢'],
      description: '含银行开户、税务登记、公章刻制等全套服务',
      submitDate: '2024-12-03',
      status: 'pending',
      aiScore: 92,
      marketPotential: 85,
      complianceScore: 95,
      qualityScore: 90,
      aiRecommendation: 'approve',
      aiReason: 'AI分析：企业服务类产品需求稳定，价格合理，服务商资质完整，建议通过'
    },
    {
      id: 'P006',
      name: '渠道商记账年度套餐',
      supplier: '财税服务-账无忧',
      supplierId: 'SUP006',
      category: '企业服务',
      price: 2400,
      cost: 1200,
      images: ['💼'],
      description: '小规模纳税人全年记账报税服务',
      submitDate: '2024-12-02',
      status: 'pending',
      aiScore: 86,
      marketPotential: 88,
      complianceScore: 90,
      qualityScore: 85,
      aiRecommendation: 'approve',
      aiReason: 'AI分析：复购型服务产品，市场需求大，利润率健康，推荐通过'
    },
  ];

  useEffect(() => {
    let isCurrent = true;
    void Promise.all([getSupplyCatalog(), getSupplyLifecycleSnapshot(tenantId)])
      .then(([catalog, lifecycle]) => {
        if (!isCurrent) return;
        setAuditProducts(
          catalog.products
            .filter((product) => Boolean(lifecycle.products[product.id]))
            .map((product) => {
              const workflow = lifecycle.products[product.id];
              const status = workflow.lifecycleStatus === 'pending_audit'
                ? 'pending'
                : workflow.lifecycleStatus === 'approved'
                  ? 'approved'
                  : 'rejected';
              const aiRecommendation = product.completeness < 75
                ? 'reject'
                : product.aiScore < 85
                  ? 'review'
                  : 'approve';
              return {
                id: product.id,
                name: product.name,
                supplier: product.supplier,
                supplierId: String((product.suppliers[0] as { id?: string } | undefined)?.id ?? product.id),
                category: product.category,
                price: product.price,
                cost: product.costPrice,
                images: [product.name],
                description: `${product.category} · ${product.productType}`,
                submitDate: workflow.updatedAt.slice(0, 10),
                status,
                aiScore: product.aiScore,
                marketPotential: Math.round(product.conversionRate * 2.5),
                complianceScore: product.completeness,
                qualityScore: product.completeness,
                aiRecommendation,
                aiReason: `AI评分 ${product.aiScore}，资料完整度 ${product.completeness}%`,
              };
            }),
        );
      })
      .catch((error) => {
        console.warn('Unable to load audit queue', error);
        toast.error('审核队列加载失败');
      });

    return () => {
      isCurrent = false;
    };
  }, [tenantId]);

  const pendingProducts = auditProducts;

  // 应用快速筛选
  const applyQuickFilter = (product: PendingProduct) => {
    if (quickFilter === 'all') return true;
    
    switch (quickFilter) {
      case 'high-score':
        return product.aiScore >= 85 && product.aiRecommendation === 'approve';
      case 'needs-review':
        return product.aiRecommendation === 'review' || product.complianceScore < 80;
      case 'high-potential':
        return product.marketPotential >= 85;
      case 'compliance-risk':
        return product.complianceScore < 75 || product.aiRecommendation === 'reject';
      default:
        return true;
    }
  };

  const filteredProducts = pendingProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.supplier.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || product.status === filterStatus;
    const matchesQuickFilter = applyQuickFilter(product);
    return matchesSearch && matchesFilter && matchesQuickFilter;
  });
  
  // 应用排序
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'ai-score-desc':
        return b.aiScore - a.aiScore;
      case 'submit-date-desc':
        return new Date(b.submitDate).getTime() - new Date(a.submitDate).getTime();
      case 'price-desc':
        return b.price - a.price;
      case 'potential-desc':
        return b.marketPotential - a.marketPotential;
      default:
        return 0;
    }
  });

  const stats = {
    pending: pendingProducts.filter(p => p.status === 'pending').length,
    approved: pendingProducts.filter(p => p.status === 'approved').length,
    rejected: pendingProducts.filter(p => p.status === 'rejected').length,
    aiApprovalRate: 85
  };

  const getAIRecommendationBadge = (recommendation: PendingProduct['aiRecommendation']) => {
    const badges = {
      approve: { label: 'AI推荐通过', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      review: { label: 'AI建议复核', color: 'bg-yellow-100 text-yellow-700', icon: AlertTriangle },
      reject: { label: 'AI建议拒绝', color: 'bg-red-100 text-red-700', icon: XCircle },
    };
    const badge = badges[recommendation];
    const Icon = badge.icon;
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        <Icon className="w-3 h-3" />
        {badge.label}
      </span>
    );
  };

  const handleApprove = (productId: string) => {
    setApprovingProductId(productId);
    setShowApproveModal(true);
    // 重置模块状态
    setModuleStatus({});
    setModuleFeedback({});
    setExpandedModules(['basic', 'images', 'specs', 'docs', 'price', 'supplier']);
  };

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev =>
      prev.includes(moduleId)
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const setModuleApprovalStatus = (moduleId: string, status: 'approved' | 'needs-work' | 'rejected', feedback?: string) => {
    setModuleStatus(prev => ({ ...prev, [moduleId]: status }));
    if (feedback) {
      setModuleFeedback(prev => ({ ...prev, [moduleId]: feedback }));
    }
  };

  const confirmApprove = async (notes: string, moduleStatus: Record<string, any>, moduleFeedback: Record<string, any>) => {
    const product = pendingProducts.find(p => p.id === approvingProductId);
    const needsWorkModules = Object.entries(moduleStatus).filter(([_, status]) => status === 'needs-work');
    
    console.log('Approve product:', approvingProductId);
    console.log('Module status:', moduleStatus);
    console.log('Module feedback:', moduleFeedback);
    console.log('Overall notes:', notes);
    
    if (!product) return;
    try {
      await auditSupplyProduct({ tenantId, productId: product.id, approved: true, notes });
      setAuditProducts((current) => current.map((item) => item.id === product.id ? { ...item, status: 'approved' } : item));
      setShowApproveModal(false);
      setSuccessMessage(`商品「${product.name}」已通过审核${needsWorkModules.length > 0 ? `，${needsWorkModules.length}个模块需要优化` : ''}`);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
      setApprovingProductId(null);
      setApproveNotes('');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '审核提交失败');
    }
  };

  const handleReject = (productId: string) => {
    setRejectingProductId(productId);
    setShowRejectModal(true);
  };

  const handleBatchApprove = () => {
    if (selectedProducts.length === 0) {
      alert('请先选择要批量通过的商品');
      return;
    }
    console.log('Batch approve products:', selectedProducts);
    setSelectedProducts([]);
  };

  const handleBatchReject = () => {
    if (selectedProducts.length === 0) {
      alert('请先选择要批量拒绝的商品');
      return;
    }
    setShowRejectModal(true);
  };

  const confirmReject = async () => {
    if (!rejectReason.trim()) {
      alert('请填写拒绝原因');
      return;
    }
    const productIds = rejectingProductId ? [rejectingProductId] : selectedProducts;
    const productNames = pendingProducts
      .filter(p => productIds.includes(p.id))
      .map(p => p.name)
      .join('、');
    
    try {
      await Promise.all(productIds.map((productId) =>
        auditSupplyProduct({ tenantId, productId, approved: false, notes: rejectReason }),
      ));
      setAuditProducts((current) => current.map((item) => productIds.includes(item.id) ? { ...item, status: 'rejected' } : item));
      setShowRejectModal(false);
      setSuccessMessage(`商品「${productNames}」已拒绝，原因：${rejectReason}`);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
      setRejectReason('');
      setRejectingProductId(null);
      setSelectedProducts([]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '驳回提交失败');
    }
  };

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProducts.length === sortedProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(sortedProducts.map(p => p.id));
    }
  };

  const toggleProductExpand = (productId: string) => {
    setExpandedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // 预设的拒绝原因
  const rejectReasons = [
    '产品信息不完整',
    '价格设置不合理',
    '缺少必要资质证明',
    '产品图片质量差',
    '产品描述不符合规范',
    '涉嫌侵权或违规',
    '供应商信誉问题',
    '库存数据不准确',
  ];

  // 筛选数据和辅助函数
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
  
  const allTags = [
    '门槛',
    '利润品',
    '引流品',
    '复购品',
    '每日团购',
    '每日秒杀',
    '赠品',
  ];

  const toggleSupplyMethod = (method: string) => {
    setFilterSupplyMethods(prev =>
      prev.includes(method)
        ? prev.filter(m => m !== method)
        : [...prev, method]
    );
  };

  const toggleTag = (tag: string) => {
    setFilterTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const getTagColor = (tag: string) => {
    const colors: { [key: string]: string } = {
      门槛: 'bg-red-500 text-white',
      利润品: 'bg-blue-500 text-white',
      引流品: 'bg-purple-500 text-white',
      复购品: 'bg-green-500 text-white',
      每日团购: 'bg-orange-500 text-white',
      每日秒杀: 'bg-pink-500 text-white',
      赠品: 'bg-indigo-500 text-white',
    };
    return colors[tag] || 'bg-gray-500 text-white';
  };

  return (
    <div className="p-6">
      {/* 顶部统计卡片 */}
      <div className="grid grid-cols-8 gap-3 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Package className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-gray-600">实体商品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.72)}</p>
          <p className="text-xs text-gray-500 mt-0.5">实物产品</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Layers className="w-5 h-5 text-purple-600" />
            <span className="text-xs text-gray-600">虚拟商品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.28)}</p>
          <p className="text-xs text-gray-500 mt-0.5">数字产品</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Building2 className="w-5 h-5 text-green-600" />
            <span className="text-xs text-gray-600">平台供品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.35)}</p>
          <p className="text-xs text-gray-500 mt-0.5">自营货源</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Warehouse className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-gray-600">供应商</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.65)}</p>
          <p className="text-xs text-gray-500 mt-0.5">合作供品</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Truck className="w-5 h-5 text-cyan-600" />
            <span className="text-xs text-gray-600">一件代发</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.20)}</p>
          <p className="text-xs text-gray-500 mt-0.5">代发货源</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Globe className="w-5 h-5 text-indigo-600" />
            <span className="text-xs text-gray-600">跨境商品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.28)}</p>
          <p className="text-xs text-gray-500 mt-0.5">海外货源</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <Store className="w-5 h-5 text-orange-600" />
            <span className="text-xs text-gray-600">国内商品</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.72)}</p>
          <p className="text-xs text-gray-500 mt-0.5">国内货源</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ y: -1 }}
          className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm"
        >
          <div className="flex items-center gap-1.5 mb-1">
            <BookOpen className="w-5 h-5 text-pink-600" />
            <span className="text-xs text-gray-600">知识/服务</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{Math.floor((stats.pending + stats.approved + stats.rejected) * 0.15)}</p>
          <p className="text-xs text-gray-500 mt-0.5">虚拟服务</p>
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
                placeholder="✨ AI智能搜索待审商品、供应商、类别..."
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
                className="w-full pl-[44px] pr-[40px] py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm placeholder:text-purple-300 transition-all shadow-sm hover:shadow-md pt-[8px] pb-[8px]"
              />
            </div>

            {/* 智能推荐下拉 */}
            <div className="relative">
              <div className="flex items-center gap-1.5 px-[12px] py-[8px] bg-white rounded-lg shadow-sm border border-purple-200 hover:border-purple-300 transition-all cursor-pointer min-w-[160px]">
                <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <select
                  value={quickFilter}
                  onChange={(e) => setQuickFilter(e.target.value as any)}
                  className="text-sm text-gray-700 bg-transparent border-none outline-none cursor-pointer w-full appearance-none pr-6"
                >
                  <option value="all">全部商品</option>
                  <option value="high-score">⭐ AI高分推荐</option>
                  <option value="needs-review">⚠️ 需要复审</option>
                  <option value="high-potential">💎 高潜力商品</option>
                  <option value="compliance-risk">🔍 合规风险</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 pointer-events-none" />
              </div>
            </div>

            {/* 排序方式下拉 */}
            <div className="relative">
              <div className="flex items-center gap-1.5 px-[12px] py-[8px] bg-white rounded-lg shadow-sm border border-blue-200 hover:border-blue-300 transition-all cursor-pointer min-w-[140px]">
                <BarChart3 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-sm text-gray-700 bg-transparent border-none outline-none cursor-pointer w-full appearance-none pr-6"
                >
                  <option value="default">默认排序</option>
                  <option value="ai-score-desc">AI评分 ↓</option>
                  <option value="submit-date-desc">提交时间 ↓</option>
                  <option value="price-desc">价格 ↓</option>
                  <option value="potential-desc">潜力 ↓</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 pointer-events-none" />
              </div>
            </div>

            {/* 结果统计 */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-[12px] py-[8px] bg-white rounded-lg shadow-sm border border-purple-100">
                <Package className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  待审 <span className="font-bold text-purple-600">{sortedProducts.length}</span> 个
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 审核状态筛选 - 固定显示 */}
      <div className="bg-gradient-to-r from-orange-50 via-purple-50 to-blue-50 rounded-xl shadow-lg border border-orange-200/60 p-4 mb-4 px-[16px] py-[6px]">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 mr-2">
            <div className="p-1.5 bg-white rounded-lg shadow-sm">
              <Filter className="w-4 h-4 text-orange-600" />
            </div>
            <span className="text-sm font-semibold text-gray-800">审核状态</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilterStatus('pending')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterStatus === 'pending'
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-orange-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5 inline-block mr-1.5" />
            待审核 ({stats.pending})
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilterStatus('approved')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterStatus === 'approved'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md shadow-green-200'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-green-300'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5 inline-block mr-1.5" />
            已通过 ({stats.approved})
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilterStatus('rejected')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterStatus === 'rejected'
                ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-md shadow-red-200'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-red-300'
            }`}
          >
            <XCircle className="w-3.5 h-3.5 inline-block mr-1.5" />
            已拒绝 ({stats.rejected})
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterStatus === 'all'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md shadow-purple-200'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-purple-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5 inline-block mr-1.5" />
            全部状态
          </motion.button>
        </div>
      </div>

      {/* 商品审核列表 */}
      <div className="space-y-4">
        {sortedProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="mt-0 mr-0 mb-0 ml-0 px-[8px] py-[10px] pt-[-4px] pr-[8px] pb-[10px] pl-[8px]">
              <div className="flex gap-3">
                {/* 左侧：选择框��图片 */}
                <div className="flex flex-col items-center gap-0 w-44">
                  {/* 第一行：选择框 + 序号 + 提交时间 + 货号 */}
                  <div className="flex flex-col w-full mb-0.5 px-0.5 gap-0.5">
                    <div className="flex items-center gap-1 text-[7px] text-gray-500 mt-[-10px] mr-[0px] mb-[0px] ml-[0px]">
                      <input
                        type="checkbox"
                        className="w-3.5 h-3.5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500 flex-shrink-0 cursor-pointer"
                      />
                      <span className="text-[10px] text-gray-700 font-bold">{index + 1}</span>
                      <span className="text-[8px] font-bold">提交时间</span>
                      <span className="text-[8px] font-bold">{product.submitDate}</span>
                    </div>
                    <div className="text-[8px] text-gray-500 font-mono font-bold pl-5 mt-[-5px] mr-[0px] mb-[0px] ml-[8px]">
                      编号 PS{product.id.padStart(8, '0')}
                    </div>
                  </div>

                  {/* 提交人信息 */}
                  <div className="flex items-center gap-2 w-full px-1 mb-1.5 mt-0.5">
                    <div className="relative flex-shrink-0">
                      <img 
                        src={`https://api.dicebear.com/7.x/notionists/svg?seed=${product.id}`}
                        className="w-7 h-7 rounded-full bg-gray-50 border border-gray-200 shadow-sm" 
                        alt="Avatar"
                      />
                      <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 rounded-full p-[1.5px] border border-white shadow-sm">
                         <MessageSquare className="w-1.5 h-1.5 text-white" fill="currentColor" />
                      </div>
                    </div>
                    <div className="flex flex-col min-w-0 justify-center">
                      <span className="text-[9px] font-bold text-gray-900 leading-none mb-0.5 truncate">Wx_User{product.id}</span>
                      <span className="text-[8px] text-gray-500 leading-none truncate">{product.supplier.substring(0, 2)}经理</span>
                    </div>
                  </div>

                  {/* 商品图片 */}
                  <div className="w-44 h-36 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="text-5xl">{product.images[0]}</div>
                    {/* 图片遮罩层 */}
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-200" />
                    
                    {/* 左上角：货源标识 */}
                    <div className="absolute top-1.5 left-1.5">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-semibold shadow-md">
                        本地
                      </div>
                    </div>

                    {/* 右上角：产品模式图标 */}
                    <div className="absolute top-1.5 right-1.5 flex flex-col gap-0.5">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-1 rounded-md shadow-md" title="跨境电商">
                        <Globe className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* 左下角：图片数量 */}
                    <div className="absolute bottom-1.5 left-1.5 bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[10px] font-medium">
                      8张
                    </div>

                    {/* 右下角：进货形式图标 */}
                    <div className="absolute bottom-1.5 right-1.5 flex gap-1">
                      <div className="bg-black/80 backdrop-blur-sm text-white p-1 rounded-md shadow-md" title="一件代发">
                        <Truck className="w-3.5 h-3.5" />
                      </div>
                      <div className="bg-black/80 backdrop-blur-sm text-white p-1 rounded-md shadow-md" title="云仓批发">
                        <Warehouse className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 中间左：产品基本信息 */}
                <div className="flex-1 min-w-0 pt-0 pr-0 pb-0 pl-0 mt-0 mr-0 mb-0 ml-0">
                  {/* 产品标题 */}
                  <h3 className="text-sm font-medium text-gray-900 mb-1 text-[16px] font-bold">{product.name}</h3>
                      
                      {/* 供应商信息卡片 - 新增 */}
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 px-2 py-1.5 mb-1.5">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-semibold text-gray-900">{product.supplier}</span>
                              <span className="text-[8px] text-gray-500 font-mono">ID: {product.supplierId}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span className="text-[10px] font-semibold text-gray-700">4.8</span>
                          </div>
                        </div>
                      </div>

                      {/* 产品类型标签 - 独立一行 */}
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {product.productMode === 'cross-border' && (
                          <span className="px-2 py-0.5 bg-blue-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                            🌐 跨境电商
                          </span>
                        )}
                        {product.productMode === 'cps' && (
                          <span className="px-2 py-0.5 bg-purple-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                            💰 CPS分销
                          </span>
                        )}
                        {product.productMode === 'knowledge' && (
                          <span className="px-2 py-0.5 bg-indigo-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                            📚 知识付费
                          </span>
                        )}
                        {product.productMode === 'medicine' && (
                          <span className="px-2 py-0.5 bg-green-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                            💊 药品保健
                          </span>
                        )}
                        {product.productMode === 'normal' && (
                          <span className="px-2 py-0.5 bg-gray-600 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                            📦 普通商品
                          </span>
                        )}
                        {product.productMode === 'local-life' && (
                          <span className="px-2 py-0.5 bg-orange-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                            🏪 本地生活
                          </span>
                        )}
                        {product.productMode === 'business-service' && (
                          <span className="px-2 py-0.5 bg-teal-500 text-white text-[10px] rounded-full flex items-center gap-0.5 shadow-sm">
                            🏢 企业服务
                          </span>
                        )}
                      </div>

                      {/* 分类标签行 */}
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap mt-0 mr-0 ml-0">
                        {/* 货源来源标识 */}
                        {product.source === '自营' && (
                          <span className="px-1.5 py-0.5 bg-blue-600 text-white text-[10px] rounded flex items-center gap-0.5">
                            自营
                          </span>
                        )}
                        {product.source === '平台货源' && (
                          <span className="px-1.5 py-0.5 bg-purple-600 text-white text-[10px] rounded flex items-center gap-0.5">
                            平台货源
                          </span>
                        )}
                        {product.source === '供应商' && (
                          <span className="px-1.5 py-0.5 bg-gray-600 text-white text-[10px] rounded flex items-center gap-0.5">
                            供应商
                          </span>
                        )}
                      </div>

                      {/* 营销模式标签 */}
                      <div className="flex flex-wrap gap-1 text-[10px] mt-0 mr-0 mb-1 ml-0">
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          一件代发
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          云仓批发
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          美体批发
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          独家授权
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          OEM
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          自营平台CPS
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          微信小店CPS
                        </span>
                        <span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-300">
                          抖店CPS
                        </span>
                      </div>

                      {/* 产品标签 */}
                      <div className="flex flex-wrap gap-1 mb-1 mt-1">
                        <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[9px] rounded font-medium">
                          引流品
                        </span>
                        <span className="px-1.5 py-0.5 bg-green-500 text-white text-[9px] rounded font-medium">
                          复购品
                        </span>
                        <span className="px-1.5 py-0.5 bg-orange-500 text-white text-[9px] rounded font-medium">
                          每日团购
                        </span>
                      </div>

                      {/* 现货库存和预售库存 */}
                      <div className="grid grid-cols-2 gap-1.5 mb-1 p-0 mt-1 mr-0 ml-0">
                        {/* 现货库存区 */}
                        <div className="bg-[rgb(255,255,255)] rounded px-1.5 py-1 border border-green-200">
                          <div className="flex items-center gap-1">
                            <Truck className="w-2.5 h-2.5 text-green-600 flex-shrink-0" />
                            <div className="flex items-baseline gap-0.5 flex-1 min-w-0">
                              <span className="text-[9px] text-gray-600">总现货</span>
                              <span className="font-bold text-black text-[12px]">1580</span>
                              <span className="text-[8px] text-gray-500">24h发</span>
                            </div>
                          </div>
                        </div>

                        {/* 预售库存区 */}
                        <div className="bg-[rgb(252,252,252)] rounded px-1.5 py-1 border border-orange-200">
                          <div className="flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5 text-orange-600 flex-shrink-0" />
                            <div className="flex items-baseline gap-0.5 flex-1 min-w-0">
                              <span className="text-[9px] text-gray-600">总预售</span>
                              <span className="font-bold text-black text-[11px]">5000</span>
                              <span className="text-[8px] text-gray-500">7-15天</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 展开/收起按钮 */}
                      <motion.button
                        onClick={() => toggleProductExpand(product.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-1 text-[10px] text-purple-600 hover:text-purple-700 font-medium group"
                      >
                        {expandedProducts.includes(product.id) ? '收起详情' : '展开详情'}
                        <motion.svg 
                          className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                          animate={{ rotate: expandedProducts.includes(product.id) ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </motion.svg>
                      </motion.button>
                </div>

                {/* 中间右：价格和数据 */}
                <div className="w-[200px] flex-shrink-0 flex flex-col mt-0 mr-[-40px] mb-0 ml-[10px]">
                  {/* AI评分和完整度 */}
                  <div className="flex items-center gap-1 mb-1">
                        <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-purple-50 rounded-lg">
                          <Sparkles className="w-3 h-3 text-purple-500" />
                          <span className="text-[9px] text-gray-600">AI评分</span>
                          <span className="text-[14px] font-bold text-[rgb(0,121,126)]">{product.aiScore}</span>
                        </div>
                        <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-blue-50 rounded-lg">
                          <FileText className="w-3 h-3 text-blue-500" />
                          <span className="text-[9px] text-gray-600">完整度</span>
                          <span className="text-[14px] font-bold text-[rgb(0,103,107)]">{product.complianceScore}%</span>
                        </div>
                  </div>
                  
                  {/* 关键价格信息 */}
                  <div className="flex flex-col gap-1 mb-1">
                        <div className="flex gap-1 text-xs">
                              {/* 1. Cost Price */}
                              <div className="px-1 py-0.5 bg-blue-50 rounded-lg border border-blue-100 flex-1 min-w-0">
                                <div className="text-[9px] text-gray-500 mb-0.5 truncate">进货价</div>
                                <div className="font-bold text-[rgb(0,131,150)] text-[16px] truncate">¥{product.cost}</div>
                              </div>
                              {/* 2. Distribution Price */}
                              <div className="px-1 py-0.5 bg-emerald-50 rounded-lg border border-emerald-100 flex-1 min-w-0">
                                <div className="text-[9px] text-gray-500 mb-0.5 truncate">分销价</div>
                                <div className="font-bold text-emerald-700 text-[16px] truncate">¥{product.cost}</div>
                              </div>
                              {/* 3. Deal Price */}
                              <div className="px-1 py-0.5 bg-purple-50 rounded-lg border border-purple-100 flex-1 min-w-0">
                                <div className="text-[9px] text-gray-500 mb-0.5 truncate">成交价</div>
                                <div className="font-bold text-[rgb(0,0,0)] text-[16px] truncate">¥{product.price}</div>
                              </div>
                              {/* 4. Profit Margin */}
                              <div className="px-1 py-0.5 bg-orange-50 rounded-lg border border-orange-100 flex-1 min-w-0">
                                <div className="text-[9px] text-gray-500 mb-0.5 truncate">利润率</div>
                                <div className="font-bold text-orange-700 text-[16px] truncate">
                                  {product.price ? Math.round(((product.price - product.cost) / product.price) * 100) : 0}%
                                </div>
                              </div>
                        </div>
                        
                        <div className="flex items-center gap-3 text-[10px] text-gray-400 pl-1">
                            <div className="flex items-center gap-1">
                                <span>零售价</span>
                                <span className="font-medium text-gray-600">¥{Math.round(product.price * 1.2)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span>市场价</span>
                                <span className="line-through decoration-gray-300">¥{Math.round(product.price * 1.5)}</span>
                            </div>
                        </div>
                  </div>

                  {/* 销售数据 */}
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-gray-500 text-[9px]">全网销量 <span className="font-bold text-black text-[12px]">12,458</span></span>
                      <span className="text-gray-500 text-left ml-[-15px] text-[9px] px-0 py-0">月销量 <span className="font-bold text-black text-[12px]">1,234</span></span>
                    </div>
                    <div className="flex items-center justify-between text-[9px] mb-1">
                      <span className="text-gray-500">分享人数 <span className="font-bold text-black text-[12px]">856</span></span>
                      <span className="text-gray-500 ml-[-15px] text-[9px]">成交率 <span className="font-bold text-black text-[12px]">68.5%</span></span>
                    </div>
                    
                    {/* 操作按钮 */}
                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => handleApprove(product.id)}
                        className="flex-1 px-2 py-1 bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-0.5 text-[12px]"
                      >
                        <CheckCircle className="w-3 h-3" />
                        通过
                      </button>
                      <button 
                        onClick={() => handleReject(product.id)}
                        className="flex-1 px-2 py-1 bg-black hover:bg-gray-800 text-white rounded-[30px] transition-colors flex items-center justify-center gap-0.5 text-[12px]"
                      >
                        <XCircle className="w-3 h-3" />
                        拒绝
                      </button>
                    </div>
                  </div>
                </div>

                {/* 右侧：审批流程时间轴 */}
                <div className="w-[160px] flex-shrink-0 pt-0 pr-0 pb-0 pl-[15px]">
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg border border-gray-200 h-full overflow-y-auto mt-[0px] mr-[0px] mb-[0px] ml-[30px] pt-2 pr-2 pb-2 pl-2 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-gray-400">
                    {/* 时间轴 - 始终展开 */}
                    <div className="relative space-y-1.5">
                      {/* 垂直连接线 */}
                      <div className="absolute left-[5px] top-[6px] bottom-[6px] w-[1px] bg-gradient-to-b from-green-400 via-green-300 via-orange-400 to-gray-300"></div>
                      
                      {/* 节点1: 供应商提交 - 已完成 */}
                      <div className="relative flex items-start gap-1">
                        <div className="relative z-10 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0">
                          <div className="w-0.5 h-0.5 bg-white rounded-full"></div>
                        </div>
                        <div className="flex-1">
                          <div className="text-[8px] font-semibold text-gray-900 flex items-center gap-0.5">
                            <Package className="w-2 h-2 text-green-600" />
                            供应商提交
                          </div>
                          <div className="text-[7px] text-gray-400 mt-0.5">
                            {product.submitDate} 09:30
                          </div>
                        </div>
                      </div>

                      {/* 节点2: AI智能初审 - 已完成 */}
                      <div className="relative flex items-start gap-1">
                        <div className="relative z-10 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-1.5 h-1.5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-[8px] font-semibold text-gray-900 flex items-center gap-0.5">
                            <Sparkles className="w-2 h-2 text-purple-600" />
                            AI智能初审
                          </div>
                          <div className="text-[7px] text-green-700 font-medium">
                            ✓ {product.aiScore}分
                          </div>
                        </div>
                      </div>

                      {/* 节点3: 资质合规审核 - 已完成 */}
                      <div className="relative flex items-start gap-1">
                        <div className="relative z-10 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0">
                          <FileText className="w-1.5 h-1.5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-[8px] font-semibold text-gray-900 flex items-center gap-0.5">
                            <FileText className="w-2 h-2 text-blue-600" />
                            资质审核
                          </div>
                          <div className="text-[7px] text-green-700 font-medium">
                            ✓ {product.complianceScore}%
                          </div>
                        </div>
                      </div>

                      {/* 节点4: 价格利润审核 - 进行中 */}
                      <div className="relative flex items-start gap-1">
                        <motion.div
                          className="relative z-10 w-3 h-3 bg-orange-500 rounded-full border-2 border-white shadow-md flex items-center justify-center flex-shrink-0"
                          animate={{ 
                            scale: [1, 1.2, 1],
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                          }}
                        >
                          <DollarSign className="w-1.5 h-1.5 text-white" />
                        </motion.div>
                        <div className="flex-1">
                          <div className="text-[8px] font-semibold text-orange-700 flex items-center gap-0.5">
                            <DollarSign className="w-2 h-2 text-orange-600" />
                            价格审核
                            <span className="ml-auto px-0.5 py-0.5 bg-orange-500 text-white rounded text-[6px]">
                              进行中
                            </span>
                          </div>
                          <div className="text-[7px] text-orange-600 mt-0.5">
                            审核员: 张经理
                          </div>
                        </div>
                      </div>

                      {/* 节点5: 最终审批 - 待处理 */}
                      <div className="relative flex items-start gap-1">
                        <div className="relative z-10 w-3 h-3 bg-gray-300 rounded-full border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0">
                          <CheckSquare className="w-1.5 h-1.5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-[8px] font-semibold text-gray-500 flex items-center gap-0.5">
                            <CheckSquare className="w-2 h-2 text-gray-400" />
                            最终审批
                          </div>
                          <div className="text-[7px] text-gray-400">待处理</div>
                        </div>
                      </div>

                      {/* 节点6: 上架发布 - 待处理 */}
                      <div className="relative flex items-start gap-1">
                        <div className="relative z-10 w-3 h-3 bg-gray-300 rounded-full border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0">
                          <Store className="w-1.5 h-1.5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-[8px] font-semibold text-gray-500 flex items-center gap-0.5">
                            <Store className="w-2 h-2 text-gray-400" />
                            上架发布
                          </div>
                          <div className="text-[7px] text-gray-400">待处理</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 展开的详细内容 - ��立一行 */}
              <AnimatePresence>
                {expandedProducts.includes(product.id) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden mt-2"
                  >
                            {/* 货源对比数据分析 - 供审核参考 */}
                            <div className="mb-2">
                              {/* 货源对比数据分析标题 */}
                              <div 
                                onClick={() => toggleSupplySection(product.id)}
                                className="w-full flex items-center justify-between px-3 py-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 mb-2 cursor-pointer hover:from-purple-100 hover:to-pink-100 transition-colors"
                              >
                                <div className="flex items-center gap-2">
                                  <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
                                  <span className="text-[11px] font-semibold text-gray-700">
                                    货源对比数据分析 (供审核参考)
                                  </span>
                                  <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[8px] rounded-full font-medium">
                                    仅供参考
                                  </span>
                                </div>
                                <motion.div
                                  animate={{ rotate: collapsedSupplySections.includes(product.id) ? 180 : 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <ChevronDown className="w-4 h-4 text-purple-600" />
                                </motion.div>
                              </div>

                              {/* 货源对比数据分析内容 */}
                              <AnimatePresence>
                                {!collapsedSupplySections.includes(product.id) && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden space-y-2"
                                  >
                                    {/* 供应链库中同货号对比 */}
                                    <div className="bg-white rounded-lg border border-gray-200 p-3">
                                      <div className="flex items-center gap-2 mb-2">
                                        <Layers className="w-3.5 h-3.5 text-blue-600" />
                                        <span className="text-[10px] font-semibold text-gray-800">
                                          供应链库中同货号商品对比
                                        </span>
                                        <span className="text-[8px] text-gray-500">(货号: {product.id})</span>
                                      </div>
                                      <div className="overflow-x-auto">
                                        <table className="w-full text-[9px]">
                                          <thead className="bg-gray-100">
                                            <tr>
                                              <th className="px-2 py-1 text-left font-medium text-gray-700">供应商</th>
                                              <th className="px-2 py-1 text-left font-medium text-gray-700">进货形式</th>
                                              <th className="px-2 py-1 text-center font-medium text-gray-700">现货库存</th>
                                              <th className="px-2 py-1 text-right font-medium text-gray-700">结算价</th>
                                              <th className="px-2 py-1 text-right font-medium text-gray-700">供货价</th>
                                              <th className="px-2 py-1 text-center font-medium text-gray-700">评分</th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {/* 当前供应商 - 高亮 */}
                                            <tr className="bg-blue-50 border-l-2 border-blue-500">
                                              <td className="px-2 py-1.5">
                                                <div className="flex items-center gap-1">
                                                  <span className="font-semibold text-gray-900">{product.supplier}</span>
                                                  <span className="px-1 py-0.5 bg-blue-500 text-white text-[7px] rounded">当前</span>
                                                </div>
                                              </td>
                                              <td className="px-2 py-1.5">
                                                <div className="flex flex-wrap gap-0.5">
                                                  <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">一件代发</span>
                                                  <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">云仓批发</span>
                                                  <span className="px-1 py-0.5 bg-gray-100 text-gray-600 text-[7px] rounded">+2</span>
                                                </div>
                                              </td>
                                              <td className="px-2 py-1.5 text-center">
                                                <span className="font-bold text-green-600">1580</span>
                                              </td>
                                              <td className="px-2 py-1.5 text-right">
                                                <span className="font-bold text-blue-600">¥{(product.cost * 0.95).toFixed(2)}</span>
                                              </td>
                                              <td className="px-2 py-1.5 text-right">
                                                <span className="font-bold text-purple-600">¥{product.cost}</span>
                                              </td>
                                              <td className="px-2 py-1.5 text-center">
                                                <span className="text-yellow-600 font-bold">4.8</span>
                                              </td>
                                            </tr>
                                            {/* 其他供应商对比 */}
                                            <tr className="hover:bg-gray-50">
                                              <td className="px-2 py-1.5 text-gray-700">华南优品供应商</td>
                                              <td className="px-2 py-1.5">
                                                <div className="flex flex-wrap gap-0.5">
                                                  <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">一件代发</span>
                                                  <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">美体批发</span>
                                                  <span className="px-1 py-0.5 bg-gray-100 text-gray-600 text-[7px] rounded">+3</span>
                                                </div>
                                              </td>
                                              <td className="px-2 py-1.5 text-center text-green-600 font-bold">2100</td>
                                              <td className="px-2 py-1.5 text-right">
                                                <span className="text-gray-700">¥{(product.cost * 0.92).toFixed(2)}</span>
                                                <span className="text-[7px] text-green-600 ml-1">↓3%</span>
                                              </td>
                                              <td className="px-2 py-1.5 text-right text-gray-700">¥{(product.cost * 0.97).toFixed(2)}</td>
                                              <td className="px-2 py-1.5 text-center text-gray-700">4.6</td>
                                            </tr>
                                            <tr className="hover:bg-gray-50">
                                              <td className="px-2 py-1.5 text-gray-700">深圳品质货源</td>
                                              <td className="px-2 py-1.5">
                                                <div className="flex flex-wrap gap-0.5">
                                                  <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">一件代发</span>
                                                  <span className="px-1 py-0.5 bg-purple-100 text-purple-700 text-[7px] rounded font-medium">独家授权</span>
                                                  <span className="px-1 py-0.5 bg-gray-100 text-gray-600 text-[7px] rounded">+1</span>
                                                </div>
                                              </td>
                                              <td className="px-2 py-1.5 text-center text-orange-600 font-bold">800</td>
                                              <td className="px-2 py-1.5 text-right">
                                                <span className="text-gray-700">¥{(product.cost * 1.05).toFixed(2)}</span>
                                                <span className="text-[7px] text-red-600 ml-1">↑5%</span>
                                              </td>
                                              <td className="px-2 py-1.5 text-right text-gray-700">¥{(product.cost * 1.1).toFixed(2)}</td>
                                              <td className="px-2 py-1.5 text-center text-gray-700">4.9</td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </div>
                                      {/* AI分析建议 */}
                                      <div className="mt-2 p-2 bg-purple-50 rounded border border-purple-200">
                                        <div className="flex items-start gap-1.5">
                                          <Sparkles className="w-3 h-3 text-purple-600 flex-shrink-0 mt-0.5" />
                                          <div className="flex-1">
                                            <p className="text-[9px] text-purple-900 font-medium mb-0.5">AI智能分析</p>
                                            <p className="text-[8px] text-purple-700">
                                              该供应商价格适中，库存充足，综合评分4.8星。建议通过审核。华南优品价格更低但评分略低，可作为备选货源。
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* 市场数据对比 */}
                                    <div className="bg-white rounded-lg border border-gray-200 p-3">
                                      <div className="flex items-center gap-2 mb-2">
                                        <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                                        <span className="text-[10px] font-semibold text-gray-800">
                                          市场数据对比分析
                                        </span>
                                      </div>
                                      <div className="grid grid-cols-3 gap-2">
                                        {/* 淘宝平均价 */}
                                        <div className="bg-orange-50 rounded p-2 border border-orange-200">
                                          <div className="text-[8px] text-gray-600 mb-1">淘宝平均价</div>
                                          <div className="font-bold text-orange-600 text-[12px]">¥{(product.price * 1.15).toFixed(2)}</div>
                                          <div className="text-[7px] text-gray-500 mt-0.5">月销 8.2万+</div>
                                        </div>
                                        {/* 京东平均价 */}
                                        <div className="bg-red-50 rounded p-2 border border-red-200">
                                          <div className="text-[8px] text-gray-600 mb-1">京东平均价</div>
                                          <div className="font-bold text-red-600 text-[12px]">¥{(product.price * 1.25).toFixed(2)}</div>
                                          <div className="text-[7px] text-gray-500 mt-0.5">月销 5.6万+</div>
                                        </div>
                                        {/* 拼多多平均价 */}
                                        <div className="bg-pink-50 rounded p-2 border border-pink-200">
                                          <div className="text-[8px] text-gray-600 mb-1">拼多多平均价</div>
                                          <div className="font-bold text-pink-600 text-[12px]">¥{(product.price * 0.85).toFixed(2)}</div>
                                          <div className="text-[7px] text-gray-500 mt-0.5">月销 15万+</div>
                                        </div>
                                      </div>
                                      {/* 市场趋势 */}
                                      <div className="mt-2 p-2 bg-green-50 rounded border border-green-200">
                                        <div className="flex items-start gap-1.5">
                                          <Target className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                                          <div className="flex-1">
                                            <p className="text-[9px] text-green-900 font-medium mb-0.5">市场竞争力分析</p>
                                            <p className="text-[8px] text-green-700">
                                              供货价 ¥{product.cost} 低于市场平均水平28%，具有很强的价格竞争优势。建议成交价定在 ¥{product.price} 可保证35%利润率，在淘宝、京东有较大价格优势。
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            {/* 价格表格 */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-2">
                              <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-[10px]">
                                  <thead>
                                    {/* 价格行表头 - 第一行主标题 */}
                                    <tr className="bg-blue-600">
                                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[9px] w-16"></th>
                                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">结算价</th>
                                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">供货价</th>
                                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">建议成交价</th>
                                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 text-[10px]">市场价</th>
                                      <th colSpan={4} className="px-2 py-1 text-center text-white border-l border-gray-300 text-[10px]">建议营销价与促销政策</th>
                                      <th rowSpan={2} className="px-2 py-2 text-left text-white border-l border-gray-300 min-w-[140px] text-[10px]">建议渠道分销模式</th>
                                    </tr>
                                    {/* 价格行表头 - 第二行子标题 */}
                                    <tr className="bg-blue-600">
                                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">1-10件</th>
                                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">11-50件</th>
                                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">51+件</th>
                                      <th className="px-2 py-1 text-center text-white border-l border-gray-300 text-[9px]">促销政策</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {/* 价格行数据 */}
                                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                                      {/* 行标签 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200 bg-blue-600">
                                        <span className="text-white text-[12px]">价格</span>
                                      </td>
                                      {/* 结算价 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <span className="text-black text-[12px]">¥{(product.cost * 0.95).toFixed(2)}</span>
                                      </td>
                                      {/* 供货价 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <span className="text-black text-[12px]">¥{product.cost}</span>
                                      </td>
                                      {/* 建议成交价 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <span className="text-black text-[12px]">¥{product.price}</span>
                                      </td>
                                      {/* 市场价 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex items-center gap-1 text-[11px]">
                                          <span className="text-black text-[12px]">¥{Math.round(product.price * 1.3)}</span>
                                          <span className="text-teal-600 text-[9px]">省¥{(Math.round(product.price * 1.3) - product.price).toFixed(2)}</span>
                                        </div>
                                      </td>
                                      {/* 1-10件 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200 text-[11px]">
                                        <span className="text-black text-[12px]">¥{product.price}</span>
                                      </td>
                                      {/* 11-50件 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200 text-[11px]">
                                        <span className="text-black text-[12px]">¥{(product.price * 0.95).toFixed(2)}</span>
                                      </td>
                                      {/* 51+件 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <span className="text-black text-[12px]">¥{(product.price * 0.9).toFixed(2)}</span>
                                      </td>
                                      {/* 促销政策 */}
                                      <td rowSpan={2} className="px-2 py-2 border-b border-l border-gray-200 min-w-[100px] text-[12px]">
                                        <div className="space-y-0.5">
                                          <div className="text-gray-600 text-[10px]">• 首单立减10元</div>
                                          <div className="text-gray-600 text-[10px]">�� 满500送50</div>
                                          <div className="text-gray-600 text-[10px]">• 会员专享9折</div>
                                        </div>
                                      </td>
                                      {/* 建议渠道分销模式 */}
                                      <td rowSpan={2} className="px-2 py-2 border-b border-l border-gray-200 min-w-[140px]">
                                        <div className="grid grid-cols-2 gap-2">
                                          <div className="space-y-0.5">
                                            <div className="text-gray-700 text-[10px] mb-0.5">线上渠道</div>
                                            <div className="text-gray-600 text-[10px]">淘宝/京东: 15%</div>
                                            <div className="text-gray-600 text-[10px]">抖音/快手: 20%</div>
                                            <div className="text-gray-600 text-[10px]">小红书: 18%</div>
                                          </div>
                                          <div className="space-y-0.5">
                                            <div className="text-gray-700 text-[10px] mb-0.5">线下渠道</div>
                                            <div className="text-gray-600 text-[10px]">一级渠道: 30%</div>
                                            <div className="text-gray-600 text-[10px]">二级渠道: 20%</div>
                                            <div className="text-gray-600 text-[10px]">终端零售: 40%</div>
                                          </div>
                                        </div>
                                      </td>
                                    </tr>
                                    {/* 利润行数据 */}
                                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                                      {/* 行标签 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200 bg-green-600 text-[10px]">
                                        <span className="text-white text-[12px]">利润</span>
                                      </td>
                                      {/* 结算利润 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-black text-[11px]">¥{(product.cost * 0.95 - product.cost).toFixed(2)}</span>
                                          <span className="text-gray-500 text-[9px]">(-5%)</span>
                                        </div>
                                      </td>
                                      {/* 供货利润 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-black text-[11px]">¥0</span>
                                          <span className="text-gray-500 text-[9px]">(0%)</span>
                                        </div>
                                      </td>
                                      {/* 成交利润 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-black text-[11px]">¥{(product.price - product.cost).toFixed(2)}</span>
                                          <span className="text-gray-500 text-[9px]">{((product.price - product.cost) / product.price * 100).toFixed(1)}%</span>
                                        </div>
                                      </td>
                                      {/* 市场利润 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-black text-[11px]">¥{(Math.round(product.price * 1.3) - product.cost).toFixed(2)}</span>
                                          <span className="text-gray-500 text-[9px]">{(((Math.round(product.price * 1.3) - product.cost) / product.cost) * 100).toFixed(1)}%</span>
                                        </div>
                                      </td>
                                      {/* 1-10件利润 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-black text-[11px]">¥{(product.price - product.cost).toFixed(2)}</span>
                                          <span className="text-gray-500 text-[9px]">{((product.price - product.cost) / product.price * 100).toFixed(1)}%</span>
                                        </div>
                                      </td>
                                      {/* 11-50件利润 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-black text-[11px]">¥{(product.price * 0.95 - product.cost).toFixed(2)}</span>
                                          <span className="text-gray-500 text-[9px]">{((product.price * 0.95 - product.cost) / (product.price * 0.95) * 100).toFixed(1)}%</span>
                                        </div>
                                      </td>
                                      {/* 51+件利润 */}
                                      <td className="px-2 py-2 border-b border-l border-gray-200">
                                        <div className="flex flex-col gap-0.5">
                                          <span className="text-black text-[11px]">¥{(product.price * 0.9 - product.cost).toFixed(2)}</span>
                                          <span className="text-gray-500 text-[9px]">{((product.price * 0.9 - product.cost) / (product.price * 0.9) * 100).toFixed(1)}%</span>
                                        </div>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </div>

                            {/* 8维评分模块 */}
                            <motion.div 
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                              className="grid grid-cols-4 gap-1.5"
                            >
                              {/* 基础商品信息模块 */}
                              <motion.div 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleApprove(product.id);
                                }}
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-1 border border-blue-300 cursor-pointer hover:shadow-md transition-all"
                              >
                                <p className="text-[10px] font-semibold text-blue-800 mb-0.5 flex items-center gap-0.5">
                                  📦 基础商品信息
                                </p>
                                <div className="flex gap-0.5 text-[9px]">
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[9px] text-gray-600 font-bold">基础</div>
                                    <div className="font-bold text-blue-600 text-[9px]">{product.aiScore}</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">主图</div>
                                    <div className="font-bold text-blue-600 text-[9px]">{product.complianceScore}</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">详情</div>
                                    <div className="font-bold text-blue-600 text-[9px]">{product.qualityScore}</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">SKU</div>
                                    <div className="font-bold text-blue-600 text-[9px]">{product.marketPotential}</div>
                                  </div>
                                </div>
                              </motion.div>

                              {/* 商品营销策略及定价 */}
                              <motion.div 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleApprove(product.id);
                                }}
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-1 border border-green-300 cursor-pointer hover:shadow-md transition-all"
                              >
                                <p className="text-[10px] font-semibold text-green-800 mb-0.5 flex items-center gap-0.5">
                                  💰 商品营销策略及定价
                                </p>
                                <div className="flex gap-0.5 text-[9px]">
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">定价策略</div>
                                    <div className="font-bold text-green-600 text-[9px]">85</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">促销活动</div>
                                    <div className="font-bold text-green-600 text-[9px]">90</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">分销体系</div>
                                    <div className="font-bold text-green-600 text-[9px]">88</div>
                                  </div>
                                </div>
                              </motion.div>

                              {/* 营销推广素材模块 */}
                              <motion.div 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleApprove(product.id);
                                }}
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-1 border border-purple-300 cursor-pointer hover:shadow-md transition-all"
                              >
                                <p className="text-[10px] font-semibold text-purple-800 mb-0.5 flex items-center gap-0.5">
                                  🎨 营销推广素材
                                </p>
                                <div className="flex gap-0.5 text-[9px]">
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">种草文案</div>
                                    <div className="font-bold text-purple-600 text-[9px]">92</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">视频素材</div>
                                    <div className="font-bold text-purple-600 text-[9px]">88</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">海报设计</div>
                                    <div className="font-bold text-purple-600 text-[9px]">85</div>
                                  </div>
                                </div>
                              </motion.div>

                              {/* 商品质量及合规 */}
                              <motion.div 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleApprove(product.id);
                                }}
                                whileHover={{ scale: 1.02, y: -2 }}
                                className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-1 border border-orange-300 cursor-pointer hover:shadow-md transition-all"
                              >
                                <p className="text-[10px] font-semibold text-orange-800 mb-0.5 flex items-center gap-0.5">
                                  ✅ 商品质量及合规
                                </p>
                                <div className="flex gap-0.5 text-[9px]">
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">质量检测</div>
                                    <div className="font-bold text-orange-600 text-[9px]">95</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">资质合规</div>
                                    <div className="font-bold text-orange-600 text-[9px]">98</div>
                                  </div>
                                  <div className="flex-1 bg-white/80 rounded p-0.5 text-center">
                                    <div className="text-[8px] text-gray-600 font-bold">安全标准</div>
                                    <div className="font-bold text-orange-600 text-[9px]">96</div>
                                  </div>
                                </div>
                              </motion.div>
                            </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {sortedProducts.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无待审核商品</p>
        </div>
      )}

      {/* 模块化审核弹窗 - 使用新组件 */}
      <AnimatePresence>
        {showApproveModal && approvingProductId && (() => {
          const product = pendingProducts.find(p => p.id === approvingProductId);
          if (!product) return null;
          
          return (
            <ProductAuditModal
              product={product}
              onClose={() => {
                setShowApproveModal(false);
                setApprovingProductId(null);
                setApproveNotes('');
              }}
              onConfirm={confirmApprove}
            />
          );
        })()}
      </AnimatePresence>

      {/* 旧版本弹窗备份 - 可删除 */}
      <AnimatePresence>
        {false && showApproveModal && approvingProductId && (() => {
          const product = pendingProducts.find(p => p.id === approvingProductId);
          if (!product) return null;

          // 模拟供应商上传的资料数据
          const productModules = {
            basic: {
              id: 'basic',
              name: '基本信息',
              icon: FileText,
              completeness: 85,
              data: {
                productName: product.name,
                category: product.category,
                description: product.description,
                keywords: '智能、温控、保温',
                missingFields: ['产品卖点']
              }
            },
            images: {
              id: 'images',
              name: '商品图片',
              icon: ImageIcon,
              completeness: 60,
              data: {
                mainImages: 3,
                detailImages: 5,
                quality: '主图清晰度不足',
                missingFields: ['白底图', '尺寸标注图']
              }
            },
            specs: {
              id: 'specs',
              name: '规格参数',
              icon: Layers,
              completeness: 40,
              data: {
                dimensions: '未填写',
                weight: '未填写',
                material: '不锈钢',
                capacity: '500ml',
                missingFields: ['长×宽×高', '净重', '包装尺寸']
              }
            },
            docs: {
              id: 'docs',
              name: '资质文件',
              icon: CheckSquare,
              completeness: 30,
              data: {
                certification: '无',
                qualityReport: '无',
                warranty: '12个月',
                missingFields: ['质检报告', '3C认证']
              }
            },
            price: {
              id: 'price',
              name: '价格信息',
              icon: DollarSign,
              completeness: 100,
              data: {
                cost: product.cost,
                suggestedPrice: product.price,
                profit: product.price - product.cost,
                profitRate: `${(((product.price - product.cost) / product.cost) * 100).toFixed(0)}%`,
                missingFields: []
              }
            },
            supplier: {
              id: 'supplier',
              name: '供应商信息',
              icon: Building2,
              completeness: 90,
              data: {
                name: product.supplier,
                rating: '4.8/5.0',
                deliveryTime: '72小时',
                stockAvailability: '充足',
                missingFields: ['联系电话']
              }
            }
          };

          const overallCompleteness = Math.round(
            Object.values(productModules).reduce((acc, m) => acc + m.completeness, 0) / 
            Object.values(productModules).length
          );

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col"
              >
                {/* 弹窗头部 */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-6 h-6" />
                      <h3 className="text-xl font-semibold">商品资料审核</h3>
                      <span className="text-xs bg-white/20 px-3 py-1 rounded-full">模块化审核</span>
                    </div>
                    <button
                      onClick={() => {
                        setShowApproveModal(false);
                        setApprovingProductId(null);
                        setApproveNotes('');
                      }}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* 商品信息卡片 */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{product.images[0]}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{product.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-white/80">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5" />
                            {product.supplier}
                          </span>
                          <span className="flex items-center gap-1">
                            <Package className="w-3.5 h-3.5" />
                            {product.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Target className="w-3.5 h-3.5" />
                            资料完整度: {overallCompleteness}%
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          alert('即将跳转到AI上货工具，使用AI继续优化商品资料...');
                        }}
                        className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        用AI优化
                      </button>
                    </div>
                  </div>
                </div>

                {/* 弹窗内容 - 可滚动区域 */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {Object.values(productModules).map((module) => {
                    const Icon = module.icon;
                    const isExpanded = expandedModules.includes(module.id);
                    const status = moduleStatus[module.id] || 'pending';
                    
                    return (
                      <div
                        key={module.id}
                        className={`border-2 rounded-xl overflow-hidden transition-all ${
                          status === 'approved' ? 'border-green-300 bg-green-50' :
                          status === 'needs-work' ? 'border-orange-300 bg-orange-50' :
                          status === 'rejected' ? 'border-red-300 bg-red-50' :
                          'border-gray-200 bg-white'
                        }`}
                      >
                        {/* 模块头部 */}
                        <div
                          className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50/50"
                          onClick={() => toggleModule(module.id)}
                        >
                          <Icon className={`w-5 h-5 ${
                            status === 'approved' ? 'text-green-600' :
                            status === 'needs-work' ? 'text-orange-600' :
                            status === 'rejected' ? 'text-red-600' :
                            'text-gray-600'
                          }`} />
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="font-semibold text-gray-900">{module.name}</span>
                              {status === 'approved' && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" />
                                  已通过
                                </span>
                              )}
                              {status === 'needs-work' && (
                                <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3" />
                                  需要优化
                                </span>
                              )}
                              {status === 'rejected' && (
                                <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                                  <XCircle className="w-3 h-3" />
                                  不合格
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full transition-all ${
                                    module.completeness >= 80 ? 'bg-green-500' :
                                    module.completeness >= 50 ? 'bg-orange-500' :
                                    'bg-red-500'
                                  }`}
                                  style={{ width: `${module.completeness}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium text-gray-700">{module.completeness}%</span>
                            </div>
                          </div>
                          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`} />
                        </div>

                        {/* 模块详细内容 */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="border-t border-gray-200"
                            >
                              <div className="p-4 space-y-4">
                                {/* 已填写的信息 */}
                                <div>
                                  <h5 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                    已填写信息
                                  </h5>
                                  <div className="grid grid-cols-2 gap-3 text-sm">
                                    {Object.entries(module.data)
                                      .filter(([key]) => key !== 'missingFields')
                                      .map(([key, value]) => (
                                        <div key={key} className="bg-gray-50 rounded-lg p-2">
                                          <div className="text-xs text-gray-500 mb-0.5">
                                            {key === 'productName' ? '商品名称' :
                                             key === 'category' ? '分类' :
                                             key === 'description' ? '描述' :
                                             key === 'keywords' ? '关键词' :
                                             key === 'mainImages' ? '主图数量' :
                                             key === 'detailImages' ? '详情图数量' :
                                             key === 'quality' ? '图片质量' :
                                             key === 'dimensions' ? '尺寸' :
                                             key === 'weight' ? '重量' :
                                             key === 'material' ? '材质' :
                                             key === 'capacity' ? '容量' :
                                             key === 'certification' ? '认证' :
                                             key === 'qualityReport' ? '质检报告' :
                                             key === 'warranty' ? '保修期' :
                                             key === 'cost' ? '成本' :
                                             key === 'suggestedPrice' ? '建议售价' :
                                             key === 'profit' ? '利润' :
                                             key === 'profitRate' ? '利润率' :
                                             key === 'name' ? '供应商名称' :
                                             key === 'rating' ? '评分' :
                                             key === 'deliveryTime' ? '发货时间' :
                                             key === 'stockAvailability' ? '库存' :
                                             key}
                                          </div>
                                          <div className="text-gray-900">{value}</div>
                                        </div>
                                      ))}
                                  </div>
                                </div>

                                {/* 缺失的信息 */}
                                {module.data.missingFields && module.data.missingFields.length > 0 && (
                                  <div>
                                    <h5 className="text-sm font-medium text-orange-700 mb-2 flex items-center gap-2">
                                      <AlertTriangle className="w-4 h-4" />
                                      需要补充的信息
                                    </h5>
                                    <div className="space-y-2">
                                      {module.data.missingFields.map((field, idx) => (
                                        <div key={idx} className="bg-orange-50 border border-orange-200 rounded-lg p-2 text-sm text-orange-800">
                                          ⚠️ {field}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* 审核操作 */}
                                <div className="border-t border-gray-200 pt-4">
                                  <div className="flex gap-2 mb-3">
                                    <button
                                      onClick={() => setModuleApprovalStatus(module.id, 'approved')}
                                      className={`flex-1 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
                                        status === 'approved'
                                          ? 'bg-green-600 text-white'
                                          : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                                      }`}
                                    >
                                      <CheckCircle className="w-4 h-4 inline mr-1" />
                                      通过
                                    </button>
                                    <button
                                      onClick={() => setModuleApprovalStatus(module.id, 'needs-work')}
                                      className={`flex-1 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
                                        status === 'needs-work'
                                          ? 'bg-orange-600 text-white'
                                          : 'bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200'
                                      }`}
                                    >
                                      <AlertTriangle className="w-4 h-4 inline mr-1" />
                                      需要优化
                                    </button>
                                    <button
                                      onClick={() => setModuleApprovalStatus(module.id, 'rejected')}
                                      className={`flex-1 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
                                        status === 'rejected'
                                          ? 'bg-red-600 text-white'
                                          : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                                      }`}
                                    >
                                      <XCircle className="w-4 h-4 inline mr-1" />
                                      不合格
                                    </button>
                                  </div>

                                  {/* 审核意见输入 */}
                                  {(status === 'needs-work' || status === 'rejected') && (
                                    <textarea
                                      value={moduleFeedback[module.id] || ''}
                                      onChange={(e) => setModuleFeedback(prev => ({ ...prev, [module.id]: e.target.value }))}
                                      placeholder={`请说明${status === 'rejected' ? '不合格原因和' : ''}优化建议...`}
                                      className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none text-sm min-h-[60px] resize-none"
                                    />
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {/* 整体审核意见 */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                    <h5 className="text-sm font-medium text-blue-900 mb-2 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      整体审核意见（选填）
                    </h5>
                    <textarea
                      value={approveNotes}
                      onChange={(e) => setApproveNotes(e.target.value)}
                      placeholder="可以添加整体评价、推广建议、注意事项等..."
                      className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:border-blue-400 focus:outline-none text-sm min-h-[80px] resize-none"
                    />
                  </div>
                </div>

                {/* 弹窗底部按钮 */}
                <div className="bg-gray-50 px-6 py-4 flex gap-3 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setShowApproveModal(false);
                      setApprovingProductId(null);
                      setApproveNotes('');
                    }}
                    className="px-6 py-3 rounded-lg border-2 border-gray-300 hover:bg-gray-100 transition-colors font-medium"
                  >
                    取消
                  </button>
                  <button
                    onClick={() => {
                      const rejectedModules = Object.entries(moduleStatus).filter(([_, status]) => status === 'rejected');
                      const needsWorkModules = Object.entries(moduleStatus).filter(([_, status]) => status === 'needs-work');
                      
                      if (rejectedModules.length > 0) {
                        alert('存在不合格模块，请直接使用"拒绝"按钮并说明原因');
                        return;
                      }
                      
                      console.log('Approve product:', approvingProductId);
                      console.log('Module status:', moduleStatus);
                      console.log('Module feedback:', moduleFeedback);
                      console.log('Overall notes:', approveNotes);
                      
                      setShowApproveModal(false);
                      setSuccessMessage(`商品「${product.name}」已通过审核${needsWorkModules.length > 0 ? `，${needsWorkModules.length}个模块需要优化` : ''}`);
                      setShowSuccessToast(true);
                      setTimeout(() => setShowSuccessToast(false), 3000);
                      setApprovingProductId(null);
                      setApproveNotes('');
                    }}
                    className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 transition-all font-medium flex items-center justify-center gap-2 shadow-lg"
                  >
                    <CheckCircle className="w-5 h-5" />
                    确认通过审核
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* 拒绝原因弹窗 */}
      <AnimatePresence>
        {showRejectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* 弹窗头部 */}
              <div className="sticky top-0 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <XCircle className="w-6 h-6" />
                  <h3 className="text-xl font-semibold">拒绝商品审核</h3>
                </div>
                <button
                  onClick={() => {
                    setShowRejectModal(false);
                    setRejectReason('');
                    setRejectingProductId(null);
                  }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              {/* 弹窗内容 */}
              <div className="p-6 space-y-5">
                {/* 提示信息 */}
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-orange-900 mb-1">
                      请填写详细的拒绝原因
                    </p>
                    <p className="text-sm text-orange-700">
                      明确的拒绝原因可以帮助供应商更好地改进产品信息，提高后续审核通过率
                    </p>
                  </div>
                </div>

                {/* 预设原因快选 */}
                <div>
                  <label className="block mb-3 font-medium text-gray-900">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    常见拒绝原因（点击快速选择）
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {rejectReasons.map((reason, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setRejectReason(reason)}
                        className={`px-4 py-2.5 rounded-lg text-sm transition-all text-left ${
                          rejectReason === reason
                            ? 'bg-red-500 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {rejectReason === reason && (
                          <CheckCircle className="w-3.5 h-3.5 inline mr-1.5" />
                        )}
                        {reason}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* 自定义原因输入 */}
                <div>
                  <label className="block mb-2 font-medium text-gray-900">
                    <FileText className="w-4 h-4 inline mr-2" />
                    详细说明（必填）
                  </label>
                  <textarea
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder={'请输入拒绝原因，建议包括：\n1. 具体问题描述\n2. 需要修改的内容\n3. 改进建议\n\n例如：产品主图不清晰，建议使用高清白底图；产品描述缺少规格参数，需补充尺寸、重量等信息。'}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-red-500 focus:outline-none min-h-[180px] resize-none"
                  />
                  <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                    <span>建议至少填写10个字</span>
                    <span className={rejectReason.length >= 10 ? 'text-green-600 font-medium' : ''}>
                      {rejectReason.length} 字
                    </span>
                  </div>
                </div>

                {/* AI智能建议 */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-purple-900 mb-2">
                        💡 AI改进建议
                      </p>
                      <ul className="text-sm text-purple-700 space-y-1 list-disc list-inside">
                        <li>建议供应商补充产品3C认证和质检报告</li>
                        <li>优化产品主图，建议使用纯白背景高清图</li>
                        <li>完善产品参数，添加材质、尺寸、重量等详细信息</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* 弹窗底部按钮 */}
              <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex gap-3 rounded-b-2xl border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowRejectModal(false);
                    setRejectReason('');
                    setRejectingProductId(null);
                  }}
                  className="flex-1 px-6 py-3 rounded-lg border-2 border-gray-300 hover:bg-gray-100 transition-colors font-medium"
                >
                  取消
                </button>
                <button
                  onClick={confirmReject}
                  disabled={!rejectReason.trim() || rejectReason.length < 10}
                  className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                >
                  <XCircle className="w-5 h-5" />
                  确认拒绝
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 成功提示 Toast */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-6 left-1/2 z-[60] max-w-md"
          >
            <div className="bg-white rounded-xl shadow-2xl border-2 border-green-500 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-white" />
                <span className="font-semibold text-white">操作成功</span>
              </div>
              <div className="p-4">
                <p className="text-gray-800">{successMessage}</p>
              </div>
              <div className="h-1 bg-gray-200">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 3, ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
